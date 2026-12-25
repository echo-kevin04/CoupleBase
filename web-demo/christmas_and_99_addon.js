(function(){"use strict";/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ui="srgb",hs="srgb-linear",Wo="linear",He="srgb",yu="300 es";class ds{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){const i=this._listeners;if(i===void 0)return;const r=i[t];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const i=n[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}}const Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ul=Math.PI/180,hl=180/Math.PI;function fo(){const e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Vn[e&255]+Vn[e>>8&255]+Vn[e>>16&255]+Vn[e>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[n&63|128]+Vn[n>>8&255]+"-"+Vn[n>>16&255]+Vn[n>>24&255]+Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]).toLowerCase()}function ye(e,t,n){return Math.max(t,Math.min(n,e))}function Zp(e,t){return(e%t+t)%t}function dl(e,t,n){return(1-n)*e+n*t}function po(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw new Error("Invalid component type.")}}function ti(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw new Error("Invalid component type.")}}class pe{constructor(t=0,n=0){pe.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=ye(this.x,t.x,n.x),this.y=ye(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=ye(this.x,t,n),this.y=ye(this.y,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,o=this.y-t.y;return this.x=s*i-o*r+t.x,this.y=s*r+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,n,i,r,s,o,a,l,c){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c)}set(t,n,i,r,s,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],_=i[8],x=r[0],m=r[3],p=r[6],C=r[1],w=r[4],T=r[7],O=r[2],A=r[5],I=r[8];return s[0]=o*x+a*C+l*O,s[3]=o*m+a*w+l*A,s[6]=o*p+a*T+l*I,s[1]=c*x+h*C+f*O,s[4]=c*m+h*w+f*A,s[7]=c*p+h*T+f*I,s[2]=d*x+u*C+_*O,s[5]=d*m+u*w+_*A,s[8]=d*p+u*T+_*I,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return n*o*h-n*a*c-i*s*h+i*a*l+r*s*c-r*o*l}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*s,u=c*s-o*l,_=n*f+i*d+r*u;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/_;return t[0]=f*x,t[1]=(r*c-h*i)*x,t[2]=(a*i-r*o)*x,t[3]=d*x,t[4]=(h*n-r*l)*x,t[5]=(r*s-a*n)*x,t[6]=u*x,t[7]=(i*l-c*n)*x,t[8]=(o*n-i*s)*x,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+n,0,0,1),this}scale(t,n){return this.premultiply(fl.makeScale(t,n)),this}rotate(t){return this.premultiply(fl.makeRotation(-t)),this}translate(t,n){return this.premultiply(fl.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fl=new de;function Mu(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Xo(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}function Jp(){const e=Xo("canvas");return e.style.display="block",e}const Su={};function fs(e){e in Su||(Su[e]=!0,console.warn(e))}function Qp(e,t,n){return new Promise(function(i,r){function s(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:r();break;case e.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}function tm(e){const t=e.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function em(e){const t=e.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Eu=new de().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bu=new de().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){const e={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===He&&(r.r=or(r.r),r.g=or(r.g),r.b=or(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===He&&(r.r=ps(r.r),r.g=ps(r.g),r.b=ps(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===""?Wo:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[hs]:{primaries:t,whitePoint:i,transfer:Wo,toXYZ:Eu,fromXYZ:bu,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:ui},outputColorSpaceConfig:{drawingBufferColorSpace:ui}},[ui]:{primaries:t,whitePoint:i,transfer:He,toXYZ:Eu,fromXYZ:bu,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:ui}}}),e}const Ie=nm();function or(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function ps(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}let ms;class im{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ms===void 0&&(ms=Xo("canvas")),ms.width=t.width,ms.height=t.height;const i=ms.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),n=ms}return n.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Xo("canvas");n.width=t.width,n.height=t.height;const i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=or(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){const n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(or(n[i]/255)*255):n[i]=or(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rm=0;class Tu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=fo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(pl(r[o].image)):s.push(pl(r[o]))}else s=pl(r);i.url=s}return n||(t.images[this.uuid]=i),i}}function pl(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?im.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let sm=0;class Kn extends ds{constructor(t=Kn.DEFAULT_IMAGE,n=Kn.DEFAULT_MAPPING,i=1001,r=1001,s=1006,o=1008,a=1023,l=1009,c=Kn.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=fo(),this.name="",this.source=new Tu(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pe(0,0),this.repeat=new pe(1,1),this.center=new pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==300)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case 1e3:t.x=t.x-Math.floor(t.x);break;case 1001:t.x=t.x<0?0:1;break;case 1002:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case 1e3:t.y=t.y-Math.floor(t.y);break;case 1001:t.y=t.y<0?0:1;break;case 1002:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Kn.DEFAULT_IMAGE=null,Kn.DEFAULT_MAPPING=300,Kn.DEFAULT_ANISOTROPY=1;class _n{constructor(t=0,n=0,i=0,r=1){_n.prototype.isVector4=!0,this.x=t,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,i,r){return this.x=t,this.y=n,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,i,r,s;const l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],_=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(_+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const w=(c+1)/2,T=(u+1)/2,O=(p+1)/2,A=(h+d)/4,I=(f+x)/4,V=(_+m)/4;return w>T&&w>O?w<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(w),r=A/i,s=I/i):T>O?T<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(T),i=A/r,s=V/r):O<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(O),i=I/s,r=V/s),this.set(i,r,s,n),this}let C=Math.sqrt((m-_)*(m-_)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(C)<.001&&(C=1),this.x=(m-_)/C,this.y=(f-x)/C,this.z=(d-h)/C,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=ye(this.x,t.x,n.x),this.y=ye(this.y,t.y,n.y),this.z=ye(this.z,t.z,n.z),this.w=ye(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=ye(this.x,t,n),this.y=ye(this.y,t,n),this.z=ye(this.z,t,n),this.w=ye(this.w,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this.w=t.w+(n.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class om extends ds{constructor(t=1,n=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=1,this.scissor=new _n(0,0,t,n),this.scissorTest=!1,this.viewport=new _n(0,0,t,n);const r={width:t,height:n,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Kn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,i=1){if(this.width!==t||this.height!==n||this.depth!==i){this.width=t,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=n,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const n=Object.assign({},t.texture.image);return this.texture.source=new Tu(n),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends om{constructor(t=1,n=1,i={}){super(t,n,i),this.isWebGLRenderTarget=!0}}class Au extends Kn{constructor(t=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class am extends Kn{constructor(t=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,o,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=s[o+0],u=s[o+1],_=s[o+2],x=s[o+3];if(a===0){t[n+0]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f;return}if(a===1){t[n+0]=d,t[n+1]=u,t[n+2]=_,t[n+3]=x;return}if(f!==x||l!==d||c!==u||h!==_){let m=1-a;const p=l*d+c*u+h*_+f*x,C=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const O=Math.sqrt(w),A=Math.atan2(O,p*C);m=Math.sin(m*A)/O,a=Math.sin(a*A)/O}const T=a*C;if(l=l*m+d*T,c=c*m+u*T,h=h*m+_*T,f=f*m+x*T,m===1-a){const O=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=O,c*=O,h*=O,f*=O}}t[n]=l,t[n+1]=c,t[n+2]=h,t[n+3]=f}static multiplyQuaternionsFlat(t,n,i,r,s,o){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=s[o],d=s[o+1],u=s[o+2],_=s[o+3];return t[n]=a*_+h*f+l*u-c*d,t[n+1]=l*_+h*d+c*f-a*u,t[n+2]=c*_+h*u+a*d-l*f,t[n+3]=h*_-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const i=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(s/2),d=l(i/2),u=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"YXZ":this._x=d*h*f+c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"ZXY":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f-d*u*_;break;case"ZYX":this._x=d*h*f-c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f+d*u*_;break;case"YZX":this._x=d*h*f+c*u*_,this._y=c*u*f+d*h*_,this._z=c*h*_-d*u*f,this._w=c*h*f-d*u*_;break;case"XZY":this._x=d*h*f-c*u*_,this._y=c*u*f-d*h*_,this._z=c*h*_+d*u*f,this._w=c*h*f+d*u*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-r)*u}else if(i>a&&i>f){const u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+c)/u}else if(a>f){const u=2*Math.sqrt(1+a-i-f);this._w=(s-c)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(l+h)/u}else{const u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ye(this.dot(t),-1,1)))}rotateTowards(t,n){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const i=t._x,r=t._y,s=t._z,o=t._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-r*a,this._w=o*h-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,o=this._w;let a=o*t._w+i*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-n;return this._w=u*o+n*this._w,this._x=u*i+n*this._x,this._y=u*r+n*this._y,this._z=u*s+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(t=0,n=0,i=0){q.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(wu.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(wu.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,i=this.y,r=this.z,s=t.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(t){const n=this.x,i=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*i),h=2*(a*n-s*r),f=2*(s*i-o*n);return this.x=n+l*c+o*f-a*h,this.y=i+l*h+a*c-s*f,this.z=r+l*f+s*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=ye(this.x,t.x,n.x),this.y=ye(this.y,t.y,n.y),this.z=ye(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=ye(this.x,t,n),this.y=ye(this.y,t,n),this.z=ye(this.z,t,n),this}clampLength(t,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ye(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const i=t.x,r=t.y,s=t.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(t)/n;return Math.acos(ye(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){const r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ml=new q,wu=new gs;class mo{constructor(t=new q(1/0,1/0,1/0),n=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n+=3)this.expandByPoint(Fi.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,i=t.count;n<i;n++)this.expandByPoint(Fi.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,i=t.length;n<i;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const i=Fi.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),qo.copy(i.boundingBox)),qo.applyMatrix4(t.matrixWorld),this.union(qo)}const r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,i;return t.normal.x>0?(n=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),n<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(go),Yo.subVectors(this.max,go),_s.subVectors(t.a,go),vs.subVectors(t.b,go),xs.subVectors(t.c,go),Er.subVectors(vs,_s),br.subVectors(xs,vs),zr.subVectors(_s,xs);let n=[0,-Er.z,Er.y,0,-br.z,br.y,0,-zr.z,zr.y,Er.z,0,-Er.x,br.z,0,-br.x,zr.z,0,-zr.x,-Er.y,Er.x,0,-br.y,br.x,0,-zr.y,zr.x,0];return!gl(n,_s,vs,xs,Yo)||(n=[1,0,0,0,1,0,0,0,1],!gl(n,_s,vs,xs,Yo))?!1:($o.crossVectors(Er,br),n=[$o.x,$o.y,$o.z],gl(n,_s,vs,xs,Yo))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ar=[new q,new q,new q,new q,new q,new q,new q,new q],Fi=new q,qo=new mo,_s=new q,vs=new q,xs=new q,Er=new q,br=new q,zr=new q,go=new q,Yo=new q,$o=new q,Gr=new q;function gl(e,t,n,i,r){for(let s=0,o=e.length-3;s<=o;s+=3){Gr.fromArray(e,s);const a=r.x*Math.abs(Gr.x)+r.y*Math.abs(Gr.y)+r.z*Math.abs(Gr.z),l=t.dot(Gr),c=n.dot(Gr),h=i.dot(Gr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const lm=new mo,_o=new q,_l=new q;class vo{constructor(t=new q,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const i=this.center;n!==void 0?i.copy(n):lm.setFromPoints(t).getCenter(i);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const i=this.center.distanceToSquared(t);return n.copy(t),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const n=_o.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(_o,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(_l.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(_l)),this.expandByPoint(_o.copy(t.center).sub(_l))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const lr=new q,vl=new q,jo=new q,Tr=new q,xl=new q,Ko=new q,yl=new q;class Ml{constructor(t=new q,n=new q(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,lr)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=lr.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(lr.copy(this.origin).addScaledVector(this.direction,n),lr.distanceToSquared(t))}distanceSqToSegment(t,n,i,r){vl.copy(t).add(n).multiplyScalar(.5),jo.copy(n).sub(t).normalize(),Tr.copy(this.origin).sub(vl);const s=t.distanceTo(n)*.5,o=-this.direction.dot(jo),a=Tr.dot(this.direction),l=-Tr.dot(jo),c=Tr.lengthSq(),h=Math.abs(1-o*o);let f,d,u,_;if(h>0)if(f=o*l-a,d=o*a-l,_=s*h,f>=0)if(d>=-_)if(d<=_){const x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-_?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c):d<=_?(f=0,d=Math.min(Math.max(-s,-l),s),u=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),u=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(vl).addScaledVector(jo,d),u}intersectSphere(t,n){lr.subVectors(t.center,this.origin);const i=lr.dot(this.direction),r=lr.dot(lr)-i*i,s=t.radius*t.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/n;return i>=0?i:null}intersectPlane(t,n){const i=this.distanceToPlane(t);return i===null?null:this.at(i,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let i,r,s,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,r=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,r=(t.min.x-d.x)*c),h>=0?(s=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(s=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(t){return this.intersectBox(t,lr)!==null}intersectTriangle(t,n,i,r,s){xl.subVectors(n,t),Ko.subVectors(i,t),yl.crossVectors(xl,Ko);let o=this.direction.dot(yl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tr.subVectors(this.origin,t);const l=a*this.direction.dot(Ko.crossVectors(Tr,Ko));if(l<0)return null;const c=a*this.direction.dot(xl.cross(Tr));if(c<0||l+c>o)return null;const h=-a*Tr.dot(yl);return h<0?null:this.at(h/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fn{constructor(t,n,i,r,s,o,a,l,c,h,f,d,u,_,x,m){fn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,o,a,l,c,h,f,d,u,_,x,m)}set(t,n,i,r,s,o,a,l,c,h,f,d,u,_,x,m){const p=this.elements;return p[0]=t,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=_,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fn().fromArray(this.elements)}copy(t){const n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){const n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,i=t.elements,r=1/ys.setFromMatrixColumn(t,0).length(),s=1/ys.setFromMatrixColumn(t,1).length(),o=1/ys.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,i=t.x,r=t.y,s=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){const d=o*h,u=o*f,_=a*h,x=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=u+_*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=_+u*c,n[10]=o*l}else if(t.order==="YXZ"){const d=l*h,u=l*f,_=c*h,x=c*f;n[0]=d+x*a,n[4]=_*a-u,n[8]=o*c,n[1]=o*f,n[5]=o*h,n[9]=-a,n[2]=u*a-_,n[6]=x+d*a,n[10]=o*l}else if(t.order==="ZXY"){const d=l*h,u=l*f,_=c*h,x=c*f;n[0]=d-x*a,n[4]=-o*f,n[8]=_+u*a,n[1]=u+_*a,n[5]=o*h,n[9]=x-d*a,n[2]=-o*c,n[6]=a,n[10]=o*l}else if(t.order==="ZYX"){const d=o*h,u=o*f,_=a*h,x=a*f;n[0]=l*h,n[4]=_*c-u,n[8]=d*c+x,n[1]=l*f,n[5]=x*c+d,n[9]=u*c-_,n[2]=-c,n[6]=a*l,n[10]=o*l}else if(t.order==="YZX"){const d=o*l,u=o*c,_=a*l,x=a*c;n[0]=l*h,n[4]=x-d*f,n[8]=_*f+u,n[1]=f,n[5]=o*h,n[9]=-a*h,n[2]=-c*h,n[6]=u*f+_,n[10]=d-x*f}else if(t.order==="XZY"){const d=o*l,u=o*c,_=a*l,x=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+x,n[5]=o*h,n[9]=u*f-_,n[2]=_*f-u,n[6]=a*h,n[10]=x*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cm,t,um)}lookAt(t,n,i){const r=this.elements;return hi.subVectors(t,n),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Ar.crossVectors(i,hi),Ar.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Ar.crossVectors(i,hi)),Ar.normalize(),Zo.crossVectors(hi,Ar),r[0]=Ar.x,r[4]=Zo.x,r[8]=hi.x,r[1]=Ar.y,r[5]=Zo.y,r[9]=hi.y,r[2]=Ar.z,r[6]=Zo.z,r[10]=hi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const i=t.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],_=i[2],x=i[6],m=i[10],p=i[14],C=i[3],w=i[7],T=i[11],O=i[15],A=r[0],I=r[4],V=r[8],b=r[12],S=r[1],L=r[5],j=r[9],D=r[13],W=r[2],G=r[6],Y=r[10],nt=r[14],X=r[3],at=r[7],ft=r[11],Mt=r[15];return s[0]=o*A+a*S+l*W+c*X,s[4]=o*I+a*L+l*G+c*at,s[8]=o*V+a*j+l*Y+c*ft,s[12]=o*b+a*D+l*nt+c*Mt,s[1]=h*A+f*S+d*W+u*X,s[5]=h*I+f*L+d*G+u*at,s[9]=h*V+f*j+d*Y+u*ft,s[13]=h*b+f*D+d*nt+u*Mt,s[2]=_*A+x*S+m*W+p*X,s[6]=_*I+x*L+m*G+p*at,s[10]=_*V+x*j+m*Y+p*ft,s[14]=_*b+x*D+m*nt+p*Mt,s[3]=C*A+w*S+T*W+O*X,s[7]=C*I+w*L+T*G+O*at,s[11]=C*V+w*j+T*Y+O*ft,s[15]=C*b+w*D+T*nt+O*Mt,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],_=t[3],x=t[7],m=t[11],p=t[15];return _*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*u-i*l*u)+x*(+n*l*u-n*c*d+s*o*d-r*o*u+r*c*h-s*l*h)+m*(+n*c*f-n*a*u-s*o*f+i*o*u+s*a*h-i*c*h)+p*(-r*a*h-n*l*f+n*a*d+r*o*f-i*o*d+i*l*h)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){const t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],_=t[12],x=t[13],m=t[14],p=t[15],C=f*m*c-x*d*c+x*l*u-a*m*u-f*l*p+a*d*p,w=_*d*c-h*m*c-_*l*u+o*m*u+h*l*p-o*d*p,T=h*x*c-_*f*c+_*a*u-o*x*u-h*a*p+o*f*p,O=_*f*l-h*x*l-_*a*d+o*x*d+h*a*m-o*f*m,A=n*C+i*w+r*T+s*O;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/A;return t[0]=C*I,t[1]=(x*d*s-f*m*s-x*r*u+i*m*u+f*r*p-i*d*p)*I,t[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*p+i*l*p)*I,t[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*u-i*l*u)*I,t[4]=w*I,t[5]=(h*m*s-_*d*s+_*r*u-n*m*u-h*r*p+n*d*p)*I,t[6]=(_*l*s-o*m*s-_*r*c+n*m*c+o*r*p-n*l*p)*I,t[7]=(o*d*s-h*l*s+h*r*c-n*d*c-o*r*u+n*l*u)*I,t[8]=T*I,t[9]=(_*f*s-h*x*s-_*i*u+n*x*u+h*i*p-n*f*p)*I,t[10]=(o*x*s-_*a*s+_*i*c-n*x*c-o*i*p+n*a*p)*I,t[11]=(h*a*s-o*f*s-h*i*c+n*f*c+o*i*u-n*a*u)*I,t[12]=O*I,t[13]=(h*x*r-_*f*r+_*i*d-n*x*d-h*i*m+n*f*m)*I,t[14]=(_*a*r-o*x*r-_*i*l+n*x*l+o*i*m-n*a*m)*I,t[15]=(o*f*r-h*a*r+h*i*l-n*f*l-o*i*d+n*a*d)*I,this}scale(t){const n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=t.x,a=t.y,l=t.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,o){return this.set(1,i,s,0,t,1,o,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,c=s+s,h=o+o,f=a+a,d=s*c,u=s*h,_=s*f,x=o*h,m=o*f,p=a*f,C=l*c,w=l*h,T=l*f,O=i.x,A=i.y,I=i.z;return r[0]=(1-(x+p))*O,r[1]=(u+T)*O,r[2]=(_-w)*O,r[3]=0,r[4]=(u-T)*A,r[5]=(1-(d+p))*A,r[6]=(m+C)*A,r[7]=0,r[8]=(_+w)*I,r[9]=(m-C)*I,r[10]=(1-(d+x))*I,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){const r=this.elements;let s=ys.set(r[0],r[1],r[2]).length();const o=ys.set(r[4],r[5],r[6]).length(),a=ys.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ui.copy(this);const c=1/s,h=1/o,f=1/a;return Ui.elements[0]*=c,Ui.elements[1]*=c,Ui.elements[2]*=c,Ui.elements[4]*=h,Ui.elements[5]*=h,Ui.elements[6]*=h,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,n.setFromRotationMatrix(Ui),i.x=s,i.y=o,i.z=a,this}makePerspective(t,n,i,r,s,o,a=2e3){const l=this.elements,c=2*s/(n-t),h=2*s/(i-r),f=(n+t)/(n-t),d=(i+r)/(i-r);let u,_;if(a===2e3)u=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===2001)u=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,r,s,o,a=2e3){const l=this.elements,c=1/(n-t),h=1/(i-r),f=1/(o-s),d=(n+t)*c,u=(i+r)*h;let _,x;if(a===2e3)_=(o+s)*f,x=-2*f;else if(a===2001)_=s*f,x=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=x,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){const i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}}const ys=new q,Ui=new fn,cm=new q(0,0,0),um=new q(1,1,1),Ar=new q,Zo=new q,hi=new q,Cu=new fn,Ru=new gs;class Wi{constructor(t=0,n=0,i=0,r=Wi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){const r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],u=r[10];switch(n){case"XYZ":this._y=Math.asin(ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Wi.DEFAULT_ORDER="XYZ";class Pu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let hm=0;const Lu=new q,Ms=new gs,cr=new fn,Jo=new q,xo=new q,dm=new q,fm=new gs,Du=new q(1,0,0),Iu=new q(0,1,0),Fu=new q(0,0,1),Uu={type:"added"},pm={type:"removed"},Ss={type:"childadded",child:null},Sl={type:"childremoved",child:null};class Zn extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=fo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();const t=new q,n=new Wi,i=new gs,r=new q(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new fn},normalMatrix:{value:new de}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=Zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Ms.setFromAxisAngle(t,n),this.quaternion.multiply(Ms),this}rotateOnWorldAxis(t,n){return Ms.setFromAxisAngle(t,n),this.quaternion.premultiply(Ms),this}rotateX(t){return this.rotateOnAxis(Du,t)}rotateY(t){return this.rotateOnAxis(Iu,t)}rotateZ(t){return this.rotateOnAxis(Fu,t)}translateOnAxis(t,n){return Lu.copy(t).applyQuaternion(this.quaternion),this.position.add(Lu.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Du,t)}translateY(t){return this.translateOnAxis(Iu,t)}translateZ(t){return this.translateOnAxis(Fu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cr.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Jo.copy(t):Jo.set(t,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),xo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cr.lookAt(xo,Jo,this.up):cr.lookAt(Jo,xo,this.up),this.quaternion.setFromRotationMatrix(cr),r&&(cr.extractRotation(r.matrixWorld),Ms.setFromRotationMatrix(cr),this.quaternion.premultiply(Ms.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(pm),Sl.child=t,this.dispatchEvent(Sl),Sl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cr.multiply(t.parent.matrixWorld)),t.applyMatrix4(cr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),Ss.child=t,this.dispatchEvent(Ss),Ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(t,n);if(o!==void 0)return o}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,t,dm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xo,fm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(t.animations,l))}}if(n){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}Zn.DEFAULT_UP=new q(0,1,0),Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ni=new q,ur=new q,El=new q,hr=new q,Es=new q,bs=new q,Nu=new q,bl=new q,Tl=new q,Al=new q,wl=new _n,Cl=new _n,Rl=new _n;class Bi{constructor(t=new q,n=new q,i=new q){this.a=t,this.b=n,this.c=i}static getNormal(t,n,i,r){r.subVectors(i,n),Ni.subVectors(t,n),r.cross(Ni);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,n,i,r,s){Ni.subVectors(r,n),ur.subVectors(i,n),El.subVectors(t,n);const o=Ni.dot(Ni),a=Ni.dot(ur),l=Ni.dot(El),c=ur.dot(ur),h=ur.dot(El),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;const d=1/f,u=(c*l-a*h)*d,_=(o*h-a*l)*d;return s.set(1-u-_,_,u)}static containsPoint(t,n,i,r){return this.getBarycoord(t,n,i,r,hr)===null?!1:hr.x>=0&&hr.y>=0&&hr.x+hr.y<=1}static getInterpolation(t,n,i,r,s,o,a,l){return this.getBarycoord(t,n,i,r,hr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,hr.x),l.addScaledVector(o,hr.y),l.addScaledVector(a,hr.z),l)}static getInterpolatedAttribute(t,n,i,r,s,o){return wl.setScalar(0),Cl.setScalar(0),Rl.setScalar(0),wl.fromBufferAttribute(t,n),Cl.fromBufferAttribute(t,i),Rl.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(wl,s.x),o.addScaledVector(Cl,s.y),o.addScaledVector(Rl,s.z),o}static isFrontFacing(t,n,i,r){return Ni.subVectors(i,n),ur.subVectors(t,n),Ni.cross(ur).dot(r)<0}set(t,n,i){return this.a.copy(t),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(t,n,i,r){return this.a.copy(t[n]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,n,i,r){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ur.subVectors(this.a,this.b),Ni.cross(ur).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Bi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Bi.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,i,r,s){return Bi.getInterpolation(t,this.a,this.b,this.c,n,i,r,s)}containsPoint(t){return Bi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Bi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const i=this.a,r=this.b,s=this.c;let o,a;Es.subVectors(r,i),bs.subVectors(s,i),bl.subVectors(t,i);const l=Es.dot(bl),c=bs.dot(bl);if(l<=0&&c<=0)return n.copy(i);Tl.subVectors(t,r);const h=Es.dot(Tl),f=bs.dot(Tl);if(h>=0&&f<=h)return n.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),n.copy(i).addScaledVector(Es,o);Al.subVectors(t,s);const u=Es.dot(Al),_=bs.dot(Al);if(_>=0&&u<=_)return n.copy(s);const x=u*c-l*_;if(x<=0&&c>=0&&_<=0)return a=c/(c-_),n.copy(i).addScaledVector(bs,a);const m=h*_-u*f;if(m<=0&&f-h>=0&&u-_>=0)return Nu.subVectors(s,r),a=(f-h)/(f-h+(u-_)),n.copy(r).addScaledVector(Nu,a);const p=1/(m+x+d);return o=x*p,a=d*p,n.copy(i).addScaledVector(Es,o).addScaledVector(bs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},Qo={h:0,s:0,l:0};function Pl(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}class Me{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=ui){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.toWorkingColorSpace(this,n),this}setRGB(t,n,i,r=Ie.workingColorSpace){return this.r=t,this.g=n,this.b=i,Ie.toWorkingColorSpace(this,r),this}setHSL(t,n,i,r=Ie.workingColorSpace){if(t=Zp(t,1),n=ye(n,0,1),i=ye(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Pl(o,s,t+1/3),this.g=Pl(o,s,t),this.b=Pl(o,s,t-1/3)}return Ie.toWorkingColorSpace(this,r),this}setStyle(t,n=ui){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=ui){const i=Bu[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=or(t.r),this.g=or(t.g),this.b=or(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ui){return Ie.fromWorkingColorSpace(Hn.copy(this),t),Math.round(ye(Hn.r*255,0,255))*65536+Math.round(ye(Hn.g*255,0,255))*256+Math.round(ye(Hn.b*255,0,255))}getHexString(t=ui){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ie.workingColorSpace){Ie.fromWorkingColorSpace(Hn.copy(this),n);const i=Hn.r,r=Hn.g,s=Hn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,n=Ie.workingColorSpace){return Ie.fromWorkingColorSpace(Hn.copy(this),n),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=ui){Ie.fromWorkingColorSpace(Hn.copy(this),t);const n=Hn.r,i=Hn.g,r=Hn.b;return t!==ui?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(wr),this.setHSL(wr.h+t,wr.s+n,wr.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(wr),t.getHSL(Qo);const i=dl(wr.h,Qo.h,n),r=dl(wr.s,Qo.s,n),s=dl(wr.l,Qo.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Hn=new Me;Me.NAMES=Bu;let mm=0;class Ts extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=fo(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const i=t[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(t.textures),o=r(t.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ta extends Ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const En=new q,ea=new pe;let gm=0;class me{constructor(t,n,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gm++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,i){t*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=n.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ea.fromBufferAttribute(this,n),ea.applyMatrix3(t),this.setXY(n,ea.x,ea.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyMatrix3(t),this.setXYZ(n,En.x,En.y,En.z);return this}applyMatrix4(t){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyMatrix4(t),this.setXYZ(n,En.x,En.y,En.z);return this}applyNormalMatrix(t){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.applyNormalMatrix(t),this.setXYZ(n,En.x,En.y,En.z);return this}transformDirection(t){for(let n=0,i=this.count;n<i;n++)En.fromBufferAttribute(this,n),En.transformDirection(t),this.setXYZ(n,En.x,En.y,En.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let i=this.array[t*this.itemSize+n];return this.normalized&&(i=po(i,this.array)),i}setComponent(t,n,i){return this.normalized&&(i=ti(i,this.array)),this.array[t*this.itemSize+n]=i,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=po(n,this.array)),n}setX(t,n){return this.normalized&&(n=ti(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=po(n,this.array)),n}setY(t,n){return this.normalized&&(n=ti(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=po(n,this.array)),n}setZ(t,n){return this.normalized&&(n=ti(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=po(n,this.array)),n}setW(t,n){return this.normalized&&(n=ti(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,i){return t*=this.itemSize,this.normalized&&(n=ti(n,this.array),i=ti(i,this.array)),this.array[t+0]=n,this.array[t+1]=i,this}setXYZ(t,n,i,r){return t*=this.itemSize,this.normalized&&(n=ti(n,this.array),i=ti(i,this.array),r=ti(r,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,n,i,r,s){return t*=this.itemSize,this.normalized&&(n=ti(n,this.array),i=ti(i,this.array),r=ti(r,this.array),s=ti(s,this.array)),this.array[t+0]=n,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==35044&&(t.usage=this.usage),t}}class Ou extends me{constructor(t,n,i){super(new Uint16Array(t),n,i)}}class ku extends me{constructor(t,n,i){super(new Uint32Array(t),n,i)}}class ei extends me{constructor(t,n,i){super(new Float32Array(t),n,i)}}let _m=0;const Ai=new fn,Ll=new Zn,As=new q,di=new mo,yo=new mo,Un=new q;class wn extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=fo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Mu(t)?ku:Ou)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,i=0){this.groups.push({start:t,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new de().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ai.makeRotationFromQuaternion(t),this.applyMatrix4(Ai),this}rotateX(t){return Ai.makeRotationX(t),this.applyMatrix4(Ai),this}rotateY(t){return Ai.makeRotationY(t),this.applyMatrix4(Ai),this}rotateZ(t){return Ai.makeRotationZ(t),this.applyMatrix4(Ai),this}translate(t,n,i){return Ai.makeTranslation(t,n,i),this.applyMatrix4(Ai),this}scale(t,n,i){return Ai.makeScale(t,n,i),this.applyMatrix4(Ai),this}lookAt(t){return Ll.lookAt(t),Ll.updateMatrix(),this.applyMatrix4(Ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const o=t[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ei(i,3))}else{const i=Math.min(t.length,n.count);for(let r=0;r<i;r++){const s=t[r];n.setXYZ(r,s.x,s.y,s.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];di.setFromBufferAttribute(s),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new vo);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){const i=this.boundingSphere.center;if(di.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];yo.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(di.min,yo.min),di.expandByPoint(Un),Un.addVectors(di.max,yo.max),di.expandByPoint(Un)):(di.expandByPoint(yo.min),di.expandByPoint(yo.max))}di.getCenter(i);let r=0;for(let s=0,o=t.count;s<o;s++)Un.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Un));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Un.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(t,c),Un.add(As)),r=Math.max(r,i.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new me(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let V=0;V<i.count;V++)a[V]=new q,l[V]=new q;const c=new q,h=new q,f=new q,d=new pe,u=new pe,_=new pe,x=new q,m=new q;function p(V,b,S){c.fromBufferAttribute(i,V),h.fromBufferAttribute(i,b),f.fromBufferAttribute(i,S),d.fromBufferAttribute(s,V),u.fromBufferAttribute(s,b),_.fromBufferAttribute(s,S),h.sub(c),f.sub(c),u.sub(d),_.sub(d);const L=1/(u.x*_.y-_.x*u.y);isFinite(L)&&(x.copy(h).multiplyScalar(_.y).addScaledVector(f,-u.y).multiplyScalar(L),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-_.x).multiplyScalar(L),a[V].add(x),a[b].add(x),a[S].add(x),l[V].add(m),l[b].add(m),l[S].add(m))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let V=0,b=C.length;V<b;++V){const S=C[V],L=S.start,j=S.count;for(let D=L,W=L+j;D<W;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const w=new q,T=new q,O=new q,A=new q;function I(V){O.fromBufferAttribute(r,V),A.copy(O);const b=a[V];w.copy(b),w.sub(O.multiplyScalar(O.dot(b))).normalize(),T.crossVectors(A,b);const L=T.dot(l[V])<0?-1:1;o.setXYZW(V,w.x,w.y,w.z,L)}for(let V=0,b=C.length;V<b;++V){const S=C[V],L=S.start,j=S.count;for(let D=L,W=L+j;D<W;D+=3)I(t.getX(D+0)),I(t.getX(D+1)),I(t.getX(D+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new me(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);const r=new q,s=new q,o=new q,a=new q,l=new q,c=new q,h=new q,f=new q;if(t)for(let d=0,u=t.count;d<u;d+=3){const _=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,x),o.fromBufferAttribute(n,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=n.count;d<u;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,i=t.count;n<i;n++)Un.fromBufferAttribute(t,n),Un.normalize(),t.setXYZ(n,Un.x,Un.y,Un.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let u=0,_=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[_++]=c[u++]}return new me(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new wn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=t(l,i);n.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],u=t(d,i);l.push(u)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(r[l]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(n));const r=t.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=t.morphAttributes;for(const c in s){const h=[],f=s[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zu=new fn,Vr=new Ml,na=new vo,Gu=new q,ia=new q,ra=new q,sa=new q,Dl=new q,oa=new q,Vu=new q,aa=new q;class kn extends Zn{constructor(t=new wn,n=new ta){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,t);const a=this.morphTargetInfluences;if(s&&a){oa.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=a[l],f=s[l];h!==0&&(Dl.fromBufferAttribute(f,t),o?oa.addScaledVector(Dl,h):oa.addScaledVector(Dl.sub(n),h))}n.add(oa)}return n}raycast(t,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(s),Vr.copy(t.ray).recast(t.near),!(na.containsPoint(Vr.origin)===!1&&(Vr.intersectSphere(na,Gu)===null||Vr.origin.distanceToSquared(Gu)>(t.far-t.near)**2))&&(zu.copy(s).invert(),Vr.copy(t.ray).applyMatrix4(zu),!(i.boundingBox!==null&&Vr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,n,Vr)))}_computeIntersections(t,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,d=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const m=d[_],p=o[m.materialIndex],C=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let T=C,O=w;T<O;T+=3){const A=a.getX(T),I=a.getX(T+1),V=a.getX(T+2);r=la(this,p,t,i,c,h,f,A,I,V),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const _=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let m=_,p=x;m<p;m+=3){const C=a.getX(m),w=a.getX(m+1),T=a.getX(m+2);r=la(this,o,t,i,c,h,f,C,w,T),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,x=d.length;_<x;_++){const m=d[_],p=o[m.materialIndex],C=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let T=C,O=w;T<O;T+=3){const A=T,I=T+1,V=T+2;r=la(this,p,t,i,c,h,f,A,I,V),r&&(r.faceIndex=Math.floor(T/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const _=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let m=_,p=x;m<p;m+=3){const C=m,w=m+1,T=m+2;r=la(this,o,t,i,c,h,f,C,w,T),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function vm(e,t,n,i,r,s,o,a){let l;if(t.side===1?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,t.side===0,a),l===null)return null;aa.copy(a),aa.applyMatrix4(e.matrixWorld);const c=n.ray.origin.distanceTo(aa);return c<n.near||c>n.far?null:{distance:c,point:aa.clone(),object:e}}function la(e,t,n,i,r,s,o,a,l,c){e.getVertexPosition(a,ia),e.getVertexPosition(l,ra),e.getVertexPosition(c,sa);const h=vm(e,t,n,i,ia,ra,sa,Vu);if(h){const f=new q;Bi.getBarycoord(Vu,ia,ra,sa,f),r&&(h.uv=Bi.getInterpolatedAttribute(r,a,l,c,f,new pe)),s&&(h.uv1=Bi.getInterpolatedAttribute(s,a,l,c,f,new pe)),o&&(h.normal=Bi.getInterpolatedAttribute(o,a,l,c,f,new q),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new q,materialIndex:0};Bi.getNormal(ia,ra,sa,d.normal),h.face=d,h.barycoord=f}return h}class Mo extends wn{constructor(t=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],h=[],f=[];let d=0,u=0;_("z","y","x",-1,-1,i,n,t,o,s,0),_("z","y","x",1,-1,i,n,-t,o,s,1),_("x","z","y",1,1,t,i,n,r,o,2),_("x","z","y",1,-1,t,i,-n,r,o,3),_("x","y","z",1,-1,t,n,i,r,s,4),_("x","y","z",-1,-1,t,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ei(c,3)),this.setAttribute("normal",new ei(h,3)),this.setAttribute("uv",new ei(f,2));function _(x,m,p,C,w,T,O,A,I,V,b){const S=T/I,L=O/V,j=T/2,D=O/2,W=A/2,G=I+1,Y=V+1;let nt=0,X=0;const at=new q;for(let ft=0;ft<Y;ft++){const Mt=ft*L-D;for(let Lt=0;Lt<G;Lt++){const ee=Lt*S-j;at[x]=ee*C,at[m]=Mt*w,at[p]=W,c.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[p]=A>0?1:-1,h.push(at.x,at.y,at.z),f.push(Lt/I),f.push(1-ft/V),nt+=1}}for(let ft=0;ft<V;ft++)for(let Mt=0;Mt<I;Mt++){const Lt=d+Mt+G*ft,ee=d+Mt+G*(ft+1),et=d+(Mt+1)+G*(ft+1),_t=d+(Mt+1)+G*ft;l.push(Lt,ee,_t),l.push(ee,et,_t),X+=6}a.addGroup(u,X,b),u+=X,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(e){const t={};for(const n in e){t[n]={};for(const i in e[n]){const r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function Jn(e){const t={};for(let n=0;n<e.length;n++){const i=ws(e[n]);for(const r in i)t[r]=i[r]}return t}function xm(e){const t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Hu(e){const t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}const ca={clone:ws,merge:Jn};var ym=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ye extends Ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ym,this.fragmentShader=Mm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=xm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Wu extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=2e3}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new q,Xu=new pe,qu=new pe;class fi extends Wu{constructor(t=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=hl*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-t/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-t/Cr.z)}getViewSize(t,n){return this.getViewBounds(t,Xu,qu),n.subVectors(qu,Xu)}setViewOffset(t,n,i,r,s,o){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Cs=-90,Rs=1;class Sm extends Zn{constructor(t,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new fi(Cs,Rs,t,n);r.layers=this.layers,this.add(r);const s=new fi(Cs,Rs,t,n);s.layers=this.layers,this.add(s);const o=new fi(Cs,Rs,t,n);o.layers=this.layers,this.add(o);const a=new fi(Cs,Rs,t,n);a.layers=this.layers,this.add(a);const l=new fi(Cs,Rs,t,n);l.layers=this.layers,this.add(l);const c=new fi(Cs,Rs,t,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const c of n)this.remove(c);if(t===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of n)this.add(c),c.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(n,s),t.setRenderTarget(i,1,r),t.render(n,o),t.setRenderTarget(i,2,r),t.render(n,a),t.setRenderTarget(i,3,r),t.render(n,l),t.setRenderTarget(i,4,r),t.render(n,c),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(n,h),t.setRenderTarget(f,d,u),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Yu extends Kn{constructor(t,n,i,r,s,o,a,l,c,h){t=t!==void 0?t:[],n=n!==void 0?n:301,super(t,n,i,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Em extends Ti{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Yu(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:1006}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Mo(5,5,5),s=new Ye({name:"CubemapFromEquirect",uniforms:ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=n;const o=new kn(r,s),a=n.minFilter;return n.minFilter===1008&&(n.minFilter=1006),new Sm(1,10,this).update(t,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,n,i,r){const s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(n,i,r);t.setRenderTarget(s)}}class Ps extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bm={type:"move"};class Il{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ps,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ps,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ps,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const i of t.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=n.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,_=.005;c.inputState.pinching&&d>u+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=n.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const i=new Ps;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[n.jointName]=i,t.add(i)}return t.joints[n.jointName]}}class $u extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Fl=new q,Tm=new q,Am=new de;class Hr{constructor(t=new q(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,i,r){return this.normal.set(t,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,i){const r=Fl.subVectors(i,n).cross(Tm.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const i=t.delta(Fl),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:n.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const n=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return n<0&&i>0||i<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const i=n||Am.getNormalMatrix(t),r=this.coplanarPoint(Fl).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Wr=new vo,ua=new q;class ju{constructor(t=new Hr,n=new Hr,i=new Hr,r=new Hr,s=new Hr,o=new Hr){this.planes=[t,n,i,r,s,o]}set(t,n,i,r,s,o){const a=this.planes;return a[0].copy(t),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,n=2e3){const i=this.planes,r=t.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],f=r[6],d=r[7],u=r[8],_=r[9],x=r[10],m=r[11],p=r[12],C=r[13],w=r[14],T=r[15];if(i[0].setComponents(l-s,d-c,m-u,T-p).normalize(),i[1].setComponents(l+s,d+c,m+u,T+p).normalize(),i[2].setComponents(l+o,d+h,m+_,T+C).normalize(),i[3].setComponents(l-o,d-h,m-_,T-C).normalize(),i[4].setComponents(l-a,d-f,m-x,T-w).normalize(),n===2e3)i[5].setComponents(l+a,d+f,m+x,T+w).normalize();else if(n===2001)i[5].setComponents(a,f,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wr)}intersectsSprite(t){return Wr.center.set(0,0,0),Wr.radius=.7071067811865476,Wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wr)}intersectsSphere(t){const n=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ua.x=r.normal.x>0?t.max.x:t.min.x,ua.y=r.normal.y>0?t.max.y:t.min.y,ua.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(ua)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class wm extends Ts{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Me(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ha=new q,da=new q,Ku=new fn,So=new Ml,fa=new vo,Ul=new q,Zu=new q;class Ju extends Zn{constructor(t=new wn,n=new wm){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)ha.fromBufferAttribute(n,r-1),da.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=ha.distanceTo(da);t.setAttribute("lineDistance",new ei(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(r),fa.radius+=s,t.ray.intersectsSphere(fa)===!1)return;Ku.copy(r).invert(),So.copy(t.ray).applyMatrix4(Ku);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const u=Math.max(0,o.start),_=Math.min(h.count,o.start+o.count);for(let x=u,m=_-1;x<m;x+=c){const p=h.getX(x),C=h.getX(x+1),w=pa(this,t,So,l,p,C,x);w&&n.push(w)}if(this.isLineLoop){const x=h.getX(_-1),m=h.getX(u),p=pa(this,t,So,l,x,m,_-1);p&&n.push(p)}}else{const u=Math.max(0,o.start),_=Math.min(d.count,o.start+o.count);for(let x=u,m=_-1;x<m;x+=c){const p=pa(this,t,So,l,x,x+1,x);p&&n.push(p)}if(this.isLineLoop){const x=pa(this,t,So,l,_-1,u,_-1);x&&n.push(x)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function pa(e,t,n,i,r,s,o){const a=e.geometry.attributes.position;if(ha.fromBufferAttribute(a,r),da.fromBufferAttribute(a,s),n.distanceSqToSegment(ha,da,Ul,Zu)>i)return;Ul.applyMatrix4(e.matrixWorld);const c=t.ray.origin.distanceTo(Ul);if(!(c<t.near||c>t.far))return{distance:c,point:Zu.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}const Qu=new q,th=new q;class Cm extends Ju{constructor(t,n){super(t,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const n=t.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)Qu.fromBufferAttribute(n,r),th.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Qu.distanceTo(th);t.setAttribute("lineDistance",new ei(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class eh extends Ts{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Me(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nh=new fn,Nl=new Ml,ma=new vo,ga=new q;class Ls extends Zn{constructor(t=new wn,n=new eh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=n,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,n){const i=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(r),ma.radius+=s,t.ray.intersectsSphere(ma)===!1)return;nh.copy(r).invert(),Nl.copy(t.ray).applyMatrix4(nh);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){const d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let _=d,x=u;_<x;_++){const m=c.getX(_);ga.fromBufferAttribute(f,m),ih(ga,m,l,r,t,n,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let _=d,x=u;_<x;_++)ga.fromBufferAttribute(f,_),ih(ga,_,l,r,t,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function ih(e,t,n,i,r,s,o){const a=Nl.distanceSqToPoint(e);if(a<n){const l=new q;Nl.closestPointToPoint(e,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class rh extends Kn{constructor(t,n,i,r,s,o,a,l,c){super(t,n,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class sh extends Kn{constructor(t,n,i,r,s,o,a,l,c,h=1026){if(h!==1026&&h!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===1026&&(i=1014),i===void 0&&h===1027&&(i=1020),super(null,r,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:n},this.magFilter=a!==void 0?a:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class Xi extends wn{constructor(t=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:i,heightSegments:r};const s=t/2,o=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=t/a,d=n/l,u=[],_=[],x=[],m=[];for(let p=0;p<h;p++){const C=p*d-o;for(let w=0;w<c;w++){const T=w*f-s;_.push(T,-C,0),x.push(0,0,1),m.push(w/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let C=0;C<a;C++){const w=C+c*p,T=C+c*(p+1),O=C+1+c*(p+1),A=C+1+c*p;u.push(w,T,A),u.push(T,O,A)}this.setIndex(u),this.setAttribute("position",new ei(_,3)),this.setAttribute("normal",new ei(x,3)),this.setAttribute("uv",new ei(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bl extends wn{constructor(t=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let c=0;const h=[],f=new q,d=new q,u=[],_=[],x=[],m=[];for(let p=0;p<=i;p++){const C=[],w=p/i;let T=0;p===0&&o===0?T=.5/n:p===i&&l===Math.PI&&(T=-.5/n);for(let O=0;O<=n;O++){const A=O/n;f.x=-t*Math.cos(r+A*s)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(r+A*s)*Math.sin(o+w*a),_.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(A+T,1-w),C.push(c++)}h.push(C)}for(let p=0;p<i;p++)for(let C=0;C<n;C++){const w=h[p][C+1],T=h[p][C],O=h[p+1][C],A=h[p+1][C+1];(p!==0||o>0)&&u.push(w,T,A),(p!==i-1||l<Math.PI)&&u.push(T,O,A)}this.setIndex(u),this.setAttribute("position",new ei(_,3)),this.setAttribute("normal",new ei(x,3)),this.setAttribute("uv",new ei(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rm extends Ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Pm extends Ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class oh extends Wu{constructor(t=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,o=i+t,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class Lm extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class ah{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const n=lh();t=(n-this.oldTime)/1e3,this.oldTime=n,this.elapsedTime+=t}return t}}function lh(){return performance.now()}function ch(e,t,n,i){const r=Dm(i);switch(n){case 1021:return e*t;case 1024:return e*t;case 1025:return e*t*2;case 1028:return e*t/r.components*r.byteLength;case 1029:return e*t/r.components*r.byteLength;case 1030:return e*t*2/r.components*r.byteLength;case 1031:return e*t*2/r.components*r.byteLength;case 1022:return e*t*3/r.components*r.byteLength;case 1023:return e*t*4/r.components*r.byteLength;case 1033:return e*t*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 33778:case 33779:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 35841:case 35843:return Math.max(e,16)*Math.max(t,8)/4;case 35840:case 35842:return Math.max(e,8)*Math.max(t,8)/2;case 36196:case 37492:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case 37496:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37808:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case 37809:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case 37810:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case 37811:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case 37812:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case 37813:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case 37814:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case 37815:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case 37816:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case 37817:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case 37818:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case 37819:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case 37820:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case 37821:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(e/4)*Math.ceil(t/4)*16;case 36283:case 36284:return Math.ceil(e/4)*Math.ceil(t/4)*8;case 36285:case 36286:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function Dm(e){switch(e){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"173"}})),typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="173");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uh(){let e=null,t=!1,n=null,i=null;function r(s,o){n(s,o),i=e.requestAnimationFrame(r)}return{start:function(){t!==!0&&n!==null&&(i=e.requestAnimationFrame(r),t=!0)},stop:function(){e.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){n=s},setContext:function(s){e=s}}}function Im(e){const t=new WeakMap;function n(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=e.createBuffer();e.bindBuffer(l,d),e.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=e.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=e.HALF_FLOAT:u=e.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=e.SHORT;else if(c instanceof Uint32Array)u=e.UNSIGNED_INT;else if(c instanceof Int32Array)u=e.INT;else if(c instanceof Int8Array)u=e.BYTE;else if(c instanceof Uint8Array)u=e.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=e.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(e.bindBuffer(c,a),f.length===0)e.bufferSubData(c,0,h);else{f.sort((u,_)=>u.start-_.start);let d=0;for(let u=1;u<f.length;u++){const _=f[d],x=f[u];x.start<=_.start+_.count+1?_.count=Math.max(_.count,x.start+x.count-_.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,_=f.length;u<_;u++){const x=f[u];e.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(e.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,km=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Gm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,i0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,s0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",h0=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,f0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,_0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,v0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,x0=`#ifdef USE_FOG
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
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,E0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,w0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R0=`BlinnPhongMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,I0=`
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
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
#endif`,U0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,N0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,O0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,z0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,G0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,V0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,H0=`#if defined( USE_POINTS_UV )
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
#endif`,W0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,X0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,q0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Y0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,j0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Z0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,J0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Q0=`#ifndef FLAT_SHADED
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
#endif`,eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ng=`#ifdef USE_NORMALMAP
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
#endif`,ig=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sg=`#ifdef USE_CLEARCOATMAP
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
#endif`,ag=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,pg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,xg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bg=`#ifdef USE_SPECULARMAP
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`;const fe={alphahash_fragment:Fm,alphahash_pars_fragment:Um,alphamap_fragment:Nm,alphamap_pars_fragment:Bm,alphatest_fragment:Om,alphatest_pars_fragment:km,aomap_fragment:zm,aomap_pars_fragment:Gm,batching_pars_vertex:Vm,batching_vertex:Hm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:$m,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Zm,clipping_planes_vertex:Jm,color_fragment:Qm,color_pars_fragment:t0,color_pars_vertex:e0,color_vertex:n0,common:i0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:s0,displacementmap_pars_vertex:o0,displacementmap_vertex:a0,emissivemap_fragment:l0,emissivemap_pars_fragment:c0,colorspace_fragment:u0,colorspace_pars_fragment:h0,envmap_fragment:d0,envmap_common_pars_fragment:f0,envmap_pars_fragment:p0,envmap_pars_vertex:m0,envmap_physical_pars_fragment:A0,envmap_vertex:g0,fog_vertex:_0,fog_pars_vertex:v0,fog_fragment:x0,fog_pars_fragment:y0,gradientmap_pars_fragment:M0,lightmap_pars_fragment:S0,lights_lambert_fragment:E0,lights_lambert_pars_fragment:b0,lights_pars_begin:T0,lights_toon_fragment:w0,lights_toon_pars_fragment:C0,lights_phong_fragment:R0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:I0,lights_fragment_maps:F0,lights_fragment_end:U0,logdepthbuf_fragment:N0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:O0,logdepthbuf_vertex:k0,map_fragment:z0,map_pars_fragment:G0,map_particle_fragment:V0,map_particle_pars_fragment:H0,metalnessmap_fragment:W0,metalnessmap_pars_fragment:X0,morphinstance_vertex:q0,morphcolor_vertex:Y0,morphnormal_vertex:$0,morphtarget_pars_vertex:j0,morphtarget_vertex:K0,normal_fragment_begin:Z0,normal_fragment_maps:J0,normal_pars_fragment:Q0,normal_pars_vertex:tg,normal_vertex:eg,normalmap_pars_fragment:ng,clearcoat_normal_fragment_begin:ig,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:sg,iridescence_pars_fragment:og,opaque_fragment:ag,packing:lg,premultiplied_alpha_fragment:cg,project_vertex:ug,dithering_fragment:hg,dithering_pars_fragment:dg,roughnessmap_fragment:fg,roughnessmap_pars_fragment:pg,shadowmap_pars_fragment:mg,shadowmap_pars_vertex:gg,shadowmap_vertex:_g,shadowmask_pars_fragment:vg,skinbase_vertex:xg,skinning_pars_vertex:yg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:Eg,specularmap_pars_fragment:bg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:wg,transmission_pars_fragment:Cg,uv_pars_fragment:Rg,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},Rt={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},qi={basic:{uniforms:Jn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Jn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Me(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Jn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Jn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Jn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new Me(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Jn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Jn([Rt.points,Rt.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Jn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Jn([Rt.common,Rt.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Jn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Jn([Rt.sprite,Rt.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Jn([Rt.common,Rt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Jn([Rt.lights,Rt.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};qi.physical={uniforms:Jn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const _a={r:0,b:0,g:0},Xr=new Wi,Ig=new fn;function Fg(e,t,n,i,r,s,o){const a=new Me(0);let l=s===!0?0:1,c,h,f=null,d=0,u=null;function _(w){let T=w.isScene===!0?w.background:null;return T&&T.isTexture&&(T=(w.backgroundBlurriness>0?n:t).get(T)),T}function x(w){let T=!1;const O=_(w);O===null?p(a,l):O&&O.isColor&&(p(O,1),T=!0);const A=e.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(e.autoClear||T)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function m(w,T){const O=_(T);O&&(O.isCubeTexture||O.mapping===306)?(h===void 0&&(h=new kn(new Mo(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:ws(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,I,V){this.matrixWorld.copyPosition(V.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Xr.copy(T.backgroundRotation),Xr.x*=-1,Xr.y*=-1,Xr.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&(Xr.y*=-1,Xr.z*=-1),h.material.uniforms.envMap.value=O,h.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ig.makeRotationFromEuler(Xr)),h.material.toneMapped=Ie.getTransfer(O.colorSpace)!==He,(f!==O||d!==O.version||u!==e.toneMapping)&&(h.material.needsUpdate=!0,f=O,d=O.version,u=e.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):O&&O.isTexture&&(c===void 0&&(c=new kn(new Xi(2,2),new Ye({name:"BackgroundMaterial",uniforms:ws(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=O,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Ie.getTransfer(O.colorSpace)!==He,O.matrixAutoUpdate===!0&&O.updateMatrix(),c.material.uniforms.uvTransform.value.copy(O.matrix),(f!==O||d!==O.version||u!==e.toneMapping)&&(c.material.needsUpdate=!0,f=O,d=O.version,u=e.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,T){w.getRGB(_a,Hu(e)),i.buffers.color.setClear(_a.r,_a.g,_a.b,T,o)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,T=1){a.set(w),l=T,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:x,addToRenderList:m,dispose:C}}function Ug(e,t){const n=e.getParameter(e.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(S,L,j,D,W){let G=!1;const Y=f(D,j,L);s!==Y&&(s=Y,c(s.object)),G=u(S,D,j,W),G&&_(S,D,j,W),W!==null&&t.update(W,e.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,T(S,L,j,D),W!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return e.createVertexArray()}function c(S){return e.bindVertexArray(S)}function h(S){return e.deleteVertexArray(S)}function f(S,L,j){const D=j.wireframe===!0;let W=i[S.id];W===void 0&&(W={},i[S.id]=W);let G=W[L.id];G===void 0&&(G={},W[L.id]=G);let Y=G[D];return Y===void 0&&(Y=d(l()),G[D]=Y),Y}function d(S){const L=[],j=[],D=[];for(let W=0;W<n;W++)L[W]=0,j[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:j,attributeDivisors:D,object:S,attributes:{},index:null}}function u(S,L,j,D){const W=s.attributes,G=L.attributes;let Y=0;const nt=j.getAttributes();for(const X in nt)if(nt[X].location>=0){const ft=W[X];let Mt=G[X];if(Mt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(Mt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(Mt=S.instanceColor)),ft===void 0||ft.attribute!==Mt||Mt&&ft.data!==Mt.data)return!0;Y++}return s.attributesNum!==Y||s.index!==D}function _(S,L,j,D){const W={},G=L.attributes;let Y=0;const nt=j.getAttributes();for(const X in nt)if(nt[X].location>=0){let ft=G[X];ft===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(ft=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(ft=S.instanceColor));const Mt={};Mt.attribute=ft,ft&&ft.data&&(Mt.data=ft.data),W[X]=Mt,Y++}s.attributes=W,s.attributesNum=Y,s.index=D}function x(){const S=s.newAttributes;for(let L=0,j=S.length;L<j;L++)S[L]=0}function m(S){p(S,0)}function p(S,L){const j=s.newAttributes,D=s.enabledAttributes,W=s.attributeDivisors;j[S]=1,D[S]===0&&(e.enableVertexAttribArray(S),D[S]=1),W[S]!==L&&(e.vertexAttribDivisor(S,L),W[S]=L)}function C(){const S=s.newAttributes,L=s.enabledAttributes;for(let j=0,D=L.length;j<D;j++)L[j]!==S[j]&&(e.disableVertexAttribArray(j),L[j]=0)}function w(S,L,j,D,W,G,Y){Y===!0?e.vertexAttribIPointer(S,L,j,W,G):e.vertexAttribPointer(S,L,j,D,W,G)}function T(S,L,j,D){x();const W=D.attributes,G=j.getAttributes(),Y=L.defaultAttributeValues;for(const nt in G){const X=G[nt];if(X.location>=0){let at=W[nt];if(at===void 0&&(nt==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),nt==="instanceColor"&&S.instanceColor&&(at=S.instanceColor)),at!==void 0){const ft=at.normalized,Mt=at.itemSize,Lt=t.get(at);if(Lt===void 0)continue;const ee=Lt.buffer,et=Lt.type,_t=Lt.bytesPerElement,gt=et===e.INT||et===e.UNSIGNED_INT||at.gpuType===1013;if(at.isInterleavedBufferAttribute){const pt=at.data,At=pt.stride,Dt=at.offset;if(pt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<X.locationSize;Ht++)p(X.location+Ht,pt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let Ht=0;Ht<X.locationSize;Ht++)m(X.location+Ht);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let Ht=0;Ht<X.locationSize;Ht++)w(X.location+Ht,Mt/X.locationSize,et,ft,At*_t,(Dt+Mt/X.locationSize*Ht)*_t,gt)}else{if(at.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)p(X.location+pt,at.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let pt=0;pt<X.locationSize;pt++)m(X.location+pt);e.bindBuffer(e.ARRAY_BUFFER,ee);for(let pt=0;pt<X.locationSize;pt++)w(X.location+pt,Mt/X.locationSize,et,ft,Mt*_t,Mt/X.locationSize*pt*_t,gt)}}else if(Y!==void 0){const ft=Y[nt];if(ft!==void 0)switch(ft.length){case 2:e.vertexAttrib2fv(X.location,ft);break;case 3:e.vertexAttrib3fv(X.location,ft);break;case 4:e.vertexAttrib4fv(X.location,ft);break;default:e.vertexAttrib1fv(X.location,ft)}}}}C()}function O(){V();for(const S in i){const L=i[S];for(const j in L){const D=L[j];for(const W in D)h(D[W].object),delete D[W];delete L[j]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const L=i[S.id];for(const j in L){const D=L[j];for(const W in D)h(D[W].object),delete D[W];delete L[j]}delete i[S.id]}function I(S){for(const L in i){const j=i[L];if(j[S.id]===void 0)continue;const D=j[S.id];for(const W in D)h(D[W].object),delete D[W];delete j[S.id]}}function V(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:V,resetDefaultState:b,dispose:O,releaseStatesOfGeometry:A,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:C}}function Ng(e,t,n){let i;function r(c){i=c}function s(c,h){e.drawArrays(i,c,h),n.update(h,i,1)}function o(c,h,f){f!==0&&(e.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let u=0;for(let _=0;_<f;_++)u+=h[_];n.update(u,i,1)}function l(c,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let _=0;_<c.length;_++)o(c[_],h[_],d[_]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=h[x]*d[x];n.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Bg(e,t,n,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");r=e.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==1023&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const V=I===1016&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==1009&&i.convert(I)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==1015&&!V)}function l(I){if(I==="highp"){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=n.logarithmicDepthBuffer===!0,d=n.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),_=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=e.getParameter(e.MAX_TEXTURE_SIZE),m=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),p=e.getParameter(e.MAX_VERTEX_ATTRIBS),C=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),w=e.getParameter(e.MAX_VARYING_VECTORS),T=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),O=_>0,A=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:C,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:O,maxSamples:A}}function Og(e){const t=this;let n=null,i=0,r=!1,s=!1;const o=new Hr,a=new de,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||i!==0||r;return r=d,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,u){const _=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=e.get(f);if(!r||_===null||_.length===0||s&&!m)s?h(null):c();else{const C=s?0:i,w=C*4;let T=p.clippingState||null;l.value=T,T=h(_,d,w,u);for(let O=0;O!==w;++O)T[O]=n[O];p.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,_){const x=f!==null?f.length:0;let m=null;if(x!==0){if(m=l.value,_!==!0||m===null){const p=u+x*4,C=d.matrixWorldInverse;a.getNormalMatrix(C),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,T=u;w!==x;++w,T+=4)o.copy(f[w]).applyMatrix4(C,a),o.normal.toArray(m,T),m[T+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function kg(e){let t=new WeakMap;function n(o,a){return a===303?o.mapping=301:a===304&&(o.mapping=302),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===303||a===304)if(t.has(o)){const l=t.get(o).texture;return n(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new Em(l.height);return c.fromEquirectangularTexture(e,o),t.set(o,c),o.addEventListener("dispose",r),n(c.texture,o.mapping)}else return null}}return o}function r(o){const a=o.target;a.removeEventListener("dispose",r);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}const Ds=4,hh=[.125,.215,.35,.446,.526,.582],qr=20,Ol=new oh,dh=new Me;let kl=null,zl=0,Gl=0,Vl=!1;const Yr=(1+Math.sqrt(5))/2,Is=1/Yr,fh=[new q(-Yr,Is,0),new q(Yr,Is,0),new q(-Is,0,Yr),new q(Is,0,Yr),new q(0,Yr,-Is),new q(0,Yr,Is),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class ph{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,i=.1,r=100){kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),n>0&&this._blur(s,0,0,n),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(kl,zl,Gl),this._renderer.xr.enabled=Vl,t.scissorTest=!1,va(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===301||t.mapping===302?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),kl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Gl=this._renderer.getActiveMipmapLevel(),Vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:hs,depthBuffer:!1},r=mh(t,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,n,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zg(s)),this._blurMaterial=Gg(s,t,n)}return r}_compileMaterial(t){const n=new kn(this._lodPlanes[0],t);this._renderer.compile(n,Ol)}_sceneToCubeUV(t,n,i,r){const a=new fi(90,1,n,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(dh),h.toneMapping=0,h.autoClear=!1;const u=new ta({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),_=new kn(new Mo,u);let x=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(dh),x=!0);for(let p=0;p<6;p++){const C=p%3;C===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):C===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const w=this._cubeSize;va(r,C*w,p>2?w:0,w,w),h.setRenderTarget(r),x&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=m}_textureToCubeUV(t,n){const i=this._renderer,r=t.mapping===301||t.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());const s=r?this._cubemapMaterial:this._equirectMaterial,o=new kn(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;const l=this._cubeSize;va(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(o,Ol)}_applyPMREM(t){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=fh[(r-s-1)%fh.length];this._blur(t,s-1,s,o,a)}n.autoClear=i}_blur(t,n,i,r,s){const o=this._pingPongRenderTarget;this._halfBlur(t,o,n,i,r,"latitudinal",s),this._halfBlur(o,t,i,i,r,"longitudinal",s)}_halfBlur(t,n,i,r,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new kn(this._lodPlanes[r],c),d=c.uniforms,u=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*qr-1),x=s/_,m=isFinite(s)?1+Math.floor(h*x):qr;m>qr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qr}`);const p=[];let C=0;for(let I=0;I<qr;++I){const V=I/x,b=Math.exp(-V*V/2);p.push(b),I===0?C+=b:I<m&&(C+=2*b)}for(let I=0;I<p.length;I++)p[I]=p[I]/C;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:w}=this;d.dTheta.value=_,d.mipInt.value=w-i;const T=this._sizeLods[r],O=3*T*(r>w-Ds?r-w+Ds:0),A=4*(this._cubeSize-T);va(n,O,A,3*T,2*T),l.setRenderTarget(n),l.render(f,Ol)}}function zg(e){const t=[],n=[],i=[];let r=e;const s=e-Ds+1+hh.length;for(let o=0;o<s;o++){const a=Math.pow(2,r);n.push(a);let l=1/a;o>e-Ds?l=hh[o-e+Ds-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,_=6,x=3,m=2,p=1,C=new Float32Array(x*_*u),w=new Float32Array(m*_*u),T=new Float32Array(p*_*u);for(let A=0;A<u;A++){const I=A%3*2/3-1,V=A>2?0:-1,b=[I,V,0,I+2/3,V,0,I+2/3,V+1,0,I,V,0,I+2/3,V+1,0,I,V+1,0];C.set(b,x*_*A),w.set(d,m*_*A);const S=[A,A,A,A,A,A];T.set(S,p*_*A)}const O=new wn;O.setAttribute("position",new me(C,x)),O.setAttribute("uv",new me(w,m)),O.setAttribute("faceIndex",new me(T,p)),t.push(O),r>Ds&&r--}return{lodPlanes:t,sizeLods:n,sigmas:i}}function mh(e,t,n){const i=new Ti(e,t,n);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function va(e,t,n,i,r){e.viewport.set(t,n,i,r),e.scissor.set(t,n,i,r)}function Gg(e,t,n){const i=new Float32Array(qr),r=new q(0,1,0);return new Ye({name:"SphericalGaussianBlur",defines:{n:qr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function gh(){return new Ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _h(){return new Ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Vg(e){let t=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===303||l===304,h=l===301||l===302;if(c||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new ph(e)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return c&&u&&u.height>0||h&&u&&r(u)?(n===null&&(n=new ph(e)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:o}}function Hg(e){const t={};function n(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=e.getExtension("WEBGL_depth_texture")||e.getExtension("MOZ_WEBGL_depth_texture")||e.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=e.getExtension("EXT_texture_filter_anisotropic")||e.getExtension("MOZ_EXT_texture_filter_anisotropic")||e.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=e.getExtension("WEBGL_compressed_texture_s3tc")||e.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=e.getExtension("WEBGL_compressed_texture_pvrtc")||e.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=e.getExtension(i)}return t[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&fs("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Wg(e,t,n,i){const r={},s=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",o),delete r[d.id];const u=s.get(d);u&&(t.remove(u),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const u in d)t.update(d[u],e.ARRAY_BUFFER)}function c(f){const d=[],u=f.index,_=f.attributes.position;let x=0;if(u!==null){const C=u.array;x=u.version;for(let w=0,T=C.length;w<T;w+=3){const O=C[w+0],A=C[w+1],I=C[w+2];d.push(O,A,A,I,I,O)}}else if(_!==void 0){const C=_.array;x=_.version;for(let w=0,T=C.length/3-1;w<T;w+=3){const O=w+0,A=w+1,I=w+2;d.push(O,A,A,I,I,O)}}else return;const m=new(Mu(d)?ku:Ou)(d,1);m.version=x;const p=s.get(f);p&&t.remove(p),s.set(f,m)}function h(f){const d=s.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function Xg(e,t,n){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,u){e.drawElements(i,u,s,d*o),n.update(u,i,1)}function c(d,u,_){_!==0&&(e.drawElementsInstanced(i,u,s,d*o,_),n.update(u,i,_))}function h(d,u,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,_);let m=0;for(let p=0;p<_;p++)m+=u[p];n.update(m,i,1)}function f(d,u,_,x){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,s,d,0,x,0,_);let p=0;for(let C=0;C<_;C++)p+=u[C]*x[C];n.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function qg(e){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case e.TRIANGLES:n.triangles+=a*(s/3);break;case e.LINES:n.lines+=a*(s/2);break;case e.LINE_STRIP:n.lines+=a*(s-1);break;case e.LINE_LOOP:n.lines+=a*s;break;case e.POINTS:n.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:r,update:i}}function Yg(e,t,n){const i=new WeakMap,r=new _n;function s(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let b=function(){I.dispose(),i.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],C=a.morphAttributes.color||[];let w=0;u===!0&&(w=1),_===!0&&(w=2),x===!0&&(w=3);let T=a.attributes.position.count*w,O=1;T>t.maxTextureSize&&(O=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const A=new Float32Array(T*O*4*f),I=new Au(A,T,O,f);I.type=1015,I.needsUpdate=!0;const V=w*4;for(let S=0;S<f;S++){const L=m[S],j=p[S],D=C[S],W=T*O*4*S;for(let G=0;G<L.count;G++){const Y=G*V;u===!0&&(r.fromBufferAttribute(L,G),A[W+Y+0]=r.x,A[W+Y+1]=r.y,A[W+Y+2]=r.z,A[W+Y+3]=0),_===!0&&(r.fromBufferAttribute(j,G),A[W+Y+4]=r.x,A[W+Y+5]=r.y,A[W+Y+6]=r.z,A[W+Y+7]=0),x===!0&&(r.fromBufferAttribute(D,G),A[W+Y+8]=r.x,A[W+Y+9]=r.y,A[W+Y+10]=r.z,A[W+Y+11]=D.itemSize===4?r.w:1)}}d={count:f,texture:I,size:new pe(T,O)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(e,"morphTexture",o.morphTexture,n);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];const _=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(e,"morphTargetBaseInfluence",_),l.getUniforms().setValue(e,"morphTargetInfluences",c)}l.getUniforms().setValue(e,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(e,"morphTargetsTextureSize",d.size)}return{update:s}}function $g(e,t,n,i){let r=new WeakMap;function s(l){const c=i.render.frame,h=l.geometry,f=t.get(l,h);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,e.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,e.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:s,dispose:o}}const vh=new Kn,xh=new sh(1,1),yh=new Au,Mh=new am,Sh=new Yu,Eh=[],bh=[],Th=new Float32Array(16),Ah=new Float32Array(9),wh=new Float32Array(4);function Fs(e,t,n){const i=e[0];if(i<=0||i>0)return e;const r=t*n;let s=Eh[r];if(s===void 0&&(s=new Float32Array(r),Eh[r]=s),t!==0){i.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=n,e[o].toArray(s,a)}return s}function Cn(e,t){if(e.length!==t.length)return!1;for(let n=0,i=e.length;n<i;n++)if(e[n]!==t[n])return!1;return!0}function Rn(e,t){for(let n=0,i=t.length;n<i;n++)e[n]=t[n]}function xa(e,t){let n=bh[t];n===void 0&&(n=new Int32Array(t),bh[t]=n);for(let i=0;i!==t;++i)n[i]=e.allocateTextureUnit();return n}function jg(e,t){const n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kg(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2fv(this.addr,t),Rn(n,t)}}function Zg(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cn(n,t))return;e.uniform3fv(this.addr,t),Rn(n,t)}}function Jg(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4fv(this.addr,t),Rn(n,t)}}function Qg(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Cn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Rn(n,t)}else{if(Cn(n,i))return;wh.set(i),e.uniformMatrix2fv(this.addr,!1,wh),Rn(n,i)}}function t1(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Cn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Rn(n,t)}else{if(Cn(n,i))return;Ah.set(i),e.uniformMatrix3fv(this.addr,!1,Ah),Rn(n,i)}}function e1(e,t){const n=this.cache,i=t.elements;if(i===void 0){if(Cn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Rn(n,t)}else{if(Cn(n,i))return;Th.set(i),e.uniformMatrix4fv(this.addr,!1,Th),Rn(n,i)}}function n1(e,t){const n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function i1(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2iv(this.addr,t),Rn(n,t)}}function r1(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cn(n,t))return;e.uniform3iv(this.addr,t),Rn(n,t)}}function s1(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4iv(this.addr,t),Rn(n,t)}}function o1(e,t){const n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function a1(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cn(n,t))return;e.uniform2uiv(this.addr,t),Rn(n,t)}}function l1(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cn(n,t))return;e.uniform3uiv(this.addr,t),Rn(n,t)}}function c1(e,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cn(n,t))return;e.uniform4uiv(this.addr,t),Rn(n,t)}}function u1(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r);let s;this.type===e.SAMPLER_2D_SHADOW?(xh.compareFunction=515,s=xh):s=vh,n.setTexture2D(t||s,r)}function h1(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(t||Mh,r)}function d1(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(t||Sh,r)}function f1(e,t,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(e.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(t||yh,r)}function p1(e){switch(e){case 5126:return jg;case 35664:return Kg;case 35665:return Zg;case 35666:return Jg;case 35674:return Qg;case 35675:return t1;case 35676:return e1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return r1;case 35669:case 35673:return s1;case 5125:return o1;case 36294:return a1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return h1;case 35680:case 36300:case 36308:case 36293:return d1;case 36289:case 36303:case 36311:case 36292:return f1}}function m1(e,t){e.uniform1fv(this.addr,t)}function g1(e,t){const n=Fs(t,this.size,2);e.uniform2fv(this.addr,n)}function _1(e,t){const n=Fs(t,this.size,3);e.uniform3fv(this.addr,n)}function v1(e,t){const n=Fs(t,this.size,4);e.uniform4fv(this.addr,n)}function x1(e,t){const n=Fs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y1(e,t){const n=Fs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function M1(e,t){const n=Fs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function S1(e,t){e.uniform1iv(this.addr,t)}function E1(e,t){e.uniform2iv(this.addr,t)}function b1(e,t){e.uniform3iv(this.addr,t)}function T1(e,t){e.uniform4iv(this.addr,t)}function A1(e,t){e.uniform1uiv(this.addr,t)}function w1(e,t){e.uniform2uiv(this.addr,t)}function C1(e,t){e.uniform3uiv(this.addr,t)}function R1(e,t){e.uniform4uiv(this.addr,t)}function P1(e,t,n){const i=this.cache,r=t.length,s=xa(n,r);Cn(i,s)||(e.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)n.setTexture2D(t[o]||vh,s[o])}function L1(e,t,n){const i=this.cache,r=t.length,s=xa(n,r);Cn(i,s)||(e.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)n.setTexture3D(t[o]||Mh,s[o])}function D1(e,t,n){const i=this.cache,r=t.length,s=xa(n,r);Cn(i,s)||(e.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)n.setTextureCube(t[o]||Sh,s[o])}function I1(e,t,n){const i=this.cache,r=t.length,s=xa(n,r);Cn(i,s)||(e.uniform1iv(this.addr,s),Rn(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(t[o]||yh,s[o])}function F1(e){switch(e){case 5126:return m1;case 35664:return g1;case 35665:return _1;case 35666:return v1;case 35674:return x1;case 35675:return y1;case 35676:return M1;case 5124:case 35670:return S1;case 35667:case 35671:return E1;case 35668:case 35672:return b1;case 35669:case 35673:return T1;case 5125:return A1;case 36294:return w1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return L1;case 35680:case 36300:case 36308:case 36293:return D1;case 36289:case 36303:case 36311:case 36292:return I1}}class U1{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.setValue=p1(n.type)}}class N1{constructor(t,n,i){this.id=t,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=F1(n.type)}}class B1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(t,n[a.id],i)}}}const Wl=/(\w+)(\])?(\[|\.)?/g;function Ch(e,t){e.seq.push(t),e.map[t.id]=t}function O1(e,t,n){const i=e.name,r=i.length;for(Wl.lastIndex=0;;){const s=Wl.exec(i),o=Wl.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ch(n,c===void 0?new U1(a,e,t):new N1(a,e,t));break}else{let f=n.map[a];f===void 0&&(f=new B1(a),Ch(n,f)),n=f}}}class ya{constructor(t,n){this.seq=[],this.map={};const i=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(n,r),o=t.getUniformLocation(n,s.name);O1(s,o,this)}}setValue(t,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(t,i,r)}setOptional(t,n,i){const r=n[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,n){const i=[];for(let r=0,s=t.length;r!==s;++r){const o=t[r];o.id in n&&i.push(o)}return i}}function Rh(e,t,n){const i=e.createShader(t);return e.shaderSource(i,n),e.compileShader(i),i}const k1=37297;let z1=0;function G1(e,t){const n=e.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const Ph=new de;function V1(e){Ie._getMatrix(Ph,Ie.workingColorSpace,e);const t=`mat3( ${Ph.elements.map(n=>n.toFixed(4))} )`;switch(Ie.getTransfer(e)){case Wo:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",e),[t,"LinearTransferOETF"]}}function Lh(e,t,n){const i=e.getShaderParameter(t,e.COMPILE_STATUS),r=e.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const o=parseInt(s[1]);return n.toUpperCase()+`

`+r+`

`+G1(e.getShaderSource(t),o)}else return r}function H1(e,t){const n=V1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function W1(e,t){let n;switch(t){case 1:n="Linear";break;case 2:n="Reinhard";break;case 3:n="Cineon";break;case 4:n="ACESFilmic";break;case 6:n="AgX";break;case 7:n="Neutral";break;case 5:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+e+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ma=new q;function X1(){Ie.getLuminanceCoefficients(Ma);const e=Ma.x.toFixed(4),t=Ma.y.toFixed(4),n=Ma.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${e}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q1(e){return[e.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",e.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Eo).join(`
`)}function Y1(e){const t=[];for(const n in e){const i=e[n];i!==!1&&t.push("#define "+n+" "+i)}return t.join(`
`)}function $1(e,t){const n={},i=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=e.getActiveAttrib(t,r),o=s.name;let a=1;s.type===e.FLOAT_MAT2&&(a=2),s.type===e.FLOAT_MAT3&&(a=3),s.type===e.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:e.getAttribLocation(t,o),locationSize:a}}return n}function Eo(e){return e!==""}function Dh(e,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ih(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const j1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(e){return e.replace(j1,Z1)}const K1=new Map;function Z1(e,t){let n=fe[t];if(n===void 0){const i=K1.get(t);if(i!==void 0)n=fe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Xl(n)}const J1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(e){return e.replace(J1,Q1)}function Q1(e,t,n,i){let r="";for(let s=parseInt(t);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Uh(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision==="highp"?t+=`
#define HIGH_PRECISION`:e.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:e.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function t_(e){let t="SHADOWMAP_TYPE_BASIC";return e.shadowMapType===1?t="SHADOWMAP_TYPE_PCF":e.shadowMapType===2?t="SHADOWMAP_TYPE_PCF_SOFT":e.shadowMapType===3&&(t="SHADOWMAP_TYPE_VSM"),t}function e_(e){let t="ENVMAP_TYPE_CUBE";if(e.envMap)switch(e.envMapMode){case 301:case 302:t="ENVMAP_TYPE_CUBE";break;case 306:t="ENVMAP_TYPE_CUBE_UV";break}return t}function n_(e){let t="ENVMAP_MODE_REFLECTION";if(e.envMap)switch(e.envMapMode){case 302:t="ENVMAP_MODE_REFRACTION";break}return t}function i_(e){let t="ENVMAP_BLENDING_NONE";if(e.envMap)switch(e.combine){case 0:t="ENVMAP_BLENDING_MULTIPLY";break;case 1:t="ENVMAP_BLENDING_MIX";break;case 2:t="ENVMAP_BLENDING_ADD";break}return t}function r_(e){const t=e.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function s_(e,t,n,i){const r=e.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=t_(n),c=e_(n),h=n_(n),f=i_(n),d=r_(n),u=q1(n),_=Y1(s),x=r.createProgram();let m,p,C=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Eo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_].filter(Eo).join(`
`),p.length>0&&(p+=`
`)):(m=[Uh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Eo).join(`
`),p=[Uh(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,_,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",n.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==0?"#define TONE_MAPPING":"",n.toneMapping!==0?fe.tonemapping_pars_fragment:"",n.toneMapping!==0?W1("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,H1("linearToOutputTexel",n.outputColorSpace),X1(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Eo).join(`
`)),o=Xl(o),o=Dh(o,n),o=Ih(o,n),a=Xl(a),a=Dh(a,n),a=Ih(a,n),o=Fh(o),a=Fh(a),n.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",n.glslVersion===yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=C+m+o,T=C+p+a,O=Rh(r,r.VERTEX_SHADER,w),A=Rh(r,r.FRAGMENT_SHADER,T);r.attachShader(x,O),r.attachShader(x,A),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(L){if(e.debug.checkShaderErrors){const j=r.getProgramInfoLog(x).trim(),D=r.getShaderInfoLog(O).trim(),W=r.getShaderInfoLog(A).trim();let G=!0,Y=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(G=!1,typeof e.debug.onShaderError=="function")e.debug.onShaderError(r,x,O,A);else{const nt=Lh(r,O,"vertex"),X=Lh(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+j+`
`+nt+`
`+X)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(D===""||W==="")&&(Y=!1);Y&&(L.diagnostics={runnable:G,programLog:j,vertexShader:{log:D,prefix:m},fragmentShader:{log:W,prefix:p}})}r.deleteShader(O),r.deleteShader(A),V=new ya(r,x),b=$1(r,x)}let V;this.getUniforms=function(){return V===void 0&&I(this),V};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let S=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,k1)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=z1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=O,this.fragmentShader=A,this}let o_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(n),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let i=n.get(t);return i===void 0&&(i=new Set,n.set(t,i)),i}_getShaderStage(t){const n=this.shaderCache;let i=n.get(t);return i===void 0&&(i=new l_(t),n.set(t,i)),i}}class l_{constructor(t){this.id=o_++,this.code=t,this.usedTimes=0}}function c_(e,t,n,i,r,s,o){const a=new Pu,l=new a_,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let u=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,S,L,j,D){const W=j.fog,G=D.geometry,Y=b.isMeshStandardMaterial?j.environment:null,nt=(b.isMeshStandardMaterial?n:t).get(b.envMap||Y),X=nt&&nt.mapping===306?nt.image.height:null,at=_[b.type];b.precision!==null&&(u=r.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const ft=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Mt=ft!==void 0?ft.length:0;let Lt=0;G.morphAttributes.position!==void 0&&(Lt=1),G.morphAttributes.normal!==void 0&&(Lt=2),G.morphAttributes.color!==void 0&&(Lt=3);let ee,et,_t,gt;if(at){const zt=qi[at];ee=zt.vertexShader,et=zt.fragmentShader}else ee=b.vertexShader,et=b.fragmentShader,l.update(b),_t=l.getVertexShaderID(b),gt=l.getFragmentShaderID(b);const pt=e.getRenderTarget(),At=e.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,Ht=D.isBatchedMesh===!0,Ae=!!b.map,Se=!!b.matcap,Jt=!!nt,v=!!b.aoMap,Et=!!b.lightMap,ht=!!b.bumpMap,yt=!!b.normalMap,ot=!!b.displacementMap,Tt=!!b.emissiveMap,F=!!b.metalnessMap,y=!!b.roughnessMap,g=b.anisotropy>0,P=b.clearcoat>0,K=b.dispersion>0,$=b.iridescence>0,z=b.sheen>0,st=b.transmission>0,it=g&&!!b.anisotropyMap,rt=P&&!!b.clearcoatMap,Gt=P&&!!b.clearcoatNormalMap,lt=P&&!!b.clearcoatRoughnessMap,ct=$&&!!b.iridescenceMap,xt=$&&!!b.iridescenceThicknessMap,Ot=z&&!!b.sheenColorMap,wt=z&&!!b.sheenRoughnessMap,re=!!b.specularMap,ie=!!b.specularColorMap,Pt=!!b.specularIntensityMap,E=st&&!!b.transmissionMap,Z=st&&!!b.thicknessMap,k=!!b.gradientMap,Q=!!b.alphaMap,ut=b.alphaTest>0,mt=!!b.alphaHash,It=!!b.extensions;let se=0;b.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(se=e.toneMapping);const Kt={shaderID:at,shaderType:b.type,shaderName:b.name,vertexShader:ee,fragmentShader:et,defines:b.defines,customVertexShaderID:_t,customFragmentShaderID:gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Ht,batchingColor:Ht&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:pt===null?e.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:hs,alphaToCoverage:!!b.alphaToCoverage,map:Ae,matcap:Se,envMap:Jt,envMapMode:Jt&&nt.mapping,envMapCubeUVHeight:X,aoMap:v,lightMap:Et,bumpMap:ht,normalMap:yt,displacementMap:d&&ot,emissiveMap:Tt,normalMapObjectSpace:yt&&b.normalMapType===1,normalMapTangentSpace:yt&&b.normalMapType===0,metalnessMap:F,roughnessMap:y,anisotropy:g,anisotropyMap:it,clearcoat:P,clearcoatMap:rt,clearcoatNormalMap:Gt,clearcoatRoughnessMap:lt,dispersion:K,iridescence:$,iridescenceMap:ct,iridescenceThicknessMap:xt,sheen:z,sheenColorMap:Ot,sheenRoughnessMap:wt,specularMap:re,specularColorMap:ie,specularIntensityMap:Pt,transmission:st,transmissionMap:E,thicknessMap:Z,gradientMap:k,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:Q,alphaTest:ut,alphaHash:mt,combine:b.combine,mapUv:Ae&&x(b.map.channel),aoMapUv:v&&x(b.aoMap.channel),lightMapUv:Et&&x(b.lightMap.channel),bumpMapUv:ht&&x(b.bumpMap.channel),normalMapUv:yt&&x(b.normalMap.channel),displacementMapUv:ot&&x(b.displacementMap.channel),emissiveMapUv:Tt&&x(b.emissiveMap.channel),metalnessMapUv:F&&x(b.metalnessMap.channel),roughnessMapUv:y&&x(b.roughnessMap.channel),anisotropyMapUv:it&&x(b.anisotropyMap.channel),clearcoatMapUv:rt&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(b.sheenRoughnessMap.channel),specularMapUv:re&&x(b.specularMap.channel),specularColorMapUv:ie&&x(b.specularColorMap.channel),specularIntensityMapUv:Pt&&x(b.specularIntensityMap.channel),transmissionMapUv:E&&x(b.transmissionMap.channel),thicknessMapUv:Z&&x(b.thicknessMap.channel),alphaMapUv:Q&&x(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(yt||g),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(Ae||Q),fog:!!W,useFog:b.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:At,skinning:D.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Mt,morphTextureStride:Lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:e.shadowMap.enabled&&L.length>0,shadowMapType:e.shadowMap.type,toneMapping:se,decodeVideoTexture:Ae&&b.map.isVideoTexture===!0&&Ie.getTransfer(b.map.colorSpace)===He,decodeVideoTextureEmissive:Tt&&b.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(b.emissiveMap.colorSpace)===He,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:It&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&b.extensions.multiDraw===!0||Ht)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const L in b.defines)S.push(L),S.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(C(S,b),w(S,b),S.push(e.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function C(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function w(b,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),b.push(a.mask)}function T(b){const S=_[b.type];let L;if(S){const j=qi[S];L=ca.clone(j.uniforms)}else L=b.uniforms;return L}function O(b,S){let L;for(let j=0,D=h.length;j<D;j++){const W=h[j];if(W.cacheKey===S){L=W,++L.usedTimes;break}}return L===void 0&&(L=new s_(e,S,b,s),h.push(L)),L}function A(b){if(--b.usedTimes===0){const S=h.indexOf(b);h[S]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:T,acquireProgram:O,releaseProgram:A,releaseShaderCache:I,programs:h,dispose:V}}function u_(){let e=new WeakMap;function t(o){return e.has(o)}function n(o){let a=e.get(o);return a===void 0&&(a={},e.set(o,a)),a}function i(o){e.delete(o)}function r(o,a,l){e.get(o)[a]=l}function s(){e=new WeakMap}return{has:t,get:n,remove:i,update:r,dispose:s}}function h_(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.material.id!==t.material.id?e.material.id-t.material.id:e.z!==t.z?e.z-t.z:e.id-t.id}function Nh(e,t){return e.groupOrder!==t.groupOrder?e.groupOrder-t.groupOrder:e.renderOrder!==t.renderOrder?e.renderOrder-t.renderOrder:e.z!==t.z?t.z-e.z:e.id-t.id}function Bh(){const e=[];let t=0;const n=[],i=[],r=[];function s(){t=0,n.length=0,i.length=0,r.length=0}function o(f,d,u,_,x,m){let p=e[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:_,renderOrder:f.renderOrder,z:x,group:m},e[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=_,p.renderOrder=f.renderOrder,p.z=x,p.group=m),t++,p}function a(f,d,u,_,x,m){const p=o(f,d,u,_,x,m);u.transmission>0?i.push(p):u.transparent===!0?r.push(p):n.push(p)}function l(f,d,u,_,x,m){const p=o(f,d,u,_,x,m);u.transmission>0?i.unshift(p):u.transparent===!0?r.unshift(p):n.unshift(p)}function c(f,d){n.length>1&&n.sort(f||h_),i.length>1&&i.sort(d||Nh),r.length>1&&r.sort(d||Nh)}function h(){for(let f=t,d=e.length;f<d;f++){const u=e[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function d_(){let e=new WeakMap;function t(i,r){const s=e.get(i);let o;return s===void 0?(o=new Bh,e.set(i,[o])):r>=s.length?(o=new Bh,s.push(o)):o=s[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}function f_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new q,color:new Me};break;case"SpotLight":n={position:new q,direction:new q,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new q,color:new Me,distance:0,decay:0};break;case"HemisphereLight":n={direction:new q,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":n={color:new Me,position:new q,halfWidth:new q,halfHeight:new q};break}return e[t.id]=n,n}}}function p_(){const e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return e[t.id]=n,n}}}let m_=0;function g_(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+(t.map?1:0)-(e.map?1:0)}function __(e){const t=new f_,n=p_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const r=new q,s=new fn,o=new fn;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,_=0,x=0,m=0,p=0,C=0,w=0,T=0,O=0,A=0,I=0;c.sort(g_);for(let b=0,S=c.length;b<S;b++){const L=c[b],j=L.color,D=L.intensity,W=L.distance,G=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=j.r*D,f+=j.g*D,d+=j.b*D;else if(L.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(L.sh.coefficients[Y],D);I++}else if(L.isDirectionalLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const nt=L.shadow,X=n.get(L);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,i.directionalShadow[u]=X,i.directionalShadowMap[u]=G,i.directionalShadowMatrix[u]=L.shadow.matrix,C++}i.directional[u]=Y,u++}else if(L.isSpotLight){const Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(j).multiplyScalar(D),Y.distance=W,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,i.spot[x]=Y;const nt=L.shadow;if(L.map&&(i.spotLightMap[O]=L.map,O++,nt.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[x]=nt.matrix,L.castShadow){const X=n.get(L);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,i.spotShadow[x]=X,i.spotShadowMap[x]=G,T++}x++}else if(L.isRectAreaLight){const Y=t.get(L);Y.color.copy(j).multiplyScalar(D),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=Y,m++}else if(L.isPointLight){const Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){const nt=L.shadow,X=n.get(L);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,X.shadowCameraNear=nt.camera.near,X.shadowCameraFar=nt.camera.far,i.pointShadow[_]=X,i.pointShadowMap[_]=G,i.pointShadowMatrix[_]=L.shadow.matrix,w++}i.point[_]=Y,_++}else if(L.isHemisphereLight){const Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(D),Y.groundColor.copy(L.groundColor).multiplyScalar(D),i.hemi[p]=Y,p++}}m>0&&(e.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const V=i.hash;(V.directionalLength!==u||V.pointLength!==_||V.spotLength!==x||V.rectAreaLength!==m||V.hemiLength!==p||V.numDirectionalShadows!==C||V.numPointShadows!==w||V.numSpotShadows!==T||V.numSpotMaps!==O||V.numLightProbes!==I)&&(i.directional.length=u,i.spot.length=x,i.rectArea.length=m,i.point.length=_,i.hemi.length=p,i.directionalShadow.length=C,i.directionalShadowMap.length=C,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=C,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=T+O-A,i.spotLightMap.length=O,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=I,V.directionalLength=u,V.pointLength=_,V.spotLength=x,V.rectAreaLength=m,V.hemiLength=p,V.numDirectionalShadows=C,V.numPointShadows=w,V.numSpotShadows=T,V.numSpotMaps=O,V.numLightProbes=I,i.version=m_++)}function l(c,h){let f=0,d=0,u=0,_=0,x=0;const m=h.matrixWorldInverse;for(let p=0,C=c.length;p<C;p++){const w=c[p];if(w.isDirectionalLight){const T=i.directional[f];T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),f++}else if(w.isSpotLight){const T=i.spot[u];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(m),u++}else if(w.isRectAreaLight){const T=i.rectArea[_];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(w.isPointLight){const T=i.point[d];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){const T=i.hemi[x];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Oh(e){const t=new __(e),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function s(h){n.push(h)}function o(h){i.push(h)}function a(){t.setup(n)}function l(h){t.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function v_(e){let t=new WeakMap;function n(r,s=0){const o=t.get(r);let a;return o===void 0?(a=new Oh(e),t.set(r,[a])):s>=o.length?(a=new Oh(e),o.push(a)):a=o[s],a}function i(){t=new WeakMap}return{get:n,dispose:i}}const x_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function M_(e,t,n){let i=new ju;const r=new pe,s=new pe,o=new _n,a=new Rm({depthPacking:3201}),l=new Pm,c={},h=n.maxTextureSize,f={0:1,1:0,2:2},d=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pe},radius:{value:4}},vertexShader:x_,fragmentShader:y_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const _=new wn;_.setAttribute("position",new me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new kn(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(A,I,V){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const b=e.getRenderTarget(),S=e.getActiveCubeFace(),L=e.getActiveMipmapLevel(),j=e.state;j.setBlending(0),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);const D=p!==3&&this.type===3,W=p===3&&this.type!==3;for(let G=0,Y=A.length;G<Y;G++){const nt=A[G],X=nt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);const at=X.getFrameExtents();if(r.multiply(at),s.copy(X.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/at.x),r.x=s.x*at.x,X.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/at.y),r.y=s.y*at.y,X.mapSize.y=s.y)),X.map===null||D===!0||W===!0){const Mt=this.type!==3?{minFilter:1003,magFilter:1003}:{};X.map!==null&&X.map.dispose(),X.map=new Ti(r.x,r.y,Mt),X.map.texture.name=nt.name+".shadowMap",X.camera.updateProjectionMatrix()}e.setRenderTarget(X.map),e.clear();const ft=X.getViewportCount();for(let Mt=0;Mt<ft;Mt++){const Lt=X.getViewport(Mt);o.set(s.x*Lt.x,s.y*Lt.y,s.x*Lt.z,s.y*Lt.w),j.viewport(o),X.updateMatrices(nt,Mt),i=X.getFrustum(),T(I,V,X.camera,nt,this.type)}X.isPointLightShadow!==!0&&this.type===3&&C(X,V),X.needsUpdate=!1}p=this.type,m.needsUpdate=!1,e.setRenderTarget(b,S,L)};function C(A,I){const V=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,u.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(r.x,r.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,e.setRenderTarget(A.mapPass),e.clear(),e.renderBufferDirect(I,null,V,d,x,null),u.uniforms.shadow_pass.value=A.mapPass.texture,u.uniforms.resolution.value=A.mapSize,u.uniforms.radius.value=A.radius,e.setRenderTarget(A.map),e.clear(),e.renderBufferDirect(I,null,V,u,x,null)}function w(A,I,V,b){let S=null;const L=V.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)S=L;else if(S=V.isPointLight===!0?l:a,e.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const j=S.uuid,D=I.uuid;let W=c[j];W===void 0&&(W={},c[j]=W);let G=W[D];G===void 0&&(G=S.clone(),W[D]=G,I.addEventListener("dispose",O)),S=G}if(S.visible=I.visible,S.wireframe=I.wireframe,b===3?S.side=I.shadowSide!==null?I.shadowSide:I.side:S.side=I.shadowSide!==null?I.shadowSide:f[I.side],S.alphaMap=I.alphaMap,S.alphaTest=I.alphaTest,S.map=I.map,S.clipShadows=I.clipShadows,S.clippingPlanes=I.clippingPlanes,S.clipIntersection=I.clipIntersection,S.displacementMap=I.displacementMap,S.displacementScale=I.displacementScale,S.displacementBias=I.displacementBias,S.wireframeLinewidth=I.wireframeLinewidth,S.linewidth=I.linewidth,V.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const j=e.properties.get(S);j.light=V}return S}function T(A,I,V,b,S){if(A.visible===!1)return;if(A.layers.test(I.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===3)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,A.matrixWorld);const D=t.update(A),W=A.material;if(Array.isArray(W)){const G=D.groups;for(let Y=0,nt=G.length;Y<nt;Y++){const X=G[Y],at=W[X.materialIndex];if(at&&at.visible){const ft=w(A,at,b,S);A.onBeforeShadow(e,A,I,V,D,ft,X),e.renderBufferDirect(V,null,D,ft,A,X),A.onAfterShadow(e,A,I,V,D,ft,X)}}}else if(W.visible){const G=w(A,W,b,S);A.onBeforeShadow(e,A,I,V,D,G,null),e.renderBufferDirect(V,null,D,G,A,null),A.onAfterShadow(e,A,I,V,D,G,null)}}const j=A.children;for(let D=0,W=j.length;D<W;D++)T(j[D],I,V,b,S)}function O(A){A.target.removeEventListener("dispose",O);for(const V in c){const b=c[V],S=A.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const S_={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function E_(e,t){function n(){let E=!1;const Z=new _n;let k=null;const Q=new _n(0,0,0,0);return{setMask:function(ut){k!==ut&&!E&&(e.colorMask(ut,ut,ut,ut),k=ut)},setLocked:function(ut){E=ut},setClear:function(ut,mt,It,se,Kt){Kt===!0&&(ut*=se,mt*=se,It*=se),Z.set(ut,mt,It,se),Q.equals(Z)===!1&&(e.clearColor(ut,mt,It,se),Q.copy(Z))},reset:function(){E=!1,k=null,Q.set(-1,0,0,0)}}}function i(){let E=!1,Z=!1,k=null,Q=null,ut=null;return{setReversed:function(mt){if(Z!==mt){const It=t.get("EXT_clip_control");Z?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT);const se=ut;ut=null,this.setClear(se)}Z=mt},getReversed:function(){return Z},setTest:function(mt){mt?pt(e.DEPTH_TEST):At(e.DEPTH_TEST)},setMask:function(mt){k!==mt&&!E&&(e.depthMask(mt),k=mt)},setFunc:function(mt){if(Z&&(mt=S_[mt]),Q!==mt){switch(mt){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}Q=mt}},setLocked:function(mt){E=mt},setClear:function(mt){ut!==mt&&(Z&&(mt=1-mt),e.clearDepth(mt),ut=mt)},reset:function(){E=!1,k=null,Q=null,ut=null,Z=!1}}}function r(){let E=!1,Z=null,k=null,Q=null,ut=null,mt=null,It=null,se=null,Kt=null;return{setTest:function(zt){E||(zt?pt(e.STENCIL_TEST):At(e.STENCIL_TEST))},setMask:function(zt){Z!==zt&&!E&&(e.stencilMask(zt),Z=zt)},setFunc:function(zt,_e,Ce){(k!==zt||Q!==_e||ut!==Ce)&&(e.stencilFunc(zt,_e,Ce),k=zt,Q=_e,ut=Ce)},setOp:function(zt,_e,Ce){(mt!==zt||It!==_e||se!==Ce)&&(e.stencilOp(zt,_e,Ce),mt=zt,It=_e,se=Ce)},setLocked:function(zt){E=zt},setClear:function(zt){Kt!==zt&&(e.clearStencil(zt),Kt=zt)},reset:function(){E=!1,Z=null,k=null,Q=null,ut=null,mt=null,It=null,se=null,Kt=null}}}const s=new n,o=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,u=[],_=null,x=!1,m=null,p=null,C=null,w=null,T=null,O=null,A=null,I=new Me(0,0,0),V=0,b=!1,S=null,L=null,j=null,D=null,W=null;const G=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,nt=0;const X=e.getParameter(e.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),Y=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),Y=nt>=2);let at=null,ft={};const Mt=e.getParameter(e.SCISSOR_BOX),Lt=e.getParameter(e.VIEWPORT),ee=new _n().fromArray(Mt),et=new _n().fromArray(Lt);function _t(E,Z,k,Q){const ut=new Uint8Array(4),mt=e.createTexture();e.bindTexture(E,mt),e.texParameteri(E,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(E,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let It=0;It<k;It++)E===e.TEXTURE_3D||E===e.TEXTURE_2D_ARRAY?e.texImage3D(Z,0,e.RGBA,1,1,Q,0,e.RGBA,e.UNSIGNED_BYTE,ut):e.texImage2D(Z+It,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,ut);return mt}const gt={};gt[e.TEXTURE_2D]=_t(e.TEXTURE_2D,e.TEXTURE_2D,1),gt[e.TEXTURE_CUBE_MAP]=_t(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),gt[e.TEXTURE_2D_ARRAY]=_t(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),gt[e.TEXTURE_3D]=_t(e.TEXTURE_3D,e.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),pt(e.DEPTH_TEST),o.setFunc(3),ht(!1),yt(1),pt(e.CULL_FACE),v(0);function pt(E){h[E]!==!0&&(e.enable(E),h[E]=!0)}function At(E){h[E]!==!1&&(e.disable(E),h[E]=!1)}function Dt(E,Z){return f[E]!==Z?(e.bindFramebuffer(E,Z),f[E]=Z,E===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=Z),E===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=Z),!0):!1}function Ht(E,Z){let k=u,Q=!1;if(E){k=d.get(Z),k===void 0&&(k=[],d.set(Z,k));const ut=E.textures;if(k.length!==ut.length||k[0]!==e.COLOR_ATTACHMENT0){for(let mt=0,It=ut.length;mt<It;mt++)k[mt]=e.COLOR_ATTACHMENT0+mt;k.length=ut.length,Q=!0}}else k[0]!==e.BACK&&(k[0]=e.BACK,Q=!0);Q&&e.drawBuffers(k)}function Ae(E){return _!==E?(e.useProgram(E),_=E,!0):!1}const Se={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};Se[103]=e.MIN,Se[104]=e.MAX;const Jt={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function v(E,Z,k,Q,ut,mt,It,se,Kt,zt){if(E===0){x===!0&&(At(e.BLEND),x=!1);return}if(x===!1&&(pt(e.BLEND),x=!0),E!==5){if(E!==m||zt!==b){if((p!==100||T!==100)&&(e.blendEquation(e.FUNC_ADD),p=100,T=100),zt)switch(E){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}else switch(E){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",E);break}C=null,w=null,O=null,A=null,I.set(0,0,0),V=0,m=E,b=zt}return}ut=ut||Z,mt=mt||k,It=It||Q,(Z!==p||ut!==T)&&(e.blendEquationSeparate(Se[Z],Se[ut]),p=Z,T=ut),(k!==C||Q!==w||mt!==O||It!==A)&&(e.blendFuncSeparate(Jt[k],Jt[Q],Jt[mt],Jt[It]),C=k,w=Q,O=mt,A=It),(se.equals(I)===!1||Kt!==V)&&(e.blendColor(se.r,se.g,se.b,Kt),I.copy(se),V=Kt),m=E,b=!1}function Et(E,Z){E.side===2?At(e.CULL_FACE):pt(e.CULL_FACE);let k=E.side===1;Z&&(k=!k),ht(k),E.blending===1&&E.transparent===!1?v(0):v(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),o.setFunc(E.depthFunc),o.setTest(E.depthTest),o.setMask(E.depthWrite),s.setMask(E.colorWrite);const Q=E.stencilWrite;a.setTest(Q),Q&&(a.setMask(E.stencilWriteMask),a.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),a.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),Tt(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?pt(e.SAMPLE_ALPHA_TO_COVERAGE):At(e.SAMPLE_ALPHA_TO_COVERAGE)}function ht(E){S!==E&&(E?e.frontFace(e.CW):e.frontFace(e.CCW),S=E)}function yt(E){E!==0?(pt(e.CULL_FACE),E!==L&&(E===1?e.cullFace(e.BACK):E===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))):At(e.CULL_FACE),L=E}function ot(E){E!==j&&(Y&&e.lineWidth(E),j=E)}function Tt(E,Z,k){E?(pt(e.POLYGON_OFFSET_FILL),(D!==Z||W!==k)&&(e.polygonOffset(Z,k),D=Z,W=k)):At(e.POLYGON_OFFSET_FILL)}function F(E){E?pt(e.SCISSOR_TEST):At(e.SCISSOR_TEST)}function y(E){E===void 0&&(E=e.TEXTURE0+G-1),at!==E&&(e.activeTexture(E),at=E)}function g(E,Z,k){k===void 0&&(at===null?k=e.TEXTURE0+G-1:k=at);let Q=ft[k];Q===void 0&&(Q={type:void 0,texture:void 0},ft[k]=Q),(Q.type!==E||Q.texture!==Z)&&(at!==k&&(e.activeTexture(k),at=k),e.bindTexture(E,Z||gt[E]),Q.type=E,Q.texture=Z)}function P(){const E=ft[at];E!==void 0&&E.type!==void 0&&(e.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function K(){try{e.compressedTexImage2D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function $(){try{e.compressedTexImage3D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function z(){try{e.texSubImage2D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function st(){try{e.texSubImage3D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function it(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function rt(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Gt(){try{e.texStorage2D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function lt(){try{e.texStorage3D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function ct(){try{e.texImage2D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function xt(){try{e.texImage3D.apply(e,arguments)}catch(E){console.error("THREE.WebGLState:",E)}}function Ot(E){ee.equals(E)===!1&&(e.scissor(E.x,E.y,E.z,E.w),ee.copy(E))}function wt(E){et.equals(E)===!1&&(e.viewport(E.x,E.y,E.z,E.w),et.copy(E))}function re(E,Z){let k=c.get(Z);k===void 0&&(k=new WeakMap,c.set(Z,k));let Q=k.get(E);Q===void 0&&(Q=e.getUniformBlockIndex(Z,E.name),k.set(E,Q))}function ie(E,Z){const Q=c.get(Z).get(E);l.get(Z)!==Q&&(e.uniformBlockBinding(Z,Q,E.__bindingPointIndex),l.set(Z,Q))}function Pt(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),h={},at=null,ft={},f={},d=new WeakMap,u=[],_=null,x=!1,m=null,p=null,C=null,w=null,T=null,O=null,A=null,I=new Me(0,0,0),V=0,b=!1,S=null,L=null,j=null,D=null,W=null,ee.set(0,0,e.canvas.width,e.canvas.height),et.set(0,0,e.canvas.width,e.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:pt,disable:At,bindFramebuffer:Dt,drawBuffers:Ht,useProgram:Ae,setBlending:v,setMaterial:Et,setFlipSided:ht,setCullFace:yt,setLineWidth:ot,setPolygonOffset:Tt,setScissorTest:F,activeTexture:y,bindTexture:g,unbindTexture:P,compressedTexImage2D:K,compressedTexImage3D:$,texImage2D:ct,texImage3D:xt,updateUBOMapping:re,uniformBlockBinding:ie,texStorage2D:Gt,texStorage3D:lt,texSubImage2D:z,texSubImage3D:st,compressedTexSubImage2D:it,compressedTexSubImage3D:rt,scissor:Ot,viewport:wt,reset:Pt}}function b_(e,t,n,i,r,s,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pe,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(y,g){return u?new OffscreenCanvas(y,g):Xo("canvas")}function x(y,g,P){let K=1;const $=F(y);if(($.width>P||$.height>P)&&(K=P/Math.max($.width,$.height)),K<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){const z=Math.floor(K*$.width),st=Math.floor(K*$.height);f===void 0&&(f=_(z,st));const it=g?_(z,st):f;return it.width=z,it.height=st,it.getContext("2d").drawImage(y,0,0,z,st),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+z+"x"+st+")."),it}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),y;return y}function m(y){return y.generateMipmaps}function p(y){e.generateMipmap(y)}function C(y){return y.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?e.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(y,g,P,K,$=!1){if(y!==null){if(e[y]!==void 0)return e[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let z=g;if(g===e.RED&&(P===e.FLOAT&&(z=e.R32F),P===e.HALF_FLOAT&&(z=e.R16F),P===e.UNSIGNED_BYTE&&(z=e.R8)),g===e.RED_INTEGER&&(P===e.UNSIGNED_BYTE&&(z=e.R8UI),P===e.UNSIGNED_SHORT&&(z=e.R16UI),P===e.UNSIGNED_INT&&(z=e.R32UI),P===e.BYTE&&(z=e.R8I),P===e.SHORT&&(z=e.R16I),P===e.INT&&(z=e.R32I)),g===e.RG&&(P===e.FLOAT&&(z=e.RG32F),P===e.HALF_FLOAT&&(z=e.RG16F),P===e.UNSIGNED_BYTE&&(z=e.RG8)),g===e.RG_INTEGER&&(P===e.UNSIGNED_BYTE&&(z=e.RG8UI),P===e.UNSIGNED_SHORT&&(z=e.RG16UI),P===e.UNSIGNED_INT&&(z=e.RG32UI),P===e.BYTE&&(z=e.RG8I),P===e.SHORT&&(z=e.RG16I),P===e.INT&&(z=e.RG32I)),g===e.RGB_INTEGER&&(P===e.UNSIGNED_BYTE&&(z=e.RGB8UI),P===e.UNSIGNED_SHORT&&(z=e.RGB16UI),P===e.UNSIGNED_INT&&(z=e.RGB32UI),P===e.BYTE&&(z=e.RGB8I),P===e.SHORT&&(z=e.RGB16I),P===e.INT&&(z=e.RGB32I)),g===e.RGBA_INTEGER&&(P===e.UNSIGNED_BYTE&&(z=e.RGBA8UI),P===e.UNSIGNED_SHORT&&(z=e.RGBA16UI),P===e.UNSIGNED_INT&&(z=e.RGBA32UI),P===e.BYTE&&(z=e.RGBA8I),P===e.SHORT&&(z=e.RGBA16I),P===e.INT&&(z=e.RGBA32I)),g===e.RGB&&P===e.UNSIGNED_INT_5_9_9_9_REV&&(z=e.RGB9_E5),g===e.RGBA){const st=$?Wo:Ie.getTransfer(K);P===e.FLOAT&&(z=e.RGBA32F),P===e.HALF_FLOAT&&(z=e.RGBA16F),P===e.UNSIGNED_BYTE&&(z=st===He?e.SRGB8_ALPHA8:e.RGBA8),P===e.UNSIGNED_SHORT_4_4_4_4&&(z=e.RGBA4),P===e.UNSIGNED_SHORT_5_5_5_1&&(z=e.RGB5_A1)}return(z===e.R16F||z===e.R32F||z===e.RG16F||z===e.RG32F||z===e.RGBA16F||z===e.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function T(y,g){let P;return y?g===null||g===1014||g===1020?P=e.DEPTH24_STENCIL8:g===1015?P=e.DEPTH32F_STENCIL8:g===1012&&(P=e.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===1014||g===1020?P=e.DEPTH_COMPONENT24:g===1015?P=e.DEPTH_COMPONENT32F:g===1012&&(P=e.DEPTH_COMPONENT16),P}function O(y,g){return m(y)===!0||y.isFramebufferTexture&&y.minFilter!==1003&&y.minFilter!==1006?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function A(y){const g=y.target;g.removeEventListener("dispose",A),V(g),g.isVideoTexture&&h.delete(g)}function I(y){const g=y.target;g.removeEventListener("dispose",I),S(g)}function V(y){const g=i.get(y);if(g.__webglInit===void 0)return;const P=y.source,K=d.get(P);if(K){const $=K[g.__cacheKey];$.usedTimes--,$.usedTimes===0&&b(y),Object.keys(K).length===0&&d.delete(P)}i.remove(y)}function b(y){const g=i.get(y);e.deleteTexture(g.__webglTexture);const P=y.source,K=d.get(P);delete K[g.__cacheKey],o.memory.textures--}function S(y){const g=i.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),i.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let $=0;$<g.__webglFramebuffer[K].length;$++)e.deleteFramebuffer(g.__webglFramebuffer[K][$]);else e.deleteFramebuffer(g.__webglFramebuffer[K]);g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)e.deleteFramebuffer(g.__webglFramebuffer[K]);else e.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&e.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&e.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let K=0;K<g.__webglColorRenderbuffer.length;K++)g.__webglColorRenderbuffer[K]&&e.deleteRenderbuffer(g.__webglColorRenderbuffer[K]);g.__webglDepthRenderbuffer&&e.deleteRenderbuffer(g.__webglDepthRenderbuffer)}const P=y.textures;for(let K=0,$=P.length;K<$;K++){const z=i.get(P[K]);z.__webglTexture&&(e.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(P[K])}i.remove(y)}let L=0;function j(){L=0}function D(){const y=L;return y>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+r.maxTextures),L+=1,y}function W(y){const g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function G(y,g){const P=i.get(y);if(y.isVideoTexture&&ot(y),y.isRenderTargetTexture===!1&&y.version>0&&P.__version!==y.version){const K=y.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(P,y,g);return}}n.bindTexture(e.TEXTURE_2D,P.__webglTexture,e.TEXTURE0+g)}function Y(y,g){const P=i.get(y);if(y.version>0&&P.__version!==y.version){et(P,y,g);return}n.bindTexture(e.TEXTURE_2D_ARRAY,P.__webglTexture,e.TEXTURE0+g)}function nt(y,g){const P=i.get(y);if(y.version>0&&P.__version!==y.version){et(P,y,g);return}n.bindTexture(e.TEXTURE_3D,P.__webglTexture,e.TEXTURE0+g)}function X(y,g){const P=i.get(y);if(y.version>0&&P.__version!==y.version){_t(P,y,g);return}n.bindTexture(e.TEXTURE_CUBE_MAP,P.__webglTexture,e.TEXTURE0+g)}const at={1e3:e.REPEAT,1001:e.CLAMP_TO_EDGE,1002:e.MIRRORED_REPEAT},ft={1003:e.NEAREST,1004:e.NEAREST_MIPMAP_NEAREST,1005:e.NEAREST_MIPMAP_LINEAR,1006:e.LINEAR,1007:e.LINEAR_MIPMAP_NEAREST,1008:e.LINEAR_MIPMAP_LINEAR},Mt={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function Lt(y,g){if(g.type===1015&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===1006||g.magFilter===1007||g.magFilter===1005||g.magFilter===1008||g.minFilter===1006||g.minFilter===1007||g.minFilter===1005||g.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),e.texParameteri(y,e.TEXTURE_WRAP_S,at[g.wrapS]),e.texParameteri(y,e.TEXTURE_WRAP_T,at[g.wrapT]),(y===e.TEXTURE_3D||y===e.TEXTURE_2D_ARRAY)&&e.texParameteri(y,e.TEXTURE_WRAP_R,at[g.wrapR]),e.texParameteri(y,e.TEXTURE_MAG_FILTER,ft[g.magFilter]),e.texParameteri(y,e.TEXTURE_MIN_FILTER,ft[g.minFilter]),g.compareFunction&&(e.texParameteri(y,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(y,e.TEXTURE_COMPARE_FUNC,Mt[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===1003||g.minFilter!==1005&&g.minFilter!==1008||g.type===1015&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||i.get(g).__currentAnisotropy){const P=t.get("EXT_texture_filter_anisotropic");e.texParameterf(y,P.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,r.getMaxAnisotropy())),i.get(g).__currentAnisotropy=g.anisotropy}}}function ee(y,g){let P=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",A));const K=g.source;let $=d.get(K);$===void 0&&($={},d.set(K,$));const z=W(g);if(z!==y.__cacheKey){$[z]===void 0&&($[z]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,P=!0),$[z].usedTimes++;const st=$[y.__cacheKey];st!==void 0&&($[y.__cacheKey].usedTimes--,st.usedTimes===0&&b(g)),y.__cacheKey=z,y.__webglTexture=$[z].texture}return P}function et(y,g,P){let K=e.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(K=e.TEXTURE_2D_ARRAY),g.isData3DTexture&&(K=e.TEXTURE_3D);const $=ee(y,g),z=g.source;n.bindTexture(K,y.__webglTexture,e.TEXTURE0+P);const st=i.get(z);if(z.version!==st.__version||$===!0){n.activeTexture(e.TEXTURE0+P);const it=Ie.getPrimaries(Ie.workingColorSpace),rt=g.colorSpace===""?null:Ie.getPrimaries(g.colorSpace),Gt=g.colorSpace===""||it===rt?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let lt=x(g.image,!1,r.maxTextureSize);lt=Tt(g,lt);const ct=s.convert(g.format,g.colorSpace),xt=s.convert(g.type);let Ot=w(g.internalFormat,ct,xt,g.colorSpace,g.isVideoTexture);Lt(K,g);let wt;const re=g.mipmaps,ie=g.isVideoTexture!==!0,Pt=st.__version===void 0||$===!0,E=z.dataReady,Z=O(g,lt);if(g.isDepthTexture)Ot=T(g.format===1027,g.type),Pt&&(ie?n.texStorage2D(e.TEXTURE_2D,1,Ot,lt.width,lt.height):n.texImage2D(e.TEXTURE_2D,0,Ot,lt.width,lt.height,0,ct,xt,null));else if(g.isDataTexture)if(re.length>0){ie&&Pt&&n.texStorage2D(e.TEXTURE_2D,Z,Ot,re[0].width,re[0].height);for(let k=0,Q=re.length;k<Q;k++)wt=re[k],ie?E&&n.texSubImage2D(e.TEXTURE_2D,k,0,0,wt.width,wt.height,ct,xt,wt.data):n.texImage2D(e.TEXTURE_2D,k,Ot,wt.width,wt.height,0,ct,xt,wt.data);g.generateMipmaps=!1}else ie?(Pt&&n.texStorage2D(e.TEXTURE_2D,Z,Ot,lt.width,lt.height),E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,lt.width,lt.height,ct,xt,lt.data)):n.texImage2D(e.TEXTURE_2D,0,Ot,lt.width,lt.height,0,ct,xt,lt.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){ie&&Pt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Z,Ot,re[0].width,re[0].height,lt.depth);for(let k=0,Q=re.length;k<Q;k++)if(wt=re[k],g.format!==1023)if(ct!==null)if(ie){if(E)if(g.layerUpdates.size>0){const ut=ch(wt.width,wt.height,g.format,g.type);for(const mt of g.layerUpdates){const It=wt.data.subarray(mt*ut/wt.data.BYTES_PER_ELEMENT,(mt+1)*ut/wt.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,mt,wt.width,wt.height,1,ct,It)}g.clearLayerUpdates()}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,0,wt.width,wt.height,lt.depth,ct,wt.data)}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,k,Ot,wt.width,wt.height,lt.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ie?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,k,0,0,0,wt.width,wt.height,lt.depth,ct,xt,wt.data):n.texImage3D(e.TEXTURE_2D_ARRAY,k,Ot,wt.width,wt.height,lt.depth,0,ct,xt,wt.data)}else{ie&&Pt&&n.texStorage2D(e.TEXTURE_2D,Z,Ot,re[0].width,re[0].height);for(let k=0,Q=re.length;k<Q;k++)wt=re[k],g.format!==1023?ct!==null?ie?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,k,0,0,wt.width,wt.height,ct,wt.data):n.compressedTexImage2D(e.TEXTURE_2D,k,Ot,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ie?E&&n.texSubImage2D(e.TEXTURE_2D,k,0,0,wt.width,wt.height,ct,xt,wt.data):n.texImage2D(e.TEXTURE_2D,k,Ot,wt.width,wt.height,0,ct,xt,wt.data)}else if(g.isDataArrayTexture)if(ie){if(Pt&&n.texStorage3D(e.TEXTURE_2D_ARRAY,Z,Ot,lt.width,lt.height,lt.depth),E)if(g.layerUpdates.size>0){const k=ch(lt.width,lt.height,g.format,g.type);for(const Q of g.layerUpdates){const ut=lt.data.subarray(Q*k/lt.data.BYTES_PER_ELEMENT,(Q+1)*k/lt.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,Q,lt.width,lt.height,1,ct,xt,ut)}g.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,ct,xt,lt.data)}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,Ot,lt.width,lt.height,lt.depth,0,ct,xt,lt.data);else if(g.isData3DTexture)ie?(Pt&&n.texStorage3D(e.TEXTURE_3D,Z,Ot,lt.width,lt.height,lt.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,ct,xt,lt.data)):n.texImage3D(e.TEXTURE_3D,0,Ot,lt.width,lt.height,lt.depth,0,ct,xt,lt.data);else if(g.isFramebufferTexture){if(Pt)if(ie)n.texStorage2D(e.TEXTURE_2D,Z,Ot,lt.width,lt.height);else{let k=lt.width,Q=lt.height;for(let ut=0;ut<Z;ut++)n.texImage2D(e.TEXTURE_2D,ut,Ot,k,Q,0,ct,xt,null),k>>=1,Q>>=1}}else if(re.length>0){if(ie&&Pt){const k=F(re[0]);n.texStorage2D(e.TEXTURE_2D,Z,Ot,k.width,k.height)}for(let k=0,Q=re.length;k<Q;k++)wt=re[k],ie?E&&n.texSubImage2D(e.TEXTURE_2D,k,0,0,ct,xt,wt):n.texImage2D(e.TEXTURE_2D,k,Ot,ct,xt,wt);g.generateMipmaps=!1}else if(ie){if(Pt){const k=F(lt);n.texStorage2D(e.TEXTURE_2D,Z,Ot,k.width,k.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,ct,xt,lt)}else n.texImage2D(e.TEXTURE_2D,0,Ot,ct,xt,lt);m(g)&&p(K),st.__version=z.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function _t(y,g,P){if(g.image.length!==6)return;const K=ee(y,g),$=g.source;n.bindTexture(e.TEXTURE_CUBE_MAP,y.__webglTexture,e.TEXTURE0+P);const z=i.get($);if($.version!==z.__version||K===!0){n.activeTexture(e.TEXTURE0+P);const st=Ie.getPrimaries(Ie.workingColorSpace),it=g.colorSpace===""?null:Ie.getPrimaries(g.colorSpace),rt=g.colorSpace===""||st===it?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,g.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,g.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);const Gt=g.isCompressedTexture||g.image[0].isCompressedTexture,lt=g.image[0]&&g.image[0].isDataTexture,ct=[];for(let Q=0;Q<6;Q++)!Gt&&!lt?ct[Q]=x(g.image[Q],!0,r.maxCubemapSize):ct[Q]=lt?g.image[Q].image:g.image[Q],ct[Q]=Tt(g,ct[Q]);const xt=ct[0],Ot=s.convert(g.format,g.colorSpace),wt=s.convert(g.type),re=w(g.internalFormat,Ot,wt,g.colorSpace),ie=g.isVideoTexture!==!0,Pt=z.__version===void 0||K===!0,E=$.dataReady;let Z=O(g,xt);Lt(e.TEXTURE_CUBE_MAP,g);let k;if(Gt){ie&&Pt&&n.texStorage2D(e.TEXTURE_CUBE_MAP,Z,re,xt.width,xt.height);for(let Q=0;Q<6;Q++){k=ct[Q].mipmaps;for(let ut=0;ut<k.length;ut++){const mt=k[ut];g.format!==1023?Ot!==null?ie?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,mt.width,mt.height,Ot,mt.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,re,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,0,0,mt.width,mt.height,Ot,wt,mt.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut,re,mt.width,mt.height,0,Ot,wt,mt.data)}}}else{if(k=g.mipmaps,ie&&Pt){k.length>0&&Z++;const Q=F(ct[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,Z,re,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(lt){ie?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,ct[Q].width,ct[Q].height,Ot,wt,ct[Q].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,re,ct[Q].width,ct[Q].height,0,Ot,wt,ct[Q].data);for(let ut=0;ut<k.length;ut++){const It=k[ut].image[Q].image;ie?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,It.width,It.height,Ot,wt,It.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,re,It.width,It.height,0,Ot,wt,It.data)}}else{ie?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ot,wt,ct[Q]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,re,Ot,wt,ct[Q]);for(let ut=0;ut<k.length;ut++){const mt=k[ut];ie?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,0,0,Ot,wt,mt.image[Q]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ut+1,re,Ot,wt,mt.image[Q])}}}m(g)&&p(e.TEXTURE_CUBE_MAP),z.__version=$.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function gt(y,g,P,K,$,z){const st=s.convert(P.format,P.colorSpace),it=s.convert(P.type),rt=w(P.internalFormat,st,it,P.colorSpace),Gt=i.get(g),lt=i.get(P);if(lt.__renderTarget=g,!Gt.__hasExternalTextures){const ct=Math.max(1,g.width>>z),xt=Math.max(1,g.height>>z);$===e.TEXTURE_3D||$===e.TEXTURE_2D_ARRAY?n.texImage3D($,z,rt,ct,xt,g.depth,0,st,it,null):n.texImage2D($,z,rt,ct,xt,0,st,it,null)}n.bindFramebuffer(e.FRAMEBUFFER,y),yt(g)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,K,$,lt.__webglTexture,0,ht(g)):($===e.TEXTURE_2D||$>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,K,$,lt.__webglTexture,z),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pt(y,g,P){if(e.bindRenderbuffer(e.RENDERBUFFER,y),g.depthBuffer){const K=g.depthTexture,$=K&&K.isDepthTexture?K.type:null,z=T(g.stencilBuffer,$),st=g.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,it=ht(g);yt(g)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,it,z,g.width,g.height):P?e.renderbufferStorageMultisample(e.RENDERBUFFER,it,z,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,z,g.width,g.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,st,e.RENDERBUFFER,y)}else{const K=g.textures;for(let $=0;$<K.length;$++){const z=K[$],st=s.convert(z.format,z.colorSpace),it=s.convert(z.type),rt=w(z.internalFormat,st,it,z.colorSpace),Gt=ht(g);P&&yt(g)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,Gt,rt,g.width,g.height):yt(g)?a.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Gt,rt,g.width,g.height):e.renderbufferStorage(e.RENDERBUFFER,rt,g.width,g.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function At(y,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(e.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(g.depthTexture);K.__renderTarget=g,(!K.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),G(g.depthTexture,0);const $=K.__webglTexture,z=ht(g);if(g.depthTexture.format===1026)yt(g)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,$,0);else if(g.depthTexture.format===1027)yt(g)?a.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0,z):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,$,0);else throw new Error("Unknown depthTexture format")}function Dt(y){const g=i.get(y),P=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){const K=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),K){const $=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",$)};K.addEventListener("dispose",$),g.__depthDisposeCallback=$}g.__boundDepthTexture=K}if(y.depthTexture&&!g.__autoAllocateDepthBuffer){if(P)throw new Error("target.depthTexture not supported in Cube render targets");At(g.__webglFramebuffer,y)}else if(P){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=e.createRenderbuffer(),pt(g.__webglDepthbuffer[K],y,!1);else{const $=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,z=g.__webglDepthbuffer[K];e.bindRenderbuffer(e.RENDERBUFFER,z),e.framebufferRenderbuffer(e.FRAMEBUFFER,$,e.RENDERBUFFER,z)}}else if(n.bindFramebuffer(e.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=e.createRenderbuffer(),pt(g.__webglDepthbuffer,y,!1);else{const K=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,$=g.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,$),e.framebufferRenderbuffer(e.FRAMEBUFFER,K,e.RENDERBUFFER,$)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ht(y,g,P){const K=i.get(y);g!==void 0&&gt(K.__webglFramebuffer,y,y.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),P!==void 0&&Dt(y)}function Ae(y){const g=y.texture,P=i.get(y),K=i.get(g);y.addEventListener("dispose",I);const $=y.textures,z=y.isWebGLCubeRenderTarget===!0,st=$.length>1;if(st||(K.__webglTexture===void 0&&(K.__webglTexture=e.createTexture()),K.__version=g.version,o.memory.textures++),z){P.__webglFramebuffer=[];for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0){P.__webglFramebuffer[it]=[];for(let rt=0;rt<g.mipmaps.length;rt++)P.__webglFramebuffer[it][rt]=e.createFramebuffer()}else P.__webglFramebuffer[it]=e.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){P.__webglFramebuffer=[];for(let it=0;it<g.mipmaps.length;it++)P.__webglFramebuffer[it]=e.createFramebuffer()}else P.__webglFramebuffer=e.createFramebuffer();if(st)for(let it=0,rt=$.length;it<rt;it++){const Gt=i.get($[it]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=e.createTexture(),o.memory.textures++)}if(y.samples>0&&yt(y)===!1){P.__webglMultisampledFramebuffer=e.createFramebuffer(),P.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,P.__webglMultisampledFramebuffer);for(let it=0;it<$.length;it++){const rt=$[it];P.__webglColorRenderbuffer[it]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,P.__webglColorRenderbuffer[it]);const Gt=s.convert(rt.format,rt.colorSpace),lt=s.convert(rt.type),ct=w(rt.internalFormat,Gt,lt,rt.colorSpace,y.isXRRenderTarget===!0),xt=ht(y);e.renderbufferStorageMultisample(e.RENDERBUFFER,xt,ct,y.width,y.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+it,e.RENDERBUFFER,P.__webglColorRenderbuffer[it])}e.bindRenderbuffer(e.RENDERBUFFER,null),y.depthBuffer&&(P.__webglDepthRenderbuffer=e.createRenderbuffer(),pt(P.__webglDepthRenderbuffer,y,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(z){n.bindTexture(e.TEXTURE_CUBE_MAP,K.__webglTexture),Lt(e.TEXTURE_CUBE_MAP,g);for(let it=0;it<6;it++)if(g.mipmaps&&g.mipmaps.length>0)for(let rt=0;rt<g.mipmaps.length;rt++)gt(P.__webglFramebuffer[it][rt],y,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+it,rt);else gt(P.__webglFramebuffer[it],y,g,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);m(g)&&p(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(st){for(let it=0,rt=$.length;it<rt;it++){const Gt=$[it],lt=i.get(Gt);n.bindTexture(e.TEXTURE_2D,lt.__webglTexture),Lt(e.TEXTURE_2D,Gt),gt(P.__webglFramebuffer,y,Gt,e.COLOR_ATTACHMENT0+it,e.TEXTURE_2D,0),m(Gt)&&p(e.TEXTURE_2D)}n.unbindTexture()}else{let it=e.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(it=y.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(it,K.__webglTexture),Lt(it,g),g.mipmaps&&g.mipmaps.length>0)for(let rt=0;rt<g.mipmaps.length;rt++)gt(P.__webglFramebuffer[rt],y,g,e.COLOR_ATTACHMENT0,it,rt);else gt(P.__webglFramebuffer,y,g,e.COLOR_ATTACHMENT0,it,0);m(g)&&p(it),n.unbindTexture()}y.depthBuffer&&Dt(y)}function Se(y){const g=y.textures;for(let P=0,K=g.length;P<K;P++){const $=g[P];if(m($)){const z=C(y),st=i.get($).__webglTexture;n.bindTexture(z,st),p(z),n.unbindTexture()}}}const Jt=[],v=[];function Et(y){if(y.samples>0){if(yt(y)===!1){const g=y.textures,P=y.width,K=y.height;let $=e.COLOR_BUFFER_BIT;const z=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,st=i.get(y),it=g.length>1;if(it)for(let rt=0;rt<g.length;rt++)n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,st.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglFramebuffer);for(let rt=0;rt<g.length;rt++){if(y.resolveDepthBuffer&&(y.depthBuffer&&($|=e.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&($|=e.STENCIL_BUFFER_BIT)),it){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);const Gt=i.get(g[rt]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,Gt,0)}e.blitFramebuffer(0,0,P,K,0,0,P,K,$,e.NEAREST),l===!0&&(Jt.length=0,v.length=0,Jt.push(e.COLOR_ATTACHMENT0+rt),y.depthBuffer&&y.resolveDepthBuffer===!1&&(Jt.push(z),v.push(z),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,v)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Jt))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),it)for(let rt=0;rt<g.length;rt++){n.bindFramebuffer(e.FRAMEBUFFER,st.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.RENDERBUFFER,st.__webglColorRenderbuffer[rt]);const Gt=i.get(g[rt]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,st.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+rt,e.TEXTURE_2D,Gt,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,st.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&l){const g=y.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[g])}}}function ht(y){return Math.min(r.maxSamples,y.samples)}function yt(y){const g=i.get(y);return y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function ot(y){const g=o.render.frame;h.get(y)!==g&&(h.set(y,g),y.update())}function Tt(y,g){const P=y.colorSpace,K=y.format,$=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||P!==hs&&P!==""&&(Ie.getTransfer(P)===He?(K!==1023||$!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",P)),g}function F(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=j,this.setTexture2D=G,this.setTexture2DArray=Y,this.setTexture3D=nt,this.setTextureCube=X,this.rebindTextures=Ht,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=gt,this.useMultisampledRTT=yt}function T_(e,t){function n(i,r=""){let s;const o=Ie.getTransfer(r);if(i===1009)return e.UNSIGNED_BYTE;if(i===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return e.BYTE;if(i===1011)return e.SHORT;if(i===1012)return e.UNSIGNED_SHORT;if(i===1013)return e.INT;if(i===1014)return e.UNSIGNED_INT;if(i===1015)return e.FLOAT;if(i===1016)return e.HALF_FLOAT;if(i===1021)return e.ALPHA;if(i===1022)return e.RGB;if(i===1023)return e.RGBA;if(i===1024)return e.LUMINANCE;if(i===1025)return e.LUMINANCE_ALPHA;if(i===1026)return e.DEPTH_COMPONENT;if(i===1027)return e.DEPTH_STENCIL;if(i===1028)return e.RED;if(i===1029)return e.RED_INTEGER;if(i===1030)return e.RG;if(i===1031)return e.RG_INTEGER;if(i===1033)return e.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(o===He)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return o===He?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return o===He?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return o===He?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?e.UNSIGNED_INT_24_8:e[i]!==void 0?e[i]:null}return{convert:n}}const A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n,i){if(this.texture===null){const r=new Kn,s=t.properties.get(r);s.__webglTexture=n.texture,(n.depthNear!==i.depthNear||n.depthFar!==i.depthFar)&&(this.depthNear=n.depthNear,this.depthFar=n.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,i=new Ye({vertexShader:A_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new kn(new Xi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R_ extends ds{constructor(t,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,_=null;const x=new C_,m=n.getContextAttributes();let p=null,C=null;const w=[],T=[],O=new pe;let A=null;const I=new fi;I.viewport=new _n;const V=new fi;V.viewport=new _n;const b=[I,V],S=new Lm;let L=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let _t=w[et];return _t===void 0&&(_t=new Il,w[et]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(et){let _t=w[et];return _t===void 0&&(_t=new Il,w[et]=_t),_t.getGripSpace()},this.getHand=function(et){let _t=w[et];return _t===void 0&&(_t=new Il,w[et]=_t),_t.getHandSpace()};function D(et){const _t=T.indexOf(et.inputSource);if(_t===-1)return;const gt=w[_t];gt!==void 0&&(gt.update(et.inputSource,et.frame,c||o),gt.dispatchEvent({type:et.type,data:et.inputSource}))}function W(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",G);for(let et=0;et<w.length;et++){const _t=T[et];_t!==null&&(T[et]=null,w[et].disconnect(_t))}L=null,j=null,x.reset(),t.setRenderTarget(p),u=null,d=null,f=null,r=null,C=null,ee.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(O.width,O.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){s=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(et){c=et},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(et){if(r=et,r!==null){if(p=t.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",W),r.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await n.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(O),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,pt=null,At=null;m.depth&&(At=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,gt=m.stencil?1027:1026,pt=m.stencil?1020:1014);const Dt={colorFormat:n.RGBA8,depthFormat:At,scaleFactor:s};f=new XRWebGLBinding(r,n),d=f.createProjectionLayer(Dt),r.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new Ti(d.textureWidth,d.textureHeight,{format:1023,type:1009,depthTexture:new sh(d.textureWidth,d.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const gt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,n,gt),r.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),C=new Ti(u.framebufferWidth,u.framebufferHeight,{format:1023,type:1009,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ee.setContext(r),ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function G(et){for(let _t=0;_t<et.removed.length;_t++){const gt=et.removed[_t],pt=T.indexOf(gt);pt>=0&&(T[pt]=null,w[pt].disconnect(gt))}for(let _t=0;_t<et.added.length;_t++){const gt=et.added[_t];let pt=T.indexOf(gt);if(pt===-1){for(let Dt=0;Dt<w.length;Dt++)if(Dt>=T.length){T.push(gt),pt=Dt;break}else if(T[Dt]===null){T[Dt]=gt,pt=Dt;break}if(pt===-1)break}const At=w[pt];At&&At.connect(gt)}}const Y=new q,nt=new q;function X(et,_t,gt){Y.setFromMatrixPosition(_t.matrixWorld),nt.setFromMatrixPosition(gt.matrixWorld);const pt=Y.distanceTo(nt),At=_t.projectionMatrix.elements,Dt=gt.projectionMatrix.elements,Ht=At[14]/(At[10]-1),Ae=At[14]/(At[10]+1),Se=(At[9]+1)/At[5],Jt=(At[9]-1)/At[5],v=(At[8]-1)/At[0],Et=(Dt[8]+1)/Dt[0],ht=Ht*v,yt=Ht*Et,ot=pt/(-v+Et),Tt=ot*-v;if(_t.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Tt),et.translateZ(ot),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),At[10]===-1)et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const F=Ht+ot,y=Ae+ot,g=ht-Tt,P=yt+(pt-Tt),K=Se*Ae/y*F,$=Jt*Ae/y*F;et.projectionMatrix.makePerspective(g,P,K,$,F,y),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function at(et,_t){_t===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(_t.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(r===null)return;let _t=et.near,gt=et.far;x.texture!==null&&(x.depthNear>0&&(_t=x.depthNear),x.depthFar>0&&(gt=x.depthFar)),S.near=V.near=I.near=_t,S.far=V.far=I.far=gt,(L!==S.near||j!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),L=S.near,j=S.far),I.layers.mask=et.layers.mask|2,V.layers.mask=et.layers.mask|4,S.layers.mask=I.layers.mask|V.layers.mask;const pt=et.parent,At=S.cameras;at(S,pt);for(let Dt=0;Dt<At.length;Dt++)at(At[Dt],pt);At.length===2?X(S,I,V):S.projectionMatrix.copy(I.projectionMatrix),ft(et,S,pt)};function ft(et,_t,gt){gt===null?et.matrix.copy(_t.matrixWorld):(et.matrix.copy(gt.matrixWorld),et.matrix.invert(),et.matrix.multiply(_t.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=hl*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(et){l=et,d!==null&&(d.fixedFoveation=et),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=et)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let Mt=null;function Lt(et,_t){if(h=_t.getViewerPose(c||o),_=_t,h!==null){const gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(C,u.framebuffer),t.setRenderTarget(C));let pt=!1;gt.length!==S.cameras.length&&(S.cameras.length=0,pt=!0);for(let Ht=0;Ht<gt.length;Ht++){const Ae=gt[Ht];let Se=null;if(u!==null)Se=u.getViewport(Ae);else{const v=f.getViewSubImage(d,Ae);Se=v.viewport,Ht===0&&(t.setRenderTargetTextures(C,v.colorTexture,d.ignoreDepthValues?void 0:v.depthStencilTexture),t.setRenderTarget(C))}let Jt=b[Ht];Jt===void 0&&(Jt=new fi,Jt.layers.enable(Ht),Jt.viewport=new _n,b[Ht]=Jt),Jt.matrix.fromArray(Ae.transform.matrix),Jt.matrix.decompose(Jt.position,Jt.quaternion,Jt.scale),Jt.projectionMatrix.fromArray(Ae.projectionMatrix),Jt.projectionMatrixInverse.copy(Jt.projectionMatrix).invert(),Jt.viewport.set(Se.x,Se.y,Se.width,Se.height),Ht===0&&(S.matrix.copy(Jt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),pt===!0&&S.cameras.push(Jt)}const At=r.enabledFeatures;if(At&&At.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&f){const Ht=f.getDepthInformation(gt[0]);Ht&&Ht.isValid&&Ht.texture&&x.init(t,Ht,r.renderState)}}for(let gt=0;gt<w.length;gt++){const pt=T[gt],At=w[gt];pt!==null&&At!==void 0&&At.update(pt,_t,c||o)}Mt&&Mt(et,_t),_t.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:_t}),_=null}const ee=new uh;ee.setAnimationLoop(Lt),this.setAnimationLoop=function(et){Mt=et},this.dispose=function(){}}}const $r=new Wi,P_=new fn;function L_(e,t){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Hu(e)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,C,w,T){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,T)):p.isMeshMatcapMaterial?(s(m,p),_(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,C,w):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===1&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===1&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const C=t.get(p),w=C.envMap,T=C.envMapRotation;w&&(m.envMap.value=w,$r.copy(T),$r.x*=-1,$r.y*=-1,$r.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),m.envMapRotation.value.setFromMatrix4(P_.makeRotationFromEuler($r)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,C,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*C,m.scale.value=w*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,C){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=C.texture,m.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const C=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(C.matrixWorld),m.nearDistance.value=C.shadow.camera.near,m.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function D_(e,t,n,i){let r={},s={},o=[];const a=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function l(C,w){const T=w.program;i.uniformBlockBinding(C,T)}function c(C,w){let T=r[C.id];T===void 0&&(_(C),T=h(C),r[C.id]=T,C.addEventListener("dispose",m));const O=w.program;i.updateUBOMapping(C,O);const A=t.render.frame;s[C.id]!==A&&(d(C),s[C.id]=A)}function h(C){const w=f();C.__bindingPointIndex=w;const T=e.createBuffer(),O=C.__size,A=C.usage;return e.bindBuffer(e.UNIFORM_BUFFER,T),e.bufferData(e.UNIFORM_BUFFER,O,A),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,w,T),T}function f(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){const w=r[C.id],T=C.uniforms,O=C.__cache;e.bindBuffer(e.UNIFORM_BUFFER,w);for(let A=0,I=T.length;A<I;A++){const V=Array.isArray(T[A])?T[A]:[T[A]];for(let b=0,S=V.length;b<S;b++){const L=V[b];if(u(L,A,b,O)===!0){const j=L.__offset,D=Array.isArray(L.value)?L.value:[L.value];let W=0;for(let G=0;G<D.length;G++){const Y=D[G],nt=x(Y);typeof Y=="number"||typeof Y=="boolean"?(L.__data[0]=Y,e.bufferSubData(e.UNIFORM_BUFFER,j+W,L.__data)):Y.isMatrix3?(L.__data[0]=Y.elements[0],L.__data[1]=Y.elements[1],L.__data[2]=Y.elements[2],L.__data[3]=0,L.__data[4]=Y.elements[3],L.__data[5]=Y.elements[4],L.__data[6]=Y.elements[5],L.__data[7]=0,L.__data[8]=Y.elements[6],L.__data[9]=Y.elements[7],L.__data[10]=Y.elements[8],L.__data[11]=0):(Y.toArray(L.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,j,L.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(C,w,T,O){const A=C.value,I=w+"_"+T;if(O[I]===void 0)return typeof A=="number"||typeof A=="boolean"?O[I]=A:O[I]=A.clone(),!0;{const V=O[I];if(typeof A=="number"||typeof A=="boolean"){if(V!==A)return O[I]=A,!0}else if(V.equals(A)===!1)return V.copy(A),!0}return!1}function _(C){const w=C.uniforms;let T=0;const O=16;for(let I=0,V=w.length;I<V;I++){const b=Array.isArray(w[I])?w[I]:[w[I]];for(let S=0,L=b.length;S<L;S++){const j=b[S],D=Array.isArray(j.value)?j.value:[j.value];for(let W=0,G=D.length;W<G;W++){const Y=D[W],nt=x(Y),X=T%O,at=X%nt.boundary,ft=X+at;T+=at,ft!==0&&O-ft<nt.storage&&(T+=O-ft),j.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=T,T+=nt.storage}}}const A=T%O;return A>0&&(T+=O-A),C.__size=T,C.__cache={},this}function x(C){const w={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(w.boundary=4,w.storage=4):C.isVector2?(w.boundary=8,w.storage=8):C.isVector3||C.isColor?(w.boundary=16,w.storage=12):C.isVector4?(w.boundary=16,w.storage=16):C.isMatrix3?(w.boundary=48,w.storage=48):C.isMatrix4?(w.boundary=64,w.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),w}function m(C){const w=C.target;w.removeEventListener("dispose",m);const T=o.indexOf(w.__bindingPointIndex);o.splice(T,1),e.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(const C in r)e.deleteBuffer(r[C]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}class I_{constructor(t={}){const{canvas:n=Jp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;const _=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const C=[],w=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ui,this.toneMapping=0,this.toneMappingExposure=1;const T=this;let O=!1,A=0,I=0,V=null,b=-1,S=null;const L=new _n,j=new _n;let D=null;const W=new Me(0);let G=0,Y=n.width,nt=n.height,X=1,at=null,ft=null;const Mt=new _n(0,0,Y,nt),Lt=new _n(0,0,Y,nt);let ee=!1;const et=new ju;let _t=!1,gt=!1;this.transmissionResolutionScale=1;const pt=new fn,At=new fn,Dt=new q,Ht=new _n,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Se=!1;function Jt(){return V===null?X:1}let v=i;function Et(M,N){return n.getContext(M,N)}try{const M={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine","three.js r173"),n.addEventListener("webglcontextlost",Q,!1),n.addEventListener("webglcontextrestored",ut,!1),n.addEventListener("webglcontextcreationerror",mt,!1),v===null){const N="webgl2";if(v=Et(N,M),v===null)throw Et(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let ht,yt,ot,Tt,F,y,g,P,K,$,z,st,it,rt,Gt,lt,ct,xt,Ot,wt,re,ie,Pt,E;function Z(){ht=new Hg(v),ht.init(),ie=new T_(v,ht),yt=new Bg(v,ht,t,ie),ot=new E_(v,ht),yt.reverseDepthBuffer&&d&&ot.buffers.depth.setReversed(!0),Tt=new qg(v),F=new u_,y=new b_(v,ht,ot,F,yt,ie,Tt),g=new kg(T),P=new Vg(T),K=new Im(v),Pt=new Ug(v,K),$=new Wg(v,K,Tt,Pt),z=new $g(v,$,K,Tt),Ot=new Yg(v,yt,y),lt=new Og(F),st=new c_(T,g,P,ht,yt,Pt,lt),it=new L_(T,F),rt=new d_,Gt=new v_(ht),xt=new Fg(T,g,P,ot,z,u,l),ct=new M_(T,z,yt),E=new D_(v,Tt,yt,ot),wt=new Ng(v,ht,Tt),re=new Xg(v,ht,Tt),Tt.programs=st.programs,T.capabilities=yt,T.extensions=ht,T.properties=F,T.renderLists=rt,T.shadowMap=ct,T.state=ot,T.info=Tt}Z();const k=new R_(T,v);this.xr=k,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const M=ht.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=ht.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(M){M!==void 0&&(X=M,this.setSize(Y,nt,!1))},this.getSize=function(M){return M.set(Y,nt)},this.setSize=function(M,N,J=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=M,nt=N,n.width=Math.floor(M*X),n.height=Math.floor(N*X),J===!0&&(n.style.width=M+"px",n.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(Y*X,nt*X).floor()},this.setDrawingBufferSize=function(M,N,J){Y=M,nt=N,X=J,n.width=Math.floor(M*J),n.height=Math.floor(N*J),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(Mt)},this.setViewport=function(M,N,J,tt){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,N,J,tt),ot.viewport(L.copy(Mt).multiplyScalar(X).round())},this.getScissor=function(M){return M.copy(Lt)},this.setScissor=function(M,N,J,tt){M.isVector4?Lt.set(M.x,M.y,M.z,M.w):Lt.set(M,N,J,tt),ot.scissor(j.copy(Lt).multiplyScalar(X).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(M){ot.setScissorTest(ee=M)},this.setOpaqueSort=function(M){at=M},this.setTransparentSort=function(M){ft=M},this.getClearColor=function(M){return M.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(M=!0,N=!0,J=!0){let tt=0;if(M){let U=!1;if(V!==null){const vt=V.texture.format;U=vt===1033||vt===1031||vt===1029}if(U){const vt=V.texture.type,Ct=vt===1009||vt===1014||vt===1012||vt===1020||vt===1017||vt===1018,Ut=xt.getClearColor(),Nt=xt.getClearAlpha(),oe=Ut.r,le=Ut.g,Zt=Ut.b;Ct?(_[0]=oe,_[1]=le,_[2]=Zt,_[3]=Nt,v.clearBufferuiv(v.COLOR,0,_)):(x[0]=oe,x[1]=le,x[2]=Zt,x[3]=Nt,v.clearBufferiv(v.COLOR,0,x))}else tt|=v.COLOR_BUFFER_BIT}N&&(tt|=v.DEPTH_BUFFER_BIT),J&&(tt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Q,!1),n.removeEventListener("webglcontextrestored",ut,!1),n.removeEventListener("webglcontextcreationerror",mt,!1),xt.dispose(),rt.dispose(),Gt.dispose(),F.dispose(),g.dispose(),P.dispose(),z.dispose(),Pt.dispose(),E.dispose(),st.dispose(),k.dispose(),k.removeEventListener("sessionstart",Je),k.removeEventListener("sessionend",gn),Qe.stop()};function Q(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const M=Tt.autoReset,N=ct.enabled,J=ct.autoUpdate,tt=ct.needsUpdate,U=ct.type;Z(),Tt.autoReset=M,ct.enabled=N,ct.autoUpdate=J,ct.needsUpdate=tt,ct.type=U}function mt(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function It(M){const N=M.target;N.removeEventListener("dispose",It),se(N)}function se(M){Kt(M),F.remove(M)}function Kt(M){const N=F.get(M).programs;N!==void 0&&(N.forEach(function(J){st.releaseProgram(J)}),M.isShaderMaterial&&st.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,J,tt,U,vt){N===null&&(N=Ae);const Ct=U.isMesh&&U.matrixWorld.determinant()<0,Ut=Fn(M,N,J,tt,U);ot.setMaterial(tt,Ct);let Nt=J.index,oe=1;if(tt.wireframe===!0){if(Nt=$.getWireframeAttribute(J),Nt===void 0)return;oe=2}const le=J.drawRange,Zt=J.attributes.position;let ve=le.start*oe,Pe=(le.start+le.count)*oe;vt!==null&&(ve=Math.max(ve,vt.start*oe),Pe=Math.min(Pe,(vt.start+vt.count)*oe)),Nt!==null?(ve=Math.max(ve,0),Pe=Math.min(Pe,Nt.count)):Zt!=null&&(ve=Math.max(ve,0),Pe=Math.min(Pe,Zt.count));const ne=Pe-ve;if(ne<0||ne===1/0)return;Pt.setup(U,tt,Ut,J,Nt);let Xe,xe=wt;if(Nt!==null&&(Xe=K.get(Nt),xe=re,xe.setIndex(Xe)),U.isMesh)tt.wireframe===!0?(ot.setLineWidth(tt.wireframeLinewidth*Jt()),xe.setMode(v.LINES)):xe.setMode(v.TRIANGLES);else if(U.isLine){let $t=tt.linewidth;$t===void 0&&($t=1),ot.setLineWidth($t*Jt()),U.isLineSegments?xe.setMode(v.LINES):U.isLineLoop?xe.setMode(v.LINE_LOOP):xe.setMode(v.LINE_STRIP)}else U.isPoints?xe.setMode(v.POINTS):U.isSprite&&xe.setMode(v.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)xe.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))xe.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const $t=U._multiDrawStarts,yn=U._multiDrawCounts,Ne=U._multiDrawCount,ai=Nt?K.get(Nt).bytesPerElement:1,ir=F.get(tt).currentProgram.getUniforms();for(let On=0;On<Ne;On++)ir.setValue(v,"_gl_DrawID",On),xe.render($t[On]/ai,yn[On])}else if(U.isInstancedMesh)xe.renderInstances(ve,ne,U.count);else if(J.isInstancedBufferGeometry){const $t=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,yn=Math.min(J.instanceCount,$t);xe.renderInstances(ve,ne,yn)}else xe.render(ve,ne)};function zt(M,N,J){M.transparent===!0&&M.side===2&&M.forceSinglePass===!1?(M.side=1,M.needsUpdate=!0,ze(M,N,J),M.side=0,M.needsUpdate=!0,ze(M,N,J),M.side=2):ze(M,N,J)}this.compile=function(M,N,J=null){J===null&&(J=M),p=Gt.get(J),p.init(N),w.push(p),J.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),M!==J&&M.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const tt=new Set;return M.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const vt=U.material;if(vt)if(Array.isArray(vt))for(let Ct=0;Ct<vt.length;Ct++){const Ut=vt[Ct];zt(Ut,J,U),tt.add(Ut)}else zt(vt,J,U),tt.add(vt)}),w.pop(),p=null,tt},this.compileAsync=function(M,N,J=null){const tt=this.compile(M,N,J);return new Promise(U=>{function vt(){if(tt.forEach(function(Ct){F.get(Ct).currentProgram.isReady()&&tt.delete(Ct)}),tt.size===0){U(M);return}setTimeout(vt,10)}ht.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let _e=null;function Ce(M){_e&&_e(M)}function Je(){Qe.stop()}function gn(){Qe.start()}const Qe=new uh;Qe.setAnimationLoop(Ce),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(M){_e=M,k.setAnimationLoop(M),M===null?Qe.stop():Qe.start()},k.addEventListener("sessionstart",Je),k.addEventListener("sessionend",gn),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(N),N=k.getCamera()),M.isScene===!0&&M.onBeforeRender(T,M,N,V),p=Gt.get(M,w.length),p.init(N),w.push(p),At.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),et.setFromProjectionMatrix(At),gt=this.localClippingEnabled,_t=lt.init(this.clippingPlanes,gt),m=rt.get(M,C.length),m.init(),C.push(m),k.enabled===!0&&k.isPresenting===!0){const vt=T.xr.getDepthSensingMesh();vt!==null&&si(vt,N,-1/0,T.sortObjects)}si(M,N,0,T.sortObjects),m.finish(),T.sortObjects===!0&&m.sort(at,ft),Se=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Se&&xt.addToRenderList(m,M),this.info.render.frame++,_t===!0&&lt.beginShadows();const J=p.state.shadowsArray;ct.render(J,M,N),_t===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const tt=m.opaque,U=m.transmissive;if(p.setupLights(),N.isArrayCamera){const vt=N.cameras;if(U.length>0)for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){const Nt=vt[Ct];rn(tt,U,M,Nt)}Se&&xt.render(M);for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++){const Nt=vt[Ct];Re(m,M,Nt,Nt.viewport)}}else U.length>0&&rn(tt,U,M,N),Se&&xt.render(M),Re(m,M,N);V!==null&&I===0&&(y.updateMultisampleRenderTarget(V),y.updateRenderTargetMipmap(V)),M.isScene===!0&&M.onAfterRender(T,M,N),Pt.resetDefaultState(),b=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],_t===!0&&lt.setGlobalState(T.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?m=C[C.length-1]:m=null};function si(M,N,J,tt){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)J=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||et.intersectsSprite(M)){tt&&Ht.setFromMatrixPosition(M.matrixWorld).applyMatrix4(At);const Ct=z.update(M),Ut=M.material;Ut.visible&&m.push(M,Ct,Ut,J,Ht.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||et.intersectsObject(M))){const Ct=z.update(M),Ut=M.material;if(tt&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ht.copy(M.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Ht.copy(Ct.boundingSphere.center)),Ht.applyMatrix4(M.matrixWorld).applyMatrix4(At)),Array.isArray(Ut)){const Nt=Ct.groups;for(let oe=0,le=Nt.length;oe<le;oe++){const Zt=Nt[oe],ve=Ut[Zt.materialIndex];ve&&ve.visible&&m.push(M,Ct,ve,J,Ht.z,Zt)}}else Ut.visible&&m.push(M,Ct,Ut,J,Ht.z,null)}}const vt=M.children;for(let Ct=0,Ut=vt.length;Ct<Ut;Ct++)si(vt[Ct],N,J,tt)}function Re(M,N,J,tt){const U=M.opaque,vt=M.transmissive,Ct=M.transparent;p.setupLightsView(J),_t===!0&&lt.setGlobalState(T.clippingPlanes,J),tt&&ot.viewport(L.copy(tt)),U.length>0&&je(U,N,J),vt.length>0&&je(vt,N,J),Ct.length>0&&je(Ct,N,J),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function rn(M,N,J,tt){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[tt.id]===void 0&&(p.state.transmissionRenderTarget[tt.id]=new Ti(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ie.workingColorSpace}));const vt=p.state.transmissionRenderTarget[tt.id],Ct=tt.viewport||L;vt.setSize(Ct.z*T.transmissionResolutionScale,Ct.w*T.transmissionResolutionScale);const Ut=T.getRenderTarget();T.setRenderTarget(vt),T.getClearColor(W),G=T.getClearAlpha(),G<1&&T.setClearColor(16777215,.5),T.clear(),Se&&xt.render(J);const Nt=T.toneMapping;T.toneMapping=0;const oe=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),p.setupLightsView(tt),_t===!0&&lt.setGlobalState(T.clippingPlanes,tt),je(M,J,tt),y.updateMultisampleRenderTarget(vt),y.updateRenderTargetMipmap(vt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let le=!1;for(let Zt=0,ve=N.length;Zt<ve;Zt++){const Pe=N[Zt],ne=Pe.object,Xe=Pe.geometry,xe=Pe.material,$t=Pe.group;if(xe.side===2&&ne.layers.test(tt.layers)){const yn=xe.side;xe.side=1,xe.needsUpdate=!0,ge(ne,J,tt,Xe,xe,$t),xe.side=yn,xe.needsUpdate=!0,le=!0}}le===!0&&(y.updateMultisampleRenderTarget(vt),y.updateRenderTargetMipmap(vt))}T.setRenderTarget(Ut),T.setClearColor(W,G),oe!==void 0&&(tt.viewport=oe),T.toneMapping=Nt}function je(M,N,J){const tt=N.isScene===!0?N.overrideMaterial:null;for(let U=0,vt=M.length;U<vt;U++){const Ct=M[U],Ut=Ct.object,Nt=Ct.geometry,oe=tt===null?Ct.material:tt,le=Ct.group;Ut.layers.test(J.layers)&&ge(Ut,N,J,Nt,oe,le)}}function ge(M,N,J,tt,U,vt){M.onBeforeRender(T,N,J,tt,U,vt),M.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),U.onBeforeRender(T,N,J,tt,M,vt),U.transparent===!0&&U.side===2&&U.forceSinglePass===!1?(U.side=1,U.needsUpdate=!0,T.renderBufferDirect(J,N,tt,U,M,vt),U.side=0,U.needsUpdate=!0,T.renderBufferDirect(J,N,tt,U,M,vt),U.side=2):T.renderBufferDirect(J,N,tt,U,M,vt),M.onAfterRender(T,N,J,tt,U,vt)}function ze(M,N,J){N.isScene!==!0&&(N=Ae);const tt=F.get(M),U=p.state.lights,vt=p.state.shadowsArray,Ct=U.state.version,Ut=st.getParameters(M,U.state,vt,N,J),Nt=st.getProgramCacheKey(Ut);let oe=tt.programs;tt.environment=M.isMeshStandardMaterial?N.environment:null,tt.fog=N.fog,tt.envMap=(M.isMeshStandardMaterial?P:g).get(M.envMap||tt.environment),tt.envMapRotation=tt.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,oe===void 0&&(M.addEventListener("dispose",It),oe=new Map,tt.programs=oe);let le=oe.get(Nt);if(le!==void 0){if(tt.currentProgram===le&&tt.lightsStateVersion===Ct)return dn(M,Ut),le}else Ut.uniforms=st.getUniforms(M),M.onBeforeCompile(Ut,T),le=st.acquireProgram(Ut,Nt),oe.set(Nt,le),tt.uniforms=Ut.uniforms;const Zt=tt.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Zt.clippingPlanes=lt.uniform),dn(M,Ut),tt.needsLights=Gn(M),tt.lightsStateVersion=Ct,tt.needsLights&&(Zt.ambientLightColor.value=U.state.ambient,Zt.lightProbe.value=U.state.probe,Zt.directionalLights.value=U.state.directional,Zt.directionalLightShadows.value=U.state.directionalShadow,Zt.spotLights.value=U.state.spot,Zt.spotLightShadows.value=U.state.spotShadow,Zt.rectAreaLights.value=U.state.rectArea,Zt.ltc_1.value=U.state.rectAreaLTC1,Zt.ltc_2.value=U.state.rectAreaLTC2,Zt.pointLights.value=U.state.point,Zt.pointLightShadows.value=U.state.pointShadow,Zt.hemisphereLights.value=U.state.hemi,Zt.directionalShadowMap.value=U.state.directionalShadowMap,Zt.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Zt.spotShadowMap.value=U.state.spotShadowMap,Zt.spotLightMatrix.value=U.state.spotLightMatrix,Zt.spotLightMap.value=U.state.spotLightMap,Zt.pointShadowMap.value=U.state.pointShadowMap,Zt.pointShadowMatrix.value=U.state.pointShadowMatrix),tt.currentProgram=le,tt.uniformsList=null,le}function Ue(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=ya.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function dn(M,N){const J=F.get(M);J.outputColorSpace=N.outputColorSpace,J.batching=N.batching,J.batchingColor=N.batchingColor,J.instancing=N.instancing,J.instancingColor=N.instancingColor,J.instancingMorph=N.instancingMorph,J.skinning=N.skinning,J.morphTargets=N.morphTargets,J.morphNormals=N.morphNormals,J.morphColors=N.morphColors,J.morphTargetsCount=N.morphTargetsCount,J.numClippingPlanes=N.numClippingPlanes,J.numIntersection=N.numClipIntersection,J.vertexAlphas=N.vertexAlphas,J.vertexTangents=N.vertexTangents,J.toneMapping=N.toneMapping}function Fn(M,N,J,tt,U){N.isScene!==!0&&(N=Ae),y.resetTextureUnits();const vt=N.fog,Ct=tt.isMeshStandardMaterial?N.environment:null,Ut=V===null?T.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:hs,Nt=(tt.isMeshStandardMaterial?P:g).get(tt.envMap||Ct),oe=tt.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,le=!!J.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Zt=!!J.morphAttributes.position,ve=!!J.morphAttributes.normal,Pe=!!J.morphAttributes.color;let ne=0;tt.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ne=T.toneMapping);const Xe=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xe=Xe!==void 0?Xe.length:0,$t=F.get(tt),yn=p.state.lights;if(_t===!0&&(gt===!0||M!==S)){const H=M===S&&tt.id===b;lt.setState(tt,M,H)}let Ne=!1;tt.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==yn.state.version||$t.outputColorSpace!==Ut||U.isBatchedMesh&&$t.batching===!1||!U.isBatchedMesh&&$t.batching===!0||U.isBatchedMesh&&$t.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&$t.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&$t.instancing===!1||!U.isInstancedMesh&&$t.instancing===!0||U.isSkinnedMesh&&$t.skinning===!1||!U.isSkinnedMesh&&$t.skinning===!0||U.isInstancedMesh&&$t.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&$t.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&$t.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&$t.instancingMorph===!1&&U.morphTexture!==null||$t.envMap!==Nt||tt.fog===!0&&$t.fog!==vt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==lt.numPlanes||$t.numIntersection!==lt.numIntersection)||$t.vertexAlphas!==oe||$t.vertexTangents!==le||$t.morphTargets!==Zt||$t.morphNormals!==ve||$t.morphColors!==Pe||$t.toneMapping!==ne||$t.morphTargetsCount!==xe)&&(Ne=!0):(Ne=!0,$t.__version=tt.version);let ai=$t.currentProgram;Ne===!0&&(ai=ze(tt,N,U));let ir=!1,On=!1,_r=!1;const Ke=ai.getUniforms(),Qn=$t.uniforms;if(ot.useProgram(ai.program)&&(ir=!0,On=!0,_r=!0),tt.id!==b&&(b=tt.id,On=!0),ir||S!==M){ot.buffers.depth.getReversed()?(pt.copy(M.projectionMatrix),tm(pt),em(pt),Ke.setValue(v,"projectionMatrix",pt)):Ke.setValue(v,"projectionMatrix",M.projectionMatrix),Ke.setValue(v,"viewMatrix",M.matrixWorldInverse);const dt=Ke.map.cameraPosition;dt!==void 0&&dt.setValue(v,Dt.setFromMatrixPosition(M.matrixWorld)),yt.logarithmicDepthBuffer&&Ke.setValue(v,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ke.setValue(v,"isOrthographic",M.isOrthographicCamera===!0),S!==M&&(S=M,On=!0,_r=!0)}if(U.isSkinnedMesh){Ke.setOptional(v,U,"bindMatrix"),Ke.setOptional(v,U,"bindMatrixInverse");const H=U.skeleton;H&&(H.boneTexture===null&&H.computeBoneTexture(),Ke.setValue(v,"boneTexture",H.boneTexture,y))}U.isBatchedMesh&&(Ke.setOptional(v,U,"batchingTexture"),Ke.setValue(v,"batchingTexture",U._matricesTexture,y),Ke.setOptional(v,U,"batchingIdTexture"),Ke.setValue(v,"batchingIdTexture",U._indirectTexture,y),Ke.setOptional(v,U,"batchingColorTexture"),U._colorsTexture!==null&&Ke.setValue(v,"batchingColorTexture",U._colorsTexture,y));const B=J.morphAttributes;if((B.position!==void 0||B.normal!==void 0||B.color!==void 0)&&Ot.update(U,J,ai),(On||$t.receiveShadow!==U.receiveShadow)&&($t.receiveShadow=U.receiveShadow,Ke.setValue(v,"receiveShadow",U.receiveShadow)),tt.isMeshGouraudMaterial&&tt.envMap!==null&&(Qn.envMap.value=Nt,Qn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),tt.isMeshStandardMaterial&&tt.envMap===null&&N.environment!==null&&(Qn.envMapIntensity.value=N.environmentIntensity),On&&(Ke.setValue(v,"toneMappingExposure",T.toneMappingExposure),$t.needsLights&&jn(Qn,_r),vt&&tt.fog===!0&&it.refreshFogUniforms(Qn,vt),it.refreshMaterialUniforms(Qn,tt,X,nt,p.state.transmissionRenderTarget[M.id]),ya.upload(v,Ue($t),Qn,y)),tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ya.upload(v,Ue($t),Qn,y),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ke.setValue(v,"center",U.center),Ke.setValue(v,"modelViewMatrix",U.modelViewMatrix),Ke.setValue(v,"normalMatrix",U.normalMatrix),Ke.setValue(v,"modelMatrix",U.matrixWorld),tt.isShaderMaterial||tt.isRawShaderMaterial){const H=tt.uniformsGroups;for(let dt=0,bt=H.length;dt<bt;dt++){const R=H[dt];E.update(R,ai),E.bind(R,ai)}}return ai}function jn(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function Gn(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(M,N,J){F.get(M.texture).__webglTexture=N,F.get(M.depthTexture).__webglTexture=J;const tt=F.get(M);tt.__hasExternalTextures=!0,tt.__autoAllocateDepthBuffer=J===void 0,tt.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),tt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){const J=F.get(M);J.__webglFramebuffer=N,J.__useDefaultFramebuffer=N===void 0};const Vi=v.createFramebuffer();this.setRenderTarget=function(M,N=0,J=0){V=M,A=N,I=J;let tt=!0,U=null,vt=!1,Ct=!1;if(M){const Nt=F.get(M);if(Nt.__useDefaultFramebuffer!==void 0)ot.bindFramebuffer(v.FRAMEBUFFER,null),tt=!1;else if(Nt.__webglFramebuffer===void 0)y.setupRenderTarget(M);else if(Nt.__hasExternalTextures)y.rebindTextures(M,F.get(M.texture).__webglTexture,F.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Zt=M.depthTexture;if(Nt.__boundDepthTexture!==Zt){if(Zt!==null&&F.has(Zt)&&(M.width!==Zt.image.width||M.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(M)}}const oe=M.texture;(oe.isData3DTexture||oe.isDataArrayTexture||oe.isCompressedArrayTexture)&&(Ct=!0);const le=F.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(le[N])?U=le[N][J]:U=le[N],vt=!0):M.samples>0&&y.useMultisampledRTT(M)===!1?U=F.get(M).__webglMultisampledFramebuffer:Array.isArray(le)?U=le[J]:U=le,L.copy(M.viewport),j.copy(M.scissor),D=M.scissorTest}else L.copy(Mt).multiplyScalar(X).floor(),j.copy(Lt).multiplyScalar(X).floor(),D=ee;if(J!==0&&(U=Vi),ot.bindFramebuffer(v.FRAMEBUFFER,U)&&tt&&ot.drawBuffers(M,U),ot.viewport(L),ot.scissor(j),ot.setScissorTest(D),vt){const Nt=F.get(M.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+N,Nt.__webglTexture,J)}else if(Ct){const Nt=F.get(M.texture),oe=N;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Nt.__webglTexture,J,oe)}else if(M!==null&&J!==0){const Nt=F.get(M.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,Nt.__webglTexture,J)}b=-1},this.readRenderTargetPixels=function(M,N,J,tt,U,vt,Ct){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=F.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){ot.bindFramebuffer(v.FRAMEBUFFER,Ut);try{const Nt=M.texture,oe=Nt.format,le=Nt.type;if(!yt.textureFormatReadable(oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!yt.textureTypeReadable(le)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-tt&&J>=0&&J<=M.height-U&&v.readPixels(N,J,tt,U,ie.convert(oe),ie.convert(le),vt)}finally{const Nt=V!==null?F.get(V).__webglFramebuffer:null;ot.bindFramebuffer(v.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(M,N,J,tt,U,vt,Ct){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=F.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ct!==void 0&&(Ut=Ut[Ct]),Ut){const Nt=M.texture,oe=Nt.format,le=Nt.type;if(!yt.textureFormatReadable(oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!yt.textureTypeReadable(le))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-tt&&J>=0&&J<=M.height-U){ot.bindFramebuffer(v.FRAMEBUFFER,Ut);const Zt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Zt),v.bufferData(v.PIXEL_PACK_BUFFER,vt.byteLength,v.STREAM_READ),v.readPixels(N,J,tt,U,ie.convert(oe),ie.convert(le),0);const ve=V!==null?F.get(V).__webglFramebuffer:null;ot.bindFramebuffer(v.FRAMEBUFFER,ve);const Pe=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await Qp(v,Pe,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Zt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,vt),v.deleteBuffer(Zt),v.deleteSync(Pe),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,J=0){M.isTexture!==!0&&(fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);const tt=Math.pow(2,-J),U=Math.floor(M.image.width*tt),vt=Math.floor(M.image.height*tt),Ct=N!==null?N.x:0,Ut=N!==null?N.y:0;y.setTexture2D(M,0),v.copyTexSubImage2D(v.TEXTURE_2D,J,0,0,Ct,Ut,U,vt),ot.unbindTexture()};const Br=v.createFramebuffer(),oi=v.createFramebuffer();this.copyTextureToTexture=function(M,N,J=null,tt=null,U=0,vt=null){M.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture function signature has changed."),tt=arguments[0]||null,M=arguments[1],N=arguments[2],vt=arguments[3]||0,J=null),vt===null&&(U!==0?(fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),vt=U,U=0):vt=0);let Ct,Ut,Nt,oe,le,Zt,ve,Pe,ne;const Xe=M.isCompressedTexture?M.mipmaps[vt]:M.image;if(J!==null)Ct=J.max.x-J.min.x,Ut=J.max.y-J.min.y,Nt=J.isBox3?J.max.z-J.min.z:1,oe=J.min.x,le=J.min.y,Zt=J.isBox3?J.min.z:0;else{const B=Math.pow(2,-U);Ct=Math.floor(Xe.width*B),Ut=Math.floor(Xe.height*B),M.isDataArrayTexture?Nt=Xe.depth:M.isData3DTexture?Nt=Math.floor(Xe.depth*B):Nt=1,oe=0,le=0,Zt=0}tt!==null?(ve=tt.x,Pe=tt.y,ne=tt.z):(ve=0,Pe=0,ne=0);const xe=ie.convert(N.format),$t=ie.convert(N.type);let yn;N.isData3DTexture?(y.setTexture3D(N,0),yn=v.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(y.setTexture2DArray(N,0),yn=v.TEXTURE_2D_ARRAY):(y.setTexture2D(N,0),yn=v.TEXTURE_2D),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,N.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,N.unpackAlignment);const Ne=v.getParameter(v.UNPACK_ROW_LENGTH),ai=v.getParameter(v.UNPACK_IMAGE_HEIGHT),ir=v.getParameter(v.UNPACK_SKIP_PIXELS),On=v.getParameter(v.UNPACK_SKIP_ROWS),_r=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,Xe.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Xe.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,oe),v.pixelStorei(v.UNPACK_SKIP_ROWS,le),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Zt);const Ke=M.isDataArrayTexture||M.isData3DTexture,Qn=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const B=F.get(M),H=F.get(N),dt=F.get(B.__renderTarget),bt=F.get(H.__renderTarget);ot.bindFramebuffer(v.READ_FRAMEBUFFER,dt.__webglFramebuffer),ot.bindFramebuffer(v.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let R=0;R<Nt;R++)Ke&&(v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,F.get(M).__webglTexture,U,Zt+R),v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,F.get(N).__webglTexture,vt,ne+R)),v.blitFramebuffer(oe,le,Ct,Ut,ve,Pe,Ct,Ut,v.DEPTH_BUFFER_BIT,v.NEAREST);ot.bindFramebuffer(v.READ_FRAMEBUFFER,null),ot.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else if(U!==0||M.isRenderTargetTexture||F.has(M)){const B=F.get(M),H=F.get(N);ot.bindFramebuffer(v.READ_FRAMEBUFFER,Br),ot.bindFramebuffer(v.DRAW_FRAMEBUFFER,oi);for(let dt=0;dt<Nt;dt++)Ke?v.framebufferTextureLayer(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,B.__webglTexture,U,Zt+dt):v.framebufferTexture2D(v.READ_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,B.__webglTexture,U),Qn?v.framebufferTextureLayer(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,H.__webglTexture,vt,ne+dt):v.framebufferTexture2D(v.DRAW_FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_2D,H.__webglTexture,vt),U!==0?v.blitFramebuffer(oe,le,Ct,Ut,ve,Pe,Ct,Ut,v.COLOR_BUFFER_BIT,v.NEAREST):Qn?v.copyTexSubImage3D(yn,vt,ve,Pe,ne+dt,oe,le,Ct,Ut):v.copyTexSubImage2D(yn,vt,ve,Pe,oe,le,Ct,Ut);ot.bindFramebuffer(v.READ_FRAMEBUFFER,null),ot.bindFramebuffer(v.DRAW_FRAMEBUFFER,null)}else Qn?M.isDataTexture||M.isData3DTexture?v.texSubImage3D(yn,vt,ve,Pe,ne,Ct,Ut,Nt,xe,$t,Xe.data):N.isCompressedArrayTexture?v.compressedTexSubImage3D(yn,vt,ve,Pe,ne,Ct,Ut,Nt,xe,Xe.data):v.texSubImage3D(yn,vt,ve,Pe,ne,Ct,Ut,Nt,xe,$t,Xe):M.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,vt,ve,Pe,Ct,Ut,xe,$t,Xe.data):M.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,vt,ve,Pe,Xe.width,Xe.height,xe,Xe.data):v.texSubImage2D(v.TEXTURE_2D,vt,ve,Pe,Ct,Ut,xe,$t,Xe);v.pixelStorei(v.UNPACK_ROW_LENGTH,Ne),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ai),v.pixelStorei(v.UNPACK_SKIP_PIXELS,ir),v.pixelStorei(v.UNPACK_SKIP_ROWS,On),v.pixelStorei(v.UNPACK_SKIP_IMAGES,_r),vt===0&&N.generateMipmaps&&v.generateMipmap(yn),ot.unbindTexture()},this.copyTextureToTexture3D=function(M,N,J=null,tt=null,U=0){return M.isTexture!==!0&&(fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),J=arguments[0]||null,tt=arguments[1]||null,M=arguments[2],N=arguments[3],U=arguments[4]||0),fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,J,tt,U)},this.initRenderTarget=function(M){F.get(M).__webglFramebuffer===void 0&&y.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?y.setTextureCube(M,0):M.isData3DTexture?y.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?y.setTexture2DArray(M,0):y.setTexture2D(M,0),ot.unbindTexture()},this.resetState=function(){A=0,I=0,V=null,ot.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorspace=Ie._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ie._getUnpackColorSpace()}}const kh={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class bo{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const F_=new oh(-1,1,1,-1,0,1);class U_ extends wn{constructor(){super(),this.setAttribute("position",new ei([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ei([0,2,0,0,2,0],2))}}const N_=new U_;class zh{constructor(t){this._mesh=new kn(N_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,F_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class B_ extends bo{constructor(t,n){super(),this.textureID=n!==void 0?n:"tDiffuse",t instanceof Ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ca.clone(t.uniforms),this.material=new Ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new zh(this.material)}render(t,n,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class Gh extends bo{constructor(t,n){super(),this.scene=t,this.camera=n,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,n,i){const r=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}}class O_ extends bo{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class k_{constructor(t,n){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),n===void 0){const i=t.getSize(new pe);this._width=i.width,this._height=i.height,n=new Ti(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:1016}),n.texture.name="EffectComposer.rt1"}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new B_(kh),this.copyPass.material.blending=0,this.clock=new ah}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,n){this.passes.splice(n,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const n=this.passes.indexOf(t);n!==-1&&this.passes.splice(n,1)}isLastEnabledPass(t){for(let n=t+1;n<this.passes.length;n++)if(this.passes[n].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const n=this.renderer.getRenderTarget();let i=!1;for(let r=0,s=this.passes.length;r<s;r++){const o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Gh!==void 0&&(o instanceof Gh?i=!0:o instanceof O_&&(i=!1))}}this.renderer.setRenderTarget(n)}reset(t){if(t===void 0){const n=this.renderer.getSize(new pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=n.width,this._height=n.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,n){this._width=t,this._height=n;const i=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(i,r),this.renderTarget2.setSize(i,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,r)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class z_ extends bo{constructor(t,n,i=null,r=null,s=null){super(),this.scene=t,this.camera=n,this.overrideMaterial=i,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Me}render(t,n,i){const r=t.autoClear;t.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=r}}const G_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Me(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Us extends bo{constructor(t,n,i,r){super(),this.strength=n!==void 0?n:1,this.radius=i,this.threshold=r,this.resolution=t!==void 0?new pe(t.x,t.y):new pe(256,256),this.clearColor=new Me(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ti(s,o,{type:1016}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const d=new Ti(s,o,{type:1016});d.texture.name="UnrealBloomPass.h"+f,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Ti(s,o,{type:1016});u.texture.name="UnrealBloomPass.v"+f,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),o=Math.round(o/2)}const a=G_;this.highPassUniforms=ca.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1),new q(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const h=kh;this.copyUniforms=ca.clone(h.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Me,this.oldClearAlpha=1,this.basic=new ta,this.fsQuad=new zh(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,n){let i=Math.round(t/2),r=Math.round(n/2);this.renderTargetBright.setSize(i,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,r),this.renderTargetsVertical[s].setSize(i,r),this.separableBlurMaterials[s].uniforms.invSize.value=new pe(1/i,1/r),i=Math.round(i/2),r=Math.round(r/2)}render(t,n,i,r,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Us.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeparableBlurMaterial(t){const n=[];for(let i=0;i<t;i++)n.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new pe(.5,.5)},direction:{value:new pe(.5,.5)},gaussianCoefficients:{value:n}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Us.BlurDirectionX=new pe(1,0),Us.BlurDirectionY=new pe(0,1);var Ns=typeof self<"u"?self:{};function Vh(e,t){t:{for(var n=["CLOSURE_FLAGS"],i=Ns,r=0;r<n.length;r++)if((i=i[n[r]])==null){n=null;break t}n=i}return(e=n&&n[e])!=null?e:t}function jr(){throw Error("Invalid UTF8")}function Hh(e,t){return t=String.fromCharCode.apply(null,t),e==null?t:e+t}let Sa,ql;const V_=typeof TextDecoder<"u";let H_;const W_=typeof TextEncoder<"u";function Wh(e){if(W_)e=(H_||(H_=new TextEncoder)).encode(e);else{let n=0;const i=new Uint8Array(3*e.length);for(let r=0;r<e.length;r++){var t=e.charCodeAt(r);if(t<128)i[n++]=t;else{if(t<2048)i[n++]=t>>6|192;else{if(t>=55296&&t<=57343){if(t<=56319&&r<e.length){const s=e.charCodeAt(++r);if(s>=56320&&s<=57343){t=1024*(t-55296)+s-56320+65536,i[n++]=t>>18|240,i[n++]=t>>12&63|128,i[n++]=t>>6&63|128,i[n++]=63&t|128;continue}r--}t=65533}i[n++]=t>>12|224,i[n++]=t>>6&63|128}i[n++]=63&t|128}}e=n===i.length?i:i.subarray(0,n)}return e}function Xh(e){Ns.setTimeout((()=>{throw e}),0)}var Yl,X_=Vh(610401301,!1),qh=Vh(748402147,!0);function Yh(){var e=Ns.navigator;return e&&(e=e.userAgent)?e:""}const $h=Ns.navigator;function Ea(e){return Ea[" "](e),e}Yl=$h&&$h.userAgentData||null,Ea[" "]=function(){};const jh={};let To=null;function q_(e){const t=e.length;let n=3*t/4;n%3?n=Math.floor(n):"=.".indexOf(e[t-1])!=-1&&(n="=.".indexOf(e[t-2])!=-1?n-2:n-1);const i=new Uint8Array(n);let r=0;return(function(s,o){function a(c){for(;l<s.length;){const h=s.charAt(l++),f=To[h];if(f!=null)return f;if(!/^[\s\xa0]*$/.test(h))throw Error("Unknown base64 encoding at char: "+h)}return c}Kh();let l=0;for(;;){const c=a(-1),h=a(0),f=a(64),d=a(64);if(d===64&&c===-1)break;o(c<<2|h>>4),f!=64&&(o(h<<4&240|f>>2),d!=64&&o(f<<6&192|d))}})(e,(function(s){i[r++]=s})),r!==n?i.subarray(0,r):i}function Kh(){if(!To){To={};var e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789".split(""),t=["+/=","+/","-_=","-_.","-_"];for(let n=0;n<5;n++){const i=e.concat(t[n].split(""));jh[n]=i;for(let r=0;r<i.length;r++){const s=i[r];To[s]===void 0&&(To[s]=r)}}}}var Y_=typeof Uint8Array<"u",Zh=!(!(X_&&Yl&&Yl.brands.length>0)&&(Yh().indexOf("Trident")!=-1||Yh().indexOf("MSIE")!=-1))&&typeof btoa=="function";const Jh=/[-_.]/g,$_={"-":"+",_:"/",".":"="};function j_(e){return $_[e]||""}function Qh(e){if(!Zh)return q_(e);e=Jh.test(e)?e.replace(Jh,j_):e,e=atob(e);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t}function $l(e){return Y_&&e!=null&&e instanceof Uint8Array}var Bs={};function Kr(){return K_||(K_=new Yi(null,Bs))}function jl(e){td(Bs);var t=e.g;return(t=t==null||$l(t)?t:typeof t=="string"?Qh(t):null)==null?t:e.g=t}var Yi=class{h(){return new Uint8Array(jl(this)||0)}constructor(e,t){if(td(t),this.g=e,e!=null&&e.length===0)throw Error("ByteString should be constructed with non-empty values")}};let K_,Z_;function td(e){if(e!==Bs)throw Error("illegal external caller")}function ed(e,t){e.__closure__error__context__984382||(e.__closure__error__context__984382={}),e.__closure__error__context__984382.severity=t}function Kl(e){return ed(e=Error(e),"warning"),e}function Os(e,t){if(e!=null){var n=Z_??(Z_={}),i=n[e]||0;i>=t||(n[e]=i+1,ed(e=Error(),"incident"),Xh(e))}}function ks(){return typeof BigInt=="function"}var zs=typeof Symbol=="function"&&typeof Symbol()=="symbol";function $i(e,t,n=!1){return typeof Symbol=="function"&&typeof Symbol()=="symbol"?n&&Symbol.for&&e?Symbol.for(e):e!=null?Symbol(e):Symbol():t}var J_=$i("jas",void 0,!0),nd=$i(void 0,"0di"),Ao=$i(void 0,"1oa"),pi=$i(void 0,Symbol()),Q_=$i(void 0,"0ub"),t2=$i(void 0,"0ubs"),Zl=$i(void 0,"0ubsb"),e2=$i(void 0,"0actk"),Gs=$i("m_m","Pa",!0),id=$i();const rd={Ga:{value:0,configurable:!0,writable:!0,enumerable:!1}},sd=Object.defineProperties,Wt=zs?J_:"Ga";var Zr;const od=[];function wo(e,t){zs||Wt in e||sd(e,rd),e[Wt]|=t}function Pn(e,t){zs||Wt in e||sd(e,rd),e[Wt]=t}function Co(e){return wo(e,34),e}function Ro(e){return wo(e,8192),e}Pn(od,7),Zr=Object.freeze(od);var Vs={};function mi(e,t){return t===void 0?e.h!==Jr&&!!(2&(0|e.v[Wt])):!!(2&t)&&e.h!==Jr}const Jr={};function Jl(e,t){if(e!=null){if(typeof e=="string")e=e?new Yi(e,Bs):Kr();else if(e.constructor!==Yi)if($l(e))e=e.length?new Yi(new Uint8Array(e),Bs):Kr();else{if(!t)throw Error();e=void 0}}return e}class ad{constructor(t,n,i){this.g=t,this.h=n,this.l=i}next(){const t=this.g.next();return t.done||(t.value=this.h.call(this.l,t.value)),t}[Symbol.iterator](){return this}}var n2=Object.freeze({});function ld(e,t,n){const i=128&t?0:-1,r=e.length;var s;(s=!!r)&&(s=(s=e[r-1])!=null&&typeof s=="object"&&s.constructor===Object);const o=r+(s?-1:0);for(t=128&t?1:0;t<o;t++)n(t-i,e[t]);if(s){e=e[r-1];for(const a in e)!isNaN(a)&&n(+a,e[a])}}var cd={};function Hs(e){return 128&e?cd:void 0}function ba(e){return e.Na=!0,e}var i2=ba((e=>typeof e=="number")),ud=ba((e=>typeof e=="string")),r2=ba((e=>typeof e=="boolean")),Ta=typeof Ns.BigInt=="function"&&typeof Ns.BigInt(0)=="bigint";function gi(e){var t=e;if(ud(t)){if(!/^\s*(?:-?[1-9]\d*|0)?\s*$/.test(t))throw Error(String(t))}else if(i2(t)&&!Number.isSafeInteger(t))throw Error(String(t));return Ta?BigInt(e):e=r2(e)?e?"1":"0":ud(e)?e.trim()||"0":String(e)}var Ql=ba((e=>Ta?e>=o2&&e<=l2:e[0]==="-"?hd(e,s2):hd(e,a2)));const s2=Number.MIN_SAFE_INTEGER.toString(),o2=Ta?BigInt(Number.MIN_SAFE_INTEGER):void 0,a2=Number.MAX_SAFE_INTEGER.toString(),l2=Ta?BigInt(Number.MAX_SAFE_INTEGER):void 0;function hd(e,t){if(e.length>t.length)return!1;if(e.length<t.length||e===t)return!0;for(let n=0;n<e.length;n++){const i=e[n],r=t[n];if(i>r)return!1;if(i<r)return!0}}const c2=typeof Uint8Array.prototype.slice=="function";let u2,an=0,bn=0;function dd(e){const t=e>>>0;an=t,bn=(e-t)/4294967296>>>0}function Ws(e){if(e<0){dd(-e);const[t,n]=nc(an,bn);an=t>>>0,bn=n>>>0}else dd(e)}function tc(e){const t=u2||(u2=new DataView(new ArrayBuffer(8)));t.setFloat32(0,+e,!0),bn=0,an=t.getUint32(0,!0)}function fd(e,t){const n=4294967296*t+(e>>>0);return Number.isSafeInteger(n)?n:Po(e,t)}function h2(e,t){return gi(ks()?BigInt.asUintN(64,(BigInt(t>>>0)<<BigInt(32))+BigInt(e>>>0)):Po(e,t))}function pd(e,t){return ks()?gi(BigInt.asIntN(64,(BigInt.asUintN(32,BigInt(t))<<BigInt(32))+BigInt.asUintN(32,BigInt(e)))):gi(ec(e,t))}function Po(e,t){if(e>>>=0,(t>>>=0)<=2097151)var n=""+(4294967296*t+e);else ks()?n=""+(BigInt(t)<<BigInt(32)|BigInt(e)):(e=(16777215&e)+6777216*(n=16777215&(e>>>24|t<<8))+6710656*(t=t>>16&65535),n+=8147497*t,t*=2,e>=1e7&&(n+=e/1e7>>>0,e%=1e7),n>=1e7&&(t+=n/1e7>>>0,n%=1e7),n=t+md(n)+md(e));return n}function md(e){return e=String(e),"0000000".slice(e.length)+e}function ec(e,t){if(2147483648&t)if(ks())e=""+(BigInt(0|t)<<BigInt(32)|BigInt(e>>>0));else{const[n,i]=nc(e,t);e="-"+Po(n,i)}else e=Po(e,t);return e}function Aa(e){if(e.length<16)Ws(Number(e));else if(ks())e=BigInt(e),an=Number(e&BigInt(4294967295))>>>0,bn=Number(e>>BigInt(32)&BigInt(4294967295));else{const t=+(e[0]==="-");bn=an=0;const n=e.length;for(let i=t,r=(n-t)%6+t;r<=n;i=r,r+=6){const s=Number(e.slice(i,r));bn*=1e6,an=1e6*an+s,an>=4294967296&&(bn+=Math.trunc(an/4294967296),bn>>>=0,an>>>=0)}if(t){const[i,r]=nc(an,bn);an=i,bn=r}}}function nc(e,t){return t=~t,e?e=1+~e:t+=1,[e,t]}function Oi(e){return Array.prototype.slice.call(e)}const Lo=typeof BigInt=="function"?BigInt.asIntN:void 0,d2=typeof BigInt=="function"?BigInt.asUintN:void 0,Qr=Number.isSafeInteger,wa=Number.isFinite,Xs=Math.trunc,f2=gi(0);function Do(e){if(e!=null&&typeof e!="number")throw Error(`Value of float/double field must be a number, found ${typeof e}: ${e}`);return e}function ji(e){return e==null||typeof e=="number"?e:e==="NaN"||e==="Infinity"||e==="-Infinity"?Number(e):void 0}function Io(e){if(e!=null&&typeof e!="boolean"){var t=typeof e;throw Error(`Expected boolean but got ${t!="object"?t:e?Array.isArray(e)?"array":t:"null"}: ${e}`)}return e}function gd(e){return e==null||typeof e=="boolean"?e:typeof e=="number"?!!e:void 0}const p2=/^-?([1-9][0-9]*|0)(\.[0-9]+)?$/;function Fo(e){switch(typeof e){case"bigint":return!0;case"number":return wa(e);case"string":return p2.test(e);default:return!1}}function qs(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return wa(e)?0|e:void 0}function _d(e){if(e==null)return e;if(typeof e=="string"&&e)e=+e;else if(typeof e!="number")return;return wa(e)?e>>>0:void 0}function vd(e){const t=e.length;return(e[0]==="-"?t<20||t===20&&e<="-9223372036854775808":t<19||t===19&&e<="9223372036854775807")?e:(Aa(e),ec(an,bn))}function ic(e){if(e=Xs(e),!Qr(e)){Ws(e);var t=an,n=bn;(e=2147483648&n)&&(n=~n>>>0,(t=1+~t>>>0)==0&&(n=n+1>>>0)),e=typeof(t=fd(t,n))=="number"?e?-t:t:e?"-"+t:t}return e}function xd(e){var t=Xs(Number(e));return Qr(t)?String(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),vd(e))}function yd(e){var t=Xs(Number(e));return Qr(t)?gi(t):((t=e.indexOf("."))!==-1&&(e=e.substring(0,t)),ks()?gi(Lo(64,BigInt(e))):gi(vd(e)))}function Md(e){return Qr(e)?e=gi(ic(e)):(e=Xs(e),Qr(e)?e=String(e):(Ws(e),e=ec(an,bn)),e=gi(e)),e}function Ca(e){const t=typeof e;return e==null?e:t==="bigint"?gi(Lo(64,e)):Fo(e)?t==="string"?yd(e):Md(e):void 0}function Sd(e){if(typeof e!="string")throw Error();return e}function Uo(e){if(e!=null&&typeof e!="string")throw Error();return e}function zn(e){return e==null||typeof e=="string"?e:void 0}function rc(e,t,n,i){return e!=null&&e[Gs]===Vs?e:Array.isArray(e)?((i=(n=0|e[Wt])|32&i|2&i)!==n&&Pn(e,i),new t(e)):(n?2&i?((e=t[nd])||(Co((e=new t).v),e=t[nd]=e),t=e):t=new t:t=void 0,t)}function m2(e,t,n){if(t)t:{if(!Fo(t=e))throw Kl("int64");switch(typeof t){case"string":t=yd(t);break t;case"bigint":t=gi(Lo(64,t));break t;default:t=Md(t)}}else t=Ca(e);return(e=t)==null?n?f2:void 0:e}const g2={};let _2=(function(){try{return Ea(new class extends Map{constructor(){super()}}),!1}catch{return!0}})();class sc{constructor(){this.g=new Map}get(t){return this.g.get(t)}set(t,n){return this.g.set(t,n),this.size=this.g.size,this}delete(t){return t=this.g.delete(t),this.size=this.g.size,t}clear(){this.g.clear(),this.size=this.g.size}has(t){return this.g.has(t)}entries(){return this.g.entries()}keys(){return this.g.keys()}values(){return this.g.values()}forEach(t,n){return this.g.forEach(t,n)}[Symbol.iterator](){return this.entries()}}const v2=_2?(Object.setPrototypeOf(sc.prototype,Map.prototype),Object.defineProperties(sc.prototype,{size:{value:0,configurable:!0,enumerable:!0,writable:!0}}),sc):class extends Map{constructor(){super()}};function Ed(e){return e}function oc(e){if(2&e.J)throw Error("Cannot mutate an immutable Map")}var dr=class extends v2{constructor(e,t,n=Ed,i=Ed){super(),this.J=0|e[Wt],this.K=t,this.S=n,this.fa=this.K?x2:i;for(let r=0;r<e.length;r++){const s=e[r],o=n(s[0],!1,!0);let a=s[1];t?a===void 0&&(a=null):a=i(s[1],!1,!0,void 0,void 0,this.J),super.set(o,a)}}V(e){return Ro(Array.from(super.entries(),e))}clear(){oc(this),super.clear()}delete(e){return oc(this),super.delete(this.S(e,!0,!1))}entries(){if(this.K){var e=super.keys();e=new ad(e,y2,this)}else e=super.entries();return e}values(){if(this.K){var e=super.keys();e=new ad(e,dr.prototype.get,this)}else e=super.values();return e}forEach(e,t){this.K?super.forEach(((n,i,r)=>{e.call(t,r.get(i),i,r)})):super.forEach(e,t)}set(e,t){return oc(this),(e=this.S(e,!0,!1))==null?this:t==null?(super.delete(e),this):super.set(e,this.fa(t,!0,!0,this.K,!1,this.J))}Ma(e){const t=this.S(e[0],!1,!0);e=e[1],e=this.K?e===void 0?null:e:this.fa(e,!1,!0,void 0,!1,this.J),super.set(t,e)}has(e){return super.has(this.S(e,!1,!1))}get(e){e=this.S(e,!1,!1);const t=super.get(e);if(t!==void 0){var n=this.K;return n?((n=this.fa(t,!1,!0,n,this.ra,this.J))!==t&&super.set(e,n),n):t}}[Symbol.iterator](){return this.entries()}};function x2(e,t,n,i,r,s){return e=rc(e,i,n,s),r&&(e=cc(e)),e}function y2(e){return[e,this.get(e)]}let M2;function bd(){return M2||(M2=new dr(Co([]),void 0,void 0,void 0,g2))}function Ra(e){return pi?e[pi]:void 0}function Pa(e,t){for(const n in e)!isNaN(n)&&t(e,+n,e[n])}dr.prototype.toJSON=void 0;var ac=class{};const S2={Ka:!0};function E2(e,t){t<100||Os(t2,1)}function La(e,t,n,i){const r=i!==void 0;i=!!i;var s,o=pi;!r&&zs&&o&&(s=e[o])&&Pa(s,E2),o=[];var a=e.length;let l;s=4294967295;let c=!1;const h=!!(64&t),f=h?128&t?0:-1:void 0;1&t||(l=a&&e[a-1],l!=null&&typeof l=="object"&&l.constructor===Object?s=--a:l=void 0,!h||128&t||r||(c=!0,s=s-f+f)),t=void 0;for(var d=0;d<a;d++){let u=e[d];if(u!=null&&(u=n(u,i))!=null)if(h&&d>=s){const _=d-f;(t??(t={}))[_]=u}else o[d]=u}if(l)for(let u in l){if((a=l[u])==null||(a=n(a,i))==null)continue;let _;d=+u,h&&!Number.isNaN(d)&&(_=d+f)<s?o[_]=a:(t??(t={}))[u]=a}return t&&(c?o.push(t):o[s]=t),r&&pi&&(e=Ra(e))&&e instanceof ac&&(o[pi]=(function(u){const _=new ac;return Pa(u,((x,m,p)=>{_[m]=Oi(p)})),_.da=u.da,_})(e)),o}function b2(e){return e[0]=No(e[0]),e[1]=No(e[1]),e}function No(e){switch(typeof e){case"number":return Number.isFinite(e)?e:""+e;case"bigint":return Ql(e)?Number(e):""+e;case"boolean":return e?1:0;case"object":if(Array.isArray(e)){var t=0|e[Wt];return e.length===0&&1&t?void 0:La(e,t,No)}if(e!=null&&e[Gs]===Vs)return Td(e);if(e instanceof Yi){if((t=e.g)==null)e="";else if(typeof t=="string")e=t;else{if(Zh){for(var n="",i=0,r=t.length-10240;i<r;)n+=String.fromCharCode.apply(null,t.subarray(i,i+=10240));n+=String.fromCharCode.apply(null,i?t.subarray(i):t),t=btoa(n)}else{n===void 0&&(n=0),Kh(),n=jh[n],i=Array(Math.floor(t.length/3)),r=n[64]||"";let c=0,h=0;for(;c<t.length-2;c+=3){var s=t[c],o=t[c+1],a=t[c+2],l=n[s>>2];s=n[(3&s)<<4|o>>4],o=n[(15&o)<<2|a>>6],a=n[63&a],i[h++]=l+s+o+a}switch(l=0,a=r,t.length-c){case 2:a=n[(15&(l=t[c+1]))<<2]||r;case 1:t=t[c],i[h]=n[t>>2]+n[(3&t)<<4|l>>4]+a+r}t=i.join("")}e=e.g=t}return e}return e instanceof dr?e=e.size!==0?e.V(b2):void 0:void 0}return e}let T2,A2;function Td(e){return La(e=e.v,0|e[Wt],No)}function ts(e,t){return Ad(e,t[0],t[1])}function Ad(e,t,n,i=0){if(e==null){var r=32;n?(e=[n],r|=128):e=[],t&&(r=-16760833&r|(1023&t)<<14)}else{if(!Array.isArray(e))throw Error("narr");if(r=0|e[Wt],qh&&1&r)throw Error("rfarr");if(2048&r&&!(2&r)&&(function(){if(qh)throw Error("carr");Os(e2,5)})(),256&r)throw Error("farr");if(64&r)return(r|i)!==r&&Pn(e,r|i),e;if(n&&(r|=128,n!==e[0]))throw Error("mid");t:{r|=64;var s=(n=e).length;if(s){var o=s-1;const l=n[o];if(l!=null&&typeof l=="object"&&l.constructor===Object){if((o-=t=128&r?0:-1)>=1024)throw Error("pvtlmt");for(var a in l)(s=+a)<o&&(n[s+t]=l[a],delete l[a]);r=-16760833&r|(1023&o)<<14;break t}}if(t){if((a=Math.max(t,s-(128&r?0:-1)))>1024)throw Error("spvt");r=-16760833&r|(1023&a)<<14}}}return Pn(e,64|r|i),e}function w2(e,t){if(typeof e!="object")return e;if(Array.isArray(e)){var n=0|e[Wt];return e.length===0&&1&n?void 0:wd(e,n,t)}if(e!=null&&e[Gs]===Vs)return Cd(e);if(e instanceof dr){if(2&(t=e.J))return e;if(!e.size)return;if(n=Co(e.V()),e.K)for(e=0;e<n.length;e++){const i=n[e];let r=i[1];r=r==null||typeof r!="object"?void 0:r!=null&&r[Gs]===Vs?Cd(r):Array.isArray(r)?wd(r,0|r[Wt],!!(32&t)):void 0,i[1]=r}return n}return e instanceof Yi?e:void 0}function wd(e,t,n){return 2&t||(!n||4096&t||16&t?e=Ys(e,t,!1,n&&!(16&t)):(wo(e,34),4&t&&Object.freeze(e))),e}function lc(e,t,n){return e=new e.constructor(t),n&&(e.h=Jr),e.m=Jr,e}function Cd(e){const t=e.v,n=0|t[Wt];return mi(e,n)?e:uc(e,t,n)?lc(e,t):Ys(t,n)}function Ys(e,t,n,i){return i??(i=!!(34&t)),e=La(e,t,w2,i),i=32,n&&(i|=2),Pn(e,t=16769217&t|i),e}function cc(e){const t=e.v,n=0|t[Wt];return mi(e,n)?uc(e,t,n)?lc(e,t,!0):new e.constructor(Ys(t,n,!1)):e}function $s(e){if(e.h!==Jr)return!1;var t=e.v;return wo(t=Ys(t,0|t[Wt]),2048),e.v=t,e.h=void 0,e.m=void 0,!0}function js(e){if(!$s(e)&&mi(e,0|e.v[Wt]))throw Error()}function es(e,t){t===void 0&&(t=0|e[Wt]),32&t&&!(4096&t)&&Pn(e,4096|t)}function uc(e,t,n){return!!(2&n)||!(!(32&n)||4096&n)&&(Pn(t,2|n),e.h=Jr,!0)}const Rd=gi(0),Rr={};function ln(e,t,n,i,r){if((t=fr(e.v,t,n,r))!==null||i&&e.m!==Jr)return t}function fr(e,t,n,i){if(t===-1)return null;const r=t+(n?0:-1),s=e.length-1;let o,a;if(!(s<1+(n?0:-1))){if(r>=s)if(o=e[s],o!=null&&typeof o=="object"&&o.constructor===Object)n=o[t],a=!0;else{if(r!==s)return;n=o}else n=e[r];if(i&&n!=null){if((i=i(n))==null)return i;if(!Object.is(i,n))return a?o[t]=i:e[r]=i,i}return n}}function We(e,t,n,i){js(e),Ln(e=e.v,0|e[Wt],t,n,i)}function Ln(e,t,n,i,r){const s=n+(r?0:-1);var o=e.length-1;if(o>=1+(r?0:-1)&&s>=o){const a=e[o];if(a!=null&&typeof a=="object"&&a.constructor===Object)return a[n]=i,t}return s<=o?(e[s]=i,t):(i!==void 0&&(n>=(o=(t??(t=0|e[Wt]))>>14&1023||536870912)?i!=null&&(e[o+(r?0:-1)]={[n]:i}):e[s]=i),t)}function ns(){return n2===void 0?2:4}function is(e,t,n,i,r){let s=e.v,o=0|s[Wt];i=mi(e,o)?1:i,r=!!r||i===3,i===2&&$s(e)&&(s=e.v,o=0|s[Wt]);let a=(e=hc(s,t))===Zr?7:0|e[Wt],l=dc(a,o);var c=!(4&l);if(c){4&l&&(e=Oi(e),a=0,l=ss(l,o),o=Ln(s,o,t,e));let h=0,f=0;for(;h<e.length;h++){const d=n(e[h]);d!=null&&(e[f++]=d)}f<h&&(e.length=f),n=-513&(4|l),l=n&=-1025,l&=-4097}return l!==a&&(Pn(e,l),2&l&&Object.freeze(e)),Pd(e,l,s,o,t,i,c,r)}function Pd(e,t,n,i,r,s,o,a){let l=t;return s===1||s===4&&(2&t||!(16&t)&&32&i)?rs(t)||((t|=!e.length||o&&!(4096&t)||32&i&&!(4096&t||16&t)?2:256)!==l&&Pn(e,t),Object.freeze(e)):(s===2&&rs(t)&&(e=Oi(e),l=0,t=ss(t,i),i=Ln(n,i,r,e)),rs(t)||(a||(t|=16),t!==l&&Pn(e,t))),2&t||!(4096&t||16&t)||es(n,i),e}function hc(e,t,n){return e=fr(e,t,n),Array.isArray(e)?e:Zr}function dc(e,t){return 2&t&&(e|=2),1|e}function rs(e){return!!(2&e)&&!!(4&e)||!!(256&e)}function Ld(e){return Jl(e,!0)}function Dd(e){e=Oi(e);for(let t=0;t<e.length;t++){const n=e[t]=Oi(e[t]);Array.isArray(n[1])&&(n[1]=Co(n[1]))}return Ro(e)}function Pr(e,t,n,i){js(e),Ln(e=e.v,0|e[Wt],t,(i==="0"?Number(n)===0:n===i)?void 0:n)}function Ks(e,t,n){if(2&t)throw Error();const i=Hs(t);let r=hc(e,n,i),s=r===Zr?7:0|r[Wt],o=dc(s,t);return(2&o||rs(o)||16&o)&&(o===s||rs(o)||Pn(r,o),r=Oi(r),s=0,o=ss(o,t),Ln(e,t,n,r,i)),o&=-13,o!==s&&Pn(r,o),r}function fc(e,t){var n=Of;return mc(pc(e=e.v),e,void 0,n)===t?t:-1}function pc(e){if(zs)return e[Ao]??(e[Ao]=new Map);if(Ao in e)return e[Ao];const t=new Map;return Object.defineProperty(e,Ao,{value:t}),t}function Id(e,t,n,i,r){const s=pc(e),o=mc(s,e,t,n,r);return o!==i&&(o&&(t=Ln(e,t,o,void 0,r)),s.set(n,i)),t}function mc(e,t,n,i,r){let s=e.get(i);if(s!=null)return s;s=0;for(let o=0;o<i.length;o++){const a=i[o];fr(t,a,r)!=null&&(s!==0&&(n=Ln(t,n,s,void 0,r)),s=a)}return e.set(i,s),s}function gc(e,t,n){let i=0|e[Wt];const r=Hs(i),s=fr(e,n,r);let o;if(s!=null&&s[Gs]===Vs){if(!mi(s))return $s(s),s.v;o=s.v}else Array.isArray(s)&&(o=s);if(o){const a=0|o[Wt];2&a&&(o=Ys(o,a))}return o=ts(o,t),o!==s&&Ln(e,i,n,o,r),o}function Fd(e,t,n,i,r){let s=!1;if((i=fr(e,i,r,(o=>{const a=rc(o,n,!1,t);return s=a!==o&&a!=null,a})))!=null)return s&&!mi(i)&&es(e,t),i}function Fe(e,t,n,i){let r=e.v,s=0|r[Wt];if((t=Fd(r,s,t,n,i))==null)return t;if(s=0|r[Wt],!mi(e,s)){const o=cc(t);o!==t&&($s(e)&&(r=e.v,s=0|r[Wt]),s=Ln(r,s,n,t=o,i),es(r,s))}return t}function Ud(e,t,n,i,r,s,o,a){var l=mi(e,n);s=l?1:s,o=!!o||s===3,l=a&&!l,(s===2||l)&&$s(e)&&(n=0|(t=e.v)[Wt]);var c=(e=hc(t,r))===Zr?7:0|e[Wt],h=dc(c,n);if(a=!(4&h)){var f=e,d=n;const u=!!(2&h);u&&(d|=2);let _=!u,x=!0,m=0,p=0;for(;m<f.length;m++){const C=rc(f[m],i,!1,d);if(C instanceof i){if(!u){const w=mi(C);_&&(_=!w),x&&(x=w)}f[p++]=C}}p<m&&(f.length=p),h|=4,h=x?-4097&h:4096|h,h=_?8|h:-9&h}if(h!==c&&(Pn(e,h),2&h&&Object.freeze(e)),l&&!(8&h||!e.length&&(s===1||s===4&&(2&h||!(16&h)&&32&n)))){for(rs(h)&&(e=Oi(e),h=ss(h,n),n=Ln(t,n,r,e)),i=e,l=h,c=0;c<i.length;c++)(f=i[c])!==(h=cc(f))&&(i[c]=h);l|=8,Pn(e,h=l=i.length?4096|l:-4097&l)}return Pd(e,h,t,n,r,s,a,o)}function pr(e,t,n){const i=e.v;return Ud(e,i,0|i[Wt],t,n,ns(),!1,!0)}function Nd(e){return e==null&&(e=void 0),e}function te(e,t,n,i,r){return We(e,n,i=Nd(i),r),i&&!mi(i)&&es(e.v),e}function Bo(e,t,n,i){t:{var r=i=Nd(i);js(e);const s=e.v;let o=0|s[Wt];if(r==null){const a=pc(s);if(mc(a,s,o,n)!==t)break t;a.set(n,0)}else o=Id(s,o,n,t);Ln(s,o,t,r)}i&&!mi(i)&&es(e.v)}function ss(e,t){return-273&(2&t?2|e:-3&e)}function _c(e,t,n,i){var r=i;js(e),e=Ud(e,i=e.v,0|i[Wt],n,t,2,!0),r=r??new n,e.push(r),t=n=e===Zr?7:0|e[Wt],(r=mi(r))?(n&=-9,e.length===1&&(n&=-4097)):n|=4096,n!==t&&Pn(e,n),r||es(i)}function wi(e,t,n){return qs(ln(e,t,void 0,n))}function vn(e,t){return ln(e,t,void 0,void 0,ji)??0}function mr(e,t,n){if(n!=null){if(typeof n!="number"||!wa(n))throw Kl("int32");n|=0}We(e,t,n)}function jt(e,t,n){We(e,t,Do(n))}function _i(e,t,n){Pr(e,t,Uo(n),"")}function Da(e,t,n){{js(e);const o=e.v;let a=0|o[Wt];if(n==null)Ln(o,a,t);else{var i=e=n===Zr?7:0|n[Wt],r=rs(e),s=r||Object.isFrozen(n);for(r||(e=0),s||(n=Oi(n),i=0,e=ss(e,a),s=!1),e|=5,e|=(4&e?512&e?512:1024&e?1024:0:void 0)??1024,r=0;r<n.length;r++){const l=n[r],c=Sd(l);Object.is(l,c)||(s&&(n=Oi(n),i=0,e=ss(e,a),s=!1),n[r]=c)}e!==i&&(s&&(n=Oi(n),e=ss(e,a)),Pn(n,e)),Ln(o,a,t,n)}}}function Ia(e,t,n){js(e),is(e,t,zn,2,!0).push(Sd(n))}var Zs=class{constructor(e,t,n){if(this.buffer=e,n&&!t)throw Error();this.g=t}};function vc(e,t){if(typeof e=="string")return new Zs(Qh(e),t);if(Array.isArray(e))return new Zs(new Uint8Array(e),t);if(e.constructor===Uint8Array)return new Zs(e,!1);if(e.constructor===ArrayBuffer)return e=new Uint8Array(e),new Zs(e,!1);if(e.constructor===Yi)return t=jl(e)||new Uint8Array(0),new Zs(t,!0,e);if(e instanceof Uint8Array)return e=e.constructor===Uint8Array?e:new Uint8Array(e.buffer,e.byteOffset,e.byteLength),new Zs(e,!1);throw Error()}function xc(e,t){let n,i=0,r=0,s=0;const o=e.h;let a=e.g;do n=o[a++],i|=(127&n)<<s,s+=7;while(s<32&&128&n);if(s>32)for(r|=(127&n)>>4,s=3;s<32&&128&n;s+=7)n=o[a++],r|=(127&n)<<s;if(os(e,a),!(128&n))return t(i>>>0,r>>>0);throw Error()}function yc(e){let t=0,n=e.g;const i=n+10,r=e.h;for(;n<i;){const s=r[n++];if(t|=s,(128&s)==0)return os(e,n),!!(127&t)}throw Error()}function Lr(e){const t=e.h;let n=e.g,i=t[n++],r=127&i;if(128&i&&(i=t[n++],r|=(127&i)<<7,128&i&&(i=t[n++],r|=(127&i)<<14,128&i&&(i=t[n++],r|=(127&i)<<21,128&i&&(i=t[n++],r|=i<<28,128&i&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++]&&128&t[n++])))))throw Error();return os(e,n),r}function Ki(e){return Lr(e)>>>0}function Fa(e){var t=e.h;const n=e.g;var i=t[n],r=t[n+1];const s=t[n+2];return t=t[n+3],os(e,e.g+4),e=2*((r=(i<<0|r<<8|s<<16|t<<24)>>>0)>>31)+1,i=r>>>23&255,r&=8388607,i==255?r?NaN:e*(1/0):i==0?1401298464324817e-60*e*r:e*Math.pow(2,i-150)*(r+8388608)}function C2(e){return Lr(e)}function os(e,t){if(e.g=t,t>e.l)throw Error()}function Bd(e,t){if(t<0)throw Error();const n=e.g;if((t=n+t)>e.l)throw Error();return e.g=t,n}function Od(e,t){if(t==0)return Kr();var n=Bd(e,t);return e.Y&&e.j?n=e.h.subarray(n,n+t):(e=e.h,n=n===(t=n+t)?new Uint8Array(0):c2?e.slice(n,t):new Uint8Array(e.subarray(n,t))),n.length==0?Kr():new Yi(n,Bs)}var kd=[];function zd(e,t,n,i){if(Ba.length){const r=Ba.pop();return r.o(i),r.g.init(e,t,n,i),r}return new R2(e,t,n,i)}function Gd(e){e.g.clear(),e.l=-1,e.h=-1,Ba.length<100&&Ba.push(e)}function Vd(e){var t=e.g;if(t.g==t.l)return!1;e.m=e.g.g;var n=Ki(e.g);if(t=n>>>3,!((n&=7)>=0&&n<=5)||t<1)throw Error();return e.l=t,e.h=n,!0}function Ua(e){switch(e.h){case 0:e.h!=0?Ua(e):yc(e.g);break;case 1:os(e=e.g,e.g+8);break;case 2:if(e.h!=2)Ua(e);else{var t=Ki(e.g);os(e=e.g,e.g+t)}break;case 5:os(e=e.g,e.g+4);break;case 3:for(t=e.l;;){if(!Vd(e))throw Error();if(e.h==4){if(e.l!=t)throw Error();break}Ua(e)}break;default:throw Error()}}function Oo(e,t,n){const i=e.g.l;var r=Ki(e.g);let s=(r=e.g.g+r)-i;if(s<=0&&(e.g.l=r,n(t,e,void 0,void 0,void 0),s=r-e.g.g),s)throw Error();return e.g.g=r,e.g.l=i,t}function Mc(e){var t=Ki(e.g),n=Bd(e=e.g,t);if(e=e.h,V_){var i,r=e;(i=ql)||(i=ql=new TextDecoder("utf-8",{fatal:!0})),t=n+t,r=n===0&&t===r.length?r:r.subarray(n,t);try{var s=i.decode(r)}catch(a){if(Sa===void 0){try{i.decode(new Uint8Array([128]))}catch{}try{i.decode(new Uint8Array([97])),Sa=!0}catch{Sa=!1}}throw!Sa&&(ql=void 0),a}}else{t=(s=n)+t,n=[];let a,l=null;for(;s<t;){var o=e[s++];o<128?n.push(o):o<224?s>=t?jr():(a=e[s++],o<194||(192&a)!=128?(s--,jr()):n.push((31&o)<<6|63&a)):o<240?s>=t-1?jr():(a=e[s++],(192&a)!=128||o===224&&a<160||o===237&&a>=160||(192&(i=e[s++]))!=128?(s--,jr()):n.push((15&o)<<12|(63&a)<<6|63&i)):o<=244?s>=t-2?jr():(a=e[s++],(192&a)!=128||a-144+(o<<28)>>30!=0||(192&(i=e[s++]))!=128||(192&(r=e[s++]))!=128?(s--,jr()):(o=(7&o)<<18|(63&a)<<12|(63&i)<<6|63&r,o-=65536,n.push(55296+(o>>10&1023),56320+(1023&o)))):jr(),n.length>=8192&&(l=Hh(l,n),n.length=0)}s=Hh(l,n)}return s}function Hd(e){const t=Ki(e.g);return Od(e.g,t)}function Na(e,t,n){var i=Ki(e.g);for(i=e.g.g+i;e.g.g<i;)n.push(t(e.g))}var R2=class{constructor(e,t,n,i){if(kd.length){const r=kd.pop();r.init(e,t,n,i),e=r}else e=new class{constructor(r,s,o,a){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.init(r,s,o,a)}init(r,s,o,{Y:a=!1,ea:l=!1}={}){this.Y=a,this.ea=l,r&&(r=vc(r,this.ea),this.h=r.buffer,this.j=r.g,this.m=s||0,this.l=o!==void 0?this.m+o:this.h.length,this.g=this.m)}clear(){this.h=null,this.j=!1,this.g=this.l=this.m=0,this.Y=!1}}(e,t,n,i);this.g=e,this.m=this.g.g,this.h=this.l=-1,this.o(i)}o({ha:e=!1}={}){this.ha=e}},Ba=[];function Wd(e){return e?/^\d+$/.test(e)?(Aa(e),new Sc(an,bn)):null:P2||(P2=new Sc(0,0))}var Sc=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let P2;function Xd(e){return e?/^-?\d+$/.test(e)?(Aa(e),new Ec(an,bn)):null:L2||(L2=new Ec(0,0))}var Ec=class{constructor(e,t){this.h=e>>>0,this.g=t>>>0}};let L2;function Js(e,t,n){for(;n>0||t>127;)e.g.push(127&t|128),t=(t>>>7|n<<25)>>>0,n>>>=7;e.g.push(t)}function Qs(e,t){for(;t>127;)e.g.push(127&t|128),t>>>=7;e.g.push(t)}function Oa(e,t){if(t>=0)Qs(e,t);else{for(let n=0;n<9;n++)e.g.push(127&t|128),t>>=7;e.g.push(1)}}function bc(e){var t=an;e.g.push(t>>>0&255),e.g.push(t>>>8&255),e.g.push(t>>>16&255),e.g.push(t>>>24&255)}function to(e,t){t.length!==0&&(e.l.push(t),e.h+=t.length)}function Ci(e,t,n){Qs(e.g,8*t+n)}function Tc(e,t){return Ci(e,t,2),t=e.g.end(),to(e,t),t.push(e.h),t}function Ac(e,t){var n=t.pop();for(n=e.h+e.g.length()-n;n>127;)t.push(127&n|128),n>>>=7,e.h++;t.push(n),e.h++}function ka(e,t,n){Ci(e,t,2),Qs(e.g,n.length),to(e,e.g.end()),to(e,n)}function za(e,t,n,i){n!=null&&(t=Tc(e,t),i(n,e),Ac(e,t))}function Zi(){const e=class{constructor(){throw Error()}};return Object.setPrototypeOf(e,e.prototype),e}var wc=Zi(),qd=Zi(),Cc=Zi(),Rc=Zi(),Pc=Zi(),Yd=Zi(),D2=Zi(),Ga=Zi(),$d=Zi(),jd=Zi();function Ji(e,t,n){var i=e.v;pi&&pi in i&&(i=i[pi])&&delete i[t.g],t.h?t.j(e,t.h,t.g,n,t.l):t.j(e,t.g,n,t.l)}var Xt=class{constructor(e,t){this.v=Ad(e,t,void 0,2048)}toJSON(){return Td(this)}j(){var r;var e=fv,t=this.v,n=e.g,i=pi;if(zs&&i&&((r=t[i])==null?void 0:r[n])!=null&&Os(Q_,3),t=e.g,id&&pi&&id===void 0&&(i=(n=this.v)[pi])&&(i=i.da))try{i(n,t,S2)}catch(s){Xh(s)}return e.h?e.m(this,e.h,e.g,e.l):e.m(this,e.g,e.defaultValue,e.l)}clone(){const e=this.v,t=0|e[Wt];return uc(this,e,t)?lc(this,e,!0):new this.constructor(Ys(e,t,!1))}};Xt.prototype[Gs]=Vs,Xt.prototype.toString=function(){return this.v.toString()};var eo=class{constructor(e,t,n){this.g=e,this.h=t,e=wc,this.l=!!e&&n===e||!1}};function Va(e,t){return new eo(e,t,wc)}function Kd(e,t,n,i,r){za(e,n,nf(t,i),r)}const I2=Va((function(e,t,n,i,r){return e.h===2&&(Oo(e,gc(t,i,n),r),!0)}),Kd),F2=Va((function(e,t,n,i,r){return e.h===2&&(Oo(e,gc(t,i,n),r),!0)}),Kd);var Ha=Symbol(),Wa=Symbol(),Lc=Symbol(),Zd=Symbol(),Jd=Symbol();let Qd,tf;function as(e,t,n,i){var r=i[e];if(r)return r;(r={}).qa=i,r.T=(function(f){switch(typeof f){case"boolean":return T2||(T2=[0,void 0,!0]);case"number":return f>0?void 0:f===0?A2||(A2=[0,void 0]):[-f,void 0];case"string":return[0,f];case"object":return f}})(i[0]);var s=i[1];let o=1;s&&s.constructor===Object&&(r.ba=s,typeof(s=i[++o])=="function"&&(r.ma=!0,Qd??(Qd=s),tf??(tf=i[o+1]),s=i[o+=2]));const a={};for(;s&&Array.isArray(s)&&s.length&&typeof s[0]=="number"&&s[0]>0;){for(var l=0;l<s.length;l++)a[s[l]]=s;s=i[++o]}for(l=1;s!==void 0;){let f;typeof s=="number"&&(l+=s,s=i[++o]);var c=void 0;if(s instanceof eo?f=s:(f=I2,o--),f==null?void 0:f.l){s=i[++o],c=i;var h=o;typeof s=="function"&&(s=s(),c[h]=s),c=s}for(h=l+1,typeof(s=i[++o])=="number"&&s<0&&(h-=s,s=i[++o]);l<h;l++){const d=a[l];c?n(r,l,f,c,d):t(r,l,f,d)}}return i[e]=r}function ef(e){return Array.isArray(e)?e[0]instanceof eo?e:[F2,e]:[e,void 0]}function nf(e,t){return e instanceof Xt?e.v:Array.isArray(e)?ts(e,t):void 0}function Dc(e,t,n,i){const r=n.g;e[t]=i?(s,o,a)=>r(s,o,a,i):r}function Ic(e,t,n,i,r){const s=n.g;let o,a;e[t]=(l,c,h)=>s(l,c,h,a||(a=as(Wa,Dc,Ic,i).T),o||(o=Fc(i)),r)}function Fc(e){let t=e[Lc];if(t!=null)return t;const n=as(Wa,Dc,Ic,e);return t=n.ma?(i,r)=>Qd(i,r,n):(i,r)=>{for(;Vd(r)&&r.h!=4;){var s=r.l,o=n[s];if(o==null){var a=n.ba;a&&(a=a[s])&&(a=N2(a))!=null&&(o=n[s]=a)}if(o==null||!o(r,i,s)){if(o=(a=r).m,Ua(a),a.ha)var l=void 0;else l=a.g.g-o,a.g.g=o,l=Od(a.g,l);o=void 0,a=i,l&&((o=a[pi]??(a[pi]=new ac))[s]??(o[s]=[])).push(l)}}return(i=Ra(i))&&(i.da=n.qa[Jd]),!0},e[Lc]=t,e[Jd]=U2.bind(e),t}function U2(e,t,n,i){var r=this[Wa];const s=this[Lc],o=ts(void 0,r.T),a=Ra(e);if(a){var l=!1,c=r.ba;if(c){if(r=(h,f,d)=>{if(d.length!==0)if(c[f])for(const u of d){h=zd(u);try{l=!0,s(o,h)}finally{Gd(h)}}else i==null||i(e,f,d)},t==null)Pa(a,r);else if(a!=null){const h=a[t];h&&r(a,t,h)}if(l){let h=0|e[Wt];if(2&h&&2048&h&&!(n!=null&&n.Ka))throw Error();const f=Hs(h),d=(u,_)=>{if(fr(e,u,f)!=null){if((n==null?void 0:n.Qa)===1)return;throw Error()}_!=null&&(h=Ln(e,h,u,_,f)),delete a[u]};t==null?ld(o,0|o[Wt],((u,_)=>{d(u,_)})):d(t,fr(o,t,f))}}}}function N2(e){const t=(e=ef(e))[0].g;if(e=e[1]){const n=Fc(e),i=as(Wa,Dc,Ic,e).T;return(r,s,o)=>t(r,s,o,i,n)}return t}function Xa(e,t,n){e[t]=n.h}function qa(e,t,n,i){let r,s;const o=n.h;e[t]=(a,l,c)=>o(a,l,c,s||(s=as(Ha,Xa,qa,i).T),r||(r=rf(i)))}function rf(e){let t=e[Zd];if(!t){const n=as(Ha,Xa,qa,e);t=(i,r)=>sf(i,r,n),e[Zd]=t}return t}function sf(e,t,n){ld(e,0|e[Wt],((i,r)=>{if(r!=null){var s=(function(o,a){var l=o[a];if(l)return l;if((l=o.ba)&&(l=l[a])){var c=(l=ef(l))[0].h;if(l=l[1]){const h=rf(l),f=as(Ha,Xa,qa,l).T;l=o.ma?tf(f,h):(d,u,_)=>c(d,u,_,f,h)}else l=c;return o[a]=l}})(n,i);s?s(t,r,i):i<500||Os(Zl,3)}})),(e=Ra(e))&&Pa(e,((i,r,s)=>{for(to(t,t.g.end()),i=0;i<s.length;i++)to(t,jl(s[i])||new Uint8Array(0))}))}const B2=gi(0);function no(e,t){if(Array.isArray(t)){var n=0|t[Wt];if(4&n)return t;for(var i=0,r=0;i<t.length;i++){const s=e(t[i]);s!=null&&(t[r++]=s)}return r<i&&(t.length=r),(e=-1537&(5|n))!==n&&Pn(t,e),2&e&&Object.freeze(t),t}}function Wn(e,t,n){return new eo(e,t,n)}function io(e,t,n){return new eo(e,t,n)}function Xn(e,t,n){Ln(e,0|e[Wt],t,n,Hs(0|e[Wt]))}var O2=Va((function(e,t,n,i,r){if(e.h!==2)return!1;if(e=Oi(e=Oo(e,ts([void 0,void 0],i),r)),r=Hs(i=0|t[Wt]),2&i)throw Error();let s=fr(t,n,r);if(s instanceof dr)(2&s.J)!=0?(s=s.V(),s.push(e),Ln(t,i,n,s,r)):s.Ma(e);else if(Array.isArray(s)){var o=0|s[Wt];8192&o||Pn(s,o|=8192),2&o&&(s=Dd(s),Ln(t,i,n,s,r)),s.push(e)}else Ln(t,i,n,Ro([e]),r);return!0}),(function(e,t,n,i,r){if(t instanceof dr)t.forEach(((s,o)=>{za(e,n,ts([o,s],i),r)}));else if(Array.isArray(t)){for(let s=0;s<t.length;s++){const o=t[s];Array.isArray(o)&&za(e,n,ts(o,i),r)}Ro(t)}}));function of(e,t,n){(t=ji(t))!=null&&(Ci(e,n,5),e=e.g,tc(t),bc(e))}function af(e,t,n){if(t=(function(i){if(i==null)return i;const r=typeof i;if(r==="bigint")return String(Lo(64,i));if(Fo(i)){if(r==="string")return xd(i);if(r==="number")return ic(i)}})(t),t!=null&&(typeof t=="string"&&Xd(t),t!=null))switch(Ci(e,n,0),typeof t){case"number":e=e.g,Ws(t),Js(e,an,bn);break;case"bigint":n=BigInt.asUintN(64,t),n=new Ec(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Js(e.g,n.h,n.g);break;default:n=Xd(t),Js(e.g,n.h,n.g)}}function lf(e,t,n){(t=qs(t))!=null&&t!=null&&(Ci(e,n,0),Oa(e.g,t))}function cf(e,t,n){(t=gd(t))!=null&&(Ci(e,n,0),e.g.g.push(t?1:0))}function uf(e,t,n){(t=zn(t))!=null&&ka(e,n,Wh(t))}function hf(e,t,n,i,r){za(e,n,nf(t,i),r)}function df(e,t,n){(t=t==null||typeof t=="string"||t instanceof Yi?t:void 0)!=null&&ka(e,n,vc(t,!0).buffer)}function ff(e,t,n){(t=_d(t))!=null&&t!=null&&(Ci(e,n,0),Qs(e.g,t))}function pf(e,t,n){return(e.h===5||e.h===2)&&(t=Ks(t,0|t[Wt],n),e.h==2?Na(e,Fa,t):t.push(Fa(e.g)),!0)}var Tn=Wn((function(e,t,n){return e.h===5&&(Xn(t,n,Fa(e.g)),!0)}),of,Ga),k2=io(pf,(function(e,t,n){if((t=no(ji,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(Ci(i,r,5),i=i.g,tc(s),bc(i))}}),Ga),Uc=io(pf,(function(e,t,n){if((t=no(ji,t))!=null&&t.length){Ci(e,n,2),Qs(e.g,4*t.length);for(let i=0;i<t.length;i++)n=e.g,tc(t[i]),bc(n)}}),Ga),z2=Wn((function(e,t,n){return e.h===5&&(Xn(t,n,(e=Fa(e.g))===0?void 0:e),!0)}),of,Ga),Dr=Wn((function(e,t,n){return e.h!==0?e=!1:(Xn(t,n,xc(e.g,pd)),e=!0),e}),af,Yd),Nc=Wn((function(e,t,n){return e.h!==0?t=!1:(Xn(t,n,(e=xc(e.g,pd))===B2?void 0:e),t=!0),t}),af,Yd),G2=Wn((function(e,t,n){return e.h!==0?e=!1:(Xn(t,n,xc(e.g,h2)),e=!0),e}),(function(e,t,n){if(t=(function(i){if(i==null)return i;var r=typeof i;if(r==="bigint")return String(d2(64,i));if(Fo(i)){if(r==="string")return r=Xs(Number(i)),Qr(r)&&r>=0?i=String(r):((r=i.indexOf("."))!==-1&&(i=i.substring(0,r)),(r=i[0]!=="-"&&((r=i.length)<20||r===20&&i<="18446744073709551615"))||(Aa(i),i=Po(an,bn))),i;if(r==="number")return(i=Xs(i))>=0&&Qr(i)||(Ws(i),i=fd(an,bn)),i}})(t),t!=null&&(typeof t=="string"&&Wd(t),t!=null))switch(Ci(e,n,0),typeof t){case"number":e=e.g,Ws(t),Js(e,an,bn);break;case"bigint":n=BigInt.asUintN(64,t),n=new Sc(Number(n&BigInt(4294967295)),Number(n>>BigInt(32))),Js(e.g,n.h,n.g);break;default:n=Wd(t),Js(e.g,n.h,n.g)}}),D2),Dn=Wn((function(e,t,n){return e.h===0&&(Xn(t,n,Lr(e.g)),!0)}),lf,Rc),ko=io((function(e,t,n){return(e.h===0||e.h===2)&&(t=Ks(t,0|t[Wt],n),e.h==2?Na(e,Lr,t):t.push(Lr(e.g)),!0)}),(function(e,t,n){if((t=no(qs,t))!=null&&t.length){n=Tc(e,n);for(let i=0;i<t.length;i++)Oa(e.g,t[i]);Ac(e,n)}}),Rc),ro=Wn((function(e,t,n){return e.h===0&&(Xn(t,n,(e=Lr(e.g))===0?void 0:e),!0)}),lf,Rc),cn=Wn((function(e,t,n){return e.h===0&&(Xn(t,n,yc(e.g)),!0)}),cf,qd),ls=Wn((function(e,t,n){return e.h===0&&(Xn(t,n,(e=yc(e.g))===!1?void 0:e),!0)}),cf,qd),qn=io((function(e,t,n){return e.h===2&&(e=Mc(e),Ks(t,0|t[Wt],n).push(e),!0)}),(function(e,t,n){if((t=no(zn,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&ka(i,r,Wh(s))}}),Cc),Ir=Wn((function(e,t,n){return e.h===2&&(Xn(t,n,(e=Mc(e))===""?void 0:e),!0)}),uf,Cc),$e=Wn((function(e,t,n){return e.h===2&&(Xn(t,n,Mc(e)),!0)}),uf,Cc),Nn=(function(e,t,n=wc){return new eo(e,t,n)})((function(e,t,n,i,r){return e.h===2&&(i=ts(void 0,i),Ks(t,0|t[Wt],n).push(i),Oo(e,i,r),!0)}),(function(e,t,n,i,r){if(Array.isArray(t)){for(let s=0;s<t.length;s++)hf(e,t[s],n,i,r);1&(e=0|t[Wt])||Pn(t,1|e)}})),tn=Va((function(e,t,n,i,r,s){if(e.h!==2)return!1;let o=0|t[Wt];return Id(t,o,s,n,Hs(o)),Oo(e,t=gc(t,i,n),r),!0}),hf),mf=Wn((function(e,t,n){return e.h===2&&(Xn(t,n,Hd(e)),!0)}),df,$d),V2=io((function(e,t,n){return(e.h===0||e.h===2)&&(t=Ks(t,0|t[Wt],n),e.h==2?Na(e,Ki,t):t.push(Ki(e.g)),!0)}),(function(e,t,n){if((t=no(_d,t))!=null)for(let o=0;o<t.length;o++){var i=e,r=n,s=t[o];s!=null&&(Ci(i,r,0),Qs(i.g,s))}}),Pc),H2=Wn((function(e,t,n){return e.h===0&&(Xn(t,n,(e=Ki(e.g))===0?void 0:e),!0)}),ff,Pc),Yn=Wn((function(e,t,n){return e.h===0&&(Xn(t,n,Lr(e.g)),!0)}),(function(e,t,n){(t=qs(t))!=null&&(t=parseInt(t,10),Ci(e,n,0),Oa(e.g,t))}),jd);class W2{constructor(t,n){var i=vi;this.g=t,this.h=n,this.m=Fe,this.j=te,this.defaultValue=void 0,this.l=i.Oa!=null?cd:void 0}register(){Ea(this)}}function Qi(e,t){return new W2(e,t)}function Fr(e,t){return(n,i)=>{{const s={ea:!0};i&&Object.assign(s,i),n=zd(n,void 0,void 0,s);try{const o=new e,a=o.v;Fc(t)(a,n);var r=o}finally{Gd(n)}}return r}}function Ya(e){return function(){const t=new class{constructor(){this.l=[],this.h=0,this.g=new class{constructor(){this.g=[]}length(){return this.g.length}end(){const o=this.g;return this.g=[],o}}}};sf(this.v,t,as(Ha,Xa,qa,e)),to(t,t.g.end());const n=new Uint8Array(t.h),i=t.l,r=i.length;let s=0;for(let o=0;o<r;o++){const a=i[o];n.set(a,s),s+=a.length}return t.l=[n],n}}var gf=class extends Xt{constructor(e){super(e)}},_f=[0,Ir,Wn((function(e,t,n){return e.h===2&&(Xn(t,n,(e=Hd(e))===Kr()?void 0:e),!0)}),(function(e,t,n){if(t!=null){if(t instanceof Xt){const i=t.Ra;return void(i?(t=i(t),t!=null&&ka(e,n,vc(t,!0).buffer)):Os(Zl,3))}if(Array.isArray(t))return void Os(Zl,3)}df(e,t,n)}),$d)];let Bc,vf=globalThis.trustedTypes;function xf(e){var t;return Bc===void 0&&(Bc=(function(){let n=null;if(!vf)return n;try{const i=r=>r;n=vf.createPolicy("goog#html",{createHTML:i,createScript:i,createScriptURL:i})}catch{}return n})()),e=(t=Bc)?t.createScriptURL(e):e,new class{constructor(n){this.g=n}toString(){return this.g+""}}(e)}function $a(e,...t){if(t.length===0)return xf(e[0]);let n=e[0];for(let i=0;i<t.length;i++)n+=encodeURIComponent(t[i])+e[i+1];return xf(n)}var yf=[0,Dn,Yn,cn,-1,ko,Yn,-1,cn],X2=class extends Xt{constructor(e){super(e)}},Mf=[0,cn,$e,cn,Yn,-1,io((function(e,t,n){return(e.h===0||e.h===2)&&(t=Ks(t,0|t[Wt],n),e.h==2?Na(e,C2,t):t.push(Lr(e.g)),!0)}),(function(e,t,n){if((t=no(qs,t))!=null&&t.length){n=Tc(e,n);for(let i=0;i<t.length;i++)Oa(e.g,t[i]);Ac(e,n)}}),jd),$e,-1,[0,cn,-1],Yn,cn,-1],Sf=[0,3,cn,-1,2,[0,[2],Dn,tn,[0,Wn((function(e,t,n){return e.h===0&&(Xn(t,n,Ki(e.g)),!0)}),ff,Pc)]],[0,Yn,cn,Yn,cn,Yn,cn,$e,-1],[0,[3,4],$e,-1,tn,[0,Dn],tn,[0,Yn]],[0]],Ef=[0,$e,-2],bf=class extends Xt{constructor(e){super(e)}},Tf=[0],Af=[0,Dn,cn,1,cn,-4],vi=class extends Xt{constructor(e){super(e,2)}},In={};In[336783863]=[0,$e,cn,-1,Dn,[0,[1,2,3,4,5,6,7,8,9],tn,Tf,tn,Mf,tn,Ef,tn,Af,tn,yf,tn,[0,$e,-2],tn,[0,$e,Yn],tn,Sf,tn,[0,Yn,-1,cn]],[0,$e],cn,[0,[1,3],[2,4],tn,[0,ko],-1,tn,[0,qn],-1,Nn,[0,$e,-1]],$e];var wf=[0,Nc,-1,ls,-3,Nc,ko,Ir,ro,Nc,-1,ls,ro,ls,-2,Ir];function en(e,t){Ia(e,3,t)}function Te(e,t){Ia(e,4,t)}var ni=class extends Xt{constructor(e){super(e,500)}o(e){return te(this,0,7,e)}},zo=[-1,{}],Cf=[0,$e,1,zo],Rf=[0,$e,qn,zo];function Ri(e,t){_c(e,1,ni,t)}function un(e,t){Ia(e,10,t)}function ke(e,t){Ia(e,15,t)}var xi=class extends Xt{constructor(e){super(e,500)}o(e){return te(this,0,1001,e)}},Pf=[-500,Nn,[-500,Ir,-1,qn,-3,[-2,In,cn],Nn,_f,ro,-1,Cf,Rf,Nn,[0,Ir,ls],Ir,wf,ro,qn,987,qn],4,Nn,[-500,$e,-1,[-1,{}],998,$e],Nn,[-500,$e,qn,-1,[-2,{},cn],997,qn,-1],ro,Nn,[-500,$e,qn,zo,998,qn],qn,ro,Cf,Rf,Nn,[0,Ir,-1,zo],qn,-2,wf,Ir,-1,ls,[0,ls,H2],978,zo,Nn,_f];xi.prototype.g=Ya(Pf);var q2=Fr(xi,Pf),Y2=class extends Xt{constructor(e){super(e)}},Lf=class extends Xt{constructor(e){super(e)}g(){return pr(this,Y2,1)}},Df=[0,Nn,[0,Dn,Tn,$e,-1]],ja=Fr(Lf,Df),$2=class extends Xt{constructor(e){super(e)}},j2=class extends Xt{constructor(e){super(e)}},Oc=class extends Xt{constructor(e){super(e)}l(){return Fe(this,$2,2)}g(){return pr(this,j2,5)}},If=Fr(class extends Xt{constructor(e){super(e)}},[0,qn,ko,Uc,[0,Yn,[0,Dn,-3],[0,Tn,-3],[0,Dn,-1,[0,Nn,[0,Dn,-2]]],Nn,[0,Tn,-1,$e,Tn]],$e,-1,Dr,Nn,[0,Dn,Tn],qn,Dr]),Ff=class extends Xt{constructor(e){super(e)}},so=Fr(class extends Xt{constructor(e){super(e)}},[0,Nn,[0,Tn,-4]]),Uf=class extends Xt{constructor(e){super(e)}},Go=Fr(class extends Xt{constructor(e){super(e)}},[0,Nn,[0,Tn,-4]]),K2=class extends Xt{constructor(e){super(e)}},Z2=[0,Dn,-1,Uc,Yn],Nf=class extends Xt{constructor(e){super(e)}};Nf.prototype.g=Ya([0,Tn,-4,Dr]);var J2=class extends Xt{constructor(e){super(e)}},Q2=Fr(class extends Xt{constructor(e){super(e)}},[0,Nn,[0,1,Dn,$e,Df],Dr]),Bf=class extends Xt{constructor(e){super(e)}},tv=class extends Xt{constructor(e){super(e)}na(){const e=ln(this,1,void 0,void 0,Ld);return e??Kr()}},ev=class extends Xt{constructor(e){super(e)}},Of=[1,2],nv=Fr(class extends Xt{constructor(e){super(e)}},[0,Nn,[0,Of,tn,[0,Uc],tn,[0,mf],Dn,$e],Dr]),kc=class extends Xt{constructor(e){super(e)}},kf=[0,$e,Dn,Tn,qn,-1],zf=class extends Xt{constructor(e){super(e)}},iv=[0,cn,-1],Gf=class extends Xt{constructor(e){super(e)}},Ka=[1,2,3,4,5,6],Za=class extends Xt{constructor(e){super(e)}g(){return ln(this,1,void 0,void 0,Ld)!=null}l(){return zn(ln(this,2))!=null}},pn=class extends Xt{constructor(e){super(e)}g(){return gd(ln(this,2))??!1}},Vf=[0,mf,$e,[0,Dn,Dr,-1],[0,G2,Dr]],An=[0,Vf,cn,[0,Ka,tn,Af,tn,Mf,tn,yf,tn,Tf,tn,Ef,tn,Sf],Yn],Ja=class extends Xt{constructor(e){super(e)}},zc=[0,An,Tn,-1,Dn],rv=Qi(502141897,Ja);In[502141897]=zc;var sv=Fr(class extends Xt{constructor(e){super(e)}},[0,[0,Yn,-1,k2,V2],Z2]),Hf=class extends Xt{constructor(e){super(e)}},Wf=class extends Xt{constructor(e){super(e)}},Gc=[0,An,Tn,[0,An],cn],ov=Qi(508968150,Wf);In[508968150]=[0,An,zc,Gc,Tn,[0,[0,Vf]]],In[508968149]=Gc;var oo=class extends Xt{constructor(e){super(e)}l(){return Fe(this,kc,2)}g(){We(this,2)}},Xf=[0,An,kf];In[478825465]=Xf;var av=class extends Xt{constructor(e){super(e)}},qf=class extends Xt{constructor(e){super(e)}},Vc=class extends Xt{constructor(e){super(e)}},Hc=class extends Xt{constructor(e){super(e)}},Yf=class extends Xt{constructor(e){super(e)}},$f=[0,An,[0,An],Xf,-1],jf=[0,An,Tn,Dn],Wc=[0,An,Tn],Kf=[0,An,jf,Wc,Tn],lv=Qi(479097054,Yf);In[479097054]=[0,An,Kf,$f],In[463370452]=$f,In[464864288]=jf;var cv=Qi(462713202,Hc);In[462713202]=Kf,In[474472470]=Wc;var uv=class extends Xt{constructor(e){super(e)}},Zf=class extends Xt{constructor(e){super(e)}},Jf=class extends Xt{constructor(e){super(e)}},Qf=class extends Xt{constructor(e){super(e)}},Xc=[0,An,Tn,-1,Dn],qc=[0,An,Tn,cn];Qf.prototype.g=Ya([0,An,Wc,[0,An],zc,Gc,Xc,qc]);var tp=class extends Xt{constructor(e){super(e)}},hv=Qi(456383383,tp);In[456383383]=[0,An,kf];var ep=class extends Xt{constructor(e){super(e)}},dv=Qi(476348187,ep);In[476348187]=[0,An,iv];var np=class extends Xt{constructor(e){super(e)}},ip=class extends Xt{constructor(e){super(e)}},rp=[0,Yn,-1],fv=Qi(458105876,class extends Xt{constructor(e){super(e)}g(){let e;var t=this.v;const n=0|t[Wt];return e=mi(this,n),t=(function(i,r,s,o){var a=ip;!o&&$s(i)&&(s=0|(r=i.v)[Wt]);var l=fr(r,2);if(i=!1,l==null){if(o)return bd();l=[]}else if(l.constructor===dr){if(!(2&l.J)||o)return l;l=l.V()}else Array.isArray(l)?i=!!(2&(0|l[Wt])):l=[];if(o){if(!l.length)return bd();i||(i=!0,Co(l))}else i&&(i=!1,Ro(l),l=Dd(l));return!i&&32&s&&wo(l,32),s=Ln(r,s,2,o=new dr(l,a,m2,void 0)),i||es(r,s),o})(this,t,n,e),!e&&ip&&(t.ra=!0),t}});In[458105876]=[0,rp,O2,[!0,Dr,[0,$e,-1,qn]],[0,ko,cn,Yn]];var Yc=class extends Xt{constructor(e){super(e)}},sp=Qi(458105758,Yc);In[458105758]=[0,An,$e,rp];var $c=class extends Xt{constructor(e){super(e)}},op=[0,z2,-1,ls],pv=class extends Xt{constructor(e){super(e)}},ap=class extends Xt{constructor(e){super(e)}},jc=[1,2];ap.prototype.g=Ya([0,jc,tn,op,tn,[0,Nn,op]]);var lp=class extends Xt{constructor(e){super(e)}},mv=Qi(443442058,lp);In[443442058]=[0,An,$e,Dn,Tn,qn,-1,cn,Tn],In[514774813]=Xc;var cp=class extends Xt{constructor(e){super(e)}},gv=Qi(516587230,cp);function Kc(e,t){return t=t?t.clone():new kc,e.displayNamesLocale!==void 0?We(t,1,Uo(e.displayNamesLocale)):e.displayNamesLocale===void 0&&We(t,1),e.maxResults!==void 0?mr(t,2,e.maxResults):"maxResults"in e&&We(t,2),e.scoreThreshold!==void 0?jt(t,3,e.scoreThreshold):"scoreThreshold"in e&&We(t,3),e.categoryAllowlist!==void 0?Da(t,4,e.categoryAllowlist):"categoryAllowlist"in e&&We(t,4),e.categoryDenylist!==void 0?Da(t,5,e.categoryDenylist):"categoryDenylist"in e&&We(t,5),t}function up(e){const t=Number(e);return Number.isSafeInteger(t)?t:String(e)}function Zc(e,t=-1,n=""){return{categories:e.map((i=>({index:wi(i,1)??0??-1,score:vn(i,2)??0,categoryName:zn(ln(i,3))??""??"",displayName:zn(ln(i,4))??""??""}))),headIndex:t,headName:n}}function _v(e){const t={classifications:pr(e,J2,1).map((n=>{var i;return Zc(((i=Fe(n,Lf,4))==null?void 0:i.g())??[],wi(n,2)??0,zn(ln(n,3))??"")}))};return(function(n){return n==null?n:typeof n=="bigint"?(Ql(n)?n=Number(n):(n=Lo(64,n),n=Ql(n)?Number(n):String(n)),n):Fo(n)?typeof n=="number"?ic(n):xd(n):void 0})(ln(e,2,void 0,void 0,Ca))!=null&&(t.timestampMs=up(ln(e,2,void 0,void 0,Ca)??Rd)),t}function hp(e){var o,a;var t=is(e,3,ji,ns()),n=is(e,2,qs,ns()),i=is(e,1,zn,ns()),r=is(e,9,zn,ns());const s={categories:[],keypoints:[]};for(let l=0;l<t.length;l++)s.categories.push({score:t[l],index:n[l]??-1,categoryName:i[l]??"",displayName:r[l]??""});if((t=(o=Fe(e,Oc,4))==null?void 0:o.l())&&(s.boundingBox={originX:wi(t,1,Rr)??0,originY:wi(t,2,Rr)??0,width:wi(t,3,Rr)??0,height:wi(t,4,Rr)??0,angle:0}),(a=Fe(e,Oc,4))==null?void 0:a.g().length)for(const l of Fe(e,Oc,4).g())s.keypoints.push({x:ln(l,1,void 0,Rr,ji)??0,y:ln(l,2,void 0,Rr,ji)??0,score:ln(l,4,void 0,Rr,ji)??0,label:zn(ln(l,3,void 0,Rr))??""});return s}function Qa(e){const t=[];for(const n of pr(e,Uf,1))t.push({x:vn(n,1)??0,y:vn(n,2)??0,z:vn(n,3)??0,visibility:vn(n,4)??0});return t}function Vo(e){const t=[];for(const n of pr(e,Ff,1))t.push({x:vn(n,1)??0,y:vn(n,2)??0,z:vn(n,3)??0,visibility:vn(n,4)??0});return t}function dp(e){return Array.from(e,(t=>t>127?t-256:t))}function fp(e,t){if(e.length!==t.length)throw Error(`Cannot compute cosine similarity between embeddings of different sizes (${e.length} vs. ${t.length}).`);let n=0,i=0,r=0;for(let s=0;s<e.length;s++)n+=e[s]*t[s],i+=e[s]*e[s],r+=t[s]*t[s];if(i<=0||r<=0)throw Error("Cannot compute cosine similarity on embedding with 0 norm.");return n/Math.sqrt(i*r)}let tl;In[516587230]=[0,An,Xc,qc,Tn],In[518928384]=qc;const vv=new Uint8Array([0,97,115,109,1,0,0,0,1,5,1,96,0,1,123,3,2,1,0,10,10,1,8,0,65,0,253,15,253,98,11]);async function pp(e){if(e)return!0;if(tl===void 0)try{await WebAssembly.instantiate(vv),tl=!0}catch{tl=!1}return tl}async function el(e,t,n){return{wasmLoaderPath:`${t}/${e}_${n=`wasm${n?"_module":""}${await pp(n)?"":"_nosimd"}_internal`}.js`,wasmBinaryPath:`${t}/${e}_${n}.wasm`}}var ao=class{};function mp(){var e=navigator;return typeof OffscreenCanvas<"u"&&(!(function(t=navigator){return(t=t.userAgent).includes("Safari")&&!t.includes("Chrome")})(e)||!!((e=e.userAgent.match(/Version\/([\d]+).*Safari/))&&e.length>=1&&Number(e[1])>=17))}async function gp(e){if(typeof importScripts!="function"){const t=document.createElement("script");return t.src=e.toString(),t.crossOrigin="anonymous",new Promise(((n,i)=>{t.addEventListener("load",(()=>{n()}),!1),t.addEventListener("error",(r=>{i(r)}),!1),document.body.appendChild(t)}))}try{importScripts(e.toString())}catch(t){if(!(t instanceof TypeError))throw t;{const n=self.import;n?await n(e.toString()):await import(e.toString())}}}function _p(e){return e.videoWidth!==void 0?[e.videoWidth,e.videoHeight]:e.naturalWidth!==void 0?[e.naturalWidth,e.naturalHeight]:e.displayWidth!==void 0?[e.displayWidth,e.displayHeight]:[e.width,e.height]}function Yt(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target"),n(t=e.i.stringToNewUTF8(t)),e.i._free(t)}function vp(e,t,n){if(!e.i.canvas)throw Error("No OpenGL canvas configured.");if(n?e.i._bindTextureToStream(n):e.i._bindTextureToCanvas(),!(n=e.i.canvas.getContext("webgl2")||e.i.canvas.getContext("webgl")))throw Error("Failed to obtain WebGL context from the provided canvas. `getContext()` should only be invoked with `webgl` or `webgl2`.");e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,t),e.i.gpuOriginForWebTexturesIsBottomLeft&&n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);const[i,r]=_p(t);return!e.l||i===e.i.canvas.width&&r===e.i.canvas.height||(e.i.canvas.width=i,e.i.canvas.height=r),[i,r]}function xp(e,t,n){e.m||console.error("No wasm multistream support detected: ensure dependency inclusion of :gl_graph_runner_internal_multi_input target");const i=new Uint32Array(t.length);for(let r=0;r<t.length;r++)i[r]=e.i.stringToNewUTF8(t[r]);t=e.i._malloc(4*i.length),e.i.HEAPU32.set(i,t>>2),n(t);for(const r of i)e.i._free(r);e.i._free(t)}function tr(e,t,n){e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=n}function Ur(e,t,n){let i=[];e.i.simpleListeners=e.i.simpleListeners||{},e.i.simpleListeners[t]=(r,s,o)=>{s?(n(i,o),i=[]):i.push(r)}}ao.forVisionTasks=function(e,t=!1){return el("vision",e??$a``,t)},ao.forTextTasks=function(e,t=!1){return el("text",e??$a``,t)},ao.forGenAiTasks=function(e,t=!1){return el("genai",e??$a``,t)},ao.forAudioTasks=function(e,t=!1){return el("audio",e??$a``,t)},ao.isSimdSupported=function(e=!1){return pp(e)};async function xv(e,t,n,i){return e=await(async(r,s,o,a,l)=>{if(s&&await gp(s),!self.ModuleFactory||o&&(await gp(o),!self.ModuleFactory))throw Error("ModuleFactory not set.");return self.Module&&l&&((s=self.Module).locateFile=l.locateFile,l.mainScriptUrlOrBlob&&(s.mainScriptUrlOrBlob=l.mainScriptUrlOrBlob)),l=await self.ModuleFactory(self.Module||l),self.ModuleFactory=self.Module=void 0,new r(l,a)})(e,n.wasmLoaderPath,n.assetLoaderPath,t,{locateFile:r=>r.endsWith(".wasm")?n.wasmBinaryPath.toString():n.assetBinaryPath&&r.endsWith(".data")?n.assetBinaryPath.toString():r}),await e.o(i),e}function Jc(e,t){const n=Fe(e.baseOptions,Za,1)||new Za;typeof t=="string"?(We(n,2,Uo(t)),We(n,1)):t instanceof Uint8Array&&(We(n,1,Jl(t,!1)),We(n,2)),te(e.baseOptions,0,1,n)}function yp(e){try{const t=e.H.length;if(t===1)throw Error(e.H[0].message);if(t>1)throw Error("Encountered multiple errors: "+e.H.map((n=>n.message)).join(", "))}finally{e.H=[]}}function Bt(e,t){e.C=Math.max(e.C,t)}function nl(e,t){e.B=new ni,_i(e.B,2,"PassThroughCalculator"),en(e.B,"free_memory"),Te(e.B,"free_memory_unused_out"),un(t,"free_memory"),Ri(t,e.B)}function lo(e,t){en(e.B,t),Te(e.B,t+"_unused_out")}function il(e){e.g.addBoolToStream(!0,"free_memory",e.C)}var Qc=class{constructor(e){this.g=e,this.H=[],this.C=0,this.g.setAutoRenderToScreen(!1)}l(e,t=!0){var n,i,r,s,o,a;if(t){const l=e.baseOptions||{};if((n=e.baseOptions)!=null&&n.modelAssetBuffer&&((i=e.baseOptions)!=null&&i.modelAssetPath))throw Error("Cannot set both baseOptions.modelAssetPath and baseOptions.modelAssetBuffer");if(!((r=Fe(this.baseOptions,Za,1))!=null&&r.g()||(s=Fe(this.baseOptions,Za,1))!=null&&s.l()||(o=e.baseOptions)!=null&&o.modelAssetBuffer||(a=e.baseOptions)!=null&&a.modelAssetPath))throw Error("Either baseOptions.modelAssetPath or baseOptions.modelAssetBuffer must be set");if((function(c,h){let f=Fe(c.baseOptions,Gf,3);if(!f){var d=f=new Gf,u=new bf;Bo(d,4,Ka,u)}"delegate"in h&&(h.delegate==="GPU"?(h=f,d=new X2,Bo(h,2,Ka,d)):(h=f,d=new bf,Bo(h,4,Ka,d))),te(c.baseOptions,0,3,f)})(this,l),l.modelAssetPath)return fetch(l.modelAssetPath.toString()).then((c=>{if(c.ok)return c.arrayBuffer();throw Error(`Failed to fetch model: ${l.modelAssetPath} (${c.status})`)})).then((c=>{try{this.g.i.FS_unlink("/model.dat")}catch{}this.g.i.FS_createDataFile("/","model.dat",new Uint8Array(c),!0,!1,!1),Jc(this,"/model.dat"),this.m(),this.L()}));if(l.modelAssetBuffer instanceof Uint8Array)Jc(this,l.modelAssetBuffer);else if(l.modelAssetBuffer)return(async function(c){const h=[];for(var f=0;;){const{done:d,value:u}=await c.read();if(d)break;h.push(u),f+=u.length}if(h.length===0)return new Uint8Array(0);if(h.length===1)return h[0];c=new Uint8Array(f),f=0;for(const d of h)c.set(d,f),f+=d.length;return c})(l.modelAssetBuffer).then((c=>{Jc(this,c),this.m(),this.L()}))}return this.m(),this.L(),Promise.resolve()}L(){}ca(){let e;if(this.g.ca((t=>{e=q2(t)})),!e)throw Error("Failed to retrieve CalculatorGraphConfig");return e}setGraph(e,t){this.g.attachErrorListener(((n,i)=>{this.H.push(Error(i))})),this.g.Ja(),this.g.setGraph(e,t),this.B=void 0,yp(this)}finishProcessing(){this.g.finishProcessing(),yp(this)}close(){this.B=void 0,this.g.closeGraph()}};function Nr(e,t){if(!e)throw Error(`Unable to obtain required WebGL resource: ${t}`);return e}Qc.prototype.close=Qc.prototype.close;class yv{constructor(t,n,i,r){this.g=t,this.h=n,this.m=i,this.l=r}bind(){this.g.bindVertexArray(this.h)}close(){this.g.deleteVertexArray(this.h),this.g.deleteBuffer(this.m),this.g.deleteBuffer(this.l)}}function Mp(e,t,n){const i=e.g;if(n=Nr(i.createShader(n),"Failed to create WebGL shader"),i.shaderSource(n,t),i.compileShader(n),!i.getShaderParameter(n,i.COMPILE_STATUS))throw Error(`Could not compile WebGL shader: ${i.getShaderInfoLog(n)}`);return i.attachShader(e.h,n),n}function Sp(e,t){const n=e.g,i=Nr(n.createVertexArray(),"Failed to create vertex array");n.bindVertexArray(i);const r=Nr(n.createBuffer(),"Failed to create buffer");n.bindBuffer(n.ARRAY_BUFFER,r),n.enableVertexAttribArray(e.O),n.vertexAttribPointer(e.O,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,-1,1,1,1,1,-1]),n.STATIC_DRAW);const s=Nr(n.createBuffer(),"Failed to create buffer");return n.bindBuffer(n.ARRAY_BUFFER,s),n.enableVertexAttribArray(e.L),n.vertexAttribPointer(e.L,2,n.FLOAT,!1,0,0),n.bufferData(n.ARRAY_BUFFER,new Float32Array(t?[0,1,0,0,1,0,1,1]:[0,0,0,1,1,1,1,0]),n.STATIC_DRAW),n.bindBuffer(n.ARRAY_BUFFER,null),n.bindVertexArray(null),new yv(n,i,r,s)}function tu(e,t){if(e.g){if(t!==e.g)throw Error("Cannot change GL context once initialized")}else e.g=t}function Mv(e,t,n,i){return tu(e,t),e.h||(e.m(),e.D()),n?(e.u||(e.u=Sp(e,!0)),n=e.u):(e.A||(e.A=Sp(e,!1)),n=e.A),t.useProgram(e.h),n.bind(),e.l(),e=i(),n.g.bindVertexArray(null),e}function Ep(e,t,n){return tu(e,t),e=Nr(t.createTexture(),"Failed to create texture"),t.bindTexture(t.TEXTURE_2D,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,n??t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,n??t.LINEAR),t.bindTexture(t.TEXTURE_2D,null),e}function bp(e,t,n){tu(e,t),e.B||(e.B=Nr(t.createFramebuffer(),"Failed to create framebuffe.")),t.bindFramebuffer(t.FRAMEBUFFER,e.B),t.framebufferTexture2D(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,n,0)}function Sv(e){var t;(t=e.g)==null||t.bindFramebuffer(e.g.FRAMEBUFFER,null)}var Tp=class{H(){return`
  precision mediump float;
  varying vec2 vTex;
  uniform sampler2D inputTexture;
  void main() {
    gl_FragColor = texture2D(inputTexture, vTex);
  }
 `}m(){const e=this.g;if(this.h=Nr(e.createProgram(),"Failed to create WebGL program"),this.X=Mp(this,`
  attribute vec2 aVertex;
  attribute vec2 aTex;
  varying vec2 vTex;
  void main(void) {
    gl_Position = vec4(aVertex, 0.0, 1.0);
    vTex = aTex;
  }`,e.VERTEX_SHADER),this.W=Mp(this,this.H(),e.FRAGMENT_SHADER),e.linkProgram(this.h),!e.getProgramParameter(this.h,e.LINK_STATUS))throw Error(`Error during program linking: ${e.getProgramInfoLog(this.h)}`);this.O=e.getAttribLocation(this.h,"aVertex"),this.L=e.getAttribLocation(this.h,"aTex")}D(){}l(){}close(){if(this.h){const e=this.g;e.deleteProgram(this.h),e.deleteShader(this.X),e.deleteShader(this.W)}this.B&&this.g.deleteFramebuffer(this.B),this.A&&this.A.close(),this.u&&this.u.close()}};function gr(e,t){switch(t){case 0:return e.g.find((n=>n instanceof Uint8Array));case 1:return e.g.find((n=>n instanceof Float32Array));case 2:return e.g.find((n=>typeof WebGLTexture<"u"&&n instanceof WebGLTexture));default:throw Error(`Type is not supported: ${t}`)}}function eu(e){var t=gr(e,1);if(!t){if(t=gr(e,0))t=new Float32Array(t).map((i=>i/255));else{t=new Float32Array(e.width*e.height);const i=co(e);var n=nu(e);if(bp(n,i,Ap(e)),"iPad Simulator;iPhone Simulator;iPod Simulator;iPad;iPhone;iPod".split(";").includes(navigator.platform)||navigator.userAgent.includes("Mac")&&"document"in self&&"ontouchend"in self.document){n=new Float32Array(e.width*e.height*4),i.readPixels(0,0,e.width,e.height,i.RGBA,i.FLOAT,n);for(let r=0,s=0;r<t.length;++r,s+=4)t[r]=n[s]}else i.readPixels(0,0,e.width,e.height,i.RED,i.FLOAT,t)}e.g.push(t)}return t}function Ap(e){let t=gr(e,2);if(!t){const n=co(e);t=Cp(e);const i=eu(e),r=wp(e);n.texImage2D(n.TEXTURE_2D,0,r,e.width,e.height,0,n.RED,n.FLOAT,i),iu(e)}return t}function co(e){if(!e.canvas)throw Error("Conversion to different image formats require that a canvas is passed when initializing the image.");return e.h||(e.h=Nr(e.canvas.getContext("webgl2"),"You cannot use a canvas that is already bound to a different type of rendering context.")),e.h}function wp(e){if(e=co(e),!rl)if(e.getExtension("EXT_color_buffer_float")&&e.getExtension("OES_texture_float_linear")&&e.getExtension("EXT_float_blend"))rl=e.R32F;else{if(!e.getExtension("EXT_color_buffer_half_float"))throw Error("GPU does not fully support 4-channel float32 or float16 formats");rl=e.R16F}return rl}function nu(e){return e.l||(e.l=new Tp),e.l}function Cp(e){const t=co(e);t.viewport(0,0,e.width,e.height),t.activeTexture(t.TEXTURE0);let n=gr(e,2);return n||(n=Ep(nu(e),t,e.m?t.LINEAR:t.NEAREST),e.g.push(n),e.j=!0),t.bindTexture(t.TEXTURE_2D,n),n}function iu(e){e.h.bindTexture(e.h.TEXTURE_2D,null)}var rl,Bn=class{constructor(e,t,n,i,r,s,o){this.g=e,this.m=t,this.j=n,this.canvas=i,this.l=r,this.width=s,this.height=o,this.j&&--Rp===0&&console.error("You seem to be creating MPMask instances without invoking .close(). This leaks resources.")}Fa(){return!!gr(this,0)}ka(){return!!gr(this,1)}R(){return!!gr(this,2)}ja(){return(t=gr(e=this,0))||(t=eu(e),t=new Uint8Array(t.map((n=>Math.round(255*n)))),e.g.push(t)),t;var e,t}ia(){return eu(this)}N(){return Ap(this)}clone(){const e=[];for(const t of this.g){let n;if(t instanceof Uint8Array)n=new Uint8Array(t);else if(t instanceof Float32Array)n=new Float32Array(t);else{if(!(t instanceof WebGLTexture))throw Error(`Type is not supported: ${t}`);{const i=co(this),r=nu(this);i.activeTexture(i.TEXTURE1),n=Ep(r,i,this.m?i.LINEAR:i.NEAREST),i.bindTexture(i.TEXTURE_2D,n);const s=wp(this);i.texImage2D(i.TEXTURE_2D,0,s,this.width,this.height,0,i.RED,i.FLOAT,null),i.bindTexture(i.TEXTURE_2D,null),bp(r,i,n),Mv(r,i,!1,(()=>{Cp(this),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_FAN,0,4),iu(this)})),Sv(r),iu(this)}}e.push(n)}return new Bn(e,this.m,this.R(),this.canvas,this.l,this.width,this.height)}close(){this.j&&co(this).deleteTexture(gr(this,2)),Rp=-1}};Bn.prototype.close=Bn.prototype.close,Bn.prototype.clone=Bn.prototype.clone,Bn.prototype.getAsWebGLTexture=Bn.prototype.N,Bn.prototype.getAsFloat32Array=Bn.prototype.ia,Bn.prototype.getAsUint8Array=Bn.prototype.ja,Bn.prototype.hasWebGLTexture=Bn.prototype.R,Bn.prototype.hasFloat32Array=Bn.prototype.ka,Bn.prototype.hasUint8Array=Bn.prototype.Fa;var Rp=250;function ki(...e){return e.map((([t,n])=>({start:t,end:n})))}const Ev=(function(e){return class extends e{Ja(){this.i._registerModelResourcesGraphService()}}})((Pp=class{constructor(e,t){this.l=!0,this.i=e,this.g=null,this.h=0,this.m=typeof this.i._addIntToInputStream=="function",t!==void 0?this.i.canvas=t:mp()?this.i.canvas=new OffscreenCanvas(1,1):(console.warn("OffscreenCanvas not supported and GraphRunner constructor glCanvas parameter is undefined. Creating backup canvas."),this.i.canvas=document.createElement("canvas"))}async initializeGraph(e){const t=await(await fetch(e)).arrayBuffer();e=!(e.endsWith(".pbtxt")||e.endsWith(".textproto")),this.setGraph(new Uint8Array(t),e)}setGraphFromString(e){this.setGraph(new TextEncoder().encode(e),!1)}setGraph(e,t){const n=e.length,i=this.i._malloc(n);this.i.HEAPU8.set(e,i),t?this.i._changeBinaryGraph(n,i):this.i._changeTextGraph(n,i),this.i._free(i)}configureAudio(e,t,n,i,r){this.i._configureAudio||console.warn('Attempting to use configureAudio without support for input audio. Is build dep ":gl_graph_runner_audio" missing?'),Yt(this,i||"input_audio",(s=>{Yt(this,r=r||"audio_header",(o=>{this.i._configureAudio(s,o,e,t??0,n)}))}))}setAutoResizeCanvas(e){this.l=e}setAutoRenderToScreen(e){this.i._setAutoRenderToScreen(e)}setGpuBufferVerticalFlip(e){this.i.gpuOriginForWebTexturesIsBottomLeft=e}ca(e){tr(this,"__graph_config__",(t=>{e(t)})),Yt(this,"__graph_config__",(t=>{this.i._getGraphConfig(t,void 0)})),delete this.i.simpleListeners.__graph_config__}attachErrorListener(e){this.i.errorListener=e}attachEmptyPacketListener(e,t){this.i.emptyPacketListeners=this.i.emptyPacketListeners||{},this.i.emptyPacketListeners[e]=t}addAudioToStream(e,t,n){this.addAudioToStreamWithShape(e,0,0,t,n)}addAudioToStreamWithShape(e,t,n,i,r){const s=4*e.length;this.h!==s&&(this.g&&this.i._free(this.g),this.g=this.i._malloc(s),this.h=s),this.i.HEAPF32.set(e,this.g/4),Yt(this,i,(o=>{this.i._addAudioToInputStream(this.g,t,n,o,r)}))}addGpuBufferToStream(e,t,n){Yt(this,t,(i=>{const[r,s]=vp(this,e,i);this.i._addBoundTextureToStream(i,r,s,n)}))}addBoolToStream(e,t,n){Yt(this,t,(i=>{this.i._addBoolToInputStream(e,i,n)}))}addDoubleToStream(e,t,n){Yt(this,t,(i=>{this.i._addDoubleToInputStream(e,i,n)}))}addFloatToStream(e,t,n){Yt(this,t,(i=>{this.i._addFloatToInputStream(e,i,n)}))}addIntToStream(e,t,n){Yt(this,t,(i=>{this.i._addIntToInputStream(e,i,n)}))}addUintToStream(e,t,n){Yt(this,t,(i=>{this.i._addUintToInputStream(e,i,n)}))}addStringToStream(e,t,n){Yt(this,t,(i=>{Yt(this,e,(r=>{this.i._addStringToInputStream(r,i,n)}))}))}addStringRecordToStream(e,t,n){Yt(this,t,(i=>{xp(this,Object.keys(e),(r=>{xp(this,Object.values(e),(s=>{this.i._addFlatHashMapToInputStream(r,s,Object.keys(e).length,i,n)}))}))}))}addProtoToStream(e,t,n,i){Yt(this,n,(r=>{Yt(this,t,(s=>{const o=this.i._malloc(e.length);this.i.HEAPU8.set(e,o),this.i._addProtoToInputStream(o,e.length,s,r,i),this.i._free(o)}))}))}addEmptyPacketToStream(e,t){Yt(this,e,(n=>{this.i._addEmptyPacketToInputStream(n,t)}))}addBoolVectorToStream(e,t,n){Yt(this,t,(i=>{const r=this.i._allocateBoolVector(e.length);if(!r)throw Error("Unable to allocate new bool vector on heap.");for(const s of e)this.i._addBoolVectorEntry(r,s);this.i._addBoolVectorToInputStream(r,i,n)}))}addDoubleVectorToStream(e,t,n){Yt(this,t,(i=>{const r=this.i._allocateDoubleVector(e.length);if(!r)throw Error("Unable to allocate new double vector on heap.");for(const s of e)this.i._addDoubleVectorEntry(r,s);this.i._addDoubleVectorToInputStream(r,i,n)}))}addFloatVectorToStream(e,t,n){Yt(this,t,(i=>{const r=this.i._allocateFloatVector(e.length);if(!r)throw Error("Unable to allocate new float vector on heap.");for(const s of e)this.i._addFloatVectorEntry(r,s);this.i._addFloatVectorToInputStream(r,i,n)}))}addIntVectorToStream(e,t,n){Yt(this,t,(i=>{const r=this.i._allocateIntVector(e.length);if(!r)throw Error("Unable to allocate new int vector on heap.");for(const s of e)this.i._addIntVectorEntry(r,s);this.i._addIntVectorToInputStream(r,i,n)}))}addUintVectorToStream(e,t,n){Yt(this,t,(i=>{const r=this.i._allocateUintVector(e.length);if(!r)throw Error("Unable to allocate new unsigned int vector on heap.");for(const s of e)this.i._addUintVectorEntry(r,s);this.i._addUintVectorToInputStream(r,i,n)}))}addStringVectorToStream(e,t,n){Yt(this,t,(i=>{const r=this.i._allocateStringVector(e.length);if(!r)throw Error("Unable to allocate new string vector on heap.");for(const s of e)Yt(this,s,(o=>{this.i._addStringVectorEntry(r,o)}));this.i._addStringVectorToInputStream(r,i,n)}))}addBoolToInputSidePacket(e,t){Yt(this,t,(n=>{this.i._addBoolToInputSidePacket(e,n)}))}addDoubleToInputSidePacket(e,t){Yt(this,t,(n=>{this.i._addDoubleToInputSidePacket(e,n)}))}addFloatToInputSidePacket(e,t){Yt(this,t,(n=>{this.i._addFloatToInputSidePacket(e,n)}))}addIntToInputSidePacket(e,t){Yt(this,t,(n=>{this.i._addIntToInputSidePacket(e,n)}))}addUintToInputSidePacket(e,t){Yt(this,t,(n=>{this.i._addUintToInputSidePacket(e,n)}))}addStringToInputSidePacket(e,t){Yt(this,t,(n=>{Yt(this,e,(i=>{this.i._addStringToInputSidePacket(i,n)}))}))}addProtoToInputSidePacket(e,t,n){Yt(this,n,(i=>{Yt(this,t,(r=>{const s=this.i._malloc(e.length);this.i.HEAPU8.set(e,s),this.i._addProtoToInputSidePacket(s,e.length,r,i),this.i._free(s)}))}))}addBoolVectorToInputSidePacket(e,t){Yt(this,t,(n=>{const i=this.i._allocateBoolVector(e.length);if(!i)throw Error("Unable to allocate new bool vector on heap.");for(const r of e)this.i._addBoolVectorEntry(i,r);this.i._addBoolVectorToInputSidePacket(i,n)}))}addDoubleVectorToInputSidePacket(e,t){Yt(this,t,(n=>{const i=this.i._allocateDoubleVector(e.length);if(!i)throw Error("Unable to allocate new double vector on heap.");for(const r of e)this.i._addDoubleVectorEntry(i,r);this.i._addDoubleVectorToInputSidePacket(i,n)}))}addFloatVectorToInputSidePacket(e,t){Yt(this,t,(n=>{const i=this.i._allocateFloatVector(e.length);if(!i)throw Error("Unable to allocate new float vector on heap.");for(const r of e)this.i._addFloatVectorEntry(i,r);this.i._addFloatVectorToInputSidePacket(i,n)}))}addIntVectorToInputSidePacket(e,t){Yt(this,t,(n=>{const i=this.i._allocateIntVector(e.length);if(!i)throw Error("Unable to allocate new int vector on heap.");for(const r of e)this.i._addIntVectorEntry(i,r);this.i._addIntVectorToInputSidePacket(i,n)}))}addUintVectorToInputSidePacket(e,t){Yt(this,t,(n=>{const i=this.i._allocateUintVector(e.length);if(!i)throw Error("Unable to allocate new unsigned int vector on heap.");for(const r of e)this.i._addUintVectorEntry(i,r);this.i._addUintVectorToInputSidePacket(i,n)}))}addStringVectorToInputSidePacket(e,t){Yt(this,t,(n=>{const i=this.i._allocateStringVector(e.length);if(!i)throw Error("Unable to allocate new string vector on heap.");for(const r of e)Yt(this,r,(s=>{this.i._addStringVectorEntry(i,s)}));this.i._addStringVectorToInputSidePacket(i,n)}))}attachBoolListener(e,t){tr(this,e,t),Yt(this,e,(n=>{this.i._attachBoolListener(n)}))}attachBoolVectorListener(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.i._attachBoolVectorListener(n)}))}attachIntListener(e,t){tr(this,e,t),Yt(this,e,(n=>{this.i._attachIntListener(n)}))}attachIntVectorListener(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.i._attachIntVectorListener(n)}))}attachUintListener(e,t){tr(this,e,t),Yt(this,e,(n=>{this.i._attachUintListener(n)}))}attachUintVectorListener(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.i._attachUintVectorListener(n)}))}attachDoubleListener(e,t){tr(this,e,t),Yt(this,e,(n=>{this.i._attachDoubleListener(n)}))}attachDoubleVectorListener(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.i._attachDoubleVectorListener(n)}))}attachFloatListener(e,t){tr(this,e,t),Yt(this,e,(n=>{this.i._attachFloatListener(n)}))}attachFloatVectorListener(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.i._attachFloatVectorListener(n)}))}attachStringListener(e,t){tr(this,e,t),Yt(this,e,(n=>{this.i._attachStringListener(n)}))}attachStringVectorListener(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.i._attachStringVectorListener(n)}))}attachProtoListener(e,t,n){tr(this,e,t),Yt(this,e,(i=>{this.i._attachProtoListener(i,n||!1)}))}attachProtoVectorListener(e,t,n){Ur(this,e,t),Yt(this,e,(i=>{this.i._attachProtoVectorListener(i,n||!1)}))}attachAudioListener(e,t,n){this.i._attachAudioListener||console.warn('Attempting to use attachAudioListener without support for output audio. Is build dep ":gl_graph_runner_audio_out" missing?'),tr(this,e,((i,r)=>{i=new Float32Array(i.buffer,i.byteOffset,i.length/4),t(i,r)})),Yt(this,e,(i=>{this.i._attachAudioListener(i,n||!1)}))}finishProcessing(){this.i._waitUntilIdle()}closeGraph(){this.i._closeGraph(),this.i.simpleListeners=void 0,this.i.emptyPacketListeners=void 0}},class extends Pp{get ga(){return this.i}pa(e,t,n){Yt(this,t,(i=>{const[r,s]=vp(this,e,i);this.ga._addBoundTextureAsImageToStream(i,r,s,n)}))}Z(e,t){tr(this,e,t),Yt(this,e,(n=>{this.ga._attachImageListener(n)}))}aa(e,t){Ur(this,e,t),Yt(this,e,(n=>{this.ga._attachImageVectorListener(n)}))}}));var Pp,zi=class extends Ev{};async function we(e,t,n){return(async function(i,r,s,o){return xv(i,r,s,o)})(e,n.canvas??(mp()?void 0:document.createElement("canvas")),t,n)}function Lp(e,t,n,i){if(e.U){const s=new Nf;if(n!=null&&n.regionOfInterest){if(!e.oa)throw Error("This task doesn't support region-of-interest.");var r=n.regionOfInterest;if(r.left>=r.right||r.top>=r.bottom)throw Error("Expected RectF with left < right and top < bottom.");if(r.left<0||r.top<0||r.right>1||r.bottom>1)throw Error("Expected RectF values to be in [0,1].");jt(s,1,(r.left+r.right)/2),jt(s,2,(r.top+r.bottom)/2),jt(s,4,r.right-r.left),jt(s,3,r.bottom-r.top)}else jt(s,1,.5),jt(s,2,.5),jt(s,4,1),jt(s,3,1);if(n!=null&&n.rotationDegrees){if((n==null?void 0:n.rotationDegrees)%90!=0)throw Error("Expected rotation to be a multiple of 90°.");if(jt(s,5,-Math.PI*n.rotationDegrees/180),(n==null?void 0:n.rotationDegrees)%180!=0){const[o,a]=_p(t);n=vn(s,3)*a/o,r=vn(s,4)*o/a,jt(s,4,n),jt(s,3,r)}}e.g.addProtoToStream(s.g(),"mediapipe.NormalizedRect",e.U,i)}e.g.pa(t,e.X,i??performance.now()),e.finishProcessing()}function Gi(e,t,n){var i;if((i=e.baseOptions)!=null&&i.g())throw Error("Task is not initialized with image mode. 'runningMode' must be set to 'IMAGE'.");Lp(e,t,n,e.C+1)}function er(e,t,n,i){var r;if(!((r=e.baseOptions)!=null&&r.g()))throw Error("Task is not initialized with video mode. 'runningMode' must be set to 'VIDEO'.");Lp(e,t,n,i)}function uo(e,t,n,i){var r=t.data;const s=t.width,o=s*(t=t.height);if((r instanceof Uint8Array||r instanceof Float32Array)&&r.length!==o)throw Error("Unsupported channel count: "+r.length/o);return e=new Bn([r],n,!1,e.g.i.canvas,e.P,s,t),i?e.clone():e}var yi=class extends Qc{constructor(e,t,n,i){super(e),this.g=e,this.X=t,this.U=n,this.oa=i,this.P=new Tp}l(e,t=!0){if("runningMode"in e&&We(this.baseOptions,2,Io(!!e.runningMode&&e.runningMode!=="IMAGE")),e.canvas!==void 0&&this.g.i.canvas!==e.canvas)throw Error("You must create a new task to reset the canvas.");return super.l(e,t)}close(){this.P.close(),super.close()}};yi.prototype.close=yi.prototype.close;var Pi=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect_in",!1),this.j={detections:[]},te(e=this.h=new Ja,0,1,t=new pn),jt(this.h,2,.5),jt(this.h,3,.3)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return"minDetectionConfidence"in e&&jt(this.h,2,e.minDetectionConfidence??.5),"minSuppressionThreshold"in e&&jt(this.h,3,e.minSuppressionThreshold??.3),this.l(e)}F(e,t){return this.j={detections:[]},Gi(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},er(this,e,n,t),this.j}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect_in"),ke(e,"detections");const t=new vi;Ji(t,rv,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.face_detector.FaceDetectorGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect_in"),Te(n,"DETECTIONS:detections"),n.o(t),Ri(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=If(s),this.j.detections.push(hp(i));Bt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Pi.prototype.detectForVideo=Pi.prototype.G,Pi.prototype.detect=Pi.prototype.F,Pi.prototype.setOptions=Pi.prototype.o,Pi.createFromModelPath=async function(e,t){return we(Pi,e,{baseOptions:{modelAssetPath:t}})},Pi.createFromModelBuffer=function(e,t){return we(Pi,e,{baseOptions:{modelAssetBuffer:t}})},Pi.createFromOptions=function(e,t){return we(Pi,e,t)};var ru=ki([61,146],[146,91],[91,181],[181,84],[84,17],[17,314],[314,405],[405,321],[321,375],[375,291],[61,185],[185,40],[40,39],[39,37],[37,0],[0,267],[267,269],[269,270],[270,409],[409,291],[78,95],[95,88],[88,178],[178,87],[87,14],[14,317],[317,402],[402,318],[318,324],[324,308],[78,191],[191,80],[80,81],[81,82],[82,13],[13,312],[312,311],[311,310],[310,415],[415,308]),su=ki([263,249],[249,390],[390,373],[373,374],[374,380],[380,381],[381,382],[382,362],[263,466],[466,388],[388,387],[387,386],[386,385],[385,384],[384,398],[398,362]),ou=ki([276,283],[283,282],[282,295],[295,285],[300,293],[293,334],[334,296],[296,336]),Dp=ki([474,475],[475,476],[476,477],[477,474]),au=ki([33,7],[7,163],[163,144],[144,145],[145,153],[153,154],[154,155],[155,133],[33,246],[246,161],[161,160],[160,159],[159,158],[158,157],[157,173],[173,133]),lu=ki([46,53],[53,52],[52,65],[65,55],[70,63],[63,105],[105,66],[66,107]),Ip=ki([469,470],[470,471],[471,472],[472,469]),cu=ki([10,338],[338,297],[297,332],[332,284],[284,251],[251,389],[389,356],[356,454],[454,323],[323,361],[361,288],[288,397],[397,365],[365,379],[379,378],[378,400],[400,377],[377,152],[152,148],[148,176],[176,149],[149,150],[150,136],[136,172],[172,58],[58,132],[132,93],[93,234],[234,127],[127,162],[162,21],[21,54],[54,103],[103,67],[67,109],[109,10]),Fp=[...ru,...su,...ou,...au,...lu,...cu],Up=ki([127,34],[34,139],[139,127],[11,0],[0,37],[37,11],[232,231],[231,120],[120,232],[72,37],[37,39],[39,72],[128,121],[121,47],[47,128],[232,121],[121,128],[128,232],[104,69],[69,67],[67,104],[175,171],[171,148],[148,175],[118,50],[50,101],[101,118],[73,39],[39,40],[40,73],[9,151],[151,108],[108,9],[48,115],[115,131],[131,48],[194,204],[204,211],[211,194],[74,40],[40,185],[185,74],[80,42],[42,183],[183,80],[40,92],[92,186],[186,40],[230,229],[229,118],[118,230],[202,212],[212,214],[214,202],[83,18],[18,17],[17,83],[76,61],[61,146],[146,76],[160,29],[29,30],[30,160],[56,157],[157,173],[173,56],[106,204],[204,194],[194,106],[135,214],[214,192],[192,135],[203,165],[165,98],[98,203],[21,71],[71,68],[68,21],[51,45],[45,4],[4,51],[144,24],[24,23],[23,144],[77,146],[146,91],[91,77],[205,50],[50,187],[187,205],[201,200],[200,18],[18,201],[91,106],[106,182],[182,91],[90,91],[91,181],[181,90],[85,84],[84,17],[17,85],[206,203],[203,36],[36,206],[148,171],[171,140],[140,148],[92,40],[40,39],[39,92],[193,189],[189,244],[244,193],[159,158],[158,28],[28,159],[247,246],[246,161],[161,247],[236,3],[3,196],[196,236],[54,68],[68,104],[104,54],[193,168],[168,8],[8,193],[117,228],[228,31],[31,117],[189,193],[193,55],[55,189],[98,97],[97,99],[99,98],[126,47],[47,100],[100,126],[166,79],[79,218],[218,166],[155,154],[154,26],[26,155],[209,49],[49,131],[131,209],[135,136],[136,150],[150,135],[47,126],[126,217],[217,47],[223,52],[52,53],[53,223],[45,51],[51,134],[134,45],[211,170],[170,140],[140,211],[67,69],[69,108],[108,67],[43,106],[106,91],[91,43],[230,119],[119,120],[120,230],[226,130],[130,247],[247,226],[63,53],[53,52],[52,63],[238,20],[20,242],[242,238],[46,70],[70,156],[156,46],[78,62],[62,96],[96,78],[46,53],[53,63],[63,46],[143,34],[34,227],[227,143],[123,117],[117,111],[111,123],[44,125],[125,19],[19,44],[236,134],[134,51],[51,236],[216,206],[206,205],[205,216],[154,153],[153,22],[22,154],[39,37],[37,167],[167,39],[200,201],[201,208],[208,200],[36,142],[142,100],[100,36],[57,212],[212,202],[202,57],[20,60],[60,99],[99,20],[28,158],[158,157],[157,28],[35,226],[226,113],[113,35],[160,159],[159,27],[27,160],[204,202],[202,210],[210,204],[113,225],[225,46],[46,113],[43,202],[202,204],[204,43],[62,76],[76,77],[77,62],[137,123],[123,116],[116,137],[41,38],[38,72],[72,41],[203,129],[129,142],[142,203],[64,98],[98,240],[240,64],[49,102],[102,64],[64,49],[41,73],[73,74],[74,41],[212,216],[216,207],[207,212],[42,74],[74,184],[184,42],[169,170],[170,211],[211,169],[170,149],[149,176],[176,170],[105,66],[66,69],[69,105],[122,6],[6,168],[168,122],[123,147],[147,187],[187,123],[96,77],[77,90],[90,96],[65,55],[55,107],[107,65],[89,90],[90,180],[180,89],[101,100],[100,120],[120,101],[63,105],[105,104],[104,63],[93,137],[137,227],[227,93],[15,86],[86,85],[85,15],[129,102],[102,49],[49,129],[14,87],[87,86],[86,14],[55,8],[8,9],[9,55],[100,47],[47,121],[121,100],[145,23],[23,22],[22,145],[88,89],[89,179],[179,88],[6,122],[122,196],[196,6],[88,95],[95,96],[96,88],[138,172],[172,136],[136,138],[215,58],[58,172],[172,215],[115,48],[48,219],[219,115],[42,80],[80,81],[81,42],[195,3],[3,51],[51,195],[43,146],[146,61],[61,43],[171,175],[175,199],[199,171],[81,82],[82,38],[38,81],[53,46],[46,225],[225,53],[144,163],[163,110],[110,144],[52,65],[65,66],[66,52],[229,228],[228,117],[117,229],[34,127],[127,234],[234,34],[107,108],[108,69],[69,107],[109,108],[108,151],[151,109],[48,64],[64,235],[235,48],[62,78],[78,191],[191,62],[129,209],[209,126],[126,129],[111,35],[35,143],[143,111],[117,123],[123,50],[50,117],[222,65],[65,52],[52,222],[19,125],[125,141],[141,19],[221,55],[55,65],[65,221],[3,195],[195,197],[197,3],[25,7],[7,33],[33,25],[220,237],[237,44],[44,220],[70,71],[71,139],[139,70],[122,193],[193,245],[245,122],[247,130],[130,33],[33,247],[71,21],[21,162],[162,71],[170,169],[169,150],[150,170],[188,174],[174,196],[196,188],[216,186],[186,92],[92,216],[2,97],[97,167],[167,2],[141,125],[125,241],[241,141],[164,167],[167,37],[37,164],[72,38],[38,12],[12,72],[38,82],[82,13],[13,38],[63,68],[68,71],[71,63],[226,35],[35,111],[111,226],[101,50],[50,205],[205,101],[206,92],[92,165],[165,206],[209,198],[198,217],[217,209],[165,167],[167,97],[97,165],[220,115],[115,218],[218,220],[133,112],[112,243],[243,133],[239,238],[238,241],[241,239],[214,135],[135,169],[169,214],[190,173],[173,133],[133,190],[171,208],[208,32],[32,171],[125,44],[44,237],[237,125],[86,87],[87,178],[178,86],[85,86],[86,179],[179,85],[84,85],[85,180],[180,84],[83,84],[84,181],[181,83],[201,83],[83,182],[182,201],[137,93],[93,132],[132,137],[76,62],[62,183],[183,76],[61,76],[76,184],[184,61],[57,61],[61,185],[185,57],[212,57],[57,186],[186,212],[214,207],[207,187],[187,214],[34,143],[143,156],[156,34],[79,239],[239,237],[237,79],[123,137],[137,177],[177,123],[44,1],[1,4],[4,44],[201,194],[194,32],[32,201],[64,102],[102,129],[129,64],[213,215],[215,138],[138,213],[59,166],[166,219],[219,59],[242,99],[99,97],[97,242],[2,94],[94,141],[141,2],[75,59],[59,235],[235,75],[24,110],[110,228],[228,24],[25,130],[130,226],[226,25],[23,24],[24,229],[229,23],[22,23],[23,230],[230,22],[26,22],[22,231],[231,26],[112,26],[26,232],[232,112],[189,190],[190,243],[243,189],[221,56],[56,190],[190,221],[28,56],[56,221],[221,28],[27,28],[28,222],[222,27],[29,27],[27,223],[223,29],[30,29],[29,224],[224,30],[247,30],[30,225],[225,247],[238,79],[79,20],[20,238],[166,59],[59,75],[75,166],[60,75],[75,240],[240,60],[147,177],[177,215],[215,147],[20,79],[79,166],[166,20],[187,147],[147,213],[213,187],[112,233],[233,244],[244,112],[233,128],[128,245],[245,233],[128,114],[114,188],[188,128],[114,217],[217,174],[174,114],[131,115],[115,220],[220,131],[217,198],[198,236],[236,217],[198,131],[131,134],[134,198],[177,132],[132,58],[58,177],[143,35],[35,124],[124,143],[110,163],[163,7],[7,110],[228,110],[110,25],[25,228],[356,389],[389,368],[368,356],[11,302],[302,267],[267,11],[452,350],[350,349],[349,452],[302,303],[303,269],[269,302],[357,343],[343,277],[277,357],[452,453],[453,357],[357,452],[333,332],[332,297],[297,333],[175,152],[152,377],[377,175],[347,348],[348,330],[330,347],[303,304],[304,270],[270,303],[9,336],[336,337],[337,9],[278,279],[279,360],[360,278],[418,262],[262,431],[431,418],[304,408],[408,409],[409,304],[310,415],[415,407],[407,310],[270,409],[409,410],[410,270],[450,348],[348,347],[347,450],[422,430],[430,434],[434,422],[313,314],[314,17],[17,313],[306,307],[307,375],[375,306],[387,388],[388,260],[260,387],[286,414],[414,398],[398,286],[335,406],[406,418],[418,335],[364,367],[367,416],[416,364],[423,358],[358,327],[327,423],[251,284],[284,298],[298,251],[281,5],[5,4],[4,281],[373,374],[374,253],[253,373],[307,320],[320,321],[321,307],[425,427],[427,411],[411,425],[421,313],[313,18],[18,421],[321,405],[405,406],[406,321],[320,404],[404,405],[405,320],[315,16],[16,17],[17,315],[426,425],[425,266],[266,426],[377,400],[400,369],[369,377],[322,391],[391,269],[269,322],[417,465],[465,464],[464,417],[386,257],[257,258],[258,386],[466,260],[260,388],[388,466],[456,399],[399,419],[419,456],[284,332],[332,333],[333,284],[417,285],[285,8],[8,417],[346,340],[340,261],[261,346],[413,441],[441,285],[285,413],[327,460],[460,328],[328,327],[355,371],[371,329],[329,355],[392,439],[439,438],[438,392],[382,341],[341,256],[256,382],[429,420],[420,360],[360,429],[364,394],[394,379],[379,364],[277,343],[343,437],[437,277],[443,444],[444,283],[283,443],[275,440],[440,363],[363,275],[431,262],[262,369],[369,431],[297,338],[338,337],[337,297],[273,375],[375,321],[321,273],[450,451],[451,349],[349,450],[446,342],[342,467],[467,446],[293,334],[334,282],[282,293],[458,461],[461,462],[462,458],[276,353],[353,383],[383,276],[308,324],[324,325],[325,308],[276,300],[300,293],[293,276],[372,345],[345,447],[447,372],[352,345],[345,340],[340,352],[274,1],[1,19],[19,274],[456,248],[248,281],[281,456],[436,427],[427,425],[425,436],[381,256],[256,252],[252,381],[269,391],[391,393],[393,269],[200,199],[199,428],[428,200],[266,330],[330,329],[329,266],[287,273],[273,422],[422,287],[250,462],[462,328],[328,250],[258,286],[286,384],[384,258],[265,353],[353,342],[342,265],[387,259],[259,257],[257,387],[424,431],[431,430],[430,424],[342,353],[353,276],[276,342],[273,335],[335,424],[424,273],[292,325],[325,307],[307,292],[366,447],[447,345],[345,366],[271,303],[303,302],[302,271],[423,266],[266,371],[371,423],[294,455],[455,460],[460,294],[279,278],[278,294],[294,279],[271,272],[272,304],[304,271],[432,434],[434,427],[427,432],[272,407],[407,408],[408,272],[394,430],[430,431],[431,394],[395,369],[369,400],[400,395],[334,333],[333,299],[299,334],[351,417],[417,168],[168,351],[352,280],[280,411],[411,352],[325,319],[319,320],[320,325],[295,296],[296,336],[336,295],[319,403],[403,404],[404,319],[330,348],[348,349],[349,330],[293,298],[298,333],[333,293],[323,454],[454,447],[447,323],[15,16],[16,315],[315,15],[358,429],[429,279],[279,358],[14,15],[15,316],[316,14],[285,336],[336,9],[9,285],[329,349],[349,350],[350,329],[374,380],[380,252],[252,374],[318,402],[402,403],[403,318],[6,197],[197,419],[419,6],[318,319],[319,325],[325,318],[367,364],[364,365],[365,367],[435,367],[367,397],[397,435],[344,438],[438,439],[439,344],[272,271],[271,311],[311,272],[195,5],[5,281],[281,195],[273,287],[287,291],[291,273],[396,428],[428,199],[199,396],[311,271],[271,268],[268,311],[283,444],[444,445],[445,283],[373,254],[254,339],[339,373],[282,334],[334,296],[296,282],[449,347],[347,346],[346,449],[264,447],[447,454],[454,264],[336,296],[296,299],[299,336],[338,10],[10,151],[151,338],[278,439],[439,455],[455,278],[292,407],[407,415],[415,292],[358,371],[371,355],[355,358],[340,345],[345,372],[372,340],[346,347],[347,280],[280,346],[442,443],[443,282],[282,442],[19,94],[94,370],[370,19],[441,442],[442,295],[295,441],[248,419],[419,197],[197,248],[263,255],[255,359],[359,263],[440,275],[275,274],[274,440],[300,383],[383,368],[368,300],[351,412],[412,465],[465,351],[263,467],[467,466],[466,263],[301,368],[368,389],[389,301],[395,378],[378,379],[379,395],[412,351],[351,419],[419,412],[436,426],[426,322],[322,436],[2,164],[164,393],[393,2],[370,462],[462,461],[461,370],[164,0],[0,267],[267,164],[302,11],[11,12],[12,302],[268,12],[12,13],[13,268],[293,300],[300,301],[301,293],[446,261],[261,340],[340,446],[330,266],[266,425],[425,330],[426,423],[423,391],[391,426],[429,355],[355,437],[437,429],[391,327],[327,326],[326,391],[440,457],[457,438],[438,440],[341,382],[382,362],[362,341],[459,457],[457,461],[461,459],[434,430],[430,394],[394,434],[414,463],[463,362],[362,414],[396,369],[369,262],[262,396],[354,461],[461,457],[457,354],[316,403],[403,402],[402,316],[315,404],[404,403],[403,315],[314,405],[405,404],[404,314],[313,406],[406,405],[405,313],[421,418],[418,406],[406,421],[366,401],[401,361],[361,366],[306,408],[408,407],[407,306],[291,409],[409,408],[408,291],[287,410],[410,409],[409,287],[432,436],[436,410],[410,432],[434,416],[416,411],[411,434],[264,368],[368,383],[383,264],[309,438],[438,457],[457,309],[352,376],[376,401],[401,352],[274,275],[275,4],[4,274],[421,428],[428,262],[262,421],[294,327],[327,358],[358,294],[433,416],[416,367],[367,433],[289,455],[455,439],[439,289],[462,370],[370,326],[326,462],[2,326],[326,370],[370,2],[305,460],[460,455],[455,305],[254,449],[449,448],[448,254],[255,261],[261,446],[446,255],[253,450],[450,449],[449,253],[252,451],[451,450],[450,252],[256,452],[452,451],[451,256],[341,453],[453,452],[452,341],[413,464],[464,463],[463,413],[441,413],[413,414],[414,441],[258,442],[442,441],[441,258],[257,443],[443,442],[442,257],[259,444],[444,443],[443,259],[260,445],[445,444],[444,260],[467,342],[342,445],[445,467],[459,458],[458,250],[250,459],[289,392],[392,290],[290,289],[290,328],[328,460],[460,290],[376,433],[433,435],[435,376],[250,290],[290,392],[392,250],[411,416],[416,433],[433,411],[341,463],[463,464],[464,341],[453,464],[464,465],[465,453],[357,465],[465,412],[412,357],[343,412],[412,399],[399,343],[360,363],[363,440],[440,360],[437,399],[399,456],[456,437],[420,456],[456,363],[363,420],[401,435],[435,288],[288,401],[372,383],[383,353],[353,372],[339,255],[255,249],[249,339],[448,261],[261,255],[255,448],[133,243],[243,190],[190,133],[133,155],[155,112],[112,133],[33,246],[246,247],[247,33],[33,130],[130,25],[25,33],[398,384],[384,286],[286,398],[362,398],[398,414],[414,362],[362,463],[463,341],[341,362],[263,359],[359,467],[467,263],[263,249],[249,255],[255,263],[466,467],[467,260],[260,466],[75,60],[60,166],[166,75],[238,239],[239,79],[79,238],[162,127],[127,139],[139,162],[72,11],[11,37],[37,72],[121,232],[232,120],[120,121],[73,72],[72,39],[39,73],[114,128],[128,47],[47,114],[233,232],[232,128],[128,233],[103,104],[104,67],[67,103],[152,175],[175,148],[148,152],[119,118],[118,101],[101,119],[74,73],[73,40],[40,74],[107,9],[9,108],[108,107],[49,48],[48,131],[131,49],[32,194],[194,211],[211,32],[184,74],[74,185],[185,184],[191,80],[80,183],[183,191],[185,40],[40,186],[186,185],[119,230],[230,118],[118,119],[210,202],[202,214],[214,210],[84,83],[83,17],[17,84],[77,76],[76,146],[146,77],[161,160],[160,30],[30,161],[190,56],[56,173],[173,190],[182,106],[106,194],[194,182],[138,135],[135,192],[192,138],[129,203],[203,98],[98,129],[54,21],[21,68],[68,54],[5,51],[51,4],[4,5],[145,144],[144,23],[23,145],[90,77],[77,91],[91,90],[207,205],[205,187],[187,207],[83,201],[201,18],[18,83],[181,91],[91,182],[182,181],[180,90],[90,181],[181,180],[16,85],[85,17],[17,16],[205,206],[206,36],[36,205],[176,148],[148,140],[140,176],[165,92],[92,39],[39,165],[245,193],[193,244],[244,245],[27,159],[159,28],[28,27],[30,247],[247,161],[161,30],[174,236],[236,196],[196,174],[103,54],[54,104],[104,103],[55,193],[193,8],[8,55],[111,117],[117,31],[31,111],[221,189],[189,55],[55,221],[240,98],[98,99],[99,240],[142,126],[126,100],[100,142],[219,166],[166,218],[218,219],[112,155],[155,26],[26,112],[198,209],[209,131],[131,198],[169,135],[135,150],[150,169],[114,47],[47,217],[217,114],[224,223],[223,53],[53,224],[220,45],[45,134],[134,220],[32,211],[211,140],[140,32],[109,67],[67,108],[108,109],[146,43],[43,91],[91,146],[231,230],[230,120],[120,231],[113,226],[226,247],[247,113],[105,63],[63,52],[52,105],[241,238],[238,242],[242,241],[124,46],[46,156],[156,124],[95,78],[78,96],[96,95],[70,46],[46,63],[63,70],[116,143],[143,227],[227,116],[116,123],[123,111],[111,116],[1,44],[44,19],[19,1],[3,236],[236,51],[51,3],[207,216],[216,205],[205,207],[26,154],[154,22],[22,26],[165,39],[39,167],[167,165],[199,200],[200,208],[208,199],[101,36],[36,100],[100,101],[43,57],[57,202],[202,43],[242,20],[20,99],[99,242],[56,28],[28,157],[157,56],[124,35],[35,113],[113,124],[29,160],[160,27],[27,29],[211,204],[204,210],[210,211],[124,113],[113,46],[46,124],[106,43],[43,204],[204,106],[96,62],[62,77],[77,96],[227,137],[137,116],[116,227],[73,41],[41,72],[72,73],[36,203],[203,142],[142,36],[235,64],[64,240],[240,235],[48,49],[49,64],[64,48],[42,41],[41,74],[74,42],[214,212],[212,207],[207,214],[183,42],[42,184],[184,183],[210,169],[169,211],[211,210],[140,170],[170,176],[176,140],[104,105],[105,69],[69,104],[193,122],[122,168],[168,193],[50,123],[123,187],[187,50],[89,96],[96,90],[90,89],[66,65],[65,107],[107,66],[179,89],[89,180],[180,179],[119,101],[101,120],[120,119],[68,63],[63,104],[104,68],[234,93],[93,227],[227,234],[16,15],[15,85],[85,16],[209,129],[129,49],[49,209],[15,14],[14,86],[86,15],[107,55],[55,9],[9,107],[120,100],[100,121],[121,120],[153,145],[145,22],[22,153],[178,88],[88,179],[179,178],[197,6],[6,196],[196,197],[89,88],[88,96],[96,89],[135,138],[138,136],[136,135],[138,215],[215,172],[172,138],[218,115],[115,219],[219,218],[41,42],[42,81],[81,41],[5,195],[195,51],[51,5],[57,43],[43,61],[61,57],[208,171],[171,199],[199,208],[41,81],[81,38],[38,41],[224,53],[53,225],[225,224],[24,144],[144,110],[110,24],[105,52],[52,66],[66,105],[118,229],[229,117],[117,118],[227,34],[34,234],[234,227],[66,107],[107,69],[69,66],[10,109],[109,151],[151,10],[219,48],[48,235],[235,219],[183,62],[62,191],[191,183],[142,129],[129,126],[126,142],[116,111],[111,143],[143,116],[118,117],[117,50],[50,118],[223,222],[222,52],[52,223],[94,19],[19,141],[141,94],[222,221],[221,65],[65,222],[196,3],[3,197],[197,196],[45,220],[220,44],[44,45],[156,70],[70,139],[139,156],[188,122],[122,245],[245,188],[139,71],[71,162],[162,139],[149,170],[170,150],[150,149],[122,188],[188,196],[196,122],[206,216],[216,92],[92,206],[164,2],[2,167],[167,164],[242,141],[141,241],[241,242],[0,164],[164,37],[37,0],[11,72],[72,12],[12,11],[12,38],[38,13],[13,12],[70,63],[63,71],[71,70],[31,226],[226,111],[111,31],[36,101],[101,205],[205,36],[203,206],[206,165],[165,203],[126,209],[209,217],[217,126],[98,165],[165,97],[97,98],[237,220],[220,218],[218,237],[237,239],[239,241],[241,237],[210,214],[214,169],[169,210],[140,171],[171,32],[32,140],[241,125],[125,237],[237,241],[179,86],[86,178],[178,179],[180,85],[85,179],[179,180],[181,84],[84,180],[180,181],[182,83],[83,181],[181,182],[194,201],[201,182],[182,194],[177,137],[137,132],[132,177],[184,76],[76,183],[183,184],[185,61],[61,184],[184,185],[186,57],[57,185],[185,186],[216,212],[212,186],[186,216],[192,214],[214,187],[187,192],[139,34],[34,156],[156,139],[218,79],[79,237],[237,218],[147,123],[123,177],[177,147],[45,44],[44,4],[4,45],[208,201],[201,32],[32,208],[98,64],[64,129],[129,98],[192,213],[213,138],[138,192],[235,59],[59,219],[219,235],[141,242],[242,97],[97,141],[97,2],[2,141],[141,97],[240,75],[75,235],[235,240],[229,24],[24,228],[228,229],[31,25],[25,226],[226,31],[230,23],[23,229],[229,230],[231,22],[22,230],[230,231],[232,26],[26,231],[231,232],[233,112],[112,232],[232,233],[244,189],[189,243],[243,244],[189,221],[221,190],[190,189],[222,28],[28,221],[221,222],[223,27],[27,222],[222,223],[224,29],[29,223],[223,224],[225,30],[30,224],[224,225],[113,247],[247,225],[225,113],[99,60],[60,240],[240,99],[213,147],[147,215],[215,213],[60,20],[20,166],[166,60],[192,187],[187,213],[213,192],[243,112],[112,244],[244,243],[244,233],[233,245],[245,244],[245,128],[128,188],[188,245],[188,114],[114,174],[174,188],[134,131],[131,220],[220,134],[174,217],[217,236],[236,174],[236,198],[198,134],[134,236],[215,177],[177,58],[58,215],[156,143],[143,124],[124,156],[25,110],[110,7],[7,25],[31,228],[228,25],[25,31],[264,356],[356,368],[368,264],[0,11],[11,267],[267,0],[451,452],[452,349],[349,451],[267,302],[302,269],[269,267],[350,357],[357,277],[277,350],[350,452],[452,357],[357,350],[299,333],[333,297],[297,299],[396,175],[175,377],[377,396],[280,347],[347,330],[330,280],[269,303],[303,270],[270,269],[151,9],[9,337],[337,151],[344,278],[278,360],[360,344],[424,418],[418,431],[431,424],[270,304],[304,409],[409,270],[272,310],[310,407],[407,272],[322,270],[270,410],[410,322],[449,450],[450,347],[347,449],[432,422],[422,434],[434,432],[18,313],[313,17],[17,18],[291,306],[306,375],[375,291],[259,387],[387,260],[260,259],[424,335],[335,418],[418,424],[434,364],[364,416],[416,434],[391,423],[423,327],[327,391],[301,251],[251,298],[298,301],[275,281],[281,4],[4,275],[254,373],[373,253],[253,254],[375,307],[307,321],[321,375],[280,425],[425,411],[411,280],[200,421],[421,18],[18,200],[335,321],[321,406],[406,335],[321,320],[320,405],[405,321],[314,315],[315,17],[17,314],[423,426],[426,266],[266,423],[396,377],[377,369],[369,396],[270,322],[322,269],[269,270],[413,417],[417,464],[464,413],[385,386],[386,258],[258,385],[248,456],[456,419],[419,248],[298,284],[284,333],[333,298],[168,417],[417,8],[8,168],[448,346],[346,261],[261,448],[417,413],[413,285],[285,417],[326,327],[327,328],[328,326],[277,355],[355,329],[329,277],[309,392],[392,438],[438,309],[381,382],[382,256],[256,381],[279,429],[429,360],[360,279],[365,364],[364,379],[379,365],[355,277],[277,437],[437,355],[282,443],[443,283],[283,282],[281,275],[275,363],[363,281],[395,431],[431,369],[369,395],[299,297],[297,337],[337,299],[335,273],[273,321],[321,335],[348,450],[450,349],[349,348],[359,446],[446,467],[467,359],[283,293],[293,282],[282,283],[250,458],[458,462],[462,250],[300,276],[276,383],[383,300],[292,308],[308,325],[325,292],[283,276],[276,293],[293,283],[264,372],[372,447],[447,264],[346,352],[352,340],[340,346],[354,274],[274,19],[19,354],[363,456],[456,281],[281,363],[426,436],[436,425],[425,426],[380,381],[381,252],[252,380],[267,269],[269,393],[393,267],[421,200],[200,428],[428,421],[371,266],[266,329],[329,371],[432,287],[287,422],[422,432],[290,250],[250,328],[328,290],[385,258],[258,384],[384,385],[446,265],[265,342],[342,446],[386,387],[387,257],[257,386],[422,424],[424,430],[430,422],[445,342],[342,276],[276,445],[422,273],[273,424],[424,422],[306,292],[292,307],[307,306],[352,366],[366,345],[345,352],[268,271],[271,302],[302,268],[358,423],[423,371],[371,358],[327,294],[294,460],[460,327],[331,279],[279,294],[294,331],[303,271],[271,304],[304,303],[436,432],[432,427],[427,436],[304,272],[272,408],[408,304],[395,394],[394,431],[431,395],[378,395],[395,400],[400,378],[296,334],[334,299],[299,296],[6,351],[351,168],[168,6],[376,352],[352,411],[411,376],[307,325],[325,320],[320,307],[285,295],[295,336],[336,285],[320,319],[319,404],[404,320],[329,330],[330,349],[349,329],[334,293],[293,333],[333,334],[366,323],[323,447],[447,366],[316,15],[15,315],[315,316],[331,358],[358,279],[279,331],[317,14],[14,316],[316,317],[8,285],[285,9],[9,8],[277,329],[329,350],[350,277],[253,374],[374,252],[252,253],[319,318],[318,403],[403,319],[351,6],[6,419],[419,351],[324,318],[318,325],[325,324],[397,367],[367,365],[365,397],[288,435],[435,397],[397,288],[278,344],[344,439],[439,278],[310,272],[272,311],[311,310],[248,195],[195,281],[281,248],[375,273],[273,291],[291,375],[175,396],[396,199],[199,175],[312,311],[311,268],[268,312],[276,283],[283,445],[445,276],[390,373],[373,339],[339,390],[295,282],[282,296],[296,295],[448,449],[449,346],[346,448],[356,264],[264,454],[454,356],[337,336],[336,299],[299,337],[337,338],[338,151],[151,337],[294,278],[278,455],[455,294],[308,292],[292,415],[415,308],[429,358],[358,355],[355,429],[265,340],[340,372],[372,265],[352,346],[346,280],[280,352],[295,442],[442,282],[282,295],[354,19],[19,370],[370,354],[285,441],[441,295],[295,285],[195,248],[248,197],[197,195],[457,440],[440,274],[274,457],[301,300],[300,368],[368,301],[417,351],[351,465],[465,417],[251,301],[301,389],[389,251],[394,395],[395,379],[379,394],[399,412],[412,419],[419,399],[410,436],[436,322],[322,410],[326,2],[2,393],[393,326],[354,370],[370,461],[461,354],[393,164],[164,267],[267,393],[268,302],[302,12],[12,268],[312,268],[268,13],[13,312],[298,293],[293,301],[301,298],[265,446],[446,340],[340,265],[280,330],[330,425],[425,280],[322,426],[426,391],[391,322],[420,429],[429,437],[437,420],[393,391],[391,326],[326,393],[344,440],[440,438],[438,344],[458,459],[459,461],[461,458],[364,434],[434,394],[394,364],[428,396],[396,262],[262,428],[274,354],[354,457],[457,274],[317,316],[316,402],[402,317],[316,315],[315,403],[403,316],[315,314],[314,404],[404,315],[314,313],[313,405],[405,314],[313,421],[421,406],[406,313],[323,366],[366,361],[361,323],[292,306],[306,407],[407,292],[306,291],[291,408],[408,306],[291,287],[287,409],[409,291],[287,432],[432,410],[410,287],[427,434],[434,411],[411,427],[372,264],[264,383],[383,372],[459,309],[309,457],[457,459],[366,352],[352,401],[401,366],[1,274],[274,4],[4,1],[418,421],[421,262],[262,418],[331,294],[294,358],[358,331],[435,433],[433,367],[367,435],[392,289],[289,439],[439,392],[328,462],[462,326],[326,328],[94,2],[2,370],[370,94],[289,305],[305,455],[455,289],[339,254],[254,448],[448,339],[359,255],[255,446],[446,359],[254,253],[253,449],[449,254],[253,252],[252,450],[450,253],[252,256],[256,451],[451,252],[256,341],[341,452],[452,256],[414,413],[413,463],[463,414],[286,441],[441,414],[414,286],[286,258],[258,441],[441,286],[258,257],[257,442],[442,258],[257,259],[259,443],[443,257],[259,260],[260,444],[444,259],[260,467],[467,445],[445,260],[309,459],[459,250],[250,309],[305,289],[289,290],[290,305],[305,290],[290,460],[460,305],[401,376],[376,435],[435,401],[309,250],[250,392],[392,309],[376,411],[411,433],[433,376],[453,341],[341,464],[464,453],[357,453],[453,465],[465,357],[343,357],[357,412],[412,343],[437,343],[343,399],[399,437],[344,360],[360,440],[440,344],[420,437],[437,456],[456,420],[360,420],[420,363],[363,360],[361,401],[401,288],[288,361],[265,372],[372,353],[353,265],[390,339],[339,249],[249,390],[339,448],[448,255],[255,339]);function Np(e){e.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]}}var mn=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect",!1),this.j={faceLandmarks:[],faceBlendshapes:[],facialTransformationMatrixes:[]},this.outputFacialTransformationMatrixes=this.outputFaceBlendshapes=!1,te(e=this.h=new Wf,0,1,t=new pn),this.A=new Hf,te(this.h,0,3,this.A),this.u=new Ja,te(this.h,0,2,this.u),mr(this.u,4,1),jt(this.u,2,.5),jt(this.A,2,.5),jt(this.h,4,.5)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return"numFaces"in e&&mr(this.u,4,e.numFaces??1),"minFaceDetectionConfidence"in e&&jt(this.u,2,e.minFaceDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.h,4,e.minTrackingConfidence??.5),"minFacePresenceConfidence"in e&&jt(this.A,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"outputFacialTransformationMatrixes"in e&&(this.outputFacialTransformationMatrixes=!!e.outputFacialTransformationMatrixes),this.l(e)}F(e,t){return Np(this),Gi(this,e,t),this.j}G(e,t,n){return Np(this),er(this,e,n,t),this.j}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect"),ke(e,"face_landmarks");const t=new vi;Ji(t,ov,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.face_landmarker.FaceLandmarkerGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect"),Te(n,"NORM_LANDMARKS:face_landmarks"),n.o(t),Ri(e,n),this.g.attachProtoVectorListener("face_landmarks",((i,r)=>{for(const s of i)i=Go(s),this.j.faceLandmarks.push(Qa(i));Bt(this,r)})),this.g.attachEmptyPacketListener("face_landmarks",(i=>{Bt(this,i)})),this.outputFaceBlendshapes&&(ke(e,"blendshapes"),Te(n,"BLENDSHAPES:blendshapes"),this.g.attachProtoVectorListener("blendshapes",((i,r)=>{if(this.outputFaceBlendshapes)for(const s of i)i=ja(s),this.j.faceBlendshapes.push(Zc(i.g()??[]));Bt(this,r)})),this.g.attachEmptyPacketListener("blendshapes",(i=>{Bt(this,i)}))),this.outputFacialTransformationMatrixes&&(ke(e,"face_geometry"),Te(n,"FACE_GEOMETRY:face_geometry"),this.g.attachProtoVectorListener("face_geometry",((i,r)=>{if(this.outputFacialTransformationMatrixes)for(const s of i)(i=Fe(i=sv(s),K2,2))&&this.j.facialTransformationMatrixes.push({rows:wi(i,1)??0??0,columns:wi(i,2)??0??0,data:is(i,3,ji,ns()).slice()??[]});Bt(this,r)})),this.g.attachEmptyPacketListener("face_geometry",(i=>{Bt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};mn.prototype.detectForVideo=mn.prototype.G,mn.prototype.detect=mn.prototype.F,mn.prototype.setOptions=mn.prototype.o,mn.createFromModelPath=function(e,t){return we(mn,e,{baseOptions:{modelAssetPath:t}})},mn.createFromModelBuffer=function(e,t){return we(mn,e,{baseOptions:{modelAssetBuffer:t}})},mn.createFromOptions=function(e,t){return we(mn,e,t)},mn.FACE_LANDMARKS_LIPS=ru,mn.FACE_LANDMARKS_LEFT_EYE=su,mn.FACE_LANDMARKS_LEFT_EYEBROW=ou,mn.FACE_LANDMARKS_LEFT_IRIS=Dp,mn.FACE_LANDMARKS_RIGHT_EYE=au,mn.FACE_LANDMARKS_RIGHT_EYEBROW=lu,mn.FACE_LANDMARKS_RIGHT_IRIS=Ip,mn.FACE_LANDMARKS_FACE_OVAL=cu,mn.FACE_LANDMARKS_CONTOURS=Fp,mn.FACE_LANDMARKS_TESSELATION=Up;var uu=ki([0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[0,17],[17,18],[18,19],[19,20]);function Bp(e){e.gestures=[],e.landmarks=[],e.worldLandmarks=[],e.handedness=[]}function Op(e){return e.gestures.length===0?{gestures:[],landmarks:[],worldLandmarks:[],handedness:[],handednesses:[]}:{gestures:e.gestures,landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handedness:e.handedness,handednesses:e.handedness}}function kp(e,t=!0){const n=[];for(const r of e){var i=ja(r);e=[];for(const s of i.g())i=t&&wi(s,1)!=null?wi(s,1)??0:-1,e.push({score:vn(s,2)??0,index:i,categoryName:zn(ln(s,3))??""??"",displayName:zn(ln(s,4))??""??""});n.push(e)}return n}var Mi=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect",!1),this.gestures=[],this.landmarks=[],this.worldLandmarks=[],this.handedness=[],te(e=this.j=new Yf,0,1,t=new pn),this.u=new Hc,te(this.j,0,2,this.u),this.D=new Vc,te(this.u,0,3,this.D),this.A=new qf,te(this.u,0,2,this.A),this.h=new av,te(this.j,0,3,this.h),jt(this.A,2,.5),jt(this.u,4,.5),jt(this.D,2,.5)}get baseOptions(){return Fe(this.j,pn,1)}set baseOptions(e){te(this.j,0,1,e)}o(e){var r,s,o,a;if(mr(this.A,3,e.numHands??1),"minHandDetectionConfidence"in e&&jt(this.A,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.u,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&jt(this.D,2,e.minHandPresenceConfidence??.5),e.cannedGesturesClassifierOptions){var t=new oo,n=t,i=Kc(e.cannedGesturesClassifierOptions,(r=Fe(this.h,oo,3))==null?void 0:r.l());te(n,0,2,i),te(this.h,0,3,t)}else e.cannedGesturesClassifierOptions===void 0&&((s=Fe(this.h,oo,3))==null||s.g());return e.customGesturesClassifierOptions?(te(n=t=new oo,0,2,i=Kc(e.customGesturesClassifierOptions,(o=Fe(this.h,oo,4))==null?void 0:o.l())),te(this.h,0,4,t)):e.customGesturesClassifierOptions===void 0&&((a=Fe(this.h,oo,4))==null||a.g()),this.l(e)}Ha(e,t){return Bp(this),Gi(this,e,t),Op(this)}Ia(e,t,n){return Bp(this),er(this,e,n,t),Op(this)}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect"),ke(e,"hand_gestures"),ke(e,"hand_landmarks"),ke(e,"world_hand_landmarks"),ke(e,"handedness");const t=new vi;Ji(t,lv,this.j);const n=new ni;_i(n,2,"mediapipe.tasks.vision.gesture_recognizer.GestureRecognizerGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect"),Te(n,"HAND_GESTURES:hand_gestures"),Te(n,"LANDMARKS:hand_landmarks"),Te(n,"WORLD_LANDMARKS:world_hand_landmarks"),Te(n,"HANDEDNESS:handedness"),n.o(t),Ri(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i){i=Go(s);const o=[];for(const a of pr(i,Uf,1))o.push({x:vn(a,1)??0,y:vn(a,2)??0,z:vn(a,3)??0,visibility:vn(a,4)??0});this.landmarks.push(o)}Bt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Bt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i){i=so(s);const o=[];for(const a of pr(i,Ff,1))o.push({x:vn(a,1)??0,y:vn(a,2)??0,z:vn(a,3)??0,visibility:vn(a,4)??0});this.worldLandmarks.push(o)}Bt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Bt(this,i)})),this.g.attachProtoVectorListener("hand_gestures",((i,r)=>{this.gestures.push(...kp(i,!1)),Bt(this,r)})),this.g.attachEmptyPacketListener("hand_gestures",(i=>{Bt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{this.handedness.push(...kp(i)),Bt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};function zp(e){return{landmarks:e.landmarks,worldLandmarks:e.worldLandmarks,handednesses:e.handedness,handedness:e.handedness}}Mi.prototype.recognizeForVideo=Mi.prototype.Ia,Mi.prototype.recognize=Mi.prototype.Ha,Mi.prototype.setOptions=Mi.prototype.o,Mi.createFromModelPath=function(e,t){return we(Mi,e,{baseOptions:{modelAssetPath:t}})},Mi.createFromModelBuffer=function(e,t){return we(Mi,e,{baseOptions:{modelAssetBuffer:t}})},Mi.createFromOptions=function(e,t){return we(Mi,e,t)},Mi.HAND_CONNECTIONS=uu;var ii=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.handedness=[],te(e=this.h=new Hc,0,1,t=new pn),this.u=new Vc,te(this.h,0,3,this.u),this.j=new qf,te(this.h,0,2,this.j),mr(this.j,3,1),jt(this.j,2,.5),jt(this.u,2,.5),jt(this.h,4,.5)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return"numHands"in e&&mr(this.j,3,e.numHands??1),"minHandDetectionConfidence"in e&&jt(this.j,2,e.minHandDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.h,4,e.minTrackingConfidence??.5),"minHandPresenceConfidence"in e&&jt(this.u,2,e.minHandPresenceConfidence??.5),this.l(e)}F(e,t){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],Gi(this,e,t),zp(this)}G(e,t,n){return this.landmarks=[],this.worldLandmarks=[],this.handedness=[],er(this,e,n,t),zp(this)}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect"),ke(e,"hand_landmarks"),ke(e,"world_hand_landmarks"),ke(e,"handedness");const t=new vi;Ji(t,cv,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.hand_landmarker.HandLandmarkerGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect"),Te(n,"LANDMARKS:hand_landmarks"),Te(n,"WORLD_LANDMARKS:world_hand_landmarks"),Te(n,"HANDEDNESS:handedness"),n.o(t),Ri(e,n),this.g.attachProtoVectorListener("hand_landmarks",((i,r)=>{for(const s of i)i=Go(s),this.landmarks.push(Qa(i));Bt(this,r)})),this.g.attachEmptyPacketListener("hand_landmarks",(i=>{Bt(this,i)})),this.g.attachProtoVectorListener("world_hand_landmarks",((i,r)=>{for(const s of i)i=so(s),this.worldLandmarks.push(Vo(i));Bt(this,r)})),this.g.attachEmptyPacketListener("world_hand_landmarks",(i=>{Bt(this,i)})),this.g.attachProtoVectorListener("handedness",((i,r)=>{var s=this.handedness,o=s.push;const a=[];for(const l of i){i=ja(l);const c=[];for(const h of i.g())c.push({score:vn(h,2)??0,index:wi(h,1)??0??-1,categoryName:zn(ln(h,3))??""??"",displayName:zn(ln(h,4))??""??""});a.push(c)}o.call(s,...a),Bt(this,r)})),this.g.attachEmptyPacketListener("handedness",(i=>{Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ii.prototype.detectForVideo=ii.prototype.G,ii.prototype.detect=ii.prototype.F,ii.prototype.setOptions=ii.prototype.o,ii.createFromModelPath=function(e,t){return we(ii,e,{baseOptions:{modelAssetPath:t}})},ii.createFromModelBuffer=function(e,t){return we(ii,e,{baseOptions:{modelAssetBuffer:t}})},ii.createFromOptions=function(e,t){return we(ii,e,t)},ii.HAND_CONNECTIONS=uu;var Gp=ki([0,1],[1,2],[2,3],[3,7],[0,4],[4,5],[5,6],[6,8],[9,10],[11,12],[11,13],[13,15],[15,17],[15,19],[15,21],[17,19],[12,14],[14,16],[16,18],[16,20],[16,22],[18,20],[11,23],[12,24],[23,24],[23,25],[24,26],[25,27],[26,28],[27,29],[28,30],[29,31],[30,32],[27,31],[28,32]);function Vp(e){e.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]}}function Hp(e){try{if(!e.D)return e.h;e.D(e.h)}finally{il(e)}}function sl(e,t){e=Go(e),t.push(Qa(e))}var nn=class extends yi{constructor(e,t){super(new zi(e,t),"input_frames_image",null,!1),this.h={faceLandmarks:[],faceBlendshapes:[],poseLandmarks:[],poseWorldLandmarks:[],poseSegmentationMasks:[],leftHandLandmarks:[],leftHandWorldLandmarks:[],rightHandLandmarks:[],rightHandWorldLandmarks:[]},this.outputPoseSegmentationMasks=this.outputFaceBlendshapes=!1,te(e=this.j=new Qf,0,1,t=new pn),this.I=new Vc,te(this.j,0,2,this.I),this.W=new uv,te(this.j,0,3,this.W),this.u=new Ja,te(this.j,0,4,this.u),this.O=new Hf,te(this.j,0,5,this.O),this.A=new Zf,te(this.j,0,6,this.A),this.M=new Jf,te(this.j,0,7,this.M),jt(this.u,2,.5),jt(this.u,3,.3),jt(this.O,2,.5),jt(this.A,2,.5),jt(this.A,3,.3),jt(this.M,2,.5),jt(this.I,2,.5)}get baseOptions(){return Fe(this.j,pn,1)}set baseOptions(e){te(this.j,0,1,e)}o(e){return"minFaceDetectionConfidence"in e&&jt(this.u,2,e.minFaceDetectionConfidence??.5),"minFaceSuppressionThreshold"in e&&jt(this.u,3,e.minFaceSuppressionThreshold??.3),"minFacePresenceConfidence"in e&&jt(this.O,2,e.minFacePresenceConfidence??.5),"outputFaceBlendshapes"in e&&(this.outputFaceBlendshapes=!!e.outputFaceBlendshapes),"minPoseDetectionConfidence"in e&&jt(this.A,2,e.minPoseDetectionConfidence??.5),"minPoseSuppressionThreshold"in e&&jt(this.A,3,e.minPoseSuppressionThreshold??.3),"minPosePresenceConfidence"in e&&jt(this.M,2,e.minPosePresenceConfidence??.5),"outputPoseSegmentationMasks"in e&&(this.outputPoseSegmentationMasks=!!e.outputPoseSegmentationMasks),"minHandLandmarksConfidence"in e&&jt(this.I,2,e.minHandLandmarksConfidence??.5),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.D=typeof t=="function"?t:n,Vp(this),Gi(this,e,i),Hp(this)}G(e,t,n,i){const r=typeof n!="function"?n:{};return this.D=typeof n=="function"?n:i,Vp(this),er(this,e,r,t),Hp(this)}m(){var e=new xi;un(e,"input_frames_image"),ke(e,"pose_landmarks"),ke(e,"pose_world_landmarks"),ke(e,"face_landmarks"),ke(e,"left_hand_landmarks"),ke(e,"left_hand_world_landmarks"),ke(e,"right_hand_landmarks"),ke(e,"right_hand_world_landmarks");const t=new vi,n=new gf;_i(n,1,"type.googleapis.com/mediapipe.tasks.vision.holistic_landmarker.proto.HolisticLandmarkerGraphOptions"),(function(r,s){if(s!=null)if(Array.isArray(s))We(r,2,La(s,0,No));else{if(!(typeof s=="string"||s instanceof Yi||$l(s)))throw Error("invalid value in Any.value field: "+s+" expected a ByteString, a base64 encoded string, a Uint8Array or a jspb array");Pr(r,2,Jl(s,!1),Kr())}})(n,this.j.g());const i=new ni;_i(i,2,"mediapipe.tasks.vision.holistic_landmarker.HolisticLandmarkerGraph"),_c(i,8,gf,n),en(i,"IMAGE:input_frames_image"),Te(i,"POSE_LANDMARKS:pose_landmarks"),Te(i,"POSE_WORLD_LANDMARKS:pose_world_landmarks"),Te(i,"FACE_LANDMARKS:face_landmarks"),Te(i,"LEFT_HAND_LANDMARKS:left_hand_landmarks"),Te(i,"LEFT_HAND_WORLD_LANDMARKS:left_hand_world_landmarks"),Te(i,"RIGHT_HAND_LANDMARKS:right_hand_landmarks"),Te(i,"RIGHT_HAND_WORLD_LANDMARKS:right_hand_world_landmarks"),i.o(t),Ri(e,i),nl(this,e),this.g.attachProtoListener("pose_landmarks",((r,s)=>{sl(r,this.h.poseLandmarks),Bt(this,s)})),this.g.attachEmptyPacketListener("pose_landmarks",(r=>{Bt(this,r)})),this.g.attachProtoListener("pose_world_landmarks",((r,s)=>{var o=this.h.poseWorldLandmarks;r=so(r),o.push(Vo(r)),Bt(this,s)})),this.g.attachEmptyPacketListener("pose_world_landmarks",(r=>{Bt(this,r)})),this.outputPoseSegmentationMasks&&(Te(i,"POSE_SEGMENTATION_MASK:pose_segmentation_mask"),lo(this,"pose_segmentation_mask"),this.g.Z("pose_segmentation_mask",((r,s)=>{this.h.poseSegmentationMasks=[uo(this,r,!0,!this.D)],Bt(this,s)})),this.g.attachEmptyPacketListener("pose_segmentation_mask",(r=>{this.h.poseSegmentationMasks=[],Bt(this,r)}))),this.g.attachProtoListener("face_landmarks",((r,s)=>{sl(r,this.h.faceLandmarks),Bt(this,s)})),this.g.attachEmptyPacketListener("face_landmarks",(r=>{Bt(this,r)})),this.outputFaceBlendshapes&&(ke(e,"extra_blendshapes"),Te(i,"FACE_BLENDSHAPES:extra_blendshapes"),this.g.attachProtoListener("extra_blendshapes",((r,s)=>{var o=this.h.faceBlendshapes;this.outputFaceBlendshapes&&(r=ja(r),o.push(Zc(r.g()??[]))),Bt(this,s)})),this.g.attachEmptyPacketListener("extra_blendshapes",(r=>{Bt(this,r)}))),this.g.attachProtoListener("left_hand_landmarks",((r,s)=>{sl(r,this.h.leftHandLandmarks),Bt(this,s)})),this.g.attachEmptyPacketListener("left_hand_landmarks",(r=>{Bt(this,r)})),this.g.attachProtoListener("left_hand_world_landmarks",((r,s)=>{var o=this.h.leftHandWorldLandmarks;r=so(r),o.push(Vo(r)),Bt(this,s)})),this.g.attachEmptyPacketListener("left_hand_world_landmarks",(r=>{Bt(this,r)})),this.g.attachProtoListener("right_hand_landmarks",((r,s)=>{sl(r,this.h.rightHandLandmarks),Bt(this,s)})),this.g.attachEmptyPacketListener("right_hand_landmarks",(r=>{Bt(this,r)})),this.g.attachProtoListener("right_hand_world_landmarks",((r,s)=>{var o=this.h.rightHandWorldLandmarks;r=so(r),o.push(Vo(r)),Bt(this,s)})),this.g.attachEmptyPacketListener("right_hand_world_landmarks",(r=>{Bt(this,r)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};nn.prototype.detectForVideo=nn.prototype.G,nn.prototype.detect=nn.prototype.F,nn.prototype.setOptions=nn.prototype.o,nn.createFromModelPath=function(e,t){return we(nn,e,{baseOptions:{modelAssetPath:t}})},nn.createFromModelBuffer=function(e,t){return we(nn,e,{baseOptions:{modelAssetBuffer:t}})},nn.createFromOptions=function(e,t){return we(nn,e,t)},nn.HAND_CONNECTIONS=uu,nn.POSE_CONNECTIONS=Gp,nn.FACE_LANDMARKS_LIPS=ru,nn.FACE_LANDMARKS_LEFT_EYE=su,nn.FACE_LANDMARKS_LEFT_EYEBROW=ou,nn.FACE_LANDMARKS_LEFT_IRIS=Dp,nn.FACE_LANDMARKS_RIGHT_EYE=au,nn.FACE_LANDMARKS_RIGHT_EYEBROW=lu,nn.FACE_LANDMARKS_RIGHT_IRIS=Ip,nn.FACE_LANDMARKS_FACE_OVAL=cu,nn.FACE_LANDMARKS_CONTOURS=Fp,nn.FACE_LANDMARKS_TESSELATION=Up;var Li=class extends yi{constructor(e,t){super(new zi(e,t),"input_image","norm_rect",!0),this.j={classifications:[]},te(e=this.h=new tp,0,1,t=new pn)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return te(this.h,0,2,Kc(e,Fe(this.h,kc,2))),this.l(e)}sa(e,t){return this.j={classifications:[]},Gi(this,e,t),this.j}ta(e,t,n){return this.j={classifications:[]},er(this,e,n,t),this.j}m(){var e=new xi;un(e,"input_image"),un(e,"norm_rect"),ke(e,"classifications");const t=new vi;Ji(t,hv,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.image_classifier.ImageClassifierGraph"),en(n,"IMAGE:input_image"),en(n,"NORM_RECT:norm_rect"),Te(n,"CLASSIFICATIONS:classifications"),n.o(t),Ri(e,n),this.g.attachProtoListener("classifications",((i,r)=>{this.j=_v(Q2(i)),Bt(this,r)})),this.g.attachEmptyPacketListener("classifications",(i=>{Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Li.prototype.classifyForVideo=Li.prototype.ta,Li.prototype.classify=Li.prototype.sa,Li.prototype.setOptions=Li.prototype.o,Li.createFromModelPath=function(e,t){return we(Li,e,{baseOptions:{modelAssetPath:t}})},Li.createFromModelBuffer=function(e,t){return we(Li,e,{baseOptions:{modelAssetBuffer:t}})},Li.createFromOptions=function(e,t){return we(Li,e,t)};var Si=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect",!0),this.h=new ep,this.embeddings={embeddings:[]},te(e=this.h,0,1,t=new pn)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){var t=this.h,n=Fe(this.h,zf,2);return n=n?n.clone():new zf,e.l2Normalize!==void 0?We(n,1,Io(e.l2Normalize)):"l2Normalize"in e&&We(n,1),e.quantize!==void 0?We(n,2,Io(e.quantize)):"quantize"in e&&We(n,2),te(t,0,2,n),this.l(e)}za(e,t){return Gi(this,e,t),this.embeddings}Aa(e,t,n){return er(this,e,n,t),this.embeddings}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect"),ke(e,"embeddings_out");const t=new vi;Ji(t,dv,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.image_embedder.ImageEmbedderGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect"),Te(n,"EMBEDDINGS:embeddings_out"),n.o(t),Ri(e,n),this.g.attachProtoListener("embeddings_out",((i,r)=>{i=nv(i),this.embeddings=(function(s){return{embeddings:pr(s,ev,1).map((o=>{var c,h;const a={headIndex:wi(o,3)??0??-1,headName:zn(ln(o,4))??""??""};var l=o.v;return Fd(l,0|l[Wt],Bf,fc(o,1))!==void 0?(o=is(o=Fe(o,Bf,fc(o,1),void 0),1,ji,ns()),a.floatEmbedding=o.slice()):(l=new Uint8Array(0),a.quantizedEmbedding=((h=(c=Fe(o,tv,fc(o,2),void 0))==null?void 0:c.na())==null?void 0:h.h())??l),a})),timestampMs:up(ln(s,2,void 0,void 0,Ca)??Rd)}})(i),Bt(this,r)})),this.g.attachEmptyPacketListener("embeddings_out",(i=>{Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Si.cosineSimilarity=function(e,t){if(e.floatEmbedding&&t.floatEmbedding)e=fp(e.floatEmbedding,t.floatEmbedding);else{if(!e.quantizedEmbedding||!t.quantizedEmbedding)throw Error("Cannot compute cosine similarity between quantized and float embeddings.");e=fp(dp(e.quantizedEmbedding),dp(t.quantizedEmbedding))}return e},Si.prototype.embedForVideo=Si.prototype.Aa,Si.prototype.embed=Si.prototype.za,Si.prototype.setOptions=Si.prototype.o,Si.createFromModelPath=function(e,t){return we(Si,e,{baseOptions:{modelAssetPath:t}})},Si.createFromModelBuffer=function(e,t){return we(Si,e,{baseOptions:{modelAssetBuffer:t}})},Si.createFromOptions=function(e,t){return we(Si,e,t)};var hu=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};function bv(e){var n,i;const t=(function(r){return pr(r,ni,1)})(e.ca()).filter((r=>(zn(ln(r,1))??"").includes("mediapipe.tasks.TensorsToSegmentationCalculator")));if(e.u=[],t.length>1)throw Error("The graph has more than one mediapipe.tasks.TensorsToSegmentationCalculator.");t.length===1&&(((i=(n=Fe(t[0],vi,7))==null?void 0:n.j())==null?void 0:i.g())??new Map).forEach(((r,s)=>{e.u[Number(s)]=zn(ln(r,1))??""}))}function Wp(e){e.categoryMask=void 0,e.confidenceMasks=void 0,e.qualityScores=void 0}function Xp(e){try{const t=new hu(e.confidenceMasks,e.categoryMask,e.qualityScores);if(!e.j)return t;e.j(t)}finally{il(e)}}hu.prototype.close=hu.prototype.close;var ri=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect",!1),this.u=[],this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Yc,this.A=new np,te(this.h,0,3,this.A),te(e=this.h,0,1,t=new pn)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?We(this.h,2,Uo(e.displayNamesLocale)):"displayNamesLocale"in e&&We(this.h,2),"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}L(){bv(this)}segment(e,t,n){const i=typeof t!="function"?t:{};return this.j=typeof t=="function"?t:n,Wp(this),Gi(this,e,i),Xp(this)}La(e,t,n,i){const r=typeof n!="function"?n:{};return this.j=typeof n=="function"?n:i,Wp(this),er(this,e,r,t),Xp(this)}Da(){return this.u}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect");const t=new vi;Ji(t,sp,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.image_segmenter.ImageSegmenterGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect"),n.o(t),Ri(e,n),nl(this,e),this.outputConfidenceMasks&&(ke(e,"confidence_masks"),Te(n,"CONFIDENCE_MASKS:confidence_masks"),lo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>uo(this,s,!0,!this.j))),Bt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Bt(this,i)}))),this.outputCategoryMask&&(ke(e,"category_mask"),Te(n,"CATEGORY_MASK:category_mask"),lo(this,"category_mask"),this.g.Z("category_mask",((i,r)=>{this.categoryMask=uo(this,i,!1,!this.j),Bt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Bt(this,i)}))),ke(e,"quality_scores"),Te(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Bt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};ri.prototype.getLabels=ri.prototype.Da,ri.prototype.segmentForVideo=ri.prototype.La,ri.prototype.segment=ri.prototype.segment,ri.prototype.setOptions=ri.prototype.o,ri.createFromModelPath=function(e,t){return we(ri,e,{baseOptions:{modelAssetPath:t}})},ri.createFromModelBuffer=function(e,t){return we(ri,e,{baseOptions:{modelAssetBuffer:t}})},ri.createFromOptions=function(e,t){return we(ri,e,t)};var du=class{constructor(e,t,n){this.confidenceMasks=e,this.categoryMask=t,this.qualityScores=n}close(){var e,t;(e=this.confidenceMasks)==null||e.forEach((n=>{n.close()})),(t=this.categoryMask)==null||t.close()}};du.prototype.close=du.prototype.close;var nr=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect_in",!1),this.outputCategoryMask=!1,this.outputConfidenceMasks=!0,this.h=new Yc,this.u=new np,te(this.h,0,3,this.u),te(e=this.h,0,1,t=new pn)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return"outputCategoryMask"in e&&(this.outputCategoryMask=e.outputCategoryMask??!1),"outputConfidenceMasks"in e&&(this.outputConfidenceMasks=e.outputConfidenceMasks??!0),super.l(e)}segment(e,t,n,i){const r=typeof n!="function"?n:{};if(this.j=typeof n=="function"?n:i,this.qualityScores=this.categoryMask=this.confidenceMasks=void 0,n=this.C+1,i=new ap,t.keypoint&&t.scribble)throw Error("Cannot provide both keypoint and scribble.");if(t.keypoint){var s=new $c;Pr(s,3,Io(!0),!1),Pr(s,1,Do(t.keypoint.x),0),Pr(s,2,Do(t.keypoint.y),0),Bo(i,1,jc,s)}else{if(!t.scribble)throw Error("Must provide either a keypoint or a scribble.");{const a=new pv;for(s of t.scribble)Pr(t=new $c,3,Io(!0),!1),Pr(t,1,Do(s.x),0),Pr(t,2,Do(s.y),0),_c(a,1,$c,t);Bo(i,2,jc,a)}}this.g.addProtoToStream(i.g(),"mediapipe.tasks.vision.interactive_segmenter.proto.RegionOfInterest","roi_in",n),Gi(this,e,r);t:{try{const a=new du(this.confidenceMasks,this.categoryMask,this.qualityScores);if(!this.j){var o=a;break t}this.j(a)}finally{il(this)}o=void 0}return o}m(){var e=new xi;un(e,"image_in"),un(e,"roi_in"),un(e,"norm_rect_in");const t=new vi;Ji(t,sp,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.interactive_segmenter.InteractiveSegmenterGraphV2"),en(n,"IMAGE:image_in"),en(n,"ROI:roi_in"),en(n,"NORM_RECT:norm_rect_in"),n.o(t),Ri(e,n),nl(this,e),this.outputConfidenceMasks&&(ke(e,"confidence_masks"),Te(n,"CONFIDENCE_MASKS:confidence_masks"),lo(this,"confidence_masks"),this.g.aa("confidence_masks",((i,r)=>{this.confidenceMasks=i.map((s=>uo(this,s,!0,!this.j))),Bt(this,r)})),this.g.attachEmptyPacketListener("confidence_masks",(i=>{this.confidenceMasks=[],Bt(this,i)}))),this.outputCategoryMask&&(ke(e,"category_mask"),Te(n,"CATEGORY_MASK:category_mask"),lo(this,"category_mask"),this.g.Z("category_mask",((i,r)=>{this.categoryMask=uo(this,i,!1,!this.j),Bt(this,r)})),this.g.attachEmptyPacketListener("category_mask",(i=>{this.categoryMask=void 0,Bt(this,i)}))),ke(e,"quality_scores"),Te(n,"QUALITY_SCORES:quality_scores"),this.g.attachFloatVectorListener("quality_scores",((i,r)=>{this.qualityScores=i,Bt(this,r)})),this.g.attachEmptyPacketListener("quality_scores",(i=>{this.categoryMask=void 0,Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};nr.prototype.segment=nr.prototype.segment,nr.prototype.setOptions=nr.prototype.o,nr.createFromModelPath=function(e,t){return we(nr,e,{baseOptions:{modelAssetPath:t}})},nr.createFromModelBuffer=function(e,t){return we(nr,e,{baseOptions:{modelAssetBuffer:t}})},nr.createFromOptions=function(e,t){return we(nr,e,t)};var Di=class extends yi{constructor(e,t){super(new zi(e,t),"input_frame_gpu","norm_rect",!1),this.j={detections:[]},te(e=this.h=new lp,0,1,t=new pn)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return e.displayNamesLocale!==void 0?We(this.h,2,Uo(e.displayNamesLocale)):"displayNamesLocale"in e&&We(this.h,2),e.maxResults!==void 0?mr(this.h,3,e.maxResults):"maxResults"in e&&We(this.h,3),e.scoreThreshold!==void 0?jt(this.h,4,e.scoreThreshold):"scoreThreshold"in e&&We(this.h,4),e.categoryAllowlist!==void 0?Da(this.h,5,e.categoryAllowlist):"categoryAllowlist"in e&&We(this.h,5),e.categoryDenylist!==void 0?Da(this.h,6,e.categoryDenylist):"categoryDenylist"in e&&We(this.h,6),this.l(e)}F(e,t){return this.j={detections:[]},Gi(this,e,t),this.j}G(e,t,n){return this.j={detections:[]},er(this,e,n,t),this.j}m(){var e=new xi;un(e,"input_frame_gpu"),un(e,"norm_rect"),ke(e,"detections");const t=new vi;Ji(t,mv,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.ObjectDetectorGraph"),en(n,"IMAGE:input_frame_gpu"),en(n,"NORM_RECT:norm_rect"),Te(n,"DETECTIONS:detections"),n.o(t),Ri(e,n),this.g.attachProtoVectorListener("detections",((i,r)=>{for(const s of i)i=If(s),this.j.detections.push(hp(i));Bt(this,r)})),this.g.attachEmptyPacketListener("detections",(i=>{Bt(this,i)})),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Di.prototype.detectForVideo=Di.prototype.G,Di.prototype.detect=Di.prototype.F,Di.prototype.setOptions=Di.prototype.o,Di.createFromModelPath=async function(e,t){return we(Di,e,{baseOptions:{modelAssetPath:t}})},Di.createFromModelBuffer=function(e,t){return we(Di,e,{baseOptions:{modelAssetBuffer:t}})},Di.createFromOptions=function(e,t){return we(Di,e,t)};var fu=class{constructor(e,t,n){this.landmarks=e,this.worldLandmarks=t,this.segmentationMasks=n}close(){var e;(e=this.segmentationMasks)==null||e.forEach((t=>{t.close()}))}};function qp(e){e.landmarks=[],e.worldLandmarks=[],e.segmentationMasks=void 0}function Yp(e){try{const t=new fu(e.landmarks,e.worldLandmarks,e.segmentationMasks);if(!e.u)return t;e.u(t)}finally{il(e)}}fu.prototype.close=fu.prototype.close;var Ei=class extends yi{constructor(e,t){super(new zi(e,t),"image_in","norm_rect",!1),this.landmarks=[],this.worldLandmarks=[],this.outputSegmentationMasks=!1,te(e=this.h=new cp,0,1,t=new pn),this.A=new Jf,te(this.h,0,3,this.A),this.j=new Zf,te(this.h,0,2,this.j),mr(this.j,4,1),jt(this.j,2,.5),jt(this.A,2,.5),jt(this.h,4,.5)}get baseOptions(){return Fe(this.h,pn,1)}set baseOptions(e){te(this.h,0,1,e)}o(e){return"numPoses"in e&&mr(this.j,4,e.numPoses??1),"minPoseDetectionConfidence"in e&&jt(this.j,2,e.minPoseDetectionConfidence??.5),"minTrackingConfidence"in e&&jt(this.h,4,e.minTrackingConfidence??.5),"minPosePresenceConfidence"in e&&jt(this.A,2,e.minPosePresenceConfidence??.5),"outputSegmentationMasks"in e&&(this.outputSegmentationMasks=e.outputSegmentationMasks??!1),this.l(e)}F(e,t,n){const i=typeof t!="function"?t:{};return this.u=typeof t=="function"?t:n,qp(this),Gi(this,e,i),Yp(this)}G(e,t,n,i){const r=typeof n!="function"?n:{};return this.u=typeof n=="function"?n:i,qp(this),er(this,e,r,t),Yp(this)}m(){var e=new xi;un(e,"image_in"),un(e,"norm_rect"),ke(e,"normalized_landmarks"),ke(e,"world_landmarks"),ke(e,"segmentation_masks");const t=new vi;Ji(t,gv,this.h);const n=new ni;_i(n,2,"mediapipe.tasks.vision.pose_landmarker.PoseLandmarkerGraph"),en(n,"IMAGE:image_in"),en(n,"NORM_RECT:norm_rect"),Te(n,"NORM_LANDMARKS:normalized_landmarks"),Te(n,"WORLD_LANDMARKS:world_landmarks"),n.o(t),Ri(e,n),nl(this,e),this.g.attachProtoVectorListener("normalized_landmarks",((i,r)=>{this.landmarks=[];for(const s of i)i=Go(s),this.landmarks.push(Qa(i));Bt(this,r)})),this.g.attachEmptyPacketListener("normalized_landmarks",(i=>{this.landmarks=[],Bt(this,i)})),this.g.attachProtoVectorListener("world_landmarks",((i,r)=>{this.worldLandmarks=[];for(const s of i)i=so(s),this.worldLandmarks.push(Vo(i));Bt(this,r)})),this.g.attachEmptyPacketListener("world_landmarks",(i=>{this.worldLandmarks=[],Bt(this,i)})),this.outputSegmentationMasks&&(Te(n,"SEGMENTATION_MASK:segmentation_masks"),lo(this,"segmentation_masks"),this.g.aa("segmentation_masks",((i,r)=>{this.segmentationMasks=i.map((s=>uo(this,s,!0,!this.u))),Bt(this,r)})),this.g.attachEmptyPacketListener("segmentation_masks",(i=>{this.segmentationMasks=[],Bt(this,i)}))),e=e.g(),this.setGraph(new Uint8Array(e),!0)}};Ei.prototype.detectForVideo=Ei.prototype.G,Ei.prototype.detect=Ei.prototype.F,Ei.prototype.setOptions=Ei.prototype.o,Ei.createFromModelPath=function(e,t){return we(Ei,e,{baseOptions:{modelAssetPath:t}})},Ei.createFromModelBuffer=function(e,t){return we(Ei,e,{baseOptions:{modelAssetBuffer:t}})},Ei.createFromOptions=function(e,t){return we(Ei,e,t)},Ei.POSE_CONNECTIONS=Gp;function xn(e,t,n){return Math.max(t,Math.min(n,e))}function $n(e,t,n){return e+(t-e)*n}function hn(e,t,n){const i=xn((n-e)/Math.max(1e-6,t-e),0,1);return i*i*(3-2*i)}function Tv(e){const t=xn(e,0,1);return 1-Math.pow(1-t,3)}function pu(e){const t=xn(e,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function mu(e){const t=xn(e,0,1);return t*t*t}function gu(e){let t=e>>>0;return()=>{t|=0,t=t+1831565813|0;let n=Math.imul(t^t>>>15,1|t);return n=n+Math.imul(n^n>>>7,61|n)^n,((n^n>>>14)>>>0)/4294967296}}function Av(){const e=(i,r)=>{const s=Math.sin(i*127.1+r*311.7)*43758.5453123;return s-Math.floor(s)},t=(i,r)=>{const s=Math.floor(i),o=Math.floor(r),a=i-s,l=r-o,c=a*a*(3-2*a),h=l*l*(3-2*l);return $n($n(e(s,o),e(s+1,o),c),$n(e(s,o+1),e(s+1,o+1),c),h)};return{noise:t,ridged:(i,r,s=4)=>{let o=0,a=.56,l=1,c=1,h=0;for(let f=0;f<s;f++){let d=1-Math.abs(t(i*l,r*l)*2-1);d=d*d*c,c=xn(d*1.45,.22,1),o+=d*a,h+=a,a*=.48,l*=2.08}return o/h}}}const wv=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Cv=`
precision highp float;
uniform float u_time;
uniform float u_aurora;
varying vec3 vDir;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
float fbm3(vec2 p) {
  return 0.5 * noise2(p) + 0.3 * noise2(p * 2.1 + 3.7) + 0.2 * noise2(p * 4.2 + 9.1);
}

void main() {
  vec3 rd = normalize(vDir);
  float h = clamp(rd.y, 0.0, 1.0);
  vec3 horizon = vec3(0.055, 0.125, 0.255);
  vec3 mid = vec3(0.016, 0.044, 0.118);
  vec3 zenith = vec3(0.004, 0.010, 0.038);
  vec3 col = mix(horizon, mid, pow(h, 0.45));
  col = mix(col, zenith, smoothstep(0.18, 0.85, h));

  // Crisp realistic moon high left with soft wide silver-blue atmospheric glow & lunar maria
  vec3 moonDir = normalize(vec3(-0.36, 0.36, -0.86));
  float mDot = max(dot(rd, moonDir), 0.0);
  col += vec3(0.24, 0.42, 0.78) * pow(mDot, 14.0) * 0.36;
  col += vec3(0.55, 0.72, 0.96) * pow(mDot, 180.0) * 0.48;
  float disc = smoothstep(0.99966, 0.99980, mDot);
  if (disc > 0.001) {
    float maria = fbm3(rd.xy * 110.0 + vec2(2.3, 5.1));
    col = mix(col, vec3(0.94, 0.97, 1.0) * (0.72 + 0.38 * maria), disc);
  }

  // Tilted Milky Way band
  vec2 mwUv = vec2(rd.x * 0.82 + rd.y * 0.57, -rd.x * 0.57 + rd.y * 0.82);
  float mwBand = exp(-pow(mwUv.y - 0.18, 2.0) * 14.0) * smoothstep(-0.05, 0.28, rd.y);
  float mwNoise = fbm3(mwUv * 4.5 + vec2(1.9, -2.3));
  col += mix(vec3(0.08, 0.14, 0.30), vec3(0.26, 0.40, 0.70), mwNoise) * mwBand * mwNoise * 0.65;

  // Soft horizon aurora atmospheric wash
  float aWash = smoothstep(-0.02, 0.28, rd.y) * smoothstep(0.75, 0.12, rd.y);
  col += mix(vec3(0.04, 0.34, 0.28), vec3(0.26, 0.14, 0.48), smoothstep(-0.4, 0.4, rd.x)) * aWash * u_aurora * 0.24;

  // Crisp multi-scale procedural starfield
  if (rd.y > 0.01) {
    vec2 sp = rd.xz / (rd.y + 0.22) * 42.0;
    vec2 id = floor(sp);
    vec2 gv = fract(sp) - 0.5;
    float rnd = hash21(id);
    if (rnd > 0.85) {
      vec2 offs = vec2(hash21(id + 7.1), hash21(id + 13.7)) - 0.5;
      float d = length(gv - offs * 0.6);
      float tw = 0.72 + 0.28 * sin(u_time * (1.8 + rnd * 2.8) + rnd * 36.0);
      float mag = pow((rnd - 0.85) / 0.15, 2.0);
      float star = smoothstep(0.09, 0.01, d) * mag * tw * smoothstep(0.01, 0.14, rd.y);
      vec3 sc = mix(vec3(1.0, 0.92, 0.78), vec3(0.76, 0.88, 1.0), hash21(id + 23.3));
      col += sc * star * 1.65;
    }
  }

  gl_FragColor = vec4(col, 1.0);
}
`,Rv=`
varying vec3 vWorldPos;
varying vec3 vNormalW;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  vNormalW = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Pv=`
precision highp float;
uniform float u_time;
uniform float u_aurora;
uniform float u_treeGlow;
varying vec3 vWorldPos;
varying vec3 vNormalW;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
    mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

void main() {
  vec3 n = normalize(vNormalW);
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  vec3 moonDir = normalize(vec3(-0.42, 0.50, 0.76));
  vec3 halfV = normalize(moonDir + viewDir);

  float detail = noise2(vWorldPos.xz * 0.42) * 0.65 + noise2(vWorldPos.xz * 1.15) * 0.35;
  float snowMask = smoothstep(0.42, 0.78, n.y + vWorldPos.y * 0.015 + (detail - 0.5) * 0.28);
  float iceMask = smoothstep(0.18, 0.54, n.y) * (1.0 - snowMask);

  vec3 rockCol = mix(vec3(0.022, 0.032, 0.062), vec3(0.056, 0.078, 0.132), detail);
  vec3 iceCol = vec3(0.072, 0.22, 0.40);
  vec3 snowCol = vec3(0.56, 0.70, 0.86);
  vec3 albedo = mix(mix(rockCol, iceCol, iceMask * 0.85), snowCol, snowMask);

  float diff = max(dot(n, moonDir), 0.0);
  float spec = pow(max(dot(n, halfV), 0.0), 26.0) * (0.35 * snowMask + 0.22 * iceMask);
  float fres = pow(1.0 - max(dot(n, viewDir), 0.0), 3.6);
  float hemi = 0.5 + 0.5 * n.y;

  vec3 col = albedo * (vec3(0.045, 0.088, 0.175) * hemi + vec3(0.36, 0.54, 0.86) * diff * 1.05);
  col += albedo * mix(vec3(0.06, 0.62, 0.46), vec3(0.42, 0.20, 0.74), smoothstep(2.0, 16.0, vWorldPos.y)) * hemi * u_aurora * 0.58;
  col += vec3(0.62, 0.84, 1.0) * (spec + fres * snowMask * 0.28);

  // Glowing emerald->magenta Christmas tree bounce light cast onto surrounding glacial slopes
  vec3 toTree = vec3(0.0, 4.0, -10.0) - vWorldPos;
  float td = length(toTree);
  float tAtt = exp(-td * 0.048) * u_treeGlow;
  vec3 treeTint = mix(vec3(0.14, 0.96, 0.66), vec3(0.98, 0.40, 0.78), smoothstep(1.0, 9.0, vWorldPos.y));
  col += albedo * treeTint * max(dot(n, toTree / max(td, 0.1)), 0.18) * tAtt * 1.25;

  // Cozy warm lakeside alpine cabin window lights nestled at the glacial foothills
  vec2 c1 = vWorldPos.xz - vec2(17.5, -24.0);
  vec2 c2 = vWorldPos.xz - vec2(21.0, -27.5);
  vec2 c3 = vWorldPos.xz - vec2(-18.5, -25.0);
  float cGlow =
    exp(-dot(c1, c1) * 0.45) * (0.85 + 0.15 * sin(u_time * 3.1)) +
    exp(-dot(c2, c2) * 0.50) * (0.82 + 0.18 * sin(u_time * 2.4 + 1.4)) +
    exp(-dot(c3, c3) * 0.48) * (0.80 + 0.20 * sin(u_time * 2.8 + 2.9));
  col += vec3(1.5, 0.92, 0.34) * cGlow * smoothstep(0.05, 1.2, vWorldPos.y) * smoothstep(4.2, 1.2, vWorldPos.y);

  // Drifting exponential height & distance atmospheric mist
  float dist = length(cameraPosition - vWorldPos);
  float hMist = exp(-max(vWorldPos.y, 0.0) * 0.22) * smoothstep(18.0, 58.0, dist) * 0.55;
  float dFog = 1.0 - exp(-dist * 0.0115);
  vec3 fogCol = mix(vec3(0.032, 0.075, 0.158), vec3(0.068, 0.145, 0.265), 0.45 + 0.25 * u_aurora);
  col = mix(col, fogCol, clamp(dFog * 0.65 + hMist, 0.0, 0.85));

  gl_FragColor = vec4(col, 1.0);
}
`,Lv=`
varying vec3 vWorldPos;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorldPos = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`,Dv=`
precision highp float;
uniform float u_time;
uniform float u_aurora;
uniform float u_treeGlow;
varying vec3 vWorldPos;

void main() {
  vec3 viewDir = normalize(cameraPosition - vWorldPos);
  float dist = length(cameraPosition - vWorldPos);
  float damp = exp(-dist * 0.028);

  // Silky animated multi-directional glacial lake ripples
  vec2 p = vWorldPos.xz;
  float gx = (cos(p.x * 0.45 + u_time * 1.1) * 0.018 + sin(p.y * 0.85 - u_time * 0.9) * 0.014) * (0.2 + 0.8 * damp);
  float gz = (sin(p.y * 1.15 + u_time * 1.25) * 0.020 + cos(p.x * 0.6 - u_time * 0.75) * 0.012) * (0.2 + 0.8 * damp);
  vec3 n = normalize(vec3(-gx, 1.0, -gz));

  float ndv = max(dot(n, viewDir), 0.0);
  float fres = 0.09 + 0.86 * pow(1.0 - ndv, 3.6);

  vec3 refDir = reflect(-viewDir, n);
  float rh = clamp(refDir.y, 0.0, 1.0);

  // Reflected Arctic sky + shimmering aurora ribbons + glacier shadow silhouettes
  vec3 skyRef = mix(vec3(0.052, 0.118, 0.238), vec3(0.012, 0.032, 0.088), pow(rh, 0.55));
  float aurWave = 0.5 + 0.5 * sin(refDir.x * 6.5 + u_time * 0.55 + p.y * 0.06);
  vec3 aurRef = mix(vec3(0.08, 0.72, 0.56), vec3(0.56, 0.28, 0.86), aurWave) * u_aurora * smoothstep(0.0, 0.45, rh) * 0.42;

  vec3 abyss = vec3(0.010, 0.026, 0.060);
  vec3 col = mix(abyss, skyRef + aurRef, fres);

  // Warm shimmering golden alpine cabin reflection streaks
  float s1 = exp(-pow(p.x - 17.5 + gx * 28.0, 2.0) * 0.12) * smoothstep(-2.0, -24.0, p.y);
  float s2 = exp(-pow(p.x + 18.5 + gx * 28.0, 2.0) * 0.12) * smoothstep(-2.0, -24.0, p.y);
  col += vec3(1.1, 0.72, 0.28) * (s1 + s2) * (0.4 + 0.35 * sin(p.y * 1.1 + u_time * 2.6)) * 0.65;

  // Vivid emerald->cyan->pink reflection column directly below the formal Christmas tree at (0, 0, -10)
  if (u_treeGlow > 0.02) {
    float dx = p.x + gx * 36.0;
    float dz = p.y - (-10.0);
    if (dz > -1.0) {
      float cw = 1.1 + dz * 0.22;
      float gCol = exp(-dx * dx / max(cw * cw, 0.4)) * exp(-dz * 0.095) * smoothstep(-1.0, 0.6, dz);
      float zf = clamp(dz / 15.0, 0.0, 1.0);
      vec3 tCol = mix(vec3(0.10, 0.94, 0.58), vec3(0.32, 0.64, 1.0), smoothstep(0.15, 0.55, zf));
      tCol = mix(tCol, vec3(1.0, 0.38, 0.74), smoothstep(0.58, 0.95, zf));
      col += tCol * gCol * u_treeGlow * (0.62 + 0.28 * sin(p.y * 1.8 + u_time * 2.5));
    }
  }

  float fog = 1.0 - exp(-dist * 0.011);
  col = mix(col, vec3(0.045, 0.105, 0.215), fog * 0.6);

  gl_FragColor = vec4(col, 1.0);
}
`,Iv=`
uniform float u_time;
uniform float u_seed;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 p = position;
  p.z += sin(p.x * 0.08 + u_time * 0.45 + u_seed) * 4.5 + cos(p.x * 0.04 - u_time * 0.28) * 3.0;
  p.y += sin(p.x * 0.05 + u_time * 0.32 + u_seed * 1.7) * 1.6;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,Fv=`
precision highp float;
uniform float u_time;
uniform float u_aurora;
uniform float u_seed;
uniform vec3 u_colA;
uniform vec3 u_colB;
varying vec2 vUv;

void main() {
  float xFade = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x);
  float yFade = smoothstep(0.0, 0.22, vUv.y) * smoothstep(1.0, 0.18, vUv.y);
  float curtains = 0.55 + 0.45 * sin(vUv.x * 26.0 + u_time * 0.85 + u_seed) * cos(vUv.x * 11.0 - u_time * 0.52);
  float shimmer = 0.65 + 0.35 * sin(vUv.x * 54.0 - u_time * 1.4 + u_seed * 2.1);
  vec3 col = mix(u_colA, u_colB, smoothstep(0.12, 0.72, vUv.y));
  float alpha = xFade * yFade * curtains * shimmer * u_aurora * 0.46;
  gl_FragColor = vec4(col, alpha);
}
`;function Uv(e,t){const n=new $u;n.background=new Me(264988);const i=new fi(46,Math.max(.1,e/Math.max(1,t)),.2,420);i.position.set(0,3.6,22),i.lookAt(0,3.8,-32);const r=[],s=new Bl(220,32,20),o=new Ye({vertexShader:wv,fragmentShader:Cv,side:1,depthWrite:!1,uniforms:{u_time:{value:0},u_aurora:{value:.7}}});n.add(new kn(s,o)),r.push(s,o);const{ridged:a}=Av(),l=new Xi(160,128,96,72);l.rotateX(-Math.PI/2);const c=l.attributes.position;for(let j=0;j<c.count;j++){const D=c.getX(j),G=c.getZ(j)-30,Y=hn(10,44,Math.abs(D-Math.sin(G*.045)*4.5)),nt=hn(-22,-76,G),X=a(D*.042+1.4,G*.042-2.1,4),at=a(D*.11-3.2,G*.11+4.7,3);let ft=Y*(6.5+18*hn(-8,-70,G))*(.28+1.05*X);ft+=nt*(7+16*X);const Mt=(D-2.2)/24,Lt=(G+64)/20;ft+=Math.exp(-(Mt*Mt+Lt*Lt))*24*(.62+.52*X);const ee=(D+30)/20,et=(G+44)/20,_t=(D-32)/21,gt=(G+48)/20;ft+=Math.exp(-(ee*ee+et*et))*16*(.62+.48*at),ft+=Math.exp(-(_t*_t+gt*gt))*15*(.62+.48*at);const pt=hn(14,32,Math.max(Math.abs(D)*.9,(-G-16)*.72));ft=(ft+(at-.35)*2.2*hn(1.2,6.5,ft))*pt-.75*(1-pt),c.setY(j,ft)}l.computeVertexNormals();const h=new Ye({vertexShader:Rv,fragmentShader:Pv,uniforms:{u_time:{value:0},u_aurora:{value:.7},u_treeGlow:{value:0}}}),f=new kn(l,h);f.position.set(0,0,-30),n.add(f),r.push(l,h);const d=new Xi(160,128,1,1);d.rotateX(-Math.PI/2);const u=new Ye({vertexShader:Lv,fragmentShader:Dv,uniforms:{u_time:{value:0},u_aurora:{value:.7},u_treeGlow:{value:0}}}),_=new kn(d,u);_.position.set(0,0,-30),n.add(_),r.push(d,u);const x=[];[{z:-48,y:21,seed:0,a:[.06,.98,.64],b:[.22,.62,1]},{z:-60,y:25,seed:2.3,a:[.16,.88,1],b:[.58,.34,1]},{z:-72,y:29,seed:4.1,a:[.44,.42,1],b:[.98,.34,.8]}].forEach(j=>{const D=new Xi(118,22,48,1),W=new Ye({vertexShader:Iv,fragmentShader:Fv,transparent:!0,depthWrite:!1,blending:2,side:2,uniforms:{u_time:{value:0},u_aurora:{value:.7},u_seed:{value:j.seed},u_colA:{value:new q(...j.a)},u_colB:{value:new q(...j.b)}}}),G=new kn(D,W);G.position.set(0,j.y,j.z),n.add(G),x.push(W),r.push(D,W)});const p=document.createElement("canvas");p.width=32,p.height=32;const C=p.getContext("2d",{willReadFrequently:!0}),w=C.createRadialGradient(16,16,0,16,16,16);w.addColorStop(0,"rgba(255,255,255,1)"),w.addColorStop(.45,"rgba(232,244,255,0.72)"),w.addColorStop(1,"rgba(232,244,255,0)"),C.fillStyle=w,C.fillRect(0,0,32,32);const T=new rh(p),O=520,A=new Float32Array(O*3),I=gu(202601);for(let j=0;j<O;j++)A[j*3]=(I()-.5)*60,A[j*3+1]=I()*28,A[j*3+2]=-36+I()*62;const V=new wn;V.setAttribute("position",new me(A,3));const b=new eh({color:15398143,map:T,size:.36,transparent:!0,opacity:.65,alphaTest:.01,depthWrite:!1}),S=new Ls(V,b);n.add(S),r.push(V,b,T);const L=new q;return{scene:n,camera:i,update:({time:j,camPos:D,camTarget:W,aurora:G,treeGlow:Y})=>{i.position.set(D[0],D[1],D[2]),i.lookAt(W[0],W[1],W[2]),o.uniforms.u_time.value=j,o.uniforms.u_aurora.value=G,h.uniforms.u_time.value=j,h.uniforms.u_aurora.value=G,h.uniforms.u_treeGlow.value=Y,u.uniforms.u_time.value=j,u.uniforms.u_aurora.value=G,u.uniforms.u_treeGlow.value=Y;for(const nt of x)nt.uniforms.u_time.value=j,nt.uniforms.u_aurora.value=G;S.position.y=-(j*1.1%28),S.position.x=Math.sin(j*.35)*1.2},projectPoint:(j,D,W)=>{L.set(j[0],j[1],j[2]);const G=Math.max(2,i.position.distanceTo(L));return L.project(i),{x:(L.x*.5+.5)*D,y:(.5-L.y*.5)*W,scale:32/G}},resize:(j,D)=>{i.aspect=Math.max(.1,j/Math.max(1,D)),i.updateProjectionMatrix()},dispose:()=>{for(const j of r)j.dispose()}}}const Nv=[[0,[36,235,56]],[.26,[13,235,102]],[.46,[26,219,189]],[.66,[77,158,255]],[.84,[189,92,255]],[1,[255,107,199]]],Bv=[[0,[242,107,41]],[.45,[255,189,71]],[.75,[255,140,140]],[1,[235,107,235]]],$p=[[0,[153,199,255]],[.55,[199,224,255]],[1,[255,204,240]]];function ol(e,t){const n=xn(t,0,1);for(let i=0;i<e.length-1;i++){const[r,s]=e[i],[o,a]=e[i+1];if(n>=r&&n<=o){const l=(n-r)/Math.max(1e-6,o-r);return[Math.round(s[0]*(1-l)+a[0]*l),Math.round(s[1]*(1-l)+a[1]*l),Math.round(s[2]*(1-l)+a[2]*l)]}}return e[e.length-1][1]}function al(e,t=1){return`rgba(${e[0]},${e[1]},${e[2]},${xn(t,0,1).toFixed(3)})`}function ll(e,t,n,i,r,s,o){if(!(s<=.01)){e.save(),e.globalAlpha=xn(s,0,1),e.fillStyle=o,e.translate(t,n),e.beginPath();for(let a=0;a<8;a++){const l=a%2===0?i:r,c=a*Math.PI/4,h=Math.cos(c)*l,f=Math.sin(c)*l;a===0?e.moveTo(h,f):e.lineTo(h,f)}e.closePath(),e.fill(),e.restore()}}function jp(e,t,n,i,r,s){e.save(),e.translate(t,n),e.rotate(r),e.globalAlpha=xn(s,0,1);const o=e.createRadialGradient(0,0,i*.08,0,0,i*2.2);o.addColorStop(0,"rgba(255, 255, 255, 0.94)"),o.addColorStop(.28,"rgba(205, 232, 255, 0.44)"),o.addColorStop(.65,"rgba(130, 185, 255, 0.14)"),o.addColorStop(1,"rgba(100, 160, 255, 0)"),e.fillStyle=o,e.beginPath(),e.arc(0,0,i*2.2,0,Math.PI*2),e.fill(),e.lineCap="round",e.strokeStyle="rgba(244, 250, 255, 0.96)",e.shadowColor="rgba(186, 224, 255, 0.9)",e.shadowBlur=Math.max(8,i*.35);for(let a=0;a<6;a++){e.save(),e.rotate(a*Math.PI/3),e.lineWidth=Math.max(1.2,i*.065),e.beginPath(),e.moveTo(0,0),e.lineTo(0,-i),e.stroke(),e.lineWidth=Math.max(.8,i*.04);const l=[.36,.58,.78],c=[.22,.32,.2];for(let h=0;h<l.length;h++){const f=-i*l[h],d=i*c[h];e.beginPath(),e.moveTo(-d*.78,f-d*.58),e.lineTo(0,f),e.lineTo(d*.78,f-d*.58),e.stroke()}e.beginPath(),e.arc(0,-i*.97,Math.max(1.2,i*.045),0,Math.PI*2),e.fillStyle="#ffffff",e.fill(),e.restore()}e.lineWidth=Math.max(.8,i*.032),e.strokeStyle="rgba(210, 236, 255, 0.78)";for(let a=0;a<6;a++)e.save(),e.rotate(a*Math.PI/3+Math.PI/6),e.beginPath(),e.moveTo(0,-i*.14),e.lineTo(0,-i*.44),e.stroke(),e.restore();e.beginPath();for(let a=0;a<6;a++){const l=a*Math.PI/3,c=Math.sin(l)*i*.22,h=-Math.cos(l)*i*.22;a===0?e.moveTo(c,h):e.lineTo(c,h)}e.closePath(),e.lineWidth=Math.max(.9,i*.035),e.stroke(),e.restore()}function Ov(e,t){const n=gu(88421),i=Math.min(e,1280),r=Math.min(t,720),s=document.createElement("canvas");s.width=i,s.height=r;const o=s.getContext("2d",{willReadFrequently:!0}),a=o.createRadialGradient(i*.54,r*.48,20,i*.5,r*.5,Math.max(i,r)*.8);a.addColorStop(0,"#0f1c33"),a.addColorStop(.45,"#070e1d"),a.addColorStop(1,"#02050d"),o.fillStyle=a,o.fillRect(0,0,i,r),[{x0:-.05*i,y0:.72*r,x1:1.05*i,y1:.14*r,count:15,rBase:28},{x0:-.08*i,y0:.34*r,x1:.94*i,y1:.84*r,count:13,rBase:22},{x0:.14*i,y0:-.05*r,x1:1.02*i,y1:.42*r,count:11,rBase:18}].forEach(d=>{o.strokeStyle="rgba(255, 224, 152, 0.08)",o.lineWidth=1.4,o.beginPath(),o.moveTo(d.x0,d.y0),o.lineTo(d.x1,d.y1),o.stroke();for(let u=0;u<d.count;u++){const _=(u+.35+(n()-.5)*.25)/d.count,x=$n(d.x0,d.x1,_),m=$n(d.y0,d.y1,_)+Math.sin(_*Math.PI)*28,p=d.rBase*(.62+n()*.92),C=o.createRadialGradient(x,m,p*.08,x,m,p),w=n();w<.7?(C.addColorStop(0,"rgba(255, 244, 210, 0.56)"),C.addColorStop(.55,"rgba(255, 206, 118, 0.22)"),C.addColorStop(.84,"rgba(255, 186, 86, 0.3)"),C.addColorStop(1,"rgba(255, 170, 60, 0)")):w<.88?(C.addColorStop(0,"rgba(218, 238, 255, 0.46)"),C.addColorStop(.65,"rgba(150, 198, 248, 0.16)"),C.addColorStop(1,"rgba(120, 170, 235, 0)")):(C.addColorStop(0,"rgba(255, 196, 232, 0.45)"),C.addColorStop(.6,"rgba(220, 118, 192, 0.18)"),C.addColorStop(1,"rgba(190, 90, 180, 0)")),o.fillStyle=C,o.beginPath(),o.arc(x,m,p,0,Math.PI*2),o.fill()}});const c=(d,u,_,x,m,p,C)=>{d.save(),d.translate(u,_),d.rotate(x),d.strokeStyle="rgba(16, 28, 38, 0.92)",d.lineWidth=p,d.lineCap="round",d.beginPath(),d.moveTo(0,0),d.quadraticCurveTo(m*.5,m*.08,m,-m*.04),d.stroke();const w=Math.floor(m*.85);for(let T=0;T<w;T++){const O=T/w,A=O*m,I=Math.sin(O*Math.PI)*m*.04-O*O*m*.04,V=(1-Math.abs(O-.35)*.65)*(m*.23)*(.72+n()*.55),S=(T%2===0?1:-1)*(.48+n()*.58)+(n()-.5)*.18,L=A+Math.cos(S)*V,j=I+Math.sin(S)*V;d.strokeStyle=`rgba(${16+Math.floor(n()*14)}, ${28+Math.floor(n()*18)}, ${38+Math.floor(n()*18)}, 0.88)`,d.lineWidth=1.6+n()*1.4,d.beginPath(),d.moveTo(A,I),d.lineTo(L,j),d.stroke(),n()<C&&(d.strokeStyle=`rgba(222, 238, 255, ${.28+n()*.44})`,d.lineWidth=.9+n()*1.1,d.beginPath(),d.moveTo($n(A,L,.36),$n(I,j,.36)),d.lineTo(L,j),d.stroke())}d.restore()};o.save(),o.globalAlpha=.42,c(o,-i*.05,r*.08,.24,i*.58,10,.68),c(o,-i*.06,r*.35,.58,i*.46,9,.6),c(o,-i*.05,r*.8,-.34,i*.42,9,.56),c(o,i*1.04,r*.24,2.75,i*.34,8,.58),o.restore();const h=document.createElement("canvas");h.width=i,h.height=r;const f=h.getContext("2d",{willReadFrequently:!0});return c(f,-i*.03,r*.14,.12,i*.46,8,.84),c(f,-i*.02,r*.22,.42,i*.35,7,.82),c(f,i*.08,-r*.03,.68,i*.3,6,.8),c(f,i*.84,-r*.04,2.38,i*.26,5,.72),c(f,i*1.03,r*.85,-2.55,i*.34,6,.6),{bgCanvas:s,fgCanvas:h}}function kv(e){const{container:t,renderer:n,recipientName:i=(window.__CB_CFG&&window.__CB_CFG.girlName)||"小雅",onUnwrapStart:r,onPortalReveal:s,onComplete:o}=e,a=document.getElementById("cb-xmas-intro-layer");a&&a.remove();const l=document.createElement("div");l.id="cb-xmas-intro-layer",l.style.cssText='position:absolute;inset:0;z-index:40;overflow:hidden;background:transparent;opacity:1;transition:opacity 0.5s ease;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans SC",sans-serif;';const c=document.createElement("canvas");c.id="cb-xmas-intro-canvas",c.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;",l.appendChild(c);const h=document.createElement("button");h.id="cb-intro-skip-btn",h.textContent="跳过开场 ›",h.style.cssText="position:absolute;top:18px;right:18px;z-index:5;background:rgba(255,255,255,0.08);color:rgba(241,245,249,0.86);border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);border-radius:999px;padding:6px 14px;font-size:12px;font-weight:600;letter-spacing:1px;cursor:pointer;transition:opacity 0.25s,background 0.25s;",h.onmouseenter=()=>{h.style.background="rgba(255,255,255,0.18)"},h.onmouseleave=()=>{h.style.background="rgba(255,255,255,0.08)"},l.appendChild(h);const f=document.createElement("div");f.id="cb-intro-cover-ui",f.style.cssText="position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;pointer-events:none;transition:opacity 0.35s ease,transform 0.45s ease;",f.innerHTML=`
    <div style="margin-top:min(6vh,48px);display:flex;flex-direction:column;align-items:center;text-align:center;">
      <div style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-size:clamp(38px,6vw,62px);font-weight:500;letter-spacing:2px;color:#fff7e8;text-shadow:0 0 28px rgba(255,216,138,0.62),0 2px 16px rgba(0,0,0,0.68);line-height:1.12;">
        For ${i}
      </div>
      <div style="margin-top:12px;font-size:clamp(13px,1.5vw,15px);letter-spacing:4px;color:rgba(226,236,252,0.9);text-shadow:0 2px 12px rgba(0,0,0,0.85);font-weight:400;">
        有人为你准备了一场雪
      </div>
      <button id="cb-intro-unwrap-btn" style="pointer-events:auto;margin-top:34px;padding:12px 30px;border-radius:999px;border:1px solid rgba(255,244,214,0.48);background:rgba(14,24,46,0.34);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#fff9ec;font-size:14px;font-weight:600;letter-spacing:2px;cursor:pointer;box-shadow:0 8px 28px rgba(0,0,0,0.35),0 0 24px rgba(255,214,132,0.22);display:inline-flex;align-items:center;gap:8px;transition:transform 0.25s,background 0.25s,box-shadow 0.25s;">
        <span style="font-size:15px;">🎁</span><span>拆开礼物</span>
      </button>
    </div>
  `,l.appendChild(f),t.appendChild(l);const d=f.querySelector("#cb-intro-unwrap-btn");d.onmouseenter=()=>{d.style.background="rgba(255,255,255,0.2)",d.style.transform="scale(1.04)",d.style.boxShadow="0 10px 32px rgba(0,0,0,0.42),0 0 32px rgba(255,216,138,0.35)"},d.onmouseleave=()=>{d.style.background="rgba(14,24,46,0.34)",d.style.transform="scale(1)",d.style.boxShadow="0 8px 28px rgba(0,0,0,0.35),0 0 24px rgba(255,214,132,0.22)"};const u=c.getContext("2d");let _=window.innerWidth,x=window.innerHeight,m=Math.min(window.devicePixelRatio||1,1.5),p=Math.round(x*.56);const C=Uv(_,x);let w,T;const O=()=>{_=window.innerWidth,x=window.innerHeight,m=Math.min(window.devicePixelRatio||1,1.5),c.width=Math.floor(_*m),c.height=Math.floor(x*m),c.style.width=`${_}px`,c.style.height=`${x}px`,C.resize(_,x);const v=Ov(_,x);w=v.bgCanvas,T=v.fgCanvas};O(),window.addEventListener("resize",O);const A=gu(12252026),I=[];for(let v=0;v<3600;v++){const Et=v%5,yt=.03+Math.pow(A(),.78)*.97,ot=(A()-.5)*(.22+yt*.34),Tt=A();let F="#ffe39a";Tt<.3?F="#fff9ea":Tt<.72?F="#ffd87e":Tt<.9?F="#9bd4ff":F="#ff9bd4",I.push({arm:Et,r:yt,angleOffset:ot,size:A()<.07?1.9+A()*1.4:.65+A()*1.15,color:F,phase:A()*Math.PI*2,jitterY:(A()-.5)*5})}const V=[];for(let v=0;v<240;v++){const Et=(A()-.5)*1.82,ht=215+Math.pow(A(),.65)*440,yt=A(),ot=yt<.52?"rgba(255,226,148,":yt<.76?"rgba(130,235,212,":"rgba(255,152,216,";V.push({vx:Math.sin(Et)*ht*1.1,vy:-Math.cos(Et)*ht*1.18,life:.56+A()*.58,size:1.1+A()*2.2,color:ot})}const b=[],S=8;for(let v=0;v<3400;v++){const ht=Math.floor(Math.pow(A(),1.32)*S)/S,yt=1/S,ot=Math.pow(A(),.7),Tt=xn(ht*.94+ot*yt*1.18,0,1),F=Math.pow(A(),.48),y=Math.pow(1-ht*.94,.9),g=.36+.64*(1-ot*.82),P=y*g*F,K=A()<.05,$=!K&&A()<.14;let z=ol(Nv,Tt);if($){const st=A();z=st<.45?[255,224,128]:st<.72?[255,168,220]:[162,238,255]}b.push({hNorm:Tt,angle:A()*Math.PI*2,radiusNorm:P,size:K?1.8+A()*1.3:$?1.45+A()*1:.76+A()*1.25,phase:A()*Math.PI*2,color:z,isStar:K,isGarland:$,isTrunk:!1})}for(let v=0;v<180;v++){const Et=A()*.22,ht=(.045+A()*.032)*(1-Et*1.6);b.push({hNorm:Et,angle:A()*Math.PI*2,radiusNorm:ht,size:.95+A()*1.05,phase:A()*Math.PI*2,color:ol(Bv,Et/.22),isStar:!1,isGarland:!1,isTrunk:!0})}const L=[];for(let v=0;v<420;v++){const Et=A()*Math.PI*2,ht=Math.pow(A(),.42),yt=16*Math.pow(Math.sin(Et),3)/16.5,ot=(13*Math.cos(Et)-5*Math.cos(2*Et)-2*Math.cos(3*Et)-Math.cos(4*Et))/16.5;L.push({dx:yt*ht,dy:-ot*ht,size:.8+A()*1.4,phase:A()*Math.PI*2,hot:ht<.56})}const j=[];for(let v=0;v<14;v++)j.push({x:A(),y:.44+A()*.13,rx:.14+A()*.2,ry:.03+A()*.042,speed:(A()<.5?1:-1)*(.004+A()*.008),alpha:.06+A()*.09});const D=[];for(let v=0;v<150;v++)D.push({x:A(),y:A(),vy:.025+A()*.055,vx:(A()-.5)*.015,r:.7+A()*1.8,alpha:.24+A()*.56,phase:A()*Math.PI*2});const W=[];for(let v=0;v<280;v++){const Et=A(),ht=Et<.48?"255,224,152":Et<.78?"160,224,255":"255,152,224";W.push({angle:A()*Math.PI*2,dist:.04+A()*.96,speed:.55+A()*1.15,len:.09+A()*.26,colorRGB:ht,alpha:.26+A()*.68})}let G=null;const Y=()=>{try{if(!G||G.state==="closed"){const v=window.AudioContext||window.webkitAudioContext;G=new v}return G.state==="suspended"&&G.resume().catch(()=>{}),G}catch{return null}},nt=()=>{const v=Y();if(v)try{const Et=v.currentTime;[1046.5,1567.98,2093].forEach((ht,yt)=>{const ot=v.createOscillator(),Tt=v.createGain();ot.type="sine",ot.frequency.value=ht,ot.connect(Tt),Tt.connect(v.destination);const F=Et+yt*.05;Tt.gain.setValueAtTime(5e-4,F),Tt.gain.linearRampToValueAtTime(yt===0?.08:.045,F+.015),Tt.gain.exponentialRampToValueAtTime(5e-4,F+1.35),ot.start(F),ot.stop(F+1.4)})}catch{}},X=()=>{const v=Y();if(v)try{const Et=v.currentTime,ht=.9,yt=Math.floor(v.sampleRate*ht),ot=v.createBuffer(1,yt,v.sampleRate),Tt=ot.getChannelData(0);for(let P=0;P<yt;P++)Tt[P]=(Math.random()*2-1)*Math.pow(1-P/yt,1.5);const F=v.createBufferSource();F.buffer=ot;const y=v.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime(1600,Et),y.frequency.exponentialRampToValueAtTime(4200,Et+ht),y.Q.value=1.6;const g=v.createGain();g.gain.setValueAtTime(.001,Et),g.gain.linearRampToValueAtTime(.045,Et+.05),g.gain.exponentialRampToValueAtTime(5e-4,Et+ht),F.connect(y),y.connect(g),g.connect(v.destination),F.start(Et),[783.99,1046.5,1318.51,1567.98].forEach((P,K)=>{const $=v.createOscillator(),z=v.createGain();$.type="triangle",$.frequency.value=P,$.connect(z),z.connect(v.destination);const st=Et+K*.08;z.gain.setValueAtTime(5e-4,st),z.gain.linearRampToValueAtTime(.032,st+.02),z.gain.exponentialRampToValueAtTime(4e-4,st+.9),$.start(st),$.stop(st+.95)})}catch{}};function at(v,Et,ht,yt,ot,Tt,F,y){if(y<=.01)return;v.save(),v.globalCompositeOperation="lighter";const g=yt*(.4+.14*(1-F)),P=v.createRadialGradient(Et,ht,4,Et,ht,g);P.addColorStop(0,`rgba(255, 240, 198, ${.28*y})`),P.addColorStop(.45,`rgba(255, 206, 122, ${.12*y})`),P.addColorStop(1,"rgba(255, 190, 90, 0)"),v.fillStyle=P,v.beginPath(),v.ellipse(Et,ht,g,g*(ot/yt)*1.25,0,0,Math.PI*2),v.fill();for(let K=0;K<5;K++){v.strokeStyle=`rgba(255, 224, 154, ${.1*y})`,v.lineWidth=4.6,v.beginPath();for(let $=0;$<=40;$++){const z=(.06+$/40*.92)*(1-F*.9),st=K*(Math.PI*2/5)+z*5.2+Tt*(1.15-z*.4),it=Et+Math.cos(st)*yt*z,rt=ht+Math.sin(st)*ot*z;$===0?v.moveTo(it,rt):v.lineTo(it,rt)}v.stroke()}for(let K=0;K<I.length;K++){const $=I[K],z=$.r*(1-F*.92),st=(1-z)*.8+z*5.2,it=$.arm*(Math.PI*2/5)+st+$.angleOffset+Tt*(1.15-z*.4),rt=Et+Math.cos(it)*yt*z,Gt=ht+Math.sin(it)*ot*z+$.jitterY*(1-F),lt=.52+.48*Math.sin(Tt*5.2+$.phase),ct=y*lt*(.28+.72*(1-z*.38));ct<=.02||(v.globalAlpha=ct,v.fillStyle=$.color,v.beginPath(),v.arc(rt,Gt,$.size*(.72+.38*(1-z)),0,Math.PI*2),v.fill())}v.restore()}function ft(v,Et,ht,yt,ot,Tt,F,y,g=1){if(Tt<=.005)return;if(v.save(),v.globalCompositeOperation="lighter",g>.01&&Tt>.06){const z=hn(.06,.35,Tt)*g;for(let st=0;st<3;st++){const it=ol($p,st/2),rt=ot*(.58+st*.32),Gt=rt*.22;v.strokeStyle=al(it,z*(.58-st*.14)),v.lineWidth=Math.max(1.2,(2.6-st*.5)*(yt/260)),v.beginPath(),v.ellipse(Et,ht+1,rt,Gt,0,0,Math.PI*2),v.stroke()}}const P=v.createRadialGradient(Et,ht-yt*.28,4,Et,ht-yt*.28,ot*1.15);P.addColorStop(0,`rgba(26, 224, 184, ${(.18*Tt).toFixed(3)})`),P.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=P,v.beginPath(),v.arc(Et,ht-yt*.28,ot*1.15,0,Math.PI*2),v.fill();const K=v.createRadialGradient(Et,ht-yt*.84,4,Et,ht-yt*.84,ot*.9);K.addColorStop(0,`rgba(218, 96, 255, ${(.22*Tt).toFixed(3)})`),K.addColorStop(1,"rgba(0,0,0,0)"),v.fillStyle=K,v.beginPath(),v.arc(Et,ht-yt*.84,ot*.9,0,Math.PI*2),v.fill();const $=xn(yt/280,.55,1.15);for(let z=0;z<b.length;z++){const st=b[z];if(st.hNorm>Tt)continue;const it=hn(0,.12,Tt-st.hNorm),rt=st.angle+F*.24,Gt=Et+Math.cos(rt)*ot*st.radiusNorm,lt=.72+.28*Math.sin(rt),ct=ht-st.hNorm*yt,xt=.58+.42*Math.sin(F*3.8+st.phase),Ot=(st.isTrunk?.92:st.isGarland?.95:.88)*xt*it*lt;Ot<.03||(st.isStar&&xt>.74?ll(v,Gt,ct,(4.8+st.size*1.5)*$,.95*$,Ot*.95,al(st.color,1)):(v.globalAlpha=Ot,v.fillStyle=al(st.color,1),v.beginPath(),v.arc(Gt,ct,st.size*$*lt,0,Math.PI*2),v.fill()))}if(y>.01){const z=ht-yt-yt*.1,st=yt*.072,it=v.createRadialGradient(Et,z,2,Et,z,st*3.2);it.addColorStop(0,`rgba(255, 224, 242, ${(.9*y).toFixed(3)})`),it.addColorStop(.28,`rgba(255, 86, 174, ${(.62*y).toFixed(3)})`),it.addColorStop(.65,`rgba(224, 58, 168, ${(.22*y).toFixed(3)})`),it.addColorStop(1,"rgba(200, 40, 150, 0)"),v.globalAlpha=1,v.fillStyle=it,v.beginPath(),v.arc(Et,z,st*3.2,0,Math.PI*2),v.fill();const rt=1+Math.sin(F*3.1)*.05;for(let Gt=0;Gt<L.length;Gt++){const lt=L[Gt],ct=.68+.32*Math.sin(F*4.5+lt.phase);v.globalAlpha=y*ct,v.fillStyle=lt.hot?"#ffeef7":"#ff64b4",v.beginPath(),v.arc(Et+lt.dx*st*rt,z+lt.dy*st*rt,lt.size*$*.9,0,Math.PI*2),v.fill()}}v.restore()}function Mt(v,Et,ht,yt,ot,Tt,F){if(ht<=0||F<=.01)return;const y=38;v.save(),v.globalCompositeOperation="lighter",v.lineCap="round";for(let K=0;K<y;K++){const $=K/y,z=(K+1)/y,st=ht-$*yt,it=ht-z*yt;if(st<0||it<0)break;const rt=Et(st),Gt=Et(it),lt=Math.pow(1-$,1.85)*F;v.strokeStyle=`rgba(${Tt}, ${lt})`,v.lineWidth=Math.max(.8,(1-$)*6.5),v.beginPath(),v.moveTo(rt.x,rt.y),v.lineTo(Gt.x,Gt.y),v.stroke()}const g=Et(ht),P=v.createRadialGradient(g.x,g.y,1,g.x,g.y,26);P.addColorStop(0,`rgba(255, 255, 250, ${.98*F})`),P.addColorStop(.28,`rgba(${Tt}, ${.72*F})`),P.addColorStop(1,`rgba(${Tt}, 0)`),v.fillStyle=P,v.beginPath(),v.arc(g.x,g.y,26,0,Math.PI*2),v.fill(),ll(v,g.x,g.y,16,2.8,F*.9,ot),v.restore()}function Lt(v,Et,ht,yt,ot,Tt=0){if(ot<=.01)return;const F=Math.hypot(_,x)*.65;v.save(),v.globalCompositeOperation="lighter",v.lineCap="round";for(let y=0;y<W.length;y++){const g=W[y],P=(g.dist+yt*g.speed*1.35)%1,K=Tt+P*F,$=Math.max(Tt,K-g.len*F*(.45+yt*.8));if(K<=$+1)continue;const z=Math.cos(g.angle),st=Math.sin(g.angle),it=v.createLinearGradient(Et+z*$,ht+st*$,Et+z*K,ht+st*K);it.addColorStop(0,`rgba(${g.colorRGB}, 0)`),it.addColorStop(1,`rgba(${g.colorRGB}, ${g.alpha*ot})`),v.strokeStyle=it,v.lineWidth=1.65,v.beginPath(),v.moveTo(Et+z*$,ht+st*$),v.lineTo(Et+z*K,ht+st*K),v.stroke()}v.restore()}function ee(v,Et,ht,yt,ot,Tt,F,y){const g=xn(ot*1.15,0,1.25);C.update({time:ht,camPos:F,camTarget:y,aurora:yt,treeGlow:g}),!Dt&&!n.getContext().isContextLost()&&(n.setRenderTarget(null),n.autoClear=!0,n.render(C.scene,C.camera));const P=C.projectPoint([0,0,-10],_,x);p=P.y;const $=x*.42*xn(P.scale,.72,2.2),z=Math.min(_*.22*xn(P.scale,.72,2.2),$*.56);if(ot>.005){ft(v,P.x,P.y,$,z,ot,ht,Tt,0),v.save(),v.globalCompositeOperation="lighter";const st=hn(.06,.35,ot);for(let it=0;it<3;it++){const rt=ol($p,it/2),Gt=z*(.58+it*.32),lt=Gt*.2;v.strokeStyle=al(rt,st*(.54-it*.14)),v.lineWidth=Math.max(1.2,2.4-it*.45),v.beginPath(),v.ellipse(P.x,P.y+1,Gt,lt,0,0,Math.PI*2),v.stroke()}v.restore()}return{treeX:P.x,treeY:P.y,treeH:$,treeHalfW:z}}let et="cover",_t=0,gt=0,pt=performance.now(),At=!1,Dt=!1,Ht=!1,Ae=0;const Se=()=>{et==="done"||Ht||(et="done",cancelAnimationFrame(Ae),window.removeEventListener("resize",O),C.dispose(),l.style.opacity="0",l.style.pointerEvents="none",setTimeout(()=>{l.parentNode&&l.remove()},520),o())};d.onclick=()=>{et==="cover"&&(et="playing",_t=performance.now(),f.style.opacity="0",f.style.transform="scale(0.96)",f.style.pointerEvents="none",nt(),r&&r())},h.onclick=()=>{Dt||(Dt=!0,s&&s()),Se()};const Jt=v=>{if(Ht||et==="done")return;Ae=requestAnimationFrame(Jt);const Et=Math.min(.05,(v-pt)/1e3);pt=v,gt+=Et,u.save(),u.setTransform(m,0,0,m,0,0),u.clearRect(0,0,_,x);const ht=x*.725,yt=Math.min(_*.44,460),ot=Math.min(x*.145,118),Tt=Pt=>{u.save();for(let E=0;E<D.length;E++){const Z=D[E];Z.y=(Z.y+Z.vy*Et)%1,Z.x=(Z.x+(Z.vx+Math.sin(gt*1.4+Z.phase)*.008)*Et+1)%1,u.globalAlpha=Z.alpha*Pt,u.fillStyle="#edf5ff",u.beginPath(),u.arc(Z.x*_,Z.y*x,Z.r,0,Math.PI*2),u.fill()}u.restore()};if(et==="cover"){const Pt=Math.sin(gt*.28)*.85;ee(u,Et,gt,.85,0,0,[Pt*2.2,3.8+Math.sin(gt*.22)*.35,22],[0,3.8,-32]),at(u,_*.5,ht,yt,ot,gt*.24,0,.94);const E=Math.sin(gt*1.8)*6;jp(u,_*.5,x*.245+E,Math.min(_,x)*.068,gt*.22,.96),Tt(.72),u.restore();return}const F=(v-_t)/1e3;if(F<5.65){const Pt=pu(xn(F/4.65,0,1)),E=F>4.65?mu((F-4.65)/1):0,Z=Math.sin(gt*.34)*1.15*(1-E),k=$n(3.8,3.1,Pt)+E*1.6,Q=$n(22,12.5,Pt)-E*8.5,ut=[0,$n(3.8,4.2,Pt)+E*1.2,-32],mt=F>=1.35?hn(2,4.22,F):0,It=F>=4.08?hn(4.08,4.42,F)*(1-E*.35):0,se=.85+(F>2.4?hn(2.4,4.35,F)*.75:0),Kt=ee(u,Et,gt,se,mt,It,[Z,k,Q],ut),zt=Kt.treeX,_e=Kt.treeY,Ce=Kt.treeH,Je=Kt.treeHalfW;if(u.save(),F<1.55){const gn=mu(hn(0,.58,F)),Qe=pu(hn(0,.58,F)),si=1-hn(.55,.95,F);if(si>.01&&at(u,_*.5,ht,yt,ot,gt*.24+Qe*1.8,Qe,si),F<.6){const Re=$n(x*.245,ht,gn),rn=Math.min(_,x)*.068*$n(1,.22,gn);jp(u,_*.5,Re,rn,gt*.35+gn*2.1,1-gn*.35);const je=u.createLinearGradient(_*.5,Re-90,_*.5,Re);je.addColorStop(0,"rgba(255,255,255,0)"),je.addColorStop(1,"rgba(220,238,255,0.58)"),u.strokeStyle=je,u.lineWidth=2,u.beginPath(),u.moveTo(_*.5,Math.max(0,Re-90)),u.lineTo(_*.5,Re),u.stroke()}else{At||(At=!0,X());const Re=F-.58,rn=Math.max(0,1-Re/.45);if(rn>.01){u.save(),u.globalCompositeOperation="lighter";const ge=u.createRadialGradient(_*.5,ht,2,_*.5,ht,_*.24);ge.addColorStop(0,`rgba(255, 252, 232, ${.95*rn})`),ge.addColorStop(.28,`rgba(255, 214, 128, ${.55*rn})`),ge.addColorStop(1,"rgba(255, 196, 86, 0)"),u.fillStyle=ge,u.beginPath(),u.ellipse(_*.5,ht,_*.26,x*.085,0,0,Math.PI*2),u.fill(),u.restore()}u.save(),u.globalCompositeOperation="lighter";for(let ge=0;ge<3;ge++){const ze=Re-ge*.14;if(ze<=0||ze>.96)continue;const Ue=ze/.96,dn=$n(18,Math.min(_*.46,480),Tv(Ue)),Fn=dn*.23,jn=(1-Ue)*(.9-ge*.18);u.strokeStyle=`rgba(255, 214, 130, ${jn*.36})`,u.lineWidth=$n(11,3,Ue),u.beginPath(),u.ellipse(_*.5,ht,dn,Fn,0,0,Math.PI*2),u.stroke(),u.strokeStyle=`rgba(255, 246, 212, ${jn*.92})`,u.lineWidth=$n(3.4,.9,Ue),u.beginPath(),u.ellipse(_*.5,ht,dn,Fn,0,0,Math.PI*2),u.stroke()}u.restore(),u.save(),u.globalCompositeOperation="lighter";const je=390;for(let ge=0;ge<V.length;ge++){const ze=V[ge];if(Re>ze.life)continue;const Ue=_*.5+ze.vx*Re,dn=ht+ze.vy*Re+.5*je*Re*Re,Fn=Math.max(0,Re-.048),jn=_*.5+ze.vx*Fn,Gn=ht+ze.vy*Fn+.5*je*Fn*Fn,Vi=Math.pow(1-Re/ze.life,1.25);u.strokeStyle=`${ze.color}${(Vi*.92).toFixed(3)})`,u.lineWidth=ze.size,u.beginPath(),u.moveTo(jn,Gn),u.lineTo(Ue,dn),u.stroke()}u.restore()}}if(F>=1.35&&F<4.82){const gn=1-hn(4.36,4.78,F),Qe=(Re,rn)=>{if(Re<.24){const Ue=Re/.24,dn=_*.5+rn*26,Fn=ht-10,jn=_*.5+rn*Math.min(_*.28,280),Gn=p-x*.08,Vi=_*.5+rn*Je*.95,Br=_e-10,oi=1-Ue;return{x:oi*oi*dn+2*oi*Ue*jn+Ue*Ue*Vi,y:oi*oi*Fn+2*oi*Ue*Gn+Ue*Ue*Br}}const je=xn((Re-.24)/.76,0,1),ge=je*Math.PI*5.2+(rn<0?0:Math.PI),ze=Je*(1-je)*1.1;return{x:_*.5+Math.cos(ge)*ze,y:_e-je*Ce}},si=xn((F-1.35)/2.88,0,1);Mt(u,Re=>Qe(Re,-1),si,.22,"#e2fff8","42, 224, 184",gn),Mt(u,Re=>Qe(Re,1),si,.22,"#ffeef7","255, 112, 198",gn)}if(F>4.12&&F<4.72){const gn=(F-4.12)/.6,Qe=Math.sin(gn*Math.PI);ll(u,zt,_e-Ce-Ce*.1,48+Qe*42,6+Qe*5,Qe*.92,"#ffe2f2")}Tt(.65*(1-E*.7)),u.restore(),F>4.65&&Lt(u,_*.5,x*.44,E,Math.sin(E*Math.PI)*.95),u.restore();return}F>=8.15&&!Dt&&(Dt=!0,s&&s());const y=hn(5.65,6.02,F),g=F>8.15?xn((F-8.15)/1.25,0,1):0,P=mu(g),K=pu(hn(7.35,8.15,F)),$=_<640?_*.5:_*.54,z=$n($,_*.5,K),st=x*.495,it=Math.min(_,x)*.23,rt=it*(1+P*3.9),Gt=Math.sin(gt*1.1)*4*(1-K)*(1-P);if(u.save(),u.globalAlpha=y,P>.01){const Pt=1+P*.36;u.translate(z,st),u.scale(Pt,Pt),u.translate(-z,-st)}u.drawImage(w,0,0,_,x);const lt=Math.sin(gt*.85)*.012;if(u.save(),u.translate(0,x*.14),u.rotate(lt),u.translate(0,-x*.14),u.drawImage(T,0,0,_,x),u.restore(),u.restore(),F<6.12){const Pt=1-hn(5.65,6.12,F);Lt(u,z,st,(F-5.65)/.47,Pt*.72,it*.9)}const ct=z+Gt,xt=st,Ot=y*(1-hn(8.15,8.6,F));if(Ot>.01){u.save(),u.globalAlpha=Ot,u.strokeStyle="rgba(218, 230, 246, 0.75)",u.lineWidth=1.6,u.beginPath(),u.moveTo(ct,0),u.lineTo(ct,xt-it-22),u.stroke(),u.strokeStyle="#e8c474",u.lineWidth=2.6,u.beginPath(),u.arc(ct,xt-it-18,8.5,0,Math.PI*2),u.stroke();const Pt=it*.25,E=it*.14,Z=u.createLinearGradient(ct-Pt*.5,0,ct+Pt*.5,0);Z.addColorStop(0,"#785a26"),Z.addColorStop(.28,"#f0d08a"),Z.addColorStop(.58,"#fff2c2"),Z.addColorStop(.85,"#c89b49"),Z.addColorStop(1,"#5e4419"),u.fillStyle=Z,u.beginPath(),u.roundRect(ct-Pt*.5,xt-it-E*.65,Pt,E,4),u.fill(),u.strokeStyle="rgba(255, 240, 192, 0.5)",u.lineWidth=1;for(let k=-2;k<=2;k++)u.beginPath(),u.moveTo(ct+k*(Pt*.16),xt-it-E*.62),u.lineTo(ct+k*(Pt*.16),xt-it+E*.32),u.stroke();u.restore()}const wt=y*(1-hn(8.15,8.68,F));if(wt>.01){u.save(),u.globalAlpha=wt,u.beginPath(),u.arc(ct,xt,rt,0,Math.PI*2),u.clip();const Pt=xt+rt*.18;!Dt&&!n.getContext().isContextLost()&&(C.update({time:gt,camPos:[Math.sin(gt*.36)*.9,3.6,20.5],camTarget:[0,3.4,-32],aurora:1.15,treeGlow:1}),n.setRenderTarget(null),n.autoClear=!0,n.render(C.scene,C.camera)),u.save(),u.globalCompositeOperation="destination-out",u.beginPath(),u.arc(ct,xt,rt*.99,0,Math.PI*2),u.fill(),u.restore();const E=u.createLinearGradient(0,Pt,0,xt+rt);E.addColorStop(0,"rgba(18, 42, 78, 0.14)"),E.addColorStop(1,"rgba(3, 8, 22, 0.52)"),u.fillStyle=E,u.fillRect(ct-rt,Pt,rt*2,rt);const Z=rt*.84,k=Z*.55;ft(u,ct,Pt+rt*.04,Z,k,1,gt,.98,1),u.save(),u.translate(ct,Pt+rt*.06),u.scale(1,-.45),u.globalAlpha=.28,ft(u,0,0,Z,k,1,gt,.85,0),u.restore();const Q=u.createRadialGradient(ct-rt*.25,xt-rt*.25,rt*.1,ct,xt,rt);Q.addColorStop(0,"rgba(255, 255, 255, 0.06)"),Q.addColorStop(.68,"rgba(8, 22, 48, 0.16)"),Q.addColorStop(.92,"rgba(255, 212, 134, 0.22)"),Q.addColorStop(1,"rgba(255, 232, 178, 0.56)"),u.fillStyle=Q,u.fillRect(ct-rt,xt-rt,rt*2,rt*2),u.strokeStyle="rgba(235, 246, 255, 0.54)",u.lineWidth=Math.max(2,rt*.022),u.lineCap="round",u.beginPath(),u.arc(ct,xt,rt*.87,Math.PI*1.12,Math.PI*1.42),u.stroke(),u.restore()}if(P>.005){u.save(),u.globalCompositeOperation="destination-out";const Pt=rt*.99,E=u.createRadialGradient(ct,xt,Math.max(1,Pt*.72),ct,xt,Pt);E.addColorStop(0,"rgba(0,0,0,1)"),E.addColorStop(.88,"rgba(0,0,0,0.96)"),E.addColorStop(1,"rgba(0,0,0,0)"),u.fillStyle=E,u.beginPath(),u.arc(ct,xt,Pt,0,Math.PI*2),u.fill(),u.restore(),Lt(u,ct,xt,P,Math.sin(g*Math.PI)*.92,rt*.88)}const re=F>7.7&&F<8.3?Math.sin(xn((F-7.7)/.6,0,1)*Math.PI):0,ie=y*(1-hn(9.05,9.52,F));if(ie>.01){u.save(),u.globalAlpha=ie;const Pt=u.createLinearGradient(ct-rt,xt-rt,ct+rt,xt+rt);Pt.addColorStop(0,"rgba(186, 222, 255, 0.85)"),Pt.addColorStop(.35,"rgba(255, 240, 198, 0.92)"),Pt.addColorStop(.75,"rgba(232, 184, 92, 0.96)"),Pt.addColorStop(1,"rgba(255, 168, 224, 0.88)"),u.strokeStyle=Pt,u.lineWidth=Math.max(2.2,3.2+re*5+P*4),u.shadowColor=re>.1||P>.1?"rgba(255, 214, 122, 0.95)":"rgba(255, 206, 118, 0.65)",u.shadowBlur=14+re*26+P*18,u.beginPath(),u.arc(ct,xt,rt,0,Math.PI*2),u.stroke(),u.restore()}if(F>=6.4&&F<=8.05){const Pt=(F-6.4)/1.55,E=k=>{const Q=xn(k,0,1);if(Q<.52){const Je=Q/.52,gn=ct+it*.04,Qe=xt-it*.14,si=ct-it*1.15,Re=xt+it*.65,rn=ct-it*2.15,je=xt+it*.25,ge=1-Je;return{x:ge*ge*gn+2*ge*Je*si+Je*Je*rn,y:ge*ge*Qe+2*ge*Je*Re+Je*Je*je}}const ut=(Q-.52)/.48,mt=ct-it*2.15,It=xt+it*.25,se=ct-it*2.25,Kt=xt-it*.55,zt=ct-it*.99,_e=xt-it*.05,Ce=1-ut;return{x:Ce*Ce*mt+2*Ce*ut*se+ut*ut*zt,y:Ce*Ce*It+2*Ce*ut*Kt+ut*ut*_e}},Z=hn(6.4,6.56,F)*(1-hn(7.86,8.05,F));Mt(u,E,Math.min(1,Pt),.28,"#fff7dc","255, 214, 128",Z)}if(re>.05&&ll(u,ct-it*.99,xt-it*.05,36+re*34,5+re*4,re,"#fff6d8"),F>=9.05&&(l.style.opacity=String(xn(1-(F-9.05)/.5,0,1))),F>=9.55){Se();return}u.restore()};return Ae=requestAnimationFrame(Jt),{destroy:()=>{Ht=!0,et="done",cancelAnimationFrame(Ae),window.removeEventListener("resize",O),C.dispose(),G&&(G.close().catch(()=>{}),G=null),l.parentNode&&l.remove()},skip:()=>{Dt||(Dt=!0,s&&s()),Se()}}}(function(){const e={classic:{name:"经典青绿粉心",leaf:[[0,[.14,.92,.22]],[.26,[.05,.92,.4]],[.46,[.1,.86,.74]],[.66,[.3,.62,1]],[.84,[.74,.36,1]],[1,[1,.42,.78]]],heart:[1,.3,.62],bgGlow:[.42,.12,.32]},aurora:{name:"极光冰蓝星河",leaf:[[0,[.06,.55,.95]],[.32,[.15,.88,.96]],[.62,[.55,.72,1]],[.85,[.78,.55,1]],[1,[.95,.92,1]]],heart:[.45,.82,1],bgGlow:[.14,.28,.52]},champagne:{name:"暖冬香槟金红",leaf:[[0,[.08,.65,.28]],[.32,[.18,.78,.36]],[.64,[.98,.76,.3]],[.86,[.96,.34,.32]],[1,[1,.86,.54]]],heart:[1,.72,.26],bgGlow:[.48,.24,.12]}},t=[[0,[.95,.42,.16]],[.45,[1,.74,.28]],[.75,[1,.55,.55]],[1,[.92,.42,.92]]],n=[[0,[.6,.78,1]],[.55,[.78,.88,1]],[1,[1,.8,.94]]],i=Array.from({length:13},(D,W)=>(window.__CB_GET_PHOTO__?window.__CB_GET_PHOTO__(W):`./assets/christmas_photos/${String(W+1).padStart(2,"0")}.jpg`)),r=[[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[659.25,.5],[659.25,1],[659.25,.5],[783.99,.5],[523.25,.75],[587.33,.25],[659.25,1.8],[698.46,.5],[698.46,.5],[698.46,.75],[698.46,.25],[698.46,.5],[659.25,.5],[659.25,.5],[659.25,.5],[659.25,.5],[587.33,.5],[587.33,.5],[659.25,.5],[587.33,1],[783.99,1.2]];function s(D,W,G){return Math.max(W,Math.min(G,D))}function o(D,W,G){const Y=s((G-D)/Math.max(1e-9,W-D),0,1);return Y*Y*(3-2*Y)}function a(D,W){const G=s(W,0,1);for(let Y=0;Y<D.length-1;Y++){const[nt,X]=D[Y],[at,ft]=D[Y+1];if(G>=nt&&G<=at){const Mt=(G-nt)/Math.max(1e-9,at-nt);return[X[0]*(1-Mt)+ft[0]*Mt,X[1]*(1-Mt)+ft[1]*Mt,X[2]*(1-Mt)+ft[2]*Mt]}}return D[D.length-1][1]}function l(D=0,W=1){let G=0,Y=0;for(;G===0;)G=Math.random();for(;Y===0;)Y=Math.random();return D+W*Math.sqrt(-2*Math.log(G))*Math.cos(2*Math.PI*Y)}const c=`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy, 0.9999, 1.0);
    }
  `,h=`
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec3 u_glow;
    varying vec2 vUv;
    void main() {
      vec2 p = (vUv - 0.5) * vec2(u_res.x / max(1.0, u_res.y), 1.0);
      float d = length(p);
      vec3 c = mix(vec3(0.012, 0.018, 0.058), vec3(0.002, 0.003, 0.012), smoothstep(0.05, 1.05, d));
      vec2 n1 = p - vec2(-0.32, 0.25);
      c += vec3(0.10, 0.06, 0.34) * exp(-dot(n1, n1) * 5.8) * 0.26;
      vec2 n2 = p - vec2(0.35, 0.10);
      c += vec3(0.02, 0.11, 0.32) * exp(-dot(n2, n2) * 8.5) * 0.22;
      vec2 n3 = p - vec2(0.0, 0.34);
      c += u_glow * exp(-dot(n3, n3) * 20.0) * (0.36 + 0.06 * sin(u_time * 1.4));
      float h = smoothstep(-0.15, -0.42, p.y);
      c += vec3(0.03, 0.06, 0.16) * h * 0.34;
      gl_FragColor = vec4(c, 1.0);
    }
  `,f=`
    uniform float u_time;
    uniform float u_px;
    uniform float u_form;
    uniform float u_gain;
    uniform float u_burst;
    attribute vec3 a_pos0;
    attribute vec3 a_color;
    attribute float a_size;
    attribute float a_phase;
    varying vec3 v_col;
    void main() {
      float f = clamp((u_form - a_phase * 0.30) / 0.70, 0.0, 1.0);
      f = f * f * (3.0 - 2.0 * f);
      vec3 p = mix(a_pos0, position, f);
      float sw = 0.012 * f;
      p.x += sw * sin(u_time * 0.9 + a_phase * 6.2831853);
      p.z += sw * cos(u_time * 0.8 + a_phase * 6.2831853);
      p.y += 0.008 * f * sin(u_time * 0.6 + a_phase * 12.0);
      p *= (1.0 + u_burst * 0.16);
      vec4 vp = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * vp;
      float att = 3.25 / max(0.7, -vp.z);
      gl_PointSize = clamp(a_size * u_px * att, 1.2, 26.0);
      float tw = 0.80 + 0.28 * sin(u_time * 2.3 + a_phase * 6.2831853);
      float depth = clamp((-vp.z - 3.0) / 5.5, 0.0, 1.0);
      vec3 haze = mix(vec3(1.0), vec3(0.66, 0.70, 0.95), depth * 0.40);
      float fade = (1.0 - 0.48 * depth) * clamp(1.20 - 0.08 * max(0.0, -vp.z - 5.0), 0.45, 1.20);
      v_col = a_color * haze * (u_gain * tw * fade * (0.32 + 0.68 * f) * (1.0 + u_burst * 0.65));
    }
  `,d=`
    varying vec3 v_col;
    void main() {
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float a = exp(-r2 * 6.5) + 0.30 * exp(-r2 * 1.6);
      gl_FragColor = vec4(v_col * a, a);
    }
  `,u=`
    uniform float u_time;
    uniform float u_px;
    uniform float u_form;
    uniform float u_gain;
    attribute vec3 a_pos0;
    attribute vec3 a_color;
    attribute float a_size;
    attribute float a_phase;
    varying vec3 v_col;
    void main() {
      float f = clamp((u_form - a_phase * 0.30) / 0.70, 0.0, 1.0);
      f = f * f * (3.0 - 2.0 * f);
      vec3 p = mix(a_pos0, position, f);
      p.x += 0.010 * f * sin(u_time * 0.9 + a_phase * 6.2831853);
      p.z += 0.010 * f * cos(u_time * 0.8 + a_phase * 6.2831853);
      p.y += 0.008 * f * sin(u_time * 0.6 + a_phase * 12.0);
      vec4 vp = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * vp;
      float pulse = pow(0.5 + 0.5 * sin(u_time * (1.45 + 2.10 * a_phase) + a_phase * 37.0), 5.0);
      float tw = 0.28 + 1.55 * pulse;
      float att = 16.0 / max(2.0, -vp.z);
      gl_PointSize = clamp(a_size * u_px * att * (0.72 + 0.55 * pulse), 2.0, 34.0);
      v_col = a_color * u_gain * tw * (0.20 + 0.80 * f);
    }
  `,_=`
    varying vec3 v_col;
    void main() {
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float ax = abs(q.x), ay = abs(q.y);
      float sx = exp(-ax * ax * 90.0) * exp(-ay * ay * 1.6);
      float sy = exp(-ay * ay * 90.0) * exp(-ax * ax * 1.6);
      float u1 = (q.x + q.y) * 0.7071, v1 = (q.x - q.y) * 0.7071;
      float d1 = exp(-u1 * u1 * 190.0) * exp(-v1 * v1 * 3.4);
      float d2 = exp(-v1 * v1 * 190.0) * exp(-u1 * u1 * 3.4);
      float core = 0.80 * exp(-r2 * 30.0) + 0.22 * exp(-r2 * 5.0);
      float a = (sx + sy) * 0.65 + (d1 + d2) * 0.14 + core;
      gl_FragColor = vec4(v_col * a, a);
    }
  `,x=`
    uniform float u_time;
    uniform float u_px;
    uniform float u_ground;
    uniform float u_speed_mul;
    attribute vec2 a_rand;
    attribute float a_size;
    varying vec3 v_col;
    void main() {
      float speed = mix(0.42, 1.05, a_rand.x) * u_speed_mul;
      float top = position.y;
      float fall = max(0.30, (top - u_ground) / speed);
      float land = 1.80 + 2.60 * a_rand.y;
      float cycle = fall + land;
      float tt = mod(u_time + a_rand.x * 43.7 + a_rand.y * 19.3, cycle);
      float f = clamp(tt / fall, 0.0, 1.0);
      float sw = 0.26 * (0.25 + 0.75 * f);
      float ang = a_rand.x * 6.2831853 + a_rand.y * 7.0 + f * 4.8;
      vec3 p;
      p.x = position.x + cos(ang) * sw;
      p.z = position.z + sin(ang * 1.29 + a_rand.y * 6.2831853) * sw;
      p.y = mix(top, u_ground + 0.010 + 0.075 * a_rand.y * a_rand.y, f);
      float live = tt - fall;
      float a = 1.0 - smoothstep(land * 0.70, land, live);
      float landed = step(0.9999, f);
      float tw = 0.82 + 0.30 * sin(u_time * 3.1 + a_rand.x * 31.0);
      vec4 vp = modelViewMatrix * vec4(p, 1.0);
      gl_Position = projectionMatrix * vp;
      float att = 2.6 / max(1.0, -vp.z);
      gl_PointSize = clamp(a_size * u_px * att * (1.0 + 0.25 * landed), 1.2, 14.0);
      vec3 col = mix(vec3(0.94, 0.97, 1.0), vec3(0.70, 0.83, 1.0), a_rand.y);
      v_col = col * (0.95 * tw * a * (1.0 + 0.40 * landed));
    }
  `,m=`
    varying vec3 v_col;
    void main() {
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float a = exp(-r2 * 5.0) + 0.34 * exp(-r2 * 1.4);
      gl_FragColor = vec4(v_col * a, a);
    }
  `,p=`
    uniform float u_px;
    attribute vec3 a_color;
    attribute float a_size;
    attribute float a_alpha;
    varying vec3 v_col;
    varying float v_alpha;
    void main() {
      vec4 vp = modelViewMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * vp;
      float att = 9.0 / max(1.6, -vp.z);
      gl_PointSize = clamp(a_size * u_px * att, 1.2, 46.0);
      v_col = a_color;
      v_alpha = a_alpha;
    }
  `,C=`
    varying vec3 v_col;
    varying float v_alpha;
    void main() {
      if (v_alpha <= 0.004) discard;
      vec2 q = gl_PointCoord * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float core = exp(-r2 * 24.0);
      float halo = 0.48 * exp(-r2 * 4.5) + 0.14 * exp(-r2 * 1.6);
      vec3 hotCore = mix(v_col, vec3(1.0, 0.98, 0.92), core * 0.85);
      float a = (core * 1.15 + halo) * v_alpha;
      gl_FragColor = vec4(hotCore * a, a);
    }
  `,w=`
    attribute vec3 a_color;
    attribute float a_alpha;
    varying vec3 v_col;
    varying float v_alpha;
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      v_col = a_color;
      v_alpha = a_alpha;
    }
  `,T=`
    varying vec3 v_col;
    varying float v_alpha;
    void main() {
      if (v_alpha <= 0.004) discard;
      gl_FragColor = vec4(v_col * v_alpha, v_alpha);
    }
  `,O=`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,A=`
    uniform vec3 u_color;
    uniform float u_alpha;
    varying vec2 vUv;
    void main() {
      vec2 q = vUv * 2.0 - 1.0;
      float r2 = dot(q, q);
      if (r2 > 1.0) discard;
      float glow = exp(-r2 * 9.0) * 0.9 + exp(-r2 * 2.6) * 0.35;
      float a = glow * u_alpha;
      gl_FragColor = vec4(mix(u_color, vec3(1.0, 0.97, 0.9), exp(-r2 * 14.0)) * a, a);
    }
  `;function I(D){const W=document.createElement("canvas");W.width=440,W.height=540;const G=W.getContext("2d",{willReadFrequently:!0}),Y=new rh(W);Y.colorSpace=ui,Y.anisotropy=4;let nt=null,X=!1;const at=()=>{G.clearRect(0,0,440,540),G.fillStyle="#D4D6DC",G.fillRect(0,0,440,540),G.strokeStyle="rgba(255,255,255,0.45)",G.lineWidth=3,G.strokeRect(2,2,436,536);const Mt=24,Lt=24,ee=392,et=430;if(G.fillStyle="#1E2436",G.fillRect(Mt,Lt,ee,et),nt&&nt.naturalWidth>0&&nt.naturalHeight>0){G.save(),G.beginPath(),G.rect(Mt,Lt,ee,et),G.clip();const _t=Math.max(ee/nt.naturalWidth,et/nt.naturalHeight),gt=nt.naturalWidth*_t,pt=nt.naturalHeight*_t,At=Mt+(ee-gt)/2,Dt=Lt+(et-pt)*.22;G.drawImage(nt,At,Dt,gt,pt),G.restore()}Y.needsUpdate=!0};at(),W.addEventListener("contextrestored",at);const ft=new Image;return ft.crossOrigin="anonymous",ft.onload=()=>{nt=ft,at()},ft.onerror=()=>{X||(X=!0,ft.src=`${D}?r=${Date.now()}`)},ft.src=D,{texture:Y,redraw:at,dispose:()=>{W.removeEventListener("contextrestored",at),Y.dispose()}}}function V(D){const W=e[D],G=2.92,Y=1.52,nt=8,X=-.34,at=Math.PI*2,ft=78e3,Mt=5500,Lt=14e3,ee=2e4,et=7500,_t=11e3,gt=4500,pt=[],At=[],Dt=[],Ht=G/nt,Ae=[];let Se=0;for(let E=0;E<nt;E++){const Z=E*Ht*.94,k=Y*Math.pow(Math.max(0,1-Z/G),.92),Q=Math.max(1,k*Ht);Ae.push(Q),Se+=Q}const Jt=[];for(let E=0;E<nt;E++){const Z=Math.max(2400,Math.floor(Ae[E]/Se*ft)),k=E*Ht*.94,Q=k+Ht*1.26,ut=Y*Math.pow(Math.max(.06,1-k/G),.92),mt=ut*.5;for(let It=0;It<Z;It++){const se=Math.pow(Math.random(),.78),Kt=Math.pow(Math.random(),.62),zt=Math.random()*at+E*.55,_e=(mt+(ut-mt)*Math.pow(se,1.2))*Kt,Ce=.2*Math.pow(Kt,2.2)*(.35+.65*se),Je=k+(Q-k)*se-Ce+l(0,.01);let gn=_e*Math.cos(zt)+l(0,.008),Qe=_e*Math.sin(zt)+l(0,.008);const Re=1-.55*o(.9,1,Je/G);gn*=Re,Qe*=Re;const rn=s(Je/G,0,1),je=s(rn+.055*Math.sin(2*zt),0,1);let[ge,ze,Ue]=a(W.leaf,je);const dn=(ge+ze+Ue)/3;ge=s(dn+(ge-dn)*1.55,0,1),ze=s(dn+(ze-dn)*1.55,0,1),Ue=s(dn+(Ue-dn)*1.55,0,1);const Fn=o(.7,1,Kt),jn=o(.78,1,se),Gn=Fn*jn,Vi=(.52+.62*Fn+.26*Math.random())*(.78+.42*(1-rn))*(.68+1.6*Gn);let Br=.95+.95*Math.random()+.5*Fn+.55*Gn;if(Math.random()<.045){const oi=.65+.45*Math.random();ge=1*oi*1.55,ze=.78*oi*1.55,Ue=.34*oi*1.55,Br+=.95}else ge*=Vi,ze*=Vi,Ue*=Vi;pt.push(gn,Je,Qe),At.push(ge,ze,Ue),Dt.push(Br),Kt>.72&&Jt.push(gn,Je,Qe)}}for(let E=0;E<Mt;E++){const Z=X+Math.pow(Math.random(),.85)*(.16-X),k=Math.random()*at,Q=(Z-X)/(.16-X),ut=.098*(1-.42*Q)*(.3+.7*Math.pow(Math.random(),.45)),[mt,It,se]=a(t,Q*.55),Kt=.45+.55*Math.abs(Math.sin(Z*26+k*3)),zt=Math.pow(s((.16-Z)/.055,0,1),.6),_e=(.18+.28*Math.random())*Kt*zt;pt.push(ut*Math.cos(k),Z,ut*Math.sin(k)),At.push(s(mt*.55+.55*.55,0,1)*_e,s(It*.55+.3*.55,0,1)*_e,s(se*.55+.1*.55,0,1)*_e),Dt.push(.95+1.1*Math.random())}for(let E=0;E<Lt;E++){const Z=3.05*Math.sqrt(Math.random()),k=Math.random()*at,Q=X+l(0,.012)+.1*Math.exp(-Math.pow(Z/.9,2)),ut=Math.exp(-Math.pow(Z/1.15,2)),[mt,It,se]=a(n,s(Z/3.2,0,1));let Kt=(.02+.26*ut)*(.45+.75*Math.random());Math.abs(Z-.88)<.03?Kt*=5:Math.abs(Z-1.38)<.032?Kt*=4:Math.abs(Z-1.86)<.036&&(Kt*=2.8),pt.push(Z*Math.cos(k),Q,Z*Math.sin(k)),At.push(mt*Kt,It*Kt,se*Kt),Dt.push(.8+1.2*Math.random())}const v=4.8;for(let E=0;E<ee;E++){const Z=v*Math.sqrt(Math.random()),k=Math.random()*at,Q=X+.004+.018*Math.pow(Math.random(),2)+.075*Math.exp(-Math.pow(Z/1,2))+.01*Math.sin(k*7)*Math.exp(-Math.pow(Z/1.6,2)),ut=s((v-Z)/1.4,0,1),mt=ut*ut*(3-2*ut),[It,se,Kt]=a(n,s(Z/4.2,0,1));let zt=(.07+.28*mt)*(.45+.85*Math.random()),_e=1.6+2.2*Math.random();Math.random()<.06&&(zt*=3.2,_e+=.7),pt.push(Z*Math.cos(k),Q,Z*Math.sin(k)),At.push(It*zt,se*zt,Kt*zt),Dt.push(_e)}const Et=[[.7,.014,1.15,Math.floor(et*.4)],[1.08,.016,.95,Math.floor(et*.35)],[1.44,.018,.7,Math.floor(et*.25)]];for(const[E,Z,k,Q]of Et)for(let ut=0;ut<Q;ut++){const mt=Math.random()*at,It=E+.055*Math.sin(3*mt+1.1)+l(0,Z),se=X+l(0,.006),[Kt,zt,_e]=a(n,s(It/2.3,0,1)),Ce=(.14+.2*Math.random())*k*2.2;pt.push(It*Math.cos(mt),se,It*Math.sin(mt)),At.push(Kt*Ce,zt*Ce,_e*Ce),Dt.push(.9+1.3*Math.random())}const ht=G+.34,yt=.245;let ot=0;for(;ot<_t;){const E=(Math.random()*2-1)*1.35,Z=-1.35+Math.random()*2.5;if(Math.pow(E*E+Z*Z-1,3)-E*E*Z*Z*Z<=0){const Q=Math.pow(Math.random(),.55),ut=E*yt*(.55+.45*Q),mt=Z*yt*(.55+.45*Q)+ht,It=l(0,.052)*(.35+.65*Q),se=Math.hypot(ut,It),Kt=Math.exp(-Math.pow(se/.115,2))*.85,zt=.85+.55*Math.random();pt.push(ut,mt,It),At.push(W.heart[0]*zt+Kt*1,W.heart[1]*zt+Kt*.88,W.heart[2]*zt+Kt*.96),Dt.push(1+1.5*Math.random()+2.2*Kt),ot++}}for(let E=0;E<gt;E++){const Z=3.2*Math.sqrt(Math.random()),k=Math.random()*at,Q=X+Math.pow(Math.random(),.75)*4.3,[ut,mt,It]=a(W.leaf,s(Q/3.6,0,1));pt.push(Z*Math.cos(k),Q,Z*Math.sin(k)),At.push(ut*.18,mt*.18,It*.18),Dt.push(.7+1.2*Math.random())}const Tt=pt.length/3,F=new Float32Array(pt),y=new Float32Array(pt.length),g=new Float32Array(At),P=new Float32Array(Dt),K=new Float32Array(Tt);for(let E=0;E<Tt;E++){K[E]=Math.random();const Z=1.85+.95*Math.random();y[E*3]=F[E*3]*Z+l(0,.35),y[E*3+1]=1.3+(F[E*3+1]-1.3)*Z+l(0,.35),y[E*3+2]=F[E*3+2]*Z+l(0,.35)}const $=new wn;$.setAttribute("position",new me(F,3)),$.setAttribute("a_pos0",new me(y,3)),$.setAttribute("a_color",new me(g,3)),$.setAttribute("a_size",new me(P,1)),$.setAttribute("a_phase",new me(K,1));const z=2400,st=new Float32Array(z*3),it=new Float32Array(z*3),rt=new Float32Array(z*3),Gt=new Float32Array(z),lt=new Float32Array(z),ct=Math.floor(Jt.length/3);for(let E=0;E<z;E++){const Z=Math.floor(Math.random()*ct)*3;let k=Jt[Z];const Q=Jt[Z+1]+.015;let ut=Jt[Z+2];const mt=Math.max(1e-4,Math.hypot(k,ut)),It=.015+.03*Math.random();k+=k/mt*It,ut+=ut/mt*It,st[E*3]=k,st[E*3+1]=Q,st[E*3+2]=ut;const se=1.9+.9*Math.random();it[E*3]=k*se+l(0,.3),it[E*3+1]=1.3+(Q-1.3)*se+l(0,.3),it[E*3+2]=ut*se+l(0,.3);const Kt=Math.random();let zt=[1,.96,.92];Kt<.3?zt=[1,.78,.32]:Kt<.48?zt=[1,.48,.8]:Kt<.64&&(zt=[.38,.88,1]);const _e=Math.random()<.1,Ce=_e?1.85:1;rt[E*3]=zt[0]*Ce,rt[E*3+1]=zt[1]*Ce,rt[E*3+2]=zt[2]*Ce,Gt[E]=(1.1+.9*Math.random())*(_e?1.75:1),lt[E]=Math.random()}const xt=new wn;xt.setAttribute("position",new me(st,3)),xt.setAttribute("a_pos0",new me(it,3)),xt.setAttribute("a_color",new me(rt,3)),xt.setAttribute("a_size",new me(Gt,1)),xt.setAttribute("a_phase",new me(lt,1));const Ot=3400,wt=new Float32Array(Ot*3),re=new Float32Array(Ot*2),ie=new Float32Array(Ot);for(let E=0;E<Ot;E++){const Z=3.8*Math.sqrt(Math.random()),k=Math.random()*at;wt[E*3]=Z*Math.cos(k),wt[E*3+1]=X+4.8*(.3+.7*Math.random()),wt[E*3+2]=Z*Math.sin(k)*.9,re[E*2]=Math.random(),re[E*2+1]=Math.random(),ie[E]=1.1+3.4*Math.pow(Math.random(),2.3)}const Pt=new wn;return Pt.setAttribute("position",new me(wt,3)),Pt.setAttribute("a_rand",new me(re,2)),Pt.setAttribute("a_size",new me(ie,1)),{treeGeo:$,sparkGeo:xt,snowGeo:Pt,totalParticles:Tt+z+Ot,BASE_Y:X}}function b(D,W,G=4/3){const Y=!!(W&&W.length>=21),nt=Y?W:D,X=nt[0],at=(F,y)=>Y?Math.hypot(F.x-y.x,F.y-y.y,F.z-y.z):Math.hypot((F.x-y.x)*G,F.y-y.y),ft=(F,y)=>Math.hypot((F.x-y.x)*G,F.y-y.y),Mt=Math.max(Y?.03:.04,at(X,nt[9])),Lt=Math.max(.04,ft(D[0],D[9])),ee=(F,y,g)=>{const P=at(nt[F],X),K=at(nt[y],X),$=at(nt[g],X);return P>K*1.08&&P>$*1.18},et=(F,y,g)=>{const P=at(nt[F],X),K=at(nt[y],X),$=at(nt[F],nt[9]);return P<K*1.12||$<Mt*.85},_t=ee(8,6,5),gt=ee(12,10,9),pt=ee(16,14,13),At=ee(20,18,17),Dt=et(8,6),Ht=et(12,10),Ae=et(16,14),Se=et(20,18),Jt=(_t?1:0)+(gt?1:0)+(pt?1:0)+(At?1:0),v=(Dt?1:0)+(Ht?1:0)+(Ae?1:0)+(Se?1:0),Et=at(nt[4],nt[17])>at(nt[3],nt[17])*1.08&&at(nt[4],nt[5])>Mt*.42,ht=at(nt[4],nt[8]),yt=ht<Mt*.44&&(gt&&pt||gt&&At||pt&&At),ot=ht<Mt*.36&&at(nt[8],X)>Mt*1.12&&at(nt[8],nt[5])>Mt*.4&&!gt;return yt||ot?"PINCH_ZOOM":_t&&gt&&!pt&&!At&&ht>Mt*.4?"VICTORY_PALETTE":D[4].y<D[5].y-Lt*.22&&D[4].y<D[3].y-Lt*.08&&ft(D[4],D[6])>Lt*.42&&v>=4&&Jt===0?"THUMBS_UP_SNOW":Jt>=4||Jt>=3&&Et?"OPEN_PALM":v>=4&&Jt===0||Jt===0&&v>=3?"CLOSED_FIST":"NEUTRAL"}function S(){if(document.getElementById("cb-xmas-floating-bar"))return;const D=document.createElement("div");D.id="cb-xmas-floating-bar",D.style.cssText="position:fixed;right:16px;bottom:84px;z-index:99990;display:flex;flex-direction:column;gap:8px;align-items:flex-end;",D.innerHTML=`
      <button id="cb-open-xmas-btn" style="background:linear-gradient(135deg,#c83e4d,#1b4332);color:#ffd166;border:2px solid #ffd166;border-radius:999px;padding:10px 16px;font-weight:800;font-size:13px;cursor:pointer;box-shadow:0 8px 24px rgba(193,18,31,0.45);display:flex;align-items:center;gap:6px;transition:transform 0.2s;">
        <span>🎄</span><span>圣诞 3D 手势许愿树</span>
      </button>
    `,document.body.appendChild(D),document.getElementById("cb-open-xmas-btn").onclick=L}function L(){const D=document.getElementById("cb-xmas-consent-modal");D&&D.remove();const W=document.createElement("div");W.id="cb-xmas-consent-modal",W.style.cssText='position:fixed;inset:0;z-index:100000;background:rgba(4,8,20,0.75);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;padding:20px;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans SC",sans-serif;',W.innerHTML=`
      <div style="background:#fff;color:#221617;max-width:390px;width:100%;border-radius:26px;padding:26px;box-shadow:0 24px 60px rgba(0,0,0,0.5);text-align:center;">
        <div style="font-size:38px;margin-bottom:8px;">🎄</div>
        <h3 style="font-size:18px;font-weight:800;color:#c83e4d;margin:0 0 10px 0;">是否同意打开摄像头？</h3>
        <p style="font-size:13px;line-height:1.65;color:#475569;margin:0 0 20px 0;">
          打开前置摄像头后，即可用隔空手势操控 3D 圣诞树与照片环（仅本地实时识别手势，不录制、不上传）。
        </p>
        <div style="display:flex;flex-direction:column;gap:8px;">
          <button id="cb-consent-yes" style="width:100%;padding:12px;border-radius:14px;border:none;background:linear-gradient(90deg,#c83e4d,#e11d48);color:#fff;font-weight:800;font-size:14px;cursor:pointer;">同意打开摄像头</button>
          <button id="cb-consent-no" style="width:100%;padding:10px;border-radius:14px;border:1px solid #e2e8f0;background:#f8fafc;color:#475569;font-weight:700;font-size:12px;cursor:pointer;">暂不开摄像头（鼠标 / 触屏体验）</button>
        </div>
      </div>
    `,document.body.appendChild(W),document.getElementById("cb-consent-yes").onclick=()=>{W.remove(),j(!0)},document.getElementById("cb-consent-no").onclick=()=>{W.remove(),j(!1)}}function j(D){const W=document.getElementById("cb-xmas-stage-modal");W&&W.remove();let G="classic",Y=!1,nt=!1,X=!1,at=null,ft=null,Mt="CLOSED_FIST",Lt=null,ee=!1,et=!1,_t=0,gt=!1,pt=!0,At=null;const Dt=document.createElement("div");Dt.id="cb-xmas-stage-modal",Dt.style.cssText='position:fixed;inset:0;z-index:100000;background:#040610;color:#fff;display:flex;flex-direction:column;overflow:hidden;font-family:-apple-system,BlinkMacSystemFont,"Noto Sans SC",sans-serif;',Dt.innerHTML=`
      <div id="cb-xmas-canvas-mount" style="position:absolute;inset:0;width:100%;height:100%;cursor:grab;"></div>

      <!-- Clean Minimalist Left Greeting -->
      <div id="cb-xmas-greeting" class="cb-xmas-hud" style="opacity:0;pointer-events:none;transition:opacity 0.85s ease;position:absolute;left:40px;top:50%;transform:translateY(-50%);max-width:290px;z-index:5;">
        <div style="font-family:Georgia,'Times New Roman',serif;font-size:40px;font-weight:700;color:rgba(255,255,255,0.96);text-shadow:0 0 28px rgba(244,114,182,0.58);line-height:1.15;">Merry Christmas</div>
        <div style="font-size:18px;color:rgba(252,231,243,0.92);margin-top:10px;font-weight:500;letter-spacing:1.5px;text-shadow:0 2px 12px rgba(0,0,0,0.6);">Merry Christmas ✨</div>
        <div style="font-size:11px;color:rgba(186,230,253,0.72);margin-top:14px;line-height:1.7;">
          ✊ 握拳聚树 · 🖐️ 张开照片环<br/>
          ✌️ 比耶换配色 · 🤏 捏合拉近特写<br/>
          👍 点赞飘雪八音盒 · 👋 挥手放烟花
        </div>
      </div>

      <!-- Top Left HUD -->
      <div id="cb-xmas-hud-tl" class="cb-xmas-hud" style="opacity:0;transition:opacity 0.85s ease;position:absolute;top:16px;left:16px;z-index:10;pointer-events:none;display:flex;flex-direction:column;gap:6px;">
        <div id="cb-xmas-particle-badge" style="display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,0.12);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.18);color:#fbcfe8;font-size:11px;font-weight:800;padding:5px 12px;border-radius:999px;width:fit-content;">
          ✨ HDR 多级泛光粒子树 · 加载中...
        </div>
        <div id="cb-xmas-gesture-title" style="font-size:15px;font-weight:800;color:#fde68a;text-shadow:0 2px 10px rgba(0,0,0,0.7);">
          ✊ 手掌闭合 · 璀璨圣诞树
        </div>
      </div>

      <!-- Top Right Controls -->
      <div id="cb-xmas-hud-tr" class="cb-xmas-hud" style="opacity:0;pointer-events:none;transition:opacity 0.85s ease;position:absolute;top:16px;right:16px;z-index:20;display:flex;gap:8px;flex-wrap:wrap;justify-content:flex-end;">
        <button id="cb-btn-replay-intro" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(10px);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;">🎬 重播开场</button>
        <button id="cb-btn-music" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(10px);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;">🎵 圣诞音乐</button>
        <button id="cb-btn-ring" style="background:rgba(255,255,255,0.12);color:#fff;border:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(10px);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;">🖼️ 照片环 (13)</button>
        <button id="cb-btn-palette" style="background:rgba(255,255,255,0.12);color:#fde68a;border:1px solid rgba(255,255,255,0.2);backdrop-filter:blur(10px);border-radius:12px;padding:7px 12px;font-size:12px;font-weight:700;cursor:pointer;">🎨 经典青绿粉心</button>
        <button id="cb-xmas-save-close" style="background:linear-gradient(90deg,#ffd166,#f4a261);color:#590d22;border:none;border-radius:12px;padding:7px 14px;font-size:12px;font-weight:800;cursor:pointer;">✨ 返回基地</button>
      </div>

      <!-- Camera PiP Preview (Gesture Tracking Only, Clean Video Feed; stays opacity:0 during intro so browser keeps decoding!) -->
      <div id="cb-xmas-pip-box" style="display:block;opacity:0;pointer-events:none;transition:opacity 0.35s ease;position:absolute;top:64px;right:16px;width:176px;height:136px;border:2px solid rgba(244,114,182,0.85);border-radius:16px;background:rgba(15,23,42,0.92);overflow:hidden;box-shadow:0 8px 24px rgba(0,0,0,0.6);z-index:15;">
        <video id="cb-xmas-pip-video" autoplay playsinline muted style="width:100%;height:100%;object-fit:cover;transform:scaleX(-1);"></video>
        <div id="cb-xmas-pip-status" style="position:absolute;top:0;left:0;right:0;background:rgba(0,0,0,0.62);padding:3px 7px;font-size:10px;font-weight:700;color:#fde68a;">
          ⏳ 正在加载本地手势模型...
        </div>
        <div id="cb-xmas-pip-gesture-tag" style="position:absolute;bottom:0;left:0;right:0;background:rgba(0,0,0,0.74);color:#fbcfe8;font-size:10px;font-weight:800;text-align:center;padding:4px 2px;">
          👀 请将手掌放入框内
        </div>
      </div>

      <!-- Bottom Glass Gesture Controls -->
      <div id="cb-xmas-hud-bottom" class="cb-xmas-hud" style="opacity:0;pointer-events:none;transition:opacity 0.85s ease;position:absolute;bottom:18px;left:16px;right:16px;z-index:20;display:flex;flex-wrap:wrap;justify-content:center;gap:7px;">
        <button id="cb-act-tree" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;">✊ 汇聚圣诞树</button>
        <button id="cb-act-nebula" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;">🖐️ 星尘照片环</button>
        <button id="cb-act-victory" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;">✌️ 比耶换色</button>
        <button id="cb-act-pinch" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;">🤏 捏合特写</button>
        <button id="cb-act-thumbs" style="background:rgba(255,255,255,0.16);color:#fff;border:1px solid rgba(255,255,255,0.22);backdrop-filter:blur(10px);border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;">👍 漫天大雪</button>
        <button id="cb-act-fw" style="background:linear-gradient(90deg,#ec4899,#f59e0b);color:#fff;border:none;border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(236,72,153,0.4);">👋 绽放烟花</button>
        <button id="cb-act-cam" style="background:linear-gradient(90deg,#10b981,#059669);color:#fff;border:none;border-radius:13px;padding:8px 13px;font-size:12px;font-weight:800;cursor:pointer;">${D?"📷 关闭摄像头":"📷 开启手势"}</button>
      </div>
    `,document.body.appendChild(Dt);const Ht=document.body.style.overflow;document.body.style.overflow="hidden";const Ae=document.getElementById("cb-xmas-greeting"),Se=()=>{const B=window.innerWidth<768,H=window.innerWidth<920;Ae&&(Ae.style.display=B?"none":"block");const dt=document.getElementById("cb-xmas-hud-tl"),bt=document.getElementById("cb-xmas-hud-tr");bt&&(bt.style.left=B?"10px":"auto",bt.style.right=B?"10px":"16px",bt.style.top=B?"10px":"16px",bt.style.gap=B?"5px":"8px",bt.style.justifyContent=B?"center":"flex-end",Array.from(bt.querySelectorAll("button")).forEach(St=>{St.style.padding=B?"5px 8px":"7px 12px",St.style.fontSize=B?"11px":"12px"})),dt&&(dt.style.top=B?"82px":"16px",dt.style.left=B?"12px":"16px",dt.style.right=B?"12px":"auto",dt.style.alignItems=B?"center":"flex-start",dt.style.textAlign=B?"center":"left");const R=document.getElementById("cb-xmas-pip-box");R&&(R.style.top=B?"148px":H?"112px":"64px")};Se();const Jt=B=>{const H=document.getElementById("cb-xmas-pip-box"),dt=document.getElementById("cb-xmas-pip-video");H&&(H.style.display="block",H.style.opacity=B?"1":"0",H.style.pointerEvents=B?"auto":"none"),B&&dt&&Lt&&dt.paused&&dt.play().catch(()=>{})},v=document.getElementById("cb-xmas-canvas-mount"),Et=window.innerWidth,ht=window.innerHeight,yt=Math.min(window.devicePixelRatio,1.5),ot=new $u,Tt=new fi(42,Et/ht,.1,100);Tt.position.set(0,1.52,6.25),Tt.lookAt(0,1.48,0);const F=new I_({antialias:!1,powerPreference:"high-performance"});F.setSize(Et,ht),F.setPixelRatio(yt),F.toneMapping=4,F.toneMappingExposure=1.04,v.appendChild(F.domElement);let y=null,g=null,P=null,K=!1;const $=()=>{if(g){try{g.dispose()}catch{}g=null}if(y){try{y.dispose()}catch{}y=null}if(P){try{P.dispose()}catch{}P=null}},z=()=>{$();const B=Math.max(1,window.innerWidth),H=Math.max(1,window.innerHeight),dt=Math.min(window.devicePixelRatio,1.5),bt=F.getContext(),St=F.capabilities.isWebGL2&&F.extensions.has("EXT_color_buffer_float")?1016:1009;P=new Ti(Math.max(1,Math.floor(B*dt)),Math.max(1,Math.floor(H*dt)),{type:St,samples:0}),y=new k_(F,P),y.setPixelRatio(dt),y.setSize(B,H),y.addPass(new z_(ot,Tt)),g=new Us(new pe(Math.max(1,Math.floor(B*.5)),Math.max(1,Math.floor(H*.5))),.54,.55,.48),y.addPass(g),bt&&!bt.isContextLost()&&bt.getError()};z();const st=new Ye({vertexShader:c,fragmentShader:h,uniforms:{u_res:{value:new pe(Et,ht)},u_time:{value:0},u_glow:{value:new q(...e[G].bgGlow)}},depthWrite:!1,depthTest:!1}),it=new kn(new Xi(2,2),st);it.frustumCulled=!1,it.renderOrder=-10,ot.add(it);const rt=new Ps;ot.add(rt);let Gt,lt,ct,xt,Ot,wt;function re(B){xt&&(rt.remove(xt),xt.geometry.dispose()),Ot&&(rt.remove(Ot),Ot.geometry.dispose()),wt&&(ot.remove(wt),wt.geometry.dispose());const{treeGeo:H,sparkGeo:dt,snowGeo:bt,totalParticles:R,BASE_Y:St}=V(B);st.uniforms.u_glow.value.set(...e[B].bgGlow),Gt=new Ye({vertexShader:f,fragmentShader:d,uniforms:{u_time:{value:0},u_px:{value:yt*1.35},u_form:{value:0},u_gain:{value:.68},u_burst:{value:0}},transparent:!0,blending:2,depthWrite:!1}),xt=new Ls(H,Gt),rt.add(xt),lt=new Ye({vertexShader:u,fragmentShader:_,uniforms:{u_time:{value:0},u_px:{value:yt*1.25},u_form:{value:0},u_gain:{value:1.35}},transparent:!0,blending:2,depthWrite:!1}),Ot=new Ls(dt,lt),rt.add(Ot),ct=new Ye({vertexShader:x,fragmentShader:m,uniforms:{u_time:{value:0},u_px:{value:yt*1.2},u_ground:{value:St},u_speed_mul:{value:nt?2.1:1}},transparent:!0,blending:2,depthWrite:!1}),wt=new Ls(bt,ct),ot.add(wt);const Vt=document.getElementById("cb-xmas-particle-badge");Vt&&(Vt.textContent=`✨ HDR 多级泛光 · ${R.toLocaleString()} 粒子`)}let ie=!1,Pt=!1;const E=()=>{ie||(ie=!0,re(G))},Z=window.setTimeout(()=>{document.body.contains(Dt)&&E()},180);let k=null;const Q=new Ps;ot.add(Q);const ut=[],mt=[];i.forEach((B,H)=>{const dt=I(B);mt.push(dt);const bt=new ta({map:dt.texture,color:13685980,side:2,transparent:!0,opacity:.96}),R=new kn(new Xi(.56,.69),bt),St=H%2,Vt=H/i.length*Math.PI*2,he=St===0?.88:1.86,kt=St===0?1.05:.88;R.userData={baseAngle:Vt,yOffset:he,radiusMul:kt},Q.add(R),ut.push(R)});const It=B=>{B.preventDefault(),K=!0},se=()=>{K=!1;const B=Math.max(1,window.innerWidth),H=Math.max(1,window.innerHeight);F.setRenderTarget(null),F.autoClear=!0,F.setSize(B,H),mt.forEach(dt=>dt.redraw()),z()};F.domElement.addEventListener("webglcontextlost",It,!1),F.domElement.addEventListener("webglcontextrestored",se,!1);const Kt=[],zt=[],_e=[],Ce=[{style:"willow",primary:[1.75,1.32,.62],secondary:[1.45,.76,.26]},{style:"peony",primary:[1.75,.52,.72],secondary:[1.75,1.38,.78]},{style:"strobe",primary:[1.55,1.62,1.78],secondary:[1.68,1.32,.72]},{style:"saturn",primary:[1.72,.84,.58],secondary:[1.6,1.64,1.75]},{style:"peony",primary:[.68,1.24,1.78],secondary:[1.72,1.46,.88]}];let Je=null;function gn(){try{if(!Je||Je.state==="closed"){const B=window.AudioContext||window.webkitAudioContext;Je=new B}return Je.state==="suspended"&&Je.resume().catch(()=>{}),Je}catch{return null}}function Qe(){const B=gn();if(B)try{[523.25,659.25,783.99,1046.5].forEach((H,dt)=>{const bt=B.createOscillator(),R=B.createGain();bt.type="sine",bt.frequency.value=H,bt.connect(R),R.connect(B.destination);const St=B.currentTime+dt*.055;R.gain.setValueAtTime(.06,St),R.gain.exponentialRampToValueAtTime(8e-4,St+.42),bt.start(St),bt.stop(St+.46)})}catch{}}function si(){const B=gn();if(B)try{const dt=Math.floor(B.sampleRate*.48),bt=B.createBuffer(1,dt,B.sampleRate),R=bt.getChannelData(0);for(let kt=0;kt<dt;kt++)R[kt]=(Math.random()*2-1)*Math.pow(1-kt/dt,1.4);const St=B.createBufferSource();St.buffer=bt;const Vt=B.createBiquadFilter();Vt.type="bandpass",Vt.frequency.setValueAtTime(520,B.currentTime),Vt.frequency.exponentialRampToValueAtTime(1650,B.currentTime+.48),Vt.Q.value=2.2;const he=B.createGain();he.gain.setValueAtTime(.001,B.currentTime),he.gain.linearRampToValueAtTime(.045,B.currentTime+.06),he.gain.exponentialRampToValueAtTime(8e-4,B.currentTime+.48),St.connect(Vt),Vt.connect(he),he.connect(B.destination),St.start()}catch{}}function Re(B){const H=gn();if(H)try{const dt=H.currentTime,bt=.55,R=Math.floor(H.sampleRate*bt),St=H.createBuffer(1,R,H.sampleRate),Vt=St.getChannelData(0);for(let Ve=0;Ve<R;Ve++){const Be=Math.exp(-Ve/H.sampleRate*7.5);Vt[Ve]=(Math.random()*2-1)*Be}const he=H.createBufferSource();he.buffer=St;const kt=H.createBiquadFilter();kt.type="lowpass",kt.frequency.setValueAtTime(240,dt),kt.frequency.exponentialRampToValueAtTime(58,dt+bt);const Ge=H.createGain();if(Ge.gain.setValueAtTime(.24,dt),Ge.gain.exponentialRampToValueAtTime(.001,dt+bt),he.connect(kt),kt.connect(Ge),Ge.connect(H.destination),he.start(dt),B){const Be=Math.floor(H.sampleRate*.95),ae=H.createBuffer(1,Be,H.sampleRate),Le=ae.getChannelData(0);for(let qe=0;qe<Be;qe++){const sn=qe/Be,Oe=Math.random()<.018*(1-sn*.5)?Math.random()*2-1:0;Le[qe]=Oe*Math.sin(sn*Math.PI)}const ce=H.createBufferSource();ce.buffer=ae;const qt=H.createBiquadFilter();qt.type="highpass",qt.frequency.value=2600;const ue=H.createGain();ue.gain.setValueAtTime(.055,dt+.14),ue.gain.exponentialRampToValueAtTime(.001,dt+.14+.95),ce.connect(qt),qt.connect(ue),ue.connect(H.destination),ce.start(dt+.14)}}catch{}}let rn=0,je=0,ge=0,ze=0,Ue=6.25,dn=1.48,Fn=1.48,jn=0,Gn=!1;function Vi(B,H,dt,bt){const R=Ce[bt%Ce.length],St=B*.65+(Math.random()-.5)*.35,Vt=-.35,he=dt,kt=.54+Math.random()*.18,Ge=3.2,Ve=(B-St)/kt,Be=(H-Vt+.5*Ge*kt*kt)/kt,ae=18,Le=new Float32Array(ae*3),ce=new Float32Array(ae*3),qt=new Float32Array(ae);for(let Ft=0;Ft<ae;Ft++){Le[Ft*3]=St,Le[Ft*3+1]=Vt,Le[Ft*3+2]=he;const be=1-Ft/(ae-1);ce[Ft*3]=1.35,ce[Ft*3+1]=.92*be+.25,ce[Ft*3+2]=.45*be,qt[Ft]=Math.pow(be,1.8)*.85}const ue=new wn;ue.setAttribute("position",new me(Le,3)),ue.setAttribute("a_color",new me(ce,3)),ue.setAttribute("a_alpha",new me(qt,1));const qe=new Ye({vertexShader:w,fragmentShader:T,transparent:!0,blending:2,depthWrite:!1}),sn=new Ju(ue,qe);sn.frustumCulled=!1,ot.add(sn);const Oe=new wn;Oe.setAttribute("position",new me(new Float32Array(ae*3).fill(0),3)),Oe.setAttribute("a_color",new me(new Float32Array(ae*3),3)),Oe.setAttribute("a_size",new me(new Float32Array(ae),1)),Oe.setAttribute("a_alpha",new me(new Float32Array(ae),1));const Mn=Oe.attributes.position.array,on=Oe.attributes.a_color.array,Sn=Oe.attributes.a_size.array,Ee=Oe.attributes.a_alpha.array;for(let Ft=0;Ft<ae;Ft++){Mn[Ft*3]=St,Mn[Ft*3+1]=Vt,Mn[Ft*3+2]=he;const be=1-Ft/(ae-1);on[Ft*3]=1.5,on[Ft*3+1]=.5+.85*be,on[Ft*3+2]=.15+.65*be*be,Sn[Ft]=Ft===0?3.2:.7+1.5*be,Ee[Ft]=Ft===0?1:Math.pow(be,1.9)*.72}const Ze=new Ye({vertexShader:p,fragmentShader:C,uniforms:{u_px:{value:yt*1.45}},transparent:!0,blending:2,depthWrite:!1}),Qt=new Ls(Oe,Ze);Qt.frustumCulled=!1,ot.add(Qt),si(),Kt.push({pos:new q(St,Vt,he),vel:new q(Ve,Be,0),targetY:H,age:0,maxAge:kt,style:R.style,primaryColor:R.primary,secondaryColor:R.secondary,trailHistory:Le,trailLen:ae,trailLine:sn,headPoint:Qt})}function Br(B){const H=B.pos.x,dt=B.pos.y,bt=B.pos.z,R=B.style;Re(R==="strobe"||R==="willow"),jn=Math.max(jn,.55);const St=R==="willow"?210:R==="peony"?220:R==="strobe"?190:200,Vt=R==="willow"?9:7,he=new Float32Array(St),kt=new Float32Array(St),Ge=new Float32Array(St),Ve=new Float32Array(St),Be=new Float32Array(St),ae=new Float32Array(St),Le=new Float32Array(St*3),ce=new Float32Array(St*3),qt=new Float32Array(St),ue=new Float32Array(St),qe=new Float32Array(St),sn=new Uint8Array(St),Oe=new Wi((Math.random()-.5)*1.1,Math.random()*Math.PI,(Math.random()-.5)*.9),Mn=new gs().setFromEuler(Oe),on=new q;for(let De=0;De<St;De++){he[De]=H,kt[De]=dt,Ge[De]=bt;const Hi=2.399963229728653,sr=(De+.5)/St;let xr=0,cs=0,us=0,yr=2.4,Mr=B.primaryColor,Sr=[.92,.34,.1];if(R==="saturn"&&De<Math.floor(St*.55)){const ci=De/Math.floor(St*.55)*Math.PI*2+(Math.random()-.5)*.08;on.set(Math.cos(ci),(Math.random()-.5)*.07,Math.sin(ci)).normalize(),on.applyQuaternion(Mn),xr=on.x,cs=on.y,us=on.z,yr=2.55+(Math.random()-.5)*.28,Mr=B.primaryColor,Sr=[1,.42,.18]}else if(R==="saturn"){const ci=1-2*Math.random(),Or=Math.sqrt(Math.max(0,1-ci*ci)),kr=Math.random()*Math.PI*2;xr=Or*Math.cos(kr),cs=ci,us=Or*Math.sin(kr),yr=1.25+Math.random()*.55,Mr=B.secondaryColor,Sr=[.95,.72,.42]}else if(R==="peony"&&De>=Math.floor(St*.68)){const ci=1-2*Math.random(),Or=Math.sqrt(Math.max(0,1-ci*ci)),kr=Math.random()*Math.PI*2;xr=Or*Math.cos(kr),cs=ci,us=Or*Math.sin(kr),yr=1.35+Math.random()*.38,Mr=B.secondaryColor,Sr=[1,.48,.14]}else{const ci=1-2*sr,Or=Math.sqrt(Math.max(0,1-ci*ci)),kr=De*Hi+(Math.random()-.5)*.24;xr=Or*Math.cos(kr)+(Math.random()-.5)*.09,cs=ci+(Math.random()-.5)*.09,us=Or*Math.sin(kr)+(Math.random()-.5)*.09;const xu=1/Math.max(1e-5,Math.hypot(xr,cs,us));xr*=xu,cs*=xu,us*=xu,R==="willow"?(yr=2.05+Math.random()*.95,Mr=Math.random()<.75?B.primaryColor:B.secondaryColor,Sr=[.88,.28,.06]):R==="strobe"?(yr=2.25+Math.random()*.75,Mr=Math.random()<.65?B.primaryColor:B.secondaryColor,Sr=[.85,.88,1],sn[De]=1):(yr=2.45+(Math.random()-.5)*.36,Mr=B.primaryColor,Sr=[.95,.35,.16])}Ve[De]=xr*yr,Be[De]=cs*yr+.18,ae[De]=us*yr;const vu=.88+Math.random()*.24;Le[De*3]=Mr[0]*vu,Le[De*3+1]=Mr[1]*vu,Le[De*3+2]=Mr[2]*vu,ce[De*3]=Sr[0],ce[De*3+1]=Sr[1],ce[De*3+2]=Sr[2];const Hv=R==="willow"?2.7:R==="strobe"?2.45:2.1;qt[De]=Hv*(.78+Math.random()*.38),ue[De]=(R==="willow"?1.85:2.15)*(.72+Math.random()*.62),qe[De]=Math.random()*6.28318}const Sn=new Float32Array(St*Vt*3);for(let De=0;De<St;De++)for(let Hi=0;Hi<Vt;Hi++){const sr=(De*Vt+Hi)*3;Sn[sr]=H,Sn[sr+1]=dt,Sn[sr+2]=bt}const Ee=St*Vt,Ze=new Float32Array(Ee*3),Qt=new Float32Array(Ee*3),Ft=new Float32Array(Ee),be=new Float32Array(Ee);for(let De=0;De<St;De++)for(let Hi=0;Hi<Vt;Hi++){const sr=De*Vt+Hi;Ze[sr*3]=H,Ze[sr*3+1]=dt,Ze[sr*3+2]=bt;const xr=1-Hi/Vt;Ft[sr]=Hi===0?ue[De]*1.45:ue[De]*(.28+.72*xr)}const bi=new wn;bi.setAttribute("position",new me(Ze,3)),bi.setAttribute("a_color",new me(Qt,3)),bi.setAttribute("a_size",new me(Ft,1)),bi.setAttribute("a_alpha",new me(be,1));const rr=new Ye({vertexShader:p,fragmentShader:C,uniforms:{u_px:{value:yt*1.9}},transparent:!0,blending:2,depthWrite:!1}),vr=new Ls(bi,rr);vr.frustumCulled=!1,ot.add(vr);const Ii=Vt-1,li=St*Ii*2,ho=new Float32Array(li*3),zv=new Float32Array(li*3),Gv=new Float32Array(li),cl=new wn;cl.setAttribute("position",new me(ho,3)),cl.setAttribute("a_color",new me(zv,3)),cl.setAttribute("a_alpha",new me(Gv,1));const Vv=new Ye({vertexShader:w,fragmentShader:T,transparent:!0,blending:2,depthWrite:!1}),_u=new Cm(cl,Vv);_u.frustumCulled=!1,ot.add(_u);const Kp=new Ye({vertexShader:O,fragmentShader:A,uniforms:{u_color:{value:new q(...B.primaryColor)},u_alpha:{value:.95}},transparent:!0,blending:2,depthWrite:!1,side:2}),Ho=new kn(new Xi(2.1,2.1),Kp);Ho.position.set(H,dt,bt),Ho.lookAt(Tt.position),Ho.frustumCulled=!1,ot.add(Ho),zt.push({style:R,count:St,trailSteps:Vt,life:0,maxLife:R==="willow"?3.2:2.65,drag:R==="willow"?1.85:R==="strobe"?1.65:1.45,gravity:R==="willow"?.92:.72,windX:(Math.random()-.5)*.16,px:he,py:kt,pz:Ge,vx:Ve,vy:Be,vz:ae,baseCol:Le,coolCol:ce,sparkLife:qt,sparkSize:ue,sparkPhase:qe,isStrobe:sn,hist:Sn,histSampleAcc:0,headPoints:vr,trailSegments:_u,flashMesh:Ho,flashMat:Kp})}let oi=0;function M(){[{x:-1.65+(Math.random()-.5)*.6,y:2.35+Math.random()*.65,z:-1.55-Math.random()*.7,delay:0},{x:1.55+(Math.random()-.5)*.6,y:2.55+Math.random()*.65,z:-1.75-Math.random()*.7,delay:300},{x:(Math.random()-.5)*.9,y:2.95+Math.random()*.55,z:-2.05-Math.random()*.6,delay:620}].forEach(H=>{const dt=oi++,bt=window.setTimeout(()=>{document.body.contains(Dt)&&Vi(H.x,H.y,H.z,dt)},H.delay);_e.push(bt)})}function N(){X=!1,at!==null&&clearTimeout(at),at=null,ft&&(ft.close().catch(()=>{}),ft=null);const B=document.getElementById("cb-btn-music");B&&(B.textContent="🎵 圣诞音乐",B.style.background="rgba(255,255,255,0.12)",B.style.color="#fff")}function J(){if(X)return;const B=window.AudioContext||window.webkitAudioContext;ft=new B,X=!0;const H=document.getElementById("cb-btn-music");H&&(H.textContent="🎶 八音盒播放中",H.style.background="#fbbf24",H.style.color="#0f172a");let dt=0;const bt=()=>{if(!X||!ft)return;const[R,St]=r[dt%r.length];dt++;const Vt=ft.createOscillator(),he=ft.createOscillator(),kt=ft.createGain(),Ge=ft.createGain();Vt.type="sine",he.type="triangle",Vt.frequency.value=R,he.frequency.value=R*2,Ge.gain.value=.14,Vt.connect(kt),he.connect(Ge),Ge.connect(kt),kt.connect(ft.destination);const Ve=ft.currentTime;kt.gain.setValueAtTime(.001,Ve),kt.gain.linearRampToValueAtTime(.11,Ve+.015),kt.gain.exponentialRampToValueAtTime(8e-4,Ve+St*.55),Vt.start(Ve),he.start(Ve),Vt.stop(Ve+St*.6),he.stop(Ve+St*.6),at=window.setTimeout(bt,St*380)};bt()}function tt(){E();const B=["classic","aurora","champagne"];G=B[(B.indexOf(G)+1)%B.length],re(G),Qe();const H=document.getElementById("cb-btn-palette");H&&(H.textContent=`🎨 ${e[G].name}`)}function U(B){const H=document.getElementById("cb-xmas-gesture-title"),dt=document.getElementById("cb-xmas-pip-gesture-tag");if(B==="TREE"){Mt="CLOSED_FIST",rn=1,Gn=!1,Y=!1;const bt=document.getElementById("cb-btn-ring");bt&&(bt.style.background="rgba(255,255,255,0.12)"),Ue=6.25,dn=1.48,H&&(H.textContent="✊ 手掌闭合 · 14.6 万颗粒子汇聚圣诞树"),dt&&(dt.textContent="识别: ✊ 握拳聚树")}else B==="NEBULA"?(Mt="OPEN_PALM",rn=0,Gn=!1,Ue=6.4,dn=1.45,H&&(H.textContent="🖐️ 五指张开 · 星云散开与 13 张照片环"),dt&&(dt.textContent="识别: 🖐️ 张开照片环")):B==="VICTORY"?(Mt="VICTORY_PALETTE",tt(),H&&(H.textContent=`✌️ 比耶换色 · 已切换「${e[G].name}」`),dt&&(dt.textContent="识别: ✌️ 比耶换色")):B==="PINCH"?(Mt="PINCH_ZOOM",Gn=!Gn,Y=!0,Ue=Gn?4.1:6.25,dn=Gn?1.55:1.48,H&&(H.textContent=Gn?"🤏 捏合特写 · 拉近欣赏照片环":"🤏 捏合复位 · 恢复全景视角"),dt&&(dt.textContent="识别: 🤏 捏合特写")):B==="THUMBS"?(Mt="THUMBS_UP_SNOW",nt=!nt,ct&&(ct.uniforms.u_speed_mul.value=nt?2.2:1),nt&&!X&&J(),H&&(H.textContent=nt?"👍 竖大拇指 · 漫天大雪 + 圣诞八音盒":"👍 恢复静谧飘雪"),dt&&(dt.textContent="识别: 👍 点赞飘雪")):(Mt="WAVE_FIREWORKS",M(),H&&(H.textContent="👋 手掌挥动 · 3D 圣诞烟花绽放！"),dt&&(dt.textContent="识别: 👋 挥手烟花"))}let vt=!1,Ct=0;const Ut=B=>{vt=!0,Ct=B.clientX},Nt=B=>{vt&&(ge+=(B.clientX-Ct)*.008,Ct=B.clientX)},oe=()=>{vt=!1},le=B=>{B.preventDefault(),Ue=s(Ue+B.deltaY*.003,3.2,8.8)};F.domElement.addEventListener("pointerdown",Ut),F.domElement.addEventListener("wheel",le,{passive:!1}),window.addEventListener("pointermove",Nt),window.addEventListener("pointerup",oe);const Zt=()=>{const B=window.innerWidth,H=window.innerHeight;Tt.aspect=B/H,Tt.updateProjectionMatrix(),F.setSize(B,H),y==null||y.setSize(B,H),g==null||g.setSize(Math.max(1,Math.floor(B*.5)),Math.max(1,Math.floor(H*.5))),st.uniforms.u_res.value.set(B,H),Se()};window.addEventListener("resize",Zt);const ve=B=>{const H=B?"1":"0",dt=document.getElementById("cb-xmas-greeting"),bt=document.getElementById("cb-xmas-hud-tl"),R=document.getElementById("cb-xmas-hud-tr"),St=document.getElementById("cb-xmas-hud-bottom");dt&&(dt.style.opacity=H),bt&&(bt.style.opacity=H),R&&(R.style.opacity=H,R.style.pointerEvents=B?"auto":"none"),St&&(St.style.opacity=H,St.style.pointerEvents=B?"auto":"none")},Pe=B=>{At==null||At.destroy(),pt=!0,Pt=!1,ve(!1),B&&Jt(!1),!K&&!F.getContext().isContextLost()&&(F.setRenderTarget(null),F.autoClear=!0,F.clear()),rn=0,je=0,At=kv({container:Dt,renderer:F,recipientName:(window.__CB_CFG&&window.__CB_CFG.girlName)||"小雅",onUnwrapStart:()=>{D&&ir().catch(()=>{})},onPortalReveal:()=>{E(),Pt=!0,je=.85,rn=1,Tt.position.z=5.1,Ue=6.25,dn=1.48,jn=.42},onComplete:()=>{if(E(),pt=!1,Pt=!0,At=null,ve(!0),Lt)Jt(!0);else if(D&&!ee&&!et)_r(!0);else if(D&&!Lt&&!ee){const H=document.getElementById("cb-act-cam");H&&(H.textContent="📷 开启手势")}}})};document.getElementById("cb-btn-replay-intro").onclick=()=>Pe(!0),document.getElementById("cb-act-tree").onclick=()=>U("TREE"),document.getElementById("cb-act-nebula").onclick=()=>U("NEBULA"),document.getElementById("cb-act-victory").onclick=()=>U("VICTORY"),document.getElementById("cb-act-pinch").onclick=()=>U("PINCH"),document.getElementById("cb-act-thumbs").onclick=()=>U("THUMBS"),document.getElementById("cb-act-fw").onclick=()=>U("FIREWORK"),document.getElementById("cb-btn-ring").onclick=()=>{Y=!Y;const B=document.getElementById("cb-btn-ring");B.style.background=Y?"rgba(236,72,153,0.85)":"rgba(255,255,255,0.12)"},document.getElementById("cb-btn-music").onclick=()=>{X?N():J()},document.getElementById("cb-btn-palette").onclick=()=>U("VICTORY");const ne=window;let Xe=null;function xe(B){var H;ne.__cbHandProgressText=B,(H=ne.__cbHandProgressListeners)==null||H.forEach(dt=>{try{dt(B)}catch{}})}function $t(){Xe&&ne.__cbHandProgressListeners&&ne.__cbHandProgressListeners.delete(Xe),Xe=null}async function yn(B,H,dt,bt,R,St,Vt){const he="0.10.35",kt=`cb-mp-${he}-v3`,Ge=`https://cb-mp-cache.local/${B}`;try{"caches"in window&&(caches.delete("cb-mp-v1").catch(()=>{}),caches.delete(`cb-mp-${he}-v2`).catch(()=>{}))}catch{}const Ve=(ae,Le)=>{if(ae.byteLength<dt)throw new Error(`MISSING_MODEL:${Le} 文件过小 (${ae.byteLength}B)`);const ce=new Uint8Array(ae,0,Math.min(200,ae.byteLength));if(Vt==="wasm"){if(ce.length<4||ce[0]!==0||ce[1]!==97||ce[2]!==115||ce[3]!==109)throw new Error(`MISSING_MODEL:${Le} 非有效 WASM`)}else if(Vt==="js"){const qt=new TextDecoder("utf-8",{fatal:!1}).decode(ce).trimStart().toLowerCase();if(qt.startsWith("<!doctype")||qt.startsWith("<html"))throw new Error(`MISSING_MODEL:${Le} 返回了 HTML 页面`)}else if(Vt==="task"){const qt=new TextDecoder("utf-8",{fatal:!1}).decode(ce).trimStart().toLowerCase();if(qt.startsWith("<!doctype")||qt.startsWith("<html"))throw new Error(`MISSING_MODEL:${Le} 返回了 HTML 页面`)}};try{if("caches"in window){const Le=await(await caches.open(kt)).match(Ge);if(Le){const ce=await Le.arrayBuffer();return Ve(ce,`cache:${B}`),St(ce.byteLength,ce.byteLength),ce}}}catch{}let Be=null;for(const ae of H){const Le=new AbortController;let ce=null;const qt=()=>{ce!==null&&window.clearTimeout(ce),ce=window.setTimeout(()=>Le.abort(),bt)};try{qt();const ue=await fetch(ae,{signal:Le.signal,mode:ae.startsWith("http")?"cors":"same-origin"});if(!ue.ok)throw new Error(`MISSING_MODEL:${ae} HTTP ${ue.status}`);if((ue.headers.get("content-type")||"").toLowerCase().includes("text/html"))throw new Error(`MISSING_MODEL:${ae} 返回了 HTML (SPA 回退)`);const sn=Number(ue.headers.get("content-length"))||0;let Oe;if(ue.body&&typeof ue.body.getReader=="function"){const Mn=ue.body.getReader(),on=[];let Sn=0;for(;;){qt();const{done:Qt,value:Ft}=await Mn.read();if(Qt)break;Ft&&Ft.byteLength>0&&(on.push(Ft),Sn+=Ft.byteLength,St(Sn,sn))}const Ee=new Uint8Array(Sn);let Ze=0;for(const Qt of on)Ee.set(Qt,Ze),Ze+=Qt.byteLength;Oe=Ee.buffer}else Oe=await ue.arrayBuffer(),St(Oe.byteLength,sn||Oe.byteLength);Ve(Oe,ae);try{"caches"in window&&await(await caches.open(kt)).put(Ge,new Response(Oe.slice(0),{headers:{"Content-Type":R}}))}catch{}return Oe}catch(ue){Be=ue,ue instanceof DOMException&&ue.name==="AbortError"&&(Be=new Error(`TIMEOUT:${ae} 加载超时`))}finally{ce!==null&&window.clearTimeout(ce)}}throw Be||new Error(`MISSING_MODEL:${B} 加载失败`)}function Ne(B,H,dt){return new Promise((bt,R)=>{const St=window.setTimeout(()=>R(new Error(`TIMEOUT:${dt}`)),H);B.then(Vt=>{window.clearTimeout(St),bt(Vt)},Vt=>{window.clearTimeout(St),R(Vt)})})}function ai(){gt=!1,$t(),Lt&&(Lt.getTracks().forEach(H=>H.stop()),Lt=null),Jt(!1);const B=document.getElementById("cb-act-cam");B&&(B.textContent="📷 开启手势")}async function ir(){if(ne.__cbHandLandmarker)return ne.__cbHandLandmarker;if(ne.__cbHandLandmarkerPromise)return ne.__cbHandLandmarkerPromise;const B=(async()=>{const H=await ao.isSimdSupported(),dt=H?"vision_wasm_internal.js":"vision_wasm_nosimd_internal.js",bt=H?"vision_wasm_internal.wasm":"vision_wasm_nosimd_internal.wasm",R="0.10.35",St=new URLSearchParams(window.location.search).get("cb_mp_mode"),Vt=St==="prod"?!1:St==="local"?!0:/^(localhost|127\.0\.0\.1|0\.0\.0\.0)$/i.test(window.location.hostname),he=[`https://registry.npmmirror.com/@mediapipe/tasks-vision/${R}/files/wasm`,`https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@${R}/wasm`,`https://unpkg.com/@mediapipe/tasks-vision@${R}/wasm`],kt=Vt?["./mediapipe/wasm",...he]:[...he,"./mediapipe/wasm"],Ge=kt.map(Ee=>`${Ee}/${dt}`),Ve=kt.map(Ee=>`${Ee}/${bt}`),Be=["./mediapipe/hand_landmarker.task"];let ae=0,Le=1115e4,ce=0,qt=782e4;const ue=()=>{const Ee=Math.max(1,Le+qt),Ze=Math.min(99,Math.max(0,Math.round((ae+ce)/Ee*100)));xe(`⏳ 加载手势模型 ${Ze}%...`)};xe("⏳ 加载手势模型 0%...");const[qe,sn,Oe]=await Promise.all([yn(dt,Ge,5e4,5e3,"text/javascript",()=>{},"js"),yn(bt,Ve,4e6,12e3,"application/wasm",(Ee,Ze)=>{ae=Ee,Ze>0&&(Le=Ze),ue()},"wasm"),yn("hand_landmarker.task",Be,4e6,25e3,"application/octet-stream",(Ee,Ze)=>{ce=Ee,Ze>0&&(qt=Ze),ue()},"task")]);xe("⏳ 正在启动本地手势引擎...");const Mn=URL.createObjectURL(new Blob([qe],{type:"text/javascript"})),on=URL.createObjectURL(new Blob([sn],{type:"application/wasm"})),Sn={wasmLoaderPath:Mn,wasmBinaryPath:on};try{const Ee=["CPU","GPU"];let Ze=null;for(const Qt of Ee)try{const Ft=await Ne(ii.createFromOptions(Sn,{baseOptions:{modelAssetBuffer:new Uint8Array(Oe.slice(0)),delegate:Qt},runningMode:"VIDEO",numHands:1,minHandDetectionConfidence:.25,minHandPresenceConfidence:.25,minTrackingConfidence:.25}),15e3,`HandLandmarker(${Qt})`);return ne.__cbHandLandmarker=Ft,ne.__cbHandStats={delegate:Qt,framesProcessed:0,handsDetected:0,lastGesture:"NONE",lastError:null},Ft}catch(Ft){Ze=Ft}throw Ze||new Error("手势模型初始化失败")}finally{URL.revokeObjectURL(Mn),URL.revokeObjectURL(on)}})();return ne.__cbHandLandmarkerPromise=B,B.catch(()=>{ne.__cbHandLandmarkerPromise===B&&(ne.__cbHandLandmarkerPromise=void 0)}),B}async function On(B,H,dt){ne.__cbHandProgressListeners||(ne.__cbHandProgressListeners=new Set),$t(),H&&(H.style.cursor="default",H.onclick=null,H.style.color="#fde68a",H.textContent=ne.__cbHandProgressText||"⏳ 正在加载本地手势模型..."),Xe=bt=>{H&&document.body.contains(H)&&(H.textContent=bt,H.style.color="#fde68a")},ne.__cbHandProgressListeners.add(Xe);try{const bt=await ir();if($t(),!Lt||!document.body.contains(Dt))return;H&&(H.textContent="✅ 本地手势识别已就绪",H.style.color="#6ee7b7",H.style.cursor="default",H.onclick=null),gt=!0;let R=.5,St=0,Vt=0,he=0,kt=0,Ge=0,Ve="NEUTRAL",Be=0,ae=0,Le=!1,ce=!1,qt=!1;const ue=[],qe=document.createElement("canvas");qe.width=320,qe.height=240;const sn=qe.getContext("2d",{willReadFrequently:!1}),Oe={CLOSED_FIST:"✅ 已识别: ✊ 握拳聚树",OPEN_PALM:"✅ 已识别: 🖐️ 张开照片环",VICTORY_PALETTE:"✅ 已识别: ✌️ 比耶换色",PINCH_ZOOM:"✅ 已识别: 🤏 捏合特写",THUMBS_UP_SNOW:"✅ 已识别: 👍 点赞飘雪"},Mn=()=>{var on,Sn;if(!(!gt||!B||!Lt||!document.body.contains(Dt))){try{if(!pt&&B.readyState>=2&&B.videoWidth>0&&sn){B.paused&&B.play().catch(()=>{});const Ee=performance.now();if(Ee-St>=50){St=Ee;const Ze=B.videoWidth/Math.max(1,B.videoHeight);sn.drawImage(B,0,0,qe.width,qe.height);const Qt=Math.max(Math.floor(Ee),(ne.__zyLastVideoTsMs||0)+1);ne.__zyLastVideoTsMs=Qt;const Ft=bt.detectForVideo(qe,Qt);ae=0,ne.__cbHandStats&&ne.__cbHandStats.framesProcessed++,!ce&&H&&document.body.contains(H)&&(ce=!0,H.textContent="✅ 手势识别运行中 (v22)",H.style.color="#6ee7b7");const be=(on=Ft.landmarks)==null?void 0:on[0],bi=(Sn=Ft.worldLandmarks)==null?void 0:Sn[0];if(be){ne.__cbHandStats&&ne.__cbHandStats.handsDetected++;const rr=be[9];for(R=R*.72+rr.x*.28,ge=(.5-R)*6,ue.push({x:rr.x,t:Qt});ue.length>0&&Qt-ue[0].t>460;)ue.shift();let vr=1,Ii=0;for(const ho of ue)ho.x<vr&&(vr=ho.x),ho.x>Ii&&(Ii=ho.x);const li=b(be,bi,Ze);ne.__cbHandStats&&(ne.__cbHandStats.lastGesture=li),li===Ve?Be++:(Ve=li,Be=1),dt&&(dt.textContent=Oe[li]||"✋ 已检测到手掌 · 张开或握拳"),Ii-vr>.24&&ue.length>=5&&Qt-Vt>1500&&li!=="CLOSED_FIST"?(Vt=Qt,ue.length=0,U("FIREWORK")):li==="VICTORY_PALETTE"&&Be>=3&&Qt-he>1500?(he=Qt,U("VICTORY")):li==="PINCH_ZOOM"&&Be>=2&&Qt-kt>1e3?(kt=Qt,U("PINCH")):li==="THUMBS_UP_SNOW"&&Be>=3&&Qt-Ge>1500?(Ge=Qt,U("THUMBS")):li==="OPEN_PALM"&&Be>=2&&Mt!=="OPEN_PALM"?U("NEBULA"):li==="CLOSED_FIST"&&Be>=2&&Mt!=="CLOSED_FIST"&&U("TREE")}else ue.length=0,Be=0,dt&&(dt.textContent="👀 请将手掌放入框内")}}}catch(Ee){if(ae++,ne.__cbHandStats&&(ne.__cbHandStats.lastError=String(Ee)),qt||(qt=!0,console.warn("[CoupleBase HandDetect frame error]",Ee)),ae>=3){gt=!1,ne.__cbHandLandmarker=void 0,ne.__cbHandLandmarkerPromise=void 0,!Le&&Lt&&document.body.contains(Dt)?(Le=!0,H&&(H.textContent="⚠️ 识别重启中...",H.style.color="#fde68a"),window.setTimeout(()=>{Lt&&document.body.contains(Dt)&&On(B,H,dt)},250)):H&&(H.textContent="⚠️ 手势引擎异常（点此重启）",H.style.color="#fda4af",H.style.cursor="pointer",H.onclick=()=>{Lt&&document.body.contains(Dt)&&On(B,H,dt)});return}}requestAnimationFrame(Mn)}};requestAnimationFrame(Mn)}catch(bt){$t();const R=bt instanceof Error?bt.message:String(bt||""),St=R.includes("MISSING_MODEL:"),Vt=R.includes("TIMEOUT:");H&&(H.textContent=St?"⚠️ 缺少手势模型文件（点此重试）":Vt?"⚠️ 模型加载超时（点此重试）":"⚠️ 模型加载失败（点此重试）",H.style.color="#fda4af",H.style.cursor="pointer",H.onclick=()=>{!Lt||!document.body.contains(Dt)||On(B,H,dt)}),dt&&(dt.textContent="请改用下方手势按钮"),console.warn("[CoupleBase HandLandmarker]",bt)}finally{$t()}}async function _r(B=!1){if(Lt||ee)return;ee=!0,et=!0;const H=document.getElementById("cb-xmas-pip-status"),dt=document.getElementById("cb-xmas-pip-gesture-tag");try{const bt=await navigator.mediaDevices.getUserMedia({video:{facingMode:"user",width:{ideal:480},height:{ideal:360},frameRate:{ideal:24,max:30}},audio:!1});if(!document.body.contains(Dt)){bt.getTracks().forEach(Vt=>Vt.stop());return}Lt=bt;const R=document.getElementById("cb-xmas-pip-video");Jt(!pt),H&&(H.textContent=ne.__cbHandProgressText||"⏳ 正在加载本地手势模型...",H.style.color="#fde68a"),R&&(R.srcObject=Lt,R.play().catch(()=>{}));const St=document.getElementById("cb-act-cam");St&&(St.textContent="📷 关闭摄像头"),await On(R,H,dt)}catch{const R=document.getElementById("cb-act-cam");R&&(R.textContent="📷 开启手势"),B||alert("未能开启摄像头，请检查浏览器权限。你也可以用鼠标拖拽/滚轮或下方 6 个手势按钮畅玩！")}finally{ee=!1}}document.getElementById("cb-act-cam").onclick=()=>{Lt?ai():window.confirm("是否同意打开前置摄像头，用于隔空手势操控 3D 圣诞树？")&&_r(!1)},document.getElementById("cb-xmas-save-close").onclick=()=>{clearTimeout(Z),k!==null&&clearTimeout(k),At==null||At.destroy(),At=null,_e.forEach(B=>clearTimeout(B)),_e.length=0,N(),ai(),cancelAnimationFrame(_t),window.removeEventListener("resize",Zt),window.removeEventListener("pointermove",Nt),window.removeEventListener("pointerup",oe),F.domElement.removeEventListener("webglcontextlost",It,!1),F.domElement.removeEventListener("webglcontextrestored",se,!1),mt.forEach(B=>B.dispose()),$(),F.dispose(),document.body.style.overflow=Ht,Dt.remove()};const Ke=new ah,Qn=()=>{_t=requestAnimationFrame(Qn);const B=Math.min(.05,Ke.getDelta()),H=Ke.elapsedTime;if(!ie||document.hidden||K||F.getContext().isContextLost()||pt&&!Pt)return;je+=(rn-je)*.045,ze+=.0035,rt.rotation.y+=(ze+ge-rt.rotation.y)*.08,Tt.position.z+=(Ue-Tt.position.z)*.07,Fn+=(dn-Fn)*.07,Tt.lookAt(0,Fn,0),jn*=.93,st.uniforms.u_time.value=H,Gt.uniforms.u_time.value=H,Gt.uniforms.u_form.value=je,Gt.uniforms.u_burst.value=jn,lt.uniforms.u_time.value=H,lt.uniforms.u_form.value=je,ct.uniforms.u_time.value=H;const dt=1-je;if(Q.visible=!pt&&(Y||dt>.16),Q.visible){const bt=2.35+dt*.82,R=(Gn?1.05:.78)+dt*.34;ut.forEach((St,Vt)=>{const he=St.userData.baseAngle+H*.18+ge*.55,kt=bt*St.userData.radiusMul;St.position.set(Math.cos(he)*kt,St.userData.yOffset+Math.sin(H*1.2+Vt*.8)*.09,Math.sin(he)*kt),St.scale.setScalar(R),St.lookAt(Tt.position),St.material.opacity=Y?.94:Math.min(.95,dt*1.2)})}for(let bt=Kt.length-1;bt>=0;bt--){const R=Kt[bt];R.age+=B,R.vel.y-=3.2*B;const St=Math.sin(R.age*24+bt*3.1)*.14;R.pos.x+=(R.vel.x+St)*B,R.pos.y+=R.vel.y*B,R.pos.z+=R.vel.z*B;for(let kt=R.trailLen-1;kt>0;kt--)R.trailHistory[kt*3]=R.trailHistory[(kt-1)*3],R.trailHistory[kt*3+1]=R.trailHistory[(kt-1)*3+1],R.trailHistory[kt*3+2]=R.trailHistory[(kt-1)*3+2];R.trailHistory[0]=R.pos.x,R.trailHistory[1]=R.pos.y,R.trailHistory[2]=R.pos.z,R.trailLine.geometry.attributes.position.needsUpdate=!0;const Vt=R.headPoint.geometry.attributes.position,he=Vt.array;for(let kt=0;kt<R.trailLen;kt++){const Ge=kt===0?0:.014*(kt/R.trailLen);he[kt*3]=R.trailHistory[kt*3]+(Math.random()-.5)*Ge,he[kt*3+1]=R.trailHistory[kt*3+1]+(Math.random()-.5)*Ge,he[kt*3+2]=R.trailHistory[kt*3+2]+(Math.random()-.5)*Ge}Vt.needsUpdate=!0,(R.age>=R.maxAge||R.pos.y>=R.targetY)&&(Br(R),ot.remove(R.trailLine),R.trailLine.geometry.dispose(),R.trailLine.material.dispose(),ot.remove(R.headPoint),R.headPoint.geometry.dispose(),R.headPoint.material.dispose(),Kt.splice(bt,1))}for(let bt=zt.length-1;bt>=0;bt--){const R=zt[bt];R.life+=B,R.histSampleAcc+=B;const St=R.histSampleAcc>=.022;St&&(R.histSampleAcc=0);const Vt=R.life/.24;Vt<1?(R.flashMesh.visible=!0,R.flashMesh.lookAt(Tt.position),R.flashMesh.scale.setScalar(.55+Vt*1.45),R.flashMat.uniforms.u_alpha.value=Math.pow(1-Vt,2.2)*.92):R.flashMesh.visible=!1;const he=Math.exp(-R.drag*B),kt=R.headPoints.geometry.attributes.position.array,Ge=R.headPoints.geometry.attributes.a_color.array,Ve=R.headPoints.geometry.attributes.a_alpha.array,Be=R.trailSegments.geometry.attributes.position.array,ae=R.trailSegments.geometry.attributes.a_color.array,Le=R.trailSegments.geometry.attributes.a_alpha.array,ce=R.trailSteps-1;for(let qt=0;qt<R.count;qt++){const ue=R.life/R.sparkLife[qt];if(ue>=1){const Qt=qt*R.trailSteps;for(let be=0;be<R.trailSteps;be++)Ve[Qt+be]=0;const Ft=qt*ce*2;for(let be=0;be<ce*2;be++)Le[Ft+be]=0;continue}R.vx[qt]=R.vx[qt]*he+R.windX*B,R.vy[qt]=R.vy[qt]*he-R.gravity*B,R.vz[qt]=R.vz[qt]*he,R.px[qt]+=R.vx[qt]*B,R.py[qt]+=R.vy[qt]*B,R.pz[qt]+=R.vz[qt]*B;const qe=qt*R.trailSteps*3;if(St)for(let Qt=R.trailSteps-1;Qt>0;Qt--){const Ft=qe+Qt*3,be=qe+(Qt-1)*3;R.hist[Ft]=R.hist[be],R.hist[Ft+1]=R.hist[be+1],R.hist[Ft+2]=R.hist[be+2]}R.hist[qe]=R.px[qt],R.hist[qe+1]=R.py[qt],R.hist[qe+2]=R.pz[qt];const sn=Math.max(0,1-ue*5.2),Oe=o(.45,.96,ue);let Mn=R.baseCol[qt*3]*(1-Oe)+R.coolCol[qt*3]*Oe,on=R.baseCol[qt*3+1]*(1-Oe)+R.coolCol[qt*3+1]*Oe,Sn=R.baseCol[qt*3+2]*(1-Oe)+R.coolCol[qt*3+2]*Oe;Mn=Mn*(1-sn)+1.55*sn,on=on*(1-sn)+1.48*sn,Sn=Sn*(1-sn)+1.32*sn;let Ee=Math.pow(1-ue,1.3);if(R.isStrobe[qt]===1&&ue>.25){const Qt=Math.sin(H*32+R.sparkPhase[qt]*7);Ee*=Qt>.15?1.4:.14}else ue>.58&&(Ee*=.65+.35*Math.sin(H*21+R.sparkPhase[qt]*5));const Ze=R.style==="willow"?.92:.72;for(let Qt=0;Qt<R.trailSteps;Qt++){const Ft=qt*R.trailSteps+Qt,be=qe+Qt*3;kt[Ft*3]=R.hist[be],kt[Ft*3+1]=R.hist[be+1],kt[Ft*3+2]=R.hist[be+2];const bi=1-Qt/R.trailSteps,rr=1-Qt/R.trailSteps*.42;Ge[Ft*3]=Mn,Ge[Ft*3+1]=on*rr,Ge[Ft*3+2]=Sn*rr*rr,Ve[Ft]=Qt===0?Ee:Math.pow(bi,1.85)*Ee*Ze*.65}for(let Qt=0;Qt<ce;Qt++){const Ft=(qt*ce+Qt)*2,be=qe+Qt*3,bi=qe+(Qt+1)*3;Be[Ft*3]=R.hist[be],Be[Ft*3+1]=R.hist[be+1],Be[Ft*3+2]=R.hist[be+2],Be[(Ft+1)*3]=R.hist[bi],Be[(Ft+1)*3+1]=R.hist[bi+1],Be[(Ft+1)*3+2]=R.hist[bi+2];const rr=Math.pow(1-Qt/ce,1.65)*Ee*Ze,vr=Math.pow(1-(Qt+1)/ce,1.65)*Ee*Ze,Ii=1-Qt/ce*.45;ae[Ft*3]=Mn,ae[Ft*3+1]=on*Ii,ae[Ft*3+2]=Sn*Ii*Ii,ae[(Ft+1)*3]=Mn*.92,ae[(Ft+1)*3+1]=on*Ii*.75,ae[(Ft+1)*3+2]=Sn*Ii*Ii*.6,Le[Ft]=rr,Le[Ft+1]=vr}}R.headPoints.geometry.attributes.position.needsUpdate=!0,R.headPoints.geometry.attributes.a_color.needsUpdate=!0,R.headPoints.geometry.attributes.a_alpha.needsUpdate=!0,R.trailSegments.geometry.attributes.position.needsUpdate=!0,R.trailSegments.geometry.attributes.a_color.needsUpdate=!0,R.trailSegments.geometry.attributes.a_alpha.needsUpdate=!0,R.life>=R.maxLife&&(ot.remove(R.headPoints),R.headPoints.geometry.dispose(),R.headPoints.material.dispose(),ot.remove(R.trailSegments),R.trailSegments.geometry.dispose(),R.trailSegments.material.dispose(),ot.remove(R.flashMesh),R.flashMesh.geometry.dispose(),R.flashMat.dispose(),zt.splice(bt,1))}y||z(),F.setRenderTarget(null),F.autoClear=!0,y.render()};Qn(),D&&(_r(!0),k=window.setTimeout(()=>{document.body.contains(Dt)&&ir().catch(()=>{})},320)),Pe(!1)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",S):S()})()})();
