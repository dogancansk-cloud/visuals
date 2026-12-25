(()=>{var Gf=0,lh=1,Wf=2;var ja=1,qf=2,Xr=3,Ds=0,zn=1,Zt=2,rr=0,Yr=1,ch=2,uh=3,hh=4,$r=5;var ar=100,Xf=101,Yf=102,$f=103,Zf=104,Kf=200,Zr=201,Jf=202,jf=203,dh=204,or=205,Qf=206,ep=207,tp=208,np=209,ip=210,sp=211,rp=212,ap=213,op=214,gl=0,vl=1,xl=2,ws=3,yl=4,_l=5,Ml=6,Sl=7,fh=0,lp=1,cp=2,ai=0,ph=1,mh=2,gh=3,vh=4,xh=5,yh=6,_h=7;var Mh=300,rs=301,Ns=302,Qa=303,eo=304,Vn=1e3,Ci=1001,bl=1002,Tt=1003,nc=1004;var Sh=1005;var Ft=1006,up=1007;var wn=1008;var En=1009,to=1010,no=1011,Kr=1012,ic=1013,_i=1014,an=1015,tn=1016,sc=1017,rc=1018,lr=1020,bh=35902,wh=35899,Eh=1021,Th=1022,Cn=1023,Pi=1026,Fi=1027,oi=1028,ac=1029,Gn=1030,oc=1031;var cr=1033,io=33776,so=33777,ro=33778,ao=33779,lc=35840,cc=35841,uc=35842,hc=35843,dc=36196,fc=37492,pc=37496,mc=37488,gc=37489,oo=37490,vc=37491,xc=37808,yc=37809,_c=37810,Mc=37811,Sc=37812,bc=37813,wc=37814,Ec=37815,Tc=37816,Ac=37817,Rc=37818,Cc=37819,Lc=37820,Pc=37821,Ic=36492,Dc=36494,Nc=36495,Fc=36283,Uc=36284,lo=36285,Oc=36286;var Ca=2300,wl=2301,pl=2302,ju=2303,Qu=2400,eh=2401,th=2402;var hp=3200;var Ah=0,dp=1,as="",jn="srgb",Qs="srgb-linear",La="linear",kt="srgb";var ml=7680;var fp=519,pp=512,mp=513,gp=514,Rh=515,vp=516,xp=517,Ch=518,Lh=519,yp=35044,co=35048;var li="300 es",ri=2e3,Pa=2001;function Sg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var bg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(bg.Float16Array=Float16Array);function wg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _p(){let i=Ia("canvas");return i.style.display="block",i}var of={},kr=null;function Ph(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function Mp(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function et(...i){i=Mp(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=Mp(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Li(...i){let e=i.join(" ");e in of||(of[e]=!0,et(...i))}function Sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var bp={[gl]:gl,[xl]:Ml,[yl]:yl,[ws]:_l,[vl]:vl,[Ml]:xl,[Sl]:Sl,[_l]:ws},Ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Eu=Math.PI/180,El=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function _t(i,e,t){return Math.max(e,Math.min(t,i))}function Eg(i,e){return(i%e+e)%e}function Tu(i,e,t){return(1-t)*i+t*e}function kc(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ih(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Tg(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ag(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Ih(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],d=r[a+0],u=r[a+1],p=r[a+2],_=r[a+3];if(g!==_||l!==d||c!==u||h!==p){let f=l*d+c*u+h*p+g*_;f<0&&(d=-d,u=-u,p=-p,_=-_,f=-f);let m=1-o;if(f<.9995){let x=Math.acos(f),S=Math.sin(x);m=Math.sin(m*x)/S,o=Math.sin(o*x)/S,l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,g=g*m+_*o}else{l=l*m+d*o,c=c*m+u*o,h=h*m+p*o,g=g*m+_*o;let x=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=x,c*=x,h*=x,g*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],d=r[a+1],u=r[a+2],p=r[a+3];return e[t]=o*p+h*g+l*u-c*d,e[t+1]=l*p+h*d+c*g-o*u,e[t+2]=c*p+h*u+o*d-l*g,e[t+3]=h*p-o*g-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),d=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*g+c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g-d*u*p;break;case"YXZ":this._x=d*h*g+c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g+d*u*p;break;case"ZXY":this._x=d*h*g-c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g-d*u*p;break;case"ZYX":this._x=d*h*g-c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g+d*u*p;break;case"YZX":this._x=d*h*g+c*u*p,this._y=c*u*g+d*h*p,this._z=c*h*p-d*u*g,this._w=c*h*g-d*u*p;break;case"XZY":this._x=d*h*g-c*u*p,this._y=c*u*g-d*h*p,this._z=c*h*p+d*u*g,this._w=c*h*g+d*u*p;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],d=n+o+g;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>g){let u=2*Math.sqrt(1+n-o-g);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>g){let u=2*Math.sqrt(1+o-n-g);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+g-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Au.copy(this).projectOnVector(e),this.sub(Au)}reflect(e){return this.sub(Au.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Au=new W,lf=new ht,lt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],d=n[2],u=n[5],p=n[8],_=s[0],f=s[3],m=s[6],x=s[1],S=s[4],M=s[7],T=s[2],b=s[5],v=s[8];return r[0]=a*_+o*x+l*T,r[3]=a*f+o*S+l*b,r[6]=a*m+o*M+l*v,r[1]=c*_+h*x+g*T,r[4]=c*f+h*S+g*b,r[7]=c*m+h*M+g*v,r[2]=d*_+u*x+p*T,r[5]=d*f+u*S+p*b,r[8]=d*m+u*M+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,d=o*l-h*r,u=c*r-a*l,p=t*g+n*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=g*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=u*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ru.makeScale(e,t)),this}rotate(e){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ru.makeRotation(-e)),this}translate(e,t){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ru.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ru=new lt,cf=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uf=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rg(){let i={enabled:!0,workingColorSpace:Qs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=ts(s.r),s.g=ts(s.g),s.b=ts(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Or(s.r),s.g=Or(s.g),s.b=Or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===as?La:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Qs]:{primaries:e,whitePoint:n,transfer:La,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:cf,fromXYZ:uf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),i}var bt=Rg();function ts(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Or(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var br,Tl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{br===void 0&&(br=Ia("canvas")),br.width=e.width,br.height=e.height;let s=br.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=br}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ts(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ts(t[n]/255)*255):t[n]=ts(t[n]);return{data:t,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Cg=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Cg++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Cu(s[a].image)):r.push(Cu(s[a]))}else r=Cu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Cu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}var Lg=0,Lu=new W,gn=class i extends Ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=Ft,a=wn,o=Cn,l=En,c=i.DEFAULT_ANISOTROPY,h=as){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Jr(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Lu).x}get height(){return this.source.getSize(Lu).y}get depth(){return this.source.getSize(Lu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vn:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case bl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vn:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case bl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gn.DEFAULT_IMAGE=null;gn.DEFAULT_MAPPING=Mh;gn.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=_t(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],d=l[1],u=l[5],p=l[9],_=l[2],f=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(g-_)<.01&&Math.abs(p-f)<.01){if(Math.abs(h+d)<.1&&Math.abs(g+_)<.1&&Math.abs(p+f)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,M=(u+1)/2,T=(m+1)/2,b=(h+d)/4,v=(g+_)/4,y=(p+f)/4;return S>M&&S>T?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=v/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=y/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=v/r,s=y/r),this.set(n,s,r,t),this}let x=Math.sqrt((f-p)*(f-p)+(g-_)*(g-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(f-p)/x,this.y=(g-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Al=class extends Ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ke(0,0,e,t),this.scissorTest=!1,this.viewport=new Ke(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ft,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zt=class extends Al{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},er=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rl=class extends gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Tt,this.minFilter=Tt,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ze=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f)}set(e,t,n,s,r,a,o,l,c,h,g,d,u,p,_,f){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=g,m[14]=d,m[3]=u,m[7]=p,m[11]=_,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/wr.setFromMatrixColumn(e,0).length(),r=1/wr.setFromMatrixColumn(e,1).length(),a=1/wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let d=a*h,u=a*g,p=o*h,_=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=u+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+u*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,u=l*g,p=c*h,_=c*g;t[0]=d+_*o,t[4]=p*o-u,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=u*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,u=l*g,p=c*h,_=c*g;t[0]=d-_*o,t[4]=-a*g,t[8]=p+u*o,t[1]=u+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,u=a*g,p=o*h,_=o*g;t[0]=l*h,t[4]=p*c-u,t[8]=d*c+_,t[1]=l*g,t[5]=_*c+d,t[9]=u*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*g,t[8]=p*g+u,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=u*g+p,t[10]=d-_*g}else if(e.order==="XZY"){let d=a*l,u=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=d*g+_,t[5]=a*h,t[9]=u*g-p,t[2]=p*g-u,t[6]=o*h,t[10]=_*g+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pg,e,Ig)}lookAt(e,t,n){let s=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),_s.crossVectors(n,Kn),_s.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),_s.crossVectors(n,Kn)),_s.normalize(),ko.crossVectors(Kn,_s),s[0]=_s.x,s[4]=ko.x,s[8]=Kn.x,s[1]=_s.y,s[5]=ko.y,s[9]=Kn.y,s[2]=_s.z,s[6]=ko.z,s[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],d=n[9],u=n[13],p=n[2],_=n[6],f=n[10],m=n[14],x=n[3],S=n[7],M=n[11],T=n[15],b=s[0],v=s[4],y=s[8],L=s[12],w=s[1],P=s[5],R=s[9],E=s[13],D=s[2],F=s[6],O=s[10],N=s[14],B=s[3],k=s[7],j=s[11],U=s[15];return r[0]=a*b+o*w+l*D+c*B,r[4]=a*v+o*P+l*F+c*k,r[8]=a*y+o*R+l*O+c*j,r[12]=a*L+o*E+l*N+c*U,r[1]=h*b+g*w+d*D+u*B,r[5]=h*v+g*P+d*F+u*k,r[9]=h*y+g*R+d*O+u*j,r[13]=h*L+g*E+d*N+u*U,r[2]=p*b+_*w+f*D+m*B,r[6]=p*v+_*P+f*F+m*k,r[10]=p*y+_*R+f*O+m*j,r[14]=p*L+_*E+f*N+m*U,r[3]=x*b+S*w+M*D+T*B,r[7]=x*v+S*P+M*F+T*k,r[11]=x*y+S*R+M*O+T*j,r[15]=x*L+S*E+M*N+T*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],d=e[10],u=e[14],p=e[3],_=e[7],f=e[11],m=e[15],x=l*u-c*d,S=o*u-c*g,M=o*d-l*g,T=a*u-c*h,b=a*d-l*h,v=a*g-o*h;return t*(_*x-f*S+m*M)-n*(p*x-f*T+m*b)+s*(p*S-_*T+m*v)-r*(p*M-_*b+f*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],d=e[10],u=e[11],p=e[12],_=e[13],f=e[14],m=e[15],x=t*o-n*a,S=t*l-s*a,M=t*c-r*a,T=n*l-s*o,b=n*c-r*o,v=s*c-r*l,y=h*_-g*p,L=h*f-d*p,w=h*m-u*p,P=g*f-d*_,R=g*m-u*_,E=d*m-u*f,D=x*E-S*R+M*P+T*w-b*L+v*y;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/D;return e[0]=(o*E-l*R+c*P)*F,e[1]=(s*R-n*E-r*P)*F,e[2]=(_*v-f*b+m*T)*F,e[3]=(d*b-g*v-u*T)*F,e[4]=(l*w-a*E-c*L)*F,e[5]=(t*E-s*w+r*L)*F,e[6]=(f*M-p*v-m*S)*F,e[7]=(h*v-d*M+u*S)*F,e[8]=(a*R-o*w+c*y)*F,e[9]=(n*w-t*R-r*y)*F,e[10]=(p*b-_*M+m*x)*F,e[11]=(g*M-h*b-u*x)*F,e[12]=(o*L-a*P-l*y)*F,e[13]=(t*P-n*L+s*y)*F,e[14]=(_*S-p*T-f*x)*F,e[15]=(h*T-g*S+d*x)*F,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,d=r*c,u=r*h,p=r*g,_=a*h,f=a*g,m=o*g,x=l*c,S=l*h,M=l*g,T=n.x,b=n.y,v=n.z;return s[0]=(1-(_+m))*T,s[1]=(u+M)*T,s[2]=(p-S)*T,s[3]=0,s[4]=(u-M)*b,s[5]=(1-(d+m))*b,s[6]=(f+x)*b,s[7]=0,s[8]=(p+S)*v,s[9]=(f-x)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=wr.set(s[0],s[1],s[2]).length(),o=wr.set(s[4],s[5],s[6]).length(),l=wr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,g=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=g,fi.elements[9]*=g,fi.elements[10]*=g,t.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===ri)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Pa)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=g,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=ri,l=!1){let c=this.elements,h=2/(t-e),g=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===ri)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Pa)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=g,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},wr=new W,fi=new Ze,Pg=new W(0,0,0),Ig=new W(1,1,1),_s=new W,ko=new W,Kn=new W,hf=new Ze,df=new ht,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_t(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return df.setFromEuler(this),this.setFromQuaternion(df,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Da=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Dg=0,ff=new W,Er=new ht,Zi=new Ze,Bo=new W,ya=new W,Ng=new W,Fg=new ht,pf=new W(1,0,0),mf=new W(0,1,0),gf=new W(0,0,1),vf={type:"added"},Ug={type:"removed"},Tr={type:"childadded",child:null},Pu={type:"childremoved",child:null},Iu=!0,Du=!0,xi=class i extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dg++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new hn,n=new ht,s=new W(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new lt}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Iu,this.matrixWorldAutoUpdate=Du,this.matrixWorldNeedsUpdate=!1,this.layers=new Da,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.multiply(Er),this}rotateOnWorldAxis(e,t){return Er.setFromAxisAngle(e,t),this.quaternion.premultiply(Er),this}rotateX(e){return this.rotateOnAxis(pf,e)}rotateY(e){return this.rotateOnAxis(mf,e)}rotateZ(e){return this.rotateOnAxis(gf,e)}translateOnAxis(e,t){return ff.copy(e).applyQuaternion(this.quaternion),this.position.add(ff.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pf,e)}translateY(e){return this.translateOnAxis(mf,e)}translateZ(e){return this.translateOnAxis(gf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Bo.copy(e):Bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(ya,Bo,this.up):Zi.lookAt(Bo,ya,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Er.setFromRotationMatrix(Zi),this.quaternion.premultiply(Er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ug),Pu.child=e,this.dispatchEvent(Pu),Pu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vf),Tr.child=e,this.dispatchEvent(Tr),Tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,Ng),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,Fg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),d=a(e.skeletons),u=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Du}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Du=e}};xi.DEFAULT_UP=new W(0,1,0);var mn=class extends xi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Og={type:"move"},zr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let f=t.getJointPose(_,n),m=this._getHandJoint(c,_);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],d=h.position.distanceTo(g.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Og)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Ys={h:0,s:0,l:0};function Nu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ct=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,bt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=bt.workingColorSpace){if(e=Eg(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nu(a,r,e+1/3),this.g=Nu(a,r,e),this.b=Nu(a,r,e-1/3)}return bt.colorSpaceToWorking(this,s),this}setStyle(e,t=jn){function n(r){r!==void 0&&parseFloat(r)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:et("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){let n=wp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ts(e.r),this.g=ts(e.g),this.b=ts(e.b),this}copyLinearToSRGB(e){return this.r=Or(e.r),this.g=Or(e.g),this.b=Or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return bt.workingToColorSpace(Dn.copy(this),e),Math.round(_t(Dn.r*255,0,255))*65536+Math.round(_t(Dn.g*255,0,255))*256+Math.round(_t(Dn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bt.workingColorSpace){bt.workingToColorSpace(Dn.copy(this),t);let n=Dn.r,s=Dn.g,r=Dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=bt.workingColorSpace){return bt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=jn){bt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,n=Dn.g,s=Dn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(Ys),pi.s===0&&(pi.h=Ys.h),Ys.s===0&&(Ys.h=pi.h);let n=Tu(pi.h,Ys.h,t),s=Tu(pi.s,Ys.s,t),r=Tu(pi.l,Ys.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Ct;Ct.NAMES=wp;var Nn=class extends xi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},mi=new W,Ki=new W,Fu=new W,Ji=new W,Ar=new W,Rr=new W,xf=new W,Uu=new W,Ou=new W,ku=new W,Bu=new Ke,zu=new Ke,Hu=new Ke,Na=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mi.subVectors(e,t),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mi.subVectors(s,t),Ki.subVectors(n,t),Fu.subVectors(e,t);let a=mi.dot(mi),o=mi.dot(Ki),l=mi.dot(Fu),c=Ki.dot(Ki),h=Ki.dot(Fu),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let d=1/g,u=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ji)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ji.x),l.addScaledVector(a,Ji.y),l.addScaledVector(o,Ji.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Bu.setScalar(0),zu.setScalar(0),Hu.setScalar(0),Bu.fromBufferAttribute(e,t),zu.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Bu,r.x),a.addScaledVector(zu,r.y),a.addScaledVector(Hu,r.z),a}static isFrontFacing(e,t,n,s){return mi.subVectors(n,t),Ki.subVectors(e,t),mi.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),mi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ar.subVectors(s,n),Rr.subVectors(r,n),Uu.subVectors(e,n);let l=Ar.dot(Uu),c=Rr.dot(Uu);if(l<=0&&c<=0)return t.copy(n);Ou.subVectors(e,s);let h=Ar.dot(Ou),g=Rr.dot(Ou);if(h>=0&&g<=h)return t.copy(s);let d=l*g-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ar,a);ku.subVectors(e,r);let u=Ar.dot(ku),p=Rr.dot(ku);if(p>=0&&u<=p)return t.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Rr,o);let f=h*p-u*g;if(f<=0&&g-h>=0&&u-p>=0)return xf.subVectors(r,s),o=(g-h)/(g-h+(u-p)),t.copy(s).addScaledVector(xf,o);let m=1/(f+_+d);return a=_*m,o=d*m,t.copy(n).addScaledVector(Ar,a).addScaledVector(Rr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Di=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(gi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(gi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(e.matrixWorld),this.expandByPoint(gi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zo.copy(n.boundingBox)),zo.applyMatrix4(e.matrixWorld),this.union(zo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_a),Ho.subVectors(this.max,_a),Cr.subVectors(e.a,_a),Lr.subVectors(e.b,_a),Pr.subVectors(e.c,_a),!Vu(kg,Cr,Lr,Pr,Ho)))return!1;Ms.subVectors(Lr,Cr),Ss.subVectors(Pr,Lr),$s.subVectors(Cr,Pr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-$s.z,$s.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,$s.z,0,-$s.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-$s.y,$s.x,0];return Vu(t,Cr,Lr,Pr,Ho)?(Vo.crossVectors(Ms,Ss),t=[Vo.x,Vo.y,Vo.z],Vu(t,Cr,Lr,Pr,Ho)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,gi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ji=[new W,new W,new W,new W,new W,new W,new W,new W],gi=new W,zo=new Di,Cr=new W,Lr=new W,Pr=new W,Ms=new W,Ss=new W,$s=new W,_a=new W,Ho=new W,Vo=new W,Zs=new W,kg=[1,0,0,0,1,0,0,0,1];function Vu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Zs.fromArray(i,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),h=n.dot(Zs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var un=new W,Go=new Ee,Bg=0,Rt=class extends Ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Bg++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=yp,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?Ih(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Go.fromBufferAttribute(this,t),Go.applyMatrix3(e),this.setXY(t,Go.x,Go.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Tg(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ag(e,this.array)}};var Fa=class extends Rt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ua=class extends Rt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var pt=class extends Rt{constructor(e,t,n){super(new Float32Array(e),t,n)}},zg=new Di,Ma=new W,Gu=new W,ns=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):zg.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ma.subVectors(e,this.center);let t=Ma.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ma.copy(e.center).add(Gu)),this.expandByPoint(Ma.copy(e.center).sub(Gu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hg=0,si=new Ze,Wu=new xi,Ir=new W,Jn=new Di,Sa=new Di,Ai=new W,Wo=new W,qo=new W,Mt=class i extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hg++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Sg(e)?Ua:Fa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new lt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return si.makeRotationFromQuaternion(e),this.applyMatrix4(si),this}rotateX(e){return si.makeRotationX(e),this.applyMatrix4(si),this}rotateY(e){return si.makeRotationY(e),this.applyMatrix4(si),this}rotateZ(e){return si.makeRotationZ(e),this.applyMatrix4(si),this}translate(e,t,n){return si.makeTranslation(e,t,n),this.applyMatrix4(si),this}scale(e,t,n){return si.makeScale(e,t,n),this.applyMatrix4(si),this}lookAt(e){return Wu.lookAt(e),Wu.updateMatrix(),this.applyMatrix4(Wu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Wo.addVectors(this.boundingBox.min,Jn.min),qo.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Wo),this.boundingBox.expandByPoint(qo)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ns);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(Wo.addVectors(Jn.min,Sa.min),qo.addVectors(Jn.max,Sa.max),Jn.expandByPoint(Wo),Jn.expandByPoint(qo)):(Jn.expandByPoint(Sa.min),Jn.expandByPoint(Sa.max))}Jn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ai.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ai));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ai.fromBufferAttribute(o,c),l&&(Ir.fromBufferAttribute(e,c),Ai.add(Ir)),s=Math.max(s,n.distanceToSquared(Ai))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Rt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new W,l[L]=new W;let h=new W,g=new W,d=new W,u=new Ee,p=new Ee,_=new Ee,f=new W,m=new W;function x(L,w,P){c[L]=c[w]=c[P]=1,h.fromBufferAttribute(n,L),g.fromBufferAttribute(n,w),d.fromBufferAttribute(n,P),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,w),_.fromBufferAttribute(r,P),g.sub(h),d.sub(h),p.sub(u),_.sub(u);let R=1/(p.x*_.y-_.x*p.y);isFinite(R)&&(f.copy(g).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(R),m.copy(d).multiplyScalar(p.x).addScaledVector(g,-_.x).multiplyScalar(R),o[L].add(f),o[w].add(f),o[P].add(f),l[L].add(m),l[w].add(m),l[P].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let L=0,w=S.length;L<w;++L){let P=S[L],R=P.start,E=P.count;for(let D=R,F=Math.min(e.count,R+E);D<F;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let M=new W,T=new W,b=new W,v=new W;function y(L){b.fromBufferAttribute(s,L),v.copy(b);let w=o[L];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),T.crossVectors(v,w);let R=T.dot(l[L])<0?-1:1;a.setXYZW(L,M.x,M.y,M.z,R)}for(let L=0,w=n.count;L<w;++L)c[L]&&y(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,g=new W;if(e)for(let d=0,u=e.count;d<u;d+=3){let p=e.getX(d+0),_=e.getX(d+1),f=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,f),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ai.fromBufferAttribute(e,t),Ai.normalize(),e.setXYZ(t,Ai.x,Ai.y,Ai.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,f=l.length;_<f;_++){o.isInterleavedBufferAttribute?u=l[_]*o.data.stride+o.offset:u=l[_]*h;for(let m=0;m<h;m++)d[p++]=c[u++]}return new Rt(d,h,g)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,d=c.length;g<d;g++){let u=c[g];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let d=0,u=g.length;d<u;d++)h.push(g[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var qu=new W,Vg=new W,Gg=new lt,vi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=qu.subVectors(n,t).cross(Vg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(qu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Gg.getNormalMatrix(e),s=this.coplanarPoint(qu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Wg=0,Es=class extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Yr,this.side=Ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=or,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ct(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ml,this.stencilZFail=ml,this.stencilZPass=ml,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){et(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ct().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new vi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Qi=new W,Xu=new W,Xo=new W,Yo=new W,Oa=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qi.copy(this.origin).addScaledVector(this.direction,t),Qi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Xu.copy(e).add(t).multiplyScalar(.5),Xo.copy(t).sub(e).normalize(),Yo.copy(this.origin).sub(Xu);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Xo),o=Yo.dot(this.direction),l=-Yo.dot(Xo),c=Yo.lengthSq(),h=Math.abs(1-a*a),g,d,u,p;if(h>0)if(g=a*l-o,d=a*o-l,p=r*h,g>=0)if(d>=-p)if(d<=p){let _=1/h;g*=_,d*=_,u=g*(g+a*d+2*o)+d*(a*g+d+2*l)+c}else d=r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;else d=-r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;else d<=-p?(g=Math.max(0,-(-a*r+o)),d=g>0?-r:Math.min(Math.max(-r,-l),r),u=-g*g+d*(d+2*l)+c):d<=p?(g=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(g=Math.max(0,-(a*r+o)),d=g>0?r:Math.min(Math.max(-r,-l),r),u=-g*g+d*(d+2*l)+c);else d=a>0?-r:r,g=Math.max(0,-(a*d+o)),u=-g*g+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Xu).addScaledVector(Xo,d),u}intersectSphere(e,t){if(e.radius<0)return null;Qi.subVectors(e.center,this.origin);let n=Qi.dot(this.direction),s=Qi.dot(Qi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-d.z)*g,l=(e.max.z-d.z)*g):(o=(e.max.z-d.z)*g,l=(e.min.z-d.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Qi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,d=e.y-a.y,u=e.z-a.z,p=t.x-a.x,_=t.y-a.y,f=t.z-a.z,m=n.x-a.x,x=n.y-a.y,S=n.z-a.z,M=Math.abs(l),T=Math.abs(c),b=Math.abs(h),v,y,L,w,P,R,E,D,F,O,N,B;if(M>=T&&M>=b?(L=l,R=g,F=p,B=m,l>=0?(v=c,y=h,w=d,P=u,E=_,D=f,O=x,N=S):(v=h,y=c,w=u,P=d,E=f,D=_,O=S,N=x)):T>=b?(L=c,R=d,F=_,B=x,c>=0?(v=h,y=l,w=u,P=g,E=f,D=p,O=S,N=m):(v=l,y=h,w=g,P=u,E=p,D=f,O=m,N=S)):(L=h,R=u,F=f,B=S,h>=0?(v=l,y=c,w=g,P=d,E=p,D=_,O=m,N=x):(v=c,y=l,w=d,P=g,E=_,D=p,O=x,N=m)),L===0)return null;let k=v/L,j=y/L,U=1/L,X=w-k*R,K=P-j*R,H=E-k*F,te=D-j*F,q=O-k*B,ne=N-j*B,oe=q*te-ne*H,le=X*ne-K*q,xe=H*K-te*X;if(s){if(oe<0||le<0||xe<0)return null}else if((oe<0||le<0||xe<0)&&(oe>0||le>0||xe>0))return null;let fe=oe+le+xe;if(fe===0)return null;let Y=U*(oe*R+le*F+xe*B);return(fe>0?Y<0:Y>0)?null:this.at(Y/fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Cl=class extends Es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ct(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=fh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yf=new Ze,Ks=new Oa,$o=new ns,_f=new W,Zo=new W,Ko=new W,Jo=new W,Mf=new W,Sf=new W,bf=new W,jo=new Ee,Qo=new Ee,el=new Ee,Yu=new Ke,tl=new Ke,wf=new W,nl=new W,mt=class extends xi{constructor(e=new Mt,t=new Cl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){tl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(Yu.fromBufferAttribute(a[c],t),o?tl.addScaledVector(Yu,g):tl.addScaledVector(Yu.sub(n),g))}n.add(tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(r),Ks.copy(e.ray).recast(e.near),!($o.containsPoint(Ks.origin)===!1&&(Ks.intersectSphere($o,_f)===null||Ks.origin.distanceToSquared(_f)>(e.far-e.near)**2))&&(yf.copy(r).invert(),Ks.copy(e.ray).applyMatrix4(yf),!(n.boundingBox!==null&&Ks.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ks)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],m=a[f.materialIndex],x=Math.max(f.start,u.start),S=Math.min(o.count,Math.min(f.start+f.count,u.start+u.count));for(let M=x,T=S;M<T;M+=3){let b=o.getX(M),v=o.getX(M+1),y=o.getX(M+2);s=il(this,m,e,n,c,h,g,b,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(o.count,u.start+u.count);for(let f=p,m=_;f<m;f+=3){let x=o.getX(f),S=o.getX(f+1),M=o.getX(f+2);s=il(this,a,e,n,c,h,g,x,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){let f=d[p],m=a[f.materialIndex],x=Math.max(f.start,u.start),S=Math.min(l.count,Math.min(f.start+f.count,u.start+u.count));for(let M=x,T=S;M<T;M+=3){let b=M,v=M+1,y=M+2;s=il(this,m,e,n,c,h,g,b,v,y),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=f.materialIndex,t.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let f=p,m=_;f<m;f+=3){let x=f,S=f+1,M=f+2;s=il(this,a,e,n,c,h,g,x,S,M),s&&(s.faceIndex=Math.floor(f/3),t.push(s))}}}};function qg(i,e,t,n,s,r,a,o){let l;if(e.side===zn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ds,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Zo),i.getVertexAttribute("position",l,Ko),i.getVertexAttribute("position",c,Jo);let h=qg(i,e,t,n,Zo,Ko,Jo,wf);if(h){let g=new W;Na.getBarycoord(wf,Zo,Ko,Jo,g),s&&(i.getVertexAttribute("uv",o,jo),i.getVertexAttribute("uv",l,Qo),i.getVertexAttribute("uv",c,el),h.uv=new Ee().addScaledVector(jo,g.x).addScaledVector(Qo,g.y).addScaledVector(el,g.z)),r&&(i.getVertexAttribute("uv1",o,jo),i.getVertexAttribute("uv1",l,Qo),i.getVertexAttribute("uv1",c,el),h.uv1=new Ee().addScaledVector(jo,g.x).addScaledVector(Qo,g.y).addScaledVector(el,g.z)),a&&(i.getVertexAttribute("normal",o,Mf),i.getVertexAttribute("normal",l,Sf),i.getVertexAttribute("normal",c,bf),h.normal=new W().addScaledVector(Mf,g.x).addScaledVector(Sf,g.y).addScaledVector(bf,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Na.getNormal(Zo,Ko,Jo,d.normal),h.face=d,h.barycoord=g}return h}var bn=class extends gn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Tt,h=Tt,g,d){super(null,a,o,l,c,h,s,r,g,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends Rt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Dr=new Ze,Ef=new Ze,sl=[],Tf=new Di,Xg=new Ze,ba=new mt,wa=new ns,ka=class extends mt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ni(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Xg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),Tf.copy(e.boundingBox).applyMatrix4(Dr),this.boundingBox.union(Tf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ns),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Dr),wa.copy(e.boundingSphere).applyMatrix4(Dr),this.boundingSphere.union(wa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wa.copy(this.boundingSphere),wa.applyMatrix4(n),e.ray.intersectsSphere(wa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Dr),Ef.multiplyMatrices(n,Dr),ba.matrixWorld=Ef,ba.raycast(e,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ni(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new bn(new Float32Array(s*this.count),s,this.count,oi,an));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new ns,Yg=new Ee(.5,.5),rl=new W,tr=class{constructor(e=new vi,t=new vi,n=new vi,s=new vi,r=new vi,a=new vi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ri,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],d=r[6],u=r[7],p=r[8],_=r[9],f=r[10],m=r[11],x=r[12],S=r[13],M=r[14],T=r[15];if(s[0].setComponents(c-a,u-h,m-p,T-x).normalize(),s[1].setComponents(c+a,u+h,m+p,T+x).normalize(),s[2].setComponents(c+o,u+g,m+_,T+S).normalize(),s[3].setComponents(c-o,u-g,m-_,T-S).normalize(),n)s[4].setComponents(l,d,f,M).normalize(),s[5].setComponents(c-l,u-d,m-f,T-M).normalize();else if(s[4].setComponents(c-l,u-d,m-f,T-M).normalize(),t===ri)s[5].setComponents(c+l,u+d,m+f,T+M).normalize();else if(t===Pa)s[5].setComponents(l,d,f,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=Yg.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Af=new Ze,Ll=class i{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Af.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new tr),n[s].setFromProjectionMatrix(Af,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new tr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Pl=class extends Es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ct(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Il=new W,Dl=new W,Rf=new Ze,Ea=new Oa,al=new ns,$u=new W,Cf=new W,Nl=class extends xi{constructor(e=new Mt,t=new Pl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Il.fromBufferAttribute(t,s-1),Dl.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Il.distanceTo(Dl);e.setAttribute("lineDistance",new pt(n,1))}else et("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(s),al.radius+=r,e.ray.intersectsSphere(al)===!1)return;Rf.copy(s).invert(),Ea.copy(e.ray).applyMatrix4(Rf);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let u=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=u,f=p-1;_<f;_+=c){let m=h.getX(_),x=h.getX(_+1),S=ol(this,e,Ea,l,m,x,_);S&&t.push(S)}if(this.isLineLoop){let _=h.getX(p-1),f=h.getX(u),m=ol(this,e,Ea,l,_,f,p-1);m&&t.push(m)}}else{let u=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=u,f=p-1;_<f;_+=c){let m=ol(this,e,Ea,l,_,_+1,_);m&&t.push(m)}if(this.isLineLoop){let _=ol(this,e,Ea,l,p-1,u,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ol(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(Il.fromBufferAttribute(o,s),Dl.fromBufferAttribute(o,r),t.distanceSqToSegment(Il,Dl,$u,Cf)>n)return;$u.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo($u);if(!(c<e.near||c>e.far))return{distance:c,point:Cf.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Lf=new W,Pf=new W,Ts=class extends Nl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lf.fromBufferAttribute(t,s),Pf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(Pf);e.setAttribute("lineDistance",new pt(n,1))}else et("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ba=class extends gn{constructor(e=[],t=rs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},za=class extends gn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qn=class extends gn{constructor(e,t,n=_i,s,r,a,o=Tt,l=Tt,c,h=Pi,g=1){if(h!==Pi&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:g};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ha=class extends Qn{constructor(e,t=_i,n=rs,s,r,a=Tt,o=Tt,l,c=Pi){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},nr=class extends gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},As=class i extends Mt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],d=0,u=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pt(c,3)),this.setAttribute("normal",new pt(h,3)),this.setAttribute("uv",new pt(g,2));function p(_,f,m,x,S,M,T,b,v,y,L){let w=M/v,P=T/y,R=M/2,E=T/2,D=b/2,F=v+1,O=y+1,N=0,B=0,k=new W;for(let j=0;j<O;j++){let U=j*P-E;for(let X=0;X<F;X++){let K=X*w-R;k[_]=K*x,k[f]=U*S,k[m]=D,c.push(k.x,k.y,k.z),k[_]=0,k[f]=0,k[m]=b>0?1:-1,h.push(k.x,k.y,k.z),g.push(X/v),g.push(1-j/y),N+=1}}for(let j=0;j<y;j++)for(let U=0;U<v;U++){let X=d+U+F*j,K=d+U+F*(j+1),H=d+(U+1)+F*(j+1),te=d+(U+1)+F*j;l.push(X,K,te),l.push(K,H,te),B+=6}o.addGroup(u,B,L),u+=B,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Hr=class i extends Mt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],g=[],d=[],u=[],p=0,_=[],f=n/2,m=0;x(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new pt(g,3)),this.setAttribute("normal",new pt(d,3)),this.setAttribute("uv",new pt(u,2));function x(){let M=new W,T=new W,b=0,v=(t-e)/n;for(let y=0;y<=r;y++){let L=[],w=y/r,P=w*(t-e)+e;for(let R=0;R<=s;R++){let E=R/s,D=E*l+o,F=Math.sin(D),O=Math.cos(D);T.x=P*F,T.y=-w*n+f,T.z=P*O,g.push(T.x,T.y,T.z),M.set(F,v,O).normalize(),d.push(M.x,M.y,M.z),u.push(E,1-w),L.push(p++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){let w=_[L][y],P=_[L+1][y],R=_[L+1][y+1],E=_[L][y+1];(e>0||L!==0)&&(h.push(w,P,E),b+=3),(t>0||L!==r-1)&&(h.push(P,R,E),b+=3)}c.addGroup(m,b,0),m+=b}function S(M){let T=p,b=new Ee,v=new W,y=0,L=M===!0?e:t,w=M===!0?1:-1;for(let R=1;R<=s;R++)g.push(0,f*w,0),d.push(0,w,0),u.push(.5,.5),p++;let P=p;for(let R=0;R<=s;R++){let D=R/s*l+o,F=Math.cos(D),O=Math.sin(D);v.x=L*O,v.y=f*w,v.z=L*F,g.push(v.x,v.y,v.z),d.push(0,w,0),b.x=F*.5+.5,b.y=O*.5*w+.5,u.push(b.x,b.y),p++}for(let R=0;R<s;R++){let E=T+R,D=P+R;M===!0?h.push(D,D+1,E):h.push(D+1,D,E),y+=3}c.addGroup(m,y,M===!0?1:2),m+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=class i extends Mt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new pt(r,3)),this.setAttribute("normal",new pt(r.slice(),3)),this.setAttribute("uv",new pt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let S=new W,M=new W,T=new W;for(let b=0;b<t.length;b+=3)u(t[b+0],S),u(t[b+1],M),u(t[b+2],T),l(S,M,T,x)}function l(x,S,M,T){let b=T+1,v=[];for(let y=0;y<=b;y++){v[y]=[];let L=x.clone().lerp(M,y/b),w=S.clone().lerp(M,y/b),P=b-y;for(let R=0;R<=P;R++)R===0&&y===b?v[y][R]=L:v[y][R]=L.clone().lerp(w,R/P)}for(let y=0;y<b;y++)for(let L=0;L<2*(b-y)-1;L++){let w=Math.floor(L/2);L%2===0?(d(v[y][w+1]),d(v[y+1][w]),d(v[y][w])):(d(v[y][w+1]),d(v[y+1][w+1]),d(v[y+1][w]))}}function c(x){let S=new W;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(x),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){let x=new W;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let M=f(x)/2/Math.PI+.5,T=m(x)/Math.PI+.5;a.push(M,1-T)}p(),g()}function g(){for(let x=0;x<a.length;x+=6){let S=a[x+0],M=a[x+2],T=a[x+4],b=Math.max(S,M,T),v=Math.min(S,M,T);b>.9&&v<.1&&(S<.2&&(a[x+0]+=1),M<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,S){let M=x*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function p(){let x=new W,S=new W,M=new W,T=new W,b=new Ee,v=new Ee,y=new Ee;for(let L=0,w=0;L<r.length;L+=9,w+=6){x.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),M.set(r[L+6],r[L+7],r[L+8]),b.set(a[w+0],a[w+1]),v.set(a[w+2],a[w+3]),y.set(a[w+4],a[w+5]),T.copy(x).add(S).add(M).divideScalar(3);let P=f(T);_(b,w+0,x,P),_(v,w+2,S,P),_(y,w+4,M,P)}}function _(x,S,M,T){T<0&&x.x===1&&(a[S]=x.x-1),M.x===0&&M.z===0&&(a[S]=T/2/Math.PI+.5)}function f(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Ee:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new Ze;for(let u=0;u<=e;u++){let p=u/e;s[u]=this.getTangentAt(p,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),g=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),g<=c&&(c=g,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(_t(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,p))}a[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(_t(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends ei{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Ee){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),g=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*g+this.aX,c=d*g+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ul=class extends Vr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Dh(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,g){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+g)+(l-o)/g;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var If=new W,Df=new W,Zu=new Dh,Ku=new Dh,Ju=new Dh,Ol=class extends ei{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new W){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),c=Df);let g=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(If.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=If),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(g),u),_=Math.pow(g.distanceToSquared(d),u),f=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),f<1e-4&&(f=_),Zu.initNonuniformCatmullRom(c.x,g.x,d.x,h.x,p,_,f),Ku.initNonuniformCatmullRom(c.y,g.y,d.y,h.y,p,_,f),Ju.initNonuniformCatmullRom(c.z,g.z,d.z,h.z,p,_,f)}else this.curveType==="catmullrom"&&(Zu.initCatmullRom(c.x,g.x,d.x,h.x,this.tension),Ku.initCatmullRom(c.y,g.y,d.y,h.y,this.tension),Ju.initCatmullRom(c.z,g.z,d.z,h.z,this.tension));return n.set(Zu.calc(l),Ku.calc(l),Ju.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new W().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Nf(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function $g(i,e){let t=1-i;return t*t*e}function Zg(i,e){return 2*(1-i)*i*e}function Kg(i,e){return i*i*e}function Aa(i,e,t,n){return $g(i,e)+Zg(i,t)+Kg(i,n)}function Jg(i,e){let t=1-i;return t*t*t*e}function jg(i,e){let t=1-i;return 3*t*t*i*e}function Qg(i,e){return 3*(1-i)*i*i*e}function ev(i,e){return i*i*i*e}function Ra(i,e,t,n,s){return Jg(i,e)+jg(i,t)+Qg(i,n)+ev(i,s)}var Va=class extends ei{constructor(e=new Ee,t=new Ee,n=new Ee,s=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,s.x,r.x,a.x,o.x),Ra(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},kl=class extends ei{constructor(e=new W,t=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ra(e,s.x,r.x,a.x,o.x),Ra(e,s.y,r.y,a.y,o.y),Ra(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends ei{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends ei{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends ei{constructor(e=new Ee,t=new Ee,n=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ee){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(e,s.x,r.x,a.x),Aa(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zl=class extends ei{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Aa(e,s.x,r.x,a.x),Aa(e,s.y,r.y,a.y),Aa(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Nf(o,l.x,c.x,h.x,g.x),Nf(o,l.y,c.y,h.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ee().fromArray(s))}return this}},nh=Object.freeze({__proto__:null,ArcCurve:Ul,CatmullRomCurve3:Ol,CubicBezierCurve:Va,CubicBezierCurve3:kl,EllipseCurve:Vr,LineCurve:Ga,LineCurve3:Bl,QuadraticBezierCurve:Wa,QuadraticBezierCurve3:zl,SplineCurve:qa}),Hl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new nh[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Xa=class extends Hl{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Wa(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Va(this.currentPoint.clone(),new Ee(e,t),new Ee(n,s),new Ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Vr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let g=c.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},is=class extends Xa{constructor(e){super(e),this.uuid=Jr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Xa().fromJSON(s))}return this}};function tv(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Ep(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=av(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,g=l;for(let d=t;d<s;d+=t){let u=i[d],p=i[d+1];u<o&&(o=u),p<l&&(l=p),u>h&&(h=u),p>g&&(g=p)}c=Math.max(h-o,g-l),c=c!==0?32767/c:0}return Ya(r,a,t,o,l,c,0),a}function Ep(i,e,t,n,s){let r;if(s===vv(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Ff(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Ff(a/n|0,i[a],i[a+1],r);return r&&Gr(r,r.next)&&(Za(r),r=r.next),r}function ir(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Gr(t,t.next)||en(t.prev,t,t.next)===0)){if(Za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Ya(i,e,t,n,s,r,a){if(!i)return;!a&&r&&hv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?iv(i,n,s,r):nv(i)){e.push(l.i,i.i,c.i),Za(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sv(ir(i),e),Ya(i,e,t,n,s,r,2)):a===2&&rv(i,e,t,n,s,r):Ya(ir(i),e,t,n,s,r,1);break}}}function nv(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),g=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=g&&p.y<=u&&Ta(s,o,r,l,a,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function iv(i,e,t,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,g=r.y,d=a.y,u=Math.min(o,l,c),p=Math.min(h,g,d),_=Math.max(o,l,c),f=Math.max(h,g,d),m=ih(u,p,e,t,n),x=ih(_,f,e,t,n),S=i.prevZ,M=i.nextZ;for(;S&&S.z>=m&&M&&M.z<=x;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=f&&S!==s&&S!==a&&Ta(o,h,l,g,c,d,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=u&&M.x<=_&&M.y>=p&&M.y<=f&&M!==s&&M!==a&&Ta(o,h,l,g,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=m;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=f&&S!==s&&S!==a&&Ta(o,h,l,g,c,d,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=_&&M.y>=p&&M.y<=f&&M!==s&&M!==a&&Ta(o,h,l,g,c,d,M.x,M.y)&&en(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function sv(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Gr(n,s)&&Ap(n,t,t.next,s)&&$a(n,s)&&$a(s,n)&&(e.push(n.i,t.i,s.i),Za(t),Za(t.next),t=i=s),t=t.next}while(t!==i);return ir(t)}function rv(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pv(a,o)){let l=Rp(a,o);a=ir(a,a.next),l=ir(l,l.next),Ya(a,e,t,n,s,r,0),Ya(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function av(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=Ep(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fv(c))}s.sort(ov);for(let r=0;r<s.length;r++)t=lv(s[r],t);return t}function ov(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function lv(i,e){let t=cv(i,e);if(!t)return e;let n=Rp(t,i);return ir(n,n.next),ir(t,t.next)}function cv(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Gr(i,t))return t;do{if(Gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,a=t.x<t.next.x?t:t.next,g===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Tp(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);$a(t,i)&&(g<h||g===h&&(t.x>a.x||t.x===a.x&&uv(a,t)))&&(a=t,h=g)}t=t.next}while(t!==o);return a}function uv(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function hv(i,e,t,n){let s=i;do s.z===0&&(s.z=ih(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dv(s)}function dv(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function ih(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function fv(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Tp(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ta(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Tp(i,e,t,n,s,r,a,o)}function pv(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!mv(i,e)&&($a(i,e)&&$a(e,i)&&gv(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||Gr(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Gr(i,e){return i.x===e.x&&i.y===e.y}function Ap(i,e,t,n){let s=cl(en(i,e,t)),r=cl(en(i,e,n)),a=cl(en(t,n,i)),o=cl(en(t,n,e));return!!(s!==r&&a!==o||s===0&&ll(i,t,e)||r===0&&ll(i,n,e)||a===0&&ll(t,i,n)||o===0&&ll(t,e,n))}function ll(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function cl(i){return i>0?1:i<0?-1:0}function mv(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Ap(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $a(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function gv(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Rp(i,e){let t=sh(i.i,i.x,i.y),n=sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ff(i,e,t,n){let s=sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vv(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var rh=class{static triangulate(e,t,n=2){return tv(e,t,n)}},js=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Uf(e),Of(n,e);let a=e.length;t.forEach(Uf);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Of(n,t[l]);let o=rh.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Uf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Of(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Rs=class i extends Mt{constructor(e=new is([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new pt(s,3)),this.setAttribute("uv",new pt(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,f=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:xv,S,M=!1,T,b,v,y;if(m){S=m.getSpacedPoints(h),M=!0,d=!1;let V=m.isCatmullRomCurve3?m.closed:!1;T=m.computeFrenetFrames(h,V),b=new W,v=new W,y=new W}d||(f=0,u=0,p=0,_=0);let L=o.extractPoints(c),w=L.shape,P=L.holes;!js.isClockWise(w)&&(w=w.reverse());for(let V=0,$=P.length;V<$;V++){let J=P[V];js.isClockWise(J)&&(P[V]=J.reverse())}function E(V){let J=10000000000000001e-36,ce=V[0];for(let se=1;se<=V.length;se++){let Se=se%V.length,we=V[Se],ze=we.x-ce.x,Ue=we.y-ce.y,Ae=ze*ze+Ue*Ue,G=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ce.x),Math.abs(ce.y)),yt=J*G*G;if(Ae<=yt){V.splice(Se,1),se--;continue}ce=we}}E(w),P.forEach(E);let D=P.length,F=w;for(let V=0;V<D;V++){let $=P[V];w=w.concat($)}function O(V,$,J){return $||tt("ExtrudeGeometry: vec does not exist"),V.clone().addScaledVector($,J)}let N=w.length;function B(V,$,J){let ce,se,Se,we=V.x-$.x,ze=V.y-$.y,Ue=J.x-V.x,Ae=J.y-V.y,G=we*we+ze*ze,yt=we*Ae-ze*Ue;if(Math.abs(yt)>Number.EPSILON){let Ve=Math.sqrt(G),nt=Math.sqrt(Ue*Ue+Ae*Ae),Me=$.x-ze/Ve,rt=$.y+we/Ve,We=J.x-Ae/nt,Ge=J.y+Ue/nt,I=((We-Me)*Ae-(Ge-rt)*Ue)/(we*Ae-ze*Ue);ce=Me+we*I-V.x,se=rt+ze*I-V.y;let A=ce*ce+se*se;if(A<=2)return new Ee(ce,se);Se=Math.sqrt(A/2)}else{let Ve=!1;we>Number.EPSILON?Ue>Number.EPSILON&&(Ve=!0):we<-Number.EPSILON?Ue<-Number.EPSILON&&(Ve=!0):Math.sign(ze)===Math.sign(Ae)&&(Ve=!0),Ve?(ce=-ze,se=we,Se=Math.sqrt(G)):(ce=we,se=ze,Se=Math.sqrt(G/2))}return new Ee(ce/Se,se/Se)}let k=[];for(let V=0,$=F.length,J=$-1,ce=V+1;V<$;V++,J++,ce++)J===$&&(J=0),ce===$&&(ce=0),k[V]=B(F[V],F[J],F[ce]);let j=[],U,X=k.concat();for(let V=0,$=D;V<$;V++){let J=P[V];U=[];for(let ce=0,se=J.length,Se=se-1,we=ce+1;ce<se;ce++,Se++,we++)Se===se&&(Se=0),we===se&&(we=0),U[ce]=B(J[ce],J[Se],J[we]);j.push(U),X=X.concat(U)}let K;if(f===0)K=js.triangulateShape(F,P);else{let V=[],$=[];for(let J=0;J<f;J++){let ce=J/f,se=u*Math.cos(ce*Math.PI/2),Se=p*Math.sin(ce*Math.PI/2)+_;for(let we=0,ze=F.length;we<ze;we++){let Ue=O(F[we],k[we],Se);le(Ue.x,Ue.y,-se),ce===0&&V.push(Ue)}for(let we=0,ze=D;we<ze;we++){let Ue=P[we];U=j[we];let Ae=[];for(let G=0,yt=Ue.length;G<yt;G++){let Ve=O(Ue[G],U[G],Se);le(Ve.x,Ve.y,-se),ce===0&&Ae.push(Ve)}ce===0&&$.push(Ae)}}K=js.triangulateShape(V,$)}let H=K.length,te=p+_;for(let V=0;V<N;V++){let $=d?O(w[V],X[V],te):w[V];M?(v.copy(T.normals[0]).multiplyScalar($.x),b.copy(T.binormals[0]).multiplyScalar($.y),y.copy(S[0]).add(v).add(b),le(y.x,y.y,y.z)):le($.x,$.y,0)}for(let V=1;V<=h;V++)for(let $=0;$<N;$++){let J=d?O(w[$],X[$],te):w[$];M?(v.copy(T.normals[V]).multiplyScalar(J.x),b.copy(T.binormals[V]).multiplyScalar(J.y),y.copy(S[V]).add(v).add(b),le(y.x,y.y,y.z)):le(J.x,J.y,g/h*V)}for(let V=f-1;V>=0;V--){let $=V/f,J=u*Math.cos($*Math.PI/2),ce=p*Math.sin($*Math.PI/2)+_;for(let se=0,Se=F.length;se<Se;se++){let we=O(F[se],k[se],ce);le(we.x,we.y,g+J)}for(let se=0,Se=P.length;se<Se;se++){let we=P[se];U=j[se];for(let ze=0,Ue=we.length;ze<Ue;ze++){let Ae=O(we[ze],U[ze],ce);M?le(Ae.x,Ae.y+S[h-1].y,S[h-1].x+J):le(Ae.x,Ae.y,g+J)}}}q(),ne();function q(){let V=s.length/3;if(d){let $=0,J=N*$;for(let ce=0;ce<H;ce++){let se=K[ce];xe(se[2]+J,se[1]+J,se[0]+J)}$=h+f*2,J=N*$;for(let ce=0;ce<H;ce++){let se=K[ce];xe(se[0]+J,se[1]+J,se[2]+J)}}else{for(let $=0;$<H;$++){let J=K[$];xe(J[2],J[1],J[0])}for(let $=0;$<H;$++){let J=K[$];xe(J[0]+N*h,J[1]+N*h,J[2]+N*h)}}n.addGroup(V,s.length/3-V,0)}function ne(){let V=s.length/3,$=0;oe(F,$),$+=F.length;for(let J=0,ce=P.length;J<ce;J++){let se=P[J];oe(se,$),$+=se.length}n.addGroup(V,s.length/3-V,1)}function oe(V,$){let J=V.length;for(;--J>=0;){let ce=J,se=J-1;se<0&&(se=V.length-1);for(let Se=0,we=h+f*2;Se<we;Se++){let ze=N*Se,Ue=N*(Se+1),Ae=$+ce+ze,G=$+se+ze,yt=$+se+Ue,Ve=$+ce+Ue;fe(Ae,G,yt,Ve)}}}function le(V,$,J){l.push(V),l.push($),l.push(J)}function xe(V,$,J){Y(V),Y($),Y(J);let ce=s.length/3,se=x.generateTopUV(n,s,ce-3,ce-2,ce-1);ee(se[0]),ee(se[1]),ee(se[2])}function fe(V,$,J,ce){Y(V),Y($),Y(ce),Y($),Y(J),Y(ce);let se=s.length/3,Se=x.generateSideWallUV(n,s,se-6,se-3,se-2,se-1);ee(Se[0]),ee(Se[1]),ee(Se[3]),ee(Se[1]),ee(Se[2]),ee(Se[3])}function Y(V){s.push(l[V*3+0]),s.push(l[V*3+1]),s.push(l[V*3+2])}function ee(V){r.push(V.x),r.push(V.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return yv(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nh[s.type]().fromJSON(s)),new i(n,e.options)}},xv={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Ee(r,a),new Ee(o,l),new Ee(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],g=e[n*3+2],d=e[s*3],u=e[s*3+1],p=e[s*3+2],_=e[r*3],f=e[r*3+1],m=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Ee(a,1-l),new Ee(c,1-g),new Ee(d,1-p),new Ee(_,1-m)]:[new Ee(o,1-l),new Ee(h,1-g),new Ee(u,1-p),new Ee(f,1-m)]}};function yv(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ka=class i extends Fl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ss=class i extends Mt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=e/o,d=t/l,u=[],p=[],_=[],f=[];for(let m=0;m<h;m++){let x=m*d-a;for(let S=0;S<c;S++){let M=S*g-r;p.push(M,-x,0),_.push(0,0,1),f.push(S/o),f.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<o;x++){let S=x+c*m,M=x+c*(m+1),T=x+1+c*(m+1),b=x+1+c*m;u.push(S,M,b),u.push(M,T,b)}this.setIndex(u),this.setAttribute("position",new pt(p,3)),this.setAttribute("normal",new pt(_,3)),this.setAttribute("uv",new pt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kf(s))s.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Fn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function kf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function _v(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:bt.workingColorSpace}var Cp={clone:ur,merge:Fn},Mv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ut=class extends Es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mv,this.fragmentShader=Sv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=_v(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ct().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new lt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ze().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Vl=class extends ut{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Gl=class extends Es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wl=class extends Es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Nr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Cs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ql=class extends Cs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qu,endingEnd:Qu}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:r=e,o=2*t-n;break;case th:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:a=e,l=2*n-t;break;case th:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(n-t)/(s-t),_=p*p,f=_*p,m=-d*f+2*d*_-d*p,x=(1+d)*f+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-u)*f+(1.5+u)*_+.5*p,M=u*f-u*_;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+x*a[c+T]+S*a[l+T]+M*a[g+T];return r}},Xl=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),g=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*g+a[l+d]*h;return r}},Yl=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},$l=class extends Cs{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let p=(n-t)/(s-t),_=1-p;for(let f=0;f!==o;++f)r[f]=a[c+f]*_+a[l+f]*p;return r}let d=o*2,u=e-1;for(let p=0;p!==o;++p){let _=a[c+p],f=a[l+p],m=u*d+p*2,x=g[m],S=g[m+1],M=e*d+p*2,T=h[M],b=h[M+1],v=wv(n,t,x,T,s);r[p]=Lp(v,_,S,b,f)}return r}};function Lp(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bv(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function wv(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Lp(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bv(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ti=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ul(e.settings)&&(n.settings={inTangents:Nr(e.settings.inTangents,Array),outTangents:Nr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Xl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ql(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new $l(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case wl:t=this.InterpolantFactoryMethodLinear;break;case pl:t=this.InterpolantFactoryMethodSmooth;break;case ju:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return et("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return wl;case this.InterpolantFactoryMethodSmooth:return pl;case this.InterpolantFactoryMethodBezier:return ju}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ul(this.settings)&&(Bf(this.settings.inTangents,e),Bf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ul(this.settings)&&(zf(this.settings.inTangents,e),zf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&wg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===pl,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,d=g-n,u=g+n;for(let p=0;p!==n;++p){let _=t[g+p];if(_!==t[d+p]||_!==t[u+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,d=a*n;for(let u=0;u!==n;++u)t[d+u]=t[g+u]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ul(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Bf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function zf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=wl;var Ls=class extends ti{constructor(e,t,n){super(e,t,n)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ca;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Zl=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}};Zl.prototype.ValueTypeName="color";var Kl=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}};Kl.prototype.ValueTypeName="number";var Jl=class extends Cs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)ht.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ja=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends ti{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ca;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends ti{constructor(e,t,n,s){super(e,t,n,s)}};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,d=c.length;g<d;g+=2){let u=c[g],p=c[g+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pp=new Ql,ec=class{constructor(e){this.manager=e!==void 0?e:Pp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var hl=new W,dl=new ht,Ri=new W,yi=class extends xi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hl,dl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,Ri.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hl,dl,Ri),Ri.x===1&&Ri.y===1&&Ri.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hl,dl,Ri.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new W,Hf=new Ee,Vf=new Ee,Bn=class extends yi{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=El*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Eu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return El*2*Math.atan(Math.tan(Eu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,Hf,Vf),t.subVectors(Vf,Hf)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Eu*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Wr=class extends yi{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var sr=class extends Mt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Fr=-90,Ur=1,qr=class extends xi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Bn(Fr,Ur,e,t);s.layers=this.layers,this.add(s);let r=new Bn(Fr,Ur,e,t);r.layers=this.layers,this.add(r);let a=new Bn(Fr,Ur,e,t);a.layers=this.layers,this.add(a);let o=new Bn(Fr,Ur,e,t);o.layers=this.layers,this.add(o);let l=new Bn(Fr,Ur,e,t);l.layers=this.layers,this.add(l);let c=new Bn(Fr,Ur,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,d,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},tc=class extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Fh="\\[\\]\\.:\\/",Ev=new RegExp("["+Fh+"]","g"),Uh="[^"+Fh+"]",Tv="[^"+Fh.replace("\\.","")+"]",Av=/((?:WC+[\/:])*)/.source.replace("WC",Uh),Rv=/(WCOD+)?/.source.replace("WCOD",Tv),Cv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Lv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Pv=new RegExp("^"+Av+Rv+Cv+Lv+"$"),Iv=["material","materials","bones","map"],fl=["__proto__","constructor","prototype"],ah=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ev,"")}static parseTrackName(e){let t=Pv.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Iv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){et("PropertyBinding: No target node found for track: "+this.path+".");return}if(fl.includes(n)||fl.includes(t.objectIndex)||fl.includes(s)||fl.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=ah;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ib=new Float32Array(1);var oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var es=Dv();function Dv(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Nv(i){Math.abs(i)>65504&&et("DataUtils.toHalfFloat(): Value out of range."),i=_t(i,-65504,65504),es.floatView[0]=i;let e=es.uint32View[0],t=e>>23&511;return es.baseTable[t]+((e&8388607)>>es.shiftTable[t])}function Fv(i){let e=i>>10;return es.uint32View[0]=es.mantissaTable[es.offsetTable[e]+(i&1023)]+es.exponentTable[e],es.floatView[0]}var Is=class{static toHalfFloat(e){return Nv(e)}static fromHalfFloat(e){return Fv(e)}};function Oh(i,e,t,n){let s=Uv(n);switch(t){case Eh:return i*e;case oi:return i*e/s.components*s.byteLength;case ac:return i*e/s.components*s.byteLength;case Gn:return i*e*2/s.components*s.byteLength;case oc:return i*e*2/s.components*s.byteLength;case Th:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case cr:return i*e*4/s.components*s.byteLength;case io:case so:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cc:case hc:return Math.max(i,16)*Math.max(e,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(e,8)/2;case dc:case fc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pc:case oo:case vc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Sc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case bc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ic:case Dc:case Nc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fc:case Uc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case lo:case Oc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Uv(i){switch(i){case En:case to:return{byteLength:1,components:1};case Kr:case no:case tn:return{byteLength:2,components:1};case sc:case rc:return{byteLength:2,components:4};case _i:case ic:case an:return{byteLength:4,components:1};case bh:case wh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Qp(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kv(i){let e=new WeakMap;function t(l,c){let h=l.array,g=l.usage,d=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,g),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let g=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,g);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],f=d[p];f.start<=_.start+_.count+1?_.count=Math.max(_.count,f.start+f.count-_.start):(++u,d[u]=f)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let f=d[p];i.bufferSubData(h,f.start*g.BYTES_PER_ELEMENT,g,f.start,f.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Bv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zv=`#ifdef USE_ALPHAHASH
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
#endif`,Hv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qv=`#ifdef USE_AOMAP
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
#endif`,Xv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yv=`#ifdef USE_BATCHING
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
#endif`,$v=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,jv=`#ifdef USE_IRIDESCENCE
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
#endif`,Qv=`#ifdef USE_BUMPMAP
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
#endif`,ex=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ax=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lx=`#define PI 3.141592653589793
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
} // validated`,cx=`vec3 transformedNormal = objectNormal;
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
#endif`,ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,dx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,px="gl_FragColor = linearToOutputTexel( gl_FragColor );",mx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xx=`#ifdef USE_ENVMAP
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
#endif`,yx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_x=`#ifdef USE_ENVMAP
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
#endif`,Mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ex=`#ifdef USE_GRADIENTMAP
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
}`,Tx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ax=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lx=`#ifdef USE_ANISOTROPY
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
#endif`,Px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ix=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fx=`PhysicalMaterial material;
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
#endif`,Ux=`uniform sampler2D dfgLUT;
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
}`,Ox=`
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
#endif`,kx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,Zx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Qx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ey=`#ifdef USE_MORPHTARGETS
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
#endif`,ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ny=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,iy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,oy=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,my=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_y=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,by=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ey=`#ifdef USE_SKINNING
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
#endif`,Ty=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ay=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ly=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Py=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Iy=`#ifdef USE_TRANSMISSION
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
#endif`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ky=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,By=`uniform sampler2D t2D;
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`uniform float backgroundBlurriness;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`#include <common>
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
}`,qy=`#if DEPTH_PACKING == 3200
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
}`,Xy=`#define DISTANCE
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
}`,Yy=`#define DISTANCE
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
}`,$y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ky=`uniform float scale;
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
}`,Jy=`uniform vec3 diffuse;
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
}`,jy=`#include <common>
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
}`,Qy=`uniform vec3 diffuse;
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
}`,e_=`#define LAMBERT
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define MATCAP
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
}`,i_=`#define MATCAP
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
}`,s_=`#define NORMAL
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
}`,r_=`#define NORMAL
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
}`,a_=`#define PHONG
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
}`,o_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,c_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,h_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,f_=`uniform vec3 diffuse;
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
}`,p_=`#include <common>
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
}`,m_=`uniform vec3 color;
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
}`,g_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,gt={alphahash_fragment:Bv,alphahash_pars_fragment:zv,alphamap_fragment:Hv,alphamap_pars_fragment:Vv,alphatest_fragment:Gv,alphatest_pars_fragment:Wv,aomap_fragment:qv,aomap_pars_fragment:Xv,batching_pars_vertex:Yv,batching_vertex:$v,begin_vertex:Zv,beginnormal_vertex:Kv,bsdfs:Jv,iridescence_fragment:jv,bumpmap_pars_fragment:Qv,clipping_planes_fragment:ex,clipping_planes_pars_fragment:tx,clipping_planes_pars_vertex:nx,clipping_planes_vertex:ix,color_fragment:sx,color_pars_fragment:rx,color_pars_vertex:ax,color_vertex:ox,common:lx,defaultnormal_vertex:cx,displacementmap_pars_vertex:ux,displacementmap_vertex:hx,emissivemap_fragment:dx,emissivemap_pars_fragment:fx,colorspace_fragment:px,colorspace_pars_fragment:mx,envmap_fragment:gx,envmap_common_pars_fragment:vx,envmap_pars_fragment:xx,envmap_pars_vertex:yx,envmap_physical_pars_fragment:Lx,envmap_vertex:_x,fog_vertex:Mx,fog_pars_vertex:Sx,fog_fragment:bx,fog_pars_fragment:wx,gradientmap_pars_fragment:Ex,lightmap_pars_fragment:Tx,lights_lambert_fragment:Ax,lights_lambert_pars_fragment:Rx,lights_pars_begin:Cx,lights_toon_fragment:Px,lights_toon_pars_fragment:Ix,lights_phong_fragment:Dx,lights_phong_pars_fragment:Nx,lights_physical_fragment:Fx,lights_physical_pars_fragment:Ux,lights_fragment_begin:Ox,lights_fragment_maps:kx,lights_fragment_end:Bx,lightprobes_pars_fragment:zx,logdepthbuf_fragment:Hx,logdepthbuf_pars_fragment:Vx,logdepthbuf_pars_vertex:Gx,logdepthbuf_vertex:Wx,map_fragment:qx,map_pars_fragment:Xx,map_particle_fragment:Yx,map_particle_pars_fragment:$x,metalnessmap_fragment:Zx,metalnessmap_pars_fragment:Kx,morphinstance_vertex:Jx,morphcolor_vertex:jx,morphnormal_vertex:Qx,morphtarget_pars_vertex:ey,morphtarget_vertex:ty,normal_fragment_begin:ny,normal_fragment_maps:iy,normal_pars_fragment:sy,normal_pars_vertex:ry,normal_vertex:ay,normalmap_pars_fragment:oy,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:cy,clearcoat_pars_fragment:uy,iridescence_pars_fragment:hy,opaque_fragment:dy,packing:fy,premultiplied_alpha_fragment:py,project_vertex:my,dithering_fragment:gy,dithering_pars_fragment:vy,roughnessmap_fragment:xy,roughnessmap_pars_fragment:yy,shadowmap_pars_fragment:_y,shadowmap_pars_vertex:My,shadowmap_vertex:Sy,shadowmask_pars_fragment:by,skinbase_vertex:wy,skinning_pars_vertex:Ey,skinning_vertex:Ty,skinnormal_vertex:Ay,specularmap_fragment:Ry,specularmap_pars_fragment:Cy,tonemapping_fragment:Ly,tonemapping_pars_fragment:Py,transmission_fragment:Iy,transmission_pars_fragment:Dy,uv_pars_fragment:Ny,uv_pars_vertex:Fy,uv_vertex:Uy,worldpos_vertex:Oy,background_vert:ky,background_frag:By,backgroundCube_vert:zy,backgroundCube_frag:Hy,cube_vert:Vy,cube_frag:Gy,depth_vert:Wy,depth_frag:qy,distance_vert:Xy,distance_frag:Yy,equirect_vert:$y,equirect_frag:Zy,linedashed_vert:Ky,linedashed_frag:Jy,meshbasic_vert:jy,meshbasic_frag:Qy,meshlambert_vert:e_,meshlambert_frag:t_,meshmatcap_vert:n_,meshmatcap_frag:i_,meshnormal_vert:s_,meshnormal_frag:r_,meshphong_vert:a_,meshphong_frag:o_,meshphysical_vert:l_,meshphysical_frag:c_,meshtoon_vert:u_,meshtoon_frag:h_,points_vert:d_,points_frag:f_,shadow_vert:p_,shadow_frag:m_,sprite_vert:g_,sprite_frag:v_},fo=class extends zt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ba(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new As(5,5,5),r=new ut({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zn,blending:rr});r.uniforms.tEquirect.value=t;let a=new mt(s,r),o=t.minFilter;return t.minFilter===wn&&(t.minFilter=Ft),new qr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Hc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qr(1,10,null),this._boxMesh=new mt(new As(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===rs||e.mapping===Ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ip(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vc(i,e,t){return new fo(i,{minFilter:wn,generateMipmaps:e,type:tn,colorSpace:Qs,depthBuffer:t})}function Qr(i,e,t){return new ut({name:i,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:zn,blending:rr,depthTest:!1,depthWrite:!1})}function Ip(i){return Qr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dp(i){return Qr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var x_=256,Np=256,y_=512,zh=class{constructor(e){this._cubeMapGenerator=new Hc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(kc(6/r),16),x_),o=Math.min(2*a,Np),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vc(a,!1,!1),n.texture.minFilter=Ft);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=__());let d=this._blurMaterial.uniforms;return d.envMap.value=g.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(g.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===rs||e.mapping===Ns?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(kc(s),Np),y_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function __(){return Qr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new Ct(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ct(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ct(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ct(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},Oi={basic:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Fn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)},specular:{value:new Ct(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Fn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Fn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ct(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Fn([Be.points,Be.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Fn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Fn([Be.common,Be.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Fn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Fn([Be.sprite,Be.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Fn([Be.common,Be.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Fn([Be.lights,Be.fog,{color:{value:new Ct(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Oi.physical={uniforms:Fn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new lt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ct(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ct(0)},specularColor:{value:new Ct(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};var Bc={r:0,b:0,g:0},M_=new Ze,em=new lt;em.set(-1,0,0,0,1,0,0,0,1);function S_(i,e,t,n,s,r){let a=new Ct(0),o=s===!0?0:1,l,c,h=null,g=0,d=null,u=new WeakMap,p=null;function _(T){let b=T.isScene===!0?T.background:null;if(b&&b.isTexture){let v=b.mapping;(v===rs||v===Ns||v===Qa||v===eo)&&T.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=f(T):b=e.get(b)}return b}function f(T){let b=T.background,v=u.get(T);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(T,v));let y=T.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==y){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new zh(i)),v.renderTarget=p.fromTexture(b,y,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=y}return v.renderTarget.texture}function m(T){let b=!1,v=_(T);v===null?S(a,o):v&&v.isColor&&(S(v,1),b=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(T,b){let v=_(b);v&&v.isCubeTexture?(c===void 0&&(c=new mt(new As(1,1,1),new ut({name:"BackgroundCubeMaterial",uniforms:ur(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(y,L,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(M_.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(em),c.material.toneMapped=bt.getTransfer(v.colorSpace)!==kt,(h!==v||g!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,g=v.version,d=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new mt(new ss(2,2),new ut({name:"BackgroundMaterial",uniforms:ur(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=bt.getTransfer(v.colorSpace)!==kt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||g!==v.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,g=v.version,d=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function S(T,b){T.getRGB(Bc,Nh(i)),t.buffers.color.setClear(Bc.r,Bc.g,Bc.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),o=b,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(T){o=T,S(a,o)},render:m,addToRenderList:x,dispose:M}}function b_(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(P,R,E,D,F){let O=!1,N=g(P,D,E,R);r!==N&&(r=N,c(r.object)),O=u(P,D,E,F),O&&p(P,D,E,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(P,R,E,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function g(P,R,E,D){let F=D.wireframe===!0,O=n[R.id];O===void 0&&(O={},n[R.id]=O);let N=P.isInstancedMesh===!0?P.id:0,B=O[N];B===void 0&&(B={},O[N]=B);let k=B[E.id];k===void 0&&(k={},B[E.id]=k);let j=k[F];return j===void 0&&(j=d(l()),k[F]=j),j}function d(P){let R=[],E=[],D=[];for(let F=0;F<t;F++)R[F]=0,E[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:D,object:P,attributes:{},index:null}}function u(P,R,E,D){let F=r.attributes,O=R.attributes,N=0,B=E.getAttributes();for(let k in B)if(B[k].location>=0){let U=F[k],X=O[k];if(X===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),U===void 0||U.attribute!==X||X&&U.data!==X.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function p(P,R,E,D){let F={},O=R.attributes,N=0,B=E.getAttributes();for(let k in B)if(B[k].location>=0){let U=O[k];U===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let X={};X.attribute=U,U&&U.data&&(X.data=U.data),F[k]=X,N++}r.attributes=F,r.attributesNum=N,r.index=D}function _(){let P=r.newAttributes;for(let R=0,E=P.length;R<E;R++)P[R]=0}function f(P){m(P,0)}function m(P,R){let E=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;E[P]=1,D[P]===0&&(i.enableVertexAttribArray(P),D[P]=1),F[P]!==R&&(i.vertexAttribDivisor(P,R),F[P]=R)}function x(){let P=r.newAttributes,R=r.enabledAttributes;for(let E=0,D=R.length;E<D;E++)R[E]!==P[E]&&(i.disableVertexAttribArray(E),R[E]=0)}function S(P,R,E,D,F,O,N){N===!0?i.vertexAttribIPointer(P,R,E,F,O):i.vertexAttribPointer(P,R,E,D,F,O)}function M(P,R,E,D){_();let F=D.attributes,O=E.getAttributes(),N=R.defaultAttributeValues;for(let B in O){let k=O[B];if(k.location>=0){let j=F[B];if(j===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(j=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(j=P.instanceColor)),j!==void 0){let U=j.normalized,X=j.itemSize,K=e.get(j);if(K===void 0)continue;let H=K.buffer,te=K.type,q=K.bytesPerElement,ne=te===i.INT||te===i.UNSIGNED_INT||j.gpuType===ic;if(j.isInterleavedBufferAttribute){let oe=j.data,le=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,xe=j.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let fe=0;fe<k.locationSize;fe++)m(k.location+fe,oe.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let fe=0;fe<k.locationSize;fe++)f(k.location+fe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let fe=0;fe<k.locationSize;fe++)S(k.location+fe,X/k.locationSize,te,U,le*q,(xe+X/k.locationSize*fe)*q,ne)}else{if(j.isInstancedBufferAttribute){for(let oe=0;oe<k.locationSize;oe++)m(k.location+oe,j.meshPerAttribute);P.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let oe=0;oe<k.locationSize;oe++)f(k.location+oe);i.bindBuffer(i.ARRAY_BUFFER,H);for(let oe=0;oe<k.locationSize;oe++)S(k.location+oe,X/k.locationSize,te,U,X*q,X/k.locationSize*oe*q,ne)}}else if(N!==void 0){let U=N[B];if(U!==void 0)switch(U.length){case 2:i.vertexAttrib2fv(k.location,U);break;case 3:i.vertexAttrib3fv(k.location,U);break;case 4:i.vertexAttrib4fv(k.location,U);break;default:i.vertexAttrib1fv(k.location,U)}}}}x()}function T(){L();for(let P in n){let R=n[P];for(let E in R){let D=R[E];for(let F in D){let O=D[F];for(let N in O)h(O[N].object),delete O[N];delete D[F]}}delete n[P]}}function b(P){if(n[P.id]===void 0)return;let R=n[P.id];for(let E in R){let D=R[E];for(let F in D){let O=D[F];for(let N in O)h(O[N].object),delete O[N];delete D[F]}}delete n[P.id]}function v(P){for(let R in n){let E=n[R];for(let D in E){let F=E[D];if(F[P.id]===void 0)continue;let O=F[P.id];for(let N in O)h(O[N].object),delete O[N];delete F[P.id]}}}function y(P){for(let R in n){let E=n[R],D=P.isInstancedMesh===!0?P.id:0,F=E[D];if(F!==void 0){for(let O in F){let N=F[O];for(let B in N)h(N[B].object),delete N[B];delete F[O]}delete E[D],Object.keys(E).length===0&&delete n[R]}}}function L(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:b,releaseStatesOfObject:y,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:f,disableUnusedAttributes:x}}function w_(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function E_(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==Cn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let y=v===tn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==En&&v!==an&&!y&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(et("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,maxSamples:T,samples:b}}function T_(i){let e=this,t=null,n=0,s=!1,r=!1,a=new vi,o=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,d){let u=g.length!==0||d||n!==0||s;return s=d,n=g.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,d){t=h(g,d,0)},this.setState=function(g,d,u){let p=g.clippingPlanes,_=g.clipIntersection,f=g.clipShadows,m=i.get(g);if(!s||p===null||p.length===0||r&&!f)r?h(null):c();else{let x=r?0:n,S=x*4,M=m.clippingState||null;l.value=M,M=h(p,d,S,u);for(let T=0;T!==S;++T)M[T]=t[T];m.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,d,u,p){let _=g!==null?g.length:0,f=null;if(_!==0){if(f=l.value,p!==!0||f===null){let m=u+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(f===null||f.length<m)&&(f=new Float32Array(m));for(let S=0,M=u;S!==_;++S,M+=4)a.copy(g[S]).applyMatrix4(x,o),a.normal.toArray(f,M),f[M+3]=a.constant}l.value=f,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,f}}var Fp=256,A_=3,R_=20,tm=256,nm=16,C_=3,L_=new W,P_=new Ct,Gc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Hc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=L_}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(P_));let f=new qr(n,s,h);return f.position.copy(o),f.update(l,e),l.autoClear=g,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Fp,kc(e))}_fromTexture(e,t){e.mapping===rs||e.mapping===Ns?this._setSize(e.image.length===0?Fp:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Vc(e,!1,!1),n=Math.log2(e)-A_;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=I_(),this._integrationMaterial=D_());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-C_)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(tm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=N_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function I_(){return Qr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tm}u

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
	`)}function D_(){return Qr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nm}},`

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
	`)}function N_(){return Qr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R_}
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
	`)}function F_(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Qa||u===eo)if(e.has(d)){let p=e.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new fo(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===Qa||u===eo,_=u===rs||u===Ns;if(p||_){let f=t.get(d),m=f!==void 0?f.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return n===null&&(n=new Gc(i)),f=p?n.fromEquirectangular(d,f):n.fromCubemap(d,f),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),f.texture;if(f!==void 0)return f.texture;{let x=d.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new Gc(i)),f=p?n.fromEquirectangular(d):n.fromCubemap(d),f.texture.pmremVersion=d.pmremVersion,t.set(d,f),d.addEventListener("dispose",h),f.texture):null}}}return d}function o(d,u){return u===Qa?d.mapping=rs:u===eo&&(d.mapping=Ns),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function U_(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Li("WebGLRenderer: "+n+" extension not supported."),s}}}function O_(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let f in p.attributes)e.remove(p.attributes[f]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let f in _)e.update(_[f],i.ARRAY_BUFFER)}function g(p){let _=p.index,f=p.attributes.position,m=0;if(f===void 0)return;let x=_!==null?_.count:f.count-1,S=f.count>=65535?Ua:Fa,M=new S(Math.ceil(x/3)*6,1),T=M.array;if(_!==null){let v=_.array;m=_.version;for(let y=0,L=0;y<x;y+=3){let w=v[y+0],P=v[y+1],R=v[y+2];T[L++]=w,T[L++]=P,T[L++]=P,T[L++]=R,T[L++]=R,T[L++]=w}}else{m=f.version;for(let v=0,y=0;v<x;v+=3){let L=v+0,w=v+1,P=v+2;T[y++]=L,T[y++]=w,T[y++]=w,T[y++]=P,T[y++]=P,T[y++]=L}}M.version=m;let b=r.get(p);b&&e.remove(b),r.set(p,M)}function d(p){let _=r.get(p);if(_){let f=p.index;f!==null&&_.version<f.version&&g(p)}else g(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function k_(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,d){i.drawElements(n,d,r,g*a),t.update(d,n,1)}function c(g,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,g*a,u),t.update(d,n,u))}function h(g,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,g,0,u);let _=0;for(let f=0;f<u;f++)_+=d[f];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function B_(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function z_(i,e,t){let n=new WeakMap,s=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==g){let L=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>e.maxTextureSize&&(T=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let b=new Float32Array(M*T*4*g),v=new er(b,M,T,g);v.type=an,v.needsUpdate=!0;let y=S*4;for(let w=0;w<g;w++){let P=f[w],R=m[w],E=x[w],D=M*T*4*w;for(let F=0;F<P.count;F++){let O=F*y;u===!0&&(s.fromBufferAttribute(P,F),b[D+O+0]=s.x,b[D+O+1]=s.y,b[D+O+2]=s.z,b[D+O+3]=0),p===!0&&(s.fromBufferAttribute(R,F),b[D+O+4]=s.x,b[D+O+5]=s.y,b[D+O+6]=s.z,b[D+O+7]=0),_===!0&&(s.fromBufferAttribute(E,F),b[D+O+8]=s.x,b[D+O+9]=s.y,b[D+O+10]=s.z,b[D+O+11]=E.itemSize===4?s.w:1)}}d={count:g,texture:v,size:new Ee(M,T)},n.set(o,d),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function H_(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,d=e.get(c,g);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var V_={[ph]:"LINEAR_TONE_MAPPING",[mh]:"REINHARD_TONE_MAPPING",[gh]:"CINEON_TONE_MAPPING",[vh]:"ACES_FILMIC_TONE_MAPPING",[yh]:"AGX_TONE_MAPPING",[_h]:"NEUTRAL_TONE_MAPPING",[xh]:"CUSTOM_TONE_MAPPING"};function G_(i,e,t,n,s,r){let a=new zt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Mt;h.setAttribute("position",new pt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pt([0,2,0,0,2,0],2));let g=new Vl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new mt(h,g),u=new Wr(-1,1,1,-1,0,1),p=null,_=null,f=!1,m,x=null,S=[],M=!1,T=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let y=0;y<S.length;y++){let L=S[y];L.setSize&&L.setSize(b,v)}},this.setEffects=function(b){S=b,M=S.length>0&&S[0].isRenderPass===!0;let v=a.width,y=a.height;S.length>0&&o===null&&(o=new zt(v,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}),l=new zt(v,y,{type:tn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(w=>w.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&c===null&&(c=new Qn(v,y),r===!0&&(c.format=Fi,c.type=lr)),a.dispose(),a.depthTexture=L?c:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let w=0;w<S.length;w++){let P=S[w];P.setSize&&P.setSize(v,y),L&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(b,v){if(f||b.toneMapping===ai&&S.length===0)return!1;if(x=v,v!==null){let y=v.width,L=v.height;(a.width!==y||a.height!==L)&&this.setSize(y,L)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ai,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,f=!0;let v=performance.now(),y=(v-T)/1e3;T=v;let L=a,w=o;for(let P=0;P<S.length;P++){let R=S[P];R.enabled!==!1&&(R.render(b,w,L,y),R.needsSwap!==!1&&(L=w,w=w===o?l:o))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,g.defines={},bt.getTransfer(p)===kt&&(g.defines.SRGB_TRANSFER="");let P=V_[_];P&&(g.defines[P]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(x),b.render(d,u),x=null,f=!1},this.isCompositing=function(){return f},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var im=new gn,sm=new Qn(1,1),rm=new Ha(1),am=new er,om=new Rl,lm=new Ba,Up=[],Op=[],kp=new Float32Array(16),Bp=new Float32Array(9),zp=new Float32Array(4);function ea(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Up[s];if(r===void 0&&(r=new Float32Array(s),Up[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function vn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function xn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function qc(i,e){let t=Op[e];t===void 0&&(t=new Int32Array(e),Op[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function W_(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2fv(this.addr,e),xn(t,e)}}function X_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;i.uniform3fv(this.addr,e),xn(t,e)}}function Y_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4fv(this.addr,e),xn(t,e)}}function $_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;zp.set(n),i.uniformMatrix2fv(this.addr,!1,zp),xn(t,n)}}function Z_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;Bp.set(n),i.uniformMatrix3fv(this.addr,!1,Bp),xn(t,n)}}function K_(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(vn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,n))return;kp.set(n),i.uniformMatrix4fv(this.addr,!1,kp),xn(t,n)}}function J_(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function j_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2iv(this.addr,e),xn(t,e)}}function Q_(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3iv(this.addr,e),xn(t,e)}}function e1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4iv(this.addr,e),xn(t,e)}}function t1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function n1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;i.uniform2uiv(this.addr,e),xn(t,e)}}function i1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;i.uniform3uiv(this.addr,e),xn(t,e)}}function s1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;i.uniform4uiv(this.addr,e),xn(t,e)}}function Xc(i){return i.version===0&&(i.compareFunction=Lh,i.needsUpdate=!0),i}function r1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xc(sm):r=im,t.setTexture2D(e||r,s)}function a1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||om,s)}function o1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xc(rm):r=lm,t.setTextureCube(e||r,s)}function l1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||am,s)}function c1(i){switch(i){case 5126:return W_;case 35664:return q_;case 35665:return X_;case 35666:return Y_;case 35674:return $_;case 35675:return Z_;case 35676:return K_;case 5124:case 35670:return J_;case 35667:case 35671:return j_;case 35668:case 35672:return Q_;case 35669:case 35673:return e1;case 5125:return t1;case 36294:return n1;case 36295:return i1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return r1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return l1}}function u1(i,e){i.uniform1fv(this.addr,e)}function h1(i,e){let t=ea(e,this.size,2);i.uniform2fv(this.addr,t)}function d1(i,e){let t=ea(e,this.size,3);i.uniform3fv(this.addr,t)}function f1(i,e){let t=ea(e,this.size,4);i.uniform4fv(this.addr,t)}function p1(i,e){let t=ea(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function m1(i,e){let t=ea(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function g1(i,e){let t=ea(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function v1(i,e){i.uniform1iv(this.addr,e)}function x1(i,e){i.uniform2iv(this.addr,e)}function y1(i,e){i.uniform3iv(this.addr,e)}function _1(i,e){i.uniform4iv(this.addr,e)}function M1(i,e){i.uniform1uiv(this.addr,e)}function S1(i,e){i.uniform2uiv(this.addr,e)}function b1(i,e){i.uniform3uiv(this.addr,e)}function w1(i,e){i.uniform4uiv(this.addr,e)}function E1(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xc(sm):a=im;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function T1(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||om,r[a])}function A1(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xc(rm):a=lm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function R1(i,e,t){let n=this.cache,s=e.length,r=qc(t,s);vn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||am,r[a])}function C1(i){switch(i){case 5126:return u1;case 35664:return h1;case 35665:return d1;case 35666:return f1;case 35674:return p1;case 35675:return m1;case 35676:return g1;case 5124:case 35670:return v1;case 35667:case 35671:return x1;case 35668:case 35672:return y1;case 35669:case 35673:return _1;case 5125:return M1;case 36294:return S1;case 36295:return b1;case 36296:return w1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return A1;case 36289:case 36303:case 36311:case 36292:return R1}}var Hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=c1(t.type)}},Vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=C1(t.type)}},Gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function Hp(i,e){i.seq.push(e),i.map[e.id]=e}function L1(i,e,t){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Hp(t,c===void 0?new Hh(o,i,e):new Vh(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Gh(o),Hp(t,g)),t=g}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);L1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vp(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var P1=37297,I1=0;function D1(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gp=new lt;function N1(i){bt._getMatrix(Gp,bt.workingColorSpace,i);let e=`mat3( ${Gp.elements.map(t=>t.toFixed(4))} )`;switch(bt.getTransfer(i)){case La:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+D1(i.getShaderSource(e),o)}else return r}function F1(i,e){let t=N1(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var U1={[ph]:"Linear",[mh]:"Reinhard",[gh]:"Cineon",[vh]:"ACESFilmic",[yh]:"AgX",[_h]:"Neutral",[xh]:"Custom"};function O1(i,e){let t=U1[e];return t===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zc=new W;function k1(){bt.getLuminanceCoefficients(zc);let i=zc.x.toFixed(4),e=zc.y.toFixed(4),t=zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function B1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ho).join(`
`)}function z1(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function H1(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ho(i){return i!==""}function qp(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xp(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var V1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wh(i){return i.replace(V1,G1)}function G1(i,e){let t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Wh(t)}var W1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yp(i){return i.replace(W1,q1)}function q1(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $p(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var X1={[ja]:"SHADOWMAP_TYPE_PCF",[Xr]:"SHADOWMAP_TYPE_VSM"};function Y1(i){return X1[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $1={[Ns]:"ENVMAP_MODE_REFRACTION"};function Z1(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$1[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var K1={[fh]:"ENVMAP_BLENDING_MULTIPLY",[lp]:"ENVMAP_BLENDING_MIX",[cp]:"ENVMAP_BLENDING_ADD"};function J1(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":K1[i.combine]||"ENVMAP_BLENDING_NONE"}function j1(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Y1(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Z1(t),g=J1(t),d=B1(t),u=z1(r),p=s.createProgram(),_,f,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ho).join(`
`),_.length>0&&(_+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ho).join(`
`),f.length>0&&(f+=`
`)):(_=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ho).join(`
`),f=[$p(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?gt.tonemapping_pars_fragment:"",t.toneMapping!==ai?O1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,F1("linearToOutputTexel",t.outputColorSpace),k1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ho).join(`
`)),a=Wh(a),a=qp(a,t),a=Xp(a,t),o=Wh(o),o=qp(o,t),o=Xp(o,t),a=Yp(a),o=Yp(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,f=["#define varying in",t.glslVersion===li?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===li?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=m+_+a,S=m+f+o,M=Vp(s,s.VERTEX_SHADER,x),T=Vp(s,s.FRAGMENT_SHADER,S);s.attachShader(p,M),s.attachShader(p,T),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(w){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(M)||"",E=s.getShaderInfoLog(T)||"",D=P.trim(),F=R.trim(),O=E.trim(),N=!0,B=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,T);else{let k=Wp(s,M,"vertex"),j=Wp(s,T,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+k+`
`+j)}else D!==""?et("WebGLProgram: Program Info Log:",D):(F===""||O==="")&&(B=!1);B&&(w.diagnostics={runnable:N,programLog:D,vertexShader:{log:F,prefix:_},fragmentShader:{log:O,prefix:f}})}s.deleteShader(M),s.deleteShader(T),v=new jr(s,p),y=H1(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let y;this.getAttributes=function(){return y===void 0&&b(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,P1)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=I1++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=T,this}var Q1=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xh(e),t.set(e,n)),n}},Xh=class{constructor(e){this.id=Q1++,this.code=e,this.usedTimes=0}};function eM(i){return i===Gn||i===oo||i===lo}function tM(i,e,t,n,s,r){let a=new Da,o=new qh,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,y,L,w,P,R){let E=w.fog,D=P.geometry,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?w.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,N=e.get(v.envMap||F,O),B=d[v.type],k=n.precision;v.precision!==null&&(k=n.getMaxPrecision(v.precision),k!==v.precision&&et("WebGLProgram.getParameters:",v.precision,"not supported, using",k,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,U=j!==void 0?j.length:0,X=0;D.morphAttributes.position!==void 0&&(X=1),D.morphAttributes.normal!==void 0&&(X=2),D.morphAttributes.color!==void 0&&(X=3);let K,H,te,q;if(B){let De=Oi[B];K=De.vertexShader,H=De.fragmentShader}else{K=v.vertexShader,H=v.fragmentShader;let De=o.getVertexShaderStage(v),ft=o.getFragmentShaderStage(v);o.update(v,De,ft),te=De.id,q=ft.id}let ne=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),le=P.isInstancedMesh===!0,xe=P.isBatchedMesh===!0,fe=!!v.map,Y=!!v.matcap,ee=!!N,V=ee&&N.isPMREMTexture===!0,$=!!v.aoMap,J=!!v.lightMap,ce=!!v.bumpMap&&v.wireframe===!1,se=!!v.normalMap,Se=!!v.displacementMap,we=!!v.emissiveMap,ze=!!v.metalnessMap,Ue=!!v.roughnessMap,Ae=v.anisotropy>0,G=v.clearcoat>0,yt=v.diffuseRoughness>0,Ve=v.dispersion>0,nt=v.retroreflectivity>0,Me=v.iridescence>0,rt=v.sheen>0,We=v.transmission>0,Ge=Ae&&!!v.anisotropyMap,I=G&&!!v.clearcoatMap,A=G&&!!v.clearcoatNormalMap,Q=G&&!!v.clearcoatRoughnessMap,me=yt&&!!v.diffuseRoughnessMap,ve=Me&&!!v.iridescenceMap,Le=Me&&!!v.iridescenceThicknessMap,Ie=rt&&!!v.sheenColorMap,pe=rt&&!!v.sheenRoughnessMap,ae=!!v.specularMap,ye=!!v.specularColorMap,Oe=!!v.specularIntensityMap,z=We&&!!v.transmissionMap,he=We&&!!v.thicknessMap,ge=!!v.gradientMap,be=!!v.alphaMap,Ce=v.alphaTest>0,Re=!!v.alphaHash,qe=!!v.extensions,_e=ai;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(_e=i.toneMapping);let dt=V?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,$e={shaderID:B,shaderType:v.type,shaderName:v.name,vertexShader:K,fragmentShader:H,defines:v.defines,customVertexShaderID:te,customFragmentShaderID:q,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:k,batching:xe,batchingColor:xe&&P._colorsTexture!==null,instancing:le,instancingColor:le&&P.instanceColor!==null,instancingMorph:le&&P.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:bt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:fe,matcap:Y,envMap:ee,envMapMode:ee&&N.mapping,envMapPMREM:V,envMapMaxLod:V?dt.length-1:null,envMapSize:V?dt[0].width:null,aoMap:$,lightMap:J,bumpMap:ce,normalMap:se,displacementMap:Se,emissiveMap:we,normalMapObjectSpace:se&&v.normalMapType===dp,normalMapTangentSpace:se&&v.normalMapType===Ah,packedNormalMap:se&&v.normalMapType===Ah&&eM(v.normalMap.format),metalnessMap:ze,roughnessMap:Ue,anisotropy:Ae,anisotropyMap:Ge,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:yt,diffuseRoughnessMap:me,dispersion:Ve,retroreflection:nt,iridescence:Me,iridescenceMap:ve,iridescenceThicknessMap:Le,sheen:rt,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:ae,specularColorMap:ye,specularIntensityMap:Oe,transmission:We,transmissionMap:z,thicknessMap:he,gradientMap:ge,opaque:v.transparent===!1&&v.blending===Yr&&v.alphaToCoverage===!1,alphaMap:be,alphaTest:Ce,alphaHash:Re,combine:v.combine,mapUv:fe&&u(v.map.channel),aoMapUv:$&&u(v.aoMap.channel),lightMapUv:J&&u(v.lightMap.channel),bumpMapUv:ce&&u(v.bumpMap.channel),normalMapUv:se&&u(v.normalMap.channel),displacementMapUv:Se&&u(v.displacementMap.channel),emissiveMapUv:we&&u(v.emissiveMap.channel),metalnessMapUv:ze&&u(v.metalnessMap.channel),roughnessMapUv:Ue&&u(v.roughnessMap.channel),anisotropyMapUv:Ge&&u(v.anisotropyMap.channel),clearcoatMapUv:I&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:ve&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:pe&&u(v.sheenRoughnessMap.channel),specularMapUv:ae&&u(v.specularMap.channel),specularColorMapUv:ye&&u(v.specularColorMap.channel),specularIntensityMapUv:Oe&&u(v.specularIntensityMap.channel),transmissionMapUv:z&&u(v.transmissionMap.channel),thicknessMapUv:he&&u(v.thicknessMap.channel),alphaMapUv:be&&u(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(se||Ae),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(fe||be),fog:!!E,useFog:v.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:oe,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:X,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(De=>De.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:fe&&v.map.isVideoTexture===!0&&bt.getTransfer(v.map.colorSpace)===kt,decodeVideoTextureEmissive:we&&v.emissiveMap.isVideoTexture===!0&&bt.getTransfer(v.emissiveMap.colorSpace)===kt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Zt,flipSided:v.side===zn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function _(v){let y=[];if(v.shaderID?y.push(v.shaderID):(y.push(v.customVertexShaderID),y.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)y.push(L),y.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(f(y,v),m(y,v)),y.push(v.customProgramCacheKey),y.join()}function f(v,y){v.push(y.precision),v.push(y.outputColorSpace),v.push(y.envMapMode),v.push(y.envMapPMREM),v.push(y.envMapMaxLod),v.push(y.envMapSize),v.push(y.mapUv),v.push(y.alphaMapUv),v.push(y.lightMapUv),v.push(y.aoMapUv),v.push(y.bumpMapUv),v.push(y.normalMapUv),v.push(y.displacementMapUv),v.push(y.emissiveMapUv),v.push(y.metalnessMapUv),v.push(y.roughnessMapUv),v.push(y.anisotropyMapUv),v.push(y.clearcoatMapUv),v.push(y.clearcoatNormalMapUv),v.push(y.clearcoatRoughnessMapUv),v.push(y.diffuseRoughnessMapUv),v.push(y.iridescenceMapUv),v.push(y.iridescenceThicknessMapUv),v.push(y.sheenColorMapUv),v.push(y.sheenRoughnessMapUv),v.push(y.specularMapUv),v.push(y.specularColorMapUv),v.push(y.specularIntensityMapUv),v.push(y.transmissionMapUv),v.push(y.thicknessMapUv),v.push(y.combine),v.push(y.fogExp2),v.push(y.sizeAttenuation),v.push(y.morphTargetsCount),v.push(y.numSunLights),v.push(y.numDirLights),v.push(y.numPointLights),v.push(y.numSpotLights),v.push(y.numSpotLightMaps),v.push(y.numHemiLights),v.push(y.numRectAreaLights),v.push(y.numSunLightShadows),v.push(y.numDirLightShadows),v.push(y.numPointLightShadows),v.push(y.numSpotLightShadows),v.push(y.numSpotLightShadowsWithMaps),v.push(y.numLightProbeGrids),v.push(y.shadowMapType),v.push(y.toneMapping),v.push(y.numClippingPlanes),v.push(y.numClipIntersection),v.push(y.depthPacking)}function m(v,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function x(v){let y=d[v.type],L;if(y){let w=Oi[y];L=Cp.clone(w.uniforms)}else L=v.uniforms;return L}function S(v,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new j1(i,y,v,s),c.push(L),h.set(y,L)),L}function M(v){if(--v.usedTimes===0){let y=c.indexOf(v);c[y]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function T(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:S,releaseProgram:M,releaseShaderCache:T,programs:c,dispose:b}}function nM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function iM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Zp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,p,_,f,m){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:u,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:f,group:m},i[e]=x):(x.id=d.id,x.object=d,x.geometry=u,x.material=p,x.materialVariant=a(d),x.groupOrder=_,x.renderOrder=d.renderOrder,x.z=f,x.group=m),e++,x}function l(d,u,p,_,f,m,x){x.reversedDepth===!0&&(f=-f);let S=o(d,u,p,_,f,m);p.transmission>0?n.push(S):p.transparent===!0?s.push(S):t.push(S)}function c(d,u,p,_,f,m){let x=o(d,u,p,_,f,m);p.transmission>0?n.unshift(x):p.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,u){t.length>1&&t.sort(d||iM),n.length>1&&n.sort(u||Zp),s.length>1&&s.sort(u||Zp)}function g(){for(let d=e,u=i.length;d<u;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function sM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Kp,i.set(n,[a])):s>=r.length?(a=new Kp,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function rM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new W,color:new Ct};break;case"SpotLight":t={position:new W,direction:new W,color:new Ct,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ct,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ct,groundColor:new Ct};break;case"RectAreaLight":t={color:new Ct,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function aM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var oM=0;function lM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function cM(i){let e=new rM,t=aM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new Ze,a=new Ze;function o(c){let h=0,g=0,d=0,u=0,p=0,_=0,f=0,m=0,x=0,S=0,M=0,T=0,b=0,v=0,y=0,L=0;c.sort(lM);for(let P=0,R=c.length;P<R;P++){let E=c[P],D=E.color,F=E.intensity,O=E.distance,N=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===Gn?N=E.shadow.map.texture:N=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=D.r*F,g+=D.g*F,d+=D.b*F;else if(E.isSunLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,j=t.get(E);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=N;let U=k.getViewportCount();for(let X=0;X<U;X++)n.sunShadowMatrix[_+X]=k.getMatrix(X),n.sunShadowCascade[_+X]=k._cascadeData[X];_+=U,p++}n.sun[u]=B,u++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,j=t.get(E);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize=k.mapSize,n.directionalShadow[f]=j,n.directionalShadowMap[f]=N,n.directionalShadowMatrix[f]=E.shadow.matrix,T++}n.directional[f]=B,f++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(D).multiplyScalar(F),B.distance=O,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,n.spot[x]=B;let k=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,k.updateMatrices(E),E.castShadow&&L++),n.spotLightMatrix[x]=k.matrix,E.castShadow){let j=t.get(E);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize=k.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=N,v++}x++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(D).multiplyScalar(F),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),n.rectArea[S]=B,S++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let k=E.shadow,j=t.get(E);j.shadowIntensity=k.intensity,j.shadowBias=k.bias,j.shadowNormalBias=k.normalBias,j.shadowRadius=k.radius,j.shadowMapSize=k.mapSize,j.shadowCameraNear=k.camera.near,j.shadowCameraFar=k.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=N,n.pointShadowMatrix[m]=E.shadow.matrix,b++}n.point[m]=B,m++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(F),B.groundColor.copy(E.groundColor).multiplyScalar(F),n.hemi[M]=B,M++}}S>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=d;let w=n.hash;(w.sunLength!==u||w.directionalLength!==f||w.pointLength!==m||w.spotLength!==x||w.rectAreaLength!==S||w.hemiLength!==M||w.numSunShadows!==p||w.numDirectionalShadows!==T||w.numPointShadows!==b||w.numSpotShadows!==v||w.numSpotMaps!==y)&&(n.sun.length=u,n.directional.length=f,n.spot.length=x,n.rectArea.length=S,n.point.length=m,n.hemi.length=M,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,w.sunLength=u,w.directionalLength=f,w.pointLength=m,w.spotLength=x,w.rectAreaLength=S,w.hemiLength=M,w.numSunShadows=p,w.numDirectionalShadows=T,w.numPointShadows=b,w.numSpotShadows=v,w.numSpotMaps=y,n.version=oM++)}function l(c,h){let g=0,d=0,u=0,p=0,_=0,f=0,m=h.matrixWorldInverse;for(let x=0,S=c.length;x<S;x++){let M=c[x];if(M.isSunLight){let T=n.sun[g];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let T=n.directional[d];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),d++}else if(M.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(m),u++}else if(M.isHemisphereLight){let T=n.hemi[f];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(m),f++}}}return{setup:o,setupView:l,state:n}}function Jp(i){let e=new cM(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,d)=>g.priority-d.priority||g.id-d.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function uM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jp(i),e.set(s,[o])):r>=a.length?(o=new Jp(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var hM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dM=`uniform sampler2D shadow_pass;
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
}`,fM=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],pM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],jp=new Ze,uo=new W,Bh=new W;function mM(i,e,t){let n=new tr,s=new Ee,r=new Ee,a=new Ke,o=new Gl,l=new Wl,c={},h=t.maxTextureSize,g={[Ds]:zn,[zn]:Ds,[Zt]:Zt},d=new ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:hM,fragmentShader:dM}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Mt;p.setAttribute("position",new Rt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new mt(p,d),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ja;let m=this.type;this.render=function(b,v,y){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||b.length===0)return;this.type===qf&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ja);let L=i.getRenderTarget(),w=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),R=i.state;R.setBlending(rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=m!==this.type;E&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(F=>F.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,F=b.length;D<F;D++){let O=b[D],N=O.shadow;if(N===void 0){et("WebGLShadowMap:",O,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let B=N.getFrameExtents();s.multiply(B),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/B.x),s.x=r.x*B.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/B.y),s.y=r.y*B.y,N.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=k,N.map===null||E===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Xr){if(O.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new zt(s.x,s.y,{format:Gn,type:tn,minFilter:Ft,magFilter:Ft,generateMipmaps:!1}),N.map.texture.name=O.name+".shadowMap",N.map.depthTexture=new Qn(s.x,s.y,an),N.map.depthTexture.name=O.name+".shadowMapDepth",N.map.depthTexture.format=Pi,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Tt,N.map.depthTexture.magFilter=Tt}else O.isPointLight?(N.map=new fo(s.x),N.map.depthTexture=new Ha(s.x,_i)):(N.map=new zt(s.x,s.y),N.map.depthTexture=new Qn(s.x,s.y,_i)),N.map.depthTexture.name=O.name+".shadowMap",N.map.depthTexture.format=Pi,this.type===ja?(N.map.depthTexture.compareFunction=k?Ch:Rh,N.map.depthTexture.minFilter=Ft,N.map.depthTexture.magFilter=Ft):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=Tt,N.map.depthTexture.magFilter=Tt);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let j=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();O.isPointLight!==!0&&N.updateMatrices(O,y);let U=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:y.layers;for(let X=0;X<j;X++){let K=N.getCamera(X);if(O.isPointLight){let H=N.camera,te=N.matrix,q=O.distance||H.far;q!==H.far&&(H.far=q,H.updateProjectionMatrix()),uo.setFromMatrixPosition(O.matrixWorld),H.position.copy(uo),Bh.copy(H.position),Bh.add(fM[X]),H.up.copy(pM[X]),H.lookAt(Bh),H.updateMatrixWorld(),te.makeTranslation(-uo.x,-uo.y,-uo.z),jp.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),N._frustum.setFromProjectionMatrix(jp,H.coordinateSystem,H.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,X),i.clear();else{X===0&&(i.setRenderTarget(N.map),i.clear());let H=N.getViewport(X);a.set(r.x*H.x,r.y*H.y,r.x*H.z,r.y*H.w),R.viewport(a)}n=N.getFrustum(X),M(v,y,K,O,U,this.type)}N.isPointLightShadow!==!0&&this.type===Xr&&x(N,y),N.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(L,w,P)};function x(b,v){let y=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new zt(s.x,s.y,{format:Gn,type:tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,y,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,y,u,_,null)}function S(b,v,y,L){let w=null,P=y.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)w=P;else if(w=y.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let R=w.uuid,E=v.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let F=D[E];F===void 0&&(F=w.clone(),D[E]=F,v.addEventListener("dispose",T)),w=F}if(w.visible=v.visible,w.wireframe=v.wireframe,L===Xr?w.side=v.shadowSide!==null?v.shadowSide:v.side:w.side=v.shadowSide!==null?v.shadowSide:g[v.side],w.alphaMap=v.alphaMap,w.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,w.map=v.map,w.clipShadows=v.clipShadows,w.clippingPlanes=v.clippingPlanes,w.clipIntersection=v.clipIntersection,w.displacementMap=v.displacementMap,w.displacementScale=v.displacementScale,w.displacementBias=v.displacementBias,w.wireframeLinewidth=v.wireframeLinewidth,w.linewidth=v.linewidth,y.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=y}return w}function M(b,v,y,L,w,P){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&P===Xr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,b.matrixWorld);let D=e.update(b),F=b.material;if(Array.isArray(F)){let O=D.groups;for(let N=0,B=O.length;N<B;N++){let k=O[N],j=F[k.materialIndex];if(j&&j.visible){let U=S(b,j,L,P);b.onBeforeShadow(i,b,v,y,D,U,k),i.renderBufferDirect(y,null,D,U,b,k),b.onAfterShadow(i,b,v,y,D,U,k)}}}else if(F.visible){let O=S(b,F,L,P);b.onBeforeShadow(i,b,v,y,D,O,null),i.renderBufferDirect(y,null,D,O,b,null),b.onAfterShadow(i,b,v,y,D,O,null)}}let E=b.children;for(let D=0,F=E.length;D<F;D++)M(E[D],v,y,L,w,P)}function T(b){b.target.removeEventListener("dispose",T);for(let y in c){let L=c[y],w=b.target.uuid;w in L&&(L[w].dispose(),delete L[w])}}}function gM(i,e){function t(){let z=!1,he=new Ke,ge=null,be=new Ke(0,0,0,0);return{setMask:function(Ce){ge!==Ce&&!z&&(i.colorMask(Ce,Ce,Ce,Ce),ge=Ce)},setLocked:function(Ce){z=Ce},setClear:function(Ce,Re,qe,_e,dt){dt===!0&&(Ce*=_e,Re*=_e,qe*=_e),he.set(Ce,Re,qe,_e),be.equals(he)===!1&&(i.clearColor(Ce,Re,qe,_e),be.copy(he))},reset:function(){z=!1,ge=null,be.set(-1,0,0,0)}}}function n(){let z=!1,he=!1,ge=null,be=null,Ce=null;return{setReversed:function(Re){if(he!==Re){let qe=e.get("EXT_clip_control");Re?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),he=Re;let _e=Ce;Ce=null,this.setClear(_e)}},getReversed:function(){return he},setTest:function(Re){Re?oe(i.DEPTH_TEST):le(i.DEPTH_TEST)},setMask:function(Re){ge!==Re&&!z&&(i.depthMask(Re),ge=Re)},setFunc:function(Re){if(he&&(Re=bp[Re]),be!==Re){switch(Re){case gl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case yl:i.depthFunc(i.EQUAL);break;case _l:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Re}},setLocked:function(Re){z=Re},setClear:function(Re){Ce!==Re&&(Ce=Re,he&&(Re=1-Re),i.clearDepth(Re))},reset:function(){z=!1,ge=null,be=null,Ce=null,he=!1}}}function s(){let z=!1,he=null,ge=null,be=null,Ce=null,Re=null,qe=null,_e=null,dt=null;return{setTest:function($e){z||($e?oe(i.STENCIL_TEST):le(i.STENCIL_TEST))},setMask:function($e){he!==$e&&!z&&(i.stencilMask($e),he=$e)},setFunc:function($e,De,ft){(ge!==$e||be!==De||Ce!==ft)&&(i.stencilFunc($e,De,ft),ge=$e,be=De,Ce=ft)},setOp:function($e,De,ft){(Re!==$e||qe!==De||_e!==ft)&&(i.stencilOp($e,De,ft),Re=$e,qe=De,_e=ft)},setLocked:function($e){z=$e},setClear:function($e){dt!==$e&&(i.clearStencil($e),dt=$e)},reset:function(){z=!1,he=null,ge=null,be=null,Ce=null,Re=null,qe=null,_e=null,dt=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},g={},d={},u=new WeakMap,p=[],_=null,f=!1,m=null,x=null,S=null,M=null,T=null,b=null,v=null,y=new Ct(0,0,0),L=0,w=!1,P=null,R=null,E=null,D=null,F=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,B=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(k)[1]),N=B>=1):k.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),N=B>=2);let j=null,U={},X=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),H=new Ke().fromArray(X),te=new Ke().fromArray(K);function q(z,he,ge,be){let Ce=new Uint8Array(4),Re=i.createTexture();i.bindTexture(z,Re),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ge;qe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(he,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Ce):i.texImage2D(he+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ce);return Re}let ne={};ne[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ws),se(!1),Se(lh),oe(i.CULL_FACE),J(rr);function oe(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function le(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function xe(z,he){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===he&&d[i.READ_FRAMEBUFFER]===he?!1:(i.bindFramebuffer(i.FRAMEBUFFER,he),d[i.DRAW_FRAMEBUFFER]=he,d[i.READ_FRAMEBUFFER]=he,!0):d[z]===he?!1:(i.bindFramebuffer(z,he),d[z]=he,!0)}function fe(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function Y(z,he){let ge=p,be=!1;if(z){ge=u.get(he),ge===void 0&&(ge=[],u.set(he,ge));let Ce=z.textures;if(ge.length!==Ce.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,qe=Ce.length;Re<qe;Re++)ge[Re]=i.COLOR_ATTACHMENT0+Re;ge.length=Ce.length,be=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,be=!0);be&&i.drawBuffers(ge)}function ee(z){return _!==z?(i.useProgram(z),_=z,!0):!1}let V={[ar]:i.FUNC_ADD,[Xf]:i.FUNC_SUBTRACT,[Yf]:i.FUNC_REVERSE_SUBTRACT};V[$f]=i.MIN,V[Zf]=i.MAX;let $={[Kf]:i.ZERO,[Zr]:i.ONE,[Jf]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[ip]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[Qf]:i.DST_ALPHA,[jf]:i.ONE_MINUS_SRC_COLOR,[or]:i.ONE_MINUS_SRC_ALPHA,[np]:i.ONE_MINUS_DST_COLOR,[ep]:i.ONE_MINUS_DST_ALPHA,[sp]:i.CONSTANT_COLOR,[rp]:i.ONE_MINUS_CONSTANT_COLOR,[ap]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function J(z,he,ge,be,Ce,Re,qe,_e,dt,$e){if(z===rr){f===!0&&(le(i.BLEND),f=!1);return}if(f===!1&&(oe(i.BLEND),f=!0),z!==$r){if(z!==m||$e!==w){if((x!==ar||T!==ar)&&(i.blendEquation(i.FUNC_ADD),x=ar,T=ar),$e)switch(z){case Yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFunc(i.ONE,i.ONE);break;case uh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",z);break}else switch(z){case Yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ch:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case uh:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hh:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",z);break}S=null,M=null,b=null,v=null,y.set(0,0,0),L=0,m=z,w=$e}return}Ce=Ce||he,Re=Re||ge,qe=qe||be,(he!==x||Ce!==T)&&(i.blendEquationSeparate(V[he],V[Ce]),x=he,T=Ce),(ge!==S||be!==M||Re!==b||qe!==v)&&(i.blendFuncSeparate($[ge],$[be],$[Re],$[qe]),S=ge,M=be,b=Re,v=qe),(_e.equals(y)===!1||dt!==L)&&(i.blendColor(_e.r,_e.g,_e.b,dt),y.copy(_e),L=dt),m=z,w=!1}function ce(z,he){z.side===Zt?le(i.CULL_FACE):oe(i.CULL_FACE);let ge=z.side===zn;he&&(ge=!ge),se(ge),z.blending===Yr&&z.transparent===!1?J(rr):J(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let be=z.stencilWrite;o.setTest(be),be&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ze(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):le(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){P!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),P=z)}function Se(z){z!==Gf?(oe(i.CULL_FACE),z!==R&&(z===lh?i.cullFace(i.BACK):z===Wf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):le(i.CULL_FACE),R=z}function we(z){z!==E&&(N&&i.lineWidth(z),E=z)}function ze(z,he,ge){z?(oe(i.POLYGON_OFFSET_FILL),(D!==he||F!==ge)&&(D=he,F=ge,a.getReversed()&&(he=-he,ge=-ge),i.polygonOffset(he,ge))):le(i.POLYGON_OFFSET_FILL)}function Ue(z){z?oe(i.SCISSOR_TEST):le(i.SCISSOR_TEST)}function Ae(z){z===void 0&&(z=i.TEXTURE0+O-1),j!==z&&(i.activeTexture(z),j=z)}function G(z,he,ge){ge===void 0&&(j===null?ge=i.TEXTURE0+O-1:ge=j);let be=U[ge];be===void 0&&(be={type:void 0,texture:void 0},U[ge]=be),(be.type!==z||be.texture!==he)&&(j!==ge&&(i.activeTexture(ge),j=ge),i.bindTexture(z,he||ne[z]),be.type=z,be.texture=he)}function yt(){let z=U[j];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Ve(){try{i.compressedTexImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function Me(){try{i.texSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function rt(){try{i.texSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function We(){try{i.compressedTexSubImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function Ge(){try{i.compressedTexSubImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function I(){try{i.texStorage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function A(){try{i.texStorage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function Q(){try{i.texImage2D(...arguments)}catch(z){tt("WebGLState:",z)}}function me(){try{i.texImage3D(...arguments)}catch(z){tt("WebGLState:",z)}}function ve(z){return g[z]!==void 0?g[z]:i.getParameter(z)}function Le(z,he){g[z]!==he&&(i.pixelStorei(z,he),g[z]=he)}function Ie(z){H.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),H.copy(z))}function pe(z){te.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),te.copy(z))}function ae(z,he){let ge=c.get(he);ge===void 0&&(ge=new WeakMap,c.set(he,ge));let be=ge.get(z);be===void 0&&(be=i.getUniformBlockIndex(he,z.name),i.uniformBlockBinding(he,be,be),ge.set(z,be))}function ye(z,he,ge){let Ce=c.get(he).get(z);l[Ce]!==ge&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ce,ge),l[Ce]=ge)}function Oe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},j=null,U={},d={},l={},u=new WeakMap,p=[],_=null,f=!1,m=null,x=null,S=null,M=null,T=null,b=null,v=null,y=new Ct(0,0,0),L=0,w=!1,P=null,R=null,E=null,D=null,F=null,H.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:le,bindFramebuffer:xe,getBoundFramebuffer:fe,drawBuffers:Y,useProgram:ee,setBlending:J,setMaterial:ce,setFlipSided:se,setCullFace:Se,setLineWidth:we,setPolygonOffset:ze,setScissorTest:Ue,activeTexture:Ae,bindTexture:G,unbindTexture:yt,compressedTexImage2D:Ve,compressedTexImage3D:nt,texImage2D:Q,texImage3D:me,pixelStorei:Le,getParameter:ve,updateUBOMapping:ae,uniformBlockBinding:ye,texStorage2D:I,texStorage3D:A,texSubImage2D:Me,texSubImage3D:rt,compressedTexSubImage2D:We,compressedTexSubImage3D:Ge,scissor:Ie,viewport:pe,reset:Oe}}function vM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,g=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(I=>p.delete(I)),f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(I,A){return f?new OffscreenCanvas(I,A):Ia("canvas")}function x(I,A,Q){let me=1,ve=Ge(I);if((ve.width>Q||ve.height>Q)&&(me=Q/Math.max(ve.width,ve.height)),me<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Le=Math.floor(me*ve.width),Ie=Math.floor(me*ve.height);d===void 0&&(d=m(Le,Ie));let pe=A?m(Le,Ie):d;return pe.width=Le,pe.height=Ie,pe.getContext("2d").drawImage(I,0,0,Le,Ie),et("WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+Le+"x"+Ie+")."),pe}else return"data"in I&&et("WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function S(I){return I.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function M(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(I,A,Q,me,ve,Le=!1){if(I!==null){if(i[I]!==void 0)return i[I];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Ie;me&&(Ie=e.get("EXT_texture_norm16"),Ie||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=A;if(A===i.RED&&(Q===i.FLOAT&&(pe=i.R32F),Q===i.HALF_FLOAT&&(pe=i.R16F),Q===i.UNSIGNED_BYTE&&(pe=i.R8),Q===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),Q===i.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),A===i.RED_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pe=i.R8UI),Q===i.UNSIGNED_SHORT&&(pe=i.R16UI),Q===i.UNSIGNED_INT&&(pe=i.R32UI),Q===i.BYTE&&(pe=i.R8I),Q===i.SHORT&&(pe=i.R16I),Q===i.INT&&(pe=i.R32I)),A===i.RG&&(Q===i.FLOAT&&(pe=i.RG32F),Q===i.HALF_FLOAT&&(pe=i.RG16F),Q===i.UNSIGNED_BYTE&&(pe=i.RG8),Q===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),Q===i.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pe=i.RG8UI),Q===i.UNSIGNED_SHORT&&(pe=i.RG16UI),Q===i.UNSIGNED_INT&&(pe=i.RG32UI),Q===i.BYTE&&(pe=i.RG8I),Q===i.SHORT&&(pe=i.RG16I),Q===i.INT&&(pe=i.RG32I)),A===i.RGB_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pe=i.RGB8UI),Q===i.UNSIGNED_SHORT&&(pe=i.RGB16UI),Q===i.UNSIGNED_INT&&(pe=i.RGB32UI),Q===i.BYTE&&(pe=i.RGB8I),Q===i.SHORT&&(pe=i.RGB16I),Q===i.INT&&(pe=i.RGB32I)),A===i.RGBA_INTEGER&&(Q===i.UNSIGNED_BYTE&&(pe=i.RGBA8UI),Q===i.UNSIGNED_SHORT&&(pe=i.RGBA16UI),Q===i.UNSIGNED_INT&&(pe=i.RGBA32UI),Q===i.BYTE&&(pe=i.RGBA8I),Q===i.SHORT&&(pe=i.RGBA16I),Q===i.INT&&(pe=i.RGBA32I)),A===i.RGB&&(Q===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),Q===i.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),Q===i.UNSIGNED_INT_5_9_9_9_REV&&(pe=i.RGB9_E5),Q===i.UNSIGNED_INT_10F_11F_11F_REV&&(pe=i.R11F_G11F_B10F)),A===i.RGBA){let ae=Le?La:bt.getTransfer(ve);Q===i.FLOAT&&(pe=i.RGBA32F),Q===i.HALF_FLOAT&&(pe=i.RGBA16F),Q===i.UNSIGNED_BYTE&&(pe=ae===kt?i.SRGB8_ALPHA8:i.RGBA8),Q===i.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),Q===i.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),Q===i.UNSIGNED_SHORT_4_4_4_4&&(pe=i.RGBA4),Q===i.UNSIGNED_SHORT_5_5_5_1&&(pe=i.RGB5_A1)}return(pe===i.R16F||pe===i.R32F||pe===i.RG16F||pe===i.RG32F||pe===i.RGBA16F||pe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),pe}function v(I,A){let Q;return I?A===null||A===_i||A===lr?Q=i.DEPTH24_STENCIL8:A===an?Q=i.DEPTH32F_STENCIL8:A===Kr&&(Q=i.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===_i||A===lr?Q=i.DEPTH_COMPONENT24:A===an?Q=i.DEPTH_COMPONENT32F:A===Kr&&(Q=i.DEPTH_COMPONENT16),Q}function y(I,A){return S(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tt&&I.minFilter!==Ft?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function L(I){let A=new WeakRef(I);n.get(I).__ref=A,p.add(A),_.register(I,A,A)}function w(I){let A=n.get(I).__ref;A!==void 0&&(p.delete(A),_.unregister(A))}function P(I){E(I.target)}function R(I){D(I.target)}function E(I){I.removeEventListener("dispose",P),w(I),O(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&g.delete(I)}function D(I){I.removeEventListener("dispose",R),w(I),B(I)}function F(){for(let I of p){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?D(A):E(A))}p.clear(),g.clear()}function O(I){let A=n.get(I);if(A.__webglInit===void 0)return;let Q=I.source,me=u.get(Q);if(me){let ve=me[A.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&N(I),Object.keys(me).length===0&&u.delete(Q)}n.remove(I)}function N(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let Q=I.source,me=u.get(Q);delete me[A.__cacheKey],a.memory.textures--}function B(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Q=I.depthTexture;if(Q&&Q.renderTarget===I&&E(Q),I.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(A.__webglFramebuffer[ve]))for(let Le=0;Le<A.__webglFramebuffer[ve].length;Le++)i.deleteFramebuffer(A.__webglFramebuffer[ve][Le]);else i.deleteFramebuffer(A.__webglFramebuffer[ve]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[ve])}else{if(Array.isArray(A.__webglFramebuffer))for(let ve=0;ve<A.__webglFramebuffer.length;ve++)i.deleteFramebuffer(A.__webglFramebuffer[ve]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ve=0;ve<A.__webglColorRenderbuffer.length;ve++)A.__webglColorRenderbuffer[ve]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[ve]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let me=I.textures;for(let ve=0,Le=me.length;ve<Le;ve++){let Ie=n.get(me[ve]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),a.memory.textures--),n.remove(me[ve])}n.remove(I)}let k=0;function j(){k=0}function U(){return k}function X(I){k=I}function K(){let I=k;return I>=s.maxTextures&&et("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function H(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function te(I,A){let Q=n.get(I);if(I.isVideoTexture&&rt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Q.__version!==I.version){let me=I.image;if(me===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{J(Q,I,A);return}}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture,i.TEXTURE0+A)}function q(I,A){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){J(Q,I,A);return}else I.isExternalTexture&&(Q.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Q.__webglTexture,i.TEXTURE0+A)}function ne(I,A){let Q=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Q.__version!==I.version){J(Q,I,A);return}t.bindTexture(i.TEXTURE_3D,Q.__webglTexture,i.TEXTURE0+A)}function oe(I,A){let Q=n.get(I);if(I.version>0&&Q.__version!==I.version){ce(Q,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture,i.TEXTURE0+A)}let le={[Vn]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[bl]:i.MIRRORED_REPEAT},xe={[Tt]:i.NEAREST,[nc]:i.NEAREST_MIPMAP_NEAREST,[Sh]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[up]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},fe={[pp]:i.NEVER,[Lh]:i.ALWAYS,[mp]:i.LESS,[Rh]:i.LEQUAL,[gp]:i.EQUAL,[Ch]:i.GEQUAL,[vp]:i.GREATER,[xp]:i.NOTEQUAL};function Y(I,A){let Q=A.magFilter,me=A.minFilter;if(A.type===an&&A.format!==Pi&&A.format!==Fi&&e.has("OES_texture_float_linear")===!1&&((Q!==Tt||me!==Tt&&me!==nc)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=Tt,me=me!==Tt&&me!==Ft&&A.mipmaps.length>0?nc:Tt),i.texParameteri(I,i.TEXTURE_WRAP_S,le[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,le[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,le[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,xe[Q]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,xe[me]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,fe[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Tt||A.minFilter!==Sh&&A.minFilter!==wn||A.type===an&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ve=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ve.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function ee(I,A){let Q=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",P),L(A));let me=A.source,ve=u.get(me);ve===void 0&&(ve={},u.set(me,ve));let Le=H(A);if(Le!==I.__cacheKey){ve[Le]===void 0&&(ve[Le]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ve[Le].usedTimes++;let Ie=ve[I.__cacheKey];Ie!==void 0&&(ve[I.__cacheKey].usedTimes--,Ie.usedTimes===0&&N(A)),I.__cacheKey=Le,I.__webglTexture=ve[Le].texture}return Q}function V(I,A,Q){return Math.floor(Math.floor(I/Q)/A)}function $(I,A,Q,me){let Le=I.updateRanges;if(Le.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,Q,me,A.data);else{Le.sort((Oe,z)=>Oe.start-z.start);let Ie=0;for(let Oe=1;Oe<Le.length;Oe++){let z=Le[Ie],he=Le[Oe],ge=z.start+z.count,be=V(he.start,A.width,4),Ce=V(z.start,A.width,4);he.start<=ge+1&&be===Ce&&V(he.start+he.count-1,A.width,4)===be?z.count=Math.max(z.count,he.start+he.count-z.start):(++Ie,Le[Ie]=he)}Le.length=Ie+1;let pe=t.getParameter(i.UNPACK_ROW_LENGTH),ae=t.getParameter(i.UNPACK_SKIP_PIXELS),ye=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Oe=0,z=Le.length;Oe<z;Oe++){let he=Le[Oe],ge=Math.floor(he.start/4),be=Math.ceil(he.count/4),Ce=ge%A.width,Re=Math.floor(ge/A.width),qe=be,_e=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Re),t.texSubImage2D(i.TEXTURE_2D,0,Ce,Re,qe,_e,Q,me,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,pe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,ye)}}function J(I,A,Q){let me=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(me=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(me=i.TEXTURE_3D);let ve=ee(I,A),Le=A.source;t.bindTexture(me,I.__webglTexture,i.TEXTURE0+Q);let Ie=n.get(Le);if(Le.version!==Ie.__version||ve===!0){if(t.activeTexture(i.TEXTURE0+Q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let _e=bt.getPrimaries(bt.workingColorSpace),dt=A.colorSpace===as?null:bt.getPrimaries(A.colorSpace),$e=A.colorSpace===as||_e===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ae=x(A.image,!1,s.maxTextureSize);ae=We(A,ae);let ye=r.convert(A.format,A.colorSpace),Oe=r.convert(A.type),z=b(A.internalFormat,ye,Oe,A.normalized,A.colorSpace,A.isVideoTexture);Y(me,A);let he,ge=A.mipmaps,be=A.isVideoTexture!==!0,Ce=Ie.__version===void 0||ve===!0,Re=Le.dataReady,qe=y(A,ae);if(A.isDepthTexture)z=v(A.format===Fi,A.type),Ce&&(be?t.texStorage2D(i.TEXTURE_2D,1,z,ae.width,ae.height):t.texImage2D(i.TEXTURE_2D,0,z,ae.width,ae.height,0,ye,Oe,null));else if(A.isDataTexture)if(ge.length>0){be&&Ce&&t.texStorage2D(i.TEXTURE_2D,qe,z,ge[0].width,ge[0].height);for(let _e=0,dt=ge.length;_e<dt;_e++)he=ge[_e],be?Re&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,ye,Oe,he.data):t.texImage2D(i.TEXTURE_2D,_e,z,he.width,he.height,0,ye,Oe,he.data);A.generateMipmaps=!1}else be?(Ce&&t.texStorage2D(i.TEXTURE_2D,qe,z,ae.width,ae.height),Re&&$(A,ae,ye,Oe)):t.texImage2D(i.TEXTURE_2D,0,z,ae.width,ae.height,0,ye,Oe,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){be&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,z,ge[0].width,ge[0].height,ae.depth);for(let _e=0,dt=ge.length;_e<dt;_e++)if(he=ge[_e],A.format!==Cn)if(ye!==null)if(be){if(Re)if(A.layerUpdates.size>0){let $e=Oh(he.width,he.height,A.format,A.type);for(let De of A.layerUpdates){let ft=he.data.subarray(De*$e/he.data.BYTES_PER_ELEMENT,(De+1)*$e/he.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,De,he.width,he.height,1,ye,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,ae.depth,ye,he.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,_e,z,he.width,he.height,ae.depth,0,he.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,_e,0,0,0,he.width,he.height,ae.depth,ye,Oe,he.data):t.texImage3D(i.TEXTURE_2D_ARRAY,_e,z,he.width,he.height,ae.depth,0,ye,Oe,he.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{be&&Ce&&t.texStorage2D(i.TEXTURE_2D,qe,z,ge[0].width,ge[0].height);for(let _e=0,dt=ge.length;_e<dt;_e++)he=ge[_e],A.format!==Cn?ye!==null?be?Re&&t.compressedTexSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,ye,he.data):t.compressedTexImage2D(i.TEXTURE_2D,_e,z,he.width,he.height,0,he.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Re&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,he.width,he.height,ye,Oe,he.data):t.texImage2D(i.TEXTURE_2D,_e,z,he.width,he.height,0,ye,Oe,he.data)}else if(A.isDataArrayTexture)if(be){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,z,ae.width,ae.height,ae.depth),Re)if(A.layerUpdates.size>0){let _e=Oh(ae.width,ae.height,A.format,A.type);for(let dt of A.layerUpdates){let $e=ae.data.subarray(dt*_e/ae.data.BYTES_PER_ELEMENT,(dt+1)*_e/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,dt,ae.width,ae.height,1,ye,Oe,$e)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,ye,Oe,ae.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,ae.width,ae.height,ae.depth,0,ye,Oe,ae.data);else if(A.isData3DTexture)be?(Ce&&t.texStorage3D(i.TEXTURE_3D,qe,z,ae.width,ae.height,ae.depth),Re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,ye,Oe,ae.data)):t.texImage3D(i.TEXTURE_3D,0,z,ae.width,ae.height,ae.depth,0,ye,Oe,ae.data);else if(A.isFramebufferTexture){if(Ce)if(be)t.texStorage2D(i.TEXTURE_2D,qe,z,ae.width,ae.height);else{let _e=ae.width,dt=ae.height;for(let $e=0;$e<qe;$e++)t.texImage2D(i.TEXTURE_2D,$e,z,_e,dt,0,ye,Oe,null),_e>>=1,dt>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let _e=i.canvas;if(_e.getAttribute("content")!=="drawable"&&_e.setAttribute("content","drawable"),ae.hasAttribute("drawable")||ae.setAttribute("drawable",""),ae.parentNode!==_e){_e.appendChild(ae),g.add(A),_e.onpaint=ft=>{let Qt=ft.changedElements;for(let On of g)Qt.includes(On.image)&&(On.needsUpdate=!0)},_e.requestPaint();return}let dt;try{dt=_e.getElementImageDefaultSize(ae)}catch(ft){if(ft.name!=="InvalidStateError")throw ft;_e.requestPaint();return}let $e=Math.ceil(dt.width),De=Math.ceil(dt.height);if($e===0||De===0)return;(Ce||I.__width!==$e||I.__height!==De)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,De,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=$e,I.__height=De),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ae,{width:$e,height:De}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ge.length>0){if(be&&Ce){let _e=Ge(ge[0]);t.texStorage2D(i.TEXTURE_2D,qe,z,_e.width,_e.height)}for(let _e=0,dt=ge.length;_e<dt;_e++)he=ge[_e],be?Re&&t.texSubImage2D(i.TEXTURE_2D,_e,0,0,ye,Oe,he):t.texImage2D(i.TEXTURE_2D,_e,z,ye,Oe,he);A.generateMipmaps=!1}else if(be){if(Ce){let _e=Ge(ae);t.texStorage2D(i.TEXTURE_2D,qe,z,_e.width,_e.height)}Re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ye,Oe,ae)}else t.texImage2D(i.TEXTURE_2D,0,z,ye,Oe,ae);S(A)&&A.mipmapsAutoUpdate===!0&&M(me),Ie.__version=Le.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ce(I,A,Q){if(A.image.length!==6)return;let me=ee(I,A),ve=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Q);let Le=n.get(ve);if(ve.version!==Le.__version||me===!0){t.activeTexture(i.TEXTURE0+Q);let Ie=bt.getPrimaries(bt.workingColorSpace),pe=A.colorSpace===as?null:bt.getPrimaries(A.colorSpace),ae=A.colorSpace===as||Ie===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let ye=A.isCompressedTexture||A.image[0].isCompressedTexture,Oe=A.image[0]&&A.image[0].isDataTexture,z=[];for(let De=0;De<6;De++)!ye&&!Oe?z[De]=x(A.image[De],!0,s.maxCubemapSize):z[De]=Oe?A.image[De].image:A.image[De],z[De]=We(A,z[De]);let he=z[0],ge=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Ce=b(A.internalFormat,ge,be,A.normalized,A.colorSpace),Re=A.isVideoTexture!==!0,qe=Le.__version===void 0||me===!0,_e=ve.dataReady,dt=y(A,he);Y(i.TEXTURE_CUBE_MAP,A);let $e;if(A.isDepthTexture){if(Ce=v(A.format===Fi,A.type),qe)if(Re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ce,he.width,he.height);else for(let De=0;De<6;De++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,he.width,he.height,0,ge,be,null)}else if(ye){Re&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Ce,he.width,he.height);for(let De=0;De<6;De++){$e=z[De].mipmaps;for(let ft=0;ft<$e.length;ft++){let Qt=$e[ft];A.format!==Cn?ge!==null?Re?_e&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft,0,0,Qt.width,Qt.height,ge,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft,Ce,Qt.width,Qt.height,0,Qt.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft,0,0,Qt.width,Qt.height,ge,be,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft,Ce,Qt.width,Qt.height,0,ge,be,Qt.data)}}}else{if($e=A.mipmaps,Re&&qe){$e.length>0&&dt++;let De=Ge(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,dt,Ce,De.width,De.height)}for(let De=0;De<6;De++)if(Oe){Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,z[De].width,z[De].height,ge,be,z[De].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,z[De].width,z[De].height,0,ge,be,z[De].data);for(let ft=0;ft<$e.length;ft++){let On=$e[ft].image[De].image;Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft+1,0,0,On.width,On.height,ge,be,On.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft+1,Ce,On.width,On.height,0,ge,be,On.data)}}else{Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,0,0,ge,be,z[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Ce,ge,be,z[De]);for(let ft=0;ft<$e.length;ft++){let Qt=$e[ft];Re?_e&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft+1,0,0,ge,be,Qt.image[De]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,ft+1,Ce,ge,be,Qt.image[De])}}}S(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Le.__version=ve.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function se(I,A,Q,me,ve,Le){let Ie=r.convert(Q.format,Q.colorSpace),pe=r.convert(Q.type),ae=b(Q.internalFormat,Ie,pe,Q.normalized,Q.colorSpace),ye=n.get(A),Oe=n.get(Q);if(Oe.__renderTarget=A,!ye.__hasExternalTextures){let z=Math.max(1,A.width>>Le),he=Math.max(1,A.height>>Le);ve===i.TEXTURE_3D||ve===i.TEXTURE_2D_ARRAY?t.texImage3D(ve,Le,ae,z,he,A.depth,0,Ie,pe,null):t.texImage2D(ve,Le,ae,z,he,0,Ie,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,ve,Oe.__webglTexture,0,nt(A)):(ve===i.TEXTURE_2D||ve>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,me,ve,Oe.__webglTexture,Le),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Se(I,A,Q){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let me=A.depthTexture,ve=me&&me.isDepthTexture?me.type:null,Le=v(A.stencilBuffer,ve),Ie=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Me(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(A),Le,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(A),Le,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Le,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,I)}else{let me=A.textures;for(let ve=0;ve<me.length;ve++){let Le=me[ve],Ie=r.convert(Le.format,Le.colorSpace),pe=r.convert(Le.type),ae=b(Le.internalFormat,Ie,pe,Le.normalized,Le.colorSpace);Me(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(A),ae,A.width,A.height):Q?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(A),ae,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ae,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(I,A,Q){let me=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ve=n.get(A.depthTexture);ve.__renderTarget=A;let Le=me?A.depthTexture.image[0]:A.depthTexture.image;(!ve.__webglTexture||Le.width!==A.width||Le.height!==A.height)&&(Le.width=A.width,Le.height=A.height,A.depthTexture.needsUpdate=!0),me?oe(A.depthTexture,0):te(A.depthTexture,0);let Ie=ve.__webglTexture,pe=nt(A),ae=me?i.TEXTURE_CUBE_MAP_POSITIVE_X+Q:i.TEXTURE_2D,ye=A.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Pi)Me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,Ie,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,Ie,0);else if(A.depthTexture.format===Fi)Me(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,ae,Ie,0,pe):i.framebufferTexture2D(i.FRAMEBUFFER,ye,ae,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(I){let A=n.get(I),Q=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let me=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),me){let ve=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,me.removeEventListener("dispose",ve)};me.addEventListener("dispose",ve),A.__depthDisposeCallback=ve}A.__boundDepthTexture=me}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let me=0;me<6;me++)we(A.__webglFramebuffer[me],I,me);else I.texture.mipmaps.length>0?we(A.__webglFramebuffer[0],I,0):we(A.__webglFramebuffer,I,0);else if(Q){A.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[me]),A.__webglDepthbuffer[me]===void 0)A.__webglDepthbuffer[me]=i.createRenderbuffer(),Se(A.__webglDepthbuffer[me],I,!1);else{let ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer[me];i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Le)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Se(A.__webglDepthbuffer,I,!1);else{let ve=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Le=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Le),i.framebufferRenderbuffer(i.FRAMEBUFFER,ve,i.RENDERBUFFER,Le)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ue(I,A,Q){let me=n.get(I);A!==void 0&&se(me.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Q!==void 0&&ze(I)}function Ae(I){let A=I.texture,Q=n.get(I),me=n.get(A);I.addEventListener("dispose",R),L(I);let ve=I.textures,Le=I.isWebGLCubeRenderTarget===!0,Ie=ve.length>1;if(Ie||(me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture()),me.__version=A.version,a.memory.textures++),Le){Q.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0){Q.__webglFramebuffer[pe]=[];for(let ae=0;ae<A.mipmaps.length;ae++)Q.__webglFramebuffer[pe][ae]=i.createFramebuffer()}else Q.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)Q.__webglFramebuffer[pe]=i.createFramebuffer()}else Q.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let pe=0,ae=ve.length;pe<ae;pe++){let ye=n.get(ve[pe]);ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Me(I)===!1){Q.__webglMultisampledFramebuffer=i.createFramebuffer(),Q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pe=0;pe<ve.length;pe++){let ae=ve[pe];Q.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Q.__webglColorRenderbuffer[pe]);let ye=r.convert(ae.format,ae.colorSpace),Oe=r.convert(ae.type),z=b(ae.internalFormat,ye,Oe,ae.normalized,ae.colorSpace,I.isXRRenderTarget===!0),he=nt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,z,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Q.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Q.__webglDepthRenderbuffer=i.createRenderbuffer(),Se(Q.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Le){t.bindTexture(i.TEXTURE_CUBE_MAP,me.__webglTexture),Y(i.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)se(Q.__webglFramebuffer[pe][ae],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,ae);else se(Q.__webglFramebuffer[pe],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);S(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let pe=0,ae=ve.length;pe<ae;pe++){let ye=ve[pe],Oe=n.get(ye),z=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(z=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,Oe.__webglTexture),Y(z,ye),se(Q.__webglFramebuffer,I,ye,i.COLOR_ATTACHMENT0+pe,z,0),S(ye)&&M(z)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pe=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,me.__webglTexture),Y(pe,A),A.mipmaps.length>0)for(let ae=0;ae<A.mipmaps.length;ae++)se(Q.__webglFramebuffer[ae],I,A,i.COLOR_ATTACHMENT0,pe,ae);else se(Q.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,pe,0);S(A)?M(pe):A.mipmaps.length>0&&i.texParameteri(pe,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&ze(I)}function G(I){let A=I.textures;for(let Q=0,me=A.length;Q<me;Q++){let ve=A[Q];if(S(ve)&&ve.mipmapsAutoUpdate===!0){let Le=T(I),Ie=n.get(ve).__webglTexture;t.bindTexture(Le,Ie),M(Le),t.unbindTexture()}}}let yt=[];function Ve(I){if(I.samples>0){if(Me(I)===!1){let A=I.textures,Q=I.width,me=I.height,ve=i.COLOR_BUFFER_BIT,Le=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(I),pe=A.length>1;if(pe)for(let ye=0;ye<A.length;ye++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ye=0;ye<A.length;ye++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let Oe=n.get(A[ye]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Oe,0)}i.blitFramebuffer(0,0,Q,me,0,0,Q,me,ve,i.NEAREST),l===!0&&(yt.length=0,yt.push(i.COLOR_ATTACHMENT0+ye),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&yt.push(Le),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let ye=0;ye<A.length;ye++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ye]);let Oe=n.get(A[ye]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ye,i.TEXTURE_2D,Oe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function nt(I){return Math.min(s.maxSamples,I.samples)}function Me(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rt(I){let A=a.render.frame;h.get(I)!==A&&(h.set(I,A),I.update())}function We(I,A){let Q=I.colorSpace,me=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Q!==Qs&&Q!==as&&(bt.getTransfer(Q)===kt?(me!==Cn||ve!==En)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",Q)),A}function Ge(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=j,this.getTextureUnits=U,this.setTextureUnits=X,this.setTexture2D=te,this.setTexture2DArray=q,this.setTexture3D=ne,this.setTextureCube=oe,this.rebindTextures=Ue,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ve,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Me,this.dispose=F}function xM(i,e){function t(n,s=as){let r,a=bt.getTransfer(s);if(n===En)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===to)return i.BYTE;if(n===no)return i.SHORT;if(n===Kr)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===_i)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===tn)return i.HALF_FLOAT;if(n===Eh)return i.ALPHA;if(n===Th)return i.RGB;if(n===Cn)return i.RGBA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===oi)return i.RED;if(n===ac)return i.RED_INTEGER;if(n===Gn)return i.RG;if(n===oc)return i.RG_INTEGER;if(n===cr)return i.RGBA_INTEGER;if(n===io||n===so||n===ro||n===ao)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===io)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===io)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===so)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===uc||n===hc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===fc||n===pc||n===mc||n===gc||n===oo||n===vc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===fc)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===oo)return r.COMPRESSED_RG11_EAC;if(n===vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xc||n===yc||n===_c||n===Mc||n===Sc||n===bc||n===wc||n===Ec||n===Tc||n===Ac||n===Rc||n===Cc||n===Lc||n===Pc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ec)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===Dc||n===Nc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ic)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fc||n===Uc||n===lo||n===Oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var yM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_M=`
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

}`,Yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new nr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ut({vertexShader:yM,fragmentShader:_M,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new ss(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends Ii{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",f=new Yh,m={},x=t.getContextAttributes(),S=null,M=null,T=[],b=[],v=new Ee,y=null,L=null,w=new Bn;w.viewport=new Ke;let P=new Bn;P.viewport=new Ke;let R=[w,P],E=new tc,D=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let te=T[H];return te===void 0&&(te=new zr,T[H]=te),te.getTargetRaySpace()},this.getControllerGrip=function(H){let te=T[H];return te===void 0&&(te=new zr,T[H]=te),te.getGripSpace()},this.getHand=function(H){let te=T[H];return te===void 0&&(te=new zr,T[H]=te),te.getHandSpace()};function O(H){let te=b.indexOf(H.inputSource);if(te===-1)return;let q=T[te];q!==void 0&&(q.update(H.inputSource,H.frame,c||a),q.dispatchEvent({type:H.type,data:H.inputSource}))}function N(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",B);for(let H=0;H<T.length;H++){let te=b[H];te!==null&&(b[H]=null,T[H].disconnect(te))}D=null,F=null,f.reset();for(let H in m)delete m[H];if(e.setRenderTarget(S),u=null,d=null,g=null,s=null,M=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(v.width,v.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",N),s.addEventListener("inputsourceschange",B),x.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let q=null,ne=null,oe=null;x.depth&&(oe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,q=x.stencil?Fi:Pi,ne=x.stencil?lr:_i);let le={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};g=this.getBinding(),d=g.createProjectionLayer(le),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new zt(d.textureWidth,d.textureHeight,{format:Cn,type:En,depthTexture:new Qn(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let q={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,q),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new zt(u.framebufferWidth,u.framebufferHeight,{format:Cn,type:En,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function B(H){for(let te=0;te<H.removed.length;te++){let q=H.removed[te],ne=b.indexOf(q);ne>=0&&(b[ne]=null,T[ne].disconnect(q))}for(let te=0;te<H.added.length;te++){let q=H.added[te],ne=b.indexOf(q);if(ne===-1){for(let le=0;le<T.length;le++)if(le>=b.length){b.push(q),ne=le;break}else if(b[le]===null){b[le]=q,ne=le;break}if(ne===-1)break}let oe=T[ne];oe&&oe.connect(q)}}function k(H,te){te===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(te.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(s===null)return;let te=H.near,q=H.far;f.texture!==null&&(f.depthNear>0&&(te=f.depthNear),f.depthFar>0&&(q=f.depthFar)),E.near=P.near=w.near=te,E.far=P.far=w.far=q,(D!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,F=E.far),E.layers.mask=H.layers.mask|6,w.layers.mask=E.layers.mask&-5,P.layers.mask=E.layers.mask&-3;let ne=H.parent,oe=E.cameras;k(E,ne);for(let le=0;le<oe.length;le++)k(oe[le],ne);E.projectionMatrix.copy(w.projectionMatrix),E.projectionMatrixInverse.copy(w.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),j(H,E,ne)};function j(H,te,q){q===null?H.matrix.copy(te.matrixWorld):(H.matrix.copy(q.matrixWorld),H.matrix.invert(),H.matrix.multiply(te.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(te.projectionMatrix),H.projectionMatrixInverse.copy(te.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=El*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(H){l=H,d!==null&&(d.fixedFoveation=H),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=H)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(E)},this.getCameraTexture=function(H){return m[H]};let U=null;function X(H,te){if(h=te.getViewerPose(c||a),p=te,h!==null){let q=h.views;u!==null&&(e.setRenderTargetFramebuffer(M,u.framebuffer),e.setRenderTarget(M));let ne=!1;q.length!==E.cameras.length&&(E.cameras.length=0,ne=!0);for(let fe=0;fe<q.length;fe++){let Y=q[fe],ee=null;if(u!==null)ee=u.getViewport(Y);else{let $=g.getViewSubImage(d,Y);ee=$.viewport,fe===0&&(e.setRenderTargetTextures(M,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(M))}let V=R[fe];V===void 0&&(V=new Bn,V.layers.enable(fe),V.viewport=new Ke,R[fe]=V),V.matrix.fromArray(Y.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(Y.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(ee.x,ee.y,ee.width,ee.height),fe===0&&(E.matrix.copy(V.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ne===!0&&E.cameras.push(V)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let fe=g.getDepthInformation(q[0]);fe&&fe.isValid&&fe.texture&&f.init(fe,s.renderState)}if(oe&&oe.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let fe=0;fe<q.length;fe++){let Y=q[fe].camera;if(Y){let ee=m[Y];ee||(ee=new nr,m[Y]=ee);let V=g.getCameraImage(Y);ee.sourceTexture=V}}}}for(let q=0;q<T.length;q++){let ne=b[q],oe=T[q];ne!==null&&oe!==void 0&&oe.update(ne,te,c||a)}U&&U(H,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),p=null}let K=new Qp;K.setAnimationLoop(X),this.setAnimationLoop=function(H){U=H},this.dispose=function(){}}},MM=new Ze,cm=new lt;cm.set(-1,0,0,0,1,0,0,0,1);function SM(i,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,Nh(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,x,S,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(f,m):m.isMeshLambertMaterial?(r(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(f,m),g(f,m)):m.isMeshPhongMaterial?(r(f,m),h(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(f,m),d(f,m),m.isMeshPhysicalMaterial&&u(f,m,M)):m.isMeshMatcapMaterial?(r(f,m),p(f,m)):m.isMeshDepthMaterial?r(f,m):m.isMeshDistanceMaterial?(r(f,m),_(f,m)):m.isMeshNormalMaterial?r(f,m):m.isLineBasicMaterial?(a(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?l(f,m,x,S):m.isSpriteMaterial?c(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===zn&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===zn&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);let x=e.get(m),S=x.envMap,M=x.envMapRotation;S&&(f.envMap.value=S,f.envMapRotation.value.setFromMatrix4(MM.makeRotationFromEuler(M)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(cm),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function a(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function l(f,m,x,S){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*x,f.scale.value=S*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function c(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function h(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function g(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function d(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function u(f,m,x){f.ior.value=m.ior,m.diffuseRoughness>0&&(f.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(f.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,f.diffuseRoughnessMapTransform))),m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===zn&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,f.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=x.texture,f.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function p(f,m){m.matcap&&(f.matcap.value=m.matcap)}function _(f,m){let x=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(x.matrixWorld),f.nearDistance.value=x.shadow.camera.near,f.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bM(i,e,t,n){let s={},r={};function a(x,S){let M=S.program;n.uniformBlockBinding(x,M,s[x.id])}function o(x,S){let M=s[x.id];M===void 0&&(p(x),M=l(x),s[x.id]=M,x.addEventListener("dispose",f));let T=S.program;n.updateUBOMapping(x,T);let b=e.render.frame;r[x.id]!==b&&(c(x),r[x.id]=b)}function l(x){let S=i.createBuffer(),M=x.__size,T=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,M,T),i.bindBuffer(i.UNIFORM_BUFFER,null),S}function c(x){let S=s[x.id],M=x.uniforms,T=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,v=M.length;b<v;b++){let y=M[b];if(Array.isArray(y))for(let L=0,w=y.length;L<w;L++)h(y[L],b,L,T);else h(y,b,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,S,M,T){if(d(x,S,M,T)===!0){let b=x.__offset,v=x.value;if(Array.isArray(v)){let y=0;for(let L=0;L<v.length;L++){let w=v[L],P=_(w,!0);g(w,x.__data,y),y+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(v,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,x.__data)}}function g(x,S,M){typeof x=="number"||typeof x=="boolean"?S[M]=x:x.isMatrix3?(S[M]=x.elements[0],S[M+1]=x.elements[1],S[M+2]=x.elements[2],S[M+3]=0,S[M+4]=x.elements[3],S[M+5]=x.elements[4],S[M+6]=x.elements[5],S[M+7]=0,S[M+8]=x.elements[6],S[M+9]=x.elements[7],S[M+10]=x.elements[8],S[M+11]=0):ArrayBuffer.isView(x)?S.set(x.subarray(0,S.length-M),M):x.toArray(S,M)}function d(x,S,M,T){let b=x.value,v=S+"_"+M;if(Array.isArray(b)){T[v]===void 0&&(T[v]=[]);let y=T[v],L=!1;for(let w=0;w<b.length;w++)u(b[w],y,w)===!0&&(L=!0);return L}return u(b,T,v)}function u(x,S,M){if(S[M]===void 0)return typeof x=="number"||typeof x=="boolean"?S[M]=x:ArrayBuffer.isView(x)?S[M]=x.slice():S[M]=x.clone(),!0;{let T=S[M];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return S[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let S=x.uniforms,M=0,T=16;for(let v=0,y=S.length;v<y;v++){let L=Array.isArray(S[v])?S[v]:[S[v]];for(let w=0,P=L.length;w<P;w++){let R=L[w],E=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(S[v])||Array.isArray(R.value),F=M;for(let N=0,B=E.length;N<B;N++){let k=E[N],j=_(k,D),U=M%T,X=U%j.boundary,K=U+X;M+=X,K!==0&&T-K<j.storage&&(M+=T-K),N===0&&(F=M),M+=j.storage}let O=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new O((M-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let b=M%T;return b>0&&(M+=T-b),x.__size=M,x.__cache={},this}function _(x,S){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):et("WebGLRenderer: Unsupported uniform value type.",x),S===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function f(x){let S=x.target;S.removeEventListener("dispose",f),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var wM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ui=null;function EM(){return Ui===null&&(Ui=new bn(wM,16,16,Gn,tn),Ui.name="DFG_LUT",Ui.minFilter=Ft,Ui.magFilter=Ft,Ui.wrapS=Ci,Ui.wrapT=Ci,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}var Wc=class{constructor(e={}){let{canvas:t=_p(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:d=!1,outputBufferType:u=En}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let _=u,f=new Set([cr,oc,ac]),m=new Set([En,_i,Kr,lr,sc,rc]),x=new Uint32Array(4),S=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,b=null,v=[],y=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,P=!1,R=null,E=null,D=null,F=null;this._outputColorSpace=jn;let O=0,N=0,B=null,k=-1,j=null,U=new Ke,X=new Ke,K=null,H=new Ct(0),te=0,q=t.width,ne=t.height,oe=1,le=null,xe=null,fe=new Ke(0,0,q,ne),Y=new Ke(0,0,q,ne),ee=!1,V=new tr,$=new Ll,J=!1,ce=!1,se=new Ze,Se=new W,we=new Ke,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ue=!1;function Ae(){return B===null?oe:1}let G=n;function yt(C,Z){return t.getContext(C,Z)}let Ve,nt,Me,rt,We,Ge,I,A,Q,me,ve,Le,Ie,pe,ae,ye,Oe,z,he,ge,be,Ce,Re;try{let C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",De,!1),G===null){let Z="webgl2";if(G=yt(Z,C),G===null)throw yt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(C){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",De,!1),tt("WebGLRenderer: "+C.message),C}function qe(){Ve=new U_(G),Ve.init(),be=new xM(G,Ve),nt=new E_(G,Ve,e,be),Me=new gM(G,Ve),nt.reversedDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),E=G.createFramebuffer(),D=G.createFramebuffer(),F=G.createFramebuffer(),rt=new B_(G),We=new nM,Ge=new vM(G,Ve,Me,We,nt,be,rt),I=new F_(w),A=new kv(G),Ce=new b_(G,A),Q=new O_(G,A,rt,Ce),me=new H_(G,Q,A,Ce,rt),z=new z_(G,nt,Ge),ae=new T_(We),ve=new tM(w,I,Ve,nt,Ce,ae),Le=new SM(w,We),Ie=new sM,pe=new uM(Ve),Oe=new S_(w,I,Me,me,p,l),ye=new mM(w,me,nt),Re=new bM(G,rt,nt,Me),he=new w_(G,Ve,rt),ge=new k_(G,Ve,rt),rt.programs=ve.programs,w.capabilities=nt,w.extensions=Ve,w.properties=We,w.renderLists=Ie,w.shadowMap=ye,w.state=Me,w.info=rt}_!==En&&(L=new G_(_,t.width,t.height,o,s,r));let _e=new $h(w,G);this.xr=_e,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=Ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(C){C===void 0||C===oe||(oe=C,this.setSize(q,ne,!1))},this.getSize=function(C){return C.set(q,ne)},this.setSize=function(C,Z,ue=!0){if(_e.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}q=C,ne=Z,t.width=Math.floor(C*oe),t.height=Math.floor(Z*oe),ue===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(q*oe,ne*oe).floor()},this.setDrawingBufferSize=function(C,Z,ue){q=C,ne=Z,oe=ue,t.width=Math.floor(C*ue),t.height=Math.floor(Z*ue),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(_===En){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(U)},this.getViewport=function(C){return C.copy(fe)},this.setViewport=function(C,Z,ue,ie){C.isVector4?fe.set(C.x,C.y,C.z,C.w):fe.set(C,Z,ue,ie),Me.viewport(U.copy(fe).multiplyScalar(Ae()).round())},this.getScissor=function(C){return C.copy(Y)},this.setScissor=function(C,Z,ue,ie){C.isVector4?Y.set(C.x,C.y,C.z,C.w):Y.set(C,Z,ue,ie),Me.scissor(X.copy(Y).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(C){Me.setScissorTest(ee=C)},this.setOpaqueSort=function(C){le=C},this.setTransparentSort=function(C){xe=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,ue=!0){let ie=0;if(C){let re=!1;if(B!==null){let Ne=B.texture.format;re=f.has(Ne)}if(re){let Ne=B.texture.type,Xe=m.has(Ne),Fe=Oe.getClearColor(),He=Oe.getClearAlpha(),Qe=Fe.r,it=Fe.g,Et=Fe.b;Xe?(x[0]=Qe,x[1]=it,x[2]=Et,x[3]=He,G.clearBufferuiv(G.COLOR,0,x)):(S[0]=Qe,S[1]=it,S[2]=Et,S[3]=He,G.clearBufferiv(G.COLOR,0,S))}else ie|=G.COLOR_BUFFER_BIT}Z&&(ie|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),R=C},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",De,!1),L!==null&&L.dispose(),Oe.dispose(),Ie.dispose(),pe.dispose(),Ge.dispose(),We.dispose(),I.dispose(),me.dispose(),Q.dispose(),Ce.dispose(),Re.dispose(),ve.dispose(),_e.dispose(),_e.removeEventListener("sessionstart",va),_e.removeEventListener("sessionend",ke),ot.stop()};function dt(C){C.preventDefault(),Ph("WebGLRenderer: Context Lost."),P=!0}function $e(){Ph("WebGLRenderer: Context Restored."),P=!1;let C=rt.autoReset,Z=ye.enabled,ue=ye.autoUpdate,ie=ye.needsUpdate,re=ye.type;qe(),rt.autoReset=C,ye.enabled=Z,ye.autoUpdate=ue,ye.needsUpdate=ie,ye.type=re}function De(C){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ft(C){let Z=C.target;Z.removeEventListener("dispose",ft),Qt(Z)}function Qt(C){On(C),We.remove(C)}function On(C){let Z=We.get(C).programs;Z!==void 0&&(Z.forEach(function(ue){ve.releaseProgram(ue)}),(C.isShaderMaterial||C.isNodeMaterial)&&ve.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ue,ie,re,Ne){Z===null&&(Z=ze);let Xe=re.isMesh&&re.matrixWorld.determinantAffine()<0,Fe=yg(C,Z,ue,ie,re);Me.setMaterial(ie,Xe);let He=ue.index,Qe=1;if(ie.wireframe===!0){if(He=Q.getWireframeAttribute(ue),He===void 0)return;Qe=2}let it=ue.drawRange,Et=ue.attributes.position,Je=it.start*Qe,St=(it.start+it.count)*Qe;Ne!==null&&(Je=Math.max(Je,Ne.start*Qe),St=Math.min(St,(Ne.start+Ne.count)*Qe)),He!==null?(Je=Math.max(Je,0),St=Math.min(St,He.count)):Et!=null&&(Je=Math.max(Je,0),St=Math.min(St,Et.count));let rn=St-Je;if(rn<0||rn===1/0)return;Ce.setup(re,ie,Fe,ue,He);let Gt,Vt=he;if(He!==null&&(Gt=A.get(He),Vt=ge,Vt.setIndex(Gt)),re.isMesh)ie.wireframe===!0?(Me.setLineWidth(ie.wireframeLinewidth*Ae()),Vt.setMode(G.LINES)):Vt.setMode(G.TRIANGLES);else if(re.isLine){let Ln=ie.linewidth;Ln===void 0&&(Ln=1),Me.setLineWidth(Ln*Ae()),re.isLineSegments?Vt.setMode(G.LINES):re.isLineLoop?Vt.setMode(G.LINE_LOOP):Vt.setMode(G.LINE_STRIP)}else re.isPoints?Vt.setMode(G.POINTS):re.isSprite&&Vt.setMode(G.TRIANGLES);if(re.isBatchedMesh)if(Ve.get("WEBGL_multi_draw"))Vt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{let Ln=re._multiDrawStarts,Ye=re._multiDrawCounts,kn=re._multiDrawCount,Ut=He?A.get(He).bytesPerElement:1,qs=We.get(ie).currentProgram.getUniforms();for(let Pn=0;Pn<kn;Pn++)qs.setValue(G,"_gl_DrawID",Pn),Vt.render(Ln[Pn]/Ut,Ye[Pn])}else if(re.isInstancedMesh)Vt.renderInstances(Je,rn,re.count);else if(ue.isInstancedBufferGeometry){let Ln=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,Ye=Math.min(ue.instanceCount,Ln);Vt.renderInstances(Je,rn,Ye)}else Vt.render(Je,rn)};function ma(C,Z,ue,ie){R!==null&&C.isNodeMaterial&&R.setObject(ie,C),J===!0&&ae.setState(C,ue,!1),C.transparent===!0&&C.side===Zt&&C.forceSinglePass===!1?(C.side=zn,C.needsUpdate=!0,xa(C,Z,ie),C.side=Ds,C.needsUpdate=!0,xa(C,Z,ie),C.side=Zt):xa(C,Z,ie)}this.compile=function(C,Z,ue=null){ue===null&&(ue=C),R!==null&&R.renderStart(C,Z,ue),b=pe.get(ue),b.init(Z),y.push(b),ue.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),C!==ue&&C.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(b.pushLight(re),re.castShadow&&b.pushShadow(re))}),b.setupLights(),R!==null&&R.updateLights(b.state.lightsArray),ce=this.localClippingEnabled,J=ae.init(this.clippingPlanes,ce),J===!0&&ae.setGlobalState(this.clippingPlanes,Z),R!==null&&ye.render(b.state.shadowsArray,ue,Z);let ie=new Set;return C.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;let Ne=re.material;if(Ne)if(Array.isArray(Ne))for(let Xe=0;Xe<Ne.length;Xe++){let Fe=Ne[Xe];ma(Fe,ue,Z,re),ie.add(Fe)}else ma(Ne,ue,Z,re),ie.add(Ne)}),b=y.pop(),R!==null&&R.renderEnd(),ie},this.compileAsync=function(C,Z,ue=null){let ie=this.compile(C,Z,ue);return new Promise(re=>{function Ne(){if(ie.forEach(function(Xe){let He=We.get(Xe).currentProgram;(He===void 0||He.isReady())&&ie.delete(Xe)}),ie.size===0){re(C);return}setTimeout(Ne,10)}Ve.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let ga=null;function Uo(C){ga&&ga(C)}function va(){ot.stop()}function ke(){ot.start()}let ot=new Qp;ot.setAnimationLoop(Uo),typeof self<"u"&&ot.setContext(self),this.setAnimationLoop=function(C){ga=C,_e.setAnimationLoop(C),C===null?ot.stop():ot.start()},_e.addEventListener("sessionstart",va),_e.addEventListener("sessionend",ke),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;R!==null&&R.renderStart(C,Z);let ue=_e.enabled===!0&&_e.isPresenting===!0,ie=L!==null&&(B===null||ue)&&L.begin(w,B);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),_e.enabled===!0&&_e.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(_e.cameraAutoUpdate===!0&&_e.updateCamera(Z),Z=_e.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,Z,B),b=pe.get(C,y.length),b.init(Z),b.state.textureUnits=Ge.getTextureUnits(),y.push(b),se.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?$.setFromArrayCamera(Z):V.setFromProjectionMatrix(se,ri,Z.reversedDepth),ce=this.localClippingEnabled,J=ae.init(this.clippingPlanes,ce),T=Ie.get(C,v.length),T.init(),v.push(T),this.info.render.frame++,_e.enabled===!0&&_e.isPresenting===!0){let Xe=w.xr.getDepthSensingMesh();Xe!==null&&Ht(Xe,Z,-1/0,w.sortObjects)}Ht(C,Z,0,w.sortObjects),T.finish(),R!==null&&R.updateLights(b.state.lightsArray),w.sortObjects===!0&&T.sort(le,xe),Ue=_e.enabled===!1||_e.isPresenting===!1||_e.hasDepthSensing()===!1,Ue&&Oe.addToRenderList(T,C),this.info.autoReset===!0&&this.info.reset(),J===!0&&ae.beginShadows();let re=b.state.shadowsArray;if(ye.render(re,C,Z),J===!0&&ae.endShadows(),(ie&&L.hasRenderPass())===!1){let Xe=T.opaque,Fe=T.transmissive;if(b.setupLights(),Z.isArrayCamera){let He=Z.cameras;if(Fe.length>0)for(let Qe=0,it=He.length;Qe<it;Qe++){let Et=He[Qe];Zn(Xe,Fe,C,Et)}Ue&&Oe.render(C);for(let Qe=0,it=He.length;Qe<it;Qe++){let Et=He[Qe];wt(T,C,Et,Et.viewport)}}else Fe.length>0&&Zn(Xe,Fe,C,Z),Ue&&Oe.render(C),wt(T,C,Z)}B!==null&&N===0&&(Ge.updateMultisampleRenderTarget(B),Ge.updateRenderTargetMipmap(B)),ie&&L.end(w),C.isScene===!0&&C.onAfterRender(w,C,Z),Ce.resetDefaultState(),k=-1,j=null,y.pop(),y.length>0?(b=y[y.length-1],Ge.setTextureUnits(b.state.textureUnits),J===!0&&ae.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,R!==null&&R.renderEnd()};function Ht(C,Z,ue,ie){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ue=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)b.pushLight(C),C.castShadow&&b.pushShadow(C);else if(C.isSprite){let Xe=Z.isArrayCamera?$:V;if(!C.frustumCulled||C.intersectsFrustum(Xe)){ie&&we.setFromMatrixPosition(C.matrixWorld).applyMatrix4(se);let Fe=me.update(C),He=C.material;He.visible&&T.push(C,Fe,He,ue,we.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){let Xe=Z.isArrayCamera?$:V;if(!C.frustumCulled||C.intersectsFrustum(Xe)){let Fe=me.update(C),He=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),we.copy(C.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),we.copy(Fe.boundingSphere.center)),we.applyMatrix4(C.matrixWorld).applyMatrix4(se)),Array.isArray(He)){let Qe=Fe.groups;for(let it=0,Et=Qe.length;it<Et;it++){let Je=Qe[it],St=He[Je.materialIndex];St&&St.visible&&T.push(C,Fe,St,ue,we.z,Je,Z)}}else He.visible&&T.push(C,Fe,He,ue,we.z,null,Z)}}}let Ne=C.children;for(let Xe=0,Fe=Ne.length;Xe<Fe;Xe++)Ht(Ne[Xe],Z,ue,ie)}function wt(C,Z,ue,ie){let{opaque:re,transmissive:Ne,transparent:Xe}=C;b.setupLightsView(ue),J===!0&&ae.setGlobalState(w.clippingPlanes,ue),ie&&Me.viewport(U.copy(ie)),re.length>0&&Ei(re,Z,ue),Ne.length>0&&Ei(Ne,Z,ue),Xe.length>0&&Ei(Xe,Z,ue),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Zn(C,Z,ue,ie){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[ie.id]===void 0){let Je=Ve.has("EXT_color_buffer_half_float")||Ve.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[ie.id]=new zt(1,1,{generateMipmaps:!0,type:Je?tn:En,minFilter:wn,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bt.workingColorSpace})}let Ne=b.state.transmissionRenderTarget[ie.id],Xe=ie.viewport||U;Ne.setSize(Xe.z*w.transmissionResolutionScale,Xe.w*w.transmissionResolutionScale);let Fe=w.getRenderTarget(),He=w.getActiveCubeFace(),Qe=w.getActiveMipmapLevel();w.setRenderTarget(Ne),w.getClearColor(H),te=w.getClearAlpha(),te<1&&w.setClearColor(16777215,.5),w.clear(),Ue&&Oe.render(ue);let it=w.toneMapping;w.toneMapping=ai;let Et=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),b.setupLightsView(ie),J===!0&&ae.setGlobalState(w.clippingPlanes,ie),Ei(C,ue,ie),Ge.updateMultisampleRenderTarget(Ne),Ge.updateRenderTargetMipmap(Ne),Ve.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let St=0,rn=Z.length;St<rn;St++){let Gt=Z[St],{object:Vt,geometry:Ln,material:Ye,group:kn}=Gt;if(Ye.side===Zt&&Vt.layers.test(ie.layers)){let Ut=Ye.side;Ye.side=zn,Ye.needsUpdate=!0,Ws(Vt,ue,ie,Ln,Ye,kn),Ye.side=Ut,Ye.needsUpdate=!0,Je=!0}}Je===!0&&(Ge.updateMultisampleRenderTarget(Ne),Ge.updateRenderTargetMipmap(Ne))}w.setRenderTarget(Fe,He,Qe),w.setClearColor(H,te),Et!==void 0&&(ie.viewport=Et),w.toneMapping=it}function Ei(C,Z,ue){let ie=Z.isScene===!0?Z.overrideMaterial:null;for(let re=0,Ne=C.length;re<Ne;re++){let Xe=C[re],{object:Fe,geometry:He,group:Qe}=Xe,it=Xe.material;it.allowOverride===!0&&ie!==null&&(it=ie),Fe.layers.test(ue.layers)&&Ws(Fe,Z,ue,He,it,Qe)}}function Ws(C,Z,ue,ie,re,Ne){R!==null&&re.isNodeMaterial&&R.setObject(C,re),C.onBeforeRender(w,Z,ue,ie,re,Ne),C.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),re.onBeforeRender(w,Z,ue,ie,C,Ne),re.transparent===!0&&re.side===Zt&&re.forceSinglePass===!1?(re.side=zn,re.needsUpdate=!0,w.renderBufferDirect(ue,Z,ie,re,C,Ne),re.side=Ds,re.needsUpdate=!0,w.renderBufferDirect(ue,Z,ie,re,C,Ne),re.side=Zt):w.renderBufferDirect(ue,Z,ie,re,C,Ne),C.onAfterRender(w,Z,ue,ie,re,Ne)}function tf(C){let Z=0;for(let ue of C)ue.texture!==null&&Z++;return Z}function xa(C,Z,ue){Z.isScene!==!0&&(Z=ze);let ie=We.get(C),re=b.state.lights,Ne=b.state.shadowsArray,Xe=re.state.version,Fe=ve.getParameters(C,re.state,Ne,Z,ue,b.state.lightProbeGridArray),He=ve.getProgramCacheKey(Fe),Qe=ie.programs;ie.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,ie.fog=Z.fog;let it=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ie.envMap=I.get(C.envMap||ie.environment,it),ie.envMapRotation=ie.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,Qe===void 0&&(C.addEventListener("dispose",ft),Qe=new Map,ie.programs=Qe,ie.programVariants=new Map);let Et=Qe.get(He);if(Et!==void 0){if(ie.currentProgram===Et&&ie.lightsStateVersion===Xe)return sf(C,Fe),Et}else Fe.uniforms=ve.getUniforms(C),R!==null&&C.isNodeMaterial&&R.build(C,ue,Fe),C.onBeforeCompile(Fe,w),Et=ve.acquireProgram(Fe,He),Qe.set(He,Et),ie.uniforms=Fe.uniforms;let Je=ie.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Je.clippingPlanes=ae.uniform),sf(C,Fe),ie.needsLights=Mg(C),ie.lightsStateVersion=Xe,ie.needsLights&&(Je.ambientLightColor.value=re.state.ambient,Je.sunLights.value=re.state.sun,Je.sunLightShadows.value=re.state.sunShadow,Je.directionalLights.value=re.state.directional,Je.directionalLightShadows.value=re.state.directionalShadow,Je.spotLights.value=re.state.spot,Je.spotLightShadows.value=re.state.spotShadow,Je.rectAreaLights.value=re.state.rectArea,Je.ltc_1.value=re.state.rectAreaLTC1,Je.ltc_2.value=re.state.rectAreaLTC2,Je.pointLights.value=re.state.point,Je.pointLightShadows.value=re.state.pointShadow,Je.hemisphereLights.value=re.state.hemi,Je.sunShadowMatrix.value=re.state.sunShadowMatrix,Je.sunShadowCascade.value=re.state.sunShadowCascade,Je.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Je.spotLightMatrix.value=re.state.spotLightMatrix,Je.spotLightMap.value=re.state.spotLightMap,Je.pointShadowMatrix.value=re.state.pointShadowMatrix),ie.numLightProbeGrids=tf(b.state.lightProbeGridArray),ie.currentProgram=Et,ie.uniformsList=null,Et}function xg(C,Z,ue,ie,re){let Ne=We.get(C),Xe=Ne.currentProgram.id+","+ie+","+re,Fe=Ne.programVariants.get(Xe);return Fe===void 0?(Fe=xa(C,Z,ue),Ne.programVariants.set(Xe,Fe)):(Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=ie,Ne.toneMapping=re),Fe}function nf(C){if(C.uniformsList===null){let Z=C.currentProgram.getUniforms();C.uniformsList=jr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function sf(C,Z){let ue=We.get(C);ue.outputColorSpace=Z.outputColorSpace,ue.batching=Z.batching,ue.batchingColor=Z.batchingColor,ue.instancing=Z.instancing,ue.instancingColor=Z.instancingColor,ue.instancingMorph=Z.instancingMorph,ue.skinning=Z.skinning,ue.morphTargets=Z.morphTargets,ue.morphNormals=Z.morphNormals,ue.morphColors=Z.morphColors,ue.morphTargetsCount=Z.morphTargetsCount,ue.numClippingPlanes=Z.numClippingPlanes,ue.numIntersection=Z.numClipIntersection,ue.vertexAlphas=Z.vertexAlphas,ue.vertexTangents=Z.vertexTangents,ue.toneMapping=Z.toneMapping}function yg(C,Z,ue,ie,re){Z.isScene!==!0&&(Z=ze),Ge.resetTextureUnits();let Ne=Z.fog,Xe=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial?Z.environment:null,Fe=B===null?w.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:bt.workingColorSpace,He=ie.isMeshStandardMaterial||ie.isMeshLambertMaterial&&!ie.envMap||ie.isMeshPhongMaterial&&!ie.envMap,Qe=I.get(ie.envMap||Xe,He),it=ie.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,Et=!!ue.attributes.tangent&&(!!ie.normalMap||ie.anisotropy>0),Je=!!ue.morphAttributes.position,St=!!ue.morphAttributes.normal,rn=!!ue.morphAttributes.color,Gt=ai;ie.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Gt=w.toneMapping);let Vt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,Ln=Vt!==void 0?Vt.length:0,Ye=We.get(ie),kn=b.state.lights;if(J===!0&&(ce===!0||C!==j)){let Yt=C===j&&ie.id===k;ae.setState(ie,C,Yt)}let Ut=!1,qs=!1;ie.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==kn.state.version||re.isBatchedMesh&&Ye.batching===!1||!re.isBatchedMesh&&Ye.batching===!0||re.isBatchedMesh&&Ye.batchingColor===!0&&re._colorsTexture===null||re.isBatchedMesh&&Ye.batchingColor===!1&&re._colorsTexture!==null||re.isInstancedMesh&&Ye.instancing===!1||!re.isInstancedMesh&&Ye.instancing===!0||re.isSkinnedMesh&&Ye.skinning===!1||!re.isSkinnedMesh&&Ye.skinning===!0||re.isInstancedMesh&&Ye.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&Ye.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&Ye.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&Ye.instancingMorph===!1&&re.morphTexture!==null||Ye.envMap!==Qe||ie.fog===!0&&Ye.fog!==Ne||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==ae.numPlanes||Ye.numIntersection!==ae.numIntersection)||Ye.vertexAlphas!==it||Ye.vertexTangents!==Et||Ye.morphTargets!==Je||Ye.morphNormals!==St||Ye.morphColors!==rn||Ye.morphTargetsCount!==Ln||Ye.numLightProbeGrids!==tf(b.state.lightProbeGridArray)?Ut=!0:(Ye.outputColorSpace!==Fe||Ye.toneMapping!==Gt)&&(qs=!0):(Ut=!0,Ye.__version=ie.version);let Pn=Ye.currentProgram;(Ut===!0||qs===!0)&&(Pn=qs===!0?xg(ie,Z,re,Fe,Gt):xa(ie,Z,re),R&&ie.isNodeMaterial&&R.onUpdateProgram(ie,Pn,Ye));let Oo=!1,ys=!1,Xs=!1,It=Pn.getUniforms(),Sn=Ye.uniforms;if(Me.useProgram(Pn.program)&&(Oo=!0,ys=!0,Xs=!0),ie.id!==k&&(k=ie.id,ys=!0),Oo||j!==C){Me.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),It.setValue(G,"projectionMatrix",C.projectionMatrix),It.setValue(G,"viewMatrix",C.matrixWorldInverse);let pn=It.map.cameraPosition;pn!==void 0&&pn.setValue(G,Se.setFromMatrixPosition(C.matrixWorld)),nt.logarithmicDepthBuffer&&It.setValue(G,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ie.isMeshPhongMaterial||ie.isMeshToonMaterial||ie.isMeshLambertMaterial||ie.isMeshBasicMaterial||ie.isMeshStandardMaterial||ie.isShaderMaterial)&&It.setValue(G,"isOrthographic",C.isOrthographicCamera===!0),j!==C&&(j=C,ys=!0,Xs=!0)}if(Ye.needsLights&&(kn.state.sunShadowMap.length>0&&It.setValue(G,"sunShadowMap",kn.state.sunShadowMap,Ge),kn.state.directionalShadowMap.length>0&&It.setValue(G,"directionalShadowMap",kn.state.directionalShadowMap,Ge),kn.state.spotShadowMap.length>0&&It.setValue(G,"spotShadowMap",kn.state.spotShadowMap,Ge),kn.state.pointShadowMap.length>0&&It.setValue(G,"pointShadowMap",kn.state.pointShadowMap,Ge)),re.isSkinnedMesh){It.setOptional(G,re,"bindMatrix"),It.setOptional(G,re,"bindMatrixInverse");let Yt=re.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),It.setValue(G,"boneTexture",Yt.boneTexture,Ge))}re.isBatchedMesh&&(It.setOptional(G,re,"batchingTexture"),It.setValue(G,"batchingTexture",re._matricesTexture,Ge),It.setOptional(G,re,"batchingIdTexture"),It.setValue(G,"batchingIdTexture",re._indirectTexture,Ge),It.setOptional(G,re,"batchingColorTexture"),re._colorsTexture!==null&&It.setValue(G,"batchingColorTexture",re._colorsTexture,Ge));let di=ue.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&z.update(re,ue,Pn),(ys||Ye.receiveShadow!==re.receiveShadow)&&(Ye.receiveShadow=re.receiveShadow,It.setValue(G,"receiveShadow",re.receiveShadow)),(ie.isMeshStandardMaterial||ie.isMeshLambertMaterial||ie.isMeshPhongMaterial)&&ie.envMap===null&&Z.environment!==null&&(Sn.envMapIntensity.value=Z.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=EM()),ys){if(It.setValue(G,"toneMappingExposure",w.toneMappingExposure),Ye.needsLights&&_g(Sn,Xs),Ne&&ie.fog===!0&&Le.refreshFogUniforms(Sn,Ne),Le.refreshMaterialUniforms(Sn,ie,oe,ne,b.state.transmissionRenderTarget[C.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Yt=M,pn=0;for(let Ti of b.state.lightProbeGridArray)Ti.texture!==null&&(Yt.textures[pn]=Ti.texture,Yt.min[pn]=Ti.boundingBox.min,Yt.max[pn]=Ti.boundingBox.max,Yt.resolution[pn]=Ti.resolution,Yt.intensity[pn]=Ti.intensity,pn++);for(let Ti in Yt)Yt[Ti].length=pn;Sn.probesSH.value=Yt.textures,Sn.probesMin.value=Yt.min,Sn.probesMax.value=Yt.max,Sn.probesResolution.value=Yt.resolution,Sn.probesIntensity.value=Yt.intensity}jr.upload(G,nf(Ye),Sn,Ge)}if(ie.isShaderMaterial&&ie.uniformsNeedUpdate===!0&&(jr.upload(G,nf(Ye),Sn,Ge),ie.uniformsNeedUpdate=!1),ie.isSpriteMaterial&&It.setValue(G,"center",re.center),It.setValue(G,"modelViewMatrix",re.modelViewMatrix),It.setValue(G,"normalMatrix",re.normalMatrix),It.setValue(G,"modelMatrix",re.matrixWorld),ie.uniformsGroups!==void 0){let Yt=ie.uniformsGroups;for(let pn=0,Ti=Yt.length;pn<Ti;pn++){let af=Yt[pn];Re.update(af,Pn),Re.bind(af,Pn)}}return Pn}function _g(C,Z){C.ambientLightColor.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function Mg(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(C,Z,ue){let ie=We.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),We.get(C.texture).__webglTexture=Z,We.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:ue,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){let ue=We.get(C);ue.__webglFramebuffer=Z,ue.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,ue=0){B=C,O=Z,N=ue;let ie=null,re=!1,Ne=!1;if(C){let Fe=We.get(C);if(Fe.__useDefaultFramebuffer!==void 0){Me.bindFramebuffer(G.FRAMEBUFFER,Fe.__webglFramebuffer),U.copy(C.viewport),X.copy(C.scissor),K=C.scissorTest,Me.viewport(U),Me.scissor(X),Me.setScissorTest(K),k=-1;return}else if(Fe.__webglFramebuffer===void 0)Ge.setupRenderTarget(C);else if(Fe.__hasExternalTextures)Ge.rebindTextures(C,We.get(C.texture).__webglTexture,We.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let it=C.depthTexture;if(Fe.__boundDepthTexture!==it){if(it!==null&&We.has(it)&&(C.width!==it.image.width||C.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(C)}}let He=C.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Ne=!0);let Qe=We.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Qe[Z])?ie=Qe[Z][ue]:ie=Qe[Z],re=!0):C.samples>0&&Ge.useMultisampledRTT(C)===!1?ie=We.get(C).__webglMultisampledFramebuffer:Array.isArray(Qe)?ie=Qe[ue]:ie=Qe,U.copy(C.viewport),X.copy(C.scissor),K=C.scissorTest}else U.copy(fe).multiplyScalar(oe).round(),X.copy(Y).multiplyScalar(oe).round(),K=ee;if(ue!==0&&(ie=E),Me.bindFramebuffer(G.FRAMEBUFFER,ie)&&Me.drawBuffers(C,ie),Me.viewport(U),Me.scissor(X),Me.setScissorTest(K),re){let Fe=We.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Fe.__webglTexture,ue)}else if(Ne){let Fe=Z;for(let He=0;He<C.textures.length;He++){let Qe=We.get(C.textures[He]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+He,Qe.__webglTexture,ue,Fe)}}else if(C!==null&&ue!==0){let Fe=We.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Fe.__webglTexture,ue)}k=-1};function rf(C){let Z=We.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=nt.textureFormatReadable(C.format),Z.__typeReadable=nt.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,ue,ie,re,Ne,Xe,Fe=0){if(!(C&&C.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe]),Array.isArray(He)&&(He=He[0]),He){let Qe=Me.getBoundFramebuffer(G.READ_FRAMEBUFFER);Me.bindFramebuffer(G.READ_FRAMEBUFFER,He);try{let it=C.textures[Fe],Et=it.format,Je=it.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Fe);let St=rf(it);if(St.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-ie&&ue>=0&&ue<=C.height-re&&G.readPixels(Z,ue,ie,re,be.convert(Et),be.convert(Je),Ne)}finally{Me.bindFramebuffer(G.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ue,ie,re,Ne,Xe,Fe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=We.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Xe!==void 0&&(He=He[Xe]),Array.isArray(He)&&(He=He[0]),He)if(Z>=0&&Z<=C.width-ie&&ue>=0&&ue<=C.height-re){let Qe=Me.getBoundFramebuffer(G.READ_FRAMEBUFFER);Me.bindFramebuffer(G.READ_FRAMEBUFFER,He);let it=C.textures[Fe],Et=it.format,Je=it.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Fe);let St=rf(it);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rn=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,rn),G.bufferData(G.PIXEL_PACK_BUFFER,Ne.byteLength,G.STREAM_READ),G.readPixels(Z,ue,ie,re,be.convert(Et),be.convert(Je),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),Me.bindFramebuffer(G.READ_FRAMEBUFFER,Qe);let Gt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Sp(G,Gt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,rn),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Ne),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(rn),G.deleteSync(Gt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,ue=0){let ie=Math.pow(2,-ue),re=Math.floor(C.image.width*ie),Ne=Math.floor(C.image.height*ie),Xe=Z!==null?Z.x:0,Fe=Z!==null?Z.y:0;Ge.setTexture2D(C,0),Me.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,ue,0,0,Xe,Fe,re,Ne),Me.unbindTexture()},this.copyTextureToTexture=function(C,Z,ue=null,ie=null,re=0,Ne=0){let Xe,Fe,He,Qe,it,Et,Je,St,rn,Gt=C.isCompressedTexture?C.mipmaps[Ne]:C.image;if(ue!==null)Xe=ue.max.x-ue.min.x,Fe=ue.max.y-ue.min.y,He=ue.isBox3?ue.max.z-ue.min.z:1,Qe=ue.min.x,it=ue.min.y,Et=ue.isBox3?ue.min.z:0;else{let It=Math.pow(2,-re);Xe=Math.floor(C.width*It),Fe=Math.floor(C.height*It),C.isDataArrayTexture?He=Gt.depth:C.isData3DTexture?He=Math.floor(Gt.depth*It):He=1,Qe=0,it=0,Et=0}ie!==null?(Je=ie.x,St=ie.y,rn=ie.z):(Je=0,St=0,rn=0);let Vt=be.convert(Z.format),Ln=be.convert(Z.type),Ye;Z.isData3DTexture?(Ge.setTexture3D(Z,0),Ye=G.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Ge.setTexture2DArray(Z,0),Ye=G.TEXTURE_2D_ARRAY):(Ge.setTexture2D(Z,0),Ye=G.TEXTURE_2D),Me.activeTexture(G.TEXTURE0),Me.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),Me.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Me.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment);let kn=Me.getParameter(G.UNPACK_ROW_LENGTH),Ut=Me.getParameter(G.UNPACK_IMAGE_HEIGHT),qs=Me.getParameter(G.UNPACK_SKIP_PIXELS),Pn=Me.getParameter(G.UNPACK_SKIP_ROWS),Oo=Me.getParameter(G.UNPACK_SKIP_IMAGES);Me.pixelStorei(G.UNPACK_ROW_LENGTH,Gt.width),Me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Gt.height),Me.pixelStorei(G.UNPACK_SKIP_PIXELS,Qe),Me.pixelStorei(G.UNPACK_SKIP_ROWS,it),Me.pixelStorei(G.UNPACK_SKIP_IMAGES,Et);let ys=C.isDataArrayTexture||C.isData3DTexture,Xs=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){let It=We.get(C),Sn=We.get(Z),di=We.get(It.__renderTarget),Yt=We.get(Sn.__renderTarget);Me.bindFramebuffer(G.READ_FRAMEBUFFER,di.__webglFramebuffer),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let pn=0;pn<He;pn++)ys&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(C).__webglTexture,re,Et+pn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,We.get(Z).__webglTexture,Ne,rn+pn)),G.blitFramebuffer(Qe,it,Qe+Xe,it+Fe,Je,St,Je+Xe,St+Fe,G.DEPTH_BUFFER_BIT,G.NEAREST);Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(re!==0||C.isRenderTargetTexture||We.has(C)){let It=We.get(C),Sn=We.get(Z);Me.bindFramebuffer(G.READ_FRAMEBUFFER,D),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,F);for(let di=0;di<He;di++)ys?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,It.__webglTexture,re,Et+di):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,re),Xs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Sn.__webglTexture,Ne,rn+di):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Sn.__webglTexture,Ne),re!==0?G.blitFramebuffer(Qe,it,Qe+Xe,it+Fe,Je,St,Je+Xe,St+Fe,G.COLOR_BUFFER_BIT,G.NEAREST):Xs?G.copyTexSubImage3D(Ye,Ne,Je,St,rn+di,Qe,it,Xe,Fe):G.copyTexSubImage2D(Ye,Ne,Je,St,Qe,it,Xe,Fe);Me.bindFramebuffer(G.READ_FRAMEBUFFER,null),Me.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Xs?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(Ye,Ne,Je,St,rn,Xe,Fe,He,Vt,Ln,Gt.data):Z.isCompressedArrayTexture?G.compressedTexSubImage3D(Ye,Ne,Je,St,rn,Gt.width,Gt.height,He,Vt,Gt.data):G.texSubImage3D(Ye,Ne,Je,St,rn,Xe,Fe,He,Vt,Ln,Gt):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Ne,Je,St,Xe,Fe,Vt,Ln,Gt.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Ne,Je,St,Gt.width,Gt.height,Vt,Gt.data):G.texSubImage2D(G.TEXTURE_2D,Ne,Je,St,Xe,Fe,Vt,Ln,Gt);Me.pixelStorei(G.UNPACK_ROW_LENGTH,kn),Me.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ut),Me.pixelStorei(G.UNPACK_SKIP_PIXELS,qs),Me.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),Me.pixelStorei(G.UNPACK_SKIP_IMAGES,Oo),Ne===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&G.generateMipmap(Ye),Me.unbindTexture()},this.initRenderTarget=function(C){We.get(C).__webglFramebuffer===void 0&&Ge.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ge.setTextureCube(C,0):C.isData3DTexture?Ge.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ge.setTexture2DArray(C,0):Ge.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){O=0,N=0,B=null,Me.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=bt._getUnpackColorSpace()}};var At=(i,e,t)=>new W(i/255,e/255,t/255),um={id:"no",dir:"no/",LIMIT:150,START:14,FINISH:1056,JOINS:[466.6,846.3],menu:[118,.9],view:[560,560,640],exposure:1,bloom:.035,knee:.86,grade:[1.07,.16,.2],PAL:[{top:At(150,189,228),mid:At(141,181,220),low:At(182,204,228),cloud:At(184,206,230),lit:At(214,226,240),shade:At(172,191,214),near:At(168,191,219),sun:new W(.45,.72,.28),cl:[.165,.035,.05,170],fog:1/11e3,drift:.16,hide:1,flakes:160,wind:3},{top:At(163,185,214),mid:At(172,193,220),low:At(182,201,225),cloud:At(178,198,224),lit:At(217,230,244),shade:At(168,187,213),near:At(160,181,208),sun:new W(-.25,.8,.3),cl:[.9,.3,.15,150],fog:1/13e3,drift:.42,hide:0,flakes:420,wind:6},{top:At(127,153,178),mid:At(130,157,182),low:At(134,161,186),cloud:At(130,157,182),lit:At(168,190,211),shade:At(144,169,194),near:At(138,164,190),sun:new W(-.15,.85,.35),cl:[.9,.3,.05,190],fog:1/11e3,drift:1,hide:0,flakes:1500,wind:12}],ASP:[[.315,.372,.437],[.33,.388,.452],[.325,.4,.462]],photos:["photo_1680_500.jpg","photo_1685_1180.jpg","photo_1692_250.jpg"],photoLimit:[1851,1330,1538],HOUSES:[[[190,52,-.5,.5,11,6,2.7,1],[206,60,-.5,.5,7,5,2.4,0],[430,-50,1.1,-.2,14,5,2.3,0],[560,-26,0,.15,11,6,2.6,1],[585,-36,0,.1,8,5,2.4,0],[640,24,0,-.2,10,6,2.6,0]],[[720,-120,0,.4,9,6,2.5,0]],[]],tongues:[[150,9,1,1.9],[214,10,-1,2.3],[286,9,1,2.2],[352,11,-1,2.7],[418,10,1,2.4],[520,12,-1,3],[572,11,1,2.6],[628,12,-1,2.6],[684,12,1,3],[738,11,-1,3.1],[790,12,1,2.8],[874,12,-1,3.3],[909,11,1,2.7],[944,12,-1,2.9],[978,11,1,3.2],[1010,11,-1,3],[1038,9,1,2.4],[1085,12,-1,2.6]],WARP:[null,null,{u0:260,c:2.9,w:45}],LIFT:[{net:.066,from:14,to:466.6,r0:200,r1:1700},{net:.076,from:466.6,to:846.3,r0:200,r1:1700},{net:.07,from:846.3,to:1056,r0:200,r1:1700}],wind:(i,e)=>{let t=e(800,880,i);return t+e(480,540,i)*(1-t)*.32},windPush:[.35,1.9],gustHud:i=>i>800,snowy:(i,e)=>.35+.6*e(500,1e3,i),ghost:[.12,.42,1.9,1]},TM={id:"iz",lit:!0,dir:"iz/",LIMIT:240,START:14,FINISH:1886,JOINS:[],menu:[64,.9],roadFile:"webp",view:[900],exposure:.74,bloom:.085,knee:.6,grade:[1.06,.1,.16],PAL:[{top:At(96,142,196),mid:At(150,178,206),low:At(214,208,190),cloud:At(205,200,186),lit:At(226,220,204),shade:At(120,150,190),near:At(188,196,206),sun:new W(.159,.082,-.984),cl:[.2,.05,.05,170],fog:1/42e3,drift:1,hide:0,flakes:260,wind:11}],ASP:[[.36,.37,.39]],sunC:[4.5,3.75,1.9],skyC:[.115,.215,.36],photos:[],HOUSES:[[]],tongues:[],WARP:[null],LIFT:[{net:[[14,.068],[520,.06],[950,.082],[1400,.07],[1886,.084]],r0:240,r1:2600}],wind:(i,e)=>.55+.25*e(250,420,i)-.3*e(1180,1300,i)+.5*e(1480,1640,i),windPush:[.5,2.1],windDir:[.375,.927],gustHud:()=>!0,snowy:()=>.25,ghost:[.12,.42,1.9,1]},AM={id:"h3",lit:!0,dir:"h3/",LIMIT:240,START:14,FINISH:1824,JOINS:[],menu:[1330,.9],roadFile:"webp",view:[1e3],far:24e3,exposure:.95,bloom:.05,knee:.5,grade:[1.04,.05,.16],ootf:.2,PAL:[{top:At(120,160,205),mid:At(160,182,206),low:At(178,194,208),cloud:At(200,206,212),lit:At(236,236,226),shade:At(140,160,185),near:At(208,212,212),sun:new W(.94,.215,.266),cl:[.2,.05,.05,170],fog:1/6e4,drift:.3,hide:0,flakes:40,wind:5}],ASP:[[.36,.37,.39]],sunC:[3,2.9,2.05],skyC:[.36,.42,.42],photos:[],HOUSES:[[]],tongues:[[120,10,1,3.3],[196,11,-1,3.2],[262,10,1,3.6],[345,12,-1,3.6],[398,10,1,3.2],[470,12,1,3.9],[540,11,-1,3.7],[596,10,1,3.4],[668,13,-1,4.2],[742,11,1,3.8],[800,11,-1,3.5],[866,12,1,4.1],[938,12,-1,4],[1e3,10,1,3.5],[1066,12,-1,4.1],[1130,11,1,3.9],[1205,12,-1,4.2],[1262,10,1,3.7],[1338,12,-1,4],[1404,11,1,4],[1476,12,1,3.7],[1540,12,-1,4.2],[1612,11,1,4],[1680,12,-1,4],[1746,11,1,3.9],[1786,9,-1,3.2]],WARP:[null],LIFT:[{net:[[14,.072],[600,.062],[1150,.082],[1824,.07]],r0:330,r1:2400,sea:[2.5,15]}],wind:(i,e)=>.12+.3*e(420,620,i)-.15*e(1250,1500,i),windPush:[.3,1.3],windDir:[.45,.893],gustHud:()=>!1,snowy:()=>.06,ghost:[.12,.42,1.9,1]},hr={no:um,iz:TM,h3:AM},po=new URLSearchParams(location.search).get("h"),Te=hr[po]||um,Tn=!!Te.lit,os=Te.id==="iz",nn=Te.id==="h3";var je=(i,e,t)=>Math.min(Math.max(i,e),t),Ot=(i,e,t)=>i+(e-i)*t,ct=(i,e,t)=>(t=je((t-i)/(e-i),0,1),t*t*(3-2*t));var vt={get(i){try{return localStorage.getItem("karliyol."+i)}catch{return null}},set(i,e){try{localStorage.setItem("karliyol."+i,String(e))}catch{}}};var hm=new URLSearchParams(location.search).get("tel"),ki=document.documentElement,yn=hm?hm==="1":matchMedia("(hover:none) and (pointer:coarse)").matches,_n=yn?{dpr:2.2,px:24e5,aniso:4,fog:5,grid:1.6,shadow:512,stone:1024,crust:2048}:{dpr:99,px:3840*2400,aniso:16,fog:8,grid:1,shadow:1024,stone:2048,crust:2048},Yc=i=>ki.classList.toggle("touch",i),mo=()=>ki.classList.contains("touch");Yc(yn);yn&&document.querySelector("meta[name=theme-color]")?.setAttribute("content","#16222e");var $c=()=>ki.classList.contains("flip");function dm(i=!$c()){ki.classList.toggle("flip",i),vt.set("ters",i?1:0)}ki.classList.toggle("flip",vt.get("ters")==="1");var Zh=matchMedia("(orientation:portrait)"),Zc=()=>Zh.matches&&mo(),fm=(()=>{try{return new URLSearchParams(location.search).has("olc")&&sessionStorage.setItem("karliyol.olc","1"),sessionStorage.getItem("karliyol.olc")==="1"}catch{return!1}})(),pm=matchMedia("(display-mode:standalone),(display-mode:fullscreen)").matches||navigator.standalone===!0,ls={can:!!(ki.requestFullscreen||ki.webkitRequestFullscreen),get on(){return!!(document.fullscreenElement||document.webkitFullscreenElement)},async set(i){try{i&&!this.on?(await(ki.requestFullscreen?ki.requestFullscreen({navigationUI:"hide"}):ki.webkitRequestFullscreen()),await screen.orientation?.lock?.("landscape")):!i&&this.on&&await(document.exitFullscreen?document.exitFullscreen():document.webkitExitFullscreen())}catch{}}};var RM=/^(sk\.json|sk\.gz|A_(alb|nor)\.jpg|(no|h3)\/bitki\.webp|h3\/(yol|yan|rnk)\d\d\.webp)$/,gm=i=>yn&&RM.test(i),CM=i=>gm(i)?"tel/"+i:i,mm=()=>window.__A,Kc=new Map;function LM(i){let e=i.startsWith("tel/"),t=e?i.slice(4):i;return t.includes("/")&&!t.startsWith("ses/")&&!t.startsWith(Te.dir)||e!==gm(t)}var PM=i=>({jpg:"image/jpeg",webp:"image/webp"})[i.split(".").pop()]||"application/octet-stream";function IM(i){let e=atob(i),t=e.length,n=new Uint8Array(t);for(let s=0;s<t;s++)n[s]=e.charCodeAt(s);return n}async function vm(i,e){let t=window.__F?.[i],n=await fetch("assets/"+(t?`${t.file}?v=${t.v}`:i));if(!n.ok)throw new Error(i+" "+n.status);if(!e||!n.body)return n.arrayBuffer();let s=n.body.getReader(),r=[],a=0;for(;;){let{done:c,value:h}=await s.read();if(c)break;r.push(h),a+=h.length,e(h.length)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o.buffer}async function xm(i){let e=window.__F;if(!e)return;let t=Object.keys(e).filter(o=>!LM(o)),n=t.reduce((o,l)=>o+e[l].size,0),s=0,r=t.sort((o,l)=>e[l].size-e[o].size),a=async()=>{for(let o;o=r.shift();)for(let l=0;;l++){let c=0;try{Kc.set(o,await vm(o,h=>{c+=h,s+=h,i(Math.min(1,s/n))}));break}catch(h){if(s-=c,l>1)throw h;await new Promise(g=>setTimeout(g,800*(l+1)))}}};return await Promise.all([1,2,3,4,5,6].map(a)),!0}async function Bi(i){if(mm())return IM(mm()[i]).buffer;let e=CM(i);if(Kc.has(e)){let t=Kc.get(e);return Kc.delete(e),t}return vm(e)}async function cs(i){return JSON.parse(new TextDecoder().decode(await Bi(i)))}async function go(i){let e=new Blob([await Bi(i)],{type:PM(i)});return createImageBitmap(e,{imageOrientation:"none",premultiplyAlpha:"none",colorSpaceConversion:"none"})}var DM={load:["Yol haz\u0131rlan\u0131yor\u2026 %{}","Getting the road ready\u2026 {}%"],fail:["Oyun a\xE7\u0131lamad\u0131. Bu sayfay\u0131 g\xFCncel Chrome, Edge ya da Safari ile a\xE7.","The game could not open. Try a current Chrome, Edge or Safari."],fail_net:["Oyunun dosyalar\u0131 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.","The game\u2019s files could not be downloaded. Check your connection and reload the page."],fail_lost:["Ekran kart\u0131 g\xF6r\xFCnt\xFCy\xFC b\u0131rakt\u0131. S\xFCrmeye devam etmek i\xE7in sayfay\u0131 yenile.","The graphics card dropped the picture. Reload the page to ride on."],reload:["Sayfay\u0131 yenile","Reload the page"],back:["\u2190 Projeler","\u2190 Projects"],title:["Karl\u0131 Yol 2","Snow Road 2"],pick:["Haritan\u0131 se\xE7","Choose your map"],maps:["Harita se\xE7","Choose map"],bestm:["En iyi s\xFCren {} sn","Your best {} s"],nobest:["Hen\xFCz s\xFCre yok","No time yet"],no_name:["Norve\xE7 \xB7 Hemsedal","Norway \xB7 Hemsedal"],no_info:["Rv52 \xB7 1,0 km \xB7 kapal\u0131 hava, sonunda tipi","Rv52 \xB7 1.0 km \xB7 overcast, a blizzard at the end"],iz_name:["\u0130zlanda \xB7 Vatnalei\xF0","Iceland \xB7 Vatnalei\xF0"],iz_info:["56 numaral\u0131 yol \xB7 1,9 km \xB7 al\xE7ak g\xFCne\u015F, yerden esen kar","Road 56 \xB7 1.9 km \xB7 low sun, drifting snow"],h3_name:["\u0130zlanda \xB7 Bat\u0131 Fiyortlar\u0131","Iceland \xB7 Westfjords"],h3_info:["60 numaral\u0131 yol \xB7 1,8 km \xB7 alt\u0131n otlar, deniz k\u0131y\u0131s\u0131","Road 60 \xB7 1.8 km \xB7 golden grass beside the sea"],no_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Gri asfalt tutar ve h\u0131zland\u0131r\u0131r, beyaz kar kayd\u0131r\u0131r.","Reach the finish as fast as you can. Grey asphalt grips and is fast, white snow slides."],iz_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Islak asfalt tutar, kar kayd\u0131r\u0131r; soldan esen r\xFCzg\xE2r seni sa\u011Fa iter.","Reach the finish as fast as you can. Wet asphalt grips, snow slides; the wind from the left pushes you to the right."],h3_lead:["Biti\u015Fe en k\u0131sa s\xFCrede ula\u015F. Kuru asfalt tutar, beyaz \u015Feritler ve yolun kenar\u0131 kayd\u0131r\u0131r, otlar tekerle\u011Fi yakalar.","Reach the finish as fast as you can. Dry asphalt grips, white streaks and the road\u2019s edge slide, grass catches the wheels."],play:["Ba\u015Fla","Start"],lang:["English","T\xFCrk\xE7e"],turn:["Telefonu yan \xE7evir","Turn your phone sideways"],turn2:["D\xF6nm\xFCyorsa telefonun y\xF6n kilidini kapat.","If nothing happens, switch off the phone\u2019s orientation lock."],drag:["kayd\u0131r","slide"],b_push:["\u0130T","PUSH"],b_tuck:["\xC7\xD6MEL","TUCK"],b_brake:["FREN","BRAKE"],how1:["Sol ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Left thumb: slide to steer"],how1r:["Sa\u011F ba\u015Fparmak: kayd\u0131rarak y\xF6n ver","Right thumb: slide to steer"],how2:["B\xFCy\xFCk d\xFC\u011Fme: yava\u015Fken it, h\u0131zlan\u0131nca \xE7\xF6mel","Large button: push when slow, tuck when fast"],how3:["K\xFC\xE7\xFCk d\xFC\u011Fme: fren","Small button: brake"],side0:["Y\xF6n: solda","Steering: left"],side1:["Y\xF6n: sa\u011Fda","Steering: right"],full:["Tam ekran","Full screen"],full1:["Tam ekrandan \xE7\u0131k","Leave full screen"],inst0:["iPhone\u2019da taray\u0131c\u0131, sitelere tam ekran izni vermiyor. Oyunu ana ekrana eklersen adres \xE7ubu\u011Fu olmadan a\xE7\u0131l\u0131r:","On an iPhone the browser does not let a page fill the screen. Added to the home screen, the game opens without the address bar:"],inst1:["Safari\u2019de sa\u011F \xFCstteki Payla\u015F d\xFC\u011Fmesine dokun (kare ve yukar\u0131 ok).","In Safari tap Share at the top right (a square with an arrow up)."],inst2:["\u201CAna Ekrana Ekle\u201Dyi se\xE7.","Choose \u201CAdd to Home Screen\u201D."],inst3:["Ana ekrandaki Karl\u0131 Yol 2 simgesinden a\xE7.","Open it from the Snow Road 2 icon on your home screen."],ok:["Tamam","OK"],restart:["Ba\u015Ftan","Restart"],k1:["Y\xF6n ver","Steer"],k2:["Yava\u015Fken it, h\u0131zl\u0131yken \xE7\xF6mel","Push when slow, tuck when fast"],k3:["Kayarak fren","Slide to brake"],k4:["Ba\u015Ftan, duraklat, ses","Restart, pause, sound"],no_credit:["Yol, da\u011Flar ve renkler Rv52 Hemsedal videolar\u0131ndan. Arazi: Kartverket (CC BY 4.0). Yol \xE7izgisi: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, mountains and colours come from videos of Rv52, Hemsedal. Terrain: Kartverket (CC BY 4.0). Road line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],iz_credit:["Yol, g\xF6ky\xFCz\xFC ve \u0131\u015F\u0131k Sn\xE6fellsnes\u2019teki 56 numaral\u0131 yolun videosundan. Arazi: ArcticDEM (Polar Geospatial Center), Mapzen arazi karolar\u0131. Yol ve elektrik hatt\u0131: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, sky and light come from a video of road 56 on Sn\xE6fellsnes. Terrain: ArcticDEM (Polar Geospatial Center), Mapzen terrain tiles. Road and power line: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],h3_credit:["Yol, yama\xE7, deniz ve g\xF6ky\xFCz\xFC, 60 numaral\u0131 yolda Foss\xE1 \xE7iftli\u011Finin \xF6n\xFCnden ge\xE7en bir videodan. Arazi: ArcticDEM (Polar Geospatial Center). Yol ve binalar: \xA9 OpenStreetMap katk\u0131c\u0131lar\u0131. \u0130nsan modeli: Microsoft Rocketbox (MIT).","Road, hillside, sea and sky come from a video driving past the farm Foss\xE1 on road 60. Terrain: ArcticDEM (Polar Geospatial Center). Road and buildings: \xA9 OpenStreetMap contributors. Human model: Microsoft Rocketbox (MIT)."],lic:["Lisanslar","Licences"],tleft:["saniye","seconds"],kmh:["km/sa","km/h"],no0:["A\xE7\u0131k vadi","Open valley"],no1:["Plato","Plateau"],no2:["Tipi","Blizzard"],iz0:["Vatnalei\xF0","Vatnalei\xF0"],h30:["Foss\xE1 k\u0131y\u0131s\u0131","The Foss\xE1 shore"],gust:["Yan r\xFCzg\xE2r","Crosswind"],gust2:["Sert yan r\xFCzg\xE2r","Strong crosswind"],grip:["Asfalt tutuyor","Asphalt grips"],ice:["Kar kayd\u0131r\u0131yor","Snow slides"],deep:["Derin kar","Deep snow"],h3deep:["Yoldan \xE7\u0131kt\u0131n","Off the road"],go:["BA\u015ELA","GO"],start:["BA\u015ELANGI\xC7","START"],finish:["B\u0130T\u0130\u015E","FINISH"],paused:["Duraklat\u0131ld\u0131","Paused"],pause:["Duraklat","Pause"],resume:["Devam et","Resume"],s_on:["Ses a\xE7\u0131k","Sound on"],s_low:["Ses az","Sound low"],s_off:["Ses kapal\u0131","Sound off"],rec:["Yeni en iyi s\xFCre","New best time"],done:["Biti\u015Fe ula\u015Ft\u0131n","You reached the finish"],late:["S\xFCre doldu","Time is up"],sec:["{} sn","{} s"],left:["{} m kald\u0131","{} m to go"],pc:["%{}","{}%"],fps:["{} kare/sn","{} fps"],best:["En iyi s\xFCren {} sn","Your best {} s"],e1:["Ortalama h\u0131z","Average speed"],e2:["D\xFC\u015F\xFC\u015F","Falls"],e3:["En y\xFCksek h\u0131z","Top speed"],e4:["En iyi s\xFCre","Best time"],again:["Tekrar s\xFCr","Ride again"],ekeys:["Enter: tekrar s\xFCr \xB7 Esc: harita se\xE7","Enter: ride again \xB7 Esc: choose map"],board:["S\xFCre tablosu","Leaderboard"],b_wait:["Y\xFCkleniyor\u2026","Loading\u2026"],b_none:["Hen\xFCz kimse yok. \u0130lk s\xFCreyi sen yaz.","Nobody here yet. Set the first time."],b_off:["Tabloya ula\u015F\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","The leaderboard can\u2019t be reached. Check your connection."],b_falls:["{} d\xFC\u015F\xFC\u015F","{} falls"],b_fall1:["1 d\xFC\u015F\xFC\u015F","1 fall"],b_fall0:["d\xFC\u015Fmeden","no falls"],b_phone:["telefon","phone"],b_you:["{} (sen)","{} (you)"],b_race:["Yar\u0131\u015F","Race"],close:["Kapat","Close"],r_send:["Tabloya yaz\u0131l\u0131yor\u2026","Sending to the leaderboard\u2026"],r_place:["Tabloda {}. s\u0131radas\u0131n","You are number {} on the board"],r_fail:["Tabloya yaz\u0131lamad\u0131. Ba\u011Flant\u0131 gelince yeniden denenecek.","Could not reach the board. It will be sent when you are back online."],r_name:["S\xFCreni tabloya yaz","Put your time on the board"],share:["Arkada\u015F\u0131na g\xF6nder","Challenge a friend"],shared:["Ba\u011Flant\u0131 kopyaland\u0131","Link copied"],sharet:["Karl\u0131 Yol 2, {}: {} sn. Hayaletimi ge\xE7ebilir misin?","Snow Road 2, {}: {} s. Can you beat my ghost?"],n_title:["Tabloda g\xF6r\xFCnecek ad\u0131n","Your name on the board"],n_note:["Ad\u0131n\u0131, s\xFCreni ve s\xFCr\xFC\u015F\xFCn\xFC herkes g\xF6r\xFCr. Ger\xE7ek ad\u0131n\u0131 yazman gerekmez.","Everyone can see your name, your time and your ride. It need not be your real name."],n_short:["En az 2 harf yaz.","Use at least 2 letters."],n_bad:["Bu ad olmaz. Ba\u015Fka bir ad yaz.","This name won\u2019t do. Choose another one."],n_edit:["Ad\u0131n\u0131 de\u011Fi\u015Ftir","Change your name"],n_new:["Ad\u0131n\u0131 yaz","Enter your name"],n_del:["Kayd\u0131m\u0131 sil","Delete my record"],n_del2:["Silinsin mi? Bir daha dokun","Delete it? Tap again"],n_gone:["Kayd\u0131n silindi","Your record is deleted"],save:["Kaydet","Save"],cancel:["Vazge\xE7","Cancel"],g_vs:["Rakip: {}","Opponent: {}"],g_up:["bir \xFCst s\u0131radaki","next one up"],g_top:["birinci","first place"],g_me:["kendi en iyin","your own best"],g_off:["yok","none"],g_wait:["aran\u0131yor\u2026","looking\u2026"],g_you:["En iyi s\xFCren","Your best"],g_call:["{} seni yar\u0131\u015Fa \xE7a\u011F\u0131rd\u0131","{} challenges you"],live:["Canl\u0131 yar\u0131\u015F","Live race"],l_lead:["En \xE7ok d\xF6rt ki\u015Fi, herkes kendi cihaz\u0131nda, ayn\u0131 anda ba\u015Flar. Oda kur, kodu arkada\u015F\u0131na g\xF6nder.","Up to four riders, each on their own device, all starting together. Open a room and send the code to a friend."],l_make:["Oda kur","Open a room"],l_or:["ya da kodla kat\u0131l:","or join with a code:"],l_join:["Kat\u0131l","Join"],l_code:["Oda kodu","Room code"],l_go:["Yar\u0131\u015F\u0131 ba\u015Flat","Start the race"],l_again:["Yeni yar\u0131\u015F","New race"],l_back:["Yar\u0131\u015Fa d\xF6n","Back to the race"],l_leave:["Odadan \xE7\u0131k","Leave the room"],l_host:["oday\u0131 kuran","host"],l_ready:["haz\u0131r","ready"],l_riding:["yar\u0131\u015F\u0131yor","riding"],l_late:["bitiremedi","not finished"],l_left:["ayr\u0131ld\u0131","has left"],l_alone:["En az bir arkada\u015F\u0131n kat\u0131l\u0131nca ba\u015Flatabilirsin.","You can start as soon as a friend has joined."],l_host2:["{} ba\u015Flat\u0131nca yar\u0131\u015F ba\u015Flar.","The race starts when {} starts it."],l_wait:["Yar\u0131\u015F s\xFCr\xFCyor.","The race is on."],l_set:["HAZIR OL","GET READY"],l_none:["B\xF6yle bir oda yok. Kodu kontrol et.","There is no such room. Check the code."],l_full:["Oda dolu: en \xE7ok d\xF6rt ki\u015Fi.","The room is full: four riders at most."],l_bad:["Kod d\xF6rt harf olmal\u0131.","The code has four letters."],l_off:["Odaya ba\u011Flan\u0131lamad\u0131. Ba\u011Flant\u0131n\u0131 kontrol et.","Could not connect to the room. Check your connection."],l_text:["Karl\u0131 Yol 2\u2019de yar\u0131\u015Fal\u0131m: {}. Oda kodu: {}","Race me in Snow Road 2: {}. Room code: {}"],g_gone:["Bu s\xFCr\xFC\u015F art\u0131k yok","This ride no longer exists"]},Fs=new URLSearchParams(location.search).get("lang");try{Fs||=localStorage.getItem("karliyol.dil")}catch{}Fs!=="tr"&&Fs!=="en"&&(Fs=(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en");var vo=()=>Fs,Pe=(i,...e)=>e.reduce((t,n)=>t.replace("{}",()=>n),(DM[i]||[i,i])[Fs==="tr"?0:1]),qn=(i,e=1)=>{let t=i.toFixed(e);return Fs==="tr"?t.replace(".",","):t};function ym(i){Fs=i;try{localStorage.setItem("karliyol.dil",i)}catch{}}var Kh=Tn?Te.windDir[0].toFixed(4):".98723",Jh=Tn?Te.windDir[1].toFixed(4):".15932",xt=`
`+(Tn?`#define LIT 1
`:"")+(os?`#define IZ 1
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
`,xo=Tn?`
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
`,ta=`
float drift(vec2 sd, float h) {
  const float ca = ${Kh}, sa = ${Jh}; vec2 w = vec2(sd.y * ca + sd.x * sa, sd.x * ca - sd.y * sa); float t = uTime;
  vec4 n = N2(vec2(w.x * .006 - t * .055, w.y * .017 + .1 * sin(t * .13))); float g = smoothstep(.42, .72, n.a);
#ifdef LIT
  // The snow runs over the tar in ribbons a hand to a forearm wide and many metres long, almost straight, with bare tar between them;
  // a gust brings more of them, not wider ones. (Seen along the wind, as on this road, anything shorter looks like curls.)
  // They swing slowly from side to side but do not wiggle (the swing is read from a blurred copy of the noise); each is a soft plume some metres long, not a line.
  vec4 nl = textureLod(uNoise, vec2(w.x * .006 - t * .055, w.y * .017 + .1 * sin(t * .13)), 3.5); w.y += (nl.g - .5) * 1.7 + (nl.b - .5) * .7;
  float s1 = N2(vec2(w.x * .009 - t * .11, w.y * .30 + h * .9)).g, s2 = N2(vec2(w.x * .019 - t * .24, w.y * .62 + .37 + h * 1.7)).b;
  float s3 = N2(vec2(w.x * .037 - t * .48, w.y * 1.25 + .11 + h * 2.9)).g, s4 = N2(vec2(w.x * .07 - t * .9, w.y * 2.7 + .5)).r;
  float k = clamp(uAtm.z, 0., 1.2), lo = mix(.66, .50, k * (.45 + .55 * g)), s = smoothstep(lo, lo + .24, s1 * .34 + s2 * .30 + s3 * .20 + s4 * .16); return s * (.45 + .55 * g);
#else
  w.y += (n.g - .5) * 4.2 + (n.b - .5) * 1.6; // the streaks snake along
  float s1 = N2(vec2(w.x * .011 - t * .135, w.y * .105 + h * .9)).g, s2 = N2(vec2(w.x * .027 - t * .30, w.y * .31 + .37 + h * 1.7)).b;
  float s3 = N2(vec2(w.x * .06 - t * .62, w.y * .83 + .11 + h * 2.9)).g;
  float s = smoothstep(.50, .88, s1 * .56 + s2 * .34 + s3 * .16); return s * (.25 + .95 * g);
#endif
}
`,na=`
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(.06711056, .00583715)))); }
`,jh=`
vec3 enc(vec3 c) { c = max(c, 0.); return pow(c / (1. + max(c.r, max(c.g, c.b)) * .25), vec3(1. / 2.2)); }
vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
`;var Qh=`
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
`,Jc=(i,e)=>{let t=s=>({value:new Ke(...s)}),n=i.yan;return{tSide:{value:e.light},tSideC:{value:e.colour},uSG:t(n.g),uSCG:t(i.rnk.g),uSide:t([n.left,n.w,n.d0,0]),uSideR:{value:new Ee(n.dl,n.dr)},uLast:t([i.yol.n-1,i.yrn.n-1,n.n-1,i.rnk.n-1])}},_m=(i,e,t)=>i+ta+e+Qh+`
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
  // a little powder runs over the tar
  float dr = drift(sd, 0.) * uAtm.z * (1. - smoothstep(3.8, 5.2, ad)), graze = max(dot(V, normalize(vN)), .035); c = mix(c, uSkyC * 1.2 + uSunC * .16, (1. - exp(-dr * .05 / graze)) * .8);
  gl_FragColor = vec4(c, 1.);
}`,NM=xt+`uniform vec3 uEye; uniform vec4 uWin; varying vec2 vF; varying vec3 vW, vN, vO; void main() { vO = position; vec3 v = position - uEye; float az = degrees(atan(v.x, -v.z)), el = degrees(atan(v.y, length(v.xz)));
  vF = vec2((az - uWin.x) / (uWin.y - uWin.x), (uWin.w - el) / (uWin.w - uWin.z)); vW = warpP(position); vN = normal; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.); }`,FM=xt+`uniform sampler2D tFar, tCliff; uniform vec4 uCl0[3]; varying vec2 vF; varying vec3 vW, vN, vO;
void main() {
  vec3 R = texture(tFar, clamp(vF, vec2(.001, .004), vec2(.999, .996))).rgb, c = R * R * 1.7; float o = max(max(-vF.x, vF.x - 1.) * 30., 0.);
  if (o > 0.) { // land the strip does not hold: dark rock in layers, snow on its ledges, grass lower down
    vec3 n = normalize(vN); float g = fbm(vO.xz * .004), r = fbm(vO.xz * .031), e = N2(vec2(vO.y * .021, g * .6)).g, k = .55 + 1.1 * max(dot(n, uSun), 0.);
    vec3 l = mix(vec3(.13, .115, .10) * (.5 + e), vec3(.80, .84, .82), smoothstep(.45, .68, e * .55 + r * .35 + n.y * .18)); l = mix(vec3(.52, .37, .17) * (.7 + .6 * r), l, smoothstep(60., 130., vO.y + (g - .5) * 90.)); c = mix(c, l * k, min(o, 1.)); }
  // the cliffs above the road's end: a frame of the film, thrown back from where it was taken
  vec4 w = vec4(vO, 1.); vec3 q = vec3(dot(uCl0[0], w), dot(uCl0[1], w), dot(uCl0[2], w));
  if (q.z > 250.) { vec2 u = q.xy / q.z; float f = smoothstep(-.02, .03, u.x) * smoothstep(1., .90, u.x) * smoothstep(-.03, .01, u.y) * smoothstep(1., .93, u.y); if (f > 0.) { vec3 K = texture(tCliff, clamp(u, vec2(.002), vec2(.998))).rgb; c = mix(c, K * K * 1.7, f); } }
  gl_FragColor = vec4(c, 1.); }`,UM=xt+`uniform sampler2D tFar, tShore; uniform vec4 uWin, uShoreBox; uniform vec2 uWindW; varying vec3 vW;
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
  c = mix(c, film * (1. + dot(sl, vec2(1.)) * 1.6), smoothstep(-2.6, -.7, el)); gl_FragColor = vec4(c, 1.); }`,Us=160;function Mm(i,e){let t=e.cols,n=t.length,s=[];for(let f=0;f<i.n;f+=2){let m=i.s0+f*i.step,x=i.path(m);for(let S=1;S<n;S++){if(t[S]<12)continue;let M=i.yr[f]+i.rel[f*n+S-1]-e.sea-.25,T=i.yr[f]+i.rel[f*n+S]-e.sea-.25;if(T<0){let b=M>0?t[S-1]+(t[S]-t[S-1])*M/(M-T):t[S];s.push(x.x+b*Math.cos(x.th),x.z+b*Math.sin(x.th));break}}}if(s.length<4)return{tex:new bn(new Uint16Array([Is.toHalfFloat(Us)]),1,1,oi,tn),box:new Ke(0,0,0,0)};let r=1e9,a=-1e9,o=1e9,l=-1e9;for(let f=0;f<s.length;f+=2)r=Math.min(r,s[f]),a=Math.max(a,s[f]),o=Math.min(o,s[f+1]),l=Math.max(l,s[f+1]);r-=Us+12,o-=Us+12;let c=3,h=Math.ceil((a+Us+12-r)/c),g=Math.ceil((l+Us+12-o)/c),d=new Float32Array(h*g).fill(Us*Us),u=Math.ceil(Us/c);for(let f=0;f+3<s.length;f+=2){let m=s[f],x=s[f+1],S=s[f+2]-m,M=s[f+3]-x,T=S*S+M*M;if(T>3600)continue;let b=Math.round((m+S/2-r)/c),v=Math.round((x+M/2-o)/c);for(let y=Math.max(v-u,0);y<=Math.min(v+u,g-1);y++)for(let L=Math.max(b-u,0);L<=Math.min(b+u,h-1);L++){let w=r+(L+.5)*c-m,P=o+(y+.5)*c-x,R=Math.min(Math.max((w*S+P*M)/(T||1),0),1),E=w-S*R,D=P-M*R,F=E*E+D*D;F<d[y*h+L]&&(d[y*h+L]=F)}}let p=new Uint16Array(h*g);for(let f=0;f<p.length;f++)p[f]=Is.toHalfFloat(Math.sqrt(d[f]));let _=new bn(p,h,g,oi,tn);return _.minFilter=_.magFilter=Ft,_.needsUpdate=!0,{tex:_,box:new Ke(r,o,1/(h*c),1/(g*c))}}function Sm(i,e,t,n,s,r){return new mt(e,new ut({vertexShader:NM,fragmentShader:FM,side:Zt,uniforms:{...i,tFar:{value:t},tCliff:{value:n},uCl0:{value:[0,4,8].map(o=>new Ke(...r.slice(o,o+4)))},uEye:{value:new W(...s.eye)},uWin:{value:new Ke(...s.win)}}}))}function bm(i,e,t,n,[s,r],a,o){let l=[],h=[],g=[];for(let u=40;u<23e3;u*=1.12)l.push(u);l.forEach(u=>{for(let p=0;p<=180;p++){let _=p/180*Math.PI*2;h.push(s+u*Math.sin(_),n-u*u/2/74e5,r-u*Math.cos(_))}});for(let u=0;u<l.length-1;u++)for(let p=0;p<180;p++){let _=u*181+p,f=_+180+1;g.push(_,_+1,f,_+1,f+1,f)}let d=new Mt;return d.setAttribute("position",new pt(h,3)),d.setIndex(g),new mt(d,new ut({vertexShader:xt+"varying vec3 vW; void main() { vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",fragmentShader:UM,side:Zt,uniforms:{...i,tFar:{value:e},uWin:{value:new Ke(...t.win)},tShore:{value:a.tex},uShoreBox:{value:a.box},uWindW:{value:o}}}))}var{LIMIT:yo,START:Un,FINISH:Xn,JOINS:us}=Te,hs=3,Mi=1.75,ed=9.5,Em=.075,jc=1.6,_o=i=>"best."+(hs>2?hs+".":"")+i,Os=i=>{let e=0;for(;e<us.length&&i>=us[e];)e++;return e},wm={s:Un,d:.55,v:0,psi:0,phi:0,steer:0,time:yo,tuck:0,push:0,ph:0,brake:0,fall:0,slip:0,vib:0,inv:0,falls:0,snow:0,wasSnow:0,deep:0,gust:0,gustSoon:0,grade:Em,windV:0,wob:0,shake:0,snowT:0,runT:0,vmax:0};function Tm(i,e){let t={...wm,mode:"load",t:0,roll:0,fdir:1,stand:1,count:0},n={l:0,r:0,u:0,d:0},s=4.9;function r(u){t.inv>0||t.fall>0||(t.fall=1e-4,t.fdir=u||1,t.falls++,t.shake=.35,e.thud(),e.spray(46,2.6))}function a(u,p,_){if(t.fall+=u/Mi,t.v=Math.max(0,t.v-8.5*u),t.s+=t.v*u,t.d=Ot(t.d,je(t.d,p+.5,_-.5),Math.min(1,u*2.2)),t.phi*=1-u*3,t.psi*=1-u*3,Math.random()<t.v*u*5&&e.spray(2,1.2),t.fall<1)return;t.fall=0,t.inv=1.4,t.v=3.2,t.psi=t.phi=t.slip=0;let f=0,m=9;for(let x=p+.5;x<_-.4;x+=.15){let S=i.snowAt(t.s+3,x)+i.snowAt(t.s+8,x)+Math.abs(x-t.d)*.25;S<m&&(m=S,f=x)}t.d=Ot(t.d,f,.8)}let o=(u,p)=>je(Te.wind(p,ct),0,1.2)*ct(.25,.85,.5+.5*Math.sin(u*.95+1.2)*Math.sin(u*.37+.4));function l(u){let p=i.scenes[Os(t.s-s)],_=t.mode==="run";t.t+=u,_&&(t.time-=u,t.runT+=u),t.inv>0&&(t.inv-=u);let[f,m]=i.edges(t.s),x=Math.max(f-t.d,t.d-m),S=t.deep=je((x-.12)/.75,0,1);t.snow+=((x>0?1:i.snowAt(t.s,t.d))-t.snow)*Math.min(1,u*14);let M=t.snow;if(t.fall>0){a(u,f,m),_&&c();return}let T=_?n.r-n.l:0;t.steer+=je(T-t.steer,-u*5.5,u*5.5);let b=_&&n.u,v=_&&n.d,y=b&&!v&&t.v<ed;t.brake+=((v&&t.v>.4?1:0)-t.brake)*Math.min(1,u*7),t.push+=((y?1:0)-t.push)*Math.min(1,u*6),t.tuck+=((b&&!y&&!v?1:0)-t.tuck)*Math.min(1,u*4.5),t.push>.05?t.ph+=u*1.28:t.ph=.7;let L=Ot(.42,.185,je(t.v/14,0,1))*Math.min(1,19/Math.max(t.v,1))**.7*Ot(1,2.1,M)*(1-.25*t.tuck),w=t.wob>0?Math.sin(t.t*38)*.05*t.wob:0;t.wob=Math.max(0,t.wob-u*1.4),t.phi+=(t.steer*L+w-t.phi)*Math.min(1,u*Ot(5.2,3,M)),t.psi+=(t.phi-t.psi)*Math.min(1,u*Ot(7.5,1.05,M)*(.35+.65*Math.min(1,9/Math.max(3,t.v)))),t.psi-=p.kappa(t.s)*t.v*u*Ot(.12,.85,M);let P=t.slip;t.slip=t.phi-t.psi,Math.abs(P)>.2&&M<.35&&t.wasSnow>.6&&t.v>9&&(t.wob=Math.min(1.4,Math.abs(P)*4),t.shake=Math.max(t.shake,.12),t.v*=.95,Math.abs(P)>.37&&r(Math.sign(P))),t.wasSnow=Ot(t.wasSnow,M,Math.min(1,u*6)),t.gust=o(t.t,t.s),t.gustSoon=Math.max(o(t.t+jc/2,t.s+t.v*jc/2),o(t.t+jc,t.s+t.v*jc)),t.windV+=((_?t.gust*Ot(Te.windPush[0],Te.windPush[1],M)*ct(.4,3.5,t.v):0)-t.windV)*Math.min(1,u*3),t.grade+=(p.fall(t.s)-t.grade)*Math.min(1,u*2.5);let R=Math.sqrt(je((t.grade-.012)/(Em-.012),.12,1.25)),E=(Ot(21.5,13,M)+Ot(7.5,3,M)*t.tuck)*R*(1-.7*S),D=(E-t.v)*(t.v<E?.075+.05*t.tuck:.42);if(_||(D=t.mode==="end"?-t.v*.55:0),t.push>.3){let F=t.ph%1;F>.06&&F<.56&&(D+=Ot(5.6,3,M)*t.push)}if(D-=t.brake*Ot(6.8,3,M)*(t.v>.2?1:0)+S*(2.5*ct(.3,2.5,t.v)+t.v*.75),t.v=Math.max(0,t.v+D*u),_&&t.v<.6&&!b&&!v&&(t.v+=.5*u),t.s+=t.v*Math.cos(t.psi)*u,t.d+=(t.v*Math.sin(t.psi)+t.windV)*u,t.roll+=t.v*u/.037,t.vib=je(t.v/18,0,1)*Ot(1,.35,M),_&&t.v>t.vmax&&(t.vmax=t.v),S>.62&&t.v>6.5&&r(Math.sign(t.d)),x>1.05&&(t.d+=(t.d>0?-1:1)*(x-1.05),t.psi*=.6,t.v>4&&(t.v*=1-u*3)),_&&(M>.5&&(t.snowT+=u),c()),M>.45&&t.v>4||S>.1||t.brake>.5&&t.v>2){let F=t.v*u*(M*3.2+S*8+t.brake*3+Math.abs(t.slip)*14);e.spray(Math.floor(F)+(Math.random()<F%1?1:0),0)}}function c(){t.s>=Xn?h(!0):t.time<=0&&h(!1)}function h(u){t.mode="end";let p=u?(t.s-Xn)/Math.max(1,t.v*Math.cos(t.psi)):0,_=Math.min(yo,t.runT-p);e.end({ok:u,t:_,falls:t.falls,snow:t.runT?t.snowT/t.runT:0,avg:(Math.min(t.s,Xn)-Un)/Math.max(1,_)*3.6,top:t.vmax*3.6,left:Math.max(0,Xn-t.s)})}let g={aim:.4,next:0};function d(){if(n.u=1,t.t>g.next){g.next=t.t+.25;let[p,_]=i.edges(t.s+t.v*.8),f=1e9;for(let m=p+.35;m<_-.35;m+=.12){let x=Math.abs(m-t.d)*.35+Math.max(0,.7-(m-p))*2+Math.max(0,.7-(_-m))*2;for(let S of[.35,.7,1.1,1.6])x+=i.snowAt(t.s+t.v*S,m);x<f&&(f=x,g.aim=m)}}let u=g.aim-t.d-Math.sin(t.psi)*t.v*.4;n.r=u>.1?1:0,n.l=u<-.1?1:0}return{G:t,K:n,step:l,demo:d,restart(){Object.assign(t,wm,{count:3.2,mode:"count"}),g.next=0},release(){n.l=n.r=n.u=n.d=0},setBack(u){s=u}}}var td=Te.HOUSES,OM=new W,kM=new W;function Am(i,e,t,n=1){let s=Array.from({length:t},()=>new Float64Array(t+1));i.forEach((r,a)=>{let o=r/n,l=[1];for(let c=1;c<t;c++)l.push(l[c-1]*o);for(let c=0;c<t;c++){for(let h=0;h<t;h++)s[c][h]+=l[c]*l[h];s[c][t]+=l[c]*e[a]}});for(let r=0;r<t;r++){let a=r;for(let o=r+1;o<t;o++)Math.abs(s[o][r])>Math.abs(s[a][r])&&(a=o);[s[r],s[a]]=[s[a],s[r]];for(let o=0;o<t;o++)if(o!==r&&s[r][r]){let l=s[o][r]/s[r][r];for(let c=r;c<=t;c++)s[o][c]-=l*s[r][c]}}return s.map((r,a)=>(r[a]?r[t]/r[a]:0)/n**a)}async function Rm(){let i=await cs(Te.dir+"world.json"),e=await Bi(Te.dir+"world.bin"),t=([w,P])=>new Float32Array(e,w,P),n=([w,P])=>new Int16Array(e,w,P),s=([w,P])=>new Int8Array(e,w,P),r=t(i.edge),a=new Uint8Array(e,i.snowData[0],i.snowData[1]),o=i.L,l=w=>(w=Math.abs(w),w>o&&(w=2*o-w),Math.min(Math.max(w,0),o-.3)),c=(w,P)=>{let R=Math.min(Math.max(Math.floor(P),0),w.length-2),E=Math.min(Math.max(P-R,0),1);return w[R]+(w[R+1]-w[R])*E},h=w=>{let P=l(w)/i.edgeStep,R=Math.min(Math.floor(P),r.length/2-2),E=P-R;return[r[R*2]*(1-E)+r[R*2+2]*E,r[R*2+1]*(1-E)+r[R*2+3]*E]},[g,d,u]=i.snow,p=(w,P)=>{let R=Math.min(Math.max(l(w)/u,0),d-1.01),E=Math.min(Math.max((P/i.half*.5+.5)*g-.5,0),g-1.01),D=R|0,F=E|0,O=E-F,N=R-D,B=(k,j)=>a[k*g+j];return((B(D,F)*(1-O)+B(D,F+1)*O)*(1-N)+(B(D+1,F)*(1-O)+B(D+1,F+1)*O)*N)/255},_=Te.tongues,f=(w,P)=>{let R=-1,E=0;for(let[D,F,O,N]of _){let B=(w-D)/(F*1.3);if(Math.abs(B)>=1)continue;let k=h(w)[O<0?0:1],j=N*(1-B*B)**1.7*(1-.35*B),U=j-(P-k)*-O;U>R&&(R=U,E=j)}return[Math.min(R,3),E]},m=(w,P)=>Math.min(1,Math.max(0,f(w,P)[0]/.45)),[x,S]=i.grip||[.14,.42],M=(w,P)=>{let R=(p(w,P)-x)/S;return R=Math.min(Math.max(R,0),1),Math.max(R*R*(3-2*R),m(w,P))},T=Te.WARP,b=new URLSearchParams(location.search).get("egim"),v=i.scenes.map((w,P)=>{let R={k:P,meta:w,m:w.m,s0:w.s0,step:w.step,n:w.n,px:t(w.px),pz:t(w.pz),th:t(w.th),yr:t(w.yr),rel:w.rel16?Float32Array.from(n(w.rel16),N=>N/50):t(w.rel),hf:n(w.hf),nxf:s(w.nxf),nzf:s(w.nzf),lap:s(w.lap),sv:w.sv?new Uint8Array(e,w.sv[0],w.sv[1]):null,svf:w.svf?new Uint8Array(e,w.svf[0],w.svf[1]):null,cam:w.cam,warp:T[P]},E=Te.LIFT?.[P],D=N=>Math.min(Math.max(Math.round((N-w.s0)/w.step),0),w.n-1);if(R.liftU={on:0,zf:0,sc:1,zr:[0,1],a:[0,0,0,0],b:[0,0,0,0],x:[0,0,0,0],w:[0,1,0,0],h:0},E&&b!=="0"){let N=D(E.from??Te.START),B=D(E.to??Te.FINISH),k=Math.max(N-Math.round((E.back??200)/w.step),0),j=Math.min(B+Math.round((E.on??160)/w.step),w.n-1),U=Y=>{if(b!==null)return+b;let ee=E.net;if(!Array.isArray(ee))return ee;let V=0;for(;V<ee.length-2&&Y>ee[V+1][0];)V++;let $=Math.min(Math.max((Y-ee[V][0])/(ee[V+1][0]-ee[V][0]),0),1);return ee[V][1]+(ee[V+1][1]-ee[V][1])*$},X=Y=>{let ee=0,V=0;for(let $=Math.max(Y-22,0);$<=Math.min(Y+22,w.n-1);$++,V++)ee+=R.yr[$]+w.m*R.pz[$];return ee/V},K=[],H=[],te=[],q=X(B),ne=0,oe=new Float64Array(w.n);for(let Y=B+1;Y<=j;Y++)oe[Y]=ne-=U(w.s0+Y*w.step)*w.step;ne=0;for(let Y=B-1;Y>=k;Y--)oe[Y]=ne+=U(w.s0+Y*w.step)*w.step;for(let Y=k;Y<=j;Y+=2)K.push(R.pz[Y]),H.push(R.px[Y]),te.push(oe[Y]+q-X(Y));let le=R.pz[B],xe=R.pz[N]-le||1,fe=Am(K.map(Y=>(Y-le)/xe),te,7);R.liftU={on:1,zf:le,sc:xe,zr:[Math.min(R.pz[k],R.pz[j]),Math.max(R.pz[k],R.pz[j])],a:fe.slice(0,4),b:[...fe.slice(4),0],x:Am(K,H,4,Math.max(...K.map(Math.abs),1)),w:[E.r0??260,E.r1??2400,i.sea??0,E.sea?.[0]??0],h:i.sea!==void 0&&E.sea?E.sea[1]:0}}let F=N=>N>30?N:Math.log(1+Math.exp(N)),O=(N,B,k)=>(k=Math.min(Math.max((k-N)/(B-N),0),1),k*k*(3-2*k));return R.lift=(N,B,k)=>{let{on:j,zf:U,sc:X,zr:K,a:H,b:te,x:q,w:ne,h:oe}=R.liftU;if(!j)return 0;let le=K[1]-55*F((K[1]-k)/55);le=K[0]+55*F((le-K[0])/55);let xe=(le-U)/X,fe=H[0]+xe*(H[1]+xe*(H[2]+xe*(H[3]+xe*(te[0]+xe*(te[1]+xe*te[2]))))),Y=1-O(ne[0],ne[1],Math.abs(N-(((q[3]*k+q[2])*k+q[1])*k+q[0])));return oe>0&&(Y*=Math.min(Math.max((B-ne[2]-ne[3])/(oe-ne[3]),0),1)),fe*Y},R.warpZ=N=>{if(!R.warp)return N;let{u0:B,c:k,w:j}=R.warp,U=(-N-B)/j,X=U>30?U:Math.log(1+Math.exp(U));return N+(1-1/k)*X*j},R.path=N=>{let B=(N-R.s0)/R.step;return{x:c(R.px,B),z:c(R.pz,B),th:c(R.th,B),y:c(R.yr,B)}},R.sunAt=N=>R.sv?R.sv[Math.min(Math.max(Math.round((N-R.s0)/R.step),0),R.n-1)*i.cols.length+30]/255:1,R.kappa=N=>{let B=(N-R.s0)/R.step;return(c(R.th,B+3)-c(R.th,B-3))/(6*R.step)},R.relAt=(N,B)=>{let k=i.cols,j=Math.min(Math.max((N-R.s0)/R.step,0),R.n-1.01),U=j|0,X=j-U,K=0;for(;K<k.length-2&&k[K+1]<B;)K++;let H=Math.min(Math.max((B-k[K])/(k[K+1]-k[K]),0),1),te=k.length,q=(ne,oe)=>R.rel[ne*te+oe];return(q(U,K)*(1-H)+q(U,K+1)*H)*(1-X)+(q(U+1,K)*(1-H)+q(U+1,K+1)*H)*X},R.bank=(N,B)=>{if(Te.id==="h3")return 0;let[k,j]=h(N),U=Math.max(k-B,B-j,0),X=(K,H,te)=>(te=Math.min(Math.max((te-K)/(H-K),0),1),te*te*(3-2*te));return X(0,.8,U)*.13+X(.7,3.2,U)*.12*(1-X(5,14,U))+X(.1,1.5,U)*.05*Math.sin(N*.9+B)*Math.sin(N*.37-B*1.3)},R.at=(N,B=0,k=0,j=new W)=>{let U=R.path(N),X=U.x+B*Math.cos(U.th),K=U.z+B*Math.sin(U.th),H=U.y+R.relAt(N,B)+R.bank(N,B);return j.set(X,H+k+R.m*K+R.lift(X,H,K),R.warpZ(K))},R.fall=N=>(R.at(N-2,0,0,OM).y-R.at(N+2,0,0,kM).y)/4,y(R,td[P]),R});function y(w,P){let R=i.cols,E=(O,N)=>{let B=w.path(O),k=B.y+w.relAt(O,N),j=B.z+N*Math.sin(B.th);return k+w.m*j+w.lift(B.x+N*Math.cos(B.th),k,j)},D=P.map(([O,N,B])=>[O,N,E(O,N)+B]),F=[];for(let O=0;O<w.n;O++)R.forEach((N,B)=>{let k=w.s0+O*w.step,j=0,U=0;for(let[X,K,H]of D){let te=1-ct(6.5,16,Math.hypot(k-X,N-K));te>0&&(j+=te,U+=te*(H-E(k,N)))}j&&F.push([O*R.length+B,U/Math.max(1,j)])});for(let[O,N]of F)w.rel[O]+=N}let L=Te.lit?await cs(Te.dir+"esya.json"):null;return i.ot&&(i.grass={ot:i.ot,otData:new Uint8Array(e,i.ot.data[0],i.ot.data[1])}),{meta:i,scenes:v,edges:h,edge:r,tongueField:f,snowAt:M,half:i.half,extra:L}}function nd(i){let[e,t]=i.meta.fr,n=new Float32Array(e*t*3),s=new Float32Array(e*t*3),r=new Float32Array(e*t),a=i.svf?new Float32Array(e*t):null,[o,l,c,h=0,g=0]=i.meta.far||[90,6800,64],d=new Uint32Array((e-1)*(t-1)*6);for(let _=0;_<e;_++){let f=Math.exp(Math.log(o)+(Math.log(l)-Math.log(o))*_/(e-1));for(let m=0;m<t;m++){let x=(-c+2*c*m/(t-1))*Math.PI/180,S=_*t+m;n[S*3]=h+f*Math.sin(x),n[S*3+1]=i.hf[S]/20,n[S*3+2]=g-f*Math.cos(x);let M=i.nxf[S]/127,T=i.nzf[S]/127;s[S*3]=M,s[S*3+2]=T,s[S*3+1]=Math.sqrt(Math.max(.02,1-M*M-T*T)),r[S]=i.lap[S]/60,a&&(a[S]=i.svf[S]/255)}}let u=0;for(let _=0;_<e-1;_++)for(let f=0;f<t-1;f++){let m=_*t+f;d[u++]=m,d[u++]=m+1,d[u++]=m+t,d[u++]=m+1,d[u++]=m+t+1,d[u++]=m+t}let p=new Mt;return p.setAttribute("position",new Rt(n,3)),p.setAttribute("normal",new Rt(s,3)),p.setAttribute("aLap",new Rt(r,1)),a&&p.setAttribute("aSv",new Rt(a,1)),p.setIndex(new Rt(d,1)),p}var Mo=`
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
`,BM=Mo+`
void main() { vec2 u = vUv; float n1 = fb(u, 24, 4, 11), n2 = vn(u, 900, 5), n3 = vn(u, 420, 6);
  float h = .16 + .12 * n3 + .06 * n2, al = .115 + .05 * n3 + .05 * n2; vec3 id; vec2 w = u + (vec2(vn(u, 300, 1), vn(u, 300, 2)) - .5) * .0016;
  for (int L = 0; L < 3; L++) { int per = L == 0 ? 430 : L == 1 ? 215 : 128; float den = L == 0 ? .85 : L == 1 ? .80 : .66; float m = chip(w, per, 100 + L * 9, den, L == 2 ? vec2(.36, .62) : vec2(.34, .60), id); float k = smoothstep(1.04, .86, m); if (k <= 0.) continue;
    float tone = .20 + .15 * id.z + .035 * (n1 - .5); if (id.x > .90) tone = .46 + .18 * id.y; if (id.y < .12) tone = .11; tone *= .90 + .20 * n2; float top = (L == 0 ? .40 : L == 1 ? .58 : .78) + .16 * (id.y - .5) - .10 * pow(min(m, 1.), 4.) + .05 * (n2 - .5);
    h = mix(h, top, k); al = mix(al, tone, k); al *= 1. - .45 * smoothstep(.10, .0, abs(m - 1.03)) * step(1., float(L) + .5); }
  oC = vec4(h, al, 0., 1.); }`,zM=Mo+`
float ridge(vec2 u, int px, int py, int seed) { float a = 0., t = 0., w = .55; for (int i = 0; i < 4; i++) { vec2 q = u; int per = px; vec2 p = q * vec2(float(px), float(py)), I = floor(p), f = p - I; f = f * f * (3. - 2. * f); ivec2 c = ivec2(I);
    #define H(o) h3(ivec2((c.x + o.x) - px * ((c.x + o.x) / px), (c.y + o.y) - py * ((c.y + o.y) / py)), 4096, seed + i).x
    float v = mix(mix(H(ivec2(0)), H(ivec2(1, 0)), f.x), mix(H(ivec2(0, 1)), H(ivec2(1)), f.x), f.y); v = 1. - abs(2. * v - 1.); a += w * v * v; t += w; w *= .5; px *= 2; py *= 2; } return a / t; }
void main() { vec2 u = vUv; vec2 wv = (vec2(fb(u, 5, 3, 3), fb(u, 5, 3, 4)) - .5); float big = fb(u, 4, 4, 21); vec2 q = fract(u + wv * .045);
  float sas = ridge(q, 5, 14, 40), rip = ridge(fract(q + .37), 12, 46, 60); float soft = fb(u + wv * .02, 22, 4, 30), rough = fb(u, 150, 4, 33), patchy = smoothstep(.42, .62, fb(u, 6, 3, 50));
  float h = .30 * big + .30 * sas * (.35 + .65 * (1. - patchy)) + .10 * rip * (1. - .5 * patchy) + .16 * soft + .075 * rough * (.35 + patchy) ; vec3 id; float c = chip(u, 46, 300, .10 + .10 * patchy, vec2(.10, .34), id); h += .10 * sqrt(max(0., 1. - min(c, 1.) * min(c, 1.))) * (.5 + .5 * id.z);
  oC = vec4(h, 1., 0., 1.); }`,HM=Mo+`
void main() { vec2 u = vUv; float h = 0.; vec2 w = u + (vec2(fb(u, 40, 3, 1), fb(u, 40, 3, 2)) - .5) * .020; vec3 id; float gate = smoothstep(.40, .60, fb(u, 5, 3, 9));
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 13 : L == 1 ? 29 : L == 2 ? 62 : 130; float sz = L == 0 ? 1. : L == 1 ? .52 : L == 2 ? .27 : .13; float den = (L == 0 ? .30 : L == 1 ? .42 : L == 2 ? .52 : .60) * (.25 + .75 * gate);
    float m = chip(w + float(L) * .137, per, 400 + L * 17, den, vec2(.16, .52), id); float b = sqrt(max(0., 1. - min(m, 1.) * min(m, 1.))); float n = fb(u, per * 5, 3, 500 + L); b *= .72 + .5 * n; h = max(h, h * .45 + sz * b * (.45 + .55 * id.z)); }
  h += .05 * fb(u, 160, 3, 77); oC = vec4(h, 1., 0., 1.); }`,VM=Mo+`
void main() { vec2 u = vUv; vec3 id; float c = chip(u, 96, 5, .9, vec2(.35, .62), id); float c2 = chip(u, 190, 8, .9, vec2(.35, .62), id); float h = .42 * fb(u, 34, 4, 3) + .30 * (1. - min(c, 1.)) + .22 * (1. - min(c2, 1.)) + .06 * vn(u, 256, 2); oC = vec4(h, 1., 0., 1.); }`,GM=Mo+`
void main() { vec2 u = vUv, w = u + (vec2(fb(u, 60, 4, 1), fb(u, 60, 4, 2)) - .5) * .030; float h = 0., fine = fb(u, 170, 3, 40), fib = vn(u, 420, 41); vec3 id;
  for (int L = 0; L < 4; L++) { int per = L == 0 ? 9 : L == 1 ? 17 : L == 2 ? 33 : 61; float m = chip(w + float(L) * .211, per, 600 + L * 13, L == 0 ? .55 : .62, vec2(.30, .72), id); float b = max(0., 1. - m * m) * (.35 + .65 * id.z) * (L == 0 ? 1. : L == 1 ? .92 : L == 2 ? .80 : .66); h = max(h, b); }
  h = clamp(h * (.72 + .56 * fine) + (fib - .5) * .16 * smoothstep(.02, .2, h), 0., 1.); oC = vec4(h, clamp(.10 + .55 * fine * fine + .55 * fib * fib, 0., 1.), 0., 1.); }`,WM=`
precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tH; uniform float uStr, uMode; uniform vec2 uCav;
void main() { ivec2 s = textureSize(tH, 0), p = ivec2(gl_FragCoord.xy); 
  #define T(x, y) texelFetch(tH, (p + ivec2(x, y) + s) % s, 0).r
  float l = T(-1, 0), r = T(1, 0), d = T(0, -1), u = T(0, 1), a = T(-1, -1), b = T(1, -1), c = T(-1, 1), e = T(1, 1); vec2 g = vec2((r - l) * 2. + (b + e - a - c), (u - d) * 2. + (c + e - a - b)) / 8. * uStr; vec3 n = normalize(vec3(-g, 1.));
  vec2 ha = texelFetch(tH, p, 0).rg; float cav = 0.; for (int i = 0; i < 4; i++) { float L = uCav.x + float(i) * uCav.y; cav += textureLod(tH, vUv, L).r - ha.x; } cav *= .25; oC = vec4(n.xy * .5 + .5, ha.x, uMode > .5 ? ha.y : clamp(1. - max(cav, 0.) * 4.5 + min(cav, 0.) * -.6 - .12, 0., 1.)); }`,Cm="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }";function id(i){let e=new mt(new Mt().setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3))),t=new Nn,n=new yi;e.frustumCulled=!1,t.add(e);let s=(c,h)=>{e.material=c,i.setRenderTarget(h),i.render(t,n)},r=new ut({glslVersion:li,vertexShader:Cm,fragmentShader:WM,uniforms:{tH:{value:null},uStr:{value:1},uMode:{value:0},uCav:{value:new Ee(3,1)}},depthTest:!1,depthWrite:!1}),a=(c,h,g,d,u,p)=>{let _={wrapS:Vn,wrapT:Vn,depthBuffer:!1},f=new zt(h,h,{..._,type:tn,minFilter:wn,generateMipmaps:!0}),m=new zt(h,h,{..._,minFilter:wn,generateMipmaps:!0,anisotropy:p}),x=new ut({glslVersion:li,vertexShader:Cm,fragmentShader:c,depthTest:!1,depthWrite:!1});return s(x,f),r.uniforms.tH.value=f.texture,r.uniforms.uStr.value=g,r.uniforms.uMode.value=d,r.uniforms.uCav.value.set(...u),s(r,m),x.dispose(),f.dispose(),m.texture},o=c=>Math.min(c,_n.aniso,i.capabilities.getMaxAnisotropy()),l={asphalt:a(BM,_n.stone,.0035*_n.stone/1.6,1,[2,1],o(8)),crust:a(zM,_n.crust,.085*_n.crust/6,0,[4,1.2],o(6)),clods:a(HM,1024,.11*1024/3,0,[3,1],o(4)),grain:a(VM,512,.0045*512/.4,0,[2,1],o(4)),scrub:a(GM,1024,.25*1024/12,1,[2,1],o(4))};return i.setRenderTarget(null),r.dispose(),e.geometry.dispose(),l}var Bt=512,sd=null;function Lm(){let i=sd=new Uint8Array(Bt*Bt*4),e=1234567,t=()=>(e=e*48271%2147483647)/2147483647;[[4,5],[8,5],[16,5]].forEach(([s,r],a)=>{let o=new Float32Array(Bt*Bt),l=1,c=9,h=-9;for(let g=0,d=s;g<r;g++,d*=2,l*=.55){let u=Float32Array.from({length:d*d},t);for(let p=0;p<Bt;p++){let _=p/Bt*d,f=_|0,m=_-f,x=m*m*(3-2*m),S=(f+1)%d;for(let M=0;M<Bt;M++){let T=M/Bt*d,b=T|0,v=T-b,y=v*v*(3-2*v),L=(b+1)%d;o[p*Bt+M]+=l*((u[f*d+b]*(1-y)+u[f*d+L]*y)*(1-x)+(u[S*d+b]*(1-y)+u[S*d+L]*y)*x)}}}for(let g of o)g<c&&(c=g),g>h&&(h=g);for(let g=0;g<Bt*Bt;g++)i[g*4+a]=(o[g]-c)/(h-c)*255});for(let s=0;s<Bt;s++)for(let r=0;r<Bt;r++){let a=(o,l)=>i[((s*o+l)%Bt*Bt+(r*o+l)%Bt)*4];i[(s*Bt+r)*4+3]=a(1,0)*.55+a(2,87)*.27+a(4,210)*.18}let n=new bn(i,Bt,Bt);return n.wrapS=n.wrapT=Vn,n.minFilter=wn,n.magFilter=Ft,n.generateMipmaps=!0,n.needsUpdate=!0,n}function rd(i,e,t){i=i*Bt-.5,e=e*Bt-.5;let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=(l,c)=>sd[((c%Bt+Bt)%Bt*Bt+(l%Bt+Bt)%Bt)*4+t];return((o(n,s)*(1-r)+o(n+1,s)*r)*(1-a)+(o(n,s+1)*(1-r)+o(n+1,s+1)*r)*a)/255}var Pm=(i,e)=>rd(i,e,3),ad=(i,e)=>sd.subarray((e*Bt+i)*4,(e*Bt+i)*4+4);var Im=`
// x: dense patches (scrub belt, straw), y: scattered growth. 0..1
vec2 growth(int k, vec2 sd) {
  float d = sd.y, a = abs(d), m = fbm(sd * vec2(.0085, .026) + .6), n = N2(sd * vec2(.021, .034) + .13).g, belt = 0., loose = 0.;
  if (k == 0) { belt = d > 0. ? smoothstep(8., 12., d) * smoothstep(50., 26., d) * smoothstep(.50, .62, m) : smoothstep(11., 17., a) * smoothstep(80., 34., a) * smoothstep(.555, .64, m); loose = smoothstep(13., 34., a) * smoothstep(.40, .72, n * .7 + m * .3) * .62; }
  else if (k == 1) { belt = smoothstep(8.5, 11.5, d) * smoothstep(48., 28., d) * smoothstep(.43, .53, m); loose = smoothstep(9., 26., a) * smoothstep(.36, .70, n * .7 + m * .3) * (d > 0. ? .74 : .60); }
  else loose = smoothstep(9., 24., a) * smoothstep(.38, .74, n * .65 + m * .35) * .66;
  return vec2(belt, loose);
}
`;function Dm(i,e,t){let n=Math.abs(t),s=Pm(e*.0085+.6,t*.026+.6),r=rd(e*.021+.13,t*.034+.13,1),a=0,o=0,l=(c,h,g)=>c<h?ct(c,h,g):1-ct(h,c,g);return i===0?(a=t>0?l(8,12,t)*l(50,26,t)*l(.5,.62,s):l(11,17,n)*l(80,34,n)*l(.555,.64,s),o=l(13,34,n)*l(.4,.72,r*.7+s*.3)*.62):i===1?(a=l(8.5,11.5,t)*l(48,28,t)*l(.43,.53,s),o=l(9,26,n)*l(.36,.7,r*.7+s*.3)*(t>0?.74:.6)):o=l(9,24,n)*l(.38,.74,r*.65+s*.35)*.66,[a,o]}var So=4.4,bo=1.5,od=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),Qc=(i,e)=>(i%e+e)%e;function qM(i,e){let[t,n,s]=ad(Qc(i*37+11,512),Qc(e*59+23,512)),r=[(31*t+17*n+7*s)%97/97,(13*t+29*n+53*s)%89/89,(7*t+3*n+41*s)%83/83,(19*t+47*n+5*s)%79/79];return{u:r,a:So-.3-.55*r[1],b:.3+(bo-.6)*r[2],r:.05+.14*r[3]*r[3]}}var XM=(i,e,t,n,s)=>(.035+.4*od(.56,.74,ad(Qc(Math.floor(i*.11),512),Qc(Math.floor(e*.11),512))[1]/255)+.3*od(520,300,t)*(n<0?1:.4))*od(1.1,2.4,s)*(Math.abs(n)<75?1:0),Nm=`
  if (o > .2 && D < 170.) {
    const vec2 RC = vec2(${So.toFixed(1)}, ${bo.toFixed(1)}); vec2 sg = normalize(uSun.xz), tg = vec2(-sg.y, sg.x), P = vec2(dot(vW.xz, sg), dot(vW.xz, tg)), ci = floor(P / RC);
    vec3 b = floor(texelFetch(uNoise, ivec2(mod(ci * vec2(37., 59.) + vec2(11., 23.), 512.)), 0).rgb * 255. + .5);
    vec4 u = fract(vec4(dot(b, vec3(31., 17., 7.)) / 97., dot(b, vec3(13., 29., 53.)) / 89., dot(b, vec3(7., 3., 41.)) / 83., dot(b, vec3(19., 47., 5.)) / 79.));
    vec2 c0 = vec2(RC.x - .30 - .55 * u.y, .30 + (RC.y - .60) * u.z), q = P - ci * RC - c0, wo = sg * q.x + tg * q.y, sw = sg * (ci.x * RC.x + c0.x) + tg * (ci.y * RC.y + c0.y);
    float ds = d - dot(wo, lat.xz), s_ = s - dot(wo, fwd.xz), os = max(vR.z - ds, ds - vR.w);   // the stone's own place along and across the road
    float p = (.035 + .40 * smoothstep(.56, .74, texelFetch(uNoise, ivec2(mod(floor(sw * .11), 512.)), 0).g) + .30 * smoothstep(520., 300., s_) * (ds < 0. ? 1. : .4)) * smoothstep(1.1, 2.4, os) * step(abs(ds), 75.);
    if (u.x < p) { float r = .05 + .14 * u.w * u.w, t = -q.x / (r * 10.5), wd = r * mix(1.05, .3, sat(t));
      gSun *= 1. - .92 * smoothstep(wd, wd * .4, abs(q.y)) * step(q.x, r * .5) * smoothstep(1., .7, t) * mix(1., .6, sat(t)) * smoothstep(170., 90., D); } }
`;function Fm(i,e,t){let n=Math.hypot(t.x,t.z),s=[t.x/n,t.z/n],r=[-s[1],s[0]],a=e.s0+(e.n-4)*e.step,o=[],l=[1e9,1e9],c=[-1e9,-1e9];for(let g=0;g<e.n;g++){let d=[e.px[g]*s[0]+e.pz[g]*s[1],e.px[g]*r[0]+e.pz[g]*r[1]];for(let u of[0,1])l[u]=Math.min(l[u],d[u]-80),c[u]=Math.max(c[u],d[u]+80)}let h={x:0,y:0,z:0,set(g,d,u){return this.x=g,this.y=d,this.z=u,this}};for(let g=Math.floor(l[1]/bo);g<=c[1]/bo;g++)for(let d=Math.floor(l[0]/So);d<=c[0]/So;d++){let u=qM(d,g);if(u.u[0]>=.735)continue;let p=d*So+u.a,_=g*bo+u.b,f=s[0]*p+r[0]*_,m=s[1]*p+r[1]*_,x=0,S=1e18;for(let P=0;P<e.n;P+=8){let R=(f-e.px[P])**2+(m-e.pz[P])**2;R<S&&([S,x]=[R,P])}if(S>8100)continue;for(let P=Math.max(0,x-8),R=Math.min(e.n-1,x+8);P<=R;P++){let E=(f-e.px[P])**2+(m-e.pz[P])**2;E<S&&([S,x]=[E,P])}let M=e.s0+x*e.step,T=e.path(M);for(let P=0;P<3;P++)M+=(f-T.x)*Math.sin(T.th)-(m-T.z)*Math.cos(T.th),T=e.path(M);let b=(f-T.x)*Math.cos(T.th)+(m-T.z)*Math.sin(T.th);if(M<e.s0+6||M>a)continue;let[v,y]=i.edges(M);if(u.u[0]>=XM(f,m,M,b,Math.max(v-b,b-y)))continue;let L=e.at(M,b,0,h).y,w=u.u;o.push([f,L,m,u.r,w[1]*6.283,1+.5*w[2],.6+.3*w[1],.85+.45*w[0]*1.36,M])}return o}var dr=16.5,ld=.3,ia=64,eu=8,cd=`
uniform sampler2D tDrift; uniform float uL; varying vec4 vR; // s, d, left edge, right edge
float mapS(float s) { s = abs(s); return s > uL ? 2. * uL - s : s; }
vec2 tongue(vec2 sd) { return textureLod(tDrift, vec2((sd.y + ${eu}.) / ${eu*2}., (sd.x / ${ld} + .5) / float(textureSize(tDrift, 0).y)), 0.).rg; } // metres inside the drift, drift length there
// where the plough left its clods: a broken band beside the asphalt
float clodBand(float s, float o, float side) {
#ifdef H3
  return 0.;
#endif
  float g = N2(vec2(s * .0061, side * .21 + .4)).r * .6 + N2(vec2(s * .023, side * .37 + .1)).g * .4; return smoothstep(.12, .45, o) * smoothstep(3.0, 1.0, o) * smoothstep(.40, .62, g) + smoothstep(1.5, 4., o) * smoothstep(.62, .74, g) * .35; }
`,YM=xt+cd+`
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
  float edge = 1. - smoothstep(${(dr-3).toFixed(1)}, ${dr.toFixed(1)}, abs(d)), off = smoothstep(.05, .7, o);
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
}`,$M=xt+`
attribute vec4 aR; attribute vec2 aT; varying vec4 vR; varying vec3 vW, vN; varying vec2 vT; varying float vReal, vLf;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main() { vR = aR; vT = aT; vN = normal;
#ifdef IZ
  vSv = aSv;
#endif
 vLf = liftAt(position); vec3 p = warpP(position); vW = p; vReal = length(p - uCam); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`,Um=`uniform sampler2D tShadow; uniform mat4 uShM; uniform vec4 uSh; // range of the shadow picture in metres, its width in metres, how dark, -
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
`,ZM=xt+ta+cd+Im+`
uniform sampler2DArray tRoad; uniform sampler2D tAs, tCr, tCl, tGr, tSc; uniform float uHalf, uBias; uniform int uScene; uniform vec3 uAsp, uPaint;
varying vec3 vW, vN; varying vec2 vT; varying float vReal;
#ifdef IZ
varying float vSv;
${Um}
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
  ${Nm}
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
  vec3 Ns = normalize(N0 + lat * sl.x + fwd * sl.y);
  vec3 snow = sBase * domeLight(Ns, sat(ao * 1.12)), c = mix(snow, snow * 1.10 + .02, cm * smoothstep(.25, .8, clb));
#ifdef IZ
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
    float loose = verge, film = R.r * R.r * 1.15, fill = max(film, loose);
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
    asph += env * F * (1. - rough) * (1. - rough) * .40 + uSunC * gSun * (Dg * F / (4. * max(nv, .06)) * .013 * spark);
#else
    vec3 asph = lin(uAsp) * mix(1., .35 + as.a * 2.55, .85 * close + .10) * mix(1., R.b * 2., .9) * (domeLight(Nr, mix(1., .55 + .6 * as.b, close)) * .9 + .1);
#endif
    asph = mix(asph, lin(uPaint) * (.75 + .5 * as.b), R.g * smoothstep(.12, .40, as.b + .25 - R.r * .5) * .92);
    #ifdef IZ
    vec3 packed_ = sBase * domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)) * mix(.86, .97, smoothstep(.5, 1., fill));
#else
    vec3 packed_ = sBase * mix(vec3(1.), domeLight(normalize(N0 + (lat * sl.x + fwd * sl.y) * .6), sat(ao * 1.1)), .8) * mix(.86, .97, smoothstep(.5, 1., fill)); // driven-over snow is a little greyer
#endif
    asph = mix(asph, packed_, .10 + .42 * smoothstep(.12, .62, fill) * (1. - cov)); // frost between the stones
#ifndef IZ
    float nv = max(dot(Nr, V), 0.); vec3 rf = reflect(-V, Nr); asph += lin(textureLod(uPano, panoUV(normalize(vec3(rf.x, max(rf.y, .06), rf.z))), 0.).rgb) * (.03 + .55 * pow(1. - nv, 5.)) * .55;
#endif
    c = mix(asph, mix(packed_, c, loose), cov); }

  // ---- heather and grass on the snow (the bigger plants stand on the same spots, plants.js)
#ifndef IZ
  if (o > 2.) {
    vec2 gw = growth(uScene, sd); float amt = max(gw.x, gw.y * .74);
    if (amt > .02) {
      vec4 v1 = textureGrad(tSc, sd / 12., gx / 12. * bias, gy / 12. * bias), v2 = textureGrad(tSc, sd.yx / 31. + .37, gx.yx / 31. * bias, gy.yx / 31. * bias); float tone = N2(sd * vec2(.12, .21) + .2).g, bit = N2(sd * vec2(.61, .83)).b;
      float f = v1.b * .62 + v2.b * .42, th = mix(1.02, uScene == 0 ? .34 : .16, amt) - .08 * (1. - V.y) * amt, speck = (bit - .5) * .40 + (tone - .5) * .22 + (N2(sd * vec2(1.7, 2.3) + .4).g - .5) * .22 * smoothstep(.10, .02, px), vm = smoothstep(th - .03, th + .14, f + speck) * smoothstep(.02, .12, amt) * (uScene == 0 ? .82 : .94);
      vec3 v = uScene == 0 ? (d > 0. ? mix(vec3(.30, .25, .24), vec3(.56, .465, .375), gw.x) : vec3(.27, .225, .23)) : uScene == 1 ? mix(vec3(.30, .26, .28), vec3(.235, .155, .155), gw.x) : vec3(.245, .245, .275);
      c *= 1. - .22 * smoothstep(th - .34, th, f) * smoothstep(.02, .12, amt); c = mix(c, lin(v) * (.55 + .9 * tone) * (.45 + 1.5 * mix(v2.a * .5 + bit * .3, v1.a, .35 + .65 * smoothstep(.05, .01, px))), vm * smoothstep(2., 5., o)); } }
  c = dis(c);
  float dr = drift(sd, 0.) * uAtm.z, dz = smoothstep(150., 30., D); c = mix(c, uNearSnow * 1.10 + .02, sat(dr * (.62 * dz + .30)) * mix(.25, 1., 1. - verge));
  gl_FragColor = vec4(OUT(atmos(c, vW, vReal)), 1.);
#else
  // the snow that streams over the surface: lit by the sky, and glowing where you look towards the sun
  // a thin veil: looked at from above one sees the tar through it, along the surface it closes to white (the far road in the film)
  float dr = drift(sd, 0.) * min(uAtm.z, 1.), mu = dot(-V, uSun), ph = .4816 / pow(1.5184 - 1.44 * mu, 1.5), graze = max(dot(V, N0), .035);
  vec3 dc = uSkyC * 1.5 + uSunC * gSun * (.085 + min(ph, 5.) * .045); c = mix(c, dc, (1. - exp(-dr * .075 / graze)) * mix(.4, 1., 1. - verge));
  gl_FragColor = vec4(atmos(c, vW, vReal), 1.);
#endif
}`;function ud(i,e,t,n,s){let r=i.meta,a=r.cols,o=Tt,l=(U,X,K,H,te)=>{let q=new bn(U,X,K,H,te);return q.minFilter=q.magFilter=o,q.needsUpdate=!0,q},c=Math.ceil((r.L+40)/ld),h=new Uint16Array(c*ia*2),g=Is.toHalfFloat;for(let U=0;U<c;U++)for(let X=0;X<ia;X++){let[K,H]=i.tongueField(U*ld,-eu+(X+.5)*eu*2/ia);h[(U*ia+X)*2]=g(K),h[(U*ia+X)*2+1]=g(H)}let d=new bn(h,ia,c,Gn,tn);d.minFilter=d.magFilter=Ft,d.needsUpdate=!0;let u=i.edge.length/2,p=1024,_=Math.ceil(u/p),f=new Float32Array(p*_*2);f.set(i.edge);let m=l(f,p,_,Gn,an),x=(i.extra||{}).posts||[],S=new Float32Array(2048*2);for(let U=0,X=0;U<2048;U++){let K=U-47.5;for(;X<x.length&&x[X]<=K;)X++;S[U*2]=X?x[X-1]:-1e4,S[U*2+1]=X<x.length?x[X]:1e4}let M=l(S,2048,1,Gn,an),T=[];{let U=0,X=[];for(;U<dr;){let H=U<2.2?.275:(U<5?.07:U<8.5?.125:.25)*(_n.grid>1?1.4:1);X.push(H),U+=H}for(;X.length%8;)X.push(.25);U=0,T.push(0);for(let H of X)U+=H,T.push(U);let K=dr/U;for(let H=0;H<T.length;H++)T[H]*=K}let b=[...T.slice(1).reverse().map(U=>-U),...T],v=U=>{let X=0;for(;X<a.length-2&&a[X+1]<U;)X++;return X+Math.min(1,Math.max(0,(U-a[X])/(a[X+1]-a[X])))},y=.8*_n.grid,L=[[1.6,12.8,y/16,1],[12.8,32,y/8,2],[32,64,y/4,4],[64,128,y/2,8],[128,256,y,8]],w=[],P=[];L.forEach(([U,X,K,H],te)=>{let q=Math.round((X-U)/K),ne=te+1<L.length?L[te+1][3]:H,oe=w.length/3,le=[];for(let fe=0;fe<b.length;fe+=H)le.push(fe);let xe=le.length;for(let fe=0;fe<=q;fe++)for(let Y of le){let ee=fe===q&&Y%ne?Y-Y%ne:Y;w.push(U+fe*K,b[ee],v(b[ee]))}for(let fe=0;fe<q;fe++)for(let Y=0;Y<xe-1;Y++){let ee=oe+fe*xe+Y;P.push(ee,ee+1,ee+xe,ee+1,ee+xe+1,ee+xe)}});let R=new Mt;R.setAttribute("aG",new Rt(new Float32Array(w),3)),R.setAttribute("position",R.getAttribute("aG")),R.setIndex(new Rt(new Uint32Array(P),1));let E=256,D=new W(.6,.42,.28),F=Te.ASP,O=U=>U.replaceAll(".98723",Kh).replaceAll(".15932",Jh),[N,B,k]=[YM,$M,nn?_m(xt,cd,Um):ZM].map(O);return{scenes:i.scenes.map((U,X)=>{let K=new Float32Array(U.n*4);for(let ee=0;ee<U.n;ee++)K.set([U.px[ee],U.pz[ee],U.th[ee],U.yr[ee]],ee*4);let H={...e,tDrift:{value:d},uL:{value:r.L},uHalf:{value:i.half},uScene:{value:X},tRoad:{value:n},tAs:{value:t.asphalt},tCr:{value:t.crust},tCl:{value:t.clods},tGr:{value:t.grain},tSc:{value:t.scrub},uAsp:{value:new W(...F[X])},uPaint:{value:D}};if(Tn&&Object.assign(H,{tShadow:e.tShadow,uShM:e.uShM,uSh:e.uSh}),nn){let ee=V=>({value:new Ke(...V)});Object.assign(H,Jc(r,s),{tRoad:{value:n.light},tRoadC:{value:n.colour},tFine:{value:n.fine},uRG:ee(r.yol.g),uRCG:ee(r.yrn.g),uHalf:{value:r.yol.half},uSeaY:{value:r.sea}})}if(os){let ee=new bn(U.sv,a.length,U.n,oi,En);ee.minFilter=ee.magFilter=Ft,ee.unpackAlignment=1,ee.needsUpdate=!0,Object.assign(H,{tSun:{value:ee},tPost:{value:M}})}let te={value:0},q=new ut({vertexShader:N,fragmentShader:k,uniforms:{...H,uS0:te,uPT:{value:new W(U.s0,U.step,U.n)},tPath:{value:l(K,U.n,1,Cn,an)},tRel:{value:l(U.rel,a.length,U.n,oi,an)},tEdge:{value:m}}}),ne=new ut({vertexShader:B,fragmentShader:k,uniforms:H}),oe=new mn,le=new mt(R,q);le.frustumCulled=!1,oe.add(le);let xe=[a.map((ee,V)=>[ee,V]).filter(ee=>Math.abs(ee[0])<=dr),a.map((ee,V)=>[ee,V]).filter(ee=>ee[0]<=-dr),a.map((ee,V)=>[ee,V]).filter(ee=>ee[0]>=dr)].map((ee,V)=>{let $=ee.length,J=new Float32Array(U.n*$*3),ce=new Float32Array(U.n*$*4),se=new Float32Array(U.n*$*2),Se=os?new Float32Array(U.n*$):null,we=[];for(let Ae=0;Ae<U.n;Ae++){let G=U.s0+Ae*U.step,yt=U.th[Ae],[Ve,nt]=i.edges(G);ee.forEach(([Me,rt],We)=>{let Ge=Ae*$+We;J.set([U.px[Ae]+Me*Math.cos(yt),U.yr[Ae]+U.rel[Ae*a.length+rt]+U.bank(G,Me)-(V===0?.012:0),U.pz[Ae]+Me*Math.sin(yt)],Ge*3),ce.set([G,Me,Ve,nt],Ge*4),se.set([Math.cos(yt),Math.sin(yt)],Ge*2),Se&&(Se[Ge]=U.sv[Ae*a.length+rt]/255),Ae<U.n-1&&We<$-1&&we.push(Ge,Ge+1,Ge+$,Ge+1,Ge+$+1,Ge+$)})}let ze=new Mt;ze.setAttribute("position",new Rt(J,3)),ze.setAttribute("aR",new Rt(ce,4)),ze.setAttribute("aT",new Rt(se,2)),Se&&ze.setAttribute("aSv",new Rt(Se,1)),ze.setIndex(we),ze.computeVertexNormals();let Ue=new mt(ze,ne);return Ue.frustumCulled=!1,oe.add(Ue),{me:Ue,row:($-1)*6}}),fe=(ee,V,$)=>{V=Math.min(Math.max(Math.floor(V),0),U.n-1),$=Math.min(Math.max(Math.ceil($),V),U.n-1),ee.me.geometry.setDrawRange(V*ee.row,($-V)*ee.row)};return{group:oe,update:(ee,V)=>{te.value=Math.floor(ee/y)*y;let $=J=>(J-U.s0)/U.step;fe(xe[0],$(te.value+E-.1),$(ee+V)),fe(xe[1],$(ee-6),$(ee+V)),fe(xe[2],$(ee-6),$(ee+V))},mats:[q,ne]}}),verts:w.length/3,tris:P.length/3}}var KM=xt+xo+`varying vec2 vNdc; uniform mat4 uInv;
void main() { vec4 a = uInv * vec4(vNdc, 1., 1.); vec3 d = normalize(a.xyz / a.w - uCam);
#ifdef LIT
  gl_FragColor = vec4(skyCol(d), 0.);
#else
  float sq = 1. - exp(-uAtm.y * 4.); gl_FragColor = vec4(OUT(mix(skyCol(d), uSkyLow * 1.02, sat(sq))), 0.);
#endif
}`,JM=`#define PANO 1
`+xt.replace("uNoise, uPano","uNoise").replace(/vec3 atmos\([\s\S]*?\n}\n/g,"").replace(/vec3 FIN\(.*\n/g,"")+xo+`varying vec2 vNdc;
void main() { float az = vNdc.x * PI, w = vNdc.y, el = sign(w) * w * w * PI * .5; vec3 d = vec3(cos(el) * sin(az), sin(el), -cos(el) * cos(az)); vec3 h = normalize(vec3(d.x, max(d.y, .03), d.z));
  gl_FragColor = vec4(skyCol(h), fbm(vec2(az * 1.4 - uTime * .35, d.y * 3. + uTime * .05))); }`,Om=i=>`varying vec2 vNdc; void main() { vNdc = position.xy; gl_Position = vec4(position.xy, ${i}, 1.); }`;async function jM(i,e){let t=await cs(Te.dir+"gok.json"),n=new Uint16Array(await Bi(Te.dir+"gok.bin")),[s,r]=t.lo,[a,o]=t.dome,l=(u,p,_,f)=>{let m=new Uint16Array(_*f*4);for(let S=0;S<_*f;S++)m[S*4]=u[p+S*3],m[S*4+1]=u[p+S*3+1],m[S*4+2]=u[p+S*3+2],m[S*4+3]=15360;let x=new bn(m,_,f,Cn,tn);return x.minFilter=x.magFilter=Ft,x.needsUpdate=!0,x},c=l(n,0,s,r),h=l(n,s*r*3,a,o),g=new gn(await go(Te.dir+"gok.jpg"));h.wrapS=Vn,g.flipY=!1,g.generateMipmaps=!0,g.minFilter=wn,g.anisotropy=e,g.needsUpdate=!0;let d=Math.PI/180;Object.assign(i,{tSkyD:{value:g},tSkyLo:{value:c},tDome:{value:h},uSkyWin:{value:new Ke(t.win[2]*d,t.win[3]*d,t.win[4]*d,42)}})}async function km(i,e){Tn&&await jM(i,e);let t=new Mt().setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3)),n={value:new Ze},s=new mt(t,new ut({vertexShader:Om(".99999"),fragmentShader:KM,uniforms:{...i,uInv:n},depthWrite:!1,depthFunc:ws}));s.frustumCulled=!1,s.renderOrder=4,s.onBeforeRender=(g,d,u)=>n.value.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse).invert();let{uPano:r,...a}=i,o=new zt(512,192,{type:tn,minFilter:Ft,magFilter:Ft,wrapS:Vn,depthBuffer:!1});r.value=o.texture;let l=new mt(t,new ut({vertexShader:Om("0."),fragmentShader:JM,uniforms:a,depthTest:!1,depthWrite:!1})),c=new Nn,h=new yi;return l.frustumCulled=!1,c.add(l),{mesh:s,update(g){g.setRenderTarget(o),g.render(c,h)}}}var fr=3,QM="out vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",eS=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tH, tD; uniform mat4 uM; uniform vec2 uIn, uOut, uJ; uniform float uReset;`+jh+`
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
}`,tS=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tC, tD, uNoise; uniform mat4 uIVP; uniform vec3 uCam, uSun, uSunC, uSkyC; uniform vec4 uPlane, uFog; uniform vec2 uWind; uniform float uTime, uFr, uSunK;`+na+`
float gusts(vec3 p, float h, float far) {
  vec2 q = vec2(dot(p.xz, uWind), dot(p.xz, vec2(-uWind.y, uWind.x))); float t = uTime;
  float g = texture(uNoise, vec2(q.x * .0035 - t * .040, q.y * .010)).a, s = texture(uNoise, vec2(q.x * .012 - t * .15, q.y * .085 + h * .22)).g, f = texture(uNoise, vec2(q.x * .047 - t * .52, q.y * .36 + h * .8)).b;
  return mix(smoothstep(.30, .68, g) * (.22 + 1.55 * smoothstep(.36, .80, s * .64 + f * .36)), .42, far);
}
float slab(float h0, float h1, float H) { return abs(h1 - h0) < 1e-3 ? exp(-h0 / H) : H * (exp(-min(h0, h1) / H) - exp(-max(h0, h1) / H)) / abs(h1 - h0); }
void main() {
  vec4 c = texture(tC, vUv); float z = texture(tD, vUv).r; vec4 q = uIVP * vec4(vec3(vUv, z) * 2. - 1., 1.); vec3 v = q.xyz / q.w - uCam; float D = length(v); v /= D; if (z >= 1.) D = 5000.;
  float hc = max(dot(uPlane.xyz, uCam) + uPlane.w, .05), he = (dot(uPlane.xyz, uCam + v * D) + uPlane.w) * (1. - c.a * smoothstep(420., 110., D));  // near ground follows the road's plane exactly; far land is wherever it is   // heights above the ground: camera, and where the ray ends (0 on the ground itself)
  hc += max(-he, 0.); he = max(he, 0.);   // land that lies below the road (the lake plain) has its own layer of blowing snow hugging it: seen from higher above, through less of it
  float H = uFog.y, top = H * 9., t0 = 0., t1 = 1.;
  if (he > hc) t1 = min(1., (top - hc) / (he - hc)); else if (hc > top) t0 = min(1., (hc - top) / max(hc - he, 1e-4));
  float tau = 0.;
  if (t1 > t0) {
    float ha = mix(hc, he, t0), hb = mix(hc, he, t1), L = D * (t1 - t0), j = ign(gl_FragCoord.xy + uFr * 5.588), wa = exp(-ha / H), wb = exp(-hb / H), sum = 0.;
    const int N = ${_n.fog};
    for (int i = 0; i < N; i++) {
      float u = (float(i) + j) / float(N), h = abs(hb - ha) > .02 ? -H * log(max(mix(wa, wb, u), 1e-5)) : ha, t = abs(hb - ha) > .02 ? mix(t0, t1, (h - ha) / (hb - ha)) : mix(t0, t1, u);
      vec3 p = uCam + v * (D * t); sum += gusts(p, h, smoothstep(180., 520., D * t)); }
    float dense = sum / float(N) * (abs(hb - ha) > .02 ? H * L / abs(hb - ha) * abs(wb - wa) : wa * L);
    tau = uFog.x * (dense + uFog.z * .42 * L * slab(ha, hb, H * 6.));
  }
  float T = exp(-tau), mu = dot(v, uSun), ph = .4816 / pow(1.5184 - 1.44 * mu, 1.5);   // forward-scattering snow crystals (g = .72)
  vec3 glow = uSunC * (uSunK * ph * .021) + uSkyC * 1.0;
  oC = vec4(c.rgb * T + glow * (1. - T), c.a);
}`,nS=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC; uniform sampler2D tT; uniform vec2 uPx; uniform float uFirst;

vec3 dec(vec3 e) { vec3 x = pow(max(e, 0.), vec3(2.2)); return x / max(1. - max(x.r, max(x.g, x.b)) * .25, .02); }
vec3 tap(vec2 o) { vec3 c = texture(tT, vUv + o * uPx).rgb; if (uFirst > .5) { c = min(dec(c), vec3(40.)); c /= 1. + max(c.r, max(c.g, c.b)) * .04; } return c; }
void main() { oC = vec4((tap(vec2(-1., -1.)) + tap(vec2(1., -1.)) + tap(vec2(-1., 1.)) + tap(vec2(1., 1.))) * .25, 1.); } // 4 x 4 pixels into one`,Bm=`
  vec3 bl = vec3(0.); vec2 gp = 1. / vec2(textureSize(tBl, 0)), gr = vec2(cos(ga), sin(ga));
  for (int i = 0; i < 5; i++) { float lv = float(i) + .6, r = exp2(lv) * .55; vec2 o = gr * r * gp;
    bl += (textureLod(tBl, vUv + o, lv).rgb + textureLod(tBl, vUv - o, lv).rgb + textureLod(tBl, vUv + vec2(-o.y, o.x), lv).rgb + textureLod(tBl, vUv - vec2(-o.y, o.x), lv).rgb) * (.035 + .0075 * float(i)); }`,iS="precision highp float; in vec2 vUv; out vec4 oC; uniform sampler2D tBl; void main() { float ga = .6;"+Bm+" oC = vec4(bl, 1.); }",sS=`
precision highp float; precision highp sampler2D; in vec2 vUv; out vec4 oC;
uniform sampler2D tT, tD, tS, tS2, tBl; uniform mat4 uM; uniform vec2 uOut, uSkFit, uSkFit2; uniform vec4 uBox, uBox2, uTone, uGhost; uniform vec3 uGrade; uniform float uShut, uFr, uSharp;
uniform sampler2D tO; uniform vec4 uBoxO[${fr}], uFitO[${fr}]; uniform vec2 uO[${fr}], uLens; uniform ivec2 uNO;   // the other riders: how solid and how far away; how many of them stand behind the skater, and how many there are
${na}`+jh+`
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
${yn?"  vec3 bl = texture(tBl, vUv).rgb;":"  float ga = ign(gl_FragCoord.xy + uFr * 3.31) * 1.5708;"+Bm}
  c = mix(c, bl, uTone.z); float far = uLens.y / (z * 2. - 1. + uLens.x);
  for (int i = 0; i < uNO.x; i++) rider(i, c, bl, far);
  // the skater stands in front of most of that glow; after a fall his board is a picture of its own, in front of him or behind
  vec2 s = gl_FragCoord.xy - uBox.xy; if (s.x > 0. && s.y > 0. && s.x < uBox.z && s.y < uBox.w) { vec4 k = texture(tS, s * uSkFit); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  s = gl_FragCoord.xy - uBox2.xy; if (s.x > 0. && s.y > 0. && s.x < uBox2.z && s.y < uBox2.w) { vec4 k = texture(tS2, s * uSkFit2); c = c * (1. - k.a) + k.rgb + bl * (uTone.z * .3 * k.a); }
  for (int i = uNO.x; i < uNO.y; i++) rider(i, c, bl, far);

  if (uGhost.z > 0.) { vec2 g = (vUv - uGhost.xy) * vec2(uOut.x / uOut.y, 1.); float r = length(g); c += vec3(.10, .95, .50) * uGhost.z * (smoothstep(.0105, .0085, r) * .55 + .45 * exp(-r * r * 9000.)); } // the lens's own reflection of the sun
${Te.ootf?`  c *= pow(max(dot(c, vec3(.27, .67, .06)), 1e-4) / .45, ${Te.ootf.toFixed(2)}); // the film's own system gamma: what makes the phone's picture look crisp
`:""}  c *= uTone.x; vec3 over = max(c - uTone.y, 0.) / (1. - uTone.y); c = min(c, vec3(uTone.y)) + (1. - uTone.y) * (1. - exp(-over));   // exposure, and a soft shoulder instead of clipping
  c = pow(c, vec3(1. / 2.2));
  vec2 w = vUv - .5; c *= 1. - dot(w, w) * uGrade.z; float L = dot(c, vec3(.3, .59, .11)); c = mix(vec3(L), c, uGrade.x); c = mix(c, c * c * (3. - 2. * c), uGrade.y);
  c += (h1(gl_FragCoord.xy + fract(uFr * .137) * 91.) - .5) * .014; oC = vec4(c, 1.);
}`;function zm(i,e){let t=new Mt().setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3)),n=new mt(t),s=new Nn,r=new yi;n.frustumCulled=!1,s.add(n);let a=()=>new Ee,o=K=>({value:K}),l=(K,H)=>new ut({glslVersion:li,vertexShader:QM,fragmentShader:K,uniforms:H,depthTest:!1,depthWrite:!1}),c=l(eS,{tC:o(null),tH:o(null),tD:o(null),uM:o(new Ze),uIn:o(a()),uOut:o(a()),uJ:o(a()),uReset:o(1)}),h=l(sS,{tT:o(null),tD:o(null),tS:o(null),tS2:o(null),tBl:o(null),uM:o(new Ze),uOut:o(a()),uSkFit:o(a()),uSkFit2:o(a()),uBox:o(new Ke),uBox2:o(new Ke),uTone:o(new Ke(Te.exposure,Te.knee,Te.bloom,0)),uGhost:o(new Ke),uGrade:o(new W(...Te.grade)),uShut:o(.5),uFr:o(0),uSharp:o(.22),tO:o(null),uBoxO:o(Array.from({length:fr},()=>new Ke)),uFitO:o(Array.from({length:fr},()=>new Ke)),uO:o(Array.from({length:fr},a)),uLens:o(a()),uNO:o(a())}),g=os?l(tS,{tC:o(null),tD:o(null),uNoise:e.uNoise,uIVP:o(new Ze),uCam:e.uCam,uSun:e.uSun,uSunC:e.uSunC,uSkyC:e.uSkyC,uSunK:e.uSunK,uPlane:o(new Ke(0,1,0,0)),uFog:o(new Ke(.11,.22,.03,0)),uWind:o(new Ee(1,0)),uTime:e.uTime,uFr:o(0)}):null,d=yn?l(iS,{tBl:o(null)}):null,u=l(nS,{tT:o(null),uPx:o(a()),uFirst:o(1)}),p={minFilter:Ft,magFilter:Ft,type:tn,generateMipmaps:!1},_=1,f=1,m=1,x,S,M=[],T=null,b=null,v=[],y=null,L=0,w=0,P=0,R=!0,E=new Ze,D=new Ze,F=new Ze,O=new Ke,N=(K,H)=>{let te=1,q=0;for(;K>0;)te/=H,q+=te*(K%H),K=Math.floor(K/H);return q},B=(K,H)=>{n.material=K,i.setRenderTarget(H),H&&i.clear(!0,!1,!1),i.render(s,r)};function k(K,H,te){let q=9,ne=9,oe=-9,le=-9,xe=0;for(let fe of K){if(O.set(fe.x,fe.y,fe.z,1).applyMatrix4(E),xe+=O.w/K.length,O.w<.15)continue;let Y=O.w,ee=fe.w*te[0]/Y,V=fe.w*te[5]/Y;q=Math.min(q,O.x/Y-ee),oe=Math.max(oe,O.x/Y+ee),ne=Math.min(ne,O.y/Y-V),le=Math.max(le,O.y/Y+V)}return{x0:Math.max(0,Math.floor((q*.5+.5)*_)-8),y0:Math.max(0,Math.floor((ne*.5+.5)*f)-8),x1:Math.min(_,Math.ceil((oe*.5+.5)*_)+8),y1:Math.min(f,Math.ceil((le*.5+.5)*f)+8),w:xe}}function j(K,H,{x0:te,y0:q,x1:ne,y1:oe},le,xe,fe,Y=0,ee=le.width){let V=ne-te,$=oe-q;if(V<=0||$<=0)return xe.set(0,0,0,0);let J=Math.min(1,ee/V,le.height/$),ce=Math.min(ee,Math.ceil(V*J)),se=Math.min(le.height,Math.ceil($*J));H.setViewOffset(_*J,f*J,te*J,f*J-q*J-se,ce,se),le.viewport.set(Y,0,ce,se),le.scissor.set(Y,0,ce,se),le.scissorTest=!0,i.setRenderTarget(le),i.setClearColor(0,0),i.clear(),i.render(K,H),H.clearViewOffset(),xe.set(te,q,V,$),fe.set(J/le.width,J/le.height,Y/le.width,0)}function U(K){L=K,y?.dispose(),w=Math.min(_,Math.ceil(f*.46)),y=K?new zt(w*K,Math.ceil(f*.46),{...p,samples:4}):null}let X={get scale(){return m},get width(){return _},get height(){return f},get inner(){return[x.width,x.height]},final:h,gather:c,fog:g,off:{fog:!1,glow:!1},resize(K,H,te){_=K,f=H;for(let q of M)q.dispose();T?.dispose(),b?.dispose();for(let q of v)q.dispose();M=[0,1].map(()=>new zt(_,f,{...p,depthBuffer:!1})),T=new zt(Math.ceil(_/4),Math.ceil(f/4),{...p,depthBuffer:!1,generateMipmaps:!0,minFilter:wn}),b=d?new zt(T.width,T.height,{...p,depthBuffer:!1}):null,v=[[.64,.7],[.3,.2]].map(([q,ne])=>new zt(Math.min(_,Math.ceil(f*q)),Math.ceil(f*ne),{...p,samples:4})),U(L),R=!0,X.setScale(te??m)},riders(K){K!==L&&U(Math.min(K,fr))},setScale(K){m=K,x?.dispose(),S?.dispose();let H=Math.max(16,Math.round(_*m)),te=Math.max(16,Math.round(f*m));x=new zt(H,te,p),x.depthTexture=new Qn(H,te,an),S=g?new zt(H,te,{...p,minFilter:Tt,magFilter:Tt,depthBuffer:!1}):null},cut(){R=!0},render({cam:K,dt:H,shutter:te,worldScene:q,skater:ne,others:oe=[],overlay:le,sunAt:xe,rehearse:fe}){K.updateMatrixWorld(),E.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),D.copy(E).invert(),R&&F.copy(E),P++;let Y=x.width,ee=x.height,V=Math.max(8,Math.min(32,Math.round(8/(m*m)))),$=P%V+1,J=N($,2)-.5,ce=N($,3)-.5,se=K.projectionMatrix.elements,Se=se[8],we=se[9];se[8]=Se-2*J/Y,se[9]=we-2*ce/ee,i.setRenderTarget(x),i.setClearColor(0,0),i.clear(),i.render(q,K);let ze=g&&!X.off.fog;if(ze){let I=g.uniforms;I.uIVP.value.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse).invert(),I.tC.value=x.texture,I.tD.value=x.depthTexture,I.uFr.value=P%1024,B(g,S)}se[8]=Se,se[9]=we;let Ue=c.uniforms,Ae=h.uniforms,G=M[P&1],yt=M[1-(P&1)];Ue.tC.value=(ze?S:x).texture,Ue.tD.value=x.depthTexture,Ue.tH.value=yt.texture,Ue.uM.value.multiplyMatrices(F,D),Ue.uIn.value.set(Y,ee),Ue.uOut.value.set(_,f),Ue.uJ.value.set(J,ce),Ue.uReset.value=R?1:0,B(c,G),X.off.glow||(u.uniforms.tT.value=G.texture,u.uniforms.uPx.value.set(1/_,1/f),B(u,T),d&&(d.uniforms.tBl.value=T.texture,B(d,b)));let[Ve,nt]=ne.parts.map(I=>k(I.balls,K,se)),Me={x0:Math.min(Ve.x0,nt.x0),y0:Math.min(Ve.y0,nt.y0),x1:Math.max(Ve.x1,nt.x1),y1:Math.max(Ve.y1,nt.y1)},rt=fe||ne.loose&&Math.min(v[0].width/(Me.x1-Me.x0),v[0].height/(Me.y1-Me.y0))<.85,We=ne.mesh.geometry;if(Ae.uBox2.value.set(0,0,0,0),Ae.tS.value=Ae.tS2.value=v[0].texture,!rt)j(ne.scene,K,Me,v[0],Ae.uBox.value,Ae.uSkFit.value);else{let I=nt.w<Ve.w;ne.parts.forEach((A,Q)=>{let me=I===(Q===1);We.setDrawRange(A.from,A.count),j(ne.scene,K,Q?nt:Ve,v[Q],(me?Ae.uBox2:Ae.uBox).value,(me?Ae.uSkFit2:Ae.uSkFit).value),(me?Ae.tS2:Ae.tS).value=v[Q].texture}),We.setDrawRange(0,1/0)}let Ge=y?oe.filter(I=>I.alpha>.01).slice(0,L).map(I=>({q:I,b:k(I.balls,K,se)})).filter(({b:I})=>I.w>.5&&I.x1>I.x0&&I.y1>I.y0).sort((I,A)=>A.b.w-I.b.w):[];Ge.forEach(({q:I,b:A},Q)=>{j(I.scene,K,A,y,Ae.uBoxO.value[Q],Ae.uFitO.value[Q],Q*w,w),Ae.uO.value[Q].set(I.alpha,A.w)}),Ae.uNO.value.set(Ge.filter(({b:I})=>I.w>=Ve.w).length,Ge.length),Ae.uLens.value.set(se[10],se[14]),Ae.tO.value=y?.texture||v[0].texture,Ae.tT.value=G.texture,Ae.tD.value=x.depthTexture,Ae.tBl.value=(b||T).texture,Ae.uM.value.copy(Ue.uM.value),Ae.uOut.value.set(_,f),Ae.uShut.value=H>0&&!R?Math.min(1,te/H):0,Ae.uFr.value=P%1024,xe?Ae.uGhost.value.set(1-xe.x,1-xe.y,xe.z,0):Ae.uGhost.value.z=0,B(h,null),le&&i.render(le,K),F.copy(E),R=!1}};return X}var ci=yn?[[.45,.6],[.55,.6],[.65,.6],[.75,.62],[.87,.65],[1,.68],[1,.8]]:[[.5,.6],[.6,.6],[.75,.6],[1,.5],[1,.6],[1,.7],[1,.78],[1,.88],[1,1]],Hm=3,Vm=yn?3:6,rS=864e5,Gm=i=>ci[i][0]**2*(4.5+3.9*ci[i][1]**2);function Wm(i,e,t){let n=i.getContext(),s=n.getExtension("EXT_disjoint_timer_query_webgl2"),r=[],a=[],o=[],l=null,c=Vm,h=0,g=60,d=0,u=0,p=0,_=!1,f=!1,m=0,x=ci.length,S=0,M=0,T=0,b=y=>{M=y>c?360:0,c=y,g=40,d=u=m=0,a.length=0,e(...ci[y])},v=()=>{x=c,T=M>0?T+1:1,c>(p<13&&!_?Hm:0)?b(c-1):!_&&(p<13||yn)&&(_=!0,x=ci.length,S=T=0,b(Vm+1))};return{get info(){return{level:c,scale:ci[c],gpu:+d.toFixed(2),refresh:+p.toFixed(2),half:_,timer:!!s}},get now(){return ci[c]},measure(y){o.length=0,h=y},measuring(y){if(!h)return!1;if(o.push(y)<=h)return!0;let L=o.slice(1).sort((w,P)=>w-P)[h/3|0];return h=0,g=Math.max(g,20),L>45||Math.abs(L-p)<p*.15||(p=Math.max(4,L),_=yn&&L<13,x=ci.length,S=T=a.length=0,t?.()),!1},skip(){return _&&(f=!f)},begin(){s&&!l&&r.length<4&&(l=n.createQuery(),n.beginQuery(s.TIME_ELAPSED_EXT,l))},end(){l&&(n.endQuery(s.TIME_ELAPSED_EXT),r.push(l),l=null)},update(y,L){if(s)for(;r.length&&n.getQueryParameter(r[0],n.QUERY_RESULT_AVAILABLE);){let O=r.shift();if(!n.getParameter(s.GPU_DISJOINT_EXT)){let N=n.getQueryParameter(O,n.QUERY_RESULT)/1e6;d=u?d+(N-d)*.06:N,u++}n.deleteQuery(O)}if(_&&!f)return;if(g>0){g--;return}if(!p||y<3||y>120)return;let w=p*(_?2:1);a.push(y>w*1.45),a.length>300&&a.shift();let P=a.length,R=0,E=0;for(let O=0;O<P;O++)a[O]&&(E++,O>=P-60&&R++);if(m=R<2?m+1:0,M>0&&--M===0&&(S=T=0,x=ci.length),P>40&&R>7||P>=300&&E>5||M>0&&P>24&&R>3){v();return}if(c>=ci.length-1||m<90)return;let D=s&&u>20&&d*Gm(c+1)/Gm(c)<w*.7,F=L&&m>150&&S<5||m>360&&S<9;(D||F)&&(c+1<x||m>1500*Math.min(4,T))&&(D||S++,b(c+1))},get state(){return{level:c,half:_,hz:p?Math.round(1e3/p):0,at:Date.now()}},restore(y){return!p||!y||!(y.level>=0&&y.level<ci.length)||Math.abs(y.hz-1e3/p)>6||(_=p<13?!!y.half||yn:!!y.half&&yn&&Date.now()-y.at<rS,!_&&p<13&&y.level<Hm)?!1:(x=ci.length,S=T=0,b(y.level),M=360,!0)},pause(){a.length=0,g=Math.max(g,40),m=0}}}var pr=W,qm=()=>{let i=new sr;return i.setAttribute("position",new pt([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),i.setIndex([0,1,2,0,2,3]),i},aS=()=>new Mt().setAttribute("position",new pt([-1,-1,0,3,-1,0,-1,3,0],3)),tu={transparent:!0,depthWrite:!1,depthTest:!1,blending:$r,blendSrc:Zr,blendDst:or,side:Zt},oS=xt+`
attribute vec4 aB; uniform vec3 uRel, uBox, uFlow; uniform float uShut, uAsp, uCount; varying float vA, vS; varying vec2 vQ;
void main() {
  vec3 p = mod(aB.xyz * uBox + uFlow - uCam, uBox) - uBox * .5; p.z -= uBox.z * .36; p.y += 1.2;
  vec3 w0 = uCam + p; w0.xy += vec2(sin(uTime * 1.7 + aB.w * 40.), cos(uTime * 1.3 + aB.w * 23.)) * .12; vec3 w1 = w0 - uRel * uShut;
  vec4 a = projectionMatrix * viewMatrix * vec4(w0, 1.), b = projectionMatrix * viewMatrix * vec4(w1, 1.);
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), dir = B - A; float L = length(dir); dir = L > 1e-5 ? dir / L : vec2(1., 0.); vec2 nn = vec2(-dir.y, dir.x);
  float D = length(p), r = (.0036 + .0034 * aB.w) * 1.7 / max(D, 1.2) * 2.2; r = max(r, .0010); vec2 q = position.xy, o = (q.x > 0. ? B : A) + dir * q.x * r + nn * q.y * r; vQ = q; vS = L / r;
  vA = smoothstep(uBox.z * .8, uBox.z * .3, D) * smoothstep(1.4, 3.2, D) * (.35 + .65 * aB.w) * clamp(r * 2.4 / (L + r * 2.), .10, 1.);
  if (a.w < .3 || b.w < .3 || float(gl_InstanceID) > uCount) vA = 0.; gl_Position = vec4(vA > 0. ? o / vec2(uAsp, 1.) : vec2(9.), 0., 1.); }`,lS=`precision highp float; varying float vA, vS; varying vec2 vQ; uniform vec3 uSkyLow;
void main() { float a = vA * smoothstep(1., .15, abs(vQ.y)) * smoothstep(1., .55, abs(vQ.x)); gl_FragColor = vec4(mix(uSkyLow, vec3(1.), .72) * a, a); }`,cS=xt+`
attribute vec4 aP, aV, aS; uniform vec3 uCamV; uniform float uShut, uAsp; varying vec2 vQ; varying float vA, vK, vR, vH;
void main() {
  vQ = position.xy; vA = aV.w; vK = aS.x; vR = aS.y; vH = aS.z; float D = length(aP.xyz - uCam);
  vec4 a = projectionMatrix * viewMatrix * vec4(aP.xyz, 1.), b = projectionMatrix * viewMatrix * vec4(aP.xyz - (aV.xyz - uCamV) * uShut, 1.);
  if (vA <= 0. || a.w < .35 || b.w < .35) { gl_Position = vec4(9., 9., 0., 1.); return; }
  vec2 A = a.xy / a.w * vec2(uAsp, 1.), B = b.xy / b.w * vec2(uAsp, 1.), m = (A + B) * .5, d = B - A; float L = length(d); d = L > 1e-5 ? d / L : vec2(1., 0.);
  float r = aP.w * projectionMatrix[1][1] / a.w; vA *= smoothstep(.5, 1.7, D) * r / (r + L * mix(.35, .8, vK));
  vec2 o = m + d * position.x * (r + L * .5) + vec2(-d.y, d.x) * position.y * r; gl_Position = vec4(o / vec2(uAsp, 1.), 0., 1.); }`,uS=xt+`
varying vec2 vQ; varying float vA, vK, vR, vH; uniform vec3 uCol;
void main() {
  float r = dot(vQ, vQ); if (r > 1.) discard; float a;
  if (vK > .5) a = smoothstep(1., .35, r);
  else { float c = cos(vR * 6.28), s = sin(vR * 6.28); vec2 q = mat2(c, -s, s, c) * vQ; float n = N2(q * .11 + vR).r * .55 + N2(q * .27 + vR * 1.7).g * .30 + N2(q * .7 + vR * 2.3).b * .15; a = (1. - r) * (1. - r) * smoothstep(.22, .72, n + (1. - r) * .22); }
  a *= vA; vec3 col = uCol * mix(.90, 1.06, smoothstep(-.7, .8, vQ.y * .5 + vH)); gl_FragColor = vec4(min(col, 1.) * a, a); }`,hS="varying vec2 vU; void main() { vU = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }",dS=xt+`
varying vec2 vU; uniform float uK, uAsp; uniform vec3 uCol;
void main() {
  vec2 p = vec2(vU.x * uAsp, vU.y); p.y += .06 * sin(p.x * 2.1 + uTime * 3.);
  float n = N2(vec2(p.x * .11 - uTime * .62, p.y * .24 + uTime * .05)).r * .5 + N2(vec2(p.x * .27 - uTime * 1.25, p.y * .62 - uTime * .07)).g * .32 + N2(vec2(p.x * .6 - uTime * 2.3, p.y * 1.7)).b * .18;
  // it comes in from the left, thicker near the ground, and leaves to the right
  float side = uK < 0. ? 1. - vU.x : vU.x, k = abs(uK), a = smoothstep(0., .62, k * 2.2 - side * .62 - vU.y * .22 - n * 1.05); a = mix(a, 1., smoothstep(.88, 1., k));
  float st = N2(vec2(p.x * .33 - uTime * 2.9, p.y * 2.3 + n * .2)).g; vec3 c = mix(uCol, vec3(.95), .4) * mix(vec3(.84, .87, .91), vec3(1.03), sat(n * .9 + st * .55 - .12)); gl_FragColor = vec4(min(c, 1.) * a, a); }`,fS=xt+"attribute vec2 aE; varying vec2 vE; varying vec3 vW; void main() { vE = aE; vW = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }",pS=xt+`varying vec2 vE; varying vec3 vW;
void main() { float x = abs(vE.x), n = N2(vW.xz * vec2(1.9, 1.7)).b, m = N2(vW.xz * .43 + .3).g, deep = smoothstep(.75, .25, x + (n - .5) * .5) * smoothstep(.15, .65, m + n * .4), rim = smoothstep(.55, .80, x) * smoothstep(1., .85, x) * n * .55; float a = vE.y * max(deep * .52, rim);
  
#ifdef LIT
  gl_FragColor = vec4(mix((uSkyC + uSunC * uSun.y * uSunK) * 1.12, uSkyC * .85, step(rim, deep)) * a, a);
#else
  gl_FragColor = vec4(OUT(mix(uNearSnow * 1.12, uNearSnow * vec3(.66, .73, .82), step(rim, deep))) * a, a);
#endif
}`,nu=4,sa=80,mS=.07;function Xm(i,e){let t=new Nn,n=2600,s=qm();s.setAttribute("aB",new Ni(new Float32Array(n*4).map(()=>Math.random()),4)),s.instanceCount=n;let r=new ut({vertexShader:oS,fragmentShader:lS,uniforms:{...e,uRel:{value:new pr},uFlow:{value:new pr},uBox:{value:new pr(26,11,30)},uShut:{value:1/60},uAsp:{value:1},uCount:{value:300}},...tu}),a=new mt(s,r);a.frustumCulled=!1,a.renderOrder=2,t.add(a);let o=900,l=qm(),c=D=>{let F=new Ni(new Float32Array(o*4),4);return F.setUsage(co),l.setAttribute(D,F),F},h=c("aP"),g=c("aV"),d=c("aS");l.instanceCount=0;let u=new ut({vertexShader:cS,fragmentShader:uS,uniforms:{...e,uCamV:{value:new pr},uShut:{value:1/90},uAsp:{value:1},uCol:{value:new pr}},...tu}),p=new mt(l,u);p.frustumCulled=!1,p.renderOrder=1,t.add(p);let _=new ut({vertexShader:hS,fragmentShader:dS,uniforms:{...e,uK:{value:0},uAsp:{value:1},uCol:u.uniforms.uCol},...tu}),f=new mt(aS(),_);f.frustumCulled=!1,f.renderOrder=3,f.visible=!1,t.add(f);let m=Array.from({length:o},()=>({x:new pr,v:new pr,l:0,m:1,r:.1,g:1,a:0,k:0,q:0,h:0})),x=0;function S(D,F,O,N){let B=N.path(O.s).th+O.phi,k=Math.sin(B),j=Math.cos(B),U=Math.min(1,Math.abs(O.slip)*2.2+O.brake*.9+O.deep*.7+F*.3);for(let X=0;X<D*2;X++){let K=m[x=(x+1)%o],H=Math.random()<.34,te=Math.random()<.4?.36:-.38,q=Math.random()<.5?-.1:.1;N.at(O.s,O.d,.02,K.x),K.x.x+=k*te+j*q,K.x.z+=-j*te+k*q;let ne=(Math.sign(q)*(.5+Math.random()*1.1)-O.slip*6.5)*(.5+U)+(Math.random()-.5)*F*2.4,oe=O.v*(.3+Math.random()*.42),le=(.35+Math.random()*(H?2.2:1.3))*(.5+U*.9);K.v.set(k*oe+j*ne,le,-j*oe+k*ne),K.k=H?1:0,K.q=Math.random(),K.h=Math.random()-.3,K.m=K.l=H?.3+Math.random()*.35:.45+Math.random()*.75+F*.1,K.r=H?.003+Math.random()*Math.random()*.011:.05+Math.random()*.09,K.g=H?0:.22+U*.55,K.a=H?.95:(.13+Math.random()*.2)*(.45+.75*U)*(F?.62:1)}}function M(D,F,O,N,B){if(!F.length)return;let k=Math.hypot(O.x,O.z);for(let j=0;j<D;j++){let U=m[x=(x+1)%o],X=F[Math.floor(Math.random()*F.length)],K=Math.random()<.6,H=Math.random()*6.283,te=(.3+Math.random())*(.5+k*.07+N*1.3),q=.25+Math.random()*.5;U.x.set(X.x+(Math.random()-.5)*.3,X.y+.03,X.z+(Math.random()-.5)*.3),U.v.set(O.x*q+Math.cos(H)*te,(.4+Math.random()*(K?2:1.2))*(.45+k*.045+N*.8),O.z*q+Math.sin(H)*te),U.k=K?1:0,U.q=Math.random(),U.h=Math.random()-.3,U.m=U.l=K?.3+Math.random()*.45:.5+Math.random()*.8+N*.25,U.r=K?.003+Math.random()*Math.random()*.014:.06+Math.random()*.12,U.g=K?0:.28+N*.3+k*.015,U.a=K?.95:(.07+Math.random()*.15)*(.45+.6*B)}}function T(D,F){f.visible=D>.004,_.uniforms.uK.value=F?D:-D}function b(D,F,O,N,B){let k=F.aspect;r.uniforms.uAsp.value=u.uniforms.uAsp.value=_.uniforms.uAsp.value=k,r.uniforms.uCount.value=Math.min(n,B),D>0&&r.uniforms.uFlow.value.addScaledVector(N,D),r.uniforms.uRel.value.copy(N).sub(O),u.uniforms.uCamV.value.copy(O),u.uniforms.uCol.value.copy(e.uNearSnow.value).multiplyScalar(1.15);let j=0;for(let U of m){if(U.l<=0||(U.l-=D,U.l<=0))continue;let X=1-U.l/U.m;if(U.k)U.v.y-=9.8*D,U.v.multiplyScalar(1-.9*D);else{let K=Math.min(1,3.4*D);U.v.x+=(N.x*.35-U.v.x)*K,U.v.z-=U.v.z*K*.8,U.v.y+=(.1-U.v.y)*K*.7}U.x.addScaledVector(U.v,D),h.array.set([U.x.x,U.x.y,U.x.z,U.r+U.g*Math.sqrt(X)],j*4),g.array.set([U.v.x,U.v.y,U.v.z,U.a*(U.k?1-X*X:(1-X)*(1-X)*Math.min(1,X*14))],j*4),d.array.set([U.k,U.q,U.h,0],j*4),j++}l.instanceCount=j,p.visible=j>0,h.needsUpdate=g.needsUpdate=d.needsUpdate=!0}let v=new Mt,y=new Rt(new Float32Array(nu*sa*6),3),L=new Rt(new Float32Array(nu*sa*4),2),w=[];y.setUsage(co),L.setUsage(co);for(let D=0;D<nu;D++)for(let F=0;F<sa-1;F++){let O=(D*sa+F)*2;w.push(O,O+1,O+2,O+1,O+3,O+2)}v.setAttribute("position",y),v.setAttribute("aE",L),v.setIndex(w);let P=new mt(v,new ut({vertexShader:fS,fragmentShader:pS,uniforms:e,...tu}));P.frustumCulled=!1,P.renderOrder=4.3;let R=Array.from({length:nu},()=>[]);function E(D,F){let O=0;D.forEach((N,B)=>{let k=R[B],j=k[1];(!j||Math.hypot(N.x-j.x,N.z-j.z)>mS)&&(j&&Math.hypot(N.x-j.x,N.z-j.z)>2.5&&(k.length=0),k.unshift({x:N.x,y:N.y,z:N.z,a:0}),k.length>sa&&k.pop()),k[0].x=N.x,k[0].y=N.y,k[0].z=N.z,k[0].a=F[B];for(let U=0;U<sa;U++,O++){let X=k[Math.min(U,k.length-1)],K=k[Math.min(U+1,k.length-1)],H=k[Math.max(0,Math.min(U,k.length-1)-1)],te=H.x-K.x,q=H.z-K.z,ne=Math.hypot(te,q)||1,oe=.03;te*=oe/ne,q*=oe/ne;let le=U<k.length?X.a*Math.min(1,(k.length-1-U)/12):0;y.array.set([X.x-q,X.y+.012,X.z+te,X.x+q,X.y+.012,X.z-te],O*6),L.array.set([-1,le,1,le],O*4)}}),y.needsUpdate=L.needsUpdate=!0}return{overlay:t,tracks:P,roll:E,emit:S,scrape:M,veil:T,update:b,clear(){for(let D of m)D.l=0;for(let D of R)D.length=0}}}var Jt=(i,e,t)=>new W(i,e,t),ui=Math.PI/180;var fd=(i,e,t)=>(t=Math.min(Math.max((t-i)/(e-i),0),1),t*t*(3-2*t)),pd=(i,e=0,t=0)=>new ht().setFromEuler(new hn(e*ui,i*ui,t*ui,"YXZ")),hd=(i,e=0,t=0)=>new ht().setFromAxisAngle(Jt(0,0,1),-t*ui).multiply(pd(i,e,0)),Lt=21.8,iu=(i,e,t,n)=>{let s=Math.cos(i*ui),r=Math.sin(i*ui);return[e*s-t*r,Lt,e*r+t*s,n-i,0]},Ym={ride:{hip:[-9,74,0],P:[104,12,0],C:[128,24,0],H:[168,4,0],fL:[-3,Lt,-25,128,0],fR:[-5,Lt,23,96,0],k:[-34,24],hL:[2,-30,-50],hR:[16,-30,46],e:[5,-10],c:.35},cross:{hip:[-5,80,-1],P:[112,10,0],C:[146,16,0],H:[174,4,0],fL:[-3,Lt,-25,127,0],fR:[-5,Lt,23,96,0],k:[-32,24],hL:[-44,-4,-26],hR:[46,-10,16],e:[-6,-14],c:.3},stand:{hip:[-1,86,4],P:[158,4,0],C:[168,8,0],H:[180,2,0],fL:[-3,Lt,-20,160,0],fR:[22,10.2,14,160,0],k:[-17,-5],hL:[-27,-44,-8],hR:[27,-45,-4],e:[18,-30],c:.45},tuck:{hip:[-3,62,16],P:[158,62,0],C:[170,84,0],H:[180,34,0],fL:[-1,Lt,-20,150,0],fR:[1,Lt+6,14,158,34],k:[-15,-6],hL:[-8,5,38],hR:[9,8,40],e:[83,-85],c:.5},carveR:{hip:[37,76,-1],P:[112,8,29],C:[150,12,35],H:[163,3,14],fL:[-3,Lt,-25,126,0],fR:[-5,Lt,23,96,0],k:[-23,33],hL:[-44,53,-6],hR:[33,-51,-4],e:[-30,-30],c:.25},carveL:{hip:[-42,57,4],P:[120,26,-24],C:[158,28,-34],H:[192,6,-10],fL:[-3,Lt,-25,126,0],fR:[-5,Lt,23,96,0],k:[-41,23],hL:[-36,-38,-8],hR:[52,8,-14],e:[0,-10],c:.25},lowR:{hip:[35,45,3],P:[118,14,34],C:[164,36,45],H:[160,-2,12],fL:[-3,Lt,-26,124,0],fR:[-5,Lt,24,94,0],k:[-45,-32],hL:[-50,24,-4],hR:[93,6,1,"w"],e:[-30,-46],c:.1,gR:[.55,0,.8]},lowL:{hip:[-52,35,10],P:[126,32,-36],C:[168,36,-48],H:[196,2,-10],fL:[-3,Lt,-26,124,0],fR:[-5,Lt,24,94,0],k:[-18,40],hL:[-92,6,-2,"w"],hR:[54,20,-10],e:[-10,0],c:.1,gL:[-.5,0,.85]},driftR:{hip:[39,45,3],P:[112,14,34],C:[166,36,45],H:[170,-2,12],fL:iu(38,-3,-26,126),fR:iu(38,-5,24,96),k:[-45,-20],hL:[-48,28,-8],hR:[97,6,2,"w"],e:[-30,-46],c:.1,board:[38,0],gR:[.45,0,.9]},driftL:{hip:[-52,36,8],P:[134,32,-35],C:[172,36,-48],H:[190,2,-10],fL:iu(-38,-3,-26,126),fR:iu(-38,-5,24,96),k:[-18,40],hL:[-93,6,0,"w"],hR:[54,20,-12],e:[-10,0],c:.1,board:[-38,0],gL:[-.4,0,.9]},slide:{hip:[-40,37,14],P:[148,34,-30],C:[174,42,-50],H:[184,2,-8],fL:[27,Lt,-8,168,0],fR:[-18,Lt,4,176,0],k:[33,-45],hL:[-88,6,6,"w"],hR:[56,14,-14],e:[18,-30],c:.08,board:[62,6],gL:[-.35,0,.9]},push0:{hip:[1,78,-6],P:[172,20,2],C:[176,26,0],H:[180,6,0],fL:[-2,Lt,-20,172,0],fR:[21,12,-30,176,-8],k:[-8,1],hL:[-26,-34,-26],hR:[30,-34,16],e:[17,-40],c:.5},push1:{hip:[3,74,-4],P:[174,24,3],C:[174,28,0],H:[180,6,0],fL:[-2,Lt,-20,172,0],fR:[22,10.2,6,176,4],k:[-7,6],hL:[-28,-38,-8],hR:[30,-38,-8],e:[20,-30],c:.5},push2:{hip:[1,75,-8],P:[178,32,2],C:[170,36,0],H:[180,8,0],fL:[-2,Lt,-20,172,0],fR:[21,20,52,176,48],k:[-1,15],hL:[-28,-30,20],hR:[26,-30,-30],e:[32,-21],c:.5},push3:{hip:[0,77,-8],P:[178,28,0],C:[173,32,0],H:[180,8,0],fL:[-2,Lt,-20,172,0],fR:[19,38,40,176,62],k:[-2,27],hL:[-28,-34,4],hR:[27,-34,-16],e:[23,-26],c:.5},half:{hip:[-6,68,8],P:[132,36,0],C:[150,54,0],H:[176,18,0],fL:[-2,Lt,-22,140,0],fR:[-2,Lt+2.4,19,126,13],k:[-24,12],hL:[-36,-24,24],hR:[36,-22,30],e:[42,-48],c:.42},halfR:{hip:[18,69,7],P:[128,32,18],C:[152,46,24],H:[168,14,9],fL:[-2,Lt,-22,140,0],fR:[-2,Lt+2.4,19,126,13],k:[-26,14],hL:[-56,12,10],hR:[36,-42,16],e:[6,-30],c:.36},halfL:{hip:[-26,64,8],P:[138,38,-16],C:[160,50,-20],H:[188,14,-8],fL:[-2,Lt,-22,140,0],fR:[-2,Lt+2.4,19,126,13],k:[-30,12],hL:[-42,-38,10],hR:[56,-2,4],e:[20,-14],c:.36},tuckR:{hip:[19,58,15],P:[150,60,16],C:[162,80,22],H:[172,34,9],fL:[-1,Lt,-20,150,0],fR:[1,Lt+6,14,158,34],k:[-17,-8],hL:[-6,8,38],hR:[10,6,40],e:[94,-78],c:.5},tuckL:{hip:[-26,58,15],P:[168,60,-16],C:[186,80,-20],H:[190,34,-9],fL:[-1,Lt,-20,150,0],fR:[1,Lt+6,14,158,34],k:[-20,-12],hL:[-12,4,38],hR:[5,11,40],e:[77,-96],c:.5}},Si=Object.keys(Ym);var mr=Si.map(i=>{let e=Ym[i],t=e.board||[0,0];return{hip:Jt(...e.hip),P:hd(...e.P),C:hd(...e.C),H:hd(...e.H),fL:Jt(...e.fL),fR:Jt(...e.fR),qL:pd(e.fL[3],e.fL[4]),qR:pd(e.fR[3],e.fR[4]),k:e.k,e:e.e,r:e.r||[0,0],hL:Jt(...e.hL),hR:Jt(...e.hR),gL:e.gL&&Jt(...e.gL).normalize(),gR:e.gR&&Jt(...e.gR).normalize(),wL:e.hL[3]==="w"?1:0,wR:e.hR[3]==="w"?1:0,c:e.c,by:t[0],br:t[1],on:[e.fL,e.fR].map(n=>n[1]>=Lt-1&&n[1]<=Lt+7?1:0)}});function dd(i,e){let t=i.clone().normalize(),n=e.clone().addScaledVector(t,-e.dot(t)).normalize(),s=new W().crossVectors(n,t);return new Ze().makeBasis(t,s,n)}function $m(i){let e=i.map(U=>Jt(U.w[12],U.w[13],U.w[14])),t=i.map(U=>U.p),n=Object.fromEntries(i.map((U,X)=>[U.n.replace("Bip01_",""),X])),s=i.length,r=i.map(()=>new ht),a=i.map(()=>Jt(0,0,0)),o=new Array(s).fill(!1),l=U=>n[U],c=new Ze,h=[];{let U=new Set,X=K=>{U.has(K)||(t[K]>=0&&X(t[K]),U.add(K),h.push(K))};for(let K=0;K<s;K++)X(K)}let g=U=>{let X=t[U];a[U].copy(e[U]).sub(e[X]).applyQuaternion(r[X]).add(a[X])},d=["L","R"].map((U,X)=>{let K=q=>e[l(U+"_Finger"+q)].clone(),H=K(2).sub(e[l(U+"_Hand")]).normalize(),te=K(4).sub(K(1)).normalize();return dd(H,te.cross(H).multiplyScalar(X?-1:1)).transpose()});function u(U,X,K,H,te,q,ne,oe){let le=l(U),xe=l(X),fe=l(K),Y=r[l(H)];g(le);let ee=e[xe].clone().sub(e[le]),V=e[fe].clone().sub(e[xe]),$=ee.length(),J=V.length(),ce=te.clone().sub(a[le]),se=Math.max(Math.min(oe||ce.length(),($+J)*.996),Math.abs($-J)+1);ce.normalize();let Se=($*$+se*se-J*J)/(2*$*se),we=$*Math.sqrt(Math.max(0,1-Se*Se)),ze=e[fe].clone().sub(e[le]).normalize(),Ue=q.clone().addScaledVector(ze,-q.dot(ze)).normalize().applyQuaternion(p.setFromUnitVectors(ze,f.copy(ce).applyQuaternion(_.copy(Y).invert()))).applyQuaternion(Y).applyAxisAngle(ce,ne*ui),Ae=Ue.clone().cross(ce),G=a[le].clone().addScaledVector(ce,Se*$).addScaledVector(Ue,we),yt=a[le].clone().addScaledVector(ce,se),Ve=(nt,Me,rt)=>{let We=Me.normalize();c.makeBasis(We,Ae,new W().crossVectors(We,Ae)).multiply(dd(rt,q).transpose()),r[nt].setFromRotationMatrix(c),o[nt]=!0};Ve(le,G.clone().sub(a[le]),ee),g(xe),Ve(xe,yt.sub(G),V),g(fe)}let p=new ht,_=new ht,f=Jt(0,0,0),m=Jt(0,0,0),x=[0,0],S=[0,0],M=[0,0],T=[0,0],b=Jt(0,6.5,0),v=new ht,y=new ht,L=Jt(0,0,1),w=Jt(0,-.25,-1),P=Jt(0,-1,0),R={by:0,br:0},E={hip:Jt(),hL:Jt(),hR:Jt(),fL:Jt(),fR:Jt(),P:new ht,C:new ht,H:new ht,qL:new ht,qR:new ht};function D(U,X,K=U){let H=0,te=0;for(let V of["hip","hL","hR","fL","fR"])E[V].set(0,0,0);x.fill(0),S.fill(0),M.fill(0),T.fill(0);let q=0,ne=0,oe=0,le=0,xe=0,fe=(V,$,J,ce)=>{ce===0?V.copy($):V.slerp($,J/(ce+J))};for(let V=0;V<mr.length;V++){let $=U[V],J=K[V],ce=mr[V];if($>1e-4){for(let se of["hip","fL","fR"])E[se].addScaledVector(ce[se],$);for(let se=0;se<2;se++)x[se]+=ce.k[se]*$,T[se]+=ce.on[se]*$;fe(E.P,ce.P,$,H),fe(E.qL,ce.qL,$,H),fe(E.qR,ce.qR,$,H),H+=$,le+=ce.by*$,xe+=ce.br*$}if(J>1e-4){for(let se=0;se<2;se++)S[se]+=ce.e[se]*J,M[se]+=ce.r[se]*J;fe(E.C,ce.C,J,te),fe(E.H,ce.H,J,te),te+=J,q+=ce.c*J,ne+=ce.wL*J,oe+=ce.wR*J}}if(o.fill(!1),R.by=le,R.br=xe,v.copy(E.H),X&&(E.hip.add(X.hip),E.P.premultiply(X.P),E.C.premultiply(X.C),E.H.premultiply(X.H),v.premultiply(X.C),X.deck)){let V=le*ui;for(let[$,J,ce]of[[E.fL,E.qL,0],[E.fR,E.qR,1]])p.setFromAxisAngle(f.set(Math.sin(V),0,-Math.cos(V)),X.deck*T[ce]*ui),$.sub(b).applyQuaternion(p).add(b),J.premultiply(p)}let Y=l("Pelvis");a[Y].copy(E.hip),r[Y].copy(E.P),o[Y]=!0,["Spine","Spine1","Spine2"].forEach((V,$)=>{let J=l(V);g(J),r[J].copy(E.P).slerp(E.C,[.3,.7,1][$]),o[J]=!0});{let V=l("Neck");g(V),r[V].copy(E.C).slerp(E.H,.5),o[V]=!0;let $=l("Head");g($),r[$].copy(E.H),o[$]=!0}u("L_Thigh","L_Calf","L_Foot","Pelvis",E.fL,L,x[0]),u("R_Thigh","R_Calf","R_Foot","Pelvis",E.fR,L,x[1]);for(let[V,$]of[["L_Foot",E.qL],["R_Foot",E.qR]]){let J=l(V);g(J),r[J].copy($),o[J]=!0}let ee=a[l("Spine2")];for(let V=0;V<mr.length;V++){let $=K[V];if($<1e-4)continue;let J=mr[V];for(let[ce,se,Se]of[[E.hL,J.hL,J.wL],[E.hR,J.hR,J.wR]])m.copy(se),Se||(X&&m.applyQuaternion(X.C),m.add(ee)),ce.addScaledVector(m,$)}for(let[V,$,J,ce,se]of[["L",E.hL,S[0],1,M[0]],["R",E.hR,S[1],-1,M[1]]]){let Se=l(V+"_UpperArm"),we=l(V+"_Clavicle"),ze=Ve=>{let nt=a[l("Spine2")].clone().add(e[Se].clone().sub(e[l("Spine2")]).applyQuaternion(E.C)),Me=Ve.clone().sub(nt).normalize(),rt=Jt(ce,0,0).applyQuaternion(E.C),We=new W().crossVectors(rt,Jt(0,1,0).applyQuaternion(E.C)).normalize();r[we].copy(E.C).premultiply(new ht().setFromAxisAngle(We,(Me.y*14+4)*ui)),g(Se)};a[we].copy(e[we]).sub(e[t[we]]).applyQuaternion(y.copy(E.C).slerp(v,.5)).add(a[t[we]]),o[we]=!0,ze($);let Ue=$.distanceTo(a[Se]);X&&ze($.add(ce>0?X.hL:X.hR)),u(V+"_UpperArm",V+"_Forearm",V+"_Hand",V+"_Clavicle",$,w,J,Ue);let Ae=l(V+"_Forearm"),G=l(V+"_Hand");g(G),r[G].copy(r[Ae]).multiply(p.setFromAxisAngle(f.copy(e[G]).sub(e[Ae]).normalize(),se*ui));let yt=0;f.set(0,0,0);for(let Ve=0;Ve<mr.length;Ve++){let nt=ce>0?mr[Ve].gL:mr[Ve].gR;!nt||K[Ve]<1e-4||(f.addScaledVector(nt,K[Ve]),yt+=K[Ve])}yt&&r[G].slerp(p.setFromRotationMatrix(c.multiplyMatrices(dd(f,P),d[ce>0?0:1])),fd(.35,1,yt)),o[G]=!0}return F(q),R.wl=ne,R.wr=oe,R}function F(U){for(let X of h){if(o[X]||t[X]<0)continue;g(X);let K=/^Bip01_([LR])_Finger(\d)(\d?)$/.exec(i[X].n);if(r[X].copy(r[t[X]]),K){let H=K[1]==="L",te=+K[2],q=K[3]===""?0:+K[3];if(te>0){let ne=e[l(K[1]+"_Finger"+te+"1")].clone().sub(e[l(K[1]+"_Finger"+te)]).normalize(),oe=e[l(K[1]+"_Finger4")].clone().sub(e[l(K[1]+"_Finger1")]).normalize(),le=oe.addScaledVector(ne,-oe.dot(ne)).normalize(),xe=(U*(q===0?62:q===1?78:48)+(te-2.5)*3*U)*ui*(H?1:-1);r[X].multiply(new ht().setFromAxisAngle(le,xe))}}}}function O(U,X,K){o.fill(!1);let H=(te,q)=>{let ne=l(te);te==="Pelvis"?a[ne].copy(U):g(ne),r[ne].copy(q),o[ne]=!0};H("Pelvis",X.Pelvis),["Spine","Spine1","Spine2"].forEach((te,q)=>H(te,p.copy(X.Pelvis).slerp(X.Spine2,[.3,.7,1][q]))),H("Neck",p.copy(X.Spine2).slerp(X.Head,.5)),H("Head",X.Head);for(let te of["L_","R_"]){H(te+"Clavicle",X.Spine2);for(let q of["UpperArm","Forearm","Hand","Thigh","Calf","Foot"])H(te+q,X[te+q])}F(K)}let N=Jt(1,1,1),B=new Ze,k=new Ze;return{solve:D,play:O,mats:U=>{for(let X=0;X<s;X++)B.makeTranslation(-e[X].x,-e[X].y,-e[X].z),k.compose(a[X],r[X],N).multiply(B),k.toArray(U,X*16);return U},X:a,Q:r,rest:e,id:n,par:t,N:s,out:R}}var ni=Object.fromEntries(Si.map((i,e)=>[i,e]));function Zm(i,e){e.fill(0);let t=1,n=i.brake;e[ni.slide]=t*n,t*=1-n;let s=i.push;if(s>0){let p=(i.ph%1+1)%1,_=[.05,.3,.56,.8,1.05],f=0,m=p<.05?p+1:p;for(;f<3&&m>=_[f+1];)f++;let x=fd(0,1,(m-_[f])/(_[f+1]-_[f]));e[ni["push"+f]]+=t*s*(1-x),e[ni["push"+(f+1)%4]]+=t*s*x,t*=1-s}e[ni.stand]=t*i.stand,t*=1-i.stand;let r=Math.min(1,Math.abs(i.lean)),a=i.lean>0?"R":"L",o=.6*r+.4*fd(0,1,r),l=i.tuck,c=1-Math.abs(2*l-1),h=Math.max(0,2*l-1),g=Math.max(0,1-2*l),d=i.deep||0,u=Math.min(1,Math.max(0,(i.drift||0)*(i.lean>0?1:-1)));return e[ni.ride]=t*g*(1-o)*(1-i.busy),e[ni.cross]=t*g*(1-o)*i.busy,e[ni.half]=t*c*(1-o),e[ni.tuck]=t*h*(1-o),e[ni["half"+a]]=t*c*o,e[ni["tuck"+a]]=t*h*o,e[ni["carve"+a]]=t*g*o*(1-d),e[ni["low"+a]]=t*g*o*d*(1-u),e[ni["drift"+a]]=t*g*o*d*u,e}var gS=.13,ra=20,su=32767,vS=1e4;function Km(i,e){let{cols:t,parts:n,list:s,shapes:r}=e,a={name:"",no:-1,hit:0,w:0,side:0,ahead:0,up:0,turn:Object.fromEntries(n.map(h=>[h,new ht])),board:{side:0,ahead:0,up:0,turn:new ht},shape:new Float32Array(r)},o=null;function l(h){let g=Math.abs(h.slip)>.3&&h.snow<.6,d=g?-h.fdir:h.fdir,u=(g?"H":"")+(d>0?"R":"L"),p=h.v+(Math.random()-.5)*3;return o=s[h.which]||s.filter(_=>_.kind===u).reduce((_,f)=>Math.abs(f.v-p)<Math.abs(_.v-p)?f:_),a.name=o.name,a.no=s.indexOf(o),a.hit=o.hit,c(0)}function c(h){let g=je(h*60,0,o.n-1.001),d=Math.floor(g),u=g-d,p=(o.row+d)*t,_=p+t,f=(S,M)=>(i[p+S]*(1-u)+i[_+S]*u)/M,m=(S,M)=>S.set(f(M,su),f(M+1,su),f(M+2,su),f(M+3,su)).normalize();a.w=ct(0,gS,h),a.side=f(0,ra*100),a.up=f(1,ra),a.ahead=f(2,ra*100);let x=3;for(let S of n)m(a.turn[S],x),x+=4;a.board.side=f(x,ra*100),a.board.up=f(x+1,ra),a.board.ahead=f(x+2,ra*100),m(a.board.turn,x+3),x+=7;for(let S=0;S<r;S++)a.shape[S]=f(x+S,vS);return a}return{begin:l,read:c,now:a}}var Jm=xt+`
attribute float aLap; varying vec3 vW,vP,vN; varying float vLap;
#ifdef IZ
attribute float aSv; varying float vSv;
#endif
void main(){ vP=position; vN=normal; vLap=aLap;
#ifdef IZ
 vSv=aSv;
#endif
 vec3 p=warpP(position); vW=p; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }`,jm=xt+xo+`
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
  vec3 snow=domeLight(nn,.82+.18*r1.b)*(.94+.12*big), rock=mix(vec3(.105,.11,.125),vec3(.15,.125,.10),smoothstep(.35,.7,big))*(.55+.9*r2.r)*domeLight(n,.8);   // grey basalt, and the ochre of old lava and withered grass
  vec3 c=mix(snow,rock,bare*.92);
  float glint=pow(max(dot(reflect(-V,nn),uSun),0.),70.); c+=uSunC*gSun*glint*.16*(1.-bare);                   // snow glints towards the sun: a narrow path under it
  gl_FragColor=vec4(atmos(c,vW,real),1.); }
#else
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
  gl_FragColor=vec4(OUT(col),1.); }
#endif
`,Qm=xt+"attribute vec2 aSD; uniform float uH; varying vec2 vSD; varying vec3 vW; varying float vE; void main(){ vSD=aSD; vec3 p=position; p.y+=uH; p=warpP(p); vW=p; vE=smoothstep(17.,9.,abs(aSD.y)); gl_Position=projectionMatrix*viewMatrix*vec4(p,1.); }",e0=xt+ta+`varying vec2 vSD; varying vec3 vW; varying float vE; uniform float uH; void main(){ float D=length(vW-uCam); float g=abs(dot(normalize(cross(dFdx(vW),dFdy(vW))),(vW-uCam)/D)); // seen edge-on a layer would show as a line
 float a=drift(vSD+vec2(uH*3.,uH*7.),uH)*uAtm.z*vE*exp(-uH*5.2)*.42*smoothstep(1.5,7.,D)*smoothstep(190.,90.,D)*smoothstep(.003,.030,g);
#ifdef LIT
 a*=.62;
#endif

#ifdef LIT
 float mu=dot((vW-uCam)/D,uSun), ph=.4816/pow(1.5184-1.44*mu,1.5); vec3 c=uSkyC*1.5+uSunC*uSunK*(.06+min(ph,5.)*.05); gl_FragColor=vec4(atmos(c,vW,D),a*1.25);
#else
 vec3 c=uNearSnow*1.12+.03; gl_FragColor=vec4(OUT(atmos(c,vW,D)),a);
#endif
 }`,md="precision highp isampler2DArray;"+xt+`
in float aMat; in vec4 aSI,aSW; uniform isampler2DArray tD,tF; uniform sampler2DArray tS; uniform sampler2D tB; uniform int uK[12]; uniform vec2 uWk[12]; uniform vec2 uFl; uniform int uNG,uFF; uniform float uDS; uniform vec4 uCa[12],uCb[12];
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
 P+=qr(q,d); n=qr(q,n);
 // tumbling, up and down change all the time: how open a point is comes with the shape and from where his limbs are now, what it sees there - sky, or the ground darkened by himself - follows from where it faces
 if(open>0.){ vec3 u=normalize(n),x=P*.01; float y=.5+.5*u.y;
  if(aMat<6.5) for(int i=0;i<11;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a,e=a+b*clamp(dot(x-a,b)/dot(b,b),0.,1.)-x; float l=dot(e,e); open*=max(.02,1.-1.2*max(0.,dot(e,u))*inversesqrt(l)*min(1.,uCa[i].w*uCa[i].w/l)); }
  sg+=min(open*1.5,1.)*vec2(y,(1.-y)*mix(.22,1.,smoothstep(0.,70.,P.y))); }
 vSG=max(sg,0.); vN=mat3(modelMatrix)*n; vec4 w=modelMatrix*vec4(P,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`,t0=xt+`in vec2 vUv; in vec3 vN,vW,vL; in vec2 vSG; flat in float vM; out vec4 oC; uniform sampler2D aA,aN,bA,bN; uniform vec3 uGc; uniform float uSnowy,uAir; uniform vec4 uTint;
void main(){
 // where two blended poses make cloth layers cross, the inner side and the covered parts step back a little, so no holes show
 float zv=1./gl_FragCoord.w, push=vM<2.5?(gl_FrontFacing?0.:.055)+(1.-smoothstep(.02,.20,vSG.x+vSG.y))*.022:0.; gl_FragDepth=gl_FragCoord.z+.12*(1./zv-1./(zv+push));
 vec3 n=normalize(vN); float bk=gl_FrontFacing?1.:-1.; n*=bk; bool A=vM<2.5; vec3 al=lin(A?texture(aA,vUv).rgb:texture(bA,vUv).rgb), nm=A?texture(aN,vUv).rgb:texture(bN,vUv).rgb; float ro=nm.b; al*=vM<1.5?vec3(1.0,.70,.70):(vM<2.5?vec3(1.32,1.34,1.38):(vM>3.5&&vM<4.5?vec3(1.35):(vM>5.5&&vM<6.5?vec3(1.15):vec3(1.)))); if(uTint.a>0.&&vM<1.5) al=mix(al,uTint.rgb*al.r,uTint.a); vec2 m=(nm.rg*2.-1.)*(A?1.15:1.); vec3 ng=n;
 vec3 dp1=dFdx(vW),dp2=dFdy(vW); vec2 du1=dFdx(vUv),du2=dFdy(vUv); vec3 p2=cross(dp2,n),p1=cross(n,dp1); vec3 T=p2*du1.x+p1*du2.x,B=p2*du1.y+p1*du2.y; float iv=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-20)); n=normalize(T*iv*m.x-B*iv*m.y+n*sqrt(max(.05,1.-dot(m,m))));
 vec3 V=normalize(uCam-vW); if(dot(n,V)<.02) n=normalize(n+V*(.02-dot(n,V)));
 float S=vSG.x,G=vSG.y; { float t=S+G, k=vM>5.5?min(1.6,1.25+.0*t):pow(t,.55)*1.02; S*=k; G*=k; if(vM>5.5){ S=S*1.2+.04; G=G*1.25+.07; } if(vM>8.5) G+=.05; } if(bk<0.){ bool leg=vM>1.5&&vM<2.5; S*=leg?.45:.30; G*=leg?.80:.45; } float occ=sat(1.-S-G);
 // light: overcast dome + snow bounce, both already traced per vertex for this pose; the normal map only redistributes it
 vec3 sky=lin(mix(uSkyLow,uSkyTop,.45)), gr=uGc;
#ifdef LIT
 sky=uSkyC*1.55;
#endif
 float up=n.y-ng.y; float s=S*max(.0,1.+up*1.05), g=G*max(.0,1.-up*.95); float key=pow(sat(dot(n,normalize(uSun+vec3(-.55,-.15,.25)))*.66+.34),2.);
#ifdef LIT
 // the sun stands low ahead: it catches only what leans towards it - the rims of the figure - and shines through the edge of the cloth
 float nl=max(dot(n,uSun),0.), rim=pow(1.-sat(dot(ng,V)),3.)*sat(dot(-V,uSun)*.5+.6); vec3 sunL=uSunC*uSunK*(nl*.52+rim*.20)*smoothstep(.0,.32,S+.12);
 vec3 L=sky*s*.92+gr*g*.72+sunL;
#else
 vec3 L=sky*s*.92+gr*g*.66+lin(uLit)*key*.74*smoothstep(.02,.50,S);
#endif
 vec3 bounce=mix(sky,gr,.5)*occ*.55; vec3 c=al*(L+bounce*(al*1.6+.05));
 // reflections: glossy shell fabric, wheels, trucks; soft fuzz on wool and denim
 float metal=(vM>7.5&&vM<8.5)?1.:0.; float nv=mix(sat(dot(ng,V)),sat(dot(n,V)),vM<2.5?.15:.6); vec3 r=reflect(-V,n); float rs=mix(.18,.75,ro); vec3 env=mix(gr*.62,sky*.95,smoothstep(-rs,rs,r.y+.05)); 
#ifdef LIT
 env+=uSunC*uSunK*pow(sat(dot(r,uSun)),mix(40.,5.,ro))*.5;
#else
 env+=lin(uLit)*pow(sat(dot(r,uSun)),mix(26.,3.,ro))*.35;
#endif
 float F=.035+.7*pow(1.-nv,5.)*(1.-ro*.85)*.8; float so=sat((S+G)*1.35-.12); so*=so*(1.-.75*smoothstep(.18,.55,length(m))); c+=env*so*mix(vec3(F*(1.25-ro*.75)*(vM<1.5?1.55:1.)),al*1.35,metal); c*=1.-metal*.45;
 float fz=(vM<2.5&&vM>1.5)?.10:((vM>3.5&&vM<5.5)?.12:.03); c+=mix(gr,sky,.5)*(al*.6+.02)*pow(1.-nv,2.5)*fz*4.*(S+G);
 // a few flakes that settled on hood, shoulders and cap
 float up2=smoothstep(.70,.98,ng.y)*smoothstep(.34,.52,S); vec3 q=vL*.55; float f1=N2(q.xz*.021+q.y*.013).b, f2=N2(q.xz*.36+q.yx*.29).g, f3=N2(q.zx*.93+q.yz*.61).r; float sn=smoothstep(.60,.86,f1*.34+f2*.36+f3*.36+uSnowy*.08)*up2*uSnowy*step(vM,4.5)*step(.5,abs(vM-3.)); c=mix(c,(sky*S*1.2+gr*G)*.80,sn*.55);
 if(uAir>0.) c=FIN(c,vW,length(vW-uCam));   // anybody but the one the camera follows stands in the haze like the land around him
 oC=vec4(max(c,0.),1.); }`,n0=xt+"uniform float uHalf; out vec2 vP; void main(){ vP=position.xz*uHalf; vec4 w=modelMatrix*vec4(position,1.); gl_Position=projectionMatrix*viewMatrix*w; }",i0=`precision highp float; precision highp sampler2DArray; in vec2 vP; out vec4 oC; uniform sampler2DArray tG; uniform int uK[12],uFF; uniform vec2 uWk[12]; uniform vec4 uCa[12],uCb[12]; uniform float uHalf,uGR,uA;
float free(vec3 p){ float o=1.; for(int i=0;i<12;i++){ vec3 a=uCa[i].xyz,b=uCb[i].xyz-a; float r=uCa[i].w,h=clamp(dot(p-a,b)/dot(b,b),0.,1.); vec3 d=a+b*h-p; float l=length(d),k=clamp(1.-max(0.,d.y)*r*r/(l*l*l),0.,1.); o*=k*sqrt(k); } return o; }
void main(){ float g=0.,f=0.; vec2 u=vP/(2.*uGR)+.5; for(int i=0;i<12;i++){ if(uWk[i]==vec2(0.)) break; float w=(uWk[i].x+uWk[i].y)*.5; if(uK[i]<uFF) g+=texture(tG,vec3(u,float(uK[i]))).r*w; else f+=w; }
 if(f>0.) g+=f*free(vec3(vP.x,0.,vP.y)); float e=max(abs(vP.x),abs(vP.y))/uHalf, a=(1.-pow(clamp(g,0.,1.),.85))*smoothstep(1.,.72,e)*uA; oC=vec4(vec3(.0001,.0002,.0003)*a,a); }`,wo=xt+"varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Eo=xt+`varying vec3 vW; void main(){ float D=length(vW-uCam); float a=.45*exp(-D*uAtm.y*.09)*smoothstep(420.,120.,D); 
#ifdef LIT
#ifdef H3
 a*=.62*smoothstep(330.,60.,D);
#endif
 gl_FragColor=vec4(.10,.11,.13,min(1.,a*1.3));
#else
 gl_FragColor=vec4(OUT(vec3(.50,.56,.63)),a);
#endif
 }`,s0=xt+"varying vec2 vUv; varying vec3 vW; void main(){ vUv=uv; vec3 p=position; p.z+=sin(uTime*5.+uv.x*9.)*.07*(1.-abs(uv.x*2.-1.)); vec4 w=modelMatrix*vec4(p,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",r0=xt+`varying vec2 vUv; varying vec3 vW; uniform sampler2D uFl; void main(){ vec3 c=texture(uFl,vUv).rgb*(.86+.10*sin(uTime*5.+vUv.x*9.+.8)); 
#ifdef LIT
 gl_FragColor=vec4(atmos(lin(c)*(uSkyC*2.6+uSunC*uSunK*.30),vW,length(vW-uCam)),0.);   // the low sun shines through the cloth
#else
 gl_FragColor=vec4(OUT(atmos(c*mix(vec3(1.),uCloud*1.1,.4),vW,length(vW-uCam))),1.);
#endif
 }`;var zi=(i=0,e=0,t=0)=>new W(i,e,t),Hi=Math.PI/180,ru=12,yS={int8:Int8Array,uint8:Uint8Array,int16:Int16Array,uint16:Uint16Array,uint32:Uint32Array};async function _S(i){let e=new Uint8Array(await new Response(new Blob([await Bi("sk.gz")]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),t={},n=0;for(let[s,[r,a]]of Object.entries(i)){let o=yS[r],l=o.BYTES_PER_ELEMENT,c=a[0],h=a.slice(1).reduce((d,u)=>d*u,1),g=new o(c*h);for(let d=0;d<h;d++,n+=c*l){let u=n+c,p=u+c,_=p+c,f=0;if(l===1)for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+e[n+m]|0;else if(l===2)for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+(e[n+m]|e[u+m]<<8)|0;else for(let m=0,x=d;m<c;m++,x+=h)g[x]=f=f+(e[n+m]|e[u+m]<<8|e[p+m]<<16|e[_+m]<<24)|0}t[s]=g}return t}function gd(i,e,{order:t,from:n}){let s=t.length;for(let r of t){let[a,o=a]=n[r];if(a!==void 0)for(let l=0;l<i.length;l+=s*e)for(let c=0;c<e;c++)i[l+r*e+c]+=i[l+a*e+c]+i[l+o*e+c]>>1}}function MS(i,e){let t=new Float32Array(e*3);for(let n=0;n<e;n++){let s=i[n*2]/127,r=i[n*2+1]/127,a=1-Math.abs(s)-Math.abs(r);if(a<0){let l=(1-Math.abs(r))*(s>=0?1:-1),c=(1-Math.abs(s))*(r>=0?1:-1);s=l,r=c}let o=Math.hypot(s,r,a);t.set([s/o,r/o,a/o],n*3)}return t}function au(i,e,t,n,s){let r=new er(i,e,t,n);return Object.assign(r,{minFilter:Tt,magFilter:Tt,generateMipmaps:!1,unpackAlignment:1},s),r.needsUpdate=!0,r.onUpdate=()=>r.image.data=null,r}async function a0(i,e){let t=await cs("sk.json"),n=await _S(t.parts),s=t.n,r=t.ng,a=t.keys.length,o=a-t.falls.shapes;gd(n.d,3,t),gd(n.dn,2,t),gd(n.sg,2,t);let l=new Mt,c=(O,N,B,k)=>l.setAttribute(O,new Rt(N,B,k));c("position",Float32Array.from(n.pos,O=>O/150),3),c("normal",MS(n.nor,s),3),c("uv",n.uv,2,!0),c("aMat",Float32Array.from(n.mat),1),c("aSI",Float32Array.from(n.si),4),c("aSW",n.sw,4,!0),l.setIndex(new Rt(n.idx,1));let h=1024,g=Math.ceil(r/h),d=Math.ceil(s/h),u=new Int16Array(h*g*a*4),p=new Uint8Array(h*d*a*2),_=new Int8Array(h*g*4*4);for(let O=0;O<a;O++){for(let N=0,B=O*h*g*4;N<r;N++,B+=4){let k=N*a+O;u[B]=n.d[k*3],u[B+1]=n.d[k*3+1],u[B+2]=n.d[k*3+2],u[B+3]=n.dn[k*2]*2+128|n.dn[k*2+1]*2+128<<8}for(let N=0,B=O*h*d*2;N<s;N++,B+=2){let k=N*a+O;p[B]=n.sg[k*2]*5.1,p[B+1]=n.sg[k*2+1]*5.1}}for(let O=0;O<4;O++)for(let N=0;N<r;N++)for(let B=0;B<3;B++)_[(O*h*g+N)*4+B]=n.fl[N*12+O*3+B];let f=au(u,h,g,a,{format:cr,type:no,internalFormat:"RGBA16I"}),m=au(p,h,d,a,{format:Gn,type:En}),x=au(_,h,g,4,{format:cr,type:to,internalFormat:"RGBA8I"}),S=au(n.ga,t.gn,t.gn,o,{format:oi,type:En,minFilter:Ft,magFilter:Ft}),[M,T,b,v]=await Promise.all(["A_alb.jpg","A_nor.jpg","B_alb.jpg","B_nor.jpg"].map(O=>i(O))),y=O=>({value:O}),L=t.bones,w=y(o),P=[["Pelvis","Spine2",.17],["Spine2","Neck",.18],["Head","Head",.11],["L_UpperArm","L_Forearm",.075],["R_UpperArm","R_Forearm",.075],["L_Forearm","L_Hand",.065],["R_Forearm","R_Hand",.065],["L_Thigh","L_Calf",.1],["R_Thigh","R_Calf",.1],["L_Calf","L_Foot",.08],["R_Calf","R_Foot",.08]],R=Si.map(O=>t.keys.indexOf(O)),E=["tuck","tuckL","tuckR"].map(O=>Si.indexOf(O)),D=t.keys.flatMap((O,N)=>O.includes("+")?[[...O.split("+").map(B=>Si.indexOf(B)),N]]:[]);function F(O={}){let N=new Float32Array(L*4*4),B=new bn(N,L,4,Cn,an),k=y(new Int32Array(ru)),j=y(new Float32Array(ru*2)),U=y(new Ee),X=y(1),K=new ut({glslVersion:li,vertexShader:md,fragmentShader:t0,side:Zt,uniforms:{...e,tD:y(f),tS:y(m),tF:y(x),tB:y(B),uK:k,uWk:j,uFl:U,uFF:w,uNG:y(r),uDS:y(t.ds),aA:y(M),aN:y(T),bA:y(b),bN:y(v),uGc:y(zi(.3,.33,.38)),uSnowy:y(.5),uTint:y(new Ke(...O.tint||[0,0,0,0])),uAir:y(O.away?1:0)}}),H=new ut({glslVersion:li,vertexShader:md,fragmentShader:"precision highp float; out vec4 oC; void main() { oC = vec4(1.); }",side:Zt,uniforms:K.uniforms}),te=new mt(l,K),q=new mn;te.frustumCulled=!1,te.matrixAutoUpdate=q.matrixAutoUpdate=!1,q.add(te);let ne=new mt(new ss(2,2).rotateX(-Math.PI/2),new ut({glslVersion:li,vertexShader:n0,fragmentShader:i0,uniforms:{...e,tG:y(S),uK:k,uWk:j,uA:X},transparent:!0,depthWrite:!1,depthTest:!1,blending:$r,blendSrc:Zr,blendDst:or})),oe=y(Array.from({length:P.length+1},()=>new Ke)),le=y(Array.from({length:P.length+1},()=>new Ke)),xe=y(t.gr/100);Object.assign(K.uniforms,{uCa:oe,uCb:le}),Object.assign(ne.material.uniforms,{uCa:oe,uCb:le,uHalf:xe,uFF:w,uGR:y(t.gr/100)}),ne.matrixAutoUpdate=!1,ne.renderOrder=4.5,ne.frustumCulled=!1;let fe=$m(t.names.map((ae,ye)=>({n:ae,p:t.parent[ye],w:[1,0,0,0,0,1,0,0,0,0,1,0,...t.rest[ye],1]}))),Y=Km(n.fm,t.falls),ee=Object.fromEntries(t.falls.parts.map(ae=>[ae,new ht])),V=zi(),$=new Float32Array(Si.length),J=[new Float32Array(Si.length),new Float32Array(Si.length)],ce=[new Float32Array(a),new Float32Array(a)],se=!0,Se=0,we={hip:zi(),P:new ht,C:new ht,H:new ht,hL:zi(),hR:zi(),deck:0},ze=new hn(0,0,0,"YXZ"),Ue=new Ze,Ae=new Ze,G=new Ze,yt=new Ze,Ve=new Ze,nt=[new Ze,new Ze],Me=new ht,rt=zi(),We=zi(1,1,1),Ge=zi(),I=[["Pelvis",.36],["Spine2",.38],["Head",.38],["L_Hand",.26],["R_Hand",.26],["L_Forearm",.2],["R_Forearm",.2],["L_Calf",.22],["R_Calf",.22],["L_Foot",.28],["R_Foot",.28]].map(([ae,ye])=>[fe.id[ae],ye]),A=Array.from({length:I.length+4},()=>new Ke),Q=t.wheels.map(()=>zi()),me=(ae,ye,Oe,z)=>Math.sin(ae*ye+z)*.6+Math.sin(ae*Oe+z*1.7)*.4;function ve(ae,ye,Oe){let z=ye.elements;for(let he=0;he<3;he++)N.set([z[he],z[4+he],z[8+he],z[12+he]],(he*L+ae)*4);N.set([Oe.x,Oe.y,Oe.z,Oe.w],(3*L+ae)*4)}let Le=12,Ie=10;function pe(ae,ye,Oe){let z=Math.min(.05,Math.max(0,ye.t-Se)),he=se||ye.snap,ge=ye.t,be=ye.m,Ce=Math.min(1,ye.speed/17),Re=ye.fall,qe=1-(Re?Re.w:0);Se=ye.t;for(let ke=0;ke<2;ke++){let ot=J[ke];if(Zm({...ye,lean:ke?be.up:be.low,tuck:be.tuck,deep:be.deep,drift:be.drift,busy:be.busy},$),ye.force){$.fill(0);for(let[wt,Zn]of Object.entries(ye.force))$[Si.indexOf(wt)]=Zn}let Ht=0;for(let wt=0;wt<$.length;wt++)ot[wt]=he?$[wt]:ot[wt]+($[wt]-ot[wt])*Math.min(1,z*30),ot[wt]<.002&&(ot[wt]=0),Ht+=ot[wt];for(let wt=0;wt<ot.length;wt++)ot[wt]/=Ht}se=!1;let _e=ye.vib*(Math.sin(ge*58)*.22+Math.sin(ge*31+1)*.3+Math.sin(ge*11.3)*.5),dt=(be.up-be.low)*qe;we.hip.set(me(ge,1.7,3.9,0)*1.1*Ce,(me(ge,1.35,2.9,2)+_e+be.rise)*qe,me(ge,1.1,2.3,4)*1.2*Ce),we.P.setFromEuler(ze.set(me(ge,1.5,3.3,1)*1.2*Hi,0,me(ge,1.9,4.1,3)*1.4*Ce*Hi)),we.C.setFromEuler(ze.set((me(ge,1.4,3.1,5)*1.5+_e*.5)*Hi,(me(ge,.9,2.1,1)*2.2-dt*16)*Hi,me(ge,1.6,3.7,6)*1.8*Ce*Hi)),we.H.setFromEuler(ze.set(me(ge,.8,1.9,2)*1.6*Hi,(me(ge,.5,1.3,8)*3-be.look*20)*Hi*qe,0)),we.deck=be.deck*Le*qe;let $e=1-.8*E.reduce((ke,ot)=>ke+J[1][ot],0),De=be.arm*qe;we.hL.set(me(ge,2.1,4.7,1)*2.4+De,me(ge,1.8,5.1,2)*3*(.4+Ce)+_e+Math.abs(De)*.35,me(ge,1.3,3.8,3)*2.2).multiplyScalar($e),we.hR.set(me(ge,1.9,4.3,7)*2.4+De,me(ge,2.2,4.9,5)*3*(.4+Ce)+_e+Math.abs(De)*.35,me(ge,1.5,3.4,9)*2.2).multiplyScalar($e);let ft=qe>0?fe.solve(J[0],we,J[1]):fe.out;if(Re){if(V.set(0,Re.up,0),qe>0){V.lerp(fe.X[fe.id.Pelvis],qe);for(let ke in ee)ee[ke].copy(fe.Q[fe.id[ke]]).slerp(Re.turn[ke],Re.w)}fe.play(V,qe>0?ee:Re.turn,.25)}for(let ke=0;ke<fe.N;ke++)Ue.makeTranslation(-fe.rest[ke].x,-fe.rest[ke].y,-fe.rest[ke].z),Ae.compose(fe.X[ke],fe.Q[ke],We).multiply(Ue),ve(ke,Ae,fe.Q[ke]);let Qt=Ve.copy(ae).invert().multiply(Oe).multiply(Ue.makeRotationY(-ft.by*qe*Hi));Ue.makeTranslation(0,6.5,0).multiply(Ae.makeRotationZ(-(ft.br*qe+we.deck)*Hi)).multiply(G.makeTranslation(0,-6.5,0)),yt.multiplyMatrices(Qt,Ue),yt.decompose(rt,Me,Ge),ve(fe.N,yt,Me);for(let ke=0;ke<2;ke++){let ot=ke?37:-37;Ue.makeTranslation(0,0,ot).multiply(Ae.makeRotationY((ke?1:-1)*we.deck*Ie*Hi/Le)).multiply(G.makeTranslation(0,0,-ot)),nt[ke].multiplyMatrices(Qt,Ue),nt[ke].decompose(rt,Me,Ge),ve(fe.N+5+ke,nt[ke],Me)}t.wheels.forEach((ke,ot)=>{Ue.makeTranslation(ke[0],ke[1],ke[2]).multiply(Ae.makeRotationX(ye.roll)).multiply(G.makeTranslation(-ke[0],-ke[1],-ke[2])),Ae.multiplyMatrices(nt[ke[2]>0?1:0],Ue),Ae.decompose(rt,Me,Ge),ve(fe.N+1+ot,Ae,Me)}),B.needsUpdate=!0;for(let ke=0;ke<2;ke++){let ot=J[ke],Ht=ce[ke];Ht.fill(0);for(let wt=0;wt<ot.length;wt++)Ht[R[wt]]+=ot[wt];for(let[wt,Zn,Ei]of D){let Ws=4*ot[wt]*ot[Zn];Ws&&(Ht[Ei]+=Ws,Ht[R[wt]]-=Ws/2,Ht[R[Zn]]-=Ws/2)}if(Re){for(let wt=0;wt<o;wt++)Ht[wt]*=qe;Re.shape.forEach((wt,Zn)=>Ht[o+Zn]=wt*Re.w)}}let On=ke=>Math.abs(ce[0][ke])+Math.abs(ce[1][ke]),ma=Array.from(ce[0],(ke,ot)=>ot).filter(ke=>On(ke)>.006).sort((ke,ot)=>On(ot)-On(ke)).slice(0,ru),ga=[0,1].map(ke=>ma.reduce((ot,Ht)=>ot+ce[ke][Ht],0));for(let ke=0;ke<ru;ke++){let ot=ma[ke];k.value[ke]=ot??0;for(let Ht=0;Ht<2;Ht++)j.value[ke*2+Ht]=ot===void 0?0:ce[Ht][ot]/ga[Ht]}let Uo=(.1+.62*Ce*Ce)*qe+(ye.gust||0)*.3,va=.45*me(ge,6.1,9.7,2);if(U.value.set(Uo*(me(ge,23,37,0)*.6+va),Uo*(me(ge,27,33,3)*.6-va)),q.matrix.copy(ae),q.matrixWorldNeedsUpdate=!0,I.forEach(([ke,ot],Ht)=>{rt.copy(fe.X[ke]).applyMatrix4(ae),A[Ht].set(rt.x,rt.y,rt.z,ot)}),xe.value=Re?2.4:t.gr/100,Re){P.forEach(([ke,ot,Ht],wt)=>{let Zn=fe.X[fe.id[ke]],Ei=fe.X[fe.id[ot]];oe.value[wt].set(Zn.x/100,Zn.y/100,Zn.z/100,Ht),le.value[wt].set(Ei.x/100,Ei.y/100+.001,Ei.z/100,Ht)});for(let[ke,ot]of[[oe,44],[le,-44]])rt.set(0,10.8,ot).applyMatrix4(Ve).multiplyScalar(.01),ke.value[P.length].set(rt.x,rt.y,rt.z,.1)}Ue.copy(ae).multiply(Ve),t.wheels.forEach((ke,ot)=>Q[ot].set(ke[0],0,ke[2]).applyMatrix4(Ue));for(let ke=0;ke<4;ke++)rt.set(ke&1?14:-14,8,ke&2?52:-52).applyMatrix4(Ue),A[I.length+ke].set(rt.x,rt.y,rt.z,.16)}return{group:q,mesh:te,shadow:ne,update:pe,falls:Y,parts:[{balls:A.slice(0,I.length),from:0,count:t.ni},{balls:A.slice(I.length),from:t.ni,count:t.nt*3-t.ni}],half:()=>xe.value,touching:()=>oe.value.slice(0,P.length).flatMap((ae,ye)=>[ae,le.value[ye]].filter(Oe=>Oe.y-Oe.w<.09).map(Oe=>zi(Oe.x*100,0,Oe.z*100).applyMatrix4(q.matrix))),wheels:Q,depthMat:H,weights:()=>Object.fromEntries(Si.map((ae,ye)=>[ae,+J[0][ye].toFixed(2),+J[1][ye].toFixed(2)]).filter(ae=>ae[1]||ae[2]).map(ae=>[ae[0],[ae[1],ae[2]]])),meta:t,another:F,dark:X}}return F()}var SS=.61,Vi=()=>({x:0,v:0});function ds(i,e,t,n,s){return i.v+=((e-i.x)*t*t-2*n*t*i.v)*s,i.x+=i.v*s,i.x}function o0(){let i=Vi(),e=Vi(),t=Vi(),n=Vi(),s=Vi(),r=Vi(),a=Vi(),o=Vi(),l=Vi(),c=Vi(),h=[i,e,t,n,s,r,a,o,l,c],g=0,d=0,u=0,p={look:0,up:0,low:0,deck:0,rise:0,arm:0,tuck:0,deep:0,drift:0,busy:0};function _(f,m,x,S){if(!(S>0))return p;let M=f.fall>0,T=je((f.psi-g)/Math.max(S,1e-4)+x*f.v,-2,2);g=f.psi,d+=(Math.atan(f.v*T/9.81)/SS-d)*Math.min(1,S*15),u=Math.abs(f.steer)>.7?u+S:0;let b=Math.max(1,Math.ceil(S*120)),v=S/b,y=Math.abs(f.slip),L=M?0:je(f.steer*.6*je(f.v/9,.2,1)+d*.58+je(f.slip*1.7,-.75,.75),-1.25,1.25)*(1-.6*f.brake),w=M?0:Math.max(ct(.5,1,u)*ct(9,13,f.v),ct(.1,.26,y)*ct(4,8,f.v))*(1-f.brake),P=M?0:ct(.08,.26,y)*ct(.3,.7,f.snow)*ct(4,8,f.v)*(1-f.brake),R=Math.max(ct(.45,.9,Math.abs(L)),w);for(let E=0;E<b;E++){let D=Math.abs(L)<Math.abs(t.x)&&L*t.x>=0?.74:1,F=t.v;ds(i,je(m*.75+L*.45,-1,1),15,1,v),ds(e,je(L+m*.1,-1.25,1.25),13.5*D,.82,v),ds(t,L,10.5*D,.8,v),ds(n,je(t.x*.6+d*.55,-1,1),15,.9,v),ds(s,5.5*je(Math.abs(t.v)/4.5,0,1)*(1-Math.min(1,Math.abs(t.x)))**2-4.5*Math.min(1,Math.abs(d)),13,.8,v),r.v+=(je((t.v-F)/v,-60,60)*-9-r.x*70-r.v*8)*v,r.x+=r.v*v,ds(a,R,R>a.x?9:3.6,1,v),ds(o,w,w>o.x?8:5,1,v),ds(l,P*Math.sign(f.slip||1),8,1,v);let O=ct(.25,.7,Math.abs(t.x));ds(c,O,O>c.x?9:2.2,1,v)}return p.look=i.x,p.up=e.x,p.low=t.x,p.deck=je(n.x,-1.05,1.05)*(1-f.push),p.rise=s.x,p.arm=je(r.x,-16,16),p.tuck=f.tuck*(1-je(a.x,0,1)),p.deep=je(o.x,0,1),p.drift=je(l.x,-1,1),p.busy=je(c.x,0,1),p}return{m:p,step:_,reset(f){for(let m of h)m.x=m.v=0;g=f.psi,d=u=0}}}var bS=(i,e,t,n)=>i<e?e-n*(1-Math.exp((i-e)/n)):i>t?t+n*(1-Math.exp((t-i)/n)):i;function ou(){let i={back:4.9,d:.4,yaw:0,roll:0,fov:36,low:0},e=o0(),t=new Ze,n=new Ze,s=new W,r=new W,a=new W,o=new W,l=new W(.01,.01,.01),c=new ht,h=new ht,g=new hn(0,0,0,"YXZ"),d={d:0,ahead:0,tilt:0,struck:!1,d0:0,s0:0,yaw:0,off:0},u={},p=null,_=null,f=null,m=!1;function x(y,L,w,P,R,E){return L.at(w,P,0,a),L.at(w+.5,P,0,r),y.setFromEuler(g.set(Math.asin(je(r.sub(a).normalize().y,-1,1)),-R,E))}function S(y){return!f||y.fall>0?!1:(f=null,d.ahead=d.tilt=0,i.back=4.85,i.d=y.d*.72+.06,i.yaw=i.roll=i.low=0,e.reset(y),m=!0,!0)}function M(y,L,w,P,R,E){let D=(H,te,q)=>H+(te-H)*Math.min(1,P*q),F=!!f,O=F?d.d:L.d,N=L.mode==="end",B=ct(5,29,L.v);i.d=D(i.d,F?O*.9:O*.72+.06,F?5:3.6),i.back=D(i.back,4.75-.95*B-.2*L.tuck+(F?-.25-d.ahead*.92:0)+(N?2:0),N?1:F?3.2:1.8),i.yaw=D(i.yaw,L.psi*.55,3),i.roll=D(i.roll,-L.phi*.16*(F?.7:1)-e.m.low*.03,3),i.fov=D(i.fov,37+17*B,2),i.low=D(i.low,F?1:0,2.4),L.shake=Math.max(0,L.shake-P*.5);let k=L.t,j=.0015*(L.v/17)**1.5+L.shake*.035,U=7e-4*B*L.vib,X=E?.h??1.56-.2*B-.44*i.low*(1-.45*B),K=L.s-i.back;if(w.at(K,i.d,0,a),a.y=Math.max(a.y,w.at(K,0,0,r).y)+X,w.at(K+30,i.d*.55+O*.2,0,r),r.y+=X-1.08,y.position.copy(a),y.up.set(0,1,0),y.lookAt(r),y.rotateY(-i.yaw*.5+(Math.sin(k*7.3)+Math.sin(k*12.7+1))*j),y.rotateX((Math.sin(k*8.9+2)+Math.sin(k*15.1))*j+Math.sin(k*61)*Math.sin(k*7.7)*U-.06*i.low),y.rotateZ(i.roll),y.aspect=R,y.fov=E?.fov??(R<1.2?i.fov*1.25:i.fov),E?.free){let H=E.free;w.at(L.s+(F?d.ahead:0),O,0,a),y.position.set(a.x+H[0],a.y+H[1],a.z+H[2]),y.lookAt(a.x+H[3],a.y+H[4],a.z+H[5]),H[6]&&y.rotateZ(H[6])}y.updateProjectionMatrix(),y.updateMatrixWorld(!0)}function T(y,L,w,P,R){e.step(y,w,L.kappa(y.s),P),y.fall>0&&p&&(f||(f=p.begin(y),Object.assign(d,{struck:!1,d0:y.d,s0:y.s,yaw:y.phi,off:Math.sin(y.psi)})),p.read(y.fall*Mi));let E=f?f.w:0,[D,F]=f?_(y.s):[0,0],O=d.d0+d.off*(y.s-d.s0),N=k=>bS(k,Math.min(d.d0,D-.5),Math.max(d.d0,F+.5),.9);if(f){d.ahead=E*f.ahead,d.d=N(O+E*f.side);let k=y.s+d.ahead,[j,U]=[-.5,.5].map(X=>L.at(k,d.d+X,0,r).y);d.tilt+=(E*Math.atan(U-j)-d.tilt)*Math.min(1,P*9),L.at(k,d.d,0,s),x(c,L,k,d.d,L.path(k).th+d.yaw,d.tilt)}else L.at(y.s,y.d,0,s),x(c,L,y.s,y.d,L.path(y.s).th+y.phi,0);if(t.compose(s,c,l),n.copy(t),f){let k=f.board,j=y.s+k.ahead,U=N(O+k.side);x(h,L,j,U,L.path(j).th+d.yaw,0).multiply(k.turn),L.at(j,U,k.up/100,o).add(r.set(0,-.108,0).applyQuaternion(h)),L.at(y.s,O,0,a),n.compose(a.lerp(o,E),c.clone().slerp(h,E),l)}let B=m||R?.snap;return m=!1,Object.assign(u,{push:y.push,ph:y.ph,brake:y.brake,m:e.m,t:y.t,fall:f,vib:y.vib,roll:-y.roll,speed:y.v,stand:y.stand,gust:y.gust,snap:B,force:R?.force})}function b(y){return!f||d.struck||y.fall*Mi<f.hit?!1:d.struck=!0}function v(y,L){a.copy(s).y+=.012,y.compose(a,c,r.set(L,1,L))}return{view:i,motion:e,root:t,board:n,at:s,body:d,camera:M,place:T,under:v,back:S,struck:b,get falling(){return f},use(y,L){p=y,_=L}}}var lu=.55,l0={near:.68,far:.92,shadow:.5,fade:[.45,2.1],least:0,back:[-.9,.5]},wS={near:1,far:1,shadow:.9,fade:[.15,.85],least:.3,back:[-2.6,-1.4]};function c0(i,e){let t=i.another({away:!0}),n=ou(),s=new Nn,r=t.mesh.material.uniforms,a={s:Un,d:lu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,snow:0,fall:0,which:-1,t:0,ph:.7,vib:0,roll:0,stand:1,gust:0},o={R:a,scene:s,who:t,shadow:t.shadow,balls:t.parts.flatMap(g=>g.balls),head:t.parts[0].balls[2],ahead:0,alpha:0,player:null,name:""},l=0,c=!0,h=l0;return n.use(t.falls,e.edges),s.add(t.group),t.shadow.visible=!1,o.be=(g,d="",u=Te.ghost,p=!1)=>{o.player=g,o.name=d,h=p?wS:l0,r.uTint.value.set(...u),o.reset()},o.reset=()=>{a.fall=0,Object.assign(a,{s:Un,d:lu,v:0,phi:0,psi:0,steer:0,push:0,tuck:0,brake:0,slip:0,which:-1,ph:.7,stand:1}),n.back(a),n.motion.reset(a),l=0,c=!0},o.step=(g,d,u,p,_)=>{if(o.alpha=0,t.shadow.visible=!1,!o.player)return;let f=a.fall>0;o.player.read(g,a),f&&!(a.fall>0)&&(n.back(a),n.motion.reset(a),l=0,c=!0);let[m,x]=e.edges(a.s),S=a.s>u.s0+1&&a.s<u.s0+(u.n-3)*u.step,M=a.s-d.s,T=a.d-d.d;a.snow+=((a.d<m||a.d>x?1:e.snowAt(a.s,a.d))-a.snow)*Math.min(1,p*14),a.t=d.t+3.7,a.ph=a.push>.05?a.ph+p*1.28:.7,a.vib=je(a.v/18,0,1)*Ot(1,.35,a.snow),a.roll+=a.v*p/.037,a.gust=d.gust,a.stand+=((a.v<.5&&a.push<.2&&!(a.fall>0)?1:0)-a.stand)*Math.min(1,p*5);let b=Ot(h.least,1,ct(...h.fade,Math.hypot(M*.7,T)))*ct(...h.back,M),v=1-ct(o.player.total+.4,o.player.total+1.8,g),y=1-ct(.86,.99,a.fall);l+=((S?1:0)-l)*Math.min(1,p*4);let L=l*b*v*y*(1-ct(210,260,M));o.ahead=M,!(!S||M<h.back[0])&&(t.update(n.root,n.place(a,u,a.steer,p,c?{snap:!0}:null),n.board),c=!1,n.under(t.shadow.matrix,t.half()),t.shadow.matrixWorldNeedsUpdate=!0,_(r,a,u),r.uSnowy.value=Te.snowy(a.s,ct),o.alpha=L*Ot(h.near,h.far,ct(12,60,M)),t.dark.value=L*h.shadow*(1-ct(30,55,M)),t.shadow.visible=t.dark.value>.01)},o}var gr=10,vr=[["s",100],["d",100],["phi",250],["psi",250],["steer",50],["push",15],["tuck",15],["brake",15]],Yn=vr.length,u0=1;function h0(){let i=[],e=[],t=null,n=0,s=r=>vr.map(([a])=>r[a]);return{start(r){i.length=e.length=0,n=0,t=s(r),t.forEach((a,o)=>i.push(Math.round(a*vr[o][1])))},note(r,a){let o=s(r);for(let l=i.length/Yn;l/gr<=a;l++){let c=a>n?(l/gr-n)/(a-n):1;o.forEach((h,g)=>i.push(Math.round(Ot(t[g],h,c)*vr[g][1])))}t=o,n=a},fell(r,a){e.push([Math.max(0,r),a])},ride:r=>({t:r,rows:Int32Array.from(i),falls:e.map(a=>[...a])})}}async function d0(i,e){return new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new e("deflate"))).arrayBuffer())}async function cu({t:i,rows:e,falls:t}){let n=[u0],s=e.length/Yn,r=o=>{for(o=o<0?-2*o-1:2*o;o>127;o=Math.floor(o/128))n.push(o%128+128);n.push(o)};r(Math.round(i*1e3)),r(s),r(t.length);for(let[o,l]of t)r(Math.round(o*100)),r(l);for(let o=0;o<Yn;o++)for(let l=0,c=0;l<s;l++)r(e[l*Yn+o]-c),c=e[l*Yn+o];let a="";for(let o of await d0(Uint8Array.from(n),CompressionStream))a+=String.fromCharCode(o);return btoa(a).replaceAll("+","-").replaceAll("/","_").replace(/=+$/,"")}async function f0(i){try{let e=await d0(Uint8Array.from(atob(i.replaceAll("-","+").replaceAll("_","/")),l=>l.charCodeAt(0)),DecompressionStream),t=0,n=()=>{let l=0,c=1;for(;;){let h=e[t++];if(h===void 0)throw 0;if(l+=h%128*c,h<128)break;c*=128}return l%2?-(l+1)/2:l/2};if(e[t++]!==u0)return null;let s=n()/1e3,r=n(),a=Array.from({length:Math.min(99,n())},()=>[n()/100,n()]);if(!(r>10&&r<6100)||Math.abs(r/gr-s)>.25)return null;let o=new Int32Array(r*Yn);for(let l=0;l<Yn;l++)for(let c=0,h=0;c<r;c++)o[c*Yn+l]=h+=n();for(let l=1;l<r;l++)if(o[l*Yn]<o[l*Yn-Yn])return null;return o[(r-1)*Yn]/vr[0][1]>Xn-5?{t:s,rows:o,falls:a}:null}catch{return null}}function p0({t:i,rows:e,falls:t},n){let s=e.length/Yn,r=(a,o)=>e[Math.min(s-1,Math.max(0,a))*Yn+o]/vr[o][1];return{total:i,read(a,o){let l=Math.max(0,a*gr),c=Math.min(Math.floor(l),s-2),h=Math.min(l-c,1);vr.forEach(([g],d)=>{let u=r(c,d),p=r(c+1,d);if(d>1)o[g]=Ot(u,p,h);else{let _=p-u,f=c>0?(p-r(c-1,d))/2:_,m=c+2<s?(r(c+2,d)-u)/2:_;o[g]=u+h*(f+h*(3*_-2*f-m+h*(f+m-2*_))),d||(o.v=Math.max(0,(f+h*(2*(3*_-2*f-m)+3*h*(f+m-2*_)))*gr/Math.cos(o.psi||0)))}}),l>s-1&&(o.s+=o.v*(l-s+1)/gr),o.slip=o.phi-o.psi,o.fall=0,o.which=-1;for(let[g,d]of t)a>g&&a<g+n&&(o.fall=(a-g)/n,o.which=d);return o},when(a){let o=0,l=s-1;if(a>=r(l,0))return i;for(;l-o>1;){let h=o+l>>1;r(h,0)<=a?o=h:l=h}let c=r(l,0)-r(o,0);return(o+(c>0?Math.min(1,Math.max(0,(a-r(o,0))/c)):0))/gr}}}var uu={apiKey:"AIzaSyC51hZj2Tz34ta0u2X6G4ji5ea_694EFwY",authDomain:"bogaz-taksi-bda1d.firebaseapp.com",projectId:"bogaz-taksi-bda1d",appId:"1:875844678581:web:04a8db0c0e332f1c82dffc",databaseURL:"https://bogaz-taksi-bda1d-default-rtdb.europe-west1.firebasedatabase.app"},To=new URLSearchParams(location.search).get("net")==="local",aa=`${hs}/${Te.id}`,ES=9e3,m0=50,ii=To||!!window.__N;async function xr(i,e="",t){if(To)return AS(i,e,t);let n=await fetch(`${uu.databaseURL}/ky/${i}.json${e}`,{signal:AbortSignal.timeout(ES),cache:"no-store",...t});if(!n.ok)throw new Error("board "+n.status);return n.json()}var g0=null,xd=()=>g0??=import(new URL(window.__N,document.baseURI).href).catch(i=>{throw g0=null,i});async function vd(){return To?(vt.get("sahte.ben")||vt.set("sahte.ben","u"+Math.random().toString(36).slice(2,9)),{uid:vt.get("sahte.ben"),token:async()=>""}):(await xd()).signIn(uu)}var x0=([i,e])=>e&&typeof e.n=="string"&&e.t>0?[{id:i,n:e.n,t:+e.t,falls:+e.d||0,phone:e.c==="t",at:+e.z||0}]:[],TS=i=>Object.entries(i||{}).flatMap(x0).sort((e,t)=>e.t-t.t||e.at-t.at),yr=null,v0=0,dn={get id(){return vt.get("no")},async top(i=!1){return yr&&!i&&Date.now()-v0<2e4||(yr=TS(await xr(aa+"/t",`?orderBy=${encodeURIComponent('"t"')}&limitToFirst=${m0}`)),v0=Date.now()),yr},async place(i){let e=await dn.top();return e.length<m0||i<=e.at(-1).t?e.filter(t=>t.t<i).length+1:Object.keys(await xr(aa+"/t",`?orderBy=${encodeURIComponent('"t"')}&endAt=${i-1}&limitToFirst=3000`)||{}).length+1},async one(i){return x0([i,await xr(`${aa}/t/${encodeURIComponent(i)}`)])[0]||null},async ghost(i,e){let t=await xr(`${aa}/g/${encodeURIComponent(i)}`);return t&&t.t===e&&typeof t.k=="string"?t.k:null},async send({n:i,t:e,falls:t,k:n}){let s=await vd();await xr(aa,"?auth="+await s.token(),{method:"PATCH",body:JSON.stringify({["t/"+s.uid]:{n:i,t:e,d:Math.min(99,t),c:yn?"t":"b",z:{".sv":"timestamp"}},["g/"+s.uid]:{t:e,k:n}})}),vt.set("no",s.uid),yr=null},async rename(i,e){let t=await vd(),n="?auth="+await t.token();for(let s of e)await xr(`${hs}/${s}/t/${t.uid}`,n,{method:"PATCH",body:JSON.stringify({n:i})});yr=null},async erase(){let i=await vd();await xr(aa,"?auth="+await i.token(),{method:"PATCH",body:JSON.stringify({["t/"+i.uid]:null,["g/"+i.uid]:null})}),yr=null}};async function AS(i,e,t){if(await new Promise(d=>setTimeout(d,120)),vt.get("sahte.kopuk")==="1")throw new Error("board offline");let n=JSON.parse(vt.get("sahte")||"{}"),s=d=>d.split("/").reduce((u,p)=>u?.[p],n);if(!t){let d=new URLSearchParams(e),u=s(i)??null;if(!d.has("orderBy")||!u)return u;let p=d.has("endAt")?+d.get("endAt"):1/0;return Object.fromEntries(Object.entries(u).filter(([,_])=>_.t<=p).sort((_,f)=>_[1].t-f[1].t).slice(0,+d.get("limitToFirst")))}let r=vt.get("sahte.ben"),a=JSON.parse(JSON.stringify(n));for(let[d,u]of Object.entries(JSON.parse(t.body))){let p=`${i}/${d}`.split("/"),_=p.pop(),f=p.reduce((m,x)=>m[x]??={},n);u===null?delete f[_]:f[_]=u?.z?{...u,z:Date.now()}:u}let[o,l]=i.split("/"),c=n[o]?.[l]?.t?.[r],h=n[o]?.[l]?.g?.[r],g=a[o]?.[l]?.t?.[r];if(c&&(c.t!==h?.t||c.t>(g?.t??6e5)||c.t<2e4||h.k.length>14e3||h.k.length<200))throw new Error("board 401");return vt.set("sahte",JSON.stringify(n)),{}}var y0=i=>i.replace(/[a-z]/g,e=>String.fromCharCode((e.charCodeAt(0)-97+13)%26+97)).split(" "),_0=i=>i.replace(/(.)\1+/gu,"$1"),RS=y0("bebfch lneenx lnenx fvxgve fvxrlvz fvxvf fvxvx nzpvx nzvanx tning crmrirax xnucr voar fheghx tbgirera frersfvm trevmrxnyv xnygnx shpx avttre avttn snttbg ovgpu juber cravf intvan uvgyre encvfg cbea crqbsvy").map(_0),CS=y0("fvx nzx nzd nd bp cvp tbg qvpx pbpx nffubyr fuvg phag fyhg anmv"),LS=i=>i.toLocaleLowerCase("tr").normalize("NFD").replace(/\p{M}/gu,"").replaceAll("\u0131","i").replace(/[013457]/g,e=>({0:"o",1:"i",3:"e",4:"a",5:"s",7:"t"})[e]),yd=i=>[...String(i).normalize("NFC").replace(/[^\p{L}\p{M}\p{N} ._-]/gu,"").replace(/\s+/g," ").trim()].slice(0,16).join("").trim();function Ao(i){let e=yd(i),t=LS(e);if([...e].length<2||!/[\p{L}\p{N}]/u.test(e))return"n_short";let n=_0(t.replace(/[^\p{L}]/gu,""));return RS.some(s=>n.includes(s))||t.split(/[^\p{L}]+/u).some(s=>CS.includes(s))?"n_bad":""}var Pt=i=>document.getElementById(i),Ro=["up","top","me","off"],hu=i=>qn(i/1e3,2),_d=new URLSearchParams(location.search).get("hayalet");function M0({ui:i,against:e,begin:t}){let n=ii?vt.get("rakip")||"up":"me",s=null,r=0,a=!1,o=null;Ro.includes(n)||(n="up"),_d&&ii&&(n="#"+_d);let l=()=>{try{let E=JSON.parse(vt.get("kayit."+Te.id)||"null");return E&&E.v===hs&&E.t>0&&E.k?E:null}catch{return null}},c=E=>vt.set("kayit."+Te.id,JSON.stringify({v:hs,...E})),h=()=>vt.get("ad")||"",g=new Map;async function d(E){let D=E.id+E.t;if(!g.has(D)){let F=await f0(E.k||await dn.ghost(E.id,E.t)||"");g.set(D,F&&Math.abs(F.t*1e3-E.t)<2?F:null)}return g.get(D)}async function u(){let E=l(),D=E&&{id:"me",n:Pe("g_you"),t:E.t,k:E.k,me:!0};if(n==="off")return null;if(n==="me"||!ii)return D;try{if(n[0]==="#"){let N=n.slice(1);return N===dn.id?D:(await dn.top()).find(B=>B.id===N)||await dn.one(N)||D}let F=(await dn.top()).filter(N=>N.id!==dn.id),O=E?F.filter(N=>N.t<E.t):F;return(n==="top"?O[0]:O.at(-1))||D}catch{return D}}async function p(){let E=++r;_(!0);let D=await u(),F=null;try{F=D&&await d(D)}catch{}if(E!==r)return!1;if(D&&!F&&!D.me){let O=l();if(D=O&&{id:"me",n:Pe("g_you"),t:O.t,k:O.k,me:!0},F=D&&await d(D),E!==r)return!1}return s=F?D:null,e(F,s&&(s.me?Pe("g_you"):s.n)),_(),!!F}function _(E){let D=n[0]==="#"?"":Pe("g_"+n);Pt("riv").hidden=!ii&&!l(),Pt("riv").textContent=Pe("g_vs",E?Pe("g_wait"):s?s.me?`${Pe("g_me")} \xB7 ${Pe("sec",hu(s.t))}`:`${s.n} \xB7 ${Pe("sec",hu(s.t))}${D?` (${D})`:""}`:Pe("g_off"))}Pt("riv").addEventListener("click",async E=>{E.currentTarget.blur();let D=s?.id;for(let F=0;F<Ro.length&&(n=Ro[(Ro.indexOf(n)+1)%Ro.length],(await u())?.id===D);F++);vt.set("rakip",n),p()});let f=E=>Pt("erank").textContent=E;function m(){let E=l();Pt("esave").hidden=!ii||!E||!!E.s||!!h(),Pt("share").hidden=!ii||!E?.s}async function x(E){let D=l();if(!ii||!D||!h()||a)return;a=!0,E||f(Pe("r_send"));let F=h();try{await dn.send({n:F,t:D.t,falls:D.d,k:D.k}),c({...l(),s:F}),f(Pe("r_place",await dn.place(D.t)))}catch{f(E?"":Pe("r_fail"))}a=!1,m(),p()}async function S(E,D){f(""),m();let F=l();if(E.ok&&D){let O=Math.round(E.t*1e3);if(!F||O<F.t)return c(F={t:O,d:E.falls,k:await cu(D),s:""}),g.delete("me"+O),m(),h()?x():p()}if(!(!ii||!F)){if(!F.s)return x();dn.place(F.t).then(O=>f(Pe("r_place",O)),()=>{})}}let M="menu",T=(E,D,F)=>{let O=document.createElement(E);return D&&(O.className=D),F!==void 0&&(O.textContent=F),O},b=E=>E?new Date(E).toLocaleDateString(vo(),{day:"numeric",month:"short"}):"";function v(E,D){let F=E.id===dn.id,O=T("li",F?"me":""),N=T("button","quiet",Pe("b_race")),B=Ao(E.n)==="n_bad";return O.append(T("b","",String(D)),T("span","nm",F?Pe("b_you",E.n):B?"\u2022\u2022\u2022":E.n),T("span","tm",hu(E.t)),T("span","x",E.falls?E.falls===1?Pe("b_fall1"):Pe("b_falls",E.falls):Pe("b_fall0")),T("span","x",b(E.at)),N),N.addEventListener("click",async()=>{N.textContent="\u2026",n=F?"me":"#"+E.id,await p()?t():(i.toast(Pe("g_gone")),N.textContent=Pe("b_race"))}),O}async function y(){let E=Pt("rows"),D=Pt("bnote"),F=l();Pt("bname").textContent=Pe(h()?"n_edit":"n_new"),Pt("bname").hidden=!h()&&!F,Pt("bdel").hidden=!F?.s,Pt("bdel").textContent=Pe("n_del"),E.children.length||(D.textContent=Pe("b_wait"));try{let O=await dn.top(!0),N=O.map((B,k)=>v(B,k+1));if(F?.s&&!O.some(B=>B.id===dn.id)){let B=await dn.one(dn.id);B&&N.push(v(B,await dn.place(B.t)))}D.textContent=O.length?"":Pe("b_none"),E.replaceChildren(...N),E.querySelector(".me")?.scrollIntoView({block:"center"})}catch{D.textContent=Pe("b_off"),E.replaceChildren()}}let L={open(){M=document.documentElement.dataset.scr,Pt("rows").replaceChildren(),i.show("board"),y()},close(){if(w())return R();i.show(M)},get busy(){return w()||document.documentElement.dataset.scr==="board"},done:S,pick:p,named:E=>h()?E():P(E),async start(){let E=l();E&&!E.s&&h()?await x(!0):await p()&&_d&&s&&!s.me&&i.toast(Pe("g_call",s.n)),m()},paint(){_(),f("")}};Pt("tab1").hidden=Pt("tab2").hidden=!ii,Pt("tab1").addEventListener("click",L.open),Pt("tab2").addEventListener("click",L.open),Pt("bclose").addEventListener("click",L.close),Pt("bdel").addEventListener("click",async E=>{let D=E.currentTarget;if(D.textContent!==Pe("n_del2"))return D.textContent=Pe("n_del2");try{await dn.erase(),c({...l(),s:""}),vt.set("ad",""),i.toast(Pe("n_gone"))}catch{i.toast(Pe("b_off"))}m(),y(),p()});let w=()=>Pt("name").classList.contains("on");function P(E){o=E,Pt("nin").value=h(),Pt("nin").placeholder=mo()?Pe("n_title"):"",Pt("nerr").textContent="",Pt("name").classList.add("on"),Pt("nin").focus()}function R(){Pt("nin").blur(),Pt("name").classList.remove("on"),setTimeout(()=>scrollTo(0,0),80)}return Pt("name").addEventListener("submit",async E=>{E.preventDefault();let D=yd(Pt("nin").value),F=Ao(D);if(F)return Pt("nerr").textContent=Pe(F);let O=h();if(vt.set("ad",D),R(),O&&O!==D){let N=Object.keys(hr).filter(B=>{try{let k=JSON.parse(vt.get("kayit."+B)||"null");return k?.s&&k.v===hs}catch{return!1}});try{N.length&&await dn.rename(D,N)}catch{i.toast(Pe("b_off")),vt.set("ad",O)}}o?.()}),Pt("ncancel").addEventListener("click",R),Pt("esave").addEventListener("click",()=>P(()=>x())),Pt("bname").addEventListener("click",()=>P(async()=>{l()&&!l().s&&await x(),y()})),Pt("share").addEventListener("click",E=>{E.currentTarget.blur();let D=l(),F=`${location.origin}${location.pathname}?h=${Te.id}&hayalet=${dn.id}`;i.share(Pe("sharet",Pe(Te.id+"_name"),hu(D.t)),F)}),m(),L}var PS="ky/oda";async function S0(){return To?DS():(await xd()).rooms(uu,PS)}var IS="s"+Math.random().toString(36).slice(2,9);async function DS(){let i=new BroadcastChannel("karliyol.oda"),e=new Set,t={},n=[],s=!1,r=d=>d.split("/").filter(Boolean),a=d=>r(d).reduce((u,p)=>u?.[p],t)??null,o=d=>d==null?null:JSON.parse(JSON.stringify(d),(u,p)=>p?.[".sv"]?Date.now():p);function l(d,u){let p=r(d),_=p.pop(),f=t,m=[];for(let x of p)m.push([f,x]),f=f[x]??={};u===null?delete f[_]:f[_]=u;for(let[x,S]of m.reverse())Object.keys(x[S]).length||delete x[S]}function c(d,u=!0){u&&(d=Object.fromEntries(Object.entries(d).map(([_,f])=>[_,o(f)])));let p=Object.keys(d);for(let _ of p)l(_,o(d[_]));u&&i.postMessage({o:d});for(let _ of[...n])p.some(f=>`${f}/`.startsWith(`${_.p}/`)||`${_.p}/`.startsWith(`${f}/`))&&_.run()}i.onmessage=({data:d})=>{d.ask?i.postMessage({tree:t}):d.tree?(s||(t=d.tree),s=!0):c(d.o,!1)},i.postMessage({ask:1});for(let d=0;d<20&&!s;d++)await new Promise(u=>setTimeout(u,120));s=!0;let h=()=>{e.size&&c(Object.fromEntries([...e].map(d=>[d,null]))),e.clear()};addEventListener("pagehide",h);let g=(d,u)=>{let p={p:d,run:u};return n.push(p),()=>n=n.filter(_=>_!==p)};return{uid:IS,now:()=>Date.now(),get:async d=>o(a(d)),set:async(d,u)=>c({[d]:u}),update:async(d,u)=>c(Object.fromEntries(Object.entries(u).map(([p,_])=>[`${d}/${p}`,_]))),remove:async d=>c({[d]:null}),on(d,u){return u(o(a(d))),g(d,()=>u(o(a(d))))},each(d,u){let p=new Map,_=()=>{for(let[f,m]of Object.entries(a(d)||{})){let x=JSON.stringify(m);p.get(f)!==x&&(p.set(f,x),u(f,o(m)))}};return _(),g(d,_)},connected(d){return d(!0),()=>{}},whenGone:async d=>e.add(d),stay:async d=>e.delete(d),stamp:{".sv":"timestamp"},close:h,open(){}}}var Md=i=>Math.round(je(i,0,1)*15),b0=(i,e,t,n)=>[i*1e3,e.s*100,e.d*100,e.v*50,e.phi*250,e.psi*250,e.steer*50,Md(e.push)+16*Md(e.tuck)+256*Md(e.brake),t,n*100].map(Math.round).join();function w0(i){let e=null,t=0,n=0,s=-1,r=[],a={phi:0,psi:0,steer:0,push:0,tuck:0,brake:0},o=(l,c)=>{let h=je(c-l.t,0,.9);return[l.s+l.v*Math.cos(l.psi)*h,l.d+l.v*Math.sin(l.psi)*Math.min(h,.4)]};return{get total(){return e?e.t+2.6:1e9},get heard(){return e?e.t:-1},gone:l=>!!e&&l-e.t>3&&e.s<Xn,push(l){let c=String(l).split(",").map(Number);if(c.length!==10||!c.every(Number.isFinite))return;let h={t:c[0]/1e3,s:je(c[1]/100,0,1e4),d:je(c[2]/100,-12,12),v:je(c[3]/50,0,40),phi:je(c[4]/250,-1.5,1.5),psi:je(c[5]/250,-1.5,1.5),steer:je(c[6]/50,-1,1),push:(c[7]&15)/15,tuck:(c[7]>>4&15)/15,brake:(c[7]>>8&15)/15,which:c[8],fell:c[9]/100};if(!(e&&h.t<=e.t)){if(e&&s>=0){let[g,d]=o(e,s),[u,p]=o(h,s);t+=g-u,n+=d-p,Math.hypot(t,n)>9&&(t=n=0)}e=h,r.push([h.t,h.s])}},read(l,c){let h=s<0?1:je(l-s,0,.25);if(s=l,!e)return Object.assign(c,{s:Un,d:i,v:0,phi:0,psi:0,slip:0,steer:0,push:0,tuck:0,brake:0,fall:0,which:-1});let g=Math.exp(-h/.16),d=1-Math.exp(-h*15),[u,p]=o(e,l);t*=g,n*=g,c.s=u+t,c.d=p+n,c.v=l-e.t>1?0:e.v;for(let f in a)c[f]=a[f]+=(e[f]-a[f])*d;c.slip=c.phi-c.psi;let _=e.which>=0?(l-e.fell)/Mi:0;return c.fall=_>0&&_<1?_:0,c.which=e.which,c},when(l){if(!e)return 0;if(l>e.s)return e.t+(l-e.s)/Math.max(e.v,4);let c=r.length-1;for(;c>0&&r[c][1]>l;)c--;let[h,g]=r[c],[d,u]=r[c+1]||r[c];return u>g?h+(je((l-g)/(u-g),0,1)||0)*(d-h):h}}}var on=i=>document.getElementById(i),E0="ABCDEFGHJKLMNPRSTUVYZ",NS=4600,FS=.1,oa=[[[0,0,0,0],"#e0404a"],[[.12,.42,1.9,1],"#5b8cff"],[[1.7,.85,.05,1],"#f5b02e"],[[.25,1.3,.35,1],"#3ecb74"]],du=oa.length;function T0({ui:i,askName:e,race:t,back:n}){let s=null,r="",a=null,o={},l=[],c=0,h=0,g=0,d=new Map,u=-1,p=[-1,0],_=0,f=0,m=0,x=new Map,S="",M=()=>Object.entries(o).map(([Y,ee])=>({id:Y,...ee,me:Y===s?.uid})).sort((Y,ee)=>Y.z-ee.z||(Y.id<ee.id?-1:1)),T=()=>vt.get("ad")||"",b=Y=>Math.min(du-1,Math.max(0,Y.r|0)),v=(Y,ee)=>{let[V,$,J]=String(Y.b||"").split(":").map(Number);return V===ee?{ms:$,falls:J}:null},y=Y=>Ao(Y.n)==="n_bad"?"\u2022\u2022\u2022":Y.n,L=()=>!!a&&a.s===s?.uid,w=()=>!!a?.y&&!!a.t&&s.now()<a.t+(yo+6)*1e3&&M().some(Y=>Y.h===a.y&&!v(Y,a.y)),P=()=>(s.now()-g)/1e3,R=Y=>Promise.race([Y,new Promise((ee,V)=>setTimeout(()=>V(new Error("no answer")),12e3))]);async function E(Y){if(f||r)return;let ee=f=++m,V=()=>{if(ee!==f)throw"gone"};S="",xe();let $="";try{s??=await R(S0()),V();let J=s.uid,ce={n:T(),z:s.stamp};if(Y){let se=await R(s.get(Y)),Se=Object.entries(se?.k||{}).filter(([we])=>we!==J);if(V(),!Se.length||!se.b)throw"l_none";if(se.b.h!==Te.id){if(!hr[se.b.h])throw"l_none";s.close(),location.search=`?h=${se.b.h}&oda=${Y}${/[?&]net=local\b/.test(location.search)?"&net=local":""}`;return}if(Se.length>=du)throw"l_full";ce.r=D(Se.map(([,we])=>we.r)),c=se.b.y,$=Y,await R(F($)),await R(s.set(`${$}/k/${J}`,ce))}else{for(let se=0;se<9&&!$;se++){let Se=Array.from({length:4},()=>E0[Math.floor(Math.random()*E0.length)]).join("");await R(s.get(Se+"/k"))||($=Se)}if(V(),!$)throw"l_off";c=0,await R(F($)),await R(s.update($,{b:{h:Te.id,s:J,y:0,t:0,z:s.stamp},["k/"+J]:{...ce,r:0}}))}V(),r=$,x.clear(),B()}catch(J){if(ee!==f)return f||r||O();S=typeof J=="string"?J:"l_off",typeof J!="string"&&console.warn(J),O()}f=0,xe()}let D=Y=>[0,1,2,3].find(ee=>!Y.includes(ee))??du-1,F=Y=>Promise.all([s.whenGone(`${Y}/k/${s.uid}`),s.whenGone(`${Y}/p/${s.uid}`)]);function O(){for(let Y of l)Y();l=[],s?.close(),s=null,a=null,o={},d.clear(),h=0}async function N(){let Y=s,ee=r,V=s?.uid,$=L()&&M().length<2;if(r="",f=0,Y&&ee)try{for(let J of l)J();l=[],await Promise.race([Promise.all([Y.update(ee,{["k/"+V]:null,["p/"+V]:null,...$&&{b:null}}),Y.stay(`${ee}/k/${V}`),Y.stay(`${ee}/p/${V}`)]),new Promise(J=>setTimeout(J,1500))])}catch{}s===Y&&O(),xe()}function B(){let Y=s.uid,ee=()=>{S="l_off",r="",O(),xe()},V=!0;l=[s.on(`${r}/k`,$=>{for(let[se,Se]of Object.entries(o))!$?.[se]&&a?.y&&v(Se,a.y)&&x.set(se,Se);o=$||{};let J=M();if(!o[Y])return xe();let ce=o[Y];J.some(se=>!se.me&&se.r===ce.r&&(se.z<ce.z||se.z===ce.z&&se.id<Y))&&s.update(`${r}/k/${Y}`,{r:D(J.filter(se=>!se.me).map(se=>se.r))}),a&&!o[a.s]&&J[0]?.me&&s.update(`${r}/b`,{s:Y,z:s.stamp}),j(),xe()},ee),s.on(`${r}/b`,$=>{a=$,j(),xe()},ee),s.each(`${r}/p`,($,J)=>$!==Y&&d.get($)?.push(J),ee),s.connected(async $=>{if($&&!V&&r){let J=o[Y]||{n:T(),r:D(M().map(ce=>ce.r))};await F(r),await s.set(`${r}/k/${Y}`,{...J,n:T(),z:s.stamp})}V=$})]}let k=Y=>Y.z<=a.z;function j(){let Y=o[s?.uid];!a||!Y||a.y<=c||(c=a.y,k(Y)&&a.t>s.now()-yo*1e3&&X())}async function U(){!L()||w()||await s.update(`${r}/b`,{y:a.y+1,t:Math.round(s.now())+NS,z:s.stamp})}function X(){let Y=M().filter(k).sort((J,ce)=>J.r-ce.r);x.clear(),h=a.y,g=a.t,u=-1,_=0,p=[-1,0],d=new Map;let ee=J=>lu+(J-(Y.length-1)/2)*1.5,V=Y.flatMap((J,ce)=>{if(J.me)return[];let se=w0(ee(ce));return d.set(J.id,se),[{name:y(J),tint:oa[b(J)][0],css:oa[b(J)][1],player:se}]}),$=Math.max(0,Y.findIndex(J=>J.me));s.update(`${r}/k/${s.uid}`,{h,b:null}),t({d:ee($),tint:oa[b(Y[$]||{r:0})][0],css:oa[b(Y[$]||{r:0})][1],others:V.slice(0,du-1)})}function K(Y,ee){if(!h||!s)return;let V=P();ee&&p[0]<0&&(p=[ee.no,V-Y.fall*Mi]),ee||(p=[-1,0]),!(V<u+FS||_&&V>_+3)&&(u=V,s.set(`${r}/p/${s.uid}`,b0(V,Y,...p)))}function H(Y){!h||!s||(_=P(),s.update(`${r}/k/${s.uid}`,{b:`${h}:${Y.ok?Math.round(Y.t*1e3):-1}:${Math.min(99,Y.falls)}`}))}let te=(Y,ee,V)=>{let $=document.createElement(Y);return ee&&($.className=ee),V!==void 0&&($.textContent=V),$},q=()=>[...x].filter(([Y,ee])=>!o[Y]&&v(ee,a?.y)).map(([Y,ee])=>({id:Y,...ee,left:!0}));function ne(){let Y=a?.y||0;return[...M(),...q()].map(ee=>({...ee,res:Y?v(ee,Y):null,on:Y>0&&ee.h===Y})).sort((ee,V)=>oe(ee)-oe(V)||ee.z-V.z)}let oe=Y=>Y.res?Y.res.ms>0?Y.res.ms:2e9:Y.on?1e9:3e9,le="";function xe(){let Y=!!r,ee=Y&&w(),V=Y&&ne().find(Se=>Se.me);if(on("lout").hidden=Y,on("lin").hidden=!Y,on("lerr").textContent=f?Pe("b_wait"):S?Pe(S):"",on("lmake").disabled=!!f,on("lclose").textContent=Pe(Y?"l_leave":"close"),on("lback").hidden=!(Y&&h&&!_&&ee),!Y)return;on("lkod").textContent=r;let $=ne().map((Se,we)=>{let ze=te("li",Se.me?"me":""),Ue=te("i");return Ue.style.background=oa[b(Se)][1],ze.append(te("b","",Se.res?.ms>0?String(we+1):""),Ue,te("span","nm",Se.me?Pe("b_you",Se.n):y(Se)),te("span","x",Se.left?Pe("l_left"):Se.id===a?.s?Pe("l_host"):""),te("span","tm",Se.res?Se.res.ms>0?qn(Se.res.ms/1e3,2):Pe("l_late"):Se.on?Pe("l_riding"):Pe("l_ready"))),ze}),J=$.map(Se=>Se.outerHTML).join("");J!==le&&on("lmen").replaceChildren(...$),le=J;let ce=M().length<2,se=M().find(Se=>Se.id===a?.s);on("lgo").hidden=!L()||ee,on("lgo").disabled=ce,on("lgo").textContent=Pe(a?.y?"l_again":"l_go"),on("lnote").textContent=ee?V?.on&&!V.res?"":Pe("l_wait"):ce?Pe("l_alone"):L()?"":Pe("l_host2",se?y(se):"\u2026")}setInterval(()=>r&&document.documentElement.dataset.scr==="room"&&xe(),1e3);let fe={open(){S="",i.show("room"),xe()},async close(){(r||f)&&await N(),i.show("menu"),n()},get busy(){return document.documentElement.dataset.scr==="room"},get racing(){return h>0&&!!r},get inRoom(){return!!r},time:P,step:K,finish:H,paint:xe,rank(Y){let ee=[...M().filter(J=>J.h===h||J.me),...q()],V=P(),$=1;for(let J of ee){if(J.me)continue;let ce=v(J,h);(ce?ce.ms>0&&ce.ms<V*1e3:(d.get(J.id)?.heard??-1)>=0&&d.get(J.id).when(Y.s)<V)&&$++}return[$,ee.length]},show(){i.show("room"),xe()},renamed(){r&&s.update(`${r}/k/${s.uid}`,{n:T()})},async start(){let Y=new URLSearchParams(location.search).get("oda");!ii||!/^[A-Za-z]{4}$/.test(Y||"")||(fe.open(),e(()=>E(Y.toUpperCase())))}};return on("live1").hidden=!ii,on("live1").addEventListener("click",fe.open),on("lclose").addEventListener("click",fe.close),on("lback").addEventListener("click",()=>i.show("hud")),on("lmake").addEventListener("click",()=>e(()=>E())),on("lgo").addEventListener("click",Y=>{Y.currentTarget.blur(),U()}),on("lform").addEventListener("submit",Y=>{Y.preventDefault();let ee=on("lcode").value.trim().toUpperCase();on("lcode").blur(),/^[A-Z]{4}$/.test(ee)?e(()=>E(ee)):(S="l_bad",xe())}),on("lshare").addEventListener("click",Y=>{Y.currentTarget.blur(),i.share(Pe("l_text",Pe(Te.id+"_name"),r),`${location.origin}${location.pathname}?h=${Te.id}&oda=${r}`)}),addEventListener("pagehide",()=>r&&s?.close()),addEventListener("pageshow",Y=>Y.persisted&&r&&s?.open()),fe}var A0=[.98,.69,.06,6],R0=[.9,.87,.79,6],Sd=[.62,.66,.68,0],bd=[.45,.52,.55,0],C0=[.73,.71,.68,2],fu=[.42,.38,.35,2],wd=[.12,.3,.26,0],L0=[.5,.55,.57,1],US=[.5,.53,.56,1],Ed=[.13,.17,.15,0],la=[.9,.92,.93,0],OS=[.86,.84,.77,5],kS=[.5,.6,.7,0],P0=[.8,.84,.87,0],BS=[.24,.3,.36,0],Td=[.14,.19,.24,0],zS=[.6,.56,.5,2];function I0({W:i,S:e,U:t,at:n,put:s,group:r,random:a,tools:{tube:o,box:l,merge:c,paint:h,roundStone:g}}){let d=i.extra,u=a(907),p=(q=0,ne=0,oe=0)=>new W(q,ne,oe),_=e.s0+(e.n-4)*e.step,f=(q,ne,oe)=>h(new Rs(new is(q.map(([le,xe])=>new Ee(le,xe))),{depth:ne,bevelEnabled:!1}).translate(0,0,-ne/2),oe),m=.052,x=(q,ne,oe)=>{let le=[f([[-m,-.35],[m,-.35],[m,.99],[-m,.93]],.022,q),f([[-m,.93],[m,.99],[m,1.12],[-m,1.05]],.024,ne),f([[-m,1.05],[m,1.12],[m,1.135],[-m,1.065]],.026,q)];return oe&&le.push(f([[-m-.001,.76],[m+.001,.79],[m+.001,.86],[-m-.001,.83]],.026,bd)),c(le)},S=(q,ne,oe)=>q.filter(([le,,xe])=>!!xe===ne&&le>e.s0+6&&le<_).map(([le,xe])=>n(le,xe,-.02,oe+(u()-.5)*.22,(u()-.5)*.09));s(x(A0,Sd,!1),S(d.right,!1,0)),s(x(R0,Sd,!1),S(d.right,!0,0)),s(x(A0,bd,!0),S(d.left,!1,Math.PI)),s(x(R0,bd,!0),S(d.left,!0,Math.PI));let M=[],T=(q,ne,oe,le=14)=>{for(let xe=0;xe<le;xe++)for(let fe of[xe,xe+1]){let Y=fe/le;M.push(q.x+(ne.x-q.x)*Y,q.y+(ne.y-q.y)*Y-4*Y*(1-Y)*oe,q.z+(ne.z-q.z)*Y)}},b=c([o(.15,.105,10.1,-.5,C0,10),l(2.1,.11,.1,0,9.05,.12,fu),...[-.95,.95].map(q=>o(.045,.05,.2,9.1,wd,7).translate(q,0,.12)),o(.045,.05,.2,9.6,wd,7)]),v=d.line.map(([q,ne])=>e.at(q,ne,0,p())),y=v.map((q,ne)=>{let oe=v[Math.max(0,ne-1)],le=v[Math.min(v.length-1,ne+1)];return Math.atan2(le.x-oe.x,le.z-oe.z)}),L=(q,ne)=>(ne?p(ne*.95*Math.cos(y[q]),9.3,-ne*.95*Math.sin(y[q])):p(0,9.8,0)).add(v[q]),w=new ht;s(b,v.map((q,ne)=>new Ze().compose(q,w.setFromEuler(new hn(0,y[ne],0)).clone(),p(1,1,1))));for(let q=0;q<v.length-1;q++)for(let ne of[-1,0,1])T(L(q,ne),L(q+1,ne),L(q,ne).distanceTo(L(q+1,ne))*.013);let[P,R]=d.trafo,E=d.line.reduce((q,ne,oe)=>Math.abs(ne[0]-P)<Math.abs(d.line[q][0]-P)?oe:q,0),D=(q,ne)=>o(.14,.11,9.2,-.5,C0,10).applyMatrix4(new Ze().makeRotationZ(ne)).translate(q,0,0);s(c([D(-.95,-.02),D(.95,.02),l(2.5,.2,.2,0,8.6,0,fu),l(.62,.95,.5,.28,5.95,0,L0),l(1.9,.09,.09,0,5.45,.18,fu),l(1.9,.09,.09,0,6.05,.18,fu),...[.1,.28,.46].map(q=>o(.035,.05,.32,6.42,Sd,7).translate(q,0,0)),...[-.9,0,.9].map(q=>o(.05,.06,.2,8.7,wd,7).translate(q,0,0))]),[n(P,R,0,.35,0)]);let F=e.at(P,R,8.85,p());T(L(E,1),F,.5);let O=[],N=p();for(let q=196;q<436;q+=1.7){e.at(q-80,0,1.6,N);let ne=-20,oe=-9;for(let le=-14;le>-150;le-=2){let xe=e.at(q,le,0,p()),fe=(xe.y-N.y)/Math.hypot(xe.x-N.x,xe.z-N.z);fe>oe&&(oe=fe,ne=le)}for(let le=0;le<2;le++){if(u()<.38)continue;let xe=.22+u()**2.2*.85,fe=e.at(q+u()*1.7,ne+(u()-.6)*5,xe*.18,p());O.push(new Ze().compose(fe,w.setFromEuler(new hn((u()-.5)*.6,u()*6.3,(u()-.5)*.6)).clone(),p(xe*(.9+u()*.8),xe*(.45+u()*.45),xe*(.8+u()*.6))))}}s(h(g(1),[.33,.31,.3,7]),O);let B=[];for(let[q,ne]of d.fence){let oe=Math.hypot(ne[0]-q[0],ne[1]-q[1]),le=Math.atan2(ne[0]-q[0],ne[1]-q[1]);for(let xe=0;xe<oe;xe+=.185)B.push(n(q[0]+(ne[0]-q[0])*xe/oe,q[1]+(ne[1]-q[1])*xe/oe,-.03+(u()-.5)*.05,le,(u()-.5)*.05))}s(c([l(.095,1.5,.02,0,.75,0,Ed),l(.19,.08,.04,0,.42,-.03,Ed),l(.19,.08,.04,0,1.12,-.03,Ed)]),B);let k=({w:q,d:ne,h:oe,rise:le,wall:xe,roof:fe,over:Y=.3,wins:ee=[],ends:V=[],door:$})=>{let J=[l(q,oe+1.2,ne,0,(oe-1.2)/2,0,xe)],ce=-Y*(le/(ne/2)),se=(we,ze,Ue,Ae=0)=>{let G=new is(we.map(([yt,Ve])=>new Ee(yt,Ve)));J.push(h(new Rs(G,{depth:ze,bevelEnabled:!1}).translate(0,oe,-ze/2).rotateY(Math.PI/2).translate(Ae,0,0),Ue))};se([[-ne/2,0],[0,le],[ne/2,0]],q,xe);let Se=ne/2+Y;se([[-Se,ce],[0,le],[Se,ce],[Se,ce+.09],[0,le+.1],[-Se,ce+.09]],q+Y*2,fe);for(let we of[-1,1])se([[-Se,ce-.1],[0,le-.08],[Se,ce-.1],[Se,ce+.1],[0,le+.11],[-Se,ce+.1]],.06,BS,we*(q/2+Y));for(let[we,ze,Ue,Ae,G]of ee)J.push(l(Ue+.18,Ae+.18,.14,we,G,ze*(ne/2),la),l(Ue,Ae,.26,we,G,ze*(ne/2),Td),l(.07,Ae,.38,we+Ue*.12,G,ze*(ne/2),la));for(let[we,ze,Ue,Ae,G]of V)J.push(l(.2,Ae,Ue,ze*(q/2),G,we,Td),l(.32,Ae,.07,ze*(q/2),G,we,la));return $&&J.push(l(.12,1.85,1.1,$*(q/2),.95,0,la),l(.24,.95,.72,$*(q/2),1.25,0,Td)),c(J)},j=Math.PI/2;s(k({w:3.4,d:2.7,h:1.95,rise:.62,wall:OS,roof:kS,over:.28,door:1}),[n(d.hut[0],d.hut[1],.05,j-.12,0)]);let[U,X,K]=d.house;s(k({w:15.5,d:8.4,h:2.65,rise:1.35,wall:la,roof:P0,over:.45,wins:[[-4.6,1,1.5,1.15,1.6],[-.4,1,1.5,1.15,1.6],[4.2,1,.9,.8,1.7],[-4,-1,1.5,1.1,1.6],[3,-1,1.5,1.1,1.6]],ends:[[-1.7,1,1.5,1.15,1.6],[1.9,1,1.5,1.15,1.6],[0,-1,1.4,1.1,1.6]]}),[n(U,X,.1,K,0)]),s(k({w:9,d:5.6,h:2.5,rise:.8,wall:la,roof:P0,over:.35,wins:[[-2.4,1,.8,.7,1.7],[1.6,1,.8,.7,1.7]]}),[n(U+4.8,X-10.5,.1,K,0)]);for(let[q,ne,oe,le,xe,fe]of d.barn)s(k({w:oe,d:le,h:xe,rise:le*.16,wall:[.72,.75,.76,0],roof:[.56,.58,.58,0],over:.4,ends:[[0,1,2.6,2.4,1.3]]}),[n(q,ne,0,j+fe,0)]);s(o(.045,.04,1.35,-.3,zS,7),d.stakes.map(([q,ne])=>n(q,ne,0,0,(u()-.5)*.12))),s(c([o(.034,.034,2.9,-.4,US,9),l(.02,.42,.62,.05,2.2,0,L0)]),d.sign.map(([q,ne],oe)=>n(q,ne,0,.12-oe*.3,.015)));let H=new Mt;H.setAttribute("position",new pt(M,3));let te=new Ts(H,new ut({vertexShader:wo,fragmentShader:Eo,uniforms:{...t},transparent:!0,depthWrite:!1}));return te.frustumCulled=!1,r.add(te),r}var ca=[.66,.69,.72,1],fs=[.6,.635,.665,1],D0=[.4,.43,.46,1],Co=[.93,.17,.15,0],Gi=[.98,.98,.98,0],Ad=[.43,.39,.37,2],HS=[.4,.4,.41,5],Rd=[.29,.32,.35,0],pu=[.09,.1,.12,0],VS=[.8,.43,.07,6],GS=[.16,.16,.18,6],N0=[.2,.185,.17,7],WS=xt+`
attribute vec4 color; varying vec4 vC; varying vec3 vW, vN, vO;
void main() {
  vC = color; vO = position; vec4 w = vec4(position, 1.); mat3 m = mat3(modelMatrix);
  vec3 n = normal;
  #ifdef USE_INSTANCING
    mat3 im = mat3(instanceMatrix); w = instanceMatrix * w; n = im * (n / vec3(dot(im[0], im[0]), dot(im[1], im[1]), dot(im[2], im[2])));   // right for stretched things too
  #endif
  vN = m * n; w = modelMatrix * w; vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,qS=xt+`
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
  gl_FragColor = vec4(FIN(c, vW, D), 0.); }`,$n=(i=0,e=0,t=0)=>new W(i,e,t),Cd=i=>()=>(i=i*16807%2147483647)/2147483647,_r=(i,e)=>{let t=i.attributes.position.count,n=new Float32Array(t*4);for(let s=0;s<t;s++)n.set(e,s*4);return i.setAttribute("color",new Rt(n,4)),i},Wt=(i,e,t,n,s,r=10)=>{let a=new Hr(e,i,t,r,1);return a.translate(0,n+t/2,0),_r(a,s)},Dt=(i,e,t,n,s,r,a)=>{let o=new As(i,e,t);return o.translate(n,s,r),_r(o,a)},mu=(i,e,t,n)=>{let s=new Hr(i,i,.012,18);return s.rotateX(Math.PI/2),s.translate(0,e,t),_r(s,n)};function Wi(i){let e=0,t=0;for(let l of i)e+=l.attributes.position.count,t+=l.index?l.index.count:l.attributes.position.count;let n={position:new Float32Array(e*3),normal:new Float32Array(e*3),color:new Float32Array(e*4)},s=new Uint32Array(t),r=0,a=0;for(let l of i){let c=l.attributes.position.count;for(let h in n)n[h].set(l.attributes[h].array,r*(h==="color"?4:3));if(l.index)for(let h of l.index.array)s[a++]=h+r;else for(let h=0;h<c;h++)s[a++]=h+r;r+=c}let o=new Mt;for(let l in n)o.setAttribute(l,new Rt(n[l],l==="color"?4:3));return o.setIndex(new Rt(s,1)),o}var k0=i=>new ut({vertexShader:WS,fragmentShader:qS,uniforms:{...i}}),XS=i=>Wi([Wt(.112,.105,.06,-.02,fs,16),Wt(.092,.082,4.62,-.4,ca,16),Wt(.082,.064,.1,4.22,fs,16),Wt(.064,.048,3.9,4.3,fs,14),Dt(.1,.36,.05,i*.02,.98,.075,fs),Dt(.62,.045,.05,i*.3,8.15,0,fs),Dt(.5,.055,.21,i*.66,8.145,0,D0),Dt(.34,.05,.15,i*.6,8.19,0,D0),Dt(.4,.012,.16,i*.68,8.112,0,[.8,.82,.8,0]),Wt(.095,.095,.1,.55,Gi,16)]),YS=()=>Wi([Wt(.021,.021,.78,-.1,Co,8),Wt(.0225,.0225,.07,.68,Gi,8),Wt(.02,.02,.62,.75,Co,8),Wt(.0215,.0215,.07,1.37,Gi,8),Wt(.018,.016,.36,1.44,Co,8)]),F0=i=>Wi([Wt(.032,.03,2.75,-.3,Rd),Wt(.036,.036,.1,.46,Gi),...i?[Dt(.17,.46,.03,0,2.6,.045,pu),mu(.052,2.71,.064,Gi),mu(.052,2.49,.064,Gi)]:[Dt(.17,.5,.03,0,2.62,.045,pu),Dt(.082,.36,.012,0,2.62,.064,Gi)]]);function $S(i,e,t,n){let s=[.23,.195,.19,5],r=[.78,.78,.76,0],a=[.4,.46,.53,0],o=[1.02,.76,.44,4],l=e*.24,c=[Dt(i,t+.15,e,0,t/2-.075,0,s),Dt(i-.3,6,e-.3,0,-3.1,0,HS),Dt(.5,1.2,.5,i*.2,t+l+.1,0,[.3,.28,.29,0])],h=(p,_,f)=>{let m=new is(p.map(([x,S])=>new Ee(x,S)));c.push(_r(new Rs(m,{depth:_,bevelEnabled:!1}).translate(0,t,-_/2).rotateY(Math.PI/2),f))},g=e/2+.45,d=-.45*(l/(e/2));h([[-e/2,0],[0,l],[e/2,0]],i,s),h([[-g,d],[0,l],[g,d],[g,d+.12],[0,l+.12],[-g,d+.12]],i+.9,s),h([[-g-.06,d+.1],[0,l+.1],[g+.06,d+.1],[g,d+.4],[0,l+.46],[-g,d+.4]],i+1,[.85,.9,.95,3]);let u=(p,_,f,m)=>{for(let x of[Dt(1.16,1.12,.05,0,0,0,r),Dt(.96,.92,.07,0,0,0,m?o:a),Dt(.06,.92,.09,0,0,0,r)])c.push(x.rotateY(f).translate(p,t*.55,_))};for(let p=-i/2+1.4;p<i/2-1;p+=2.6)for(let _ of[-e/2,e/2])u(p,_,0,n&&p<-i/2+3);return u(-i/2,0,Math.PI/2,n),Wi(c)}var ZS=[.93,.74,.12,0],U0=[.3,.26,.24,2],KS=()=>Wi([Dt(.118,.92,.028,0,.34,0,VS),Dt(.122,.165,.032,0,.72,0,GS)]),JS=()=>{let i=[Dt(4.6,.16,.16,0,8.3,0,U0)];for(let e of[-1.75,1.75])i.push(Wt(.15,.11,9.6,-.6,U0,9).translate(e,0,0));for(let e of[-2.15,0,2.15])i.push(Wt(.05,.06,.5,7.72,[.42,.33,.3,0],8).translate(e,0,0));return Wi(i)},O0=i=>{let e=[Wt(.03,.03,2.85,-.4,ca,10)];if(i==="limit")e.push(mu(.36,2.05,.04,Co),mu(.275,2.05,.052,Gi),Dt(.22,.045,.012,0,2.05,.058,pu)),e.push(Dt(.4,.4,.02,0,0,0,Gi).rotateZ(Math.PI/4).translate(0,1.32,.04),Dt(.3,.3,.02,0,0,0,ZS).rotateZ(Math.PI/4).translate(0,1.32,.052));else{let t=[.2,.21,.23,0],n=[.05,.055,.06,0],s=[.42,.43,.4,0];e.length=0;for(let r of[-.85,.85])e.push(Wt(.06,.06,2.2,-.4,ca,10).translate(r,0,0));e.push(Dt(3,1.25,.14,0,2.38,0,t),Dt(2.76,.2,.02,0,2.82,.075,s),Dt(1.98,.46,.02,-.38,2.38,.075,n),Dt(.56,.46,.02,1.02,2.38,.075,n),Dt(2.76,.22,.02,0,1.94,.075,[.24,.25,.27,0])),e.push(Dt(.34,.46,.26,.85,.42,.02,fs),Wt(.012,.012,.28,3,ca,6).translate(-.82,0,0),Wt(.016,.016,.16,3,ca,6).translate(.72,0,0),Dt(.09,.09,.09,.72,3.2,0,fs))}return Wi(e)},Ld=i=>{let e=new Ka(1,i),t=e.attributes.position,n=$n();for(let r=0;r<t.count;r++){n.fromBufferAttribute(t,r);let a=1+.16*Math.sin(n.x*3.1+1.3)*Math.sin(n.y*2.3+.4)+.12*Math.sin(n.z*4.3+n.x*1.7);t.setXYZ(r,n.x*a,n.y*a,n.z*a)}let s=e.attributes.normal;for(let r=0;r<t.count;r++)n.fromBufferAttribute(t,r).normalize(),s.setXYZ(r,n.x,n.y,n.z);return e},jS=()=>Wi([Wt(.055,.04,10.2,-.3,ca,8),Dt(1.2,.04,.04,0,9.4,0,fs),Wt(.06,.06,.16,9.42,pu,8).translate(-.58,0,0),Dt(.05,.26,.3,.58,9.55,0,Gi),Dt(.62,.5,.05,0,2.5,.12,[.1,.12,.2,0]),Dt(.4,.5,.24,0,1.6,.14,fs)]);function QS(i,e,t,n,s,r){let a=Cd(4711),o=[],l=e.s0+(e.n-4)*e.step;for(let R of(i.extra||{}).posts||[])if(R>e.s0+6&&R<l)for(let E of[-1,1])o.push(n(R,E*3.41,-.02,E>0?0:Math.PI,(a()-.5)*.07));s(KS(),o),s(O0("limit"),[n(372,5.4,0,0,.02)]),s(O0("board"),[n(228,9.5,0,0,0)]);let c=[_r(Ld(0),N0),_r(Ld(1),N0)],h=new ht,g=$n(0,1,0),d=new Map,u=r.children.length;for(let[R,E,D,F,O,N,B,k,j]of Fm(i,e,Te.PAL[0].sun.clone().normalize())){let U=Math.floor(j/80)*2+(F>.085?1:0);d.has(U)||d.set(U,[]),d.get(U).push(new Ze().compose($n(R,E+F*(.86-B),D),h.setFromAxisAngle(g,O),$n(F*N,F*B,F*k)))}for(let[R,E]of d)s(c[R&1],E),r.children[r.children.length-1].userData.from=Math.floor(R/2)*80;let p=r.children.slice(u);r.userData.tick=R=>{for(let E of p)E.visible=E.userData.from>R-110&&E.userData.from<R+300};let _=i.extra||{};for(let R of _.mast||[])s(jS(),[n(R.s,R.d,0,.6,0)]);let f=[],m=[],x=R=>15+2.5*Math.sin(R*.011),S=[];for(let R=938;R<1570;R+=4)f.push(n(R,x(R),0,0,(a()-.5)*.08)),S.push([R,x(R)]);s(Wt(.045,.04,1.35,-.3,Ad,7),f);for(let R=0;R<S.length-1;R++)for(let E of[.34,.66,.98]){let D=e.at(S[R][0],S[R][1],E,$n()),F=e.at(S[R+1][0],S[R+1][1],E,$n());m.push(D.x,D.y,D.z,F.x,F.y,F.z)}let M=(_.towers||[]).map(R=>{let E=Math.abs(R.d)<11?R.d<0?-11.5:11.5:R.d;return Math.abs(E)<168&&R.s>e.s0+6&&R.s<l?e.at(R.s,E,0,$n()):$n(R.x,R.y+e.m*R.z+e.lift(R.x,R.y,R.z),R.z)}),T=[],b=new ht,v=1.17,y=1.6,L=$n(v,y,v);M.forEach((R,E)=>{let D=M[Math.max(0,E-1)],F=M[Math.min(M.length-1,E+1)];R.yaw=Math.atan2(F.x-D.x,F.z-D.z),T.push(new Ze().compose(R,b.setFromEuler(new hn(0,R.yaw,0)),L))}),s(JS(),T);for(let R=0;R<M.length-1;R++)for(let E of[-2.15,0,2.15]){let D=B=>$n(B.x+E*v*Math.cos(B.yaw),B.y+7.72*y,B.z-E*v*Math.sin(B.yaw)),F=D(M[R]),O=D(M[R+1]),N=F.distanceTo(O)*.022;for(let B=0;B<12;B++)for(let k of[B,B+1]){let j=k/12,U=F.clone().lerp(O,j);m.push(U.x,U.y-4*j*(1-j)*N,U.z)}}let w=new Mt;w.setAttribute("position",new pt(m,3));let P=new Ts(w,new ut({vertexShader:wo,fragmentShader:Eo,uniforms:{...t},transparent:!0,depthWrite:!1}));return P.frustumCulled=!1,r.add(P),r}function B0(i,e,t){let n=new mn,s=Cd(77+e.k*991),r=k0(t),a=$n(),o=e.s0+4,l=e.s0+(e.n-4)*e.step,c=(f,m,x=0,S=0,M=0)=>(e.at(f,m,x,a),new Ze().compose(a,new ht().setFromEuler(new hn(0,S-e.path(f).th,0)).multiply(new ht().setFromAxisAngle($n(0,0,1),M)),$n(1,1,1))),h=(f,m)=>{if(!m.length)return;let x=new ka(f,r,m.length);m.forEach((S,M)=>x.setMatrixAt(M,S)),x.frustumCulled=!1,n.add(x)},g=(f,m,x)=>{for(let S=Math.ceil(o/f)*f+m;S<l;S+=f)x(S,i.edges(S))};if(os)return QS(i,e,t,c,h,n);if(nn)return I0({W:i,S:e,U:t,at:c,put:h,group:n,random:Cd,tools:{tube:Wt,box:Dt,merge:Wi,paint:_r,roundStone:Ld}});let d=[],u=[],p=[],_=[];if(e.k<2?(g(43,12,(f,m)=>d.push(c(f,e.k===0?Math.max(m[1],2.6)+2.15:Math.min(m[0],-2.9)-1.7))),g(20.5,0,(f,m)=>{let x=(s()-.5)*2;u.push(c(f+x,Math.max(m[1],2.5)+.85+s()*.25,0,0,-.1-s()*.1),c(f+6+x,Math.min(m[0],-2.6)-.95-s()*.3,0,0,.13+s()*.13))})):(g(25,0,(f,m)=>{s()>.55&&u.push(c(f+s()*6,Math.min(i.edges(f)[0],-2.6)-1.5,0,0,.05+s()*.16))}),g(12.5,0,(f,m)=>{p.push(c(f,Math.max(m[1],2.8)+.95,0,0,(s()-.5)*.02)),_.push(c(f+4,Math.min(m[0],-2.8)-1.05,0,0,(s()-.5)*.03))})),h(XS(e.k===0?-1:1),d),h(YS(),u),h(F0(!1),p),h(F0(!0),_),e.k===0){let f=[],m=[],x=[];for(let M=-40;M<l;M+=46){let T=33+3*Math.sin(M*.02);f.push(c(M,T)),m.push(e.at(M,T,6.75,$n()))}h(Wi([Wt(.11,.08,7.4,-.4,Ad,9),Dt(1.5,.1,.1,0,6.7,0,Ad),Wt(.03,.03,.16,6.75,Rd,6).translate(-.65,0,0),Wt(.03,.03,.16,6.75,Rd,6).translate(.65,0,0)]),f);for(let M=0;M<m.length-1;M++)for(let T of[-.65,.65])for(let b=0;b<8;b++)for(let v of[b,b+1]){let y=v/8,L=m[M].clone().lerp(m[M+1],y);x.push(L.x+T,L.y+.12-4*y*(1-y)*.9,L.z)}let S=new Mt;S.setAttribute("position",new pt(x,3)),n.add(new Ts(S,new ut({vertexShader:wo,fragmentShader:Eo,uniforms:{...t},transparent:!0,depthWrite:!1})))}for(let[f,m,x,S,M,T,b,v]of td[e.k])h($S(M,T,b,v),[c(f,m,-.12,S)]);return n}function z0(i,e,t,n,s){let r=new mn,a=i.edges(n),o=a[0]-1.3,l=a[1]+1.3,c=l-o,h=k0(t),g=Wt(.06,.06,4.6,-.3,Co,12);for(let m of[o,l]){let x=new mt(g,h);e.at(n,m,0,x.position),r.add(x)}let d=document.createElement("canvas");d.width=1024,d.height=160;let u=d.getContext("2d"),p=new za(d);p.anisotropy=8;let _=()=>{u.fillStyle="#b3202a",u.fillRect(0,0,1024,160),u.fillStyle="#f3f6fa",u.font='700 118px "Barlow Condensed","Arial Narrow",Arial,sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText(Pe(s),512,86);for(let m=0;m<6;m++)for(let x=0;x<4;x++)(m+x)%2&&(u.fillRect(m*27,x*40,27,40),u.fillRect(1024-(m+1)*27,x*40,27,40));p.needsUpdate=!0};_();let f=new mt(new ss(c,c*.155,40,1),new ut({vertexShader:s0,fragmentShader:r0,uniforms:{...t,uFl:{value:p}},side:Zt}));return e.at(n,(o+l)/2,3.85,f.position),f.rotation.y=-e.path(n).th,r.add(f),r.userData.relabel=_,r}var eb=xt+`
attribute vec4 aI, aJ, aK; // foot + size | picture (x, y, w, h) | ground slope x, z, phase, width
varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.1 + aK.z * 40.) * .6 + sin(uTime * 5.3 + aK.z * 90.) * .4; q.x += sway * (.006 + .010 * uAtm.z) * q.y * q.y;
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .12; // a little towards the viewer, so snow bumps do not cut it
  vW = w; float u = fract(aK.z * 7.3) < .5 ? position.x + .5 : .5 - position.x; vUv = aJ.xy + vec2(u, position.y) * aJ.zw; vFade = smoothstep(260., 170., D) * smoothstep(1.2, 2.6, D); vTone = .84 + .32 * fract(aK.z * 13.1);
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,tb=xt+na+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW; varying float vFade, vTone;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard;
  vec3 c = lin(t.rgb) * lin(uNearSnow) * 1.12 * vTone; gl_FragColor = vec4(FIN(c, vW, length(vW - uCam)), 1.); }`,nb=xt+Qh+`
attribute vec4 aI, aJ, aK, aL; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() {
  vec3 to = uCam - aI.xyz; float D = length(to.xz); vec2 f = to.xz / max(D, .01), r = vec2(f.y, -f.x); vec2 q = vec2(position.x * aK.w, position.y * aI.w);
  float sway = sin(uTime * 2.3 + aK.z * 40. + aI.x * .35) * .6 + sin(uTime * 5.9 + aK.z * 90.) * .4; q.x += (sway * (.010 + .025 * uAtm.z)) * q.y * (aL.w > .5 ? 1. : q.y * .06);
  vec3 w = aI.xyz + vec3(r.x * q.x, q.y, r.y * q.x); w.y += dot(aK.xy, r * q.x); w += vec3(f.x, 0., f.y) * .10;
  vW = w; vUv = aJ.xy + vec2(position.x + .5, position.y) * aJ.zw; vFade = smoothstep(aL.z, aL.z * .72, D) * smoothstep(1., 2.2, D);
  vec3 F = sideAt(aL.x, aL.y); vC = (aL.w < 0. ? vec3(.92, 1., 1.06) * -aL.w : mix(vec3(1.), clamp(F / vec3(.57, .35, .155), .25, 1.7), aL.w)) * (.86 + .28 * fract(aK.z * 13.1)) * 1.4;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.); if (vFade <= 0.) gl_Position = vec4(9., 9., 9., 1.); }`,ib=xt+na+`
uniform sampler2D uPl; uniform float uBias, uFrame; varying vec2 vUv; varying vec3 vW, vC; varying float vFade;
void main() { vec4 t = texture(uPl, vUv, uBias); if (t.a * vFade <= ign(gl_FragCoord.xy + uFrame * 5.588) * .98 + .01) discard; gl_FragColor = vec4(lin(t.rgb) * vC, 0.); }`,sb=i=>()=>(i=i*16807%2147483647)/2147483647,Pd=(i,e)=>[i*512,e*256,512,256],rb={scrub:[[0,0],[1,0],[2,0],[3,0]].map(i=>[...Pd(...i),1.7,.85]),heather:[[0,1],[1,1],[2,1],[3,1]].map(i=>[...Pd(...i),1.4,.7]),straw:[[0,2],[1,2],[2,2],[3,2]].map(i=>[...Pd(...i),1.2,.6]),belt:[[0,768,1024,256,3.4,.85],[1024,768,1024,256,3.4,.85]],birch:[0,1,2,3].map(i=>[i*512,1024,512,512,2.4,2.4])},ab={tuft:[0,1,2,3].map(i=>[i*512,0,512,256,1.3,.65]),sward:[0,1].map(i=>[i*1024,256,1024,256,3.4,.85]),poplar:[0,1,2,3].map(i=>[i*512,512,512,512,9,9]),bush:[0,1,2].map(i=>[i*512,1024,512,512,2.4,2.4]),scrub:[0,1].map(i=>[1536,1024+i*256,512,256,1.7,.85])},ob={tuft:110,sward:230,scrub:700,bush:700,poplar:1200},lb={scrub:.62,bush:.6,poplar:.5},cb=({ot:i,otData:e})=>(t,n)=>{let s=Math.min(Math.max(Math.round((t-i.t0)/i.dt),0),i.n-1),r=Math.round((n-i.d0)/i.dd);return r<0||r>=i.m?0:e[s*i.m+r]/255};function H0(i,e,t,n,s){let r=sb(131+e.k*77),a=[],o=new W,l=new W,c=new W,h=2048,g=1536,d=e.s0+2,u=e.s0+(e.n-4)*e.step,p=(T,b,v,y,L=.02)=>{let w=(nn?ab:rb)[T],P=w[r()*w.length|0];e.at(b,v,-L*y,o),e.at(b,v-.6,0,l),e.at(b,v+.6,0,c);let R=e.path(b).th,E=(c.y-l.y)/1.2;e.at(b-.6,v,0,l),e.at(b+.6,v,0,c);let D=(c.y-l.y)/1.2,F=Math.cos(R),O=Math.sin(R);a.push([b,o.x,o.y,o.z,P[5]*y,P[0]/h,(P[1]+P[3])/g,P[2]/h,-P[3]/g,E*F+D*O,E*O-D*F,r(),P[4]*y,b,v,ob[T],T==="tuft"||T==="sward"?.8:-lb[T]])},_=(T,b,v,y)=>{for(let L=d;L<u;L+=T)for(let w=b;w<v;w+=T){let P=L+r()*T,R=w+r()*T;y(P,R,Dm(e.k,P,R),r())}};if(nn){let T=cb(i.meta.grass),b=yn?.6:1,v=(y,L,w,P)=>{for(let R of[-1,1])for(let E=d;E<u;E+=y)for(let D=L;D<w;D+=y){let F=E+r()*y,O=R*(D+r()*y);P(F,O,T(F,O)*b,r())}};v(.8,4.75,9,(y,L,w,P)=>P<w*.62&&p("tuft",y,L,.42+r()*.45,.05)),v(1.2,9,22,(y,L,w,P)=>P<w*.55&&p(r()<.45?"sward":"tuft",y,L,.5+r()*.45,.06)),v(2.3,22,58,(y,L,w,P)=>P<w*.5&&p("sward",y,L,.75+r()*.5,.07));for(let[y,L,w,P]of(i.extra||{}).plants||[])p(y,L,w,P,.03)}else if(e.k===0){_(1.25,8,52,(T,b,[v,y],L)=>{L<v*.78?p(r()<.8?"straw":"heather",T,b,.62+r()*.75):L<y*.16&&p("heather",T,b,.6+r()*.5,.06)}),_(1.5,-84,-11,(T,b,[v,y],L)=>{L<v*.8?p(r()<.3?"scrub":"heather",T,b,.7+r()*.6):L<y*.14&&p("heather",T,b,.55+r()*.5,.06)});for(let T=d;T<u;T+=9)r()<.16&&p("birch",T,-(9+r()*34),.55+r()*.45),r()<.1&&p("birch",T,14+r()*30,.5+r()*.4)}else if(e.k===1){_(1.55,8,50,(T,b,[v,y],L)=>{L<v*.95?p(r()<.55?"belt":"scrub",T,b,.72+r()*.5):L<y*.3&&p(r()<.4?"scrub":"heather",T,b,.5+r()*.5,.07)}),_(1.7,-72,-8.5,(T,b,[,v],y)=>{y<v*.26&&p(r()<.25?"scrub":"heather",T,b,.55+r()*.6,.07)});for(let T=d;T<u;T+=8)r()<.34&&p("birch",T,15+r()*46,.6+r()*.6),r()<.12&&p("birch",T,-(12+r()*40),.5+r()*.4)}else{_(1.7,-70,70,(T,b,[,v],y)=>{Math.abs(b)>8&&y<v*.24&&p(r()<.4?"scrub":"heather",T,b,.55+r()*.65,.05)});for(let T=d;T<u;T+=8)r()<.24&&p("birch",T,(r()<.55?1:-1)*(8+r()*34),.5+r()*.5)}let f=40,m=[],x=new mn,S={value:0},M=new ut({vertexShader:nn?nb:eb,fragmentShader:nn?ib:tb,uniforms:{...t,uPl:{value:n},uFrame:S,...nn?Jc(i.meta,s):null},side:Zt});for(let T of a)(m[Math.floor((T[0]-e.s0)/f)]??=[]).push(T);return m.forEach((T,b)=>{T.sort((w,P)=>w[0]-P[0]);let v=T.length,y=new sr;y.setAttribute("position",new pt([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),y.setIndex([0,1,2,0,2,3]),y.instanceCount=v,[["aI",1],["aJ",5],["aK",9],...nn?[["aL",13]]:[]].forEach(([w,P])=>y.setAttribute(w,new Ni(Float32Array.from({length:v*4},(R,E)=>T[E>>2][P+(E&3)]),4)));let L=new mt(y,M);L.frustumCulled=!1,L.renderOrder=1+b*.01,L.userData.s=e.s0+b*f,x.add(L)}),{group:x,count:a.length,update(T){S.value=(S.value+1)%1024;for(let b of x.children)b.visible=b.userData.s+f>T+1&&b.userData.s<T+(nn?900:262)}}}var kd=["ruzgar","hava","asfalt","kar","kayma","savrulma","mont"].map(i=>["ses/"+i,i]);Te.id==="h3"&&kd.push(["h3/deniz","deniz"]);var gu=24e3,Bd={on:.5,low:.17,off:0},ub={on:"low",low:"off",off:"on"},ms=Bd[vt.get("ses")]===void 0?"on":vt.get("ses"),Kt=null,ua,xu=null,Bs=null,X0,zd,Y0=0,Id=!1,ks=0,Dd=0,Nd=!1,V0=0,G0=0,Fd=0,W0=-1,vu=1,Ud=0;function $0(){let i=window.OfflineAudioContext||window.webkitOfflineAudioContext,e=async t=>new i(2,1,gu).decodeAudioData(await Bi(t+".mp3"));xu=(async()=>{let t=await cs("ses/liste.json"),[n,...s]=await Promise.all([e("ses/tek"),...kd.map(([o])=>e(o))]);X0=n,zd=t.ones;let r=n.getChannelData(0),a=0;for(;a<gu&&Math.abs(r[a])<.35;)a++;return Y0=a<gu?a/gu:0,kd.map(([,o],l)=>[o,s[l],t.loops[o].P])})(),xu.catch(()=>{})}var ha=(i,e)=>(i.connect(e),i);function hb(i,e,t,n,s=0){let r=ha(Kt.createBiquadFilter(),n);return r.type=i,r.frequency.value=e,r.Q.value=t,r.gain.value=s,r}function Z0(i,e){if(!i||!Kt.createStereoPanner)return e;let t=ha(Kt.createStereoPanner(),e);return t.pan.value=i,t}function db(i){Bs={};for(let[e,t,n]of i){let s=ha(Kt.createGain(),e==="deniz"?Z0(.45,ua):ua),r=Kt.createBufferSource(),a=s,o=null;(e==="ruzgar"||e==="hava"||e==="deniz")&&(a=o=hb("lowpass",800,.4,s)),s.gain.value=0,r.buffer=t,r.loop=!0,r.loopStart=.12,r.loopEnd=.12+n,r.connect(a),r.start(0,.12+Math.random()*n),Bs[e]={gain:s.gain,rate:r.playbackRate,cut:o?.frequency}}}function ps(i,e,t=1,n=0,s=0){if(!Kt||!zd||ms==="off")return;let[r,a]=zd[i],o=Kt.createBufferSource(),l=ha(Kt.createGain(),Z0(s,ua));o.buffer=X0,o.playbackRate.value=t,l.gain.value=e,o.connect(l),o.start(Kt.currentTime+n,Y0+r,a+.02)}var Mr=i=>Math.floor(Math.random()*i),qi=(i,e)=>i*(1+(Math.random()*2-1)*e),An=(i,e,t)=>i&&i.setTargetAtTime(e,Kt.currentTime,t),Od=i=>Math.sin(i*127.1+311.7)*43758.5453%1,q0=i=>{let e=Math.floor(i),t=i-e;return Math.abs(Od(e))+(Math.abs(Od(e+1))-Math.abs(Od(e)))*t*t*(3-2*t)},fb=i=>.6*q0(i/62)+.4*q0(i/15+40),fn={get level(){return ms},start(){if(Kt){Kt.resume();return}try{Kt=new(window.AudioContext||window.webkitAudioContext);let i=ha(Kt.createDynamicsCompressor(),Kt.destination);i.threshold.value=-10,i.knee.value=10,i.ratio.value=10,i.attack.value=.004,i.release.value=.22,ua=ha(Kt.createGain(),i),ua.gain.value=Bd[ms],xu?.then(db).catch(()=>{})}catch{Kt=null}},ready:()=>xu?.then(()=>new Promise(i=>setTimeout(i))),get state(){return{ctx:Kt?.state,level:ms,lanes:Bs&&Object.fromEntries(Object.entries(Bs).map(([i,e])=>[i,+e.gain.value.toFixed(3)]))}},wake(){Kt?.state==="suspended"&&!document.hidden&&Kt.resume()},toggle(){return ms=ub[ms],vt.set("ses",ms),Kt&&An(ua.gain,Bd[ms],.05),ms},quiet(){if(Id=!1,Bs)for(let i of Object.values(Bs))An(i.gain,0,.12)},sleep(i){Kt&&(i?(fn.quiet(),setTimeout(()=>document.hidden&&Kt.suspend(),250)):Kt.resume())},update({on:i,over:e,v:t,snow:n,deep:s,wind:r,gust:a,brake:o,fall:l,push:c,ph:h,tuck:g,steer:d,slip:u,s:p}){if(!Bs)return;if(!i){Id&&fn.quiet();return}Id=!0;let _=Kt.currentTime,f=l>0,m=je(Math.max(n,s),0,1),x=je(t/22,0,1.35),S=e&&t<1?.45:1,M=je(.3*r+.7*a,0,1),T=je(t/26,0,1.15)**2,b=ct(.8,12,t),v=Math.min(1,Math.abs(ks)),y=Bs,L=t*.12+m*1.2+ks*.7;if(vu+=(je(Math.abs(L-Ud)*30,0,1)-vu)*(Math.abs(L-Ud)*30>vu?.12:.0035),Ud=L,An(y.ruzgar.gain,(.2+.95*M)*S,.35),An(y.ruzgar.cut,600+2600*M,.35),An(y.hava.gain,T*(1-.4*g),.18),An(y.hava.cut,380+2e3*T*(1-.45*g),.18),An(y.mont.gain,ct(7,26,t)*.5*(1-.6*g)+(t>.5?.2:.08)*a,.25),An(y.mont.rate,.75+.3*x,.3),An(y.asfalt.gain,f?0:(1-m)**1.2*x**1.1*(.5+.75*fb(p))*(.72+.28*vu)*(1-.6*o)*(1+.1*g+.2*v),.06),An(y.asfalt.rate,.4+.6*x,.08),An(y.kar.gain,f?0:m*x**.9*.8*(1-.4*o),.07),An(y.kar.rate,.6+.5*x,.1),An(y.kayma.gain,f?0:(o*ct(1.5,10,t)*.75+.16*v**2*ct(11,24,t))*(1-m),.05),An(y.kayma.rate,.78+.25*x,.1),An(y.savrulma.gain,b*(f?.3+.45*m:m*Math.max(o*.8,ct(.06,.24,Math.abs(u))*.75,s*.6)),.06),An(y.savrulma.rate,.85+.2*x,.1),y.deniz){let R=ct(200,1500,p);An(y.deniz.gain,(.5+.5*R)*(1-.35*je(x,0,1))*S,.5),An(y.deniz.cut,900+2600*R,.5)}let w=h%1;c>.3&&!f&&G0<.06&&w>=.06&&w<.5&&ps((m>.45?"kadim":"adim")+Mr(3),qi(.55,.25),qi(1,.1),0,.12),G0=w,ks+=(d-ks)*.12;let P=Nd?g>.35:g>.65;if(!f&&t>4&&_>V0&&(Math.abs(ks-Dd)>.75||P!==Nd)?(ps("hisirti"+Mr(3),qi(.35+.45*x,.2),qi(1,.1),0,je(ks,-1,1)*.3),V0=_+.5,Dd=ks,Nd=P):Math.abs(ks)<.15&&(Dd*=.95),Math.abs(p-W0)>30&&(Fd=p+8),W0=p,p>Fd&&(Fd=p+18+60*Math.random()**1.6,m<.5&&!f&&t>2.5)){let R=qi(.45,.35)*je(t/16,.3,1.1),E=qi(1,.08),D=(Math.random()-.5)*.4;ps("ek"+Mr(3),R,E,0,D),ps("ek"+Mr(3),R*.8,E*.97,.62/t,D)}},beep(i){ps(i?"basla":"say",1)},knock(){let i=.02,e=.9;for(let t=0,n=Mr(3);t<5;t++)ps("tahta"+(n+t)%3,e,qi(1,.09),i,(Math.random()-.5)*.7),i+=qi(.1+.05*t,.3),e*=qi(.55,.15)},thud(){ps("govde"+Mr(2),.8,qi(1,.07)),ps("hisirti"+Mr(3),1.1,.85,.09)},finish(i){ps(i?"bitis":"sure",1,1,.12)}};var at=i=>document.getElementById(i),pb=["load","menu","pause","end","maps","board","room"],K0=i=>mo()||at(i).focus({preventScroll:!0});function J0(){let i={},e=[0,0,0],t="",n=!1,s=null,r="on",a=null,o=0,l=0,c=0;for(let[u,p]of[["go","start"],["resume","resume"],["again","again"],["snd","mute"],["maps1","maps"],["maps2","maps"],["bp","pause"],["again2","again"],["maps3","maps"]])at(u).addEventListener("click",_=>{i[p]?.(),_.currentTarget.blur()});at("retry").addEventListener("click",()=>location.reload());let h={on(u,p){i[u]=p},progress(u){u=Math.min(1,u),at("bar").style.width=Math.round(u*100)+"%",at("pct").textContent=Pe("load",Math.round(u*100))},fail(u=""){at("pct").textContent=Pe(u?"fail_"+u:"fail"),at("retry").hidden=!u},show(u){clearTimeout(o),clearTimeout(l);let p=at("load"),_=u==="menu"&&!p.hidden;for(let f of pb)at(f).hidden=f!==u;document.documentElement.dataset.scr=u,p.classList.toggle("out",_),_&&(p.hidden=!1,l=setTimeout(()=>p.hidden=!0,700)),at("hud").hidden=["load","menu","maps","board","room"].includes(u),at("bl").hidden=u==="end"||u==="pause",u==="menu"&&K0("go")},choose(){for(let u of Object.keys(hr)){let p=parseFloat(vt.get(_o(u)))||u==="no"&&parseFloat(vt.get("best"))||null;at("b-"+u).dataset.best=p?qn(p):""}g(),h.show("maps")},best(u){a=u,at("best").textContent=u?Pe("best",qn(u)):""},sound(u){r=u,at("snd").textContent=Pe("s_"+u)},toast(u){let p=at("toast");p.textContent=u,p.classList.add("on"),clearTimeout(c),c=setTimeout(()=>p.classList.remove("on"),1300)},count(u){if(u===t)return;t=u;let p=at("count");p.textContent=u,p.classList.remove("pop"),p.offsetWidth,u&&p.classList.add("pop")},hud(u){let p=Math.max(0,u.time),_=u.deep>.1?"deep":u.snow>.5?"ice":"grip",f=(S,M)=>{let T=at(S);T.textContent!==M&&(T.textContent=M)};f("time",qn(p)),f("spd",String(Math.round(u.v))),f("grip",Pe(_==="deep"&&nn?"h3deep":_)),f("bu",Pe(u.push?"b_push":"b_tuck")),at("grip").className=_,f("where",Pe(u.scene));let m=Math.max(u.gust,u.gustSoon),x=at("wind");if(n=n?m>.3:m>.5,x.hidden===n&&(x.hidden=!n),n){let S=u.gust>.42?"now":"soon";x.className!==S&&(x.className=S),f("windt",Pe(m>.8?"gust2":"gust")),s!==u.windAng&&x.style.setProperty("--wa",(s=u.windAng)+"deg")}at("fill").style.width=Math.min(100,Math.max(0,u.s*100)).toFixed(1)+"%";for(let S=0;S<3;S++){let M=at("gm"+S),T=u.others[S];M.hidden=!T,T&&(M.style.left=Math.min(100,Math.max(0,T.s*100)).toFixed(1)+"%")}if(at("gap").hidden=!u.gap,u.gap){let S=Math.round(u.gap.by*10)/10;f("gap",`${u.gap.rank?u.gap.rank.join("/")+"  ":""}${u.gap.name} ${S>0?"+":S<0?"\u2212":""}${qn(Math.abs(S))}`),at("gap").className=S>0?"late":""}["j1","j2"].forEach((S,M)=>{at(S).hidden=u.joins[M]===void 0,u.joins[M]!==void 0&&(at(S).style.left=u.joins[M]*100+"%")})},tags(u){let p=[];for(let _ of u){let f=at("tag"+_.i);if(f.style.opacity=_.on.toFixed(2),!(_.on>0))continue;let m=_.x*innerWidth,x=(e[_.i]||=f.firstChild.offsetWidth)/2+3,S=_.y*innerHeight;for(let M of p)Math.abs(M.x-m)<M.w+x&&Math.abs(M.y-S)<19&&(S=M.y-19);p.push({x:m,y:S,w:x}),f.style.transform=`translate(${m.toFixed(1)}px,${S.toFixed(1)}px)`}},along(u){for(let p=0;p<3;p++){let _=at("tag"+p);_.firstChild.textContent=u[p]?.name||"",e[p]=0,_.style.opacity=0;for(let f of[_,at("gm"+p)])f.style.setProperty("--c",u[p]?.css||"#8fcaff")}},async share(u,p){try{navigator.share&&matchMedia("(pointer:coarse)").matches?await navigator.share({title:Pe("title"),text:u,url:p}):(await navigator.clipboard.writeText(`${u} ${p}`),h.toast(Pe("shared")))}catch{}},meter(u){at("olc").textContent=u},end(u,p){at("etitle").textContent=Pe(u.ok?u.rec?"rec":"done":"late"),at("ebig").textContent=u.ok?Pe("sec",qn(u.t,2)):Pe("left",Math.round(u.left)),at("e1").textContent=Math.round(u.avg)+" "+Pe("kmh"),at("e2").textContent=String(u.falls),at("e3").textContent=Math.round(u.top)+" "+Pe("kmh"),at("e4").textContent=u.best?Pe("sec",qn(u.best,2)):"\u2013",o=setTimeout(()=>{if(p)return p();h.show("end"),K0("again")},u.ok?1100:300)}},g=()=>{document.documentElement.lang=vo(),document.title=Pe("title")+(po?" \xB7 "+Pe(Te.id+"_name"):"");for(let u of document.querySelectorAll("[data-t]"))u.textContent=Pe(u.dataset.t.replace("@",Te.id+"_"));for(let u of document.querySelectorAll("[data-best]"))u.textContent=u.dataset.best?Pe("bestm",u.dataset.best):Pe("nobest");at("bp").ariaLabel=Pe("pause"),at("bu").textContent=Pe("b_push"),at("how1").textContent=Pe($c()?"how1r":"how1");for(let u of["side","side2"])at(u).textContent=Pe("side"+ +$c());for(let u of["full","full2"])at(u).textContent=Pe(ls.on?"full1":"full"),at(u).hidden=pm;h.sound(r),h.best(a)};g();for(let u of["side","side2"])at(u).addEventListener("click",()=>{dm(),g()});let d=u=>at("inst").classList.toggle("on",u);for(let u of["full","full2"])at(u).addEventListener("click",()=>{if(!ls.can)return d(!0);vt.set("tam",ls.on?0:1),ls.set(!ls.on)});at("instok").addEventListener("click",()=>d(!1));for(let u of["fullscreenchange","webkitfullscreenchange"])document.addEventListener(u,g);for(let u of["lang","lang2"])at(u).addEventListener("click",p=>{ym(vo()==="tr"?"en":"tr"),g(),i.lang?.(),p.currentTarget.blur()});return at("time").textContent=qn(0),h}var Lo=i=>document.getElementById(i);function j0(i){let e=Lo("pad"),t=Lo("knob"),n=Lo("hold"),s=Lo("bu"),r=Lo("bd"),a=null,o=0,l=0,c=null,h=()=>je(innerWidth*.075,46,74);function g(m){let x=h(),S=m-o;Math.abs(S)>x*1.35&&(o=m-Math.sign(S)*x*1.35,S=m-o);let M=je(S/x,-1,1),T=Math.max(0,Math.abs(M)-.06)/.94,b=T**1.25;i.r=M>0?b:0,i.l=M<0?b:0,t.style.setProperty("--x",(M*x*.8).toFixed(1)+"px")}function d(){a=null,i.l=i.r=0,t.classList.remove("on")}e.addEventListener("pointerdown",m=>{m.preventDefault(),a=m.pointerId,o=m.clientX;let x=e.getBoundingClientRect();t.style.left=m.clientX-x.left+"px",t.style.top=m.clientY-x.top+"px",t.classList.add("on"),f(e,m),g(m.clientX),++l>6&&e.classList.add("known")}),e.addEventListener("pointermove",m=>m.pointerId===a&&g(m.clientX));let u=(m,x)=>{let S=m.getBoundingClientRect();return Math.hypot(x.clientX-S.left-S.width/2,x.clientY-S.top-S.height/2)/(S.width/2)};function p(m){i.u=m===s?1:0,i.d=m===r?1:0,s.classList.toggle("on",m===s),r.classList.toggle("on",m===r)}let _=m=>p(u(r,m)<1.9&&u(r,m)<u(s,m)?r:s);n.addEventListener("pointerdown",m=>{m.preventDefault(),c=m.pointerId,f(n,m),_(m)}),n.addEventListener("pointermove",m=>m.pointerId===c&&_(m));function f(m,x){try{m.setPointerCapture(x.pointerId)}catch{}}for(let[m,x,S]of[[e,()=>a,d],[n,()=>c,()=>{c=null,p(null)}]]){for(let M of["pointerup","pointercancel","lostpointercapture"])m.addEventListener(M,T=>T.pointerId===x()&&S());m.addEventListener("touchstart",M=>M.cancelable&&M.preventDefault(),{passive:!1}),m.addEventListener("contextmenu",M=>M.preventDefault())}return{release(){d(),c=null,p(null)}}}var sn=W,Yd=window.__dbgMode|0,mb=1/180,Io=Te.PAL,cg=document.getElementById("c"),Nt=J0(),bi=new Bn(36,1,.12,Te.far||9e3),_u=new Nn,Jd=new Nn,cn,st,jt,vs,de,Sr,ln,$i,$d,pa,Mn,Rn,Su=[],ug=[],Hn=null,wi,Gs,Xt;async function gb(){let i=await xm(x=>Nt.progress(x*.9))?.9:0,e=0,t=25,n=0,s=()=>Nt.progress(n=Math.max(n,i+(1-i)*++e/Math.max(t,e)));cn=new Wc({canvas:cg,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1,depth:!1});{let x=cn.getContext();if(!x.getExtension("EXT_color_buffer_float")&&!x.getExtension("EXT_color_buffer_half_float"))throw new Error("no float render targets")}cn.autoClear=!1,cn.toneMapping=ai,bt.enabled=!1,cn.outputColorSpace=Qs;let r=Math.min(_n.aniso,cn.capabilities.getMaxAnisotropy()),a=x=>({value:x});st={uCam:a(new sn),uTime:a(0),uNoise:a(Lm()),uPano:a(null),uSkyTop:a(new sn),uSkyMid:a(new sn),uSkyLow:a(new sn),uCloud:a(new sn),uLit:a(new sn),uShade:a(new sn),uNearSnow:a(new sn),uSun:a(new sn(0,1,0)),uAtm:a(new Ke),uCl:a(new Ke),uShear:a(0),uLift:a(new Ke),uLiftZ:a(new Ee(0,1)),uLiftA:a(new Ke),uLiftB:a(new Ke),uLiftX:a(new Ke),uLiftW:a(new Ke(0,1,0,0)),uLiftH:a(0),uWarp:a(new sn),uBias:a(-.5)},Tn&&(Hn={rt:new zt(_n.shadow,_n.shadow,{minFilter:Tt,magFilter:Tt}),cam:new Wr(-1.75,1.75,1.75,-1.75,.2,26)},Hn.rt.depthTexture=new Qn(_n.shadow,_n.shadow),Hn.rt.depthTexture.minFilter=Hn.rt.depthTexture.magFilter=Tt,Object.assign(st,{uSunC:a(new sn(...Te.sunC)),uSkyC:a(new sn(...Te.skyC)),uSunK:a(1),tShadow:a(Hn.rt.depthTexture),uShM:a(new Ze),uSh:a(new Ke(25.8,3.5,.8,0))}));let o=async(x,S)=>{let M=new gn(await go(x));return M.flipY=!1,M.generateMipmaps=!0,M.minFilter=wn,M.anisotropy=r,S&&(M.wrapS=M.wrapT=Vn),M.needsUpdate=!0,s(),M};jt=await Rm(),nn&&(t=16+["yol","yrn","yan","rnk"].reduce((x,S)=>x+jt.meta[S].n,4)),vs=Tm(jt,{spray:(x,S)=>qt.falling||$i.emit(S?x*Ot(.25,.8,Math.max(de.snow,de.deep)):x,S,de,jt.scenes[Os(de.s-xs.back)]),thud:()=>fn.knock(),end:Eb}),{G:de,K:Sr}=vs,s(),$d=await km(st,r),_u.add($d.mesh),$i=Xm(jt,st),Mn=zm(cn,st),Rn=Wm(cn,bu,()=>{try{let x=JSON.parse(vt.get("kalite."+Te.id)||"null");x&&Math.abs(x.px/mg()-1)<.12&&Rn.restore(x)}catch{}});let l=async(x,S)=>Q0(x,S.n,s,r),{meta:c}=jt,h=null;if(nn){let[x,S,M,T,b]=[await l("yol",c.yol),await l("yrn",c.yrn),await l("ince",{n:4}),await l("yan",c.yan),await l("rnk",c.rnk)];h={light:T,colour:b},pa=ud(jt,st,id(cn),{light:x,colour:S,fine:M},h)}else pa=ud(jt,st,id(cn),await Q0("yol",c.tiles,s,r));s();let g=await o("rock.jpg",!0),d=await Promise.all(Te.photos.map(x=>o(Te.dir+x))),u=Te.photoLimit,p=nn?await o(Te.dir+"uzak.webp"):null,_=nn?await o(Te.dir+"ucurum.webp"):null,f=Tn&&!nn?null:await o(Te.dir+"bitki.webp"),m=jt.scenes.length-1;jt.scenes.forEach((x,S)=>{let M=pa.scenes[S].group,T=x.cam||{x:0,y:0,z:0,yaw:0,hy:0,f:1,roll:0},b=p?Sm(st,nd(x),p,_,jt.meta.uzak,jt.meta.ucurum):new mt(nd(x),new ut({vertexShader:Jm,fragmentShader:jm,side:Zt,uniforms:{...st,uRock:a(g),uPhoto:a(d[S]||null),uPC:a(new Ke(T.x,T.y,T.z,T.yaw)),uPQ:a(new Ke(T.hy,T.f,T.roll,(u?.[S]||0)/2048)),uScene:a(S)}}));if(b.frustumCulled=!1,b.renderOrder=3,Su[S]=f?H0(jt,x,st,f,h):{group:new mn,update(){}},x.props=B0(jt,x,st),M.add(b,x.props,Su[S].group),p){let v=x.path((Un+Xn)/2),[y,L]=Te.windDir;M.add(bm(st,p,jt.meta.uzak,jt.meta.sea,x.meta.far.slice(3),Mm(x,jt.meta),new Ee(Math.cos(v.th)*y+Math.sin(v.th)*L,Math.sin(v.th)*y-Math.cos(v.th)*L).normalize()))}for(let[v,y,L]of[[Un+9,"start",S===0],[Xn,"finish",S===m]])if(L){let w=z0(jt,x,st,v,y);ug.push(w),M.add(w)}M.add(xb(x)),M.visible=!1,_u.add(M)}),ln=await a0(x=>o(x),st),qt.use(ln.falls,jt.edges),Jd.add(ln.group),wi=[0,1,2].map(()=>c0(ln,jt)),_u.add(ln.shadow,...wi.map(x=>x.shadow),$i.tracks),$0();for(let x of[...d,g])cn.initTexture(x)}var vb=new Set(["yrn","rnk"]);async function Q0(i,e,t,n){let s=Te.roadFile||"jpg",r=cn.getContext(),a=r.TEXTURE_2D_ARRAY,[o,l]=s==="webp"&&!vb.has(i)?[r.R8,r.RED]:[r.RGBA8,r.RGBA],c=r.createTexture(),h=()=>cn.state.bindTexture(a,c);for(let d=0;d<e;d++){let u=await go(`${Te.dir}${i}${String(d).padStart(2,"0")}.${s}`);h(),d||r.texStorage3D(a,Math.floor(Math.log2(Math.max(u.width,u.height)))+1,o,u.width,u.height,e),r.texSubImage3D(a,0,0,0,d,u.width,u.height,1,l,r.UNSIGNED_BYTE,u),u.close(),t()}r.generateMipmap(a);for(let[d,u]of[[r.TEXTURE_MIN_FILTER,r.LINEAR_MIPMAP_LINEAR],[r.TEXTURE_MAG_FILTER,r.LINEAR],[r.TEXTURE_WRAP_S,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE],[r.TEXTURE_WRAP_T,i==="ince"?r.REPEAT:r.CLAMP_TO_EDGE]])r.texParameteri(a,d,u);let g=r.getExtension("EXT_texture_filter_anisotropic");return g&&r.texParameterf(a,g.TEXTURE_MAX_ANISOTROPY_EXT,n),new nr(c)}function xb(i){let e=[-16,-11,-7,-4.5,-2.5,0,2.5,4.5,7,11,16],t=e.length,n=[],s=[],r=[],a=new mn;for(let l=0;l<i.n;l++){let c=i.s0+l*i.step;for(let h of e)n.push(i.px[l]+h*Math.cos(i.th[l]),i.yr[l]+i.relAt(c,h)+i.bank(c,h),i.pz[l]+h*Math.sin(i.th[l])),s.push(c,h)}for(let l=0;l<i.n-1;l++)for(let c=0;c<t-1;c++){let h=l*t+c;r.push(h,h+1,h+t,h+1,h+t+1,h+t)}let o=new Mt;return o.setAttribute("position",new pt(n,3)),o.setAttribute("aSD",new pt(s,2)),o.setIndex(r),i.shell=o,i.shellRow=(t-1)*6,i.layers=[],[.03,.08,.15,.24,.36,.52].forEach((l,c)=>{let h=new mt(o,new ut({vertexShader:Qm,fragmentShader:e0,uniforms:{...st,uH:{value:l}},transparent:!0,depthWrite:!1,side:Zt}));h.frustumCulled=!1,h.renderOrder=5+c,h.userData.k=Math.exp(-l*5.2),i.layers.push(h),a.add(h)}),a}function yb(i){let e=us.map(c=>ct(c-45,c+45,i)),t=us.length>1&&e[1]>0?1:0,n=us.length?e[t]:0,s=Io[t],r=Io[Math.min(t+1,Io.length-1)],a=c=>Ot(s[c],r[c],n);for(let[c,h]of[["uSkyTop","top"],["uSkyMid","mid"],["uSkyLow","low"],["uCloud","cloud"],["uLit","lit"],["uShade","shade"],["uNearSnow","near"],["uSun","sun"]])st[c].value.copy(s[h]).lerp(r[h],n);st.uSun.value.normalize();let o=Math.max(0,...us.map(c=>Math.exp(-(((i-c+2)/34)**4)))),l=Math.max(0,...us.map(c=>Math.exp(-(((i-c)/80)**2))));return st.uAtm.value.set(a("fog"),o*1.45+l*.022,Math.min(1.15,(a("drift")+l*.6)*(Tn?.42+.8*de.gust:1)),a("hide")),st.uCl.value.set(...s.cl.map((c,h)=>Ot(c,r.cl[h],n))),{flakes:a("flakes")+l*1300,wind:a("wind")+l*7}}var eg=new sn,Xi=new sn;function _b(i,e,t){let n=e.sunAt(de.s);st.uSunK.value+=(n-st.uSunK.value)*Math.min(1,i>0?i*2:1);let s=st.uSunK.value;st.uNearSnow.value.set(Ot(.5,.8,s),Ot(.6,.79,s),Ot(.74,.76,s));let r=qt.falling?qt.falling.w:0,a=1.75+.85*r;Hd.copy(qt.at).y+=.9-.4*r,Hn.cam.right!==a&&(Object.assign(Hn.cam,{left:-a,right:a,top:a,bottom:-a}).updateProjectionMatrix(),st.uSh.value.y=2*a),Hn.cam.position.copy(Hd).addScaledVector(st.uSun.value,12),Hn.cam.up.set(0,1,0),Hn.cam.lookAt(Hd),Hn.cam.updateMatrixWorld(!0),st.uShM.value.multiplyMatrices(Hn.cam.projectionMatrix,Hn.cam.matrixWorldInverse),st.uSh.value.z=.55+.3*s;let o=ln.mesh.material;if(ln.mesh.material=ln.depthMat,cn.setRenderTarget(Hn.rt),cn.clear(),cn.render(Jd,Hn.cam),ln.mesh.material=o,Mn.fog){let h=Mn.fog.uniforms,g=e.path(t),d=Math.cos(g.th),u=Math.sin(g.th);e.at(t,xs.d,0,Vd),e.at(t+8,xs.d,0,Gd),Gd.sub(Vd).normalize(),zs.set(d,0,u).cross(Gd).normalize(),zs.y<0&&zs.negate(),h.uPlane.value.set(zs.x,zs.y,zs.z,-zs.dot(Vd)),h.uWind.value.set(d*Te.windDir[0]+u*Te.windDir[1],u*Te.windDir[0]-d*Te.windDir[1]),h.uFog.value.x=.13*(.5+.9*de.gust)*Io[0].drift}eg.copy(bi.position).addScaledVector(st.uSun.value,1e3),Xi.copy(eg).project(bi);let l=Xi.z<1&&Math.abs(Xi.x)<1.15&&Math.abs(Xi.y)<1.15,c=Math.hypot(Xi.x,Xi.y*.6);Xi.set(Xi.x*.5+.5,Xi.y*.5+.5,l?.55*s*ct(.16,.34,c):0)}var qt=ou(),{view:xs}=qt,Hd=new sn,Vd=new sn,Gd=new sn,zs=new sn,Wd=new sn,Po=new sn,qd=new sn,tg=new sn,da=new sn,Fo=h0(),ng=!1,gs=0,wu=0,hi=null,fa=null;function ig(i,e){fa={ride:i,name:e},!Xt?.racing&&(de.mode==="menu"||de.mode==="count")&&jd()}function jd(){fa&&(hi=fa.ride&&{name:fa.name,player:p0(fa.ride,Mi)}),fa=null,wi.forEach((i,e)=>i.be(!e&&hi?.player||null,hi?.name)),hg(hi?[hi]:[],[0,0,0,0])}function hg(i,e){Mn.riders(i.length),Nt.along(i),ln.mesh.material.uniforms.uTint.value.set(...e)}var Mb=0,Hs=0,sg=-1,Qd=null;function Sb(i){let e=qt.falling;if(e&&i>0){da.copy(qt.at).sub(tg).divideScalar(i),da.length()>40&&da.set(0,0,0);let t=Math.hypot(da.x,da.z),n=Math.max(de.snow,de.deep,.12),s=qt.struck(de),r=t*i*(2+13*n)+(s?10+44*n:0);$i.scrape(Math.floor(r)+(Math.random()<r%1?1:0),ln.touching(),da,s?1.1:0,n),s&&(fn.thud(),de.shake=Math.max(de.shake,.3))}tg.copy(qt.at),Hs=e?ct(.85,.995,de.fall):Math.max(0,Hs-i/.8),$i.veil(e?Hs:Hs*Hs,!!e)}function dg(i,e){if(Tn){let t=st.uSkyC.value,n=st.uSunC.value,s=st.uSun.value.y*st.uSunK.value,r=Ot(.42,1,e.snow);i.uGc.value.set((t.x+n.x*s)*r,(t.y+n.y*s)*r,(t.z+n.z*s)*r)}else{let t=st.uNearSnow.value,n=Ot(.8,.98,e.snow);i.uGc.value.set((t.x*n)**2.2,(t.y*n)**2.2,(t.z*n)**2.2)}}function bb(i,e){ln.update(qt.root,qt.place(de,i,de.mode==="run"?Sr.r-Sr.l:0,e,Qd),qt.board);let t=!!qt.falling;t&&!ng&&Fo.fell(de.runT-de.fall*Mi,qt.falling.no),ng=t,dg(ln.mesh.material.uniforms,de);{let n=i.path(de.s).th,s=Math.sin(n),r=Math.cos(n),[a,o]=jt.edges(de.s);$i.roll(ln.wheels,ln.wheels.map(l=>{let c=l.x-qt.at.x,h=l.z-qt.at.z,g=de.s+s*c-r*h,d=de.d+r*c+s*h;return t||de.mode==="menu"?0:d<a||d>o?1:jt.snowAt(g,d)}))}ln.mesh.material.uniforms.uSnowy.value=Te.snowy(de.s,ct),qt.under(ln.shadow.matrix,ln.half()),ln.shadow.matrixWorldNeedsUpdate=!0,Sb(e)}function No(i,e=!1){let t=qt.back(de),n=de.s-xs.back,s=Os(n),r=jt.scenes[s],a=yb(n);pa.scenes.forEach((l,c)=>{l.group.visible=c===s}),pa.scenes[s].update(n,Te.view[s]),Su[s].update(n),r.props.userData.tick?.(de.s),st.uShear.value=r.m,st.uLift.value.set(r.liftU.on,r.liftU.zf,1/r.liftU.sc,0),st.uLiftZ.value.fromArray(r.liftU.zr),st.uLiftA.value.fromArray(r.liftU.a),st.uLiftB.value.fromArray(r.liftU.b),st.uLiftX.value.fromArray(r.liftU.x),st.uLiftW.value.fromArray(r.liftU.w),st.uLiftH.value=r.liftU.h,r.warp?st.uWarp.value.set(r.warp.u0,r.warp.c,r.warp.w):st.uWarp.value.set(0,0,1);let o=je(Math.floor((n-4-r.s0)/r.step),0,r.n-2);r.shell.setDrawRange(o*r.shellRow,Math.min(r.n-1-o,68)*r.shellRow);for(let l of r.layers)l.visible=l.userData.k*st.uAtm.value.z>.055;vs.setBack(xs.back),qt.camera(bi,de,r,i,Mn.width/Mn.height,Qd),bb(r,i);for(let l of wi)l.step(gs,de,r,i,dg);if(Nt.tags(wi.map((l,c)=>{let h=l.player&&l.alpha>.05?ct(6,13,l.ahead)*Math.min(1,l.alpha*1.6):0,g=zs.set(l.head.x,l.head.y+.42,l.head.z).project(bi);return{i:c,on:h,x:g.x*.5+.5,y:.5-g.y*.5,far:l.ahead}}).sort((l,c)=>l.far-c.far)),st.uCam.value.copy(bi.position),st.uTime.value=de.t,st.uBias.value=Math.log2(Mn.scale)-.35,(s!==sg||t)&&(Mn.cut(),Wd.copy(bi.position),sg=s),Tn){let l=r.path(n).th,c=a.wind*(.8+.6*de.gust),[h,g]=Te.windDir;qd.set(c*(Math.cos(l)*h+Math.sin(l)*g),-.25,c*(Math.sin(l)*h-Math.cos(l)*g))}else qd.set(a.wind*(.8+.5*de.gust),-.9,1.2);i>0?Po.copy(bi.position).sub(Wd).divideScalar(i):Po.set(0,0,0),Po.length()>40&&Po.set(0,0,0),Wd.copy(bi.position),$i.update(i,bi,Po,qd,a.flakes),(!Tn||Mb++<3)&&$d.update(cn),Tn&&_b(i,r,n),Mn.render({cam:bi,dt:i,shutter:mb,worldScene:_u,skater:{scene:Jd,mesh:ln.mesh,parts:ln.parts,loose:!!qt.falling},others:wi.filter(l=>l.player),overlay:$i.overlay,sunAt:Tn?Xi:null,rehearse:e})}function bu(i=Rn.now[0],e=Rn.now[1]){let t=Math.min(_n.dpr,devicePixelRatio||1),n=Math.max(320,innerWidth)*t,s=Math.max(240,innerHeight)*t,r=i*Math.min(1,Math.sqrt(_n.px/(n*s)),cn.capabilities.maxTextureSize/Math.max(n,s));n=Math.round(n*r),s=Math.round(s*r),n!==Mn.width||s!==Mn.height?(cn.setPixelRatio(1),cn.setSize(n,s,!1),Mn.resize(n,s,e),Rn.pause()):e!==Mn.scale&&Mn.setScale(e)}var rg=0;function Zd(){bu();let i=()=>de.mode==="pause"&&!Zc();i()&&(No(0),clearTimeout(rg),rg=setTimeout(()=>{for(let e=0;e<12&&i();e++)No(0)},150))}var ef=null,fg=0,Do=null;function Vs(i){!i&&Xt.inRoom||(fn.start(),ls.can&&vt.get("tam")==="1"&&ls.set(!0),clearTimeout(fg),vs.restart(),qt.back(de),qt.motion.reset(de),i?(de.d=i.d,wi.forEach((e,t)=>e.be(i.others[t]?.player||null,i.others[t]?.name,i.others[t]?.tint,!0)),hg(i.others,i.tint)):jd(),gs=wu=0,Fo.start(de),Object.assign(Yi,{n:0,ms:0,slow:0,worst:0}),$i.clear(),Hs=0,xs.d=.4,ef=null,Nt.show("hud"),Mn.cut(),Rn.measure(9))}function yu(){if(!(de.mode!=="run"&&de.mode!=="count")){if(Xt.racing)return Do.release(),Xt.show();ef=de.mode,de.mode="pause",Do.release(),Nt.show("pause"),fn.quiet()}}function wb(){Nt.sound(fn.toggle()),Nt.toast(Pe("s_"+fn.level))}function Xd(){de.mode==="pause"&&(fn.start(),de.mode=ef,Rn.pause(),Rn.measure(9),Nt.show("hud"))}var pg=()=>parseFloat(vt.get(_o(Te.id)))||Te.id==="no"&&parseFloat(vt.get("best"))||null,mg=()=>Math.round(innerWidth*innerHeight*(devicePixelRatio||1)**2);function Eb(i){vt.set("kalite."+Te.id,JSON.stringify({...Rn.state,px:mg()}));let e=pg(),t=i.ok&&(!e||i.t<e);t&&vt.set(_o(Te.id),i.t),fn.finish(i.ok),fm&&Nt.meter(Tb()),Nt.end({...i,rec:t,best:t?i.t:e},Xt.racing&&Xt.show),Xt.racing?Xt.finish(i):hi&&(wu=(i.ok?i.t:de.runT)-(i.ok?hi.player.total:hi.player.when(de.s))),Gs.done(i,i.ok&&Pb?Fo.ride(i.t):null)}var Yi={n:0,ms:0,slow:0,worst:0};function Tb(){let i=Rn.info,e=1e3/i.refresh;return`${Pe("fps",qn(1e3*Yi.n/Math.max(1,Yi.ms)))} \xB7 >34 ms: ${Yi.slow} \xB7 max ${Math.round(Yi.worst)} ms \xB7 ${Mn.width}\xD7${Mn.height} (${i.level}${i.half?"\xBD":""}) \xB7 ${[30,60,90,120].find(t=>Math.abs(t-e)<t*.12)||Math.round(e)} Hz`}var Ab=Math.round(Math.atan2(...Te.windDir??[.98723,.15932])*180/Math.PI),ag=()=>location.assign(location.pathname),og={ArrowLeft:"l",KeyA:"l",ArrowRight:"r",KeyD:"r",ArrowUp:"u",KeyW:"u",ArrowDown:"d",KeyS:"d"};function Rb(){Do=j0(Sr),addEventListener("pointerdown",e=>e.pointerType==="touch"&&Yc(!0),!0),Zh.addEventListener("change",()=>Zc()?Xt.racing?Do.release():yu():Zd());for(let e of["pointerup","touchend","keydown"])addEventListener(e,fn.wake,!0);addEventListener("keydown",e=>{if(Gs.busy){e.code==="Escape"&&Gs.close();return}if(Xt.busy){e.code==="Escape"&&!Xt.inRoom?Xt.close():(e.code==="Escape"||e.code==="KeyP")&&Xt.racing&&(de.mode==="run"||de.mode==="count")&&Nt.show("hud");return}if(e.metaKey||e.ctrlKey||e.altKey||de.mode==="load")return;let t=og[e.code],n=e.code==="Enter"||e.code==="Space";if(!(n&&e.target.closest?.("a, button"))){if(t){Sr[t]=1,Yc(!1),e.preventDefault(),de.mode==="menu"&&t==="u"&&!e.repeat&&Vs();return}e.repeat||(n?(e.preventDefault(),de.mode==="menu"||de.mode==="end"?Vs():de.mode==="pause"&&Xd()):e.code==="KeyR"?Vs():e.code==="KeyM"?wb():e.code==="Escape"&&(de.mode==="end"||de.mode==="menu")?ag():(e.code==="Escape"||e.code==="KeyP")&&(de.mode==="pause"?Xd():yu()))}}),addEventListener("keyup",e=>{let t=og[e.code];t&&(Sr[t]=0)});let i=()=>{vs.release(),Xt.racing?Do.release():Yd!==1&&yu()};addEventListener("blur",i),document.addEventListener("visibilitychange",()=>{document.hidden&&i(),fn.sleep(document.hidden)}),Nt.on("lang",()=>{ug.forEach(e=>e.userData.relabel()),Gs.paint(),Xt.paint()}),Nt.on("maps",ag),Nt.on("start",()=>Vs()),Nt.on("again",()=>Vs()),Nt.on("resume",Xd),Nt.on("pause",yu),Nt.sound(fn.level),Nt.on("mute",()=>Nt.sound(fn.toggle())),addEventListener("resize",Zd),cg.addEventListener("webglcontextlost",e=>{e.preventDefault(),de.mode="load",vs.release(),fn.sleep(!0),Nt.show("load"),Nt.fail("lost")})}function Cb(){if(!Xt.racing)return hi&&{name:hi.name,by:wu};let i=wi.filter(e=>e.player&&!e.player.gone(gs)).map(e=>({name:e.name,by:gs-e.player.when(de.s)})).sort((e,t)=>Math.abs(e.by)-Math.abs(t.by))[0];return i&&de.mode==="run"?{...i,rank:Xt.rank(de)}:null}function Lb(){Object.assign(de,{mode:"menu",count:0,s:Te.menu[0],d:Te.menu[1],v:0,fall:0,psi:0,phi:0,slip:0,tuck:0,push:0,brake:0,steer:0,stand:1}),qt.back(de),qt.motion.reset(de),Object.assign(xs,{back:4.75,d:de.d*.72+.06,yaw:0,roll:0,low:0,fov:37}),jd(),gs=0,fn.quiet(),Mn.cut()}var gg=location.hash==="#demo",Pb=!gg||/[?&]net=local\b/.test(location.search),Kd=()=>`${screen.width},${screen.height},${screen.availLeft},${screen.availTop},${devicePixelRatio}`,Mu=0,lg=Kd();function vg(i){requestAnimationFrame(vg);let e=i-Mu;if(Kd()!==lg&&(lg=Kd(),Zd(),Rn.measure(9)),de.mode==="pause"||de.mode==="load"||Zc()||Rn.measuring(e)){Mu=i;return}if(Rn.update(e,de.mode!=="run"),Rn.skip())return;de.mode==="run"&&e<1e3&&(Yi.n++,Yi.ms+=e,e>34.5&&Yi.slow++,Yi.worst=Math.max(Yi.worst,e)),Mu=i;let t=je(e/1e3,.001,.05);if(de.mode==="count"){let n=Math.ceil(de.count);de.count=Xt.racing?-Xt.time():de.count-t;let s=Math.ceil(de.count);s!==n&&(s<=0&&(de.mode="run"),fn.beep(s<=0)),Nt.count(de.mode==="run"?Pe("go"):s>3&&Xt.racing?Pe("l_set"):String(je(s,1,3))),de.mode==="run"&&(fg=setTimeout(()=>Nt.count(""),700)),de.t+=t}else de.mode==="menu"&&(de.t+=t,de.s=Te.menu[0],de.d=Te.menu[1],de.v=0);if(de.stand+=((de.v<.5&&de.push<.2&&!(de.fall>0)?1:0)-de.stand)*Math.min(1,t*5),gg&&de.mode==="run"&&vs.demo(),de.mode==="run"||de.mode==="end"){let n=Math.ceil(t*90-1e-6);for(let s=0;s<n;s++)vs.step(t/n),de.mode==="run"&&Fo.note(de,de.runT);if(gs+=t,Xt.racing){gs=Xt.time();let s=gs-de.runT;de.mode==="run"&&s>.12&&(de.runT+=s,de.time-=s),Xt.step(de,qt.falling)}else hi&&de.mode==="run"&&(wu=de.runT-hi.player.when(de.s))}Rn.begin(),No(t),Rn.end(),de.mode!=="menu"&&Nt.hud({time:de.runT,v:de.v*3.6,s:(de.s-Un)/(Xn-Un),joins:us.map(n=>(n-Un)/(Xn-Un)),push:de.v<ed,snow:de.snow,deep:de.deep,gust:de.mode==="run"&&Te.gustHud(de.s)?de.gust:0,gustSoon:de.mode==="run"&&Te.gustHud(de.s+de.v*1.6)?de.gustSoon:0,windAng:Ab,scene:Te.id+Os(de.s),others:wi.filter(n=>n.player).map(n=>({s:(n.R.s-Un)/(Xn-Un)})),gap:Cb()}),fn.update({on:de.mode==="run"||de.mode==="count"||de.mode==="end",over:de.mode==="end",v:de.v,snow:de.snow,deep:de.deep,wind:Io[Os(de.s)].wind/12,gust:de.gust,brake:de.brake,fall:de.fall,push:de.push,ph:de.ph,tuck:de.tuck,steer:de.steer,slip:de.slip,s:de.s})}(async()=>{if(!po)return Nt.choose();let i=!1;try{await gb(),bu(),de.mode="menu",de.s=Te.menu[0],de.d=Te.menu[1],Object.assign(xs,{back:4.75,d:de.d*.72+.06,fov:37});for(let e=0;e<12;e++)de.t+=1/60,e<3&&(Hs=.5),e===3&&(Hs=0),No(1/60,e<3);Nt.best(pg()),Gs=M0({ui:Nt,against:ig,begin:Vs}),Xt=T0({ui:Nt,askName:Gs.named,race:Vs,back:Lb}),Rb(),Nt.show("menu"),Gs.start(),Xt.start(),i=!0}catch(e){console.error(e),Nt.fail(/^\S+ \d{3}$|fetch|network|load failed/i.test(String(e?.message))?"net":"")}i&&(Yd&&(window.__g={G:de,K:Sr,W:jt,M:Te,sceneAt:Os,U:st,view:xs,plants:Su,frame:No,game:vs,begin:Vs,resize:bu,ui:Nt,pipe:Mn,quality:Rn,cam:bi,gl:cn,SK:ln,Sound:fn,get ghost(){return wi[0]},crew:wi,board:Gs,live:Xt,against:ig,pack:cu,foeAt:e=>{gs=e},notes:Fo,fx:$i,ground:pa,set:e=>{Qd=e},sceneIdx:Os},window.__ready=!0),Yd!==1&&(Rn.measure(26),requestAnimationFrame(e=>{Mu=e,vg(e)})))})();})();
