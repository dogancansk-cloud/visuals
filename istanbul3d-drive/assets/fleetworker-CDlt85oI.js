const jt="srgb",kr="srgb-linear",Br="linear",Ei="srgb";class jn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const a=i.indexOf(e);a!==-1&&i.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let a=0,s=i.length;a<s;a++)i[a].call(this,t);t.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];function Je(){const r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]+"-"+Tt[t&255]+Tt[t>>8&255]+"-"+Tt[t>>16&15|64]+Tt[t>>24&255]+"-"+Tt[e&63|128]+Tt[e>>8&255]+"-"+Tt[e>>16&255]+Tt[e>>24&255]+Tt[n&255]+Tt[n>>8&255]+Tt[n>>16&255]+Tt[n>>24&255]).toLowerCase()}function St(r,t,e){return Math.max(t,Math.min(e,r))}function ga(r,t){return(r%t+t)%t}function ci(r,t,e){return(1-e)*r+e*t}function rn(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Ot(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}class ${constructor(t=0,e=0){$.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(St(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),a=this.x-t.x,s=this.y-t.y;return this.x=a*n-s*i+t.x,this.y=a*i+s*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ht{constructor(t,e,n,i,a,s,o,l,c){ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,s,o,l,c)}set(t,e,n,i,a,s,o,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=n,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,s=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],g=i[0],v=i[3],_=i[6],b=i[1],y=i[4],S=i[7],M=i[2],w=i[5],P=i[8];return a[0]=s*g+o*b+l*M,a[3]=s*v+o*y+l*w,a[6]=s*_+o*S+l*P,a[1]=c*g+h*b+d*M,a[4]=c*v+h*y+d*w,a[7]=c*_+h*S+d*P,a[2]=f*g+u*b+p*M,a[5]=f*v+u*y+p*w,a[8]=f*_+u*S+p*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*s*h-e*o*c-n*a*h+n*o*l+i*a*c-i*s*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*s-o*c,f=o*l-h*a,u=c*a-s*l,p=e*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/p;return t[0]=d*g,t[1]=(i*c-h*n)*g,t[2]=(o*n-i*s)*g,t[3]=f*g,t[4]=(h*e-i*l)*g,t[5]=(i*a-o*e)*g,t[6]=u*g,t[7]=(n*l-c*e)*g,t[8]=(s*e-n*a)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*s+c*o)+s+t,-i*c,i*l,-i*(-c*s+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(hi.makeScale(t,e)),this}rotate(t){return this.premultiply(hi.makeRotation(-t)),this}translate(t,e){return this.premultiply(hi.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hi=new ht;function va(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Qi(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}const Jt={enabled:!0,workingColorSpace:kr,spaces:{},convert:function(r,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ei&&(r.r=ue(r.r),r.g=ue(r.g),r.b=ue(r.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(r.applyMatrix3(this.spaces[t].toXYZ),r.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ei&&(r.r=qe(r.r),r.g=qe(r.g),r.b=qe(r.b))),r},fromWorkingColorSpace:function(r,t){return this.convert(r,this.workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Br:this.spaces[r].transfer},getLuminanceCoefficients:function(r,t=this.workingColorSpace){return r.fromArray(this.spaces[t].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,t,e){return r.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}};function ue(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function qe(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}const Ki=[.64,.33,.3,.6,.15,.06],tr=[.2126,.7152,.0722],er=[.3127,.329],nr=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ir=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[kr]:{primaries:Ki,whitePoint:er,transfer:Br,toXYZ:nr,fromXYZ:ir,luminanceCoefficients:tr,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:Ki,whitePoint:er,transfer:Ei,toXYZ:nr,fromXYZ:ir,luminanceCoefficients:tr,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}});let De;class _a{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{De===void 0&&(De=Qi("canvas")),De.width=t.width,De.height=t.height;const n=De.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=De}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qi("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),a=i.data;for(let s=0;s<a.length;s++)a[s]=ue(a[s]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ue(e[n]/255)*255):e[n]=ue(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xa=0;class ya{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xa++}),this.uuid=Je(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let a;if(Array.isArray(i)){a=[];for(let s=0,o=i.length;s<o;s++)i[s].isDataTexture?a.push(fi(i[s].image)):a.push(fi(i[s]))}else a=fi(i);n.url=a}return e||(t.images[this.uuid]=n),n}}function fi(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?_a.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ma=0;class xe extends jn{constructor(t=xe.DEFAULT_IMAGE,e=xe.DEFAULT_MAPPING,n=1001,i=1001,a=1006,s=1008,o=1023,l=1009,c=xe.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ma++}),this.uuid=Je(),this.name="",this.source=new ya(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}xe.DEFAULT_IMAGE=null;xe.DEFAULT_MAPPING=300;xe.DEFAULT_ANISOTROPY=1;class ki{constructor(t=0,e=0,n=0,i=1){ki.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=this.w,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i+s[12]*a,this.y=s[1]*e+s[5]*n+s[9]*i+s[13]*a,this.z=s[2]*e+s[6]*n+s[10]*i+s[14]*a,this.w=s[3]*e+s[7]*n+s[11]*i+s[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,a;const l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],g=l[2],v=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-v)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+v)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,S=(u+1)/2,M=(_+1)/2,w=(h+f)/4,P=(d+g)/4,E=(p+v)/4;return y>S&&y>M?y<.01?(n=0,i=.707106781,a=.707106781):(n=Math.sqrt(y),i=w/n,a=P/n):S>M?S<.01?(n=.707106781,i=0,a=.707106781):(i=Math.sqrt(S),n=w/i,a=E/i):M<.01?(n=.707106781,i=.707106781,a=0):(a=Math.sqrt(M),n=P/a,i=E/a),this.set(n,i,a,e),this}let b=Math.sqrt((v-p)*(v-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(v-p)/b,this.y=(d-g)/b,this.z=(f-h)/b,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class $e{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,a,s,o){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const f=a[s+0],u=a[s+1],p=a[s+2],g=a[s+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=p,t[e+3]=g;return}if(d!==g||l!==f||c!==u||h!==p){let v=1-o;const _=l*f+c*u+h*p+d*g,b=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){const M=Math.sqrt(y),w=Math.atan2(M,_*b);v=Math.sin(v*w)/M,o=Math.sin(o*w)/M}const S=o*b;if(l=l*v+f*S,c=c*v+u*S,h=h*v+p*S,d=d*v+g*S,v===1-o){const M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,a,s){const o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=a[s],f=a[s+1],u=a[s+2],p=a[s+3];return t[e]=o*p+h*d+l*u-c*f,t[e+1]=l*p+h*f+c*d-o*u,t[e+2]=c*p+h*u+o*f-l*d,t[e+3]=h*p-o*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,a=t._z,s=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),d=o(a/2),f=l(n/2),u=l(i/2),p=l(a/2);switch(s){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],a=e[8],s=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=n+o+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(a-c)*u,this._z=(s-i)*u}else if(n>o&&n>d){const u=2*Math.sqrt(1+n-o-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+s)/u,this._z=(a+c)/u}else if(o>d){const u=2*Math.sqrt(1+o-n-d);this._w=(a-c)/u,this._x=(i+s)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+d-n-o);this._w=(s-i)/u,this._x=(a+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(St(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,a=t._z,s=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+s*o+i*c-a*l,this._y=i*h+s*l+a*o-n*c,this._z=a*h+s*c+n*l-i*o,this._w=s*h-n*o-i*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,a=this._z,s=this._w;let o=s*t._w+n*t._x+i*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=s,this._x=n,this._y=i,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*s+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=s*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=a*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*i,this.y=a[1]*e+a[4]*n+a[7]*i,this.z=a[2]*e+a[5]*n+a[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,a=t.elements,s=1/(a[3]*e+a[7]*n+a[11]*i+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*i+a[12])*s,this.y=(a[1]*e+a[5]*n+a[9]*i+a[13])*s,this.z=(a[2]*e+a[6]*n+a[10]*i+a[14])*s,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,a=t.x,s=t.y,o=t.z,l=t.w,c=2*(s*i-o*n),h=2*(o*e-a*i),d=2*(a*n-s*e);return this.x=e+l*c+s*d-o*h,this.y=n+l*h+o*c-a*d,this.z=i+l*d+a*h-s*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i,this.y=a[1]*e+a[5]*n+a[9]*i,this.z=a[2]*e+a[6]*n+a[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,a=t.z,s=e.x,o=e.y,l=e.z;return this.x=i*l-a*o,this.y=a*s-n*l,this.z=n*o-i*s,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return di.copy(this).projectOnVector(t),this.sub(di)}reflect(t){return this.sub(di.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(St(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const di=new L,rr=new $e;class Tn{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(te.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(te.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=te.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)t.isMesh===!0?t.getVertexPosition(s,te):te.fromBufferAttribute(a,s),te.applyMatrix4(t.matrixWorld),this.expandByPoint(te);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),In.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),In.copy(n.boundingBox)),In.applyMatrix4(t.matrixWorld),this.union(In)}const i=t.children;for(let a=0,s=i.length;a<s;a++)this.expandByObject(i[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,te),te.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(an),zn.subVectors(this.max,an),Ne.subVectors(t.a,an),Re.subVectors(t.b,an),Ie.subVectors(t.c,an),pe.subVectors(Re,Ne),me.subVectors(Ie,Re),Ae.subVectors(Ne,Ie);let e=[0,-pe.z,pe.y,0,-me.z,me.y,0,-Ae.z,Ae.y,pe.z,0,-pe.x,me.z,0,-me.x,Ae.z,0,-Ae.x,-pe.y,pe.x,0,-me.y,me.x,0,-Ae.y,Ae.x,0];return!ui(e,Ne,Re,Ie,zn)||(e=[1,0,0,0,1,0,0,0,1],!ui(e,Ne,Re,Ie,zn))?!1:(Un.crossVectors(pe,me),e=[Un.x,Un.y,Un.z],ui(e,Ne,Re,Ie,zn))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,te).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(te).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(he[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),he[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),he[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),he[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),he[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),he[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),he[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),he[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(he),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const he=[new L,new L,new L,new L,new L,new L,new L,new L],te=new L,In=new Tn,Ne=new L,Re=new L,Ie=new L,pe=new L,me=new L,Ae=new L,an=new L,zn=new L,Un=new L,Ce=new L;function ui(r,t,e,n,i){for(let a=0,s=r.length-3;a<=s;a+=3){Ce.fromArray(r,a);const o=i.x*Math.abs(Ce.x)+i.y*Math.abs(Ce.y)+i.z*Math.abs(Ce.z),l=t.dot(Ce),c=e.dot(Ce),h=n.dot(Ce);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Sa=new Tn,sn=new L,pi=new L;class ba{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sa.setFromPoints(t).getCenter(n);let i=0;for(let a=0,s=t.length;a<s;a++)i=Math.max(i,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sn.subVectors(t,this.center);const e=sn.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(sn,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pi.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sn.copy(t.center).add(pi)),this.expandByPoint(sn.copy(t.center).sub(pi))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}class Gt{constructor(t,e,n,i,a,s,o,l,c,h,d,f,u,p,g,v){Gt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,a,s,o,l,c,h,d,f,u,p,g,v)}set(t,e,n,i,a,s,o,l,c,h,d,f,u,p,g,v){const _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=i,_[1]=a,_[5]=s,_[9]=o,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=f,_[3]=u,_[7]=p,_[11]=g,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ze.setFromMatrixColumn(t,0).length(),a=1/ze.setFromMatrixColumn(t,1).length(),s=1/ze.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*s,e[9]=n[9]*s,e[10]=n[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,a=t.z,s=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const f=s*h,u=s*d,p=o*h,g=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+u*c,e[10]=s*l}else if(t.order==="YXZ"){const f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f+g*o,e[4]=p*o-u,e[8]=s*c,e[1]=s*d,e[5]=s*h,e[9]=-o,e[2]=u*o-p,e[6]=g+f*o,e[10]=s*l}else if(t.order==="ZXY"){const f=l*h,u=l*d,p=c*h,g=c*d;e[0]=f-g*o,e[4]=-s*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=s*h,e[9]=g-f*o,e[2]=-s*c,e[6]=o,e[10]=s*l}else if(t.order==="ZYX"){const f=s*h,u=s*d,p=o*h,g=o*d;e[0]=l*h,e[4]=p*c-u,e[8]=f*c+g,e[1]=l*d,e[5]=g*c+f,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=s*l}else if(t.order==="YZX"){const f=s*l,u=s*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*d,e[8]=p*d+u,e[1]=d,e[5]=s*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*d+p,e[10]=f-g*d}else if(t.order==="XZY"){const f=s*l,u=s*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+g,e[5]=s*h,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*h,e[10]=g*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wa,t,Aa)}lookAt(t,e,n){const i=this.elements;return kt.subVectors(t,e),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),ge.crossVectors(n,kt),ge.lengthSq()===0&&(Math.abs(n.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),ge.crossVectors(n,kt)),ge.normalize(),On.crossVectors(kt,ge),i[0]=ge.x,i[4]=On.x,i[8]=kt.x,i[1]=ge.y,i[5]=On.y,i[9]=kt.y,i[2]=ge.z,i[6]=On.z,i[10]=kt.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,a=this.elements,s=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],g=n[6],v=n[10],_=n[14],b=n[3],y=n[7],S=n[11],M=n[15],w=i[0],P=i[4],E=i[8],N=i[12],O=i[1],z=i[5],H=i[9],W=i[13],I=i[2],C=i[6],T=i[10],x=i[14],F=i[3],A=i[7],D=i[11],U=i[15];return a[0]=s*w+o*O+l*I+c*F,a[4]=s*P+o*z+l*C+c*A,a[8]=s*E+o*H+l*T+c*D,a[12]=s*N+o*W+l*x+c*U,a[1]=h*w+d*O+f*I+u*F,a[5]=h*P+d*z+f*C+u*A,a[9]=h*E+d*H+f*T+u*D,a[13]=h*N+d*W+f*x+u*U,a[2]=p*w+g*O+v*I+_*F,a[6]=p*P+g*z+v*C+_*A,a[10]=p*E+g*H+v*T+_*D,a[14]=p*N+g*W+v*x+_*U,a[3]=b*w+y*O+S*I+M*F,a[7]=b*P+y*z+S*C+M*A,a[11]=b*E+y*H+S*T+M*D,a[15]=b*N+y*W+S*x+M*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],a=t[12],s=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],p=t[3],g=t[7],v=t[11],_=t[15];return p*(+a*l*d-i*c*d-a*o*f+n*c*f+i*o*u-n*l*u)+g*(+e*l*u-e*c*f+a*s*f-i*s*u+i*c*h-a*l*h)+v*(+e*c*d-e*o*u-a*s*d+n*s*u+a*o*h-n*c*h)+_*(-i*o*h-e*l*d+e*o*f+i*s*d-n*s*f+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],a=t[3],s=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],p=t[12],g=t[13],v=t[14],_=t[15],b=d*v*c-g*f*c+g*l*u-o*v*u-d*l*_+o*f*_,y=p*f*c-h*v*c-p*l*u+s*v*u+h*l*_-s*f*_,S=h*g*c-p*d*c+p*o*u-s*g*u-h*o*_+s*d*_,M=p*d*l-h*g*l-p*o*f+s*g*f+h*o*v-s*d*v,w=e*b+n*y+i*S+a*M;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/w;return t[0]=b*P,t[1]=(g*f*a-d*v*a-g*i*u+n*v*u+d*i*_-n*f*_)*P,t[2]=(o*v*a-g*l*a+g*i*c-n*v*c-o*i*_+n*l*_)*P,t[3]=(d*l*a-o*f*a-d*i*c+n*f*c+o*i*u-n*l*u)*P,t[4]=y*P,t[5]=(h*v*a-p*f*a+p*i*u-e*v*u-h*i*_+e*f*_)*P,t[6]=(p*l*a-s*v*a-p*i*c+e*v*c+s*i*_-e*l*_)*P,t[7]=(s*f*a-h*l*a+h*i*c-e*f*c-s*i*u+e*l*u)*P,t[8]=S*P,t[9]=(p*d*a-h*g*a-p*n*u+e*g*u+h*n*_-e*d*_)*P,t[10]=(s*g*a-p*o*a+p*n*c-e*g*c-s*n*_+e*o*_)*P,t[11]=(h*o*a-s*d*a-h*n*c+e*d*c+s*n*u-e*o*u)*P,t[12]=M*P,t[13]=(h*g*i-p*d*i+p*n*f-e*g*f-h*n*v+e*d*v)*P,t[14]=(p*o*i-s*g*i-p*n*l+e*g*l+s*n*v-e*o*v)*P,t[15]=(s*d*i-h*o*i+h*n*l-e*d*l-s*n*f+e*o*f)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,a=t.z;return e[0]*=n,e[4]*=i,e[8]*=a,e[1]*=n,e[5]*=i,e[9]*=a,e[2]*=n,e[6]*=i,e[10]*=a,e[3]*=n,e[7]*=i,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),a=1-n,s=t.x,o=t.y,l=t.z,c=a*s,h=a*o;return this.set(c*s+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*s,0,c*l-i*o,h*l+i*s,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,a,s){return this.set(1,n,a,0,t,1,s,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,a=e._x,s=e._y,o=e._z,l=e._w,c=a+a,h=s+s,d=o+o,f=a*c,u=a*h,p=a*d,g=s*h,v=s*d,_=o*d,b=l*c,y=l*h,S=l*d,M=n.x,w=n.y,P=n.z;return i[0]=(1-(g+_))*M,i[1]=(u+S)*M,i[2]=(p-y)*M,i[3]=0,i[4]=(u-S)*w,i[5]=(1-(f+_))*w,i[6]=(v+b)*w,i[7]=0,i[8]=(p+y)*P,i[9]=(v-b)*P,i[10]=(1-(f+g))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let a=ze.set(i[0],i[1],i[2]).length();const s=ze.set(i[4],i[5],i[6]).length(),o=ze.set(i[8],i[9],i[10]).length();this.determinant()<0&&(a=-a),t.x=i[12],t.y=i[13],t.z=i[14],ee.copy(this);const c=1/a,h=1/s,d=1/o;return ee.elements[0]*=c,ee.elements[1]*=c,ee.elements[2]*=c,ee.elements[4]*=h,ee.elements[5]*=h,ee.elements[6]*=h,ee.elements[8]*=d,ee.elements[9]*=d,ee.elements[10]*=d,e.setFromRotationMatrix(ee),n.x=a,n.y=s,n.z=o,this}makePerspective(t,e,n,i,a,s,o=2e3){const l=this.elements,c=2*a/(e-t),h=2*a/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let u,p;if(o===2e3)u=-(s+a)/(s-a),p=-2*s*a/(s-a);else if(o===2001)u=-s/(s-a),p=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,a,s,o=2e3){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(s-a),f=(e+t)*c,u=(n+i)*h;let p,g;if(o===2e3)p=(s+a)*d,g=-2*d;else if(o===2001)p=a*d,g=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ze=new L,ee=new Gt,wa=new L(0,0,0),Aa=new L(1,1,1),ge=new L,On=new L,kt=new L,ar=new Gt,sr=new $e;class Pn{constructor(t=0,e=0,n=0,i=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,a=i[0],s=i[4],o=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(St(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-St(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-St(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ar.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ar,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sr.setFromEuler(this),this.setFromQuaternion(sr,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class Ca{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Ea=0;const or=new L,Ue=new $e,fe=new Gt,Fn=new L,on=new L,Ta=new L,Pa=new $e,lr=new L(1,0,0),cr=new L(0,1,0),hr=new L(0,0,1),fr={type:"added"},La={type:"removed"},Oe={type:"childadded",child:null},mi={type:"childremoved",child:null};class ye extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ea++}),this.uuid=Je(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ye.DEFAULT_UP.clone();const t=new L,e=new Pn,n=new $e,i=new L(1,1,1);function a(){n.setFromEuler(e,!1)}function s(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Gt},normalMatrix:{value:new ht}}),this.matrix=new Gt,this.matrixWorld=new Gt,this.matrixAutoUpdate=ye.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ca,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ue.setFromAxisAngle(t,e),this.quaternion.multiply(Ue),this}rotateOnWorldAxis(t,e){return Ue.setFromAxisAngle(t,e),this.quaternion.premultiply(Ue),this}rotateX(t){return this.rotateOnAxis(lr,t)}rotateY(t){return this.rotateOnAxis(cr,t)}rotateZ(t){return this.rotateOnAxis(hr,t)}translateOnAxis(t,e){return or.copy(t).applyQuaternion(this.quaternion),this.position.add(or.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lr,t)}translateY(t){return this.translateOnAxis(cr,t)}translateZ(t){return this.translateOnAxis(hr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fe.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fn.copy(t):Fn.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),on.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fe.lookAt(on,Fn,this.up):fe.lookAt(Fn,on,this.up),this.quaternion.setFromRotationMatrix(fe),i&&(fe.extractRotation(i.matrixWorld),Ue.setFromRotationMatrix(fe),this.quaternion.premultiply(Ue.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fr),Oe.child=t,this.dispatchEvent(Oe),Oe.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(La),mi.child=t,this.dispatchEvent(mi),mi.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fe.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fe.multiply(t.parent.matrixWorld)),t.applyMatrix4(fe),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fr),Oe.child=t,this.dispatchEvent(Oe),Oe.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const s=this.children[n].getObjectByProperty(t,e);if(s!==void 0)return s}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,t,Ta),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(on,Pa,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let a=0,s=i.length;a<s;a++)i[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));i.material=o}else i.material=a(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];i.animations.push(a(t.animations,l))}}if(e){const o=s(t.geometries),l=s(t.materials),c=s(t.textures),h=s(t.images),d=s(t.shapes),f=s(t.skeletons),u=s(t.animations),p=s(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function s(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ye.DEFAULT_UP=new L(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Hr={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ve={h:0,s:0,l:0},kn={h:0,s:0,l:0};function gi(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=ga(t,1),e=St(e,0,1),n=St(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,s=2*n-a;this.r=gi(s,a,t+1/3),this.g=gi(s,a,t),this.b=gi(s,a,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=jt){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const s=i[1],o=i[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=i[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(s===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){const n=Hr[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ue(t.r),this.g=ue(t.g),this.b=ue(t.b),this}copyLinearToSRGB(t){return this.r=qe(t.r),this.g=qe(t.g),this.b=qe(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return Jt.fromWorkingColorSpace(Pt.copy(this),t),Math.round(St(Pt.r*255,0,255))*65536+Math.round(St(Pt.g*255,0,255))*256+Math.round(St(Pt.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Pt.copy(this),e);const n=Pt.r,i=Pt.g,a=Pt.b,s=Math.max(n,i,a),o=Math.min(n,i,a);let l,c;const h=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=h<=.5?d/(s+o):d/(2-s-o),s){case n:l=(i-a)/d+(i<a?6:0);break;case i:l=(a-n)/d+2;break;case a:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Pt.copy(this),e),t.r=Pt.r,t.g=Pt.g,t.b=Pt.b,t}getStyle(t=jt){Jt.fromWorkingColorSpace(Pt.copy(this),t);const e=Pt.r,n=Pt.g,i=Pt.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ve),this.setHSL(ve.h+t,ve.s+e,ve.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ve),t.getHSL(kn);const n=ci(ve.h,kn.h,e),i=ci(ve.s,kn.s,e),a=ci(ve.l,kn.l,e);return this.setHSL(n,i,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*i,this.g=a[1]*e+a[4]*n+a[7]*i,this.b=a[2]*e+a[5]*n+a[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pt=new zt;zt.NAMES=Hr;let Da=0;class Vr extends jn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Da++}),this.uuid=Je(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(e){const a=i(t.textures),s=i(t.images);a.length>0&&(n.textures=a),s.length>0&&(n.images=s)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let a=0;a!==i;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Na extends Vr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Bn=Ra();function Ra(){const r=new ArrayBuffer(4),t=new Float32Array(r),e=new Uint32Array(r),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(n[l]=0,n[l|256]=32768,i[l]=24,i[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,i[l]=-c-1,i[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,i[l]=13,i[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,i[l]=24,i[l|256]=24):(n[l]=31744,n[l|256]=64512,i[l]=13,i[l|256]=13)}const a=new Uint32Array(2048),s=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,a[l]=c|h}for(let l=1024;l<2048;++l)a[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)s[l]=l<<23;s[31]=1199570944,s[32]=2147483648;for(let l=33;l<63;++l)s[l]=2147483648+(l-32<<23);s[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:i,mantissaTable:a,exponentTable:s,offsetTable:o}}function Ia(r){Math.abs(r)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),r=St(r,-65504,65504),Bn.floatView[0]=r;const t=Bn.uint32View[0],e=t>>23&511;return Bn.baseTable[e]+((t&8388607)>>Bn.shiftTable[e])}const za={toHalfFloat:Ia},xt=new L,Hn=new $;class Vt{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,a=this.itemSize;i<a;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Hn.fromBufferAttribute(this,e),Hn.applyMatrix3(t),this.setXY(e,Hn.x,Hn.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xt.fromBufferAttribute(this,e),xt.applyMatrix3(t),this.setXYZ(e,xt.x,xt.y,xt.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xt.fromBufferAttribute(this,e),xt.applyMatrix4(t),this.setXYZ(e,xt.x,xt.y,xt.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xt.fromBufferAttribute(this,e),xt.applyNormalMatrix(t),this.setXYZ(e,xt.x,xt.y,xt.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xt.fromBufferAttribute(this,e),xt.transformDirection(t),this.setXYZ(e,xt.x,xt.y,xt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ot(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ot(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ot(e,this.array),n=Ot(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ot(e,this.array),n=Ot(n,this.array),i=Ot(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,a){return t*=this.itemSize,this.normalized&&(e=Ot(e,this.array),n=Ot(n,this.array),i=Ot(i,this.array),a=Ot(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Ua extends Vt{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Oa extends Vt{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ct extends Vt{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Fa=0;const Yt=new Gt,vi=new ye,Fe=new L,Bt=new Tn,ln=new Tn,yt=new L;class Ut extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fa++}),this.uuid=Je(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(va(t)?Oa:Ua)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new ht().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yt.makeRotationFromQuaternion(t),this.applyMatrix4(Yt),this}rotateX(t){return Yt.makeRotationX(t),this.applyMatrix4(Yt),this}rotateY(t){return Yt.makeRotationY(t),this.applyMatrix4(Yt),this}rotateZ(t){return Yt.makeRotationZ(t),this.applyMatrix4(Yt),this}translate(t,e,n){return Yt.makeTranslation(t,e,n),this.applyMatrix4(Yt),this}scale(t,e,n){return Yt.makeScale(t,e,n),this.applyMatrix4(Yt),this}lookAt(t){return vi.lookAt(t),vi.updateMatrix(),this.applyMatrix4(vi.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Fe).negate(),this.translate(Fe.x,Fe.y,Fe.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,a=t.length;i<a;i++){const s=t[i];n.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ct(n,3))}else{for(let n=0,i=e.count;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const a=e[n];Bt.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ba);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Bt.setFromBufferAttribute(t),e)for(let a=0,s=e.length;a<s;a++){const o=e[a];ln.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Bt.min,ln.min),Bt.expandByPoint(yt),yt.addVectors(Bt.max,ln.max),Bt.expandByPoint(yt)):(Bt.expandByPoint(ln.min),Bt.expandByPoint(ln.max))}Bt.getCenter(n);let i=0;for(let a=0,s=t.count;a<s;a++)yt.fromBufferAttribute(t,a),i=Math.max(i,n.distanceToSquared(yt));if(e)for(let a=0,s=e.length;a<s;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)yt.fromBufferAttribute(o,c),l&&(Fe.fromBufferAttribute(t,c),yt.add(Fe)),i=Math.max(i,n.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Vt(new Float32Array(4*n.count),4));const s=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<n.count;E++)o[E]=new L,l[E]=new L;const c=new L,h=new L,d=new L,f=new $,u=new $,p=new $,g=new L,v=new L;function _(E,N,O){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,N),d.fromBufferAttribute(n,O),f.fromBufferAttribute(a,E),u.fromBufferAttribute(a,N),p.fromBufferAttribute(a,O),h.sub(c),d.sub(c),u.sub(f),p.sub(f);const z=1/(u.x*p.y-p.x*u.y);isFinite(z)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(d,-u.y).multiplyScalar(z),v.copy(d).multiplyScalar(u.x).addScaledVector(h,-p.x).multiplyScalar(z),o[E].add(g),o[N].add(g),o[O].add(g),l[E].add(v),l[N].add(v),l[O].add(v))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let E=0,N=b.length;E<N;++E){const O=b[E],z=O.start,H=O.count;for(let W=z,I=z+H;W<I;W+=3)_(t.getX(W+0),t.getX(W+1),t.getX(W+2))}const y=new L,S=new L,M=new L,w=new L;function P(E){M.fromBufferAttribute(i,E),w.copy(M);const N=o[E];y.copy(N),y.sub(M.multiplyScalar(M.dot(N))).normalize(),S.crossVectors(w,N);const z=S.dot(l[E])<0?-1:1;s.setXYZW(E,y.x,y.y,y.z,z)}for(let E=0,N=b.length;E<N;++E){const O=b[E],z=O.start,H=O.count;for(let W=z,I=z+H;W<I;W+=3)P(t.getX(W+0)),P(t.getX(W+1)),P(t.getX(W+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Vt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new L,a=new L,s=new L,o=new L,l=new L,c=new L,h=new L,d=new L;if(t)for(let f=0,u=t.count;f<u;f+=3){const p=t.getX(f+0),g=t.getX(f+1),v=t.getX(f+2);i.fromBufferAttribute(e,p),a.fromBufferAttribute(e,g),s.fromBufferAttribute(e,v),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(v,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),a.fromBufferAttribute(e,f+1),s.fromBufferAttribute(e,f+2),h.subVectors(s,a),d.subVectors(i,a),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)yt.fromBufferAttribute(t,e),yt.normalize(),t.setXYZ(e,yt.x,yt.y,yt.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h);let u=0,p=0;for(let g=0,v=l.length;g<v;g++){o.isInterleavedBufferAttribute?u=l[g]*o.data.stride+o.offset:u=l[g]*h;for(let _=0;_<h;_++)f[p++]=c[u++]}return new Vt(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ut,n=this.index.array,i=this.attributes;for(const o in i){const l=i[o],c=t(l,n);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,d=c.length;h<d;h++){const f=c[h],u=t(f,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){const u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(i[l]=h,a=!0)}a&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(t.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],d=a[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const s=t.groups;for(let c=0,h=s.length;c<h;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}class lt extends Ut{constructor(t=1,e=1,n=1,i=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:a,depthSegments:s};const o=this;i=Math.floor(i),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],h=[],d=[];let f=0,u=0;p("z","y","x",-1,-1,n,e,t,s,a,0),p("z","y","x",1,-1,n,e,-t,s,a,1),p("x","z","y",1,1,t,n,e,i,s,2),p("x","z","y",1,-1,t,n,-e,i,s,3),p("x","y","z",1,-1,t,e,n,i,a,4),p("x","y","z",-1,-1,t,e,-n,i,a,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(h,3)),this.setAttribute("uv",new ct(d,2));function p(g,v,_,b,y,S,M,w,P,E,N){const O=S/P,z=M/E,H=S/2,W=M/2,I=w/2,C=P+1,T=E+1;let x=0,F=0;const A=new L;for(let D=0;D<T;D++){const U=D*z-W;for(let B=0;B<C;B++){const X=B*O-H;A[g]=X*b,A[v]=U*y,A[_]=I,c.push(A.x,A.y,A.z),A[g]=0,A[v]=0,A[_]=w>0?1:-1,h.push(A.x,A.y,A.z),d.push(B/P),d.push(1-D/E),x+=1}}for(let D=0;D<E;D++)for(let U=0;U<P;U++){const B=f+U+C*D,X=f+U+C*(D+1),nt=f+(U+1)+C*(D+1),K=f+(U+1)+C*D;l.push(B,X,K),l.push(X,nt,K),F+=6}o.addGroup(u,F,N),u+=F,f+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ka(r){const t={};for(const e in r){t[e]={};for(const n in r[e]){const i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Gr(r){const t={};for(let e=0;e<r.length;e++){const n=ka(r[e]);for(const i in n)t[i]=n[i]}return t}class ae extends Ut{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const a=t/2,s=e/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,d=t/o,f=e/l,u=[],p=[],g=[],v=[];for(let _=0;_<h;_++){const b=_*f-s;for(let y=0;y<c;y++){const S=y*d-a;p.push(S,-b,0),g.push(0,0,1),v.push(y/o),v.push(1-_/l)}}for(let _=0;_<l;_++)for(let b=0;b<o;b++){const y=b+c*_,S=b+c*(_+1),M=b+1+c*(_+1),w=b+1+c*_;u.push(y,S,w),u.push(S,M,w)}this.setIndex(u),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.width,t.height,t.widthSegments,t.heightSegments)}}var Ba=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ha=`#ifdef USE_ALPHAHASH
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
#endif`,Va=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ga=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wa=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qa=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ya=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Xa=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Za=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Ja=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$a=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ja=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qa=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ka=`#ifdef USE_IRIDESCENCE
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
#endif`,ts=`#ifdef USE_BUMPMAP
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
#endif`,es=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ns=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,is=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rs=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,as=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ss=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,os=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ls=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,cs=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,hs=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,fs=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ds=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,us=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ps=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ms=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gs="gl_FragColor = linearToOutputTexel( gl_FragColor );",vs=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_s=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,xs=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ys=`#ifdef USE_ENVMAP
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
#endif`,Ms=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ss=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bs=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ws=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,As=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cs=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Es=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ts=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ps=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ls=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ds=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Ns=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Rs=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Is=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zs=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Us=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Os=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Fs=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,ks=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bs=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hs=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vs=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gs=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ws=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qs=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ys=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xs=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zs=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Js=`#if defined( USE_POINTS_UV )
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
#endif`,$s=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,js=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qs=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ks=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,to=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eo=`#ifdef USE_MORPHTARGETS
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
#endif`,no=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,io=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ro=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,ao=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,so=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oo=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lo=`#ifdef USE_NORMALMAP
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
#endif`,co=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ho=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fo=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,uo=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,po=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mo=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,go=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vo=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_o=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xo=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yo=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mo=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,So=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,bo=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,wo=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Ao=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Co=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eo=`#ifdef USE_SKINNING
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
#endif`,To=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Po=`#ifdef USE_SKINNING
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
#endif`,Lo=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Do=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,No=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ro=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Io=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,zo=`#ifdef USE_TRANSMISSION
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
#endif`,Uo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fo=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ko=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Bo=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ho=`uniform sampler2D t2D;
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
}`,Vo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Go=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wo=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qo=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yo=`#include <common>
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
}`,Xo=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Zo=`#define DISTANCE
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
}`,Jo=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,$o=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jo=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qo=`uniform float scale;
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
}`,Ko=`uniform vec3 diffuse;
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
}`,t0=`#include <common>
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,s0=`#define NORMAL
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
}`,o0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,l0=`#define PHONG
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
}`,c0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,h0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,d0=`#define TOON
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
}`,u0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,p0=`uniform float size;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:Ba,alphahash_pars_fragment:Ha,alphamap_fragment:Va,alphamap_pars_fragment:Ga,alphatest_fragment:Wa,alphatest_pars_fragment:qa,aomap_fragment:Ya,aomap_pars_fragment:Xa,batching_pars_vertex:Za,batching_vertex:Ja,begin_vertex:$a,beginnormal_vertex:ja,bsdfs:Qa,iridescence_fragment:Ka,bumpmap_pars_fragment:ts,clipping_planes_fragment:es,clipping_planes_pars_fragment:ns,clipping_planes_pars_vertex:is,clipping_planes_vertex:rs,color_fragment:as,color_pars_fragment:ss,color_pars_vertex:os,color_vertex:ls,common:cs,cube_uv_reflection_fragment:hs,defaultnormal_vertex:fs,displacementmap_pars_vertex:ds,displacementmap_vertex:us,emissivemap_fragment:ps,emissivemap_pars_fragment:ms,colorspace_fragment:gs,colorspace_pars_fragment:vs,envmap_fragment:_s,envmap_common_pars_fragment:xs,envmap_pars_fragment:ys,envmap_pars_vertex:Ms,envmap_physical_pars_fragment:Ns,envmap_vertex:Ss,fog_vertex:bs,fog_pars_vertex:ws,fog_fragment:As,fog_pars_fragment:Cs,gradientmap_pars_fragment:Es,lightmap_pars_fragment:Ts,lights_lambert_fragment:Ps,lights_lambert_pars_fragment:Ls,lights_pars_begin:Ds,lights_toon_fragment:Rs,lights_toon_pars_fragment:Is,lights_phong_fragment:zs,lights_phong_pars_fragment:Us,lights_physical_fragment:Os,lights_physical_pars_fragment:Fs,lights_fragment_begin:ks,lights_fragment_maps:Bs,lights_fragment_end:Hs,logdepthbuf_fragment:Vs,logdepthbuf_pars_fragment:Gs,logdepthbuf_pars_vertex:Ws,logdepthbuf_vertex:qs,map_fragment:Ys,map_pars_fragment:Xs,map_particle_fragment:Zs,map_particle_pars_fragment:Js,metalnessmap_fragment:$s,metalnessmap_pars_fragment:js,morphinstance_vertex:Qs,morphcolor_vertex:Ks,morphnormal_vertex:to,morphtarget_pars_vertex:eo,morphtarget_vertex:no,normal_fragment_begin:io,normal_fragment_maps:ro,normal_pars_fragment:ao,normal_pars_vertex:so,normal_vertex:oo,normalmap_pars_fragment:lo,clearcoat_normal_fragment_begin:co,clearcoat_normal_fragment_maps:ho,clearcoat_pars_fragment:fo,iridescence_pars_fragment:uo,opaque_fragment:po,packing:mo,premultiplied_alpha_fragment:go,project_vertex:vo,dithering_fragment:_o,dithering_pars_fragment:xo,roughnessmap_fragment:yo,roughnessmap_pars_fragment:Mo,shadowmap_pars_fragment:So,shadowmap_pars_vertex:bo,shadowmap_vertex:wo,shadowmask_pars_fragment:Ao,skinbase_vertex:Co,skinning_pars_vertex:Eo,skinning_vertex:To,skinnormal_vertex:Po,specularmap_fragment:Lo,specularmap_pars_fragment:Do,tonemapping_fragment:No,tonemapping_pars_fragment:Ro,transmission_fragment:Io,transmission_pars_fragment:zo,uv_pars_fragment:Uo,uv_pars_vertex:Oo,uv_vertex:Fo,worldpos_vertex:ko,background_vert:Bo,background_frag:Ho,backgroundCube_vert:Vo,backgroundCube_frag:Go,cube_vert:Wo,cube_frag:qo,depth_vert:Yo,depth_frag:Xo,distanceRGBA_vert:Zo,distanceRGBA_frag:Jo,equirect_vert:$o,equirect_frag:jo,linedashed_vert:Qo,linedashed_frag:Ko,meshbasic_vert:t0,meshbasic_frag:e0,meshlambert_vert:n0,meshlambert_frag:i0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:s0,meshnormal_frag:o0,meshphong_vert:l0,meshphong_frag:c0,meshphysical_vert:h0,meshphysical_frag:f0,meshtoon_vert:d0,meshtoon_frag:u0,points_vert:p0,points_frag:m0,shadow_vert:g0,shadow_frag:v0,sprite_vert:_0,sprite_frag:x0},Xt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}}},dr={basic:{vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Gr([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};dr.physical={uniforms:Gr([dr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};class y0 extends xe{constructor(t=null,e=1,n=1,i,a,s,o,l,c=1003,h=1003,d,f){super(null,s,o,l,c,h,i,a,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class le{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),a=0;e.push(0);for(let s=1;s<=t;s++)n=this.getPoint(s/t),a+=n.distanceTo(i),e.push(a),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const a=n.length;let s;e?s=e:s=t*n[a-1];let o=0,l=a-1,c;for(;o<=l;)if(i=Math.floor(o+(l-o)/2),c=n[i]-s,c<0)o=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===s)return i/(a-1);const h=n[i],f=n[i+1]-h,u=(s-h)/f;return(i+u)/(a-1)}getTangent(t,e){let i=t-1e-4,a=t+1e-4;i<0&&(i=0),a>1&&(a=1);const s=this.getPoint(i),o=this.getPoint(a),l=e||(s.isVector2?new $:new L);return l.copy(o).sub(s).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],a=[],s=[],o=new L,l=new Gt;for(let u=0;u<=t;u++){const p=u/t;i[u]=this.getTangentAt(p,new L)}a[0]=new L,s[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),a[0].crossVectors(i[0],o),s[0].crossVectors(i[0],a[0]);for(let u=1;u<=t;u++){if(a[u]=a[u-1].clone(),s[u]=s[u-1].clone(),o.crossVectors(i[u-1],i[u]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(St(i[u-1].dot(i[u]),-1,1));a[u].applyMatrix4(l.makeRotationAxis(o,p))}s[u].crossVectors(i[u],a[u])}if(e===!0){let u=Math.acos(St(a[0].dot(a[t]),-1,1));u/=t,i[0].dot(o.crossVectors(a[0],a[t]))>0&&(u=-u);for(let p=1;p<=t;p++)a[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),s[p].crossVectors(i[p],a[p])}return{tangents:i,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Bi extends le{constructor(t=0,e=0,n=1,i=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new $){const n=e,i=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=i;for(;a>i;)a-=i;a<Number.EPSILON&&(s?a=0:a=i),this.aClockwise===!0&&!s&&(a===i?a=-i:a=a-i);const o=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class M0 extends Bi{constructor(t,e,n,i,a,s){super(t,e,n,n,i,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function Hi(){let r=0,t=0,e=0,n=0;function i(a,s,o,l){r=a,t=o,e=-3*a+3*s-2*o-l,n=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){i(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,h,d){let f=(s-a)/c-(o-a)/(c+h)+(o-s)/h,u=(o-s)/h-(l-s)/(h+d)+(l-o)/d;f*=h,u*=h,i(s,o,f,u)},calc:function(a){const s=a*a,o=s*a;return r+t*a+e*s+n*o}}}const Vn=new L,_i=new Hi,xi=new Hi,yi=new Hi;class S0 extends le{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,a=i.length,s=(a-(this.closed?0:1))*t;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,h;this.closed||o>0?c=i[(o-1)%a]:(Vn.subVectors(i[0],i[1]).add(i[0]),c=Vn);const d=i[o%a],f=i[(o+1)%a];if(this.closed||o+2<a?h=i[(o+2)%a]:(Vn.subVectors(i[a-1],i[a-2]).add(i[a-1]),h=Vn),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let p=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),v<1e-4&&(v=g),_i.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,g,v),xi.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,g,v),yi.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,g,v)}else this.curveType==="catmullrom"&&(_i.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),xi.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),yi.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(_i.calc(l),xi.calc(l),yi.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ur(r,t,e,n,i){const a=(n-t)*.5,s=(i-e)*.5,o=r*r,l=r*o;return(2*e-2*n+a+s)*l+(-3*e+3*n-2*a-s)*o+a*r+e}function b0(r,t){const e=1-r;return e*e*t}function w0(r,t){return 2*(1-r)*r*t}function A0(r,t){return r*r*t}function un(r,t,e,n){return b0(r,t)+w0(r,e)+A0(r,n)}function C0(r,t){const e=1-r;return e*e*e*t}function E0(r,t){const e=1-r;return 3*e*e*r*t}function T0(r,t){return 3*(1-r)*r*r*t}function P0(r,t){return r*r*r*t}function pn(r,t,e,n,i){return C0(r,t)+E0(r,e)+T0(r,n)+P0(r,i)}class Wr extends le{constructor(t=new $,e=new $,n=new $,i=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new $){const n=e,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(pn(t,i.x,a.x,s.x,o.x),pn(t,i.y,a.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class L0 extends le{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,a=this.v1,s=this.v2,o=this.v3;return n.set(pn(t,i.x,a.x,s.x,o.x),pn(t,i.y,a.y,s.y,o.y),pn(t,i.z,a.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qr extends le{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class D0 extends le{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yr extends le{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){const n=e,i=this.v0,a=this.v1,s=this.v2;return n.set(un(t,i.x,a.x,s.x),un(t,i.y,a.y,s.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class N0 extends le{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,a=this.v1,s=this.v2;return n.set(un(t,i.x,a.x,s.x),un(t,i.y,a.y,s.y),un(t,i.z,a.z,s.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xr extends le{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){const n=e,i=this.points,a=(i.length-1)*t,s=Math.floor(a),o=a-s,l=i[s===0?s:s-1],c=i[s],h=i[s>i.length-2?i.length-1:s+1],d=i[s>i.length-3?i.length-1:s+2];return n.set(ur(o,l.x,c.x,h.x,d.x),ur(o,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new $().fromArray(i))}return this}}var Ti=Object.freeze({__proto__:null,ArcCurve:M0,CatmullRomCurve3:S0,CubicBezierCurve:Wr,CubicBezierCurve3:L0,EllipseCurve:Bi,LineCurve:qr,LineCurve3:D0,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:N0,SplineCurve:Xr});class R0 extends le{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ti[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let a=0;for(;a<i.length;){if(i[a]>=n){const s=i[a]-n,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,e)}a++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,a=this.curves;i<a.length;i++){const s=a[i],o=s.isEllipseCurve?t*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?t*s.points.length:t,l=s.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Ti[i.type]().fromJSON(i))}return this}}class pr extends R0{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new qr(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const a=new Yr(this.currentPoint.clone(),new $(t,e),new $(n,i));return this.curves.push(a),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,a,s){const o=new Wr(this.currentPoint.clone(),new $(t,e),new $(n,i),new $(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Xr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,i,a,s),this}absarc(t,e,n,i,a,s){return this.absellipse(t,e,n,n,i,a,s),this}ellipse(t,e,n,i,a,s,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,a,s,o,l),this}absellipse(t,e,n,i,a,s,o,l){const c=new Bi(t,e,n,i,a,s,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ve extends Ut{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=St(i,0,Math.PI*2);const a=[],s=[],o=[],l=[],c=[],h=1/e,d=new L,f=new $,u=new L,p=new L,g=new L;let v=0,_=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:v=t[b+1].x-t[b].x,_=t[b+1].y-t[b].y,u.x=_*1,u.y=-v,u.z=_*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(g.x,g.y,g.z);break;default:v=t[b+1].x-t[b].x,_=t[b+1].y-t[b].y,u.x=_*1,u.y=-v,u.z=_*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(p)}for(let b=0;b<=e;b++){const y=n+b*h*i,S=Math.sin(y),M=Math.cos(y);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*S,d.y=t[w].y,d.z=t[w].x*M,s.push(d.x,d.y,d.z),f.x=b/e,f.y=w/(t.length-1),o.push(f.x,f.y);const P=l[3*w+0]*S,E=l[3*w+1],N=l[3*w+0]*M;c.push(P,E,N)}}for(let b=0;b<e;b++)for(let y=0;y<t.length-1;y++){const S=y+b*t.length,M=S,w=S+t.length,P=S+t.length+1,E=S+1;a.push(M,w,E),a.push(P,E,w)}this.setIndex(a),this.setAttribute("position",new ct(s,3)),this.setAttribute("uv",new ct(o,2)),this.setAttribute("normal",new ct(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ve(t.points,t.segments,t.phiStart,t.phiLength)}}class re extends Ut{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const a=[],s=[],o=[],l=[],c=new L,h=new $;s.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const u=n+d/e*i;c.x=t*Math.cos(u),c.y=t*Math.sin(u),s.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(s[f]/t+1)/2,h.y=(s[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)a.push(d,d+1,0);this.setIndex(a),this.setAttribute("position",new ct(s,3)),this.setAttribute("normal",new ct(o,3)),this.setAttribute("uv",new ct(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new re(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dt extends Ut{constructor(t=1,e=1,n=1,i=32,a=1,s=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:o,thetaLength:l};const c=this;i=Math.floor(i),a=Math.floor(a);const h=[],d=[],f=[],u=[];let p=0;const g=[],v=n/2;let _=0;b(),s===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ct(d,3)),this.setAttribute("normal",new ct(f,3)),this.setAttribute("uv",new ct(u,2));function b(){const S=new L,M=new L;let w=0;const P=(e-t)/n;for(let E=0;E<=a;E++){const N=[],O=E/a,z=O*(e-t)+t;for(let H=0;H<=i;H++){const W=H/i,I=W*l+o,C=Math.sin(I),T=Math.cos(I);M.x=z*C,M.y=-O*n+v,M.z=z*T,d.push(M.x,M.y,M.z),S.set(C,P,T).normalize(),f.push(S.x,S.y,S.z),u.push(W,1-O),N.push(p++)}g.push(N)}for(let E=0;E<i;E++)for(let N=0;N<a;N++){const O=g[N][E],z=g[N+1][E],H=g[N+1][E+1],W=g[N][E+1];(t>0||N!==0)&&(h.push(O,z,W),w+=3),(e>0||N!==a-1)&&(h.push(z,H,W),w+=3)}c.addGroup(_,w,0),_+=w}function y(S){const M=p,w=new $,P=new L;let E=0;const N=S===!0?t:e,O=S===!0?1:-1;for(let H=1;H<=i;H++)d.push(0,v*O,0),f.push(0,O,0),u.push(.5,.5),p++;const z=p;for(let H=0;H<=i;H++){const I=H/i*l+o,C=Math.cos(I),T=Math.sin(I);P.x=N*T,P.y=v*O,P.z=N*C,d.push(P.x,P.y,P.z),f.push(0,O,0),w.x=C*.5+.5,w.y=T*.5*O+.5,u.push(w.x,w.y),p++}for(let H=0;H<i;H++){const W=M+H,I=z+H;S===!0?h.push(I,I+1,W):h.push(I+1,I,W),E+=3}c.addGroup(_,E,S===!0?1:2),_+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Qn extends pr{constructor(t){super(t),this.uuid=Je(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new pr().fromJSON(i))}return this}}const I0={triangulate:function(r,t,e=2){const n=t&&t.length,i=n?t[0]*e:r.length;let a=Zr(r,0,i,e,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c,h,d,f,u;if(n&&(a=k0(r,t,a,e)),r.length>80*e){o=c=r[0],l=h=r[1];for(let p=e;p<i;p+=e)d=r[p],f=r[p+1],d<o&&(o=d),f<l&&(l=f),d>c&&(c=d),f>h&&(h=f);u=Math.max(c-o,h-l),u=u!==0?32767/u:0}return yn(a,s,e,o,l,u,0),s}};function Zr(r,t,e,n,i){let a,s;if(i===$0(r,t,e,n)>0)for(a=t;a<e;a+=n)s=mr(a,r[a],r[a+1],s);else for(a=e-n;a>=t;a-=n)s=mr(a,r[a],r[a+1],s);return s&&Kn(s,s.next)&&(Sn(s),s=s.next),s}function Te(r,t){if(!r)return r;t||(t=r);let e=r,n;do if(n=!1,!e.steiner&&(Kn(e,e.next)||vt(e.prev,e,e.next)===0)){if(Sn(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yn(r,t,e,n,i,a,s){if(!r)return;!s&&a&&W0(r,n,i,a);let o=r,l,c;for(;r.prev!==r.next;){if(l=r.prev,c=r.next,a?U0(r,n,i,a):z0(r)){t.push(l.i/e|0),t.push(r.i/e|0),t.push(c.i/e|0),Sn(r),r=c.next,o=c.next;continue}if(r=c,r===o){s?s===1?(r=O0(Te(r),t,e),yn(r,t,e,n,i,a,2)):s===2&&F0(r,t,e,n,i,a):yn(Te(r),t,e,n,i,a,1);break}}}function z0(r){const t=r.prev,e=r,n=r.next;if(vt(t,e,n)>=0)return!1;const i=t.x,a=e.x,s=n.x,o=t.y,l=e.y,c=n.y,h=i<a?i<s?i:s:a<s?a:s,d=o<l?o<c?o:c:l<c?l:c,f=i>a?i>s?i:s:a>s?a:s,u=o>l?o>c?o:c:l>c?l:c;let p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Ge(i,o,a,l,s,c,p.x,p.y)&&vt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function U0(r,t,e,n){const i=r.prev,a=r,s=r.next;if(vt(i,a,s)>=0)return!1;const o=i.x,l=a.x,c=s.x,h=i.y,d=a.y,f=s.y,u=o<l?o<c?o:c:l<c?l:c,p=h<d?h<f?h:f:d<f?d:f,g=o>l?o>c?o:c:l>c?l:c,v=h>d?h>f?h:f:d>f?d:f,_=Pi(u,p,t,e,n),b=Pi(g,v,t,e,n);let y=r.prevZ,S=r.nextZ;for(;y&&y.z>=_&&S&&S.z<=b;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=v&&y!==i&&y!==s&&Ge(o,h,l,d,c,f,y.x,y.y)&&vt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=u&&S.x<=g&&S.y>=p&&S.y<=v&&S!==i&&S!==s&&Ge(o,h,l,d,c,f,S.x,S.y)&&vt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=_;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=v&&y!==i&&y!==s&&Ge(o,h,l,d,c,f,y.x,y.y)&&vt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=b;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=v&&S!==i&&S!==s&&Ge(o,h,l,d,c,f,S.x,S.y)&&vt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function O0(r,t,e){let n=r;do{const i=n.prev,a=n.next.next;!Kn(i,a)&&Jr(i,n,n.next,a)&&Mn(i,a)&&Mn(a,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(a.i/e|0),Sn(n),Sn(n.next),n=r=a),n=n.next}while(n!==r);return Te(n)}function F0(r,t,e,n,i,a){let s=r;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&X0(s,o)){let l=$r(s,o);s=Te(s,s.next),l=Te(l,l.next),yn(s,t,e,n,i,a,0),yn(l,t,e,n,i,a,0);return}o=o.next}s=s.next}while(s!==r)}function k0(r,t,e,n){const i=[];let a,s,o,l,c;for(a=0,s=t.length;a<s;a++)o=t[a]*n,l=a<s-1?t[a+1]*n:r.length,c=Zr(r,o,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Y0(c));for(i.sort(B0),a=0;a<i.length;a++)e=H0(i[a],e);return e}function B0(r,t){return r.x-t.x}function H0(r,t){const e=V0(r,t);if(!e)return t;const n=$r(e,r);return Te(n,n.next),Te(e,e.next)}function V0(r,t){let e=t,n=-1/0,i;const a=r.x,s=r.y;do{if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=a&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===a))return i}e=e.next}while(e!==t);if(!i)return null;const o=i,l=i.x,c=i.y;let h=1/0,d;e=i;do a>=e.x&&e.x>=l&&a!==e.x&&Ge(s<c?a:n,s,l,c,s<c?n:a,s,e.x,e.y)&&(d=Math.abs(s-e.y)/(a-e.x),Mn(e,r)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&G0(i,e)))&&(i=e,h=d)),e=e.next;while(e!==o);return i}function G0(r,t){return vt(r.prev,r,t.prev)<0&&vt(t.next,r,r.next)<0}function W0(r,t,e,n){let i=r;do i.z===0&&(i.z=Pi(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==r);i.prevZ.nextZ=null,i.prevZ=null,q0(i)}function q0(r){let t,e,n,i,a,s,o,l,c=1;do{for(e=r,r=null,a=null,s=0;e;){for(s++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,l--),a?a.nextZ=i:r=i,i.prevZ=a,a=i;e=n}a.nextZ=null,c*=2}while(s>1);return r}function Pi(r,t,e,n,i){return r=(r-e)*i|0,t=(t-n)*i|0,r=(r|r<<8)&16711935,r=(r|r<<4)&252645135,r=(r|r<<2)&858993459,r=(r|r<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,r|t<<1}function Y0(r){let t=r,e=r;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==r);return e}function Ge(r,t,e,n,i,a,s,o){return(i-s)*(t-o)>=(r-s)*(a-o)&&(r-s)*(n-o)>=(e-s)*(t-o)&&(e-s)*(a-o)>=(i-s)*(n-o)}function X0(r,t){return r.next.i!==t.i&&r.prev.i!==t.i&&!Z0(r,t)&&(Mn(r,t)&&Mn(t,r)&&J0(r,t)&&(vt(r.prev,r,t.prev)||vt(r,t.prev,t))||Kn(r,t)&&vt(r.prev,r,r.next)>0&&vt(t.prev,t,t.next)>0)}function vt(r,t,e){return(t.y-r.y)*(e.x-t.x)-(t.x-r.x)*(e.y-t.y)}function Kn(r,t){return r.x===t.x&&r.y===t.y}function Jr(r,t,e,n){const i=Wn(vt(r,t,e)),a=Wn(vt(r,t,n)),s=Wn(vt(e,n,r)),o=Wn(vt(e,n,t));return!!(i!==a&&s!==o||i===0&&Gn(r,e,t)||a===0&&Gn(r,n,t)||s===0&&Gn(e,r,n)||o===0&&Gn(e,t,n))}function Gn(r,t,e){return t.x<=Math.max(r.x,e.x)&&t.x>=Math.min(r.x,e.x)&&t.y<=Math.max(r.y,e.y)&&t.y>=Math.min(r.y,e.y)}function Wn(r){return r>0?1:r<0?-1:0}function Z0(r,t){let e=r;do{if(e.i!==r.i&&e.next.i!==r.i&&e.i!==t.i&&e.next.i!==t.i&&Jr(e,e.next,r,t))return!0;e=e.next}while(e!==r);return!1}function Mn(r,t){return vt(r.prev,r,r.next)<0?vt(r,t,r.next)>=0&&vt(r,r.prev,t)>=0:vt(r,t,r.prev)<0||vt(r,r.next,t)<0}function J0(r,t){let e=r,n=!1;const i=(r.x+t.x)/2,a=(r.y+t.y)/2;do e.y>a!=e.next.y>a&&e.next.y!==e.y&&i<(e.next.x-e.x)*(a-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==r);return n}function $r(r,t){const e=new Li(r.i,r.x,r.y),n=new Li(t.i,t.x,t.y),i=r.next,a=t.prev;return r.next=t,t.prev=r,e.next=i,i.prev=e,n.next=e,e.prev=n,a.next=n,n.prev=a,n}function mr(r,t,e,n){const i=new Li(r,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Sn(r){r.next.prev=r.prev,r.prev.next=r.next,r.prevZ&&(r.prevZ.nextZ=r.nextZ),r.nextZ&&(r.nextZ.prevZ=r.prevZ)}function Li(r,t,e){this.i=r,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function $0(r,t,e,n){let i=0;for(let a=t,s=e-n;a<e;a+=n)i+=(r[s]-r[a])*(r[a+1]+r[s+1]),s=a;return i}class mn{static area(t){const e=t.length;let n=0;for(let i=e-1,a=0;a<e;i=a++)n+=t[i].x*t[a].y-t[a].x*t[i].y;return n*.5}static isClockWise(t){return mn.area(t)<0}static triangulateShape(t,e){const n=[],i=[],a=[];gr(t),vr(n,t);let s=t.length;e.forEach(gr);for(let l=0;l<e.length;l++)i.push(s),s+=e[l].length,vr(n,e[l]);const o=I0.triangulate(n,i);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function gr(r){const t=r.length;t>2&&r[t-1].equals(r[0])&&r.pop()}function vr(r,t){for(let e=0;e<t.length;e++)r.push(t[e].x),r.push(t[e].y)}class Ln extends Ut{constructor(t=new Qn([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],a=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];s(c)}this.setAttribute("position",new ct(i,3)),this.setAttribute("uv",new ct(a,2)),this.computeVertexNormals();function s(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3;const _=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:j0;let y,S=!1,M,w,P,E;_&&(y=_.getSpacedPoints(h),S=!0,f=!1,M=_.computeFrenetFrames(h,!1),w=new L,P=new L,E=new L),f||(v=0,u=0,p=0,g=0);const N=o.extractPoints(c);let O=N.shape;const z=N.holes;if(!mn.isClockWise(O)){O=O.reverse();for(let q=0,Z=z.length;q<Z;q++){const j=z[q];mn.isClockWise(j)&&(z[q]=j.reverse())}}const W=mn.triangulateShape(O,z),I=O;for(let q=0,Z=z.length;q<Z;q++){const j=z[q];O=O.concat(j)}function C(q,Z,j){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Z,j)}const T=O.length,x=W.length;function F(q,Z,j){let rt,tt,ft;const dt=q.x-Z.x,_t=q.y-Z.y,Nt=j.x-q.x,At=j.y-q.y,nn=dt*dt+_t*_t,li=dt*At-_t*Nt;if(Math.abs(li)>Number.EPSILON){const ce=Math.sqrt(nn),Xi=Math.sqrt(Nt*Nt+At*At),Zi=Z.x-_t/ce,Ji=Z.y+dt/ce,pa=j.x-At/Xi,ma=j.y+Nt/Xi,$i=((pa-Zi)*At-(ma-Ji)*Nt)/(dt*At-_t*Nt);rt=Zi+dt*$i-q.x,tt=Ji+_t*$i-q.y;const ji=rt*rt+tt*tt;if(ji<=2)return new $(rt,tt);ft=Math.sqrt(ji/2)}else{let ce=!1;dt>Number.EPSILON?Nt>Number.EPSILON&&(ce=!0):dt<-Number.EPSILON?Nt<-Number.EPSILON&&(ce=!0):Math.sign(_t)===Math.sign(At)&&(ce=!0),ce?(rt=-_t,tt=dt,ft=Math.sqrt(nn)):(rt=dt,tt=_t,ft=Math.sqrt(nn/2))}return new $(rt/ft,tt/ft)}const A=[];for(let q=0,Z=I.length,j=Z-1,rt=q+1;q<Z;q++,j++,rt++)j===Z&&(j=0),rt===Z&&(rt=0),A[q]=F(I[q],I[j],I[rt]);const D=[];let U,B=A.concat();for(let q=0,Z=z.length;q<Z;q++){const j=z[q];U=[];for(let rt=0,tt=j.length,ft=tt-1,dt=rt+1;rt<tt;rt++,ft++,dt++)ft===tt&&(ft=0),dt===tt&&(dt=0),U[rt]=F(j[rt],j[ft],j[dt]);D.push(U),B=B.concat(U)}for(let q=0;q<v;q++){const Z=q/v,j=u*Math.cos(Z*Math.PI/2),rt=p*Math.sin(Z*Math.PI/2)+g;for(let tt=0,ft=I.length;tt<ft;tt++){const dt=C(I[tt],A[tt],rt);it(dt.x,dt.y,-j)}for(let tt=0,ft=z.length;tt<ft;tt++){const dt=z[tt];U=D[tt];for(let _t=0,Nt=dt.length;_t<Nt;_t++){const At=C(dt[_t],U[_t],rt);it(At.x,At.y,-j)}}}const X=p+g;for(let q=0;q<T;q++){const Z=f?C(O[q],B[q],X):O[q];S?(P.copy(M.normals[0]).multiplyScalar(Z.x),w.copy(M.binormals[0]).multiplyScalar(Z.y),E.copy(y[0]).add(P).add(w),it(E.x,E.y,E.z)):it(Z.x,Z.y,0)}for(let q=1;q<=h;q++)for(let Z=0;Z<T;Z++){const j=f?C(O[Z],B[Z],X):O[Z];S?(P.copy(M.normals[q]).multiplyScalar(j.x),w.copy(M.binormals[q]).multiplyScalar(j.y),E.copy(y[q]).add(P).add(w),it(E.x,E.y,E.z)):it(j.x,j.y,d/h*q)}for(let q=v-1;q>=0;q--){const Z=q/v,j=u*Math.cos(Z*Math.PI/2),rt=p*Math.sin(Z*Math.PI/2)+g;for(let tt=0,ft=I.length;tt<ft;tt++){const dt=C(I[tt],A[tt],rt);it(dt.x,dt.y,d+j)}for(let tt=0,ft=z.length;tt<ft;tt++){const dt=z[tt];U=D[tt];for(let _t=0,Nt=dt.length;_t<Nt;_t++){const At=C(dt[_t],U[_t],rt);S?it(At.x,At.y+y[h-1].y,y[h-1].x+j):it(At.x,At.y,d+j)}}}nt(),K();function nt(){const q=i.length/3;if(f){let Z=0,j=T*Z;for(let rt=0;rt<x;rt++){const tt=W[rt];bt(tt[2]+j,tt[1]+j,tt[0]+j)}Z=h+v*2,j=T*Z;for(let rt=0;rt<x;rt++){const tt=W[rt];bt(tt[0]+j,tt[1]+j,tt[2]+j)}}else{for(let Z=0;Z<x;Z++){const j=W[Z];bt(j[2],j[1],j[0])}for(let Z=0;Z<x;Z++){const j=W[Z];bt(j[0]+T*h,j[1]+T*h,j[2]+T*h)}}n.addGroup(q,i.length/3-q,0)}function K(){const q=i.length/3;let Z=0;V(I,Z),Z+=I.length;for(let j=0,rt=z.length;j<rt;j++){const tt=z[j];V(tt,Z),Z+=tt.length}n.addGroup(q,i.length/3-q,1)}function V(q,Z){let j=q.length;for(;--j>=0;){const rt=j;let tt=j-1;tt<0&&(tt=q.length-1);for(let ft=0,dt=h+v*2;ft<dt;ft++){const _t=T*ft,Nt=T*(ft+1),At=Z+rt+_t,nn=Z+tt+_t,li=Z+tt+Nt,ce=Z+rt+Nt;Ft(At,nn,li,ce)}}}function it(q,Z,j){l.push(q),l.push(Z),l.push(j)}function bt(q,Z,j){wt(q),wt(Z),wt(j);const rt=i.length/3,tt=b.generateTopUV(n,i,rt-3,rt-2,rt-1);qt(tt[0]),qt(tt[1]),qt(tt[2])}function Ft(q,Z,j,rt){wt(q),wt(Z),wt(rt),wt(Z),wt(j),wt(rt);const tt=i.length/3,ft=b.generateSideWallUV(n,i,tt-6,tt-3,tt-2,tt-1);qt(ft[0]),qt(ft[1]),qt(ft[3]),qt(ft[1]),qt(ft[2]),qt(ft[3])}function wt(q){i.push(l[q*3+0]),i.push(l[q*3+1]),i.push(l[q*3+2])}function qt(q){a.push(q.x),a.push(q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Q0(e,n,t)}static fromJSON(t,e){const n=[];for(let a=0,s=t.shapes.length;a<s;a++){const o=e[t.shapes[a]];n.push(o)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ti[i.type]().fromJSON(i)),new Ln(n,t.options)}}const j0={generateTopUV:function(r,t,e,n,i){const a=t[e*3],s=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new $(a,s),new $(o,l),new $(c,h)]},generateSideWallUV:function(r,t,e,n,i,a){const s=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],p=t[i*3+2],g=t[a*3],v=t[a*3+1],_=t[a*3+2];return Math.abs(o-h)<Math.abs(s-c)?[new $(s,1-l),new $(c,1-d),new $(f,1-p),new $(g,1-_)]:[new $(o,1-l),new $(h,1-d),new $(u,1-p),new $(v,1-_)]}};function Q0(r,t,e){if(e.shapes=[],Array.isArray(r))for(let n=0,i=r.length;n<i;n++){const a=r[n];e.shapes.push(a.uuid)}else e.shapes.push(r.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class ti extends Ut{constructor(t=.5,e=1,n=32,i=1,a=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:a,thetaLength:s},n=Math.max(3,n),i=Math.max(1,i);const o=[],l=[],c=[],h=[];let d=t;const f=(e-t)/i,u=new L,p=new $;for(let g=0;g<=i;g++){for(let v=0;v<=n;v++){const _=a+v/n*s;u.x=d*Math.cos(_),u.y=d*Math.sin(_),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}d+=f}for(let g=0;g<i;g++){const v=g*(n+1);for(let _=0;_<n;_++){const b=_+v,y=b,S=b+n+1,M=b+n+2,w=b+1;o.push(y,S,w),o.push(S,M,w)}}this.setIndex(o),this.setAttribute("position",new ct(l,3)),this.setAttribute("normal",new ct(c,3)),this.setAttribute("uv",new ct(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ti(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class je extends Ut{constructor(t=1,e=32,n=16,i=0,a=Math.PI*2,s=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:a,thetaStart:s,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(s+o,Math.PI);let c=0;const h=[],d=new L,f=new L,u=[],p=[],g=[],v=[];for(let _=0;_<=n;_++){const b=[],y=_/n;let S=0;_===0&&s===0?S=.5/e:_===n&&l===Math.PI&&(S=-.5/e);for(let M=0;M<=e;M++){const w=M/e;d.x=-t*Math.cos(i+w*a)*Math.sin(s+y*o),d.y=t*Math.cos(s+y*o),d.z=t*Math.sin(i+w*a)*Math.sin(s+y*o),p.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),v.push(w+S,1-y),b.push(c++)}h.push(b)}for(let _=0;_<n;_++)for(let b=0;b<e;b++){const y=h[_][b+1],S=h[_][b],M=h[_+1][b],w=h[_+1][b+1];(_!==0||s>0)&&u.push(y,S,w),(_!==n-1||l<Math.PI)&&u.push(S,M,w)}this.setIndex(u),this.setAttribute("position",new ct(p,3)),this.setAttribute("normal",new ct(g,3)),this.setAttribute("uv",new ct(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new je(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Dn extends Ut{constructor(t=1,e=.4,n=12,i=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:a},n=Math.floor(n),i=Math.floor(i);const s=[],o=[],l=[],c=[],h=new L,d=new L,f=new L;for(let u=0;u<=n;u++)for(let p=0;p<=i;p++){const g=p/i*a,v=u/n*Math.PI*2;d.x=(t+e*Math.cos(v))*Math.cos(g),d.y=(t+e*Math.cos(v))*Math.sin(g),d.z=e*Math.sin(v),o.push(d.x,d.y,d.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),f.subVectors(d,h).normalize(),l.push(f.x,f.y,f.z),c.push(p/i),c.push(u/n)}for(let u=1;u<=n;u++)for(let p=1;p<=i;p++){const g=(i+1)*u+p-1,v=(i+1)*(u-1)+p-1,_=(i+1)*(u-1)+p,b=(i+1)*u+p;s.push(g,v,b),s.push(v,_,b)}this.setIndex(s),this.setAttribute("position",new ct(o,3)),this.setAttribute("normal",new ct(l,3)),this.setAttribute("uv",new ct(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");const ke=(r,t,e)=>r+(t-r)*e,Di=(r,t,e)=>{const n=Math.min(1,Math.max(0,(e-r)/(t-r)));return n*n*(3-2*n)},ei={on:!1},K0=[.3,.55,1,0],_r=()=>({pos:[],nor:[],col:[],mat:[]});function xr(r){const t=new Ut;return t.setAttribute("position",new ct(r.pos,3)),t.setAttribute("normal",new ct(r.nor,3)),t.setAttribute("color",new ct(r.col,3)),t.setAttribute("aMat",new ct(r.mat,4)),t}function J(r,t,e=K0){r.index&&(r=r.toNonIndexed()),r.deleteAttribute("uv"),r.attributes.normal||r.computeVertexNormals();const n=r.attributes.position.count,i=new Float32Array(n*3),a=new Float32Array(n*4);for(let s=0;s<n;s++)i[s*3]=t.r,i[s*3+1]=t.g,i[s*3+2]=t.b,a.set(e,s*4);return r.setAttribute("color",new Vt(i,3)),r.setAttribute("aMat",new Vt(a,4)),r.clearGroups(),r}function $t(r,t){const e=r.length;if(t<=r[0][0])return r[0][1];if(t>=r[e-1][0])return r[e-1][1];let n=1;for(;r[n][0]<t;)n++;const i=h=>(r[h+1][1]-r[h][1])/(r[h+1][0]-r[h][0]),a=h=>{if(h===0)return i(0);if(h===e-1)return i(e-2);const d=i(h-1),f=i(h);return d*f<=0?0:2*d*f/(d+f)},s=r[n][0]-r[n-1][0],o=(t-r[n-1][0])/s,l=o*o,c=l*o;return(2*c-3*l+1)*r[n-1][1]+(c-2*l+o)*s*a(n-1)+(-2*c+3*l)*r[n][1]+(c-l)*s*a(n)}function oe(r,t,e,n,i){const a=r.length,s=r[0].length,o=[],l=new L,c=new L,h=new L;for(let f=0;f<a;f++){o.push([]);for(let u=0;u<s;u++){const p=r[Math.min(a-1,f+1)][u],g=r[Math.max(0,f-1)][u],v=r[f][t?(u+1)%s:Math.min(s-1,u+1)],_=r[f][t?(u+s-1)%s:Math.max(0,u-1)],b=r[f][u],y=i(b);l.set(p[0]-g[0],p[1]-g[1],p[2]-g[2]),c.set(v[0]-_[0],v[1]-_[1],v[2]-_[2]),h.crossVectors(l,c),h.lengthSq()<1e-14&&h.set(b[0]-y[0],b[1]-y[1],b[2]-y[2]),h.normalize(),h.x*(b[0]-y[0])+h.y*(b[1]-y[1])+h.z*(b[2]-y[2])<0&&h.negate(),o[f].push([h.x,h.y,h.z])}}const d=t?s:s-1;for(let f=0;f<a-1;f++)for(let u=0;u<d;u++){const p=(u+1)%s,g=[[f,u],[f,p],[f+1,p],[f+1,u]],v=g.map(([N,O])=>r[N][O]),_=g.map(([N,O])=>o[N][O]),b=(v[0][0]+v[1][0]+v[2][0]+v[3][0])/4,y=(v[0][1]+v[1][1]+v[2][1]+v[3][1])/4,S=(v[0][2]+v[1][2]+v[2][2]+v[3][2])/4,M=e(f,u,b,y,S);if(!M)continue;const[w,P]=M;l.set(v[2][0]-v[0][0],v[2][1]-v[0][1],v[2][2]-v[0][2]),c.set(v[3][0]-v[1][0],v[3][1]-v[1][1],v[3][2]-v[1][2]),h.crossVectors(l,c);const E=h.x*(_[0][0]+_[2][0])+h.y*(_[0][1]+_[2][1])+h.z*(_[0][2]+_[2][2])<0;for(const N of E?[0,2,1,0,3,2]:[0,1,2,0,2,3])n.pos.push(v[N][0],v[N][1],v[N][2]),n.nor.push(_[N][0],_[N][1],_[N][2]),n.col.push(w.r,w.g,w.b),n.mat.push(P[0],P[1],P[2],P[3])}}const tl=r=>r.map(t=>t.map(e=>[-e[0],e[1],e[2]]));function Jn(r,t){let e=1;for(;e<r.length-1&&r[e][2]<t;)e++;const n=r[e-1],i=r[e],a=Math.min(1,Math.max(0,(t-n[2])/Math.max(1e-9,i[2]-n[2]))),s=i[0]-n[0],o=i[1]-n[1],l=Math.hypot(s,o)||1;return[n[0]+s*a,n[1]+o*a,-o/l,s/l]}function Le(r){const{L:t,SH:e,FLOOR:n,PLAN:i,CROWN:a,RAIL:s,TOPC:o,endF:l,endR:c,bulge:h}=r;function d(C){const T=Math.abs(C),x=C>0?l:c,F=wt=>Math.min(1,Math.max(0,wt)),A=F((T-(t-x.rs))/x.rs),D=F((T-(t-x.rp))/x.rp),U=Math.pow(Math.max(0,1-Math.pow(A,x.ms)),1/x.ms),B=x.pmin+(1-x.pmin)*Math.pow(Math.max(0,1-Math.pow(D,x.mp)),1/x.mp),X=$t(i,C)*B,nt=wt=>x.yn+(wt-x.yn)*U,K=$t(e,C),V=nt($t(n,C)),it=nt(K),bt=nt(K+$t(a,C)),Ft=Math.max(1e-4,it-V);return{s:U,w:X,y0:V,ySh:it,y1:bt,wR:X-r.inR,wS:X-r.inS,rr:Math.min(.07,Ft*.25),rsx:r.rsx*B,rsy:Math.min(r.rsy,Ft*.2)}}const f=r.crease??[],u=r.fender;function p(C,T,x,F){let A=0;for(const[D,U,B]of f){const X=1-Math.abs(x-D)/B;X>0&&(A+=U*X*Math.sqrt(X))}if(u)for(const D of u.z){const U=Math.hypot(C-D,T-u.r)-u.arch;U<.13&&(A+=u.f*(1-Di(.012,.13,U)))}return A*F}function g(C,T){if(Math.abs(C)>=t)return-1;const x=d(C);if(x.s<=1e-4||T<x.y0||T>x.y1)return-1;if(T<x.y0+x.rr){const F=(T-x.y0-x.rr)/x.rr;return x.wR-x.rr+x.rr*Math.sqrt(Math.max(0,1-F*F))+p(C,T,0,x.s)}if(T<=x.ySh-x.rsy){const F=(T-x.y0-x.rr)/Math.max(1e-5,x.ySh-x.rsy-x.y0-x.rr);return ke(x.wR,x.wS,F)+h*4*F*(1-F)*x.s+p(C,T,F,x.s)}if(T<=x.ySh){const F=(T-(x.ySh-x.rsy))/x.rsy;return x.wS-x.rsx+x.rsx*Math.sqrt(Math.max(0,1-F*F))}return(x.wS-x.rsx)*Math.sqrt(Math.max(0,1-(T-x.ySh)/Math.max(1e-6,x.y1-x.ySh)))}function v(C,T){const x=d(C),F=x.wS-x.rsx,A=Math.abs(T);if(A<=F)return x.ySh+(x.y1-x.ySh)*(1-A/F*(A/F));const D=Math.min(1,(A-F)/x.rsx);return x.ySh-x.rsy+x.rsy*Math.sqrt(Math.max(0,1-D*D))}function _(C,T){const x=d(C),F=[],[A,D,U,B,X]=T;for(let K=0;K<A;K++)F.push([(x.wR-x.rr)*(K/A),x.y0]);for(let K=0;K<D;K++){const V=-Math.PI/2+K/D*Math.PI/2,it=x.y0+x.rr+x.rr*Math.sin(V);F.push([x.wR-x.rr+x.rr*Math.cos(V)+p(C,it,0,x.s),it])}for(let K=0;K<U;K++){const V=K/U,it=ke(x.y0+x.rr,x.ySh-x.rsy,V);F.push([ke(x.wR,x.wS,V)+h*4*V*(1-V)*x.s+p(C,it,V,x.s),it])}for(let K=0;K<B;K++){const V=K/B*Math.PI/2;F.push([x.wS-x.rsx+x.rsx*Math.cos(V),x.ySh-x.rsy+x.rsy*Math.sin(V)])}const nt=x.wS-x.rsx;for(let K=0;K<=X;K++){const V=K/X;F.push([nt*(1-V),x.ySh+(x.y1-x.ySh)*(1-(1-V)*(1-V))])}return F}const b=r.gfr,y=r.tfr??[0,.1,.32,.55,.78,1];function S(C){const T=$t(e,C)-.015,x=$t(i,C)-r.inS-r.rsx*.5,F=Math.max(T+.004,$t(s,C)),A=Math.max(F+.003,$t(o,C)),D=(C-r.zq[0])/r.zq[1];return{yb:T,wb:x,yr:F,yt:A,wr:(x-r.lean*(F-T))*(1-.035*D*D),rc:Math.min(r.rc,(F-T)*.45)}}function M(C,T){const x=S(C),F=[];for(let D=0;D<4;D++){const U=b[D];F.push([ke(x.wb,x.wr,U)+r.bow*4*U*(1-U),ke(x.yb,x.yr-x.rc,U)])}for(let D=0;D<T;D++){const U=D/T*Math.PI/2;F.push([x.wr-x.rc+x.rc*Math.cos(U),x.yr-x.rc+x.rc*Math.sin(U)])}const A=x.wr-x.rc;for(const D of y)F.push([A*(1-D),x.yr+(x.yt-x.yr)*(1-(1-D)*(1-D))]);return F}const w=new Map;function P(C,T){const x=`${C}|${Math.round(T*400)}`;let F=w.get(x);if(F)return F;T=Math.round(T*400)/400;let A=t-.8,D=t;for(let K=0;K<26;K++){const V=(A+D)/2;g(C*V,T)>=0?A=V:D=V}F=[[0,A,0]];let U=0,B=0,X=A;const nt=60;for(let K=0;K<=nt;K++){const V=A-1.5*Math.pow(K/nt,3),it=Math.max(0,g(C*V,T));U+=Math.hypot(it-B,V-X),F.push([it,V,U]),B=it,X=V}return w.set(x,F),F}function E(C,T,x,F,A){const D=[];for(let U=0;U<=x;U++){const B=[];for(let X=0;X<=F;X++){const[nt,K]=T(U/x,X/F),V=Jn(P(C,K),nt);B.push([V[0]+V[2]*A,K,C*(V[1]+V[3]*A)])}D.push(B)}return D}function N(C,T,x,F){const A=[];for(let D=0;D<=T;D++){const U=[];for(let B=0;B<=x;B++){const[X,nt]=C(D/T,B/x);U.push([Math.max(0,g(X,nt))+F,nt,X])}A.push(U)}return A}function O(C,T,x,F){const A=[];for(let D=0;D<=T;D++){const U=[];for(let B=0;B<=x;B++){const[X,nt]=C(D/T,B/x);U.push([X,v(nt,X)+F,nt])}A.push(U)}return A}function z(C,T){const x=S(C);if(T<=x.yb+.02||x.yr-x.yb<.1)return Math.max(0,g(C,T));const F=Math.min(1,(T-x.yb)/Math.max(1e-4,x.yr-x.rc-x.yb));return ke(x.wb,x.wr,F)+r.bow*4*F*(1-F)}function H(C,T,x,F){const A=[];for(let D=0;D<=T;D++){const U=[];for(let B=0;B<=x;B++){const[X,nt]=C(D/T,B/x);U.push([z(X,nt)+F,nt,X])}A.push(U)}return A}function W(C,T){const x=S(C),F=Math.max(.001,x.wr-x.rc);return x.yr+(x.yt-x.yr)*(1-Math.min(1,T/F*(T/F)))}function I(C,T,x,F){const A=[];for(let D=0;D<=T;D++){const U=[];for(let B=0;B<=x;B++){const[X,nt]=C(D/T,B/x);U.push([X,W(nt,X)+F,nt])}A.push(U)}return A}return{S:r,roofY:W,roofRows:I,dims:d,halfW:g,topY:v,lowerRing:_,cabDims:S,cabRing:M,contour:P,bandRows:E,sideRows:N,topRows:O,wallX:z,wallRows:H}}const yr=(r,t)=>e=>[0,e[1],r*(t-Math.min(1.1,t*.5))],Mr=r=>[0,r[1],r[2]],Sr=r=>[r[0],0,r[2]],Ni=(r,t)=>()=>[r,t];function bn(r,t=!1){const e=r[0].index!==null,n=new Set(Object.keys(r[0].attributes)),i=new Set(Object.keys(r[0].morphAttributes)),a={},s={},o=r[0].morphTargetsRelative,l=new Ut;let c=0;for(let h=0;h<r.length;++h){const d=r[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;a[u]===void 0&&(a[u]=[]),a[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;s[u]===void 0&&(s[u]=[]),s[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0;const d=[];for(let f=0;f<r.length;++f){const u=r[f].index;for(let p=0;p<u.count;++p)d.push(u.getX(p)+h);h+=r[f].attributes.position.count}l.setIndex(d)}for(const h in a){const d=br(a[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in s){const d=s[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let g=0;g<s[h].length;++g)u.push(s[h][g][f]);const p=br(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}return l}function br(r){let t,e,n,i=-1,a=0;for(let c=0;c<r.length;++c){const h=r[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;a+=h.count*e}const s=new t(a),o=new Vt(s,e,n);let l=0;for(let c=0;c<r.length;++c){const h=r[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let f=0,u=h.count;f<u;f++)for(let p=0;p<e;p++){const g=h.getComponent(f,p);o.setComponent(f+d,p,g)}}else s.set(h.array,l);l+=h.count*e}return i!==void 0&&(o.gpuType=i),o}const Lt={paint:1,head:2,tail:3,decal:5,blink:6,rev:7,stop3:8,drl:9,blue:10,red:11,amber:12,litDecal:13,taxi:14,inner:15},Ri={doorF:2,doorR:3,rider:4},m={paint:[.24,.55,Lt.paint,0],body:[.24,.55,Lt.paint,1],glass:[.03,.42,0,0],tint:[.03,.86,0,0],trim:[.62,0,0,0],trimCut:[.62,0,0,1],gloss:[.12,0,0,0],chrome:[.1,1,0,0],steel:[.34,.9,0,0],tyre:[.88,0,0,0],rim:[.32,.72,0,0],dark:[.92,0,0,0],cloth:[.92,0,0,0],soft:[.72,0,0,0],lens:[.08,.15,0,0],head:[.06,.3,Lt.head,0],drl:[.1,0,Lt.drl,0],tail:[.08,.1,Lt.tail,0],blink:[.1,.1,Lt.blink,0],rev:[.1,.2,Lt.rev,0],stop3:[.1,.1,Lt.stop3,0],decal:[.42,0,Lt.decal,0],litDecal:[.85,0,Lt.litDecal,0],blue:[.08,.1,Lt.blue,0],red:[.08,.1,Lt.red,0],amber:[.08,.1,Lt.amber,0],taxi:[.35,0,Lt.taxi,0],inner:[.9,0,Lt.inner,0],busglass:[.03,.34,Lt.inner,0]},qn=1024,jr={},el=(r,t,e,n,i)=>{jr[r]=[(t+1.5)/qn,1-(e+i-1.5)/qn,(t+n-1.5)/qn,1-(e+1.5)/qn]};{const r=[["taksi",0,512,256,64],["polis",256,512,256,64],["ambulans",512,512,256,64],["112",768,512,128,64],["155",896,512,128,64],["itfaiye",0,576,256,64],["okul",256,576,256,64],["turizm",512,576,256,64],["110",768,576,128,64],["belediye",896,576,128,64],["tour",0,640,512,96],["kargo",512,640,256,96],["kurye",768,640,128,96],["nakliyat",896,640,128,96],["mesh",0,736,128,128],["perf",128,736,128,128],["check",256,736,256,64],["chev",256,800,256,64],["ad1",512,736,512,128],["ad2",0,864,512,128],["ad3",512,864,512,128]];for(const[t,e,n,i,a]of r)el(t,e,n,i,a)}const cn=new L;function Zt(r,t,e,n,i,a){const s=2*Math.PI*i/4,o=Math.max(a-2*i,0),l=Math.PI/4;cn.copy(t),cn[n]=0,cn.normalize();const c=.5*s/(s+o),h=1-cn.angleTo(r)/l;return Math.sign(cn[e])===1?h*c:o/(s+o)+c+c*(1-h)}class nl extends lt{constructor(t=1,e=1,n=1,i=2,a=.1){if(i=i*2+1,a=Math.min(t/2,e/2,n/2,a),super(1,1,1,i,i,i),i===1)return;const s=this.toNonIndexed();this.index=null,this.attributes.position=s.attributes.position,this.attributes.normal=s.attributes.normal,this.attributes.uv=s.attributes.uv;const o=new L,l=new L,c=new L(t,e,n).divideScalar(2).subScalar(a),h=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,u=h.length/6,p=new L,g=.5/i;for(let v=0,_=0;v<h.length;v+=3,_+=2)switch(o.fromArray(h,v),l.copy(o),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),h[v+0]=c.x*Math.sign(o.x)+l.x*a,h[v+1]=c.y*Math.sign(o.y)+l.y*a,h[v+2]=c.z*Math.sign(o.z)+l.z*a,d[v+0]=l.x,d[v+1]=l.y,d[v+2]=l.z,Math.floor(v/u)){case 0:p.set(1,0,0),f[_+0]=Zt(p,l,"z","y",a,n),f[_+1]=1-Zt(p,l,"y","z",a,e);break;case 1:p.set(-1,0,0),f[_+0]=1-Zt(p,l,"z","y",a,n),f[_+1]=1-Zt(p,l,"y","z",a,e);break;case 2:p.set(0,1,0),f[_+0]=1-Zt(p,l,"x","z",a,t),f[_+1]=Zt(p,l,"z","x",a,n);break;case 3:p.set(0,-1,0),f[_+0]=1-Zt(p,l,"x","z",a,t),f[_+1]=1-Zt(p,l,"z","x",a,n);break;case 4:p.set(0,0,1),f[_+0]=1-Zt(p,l,"x","y",a,t),f[_+1]=1-Zt(p,l,"y","x",a,e);break;case 5:p.set(0,0,-1),f[_+0]=Zt(p,l,"x","y",a,t),f[_+1]=1-Zt(p,l,"y","x",a,e);break}}}const il=r=>new Promise(t=>setTimeout(t,r));async function rl(r,t=2,e=900){for(let n=0;;n++)try{return await r()}catch(i){if(n>=t||i.gone)throw i;await il(e*(n+1))}}const al="20261225b";async function sl(r){const t=await fetch(r.includes("/data/")&&!r.includes("/people/")?`${r}?v=${al}`:r);if(!t.ok)throw Object.assign(new Error(`${r.split("/").pop()}: ${t.status}`),{gone:t.status<500});return t}const ol=r=>rl(async()=>(await sl(r)).arrayBuffer());var Ht=Uint8Array,We=Uint16Array,ll=Int32Array,Qr=new Ht([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Kr=new Ht([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),cl=new Ht([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ta=function(r,t){for(var e=new We(31),n=0;n<31;++n)e[n]=t+=1<<r[n-1];for(var i=new ll(e[30]),n=1;n<30;++n)for(var a=e[n];a<e[n+1];++a)i[a]=a-e[n]<<5|n;return{b:e,r:i}},ea=ta(Qr,2),na=ea.b,hl=ea.r;na[28]=258,hl[258]=28;var fl=ta(Kr,0),dl=fl.b,Ii=new We(32768);for(var mt=0;mt<32768;++mt){var _e=(mt&43690)>>1|(mt&21845)<<1;_e=(_e&52428)>>2|(_e&13107)<<2,_e=(_e&61680)>>4|(_e&3855)<<4,Ii[mt]=((_e&65280)>>8|(_e&255)<<8)>>1}var gn=(function(r,t,e){for(var n=r.length,i=0,a=new We(t);i<n;++i)r[i]&&++a[r[i]-1];var s=new We(t);for(i=1;i<t;++i)s[i]=s[i-1]+a[i-1]<<1;var o;if(e){o=new We(1<<t);var l=15-t;for(i=0;i<n;++i)if(r[i])for(var c=i<<4|r[i],h=t-r[i],d=s[r[i]-1]++<<h,f=d|(1<<h)-1;d<=f;++d)o[Ii[d]>>l]=c}else for(o=new We(n),i=0;i<n;++i)r[i]&&(o[i]=Ii[s[r[i]-1]++]>>15-r[i]);return o}),Nn=new Ht(288);for(var mt=0;mt<144;++mt)Nn[mt]=8;for(var mt=144;mt<256;++mt)Nn[mt]=9;for(var mt=256;mt<280;++mt)Nn[mt]=7;for(var mt=280;mt<288;++mt)Nn[mt]=8;var ia=new Ht(32);for(var mt=0;mt<32;++mt)ia[mt]=5;var ul=gn(Nn,9,1),pl=gn(ia,5,1),Mi=function(r){for(var t=r[0],e=1;e<r.length;++e)r[e]>t&&(t=r[e]);return t},ne=function(r,t,e){var n=t/8|0;return(r[n]|r[n+1]<<8)>>(t&7)&e},Si=function(r,t){var e=t/8|0;return(r[e]|r[e+1]<<8|r[e+2]<<16)>>(t&7)},ml=function(r){return(r+7)/8|0},gl=function(r,t,e){return(e==null||e>r.length)&&(e=r.length),new Ht(r.subarray(t,e))},vl=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],ie=function(r,t,e){var n=new Error(t||vl[r]);if(n.code=r,Error.captureStackTrace&&Error.captureStackTrace(n,ie),!e)throw n;return n},_l=function(r,t,e,n){var i=r.length,a=0;if(!i||t.f&&!t.l)return e||new Ht(0);var s=!e,o=s||t.i!=2,l=t.i;s&&(e=new Ht(i*3));var c=function(qt){var q=e.length;if(qt>q){var Z=new Ht(Math.max(q*2,qt));Z.set(e),e=Z}},h=t.f||0,d=t.p||0,f=t.b||0,u=t.l,p=t.d,g=t.m,v=t.n,_=i*8;do{if(!u){h=ne(r,d,1);var b=ne(r,d+1,3);if(d+=3,b)if(b==1)u=ul,p=pl,g=9,v=5;else if(b==2){var w=ne(r,d,31)+257,P=ne(r,d+10,15)+4,E=w+ne(r,d+5,31)+1;d+=14;for(var N=new Ht(E),O=new Ht(19),z=0;z<P;++z)O[cl[z]]=ne(r,d+z*3,7);d+=P*3;for(var H=Mi(O),W=(1<<H)-1,I=gn(O,H,1),z=0;z<E;){var C=I[ne(r,d,W)];d+=C&15;var y=C>>4;if(y<16)N[z++]=y;else{var T=0,x=0;for(y==16?(x=3+ne(r,d,3),d+=2,T=N[z-1]):y==17?(x=3+ne(r,d,7),d+=3):y==18&&(x=11+ne(r,d,127),d+=7);x--;)N[z++]=T}}var F=N.subarray(0,w),A=N.subarray(w);g=Mi(F),v=Mi(A),u=gn(F,g,1),p=gn(A,v,1)}else ie(1);else{var y=ml(d)+4,S=r[y-4]|r[y-3]<<8,M=y+S;if(M>i){l&&ie(0);break}o&&c(f+S),e.set(r.subarray(y,M),f),t.b=f+=S,t.p=d=M*8,t.f=h;continue}if(d>_){l&&ie(0);break}}o&&c(f+131072);for(var D=(1<<g)-1,U=(1<<v)-1,B=d;;B=d){var T=u[Si(r,d)&D],X=T>>4;if(d+=T&15,d>_){l&&ie(0);break}if(T||ie(2),X<256)e[f++]=X;else if(X==256){B=d,u=null;break}else{var nt=X-254;if(X>264){var z=X-257,K=Qr[z];nt=ne(r,d,(1<<K)-1)+na[z],d+=K}var V=p[Si(r,d)&U],it=V>>4;V||ie(3),d+=V&15;var A=dl[it];if(it>3){var K=Kr[it];A+=Si(r,d)&(1<<K)-1,d+=K}if(d>_){l&&ie(0);break}o&&c(f+131072);var bt=f+nt;if(f<A){var Ft=a-A,wt=Math.min(A,bt);for(Ft+f<0&&ie(3);f<wt;++f)e[f]=n[Ft+f]}for(;f<bt;++f)e[f]=e[f-A]}}t.l=u,t.p=B,t.b=f,t.f=h,u&&(h=1,t.m=g,t.d=p,t.n=v)}while(!h);return f!=e.length&&s?gl(e,0,f):e.subarray(0,f)},xl=new Ht(0),yl=function(r){(r[0]!=31||r[1]!=139||r[2]!=8)&&ie(6,"invalid gzip data");var t=r[3],e=10;t&4&&(e+=(r[10]|r[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!r[e++]);return e+(t&2)},Ml=function(r){var t=r.length;return(r[t-4]|r[t-3]<<8|r[t-2]<<16|r[t-1]<<24)>>>0};function Sl(r,t){var e=yl(r);return e+8>r.length&&ie(6,"invalid gzip data"),_l(r.subarray(e,-8),{i:2},new Ht(Ml(r)),t)}var bl=typeof TextDecoder<"u"&&new TextDecoder,wl=0;try{bl.decode(xl,{stream:!0}),wl=1}catch{}let Xn=null;async function Al(r){try{const t=Sl(new Uint8Array(await ol(r))),e=new DataView(t.buffer,t.byteOffset,t.byteLength),n=e.getUint32(0,!0);Xn={dv:e,at:4+n,ids:JSON.parse(new TextDecoder().decode(t.subarray(4,4+n)))}}catch(t){console.warn("araç içi insanlar yüklenemedi",t)}}function Vi(r,t,e,n,i=0){const a=Xn?.ids[r];if(!Xn||!a)return[];const{dv:s,at:o}=Xn,[l,c,h]=a,d=o+h,f=d+l*13+(l&1),u=new Float32Array(c*3),p=new Float32Array(c*3),g=new Float32Array(c*3),v=new Float32Array(c*4),_=new zt;for(let y=0;y<c;y++){const S=s.getUint16(f+y*2,!0);u[y*3]=s.getInt16(d+S*6,!0)/1e4+t,u[y*3+1]=s.getInt16(d+S*6+2,!0)/1e4+e,u[y*3+2]=s.getInt16(d+S*6+4,!0)/1e4+n;for(let M=0;M<3;M++)p[y*3+M]=s.getInt8(d+l*6+S*3+M)/127;_.setRGB(s.getUint8(d+l*9+S*3)/255,s.getUint8(d+l*9+S*3+1)/255,s.getUint8(d+l*9+S*3+2)/255,jt).toArray(g,y*3),v[y*4]=.88-.24*(s.getUint8(d+l*12+S)/255),v[y*4+3]=i*.05}const b=new Ut;return b.setAttribute("position",new Vt(u,3)),b.setAttribute("normal",new Vt(p,3)),b.setAttribute("color",new Vt(g,3)),b.setAttribute("aMat",new Vt(v,4)),[b]}const Qe=(r,t,e)=>new zt().setRGB(r,t,e);Qe(.03,.031,.034);Qe(.055,.056,.06);Qe(.02,.0205,.022);Qe(.045,.045,.047);Qe(.014,.014,.015);Qe(.45,.46,.48);function R(r,t,e,n,i,a,s,o,l,c=0,h=1){const d=new nl(r,t,e,h,Math.min(n,r/2.01,t/2.01,e/2.01));return c&&d.rotateX(c),J(d.translate(i,a,s),o,l)}function et(r,t,e,n,i,a,s=7){const o=new L(...r),l=new L(...t),c=l.clone().sub(o),h=c.length()||.001,d=new Dt(n,e,h,s,1);return d.applyQuaternion(new $e().setFromUnitVectors(new L(0,1,0),c.normalize())),d.translate((o.x+l.x)/2,(o.y+l.y)/2,(o.z+l.z)/2),J(d,i,a)}const zi=(r,t,e,n,i,a,s,o,l=8)=>J(new je(1,l,Math.max(5,l-2)).scale(r,t,e).translate(n,i,a),s,o),k=(r,t,e)=>new zt().setRGB(r,t,e),st=k(1,1,1),Q=k(.004,.004,.005),Y=k(.014,.0145,.016),Pe=k(.05,.051,.054),ut=k(.74,.76,.79),at=k(.5,.51,.53),Rt=k(.7,.72,.75),It=k(.36,.01,.008),ni=k(.14,.006,.006),Wt=k(.75,.24,.02),Qt=k(.03,.036,.042),Xe=k(.018,.018,.019),Cl=k(.016,.016,.017),El=k(.6,.62,.65),Ui=k(.03,.031,.034),G=(r,t,e)=>r+(t-r)*e,Rn=r=>(t,e)=>[G(r.g[0],r.g[1],t),G($t(r.bot,t),$t(r.top,t),e)],Mt=(r,t,e,n,i)=>(a,s)=>r(G(t,e,a),G(n,i,s)),pt=(r,t,e,n)=>(i,a)=>[G(r,t,i),G(e,n,a)];class we{constructor(t,e){this.B=t,this.lod=e,this.b=_r(),this.g=_r(),this.parts=[]}get near(){return this.lod===2}get L(){return this.B.S.L}add(...t){this.parts.push(...t)}both(t,e,n,i,a=0){const s=Ni(e,n);a>=0&&oe(t,!1,s,this.b,i),a<=0&&oe(tl(t),!1,s,this.b,i)}band(t,e,n,i,a=.006,s=6,o=2){const l=this.lod===2?1:.5;this.both(this.B.bandRows(t,e,Math.max(1,Math.round(s*l)),Math.max(1,Math.round(o*l)),a),n,i,yr(t,this.L))}side(t,e,n,i=.004,a=6,s=1,o=0){this.both(this.B.sideRows(t,a,s,i),e,n,Mr,o)}wall(t,e,n,i=.004,a=4,s=3,o=0){this.both(this.B.wallRows(t,a,s,i),e,n,Mr,o)}top(t,e,n,i=.003,a=8,s=1){this.both(this.B.topRows(t,a,s,i),e,n,Sr)}roof(t,e,n,i=.004,a=8,s=1){this.both(this.B.roofRows(t,a,s,i),e,n,Sr)}disc(t,e,n,i,a,s,o=.01,l=.006,c=0){const h=[],d=this.near?16:8,f=c>0?1:this.near?3:1;for(let u=0;u<=d;u++){const p=u/d*Math.PI*2,g=[];for(let v=0;v<=f;v++){const _=G(c/i,1,v/f),b=n+Math.sin(p)*i*_,y=Jn(this.B.contour(t,b),Math.max(0,e+Math.cos(p)*i*_)),S=o+l*(1-_*_);g.push([y[0]+y[2]*S,b,t*(y[1]+y[3]*S)])}h.push(g)}this.both(h,a,s,yr(t,this.L))}decal(t,e,n,i=m.decal,a=1){const s=this.b,o=n==="plate"?.25:n==="sign"?.5:n==="dolm"?.75:0,l=jr[n]??[.004,.03,.996,.97],c=new L(...e).normalize(),h=(d,f)=>[0,1,2].map(u=>G(G(t[0][u],t[1][u],d),G(t[3][u],t[2][u],d),f));for(let d=0;d<a;d++)for(const[f,u]of[[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){const p=(d+f)/a,g=h(p,u);s.pos.push(g[0],g[1],g[2]),s.nor.push(c.x,c.y,c.z),s.col.push(G(l[0],l[2],p),G(l[1],l[3],u),o),s.mat.push(...i)}}plate(t,e,n=.52,i=.112,a){const s=a??t*(Jn(this.B.contour(t,e),.1)[1]+.012),o=n/2,l=i/2;this.near&&this.add(R(n+.02,i+.018,.012,.004,0,e,s,Y,m.trim));const c=s+t*.008;this.decal(t>0?[[-o,e-l,c],[o,e-l,c],[o,e+l,c],[-o,e+l,c]]:[[o,e-l,c],[-o,e-l,c],[-o,e+l,c],[o,e+l,c]],[0,0,t],"plate")}text(t,e,n,i,a,s,o=.008,l=m.decal,c){const h=(u,p)=>t*((c??this.B.wallX(u,p))+o),d=e+t*i/2,f=e-t*i/2;this.decal([[h(d,n-a/2),n-a/2,d],[h(f,n-a/2),n-a/2,f],[h(f,n+a/2),n+a/2,f],[h(d,n+a/2),n+a/2,d]],[t,0,0],s,l,1)}seam(t,e,n,i,a=.009){this.near&&this.side((s,o)=>[G(t,n,s)+(o-.5)*a,G(e,i,s)],Q,m.dark,.0028,12,1)}handle(t,e,n=st){if(this.near){this.side((i,a)=>{const s=i*Math.PI*2;return[t-.012+Math.cos(s)*.075*a,e+Math.sin(s)*.026*a]},Y,m.gloss,.0035,12,1);for(const i of[-1,1]){const a=this.B.halfW(t,e);this.add(R(.02,.024,.2,.009,i*(a+.016),e+.006,t,n,n===st?m.paint:m.gloss,0,2))}}}arch(t,e,n,i,a,s){if(this.lod===0)return;const o=this.near?20:9;for(const l of t.z){const c=Math.asin(Math.max(-.95,Math.min(.95,(s-t.r)/t.arch))),h=[];for(let d=0;d<=o;d++){const f=G(c,Math.PI-c,d/o),u=[];for(const[p,g]of this.near?[[-.012,-.045],[-.012,n],[e*.55,n],[e,.001]]:[[-.008,n],[e,.002]]){const v=Math.max(s-.02,t.r+Math.sin(f)*(t.arch+p)),_=l+Math.cos(f)*(t.arch+p);u.push([Math.max(.2,this.B.halfW(_,v))+g,v,_])}h.push(u)}this.both(h,i,a,d=>[0,d[1]-(d[1]-t.r)*.6,d[2]-(d[2]-l)*.6])}}mirror(t,e,n,i=1,a=st,s=1){if(this.lod===0)return;const o=this.near;for(const l of[-1,1]){const c=new je(1,o?14:7,o?10:5),h=c.attributes.position,d=f=>Math.sign(f)*Math.pow(Math.abs(f),.55);for(let f=0;f<h.count;f++){const u=h.getZ(f);h.setXYZ(f,d(h.getX(f))*.1*i,d(h.getY(f))*.062*i*s,d(u)*(u>0?.066:.034)*i)}c.computeVertexNormals(),this.add(J(c.translate(l*n,e,t),a,a===st?m.paint:m.gloss)),o&&this.add(J(new ae(.155*i,.092*i*s).rotateY(Math.PI).translate(l*n,e,t-.036*i),k(.55,.6,.66),m.chrome),R(.11*i,.03,.05,.012,l*(n-.09*i),e-.045*i*s,t,Y,m.gloss),R(.07*i,.012,.02,.005,l*(n+.035*i),e-.008,t+.062*i,Wt,m.blink))}}liners(t,e,n=.46){if(this.lod===0)return;const i=this.b,a=this.near?14:7,s=t.arch+.012;for(const o of t.z)for(const l of[-1,1]){const c=Math.asin(Math.max(-.95,Math.min(.95,(e-t.r)/s))),h=l*n,d=l*(t.hw-.02),f=p=>{const g=[];for(let v=0;v<=a;v++){const _=c+v/a*(Math.PI-2*c);g.push([p,t.r+s*Math.sin(_),o+s*Math.cos(_)])}return g};oe([f(d),f(h)],!1,Ni(Q,m.dark),i,p=>[p[0],t.r+(p[1]-t.r)*3,o+(p[2]-o)*3]);const u=f(h);for(let p=0;p<a;p++)for(const g of l>0?[[h,t.r,o],u[p+1],u[p]]:[[h,t.r,o],u[p],u[p+1]])i.pos.push(g[0],g[1],g[2]),i.nor.push(l,0,0),i.col.push(Q.r,Q.g,Q.b),i.mat.push(...m.dark)}}done(){return{body:bn([xr(this.b),...this.parts]),glass:this.g.pos.length?xr(this.g):null}}}const $n=(r,t)=>(e,n,i,a,s)=>{const o=r(e,n,i,a,s);return o&&o[1][0]<.045===t?o:null},vn=(r,t)=>{const e=r.attributes.aMat;for(let n=0;n<e.count;n++)e.setW(n,-1-t);return r};function Oi(r,t,e,n,i,a=.68){const s=[],o=t*a,l=i===2?30:i===1?14:8,c=e/2,h=i===2,d=r==="black"||r==="wire",f=d?k(.03,.03,.032):r==="steel"||r==="truck"?k(.42,.43,.45):El,u=h?[[o,-c+.012],[o+.01,-c+.002],[G(o,t,.5),-c-.004],[t*.95,-c+.008],[t*.985,-c+.024],[t,-c+.05],[t,-c*.36],[t-.008,-c*.33],[t-.008,-c*.25],[t,-c*.22],[t,c*.22],[t-.008,c*.25],[t-.008,c*.33],[t,c*.36],[t,c-.05],[t*.985,c-.024],[t*.95,c-.008],[G(o,t,.5),c+.004],[o+.01,c-.002],[o,c-.012]]:[[o,-c],[t*.95,-c],[t,-c+.035],[t,c-.035],[t*.95,c],[o,c]];s.push(J(new Ve(u.map(([y,S])=>new $(y,S)),l).rotateZ(-Math.PI/2),Cl,m.tyre));const p=n*(c-.016),g=(y,S,M)=>s.push(J(y,S,M)),v=n*Math.PI/2;if(i===0)return g(new re(o,l).rotateY(v).translate(p,0,0),d?k(.03,.03,.03):k(.28,.29,.3),m.rim),bn(s);const _=d?m.gloss:m.rim,b=(y,S,M,w,P=.02)=>g(new Ve([[0,P],[y*.6,P*.8],[y,0]].map(([E,N])=>new $(E,N)),h?20:10).rotateZ(-v).translate(S,0,0),M,w);if(r==="truck"||r==="steel"){const y=r==="truck"?.07:.03;if(g(new Ve([[o,0],[o*.9,-y],[o*.62,-y*.6],[o*.4,-.004],[0,.004]].map(([S,M])=>new $(S,M)),l).rotateZ(-v).translate(p,0,0),f,[.45,.6,0,0]),h){const S=r==="truck"?8:10;for(let M=0;M<S;M++){const w=M/S*6.283;g(new re(o*.1,8).rotateY(v).translate(p-n*y*.68,Math.cos(w)*o*.76,Math.sin(w)*o*.76),Q,m.dark),g(new Dt(.013,.013,.03,6).rotateZ(Math.PI/2).translate(p+n*.002,Math.cos(w+.3)*o*.3,Math.sin(w+.3)*o*.3),at,m.steel)}b(o*.2,p,f,[.4,.7,0,0],.045)}}else if(r==="cap"){if(g(new Ve([[o,-.004],[o*.94,.008],[o*.5,.014],[0,.016]].map(([y,S])=>new $(y,S)),l).rotateZ(-v).translate(p,0,0),k(.45,.46,.48),[.4,.7,0,0]),h)for(let y=0;y<9;y++){const S=y/9*6.283;g(new ae(o*.13,o*.4).translate(0,o*.66,0).rotateY(v).rotateX(S).translate(p+n*.0145,0,0),Q,m.dark)}}else{g(new Dt(o,o,e*.84,l,1,!0).rotateZ(Math.PI/2),d?Q:k(.09,.09,.095),m.rim),h&&g(new Dn(o-.005,.011,6,l).rotateY(Math.PI/2).translate(p,0,0),f,_),g(new re(o*.98,l).rotateY(v).translate(p-n*(h?.07:.03),0,0),k(.012,.012,.013),m.dark),h&&g(new ti(o*.3,o*.74,24).rotateY(v).translate(p-n*.055,0,0),k(.2,.2,.21),[.34,.9,0,0]);const y=(S,M,w,P=0,E=.028,N=.95)=>{if(!h){g(new ae((M+w)/2,o*.92).translate(0,o*.5,0).rotateY(v).rotateX(S).translate(p-n*.012,0,0),f,_);return}const O=new lt(E,o*N,1,1,2,1),z=O.attributes.position;for(let H=0;H<z.count;H++){const W=z.getY(H)/(o*N)+.5,I=z.getX(H)*n>0?.72:1;z.setXYZ(H,z.getX(H)-n*(.004+.02*Math.sin(W*Math.PI)*.6)+n*.012*(1-W),W*o*N+o*.05,z.getZ(H)*G(M,w,W)*I+P*W*o)}O.computeVertexNormals(),g(O.rotateX(S).translate(p-n*.014,0,0),f,_)};if(r==="five"||r==="black")for(let S=0;S<5;S++){const M=S/5*6.283;h?(y(M-.13,.034,.03,-.09),y(M+.13,.034,.03,.09)):y(M,.05,.07)}else if(r==="multi")for(let S=0;S<(h?12:7);S++)y(S/(h?12:7)*6.283,.03,.022);else if(r==="turbine")for(let S=0;S<(h?8:6);S++)y(S/(h?8:6)*6.283,.045,.085,h?n*.16:0);else if(r==="moto")for(let S=0;S<(h?6:5);S++)y(S/(h?6:5)*6.283,.03,.024,h?.12:0,.02);else if(r==="wire"&&h)for(let S=0;S<24;S++){const M=S/24*6.283,w=S%2?1:-1;s.push(et([n*.03,Math.cos(M)*.03,Math.sin(M)*.03],[p-n*.02,Math.cos(M+w*.25)*o,Math.sin(M+w*.25)*o],.0018,.0018,at,m.steel,3))}if(h){g(new Dt(o*.2,o*.26,.03,16).rotateZ(-v).translate(p-n*.012,0,0),f,_),b(o*.13,p+n*.003,d?ut:k(.06,.06,.065),m.gloss,.006);for(let S=0;S<5;S++){const M=S/5*6.283+.3;g(new re(.009,6).rotateY(v).translate(p+n*.0045,Math.cos(M)*o*.19,Math.sin(M)*o*.19),Q,m.gloss)}}else g(new re(o*.24,8).rotateY(v).translate(p-n*.008,0,0),f,_)}return h&&g(new re(o,l).rotateY(-v).translate(-n*(c-.02),0,0),Q,m.dark),bn(s)}function ra(r,t,e,n,i,a=.68,s=[]){t.z.forEach((o,l)=>{for(const c of[-1,1])r.add(vn(Oi(i,t.r,n,c,r.lod,a).translate(c*e,t.r,o),l)),s.includes(l)&&r.add(vn(Oi(i,t.r,n,c,r.lod===2?1:0,a).translate(c*(e-n*1.15),t.r,o),l));if(r.lod===2)for(const c of[-1,1])r.add(R(.05,.11,.1,.02,c*(e+n/2-.075),t.r+t.r*a*.42,o-t.r*a*.4,l?Y:k(.3,.02,.02),m.gloss,.8))})}function wr(r,t,e,n,i,a=Ui,s=.6){return i?[R(n,.15,.5,.05,r,t-.07,e,a,m.cloth,-.08,2),R(n,s,.13,.055,r,t+.25,e-.28,a,m.cloth,-.2,2),R(n*.5,.17,.09,.04,r,t+s+.05,e-.36,a,m.cloth,-.1,2)]:[J(new lt(n,.12,.46).translate(r,t-.06,e),a,m.cloth),J(new lt(n,s-.04,.1).rotateX(-.2).translate(r,t+.26,e-.27),a,m.cloth),J(new lt(n*.5,.15,.08).translate(r,t+s+.03,e-.34),a,m.cloth)]}const ii=(r,t,e,n,i,a)=>[J(new Dn(i,.016,a?7:4,a?22:10).rotateX(n).translate(r,t,e),Y,m.soft),R(i*1.8,.045,.02,.008,r,t,e,Y,m.soft,n)],bi=r=>Array.from({length:r},(t,e)=>(e+.5)/r);function Tl(r,t){const e=r.near,n=t.grille;if(r.lod>0){const[o,l,c,h]=t.intake;if(r.band(1,(d,f)=>[G(0,o-h*f,d),G(l,c,f)],Q,m.dark,.006,16,4),e)for(const d of bi(3))r.band(1,(f,u)=>[G(0,o-h*d-.02,f),G(l,c,d)+(u-.5)*.008],Pe,m.gloss,.012,12,1);if(n){const d=u=>n.g-(n.taper??.05)*(1-u),f=(u,p)=>[G(0,d(p),u),G(n.y[0],n.y[1],p)];if(r.band(1,f,n.kind==="flat"?Y:Q,n.kind==="flat"?m.gloss:m.dark,.005,12,3),e&&n.kind==="slat"){const u=Math.max(2,Math.round((n.y[1]-n.y[0])/.032));for(const p of bi(u))r.band(1,(g,v)=>{const _=f(g,p);return[_[0]*.985,_[1]+(v-.5)*.011]},n.chrome?ut:Pe,n.chrome?m.chrome:m.gloss,.013,12,1)}if(e&&n.kind==="mesh")for(const u of[-1,1])for(let p=0;p<3;p++){const g=(b,y)=>{const S=f(b,y),M=Jn(r.B.contour(1,S[1]),S[0]);return[u*(M[0]+M[2]*.009),S[1],M[1]+M[3]*.009]},v=p/3,_=(p+1)/3;r.decal(u>0?[g(v,0),g(_,0),g(_,1),g(v,1)]:[g(_,0),g(v,0),g(v,1),g(_,1)],[0,0,1],"mesh")}if(n.chrome&&(r.band(1,(p,g)=>[G(0,d(1)+.012,p),n.y[1]+g*.012],ut,m.chrome,.012,12,1),r.band(1,(p,g)=>[G(0,d(0)+.012,p),n.y[0]-g*.012],ut,m.chrome,.012,12,1),e&&r.band(1,(p,g)=>[d(p)+g*.012,G(n.y[0]-.012,n.y[1]+.012,p)],ut,m.chrome,.012,6,1)),e){const u=G(n.y[0],n.y[1],.5);r.disc(1,0,u,.042,ut,m.chrome,.018,.008),r.disc(1,0,u,.03,k(.03,.04,.06),m.gloss,.0255,.004)}}if(t.fog){const[d,f,u,p]=t.fog;if(r.band(1,(g,v)=>[G(d,f,g),G(u,p-.02*g,v)],Y,m.gloss,.006,6,3),e){const g=G(d,f,.42),v=(u+p)/2,_=Math.min(.036,(p-u)*.36);r.disc(1,g,v,_*1.25,ut,m.chrome,.009,.002),r.disc(1,g,v,_,Rt,m.lens,.012,.006)}}}const i=Rn(t.head),a=Math.abs(t.head.g[1]-t.head.g[0]),s=(o,l)=>i(o,l);if(r.lod===0){r.band(1,i,Rt,m.head,.01,4,1);return}if(t.headStyle==="round"){r.band(1,i,Y,m.gloss,.006,6,2);const o=s(.5,.5),l=(s(.5,1)[1]-s(.5,0)[1])*.44;for(const c of a>l*3.6?[.27,.73]:[.5]){const h=s(c,.5);r.disc(1,h[0],o[1],l,ut,m.chrome,.012,.004),r.disc(1,h[0],o[1],l*.84,Rt,m.head,.02,.012)}}else if(t.headStyle==="rect"){if(r.band(1,i,ut,m.chrome,.006,8,2),r.band(1,Mt(i,.05,.7,.1,.9),Rt,m.head,.013,8,2),r.band(1,Mt(i,.74,.96,.1,.9),Wt,m.blink,.013,4,2),e)for(const o of bi(6))r.band(1,Mt(i,.05+o*.65-.004,.05+o*.65+.004,.1,.9),ut,m.gloss,.0145,1,1)}else{r.band(1,i,k(.02,.021,.024),m.lens,.006,20,5);const o=l=>s(l,1)[1]-s(l,0)[1];if(e){t.headStyle==="multi"&&r.band(1,Mt(i,.06,.9,.12,.88),k(.42,.44,.47),[.16,.95,0,0],.008,14,3);for(const l of t.headStyle==="multi"?[.22,.52]:[.2,.42,.62]){const c=s(l,.5),h=Math.min(.045,o(l)*(t.headStyle==="multi"?.42:.3));r.disc(1,c[0],c[1],h*1.22,t.headStyle==="multi"?k(.25,.26,.28):ut,m.chrome,.01,.002,h*.8),r.disc(1,c[0],c[1],h,Rt,m.head,.012,.012)}}else r.band(1,Mt(i,.12,.68,.22,.74),Rt,m.head,.011,4,1);r.band(1,Mt(i,.04,.9,.04,.17),Rt,m.drl,.013,16,1),e&&t.headStyle==="led"&&r.band(1,Mt(i,.04,.085,.17,.85),Rt,m.drl,.013,2,3),r.band(1,Mt(i,.72,.93,.24,.7),Wt,m.blink,.012,6,1)}}function Pl(r,t){const e=r.near,n=Rn(t.tail),i=(s,o,l,c,h,d,f=.012,u=8,p=2)=>r.band(-1,Mt(n,s,o,l,c),h,d,f,u,p);if(r.band(-1,n,r.lod?ni:It,r.lod?m.lens:m.tail,.006,16,4),r.lod===0)return;t.tailStyle==="bar"?(i(.04,.93,.62,.86,It,m.tail),i(.05,.3,.14,.44,k(.5,.5,.52),m.rev),i(.36,.66,.14,.44,Wt,m.blink),e&&i(.7,.93,.18,.5,It,m.tail)):t.tailStyle==="vert"?(i(.12,.88,.62,.95,It,m.tail),i(.12,.88,.4,.56,Wt,m.blink),i(.12,.88,.22,.35,k(.5,.5,.52),m.rev),i(.12,.88,.05,.17,It,m.tail)):(i(.04,.34,.1,.9,k(.5,.5,.52),m.rev),i(.37,.68,.1,.9,It,m.tail),i(.71,.97,.1,.9,Wt,m.blink));const a=r.B.dims(-r.L+.3).y0;if(r.band(-1,(s,o)=>[G(0,.7-.08*o,s),G(a+.05,a+.19,o)],Y,m.trim,.006,14,3),e&&r.band(-1,pt(.6,.76,a+.215,a+.24),It,m.lens,.006,3,1),t.trunk){const[s,o]=t.trunk;e&&r.band(-1,(l,c)=>[G(0,o,l),s+(c-.5)*.009],Q,m.dark,.0035,12,1)}if(e&&t.exhaust!==void 0)for(const s of t.exhaust>0?[t.exhaust]:[t.exhaust,-t.exhaust])r.add(J(new Dt(.034,.034,.16,14,1,!0).rotateX(Math.PI/2).translate(s,a+.07,-r.L+.09),ut,m.chrome),J(new re(.031,12).rotateY(Math.PI).translate(s,a+.07,-r.L+.05),Q,m.dark))}const Ll=(r,t,e)=>t.map(n=>n.map(i=>{const a=e.cabDims(i[2]),s=Math.max(0,1-(i[0]/Math.max(.2,a.wr-a.rc*.5))**2);return[i[0],i[1],i[2]+r.bow[0]*s*Di(r.ws-.02,r.ws+.3,i[2])-r.bow[1]*s*Di(r.rg+.02,r.rg-.25,i[2])]}));function Dl(r,t,e,n){const i=Le(r.S),a=new we(i,t),s=t===2,o=r.S,l=o.L,c=r.d,h=s?[2,3,12,3,6]:t?[1,1,5,2,3]:[1,1,2,1,1],d=h.reduce((A,D)=>A+D,0),f=s?n?72:52:t?16:5,u=s?10:t?4:2,p=[],g=-(l-o.endR.rs),v=l-o.endF.rs;for(let A=u;A>=1;A--)p.push(-(l-o.endR.rs+o.endR.rs*Math.sin(A/u*Math.PI/2)*.997));for(let A=0;A<=f;A++)p.push(G(g,v,A/f));for(let A=1;A<=u;A++)p.push(l-o.endF.rs+o.endF.rs*Math.sin(A/u*Math.PI/2)*.997);const _=(A,D,U)=>{const B=A.map(X=>[X[0],X[1],D]);for(let X=A.length-2;X>=(U?1:0);X--)B.push([-A[X][0],A[X][1],D]);return B},b=p.map(A=>_(i.lowerRing(A,h),A,!0)),y=A=>{const D=i.dims(A);return(D.y0+D.y1)/2},S=h[0]+h[1]+(s?1:0),M=d-h[4],w=r.low?.(a);oe(b,!0,(A,D,U,B,X)=>{const nt=D<d?D:2*d-1-D;if(nt<S||r.clad&&B<r.clad)return[Y,m.trimCut];if(nt>=M&&p[A]>r.open[0]&&p[A+1]<r.open[1])return null;const K=w?.(A,D,U,B,X);return K??(w&&K===null&&B>1&&X<r.open[0]?null:[st,m.body])},a.b,A=>[0,y(A[2]),A[2]]);for(const[A,D]of[[0,-1],[b.length-1,1]]){const U=b[A],B=U[0][2],X=y(B);for(let nt=0;nt<U.length;nt++){const K=U[nt],V=U[(nt+1)%U.length];for(const it of D>0?[[0,X,B],K,V]:[[0,X,B],V,K])a.b.pos.push(it[0],it[1],it[2]),a.b.nor.push(0,0,D),a.b.col.push(1,1,1),a.b.mat.push(...m.paint)}}const P=s?4:1,E=[...o.RAIL.map(A=>A[0]),...o.TOPC.map(A=>A[0]),r.ws,r.rg,...r.side,...r.blind??[],...t?r.pil.flat():[]].map(A=>Math.round(A*1e3)/1e3),N=[...new Set(E)].sort((A,D)=>A-D).filter((A,D,U)=>D===0||A-U[D-1]>.004),O=[];for(let A=0;A<N.length-1;A++){const D=Math.max(1,Math.ceil((N[A+1]-N[A])/(s?.075:t?.3:.9)));for(let U=0;U<D;U++)O.push(G(N[A],N[A+1],U/D))}O.push(N[N.length-1]);const z=4+P+5,H=Ll(r,O.map(A=>_(i.cabRing(A,P),A,!1)),i),W=r.tint?m.tint:m.glass,I=t<2,C=(A,D,U,B)=>{const X=D<z?D:2*z-1-D,nt=(O[A]+O[A+1])/2,K=i.cabDims(nt),V=K.yr-K.yb;return X<4?V<.085||nt<r.side[0]||nt>r.side[1]||r.blind&&nt>r.blind[0]&&nt<r.blind[1]?[st,m.paint]:t&&r.pil.some(([it,bt])=>nt>it&&nt<bt)?[Q,m.gloss]:X===0||X===3?[Q,m.gloss]:[Qt,(nt<r.pil[0]?.[0]&&r.tint===void 0&&!I,W)]:X<=4+P-0&&X<4+P+1?[st,m.paint]:nt>r.ws?[Qt,m.glass]:nt<r.rg&&B>(r.rgY??0)?[Qt,W]:[st,m.paint]},T=A=>[0,o.SH[0][1]-.05,A[2]*.85];oe(H,!1,s?$n(C,!1):C,a.b,T),s&&oe(H,!1,$n(C,!0),a.g,T),Tl(a,r),Pl(a,r),a.plate(1,r.plate[0]),a.plate(-1,r.plate[1]);const x=i.dims(0).y0,F=r.clad?Y:st;if(a.arch(c,r.clad?.055:.02,r.clad?.016:.005,F,r.clad?m.trim:m.paint,x+.03),a.liners(c,x+.02,c.x-.06),s){for(const[V,it,bt,Ft]of r.doors.seams)a.seam(V,it,bt,Ft);const A=r.doors.seams.map(V=>V[0]),D=Math.max(...A),U=Math.min(...A.filter(V=>V>c.z[1]+c.arch*.6));a.side((V,it)=>[G(U,D,V),r.doors.sill+it*.009],Q,m.dark,.0028,20,1);for(const V of r.doors.handles)a.handle(V,$t(o.SH,V)-.12);const[B,X]=r.hood;a.top((V,it)=>[G(B,B*.9,V)+it*.008,G(r.S.TOPC[o.TOPC.length-1][0]-.04,X,V)],Q,m.dark,.003,16,1),a.top((V,it)=>[G(0,B*.9,V),X+it*.01-.07*(V*V)],Q,m.dark,.003,12,1);const nt=o.TOPC[o.TOPC.length-1][0];if(a.top((V,it)=>[G(0,B*1.02,V),nt+r.bow[0]*(1-V*V)+0+it*.075],Y,m.trim,.005,12,1),!n)for(const[V,it]of[[.52,-.02],[-.12,-.62]]){const bt=wt=>nt+r.bow[0]*(1-(wt/.8)**2),Ft=i.topY(nt,0)+.02;a.add(et([V,Ft,bt(V)+.02],[G(V,it,.45),Ft+.035,bt(G(V,it,.45))-.012],.008,.006,Y,m.trim,5),R(Math.abs(it-V),.012,.014,.004,(V+it)/2,Ft+.034,bt((V+it)/2)-.018,Q,m.trim))}const K=i.cabDims((r.ws+r.rg)/2);r.crown||a.roof((V,it)=>[K.wr-K.rc-.02+it*.012,G(r.rg+.02,r.ws-.02,V)],Y,m.trim,.002,10,1)}if(a.mirror(r.mirror[2],r.mirror[1],r.mirror[0],r.mirror[3]??1),ra(a,c,r.track,r.tw,r.rim,r.prof),r.extra?.(a,r),t&&!n&&!(ei.on&&t<2)){const A=r.seats,D=A.w??.5,U=A.x??.36;a.add(...wr(U,A.y,A.f,D,s),...wr(-U,A.y,A.f,D,s),J(new lt(c.hw*1.7,.03,l*1.15).translate(0,A.y-.24,-l*.1),Xe,m.cloth));for(const B of[A.r,A.third])B!==void 0&&a.add(J(new lt(c.hw*1.45,.13,.46).translate(0,A.y-.02,B),Ui,m.cloth),R(c.hw*1.45,.58,.13,.05,0,A.y+.28,B-.3,Ui,m.cloth,-.26));a.add(R(c.hw*1.62,.2,.46,.06,0,r.dash[0],r.dash[1],Y,m.soft),...ii(U,r.dash[0]+.03,r.dash[1]-.34,.42,.18,s)),s&&a.add(R(.22,.2,.75,.04,0,A.y-.08,A.f+.4,Pe,m.soft),R(.24,.14,.02,.01,0,r.dash[0]+.12,r.dash[1]-.2,Q,m.gloss,.12),R(.24,.065,.03,.02,0,i.cabDims(r.ws).yt-.1,r.ws+.12,Y,m.gloss));for(const[B,X]of e)a.add(...Vi(B,X>3?-U:U,A.y-.05,A.f+.02,X))}return a.done()}const de=(r,t,e,n,i,a,s)=>({z:r,r:t,arch:e,x:n,pivot:s,hl:i,hw:a}),hn=(r,t,e,n,i)=>{const a=s=>$t(r.SH,s)-.055;return[[t,i,t-.03,a(t)],[e,i,e-.01,a(e)],[n+.1,i+.24,n,a(n)]]},Nl={sedan:()=>{const r=de([1.36,-1.36],.33,.395,.54,2.28,.9,.78),t={L:2.28,SH:[[-2.28,1.045],[-1.8,1.06],[-1,1.03],[.2,.985],[.95,.955],[1.5,.905],[1.95,.83],[2.28,.755]],FLOOR:[[-2.28,.33],[-1.85,.21],[1.85,.2],[2.28,.25]],PLAN:[[-2.28,.85],[-1.5,.885],[-.3,.892],[.9,.892],[1.7,.875],[2.28,.845]],CROWN:[[-2.28,.015],[-1.7,.03],[.9,.045],[1.5,.062],[1.95,.055],[2.28,.03]],endF:{rs:.2,yn:.5,rp:.58,pmin:.6,ms:2.9,mp:2.5},endR:{rs:.15,yn:.68,rp:.46,pmin:.66,ms:3,mp:2.7},RAIL:[[-1.86,1.045],[-1.16,1.385],[-.55,1.43],[0,1.415],[.88,.955]],TOPC:[[-1.95,1.07],[-1.2,1.415],[-.55,1.47],[.08,1.45],[1.12,.985]],bulge:.012,lean:.42,rc:.055,bow:.014,gfr:[0,.07,.52,.93,1],tfr:[0,.045,.3,.54,.78,1],zq:[-.35,1.4],inR:.035,inS:.028,rsx:.06,rsy:.045,crease:[[.8,.014,.22],[.2,.012,.25]],fender:{z:r.z,r:r.r,arch:r.arch,f:.016}};return{S:t,d:r,track:.78,tw:.225,rim:"five",side:[-1.5,.8],pil:[[-1.13,-1.095],[-.42,-.31]],ws:.08,rg:-1.2,bow:[.11,.09],open:[-1.55,1],doors:{seams:[...hn(t,.82,-.36,-1.04,.32)],handles:[-.16,-.86],sill:.32},mirror:[.96,1.03,.73],head:{g:[.4,1.12],top:[[0,.71],[.5,.745],[1,.795]],bot:[[0,.625],[.55,.64],[1,.755]]},headStyle:"led",tail:{g:[.24,1.12],top:[[0,.93],[.5,.955],[1,.965]],bot:[[0,.845],[.6,.84],[1,.9]]},tailStyle:"bar",grille:{g:.37,y:[.55,.68],kind:"slat",chrome:!0,taper:.06},intake:[.62,.29,.4,.1],fog:[.66,.9,.3,.42],plate:[.475,.72],hood:[.7,2.02],trunk:[.8,.66],seats:{y:.5,f:-.28,r:-1.08},dash:[.86,.76],exhaust:.55,extra:e=>{e.near&&(Cr(e,-1.02),e.band(-1,pt(0,.24,.905,.922),It,m.tail,.01,4,1),e.band(-1,pt(0,.13,.79,.808),ut,m.chrome,.01,3,1))}}},hatch:()=>{const r=de([1.29,-1.27],.315,.378,.52,2.03,.885,.755),t={L:2.03,SH:[[-2.03,1],[-1.5,1.03],[-.5,1.005],[.3,.98],[.95,.95],[1.45,.9],[1.78,.83],[2.03,.76]],FLOOR:[[-2.03,.34],[-1.65,.21],[1.6,.2],[2.03,.26]],PLAN:[[-2.03,.82],[-1.3,.875],[0,.878],[.9,.875],[1.5,.86],[2.03,.83]],CROWN:[[-2.03,.01],[.9,.04],[1.4,.06],[2.03,.03]],endF:{rs:.19,yn:.5,rp:.55,pmin:.6,ms:2.8,mp:2.4},endR:{rs:.12,yn:.68,rp:.42,pmin:.74,ms:2.8,mp:2.6},RAIL:[[-1.95,1.01],[-1.72,1.23],[-1.42,1.345],[-.55,1.415],[.12,1.395],[.94,.955]],TOPC:[[-1.98,1.03],[-1.78,1.27],[-1.52,1.39],[-.55,1.465],[.18,1.437],[1.16,.985]],bulge:.012,lean:.4,rc:.055,bow:.014,gfr:[0,.07,.52,.93,1],tfr:[0,.05,.3,.54,.78,1],zq:[-.4,1.5],inR:.035,inS:.028,rsx:.055,rsy:.045,crease:[[.76,.016,.24],[.18,.014,.24]],fender:{z:r.z,r:r.r,arch:r.arch,f:.018}};return{S:t,d:r,track:.755,tw:.205,rim:"turbine",side:[-1.4,.84],pil:[[-1.05,-1],[-.38,-.27]],ws:.18,rg:-1.52,bow:[.11,.06],open:[-1.9,1.05],doors:{seams:hn(t,.84,-.32,-.98,.33),handles:[-.13,-.8],sill:.33},mirror:[.94,1.035,.76],head:{g:[.36,1.02],top:[[0,.73],[.5,.79],[1,.835]],bot:[[0,.655],[.5,.64],[1,.76]]},headStyle:"multi",tail:{g:[.42,1.06],top:[[0,.92],[.45,.97],[1,.985]],bot:[[0,.83],[.5,.8],[1,.87]]},tailStyle:"bar",grille:{g:.33,y:[.64,.7],kind:"flat",chrome:!0,taper:.02},intake:[.56,.29,.5,.06],fog:[.62,.84,.31,.43],plate:[.56,.7],hood:[.68,1.82],trunk:[.55,.6],seats:{y:.52,f:-.22,r:-.98},dash:[.87,.82],exhaust:.5,extra:e=>{Ar(e,-1.6,.54,.14),e.near&&e.add(et([0,1.43,-1.35],[0,1.6,-1.55],.004,.002,Y,m.trim,4))}}},city:()=>{const r=de([1.19,-1.18],.285,.345,.47,1.81,.81,.69),t={L:1.81,SH:[[-1.81,.99],[-1.2,1.01],[.2,.99],[.8,.965],[1.25,.915],[1.58,.84],[1.81,.75]],FLOOR:[[-1.81,.33],[-1.5,.21],[1.4,.2],[1.81,.26]],PLAN:[[-1.81,.75],[-1.2,.8],[0,.805],[.9,.8],[1.81,.745]],CROWN:[[-1.81,.01],[.8,.04],[1.3,.065],[1.81,.03]],endF:{rs:.2,yn:.5,rp:.5,pmin:.58,ms:2.4,mp:2.2},endR:{rs:.12,yn:.66,rp:.38,pmin:.72,ms:2.6,mp:2.4},RAIL:[[-1.75,1],[-1.62,1.26],[-1.42,1.39],[-.4,1.455],[.18,1.435],[.92,.968]],TOPC:[[-1.78,1.02],[-1.67,1.3],[-1.48,1.44],[-.4,1.505],[.24,1.48],[1.1,.995]],bulge:.026,lean:.36,rc:.075,bow:.02,gfr:[0,.07,.52,.92,1],tfr:[0,.05,.3,.54,.78,1],zq:[-.35,1.3],inR:.035,inS:.022,rsx:.055,rsy:.05,crease:[[.7,.01,.3]],fender:{z:r.z,r:r.r,arch:r.arch,f:.022}};return{S:t,d:r,track:.69,tw:.18,rim:"cap",side:[-1.42,.82],pil:[[-.98,-.88],[-.32,-.22]],ws:.24,rg:-1.48,bow:[.1,.06],open:[-1.7,1],doors:{seams:hn(t,.8,-.27,-.86,.33),handles:[-.08,-.7],sill:.33},mirror:[.87,1.05,.74,.95],head:{g:[.42,.86],top:[[0,.77],[.5,.84],[1,.81]],bot:[[0,.67],[.5,.63],[1,.72]]},headStyle:"multi",tail:{g:[.58,.9],top:[[0,.97],[.5,.985],[1,.97]],bot:[[0,.72],[.5,.7],[1,.74]]},tailStyle:"vert",intake:[.5,.29,.44,.04],fog:[.56,.74,.31,.42],plate:[.52,.66],hood:[.6,1.6],seats:{y:.55,f:-.18,r:-.86,w:.46,x:.33},dash:[.89,.8],exhaust:.42,grille:{g:.3,y:[.655,.7],kind:"flat",chrome:!0,taper:0}}},suv:()=>{const r=de([1.35,-1.31],.365,.445,.55,2.215,.935,.79),t={L:2.215,SH:[[-2.215,1.1],[-1.6,1.15],[-.5,1.12],[.4,1.09],[1,1.065],[1.55,1.02],[1.95,.95],[2.215,.87]],FLOOR:[[-2.215,.45],[-1.8,.29],[1.75,.28],[2.215,.38]],PLAN:[[-2.215,.88],[-1.4,.925],[0,.928],[1,.925],[1.7,.915],[2.215,.885]],CROWN:[[-2.215,.01],[1,.035],[1.5,.05],[2.215,.03]],endF:{rs:.15,yn:.62,rp:.5,pmin:.68,ms:3.2,mp:2.8},endR:{rs:.12,yn:.78,rp:.42,pmin:.76,ms:3,mp:2.7},RAIL:[[-2.12,1.12],[-1.94,1.4],[-1.68,1.55],[-.6,1.615],[.08,1.595],[.9,1.07]],TOPC:[[-2.15,1.14],[-2,1.44],[-1.76,1.605],[-.6,1.665],[.14,1.64],[1.13,1.095]],bulge:.01,lean:.34,rc:.06,bow:.014,gfr:[0,.07,.52,.92,1],tfr:[0,.045,.3,.54,.78,1],zq:[-.4,1.6],inR:.03,inS:.026,rsx:.055,rsy:.045,crease:[[.8,.018,.2],[.3,.016,.24]],fender:{z:r.z,r:r.r,arch:r.arch,f:.026}};return{S:t,d:r,track:.79,tw:.235,rim:"multi",prof:.66,side:[-1.72,.8],pil:[[-1.12,-1.07],[-.42,-.3]],ws:.14,rg:-1.76,bow:[.1,.06],open:[-2,1.02],clad:.45,doors:{seams:hn(t,.8,-.35,-1.02,.46),handles:[-.14,-.84],sill:.46},mirror:[1,1.17,.72,1.12],head:{g:[.45,1.08],top:[[0,.87],[.5,.895],[1,.915]],bot:[[0,.79],[.5,.79],[1,.86]]},headStyle:"led",tail:{g:[.5,1.12],top:[[0,1.03],[.5,1.06],[1,1.07]],bot:[[0,.93],[.5,.9],[1,.96]]},tailStyle:"bar",grille:{g:.44,y:[.66,.87],kind:"mesh",chrome:!0,taper:.1},intake:[.55,.42,.54,.05],fog:[.62,.86,.5,.64],plate:[.6,.84],hood:[.74,2],trunk:[.68,.66],seats:{y:.68,f:-.24,r:-1.06},dash:[.99,.78],exhaust:-.55,extra:e=>{Ar(e,-1.8,.58,.16),Rl(e,.6,0,-1.62),Cr(e,-1.45),e.band(1,pt(0,.42,.385,.42),at,m.steel,.014,8,1),e.band(-1,pt(0,.42,.46,.5),at,m.steel,.014,8,1)}}},old:()=>{const r=de([1.27,-1.22],.295,.35,.48,2.13,.825,.69),t={L:2.13,SH:[[-2.13,.915],[-1.5,.935],[-.5,.945],[.6,.935],[1.4,.915],[2.13,.875]],FLOOR:[[-2.13,.38],[-1.75,.24],[1.75,.24],[2.13,.36]],PLAN:[[-2.13,.785],[-1.2,.82],[.4,.822],[1.4,.815],[2.13,.785]],CROWN:[[-2.13,.012],[1.3,.02],[2.13,.012]],endF:{rs:.05,yn:.64,rp:.1,pmin:.92,ms:3,mp:3},endR:{rs:.05,yn:.66,rp:.1,pmin:.92,ms:3,mp:3},RAIL:[[-1.42,.945],[-1.08,1.29],[-.92,1.33],[-.35,1.35],[.22,1.335],[.62,.945]],TOPC:[[-1.5,.955],[-1.13,1.32],[-.95,1.365],[-.35,1.392],[.26,1.372],[.8,.96]],bulge:.006,lean:.24,rc:.035,bow:.006,gfr:[0,.07,.52,.92,1],tfr:[0,.05,.3,.54,.78,1],zq:[-.35,1.2],inR:.012,inS:.022,rsx:.025,rsy:.02,crease:[[.62,.012,.12]],fender:{z:r.z,r:r.r,arch:r.arch,f:.006}};return{S:t,d:r,track:.69,tw:.165,rim:"steel",prof:.62,side:[-1.12,.56],pil:[[-.9,-.86],[-.33,-.24]],ws:.25,rg:-1.12,bow:[.05,.04],open:[-1.3,.72],crown:!0,doors:{seams:hn(t,.62,-.29,-.86,.34),handles:[-.12,-.7],sill:.34},mirror:[.87,1,.5,.78],head:{g:[.4,.78],top:[[0,.78],[1,.78]],bot:[[0,.63],[1,.63]]},headStyle:"rect",tail:{g:[.36,.78],top:[[0,.8],[1,.8]],bot:[[0,.64],[1,.64]]},tailStyle:"block",grille:{g:.385,y:[.635,.775],kind:"slat",taper:0},intake:[.45,.38,.46,0],plate:[.5,.72],hood:[.72,2.06],trunk:[.85,.72],seats:{y:.5,f:-.2,r:-.95,w:.46,x:.33},dash:[.86,.58],exhaust:.45,extra:e=>{for(const n of[1,-1])e.band(n,pt(0,.86,.46,.565),k(.45,.46,.48),m.chrome,.05,10,2),e.band(n,pt(0,.88,.5,.53),Y,m.trim,.062,10,1),e.near&&e.band(n,(i,a)=>[G(0,.86,i),.565-a*0],Y,m.trim,.05,10,1);e.near&&(e.side((n,i)=>[G(-1.95,1.95,n),.6+i*.022],ut,m.chrome,.006,26,1),e.add(et([.62,.95,1.3],[.66,1.75,1.05],.004,.0015,at,m.steel,4)))}}},combi:()=>Er(!1),cargo:()=>Er(!0),vip:()=>{const r=de([1.62,-1.56],.345,.415,.6,2.57,.965,.83);return{S:{L:2.57,SH:[[-2.57,1.12],[.6,1.12],[1.2,1.1],[1.75,1.04],[2.25,.93],[2.57,.82]],FLOOR:[[-2.57,.38],[-2.2,.25],[2.15,.24],[2.57,.33]],PLAN:[[-2.57,.94],[-1.8,.96],[1.2,.96],[2,.945],[2.57,.9]],CROWN:[[-2.57,.006],[1.4,.03],[2.1,.05],[2.57,.03]],endF:{rs:.18,yn:.55,rp:.5,pmin:.68,ms:3,mp:2.6},endR:{rs:.07,yn:.74,rp:.18,pmin:.9,ms:2.8,mp:2.6},RAIL:[[-2.53,1.13],[-2.44,1.62],[-2.28,1.77],[.35,1.81],[.86,1.76],[1.62,1.1]],TOPC:[[-2.55,1.15],[-2.47,1.68],[-2.33,1.85],[.25,1.905],[.92,1.85],[1.86,1.115]],bulge:.012,lean:.17,rc:.09,bow:.02,gfr:[0,.06,.52,.92,1],tfr:[0,.05,.3,.54,.78,1],zq:[-.4,3.2],inR:.028,inS:.018,rsx:.035,rsy:.035,crease:[[.74,.012,.18],[.24,.012,.2]],fender:{z:r.z,r:r.r,arch:r.arch,f:.014}},d:r,track:.83,tw:.235,rim:"multi",side:[-2.3,1.5],pil:[[-1.42,-1.34],[-.28,-.2],[.55,.66]],ws:.88,rg:-2.38,rgY:1.2,bow:[.14,.03],open:[-2.4,1.72],tint:!0,doors:{seams:[[1.5,.36,1.46,1.05],[.6,.36,.6,1.06],[-.75,.36,-.75,1.06]],handles:[.78,.42],sill:.36},mirror:[1.05,1.24,1.38,1.25],head:{g:[.46,1.06],top:[[0,.83],[.5,.885],[1,.95]],bot:[[0,.74],[.5,.735],[1,.85]]},headStyle:"led",tail:{g:[.84,1.02],top:[[0,1.3],[1,1.3]],bot:[[0,.78],[1,.78]]},tailStyle:"vert",grille:{g:.43,y:[.62,.82],kind:"slat",chrome:!0,taper:.07},intake:[.62,.34,.47,.06],fog:[.68,.88,.36,.48],plate:[.545,.78],hood:[.76,2.36],trunk:[.62,.8],seats:{y:.8,f:.62,r:-.5,x:.42,third:-1.45},dash:[1.06,1.42],extra:e=>{e.side((n,i)=>[G(-1.1,1.1,n),.42+i*.03],ut,m.chrome,.006,12,1),e.near&&(e.wall((n,i)=>[G(-2.2,-.2,n),1.1+i*.012],ut,m.chrome,.004,14,1),e.band(-1,pt(0,.16,.9,.918),ut,m.chrome,.01,3,1))}}},sport:()=>{const r=de([1.33,-1.28],.345,.405,.55,2.21,.93,.8);return{S:{L:2.21,SH:[[-2.21,.94],[-1.6,.975],[-.8,.94],[.2,.885],[.9,.855],[1.4,.82],[1.85,.74],[2.21,.64]],FLOOR:[[-2.21,.32],[-1.8,.16],[1.8,.14],[2.21,.18]],PLAN:[[-2.21,.87],[-1.4,.925],[-.3,.9],[.8,.9],[1.5,.92],[2.21,.87]],CROWN:[[-2.21,.015],[.9,.05],[1.5,.06],[2.21,.03]],endF:{rs:.26,yn:.38,rp:.62,pmin:.58,ms:2.6,mp:2.5},endR:{rs:.16,yn:.6,rp:.44,pmin:.68,ms:2.8,mp:2.7},RAIL:[[-1.86,.965],[-1.05,1.2],[-.4,1.26],[0,1.245],[.82,.855]],TOPC:[[-2.02,.99],[-1.15,1.235],[-.4,1.298],[.05,1.28],[1.06,.885]],bulge:.008,lean:.5,rc:.05,bow:.014,gfr:[0,.07,.52,.92,1],tfr:[0,.045,.3,.54,.78,1],zq:[-.35,1.4],inR:.045,inS:.03,rsx:.08,rsy:.055,crease:[[.72,.02,.28],[.22,.02,.22]],fender:{z:r.z,r:r.r,arch:r.arch,f:.03}},d:r,track:.8,tw:.255,rim:"black",prof:.74,side:[-1.25,.72],pil:[[-.62,-.52]],ws:.05,rg:-1.15,bow:[.12,.1],open:[-1.5,.95],doors:{seams:[[.78,.28,.74,.8],[-.58,.28,-.66,.86]],handles:[-.4],sill:.28},mirror:[.98,.94,.66,.95],head:{g:[.5,1.14],top:[[0,.62],[.5,.675],[1,.72]],bot:[[0,.555],[.5,.575],[1,.69]]},headStyle:"led",tail:{g:[.12,1.04],top:[[0,.86],[.5,.875],[1,.88]],bot:[[0,.81],[.5,.8],[1,.845]]},tailStyle:"bar",grille:{g:.46,y:[.34,.52],kind:"mesh",taper:-.08},intake:[.5,.2,.28,.02],fog:[.62,.92,.26,.44],plate:[.31,.62],hood:[.7,1.9],seats:{y:.36,f:-.3},dash:[.76,.7],exhaust:-.5,extra:e=>{if(e.lod){e.add(R(1.36,.02,.2,.008,0,1.06,-2.06,Q,m.gloss,-.08));for(const n of[-1,1])e.add(R(.03,.1,.12,.01,n*.5,1.015,-2.03,Q,m.gloss))}}}},pickup:()=>{const r=de([1.63,-1.44],.385,.465,.55,2.665,.935,.79);return{S:{L:2.665,SH:[[-2.665,1.16],[-.8,1.17],[.6,1.16],[1.2,1.14],[1.9,1.08],[2.35,1.01],[2.665,.93]],FLOOR:[[-2.665,.55],[-2.3,.42],[2.2,.38],[2.665,.48]],PLAN:[[-2.665,.9],[-1.5,.92],[1.2,.922],[2.1,.915],[2.665,.885]],CROWN:[[-2.665,0],[1.2,.03],[2,.045],[2.665,.03]],endF:{rs:.14,yn:.68,rp:.46,pmin:.7,ms:3.2,mp:2.8},endR:{rs:.05,yn:.85,rp:.08,pmin:.96,ms:3,mp:3},RAIL:[[-.83,1.18],[-.75,1.55],[-.58,1.71],[.1,1.755],[.62,1.725],[1.34,1.15]],TOPC:[[-.85,1.19],[-.78,1.6],[-.63,1.76],[.1,1.81],[.68,1.775],[1.56,1.17]],bulge:.01,lean:.27,rc:.06,bow:.012,gfr:[0,.07,.52,.92,1],tfr:[0,.045,.3,.54,.78,1],zq:[.2,1.4],inR:.025,inS:.022,rsx:.035,rsy:.035,crease:[[.72,.014,.2],[.26,.014,.22]],fender:{z:r.z,r:r.r,arch:r.arch,f:.028}},d:r,track:.79,tw:.25,rim:"five",prof:.62,side:[-.7,1.24],pil:[[.16,.27]],ws:.64,rg:-.66,rgY:1.25,bow:[.1,.02],open:[-2.6,1.44],clad:.5,doors:{seams:[[1.2,.52,1.16,1.1],[.2,.52,.2,1.11],[-.62,.52,-.66,1.11],[-.9,.52,-.9,1.15]],handles:[.4,-.44],sill:.52},mirror:[1.02,1.27,1.14,1.3],head:{g:[.5,1.02],top:[[0,.94],[.5,.96],[1,.97]],bot:[[0,.79],[.5,.8],[1,.87]]},headStyle:"multi",tail:{g:[.76,.92],top:[[0,1.12],[1,1.12]],bot:[[0,.76],[1,.76]]},tailStyle:"vert",grille:{g:.47,y:[.72,.95],kind:"slat",chrome:!0,taper:.04},intake:[.6,.48,.6,.03],fog:[.66,.86,.5,.62],plate:[.655,.66],hood:[.76,2.42],seats:{y:.8,f:.3,r:-.36},dash:[1.08,1.24],extra:e=>{e.add(J(new lt(1.5,.03,1.74).translate(0,.8,-1.74),Y,m.trim));for(const s of[-1,1])e.add(J(new lt(.03,.38,1.74).translate(s*.76,.8+.18,-1.74),Y,m.trim),R(.14,.035,1.74,.012,s*.82,1.17,-1.74,Y,m.trim));if(e.add(J(new lt(1.52,.38,.05).translate(0,.8+.18,-2.58),Y,m.trim),J(new lt(1.52,.4,.04).translate(0,.8+.18,-.88),st,m.paint)),e.band(-1,pt(0,.88,.52,.62),at,m.steel,.06,8,2),e.near){e.band(-1,pt(0,.14,.98,1.03),Y,m.gloss,.012,3,1);for(const s of[-1,1])e.add(et([s*.62,1.16,-.98],[s*.6,1.72,-.94],.03,.03,ut,m.chrome,8));e.add(et([-.6,1.72,-.94],[.6,1.72,-.94],.03,.03,ut,m.chrome,8))}}}}};function Ar(r,t,e,n){if(!r.lod)return;const i=r.B.roofY(t+n*.2,e*.7)+.004;r.add(R(e*2,.034,n*1.5,.014,0,i,t,st,m.paint,-.24,r.near?2:1)),r.near&&r.add(R(.3,.016,.02,.005,0,i-.03,t-n*.62,It,m.stop3))}const Cr=(r,t)=>{if(!r.near)return;const e=r.B.roofY(t,0),n=new Qn;n.moveTo(-.1,-.01),n.lineTo(.09,-.01),n.quadraticCurveTo(.02,.05,-.05,.058),n.quadraticCurveTo(-.075,.03,-.1,-.01),r.add(J(new Ln(n,{depth:.018,bevelEnabled:!0,bevelThickness:.012,bevelSize:.006,bevelSegments:2,curveSegments:5}).translate(0,0,-.009).rotateY(-Math.PI/2).translate(0,e,t),st,m.paint))};function Rl(r,t,e,n){if(!r.lod)return;const i=r.near?7:3;for(const a of[-1,1])for(let s=0;s<i;s++){const o=G(e,n,s/i),l=G(e,n,(s+1)/i),c=h=>.045*Math.min(1,Math.sin(Math.max(0,h)*Math.PI)*4);r.add(et([a*t,r.B.roofY(o,t)+c(s/i)+.004,o],[a*t,r.B.roofY(l,t)+c((s+1)/i)+.004,l],.016,.016,r.near?at:Y,m.steel,r.near?8:4))}}function Er(r){const t=de([1.37,-1.39],.315,.38,.56,2.205,.92,.785);return{S:{L:2.205,SH:[[-2.205,1.12],[.3,1.12],[.9,1.095],[1.45,1.03],[1.9,.92],[2.205,.8]],FLOOR:[[-2.205,.38],[-1.9,.24],[1.8,.23],[2.205,.3]],PLAN:[[-2.205,.89],[-1.6,.912],[.9,.914],[1.6,.9],[2.205,.855]],CROWN:[[-2.205,.006],[1,.03],[1.6,.055],[2.205,.03]],endF:{rs:.2,yn:.52,rp:.54,pmin:.62,ms:2.8,mp:2.4},endR:{rs:.06,yn:.72,rp:.16,pmin:.92,ms:2.8,mp:2.6},RAIL:[[-2.18,1.13],[-2.11,1.56],[-1.96,1.7],[-.2,1.75],[.36,1.71],[1.16,1.09]],TOPC:[[-2.195,1.14],[-2.14,1.62],[-2,1.775],[-.2,1.835],[.42,1.795],[1.42,1.105]],bulge:.012,lean:.2,rc:.075,bow:.018,gfr:[0,.06,.52,.92,1],tfr:[0,.05,.3,.54,.78,1],zq:[-.4,2.4],inR:.028,inS:.018,rsx:.035,rsy:.035,crease:[[.72,.012,.18],[.24,.012,.22]],fender:{z:t.z,r:t.r,arch:t.arch,f:.018}},d:t,track:.785,tw:.2,rim:r?"steel":"cap",side:[-1.98,1.06],pil:[[-.98,-.9],[0,.1]],blind:r?[-1.98,.02]:void 0,ws:.38,rg:-2.05,rgY:r?9:1.2,bow:[.13,.03],open:[-2.1,1.28],doors:{seams:[[1.04,.36,1,1.03],[.04,.36,.04,1.06],[-.94,.42,-.94,1.06]],handles:[.22,-.12],sill:.36},mirror:[.99,1.2,.94,1.15],head:{g:[.42,.96],top:[[0,.8],[.5,.87],[1,.95]],bot:[[0,.69],[.5,.68],[1,.79]]},headStyle:"multi",tail:{g:[.78,.93],top:[[0,1.22],[1,1.22]],bot:[[0,.78],[1,.78]]},tailStyle:"vert",grille:{g:.38,y:[.62,.72],kind:"slat",taper:.04},intake:[.58,.32,.46,.04],fog:[.64,.82,.33,.44],plate:[.545,.68],hood:[.7,2],trunk:[.52,.76],seats:{y:.68,f:.18,r:r?void 0:-.72},dash:[1,.98],exhaust:void 0,extra:n=>{n.near&&(n.wall((i,a)=>[G(-1.95,-.05,i),1.075+a*.02],Q,m.dark,.003,12,1),n.side((i,a)=>[G(-.9,.95,i),.55+a*.045],Y,m.trim,.012,10,1),r&&n.band(-1,pt(0,.006,.45,1.7),Q,m.dark,.0035,1,14),n.roof((i,a)=>[.5+a*.02,G(-1.8,.2,i)],Y,m.trim,.004,6,1))}}}const Tr=new Map,_n=r=>{let t=Tr.get(r);return t||Tr.set(r,t=Nl[r]()),t};function He(r,t,e={}){const n=_n(r),i=e.add?{...n,extra:(a,s)=>{n.extra?.(a,s),e.add(a)}}:n;return Dl(i,t,e.who??[["d1",1],["d2",2],["d3",3],["p1",4],["p2",5]],!!e.hero)}const ri=k(.72,.72,.69),Ze=k(.24,.26,.28),Pr=k(.62,.02,.015),xn=k(.8,.52,.01),wn=k(.78,.78,.76),Ye=k(.02,.05,.3),Il=k(.02,.07,.34),Ke=(r,t,e,n,i,a,s)=>({z:r,r:t,arch:e,x:n,pivot:s,hl:i,hw:a}),An=(r,t,e)=>{const n=Math.max(1,Math.round((t-r)/e)),i=[];for(let a=0;a<=n;a++)i.push(r+(t-r)*a/n);return i},Cn=r=>[...new Set(r.map(t=>Math.round(t*1e3)/1e3))].sort((t,e)=>t-e).filter((t,e,n)=>e===0||t-n[e-1]>.003),Me=()=>[st,m.paint];function Gi(r,t){const e=r.B,n=e.S,i=n.L,a=[],s=-(i-n.endR.rs),o=i-n.endF.rs,l=t.nL.reduce((E,N)=>E+N,0),c=t.nL[0]+t.nL[1],h=l-t.nL[4],d=r.near?t.ne*2:r.lod?t.ne:2,f=r.near;for(let E=d;E>=1;E--)a.push(-(i-n.endR.rs+n.endR.rs*Math.sin(E/d*Math.PI/2)*.997));a.push(...Cn([...An(s,o,(o-s)/(f?t.nm*2:r.lod?t.nm:3)),...t.zx??[]]));for(let E=1;E<=d;E++)a.push(i-n.endF.rs+n.endF.rs*Math.sin(E/d*Math.PI/2)*.997);const u=(E,N,O)=>{const z=E.map(H=>[H[0],H[1],N]);for(let H=E.length-2;H>=(O?1:0);H--)z.push([-E[H][0],E[H][1],N]);return z},p=a.map(E=>u(e.lowerRing(E,t.nL),E,!0)),g=E=>{const N=e.dims(E);return(N.y0+N.y1)/2};oe(p,!0,(E,N,O,z,H)=>{const W=N<l?N:2*l-1-N,I=t.low?.(W,H,z,O);return I===null?null:W<c?[Y,m.trimCut]:W>=h&&a[E]>t.open[0]&&a[E+1]<t.open[1]?null:I??[st,m.body]},r.b,E=>[0,g(E[2]),E[2]]);for(const[E,N]of[[0,-1],[p.length-1,1]]){const O=p[E],z=O[0][2],H=g(z);for(let W=0;W<O.length;W++){const I=O[W],C=O[(W+1)%O.length];for(const T of N>0?[[0,H,z],I,C]:[[0,H,z],C,I])r.b.pos.push(T[0],T[1],T[2]),r.b.nor.push(0,0,N),r.b.col.push(1,1,1),r.b.mat.push(...m.paint)}}const v=f?t.nC+1:r.lod?t.nC:1,_=4+v+5,b=f?Cn(t.cz.flatMap((E,N)=>N&&E-t.cz[N-1]>.3?An(t.cz[N-1],E,.3):[E])):t.cz,y=t.bow,S=b.map(E=>u(e.cabRing(E,v),E,!1)).map(E=>y?E.map(N=>{const O=e.cabDims(N[2]),z=Math.max(0,1-(N[0]/Math.max(.2,O.wr-O.rc*.5))**2),H=Math.min(1,Math.max(0,(N[2]-y[1])/.35)),W=Math.min(1,Math.max(0,(y[3]-N[2])/.2));return[N[0],N[1],N[2]+y[0]*z*H-y[2]*z*W]}):E),M=n.SH[0][1],w=E=>[0,M,E[2]*.8],P=(E,N,O,z)=>{const H=N<_?N:2*_-1-N,W=(b[E]+b[E+1])/2;return H<4?t.side(H,W,z,O):H<=4+v?t.corner??Me():t.top(H,W,z,O)};oe(S,!1,f?$n(P,!1):P,r.b,w),f&&oe(S,!1,$n(P,!0),r.g,w)}function tn(r,t,e,n,i=[],a=.6,s="truck"){ra(r,t,e,n,s,a,i),r.liners(t,Math.max(.2,t.r-.12),t.x-.05)}const aa=(r,t)=>({...r.done(),dim:t}),Wi=r=>r.lod>0&&!(ei.on&&r.lod<2);function sa(r,t,e,n,i=.12,a=.2,s=Y){if(r.lod!==0)for(const o of[-1,1])r.add(et([o*(t-.14),e+a*.45,n-.04],[o*t,e+a*.45,n],.014,.014,Y,m.trim,5),et([o*(t-.14),e-a*.45,n-.04],[o*t,e-a*.45,n],.014,.014,Y,m.trim,5),R(i*2,a*1.5,.1,.04,o*(t+i*.4),e,n,s,s===st?m.paint:m.gloss,0,r.near?2:1),J(new ae(i*1.6,a*1.2).rotateY(Math.PI).translate(o*(t+i*.4),e,n-.052),k(.55,.6,.66),m.chrome))}const Se=(r,t,e,n,i=k(.035,.05,.075),a=m.cloth)=>[J(new lt(n,.1,.42).translate(r,t-.05,e),i,a),J(new lt(n,.66,.08).rotateX(-.14).translate(r,t+.3,e-.24),i,a)],be=(r,t,e,n,i=!1)=>Vi(r,t,e,n).map(a=>{if(i){const s=a.attributes.aMat;for(let o=0;o<s.count;o++)s.setZ(o,m.inner[2])}return a});function ai(r,t,e,n,i=.13){for(const a of[-1,1])r.add(R(.36,i,.05,.02,a*t,e,n,Y,m.gloss),J(new lt(.14,i*.7,.03).translate(a*(t+.09),e,n-.02),It,m.tail),J(new lt(.08,i*.7,.03).translate(a*(t-.03),e,n-.02),Wt,m.blink),J(new lt(.06,i*.7,.03).translate(a*(t-.115),e,n-.02),k(.5,.5,.52),m.rev));r.plate(-1,e,.52,.112,n-.015)}function Fi(r,t,e,n){const i=r.S.L;let a=-i+.004,s=-i+.6;for(let c=0;c<18;c++){const h=(a+s)/2;r.roofY(h,t)<e?a=h:s=h}const o=r.cabDims(a),l=Math.max(0,1-(t/Math.max(.2,o.wr-o.rc*.5))**2);return a-n*l}function oa(r,t,e,n,i,a=0){if(!r.lod){for(const c of i)r.add(J(new ae(t,e).rotateY(Math.PI).translate(c,n+e/2,Fi(r.B,c,n+e/2,a)-.03),Q,m.gloss));return}const s=r.near?10:5,o=r.near?5:3,l=(c,h,d,f,u,p,g)=>{const v=[];for(let _=0;_<=s;_++){const b=[];for(let y=0;y<=o;y++){const S=G(c,h,_/s),M=G(d,f,y/o);b.push([S,M,Fi(r.B,S,M,a)-u])}v.push(b)}oe(v,!1,Ni(p,g),r.b,_=>[_[0],_[1],0])};for(const c of i)l(c-t/2-.045,c+t/2+.045,n-.045,n+e+.045,.008,Q,m.gloss),l(c-t/2,c+t/2,n,n+e,.014,k(.02,.024,.028),[.05,.4,0,0])}function qi(r,t,e,n,i,a=0){const s=Rn({g:[t,e],top:[[0,i],[1,i+a]],bot:[[0,n],[1,n+a*.7]]});if(!r.lod){r.band(1,s,Rt,m.head,.01,3,1);return}if(r.band(1,s,k(.02,.021,.024),m.lens,.006,10,3),r.near){const o=(i-n)*.36;for(const l of[.24,.52]){const c=s(l,.55);r.disc(1,c[0],c[1],o*1.2,ut,m.chrome,.009,.002,o*.9),r.disc(1,c[0],c[1],o,Rt,m.head,.012,.012)}}else r.band(1,Mt(s,.1,.66,.25,.85),Rt,m.head,.012,4,1);r.band(1,Mt(s,.05,.92,.05,.16),Rt,m.drl,.013,8,1),r.band(1,Mt(s,.72,.93,.26,.85),Wt,m.blink,.012,3,1)}const zl=(r,t,e,n)=>Le({L:r,SH:[[-r,1.14],[.6,1.14],[r-1.4,1.1],[r-.75,1.01],[r-.25,.91],[r,.84]],FLOOR:[[-r,.42],[-r+.3,.3],[r-.4,.28],[r,.36]],PLAN:[[-r,t-.02],[-r+.6,t],[r-1.2,t],[r-.5,t-.015],[r,t-.05]],CROWN:[[-r,.01],[r-1.8,.02],[r-1.1,.05],[r-.5,.07],[r,.03]],endF:{rs:.2,yn:.56,rp:.5,pmin:.68,ms:2.9,mp:2.6},endR:{rs:.06,yn:.78,rp:.13,pmin:.94,ms:2.6,mp:2.4},RAIL:[[-r+.03,1.15],[-r+.09,e-.32],[-r+.18,e-.18],[r-1.95,e-.15],[r-1.6,e-.27],[r-.7,1.02]],TOPC:[[-r+.01,1.16],[-r+.08,e-.24],[-r+.2,e-.04],[r-2.1,e],[r-1.7,e-.1],[r-.52,1.035]],bulge:.02,lean:.1,rc:.09,bow:.02,gfr:[0,.05,.5,.92,1],zq:[0,6],inR:.03,inS:.012,rsx:.022,rsy:.03,crease:[[.7,.01,.16],[.25,.012,.2]],fender:{z:n.z,r:n.r,arch:n.arch,f:.014}});function Ul(r,t,e){const n=t.S.L;if(qi(r,.46,.98,.7,.85,.07),r.arch(e,.02,.006,st,m.paint,.34),r.lod){if(r.band(1,(a,s)=>[G(0,.42+.03*s,a),G(.6,.79,s)],Q,m.dark,.006,8,2),r.near){for(let a=0;a<5;a++)r.band(1,pt(0,.42,.615+a*.036,.63+a*.036),Pe,m.gloss,.013,6,1);r.disc(1,0,.7,.05,ut,m.chrome,.02,.006)}r.band(1,(a,s)=>[G(0,.66-.05*s,a),G(.34,.47,s)],Q,m.dark,.006,8,2),r.band(-1,pt(0,1.18,.42,.57),Y,m.trimCut,.02,10,2)}r.plate(1,.54),r.plate(-1,.72);const i=Rn({g:[.84,.98],top:[[0,1.16],[1,1.16]],bot:[[0,.72],[1,.72]]});if(r.lod?(r.band(-1,i,ni,m.lens,.007,3,4),r.band(-1,Mt(i,.1,.9,.62,.95),It,m.tail,.012,2,2),r.band(-1,Mt(i,.1,.9,.36,.56),Wt,m.blink,.012,2,1),r.band(-1,Mt(i,.1,.9,.08,.3),k(.5,.5,.52),m.rev,.012,2,1)):r.band(-1,i,It,m.tail,.01,2,1),r.near){r.band(-1,pt(0,.007,.6,1.12),Q,m.dark,.0035,1,3),r.side((s,o)=>[G(-n+.2,n-.85,s),.6+o*.05],Y,m.trimCut,.012,20,1),r.side((s,o)=>[G(-n+.3,n-2.1,s),1.02+o*.018],Q,m.dark,.003,12,1);const a=n-.52;r.top((s,o)=>[G(0,.78,s),a+.12*(1-s*s)+o*.08],Y,m.trim,.005,10,1);for(const[s,o]of[[.62,0],[-.1,-.72]])r.add(R(Math.abs(o-s),.014,.016,.004,(s+o)/2,t.topY(a,0)+.05,a+.07,Q,m.trim))}}function fn(r,t){const e={mini:2.95,dolmus:2.7,okul:2.95,kargo:2.8,amb:2.8}[r],n={mini:2.62,dolmus:2.3,okul:2.62,kargo:2.5,amb:2.6}[r],i=r==="dolmus"?.98:1.01,a=e,s=a-.98,o=-a+(r==="mini"||r==="okul"?1.25:1.12),l=Ke([s,o],.355,.435,.6,a,i,i-.14),c=zl(a,i,n,l),h=new we(c,t),d=h.near,f=r==="mini"||r==="dolmus"||r==="okul",u=a-2.08,p=[[u,u+.1]];if(f)for(let v=u-1.02;v>-a+.5;v-=1.02)p.push([v,v+.07]);const g=Cn([...c.S.TOPC.map(v=>v[0]),...c.S.RAIL.map(v=>v[0]),...p.flat(),-a+.14,-a+.3,a-1.5,a-1.2,a-.85,...An(-a+.3,u,.6),...An(u+.1,a-.6,.28)]);if(Gi(h,{nL:[1,1,d?7:4,2,2],nm:16,ne:4,nC:2,cz:g,open:[f?-a+.25:u-.1,a-.85],bow:[.12,a-1.68,0,0],side:(v,_)=>{const b=c.cabDims(_);return b.yr-b.yb<.13||_<(f?-a+.28:u)||_>a-.84||v===3?Me():v===0||p.some(([y,S])=>_>y&&_<S)?[Q,m.gloss]:[Qt,r==="okul"?m.tint:m.glass]},top:(v,_,b)=>_>a-1.76&&b<n-.06?[Qt,m.glass]:Me()}),r!=="kargo"&&oa(h,f?1.42:.62,.56,1.36,f?[0]:[-.4,.4]),Ul(h,c,l),tn(h,l,i-.14,.225,[],.64,r==="kargo"?"steel":"cap"),h.mirror(a-1.18,1.3,i+.13,1.35,Y,1.5),d&&(h.seam(a-.98,.42,a-1.02,1.04),h.seam(u+.05,.42,u+.05,1.07),h.handle(u+.22,1,Y),r!=="amb"&&(h.seam(u-1.2,.42,u-1.2,1.07),h.handle(u-.14,1,Y))),r==="mini"||r==="dolmus"){const v=n-.42,_=a-1.52;if(h.decal([[-.46,v-.06,_],[.46,v-.06,_],[.46,v+.06,_-.02],[-.46,v+.06,_-.02]],[0,.2,1],"dolm",m.litDecal),r==="dolmus"&&t){h.add(R(.62,.15,.2,.04,0,n+.05,.35,Q,m.gloss));for(const b of[1,-1])h.decal(b>0?[[-.28,n,.455],[.28,n,.455],[.28,n+.1,.455],[-.28,n+.1,.455]]:[[.28,n,.245],[-.28,n,.245],[-.28,n+.1,.245],[.28,n+.1,.245]],[0,0,b],"dolm",m.litDecal);h.side((b,y)=>[G(-a+.2,a-1.1,b),.9+y*.05],Q,m.gloss,.005,10,1)}else t&&h.side((b,y)=>[G(-a+.15,a-1.1,b),.86+y*.12],wn,m.gloss,.005,10,1)}if(r==="okul"){h.side((_,b)=>[G(-a+.15,a-.7,_),.8+b*.1],xn,m.gloss,.005,12,1);const v=n-.13;h.decal([[.3,v-.42,-a-.01],[-.3,v-.42,-a-.01],[-.3,v-.27,-a+0],[.3,v-.27,-a+0]],[0,0,-1],"okul"),h.decal([[-.34,.95,a-.33],[.34,.95,a-.33],[.34,1,a-.5],[-.34,1,a-.5]],[0,1,.4],"okul")}if(r==="kargo"){for(const v of[1,-1])h.text(v,-1,1.55,2,.42,"kargo",.012);h.side((v,_)=>[G(-a+.15,a-1,v),.76+_*.09],xn,m.gloss,.005,12,1),d&&h.band(-1,pt(0,.006,1.1,n-.3),Q,m.dark,.0035,1,4)}if(r==="amb"){h.wall((v,_)=>[G(-a+.12,a-.62,v),.86+_*.2],Pr,m.gloss,.006,16,1),h.band(-1,pt(0,.84,.86,1.04),Pr,m.gloss,.008,4,1);for(const v of[1,-1])h.text(v,-1,1.96,1.7,.36,"ambulans",.012),h.text(v,-1.95,1.5,.7,.3,"112",.012);h.wall((v,_)=>[G(-.35,.4,v),1.34+_*.42],Q,m.tint,.006,3,2),h.add(R(1.5,.1,.36,.04,0,n+.03,a-2.12,Q,m.gloss));for(const v of[-1,1])h.add(R(.62,.13,.3,.05,v*.42,n+.12,a-2.12,Ye,m.blue),R(.05,.08,.12,.02,v*.3,.68,a-.02,Ye,(v>0,m.blue))),t&&h.add(R(.05,.09,.2,.02,v*(i-.05),n-.2,-a+.5,Ye,m.blue))}if(Wi(h)){h.add(J(new lt(i*1.74,.03,a*1.75).translate(0,.52,-.1),Xe,m.cloth),R(i*1.7,.22,.46,.06,0,1.06,a-1.02,Y,m.soft),...ii(.44,1.12,a-1.38,.55,.2,d));const v=a-1.72;if(h.add(...Se(.44,.84,v,.52),...Se(-.44,.84,v,.52),...be(r==="amb"||r==="kargo"?"truck":"d3",.44,.84,v)),f){let _=0;for(let b=v-.95;b>-a+.45;b-=.84)for(const y of[-.5,.5])h.add(...Se(y,.84,b,.8)),(_*7+(y>0?2:0))%5<3&&h.add(...be("b"+(1+(_*3+(y>0?1:0))%6),y+(_%2?.16:-.12),.84,b)),_++}else h.add(J(new ae(i*1.7,1.2).translate(0,1.5,u),Pe,m.soft))}return aa(h,l)}function en(r,t){const{L:e,hw:n,roof:i,belt:a}=r,s=Ke(r.axles,r.r,r.r+.115,n-.48,e,n,n-.19),o=.33,l=i-.06,c=t===2,h=r.tint?m.tint:m.busglass,d=.62,f=r.flatF?.02:.42,u=Le({L:e,SH:[[-e,a],[e,a]],FLOOR:[[-e,r.flatR?o:.46],[-e+.4,o+.01],[e-.4,o],[e,r.flatF?o:.4]],PLAN:[[-e,n-(r.flatR?0:.03)],[-e+.5,n],[e-.6,n],[e,n-(r.flatF?0:.03)]],CROWN:[[-e,.01],[e,.01]],endF:r.flatF?{rs:.01,yn:.72,rp:.01,pmin:.99,ms:3,mp:3}:{rs:.14,yn:.72,rp:.36,pmin:.88,ms:2.6,mp:2.4},endR:r.flatR?{rs:.01,yn:.72,rp:.01,pmin:.99,ms:3,mp:3}:{rs:.08,yn:.72,rp:.22,pmin:.93,ms:2.6,mp:2.4},RAIL:[[-e+.02,a+.01],[-e+(r.flatR?.025:.07),l-.5],[-e+(r.flatR?.03:.24),l-.12],[e-f-.1,l-.1],[e-f*.6,l-.46],[e-(r.flatF?.015:.06),a+.01]],TOPC:[[-e+.005,a+.02],[-e+(r.flatR?.012:.05),l-.4],[-e+(r.flatR?.02:.27),i-.02],[e-f-.24,i],[e-f*.72,i-.2],[e-f*.36,i-.64],[e-(r.flatF?.005:.02),a+.02]],bulge:.008,lean:.025,rc:.15,bow:.01,gfr:[0,.02,.42,r.coach?.86:.82,1],zq:[0,24],inR:.02,inS:.008,rsx:.016,rsy:.02,fender:{z:s.z,r:s.r,arch:s.arch,f:.008}}),p=new we(u,t),g=[];for(let M=-e+(r.flatR?.3:1.05);M<e-1.2;M+=r.pil)g.push([M,M+(r.tint?.035:.075)]);const v=r.doors.flatMap(M=>[M-d,M+d]),_=M=>r.doors.some(w=>Math.abs(M-w)<d),b=-e+(r.flatR?.1:.55),y=e-(r.flatF?.1:.3),S=Cn([...u.S.TOPC.map(M=>M[0]),...u.S.RAIL.map(M=>M[0]),...t?g.flat():[],...v,b,y,-e+.17,e-.09,e-.8]);if(Gi(p,{nL:[1,1,c?6:3,1,1],nm:22,ne:3,nC:3,cz:S,open:[-e+.3,e-.3],corner:[r.corner,r.corner===st?m.paint:m.gloss],zx:v,bow:r.flatF?void 0:[.13,e-.5,.03,-e+.3],low:t?(M,w,P,E)=>E<0&&_(w)&&P>o+.03?null:void 0:void 0,side:(M,w,P,E)=>t&&E<0&&_(w)&&M<3?null:w<b||w>y?w>0&&!r.flatF?[Q,m.gloss]:Me():M===3?r.tint?[Q,m.gloss]:Me():M===0||t>0&&g.some(([N,O])=>w>N&&w<O)?[Q,m.gloss]:[Qt,h],top:(M,w,P)=>r.flatF&&w>e-.03?null:w>e-.3&&P<i-.34&&!r.flatF?[Qt,m.glass]:w>e-.6&&!r.flatF?[Q,m.gloss]:r.flatR&&w<-e+.03?null:w<-e+.07?Me():[r.corner,r.corner===st?m.paint:m.gloss]}),r.flatR||oa(p,n*1.5,r.coach?.85:.68,a+(r.coach?.55:.5),[0],.03),tn(p,s,n-.19,.28,r.twin),p.arch(s,.03,.006,Y,m.trim,o+.06),!r.flatF){if(t&&(p.band(1,pt(0,1.24,a-.2,a+.02),Q,m.gloss,.006,10,1),p.band(1,pt(0,1.32,.4,.56),Y,m.trim,.014,10,2),c)){p.band(1,pt(0,.5,.58,.74),Q,m.dark,.006,5,2);for(let M=0;M<4;M++)p.band(1,pt(0,.49,.595+M*.036,.61+M*.036),Pe,m.gloss,.013,4,1);p.disc(1,0,a-.09,.06,ut,m.chrome,.016,.006)}qi(p,.66,1.18,.64,.82,.05),p.plate(1,.48,.52,.112,e+.03),sa(p,n+.2,r.coach?i-.95:i-.8,e+.12,.11,.28);for(const M of[-1,1])t&&p.add(et([M*(n-.12),i-.3,e-.42],[M*(n+.2),(r.coach?i-.95:i-.8)+.2,e+.1],.028,.022,Y,m.trim,6));if(c)for(const[M,w]of[[.98,.06],[-.06,-.98]])p.add(et([w*.2,a+.02,e+.1],[(M+w)/2,a+.36,e+.07],.012,.01,Q,m.trim,5),R(.9,.018,.02,.005,(M+w)/2,a+.3,e+.085,Q,m.trim));if(!r.coach){const M=r.signY??i-.26,w=e-.17,P=.125;p.add(R(2,P*2+.07,.22,.03,0,M-.05,w-.1,Q,m.gloss,-.5));const E=(N,O)=>[N,M+O*P*.88+.014,w-O*P*.48+.014];p.decal([E(-.92,-1),E(.92,-1),E(.92,1),E(-.92,1)],[0,.5,.86],r.sign??"sign",m.litDecal)}}if(!r.flatR){if(t){if(p.band(-1,pt(0,.86,.72,a+.1),Q,m.dark,.006,5,2),c)for(let w=0;w<6;w++)p.band(-1,pt(0,.84,.75+w*.066,.775+w*.066),Ze,m.trim,.012,4,1);p.band(-1,pt(0,1.3,.42,.56),Y,m.trim,.014,8,1)}const M=Rn({g:[1,1.17],top:[[0,a+.12],[1,a+.12]],bot:[[0,.62],[1,.62]]});if(t?(p.band(-1,M,ni,m.lens,.008,2,3),p.band(-1,Mt(M,.1,.9,.66,.96),It,m.tail,.013,2,2),p.band(-1,Mt(M,.1,.9,.36,.6),Wt,m.blink,.013,2,1),p.band(-1,Mt(M,.1,.9,.06,.3),k(.5,.5,.52),m.rev,.013,2,1)):p.band(-1,M,It,m.tail,.01,1,1),p.plate(-1,.63),t&&!r.coach){const w=a+1,P=Fi(u,0,w+.07,.03)-.024;p.decal([[.5,w,P],[-.5,w,P],[-.5,w+.126,P+.004],[.5,w+.126,P+.004]],[0,0,-1],r.sign??"sign",m.litDecal)}}if(t)for(const M of r.doors){p.add(R(.05,.06,d*2+.06,.012,-n+.01,a+(u.cabDims(M).yr-a)*(r.coach?.8:.78),M,Q,m.gloss));const w=a+(u.cabDims(M).yr-a)*.8,P=w-o-.05,E=o+.03+P/2;for(const N of[1,-1]){const O=I=>[I[0],I[1],I[2],N>0?Ri.doorF:Ri.doorR],z=M+N*d/2,H=d-.02,W=-n-.004;p.add(J(new lt(.03,P,H).translate(W+.02,E,z),Q,O(m.gloss)),J(new lt(.012,P*.86,H-.1).translate(W+.002,E+.03,z),k(.05,.06,.07),O([.05,.4,r.tint?0:m.inner[2],0]))),c&&p.add(J(new Dt(.014,.014,.7,6).translate(W-.02,1.25,M+N*.06),xn,O(m.gloss)))}}if(c){for(const[M,w]of[[-e+.9,-e+1.6],[e-3.6,e-2.4]])M>-e+.4&&!r.flatF&&p.side((P,E)=>[G(M,w,P),o+.12+E*.008],Q,m.dark,.003,6,1);for(let M=-e+1.2;M<e-1;M+=r.coach?1.25:1.6)s.z.some(w=>Math.abs(M-w)<s.arch+.1)||p.seam(M,o+.14,M,a-.06,.012)}if(r.ad&&t)for(const M of[1,-1]){const w=M>0?-.1:r.doors.length>1?(r.doors[1]+s.z[1])/2+.05:0,P=M>0?3.4:1.7;p.text(M,w,(o+a)/2+.1,P,P/6.2,r.ad,.012)}for(const[M,w,P,E]of r.ac??[])p.add(R(P,E,w,.07,0,i+E/2-.05,M,ri,m.trim,0,c?2:1),...c?[R(P*.7,.02,w*.7,.005,0,i+E-.045,M,Ze,m.trim)]:[]);if(Wi(p)){const M=r.coach?1:.42,w=r.coach?k(.12,.02,.03):k(.03,.09,.2),P=m.inner;p.add(J(new lt(n*1.88,.03,e*1.93).translate(0,M,0),k(.05,.05,.055),P),J(new lt(.5,.02,e*1.7).translate(0,i-.17,0),k(.75,.72,.62),P)),r.flatF||(p.add(R(n*1.7,.34,.5,.08,0,a-.02,e-.48,Y,m.soft),...ii(.68,a+.12,e-.86,.95,.24,c),...Se(.68,a-.06,e-1.2,.55),...be("busd",.68,a-.06,e-1.2,!0)),r.coach||p.add(J(new lt(1.1,1,.03).translate(.62,a+.3,e-1.62),k(.1,.1,.11),P)));let E=0;const N=e-(r.flatF?.7:2.2),O=M+.5;for(let z=0;z<r.rows;z++){const H=N-z*.88;if(H<-e+.6)break;for(const W of[-n*.56,n*.56]){if(W<0&&r.doors.some(C=>Math.abs(H-C)<.95))continue;p.add(...Se(W,O,H,.86,w,P));const I=(E*7+3)%5;I<3&&p.add(...be("b"+(1+(E*5+2)%6),W+(I-1)*.2,O,H,!0)),E++}}if(!r.coach)for(let z=e-2;z>-e+.8;z-=1.55)p.add(et([-.3,M,z],[-.3,i-.2,z],.018,.018,xn,P,5));if(!r.coach&&c)for(const z of[-.42,.42])p.add(et([z,i-.38,e-1.8],[z,i-.38,-e+.6],.016,.016,xn,P,5))}return aa(p,s)}const Ol=r=>en({L:5.95,hw:1.275,roof:3.02,belt:1.02,axles:[3.2,-2.75],r:.475,twin:[1],doors:[4.95,.25],pil:1.42,corner:ri,ad:"ad1",ac:[[1.6,2.5,1.9,.24],[-3.4,1.7,1.7,.2]],rows:11},r);function Fl(r){const t=en({L:5.15,hw:1.275,roof:3.04,belt:1.02,axles:[2.4,-3.35],r:.475,twin:[1],doors:[4.15,-.55],pil:1.42,corner:ri,ad:"ad2",flatR:!0,ac:[[1,2.5,1.9,.24]],rows:9},r);return la(t,r,-5.15,-1)}function kl(r){const t=en({L:3.25,hw:1.275,roof:3.04,belt:1.02,axles:[-.95],r:.475,twin:[0],doors:[1.55],pil:1.42,corner:ri,flatF:!0,ac:[[-.6,2.2,1.8,.22]],rows:6},r);return la(t,r,3.25,1)}const wi=.55;function la(r,t,e,n){const i=[r.body],a=k(.05,.052,.056),s=t===2?5:t?3:1;for(let o=0;o<s;o++){const l=(wi-.05)/s;i.push(R(2.5-o%2*.1,2.46,l*.98,.1,0,1.7,e+n*(l*(o+.5)),a,m.trim))}if(n<0){const o=new Dt(1.19,1.19,2.44,t===2?28:14,1).translate(0,1.7,e-wi);if(i.push(J(o,k(.04,.042,.046),m.trim)),t===2)for(let l=0;l<14;l++){const c=l/14*6.283;i.push(J(new lt(.05,2.42,.05).translate(Math.cos(c)*1.19,1.7,e-wi+Math.sin(c)*1.19),a,m.trim))}}return{body:En(i),glass:r.glass,dim:r.dim}}const En=r=>bn(r),Bl=r=>en({L:4.2,hw:1.15,roof:2.86,belt:1.05,axles:[2.35,-1.95],r:.42,twin:[1],doors:[3.25,-.3],pil:1.3,corner:st,ac:[[.4,1.6,1.5,.2]],rows:7},r);function Hl(r){const t=en({L:6.15,hw:1.275,roof:3.56,belt:1.5,axles:[3.55,-2.5,-3.75],r:.5,twin:[1],doors:[5.1],pil:1.7,corner:st,tint:!0,coach:!0,ac:[[-1.2,2,1.7,.18]],rows:12},r),e=new we(Le(Yi),r);if(r)for(const i of[1,-1]){e.text(i,-.4,1.1,2.7,.66,"turizm",0,m.decal,1.293);for(let a=0;a<3;a++){const s=3-a*.34;e.b.pos.push(...[[1.29,.45,s],[1.29,.45,s-.2],[1.29,1.46,s-.75],[1.29,.45,s],[1.29,1.46,s-.75],[1.29,1.46,s-.55]].flatMap(([o,l,c])=>[i*(o+.002),l,c]));for(let o=0;o<6;o++){const l=[Il,k(.02,.24,.42),k(.55,.04,.03)][a];e.b.nor.push(i,0,0),e.b.col.push(l.r,l.g,l.b),e.b.mat.push(...m.gloss.slice(0,3),1)}}}const n=e.done();return{body:r?En([t.body,n.body]):t.body,glass:t.glass,dim:t.dim}}const Yi={L:1,SH:[[-1,1],[1,1]],FLOOR:[[-1,.3],[1,.3]],PLAN:[[-1,1],[1,1]],CROWN:[[-1,0],[1,0]],endF:{rs:.1,yn:.6,rp:.1,pmin:.9,ms:3,mp:3},endR:{rs:.1,yn:.6,rp:.1,pmin:.9,ms:3,mp:3},RAIL:[[-1,1],[1,1]],TOPC:[[-1,1],[1,1]],bulge:0,lean:0,rc:.05,bow:0,gfr:[0,.1,.5,.9,1],zq:[0,9],inR:0,inS:0,rsx:.02,rsy:.02};function Vl(r){const n=en({L:5.7,hw:1.27,roof:2.62,belt:1.08,axles:[3.15,-2.55],r:.475,twin:[1],doors:[4.75],pil:1.5,corner:st,ac:[],rows:9,sign:"tour",signY:2.44},r),i=[],a=r===2,s=2.5;for(const h of[-1,1])i.push(R(.07,.95,5.7*2-.7,.03,h*(1.27-.05),s+.42,-.1,st,m.paint,0,a?2:1)),r&&i.push(R(.09,.05,5.7*2-.7,.02,h*(1.27-.05),s+.92,-.1,at,m.steel),R(.012,.26,5.7*2-1.2,.004,h*(1.27-.012),s+.66,-.1,k(.6,.42,.02),m.gloss));i.push(R(1.27*2-.1,.95,.07,.03,0,s+.42,-5.7+.27,st,m.paint),R(1.27*2-.1,.72,.07,.03,0,s+.3,5.7-.46,st,m.paint),J(new lt(1.27*1.9,.03,5.7*1.86).translate(0,s+.13,0),Xe,m.cloth));const o=[J(new lt(1.27*1.86,.62,.02).rotateX(-.24).translate(0,s+.92,5.7-.52),Qt,m.glass)];if(r&&i.push(R(1.27*1.9,.04,.05,.015,0,s+1.23,5.7-.6,at,m.steel),R(.95,1,1.5,.08,.62,s+.62,2.7,st,m.paint)),r){let h=0;for(let d=3.9;d>-5.7+.9;d-=.86)for(const f of[-.66,.66])f>0&&d>1.7&&d<3.7||(i.push(...Se(f,s+.56,d,.88,k(.02,.12,.25))),!(ei.on&&!a)&&(h*11+4)%5<3&&i.push(...be("b"+(1+h*5%6),f+(h%2?.2:-.18),s+.56,d)),h++)}const l=new we(Le(Yi),r);for(const h of[1,-1])r&&l.text(h,-.3,s+.28,3.9,.73,"tour",0,m.decal,1.27-.008);const c=l.done();return{body:En([n.body,...i,...a?[]:o,...r?[c.body]:[]]),glass:n.glass?En([n.glass,...o]):null,dim:n.dim}}function si(r,t,e,n,i,a,s){const o=t/2,l=Le({L:o,SH:[[-o,n],[o-.35,n-.02],[o,n-.07]],FLOOR:[[-o,a+.06],[o-.2,a],[o,a+.05]],PLAN:[[-o,e-.01],[o-.5,e],[o,e-.05]],CROWN:[[-o,.01],[o,.02]],endF:{rs:.12,yn:(n+a)/2,rp:.3,pmin:.88,ms:2.7,mp:2.4},endR:{rs:.05,yn:(n+a)/2,rp:.07,pmin:.97,ms:2.4,mp:2.4},RAIL:[[-o+.02,n+.01],[-o+.06,i-.32],[-o+.16,i-.12],[o-.75,i-.1],[o-.46,i-.26],[o-.12,n-.01]],TOPC:[[-o+.01,n+.02],[-o+.05,i-.22],[-o+.18,i-.01],[o-.85,i],[o-.5,i-.12],[o-.04,n-.03]],bulge:.014,lean:.06,rc:.11,bow:.015,gfr:[0,.05,.5,.9,1],zq:[0,4],inR:.02,inS:.01,rsx:.018,rsy:.025}),c=new we(l,r.lod),h=c.near,d=-o+.42,f=Cn([...l.S.TOPC.map(g=>g[0]),...l.S.RAIL.map(g=>g[0]),d,d-.07,o-.32,o-.2,...An(d,o-.5,.35)]);Gi(c,{nL:[1,1,h?6:3,1,2],nm:8,ne:3,nC:2,cz:f,open:[-o+.1,o-.1],bow:[.09,o-.55,0,0],side:(g,v)=>{const _=l.cabDims(v);return _.yr-_.yb<.16||v<d||v>o-.16||g===3?Me():g===0?[Q,m.gloss]:[Qt,m.glass]},top:(g,v)=>v>o-.51?[Qt,m.glass]:Me()});const u=n-a,p=e*.62;if(c.lod){if(c.band(1,(g,v)=>[G(0,p-.04*(1-v),g),G(a+u*.4,a+u*.76,v)],Q,m.dark,.006,8,2),h){for(let g=0;g<5;g++)c.band(1,pt(0,p-.02,a+u*(.43+g*.066),a+u*(.43+g*.066)+.02),g===2?ut:Pe,g===2?m.chrome:m.gloss,.014,6,1);c.disc(1,0,a+u*.85,.055,ut,m.chrome,.012,.008)}c.band(1,pt(0,e*1.08,a+.02,a+u*.27),Y,m.trim,.02,9,2)}if(qi(c,p+.04,e*1.02,a+u*.34,a+u*.54,.02),c.plate(1,a+u*.14,.52,.112,o+.03),h){c.seam(d-.02,a+.16,d-.02,n-.03),c.seam(o-.28,a+.2,o-.3,n-.05),c.handle(d+.14,n-.14,Y);for(const[g,v]of[[.7,.06],[-.06,-.7]])c.add(R(Math.abs(g-v),.016,.018,.005,(g+v)/2,n+.06,o+.03,Q,m.trim));for(const g of[-1,1])c.add(R(.2,.05,.3,.02,g*(e-.1),a-.12,o-.9,at,m.steel));c.roof((g,v)=>[G(-0,e*.7,g),o-.8+v*.1],Y,m.gloss,.03,6,1)}return s&&c.wall((g,v)=>[G(-o+.08,o-.2,g),G(a+u*.5,a+u*.64,v)],s,m.gloss,.005,5,1),Wi(c)&&c.add(J(new lt(e*1.8,.03,t*.6).translate(0,n-.62,.1),Xe,m.cloth),R(e*1.76,.26,.36,.06,0,n-.08,o-.4,Y,m.soft),...ii(e*.45,n+.02,o-.7,.8,.22,h),...Se(e*.45,n-.32,o-1.08,.5),...Se(-e*.45,n-.32,o-1.08,.5),...be("truck",e*.45,n-.32,o-1.08)),sa(c,e+.14,n+.34,o-.28,.09,.22),c}function oi(r,t,e,n,i){const a=e.done();a.body.translate(0,0,n),a.glass?.translate(0,0,n);const s=new we(Le(Yi),r);i(s);const o=s.done();return{body:En([a.body,o.body]),glass:a.glass,dim:t}}const ca=(r,t,e,n,i)=>{for(const a of[-1,1])r.add(R(.12,.22,n,.02,a*t,e,i,Y,m.trim))};function Lr(r,t){const n=Ke([1.86,-1.62],.375,.455,.55,2.86,1,.82),i=1.815,a=si({lod:t},2.05,.97,1.3,2.2,.42),s=t===2;return oi(t,n,a,i,o=>{tn(o,n,.82,.215,[1],.62,"steel"),ca(o,.38,.64,4.9,-.2),o.add(R(.36,.34,.75,.08,.72,.58,.1,at,m.steel,0,s?2:1),R(.3,.26,.5,.05,-.72,.6,.1,Y,m.trim));const l=-1.05,c=3.5;if(o.add(R(2,.08,c,.02,0,.92,l,Y,m.trim)),t)for(const h of[-1,1])o.add(R(.05,.3,.6,.02,h*.93,.5,-2.4,Y,m.trim),J(new lt(.02,.1,1.5).translate(h*.96,.6,-.35),at,m.steel),J(new lt(.02,.1,1.5).translate(h*.96,.42,-.35),at,m.steel));if(r==="branda"){for(const f of[-1,1])if(o.add(R(.045,.44,c-.04,.015,f*.985,1.17,l,st,m.paint)),t)for(let u=0;u<5;u++)o.add(R(.05,.43,.05,.012,f*1.005,1.17,.56-u*.81,at,m.trim));o.add(R(1.98,.44,.045,.015,0,1.17,-2.79,st,m.paint),R(2,.95,.05,.015,0,1.42,.69,st,m.paint));const h=new Qn;h.moveTo(-.95,0),h.lineTo(-.95,.78),h.quadraticCurveTo(-.93,1.08,-.52,1.14),h.quadraticCurveTo(0,1.2,.52,1.14),h.quadraticCurveTo(.93,1.08,.95,.78),h.lineTo(.95,0),h.closePath();const d=(f,u,p,g)=>o.add(J(new Ln(h,{depth:f,bevelEnabled:t>0,bevelThickness:.02,bevelSize:p,bevelSegments:1,curveSegments:s?6:3}).translate(0,1.24,u),g,m.cloth));if(d(c-.16,-2.72,.02,k(.09,.13,.17)),t)for(let f=0;f<5;f++)d(.03,-2.6+f*.8,.034,k(.06,.09,.13))}else if(o.add(R(2.04,1.98,c,.03,0,1.96,l,wn,m.gloss,0,s?2:1)),t){for(const h of[-1,1])o.add(R(.03,.05,c,.01,h*1.02,2.93,l,at,m.steel),R(.03,.06,c,.01,h*1.02,1,l,at,m.steel)),o.text(h,l,2.05,2.2,1.65,"nakliyat",0,m.decal,1.024);o.add(R(.02,1.86,.02,.004,0,1.96,-2.805,Q,m.dark),...[-.5,.5].map(h=>et([h,1.1,-2.825],[h,2.85,-2.825],.014,.014,at,m.steel,5)),R(1.5,.5,.5,.16,0,2.42,1.45,st,m.paint,.3,2))}ai(o,.72,.76,-2.82),o.add(R(1.9,.1,.08,.02,0,.52,-2.78,Y,m.trim))})}function Gl(r){const e=Ke([2.75,-1.5,-2.75],.51,.61,.75,3.95,1.25,1.02),n=2.82,i=si({lod:r},2.2,1.2,1.66,2.9,.56),a=r===2;return oi(r,e,i,n,s=>{tn(s,e,1.02,.28,[1,2]),ca(s,.42,.86,6.6,-.4),s.add(R(.5,.48,1.1,.1,.95,.8,.75,at,m.steel,0,a?2:1),R(.42,.42,.7,.06,-.98,.82,.8,Y,m.trim));const o=st,l=1.35,c=-3.85,h=1.28,d=(f,u=o,p=m.paint)=>{const g=new Ut,v=[];for(const _ of[[0,1,2],[0,2,3]])for(const b of _)v.push(...f[b]);g.setAttribute("position",new ct(v,3)),g.computeVertexNormals(),s.add(J(g,u,p))};for(const f of[-1,1]){const u=[[f*1.05,h,l],[f*1.05,h,c+.35],[f*1.24,2.42,c+.1],[f*1.24,2.42,l]],p=u.map(g=>[g[0]-f*.05,g[1],g[2]]);if(d(f>0?[u[1],u[0],u[3],u[2]]:u),d(f>0?p:[p[1],p[0],p[3],p[2]],Ze,m.trim),s.add(R(.09,.09,5.1,.02,f*1.235,2.44,-1.25,o,m.paint)),r)for(let g=0;g<6;g++)s.add(et([f*1.08,h,1.1-g*.9],[f*1.27,2.4,1.1-g*.9],.04,.04,o,m.paint,4))}s.add(R(2.2,.12,5,.03,0,h,-1.1,Ze,m.trim),R(2.44,1.3,.08,.02,0,1.95,l,o,m.paint),R(2.4,.08,1.15,.03,0,2.62,1.75,o,m.paint,.08),R(2.3,1.12,.08,.02,0,1.86,c+.22,o,m.paint,-.2));{const f=new ae(2.3,4.9,a?10:4,a?20:6).rotateX(-Math.PI/2),u=f.attributes.position;for(let p=0;p<u.count;p++){const g=u.getX(p),v=u.getZ(p),_=Math.sin(g*5.1+v*3.3)*.06+Math.sin(g*11-v*7)*.035;u.setY(p,2.22+.34*(1-(g/1.15)**2)*(.7+.3*Math.sin(v*2.2))+_)}f.computeVertexNormals(),s.add(J(f.translate(0,0,-1.2),k(.2,.15,.1),m.dark))}if(r)for(const f of[-1,1])for(const u of[-1.5,-2.75])s.add(R(.6,.03,1.12,.012,f*.98,1.1,u,Y,m.trim));ai(s,.95,.82,-3.86),s.add(R(2.3,.14,.12,.03,0,.6,-3.86,at,m.steel))})}function Wl(r){const e=Ke([2.72,-1.75,-2.9],.5,.6,.78,3.85,1.22,1.04),n=2.68,i=si({lod:r},2.25,1.2,1.62,2.86,.5,wn),a=r===2;return oi(r,e,i,n,s=>{tn(s,e,1.04,.28,[1,2]),s.add(R(2.4,1.92,5.2,.06,0,1.92,-1.15,st,m.paint,0,a?2:1),R(.9,.34,7,.04,0,.72,0,Y,m.trim));for(const o of[-1,1])s.add(R(.32,.42,1.5,.04,o*1.04,.78,.55,st,m.paint),R(.3,.5,.35,.04,o*1.05,.72,-3.55,st,m.paint));if(r)for(const o of[-1,1])for(const l of[.5,-1.15,-2.8]){if(s.add(R(.03,1.36,1.5,.01,o*1.2,1.95,l,at,m.rim)),a)for(let c=0;c<12;c++)s.add(J(new lt(.012,.012,1.46).translate(o*1.218,1.34+c*.112,l),Ze,m.trim));s.add(R(.03,.03,.5,.01,o*1.225,1.32,l,Q,m.gloss))}for(const o of[-1,1])s.add(J(new lt(.01,.12,5.1).translate(o*1.206,1.14,-1.15),wn,m.gloss)),r&&s.add(et([o*.3,3.06,-3.7],[o*.3,3.06,2],.035,.035,at,m.rim,6),et([o*1.1,2.9,-3.6],[o*1.1,2.9,1.3],.02,.02,at,m.chrome,5));if(r)for(let o=0;o<14;o++)s.add(et([-.3,3.06,-3.5+o*.41],[.3,3.06,-3.5+o*.41],.018,.018,at,m.rim,5));if(r)for(const o of[1,-1])s.text(o,2.55,1.32,1.1,.27,"itfaiye",0,m.decal,1.226),s.text(o,-1.15,2.76,1.5,.2,"itfaiye",0,m.decal,1.203);if(s.add(J(new Dn(.28,.07,6,14).rotateX(Math.PI/2).translate(-.75,2.95,-2.6),k(.5,.12,.06),m.cloth),R(1.9,.1,.36,.03,0,2.9,2.5,Q,m.gloss),R(.76,.15,.32,.05,-.5,3,2.5,Ye,m.blue),R(.76,.15,.32,.05,.5,3,2.5,k(.3,.02,.02),m.red)),r)for(const o of[-1,1])s.add(R(.12,.07,.03,.015,o*.5,1.12,3.86,Ye,m.blue),R(.14,.12,.1,.03,o*1.05,2.98,-3.62,Ye,m.blue));if(r){if(s.add(R(1.5,1.35,.03,.01,.2,1.98,-3.755,at,m.rim)),a)for(let o=0;o<9;o++)s.add(J(new lt(1.46,.014,.012).translate(.2,1.4+o*.145,-3.774),Ze,m.trim));for(const o of[-1.05,-.72])s.add(et([o,.9,-3.82],[o,2.95,-3.82],.018,.018,at,m.chrome,5));for(let o=0;o<6;o++)s.add(et([-1.05,1.1+o*.32,-3.82],[-.72,1.1+o*.32,-3.82],.015,.015,at,m.chrome,5));s.decal([[1.15,1.06,-3.762],[-1.15,1.06,-3.762],[-1.15,1.22,-3.762],[1.15,1.22,-3.762]],[0,0,-1],"chev")}ai(s,.95,.92,-3.8),s.add(R(2.3,.16,.12,.03,0,.62,-3.78,at,m.rim))})}function ql(r){const e=Ke([2.55,-1.55,-2.7],.5,.6,.78,3.9,1.2,1.02),n=2.62,i=si({lod:r},1.95,1.18,1.58,2.7,.5),a=k(.75,.2,.02),s=k(.12,.13,.14),o=r===2;return oi(r,e,i,n,l=>{if(tn(l,e,1.02,.28,[1,2]),l.add(R(2.36,2,4.45,.16,0,2.02,-.75,k(.045,.17,.1),m.gloss,0,o?3:1),R(.9,.34,6.6,.04,0,.74,0,Y,m.trim)),r)for(const c of[-1,1]){l.add(J(new lt(.012,.2,4.2).translate(c*1.184,1.42,-.75),wn,m.gloss));for(const h of[0,1,3,4,5])l.add(R(.05,1.7,.07,.02,c*1.19,2.05,1.2-h*.78,k(.04,.15,.09),m.trim));l.text(c,-.36,2.2,1.36,.68,"belediye",0,[.4,0,5,0],1.187)}if(l.add(R(2.34,1.75,1.15,.12,0,1.85,-3.3,s,m.gloss,-.26,o?2:1),R(2.3,.62,.62,.08,0,1.05,-3.5,s,m.trim),R(2,.7,.05,.02,0,1.45,-3.86,Q,m.dark,-.1)),r){for(const c of[-1,1])l.add(et([c*1.12,2.7,-2.9],[c*1.12,1.2,-3.6],.05,.035,at,m.chrome,7),et([c*1.05,1,-3.92],[c*1.05,2.1,-3.92],.018,.018,a,m.gloss,5));l.decal([[1.1,.74,-3.87],[-1.1,.74,-3.87],[-1.1,.88,-3.87],[1.1,.88,-3.87]],[0,0,-1],"chev"),l.add(...be("crew1",.72,.54,-3.95),...be("crew2",-.72,.54,-3.95))}l.add(R(2.3,.06,.5,.015,0,.5,-3.95,at,m.trim),R(.2,.05,.2,.02,0,2.7,2.4,Q,m.gloss),zi(.085,.1,.085,0,2.79,2.4,Wt,m.amber,8)),r&&l.add(zi(.07,.08,.07,.9,3,-3.3,Wt,m.amber,8)),ai(l,.92,.62,-3.84)})}const Yl=k(.72,.71,.67),Ct=k(.05,.052,.056),Ai=k(.22,.225,.235);function gt(r,t,e,n,i,a,s,o,l,c=.7,h=0,d=0){const f=new je(1,l,Math.max(6,l-4)),u=f.attributes.position,p=g=>Math.sign(g)*Math.pow(Math.abs(g),c);for(let g=0;g<u.count;g++){const v=p(u.getX(g)),_=p(u.getY(g)),b=p(u.getZ(g)),y=1-d*(.5-b*.5);u.setXYZ(g,v*r*y,_*t*(1-d*.4*(.5-b*.5)),b*e)}return f.computeVertexNormals(),h&&f.rotateX(h),J(f.translate(n,i,a),s,o)}function Dr(r,t,e,n,i,a,s,o,l){const c=new Dt(1,1,1,l,4,!0,0,1),h=c.attributes.position;for(let d=0;d<h.count;d++){const f=(i+(a-i)*Math.atan2(h.getX(d),h.getZ(d)))*Math.PI/180,u=h.getY(d)*2,p=e-.03*u*u*Math.abs(u)-(Math.abs(u)>.9?.012:0);h.setXYZ(d,u*n*.5,t+Math.sin(f)*p,r+Math.cos(f)*p)}{const d=c.index;for(let f=0;f<d.count;f+=3){const u=d.getX(f);d.setX(f,d.getX(f+1)),d.setX(f+1,u)}}return c.computeVertexNormals(),J(c,s,o)}function Xl(r,t){const e=t===2,n=e?18:t?10:7,i=[],a=r!=="sokak"&&r!=="tur",s={kurye:.245,maxi:.27,klasik:.225,sokak:.305,tur:.315}[r],o={kurye:[.67,-.6],maxi:[.72,-.62],klasik:[.63,-.58],sokak:[.72,-.68],tur:[.78,-.72]}[r],l=a?.115:.15,c=o[0]+s+.02,h={z:o,r:s,arch:.01,x:9,pivot:0,hl:c,hw:.36},d=r==="klasik"?"steel":r==="tur"?"wire":"moto",f=(...I)=>i.push(...I),u=m.gloss,p=e?8:5;o.forEach((I,C)=>{const T=C&&!a?l*1.25:l;for(const x of[1,-1])f(vn(Oi(d,s,T,x,t===2?2:1,.7).translate(0,s,I),C));if(e)for(const x of C?[1]:a?[1]:[1,-1])f(vn(J(new ti(s*.3,s*.56,22).rotateY(Math.PI/2*x).translate(x*(T/2+.012),s,I),at,m.steel),C)),f(R(.035,.09,.06,.012,x*(T/2+.02),s+s*.42,I-.06,C?Ct:k(.5,.25,.02),u))});const g=.33,v=a?1:1.02,_=.36,b=o[0],y=Math.atan2(b-_-.02,v-.12-s),S=(I,C=.021)=>f(et([I*.075,s,b],[I*.075,v-.06,_+.05],C,C,a?Ct:ut,a?u:m.chrome,p),et([I*.075,s-.02,b],[I*.075,s+.26,b-.26*Math.tan(y)],C*1.5,C*1.4,Ct,u,p));for(const I of[1,-1])t&&S(I);(()=>{f(et([-g+.08,v,_-.01],[g-.08,v,_-.01],.013,.013,Ct,u,p));for(const I of[-1,1])f(et([I*(g-.1),v,_-.01],[I*g,v-.005,_-.03],.019,.019,Xe,m.cloth,p)),e&&f(et([I*(g-.12),v+.005,_+.02],[I*(g+.01),v,_+.045],.005,.004,at,m.steel,5)),t&&f(et([I*.2,v+.02,_],[I*.31,v+.17,_-.02],.006,.005,Y,u,5),gt(.062,.04,.016,I*.32,v+.2,_-.02,Y,u,e?12:7),J(new re(.05,e?14:7).scale(1.12,.7,1).rotateY(Math.PI).translate(I*.32,v+.2,_-.038),k(.55,.6,.66),m.chrome))})();const w=.8,P=(I,C,T,x,F=!1)=>{F?f(gt(x*1.6,x*.62,.03,I,C,T,Rt,m.head,n,.6),...e?[J(new lt(x*2.4,.012,.02).translate(I,C-x*.6,T+.02),Rt,m.drl)]:[]):f(J(new Dt(x*1.08,x*.8,.09,e?20:10).rotateX(Math.PI/2).translate(I,C,T-.05),ut,m.chrome),gt(x,x,.024,I,C,T,Rt,m.head,n,1))},E=(I,C,T=.09)=>f(gt(T,.028,.03,0,I,C,ni,m.lens,n,.6),gt(T*.8,.018,.03,0,I,C-.006,It,m.tail,n,.6)),N=(I,C,T)=>{if(t)for(const x of[-1,1])f(gt(.03,.018,.022,x*T,I,C,Wt,m.blink,e?10:6,.8))},O=new we({S:{L:1}},t),z=(I,C)=>{t&&f(R(.2,.15,.01,.004,0,I,C,Y,m.trim)),O.decal([[.095,I-.05,C-.008],[-.095,I-.05,C-.008],[-.095,I+.05,C-.008],[.095,I+.05,C-.008]],[0,.1,-1],"plate")};if(a){const I=r==="kurye"?Yl:st,C=I===st?m.paint:u,T=r==="klasik",x=r==="maxi";if(f(Dr(b,s,s+.035,T?.2:.155,T?-8:14,T?172:158,I,C,n)),T)for(const D of[-1,1])f(J(new re(s+.02,n,.1,Math.PI*.86).rotateY(D*Math.PI/2).translate(D*.095,s,b),I,C));const F=new Qn;x?(F.moveTo(.36,.36),F.quadraticCurveTo(.56,.6,.6,.84),F.quadraticCurveTo(.6,.98,.42,1),F.lineTo(.34,.96),F.quadraticCurveTo(.34,.7,.26,.36)):(F.moveTo(.36,.3),F.quadraticCurveTo(.47,.44,.47,.62),F.quadraticCurveTo(.46,.84,.38,.93),F.lineTo(.33,.91),F.quadraticCurveTo(.39,.7,.3,.3)),F.closePath();const A=x?.3:T?.4:.36;if(f(J(new Ln(F,{depth:A-.06,bevelEnabled:!0,bevelThickness:.03,bevelSize:.02,bevelSegments:e?4:1,curveSegments:e?8:3}).rotateY(-Math.PI/2).translate((A-.06)/2,0,0),I,C)),T)f(et([0,.45,.51],[0,.8,.475],.03,.02,I,C,p),gt(.13,.08,.1,0,.98,.42,I,C,n,.8)),P(0,.99,.5,.07);else if(x){P(0,.78,.625,.085,!0),f(gt(.17,.05,.12,0,.97,.42,Y,u,n,.7));const D=new ae(.34,.3,6,3),U=D.attributes.position;for(let B=0;B<U.count;B++)U.setZ(B,-((U.getX(B)/.17)**2)*.07);D.computeVertexNormals(),f(J(D.rotateX(-.5).translate(0,1.12,.5),Qt,m.glass))}else f(R(.25,.17,.17,.06,0,.955,.42,I,C,0,e?3:1)),P(0,.95,.51,.06);if(f(R(x?.3:.32,.08,.56,.03,0,.3,.06,Y,m.trim,0,2)),e)for(let D=0;D<5;D++)f(J(new lt(.26,.006,.012).translate(0,.344,-.1+D*.07),Xe,m.cloth));if(T){f(gt(.12,.17,.42,0,.56,-.42,I,C,n,.8,.06));for(const D of[-1,1])f(gt(.09,.15,.27,D*.135,.46,-.48,I,C,n,.9,.1))}else f(gt(.155,.16,.44,0,.57,-.42,I,C,n,.62,.1,.25),gt(.16,.05,.4,0,.5,-.4,Y,u,n,.6,.12));if(f(gt(.14,.055,.4,0,w-.045,-.3,k(.02,.02,.022),m.cloth,n,.6,.05)),t&&f(R(.13,.17,.36,.05,.12,.29,-.42,Ai,m.steel,0,e?3:1),et([-.15,.29,-.22],[-.16,.31,-.5],.022,.03,Ct,u,p),et([-.165,.31,-.48],[-.175,.37,-.86],.052,.058,at,m.steel,e?14:6),gt(.05,.05,.02,-.176,.372,-.865,Q,m.dark,8,1)),e){f(et([.1,.3,-.64],[.1,.46,-.58],.028,.028,k(.4,.03,.02),u,8),et([-.03,.12,0],[-.17,.02,-.12],.01,.01,Ct,u,5));for(const D of[-1,1])f(et([D*.13,w-.05,-.55],[D*.1,w+0,-.8],.012,.012,at,m.steel,6))}if(E(.66,-.84,T?.06:.1),N(.64,-.8,.13),N(T?.84:.8,T?.42:.47,.17),z(.5,-.88),f(gt(.065,.06,s+.03,0,s+.12,o[1]-.05,Y,m.trim,n,.8,.35)),r==="kurye"&&(f(R(.3,.03,.4,.01,0,.8,-.66,Y,m.trim),R(.48,.46,.46,.04,0,1.05,-.69,st,m.paint,0,e?3:1),R(.49,.035,.47,.014,0,1.19,-.69,Y,m.trim)),t)){const U=[-.88,-.5];for(const B of[1,-1])O.decal([[B*.243,.92,B>0?U[1]:U[0]],[B*.243,.92,B>0?U[0]:U[1]],[B*.243,1.12,B>0?U[0]:U[1]],[B*.243,1.12,B>0?U[1]:U[0]]],[B,0,0],"kurye");O.decal([[.19,.92,-.924],[-.19,.92,-.924],[-.19,1.12,-.924],[.19,1.12,-.924]],[0,0,-1],"kurye")}x&&t&&f(gt(.2,.16,.18,0,.98,-.72,Y,u,n,.6))}else{const I=r==="tur";f(gt(.135,.11,.25,0,.86,.12,st,m.paint,n,.72,.14,.35)),e&&f(J(new Dt(.03,.03,.012,12).translate(0,.965,.13),ut,m.chrome)),f(gt(.12,.05,.32,0,w-.035,-.36,k(.02,.02,.022),m.cloth,n,.6,.09),gt(.085,.07,.2,0,.76,-.62,st,m.paint,n,.65,.35,.3));for(const C of[-1,1])f(et([C*.03,.86,.32],[C*.12,.5,-.12],.02,.022,I?Ct:k(.35,.03,.02),u,p),et([C*.12,.5,-.12],[C*.1,.72,-.5],.016,.014,Ct,u,p),et([C*.09,.4,-.16],[C*.1,s,o[1]],.026,.022,at,m.steel,p));if(f(R(.27,.24,.32,.06,0,.38,.02,Ai,m.steel,0,e?3:1),R(.22,.22,.17,.03,0,.58,.12,Ct,u,-.25)),e){for(let C=0;C<5;C++)f(R(.25,.01,.2,.003,0,.5+C*.034,.12+C*.008,Ai,m.steel,-.25));for(const C of[-1,1])f(J(new Dt(.075,.08,.03,18).rotateZ(Math.PI/2).translate(C*.145,.37,0),Ct,m.steel),R(.12,.012,.035,.005,C*.2,.31,.12,at,m.steel));f(R(.26,.2,.04,.01,0,.6,.32,Ct,u,-.2))}if(t){for(const C of e?[-1,1]:[1])f(et([C*.06,.5,.22],[C*.07,.24,.24],.018,.018,at,m.steel,p),et([C*.07,.24,.24],[C*.02-.06,.2,-.1],.018,.02,at,m.steel,p));f(et([-.06,.2,-.1],[-.15,.32,-.42],.022,.026,at,m.steel,p),et([-.155,.33,-.42],[-.19,.46,-.84],.05,.055,Ct,u,e?14:6),J(new Dt(.03,.03,.03,10).rotateX(Math.PI/2-.3).translate(-.192,.466,-.852),at,m.steel))}if(e&&f(et([.1,.37,-.12],[.1,s+.06,o[1]],.006,.006,at,m.steel,4),et([.1,.32,-.12],[.1,s-.06,o[1]],.006,.006,at,m.steel,4),vn(J(new Dt(.08,.08,.008,18).rotateZ(Math.PI/2).translate(.1,s,o[1]),at,m.steel),1),et([0,.42,-.24],[0,.68,-.4],.032,.032,k(.5,.3,.02),u,8)),f(Dr(b,s,s+.028,.17,28,150,st,m.paint,n)),I){f(gt(.2,.17,.2,0,.95,.46,st,m.paint,n,.72,.3)),P(0,.93,.665,.09,!0);const C=new ae(.4,.34,6,3),T=C.attributes.position;for(let x=0;x<T.count;x++)T.setZ(x,-((T.getX(x)/.2)**2)*.09);if(C.computeVertexNormals(),f(J(C.rotateX(-.55).translate(0,1.19,.5),Qt,m.glass)),t)for(const x of[-1,1])f(R(.19,.3,.42,.05,x*.3,.62,-.62,(x>0,Ct),u,0,e?3:1),R(.02,.08,.3,.01,x*.398,.66,-.62,at,m.steel));f(gt(.21,.15,.18,0,1,-.78,Ct,u,n,.55))}else f(gt(.1,.08,.05,0,.98,.43,Ct,u,n,.7)),P(0,.93,.53,.085),e&&f(J(new Dt(.045,.045,.03,14).rotateX(-.9).translate(0,1.05,.42),Ct,u));E(.8,-.82,.07),N(.74,-.78,.15),N(.94,.42,.18),t&&f(et([0,.74,-.74],[0,.58,-.96],.014,.01,Y,u,5)),z(.56,-.98)}const H=t?[...Vi("rider",0,.81,-.2)]:[et([0,.8,-.22],[0,1.35,-.1],.13,.17,k(.03,.03,.035),m.cloth,7),et([.13,1.3,-.08],[.3,1,.3],.05,.04,k(.03,.03,.035),m.cloth,5),et([-.13,1.3,-.08],[-.3,1,.3],.05,.04,k(.03,.03,.035),m.cloth,5),et([.12,.82,-.15],[.15,.68,.22],.08,.06,k(.03,.045,.09),m.cloth,5),et([-.12,.82,-.15],[-.15,.68,.22],.08,.06,k(.03,.045,.09),m.cloth,5),et([.15,.68,.22],[.13,.36,.1],.055,.045,k(.03,.045,.09),m.cloth,5),et([-.15,.68,.22],[-.13,.36,.1],.055,.045,k(.03,.045,.09),m.cloth,5)];H.push(zi(.13,.142,.155,0,1.6,.01,st,m.paint,e?20:10),J(new je(1,e?18:9,6,Math.PI*.16,Math.PI*.68,Math.PI*.35,Math.PI*.27).scale(.134,.147,.161).translate(0,1.6,.013),k(.012,.014,.02),[.06,.3,0,0])),e&&H.push(gt(.098,.05,.05,0,1.522,.092,st,m.paint,14,.8),R(.05,.012,.05,.005,0,1.735,-.03,Q,u));for(const I of H){const C=I.attributes.aMat;for(let T=0;T<C.count;T++)C.setW(T,Ri.rider)}const W=O.done.call({b:O.b,g:O.g,parts:[]});return{body:bn([W.body,...i,...H]),glass:null,dim:h}}const Yn=(r=0,t=0,e=0,n=0)=>new ki(r,t,e,n),dn=(r,t,e,n=255)=>{const i=new y0(new Uint8Array([r,t,e,n]),1,1);return i.needsUpdate=!0,i},Zl={uSis:{value:Yn(4e-4,1/110,0,0)},uSisK:{value:new L(.8,1,1.28)},uSisT:{value:0},uSisU:{value:[0,1,2,3,4].map(()=>new L)},uSisG:{value:new L},uGunS:{value:new L(0,1,0)},tGok:{value:dn(255,255,255)},tYer:{value:dn(0,40,0)},uGokK:{value:Yn(-7200,-4300,1/13948,1/10348)},tUzG:{value:dn(0,0,0)},uUzK:{value:Yn(0,0,1,0)},uSehir:{value:new zt(.2,.18,.15)},uYol:{value:new zt(.06,.06,.06)},uOnce:{value:new Gt},uHero:{value:new Gt},tIsA:{value:dn(0,0,0,0)},tIsB:{value:dn(0,0,0,0)},uIsK:{value:Yn()},uIsH:{value:1}},ha=r=>{const t=r.blending===2||r.blending===5&&r.blendDst===201,e=r.blending===5&&r.blendSrc===201;return`${r.transparent?"s":""}${t?"k":""}${e?"o":""}`};function Jl(r,t){if(this._ozel?.call(this,r,t),this.isShaderMaterial)return;Object.assign(r.uniforms,Zl);const e=ha(this),n=`${e.includes("s")?`#define SEFFAF
`:""}${e.includes("k")?`#define SIS_KARA
`:""}${e.includes("o")?`#define ON_CARPIM
`:""}`;r.fragmentShader=n+r.fragmentShader,r.vertexShader=n+r.vertexShader}{const r=Vr.prototype;Object.defineProperty(r,"onBeforeCompile",{configurable:!0,get(){return Jl},set(t){this._ozel=t}}),Object.defineProperty(r,"customProgramCacheKey",{configurable:!0,get(){return function(){return(this._anahtar?this._anahtar():this._ozel?this._ozel.toString():"")+"|"+ha(this)}},set(t){this._anahtar=t}})}const Kt=ot,fa=(r,t,e)=>{Kt[r].includes(t)||console.warn("gölgelendirici parçası bulunamadı",r,t.slice(0,40)),Kt[r]=Kt[r].replace(t,()=>e)},$l=`
uniform vec4 uSis; uniform float uSisT; uniform vec3 uSisK; uniform vec3 uSisU[5]; uniform vec3 uSisG; uniform vec3 uGunS;
/* d yönündeki ufkun rengi */
vec3 sisUfuk(vec3 d){ vec2 h = d.xz / max(length(d.xz), 1e-4), s = uGunS.xz / max(length(uGunS.xz), 1e-4); float c = dot(h, s), k = h.y * s.x - h.x * s.y; return max(uSisU[0] + uSisU[1] * c + uSisU[2] * k + uSisU[3] * (2.0 * c * c - 1.0) + uSisU[4] * (2.0 * c * k), vec3(0.0)); }
vec3 sisGun(vec3 d){ float mu = max(dot(d, uGunS), 0.0); return uSisG * (0.10 * pow(mu, 3.0) + 0.34 * pow(mu, 14.0) + 0.7 * pow(mu, 90.0)); }
/* kameradan p noktasına (dünya, kameraya göre) havanın geçirgenliği ve eklediği ışık */
vec3 sisGecir(vec3 p, float sd, float uzak){ float a = max(cameraPosition.y - uSisT, 0.0) * uSis.y, b = max(cameraPosition.y + p.y - uSisT, 0.0) * uSis.y, f = b - a; float od = uSis.x * sd * (abs(f) < 1e-3 ? exp(-a) : (exp(-a) - exp(-b)) / f); return exp(-od * uSisK) * (1.0 - smoothstep(uzak * 0.6, uzak, sd)); }
`;Kt.fog_pars_vertex=`
#ifdef USE_FOG
varying vec3 vSisP;
#endif
#ifdef HAREKET
varying vec3 vHrA; varying vec3 vHrB; uniform mat4 uOnce; uniform mat4 uHero;
#if HAREKET == 2
attribute vec4 aHiz;
#endif
#endif
`;Kt.fog_vertex=`
#ifdef USE_FOG
 vSisP = mvPosition.xyz;
#endif
#ifdef HAREKET
 { vec4 hw = vec4(transformed, 1.0);
 #if HAREKET == 1
  hw = modelMatrix * hw; vec4 ho = uHero * hw;
 #else
  hw = modelMatrix * instanceMatrix * hw; vec4 ho = hw; vec3 hc = (modelMatrix * instanceMatrix[3]).xyz, hd = hw.xyz - hc; float hs = sin(aHiz.w), hk = cos(aHiz.w); hd.xz = vec2(hd.x * hk - hd.z * hs, hd.x * hs + hd.z * hk); ho.xyz = hc + hd - aHiz.xyz;
 #endif
  vHrA = (uOnce * ho).xyw; vHrB = (uOnce * hw).xyw; }
#endif
`;Kt.fog_pars_fragment=`
#ifdef USE_FOG
varying vec3 vSisP; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar;
#endif
${$l}
#ifdef HAREKET
varying vec3 vHrA; varying vec3 vHrB;
#endif
#ifdef VERI
layout(location = 1) out highp vec4 pc_veri;
#endif
uniform sampler2D tGok; uniform sampler2D tYer; uniform vec4 uGokK; uniform sampler2D tUzG; uniform vec4 uUzK; uniform vec3 uSehir; uniform vec3 uYol;
#ifdef VERI
uniform sampler2D tIsA; uniform sampler2D tIsB; uniform vec4 uIsK; uniform float uIsH;
#endif
/* gWP dünya konumu · gAcik gökyüzü açıklığı · gOyuk dokunun oyuk gölgesi · gYansi ekran yansıması işareti · gDirekt, gDolayli: ışığın payları · gPar: parlama payı (çim, yaprak, toprak yatık bakışta ayna gibi parlamaz) */
vec3 gWP = vec3(0.0); float gAcik = 1.0; float gOyuk = 1.0; float gYansi = 0.0; vec3 gDirekt = vec3(0.0); vec3 gDolayli = vec3(0.0); vec3 gOnceki = vec3(0.0); float gPar = 1.0;
float gokAcik(vec3 p){ vec2 uv = (p.xz - uGokK.xy) * uGokK.zw; if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 1.0; vec2 y = texture2D(tYer, uv).rg; float k = clamp((p.y - y.x * 190.0) / max(y.y * 102.0, 4.0), 0.0, 1.0); return mix(texture2D(tGok, uv).r, 1.0, k * (2.0 - k)); }
/* uzakta (gölge haritasının dışında) güneş görünüyor mu */
float uzakGolge(vec3 p){ if (uUzK.w < 0.5) return 1.0; vec2 uv = (p.xz - uUzK.xy) * uUzK.z, e = min(uv, 1.0 - uv); if (min(e.x, e.y) < 0.0) return 1.0; float s = texture2D(tUzG, uv).r; return mix(1.0, smoothstep(-1.6, 1.6, p.y - s), smoothstep(0.0, 0.05, min(e.x, e.y))); }
float skh(float n){ return fract(sin(n * 12.9898) * 43758.5453); }
/* yansıma ışını sokağa mı göğe mi gidiyor: ufkun altı yol, çevredeki binaların tepesine kadar cephe, üstü gökyüzü */
vec3 sokak(vec3 L, vec3 r, float p){ float hz = 0.72 * sqrt(max(0.0, 1.0 - gAcik)), w = 0.025 + 0.55 * p; vec3 duvar = uSehir; if (p < 0.5) { float az = atan(r.x, r.z) * 3.2 + (gWP.x + gWP.z) * 0.045, q = az * 1.7, i = floor(q), f = smoothstep(0.42, 0.58, fract(q)); hz *= mix(0.72 + 0.5 * skh(i), 0.72 + 0.5 * skh(i + 1.0), f); duvar *= mix(0.7 + 0.6 * skh(i + 31.0), 0.7 + 0.6 * skh(i + 32.0), f); }
  return mix(mix(uYol, duvar, smoothstep(-w, w, r.y)), L, smoothstep(hz - w, hz + w, r.y)); }
`;Kt.fog_fragment="";Kt.opaque_fragment=`
#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );
{ float sT = 1.0;
#ifdef USE_FOG
 float sd = max(length(vSisP), 1e-3); vec3 sp = vSisP * mat3(viewMatrix), sw = sp / sd, T = sisGecir(sp, sd, fogFar); sT = T.y;
 #ifdef SIS_KARA
  gl_FragColor.rgb *= T;
 #else
  vec3 si = sisUfuk(sw) + sisGun(sw) * smoothstep(0.0, 260.0, sd - uSis.z);
  #ifdef ON_CARPIM
   si *= gl_FragColor.a;
  #endif
  gl_FragColor.rgb = gl_FragColor.rgb * T + si * (1.0 - T);
 #endif
#endif
#ifdef VERI
 #ifdef SEFFAF
  pc_veri = vec4(0.0);
 #else
  vec2 hz = vec2(0.0);
  #ifdef HAREKET
   hz = (vHrA.xy / vHrA.z - vHrB.xy / vHrB.z) * 0.5;
  #endif
  float vl = sT / (dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)) + 1e-5);
  pc_veri = vec4(hz, clamp(dot(gDirekt, vec3(0.2126, 0.7152, 0.0722)) * vl, 0.0, 1.0), clamp(dot(gDolayli, vec3(0.2126, 0.7152, 0.0722)) * vl, 0.0, 1.0));
  gl_FragColor.a += gYansi;
 #endif
#endif
}
`;fa("lights_fragment_begin","vec3 geometryPosition = - vViewPosition;",`gWP = cameraPosition - vViewPosition * mat3(viewMatrix);
#ifdef STANDARD
 material.specularF90 *= gPar * mix(1.0, max(1.0 - material.roughness, 0.06), 0.75); material.specularColor *= gPar;
#endif
vec3 geometryPosition = - vViewPosition;`);fa("lights_fragment_begin","#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )",`gOnceki = reflectedLight.directDiffuse + reflectedLight.directSpecular;
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )`);Kt.lights_fragment_maps+=`
#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( RE_IndirectSpecular )
{ gAcik = gokAcik(gWP); iblIrradiance = (iblIrradiance * gAcik + uSehir * ( PI * (1.0 - gAcik) )) * gOyuk;
  vec3 sr = inverseTransformDirection(reflect(-geometryViewDir, geometryNormal), viewMatrix); radiance = sokak(radiance, sr, material.roughness) * mix(1.0, gOyuk, 0.7);
 #ifdef USE_CLEARCOAT
  sr = inverseTransformDirection(reflect(-geometryViewDir, geometryClearcoatNormal), viewMatrix); clearcoatRadiance = sokak(clearcoatRadiance, sr, material.clearcoatRoughness);
 #endif
}
#endif
`;Kt.aomap_fragment+=`
#if defined( VERI ) && ( defined( STANDARD ) || defined( LAMBERT ) )
 gDirekt = max(reflectedLight.directDiffuse + reflectedLight.directSpecular - gOnceki, vec3(0.0)); gDolayli = reflectedLight.indirectDiffuse + reflectedLight.indirectSpecular * 0.6;
 #ifdef RE_Direct
 if (uIsK.w > 0.0) { // gece: lambalar ve farlar (ortam gölgesi bunları da karartır: aracın altı karanlık kalır)
  vec2 iu = (gWP.xz - uIsK.xy) * uIsK.z, ie = abs(iu); if (max(ie.x, ie.y) < 0.5) { vec4 ib = texture2D(tIsB, iu + 0.5); if (ib.w > 2e-4) {
   vec3 lv = vec3(ib.x / ib.w, ib.y / ib.w - gWP.y, ib.z / ib.w), od = reflectedLight.directDiffuse, os = reflectedLight.directSpecular; float ld = max(length(lv), 0.3);
   directLight.direction = normalize((viewMatrix * vec4(lv / ld, 0.0)).xyz); directLight.color = texture2D(tIsA, iu + 0.5).rgb * uIsK.w * (1.0 - smoothstep(-0.6, 2.2, -lv.y)) * smoothstep(0.5, 0.44, max(ie.x, ie.y)); directLight.visible = true;
   #ifdef HAREKET
   #if HAREKET == 1
    directLight.color *= uIsH;
   #endif
   #endif
   #ifdef USE_CLEARCOAT
    vec3 oc = clearcoatSpecularDirect;
   #endif
   RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
   reflectedLight.directSpecular = os + min(reflectedLight.directSpecular - os, vec3(1.3)); // yakındaki farın cilada yansıması göz almasın
   #ifdef USE_CLEARCOAT
    clearcoatSpecularDirect = oc + min(clearcoatSpecularDirect - oc, vec3(1.3));
   #endif
   gDolayli += (reflectedLight.directDiffuse - od + (reflectedLight.directSpecular - os) * 0.5) * 0.85; } } }
 #endif
#endif
`;{const r=Kt.shadowmap_pars_fragment,t=r.indexOf("float getShadow( sampler2D shadowMap"),e=r.indexOf("vec2 cubeToUV");t<0&&console.warn("gölge parçası bulunamadı");const n=e>0?r.lastIndexOf("}",e)+1:r.length,i=`
	float golgeB(sampler2D m, vec2 uv){ return unpackRGBAToDepth(texture2D(m, uv)); }
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		if (shadowIntensity < 0.01) return 1.0; shadowCoord.xyz /= shadowCoord.w; shadowCoord.z += shadowBias; vec2 uv = shadowCoord.xy, k = abs(uv - 0.5) * 2.0; float ic = 1.0 - smoothstep(0.86, 0.98, max(k.x, k.y)); if (shadowCoord.z > 1.0) ic = 0.0;
		float uz = ic < 1.0 ? uzakGolge(gWP) : 1.0; if (ic <= 0.0) return mix(1.0, uz, shadowIntensity);
		vec2 t = 1.0 / shadowMapSize; float s = 0.0;
	#ifdef GURULTU
		/* engel arama: gölgeyi düşüren yüzey ne kadar uzakta */
		float a0 = fract(52.9829189 * fract(dot(gl_FragCoord.xy + 5.588238 * uSis.w, vec2(0.06711056, 0.00583715)))) * 6.2832, bs = 0.0, bn = 0.0, ara = 9.0;
		for (int i = 0; i < 6; i++) { float r = sqrt((float(i) + 0.5) / 6.0), a = a0 + float(i) * 2.39996; float d = golgeB(shadowMap, uv + vec2(cos(a), sin(a)) * r * ara * t); if (d < shadowCoord.z) { bs += d; bn += 1.0; } }
		if (bn < 0.5) return mix(1.0, mix(uz, 1.0, ic), shadowIntensity);
		float mes = max(0.0, shadowCoord.z - bs / bn) * 699.0, R = clamp(mes * 0.012 * shadowMapSize.x / (shadowRadius * 2.0), 1.1, 9.0);
		for (int i = 0; i < 10; i++) { float r = sqrt((float(i) + 0.5) / 10.0), a = a0 + float(i) * 2.39996; s += step(shadowCoord.z, golgeB(shadowMap, uv + vec2(cos(a), sin(a)) * r * R * t)); }
		s *= 0.1;
	#else
		vec2 f = fract(uv * shadowMapSize + 0.5), u0 = uv - f * t; /* 3x3, yumuşak ağırlıklı */
		s = ( texture2DCompare(shadowMap, u0, shadowCoord.z) + texture2DCompare(shadowMap, u0 + vec2(t.x, 0.0), shadowCoord.z) + texture2DCompare(shadowMap, u0 + vec2(0.0, t.y), shadowCoord.z) + texture2DCompare(shadowMap, u0 + t, shadowCoord.z)
			+ mix(texture2DCompare(shadowMap, u0 + vec2(-t.x, 0.0), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(2.0 * t.x, 0.0), shadowCoord.z), f.x) + mix(texture2DCompare(shadowMap, u0 + vec2(-t.x, t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(2.0 * t.x, t.y), shadowCoord.z), f.x)
			+ mix(texture2DCompare(shadowMap, u0 + vec2(0.0, -t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(0.0, 2.0 * t.y), shadowCoord.z), f.y) + mix(texture2DCompare(shadowMap, u0 + vec2(t.x, -t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(t.x, 2.0 * t.y), shadowCoord.z), f.y)
			+ mix(mix(texture2DCompare(shadowMap, u0 - t, shadowCoord.z), texture2DCompare(shadowMap, u0 + vec2(2.0 * t.x, -t.y), shadowCoord.z), f.x), mix(texture2DCompare(shadowMap, u0 + vec2(-t.x, 2.0 * t.y), shadowCoord.z), texture2DCompare(shadowMap, u0 + 2.0 * t, shadowCoord.z), f.x), f.y) ) / 9.0;
	#endif
		return mix(1.0, mix(uz, s, ic), shadowIntensity);
	}
`;Kt.shadowmap_pars_fragment=r.slice(0,t)+i+r.slice(n)}const da=[["#f1f1ee",34],["#8b8f94",13],["#17181b",13],["#c3c6c9",12],["#3c4046",9],["#16294f",6],["#8a1418",5],["#2a5a9a",3],["#b7a88a",2],["#5a2f22",1],["#27402f",1],["#c2551d",1]],Be=[["#f1f1ee",1]],Nr=k(.012,.05,.3),Rr=k(.02,.06,.34),Ir=k(.32,.015,.012),jl=k(.86,.78,.5),zr=(r,t,e)=>n=>{const i=n.B.roofY(r,0),a=.13;if(n.add(R(.5,.025,.2,.01,0,i+.012,r,Q,m.gloss),R(.46,a,.15,.03,0,i+.02+a/2,r,jl,m.taxi,0,n.near?2:1)),!n.lod)return;for(const l of[1,-1]){const c=r+l*.0775,h=i+.038,d=i+.13;n.decal(l>0?[[-.2,h,c],[.2,h,c],[.2,d,c],[-.2,d,c]]:[[.2,h,c],[-.2,h,c],[-.2,d,c],[.2,d,c]],[0,0,l],"taksi",m.litDecal)}const s=5,o=.3;for(const l of[1,-1])for(let c=0;c<s;c++)n.text(l,e+(c-(s-1)/2)*o,t,o,o/4,"check",.007)},Ur=(r,t,e)=>n=>{n.side((a,s)=>[-1.42+2.7*a+(s-.5)*.12,t-.11+s*.22],Nr,m.gloss,.005,14,2);const i=n.B.roofY(e,0);if(n.lod)for(const a of[1,-1])n.text(a,r,t,.72,.18,"polis",.014),n.text(a,-1.62,t+.12,.3,.13,"155",.012);if(n.add(R(1.16,.05,.3,.02,0,i+.045,e,Y,m.gloss),R(.5,.1,.25,.04,.31,i+.11,e,Rr,m.blue,0,n.near?2:1),R(.5,.1,.25,.04,-.31,i+.11,e,Ir,m.red,0,n.near?2:1),R(.12,.08,.22,.02,0,i+.1,e,Y,m.gloss)),n.near){for(const a of[-1,1])n.add(R(.08,.045,.02,.01,a*.2,.6,n.L+.012,a>0?Rr:Ir,a>0?m.blue:m.red));n.add(et([.45,i-.03,-1.1],[.47,i+.5,-1.3],.005,.002,Y,m.trim,4)),n.band(-1,pt(0,.62,.955,1),Nr,m.gloss,.008,6,1)}},Zn=[],ua=new Map,Ee=(r,t,e,n,i,a,s,o,l,c,h=da,d={})=>{const f={id:r,kind:t,len:n.hl*2,hw:n.hw,h:i,mass:a,acc:s,sf:o,col:h,w:l,park:c,svc:d.svc??0,doors:d.doors??[-.35],tail:d.tail,d:n,make:e};return Zn.push(f),ua.set(r,f),f},se=(r,t,e,n,i,a,s=da,o=1)=>Ee(r,0,l=>He(r,l),_n(r).d,t,e,n,o,i,a,s),Et=(r,t,e,n,i,a,s,o,l,c,h={})=>Ee(r,t,e,e(0).dim,n,i,a,s,o,l,c,h);function Ql(){if(Zn.length)return Zn;se("sedan",1.47,1350,2.2,25,25),se("hatch",1.47,1200,2.2,25,27),se("city",1.5,980,2,7,10),se("suv",1.66,1550,2.2,20,18),se("combi",1.84,1450,1.9,8,8),se("cargo",1.84,1500,1.9,6,4,[["#f1f1ee",8],["#c3c6c9",1],["#8b8f94",1]]),se("old",1.39,1020,1.6,4,7,[["#e9e5d8",4],["#8f2f22",2],["#6d7f8c",2],["#3f5d4a",2],["#35608c",2],["#c9b48a",2]],.88),se("vip",1.9,2300,2.1,5,2,[["#121315",8],["#f1f1ee",2],["#3c4046",2]]),se("sport",1.3,1450,4.2,2,2,[["#a11216",3],["#121315",3],["#f1f1ee",2],["#8b8f94",2],["#174f9e",2]],1.12),se("pickup",1.81,2e3,2,5,4,[["#f1f1ee",4],["#3c4046",3],["#17181b",2],["#c3c6c9",2],["#8a1418",1],["#24384f",1]]),Et("citybus",1,Ol,3.2,11500,1.15,.85,50,0,[["#c81f1f",5],["#d9a413",4],["#1f7f7a",2],["#2a5fa3",1]],{svc:1,doors:[4.95,.25]}),Et("artic",1,Fl,3.2,16e3,1,.82,16,0,[["#c81f1f",2],["#d9a413",4],["#1f7f7a",1]],{svc:1,doors:[4.15,-.55],tail:"articR"}),Et("articR",-1,kl,3.2,6e3,1,1,0,0,Be,{doors:[1.55]}),Et("midi",1,Bl,3,8e3,1.3,.9,22,0,[["#5aa3c8",5],["#f1f1ee",1],["#2f8f6a",1]],{svc:1,doors:[3.25,-.3]}),Et("coach",1,Hl,3.7,14e3,1.15,.95,10,0,[["#f1f1ee",6],["#c3c6c9",2],["#16294f",1],["#17181b",1]],{doors:[5.1]}),Et("opentop",1,Vl,4,13e3,1.05,.8,7,0,[["#b3151a",1]],{doors:[4.75]});const r=_n("sedan").d,t=_n("combi").d,e=[["taxi",0]],n=zr(-.32,.66,0),i=zr(-.2,.72,0);Ee("taksi",2,o=>He("sedan",o,{who:e,add:n}),r,1.65,1350,2.3,1.05,76,0,[["#eeb200",1]],{svc:3}),Ee("taksiT",2,o=>He("sedan",o,{who:e,add:n}),r,1.65,1350,2.3,1.05,12,0,[["#1aa3a0",1]],{svc:3}),Ee("taksiC",2,o=>He("combi",o,{who:e,add:i}),t,2,1450,2,1,12,0,[["#eeb200",1]],{svc:3});const a=[0];Et("mini",3,o=>fn("mini",o),2.62,3300,1.7,.95,30,0,[["#6fa8cf",5],["#2f6db3",2],["#e9e4d2",1]],{svc:2,doors:[.3]}),Et("dolmus",3,o=>fn("dolmus",o),2.42,2900,1.9,1,22,0,[["#eeb200",1]],{svc:2,doors:[.3]}),Et("okul",3,o=>fn("okul",o),2.62,3300,1.7,.92,22,1,Be,{doors:a}),Et("kargo",3,o=>fn("kargo",o),2.5,2900,1.8,.98,26,3,[["#1b3f86",2],["#c2551d",1],["#7a1420",1],["#1f6b4a",1],["#3a2360",1]],{doors:a}),Et("branda",4,o=>Lr("branda",o),2.4,3300,1.6,.9,40,1.5,[["#f1f1ee",5],["#2f5d9a",2],["#8f2f22",1],["#c3c6c9",1]]),Et("kasa",4,o=>Lr("kasa",o),2.95,3800,1.5,.9,38,1.5,[["#f1f1ee",6],["#c3c6c9",1],["#2f5d9a",1]]),Et("damper",4,Gl,2.9,17e3,.95,.8,14,0,[["#d9861a",4],["#f1f1ee",2],["#b3261e",2],["#2f5d9a",1]]);const s=(o,l,c,h,d=3.1,f=1.12)=>Et(o,5,u=>Xl(o,u),1.74,o==="tur"?330:230,d,f,l,c,h,{doors:[0]});return s("kurye",56,5,[["#d0281f",3],["#eeb200",2],["#5b2a86",3],["#1f8f56",2],["#e0701c",2],["#1b4f8f",1]]),s("maxi",16,6,[["#e6e6e2",3],["#2a2c30",3],["#7a8088",2],["#1b3f86",1]]),s("klasik",8,5,[["#7fb5a8",2],["#e9e4d2",2],["#b3261e",1],["#8fb0c9",1]],2.6,1.02),s("sokak",13,4,[["#17181b",3],["#1b4f8f",2],["#a11216",2],["#5a5f66",1]],3.8,1.2),s("tur",7,2,[["#b9bcbf",2],["#2a2c30",2],["#a11216",1]],3.6,1.15),Ee("polis",6,o=>He("sedan",o,{who:[["police",0]],add:Ur(-.28,.66,-.35)}),r,1.65,1500,3.2,1,1,0,Be,{doors:[0]}),Ee("polisS",6,o=>He("suv",o,{who:[["police",0]],add:Ur(-.28,.78,-.35)}),_n("suv").d,1.85,1750,3,1,.6,0,Be,{doors:[0]}),Et("ambulans",7,o=>fn("amb",o),2.79,3400,2.5,1,1,0,Be,{doors:[0]}),Et("itfaiye",8,Wl,3.1,14e3,1.7,1,1,0,[["#b8140f",1]],{doors:[0]}),Et("cop",9,ql,3.05,14500,1,1,1,0,Be,{doors:[0]}),Zn}const Kl=r=>ua.get(r);function Or(r){const t=r.attributes.position.count,e=r.attributes.normal.array,n=r.attributes.color.array,i=r.attributes.aMat.array,a=za.toHalfFloat,s=new Int8Array(t*4),o=new Uint16Array(t*4),l=new Uint16Array(t*4),c=new Map,h=d=>{let f=c.get(d);return f===void 0&&c.set(d,f=a(d)),f};for(let d=0;d<t;d++){for(let f=0;f<3;f++)s[d*4+f]=Math.max(-127,Math.min(127,Math.round(e[d*3+f]*127))),o[d*4+f]=h(n[d*3+f]);for(let f=0;f<4;f++)l[d*4+f]=h(i[d*4+f])}return{n:t,pos:r.attributes.position.array,nor:s,col:o,mat:l}}new Na({colorWrite:!1,depthWrite:!1,side:2});const Ci=self;let Fr=Promise.resolve();Ci.onmessage=r=>{const t=r.data;if(t.url){ei.on=!!t.lite,Fr=Al(t.url).then(()=>{Ql()});return}Fr.then(()=>{const e=Kl(t.id).make(t.l),n=Or(e.body),i=e.glass?Or(e.glass):null,a=s=>s?[s.pos.buffer,s.nor.buffer,s.col.buffer,s.mat.buffer]:[];Ci.postMessage({id:t.id,l:t.l,body:n,glass:i},[...a(n),...a(i)])}).catch(e=>Ci.postMessage({id:t.id,l:t.l,error:String(e)}))};
