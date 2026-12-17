(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var lf=0,Yl=1,hf=2;var Jh=1,uf=2,di=3,ki=0,vn=1,Xn=2,Oi=0,Bi=1,xi=2,Zl=3,Jl=4,ff=5,os=100,df=101,pf=102,mf=103,gf=104,xf=200,_f=201,vf=202,yf=203,Ka=204,ja=205,Mf=206,bf=207,Sf=208,wf=209,Tf=210,Af=211,Ef=212,Cf=213,Rf=214,Qa=0,tc=1,ec=2,Vs=3,nc=4,ic=5,sc=6,rc=7,$h=0,Pf=1,If=2,zi=0,Lf=1,Uf=2,Df=3,Nf=4,Ff=5,Of=6,Bf=7;var Kh=300,Hs=301,Gs=302,oc=303,ac=304,jo=306,hs=1e3,ls=1001,cc=1002,_n=1003,zf=1004;var kr=1005;var dn=1006,ga=1007;var mi=1008,jh=1008,_i=1009,Qh=1010,tu=1011,wr=1012,yl=1013,us=1014,ni=1015,Er=1016,Ml=1017,bl=1018,Ws=1020,eu=35902,nu=1021,iu=1022,qn=1023,su=1024,ru=1025,Bs=1026,Xs=1027,Sl=1028,wl=1029,ou=1030,Tl=1031;var Al=1033,fo=33776,po=33777,mo=33778,go=33779,lc=35840,hc=35841,uc=35842,fc=35843,dc=36196,pc=37492,mc=37496,gc=37808,xc=37809,_c=37810,vc=37811,yc=37812,Mc=37813,bc=37814,Sc=37815,wc=37816,Tc=37817,Ac=37818,Ec=37819,Cc=37820,Rc=37821,xo=36492,Pc=36494,Ic=36495,au=36283,Lc=36284,Uc=36285,Dc=36286;var vo=2300,Nc=2301,xa=2302,$l=2400,Kl=2401,jl=2402;var kf=3200,Vf=3201;var cu=0,Hf=1,Fi="",ti="srgb",qi="srgb-linear",El="display-p3",Qo="display-p3-linear",yo="linear",Ce="srgb",Mo="rec709",bo="p3";var bs=7680;var Ql=519,Gf=512,Wf=513,Xf=514,lu=515,qf=516,Yf=517,Zf=518,Jf=519,th=35044,Cl=35048;var eh="300 es",gi=2e3,So=2001,Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _a=Math.PI/180,Fc=180/Math.PI;function Cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function $f(i,t){return(i%t+t)%t}function va(i,t,e){return(1-e)*i+e*t}function fr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],p=n[5],x=n[8],M=s[0],m=s[3],d=s[6],S=s[1],b=s[4],A=s[7],I=s[2],C=s[5],T=s[8];return r[0]=o*M+a*S+c*I,r[3]=o*m+a*b+c*C,r[6]=o*d+a*A+c*T,r[1]=l*M+h*S+u*I,r[4]=l*m+h*b+u*C,r[7]=l*d+h*A+u*T,r[2]=f*M+p*S+x*I,r[5]=f*m+p*b+x*C,r[8]=f*d+p*A+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,p=l*r-o*c,x=e*u+n*f+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/x;return t[0]=u*M,t[1]=(s*l-h*n)*M,t[2]=(a*n-s*o)*M,t[3]=f*M,t[4]=(h*e-s*c)*M,t[5]=(s*r-a*e)*M,t[6]=p*M,t[7]=(n*c-l*e)*M,t[8]=(o*e-n*r)*M,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ya=new Kt;function hu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kf(){let i=wo("canvas");return i.style.display="block",i}var nh={};function _o(i){i in nh||(nh[i]=!0,console.warn(i))}function jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function td(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ih=new Kt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),sh=new Kt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),dr={[qi]:{transfer:yo,primaries:Mo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ti]:{transfer:Ce,primaries:Mo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Qo]:{transfer:yo,primaries:bo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(sh),fromReference:i=>i.applyMatrix3(ih)},[El]:{transfer:Ce,primaries:bo,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(sh),fromReference:i=>i.applyMatrix3(ih).convertLinearToSRGB()}},ed=new Set([qi,Qo]),xe={enabled:!0,_workingColorSpace:qi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!ed.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=dr[t].toReference,s=dr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return dr[i].primaries},getTransfer:function(i){return i===Fi?yo:dr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(dr[t].luminanceCoefficients)}};function zs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ss,Oc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ss===void 0&&(Ss=wo("canvas")),Ss.width=t.width,Ss.height=t.height;let n=Ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(zs(e[n]/255)*255):e[n]=zs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},nd=0,To=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=Cr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ba(s[o].image)):r.push(ba(s[o]))}else r=ba(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ba(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var id=0,Cn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,s=ls,r=dn,o=mi,a=qn,c=_i,l=i.DEFAULT_ANISOTROPY,h=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Cr(),this.name="",this.source=new To(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case hs:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case hs:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Kh;Cn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],p=c[5],x=c[9],M=c[2],m=c[6],d=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-M)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+M)<.1&&Math.abs(x+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(l+1)/2,A=(p+1)/2,I=(d+1)/2,C=(h+f)/4,T=(u+M)/4,L=(x+m)/4;return b>A&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=T/n):A>I?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=C/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=T/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((m-x)*(m-x)+(u-M)*(u-M)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-x)/S,this.y=(u-M)/S,this.z=(f-h)/S,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends Vi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new To(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vi=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ao=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],x=r[o+2],M=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=x,t[e+3]=M;return}if(u!==M||c!==f||l!==p||h!==x){let m=1-a,d=c*f+l*p+h*x+u*M,S=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let I=Math.sqrt(b),C=Math.atan2(I,d*S);m=Math.sin(m*C)/I,a=Math.sin(a*C)/I}let A=a*S;if(c=c*m+f*A,l=l*m+p*A,h=h*m+x*A,u=u*m+M*A,m===1-a){let I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*p-l*f,t[e+1]=c*x+h*f+l*u-a*p,t[e+2]=l*x+h*p+a*f-c*u,t[e+3]=h*x-a*u-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),p=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"YXZ":this._x=f*h*u+l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"ZXY":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u-f*p*x;break;case"ZYX":this._x=f*h*u-l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u+f*p*x;break;case"YZX":this._x=f*h*u+l*p*x,this._y=l*p*u+f*h*x,this._z=l*h*x-f*p*u,this._w=l*h*u-f*p*x;break;case"XZY":this._x=f*h*u-l*p*x,this._y=l*p*u-f*h*x,this._z=l*h*x+f*p*u,this._w=l*h*u+f*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sa.copy(this).projectOnVector(t),this.sub(Sa)}reflect(t){return this.sub(Sa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sa=new et,rh=new Oe,yi=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Hn):Hn.fromBufferAttribute(r,o),Hn.applyMatrix4(t.matrixWorld),this.expandByPoint(Hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Vr.copy(n.boundingBox)),Vr.applyMatrix4(t.matrixWorld),this.union(Vr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Hn),Hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pr),Hr.subVectors(this.max,pr),ws.subVectors(t.a,pr),Ts.subVectors(t.b,pr),As.subVectors(t.c,pr),Pi.subVectors(Ts,ws),Ii.subVectors(As,Ts),Qi.subVectors(ws,As);let e=[0,-Pi.z,Pi.y,0,-Ii.z,Ii.y,0,-Qi.z,Qi.y,Pi.z,0,-Pi.x,Ii.z,0,-Ii.x,Qi.z,0,-Qi.x,-Pi.y,Pi.x,0,-Ii.y,Ii.x,0,-Qi.y,Qi.x,0];return!wa(e,ws,Ts,As,Hr)||(e=[1,0,0,0,1,0,0,0,1],!wa(e,ws,Ts,As,Hr))?!1:(Gr.crossVectors(Pi,Ii),e=[Gr.x,Gr.y,Gr.z],wa(e,ws,Ts,As,Hr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ci),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ci=[new et,new et,new et,new et,new et,new et,new et,new et],Hn=new et,Vr=new yi,ws=new et,Ts=new et,As=new et,Pi=new et,Ii=new et,Qi=new et,pr=new et,Hr=new et,Gr=new et,ts=new et;function wa(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ts.fromArray(i,r);let a=s.x*Math.abs(ts.x)+s.y*Math.abs(ts.y)+s.z*Math.abs(ts.z),c=t.dot(ts),l=e.dot(ts),h=n.dot(ts);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var sd=new yi,mr=new et,Ta=new et,Hi=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):sd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mr.subVectors(t,this.center);let e=mr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ta.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mr.copy(t.center).add(Ta)),this.expandByPoint(mr.copy(t.center).sub(Ta))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},li=new et,Aa=new et,Wr=new et,Li=new et,Ea=new et,Xr=new et,Ca=new et,Eo=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),Wr.copy(e).sub(t).normalize(),Li.copy(this.origin).sub(Aa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Wr),a=Li.dot(this.direction),c=-Li.dot(Wr),l=Li.lengthSq(),h=Math.abs(1-o*o),u,f,p,x;if(h>0)if(u=o*c-a,f=o*a-c,x=r*h,u>=0)if(f>=-x)if(f<=x){let M=1/h;u*=M,f*=M,p=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;else f<=-x?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l):f<=x?(u=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Aa).addScaledVector(Wr,f),p}intersectSphere(t,e){li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){Ea.subVectors(e,t),Xr.subVectors(n,t),Ca.crossVectors(Ea,Xr);let o=this.direction.dot(Ca),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Li.subVectors(this.origin,t);let c=a*this.direction.dot(Xr.crossVectors(Li,Xr));if(c<0)return null;let l=a*this.direction.dot(Ea.cross(Li));if(l<0||c+l>o)return null;let h=-a*Li.dot(Ca);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,f,p,x,M,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,p,x,M,m)}set(t,e,n,s,r,o,a,c,l,h,u,f,p,x,M,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=x,d[11]=M,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Es.setFromMatrixColumn(t,0).length(),r=1/Es.setFromMatrixColumn(t,1).length(),o=1/Es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,x=a*h,M=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+x*l,e[5]=f-M*l,e[9]=-a*c,e[2]=M-f*l,e[6]=x+p*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,p=c*u,x=l*h,M=l*u;e[0]=f+M*a,e[4]=x*a-p,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-x,e[6]=M+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,p=c*u,x=l*h,M=l*u;e[0]=f-M*a,e[4]=-o*u,e[8]=x+p*a,e[1]=p+x*a,e[5]=o*h,e[9]=M-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,p=o*u,x=a*h,M=a*u;e[0]=c*h,e[4]=x*l-p,e[8]=f*l+M,e[1]=c*u,e[5]=M*l+f,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,p=o*l,x=a*c,M=a*l;e[0]=c*h,e[4]=M-f*u,e[8]=x*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*u+x,e[10]=f-M*u}else if(t.order==="XZY"){let f=o*c,p=o*l,x=a*c,M=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+M,e[5]=o*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=a*h,e[10]=M*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rd,t,od)}lookAt(t,e,n){let s=this.elements;return An.subVectors(t,e),An.lengthSq()===0&&(An.z=1),An.normalize(),Ui.crossVectors(n,An),Ui.lengthSq()===0&&(Math.abs(n.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ui.crossVectors(n,An)),Ui.normalize(),qr.crossVectors(An,Ui),s[0]=Ui.x,s[4]=qr.x,s[8]=An.x,s[1]=Ui.y,s[5]=qr.y,s[9]=An.y,s[2]=Ui.z,s[6]=qr.z,s[10]=An.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],p=n[13],x=n[2],M=n[6],m=n[10],d=n[14],S=n[3],b=n[7],A=n[11],I=n[15],C=s[0],T=s[4],L=s[8],F=s[12],g=s[1],y=s[5],k=s[9],q=s[13],$=s[2],Z=s[6],W=s[10],st=s[14],O=s[3],j=s[7],at=s[11],vt=s[15];return r[0]=o*C+a*g+c*$+l*O,r[4]=o*T+a*y+c*Z+l*j,r[8]=o*L+a*k+c*W+l*at,r[12]=o*F+a*q+c*st+l*vt,r[1]=h*C+u*g+f*$+p*O,r[5]=h*T+u*y+f*Z+p*j,r[9]=h*L+u*k+f*W+p*at,r[13]=h*F+u*q+f*st+p*vt,r[2]=x*C+M*g+m*$+d*O,r[6]=x*T+M*y+m*Z+d*j,r[10]=x*L+M*k+m*W+d*at,r[14]=x*F+M*q+m*st+d*vt,r[3]=S*C+b*g+A*$+I*O,r[7]=S*T+b*y+A*Z+I*j,r[11]=S*L+b*k+A*W+I*at,r[15]=S*F+b*q+A*st+I*vt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],p=t[14],x=t[3],M=t[7],m=t[11],d=t[15];return x*(+r*c*u-s*l*u-r*a*f+n*l*f+s*a*p-n*c*p)+M*(+e*c*p-e*l*f+r*o*f-s*o*p+s*l*h-r*c*h)+m*(+e*l*u-e*a*p-r*o*u+n*o*p+r*a*h-n*l*h)+d*(-s*a*h-e*c*u+e*a*f+s*o*u-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],p=t[11],x=t[12],M=t[13],m=t[14],d=t[15],S=u*m*l-M*f*l+M*c*p-a*m*p-u*c*d+a*f*d,b=x*f*l-h*m*l-x*c*p+o*m*p+h*c*d-o*f*d,A=h*M*l-x*u*l+x*a*p-o*M*p-h*a*d+o*u*d,I=x*u*c-h*M*c-x*a*f+o*M*f+h*a*m-o*u*m,C=e*S+n*b+s*A+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/C;return t[0]=S*T,t[1]=(M*f*r-u*m*r-M*s*p+n*m*p+u*s*d-n*f*d)*T,t[2]=(a*m*r-M*c*r+M*s*l-n*m*l-a*s*d+n*c*d)*T,t[3]=(u*c*r-a*f*r-u*s*l+n*f*l+a*s*p-n*c*p)*T,t[4]=b*T,t[5]=(h*m*r-x*f*r+x*s*p-e*m*p-h*s*d+e*f*d)*T,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*d-e*c*d)*T,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*p+e*c*p)*T,t[8]=A*T,t[9]=(x*u*r-h*M*r-x*n*p+e*M*p+h*n*d-e*u*d)*T,t[10]=(o*M*r-x*a*r+x*n*l-e*M*l-o*n*d+e*a*d)*T,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*p-e*a*p)*T,t[12]=I*T,t[13]=(h*M*s-x*u*s+x*n*f-e*M*f-h*n*m+e*u*m)*T,t[14]=(x*a*s-o*M*s-x*n*c+e*M*c+o*n*m-e*a*m)*T,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*f+e*a*f)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,p=r*h,x=r*u,M=o*h,m=o*u,d=a*u,S=c*l,b=c*h,A=c*u,I=n.x,C=n.y,T=n.z;return s[0]=(1-(M+d))*I,s[1]=(p+A)*I,s[2]=(x-b)*I,s[3]=0,s[4]=(p-A)*C,s[5]=(1-(f+d))*C,s[6]=(m+S)*C,s[7]=0,s[8]=(x+b)*T,s[9]=(m-S)*T,s[10]=(1-(f+M))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),a=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let l=1/r,h=1/o,u=1/a;return Gn.elements[0]*=l,Gn.elements[1]*=l,Gn.elements[2]*=l,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=gi){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,x;if(a===gi)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===So)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=gi){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),f=(e+t)*l,p=(n+s)*h,x,M;if(a===gi)x=(o+r)*u,M=-2*u;else if(a===So)x=r*u,M=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=M,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Es=new et,Gn=new le,rd=new et(0,0,0),od=new et(1,1,1),Ui=new et,qr=new et,An=new et,oh=new le,ah=new Oe,sn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(en(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return oh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(oh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ah.setFromEuler(this),this.setFromQuaternion(ah,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ad=0,ch=new et,Cs=new Oe,hi=new le,Yr=new et,gr=new et,cd=new et,ld=new Oe,lh=new et(1,0,0),hh=new et(0,1,0),uh=new et(0,0,1),fh={type:"added"},hd={type:"removed"},Rs={type:"childadded",child:null},Ra={type:"childremoved",child:null},Ge=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new sn,n=new Oe,s=new et(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Kt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(t,e){return Cs.setFromAxisAngle(t,e),this.quaternion.premultiply(Cs),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return ch.copy(t).applyQuaternion(this.quaternion),this.position.add(ch.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(gr,Yr,this.up):hi.lookAt(Yr,gr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(hi),this.quaternion.premultiply(Cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hd),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),hi.multiply(t.parent.matrixWorld)),t.applyMatrix4(hi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),Rs.child=t,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,ld,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ge.DEFAULT_UP=new et(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new et,ui=new et,Pa=new et,fi=new et,Ps=new et,Is=new et,dh=new et,Ia=new et,La=new et,Ua=new et,Da=new Le,Na=new Le,Fa=new Le,as=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wn.subVectors(s,e),ui.subVectors(n,e),Pa.subVectors(t,e);let o=Wn.dot(Wn),a=Wn.dot(ui),c=Wn.dot(Pa),l=ui.dot(ui),h=ui.dot(Pa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(l*c-a*h)*f,x=(o*h-a*c)*f;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,fi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,fi.x),c.addScaledVector(o,fi.y),c.addScaledVector(a,fi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Da.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Da.fromBufferAttribute(t,e),Na.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Da,r.x),o.addScaledVector(Na,r.y),o.addScaledVector(Fa,r.z),o}static isFrontFacing(t,e,n,s){return Wn.subVectors(n,e),ui.subVectors(t,e),Wn.cross(ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Wn.cross(ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Ps.subVectors(s,n),Is.subVectors(r,n),Ia.subVectors(t,n);let c=Ps.dot(Ia),l=Is.dot(Ia);if(c<=0&&l<=0)return e.copy(n);La.subVectors(t,s);let h=Ps.dot(La),u=Is.dot(La);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Ps,o);Ua.subVectors(t,r);let p=Ps.dot(Ua),x=Is.dot(Ua);if(x>=0&&p<=x)return e.copy(r);let M=p*l-c*x;if(M<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(Is,a);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return dh.subVectors(r,s),a=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(dh,a);let d=1/(m+M+f);return o=M*d,a=f*d,e.copy(n).addScaledVector(Ps,o).addScaledVector(Is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Di={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function Oa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=$f(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Oa(o,r,t+1/3),this.g=Oa(o,r,t),this.b=Oa(o,r,t-1/3)}return xe.toWorkingColorSpace(this,s),this}setStyle(t,e=ti){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let n=uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zs(t.r),this.g=zs(t.g),this.b=zs(t.b),this}copyLinearToSRGB(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return xe.fromWorkingColorSpace(tn.copy(this),t),Math.round(en(tn.r*255,0,255))*65536+Math.round(en(tn.g*255,0,255))*256+Math.round(en(tn.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.fromWorkingColorSpace(tn.copy(this),e);let n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=ti){xe.fromWorkingColorSpace(tn.copy(this),t);let e=tn.r,n=tn.g,s=tn.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Di),this.setHSL(Di.h+t,Di.s+e,Di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Di),t.getHSL(Zr);let n=va(Di.h,Zr.h,e),s=va(Di.s,Zr.s,e),r=va(Di.l,Zr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},tn=new Zt;Zt.NAMES=uu;var ud=0,Gi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Cr(),this.name="",this.type="Material",this.blending=Bi,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ka,this.blendDst=ja,this.blendEquation=os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Zt(0,0,0),this.blendAlpha=0,this.depthFunc=Vs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ql,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==ki&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ka&&(n.blendSrc=this.blendSrc),this.blendDst!==ja&&(n.blendDst=this.blendDst),this.blendEquation!==os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Vs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ql&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Mi=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=$h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ke=new et,Jr=new qt,nn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix3(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyMatrix4(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.applyNormalMatrix(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ke.fromBufferAttribute(this,e),ke.transformDirection(t),this.setXYZ(e,ke.x,ke.y,ke.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=xn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xn(e,this.array),n=xn(n,this.array),s=xn(s,this.array),r=xn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==th&&(t.usage=this.usage),t}};var Ro=class extends nn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Po=class extends nn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var oe=class extends nn{constructor(t,e,n){super(new Float32Array(t),e,n)}},fd=0,Un=new le,Ba=new Ge,Ls=new et,En=new yi,xr=new yi,Ze=new et,Te=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?Po:Ro)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,n){return Un.makeTranslation(t,e,n),this.applyMatrix4(Un),this}scale(t,e,n){return Un.makeScale(t,e,n),this.applyMatrix4(Un),this}lookAt(t){return Ba.lookAt(t),Ba.updateMatrix(),this.applyMatrix4(Ba.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ls).negate(),this.translate(Ls.x,Ls.y,Ls.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new oe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ze.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ze),Ze.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ze)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];xr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ze.addVectors(En.min,xr.min),En.expandByPoint(Ze),Ze.addVectors(En.max,xr.max),En.expandByPoint(Ze)):(En.expandByPoint(xr.min),En.expandByPoint(xr.max))}En.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ze.fromBufferAttribute(a,l),c&&(Ls.fromBufferAttribute(t,l),Ze.add(Ls)),s=Math.max(s,n.distanceToSquared(Ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new et,c[L]=new et;let l=new et,h=new et,u=new et,f=new qt,p=new qt,x=new qt,M=new et,m=new et;function d(L,F,g){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,g),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,F),x.fromBufferAttribute(r,g),h.sub(l),u.sub(l),p.sub(f),x.sub(f);let y=1/(p.x*x.y-x.x*p.y);isFinite(y)&&(M.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(y),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(y),a[L].add(M),a[F].add(M),a[g].add(M),c[L].add(m),c[F].add(m),c[g].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,F=S.length;L<F;++L){let g=S[L],y=g.start,k=g.count;for(let q=y,$=y+k;q<$;q+=3)d(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let b=new et,A=new et,I=new et,C=new et;function T(L){I.fromBufferAttribute(s,L),C.copy(I);let F=a[L];b.copy(F),b.sub(I.multiplyScalar(I.dot(F))).normalize(),A.crossVectors(C,F);let y=A.dot(c[L])<0?-1:1;o.setXYZW(L,b.x,b.y,b.z,y)}for(let L=0,F=S.length;L<F;++L){let g=S[L],y=g.start,k=g.count;for(let q=y,$=y+k;q<$;q+=3)T(t.getX(q+0)),T(t.getX(q+1)),T(t.getX(q+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new et,r=new et,o=new et,a=new et,c=new et,l=new et,h=new et,u=new et;if(t)for(let f=0,p=t.count;f<p;f+=3){let x=t.getX(f+0),M=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,M),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,M),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(M,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ze.fromBufferAttribute(t,e),Ze.normalize(),t.setXYZ(e,Ze.x,Ze.y,Ze.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),p=0,x=0;for(let M=0,m=c.length;M<m;M++){a.isInterleavedBufferAttribute?p=c[M]*a.data.stride+a.offset:p=c[M]*h;for(let d=0;d<h;d++)f[x++]=l[p++]}return new nn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ph=new le,es=new Eo,$r=new Hi,mh=new et,Kr=new et,jr=new et,Qr=new et,za=new et,to=new et,gh=new et,eo=new et,pe=class extends Ge{constructor(t=new Te,e=new Mi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){to.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(za.fromBufferAttribute(u,t),o?to.addScaledVector(za,h):to.addScaledVector(za.sub(e),h))}e.add(to)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),es.copy(t.ray).recast(t.near),!($r.containsPoint(es.origin)===!1&&(es.intersectSphere($r,mh)===null||es.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),es.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,es)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){let m=f[x],d=o[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let A=S,I=b;A<I;A+=3){let C=a.getX(A),T=a.getX(A+1),L=a.getX(A+2);s=no(this,d,t,n,l,h,u,C,T,L),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(a.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let S=a.getX(m),b=a.getX(m+1),A=a.getX(m+2);s=no(this,o,t,n,l,h,u,S,b,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,M=f.length;x<M;x++){let m=f[x],d=o[m.materialIndex],S=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let A=S,I=b;A<I;A+=3){let C=A,T=A+1,L=A+2;s=no(this,d,t,n,l,h,u,C,T,L),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),M=Math.min(c.count,p.start+p.count);for(let m=x,d=M;m<d;m+=3){let S=m,b=m+1,A=m+2;s=no(this,o,t,n,l,h,u,S,b,A),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function dd(i,t,e,n,s,r,o,a){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===ki,a),c===null)return null;eo.copy(a),eo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(eo);return l<e.near||l>e.far?null:{distance:l,point:eo.clone(),object:i}}function no(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Kr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Qr);let h=dd(i,t,e,n,Kr,jr,Qr,gh);if(h){let u=new et;as.getBarycoord(gh,Kr,jr,Qr,u),s&&(h.uv=as.getInterpolatedAttribute(s,a,c,l,u,new qt)),r&&(h.uv1=as.getInterpolatedAttribute(r,a,c,l,u,new qt)),o&&(h.normal=as.getInterpolatedAttribute(o,a,c,l,u,new et),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new et,materialIndex:0};as.getNormal(Kr,jr,Qr,f.normal),h.face=f,h.barycoord=u}return h}var fs=class i extends Te{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,p=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(u,2));function x(M,m,d,S,b,A,I,C,T,L,F){let g=A/T,y=I/L,k=A/2,q=I/2,$=C/2,Z=T+1,W=L+1,st=0,O=0,j=new et;for(let at=0;at<W;at++){let vt=at*y-q;for(let gt=0;gt<Z;gt++){let ft=gt*g-k;j[M]=ft*S,j[m]=vt*b,j[d]=$,l.push(j.x,j.y,j.z),j[M]=0,j[m]=0,j[d]=C>0?1:-1,h.push(j.x,j.y,j.z),u.push(gt/T),u.push(1-at/L),st+=1}}for(let at=0;at<L;at++)for(let vt=0;vt<T;vt++){let gt=f+vt+Z*at,ft=f+vt+Z*(at+1),V=f+(vt+1)+Z*(at+1),xt=f+(vt+1)+Z*at;c.push(gt,ft,xt),c.push(ft,V,xt),O+=6}a.addGroup(p,O,F),p+=O,f+=st}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function fn(i){let t={};for(let e=0;e<i.length;e++){let n=qs(i[e]);for(let s in n)t[s]=n[s]}return t}function pd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function fu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var md={clone:qs,merge:fn},gd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,De=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gd,this.fragmentShader=xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Io=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=gi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ni=new et,xh=new qt,_h=new qt,Ke=class extends Io{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fc*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,xh,_h),e.subVectors(_h,xh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Us=-90,Ds=1,kc=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ke(Us,Ds,t,e);s.layers=this.layers,this.add(s);let r=new Ke(Us,Ds,t,e);r.layers=this.layers,this.add(r);let o=new Ke(Us,Ds,t,e);o.layers=this.layers,this.add(o);let a=new Ke(Us,Ds,t,e);a.layers=this.layers,this.add(a);let c=new Ke(Us,Ds,t,e);c.layers=this.layers,this.add(c);let l=new Ke(Us,Ds,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===So)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let M=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=M,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Lo=class extends Cn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Vc=class extends vi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new fs(5,5,5),r=new De({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Oi});r.uniforms.tEquirect.value=e;let o=new pe(s,r),a=e.minFilter;return e.minFilter===mi&&(e.minFilter=dn),new kc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ka=new et,_d=new et,vd=new Kt,pi=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ka.subVectors(n,e).cross(_d.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new Hi,io=new et,Tr=class{constructor(t=new pi,e=new pi,n=new pi,s=new pi,r=new pi,o=new pi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gi){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],p=s[8],x=s[9],M=s[10],m=s[11],d=s[12],S=s[13],b=s[14],A=s[15];if(n[0].setComponents(c-r,f-l,m-p,A-d).normalize(),n[1].setComponents(c+r,f+l,m+p,A+d).normalize(),n[2].setComponents(c+o,f+h,m+x,A+S).normalize(),n[3].setComponents(c-o,f-h,m-x,A-S).normalize(),n[4].setComponents(c-a,f-u,m-M,A-b).normalize(),e===gi)n[5].setComponents(c+a,f+u,m+M,A+b).normalize();else if(e===So)n[5].setComponents(a,u,M,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(t){return ns.center.set(0,0,0),ns.radius=.7071067811865476,ns.applyMatrix4(t.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(io.x=s.normal.x>0?t.max.x:t.min.x,io.y=s.normal.y>0?t.max.y:t.min.y,io.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(io)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function du(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function yd(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((p,x)=>p.start-x.start);let f=0;for(let p=1;p<u.length;p++){let x=u[f],M=u[p];M.start<=x.start+x.count+1?x.count=Math.max(x.count,M.start+M.count-x.start):(++f,u[f]=M)}u.length=f+1;for(let p=0,x=u.length;p<x;p++){let M=u[p];i.bufferSubData(l,M.start*h.BYTES_PER_ELEMENT,h,M.start,M.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Dn=class i extends Te{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,p=[],x=[],M=[],m=[];for(let d=0;d<h;d++){let S=d*f-o;for(let b=0;b<l;b++){let A=b*u-r;x.push(A,-S,0),M.push(0,0,1),m.push(b/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let S=0;S<a;S++){let b=S+l*d,A=S+l*(d+1),I=S+1+l*(d+1),C=S+1+l*d;p.push(b,A,C),p.push(A,I,C)}this.setIndex(p),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(M,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bd=`#ifdef USE_ALPHAHASH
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
#endif`,Sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Td=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ad=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rd=`#ifdef USE_BATCHING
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
#endif`,Pd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Id=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ld=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dd=`#ifdef USE_IRIDESCENCE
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
#endif`,Nd=`#ifdef USE_BUMPMAP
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
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wd=`#define PI 3.141592653589793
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
} // validated`,Xd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qd=`vec3 transformedNormal = objectNormal;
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
#endif`,Yd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Zd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Jd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qd=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,yp=`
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
#endif`,Mp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ep=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Up=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Np=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,jp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r1=`float getShadowMask() {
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
}`,o1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,c1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l1=`#ifdef USE_SKINNING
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
#endif`,h1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p1=`#ifdef USE_TRANSMISSION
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
#endif`,m1=`#ifdef USE_TRANSMISSION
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M1=`uniform sampler2D t2D;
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
}`,b1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,w1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,C1=`#define DISTANCE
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
}`,R1=`#define DISTANCE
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
}`,P1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,I1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L1=`uniform float scale;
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
}`,U1=`uniform vec3 diffuse;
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
}`,D1=`#include <common>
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
}`,N1=`uniform vec3 diffuse;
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
}`,F1=`#define LAMBERT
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
}`,O1=`#define LAMBERT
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
}`,B1=`#define MATCAP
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
}`,z1=`#define MATCAP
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
}`,k1=`#define NORMAL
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
}`,V1=`#define NORMAL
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
}`,H1=`#define PHONG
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
}`,G1=`#define PHONG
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
}`,W1=`#define STANDARD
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
}`,X1=`#define STANDARD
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
}`,q1=`#define TOON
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
}`,Y1=`#define TOON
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
}`,Z1=`uniform float size;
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
}`,J1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,j1=`uniform float rotation;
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
}`,Q1=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Md,alphahash_pars_fragment:bd,alphamap_fragment:Sd,alphamap_pars_fragment:wd,alphatest_fragment:Td,alphatest_pars_fragment:Ad,aomap_fragment:Ed,aomap_pars_fragment:Cd,batching_pars_vertex:Rd,batching_vertex:Pd,begin_vertex:Id,beginnormal_vertex:Ld,bsdfs:Ud,iridescence_fragment:Dd,bumpmap_pars_fragment:Nd,clipping_planes_fragment:Fd,clipping_planes_pars_fragment:Od,clipping_planes_pars_vertex:Bd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Vd,color_pars_vertex:Hd,color_vertex:Gd,common:Wd,cube_uv_reflection_fragment:Xd,defaultnormal_vertex:qd,displacementmap_pars_vertex:Yd,displacementmap_vertex:Zd,emissivemap_fragment:Jd,emissivemap_pars_fragment:$d,colorspace_fragment:Kd,colorspace_pars_fragment:jd,envmap_fragment:Qd,envmap_common_pars_fragment:tp,envmap_pars_fragment:ep,envmap_pars_vertex:np,envmap_physical_pars_fragment:dp,envmap_vertex:ip,fog_vertex:sp,fog_pars_vertex:rp,fog_fragment:op,fog_pars_fragment:ap,gradientmap_pars_fragment:cp,lightmap_pars_fragment:lp,lights_lambert_fragment:hp,lights_lambert_pars_fragment:up,lights_pars_begin:fp,lights_toon_fragment:pp,lights_toon_pars_fragment:mp,lights_phong_fragment:gp,lights_phong_pars_fragment:xp,lights_physical_fragment:_p,lights_physical_pars_fragment:vp,lights_fragment_begin:yp,lights_fragment_maps:Mp,lights_fragment_end:bp,logdepthbuf_fragment:Sp,logdepthbuf_pars_fragment:wp,logdepthbuf_pars_vertex:Tp,logdepthbuf_vertex:Ap,map_fragment:Ep,map_pars_fragment:Cp,map_particle_fragment:Rp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Ip,metalnessmap_pars_fragment:Lp,morphinstance_vertex:Up,morphcolor_vertex:Dp,morphnormal_vertex:Np,morphtarget_pars_vertex:Fp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:zp,normal_pars_fragment:kp,normal_pars_vertex:Vp,normal_vertex:Hp,normalmap_pars_fragment:Gp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Xp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Yp,opaque_fragment:Zp,packing:Jp,premultiplied_alpha_fragment:$p,project_vertex:Kp,dithering_fragment:jp,dithering_pars_fragment:Qp,roughnessmap_fragment:t1,roughnessmap_pars_fragment:e1,shadowmap_pars_fragment:n1,shadowmap_pars_vertex:i1,shadowmap_vertex:s1,shadowmask_pars_fragment:r1,skinbase_vertex:o1,skinning_pars_vertex:a1,skinning_vertex:c1,skinnormal_vertex:l1,specularmap_fragment:h1,specularmap_pars_fragment:u1,tonemapping_fragment:f1,tonemapping_pars_fragment:d1,transmission_fragment:p1,transmission_pars_fragment:m1,uv_pars_fragment:g1,uv_pars_vertex:x1,uv_vertex:_1,worldpos_vertex:v1,background_vert:y1,background_frag:M1,backgroundCube_vert:b1,backgroundCube_frag:S1,cube_vert:w1,cube_frag:T1,depth_vert:A1,depth_frag:E1,distanceRGBA_vert:C1,distanceRGBA_frag:R1,equirect_vert:P1,equirect_frag:I1,linedashed_vert:L1,linedashed_frag:U1,meshbasic_vert:D1,meshbasic_frag:N1,meshlambert_vert:F1,meshlambert_frag:O1,meshmatcap_vert:B1,meshmatcap_frag:z1,meshnormal_vert:k1,meshnormal_frag:V1,meshphong_vert:H1,meshphong_frag:G1,meshphysical_vert:W1,meshphysical_frag:X1,meshtoon_vert:q1,meshtoon_frag:Y1,points_vert:Z1,points_frag:J1,shadow_vert:$1,shadow_frag:K1,sprite_vert:j1,sprite_frag:Q1},Bt={common:{diffuse:{value:new Zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Zt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},ei={basic:{uniforms:fn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:fn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:fn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)},specular:{value:new Zt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:fn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:fn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:fn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:fn([Bt.points,Bt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:fn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:fn([Bt.common,Bt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:fn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:fn([Bt.sprite,Bt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:fn([Bt.common,Bt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:fn([Bt.lights,Bt.fog,{color:{value:new Zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};ei.physical={uniforms:fn([ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Zt(0)},specularColor:{value:new Zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var so={r:0,b:0,g:0},is=new sn,tm=new le;function em(i,t,e,n,s,r,o){let a=new Zt(0),c=r===!0?0:1,l,h,u=null,f=0,p=null;function x(S){let b=S.isScene===!0?S.background:null;return b&&b.isTexture&&(b=(S.backgroundBlurriness>0?e:t).get(b)),b}function M(S){let b=!1,A=x(S);A===null?d(a,c):A&&A.isColor&&(d(A,1),b=!0);let I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,b){let A=x(b);A&&(A.isCubeTexture||A.mapping===jo)?(h===void 0&&(h=new pe(new fs(1,1,1),new De({name:"BackgroundCubeMaterial",uniforms:qs(ei.backgroundCube.uniforms),vertexShader:ei.backgroundCube.vertexShader,fragmentShader:ei.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),is.copy(b.backgroundRotation),is.x*=-1,is.y*=-1,is.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(is)),h.material.toneMapped=xe.getTransfer(A.colorSpace)!==Ce,(u!==A||f!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new pe(new Dn(2,2),new De({name:"BackgroundMaterial",uniforms:qs(ei.background.uniforms),vertexShader:ei.background.vertexShader,fragmentShader:ei.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=xe.getTransfer(A.colorSpace)!==Ce,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||f!==A.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=A,f=A.version,p=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function d(S,b){S.getRGB(so,fu(i)),n.buffers.color.setClear(so.r,so.g,so.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),c=b,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,d(a,c)},render:M,addToRenderList:m}}function nm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(g,y,k,q,$){let Z=!1,W=u(q,k,y);r!==W&&(r=W,l(r.object)),Z=p(g,q,k,$),Z&&x(g,q,k,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,A(g,y,k,q),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function c(){return i.createVertexArray()}function l(g){return i.bindVertexArray(g)}function h(g){return i.deleteVertexArray(g)}function u(g,y,k){let q=k.wireframe===!0,$=n[g.id];$===void 0&&($={},n[g.id]=$);let Z=$[y.id];Z===void 0&&(Z={},$[y.id]=Z);let W=Z[q];return W===void 0&&(W=f(c()),Z[q]=W),W}function f(g){let y=[],k=[],q=[];for(let $=0;$<e;$++)y[$]=0,k[$]=0,q[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:k,attributeDivisors:q,object:g,attributes:{},index:null}}function p(g,y,k,q){let $=r.attributes,Z=y.attributes,W=0,st=k.getAttributes();for(let O in st)if(st[O].location>=0){let at=$[O],vt=Z[O];if(vt===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(vt=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(vt=g.instanceColor)),at===void 0||at.attribute!==vt||vt&&at.data!==vt.data)return!0;W++}return r.attributesNum!==W||r.index!==q}function x(g,y,k,q){let $={},Z=y.attributes,W=0,st=k.getAttributes();for(let O in st)if(st[O].location>=0){let at=Z[O];at===void 0&&(O==="instanceMatrix"&&g.instanceMatrix&&(at=g.instanceMatrix),O==="instanceColor"&&g.instanceColor&&(at=g.instanceColor));let vt={};vt.attribute=at,at&&at.data&&(vt.data=at.data),$[O]=vt,W++}r.attributes=$,r.attributesNum=W,r.index=q}function M(){let g=r.newAttributes;for(let y=0,k=g.length;y<k;y++)g[y]=0}function m(g){d(g,0)}function d(g,y){let k=r.newAttributes,q=r.enabledAttributes,$=r.attributeDivisors;k[g]=1,q[g]===0&&(i.enableVertexAttribArray(g),q[g]=1),$[g]!==y&&(i.vertexAttribDivisor(g,y),$[g]=y)}function S(){let g=r.newAttributes,y=r.enabledAttributes;for(let k=0,q=y.length;k<q;k++)y[k]!==g[k]&&(i.disableVertexAttribArray(k),y[k]=0)}function b(g,y,k,q,$,Z,W){W===!0?i.vertexAttribIPointer(g,y,k,$,Z):i.vertexAttribPointer(g,y,k,q,$,Z)}function A(g,y,k,q){M();let $=q.attributes,Z=k.getAttributes(),W=y.defaultAttributeValues;for(let st in Z){let O=Z[st];if(O.location>=0){let j=$[st];if(j===void 0&&(st==="instanceMatrix"&&g.instanceMatrix&&(j=g.instanceMatrix),st==="instanceColor"&&g.instanceColor&&(j=g.instanceColor)),j!==void 0){let at=j.normalized,vt=j.itemSize,gt=t.get(j);if(gt===void 0)continue;let ft=gt.buffer,V=gt.type,xt=gt.bytesPerElement,K=V===i.INT||V===i.UNSIGNED_INT||j.gpuType===yl;if(j.isInterleavedBufferAttribute){let Y=j.data,ut=Y.stride,z=j.offset;if(Y.isInstancedInterleavedBuffer){for(let Q=0;Q<O.locationSize;Q++)d(O.location+Q,Y.meshPerAttribute);g.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Q=0;Q<O.locationSize;Q++)b(O.location+Q,vt/O.locationSize,V,at,ut*xt,(z+vt/O.locationSize*Q)*xt,K)}else{if(j.isInstancedBufferAttribute){for(let Y=0;Y<O.locationSize;Y++)d(O.location+Y,j.meshPerAttribute);g.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Y=0;Y<O.locationSize;Y++)m(O.location+Y);i.bindBuffer(i.ARRAY_BUFFER,ft);for(let Y=0;Y<O.locationSize;Y++)b(O.location+Y,vt/O.locationSize,V,at,vt*xt,vt/O.locationSize*Y*xt,K)}}else if(W!==void 0){let at=W[st];if(at!==void 0)switch(at.length){case 2:i.vertexAttrib2fv(O.location,at);break;case 3:i.vertexAttrib3fv(O.location,at);break;case 4:i.vertexAttrib4fv(O.location,at);break;default:i.vertexAttrib1fv(O.location,at)}}}}S()}function I(){L();for(let g in n){let y=n[g];for(let k in y){let q=y[k];for(let $ in q)h(q[$].object),delete q[$];delete y[k]}delete n[g]}}function C(g){if(n[g.id]===void 0)return;let y=n[g.id];for(let k in y){let q=y[k];for(let $ in q)h(q[$].object),delete q[$];delete y[k]}delete n[g.id]}function T(g){for(let y in n){let k=n[y];if(k[g.id]===void 0)continue;let q=k[g.id];for(let $ in q)h(q[$].object),delete q[$];delete k[g.id]}}function L(){F(),o=!0,r!==s&&(r=s,l(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:F,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:M,enableAttribute:m,disableUnusedAttributes:S}}function im(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=h[x];e.update(p,n,1)}function c(l,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)o(l[x],h[x],f[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let x=0;for(let M=0;M<u;M++)x+=h[M];for(let M=0;M<f.length;M++)e.update(x,n,f[M])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function sm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==qn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let L=T===Er&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==_i&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==ni&&!L)}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(f===!0){let T=t.get("EXT_clip_control");T.clipControlEXT(T.LOWER_LEFT_EXT,T.ZERO_TO_ONE_EXT)}let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=x>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:x,maxTextureSize:M,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:b,maxFragmentUniforms:A,vertexTextures:I,maxSamples:C}}function rm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new pi,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let x=u.clippingPlanes,M=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let S=r?0:n,b=S*4,A=d.clippingState||null;c.value=A,A=h(x,f,b,p);for(let I=0;I!==b;++I)A[I]=e[I];d.clippingState=A,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,x){let M=u!==null?u.length:0,m=null;if(M!==0){if(m=c.value,x!==!0||m===null){let d=p+M*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,A=p;b!==M;++b,A+=4)o.copy(u[b]).applyMatrix4(S,a),o.normal.toArray(m,A),m[A+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=M,t.numIntersection=0,m}}function om(i){let t=new WeakMap;function e(o,a){return a===oc?o.mapping=Hs:a===ac&&(o.mapping=Gs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===oc||a===ac)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Vc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uo=class extends Io{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Os=4,vh=[.125,.215,.35,.446,.526,.582],cs=20,Va=new Uo,yh=new Zt,Ha=null,Ga=0,Wa=0,Xa=!1,rs=(1+Math.sqrt(5))/2,Ns=1/rs,Mh=[new et(-rs,Ns,0),new et(rs,Ns,0),new et(-Ns,0,rs),new et(Ns,0,rs),new et(0,rs,-Ns),new et(0,rs,Ns),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],Do=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ha,Ga,Wa),this._renderer.xr.enabled=Xa,t.scissorTest=!1,ro(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ha=this._renderer.getRenderTarget(),Ga=this._renderer.getActiveCubeFace(),Wa=this._renderer.getActiveMipmapLevel(),Xa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Er,format:qn,colorSpace:qi,depthBuffer:!1},s=bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(r)),this._blurMaterial=cm(r,t,e)}return s}_compileMaterial(t){let e=new pe(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s){let a=new Ke(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(yh),h.toneMapping=zi,h.autoClear=!1;let p=new Mi({name:"PMREM.Background",side:vn,depthWrite:!1,depthTest:!1}),x=new pe(new fs,p),M=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,M=!0):(p.color.copy(yh),M=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):S===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let b=this._cubeSize;ro(s,S*b,d>2?b:0,b,b),h.setRenderTarget(s),M&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hs||t.mapping===Gs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;ro(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Va)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Mh[(s-r-1)%Mh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new pe(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*cs-1),M=r/x,m=isFinite(r)?1+Math.floor(h*M):cs;m>cs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${cs}`);let d=[],S=0;for(let T=0;T<cs;++T){let L=T/M,F=Math.exp(-L*L/2);d.push(F),T===0?S+=F:T<m&&(S+=2*F)}for(let T=0;T<d.length;T++)d[T]=d[T]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=x,f.mipInt.value=b-n;let A=this._sizeLods[s],I=3*A*(s>b-Os?s-b+Os:0),C=4*(this._cubeSize-A);ro(e,I,C,3*A,2*A),c.setRenderTarget(e),c.render(u,Va)}};function am(i){let t=[],e=[],n=[],s=i,r=i-Os+1+vh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Os?c=vh[o-i+Os-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,M=3,m=2,d=1,S=new Float32Array(M*x*p),b=new Float32Array(m*x*p),A=new Float32Array(d*x*p);for(let C=0;C<p;C++){let T=C%3*2/3-1,L=C>2?0:-1,F=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];S.set(F,M*x*C),b.set(f,m*x*C);let g=[C,C,C,C,C,C];A.set(g,d*x*C)}let I=new Te;I.setAttribute("position",new nn(S,M)),I.setAttribute("uv",new nn(b,m)),I.setAttribute("faceIndex",new nn(A,d)),t.push(I),s>Os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bh(i,t,e){let n=new vi(i,t,e);return n.texture.mapping=jo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ro(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cm(i,t,e){let n=new Float32Array(cs),s=new et(0,1,0);return new De({name:"SphericalGaussianBlur",defines:{n:cs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Sh(){return new De({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function wh(){return new De({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Rl(){return`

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
	`}function lm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===oc||c===ac,h=c===Hs||c===Gs;if(l||h){let u=t.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Do(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Do(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function hm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_o("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function um(i,t,e,n){let s={},r=new WeakMap;function o(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let x in f.attributes)t.remove(f.attributes[x]);for(let x in f.morphAttributes){let M=f.morphAttributes[x];for(let m=0,d=M.length;m<d;m++)t.remove(M[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(u,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(u){let f=u.attributes;for(let x in f)t.update(f[x],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let M=p[x];for(let m=0,d=M.length;m<d;m++)t.update(M[m],i.ARRAY_BUFFER)}}function l(u){let f=[],p=u.index,x=u.attributes.position,M=0;if(p!==null){let S=p.array;M=p.version;for(let b=0,A=S.length;b<A;b+=3){let I=S[b+0],C=S[b+1],T=S[b+2];f.push(I,C,C,T,T,I)}}else if(x!==void 0){let S=x.array;M=x.version;for(let b=0,A=S.length/3-1;b<A;b+=3){let I=b+0,C=b+1,T=b+2;f.push(I,C,C,T,T,I)}}else return;let m=new(hu(f)?Po:Ro)(f,1);m.version=M;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function fm(i,t,e){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),e.update(p,n,1)}function l(f,p,x){x!==0&&(i.drawElementsInstanced(n,p,r,f*o,x),e.update(p,n,x))}function h(f,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,x);let m=0;for(let d=0;d<x;d++)m+=p[d];e.update(m,n,1)}function u(f,p,x,M){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],M[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,M,0,x);let d=0;for(let S=0;S<x;S++)d+=p[S];for(let S=0;S<M.length;S++)e.update(d,n,M[S])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function dm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function pm(i,t,e){let n=new WeakMap,s=new Le;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let F=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],S=a.morphAttributes.color||[],b=0;p===!0&&(b=1),x===!0&&(b=2),M===!0&&(b=3);let A=a.attributes.position.count*b,I=1;A>t.maxTextureSize&&(I=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let C=new Float32Array(A*I*4*u),T=new Ao(C,A,I,u);T.type=ni,T.needsUpdate=!0;let L=b*4;for(let g=0;g<u;g++){let y=m[g],k=d[g],q=S[g],$=A*I*4*g;for(let Z=0;Z<y.count;Z++){let W=Z*L;p===!0&&(s.fromBufferAttribute(y,Z),C[$+W+0]=s.x,C[$+W+1]=s.y,C[$+W+2]=s.z,C[$+W+3]=0),x===!0&&(s.fromBufferAttribute(k,Z),C[$+W+4]=s.x,C[$+W+5]=s.y,C[$+W+6]=s.z,C[$+W+7]=0),M===!0&&(s.fromBufferAttribute(q,Z),C[$+W+8]=s.x,C[$+W+9]=s.y,C[$+W+10]=s.z,C[$+W+11]=q.itemSize===4?s.w:1)}}f={count:u,texture:T,size:new qt(A,I)},n.set(a,f),a.addEventListener("dispose",F)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let M=0;M<l.length;M++)p+=l[M];let x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function mm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var No=class extends Cn{constructor(t,e,n,s,r,o,a,c,l,h=Bs){if(h!==Bs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Bs&&(n=us),n===void 0&&h===Xs&&(n=Ws),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new Cn,Th=new No(1,1),mu=new Ao,gu=new zc,xu=new Lo,Ah=[],Eh=[],Ch=new Float32Array(16),Rh=new Float32Array(9),Ph=new Float32Array(4);function tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Ah[s];if(r===void 0&&(r=new Float32Array(s),Ah[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function We(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Xe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ta(i,t){let e=Eh[t];e===void 0&&(e=new Int32Array(t),Eh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2fv(this.addr,t),Xe(e,t)}}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(We(e,t))return;i.uniform3fv(this.addr,t),Xe(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4fv(this.addr,t),Xe(e,t)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ph.set(n),i.uniformMatrix2fv(this.addr,!1,Ph),Xe(e,n)}}function Mm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Rh.set(n),i.uniformMatrix3fv(this.addr,!1,Rh),Xe(e,n)}}function bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(We(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Xe(e,t)}else{if(We(e,n))return;Ch.set(n),i.uniformMatrix4fv(this.addr,!1,Ch),Xe(e,n)}}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2iv(this.addr,t),Xe(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3iv(this.addr,t),Xe(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4iv(this.addr,t),Xe(e,t)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(We(e,t))return;i.uniform2uiv(this.addr,t),Xe(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(We(e,t))return;i.uniform3uiv(this.addr,t),Xe(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(We(e,t))return;i.uniform4uiv(this.addr,t),Xe(e,t)}}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Th.compareFunction=lu,r=Th):r=pu,e.setTexture2D(t||r,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||gu,s)}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||xu,s)}function Dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||mu,s)}function Nm(i){switch(i){case 5126:return gm;case 35664:return xm;case 35665:return _m;case 35666:return vm;case 35674:return ym;case 35675:return Mm;case 35676:return bm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Am;case 5125:return Em;case 36294:return Cm;case 36295:return Rm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Dm}}function Fm(i,t){i.uniform1fv(this.addr,t)}function Om(i,t){let e=tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Bm(i,t){let e=tr(t,this.size,3);i.uniform3fv(this.addr,e)}function zm(i,t){let e=tr(t,this.size,4);i.uniform4fv(this.addr,e)}function km(i,t){let e=tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Vm(i,t){let e=tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hm(i,t){let e=tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Gm(i,t){i.uniform1iv(this.addr,t)}function Wm(i,t){i.uniform2iv(this.addr,t)}function Xm(i,t){i.uniform3iv(this.addr,t)}function qm(i,t){i.uniform4iv(this.addr,t)}function Ym(i,t){i.uniform1uiv(this.addr,t)}function Zm(i,t){i.uniform2uiv(this.addr,t)}function Jm(i,t){i.uniform3uiv(this.addr,t)}function $m(i,t){i.uniform4uiv(this.addr,t)}function Km(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pu,r[o])}function jm(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||gu,r[o])}function Qm(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||xu,r[o])}function t0(i,t,e){let n=this.cache,s=t.length,r=ta(e,s);We(n,r)||(i.uniform1iv(this.addr,r),Xe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||mu,r[o])}function e0(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return Bm;case 35666:return zm;case 35674:return km;case 35675:return Vm;case 35676:return Hm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return qm;case 5125:return Ym;case 36294:return Zm;case 36295:return Jm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t0}}var Hc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nm(e.type)}},Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},qa=/(\w+)(\])?(\[|\.)?/g;function Ih(i,t){i.seq.push(t),i.map[t.id]=t}function n0(i,t,e){let n=i.name,s=n.length;for(qa.lastIndex=0;;){let r=qa.exec(n),o=qa.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ih(e,l===void 0?new Hc(a,i,t):new Gc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Wc(a),Ih(e,u)),e=u}}}var ks=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Lh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var i0=37297,s0=0;function r0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function o0(i){let t=xe.getPrimaries(xe.workingColorSpace),e=xe.getPrimaries(i),n;switch(t===e?n="":t===bo&&e===Mo?n="LinearDisplayP3ToLinearSRGB":t===Mo&&e===bo&&(n="LinearSRGBToLinearDisplayP3"),i){case qi:case Qo:return[n,"LinearTransferOETF"];case ti:case El:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Uh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r0(i.getShaderSource(t),o)}else return s}function a0(i,t){let e=o0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function c0(i,t){let e;switch(t){case Lf:e="Linear";break;case Uf:e="Reinhard";break;case Df:e="Cineon";break;case Nf:e="ACESFilmic";break;case Of:e="AgX";break;case Bf:e="Neutral";break;case Ff:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var oo=new et;function l0(){xe.getLuminanceCoefficients(oo);let i=oo.x.toFixed(4),t=oo.y.toFixed(4),e=oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function u0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function yr(i){return i!==""}function Dh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var d0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(d0,m0)}var p0=new Map;function m0(i,t){let e=ee[t];if(e===void 0){let n=p0.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xc(e)}var g0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fh(i){return i.replace(g0,x0)}function x0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Jh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===uf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===di&&(t="SHADOWMAP_TYPE_VSM"),t}function v0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Gs:t="ENVMAP_TYPE_CUBE";break;case jo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function y0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function M0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case $h:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function b0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function S0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=_0(e),l=v0(e),h=y0(e),u=M0(e),f=b0(e),p=h0(e),x=u0(r),M=s.createProgram(),m,d,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(yr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(yr).join(`
`),d.length>0&&(d+=`
`)):(m=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),d=[Oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ee.tonemapping_pars_fragment:"",e.toneMapping!==zi?c0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,a0("linearToOutputTexel",e.outputColorSpace),l0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),o=Xc(o),o=Dh(o,e),o=Nh(o,e),a=Xc(a),a=Dh(a,e),a=Nh(a,e),o=Fh(o),a=Fh(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=S+m+o,A=S+d+a,I=Lh(s,s.VERTEX_SHADER,b),C=Lh(s,s.FRAGMENT_SHADER,A);s.attachShader(M,I),s.attachShader(M,C),e.index0AttributeName!==void 0?s.bindAttribLocation(M,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function T(y){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(M).trim(),q=s.getShaderInfoLog(I).trim(),$=s.getShaderInfoLog(C).trim(),Z=!0,W=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,M,I,C);else{let st=Uh(s,I,"vertex"),O=Uh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+y.name+`
Material Type: `+y.type+`

Program Info Log: `+k+`
`+st+`
`+O)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(q===""||$==="")&&(W=!1);W&&(y.diagnostics={runnable:Z,programLog:k,vertexShader:{log:q,prefix:m},fragmentShader:{log:$,prefix:d}})}s.deleteShader(I),s.deleteShader(C),L=new ks(s,M),F=f0(s,M)}let L;this.getUniforms=function(){return L===void 0&&T(this),L};let F;this.getAttributes=function(){return F===void 0&&T(this),F};let g=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return g===!1&&(g=s.getProgramParameter(M,i0)),g},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s0++,this.cacheKey=t,this.usedTimes=1,this.program=M,this.vertexShader=I,this.fragmentShader=C,this}var w0=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yc(t),e.set(t,n)),n}},Yc=class{constructor(t){this.id=w0++,this.code=t,this.usedTimes=0}};function T0(i,t,e,n,s,r,o){let a=new Co,c=new qc,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.reverseDepthBuffer,p=s.vertexTextures,x=s.precision,M={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(g){return l.add(g),g===0?"uv":`uv${g}`}function d(g,y,k,q,$){let Z=q.fog,W=$.geometry,st=g.isMeshStandardMaterial?q.environment:null,O=(g.isMeshStandardMaterial?e:t).get(g.envMap||st),j=O&&O.mapping===jo?O.image.height:null,at=M[g.type];g.precision!==null&&(x=s.getMaxPrecision(g.precision),x!==g.precision&&console.warn("THREE.WebGLProgram.getParameters:",g.precision,"not supported, using",x,"instead."));let vt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,gt=vt!==void 0?vt.length:0,ft=0;W.morphAttributes.position!==void 0&&(ft=1),W.morphAttributes.normal!==void 0&&(ft=2),W.morphAttributes.color!==void 0&&(ft=3);let V,xt,K,Y;if(at){let Ft=ei[at];V=Ft.vertexShader,xt=Ft.fragmentShader}else V=g.vertexShader,xt=g.fragmentShader,c.update(g),K=c.getVertexShaderID(g),Y=c.getFragmentShaderID(g);let ut=i.getRenderTarget(),z=$.isInstancedMesh===!0,Q=$.isBatchedMesh===!0,tt=!!g.map,E=!!g.matcap,v=!!O,N=!!g.aoMap,w=!!g.lightMap,P=!!g.bumpMap,U=!!g.normalMap,B=!!g.displacementMap,H=!!g.emissiveMap,R=!!g.metalnessMap,_=!!g.roughnessMap,X=g.anisotropy>0,ht=g.clearcoat>0,G=g.dispersion>0,it=g.iridescence>0,yt=g.sheen>0,St=g.transmission>0,Rt=X&&!!g.anisotropyMap,zt=ht&&!!g.clearcoatMap,rt=ht&&!!g.clearcoatNormalMap,ot=ht&&!!g.clearcoatRoughnessMap,At=it&&!!g.iridescenceMap,ct=it&&!!g.iridescenceThicknessMap,pt=yt&&!!g.sheenColorMap,wt=yt&&!!g.sheenRoughnessMap,Et=!!g.specularMap,Ut=!!g.specularColorMap,J=!!g.specularIntensityMap,Ct=St&&!!g.transmissionMap,mt=St&&!!g.thicknessMap,_t=!!g.gradientMap,Lt=!!g.alphaMap,Ot=g.alphaTest>0,nt=!!g.alphaHash,Tt=!!g.extensions,Pt=zi;g.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Pt=i.toneMapping);let It={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:V,fragmentShader:xt,defines:g.defines,customVertexShaderID:K,customFragmentShaderID:Y,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:x,batching:Q,batchingColor:Q&&$._colorsTexture!==null,instancing:z,instancingColor:z&&$.instanceColor!==null,instancingMorph:z&&$.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:ut===null?i.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:qi,alphaToCoverage:!!g.alphaToCoverage,map:tt,matcap:E,envMap:v,envMapMode:v&&O.mapping,envMapCubeUVHeight:j,aoMap:N,lightMap:w,bumpMap:P,normalMap:U,displacementMap:p&&B,emissiveMap:H,normalMapObjectSpace:U&&g.normalMapType===Hf,normalMapTangentSpace:U&&g.normalMapType===cu,metalnessMap:R,roughnessMap:_,anisotropy:X,anisotropyMap:Rt,clearcoat:ht,clearcoatMap:zt,clearcoatNormalMap:rt,clearcoatRoughnessMap:ot,dispersion:G,iridescence:it,iridescenceMap:At,iridescenceThicknessMap:ct,sheen:yt,sheenColorMap:pt,sheenRoughnessMap:wt,specularMap:Et,specularColorMap:Ut,specularIntensityMap:J,transmission:St,transmissionMap:Ct,thicknessMap:mt,gradientMap:_t,opaque:g.transparent===!1&&g.blending===Bi&&g.alphaToCoverage===!1,alphaMap:Lt,alphaTest:Ot,alphaHash:nt,combine:g.combine,mapUv:tt&&m(g.map.channel),aoMapUv:N&&m(g.aoMap.channel),lightMapUv:w&&m(g.lightMap.channel),bumpMapUv:P&&m(g.bumpMap.channel),normalMapUv:U&&m(g.normalMap.channel),displacementMapUv:B&&m(g.displacementMap.channel),emissiveMapUv:H&&m(g.emissiveMap.channel),metalnessMapUv:R&&m(g.metalnessMap.channel),roughnessMapUv:_&&m(g.roughnessMap.channel),anisotropyMapUv:Rt&&m(g.anisotropyMap.channel),clearcoatMapUv:zt&&m(g.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(g.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&m(g.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&m(g.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&m(g.sheenColorMap.channel),sheenRoughnessMapUv:wt&&m(g.sheenRoughnessMap.channel),specularMapUv:Et&&m(g.specularMap.channel),specularColorMapUv:Ut&&m(g.specularColorMap.channel),specularIntensityMapUv:J&&m(g.specularIntensityMap.channel),transmissionMapUv:Ct&&m(g.transmissionMap.channel),thicknessMapUv:mt&&m(g.thicknessMap.channel),alphaMapUv:Lt&&m(g.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(U||X),vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!W.attributes.uv&&(tt||Lt),fog:!!Z,useFog:g.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:g.flatShading===!0,sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:f,skinning:$.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:g.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pt,decodeVideoTexture:tt&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Ce,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xn,flipSided:g.side===vn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Tt&&g.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&g.extensions.multiDraw===!0||Q)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return It.vertexUv1s=l.has(1),It.vertexUv2s=l.has(2),It.vertexUv3s=l.has(3),l.clear(),It}function S(g){let y=[];if(g.shaderID?y.push(g.shaderID):(y.push(g.customVertexShaderID),y.push(g.customFragmentShaderID)),g.defines!==void 0)for(let k in g.defines)y.push(k),y.push(g.defines[k]);return g.isRawShaderMaterial===!1&&(b(y,g),A(y,g),y.push(i.outputColorSpace)),y.push(g.customProgramCacheKey),y.join()}function b(g,y){g.push(y.precision),g.push(y.outputColorSpace),g.push(y.envMapMode),g.push(y.envMapCubeUVHeight),g.push(y.mapUv),g.push(y.alphaMapUv),g.push(y.lightMapUv),g.push(y.aoMapUv),g.push(y.bumpMapUv),g.push(y.normalMapUv),g.push(y.displacementMapUv),g.push(y.emissiveMapUv),g.push(y.metalnessMapUv),g.push(y.roughnessMapUv),g.push(y.anisotropyMapUv),g.push(y.clearcoatMapUv),g.push(y.clearcoatNormalMapUv),g.push(y.clearcoatRoughnessMapUv),g.push(y.iridescenceMapUv),g.push(y.iridescenceThicknessMapUv),g.push(y.sheenColorMapUv),g.push(y.sheenRoughnessMapUv),g.push(y.specularMapUv),g.push(y.specularColorMapUv),g.push(y.specularIntensityMapUv),g.push(y.transmissionMapUv),g.push(y.thicknessMapUv),g.push(y.combine),g.push(y.fogExp2),g.push(y.sizeAttenuation),g.push(y.morphTargetsCount),g.push(y.morphAttributeCount),g.push(y.numDirLights),g.push(y.numPointLights),g.push(y.numSpotLights),g.push(y.numSpotLightMaps),g.push(y.numHemiLights),g.push(y.numRectAreaLights),g.push(y.numDirLightShadows),g.push(y.numPointLightShadows),g.push(y.numSpotLightShadows),g.push(y.numSpotLightShadowsWithMaps),g.push(y.numLightProbes),g.push(y.shadowMapType),g.push(y.toneMapping),g.push(y.numClippingPlanes),g.push(y.numClipIntersection),g.push(y.depthPacking)}function A(g,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),g.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.alphaToCoverage&&a.enable(20),g.push(a.mask)}function I(g){let y=M[g.type],k;if(y){let q=ei[y];k=md.clone(q.uniforms)}else k=g.uniforms;return k}function C(g,y){let k;for(let q=0,$=h.length;q<$;q++){let Z=h[q];if(Z.cacheKey===y){k=Z,++k.usedTimes;break}}return k===void 0&&(k=new S0(i,y,g,r),h.push(k)),k}function T(g){if(--g.usedTimes===0){let y=h.indexOf(g);h[y]=h[h.length-1],h.pop(),g.destroy()}}function L(g){c.remove(g)}function F(){c.dispose()}return{getParameters:d,getProgramCacheKey:S,getUniforms:I,acquireProgram:C,releaseProgram:T,releaseShaderCache:L,programs:h,dispose:F}}function A0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function E0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Bh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function zh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,f,p,x,M,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:x,renderOrder:u.renderOrder,z:M,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=x,d.renderOrder=u.renderOrder,d.z=M,d.group=m),t++,d}function a(u,f,p,x,M,m){let d=o(u,f,p,x,M,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function c(u,f,p,x,M,m){let d=o(u,f,p,x,M,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function l(u,f){e.length>1&&e.sort(u||E0),n.length>1&&n.sort(f||Bh),s.length>1&&s.sort(f||Bh)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function C0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new zh,i.set(n,[o])):s>=r.length?(o=new zh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function R0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new et,color:new Zt};break;case"SpotLight":e={position:new et,direction:new et,color:new Zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new Zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new Zt,groundColor:new Zt};break;case"RectAreaLight":e={color:new Zt,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function P0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var I0=0;function L0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function U0(i){let t=new R0,e=P0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new et);let s=new et,r=new le,o=new le;function a(l){let h=0,u=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let p=0,x=0,M=0,m=0,d=0,S=0,b=0,A=0,I=0,C=0,T=0;l.sort(L0);for(let F=0,g=l.length;F<g;F++){let y=l[F],k=y.color,q=y.intensity,$=y.distance,Z=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)h+=k.r*q,u+=k.g*q,f+=k.b*q;else if(y.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(y.sh.coefficients[W],q);T++}else if(y.isDirectionalLight){let W=t.get(y);if(W.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let st=y.shadow,O=e.get(y);O.shadowIntensity=st.intensity,O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=y.shadow.matrix,S++}n.directional[p]=W,p++}else if(y.isSpotLight){let W=t.get(y);W.position.setFromMatrixPosition(y.matrixWorld),W.color.copy(k).multiplyScalar(q),W.distance=$,W.coneCos=Math.cos(y.angle),W.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),W.decay=y.decay,n.spot[M]=W;let st=y.shadow;if(y.map&&(n.spotLightMap[I]=y.map,I++,st.updateMatrices(y),y.castShadow&&C++),n.spotLightMatrix[M]=st.matrix,y.castShadow){let O=e.get(y);O.shadowIntensity=st.intensity,O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,n.spotShadow[M]=O,n.spotShadowMap[M]=Z,A++}M++}else if(y.isRectAreaLight){let W=t.get(y);W.color.copy(k).multiplyScalar(q),W.halfWidth.set(y.width*.5,0,0),W.halfHeight.set(0,y.height*.5,0),n.rectArea[m]=W,m++}else if(y.isPointLight){let W=t.get(y);if(W.color.copy(y.color).multiplyScalar(y.intensity),W.distance=y.distance,W.decay=y.decay,y.castShadow){let st=y.shadow,O=e.get(y);O.shadowIntensity=st.intensity,O.shadowBias=st.bias,O.shadowNormalBias=st.normalBias,O.shadowRadius=st.radius,O.shadowMapSize=st.mapSize,O.shadowCameraNear=st.camera.near,O.shadowCameraFar=st.camera.far,n.pointShadow[x]=O,n.pointShadowMap[x]=Z,n.pointShadowMatrix[x]=y.shadow.matrix,b++}n.point[x]=W,x++}else if(y.isHemisphereLight){let W=t.get(y);W.skyColor.copy(y.color).multiplyScalar(q),W.groundColor.copy(y.groundColor).multiplyScalar(q),n.hemi[d]=W,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let L=n.hash;(L.directionalLength!==p||L.pointLength!==x||L.spotLength!==M||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==S||L.numPointShadows!==b||L.numSpotShadows!==A||L.numSpotMaps!==I||L.numLightProbes!==T)&&(n.directional.length=p,n.spot.length=M,n.rectArea.length=m,n.point.length=x,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=A+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,L.directionalLength=p,L.pointLength=x,L.spotLength=M,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=S,L.numPointShadows=b,L.numSpotShadows=A,L.numSpotMaps=I,L.numLightProbes=T,n.version=I0++)}function c(l,h){let u=0,f=0,p=0,x=0,M=0,m=h.matrixWorldInverse;for(let d=0,S=l.length;d<S;d++){let b=l[d];if(b.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(b.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=n.hemi[M];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),M++}}}return{setup:a,setupView:c,state:n}}function kh(i){let t=new U0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function D0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new kh(i),t.set(s,[a])):r>=o.length?(a=new kh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Zc=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},N0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,F0=`uniform sampler2D shadow_pass;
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
}`;function O0(i,t,e){let n=new Tr,s=new qt,r=new qt,o=new Le,a=new Zc({depthPacking:Vf}),c=new Jc,l={},h=e.maxTextureSize,u={[ki]:vn,[vn]:ki,[Xn]:Xn},f=new De({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:N0,fragmentShader:F0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let x=new Te;x.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new pe(x,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jh;let d=this.type;this.render=function(C,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;let F=i.getRenderTarget(),g=i.getActiveCubeFace(),y=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=d!==di&&this.type===di,$=d===di&&this.type!==di;for(let Z=0,W=C.length;Z<W;Z++){let st=C[Z],O=st.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let j=O.getFrameExtents();if(s.multiply(j),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,O.mapSize.y=r.y)),O.map===null||q===!0||$===!0){let vt=this.type!==di?{minFilter:_n,magFilter:_n}:{};O.map!==null&&O.map.dispose(),O.map=new vi(s.x,s.y,vt),O.map.texture.name=st.name+".shadowMap",O.camera.updateProjectionMatrix()}i.setRenderTarget(O.map),i.clear();let at=O.getViewportCount();for(let vt=0;vt<at;vt++){let gt=O.getViewport(vt);o.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),k.viewport(o),O.updateMatrices(st,vt),n=O.getFrustum(),A(T,L,O.camera,st,this.type)}O.isPointLightShadow!==!0&&this.type===di&&S(O,L),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(F,g,y)};function S(C,T){let L=t.update(M);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new vi(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,L,f,M,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,L,p,M,null)}function b(C,T,L,F){let g=null,y=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(y!==void 0)g=y;else if(g=L.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let k=g.uuid,q=T.uuid,$=l[k];$===void 0&&($={},l[k]=$);let Z=$[q];Z===void 0&&(Z=g.clone(),$[q]=Z,T.addEventListener("dispose",I)),g=Z}if(g.visible=T.visible,g.wireframe=T.wireframe,F===di?g.side=T.shadowSide!==null?T.shadowSide:T.side:g.side=T.shadowSide!==null?T.shadowSide:u[T.side],g.alphaMap=T.alphaMap,g.alphaTest=T.alphaTest,g.map=T.map,g.clipShadows=T.clipShadows,g.clippingPlanes=T.clippingPlanes,g.clipIntersection=T.clipIntersection,g.displacementMap=T.displacementMap,g.displacementScale=T.displacementScale,g.displacementBias=T.displacementBias,g.wireframeLinewidth=T.wireframeLinewidth,g.linewidth=T.linewidth,L.isPointLight===!0&&g.isMeshDistanceMaterial===!0){let k=i.properties.get(g);k.light=L}return g}function A(C,T,L,F,g){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&g===di)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);let q=t.update(C),$=C.material;if(Array.isArray($)){let Z=q.groups;for(let W=0,st=Z.length;W<st;W++){let O=Z[W],j=$[O.materialIndex];if(j&&j.visible){let at=b(C,j,F,g);C.onBeforeShadow(i,C,T,L,q,at,O),i.renderBufferDirect(L,null,q,at,C,O),C.onAfterShadow(i,C,T,L,q,at,O)}}}else if($.visible){let Z=b(C,$,F,g);C.onBeforeShadow(i,C,T,L,q,Z,null),i.renderBufferDirect(L,null,q,Z,C,null),C.onAfterShadow(i,C,T,L,q,Z,null)}}let k=C.children;for(let q=0,$=k.length;q<$;q++)A(k[q],T,L,F,g)}function I(C){C.target.removeEventListener("dispose",I);for(let L in l){let F=l[L],g=C.target.uuid;g in F&&(F[g].dispose(),delete F[g])}}}var B0={[Qa]:tc,[ec]:sc,[nc]:rc,[Vs]:ic,[tc]:Qa,[sc]:ec,[rc]:nc,[ic]:Vs};function z0(i){function t(){let J=!1,Ct=new Le,mt=null,_t=new Le(0,0,0,0);return{setMask:function(Lt){mt!==Lt&&!J&&(i.colorMask(Lt,Lt,Lt,Lt),mt=Lt)},setLocked:function(Lt){J=Lt},setClear:function(Lt,Ot,nt,Tt,Pt){Pt===!0&&(Lt*=Tt,Ot*=Tt,nt*=Tt),Ct.set(Lt,Ot,nt,Tt),_t.equals(Ct)===!1&&(i.clearColor(Lt,Ot,nt,Tt),_t.copy(Ct))},reset:function(){J=!1,mt=null,_t.set(-1,0,0,0)}}}function e(){let J=!1,Ct=!1,mt=null,_t=null,Lt=null;return{setReversed:function(Ot){Ct=Ot},setTest:function(Ot){Ot?K(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(Ot){mt!==Ot&&!J&&(i.depthMask(Ot),mt=Ot)},setFunc:function(Ot){if(Ct&&(Ot=B0[Ot]),_t!==Ot){switch(Ot){case Qa:i.depthFunc(i.NEVER);break;case tc:i.depthFunc(i.ALWAYS);break;case ec:i.depthFunc(i.LESS);break;case Vs:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_t=Ot}},setLocked:function(Ot){J=Ot},setClear:function(Ot){Lt!==Ot&&(i.clearDepth(Ot),Lt=Ot)},reset:function(){J=!1,mt=null,_t=null,Lt=null}}}function n(){let J=!1,Ct=null,mt=null,_t=null,Lt=null,Ot=null,nt=null,Tt=null,Pt=null;return{setTest:function(It){J||(It?K(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(It){Ct!==It&&!J&&(i.stencilMask(It),Ct=It)},setFunc:function(It,Ft,Xt){(mt!==It||_t!==Ft||Lt!==Xt)&&(i.stencilFunc(It,Ft,Xt),mt=It,_t=Ft,Lt=Xt)},setOp:function(It,Ft,Xt){(Ot!==It||nt!==Ft||Tt!==Xt)&&(i.stencilOp(It,Ft,Xt),Ot=It,nt=Ft,Tt=Xt)},setLocked:function(It){J=It},setClear:function(It){Pt!==It&&(i.clearStencil(It),Pt=It)},reset:function(){J=!1,Ct=null,mt=null,_t=null,Lt=null,Ot=null,nt=null,Tt=null,Pt=null}}}let s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,f=[],p=null,x=!1,M=null,m=null,d=null,S=null,b=null,A=null,I=null,C=new Zt(0,0,0),T=0,L=!1,F=null,g=null,y=null,k=null,q=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,W=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(st)[1]),Z=W>=1):st.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),Z=W>=2);let O=null,j={},at=i.getParameter(i.SCISSOR_BOX),vt=i.getParameter(i.VIEWPORT),gt=new Le().fromArray(at),ft=new Le().fromArray(vt);function V(J,Ct,mt,_t){let Lt=new Uint8Array(4),Ot=i.createTexture();i.bindTexture(J,Ot),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<mt;nt++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Ct,0,i.RGBA,1,1,_t,0,i.RGBA,i.UNSIGNED_BYTE,Lt):i.texImage2D(Ct+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Lt);return Ot}let xt={};xt[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),K(i.DEPTH_TEST),r.setFunc(Vs),w(!1),P(Yl),K(i.CULL_FACE),v(Oi);function K(J){l[J]!==!0&&(i.enable(J),l[J]=!0)}function Y(J){l[J]!==!1&&(i.disable(J),l[J]=!1)}function ut(J,Ct){return h[J]!==Ct?(i.bindFramebuffer(J,Ct),h[J]=Ct,J===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=Ct),J===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=Ct),!0):!1}function z(J,Ct){let mt=f,_t=!1;if(J){mt=u.get(Ct),mt===void 0&&(mt=[],u.set(Ct,mt));let Lt=J.textures;if(mt.length!==Lt.length||mt[0]!==i.COLOR_ATTACHMENT0){for(let Ot=0,nt=Lt.length;Ot<nt;Ot++)mt[Ot]=i.COLOR_ATTACHMENT0+Ot;mt.length=Lt.length,_t=!0}}else mt[0]!==i.BACK&&(mt[0]=i.BACK,_t=!0);_t&&i.drawBuffers(mt)}function Q(J){return p!==J?(i.useProgram(J),p=J,!0):!1}let tt={[os]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};tt[mf]=i.MIN,tt[gf]=i.MAX;let E={[xf]:i.ZERO,[_f]:i.ONE,[vf]:i.SRC_COLOR,[Ka]:i.SRC_ALPHA,[Tf]:i.SRC_ALPHA_SATURATE,[Sf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[ja]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[bf]:i.ONE_MINUS_DST_ALPHA,[Af]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Cf]:i.CONSTANT_ALPHA,[Rf]:i.ONE_MINUS_CONSTANT_ALPHA};function v(J,Ct,mt,_t,Lt,Ot,nt,Tt,Pt,It){if(J===Oi){x===!0&&(Y(i.BLEND),x=!1);return}if(x===!1&&(K(i.BLEND),x=!0),J!==ff){if(J!==M||It!==L){if((m!==os||b!==os)&&(i.blendEquation(i.FUNC_ADD),m=os,b=os),It)switch(J){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.ONE,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xi:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}d=null,S=null,A=null,I=null,C.set(0,0,0),T=0,M=J,L=It}return}Lt=Lt||Ct,Ot=Ot||mt,nt=nt||_t,(Ct!==m||Lt!==b)&&(i.blendEquationSeparate(tt[Ct],tt[Lt]),m=Ct,b=Lt),(mt!==d||_t!==S||Ot!==A||nt!==I)&&(i.blendFuncSeparate(E[mt],E[_t],E[Ot],E[nt]),d=mt,S=_t,A=Ot,I=nt),(Tt.equals(C)===!1||Pt!==T)&&(i.blendColor(Tt.r,Tt.g,Tt.b,Pt),C.copy(Tt),T=Pt),M=J,L=!1}function N(J,Ct){J.side===Xn?Y(i.CULL_FACE):K(i.CULL_FACE);let mt=J.side===vn;Ct&&(mt=!mt),w(mt),J.blending===Bi&&J.transparent===!1?v(Oi):v(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),r.setFunc(J.depthFunc),r.setTest(J.depthTest),r.setMask(J.depthWrite),s.setMask(J.colorWrite);let _t=J.stencilWrite;o.setTest(_t),_t&&(o.setMask(J.stencilWriteMask),o.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),o.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),B(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function w(J){F!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),F=J)}function P(J){J!==lf?(K(i.CULL_FACE),J!==g&&(J===Yl?i.cullFace(i.BACK):J===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),g=J}function U(J){J!==y&&(Z&&i.lineWidth(J),y=J)}function B(J,Ct,mt){J?(K(i.POLYGON_OFFSET_FILL),(k!==Ct||q!==mt)&&(i.polygonOffset(Ct,mt),k=Ct,q=mt)):Y(i.POLYGON_OFFSET_FILL)}function H(J){J?K(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function R(J){J===void 0&&(J=i.TEXTURE0+$-1),O!==J&&(i.activeTexture(J),O=J)}function _(J,Ct,mt){mt===void 0&&(O===null?mt=i.TEXTURE0+$-1:mt=O);let _t=j[mt];_t===void 0&&(_t={type:void 0,texture:void 0},j[mt]=_t),(_t.type!==J||_t.texture!==Ct)&&(O!==mt&&(i.activeTexture(mt),O=mt),i.bindTexture(J,Ct||xt[J]),_t.type=J,_t.texture=Ct)}function X(){let J=j[O];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function G(){try{i.compressedTexImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ot(){try{i.texImage2D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function At(){try{i.texImage3D.apply(i,arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function ct(J){gt.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),gt.copy(J))}function pt(J){ft.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),ft.copy(J))}function wt(J,Ct){let mt=c.get(Ct);mt===void 0&&(mt=new WeakMap,c.set(Ct,mt));let _t=mt.get(J);_t===void 0&&(_t=i.getUniformBlockIndex(Ct,J.name),mt.set(J,_t))}function Et(J,Ct){let _t=c.get(Ct).get(J);a.get(Ct)!==_t&&(i.uniformBlockBinding(Ct,_t,J.__bindingPointIndex),a.set(Ct,_t))}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},O=null,j={},h={},u=new WeakMap,f=[],p=null,x=!1,M=null,m=null,d=null,S=null,b=null,A=null,I=null,C=new Zt(0,0,0),T=0,L=!1,F=null,g=null,y=null,k=null,q=null,gt.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:K,disable:Y,bindFramebuffer:ut,drawBuffers:z,useProgram:Q,setBlending:v,setMaterial:N,setFlipSided:w,setCullFace:P,setLineWidth:U,setPolygonOffset:B,setScissorTest:H,activeTexture:R,bindTexture:_,unbindTexture:X,compressedTexImage2D:ht,compressedTexImage3D:G,texImage2D:ot,texImage3D:At,updateUBOMapping:wt,uniformBlockBinding:Et,texStorage2D:zt,texStorage3D:rt,texSubImage2D:it,texSubImage3D:yt,compressedTexSubImage2D:St,compressedTexSubImage3D:Rt,scissor:ct,viewport:pt,reset:Ut}}function Vh(i,t,e,n){let s=k0(n);switch(e){case nu:return i*t;case su:return i*t;case ru:return i*t*2;case Sl:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case ou:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case iu:return i*t*3/s.components*s.byteLength;case qn:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case fo:case po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hc:case fc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case uc:return Math.max(i,8)*Math.max(t,8)/2;case dc:case pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ec:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Cc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Rc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case xo:case Pc:case Ic:return Math.ceil(i/4)*Math.ceil(t/4)*16;case au:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Uc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function k0(i){switch(i){case _i:case Qh:return{byteLength:1,components:1};case wr:case tu:case Er:return{byteLength:2,components:1};case Ml:case bl:return{byteLength:2,components:4};case us:case yl:case ni:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function V0(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(R,_){return p?new OffscreenCanvas(R,_):wo("canvas")}function M(R,_,X){let ht=1,G=H(R);if((G.width>X||G.height>X)&&(ht=X/Math.max(G.width,G.height)),ht<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let it=Math.floor(ht*G.width),yt=Math.floor(ht*G.height);u===void 0&&(u=x(it,yt));let St=_?x(it,yt):u;return St.width=it,St.height=yt,St.getContext("2d").drawImage(R,0,0,it,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+G.width+"x"+G.height+") to ("+it+"x"+yt+")."),St}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+G.width+"x"+G.height+")."),R;return R}function m(R){return R.generateMipmaps&&R.minFilter!==_n&&R.minFilter!==dn}function d(R){i.generateMipmap(R)}function S(R,_,X,ht,G=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let it=_;if(_===i.RED&&(X===i.FLOAT&&(it=i.R32F),X===i.HALF_FLOAT&&(it=i.R16F),X===i.UNSIGNED_BYTE&&(it=i.R8)),_===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.R8UI),X===i.UNSIGNED_SHORT&&(it=i.R16UI),X===i.UNSIGNED_INT&&(it=i.R32UI),X===i.BYTE&&(it=i.R8I),X===i.SHORT&&(it=i.R16I),X===i.INT&&(it=i.R32I)),_===i.RG&&(X===i.FLOAT&&(it=i.RG32F),X===i.HALF_FLOAT&&(it=i.RG16F),X===i.UNSIGNED_BYTE&&(it=i.RG8)),_===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RG8UI),X===i.UNSIGNED_SHORT&&(it=i.RG16UI),X===i.UNSIGNED_INT&&(it=i.RG32UI),X===i.BYTE&&(it=i.RG8I),X===i.SHORT&&(it=i.RG16I),X===i.INT&&(it=i.RG32I)),_===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGB8UI),X===i.UNSIGNED_SHORT&&(it=i.RGB16UI),X===i.UNSIGNED_INT&&(it=i.RGB32UI),X===i.BYTE&&(it=i.RGB8I),X===i.SHORT&&(it=i.RGB16I),X===i.INT&&(it=i.RGB32I)),_===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),X===i.UNSIGNED_INT&&(it=i.RGBA32UI),X===i.BYTE&&(it=i.RGBA8I),X===i.SHORT&&(it=i.RGBA16I),X===i.INT&&(it=i.RGBA32I)),_===i.RGB&&X===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),_===i.RGBA){let yt=G?yo:xe.getTransfer(ht);X===i.FLOAT&&(it=i.RGBA32F),X===i.HALF_FLOAT&&(it=i.RGBA16F),X===i.UNSIGNED_BYTE&&(it=yt===Ce?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function b(R,_){let X;return R?_===null||_===us||_===Ws?X=i.DEPTH24_STENCIL8:_===ni?X=i.DEPTH32F_STENCIL8:_===wr&&(X=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===us||_===Ws?X=i.DEPTH_COMPONENT24:_===ni?X=i.DEPTH_COMPONENT32F:_===wr&&(X=i.DEPTH_COMPONENT16),X}function A(R,_){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==_n&&R.minFilter!==dn?Math.log2(Math.max(_.width,_.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?_.mipmaps.length:1}function I(R){let _=R.target;_.removeEventListener("dispose",I),T(_),_.isVideoTexture&&h.delete(_)}function C(R){let _=R.target;_.removeEventListener("dispose",C),F(_)}function T(R){let _=n.get(R);if(_.__webglInit===void 0)return;let X=R.source,ht=f.get(X);if(ht){let G=ht[_.__cacheKey];G.usedTimes--,G.usedTimes===0&&L(R),Object.keys(ht).length===0&&f.delete(X)}n.remove(R)}function L(R){let _=n.get(R);i.deleteTexture(_.__webglTexture);let X=R.source,ht=f.get(X);delete ht[_.__cacheKey],o.memory.textures--}function F(R){let _=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(_.__webglFramebuffer[ht]))for(let G=0;G<_.__webglFramebuffer[ht].length;G++)i.deleteFramebuffer(_.__webglFramebuffer[ht][G]);else i.deleteFramebuffer(_.__webglFramebuffer[ht]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[ht])}else{if(Array.isArray(_.__webglFramebuffer))for(let ht=0;ht<_.__webglFramebuffer.length;ht++)i.deleteFramebuffer(_.__webglFramebuffer[ht]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let ht=0;ht<_.__webglColorRenderbuffer.length;ht++)_.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[ht]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let X=R.textures;for(let ht=0,G=X.length;ht<G;ht++){let it=n.get(X[ht]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),o.memory.textures--),n.remove(X[ht])}n.remove(R)}let g=0;function y(){g=0}function k(){let R=g;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),g+=1,R}function q(R){let _=[];return _.push(R.wrapS),_.push(R.wrapT),_.push(R.wrapR||0),_.push(R.magFilter),_.push(R.minFilter),_.push(R.anisotropy),_.push(R.internalFormat),_.push(R.format),_.push(R.type),_.push(R.generateMipmaps),_.push(R.premultiplyAlpha),_.push(R.flipY),_.push(R.unpackAlignment),_.push(R.colorSpace),_.join()}function $(R,_){let X=n.get(R);if(R.isVideoTexture&&U(R),R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){let ht=R.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ft(X,R,_);return}}e.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+_)}function Z(R,_){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ft(X,R,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+_)}function W(R,_){let X=n.get(R);if(R.version>0&&X.__version!==R.version){ft(X,R,_);return}e.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+_)}function st(R,_){let X=n.get(R);if(R.version>0&&X.__version!==R.version){V(X,R,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+_)}let O={[hs]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[cc]:i.MIRRORED_REPEAT},j={[_n]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[dn]:i.LINEAR,[ga]:i.LINEAR_MIPMAP_NEAREST,[mi]:i.LINEAR_MIPMAP_LINEAR},at={[Gf]:i.NEVER,[Jf]:i.ALWAYS,[Wf]:i.LESS,[lu]:i.LEQUAL,[Xf]:i.EQUAL,[Zf]:i.GEQUAL,[qf]:i.GREATER,[Yf]:i.NOTEQUAL};function vt(R,_){if(_.type===ni&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===dn||_.magFilter===ga||_.magFilter===kr||_.magFilter===mi||_.minFilter===dn||_.minFilter===ga||_.minFilter===kr||_.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,O[_.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,O[_.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,O[_.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,j[_.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,j[_.minFilter]),_.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===_n||_.minFilter!==kr&&_.minFilter!==mi||_.type===ni&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let X=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function gt(R,_){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,_.addEventListener("dispose",I));let ht=_.source,G=f.get(ht);G===void 0&&(G={},f.set(ht,G));let it=q(_);if(it!==R.__cacheKey){G[it]===void 0&&(G[it]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),G[it].usedTimes++;let yt=G[R.__cacheKey];yt!==void 0&&(G[R.__cacheKey].usedTimes--,yt.usedTimes===0&&L(_)),R.__cacheKey=it,R.__webglTexture=G[it].texture}return X}function ft(R,_,X){let ht=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ht=i.TEXTURE_3D);let G=gt(R,_),it=_.source;e.bindTexture(ht,R.__webglTexture,i.TEXTURE0+X);let yt=n.get(it);if(it.version!==yt.__version||G===!0){e.activeTexture(i.TEXTURE0+X);let St=xe.getPrimaries(xe.workingColorSpace),Rt=_.colorSpace===Fi?null:xe.getPrimaries(_.colorSpace),zt=_.colorSpace===Fi||St===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let rt=M(_.image,!1,s.maxTextureSize);rt=B(_,rt);let ot=r.convert(_.format,_.colorSpace),At=r.convert(_.type),ct=S(_.internalFormat,ot,At,_.colorSpace,_.isVideoTexture);vt(ht,_);let pt,wt=_.mipmaps,Et=_.isVideoTexture!==!0,Ut=yt.__version===void 0||G===!0,J=it.dataReady,Ct=A(_,rt);if(_.isDepthTexture)ct=b(_.format===Xs,_.type),Ut&&(Et?e.texStorage2D(i.TEXTURE_2D,1,ct,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,ct,rt.width,rt.height,0,ot,At,null));else if(_.isDataTexture)if(wt.length>0){Et&&Ut&&e.texStorage2D(i.TEXTURE_2D,Ct,ct,wt[0].width,wt[0].height);for(let mt=0,_t=wt.length;mt<_t;mt++)pt=wt[mt],Et?J&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,pt.width,pt.height,ot,At,pt.data):e.texImage2D(i.TEXTURE_2D,mt,ct,pt.width,pt.height,0,ot,At,pt.data);_.generateMipmaps=!1}else Et?(Ut&&e.texStorage2D(i.TEXTURE_2D,Ct,ct,rt.width,rt.height),J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,ot,At,rt.data)):e.texImage2D(i.TEXTURE_2D,0,ct,rt.width,rt.height,0,ot,At,rt.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Et&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ct,wt[0].width,wt[0].height,rt.depth);for(let mt=0,_t=wt.length;mt<_t;mt++)if(pt=wt[mt],_.format!==qn)if(ot!==null)if(Et){if(J)if(_.layerUpdates.size>0){let Lt=Vh(pt.width,pt.height,_.format,_.type);for(let Ot of _.layerUpdates){let nt=pt.data.subarray(Ot*Lt/pt.data.BYTES_PER_ELEMENT,(Ot+1)*Lt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,Ot,pt.width,pt.height,1,ot,nt,0,0)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,pt.width,pt.height,rt.depth,ot,pt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,mt,ct,pt.width,pt.height,rt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?J&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,mt,0,0,0,pt.width,pt.height,rt.depth,ot,At,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,mt,ct,pt.width,pt.height,rt.depth,0,ot,At,pt.data)}else{Et&&Ut&&e.texStorage2D(i.TEXTURE_2D,Ct,ct,wt[0].width,wt[0].height);for(let mt=0,_t=wt.length;mt<_t;mt++)pt=wt[mt],_.format!==qn?ot!==null?Et?J&&e.compressedTexSubImage2D(i.TEXTURE_2D,mt,0,0,pt.width,pt.height,ot,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,mt,ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?J&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,pt.width,pt.height,ot,At,pt.data):e.texImage2D(i.TEXTURE_2D,mt,ct,pt.width,pt.height,0,ot,At,pt.data)}else if(_.isDataArrayTexture)if(Et){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ct,ct,rt.width,rt.height,rt.depth),J)if(_.layerUpdates.size>0){let mt=Vh(rt.width,rt.height,_.format,_.type);for(let _t of _.layerUpdates){let Lt=rt.data.subarray(_t*mt/rt.data.BYTES_PER_ELEMENT,(_t+1)*mt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,_t,rt.width,rt.height,1,ot,At,Lt)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,ot,At,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,rt.width,rt.height,rt.depth,0,ot,At,rt.data);else if(_.isData3DTexture)Et?(Ut&&e.texStorage3D(i.TEXTURE_3D,Ct,ct,rt.width,rt.height,rt.depth),J&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,ot,At,rt.data)):e.texImage3D(i.TEXTURE_3D,0,ct,rt.width,rt.height,rt.depth,0,ot,At,rt.data);else if(_.isFramebufferTexture){if(Ut)if(Et)e.texStorage2D(i.TEXTURE_2D,Ct,ct,rt.width,rt.height);else{let mt=rt.width,_t=rt.height;for(let Lt=0;Lt<Ct;Lt++)e.texImage2D(i.TEXTURE_2D,Lt,ct,mt,_t,0,ot,At,null),mt>>=1,_t>>=1}}else if(wt.length>0){if(Et&&Ut){let mt=H(wt[0]);e.texStorage2D(i.TEXTURE_2D,Ct,ct,mt.width,mt.height)}for(let mt=0,_t=wt.length;mt<_t;mt++)pt=wt[mt],Et?J&&e.texSubImage2D(i.TEXTURE_2D,mt,0,0,ot,At,pt):e.texImage2D(i.TEXTURE_2D,mt,ct,ot,At,pt);_.generateMipmaps=!1}else if(Et){if(Ut){let mt=H(rt);e.texStorage2D(i.TEXTURE_2D,Ct,ct,mt.width,mt.height)}J&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,At,rt)}else e.texImage2D(i.TEXTURE_2D,0,ct,ot,At,rt);m(_)&&d(ht),yt.__version=it.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function V(R,_,X){if(_.image.length!==6)return;let ht=gt(R,_),G=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+X);let it=n.get(G);if(G.version!==it.__version||ht===!0){e.activeTexture(i.TEXTURE0+X);let yt=xe.getPrimaries(xe.workingColorSpace),St=_.colorSpace===Fi?null:xe.getPrimaries(_.colorSpace),Rt=_.colorSpace===Fi||yt===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let zt=_.isCompressedTexture||_.image[0].isCompressedTexture,rt=_.image[0]&&_.image[0].isDataTexture,ot=[];for(let _t=0;_t<6;_t++)!zt&&!rt?ot[_t]=M(_.image[_t],!0,s.maxCubemapSize):ot[_t]=rt?_.image[_t].image:_.image[_t],ot[_t]=B(_,ot[_t]);let At=ot[0],ct=r.convert(_.format,_.colorSpace),pt=r.convert(_.type),wt=S(_.internalFormat,ct,pt,_.colorSpace),Et=_.isVideoTexture!==!0,Ut=it.__version===void 0||ht===!0,J=G.dataReady,Ct=A(_,At);vt(i.TEXTURE_CUBE_MAP,_);let mt;if(zt){Et&&Ut&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,wt,At.width,At.height);for(let _t=0;_t<6;_t++){mt=ot[_t].mipmaps;for(let Lt=0;Lt<mt.length;Lt++){let Ot=mt[Lt];_.format!==qn?ct!==null?Et?J&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,0,0,Ot.width,Ot.height,ct,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,wt,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Et?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,0,0,Ot.width,Ot.height,ct,pt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt,wt,Ot.width,Ot.height,0,ct,pt,Ot.data)}}}else{if(mt=_.mipmaps,Et&&Ut){mt.length>0&&Ct++;let _t=H(ot[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ct,wt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(rt){Et?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ot[_t].width,ot[_t].height,ct,pt,ot[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,ot[_t].width,ot[_t].height,0,ct,pt,ot[_t].data);for(let Lt=0;Lt<mt.length;Lt++){let nt=mt[Lt].image[_t].image;Et?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,0,0,nt.width,nt.height,ct,pt,nt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,wt,nt.width,nt.height,0,ct,pt,nt.data)}}else{Et?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,ct,pt,ot[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,wt,ct,pt,ot[_t]);for(let Lt=0;Lt<mt.length;Lt++){let Ot=mt[Lt];Et?J&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,0,0,ct,pt,Ot.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Lt+1,wt,ct,pt,Ot.image[_t])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),it.__version=G.version,_.onUpdate&&_.onUpdate(_)}R.__version=_.version}function xt(R,_,X,ht,G,it){let yt=r.convert(X.format,X.colorSpace),St=r.convert(X.type),Rt=S(X.internalFormat,yt,St,X.colorSpace);if(!n.get(_).__hasExternalTextures){let rt=Math.max(1,_.width>>it),ot=Math.max(1,_.height>>it);G===i.TEXTURE_3D||G===i.TEXTURE_2D_ARRAY?e.texImage3D(G,it,Rt,rt,ot,_.depth,0,yt,St,null):e.texImage2D(G,it,Rt,rt,ot,0,yt,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),P(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,G,n.get(X).__webglTexture,0,w(_)):(G===i.TEXTURE_2D||G>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&G<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,G,n.get(X).__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(R,_,X){if(i.bindRenderbuffer(i.RENDERBUFFER,R),_.depthBuffer){let ht=_.depthTexture,G=ht&&ht.isDepthTexture?ht.type:null,it=b(_.stencilBuffer,G),yt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=w(_);P(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,it,_.width,_.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,it,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,it,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,R)}else{let ht=_.textures;for(let G=0;G<ht.length;G++){let it=ht[G],yt=r.convert(it.format,it.colorSpace),St=r.convert(it.type),Rt=S(it.internalFormat,yt,St,it.colorSpace),zt=w(_);X&&P(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Rt,_.width,_.height):P(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,Rt,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(R,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(_.depthTexture).__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),$(_.depthTexture,0);let ht=n.get(_.depthTexture).__webglTexture,G=w(_);if(_.depthTexture.format===Bs)P(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ht,0);else if(_.depthTexture.format===Xs)P(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ht,0);else throw new Error("Unknown depthTexture format")}function ut(R){let _=n.get(R),X=R.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==R.depthTexture){let ht=R.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ht){let G=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ht.removeEventListener("dispose",G)};ht.addEventListener("dispose",G),_.__depthDisposeCallback=G}_.__boundDepthTexture=ht}if(R.depthTexture&&!_.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");Y(_.__webglFramebuffer,R)}else if(X){_.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[ht]),_.__webglDepthbuffer[ht]===void 0)_.__webglDepthbuffer[ht]=i.createRenderbuffer(),K(_.__webglDepthbuffer[ht],R,!1);else{let G=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=_.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,G,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),K(_.__webglDepthbuffer,R,!1);else{let ht=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,G)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function z(R,_,X){let ht=n.get(R);_!==void 0&&xt(ht.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ut(R)}function Q(R){let _=R.texture,X=n.get(R),ht=n.get(_);R.addEventListener("dispose",C);let G=R.textures,it=R.isWebGLCubeRenderTarget===!0,yt=G.length>1;if(yt||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=_.version,o.memory.textures++),it){X.__webglFramebuffer=[];for(let St=0;St<6;St++)if(_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer[St]=[];for(let Rt=0;Rt<_.mipmaps.length;Rt++)X.__webglFramebuffer[St][Rt]=i.createFramebuffer()}else X.__webglFramebuffer[St]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){X.__webglFramebuffer=[];for(let St=0;St<_.mipmaps.length;St++)X.__webglFramebuffer[St]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(yt)for(let St=0,Rt=G.length;St<Rt;St++){let zt=n.get(G[St]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&P(R)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let St=0;St<G.length;St++){let Rt=G[St];X.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[St]);let zt=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),ot=S(Rt.internalFormat,zt,rt,Rt.colorSpace,R.isXRRenderTarget===!0),At=w(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ot,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,X.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),K(X.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),vt(i.TEXTURE_CUBE_MAP,_);for(let St=0;St<6;St++)if(_.mipmaps&&_.mipmaps.length>0)for(let Rt=0;Rt<_.mipmaps.length;Rt++)xt(X.__webglFramebuffer[St][Rt],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Rt);else xt(X.__webglFramebuffer[St],R,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(_)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let St=0,Rt=G.length;St<Rt;St++){let zt=G[St],rt=n.get(zt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),vt(i.TEXTURE_2D,zt),xt(X.__webglFramebuffer,R,zt,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(zt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(St=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,ht.__webglTexture),vt(St,_),_.mipmaps&&_.mipmaps.length>0)for(let Rt=0;Rt<_.mipmaps.length;Rt++)xt(X.__webglFramebuffer[Rt],R,_,i.COLOR_ATTACHMENT0,St,Rt);else xt(X.__webglFramebuffer,R,_,i.COLOR_ATTACHMENT0,St,0);m(_)&&d(St),e.unbindTexture()}R.depthBuffer&&ut(R)}function tt(R){let _=R.textures;for(let X=0,ht=_.length;X<ht;X++){let G=_[X];if(m(G)){let it=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,yt=n.get(G).__webglTexture;e.bindTexture(it,yt),d(it),e.unbindTexture()}}}let E=[],v=[];function N(R){if(R.samples>0){if(P(R)===!1){let _=R.textures,X=R.width,ht=R.height,G=i.COLOR_BUFFER_BIT,it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(R),St=_.length>1;if(St)for(let Rt=0;Rt<_.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Rt=0;Rt<_.length;Rt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(G|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(G|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);let zt=n.get(_[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,X,ht,0,0,X,ht,G,i.NEAREST),c===!0&&(E.length=0,v.length=0,E.push(i.COLOR_ATTACHMENT0+Rt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(E.push(it),v.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,v)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,E))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Rt=0;Rt<_.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Rt]);let zt=n.get(_[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let _=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function w(R){return Math.min(s.maxSamples,R.samples)}function P(R){let _=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function U(R){let _=o.render.frame;h.get(R)!==_&&(h.set(R,_),R.update())}function B(R,_){let X=R.colorSpace,ht=R.format,G=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==qi&&X!==Fi&&(xe.getTransfer(X)===Ce?(ht!==qn||G!==_i)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),_}function H(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=y,this.setTexture2D=$,this.setTexture2DArray=Z,this.setTexture3D=W,this.setTextureCube=st,this.rebindTextures=z,this.setupRenderTarget=Q,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=N,this.setupDepthRenderbuffer=ut,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=P}function H0(i,t){function e(n,s=Fi){let r,o=xe.getTransfer(s);if(n===_i)return i.UNSIGNED_BYTE;if(n===Ml)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qh)return i.BYTE;if(n===tu)return i.SHORT;if(n===wr)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===us)return i.UNSIGNED_INT;if(n===ni)return i.FLOAT;if(n===Er)return i.HALF_FLOAT;if(n===nu)return i.ALPHA;if(n===iu)return i.RGB;if(n===qn)return i.RGBA;if(n===su)return i.LUMINANCE;if(n===ru)return i.LUMINANCE_ALPHA;if(n===Bs)return i.DEPTH_COMPONENT;if(n===Xs)return i.DEPTH_STENCIL;if(n===Sl)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===ou)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===fo||n===po||n===mo||n===go)if(o===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===hc||n===uc||n===fc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dc||n===pc||n===mc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dc||n===pc)return o===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===mc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gc||n===xc||n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===wc||n===Tc||n===Ac||n===Ec||n===Cc||n===Rc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Mc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ac)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ec)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rc)return o===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xo||n===Pc||n===Ic)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xo)return o===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ic)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===au||n===Lc||n===Uc||n===Dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ws?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var $c=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ve=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},G0={type:"move"},Mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let M of t.hand.values()){let m=e.getJointPose(M,n),d=this._getHandJoint(l,M);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,x=.005;l.inputState.pinching&&f>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(G0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},W0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X0=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new De({vertexShader:W0,fragmentShader:X0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,p=null,x=null,M=new Kc,m=e.getContextAttributes(),d=null,S=null,b=[],A=[],I=new qt,C=null,T=new Ke;T.layers.enable(1),T.viewport=new Le;let L=new Ke;L.layers.enable(2),L.viewport=new Le;let F=[T,L],g=new $c;g.layers.enable(1),g.layers.enable(2);let y=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let xt=b[V];return xt===void 0&&(xt=new Mr,b[V]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(V){let xt=b[V];return xt===void 0&&(xt=new Mr,b[V]=xt),xt.getGripSpace()},this.getHand=function(V){let xt=b[V];return xt===void 0&&(xt=new Mr,b[V]=xt),xt.getHandSpace()};function q(V){let xt=A.indexOf(V.inputSource);if(xt===-1)return;let K=b[xt];K!==void 0&&(K.update(V.inputSource,V.frame,l||o),K.dispatchEvent({type:V.type,data:V.inputSource}))}function $(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",Z);for(let V=0;V<b.length;V++){let xt=A[V];xt!==null&&(A[V]=null,b[V].disconnect(xt))}y=null,k=null,M.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,S=null,ft.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",$),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){let xt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new vi(p.framebufferWidth,p.framebufferHeight,{format:qn,type:_i,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let xt=null,K=null,Y=null;m.depth&&(Y=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=m.stencil?Xs:Bs,K=m.stencil?Ws:us);let ut={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new vi(f.textureWidth,f.textureHeight,{format:qn,type:_i,depthTexture:new No(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ft.setContext(s),ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Z(V){for(let xt=0;xt<V.removed.length;xt++){let K=V.removed[xt],Y=A.indexOf(K);Y>=0&&(A[Y]=null,b[Y].disconnect(K))}for(let xt=0;xt<V.added.length;xt++){let K=V.added[xt],Y=A.indexOf(K);if(Y===-1){for(let z=0;z<b.length;z++)if(z>=A.length){A.push(K),Y=z;break}else if(A[z]===null){A[z]=K,Y=z;break}if(Y===-1)break}let ut=b[Y];ut&&ut.connect(K)}}let W=new et,st=new et;function O(V,xt,K){W.setFromMatrixPosition(xt.matrixWorld),st.setFromMatrixPosition(K.matrixWorld);let Y=W.distanceTo(st),ut=xt.projectionMatrix.elements,z=K.projectionMatrix.elements,Q=ut[14]/(ut[10]-1),tt=ut[14]/(ut[10]+1),E=(ut[9]+1)/ut[5],v=(ut[9]-1)/ut[5],N=(ut[8]-1)/ut[0],w=(z[8]+1)/z[0],P=Q*N,U=Q*w,B=Y/(-N+w),H=B*-N;if(xt.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(H),V.translateZ(B),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ut[10]===-1)V.projectionMatrix.copy(xt.projectionMatrix),V.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{let R=Q+B,_=tt+B,X=P-H,ht=U+(Y-H),G=E*tt/_*R,it=v*tt/_*R;V.projectionMatrix.makePerspective(X,ht,G,it,R,_),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function j(V,xt){xt===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(xt.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let xt=V.near,K=V.far;M.texture!==null&&(M.depthNear>0&&(xt=M.depthNear),M.depthFar>0&&(K=M.depthFar)),g.near=L.near=T.near=xt,g.far=L.far=T.far=K,(y!==g.near||k!==g.far)&&(s.updateRenderState({depthNear:g.near,depthFar:g.far}),y=g.near,k=g.far);let Y=V.parent,ut=g.cameras;j(g,Y);for(let z=0;z<ut.length;z++)j(ut[z],Y);ut.length===2?O(g,T,L):g.projectionMatrix.copy(T.projectionMatrix),at(V,g,Y)};function at(V,xt,K){K===null?V.matrix.copy(xt.matrixWorld):(V.matrix.copy(K.matrixWorld),V.matrix.invert(),V.matrix.multiply(xt.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(xt.projectionMatrix),V.projectionMatrixInverse.copy(xt.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Fc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return g},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=V)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(g)};let vt=null;function gt(V,xt){if(h=xt.getViewerPose(l||o),x=xt,h!==null){let K=h.views;p!==null&&(t.setRenderTargetFramebuffer(S,p.framebuffer),t.setRenderTarget(S));let Y=!1;K.length!==g.cameras.length&&(g.cameras.length=0,Y=!0);for(let z=0;z<K.length;z++){let Q=K[z],tt=null;if(p!==null)tt=p.getViewport(Q);else{let v=u.getViewSubImage(f,Q);tt=v.viewport,z===0&&(t.setRenderTargetTextures(S,v.colorTexture,f.ignoreDepthValues?void 0:v.depthStencilTexture),t.setRenderTarget(S))}let E=F[z];E===void 0&&(E=new Ke,E.layers.enable(z),E.viewport=new Le,F[z]=E),E.matrix.fromArray(Q.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.projectionMatrix.fromArray(Q.projectionMatrix),E.projectionMatrixInverse.copy(E.projectionMatrix).invert(),E.viewport.set(tt.x,tt.y,tt.width,tt.height),z===0&&(g.matrix.copy(E.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale)),Y===!0&&g.cameras.push(E)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){let z=u.getDepthInformation(K[0]);z&&z.isValid&&z.texture&&M.init(t,z,s.renderState)}}for(let K=0;K<b.length;K++){let Y=A[K],ut=b[K];Y!==null&&ut!==void 0&&ut.update(Y,xt,l||o)}vt&&vt(V,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),x=null}let ft=new du;ft.setAnimationLoop(gt),this.setAnimationLoop=function(V){vt=V},this.dispose=function(){}}},ss=new sn,q0=new le;function Y0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,fu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,b,A){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,A)):d.isMeshMatcapMaterial?(r(m,d),x(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),M(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,S,b):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===vn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===vn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=t.get(d),b=S.envMap,A=S.envMapRotation;b&&(m.envMap.value=b,ss.copy(A),ss.x*=-1,ss.y*=-1,ss.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ss.y*=-1,ss.z*=-1),m.envMapRotation.value.setFromMatrix4(q0.makeRotationFromEuler(ss)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,S,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===vn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,d){d.matcap&&(m.matcap.value=d.matcap)}function M(m,d){let S=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Z0(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,b){let A=b.program;n.uniformBlockBinding(S,A)}function l(S,b){let A=s[S.id];A===void 0&&(x(S),A=h(S),s[S.id]=A,S.addEventListener("dispose",m));let I=b.program;n.updateUBOMapping(S,I);let C=t.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function h(S){let b=u();S.__bindingPointIndex=b;let A=i.createBuffer(),I=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,A),A}function u(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let b=s[S.id],A=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,T=A.length;C<T;C++){let L=Array.isArray(A[C])?A[C]:[A[C]];for(let F=0,g=L.length;F<g;F++){let y=L[F];if(p(y,C,F,I)===!0){let k=y.__offset,q=Array.isArray(y.value)?y.value:[y.value],$=0;for(let Z=0;Z<q.length;Z++){let W=q[Z],st=M(W);typeof W=="number"||typeof W=="boolean"?(y.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,k+$,y.__data)):W.isMatrix3?(y.__data[0]=W.elements[0],y.__data[1]=W.elements[1],y.__data[2]=W.elements[2],y.__data[3]=0,y.__data[4]=W.elements[3],y.__data[5]=W.elements[4],y.__data[6]=W.elements[5],y.__data[7]=0,y.__data[8]=W.elements[6],y.__data[9]=W.elements[7],y.__data[10]=W.elements[8],y.__data[11]=0):(W.toArray(y.__data,$),$+=st.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,y.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,b,A,I){let C=S.value,T=b+"_"+A;if(I[T]===void 0)return typeof C=="number"||typeof C=="boolean"?I[T]=C:I[T]=C.clone(),!0;{let L=I[T];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[T]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function x(S){let b=S.uniforms,A=0,I=16;for(let T=0,L=b.length;T<L;T++){let F=Array.isArray(b[T])?b[T]:[b[T]];for(let g=0,y=F.length;g<y;g++){let k=F[g],q=Array.isArray(k.value)?k.value:[k.value];for(let $=0,Z=q.length;$<Z;$++){let W=q[$],st=M(W),O=A%I,j=O%st.boundary,at=O+j;A+=j,at!==0&&I-at<st.storage&&(A+=I-at),k.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=A,A+=st.storage}}}let C=A%I;return C>0&&(A+=I-C),S.__size=A,S.__cache={},this}function M(S){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=48,b.storage=48):S.isMatrix4?(b.boundary=64,b.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),b}function m(S){let b=S.target;b.removeEventListener("dispose",m);let A=o.indexOf(b.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var Fo=class{constructor(t={}){let{canvas:e=Kf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let p=new Uint32Array(4),x=new Int32Array(4),M=null,m=null,d=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ti,this.toneMapping=zi,this.toneMappingExposure=1;let b=this,A=!1,I=0,C=0,T=null,L=-1,F=null,g=new Le,y=new Le,k=null,q=new Zt(0),$=0,Z=e.width,W=e.height,st=1,O=null,j=null,at=new Le(0,0,Z,W),vt=new Le(0,0,Z,W),gt=!1,ft=new Tr,V=!1,xt=!1,K=new le,Y=new le,ut=new et,z=new Le,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},tt=!1;function E(){return T===null?st:1}let v=n;function N(D,lt){return e.getContext(D,lt)}try{let D={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",_t,!1),e.addEventListener("webglcontextrestored",Lt,!1),e.addEventListener("webglcontextcreationerror",Ot,!1),v===null){let lt="webgl2";if(v=N(lt,D),v===null)throw N(lt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let w,P,U,B,H,R,_,X,ht,G,it,yt,St,Rt,zt,rt,ot,At,ct,pt,wt,Et,Ut,J;function Ct(){w=new hm(v),w.init(),Et=new H0(v,w),P=new sm(v,w,t,Et),U=new z0(v),P.reverseDepthBuffer&&U.buffers.depth.setReversed(!0),B=new dm(v),H=new A0,R=new V0(v,w,U,H,P,Et,B),_=new om(b),X=new lm(b),ht=new yd(v),Ut=new nm(v,ht),G=new um(v,ht,B,Ut),it=new mm(v,G,ht,B),ct=new pm(v,P,R),rt=new rm(H),yt=new T0(b,_,X,w,P,Ut,rt),St=new Y0(b,H),Rt=new C0,zt=new D0(w),At=new em(b,_,X,U,it,f,c),ot=new O0(b,it,P),J=new Z0(v,B,P,U),pt=new im(v,w,B),wt=new fm(v,w,B),B.programs=yt.programs,b.capabilities=P,b.extensions=w,b.properties=H,b.renderLists=Rt,b.shadowMap=ot,b.state=U,b.info=B}Ct();let mt=new jc(b,v);this.xr=mt,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){let D=w.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=w.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(D){D!==void 0&&(st=D,this.setSize(Z,W,!1))},this.getSize=function(D){return D.set(Z,W)},this.setSize=function(D,lt,Mt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=D,W=lt,e.width=Math.floor(D*st),e.height=Math.floor(lt*st),Mt===!0&&(e.style.width=D+"px",e.style.height=lt+"px"),this.setViewport(0,0,D,lt)},this.getDrawingBufferSize=function(D){return D.set(Z*st,W*st).floor()},this.setDrawingBufferSize=function(D,lt,Mt){Z=D,W=lt,st=Mt,e.width=Math.floor(D*Mt),e.height=Math.floor(lt*Mt),this.setViewport(0,0,D,lt)},this.getCurrentViewport=function(D){return D.copy(g)},this.getViewport=function(D){return D.copy(at)},this.setViewport=function(D,lt,Mt,bt){D.isVector4?at.set(D.x,D.y,D.z,D.w):at.set(D,lt,Mt,bt),U.viewport(g.copy(at).multiplyScalar(st).round())},this.getScissor=function(D){return D.copy(vt)},this.setScissor=function(D,lt,Mt,bt){D.isVector4?vt.set(D.x,D.y,D.z,D.w):vt.set(D,lt,Mt,bt),U.scissor(y.copy(vt).multiplyScalar(st).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(D){U.setScissorTest(gt=D)},this.setOpaqueSort=function(D){O=D},this.setTransparentSort=function(D){j=D},this.getClearColor=function(D){return D.copy(At.getClearColor())},this.setClearColor=function(){At.setClearColor.apply(At,arguments)},this.getClearAlpha=function(){return At.getClearAlpha()},this.setClearAlpha=function(){At.setClearAlpha.apply(At,arguments)},this.clear=function(D=!0,lt=!0,Mt=!0){let bt=0;if(D){let dt=!1;if(T!==null){let Nt=T.texture.format;dt=Nt===Al||Nt===Tl||Nt===wl}if(dt){let Nt=T.texture.type,kt=Nt===_i||Nt===us||Nt===wr||Nt===Ws||Nt===Ml||Nt===bl,Vt=At.getClearColor(),Ht=At.getClearAlpha(),Jt=Vt.r,$t=Vt.g,Gt=Vt.b;kt?(p[0]=Jt,p[1]=$t,p[2]=Gt,p[3]=Ht,v.clearBufferuiv(v.COLOR,0,p)):(x[0]=Jt,x[1]=$t,x[2]=Gt,x[3]=Ht,v.clearBufferiv(v.COLOR,0,x))}else bt|=v.COLOR_BUFFER_BIT}lt&&(bt|=v.DEPTH_BUFFER_BIT,v.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Mt&&(bt|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(bt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_t,!1),e.removeEventListener("webglcontextrestored",Lt,!1),e.removeEventListener("webglcontextcreationerror",Ot,!1),Rt.dispose(),zt.dispose(),H.dispose(),_.dispose(),X.dispose(),it.dispose(),Ut.dispose(),J.dispose(),yt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",ne),mt.removeEventListener("sessionend",_e),te.stop()};function _t(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function Lt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let D=B.autoReset,lt=ot.enabled,Mt=ot.autoUpdate,bt=ot.needsUpdate,dt=ot.type;Ct(),B.autoReset=D,ot.enabled=lt,ot.autoUpdate=Mt,ot.needsUpdate=bt,ot.type=dt}function Ot(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function nt(D){let lt=D.target;lt.removeEventListener("dispose",nt),Tt(lt)}function Tt(D){Pt(D),H.remove(D)}function Pt(D){let lt=H.get(D).programs;lt!==void 0&&(lt.forEach(function(Mt){yt.releaseProgram(Mt)}),D.isShaderMaterial&&yt.releaseShaderCache(D))}this.renderBufferDirect=function(D,lt,Mt,bt,dt,Nt){lt===null&&(lt=Q);let kt=dt.isMesh&&dt.matrixWorld.determinant()<0,Vt=un(D,lt,Mt,bt,dt);U.setMaterial(bt,kt);let Ht=Mt.index,Jt=1;if(bt.wireframe===!0){if(Ht=G.getWireframeAttribute(Mt),Ht===void 0)return;Jt=2}let $t=Mt.drawRange,Gt=Mt.attributes.position,ve=$t.start*Jt,Ee=($t.start+$t.count)*Jt;Nt!==null&&(ve=Math.max(ve,Nt.start*Jt),Ee=Math.min(Ee,(Nt.start+Nt.count)*Jt)),Ht!==null?(ve=Math.max(ve,0),Ee=Math.min(Ee,Ht.count)):Gt!=null&&(ve=Math.max(ve,0),Ee=Math.min(Ee,Gt.count));let Ue=Ee-ve;if(Ue<0||Ue===1/0)return;Ut.setup(dt,bt,Vt,Mt,Ht);let wn,me=pt;if(Ht!==null&&(wn=ht.get(Ht),me=wt,me.setIndex(wn)),dt.isMesh)bt.wireframe===!0?(U.setLineWidth(bt.wireframeLinewidth*E()),me.setMode(v.LINES)):me.setMode(v.TRIANGLES);else if(dt.isLine){let Wt=bt.linewidth;Wt===void 0&&(Wt=1),U.setLineWidth(Wt*E()),dt.isLineSegments?me.setMode(v.LINES):dt.isLineLoop?me.setMode(v.LINE_LOOP):me.setMode(v.LINE_STRIP)}else dt.isPoints?me.setMode(v.POINTS):dt.isSprite&&me.setMode(v.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)me.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(w.get("WEBGL_multi_draw"))me.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let Wt=dt._multiDrawStarts,$e=dt._multiDrawCounts,ge=dt._multiDrawCount,Vn=Ht?ht.get(Ht).bytesPerElement:1,Ms=H.get(bt).currentProgram.getUniforms();for(let Tn=0;Tn<ge;Tn++)Ms.setValue(v,"_gl_DrawID",Tn),me.render(Wt[Tn]/Vn,$e[Tn])}else if(dt.isInstancedMesh)me.renderInstances(ve,Ue,dt.count);else if(Mt.isInstancedBufferGeometry){let Wt=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,$e=Math.min(Mt.instanceCount,Wt);me.renderInstances(ve,Ue,$e)}else me.render(ve,Ue)};function It(D,lt,Mt){D.transparent===!0&&D.side===Xn&&D.forceSinglePass===!1?(D.side=vn,D.needsUpdate=!0,he(D,lt,Mt),D.side=ki,D.needsUpdate=!0,he(D,lt,Mt),D.side=Xn):he(D,lt,Mt)}this.compile=function(D,lt,Mt=null){Mt===null&&(Mt=D),m=zt.get(Mt),m.init(lt),S.push(m),Mt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(lt.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),D!==Mt&&D.traverseVisible(function(dt){dt.isLight&&dt.layers.test(lt.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),m.setupLights();let bt=new Set;return D.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Nt=dt.material;if(Nt)if(Array.isArray(Nt))for(let kt=0;kt<Nt.length;kt++){let Vt=Nt[kt];It(Vt,Mt,dt),bt.add(Vt)}else It(Nt,Mt,dt),bt.add(Nt)}),S.pop(),m=null,bt},this.compileAsync=function(D,lt,Mt=null){let bt=this.compile(D,lt,Mt);return new Promise(dt=>{function Nt(){if(bt.forEach(function(kt){H.get(kt).currentProgram.isReady()&&bt.delete(kt)}),bt.size===0){dt(D);return}setTimeout(Nt,10)}w.get("KHR_parallel_shader_compile")!==null?Nt():setTimeout(Nt,10)})};let Ft=null;function Xt(D){Ft&&Ft(D)}function ne(){te.stop()}function _e(){te.start()}let te=new du;te.setAnimationLoop(Xt),typeof self<"u"&&te.setContext(self),this.setAnimationLoop=function(D){Ft=D,mt.setAnimationLoop(D),D===null?te.stop():te.start()},mt.addEventListener("sessionstart",ne),mt.addEventListener("sessionend",_e),this.render=function(D,lt){if(lt!==void 0&&lt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),lt.parent===null&&lt.matrixWorldAutoUpdate===!0&&lt.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(lt),lt=mt.getCamera()),D.isScene===!0&&D.onBeforeRender(b,D,lt,T),m=zt.get(D,S.length),m.init(lt),S.push(m),Y.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),ft.setFromProjectionMatrix(Y),xt=this.localClippingEnabled,V=rt.init(this.clippingPlanes,xt),M=Rt.get(D,d.length),M.init(),d.push(M),mt.enabled===!0&&mt.isPresenting===!0){let Nt=b.xr.getDepthSensingMesh();Nt!==null&&fe(Nt,lt,-1/0,b.sortObjects)}fe(D,lt,0,b.sortObjects),M.finish(),b.sortObjects===!0&&M.sort(O,j),tt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,tt&&At.addToRenderList(M,D),this.info.render.frame++,V===!0&&rt.beginShadows();let Mt=m.state.shadowsArray;ot.render(Mt,D,lt),V===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let bt=M.opaque,dt=M.transmissive;if(m.setupLights(),lt.isArrayCamera){let Nt=lt.cameras;if(dt.length>0)for(let kt=0,Vt=Nt.length;kt<Vt;kt++){let Ht=Nt[kt];Se(bt,dt,D,Ht)}tt&&At.render(D);for(let kt=0,Vt=Nt.length;kt<Vt;kt++){let Ht=Nt[kt];re(M,D,Ht,Ht.viewport)}}else dt.length>0&&Se(bt,dt,D,lt),tt&&At.render(D),re(M,D,lt);T!==null&&(R.updateMultisampleRenderTarget(T),R.updateRenderTargetMipmap(T)),D.isScene===!0&&D.onAfterRender(b,D,lt),Ut.resetDefaultState(),L=-1,F=null,S.pop(),S.length>0?(m=S[S.length-1],V===!0&&rt.setGlobalState(b.clippingPlanes,m.state.camera)):m=null,d.pop(),d.length>0?M=d[d.length-1]:M=null};function fe(D,lt,Mt,bt){if(D.visible===!1)return;if(D.layers.test(lt.layers)){if(D.isGroup)Mt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(lt);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||ft.intersectsSprite(D)){bt&&z.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Y);let kt=it.update(D),Vt=D.material;Vt.visible&&M.push(D,kt,Vt,Mt,z.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||ft.intersectsObject(D))){let kt=it.update(D),Vt=D.material;if(bt&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),z.copy(D.boundingSphere.center)):(kt.boundingSphere===null&&kt.computeBoundingSphere(),z.copy(kt.boundingSphere.center)),z.applyMatrix4(D.matrixWorld).applyMatrix4(Y)),Array.isArray(Vt)){let Ht=kt.groups;for(let Jt=0,$t=Ht.length;Jt<$t;Jt++){let Gt=Ht[Jt],ve=Vt[Gt.materialIndex];ve&&ve.visible&&M.push(D,kt,ve,Mt,z.z,Gt)}}else Vt.visible&&M.push(D,kt,Vt,Mt,z.z,null)}}let Nt=D.children;for(let kt=0,Vt=Nt.length;kt<Vt;kt++)fe(Nt[kt],lt,Mt,bt)}function re(D,lt,Mt,bt){let dt=D.opaque,Nt=D.transmissive,kt=D.transparent;m.setupLightsView(Mt),V===!0&&rt.setGlobalState(b.clippingPlanes,Mt),bt&&U.viewport(g.copy(bt)),dt.length>0&&Be(dt,lt,Mt),Nt.length>0&&Be(Nt,lt,Mt),kt.length>0&&Be(kt,lt,Mt),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function Se(D,lt,Mt,bt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[bt.id]===void 0&&(m.state.transmissionRenderTarget[bt.id]=new vi(1,1,{generateMipmaps:!0,type:w.has("EXT_color_buffer_half_float")||w.has("EXT_color_buffer_float")?Er:_i,minFilter:mi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));let Nt=m.state.transmissionRenderTarget[bt.id],kt=bt.viewport||g;Nt.setSize(kt.z,kt.w);let Vt=b.getRenderTarget();b.setRenderTarget(Nt),b.getClearColor(q),$=b.getClearAlpha(),$<1&&b.setClearColor(16777215,.5),b.clear(),tt&&At.render(Mt);let Ht=b.toneMapping;b.toneMapping=zi;let Jt=bt.viewport;if(bt.viewport!==void 0&&(bt.viewport=void 0),m.setupLightsView(bt),V===!0&&rt.setGlobalState(b.clippingPlanes,bt),Be(D,Mt,bt),R.updateMultisampleRenderTarget(Nt),R.updateRenderTargetMipmap(Nt),w.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Gt=0,ve=lt.length;Gt<ve;Gt++){let Ee=lt[Gt],Ue=Ee.object,wn=Ee.geometry,me=Ee.material,Wt=Ee.group;if(me.side===Xn&&Ue.layers.test(bt.layers)){let $e=me.side;me.side=vn,me.needsUpdate=!0,Qt(Ue,Mt,bt,wn,me,Wt),me.side=$e,me.needsUpdate=!0,$t=!0}}$t===!0&&(R.updateMultisampleRenderTarget(Nt),R.updateRenderTargetMipmap(Nt))}b.setRenderTarget(Vt),b.setClearColor(q,$),Jt!==void 0&&(bt.viewport=Jt),b.toneMapping=Ht}function Be(D,lt,Mt){let bt=lt.isScene===!0?lt.overrideMaterial:null;for(let dt=0,Nt=D.length;dt<Nt;dt++){let kt=D[dt],Vt=kt.object,Ht=kt.geometry,Jt=bt===null?kt.material:bt,$t=kt.group;Vt.layers.test(Mt.layers)&&Qt(Vt,lt,Mt,Ht,Jt,$t)}}function Qt(D,lt,Mt,bt,dt,Nt){D.onBeforeRender(b,lt,Mt,bt,dt,Nt),D.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),dt.onBeforeRender(b,lt,Mt,bt,D,Nt),dt.transparent===!0&&dt.side===Xn&&dt.forceSinglePass===!1?(dt.side=vn,dt.needsUpdate=!0,b.renderBufferDirect(Mt,lt,bt,dt,D,Nt),dt.side=ki,dt.needsUpdate=!0,b.renderBufferDirect(Mt,lt,bt,dt,D,Nt),dt.side=Xn):b.renderBufferDirect(Mt,lt,bt,dt,D,Nt),D.onAfterRender(b,lt,Mt,bt,dt,Nt)}function he(D,lt,Mt){lt.isScene!==!0&&(lt=Q);let bt=H.get(D),dt=m.state.lights,Nt=m.state.shadowsArray,kt=dt.state.version,Vt=yt.getParameters(D,dt.state,Nt,lt,Mt),Ht=yt.getProgramCacheKey(Vt),Jt=bt.programs;bt.environment=D.isMeshStandardMaterial?lt.environment:null,bt.fog=lt.fog,bt.envMap=(D.isMeshStandardMaterial?X:_).get(D.envMap||bt.environment),bt.envMapRotation=bt.environment!==null&&D.envMap===null?lt.environmentRotation:D.envMapRotation,Jt===void 0&&(D.addEventListener("dispose",nt),Jt=new Map,bt.programs=Jt);let $t=Jt.get(Ht);if($t!==void 0){if(bt.currentProgram===$t&&bt.lightsStateVersion===kt)return de(D,Vt),$t}else Vt.uniforms=yt.getUniforms(D),D.onBeforeCompile(Vt,b),$t=yt.acquireProgram(Vt,Ht),Jt.set(Ht,$t),bt.uniforms=Vt.uniforms;let Gt=bt.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Gt.clippingPlanes=rt.uniform),de(D,Vt),bt.needsLights=ze(D),bt.lightsStateVersion=kt,bt.needsLights&&(Gt.ambientLightColor.value=dt.state.ambient,Gt.lightProbe.value=dt.state.probe,Gt.directionalLights.value=dt.state.directional,Gt.directionalLightShadows.value=dt.state.directionalShadow,Gt.spotLights.value=dt.state.spot,Gt.spotLightShadows.value=dt.state.spotShadow,Gt.rectAreaLights.value=dt.state.rectArea,Gt.ltc_1.value=dt.state.rectAreaLTC1,Gt.ltc_2.value=dt.state.rectAreaLTC2,Gt.pointLights.value=dt.state.point,Gt.pointLightShadows.value=dt.state.pointShadow,Gt.hemisphereLights.value=dt.state.hemi,Gt.directionalShadowMap.value=dt.state.directionalShadowMap,Gt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Gt.spotShadowMap.value=dt.state.spotShadowMap,Gt.spotLightMatrix.value=dt.state.spotLightMatrix,Gt.spotLightMap.value=dt.state.spotLightMap,Gt.pointShadowMap.value=dt.state.pointShadowMap,Gt.pointShadowMatrix.value=dt.state.pointShadowMatrix),bt.currentProgram=$t,bt.uniformsList=null,$t}function we(D){if(D.uniformsList===null){let lt=D.currentProgram.getUniforms();D.uniformsList=ks.seqWithValue(lt.seq,D.uniforms)}return D.uniformsList}function de(D,lt){let Mt=H.get(D);Mt.outputColorSpace=lt.outputColorSpace,Mt.batching=lt.batching,Mt.batchingColor=lt.batchingColor,Mt.instancing=lt.instancing,Mt.instancingColor=lt.instancingColor,Mt.instancingMorph=lt.instancingMorph,Mt.skinning=lt.skinning,Mt.morphTargets=lt.morphTargets,Mt.morphNormals=lt.morphNormals,Mt.morphColors=lt.morphColors,Mt.morphTargetsCount=lt.morphTargetsCount,Mt.numClippingPlanes=lt.numClippingPlanes,Mt.numIntersection=lt.numClipIntersection,Mt.vertexAlphas=lt.vertexAlphas,Mt.vertexTangents=lt.vertexTangents,Mt.toneMapping=lt.toneMapping}function un(D,lt,Mt,bt,dt){lt.isScene!==!0&&(lt=Q),R.resetTextureUnits();let Nt=lt.fog,kt=bt.isMeshStandardMaterial?lt.environment:null,Vt=T===null?b.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qi,Ht=(bt.isMeshStandardMaterial?X:_).get(bt.envMap||kt),Jt=bt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,$t=!!Mt.attributes.tangent&&(!!bt.normalMap||bt.anisotropy>0),Gt=!!Mt.morphAttributes.position,ve=!!Mt.morphAttributes.normal,Ee=!!Mt.morphAttributes.color,Ue=zi;bt.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ue=b.toneMapping);let wn=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,me=wn!==void 0?wn.length:0,Wt=H.get(bt),$e=m.state.lights;if(V===!0&&(xt===!0||D!==F)){let Ln=D===F&&bt.id===L;rt.setState(bt,D,Ln)}let ge=!1;bt.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==$e.state.version||Wt.outputColorSpace!==Vt||dt.isBatchedMesh&&Wt.batching===!1||!dt.isBatchedMesh&&Wt.batching===!0||dt.isBatchedMesh&&Wt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&Wt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&Wt.instancing===!1||!dt.isInstancedMesh&&Wt.instancing===!0||dt.isSkinnedMesh&&Wt.skinning===!1||!dt.isSkinnedMesh&&Wt.skinning===!0||dt.isInstancedMesh&&Wt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Wt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Wt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Wt.instancingMorph===!1&&dt.morphTexture!==null||Wt.envMap!==Ht||bt.fog===!0&&Wt.fog!==Nt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==rt.numPlanes||Wt.numIntersection!==rt.numIntersection)||Wt.vertexAlphas!==Jt||Wt.vertexTangents!==$t||Wt.morphTargets!==Gt||Wt.morphNormals!==ve||Wt.morphColors!==Ee||Wt.toneMapping!==Ue||Wt.morphTargetsCount!==me)&&(ge=!0):(ge=!0,Wt.__version=bt.version);let Vn=Wt.currentProgram;ge===!0&&(Vn=he(bt,lt,dt));let Ms=!1,Tn=!1,da=!1,Fe=Vn.getUniforms(),Ri=Wt.uniforms;if(U.useProgram(Vn.program)&&(Ms=!0,Tn=!0,da=!0),bt.id!==L&&(L=bt.id,Tn=!0),Ms||F!==D){P.reverseDepthBuffer?(K.copy(D.projectionMatrix),Qf(K),td(K),Fe.setValue(v,"projectionMatrix",K)):Fe.setValue(v,"projectionMatrix",D.projectionMatrix),Fe.setValue(v,"viewMatrix",D.matrixWorldInverse);let Ln=Fe.map.cameraPosition;Ln!==void 0&&Ln.setValue(v,ut.setFromMatrixPosition(D.matrixWorld)),P.logarithmicDepthBuffer&&Fe.setValue(v,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(bt.isMeshPhongMaterial||bt.isMeshToonMaterial||bt.isMeshLambertMaterial||bt.isMeshBasicMaterial||bt.isMeshStandardMaterial||bt.isShaderMaterial)&&Fe.setValue(v,"isOrthographic",D.isOrthographicCamera===!0),F!==D&&(F=D,Tn=!0,da=!0)}if(dt.isSkinnedMesh){Fe.setOptional(v,dt,"bindMatrix"),Fe.setOptional(v,dt,"bindMatrixInverse");let Ln=dt.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Fe.setValue(v,"boneTexture",Ln.boneTexture,R))}dt.isBatchedMesh&&(Fe.setOptional(v,dt,"batchingTexture"),Fe.setValue(v,"batchingTexture",dt._matricesTexture,R),Fe.setOptional(v,dt,"batchingIdTexture"),Fe.setValue(v,"batchingIdTexture",dt._indirectTexture,R),Fe.setOptional(v,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Fe.setValue(v,"batchingColorTexture",dt._colorsTexture,R));let pa=Mt.morphAttributes;if((pa.position!==void 0||pa.normal!==void 0||pa.color!==void 0)&&ct.update(dt,Mt,Vn),(Tn||Wt.receiveShadow!==dt.receiveShadow)&&(Wt.receiveShadow=dt.receiveShadow,Fe.setValue(v,"receiveShadow",dt.receiveShadow)),bt.isMeshGouraudMaterial&&bt.envMap!==null&&(Ri.envMap.value=Ht,Ri.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),bt.isMeshStandardMaterial&&bt.envMap===null&&lt.environment!==null&&(Ri.envMapIntensity.value=lt.environmentIntensity),Tn&&(Fe.setValue(v,"toneMappingExposure",b.toneMappingExposure),Wt.needsLights&&gn(Ri,da),Nt&&bt.fog===!0&&St.refreshFogUniforms(Ri,Nt),St.refreshMaterialUniforms(Ri,bt,st,W,m.state.transmissionRenderTarget[D.id]),ks.upload(v,we(Wt),Ri,R)),bt.isShaderMaterial&&bt.uniformsNeedUpdate===!0&&(ks.upload(v,we(Wt),Ri,R),bt.uniformsNeedUpdate=!1),bt.isSpriteMaterial&&Fe.setValue(v,"center",dt.center),Fe.setValue(v,"modelViewMatrix",dt.modelViewMatrix),Fe.setValue(v,"normalMatrix",dt.normalMatrix),Fe.setValue(v,"modelMatrix",dt.matrixWorld),bt.isShaderMaterial||bt.isRawShaderMaterial){let Ln=bt.uniformsGroups;for(let ma=0,cf=Ln.length;ma<cf;ma++){let ql=Ln[ma];J.update(ql,Vn),J.bind(ql,Vn)}}return Vn}function gn(D,lt){D.ambientLightColor.needsUpdate=lt,D.lightProbe.needsUpdate=lt,D.directionalLights.needsUpdate=lt,D.directionalLightShadows.needsUpdate=lt,D.pointLights.needsUpdate=lt,D.pointLightShadows.needsUpdate=lt,D.spotLights.needsUpdate=lt,D.spotLightShadows.needsUpdate=lt,D.rectAreaLights.needsUpdate=lt,D.hemisphereLights.needsUpdate=lt}function ze(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(D,lt,Mt){H.get(D.texture).__webglTexture=lt,H.get(D.depthTexture).__webglTexture=Mt;let bt=H.get(D);bt.__hasExternalTextures=!0,bt.__autoAllocateDepthBuffer=Mt===void 0,bt.__autoAllocateDepthBuffer||w.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),bt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,lt){let Mt=H.get(D);Mt.__webglFramebuffer=lt,Mt.__useDefaultFramebuffer=lt===void 0},this.setRenderTarget=function(D,lt=0,Mt=0){T=D,I=lt,C=Mt;let bt=!0,dt=null,Nt=!1,kt=!1;if(D){let Ht=H.get(D);if(Ht.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(v.FRAMEBUFFER,null),bt=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(D);else if(Ht.__hasExternalTextures)R.rebindTextures(D,H.get(D.texture).__webglTexture,H.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Gt=D.depthTexture;if(Ht.__boundDepthTexture!==Gt){if(Gt!==null&&H.has(Gt)&&(D.width!==Gt.image.width||D.height!==Gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(D)}}let Jt=D.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(kt=!0);let $t=H.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray($t[lt])?dt=$t[lt][Mt]:dt=$t[lt],Nt=!0):D.samples>0&&R.useMultisampledRTT(D)===!1?dt=H.get(D).__webglMultisampledFramebuffer:Array.isArray($t)?dt=$t[Mt]:dt=$t,g.copy(D.viewport),y.copy(D.scissor),k=D.scissorTest}else g.copy(at).multiplyScalar(st).floor(),y.copy(vt).multiplyScalar(st).floor(),k=gt;if(U.bindFramebuffer(v.FRAMEBUFFER,dt)&&bt&&U.drawBuffers(D,dt),U.viewport(g),U.scissor(y),U.setScissorTest(k),Nt){let Ht=H.get(D.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Ht.__webglTexture,Mt)}else if(kt){let Ht=H.get(D.texture),Jt=lt||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Ht.__webglTexture,Mt||0,Jt)}L=-1},this.readRenderTargetPixels=function(D,lt,Mt,bt,dt,Nt,kt){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Vt=H.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt){U.bindFramebuffer(v.FRAMEBUFFER,Vt);try{let Ht=D.texture,Jt=Ht.format,$t=Ht.type;if(!P.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!P.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}lt>=0&&lt<=D.width-bt&&Mt>=0&&Mt<=D.height-dt&&v.readPixels(lt,Mt,bt,dt,Et.convert(Jt),Et.convert($t),Nt)}finally{let Ht=T!==null?H.get(T).__webglFramebuffer:null;U.bindFramebuffer(v.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(D,lt,Mt,bt,dt,Nt,kt){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Vt=H.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&kt!==void 0&&(Vt=Vt[kt]),Vt){let Ht=D.texture,Jt=Ht.format,$t=Ht.type;if(!P.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!P.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(lt>=0&&lt<=D.width-bt&&Mt>=0&&Mt<=D.height-dt){U.bindFramebuffer(v.FRAMEBUFFER,Vt);let Gt=v.createBuffer();v.bindBuffer(v.PIXEL_PACK_BUFFER,Gt),v.bufferData(v.PIXEL_PACK_BUFFER,Nt.byteLength,v.STREAM_READ),v.readPixels(lt,Mt,bt,dt,Et.convert(Jt),Et.convert($t),0);let ve=T!==null?H.get(T).__webglFramebuffer:null;U.bindFramebuffer(v.FRAMEBUFFER,ve);let Ee=v.fenceSync(v.SYNC_GPU_COMMANDS_COMPLETE,0);return v.flush(),await jf(v,Ee,4),v.bindBuffer(v.PIXEL_PACK_BUFFER,Gt),v.getBufferSubData(v.PIXEL_PACK_BUFFER,0,Nt),v.deleteBuffer(Gt),v.deleteSync(Ee),Nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,lt=null,Mt=0){D.isTexture!==!0&&(_o("WebGLRenderer: copyFramebufferToTexture function signature has changed."),lt=arguments[0]||null,D=arguments[1]);let bt=Math.pow(2,-Mt),dt=Math.floor(D.image.width*bt),Nt=Math.floor(D.image.height*bt),kt=lt!==null?lt.x:0,Vt=lt!==null?lt.y:0;R.setTexture2D(D,0),v.copyTexSubImage2D(v.TEXTURE_2D,Mt,0,0,kt,Vt,dt,Nt),U.unbindTexture()},this.copyTextureToTexture=function(D,lt,Mt=null,bt=null,dt=0){D.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture function signature has changed."),bt=arguments[0]||null,D=arguments[1],lt=arguments[2],dt=arguments[3]||0,Mt=null);let Nt,kt,Vt,Ht,Jt,$t;Mt!==null?(Nt=Mt.max.x-Mt.min.x,kt=Mt.max.y-Mt.min.y,Vt=Mt.min.x,Ht=Mt.min.y):(Nt=D.image.width,kt=D.image.height,Vt=0,Ht=0),bt!==null?(Jt=bt.x,$t=bt.y):(Jt=0,$t=0);let Gt=Et.convert(lt.format),ve=Et.convert(lt.type);R.setTexture2D(lt,0),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,lt.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,lt.unpackAlignment);let Ee=v.getParameter(v.UNPACK_ROW_LENGTH),Ue=v.getParameter(v.UNPACK_IMAGE_HEIGHT),wn=v.getParameter(v.UNPACK_SKIP_PIXELS),me=v.getParameter(v.UNPACK_SKIP_ROWS),Wt=v.getParameter(v.UNPACK_SKIP_IMAGES),$e=D.isCompressedTexture?D.mipmaps[dt]:D.image;v.pixelStorei(v.UNPACK_ROW_LENGTH,$e.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,$e.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Vt),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ht),D.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,dt,Jt,$t,Nt,kt,Gt,ve,$e.data):D.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,dt,Jt,$t,$e.width,$e.height,Gt,$e.data):v.texSubImage2D(v.TEXTURE_2D,dt,Jt,$t,Nt,kt,Gt,ve,$e),v.pixelStorei(v.UNPACK_ROW_LENGTH,Ee),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Ue),v.pixelStorei(v.UNPACK_SKIP_PIXELS,wn),v.pixelStorei(v.UNPACK_SKIP_ROWS,me),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Wt),dt===0&&lt.generateMipmaps&&v.generateMipmap(v.TEXTURE_2D),U.unbindTexture()},this.copyTextureToTexture3D=function(D,lt,Mt=null,bt=null,dt=0){D.isTexture!==!0&&(_o("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Mt=arguments[0]||null,bt=arguments[1]||null,D=arguments[2],lt=arguments[3],dt=arguments[4]||0);let Nt,kt,Vt,Ht,Jt,$t,Gt,ve,Ee,Ue=D.isCompressedTexture?D.mipmaps[dt]:D.image;Mt!==null?(Nt=Mt.max.x-Mt.min.x,kt=Mt.max.y-Mt.min.y,Vt=Mt.max.z-Mt.min.z,Ht=Mt.min.x,Jt=Mt.min.y,$t=Mt.min.z):(Nt=Ue.width,kt=Ue.height,Vt=Ue.depth,Ht=0,Jt=0,$t=0),bt!==null?(Gt=bt.x,ve=bt.y,Ee=bt.z):(Gt=0,ve=0,Ee=0);let wn=Et.convert(lt.format),me=Et.convert(lt.type),Wt;if(lt.isData3DTexture)R.setTexture3D(lt,0),Wt=v.TEXTURE_3D;else if(lt.isDataArrayTexture||lt.isCompressedArrayTexture)R.setTexture2DArray(lt,0),Wt=v.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,lt.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,lt.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,lt.unpackAlignment);let $e=v.getParameter(v.UNPACK_ROW_LENGTH),ge=v.getParameter(v.UNPACK_IMAGE_HEIGHT),Vn=v.getParameter(v.UNPACK_SKIP_PIXELS),Ms=v.getParameter(v.UNPACK_SKIP_ROWS),Tn=v.getParameter(v.UNPACK_SKIP_IMAGES);v.pixelStorei(v.UNPACK_ROW_LENGTH,Ue.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Ue.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Ht),v.pixelStorei(v.UNPACK_SKIP_ROWS,Jt),v.pixelStorei(v.UNPACK_SKIP_IMAGES,$t),D.isDataTexture||D.isData3DTexture?v.texSubImage3D(Wt,dt,Gt,ve,Ee,Nt,kt,Vt,wn,me,Ue.data):lt.isCompressedArrayTexture?v.compressedTexSubImage3D(Wt,dt,Gt,ve,Ee,Nt,kt,Vt,wn,Ue.data):v.texSubImage3D(Wt,dt,Gt,ve,Ee,Nt,kt,Vt,wn,me,Ue),v.pixelStorei(v.UNPACK_ROW_LENGTH,$e),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ge),v.pixelStorei(v.UNPACK_SKIP_PIXELS,Vn),v.pixelStorei(v.UNPACK_SKIP_ROWS,Ms),v.pixelStorei(v.UNPACK_SKIP_IMAGES,Tn),dt===0&&lt.generateMipmaps&&v.generateMipmap(Wt),U.unbindTexture()},this.initRenderTarget=function(D){H.get(D).__webglFramebuffer===void 0&&R.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?R.setTextureCube(D,0):D.isData3DTexture?R.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?R.setTexture2DArray(D,0):R.setTexture2D(D,0),U.unbindTexture()},this.resetState=function(){I=0,C=0,T=null,U.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===El?"display-p3":"srgb",e.unpackColorSpace=xe.workingColorSpace===Qo?"display-p3":"srgb"}};var Oo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Zt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ys=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Bo=class extends Ge{constructor(){super(),this.isBone=!0,this.type="Bone"}},ds=class extends Cn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=_n,h=_n,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Zs=class extends nn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Fs=new le,Hh=new le,ao=[],Gh=new yi,J0=new le,_r=new pe,vr=new Hi,zo=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,J0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),Gh.copy(t.boundingBox).applyMatrix4(Fs),this.boundingBox.union(Gh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Fs),vr.copy(t.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),Hh.multiplyMatrices(n,Fs),_r.matrixWorld=Hh,_r.raycast(t,ao);for(let o=0,a=ao.length;o<a;o++){let c=ao[o];c.instanceId=r,c.object=this,e.push(c)}ao.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,Sl,ni));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qc=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wh=new le,tl=new Eo,co=new Hi,lo=new et,ko=class extends Ge{constructor(t=new Te,e=new Qc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;Wh.copy(s).invert(),tl.copy(t.ray).applyMatrix4(Wh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let x=f,M=p;x<M;x++){let m=l.getX(x);lo.fromBufferAttribute(u,m),Xh(lo,m,c,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=f,M=p;x<M;x++)lo.fromBufferAttribute(u,x),Xh(lo,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xh(i,t,e,n,s,r,o){let a=tl.distanceSqToPoint(i);if(a<e){let c=new et;tl.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new qt:new et);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new et,s=[],r=[],o=[],a=new et,c=new le;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new et)}r[0]=new et,o[0]=new et;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(en(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(a,x))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(en(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Vo=class extends Yn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new qt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,p=l-this.aY;c=f*h-p*u+this.aX,l=f*u+p*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},el=class extends Vo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var ho=new et,Ya=new Pl,Za=new Pl,Ja=new Pl,Js=class extends Yn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new et){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(ho.subVectors(s[0],s[1]).add(s[0]),l=ho);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ho.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ho),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),p),M=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);M<1e-4&&(M=1),x<1e-4&&(x=M),m<1e-4&&(m=M),Ya.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,x,M,m),Za.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,x,M,m),Ja.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,x,M,m)}else this.curveType==="catmullrom"&&(Ya.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Za.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Ja.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Ya.calc(c),Za.calc(c),Ja.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new et().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function qh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function $0(i,t){let e=1-i;return e*e*t}function K0(i,t){return 2*(1-i)*i*t}function j0(i,t){return i*i*t}function br(i,t,e,n){return $0(i,t)+K0(i,e)+j0(i,n)}function Q0(i,t){let e=1-i;return e*e*e*t}function tg(i,t){let e=1-i;return 3*e*e*i*t}function eg(i,t){return 3*(1-i)*i*i*t}function ng(i,t){return i*i*i*t}function Sr(i,t,e,n,s){return Q0(i,t)+tg(i,e)+eg(i,n)+ng(i,s)}var nl=class extends Yn{constructor(t=new qt,e=new qt,n=new qt,s=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new qt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},il=class extends Yn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Sr(t,s.x,r.x,o.x,a.x),Sr(t,s.y,r.y,o.y,a.y),Sr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sl=class extends Yn{constructor(t=new qt,e=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new qt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new qt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},rl=class extends Yn{constructor(t=new et,e=new et){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends Yn{constructor(t=new qt,e=new qt,n=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new qt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Yn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(br(t,s.x,r.x,o.x),br(t,s.y,r.y,o.y),br(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},al=class extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new qt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(qh(a,c.x,l.x,h.x,u.x),qh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new qt().fromArray(s))}return this}},ig=Object.freeze({__proto__:null,ArcCurve:el,CatmullRomCurve3:Js,CubicBezierCurve:nl,CubicBezierCurve3:il,EllipseCurve:Vo,LineCurve:sl,LineCurve3:rl,QuadraticBezierCurve:ol,QuadraticBezierCurve3:Ho,SplineCurve:al});var Wi=class i extends Te{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],x=0,M=[],m=n/2,d=0;S(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(p,2));function S(){let A=new et,I=new et,C=0,T=(e-t)/n;for(let L=0;L<=r;L++){let F=[],g=L/r,y=g*(e-t)+t;for(let k=0;k<=s;k++){let q=k/s,$=q*c+a,Z=Math.sin($),W=Math.cos($);I.x=y*Z,I.y=-g*n+m,I.z=y*W,u.push(I.x,I.y,I.z),A.set(Z,T,W).normalize(),f.push(A.x,A.y,A.z),p.push(q,1-g),F.push(x++)}M.push(F)}for(let L=0;L<s;L++)for(let F=0;F<r;F++){let g=M[F][L],y=M[F+1][L],k=M[F+1][L+1],q=M[F][L+1];t>0&&(h.push(g,y,q),C+=3),e>0&&(h.push(y,k,q),C+=3)}l.addGroup(d,C,0),d+=C}function b(A){let I=x,C=new qt,T=new et,L=0,F=A===!0?t:e,g=A===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*g,0),f.push(0,g,0),p.push(.5,.5),x++;let y=x;for(let k=0;k<=s;k++){let $=k/s*c+a,Z=Math.cos($),W=Math.sin($);T.x=F*W,T.y=m*g,T.z=F*Z,u.push(T.x,T.y,T.z),f.push(0,g,0),C.x=Z*.5+.5,C.y=W*.5*g+.5,p.push(C.x,C.y),x++}for(let k=0;k<s;k++){let q=I+k,$=y+k;A===!0?h.push($,$+1,q):h.push($+1,$,q),L+=3}l.addGroup(d,L,A===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Go=class i extends Wi{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$s=class i extends Te{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new oe(r,3)),this.setAttribute("normal",new oe(r.slice(),3)),this.setAttribute("uv",new oe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let b=new et,A=new et,I=new et;for(let C=0;C<e.length;C+=3)p(e[C+0],b),p(e[C+1],A),p(e[C+2],I),c(b,A,I,S)}function c(S,b,A,I){let C=I+1,T=[];for(let L=0;L<=C;L++){T[L]=[];let F=S.clone().lerp(A,L/C),g=b.clone().lerp(A,L/C),y=C-L;for(let k=0;k<=y;k++)k===0&&L===C?T[L][k]=F:T[L][k]=F.clone().lerp(g,k/y)}for(let L=0;L<C;L++)for(let F=0;F<2*(C-L)-1;F++){let g=Math.floor(F/2);F%2===0?(f(T[L][g+1]),f(T[L+1][g]),f(T[L][g])):(f(T[L][g+1]),f(T[L+1][g+1]),f(T[L+1][g]))}}function l(S){let b=new et;for(let A=0;A<r.length;A+=3)b.x=r[A+0],b.y=r[A+1],b.z=r[A+2],b.normalize().multiplyScalar(S),r[A+0]=b.x,r[A+1]=b.y,r[A+2]=b.z}function h(){let S=new et;for(let b=0;b<r.length;b+=3){S.x=r[b+0],S.y=r[b+1],S.z=r[b+2];let A=m(S)/2/Math.PI+.5,I=d(S)/Math.PI+.5;o.push(A,1-I)}x(),u()}function u(){for(let S=0;S<o.length;S+=6){let b=o[S+0],A=o[S+2],I=o[S+4],C=Math.max(b,A,I),T=Math.min(b,A,I);C>.9&&T<.1&&(b<.2&&(o[S+0]+=1),A<.2&&(o[S+2]+=1),I<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function p(S,b){let A=S*3;b.x=t[A+0],b.y=t[A+1],b.z=t[A+2]}function x(){let S=new et,b=new et,A=new et,I=new et,C=new qt,T=new qt,L=new qt;for(let F=0,g=0;F<r.length;F+=9,g+=6){S.set(r[F+0],r[F+1],r[F+2]),b.set(r[F+3],r[F+4],r[F+5]),A.set(r[F+6],r[F+7],r[F+8]),C.set(o[g+0],o[g+1]),T.set(o[g+2],o[g+3]),L.set(o[g+4],o[g+5]),I.copy(S).add(b).add(A).divideScalar(3);let y=m(I);M(C,g+0,S,y),M(T,g+2,b,y),M(L,g+4,A,y)}}function M(S,b,A,I){I<0&&S.x===1&&(o[b]=S.x-1),A.x===0&&A.z===0&&(o[b]=I/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function d(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Wo=class i extends $s{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Xo=class i extends $s{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ks=class i extends $s{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var js=class i extends Te{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new et,f=new et,p=[],x=[],M=[],m=[];for(let d=0;d<=n;d++){let S=[],b=d/n,A=0;d===0&&o===0?A=.5/e:d===n&&c===Math.PI&&(A=-.5/e);for(let I=0;I<=e;I++){let C=I/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+b*a),x.push(u.x,u.y,u.z),f.copy(u).normalize(),M.push(f.x,f.y,f.z),m.push(C+A,1-b),S.push(l++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<e;S++){let b=h[d][S+1],A=h[d][S],I=h[d+1][S],C=h[d+1][S+1];(d!==0||o>0)&&p.push(b,A,C),(d!==n-1||c<Math.PI)&&p.push(A,I,C)}this.setIndex(p),this.setAttribute("position",new oe(x,3)),this.setAttribute("normal",new oe(M,3)),this.setAttribute("uv",new oe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},qo=class i extends $s{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},bi=class i extends Te{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new et,u=new et,f=new et;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){let M=x/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){let M=(s+1)*p+x-1,m=(s+1)*(p-1)+x-1,d=(s+1)*(p-1)+x,S=(s+1)*p+x;o.push(M,m,S),o.push(m,d,S)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Yo=class i extends Te{constructor(t=new Ho(new et(-1,-1,0),new et(-1,1,0),new et(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new et,c=new et,l=new qt,h=new et,u=[],f=[],p=[],x=[];M(),this.setIndex(x),this.setAttribute("position",new oe(u,3)),this.setAttribute("normal",new oe(f,3)),this.setAttribute("uv",new oe(p,2));function M(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),S(),d()}function m(b){h=t.getPointAt(b/e,h);let A=o.normals[b],I=o.binormals[b];for(let C=0;C<=s;C++){let T=C/s*Math.PI*2,L=Math.sin(T),F=-Math.cos(T);c.x=F*A.x+L*I.x,c.y=F*A.y+L*I.y,c.z=F*A.z+L*I.z,c.normalize(),f.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function d(){for(let b=1;b<=e;b++)for(let A=1;A<=s;A++){let I=(s+1)*(b-1)+(A-1),C=(s+1)*b+(A-1),T=(s+1)*b+A,L=(s+1)*(b-1)+A;x.push(I,C,L),x.push(C,T,L)}}function S(){for(let b=0;b<=e;b++)for(let A=0;A<=s;A++)l.x=b/e,l.y=A/s,p.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new ig[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Xi=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function uo(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Qs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cl=class extends Qs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$l,endingEnd:$l}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kl:r=t,a=2*e-n;break;case jl:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Kl:o=t,c=2*n-e;break;case jl:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),M=x*x,m=M*x,d=-f*m+2*f*M-f*x,S=(1+f)*m+(-1.5-2*f)*M+(-.5+f)*x+1,b=(-1-p)*m+(1.5+p)*M+.5*x,A=p*m-p*M;for(let I=0;I!==a;++I)r[I]=d*o[h+I]+S*o[l+I]+b*o[c+I]+A*o[u+I];return r}},ll=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},hl=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=uo(e,this.TimeBufferType),this.values=uo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:uo(t.times,Array),values:uo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case vo:e=this.InterpolantFactoryMethodDiscrete;break;case Nc:e=this.InterpolantFactoryMethodLinear;break;case xa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vo;case this.InterpolantFactoryMethodLinear:return Nc;case this.InterpolantFactoryMethodSmooth:return xa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xa,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,p=u+n;for(let x=0;x!==n;++x){let M=e[u+x];if(M!==e[f+x]||M!==e[p+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Zn.prototype.TimeBufferType=Float32Array;Zn.prototype.ValueBufferType=Float32Array;Zn.prototype.DefaultInterpolation=Nc;var ps=class extends Zn{constructor(t,e,n){super(t,e,n)}};ps.prototype.ValueTypeName="bool";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=vo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Zn{};ul.prototype.ValueTypeName="color";var fl=class extends Zn{};fl.prototype.ValueTypeName="number";var dl=class extends Qs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Oe.slerpFlat(r,0,o,l-a,o,l,c);return r}},Zo=class extends Zn{InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Zo.prototype.ValueTypeName="quaternion";Zo.prototype.InterpolantFactoryMethodSmooth=void 0;var ms=class extends Zn{constructor(t,e,n){super(t,e,n)}};ms.prototype.ValueTypeName="string";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=vo;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Zn{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let p=l[u],x=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},rg=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jo=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},$o=class extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},$a=new le,Yh=new et,Zh=new et,xl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var _l=class extends xl{constructor(){super(new Uo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new _l}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ko=class extends Te{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Il="\\[\\]\\.:\\/",og=new RegExp("["+Il+"]","g"),Ll="[^"+Il+"]",ag="[^"+Il.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",Ll),lg=/(WCOD+)?/.source.replace("WCOD",ag),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ll),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ll),fg=new RegExp("^"+cg+lg+hg+ug+"$"),dg=["material","materials","bones","map"],vl=class{constructor(t,e,n){let s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ie=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(og,"")}static parseTrackName(t){let e=fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);dg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=vl;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var M2=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:jt,cos:ii,min:nr,max:ir,abs:yu,pow:pg,PI:ue,floor:gs,hypot:_u,sqrt:mg}=Math,ia=2*ue,yn=i=>ir(0,nr(1,i)),Jn=i=>i-gs(i),ae=i=>Jn(jt(i*132.431+47.883)*4768.53),$n=i=>(i=yn(i),i*i*(3-2*i)),Yi=[["#ff4a26","#611725","#fff3b1"],["#bf5cff","#2d0446","#fbd3ff"],["#2bd9ff","#123388","#d9ffff"],["#ff7b32","#80131f","#fff9da"],["#a4fb29","#254303","#e8ff99"],["#ff5a08","#a4040c","#fff797"],["#77ddff","#0846aa","#f1ffff"],["#a662ff","#3e1998","#eadbff"],["#ffa837","#963700","#fff697"],["#ffbb4a","#a83a11","#fff5a6"],["#fd244c","#96002b","#ffd2cf"],["#37ffdc","#19578a","#d2ffff"]],sa=new WeakMap,Ul=[],ea=Float32Array.from({length:4096},(i,t)=>ae(t+9)-.5);function er(i,t,e){let n=gs(i),s=gs(t),r=$n(i-n),o=$n(t-s),a=n&e,c=n+1&e,l=(s&63)<<6,h=(s+1&63)<<6;return(ea[a+l]*(1-r)+ea[c+l]*r)*(1-o)+(ea[a+h]*(1-r)+ea[c+h]*r)*o}var vu=[[50,7,18,0],[104,9,13,39],[181,17,5,109],[241,38,5,194],[255,76,7,239],[255,137,14,251],[255,195,36,255],[255,240,111,255],[255,255,227,255]];function gg(i,t){let e=gs(Jn(i)*24/(t?2:1))*(t?2:1);if(Ul[e])return Ul[e];let n=148,s=84,r;typeof OffscreenCanvas<"u"?r=new OffscreenCanvas(n,s):globalThis.document&&(r=document.createElement("canvas"),r.width=n,r.height=s);let o=r?.getContext("2d");if(!o)return;let a=o.createImageData(n,s),c=a.data,l=e/24;for(let h=1;h<s-1;h++)for(let u=1;u<n-1;u++){let f=(h*n+u)*4,p=u-117,x=h-42,M=yn(-p/102),m=x*.049+7,d=p*.035+l*4,S=er(d,m,3)+.43*er(d*2,m*2+9,7),b=p*.085+l*8,A=x*.113+13+S*2.15,I=er(b,A,7)+.42*er(b*2,A*2,15)+.25*er(b*4+5,A*4,31)+.17*er(b*8,A*8,63),C=yn((16-p)/31),T=x+S*(3+24*M)+7*M,g=.98-mg(T*T+pg(ir(-6,p+3),2))/21-M*.89+(.27+.66*C)*I+.25*S+.16,y=nr(1,u/20,(s-h)*.12,h*.12,(n-u)*.12),k=yn(g)*7.999,q=k|0,$=k-q,Z=vu[q],W=vu[q+1];for(let st=0;st<4;st++)c[f+st]=(Z[st]+(W[st]-Z[st])*$)*(st===3?y:1)}return o.putImageData(a,0,0),Ul[e]=r,r}function xg(i,t){let{lite:e,reduced:n}=t,s=n?0:t.clock;function r(I,C,T=0,L=1,F=L){i.save(),i.translate(I,C),T&&i.rotate(T),(L!==1||F!==1)&&i.scale(L,F)}function o(){i.restore()}function a(I,C=1,T=!1){i.globalCompositeOperation=T?"lighter":"source-over",i.globalAlpha=yn(C),i.fillStyle=I}function c(I,C,T,L=!1){a(I,C,L),i.beginPath(),i.moveTo(T[0],T[1]);for(let F=2;F<T.length;F+=2)i.lineTo(T[F],T[F+1]);i.closePath(),i.fill()}function l(I,C,T,L,F,g=F,y=0,k=!1){a(I,C,k),i.beginPath(),i.ellipse(T,L,F,g,y,0,ia),i.fill()}function h(I,C,T,L,F=!1){a(I,C,F),i.strokeStyle=I,i.lineWidth=T,i.beginPath(),i.moveTo(L[0],L[1]);for(let g=2;g<L.length;g+=2)i.lineTo(L[g],L[g+1]);i.stroke()}function u(I,C,T,L,F,g=F,y=!0){if(C<.01||F<.08||g<.08)return;r(T,L,0,F,g);let k=i.createRadialGradient(0,0,0,0,0,1);k.addColorStop(0,I),k.addColorStop(.21,I+"b1"),k.addColorStop(.55,I+"3b"),k.addColorStop(1,I+"00"),a(k,C,y),i.fillRect(-1,-1,2,2),o()}function f(I,C,T,L,...F){let g=i.createLinearGradient(I,C,T,L);return F.forEach((y,k)=>g.addColorStop(k/(F.length-1),y)),g}function p(I,C,T,L,F,g=1){u(F,.44*g,I,C,T,L),u("#fff2c8",.8*g,I,C,T*.18,L*.62)}function x(I,C,T,L,F,g=0){let y=gg(s+g,e);if(u("#ff4610",F*.63,I,C,T*46),!y){u("#ffb825",F,I,C,T*18);return}r(I,C,L,T),i.globalCompositeOperation="source-over",i.globalAlpha=F,i.drawImage(y,-117,-42,148,84),u("#fff394",F*.88,-4,0,20,13),o()}function M(I,C,T,L,F,g,y,k,q=5,$=0){if(n)return;let[Z,,W]=T;r(I,C,$);for(let st=0;st<(e?L*.55:L);st++){let O=st+q*55,j=Jn(k*s*(.64+.73*ae(O+67))+ae(O+14)),at=jt(ue*j),vt=(ae(O)-.5)*g*(.45+j*1.25),gt=-F*j,ft=vt+jt(s*3+st*27)*g*.08,V=y*(.4+ae(O+82)*2.65);l(st%3?Z:W,.94*at,gt,ft,V,y*.48,Math.atan2(-vt,F),!0)}o()}function m(I,C,T,L,F,g,y,k=0){let q=[],$=[],Z=e?9:16;for(let W=0;W<=Z;W++){let st=W/Z,O=k+F*jt(g+st*y)*st**.7+F*.28*jt(g*.7-st*y*2.33)*st,j=L*(1-st)*(.74+.22*ii(st*18+g));q.push(-T*st,O-j),$.unshift(-T*st,O+j)}c(f(0,0,-T,0,I,I+"bf",I+"00"),C,q.concat($),!0)}function d(I,C,T,L,F,g,y,k=1,q=!0){let $=e?6:11,Z=_u(T-I,L-C),W=[I,C],st=gs((s+g)*18)*77;if(!(Z<.2)){for(let O=1;O<=$;O++){let j=O/$,at=(ae(O+st)-.5)*y*jt(ue*j);W.push(I+(T-I)*j+(L-C)*at/Z,C+(L-C)*j-(T-I)*at/Z)}if(h(F,k*.23,4,W,!0),h(F,k*.54,1.8,W,!0),h("#c4fcff",k*.94,.73,W,!0),q&&!e&&!n){let O=2*gs($*.55);d(W[O],W[O+1],W[O]+(T-I)*.33+13*(ae(st+1)-.5),W[O+1]+(L-C)*.35+y*(ae(st+2)-.5),F,g+2,y*.43,k*.62,!1)}}}function S(I,C,T,L,F="#8edbff",g=0){r(I,C,g,T,L);let y=f(0,-1,0,1,"#fffaed",F,"#173659","#e6fff6");c("#181425",.96,[-.5,-1.23,1.22,0,-.5,1.23,-1,0]),c(y,1,[-.5,-1,1.04,0,-.5,1,-1,0]),c("#ffffff",.72,[-.54,-1,1.04,0,-.15,-.13,-1,0]),c("#040a19",.46,[-.54,1,.85,0,-1,0]),o()}function b(I,C,T,L,F,g=1){r(I,C,F,T,L);let y=f(-1,0,1,0,"#1365a5","#53cfff","#c8fcff");c(y,g,[-1,-.38,-.46,-1,1,0,-.6,1,-1,.48]),c("#0673b8",.79*g,[-1,-.38,-.41,-.16,1,0,-.6,1]),c("#93f2ff",.91*g,[-.47,-1,-.41,-.16,1,0]),c("#efffff",g,[-.5,-1,-.46,-.72,1,0]),c("#ffffff",.89*g,[-1,-.38,-.4,-.22,.84,0,-.46,-.08]),c("#67dffc",.77*g,[-.6,1,-.63,.65,.81,.05]),o()}function A(I,C,T,L,F,g=!1){let[y,,k]=F,q=T-I,$=L-C,Z=_u(q,$);if(Z<2)return;let W=Math.atan2($,q);r(I,C,W);let st=nr(24,.092*Z),O=ir(2,gs(Z/7.7));if(g)for(let j=0;j<O;j++){let at=(j+.5)/O,vt=4*st*at*(1-at),gt=Math.atan((4-8*at)*st/Z),ft=Z*at,V=j%2?1.15:2.1;for(let xt=0;xt<2;xt++)a(y,1),i.lineWidth=xt?1.1:2.25,i.strokeStyle=xt?j%2?"#a56d56":"#b8b2a1":"#25171a",i.beginPath(),i.ellipse(ft,vt-xt*.51,Z/O*.62,V,gt,0,ia),i.stroke();e||l("#fff7d9",.85,ft-1,vt-V-.31,1.6,.38,gt,!0)}else{for(let j=0;j<3;j++){let at=[];for(let vt=0;vt<=22;vt++){let gt=vt/22,V=jt(ue*gt)*((j-1)*11+jt(s*12+gt*13+j*2)*4.7);at.push(gt*Z,V)}h(y,.37,4-j*.26,at,!0),h(j===1?k:y,.96,1.1,at,!0)}for(let j=0;j<3;j++){let at=Jn(s*1.3+j*.33);p(at*Z,0,16,3,y,jt(at*ue))}}o()}return{ctx:i,t:s,lite:e,reduced:n,push:r,pop:o,ink:a,polygon:c,blob:l,line:h,glow:u,grad:f,flare:p,blaze:x,sparks:M,ribbon:m,arc:d,metal:S,frost:b,thread:A}}function _g(i,t,e){let{t:n,lite:s,reduced:r,push:o,pop:a,ink:c,polygon:l,blob:h,line:u,glow:f,grad:p,flare:x,blaze:M,sparks:m,ribbon:d,arc:S,metal:b,frost:A}=i,I=t.id,C=Yi[I],[T,L,F]=C,g=r?.043:t.age,y=n*12+I,k=.8+.2*jt(n*16),q=ir(16,nr(125,e+15)),$=p(0,-14,0,13,"#afc1cb","#293645","#574739","#b4c6cf","#32333b"),Z=p(0,-5,0,5,"#482019","#ffd984","#976340","#40222a"),W=(O=0)=>{o(0,0,O),x(0,0,26,4,F),a()};switch(I){case 0:{f(T,.44,-7,0,35,22),l("#211923",1,[-16,-3,-9,-5,3,-7,10,-7,18,-2,18,3,14,9,7,14,-4,15,-9,12,-16,10,-12,7,-1,8,7,6,9,2,7,-1,-15,4]),l($,.96,[-14,-3,6,-6,16,-2,17,2,10,10,1,14,-10,11,-15,10,-4,7,1,9,7,7,11,2,7,-2,-12,3]),u("#ffe49d",.87,.86,[-9,10,1,12,10,9,16,2,14,-2,5,-5,-9,-3],!0),l(Z,1,[-17,-4,-10,-4,-9,4,-18,4]);for(let O=0;O<3;O++)u("#331725",.68,.74,[-16+O*2,-4,-17+O*2,4]);l("#ffe8bc",1,[-2,-5,11,-13,7,-6,20,-1,4,0]),l("#923e2c",1,[11,-13,7,-6,20,-1,-2,-2]),u(T,.96,1.3,[-10,-2,13,-1,8,6],!0),x(15,-3,17,6,"#ffb169"),m(1,-2,C,10,q*.55,13,.83,3);break}case 1:{f(L,.72,-13,0,38,28,!1),f(T,.46,-9,0,45,33);for(let j=0;j<(s?5:10);j++){let at=ae(13+j);d(j%3?T:F,j%3?.63:.36,q*(.51+.39*at),1.2+3.1*at,10+11*at,j*4-y*.62,6+j*.4,(j%2?-1:1)*(3+at*7))}o(0,jt(y*.51)*2,-.12*jt(y*.44));let O=p(-9,0,12,3,"#512379","#bf81ff","#fbecff","#a659de");l(O,.86,[-12,-5,-7,-12,1,-14,10,-11,14,-6,13,-1,16,3,11,4,12,10,8,12,3,11,-3,5,-10,4]),l(L,.91,[1,-5,10,-4,8,-.4,4,1,1,-1]),l(L,.94,[13,-2,10,2,12,3]),l("#3b1159",1,[7,5,11,5,12,8,7,7,0,5,-3,1]);for(let j=0;j<4;j++)u(F,.77,1,[3+j*2,4+j*.48,4+j*2,6+j*.52]);f(T,.7,6,-2,7,5),x(7,-2,17,3,"#ff8bff"),u(F,.88,.84,[-7,-11,1,-13,10,-10,13,-6],!0),a(),m(-10,0,C,12,q,28,.8,2.4);break}case 2:{let O=s?nr(q,80):q;f(T,.49,-O*.36,0,O*.76,13);for(let j=0;j<3;j++){let at=j-1;S(-O,at*9,8,0,T,j*1.72,at?31:15,at?.57:1)}st(10),m(-4,0,C,18,O,41,.65,4.7);break}case 3:{d(T,.42,.8*q,4,7,y*.2,6),m(0,0,C,9,q*.69,24,.82,4.6),f(T,.25,0,0,26),o(0,0,g*19-.35);for(let O=0;O<3;O++){let j=[],at=19+O*2.7;for(let vt=0;vt<12;vt++){let gt=1.1-vt*.116-O*.17;j.push(at*ii(gt),at*jt(gt))}u(O?T:F,.45-O*.12,1.2-O*.27,j,!0)}l($,1,[-22,-3,5,-3,5,3,-22,3]);for(let O=-21;O<-4;O+=2.6)u(Z,.96,1.7,[O,-3,O-1,3]);l("#221d28",1,[-6,-8,17,-8,17,-2,23,11,21,15,12,18,0,19,-7,14,-4,6]),l($,1,[-5,-7,16,-7,16,-1,22,10,20,14,11,17,1,17,-6,14,-3,6]),l("#cdd3e0",.98,[-6,14,0,14,10,13,22,9,21,13,11,17,1,17]),u("#fff0ce",.96,1.14,[-5,14,1,17,11,16,21,12],!0),u("#615049",.8,.7,[-4,-3,12,-4,14,3,-2,7]);for(let O=0;O<3;O++)h("#15101e",.9,O*6,-3.3,1.2);x(18,13,13,5,F,.79),a();break}case 4:{let O=s?10:21;d(T,.39,q,3.8,5,y*.45,8),f("#80ea19",.44,-17,0,42,14);for(let j=0;j<O;j++){let at=Jn(g*2.65+ae(j+9)),vt=-at*q,gt=(ae(j)-.5)*16-14*at*at,ft=.4+ae(j+43)*1.8;j%3===0&&f(T,.25*jt(at*ue),vt,gt,ft*3.4),h(T,jt(at*ue)*.75,vt,gt,ft),h(F,jt(at*ue),vt-.25*ft,gt-.25*ft,.31*ft)}l($,1,[-16,-1.7,14,-1.4,22,0,14,1.5,-16,1.6]);for(let j of[-1,1])l(Z,1,[-4,0,-13,j*6,-18,j*6,-14,0]),u(T,1,.97,[-4,0,2,j*3,19,0],!0);b(8,0,10,2.8,F),f(T,.78,11,0,13,6),W();break}case 5:{let O=.74+.24*$n(e/71);f("#812107",.39,-q*.43,0,q*.67,24,!1),M(1,0,O,.029*jt(y),1);for(let j=0;j<(s?2:5);j++){let at=ae(j+8);d(j%2?T:"#ffb209",.46,q*(.63+at*.5),2.3*at,16+at*7,-y*.83+j*3,8+j*.35,(j%2?7:-7)*at)}m(-9,-1,C,26,q,45,.93,2.53),x(3,0,44,7,"#ff7d18",.5*k);break}case 6:{f(T,.47,-18,0,60,22);for(let O=0;O<4;O++)d(O%2?T:F,.23,q*(1-ae(O)*.4),3.7,7,O*5-y*.4,9,-7+O*4.5);for(let O=0;O<(s?6:15);O++){let j=Jn(n*2.9+ae(O)),at=-q*j,vt=ae(O+1)*32-15;A(at,vt,1+ae(O+52)*4,.65+ae(O*3),O*n*.72,.97*jt(j*ue))}A(-7,1,23,9,-.08),A(-6,4,17,5,-.35),A(-2,-4,21,6,.25),A(5,0,25,6,0),f(T,.41,0,0,34,8),x(21,0,26,4,F,.8),W(-ue*.23);break}case 7:{f(T,.44,-7,0,39,23);for(let O of[-1,1])d(T,.72,.95*q,2.7,10,y+O,7,O*3),b(-7,O*5,18,3.5,"#ad8dfd",-.31*O),u(F,.88,.65,[-18,O*10,-2,O*5,15,0],!0);b(0,0,24,5,"#c064fa"),x(19,0,18,5,F,.83);for(let O=0;O<(s?4:9);O++){let j=Jn(n*3+ae(O)),at=-q*j,vt=jt(O*3+n*7)*18*j;o(at,vt,O*4+n*8),l(O%2?T:F,.89*jt(j*ue),[-4,-1,3,-3,1,4],!0),a()}break}case 8:{f(T,.4,-5,0,38,30);for(let O=-1;O<2;O++){let j=O*11;o(6-yu(O)*5,j,O*.06);let at=[],vt=[];for(let gt=0;gt<=10;gt++){let ft=gt/10,V=-q*ft,xt=12*(ft*ft-.65*ft)+O*9*ft;at.push(V,xt),vt.unshift(V,xt+jt(ft*ue)*4.3)}l(p(0,0,-q,0,"#ffffce","#ffbd35","#f9510c00"),.91,at.concat(vt),!0),b(3,1,12,2.6,F,-.17),f(F,.49,9,0,11,4),a()}m(-2,0,C,16,q*.6,32,1,3);break}case 9:{f(T,.94,-14,9,81,12);for(let O=0;O<(s?14:28);O++){let j=Jn(n*3+ae(O+33)),at=ae(O+97),vt=-q*j,gt=13-jt(ue*j)*(10+at*34);o(vt,gt,j*O),l(O%3?"#46262a":"#ae5c2f",jt(ue*j),[-4,-1,1,-3,5,1,0,3]),u(T,jt(ue*j),.9,[-4,-1,1,-3,5,1],!0),a()}for(let O=0;O<5;O++){let j=-O*10,at=-(1-O*.2)*(23+jt(y+O)*6);l($,.95,[j-9,11,j+4,at,j+8,11]),l("#2e1f26",1,[j-8,11,j+4,at,j+2,11]),u(T,.93,1.4,[j-8,10,j+4,at,j+6,10],!0)}x(-9,11,60,5,T),m(-12,10,C,15,40,30,1.23,3.5,9,1.2);break}case 10:{f(T,.74,-5,0,31,20);for(let O=0;O<4;O++){let j=[],at=10+O;for(let vt=0;vt<=22;vt++){let gt=vt/22*ia;j.push(at*ii(gt+n*4+O*.47)+jt(gt)*2,6*jt(gt+n*6-O*1.3))}u(O===1?F:T,.89,1,j,!0)}b(4,0,18,1.7,"#ffa6a1"),x(11,0,21,4,"#ff4752"),m(0,0,C,12,q*.62,18,.66,3);break}case 11:{f(T,.48,-12,0,48,21);for(let O=0;O<6;O++)d(O%4?T:F,.52,q*(.61+ae(O)*.45),2.1,14,O*2-y*.74,7,O%2?5:-5);l(Z,1,[-38,-1.8,7,-2,7,2,-38,1.8]);for(let O of[-1,1]){let j=O*12;u($,1,5,[-17,0,-8,j,10,j]),u(T,.9,1.52,[-17,0,-8,j,10,j],!0),b(6,j,14,3,F)}b(6,0,23,5,"#69ccbf"),f(T,.9,-12,0,12),x(21,0,19,4,F),m(-13,0,C,15,q,31,.65,3);break}}function st(O){f(T,.8,0,0,O*3),f(F,1,0,0,O),W(.04),W(1.43)}}var vg=[[27,-22,-1],[19,-22,-1],[0,-27,4],[22,-13,-1],[28,-5,-1],[1,-13,1],[36,-9,-1],[0,-29,1],[0,-23,4],[24,-15,-1],[0,-29,4],[43,-5,-1]],na=new et;function pn(i,t,e,n=0,s=0,r=0){return na.set(n,s,r).applyMatrix4(i.b[e].matrixWorld),t(na.x,na.y,na.z)}function yg(i,t,e,n,s){let{t:r,reduced:o,lite:a,flare:c,glow:l,push:h,pop:u,blaze:f,arc:p,sparks:x,blob:M,ribbon:m}=i,d=t.id,S=Yi[d],[b,,A]=S,I=!e,C=e?.action,T=C?.kind==="cast",L=T?C.p:-1,F=T?$n((L-.02)/.33)*(1-$n((L-.43)/.28)):0,g=C?.tech||C?.kind==="special"?jt(ue*yn(C.p)):0,y=ir(F,g*.7),k=.84+.16*jt(r*4.6+d),q=I?.85:.57,$=[1,2,4,5,6,7,10,11].includes(d),Z=t.b.weapon.visible&&t.b.weapon.children.length,W=Z?pn(t,n,"weapon",...vg[d]):s,st=pn(t,n,"handF",0,-7),O=I?.88:1;if(Z||y>.02){let at=(.24+y*.51)*k;l(b,at,W.x,W.y,11+y*15),c(W.x,W.y,8+y*9,2.4+y*2,b,at),!o&&(y>.13||I&&!$)&&x(W.x,W.y,S,I?3:7,9+12*y,10,.48,1.8,d,ue*.49)}if($||y>.02){let at=k*(q+.47*y),vt=s.x,gt=s.y;if(l(b,at*.46,vt,gt,O*13+y*16),$&&l(b,.25*at,st.x,st.y,10),y>.1&&l(A,y*.7,vt,gt,9+y*4),d===5)f(vt,gt,.19+.17*y,ue*.52,.84),(!a||I)&&f(st.x,st.y,.14,ue*.48,.6,.51),x(vt,gt,S,7,27,13,.46,1.61,4,ue*.49);else if(d===2){if(!o&&(y>.08||jt(r*3)>.36)){let ft=pn(t,n,"foreN",0,-4,0);p(ft.x,ft.y,vt,gt,b,d,6,.49+.43*y,!1),Z&&p(vt,gt,W.x,W.y,b,d+1,8,.41+y*.5,!1)}}else if(d===1||d===7||d===11){h(vt,gt,1.52);for(let ft=0;ft<2;ft++)m(b,(.32+y*.24)*k,16+ft*4+y*12,1+ft*.73,5+ft,r*-7+ft*3,8.4,ft*4-2);u()}else if(d===4)for(let ft=0;ft<(a?3:6);ft++){let V=Jn(r*1.1+ft*.37),xt=vt+4*jt(7*V+ft);M(ft%3?b:A,.63*jt(ue*V),xt,gt-17*V,.68+V*.5,.68+V*.5,0,!0)}else $&&x(vt,gt,S,6,15,12,.49,1.58,d,ue*.54);if(y>.11&&!o){let ft=7+y*10;h(vt,gt);for(let V=0;V<(a?4:9);V++){let xt=Jn(r*3+ae(V)),K=ae(V+1)*ia+xt*2,Y=(.4+xt)*ft;M(V%2?b:A,y*jt(ue*xt),Y*ii(K),Y*jt(K),1.5,.51,K,!0)}u()}}if(!T||o)return;let j=$n((L-.36)/.072)*(1-$n((L-.43)/.144));if(c(s.x,s.y,46,8+j*6,b,j),d===7&&L>.42&&L<.72){let at=(L-.42)/.3,vt=e.x-e.sign*ir(0,(C.startGap||105)-105),gt=n(vt,65,0);l(b,.32*(1-at),gt.x,gt.y,38,76);for(let ft=0;ft<14;ft++){let V=n(vt+(ae(ft)-.5)*56,11+ft*9+at*29,12);M(A,(1-at)*.67,V.x,V.y,1+ae(ft),4+ae(ft)*5,ft+at*3,!0)}}}function Mg(i,t,e,n){let{t:s,lite:r,reduced:o,glow:a,arc:c,blaze:l,sparks:h,blob:u,frost:f,line:p,flare:x}=i;if(!e?.hp||!(e.poison||e.burn||e.freeze||e.frozen||e.shock||e.bound))return;let M=pn(t,n,"chest",0,13,0),m=M.x,d=M.y;if(e.poison){let S=yn(e.poison*2);a("#87f012",.21*S,m,d,34,59);for(let b=0;b<(r?6:15);b++){let A=Jn(s*.9+ae(b+76)),I=m+(ae(b+17)-.5)*54+3*jt(A*8+b),C=d-63*A+42,T=.49+1.3*A,L=jt(A*ue)*S;u("#75cf21",.59*L,I,C,T),u("#e4ff7d",.87*L,I-.33*T,C-.24*T,T*.33)}}if(e.burn){let S=yn(e.burn*2),b=[M,pn(t,n,"armN"),pn(t,n,"thighF",0,-13,0),pn(t,n,"armF"),pn(t,n,"hips")];for(let A=0;A<(r?3:5);A++){let I=b[A],C=.2+.09*ii(A*2.7-s*9);l(I.x,I.y,C,ue*.5+.09*jt(s*12+A),S*.77,A%2?.5:0)}h(m,d+21,Yi[5],14,72,37,.7,.95,6,ue*.5)}if(e.shock){let S=yn(e.shock*6);a("#44c8ff",S*.4,m,d,42,63);let b=["head","armN","shinN","footF","handF","handN"];if(!o)for(let A=1;A<b.length;A++){let I=pn(t,n,b[A-1]),C=pn(t,n,b[A]);c(I.x,I.y,C.x,C.y,"#45baff",A*5.4,19,.78*S,!1)}}if(e.frozen||e.freeze){let S=e.frozen?nr(.97,e.frozen*12):.28*yn(e.freeze*2);a("#55beff",S*.36,m,d,43,69);let b=n(e.x,e.y+6,3),A=yn((.98-(e.frozen||.93))*6.5);for(let I=0;I<(r?5:9);I++){let C=ae(I*4+7),T=(7+20*C)*(.5+.5*A),L=(ae(I)-.5)*84;f(b.x+L,b.y-T*.66,T,5+5*C,-ue*.5+L*.015,S)}if(e.frozen)for(let[I,C,T]of[["armF",0,.52],["handN",-5,.33],["thighN",-14,.32],["shinF",-16,.34],["armN",-3,-.56],["hips",1,-.28]]){let L=pn(t,n,I,0,C);f(L.x,L.y,16*A,9,-ue*.5+T,.7*S)}h(m,d+31,Yi[6],13,82,63,.68,.88,13,1.56)}if(e.bound){let S=yn(e.bound*6),b=pn(t,n,"hips");for(let A=0;A<(r?3:5);A++){let I=[];for(let C=0;C<=13;C++){let T=C/13;I.push(b.x+(2*T-1)*25,b.y-23+A*11+jt(ue*T)*6+(T-.5)*17*ii(A*4.6+.5*jt(s*8)))}p("#ab082b",S,2.16,I),p("#ff4964",S,.83,I,!0)}x(b.x+11,b.y,11,4,"#ff334c",S*.8)}}function bg(i,t,e,n,s){let{reduced:r,t:o,push:a,pop:c,glow:l,flare:h,metal:u,arc:f,line:p,blaze:x,blob:M,lite:m,polygon:d,thread:S,frost:b}=i,{id:A,slot:I,sign:C,x:T,y:L,block:F,perfect:g}=t,y=Yi[A],[k,q,$]=g?Yi[6]:y,Z=yn(e/.56),W=1-$n(e/.22),st=1-(1-Z)**3,O=s(T,L,7),j=n[I],at=n[1-I];if(!at||!j)return;if(!r&&!F&&[0,1,11].includes(A)){let gt=pn(j,s,"handN",0,-9,0),ft=pn(at,s,"chest",0,9,5);if(A===0&&e<.29)S(gt.x,gt.y,ft.x,ft.y,y,!0);else if(A!==0){let V=$n(Z);for(let xt=0;xt<(m?3:6);xt++){let K=yn(V-xt*.038),Y=ft.x+(gt.x-ft.x)*K,ut=ft.y+(gt.y-ft.y)*K+jt(K*ue)*(-28+12*jt(xt*4.7+o*11));l(xt?k:$,.71*jt(Z*ue),Y,ut,xt?12:19,xt?6:16)}}}if(a(O.x,O.y,0,C,1),l(k,(F?.61:.82)*W,0,0,F?31:52),h(0,0,68,8,$,W),r){c();return}if(F){let gt=11+31*st,ft=[];for(let V=0;V<=16;V++){let xt=(V/16-.5)*2.12;ft.push(-ii(xt)*gt+14,jt(xt)*gt)}p(k,.47*W,5,ft,!0),p($,.91*W,1.39,ft,!0)}if(!F&&A===5&&e<.34)for(let gt=0;gt<(m?3:7);gt++){let ft=gt*2.438+.33;x(ii(ft)*st*49,jt(ft)*st*40-12*st,.27+.17*ae(gt),ft+ue,(1-$n(e/.34))*.91,gt%2?.5:0)}if(!F&&A===2&&W>.11)for(let gt=0;gt<(m?3:6);gt++){let ft=gt*2+e;f(1,0,47*ii(ft),47*jt(ft),k,gt*4,33,W*.8,!1)}let vt=m?11:24;for(let gt=0;gt<vt;gt++){let ft=(1-$n(Z*(1+.86*ae(gt+11))))*.92;if(ft<.02)continue;let V=gt*2.399+.5,xt=(17+48*ae(gt+1))*st,K=ii(V)*xt*(F?.65:1),Y=jt(V)*xt-19*st+46*Z*Z,ut=.48+ae(gt+18);(A===6||A===7)&&!F&&gt%3===0?b(K,Y,5*ut,1.56*ut,V+e*7,ft):A===9&&!F&&gt%3===1?d(q,ft,[K-3,Y-3,K+4,Y-5,K+6,Y+1,K-2,Y+4]):M(gt%3?k:$,ft,K,Y,ut*(1+4*W),.66*ut,V,!0)}if(!F&&(A===8||A===7||A===3)){let gt=A===8?3:1;for(let ft=0;ft<gt;ft++){let V=(ft-1)*7,xt=(ft-1)*3;p(k,1-Z,2.2,[V+23,xt-29,V,xt,V-14,xt+24],!0),p($,W,.88,[V+23,xt-29,V,xt,V-14,xt+24],!0)}}c()}function Rr(i,t,e,n,s){if(!t?.length||!i)return;let r=xg(i,n);i.save(),i.lineCap=i.lineJoin="round";let o=[];for(let[a,c]of t.entries()){if(!c?.obj.visible)continue;let l=e?.units[a],h=o[a]=pn(c,s,"handN",0,-9,0);(!l||l.hp>0)&&(yg(r,c,l,s,h),l&&Mg(r,c,l,s))}if(e){for(let c of e.shots||[]){let{x:l,y:h}=s(c.x,c.y,2),u=o[c.slot];u&&(c.id===0||c.id===10)&&r.thread(u.x,u.y,l,h,Yi[c.id],c.id===0);let f=s(c.x,0,0);c.id!==9&&(r.glow("#14071d",.21,f.x,f.y,23,4,!1),r.glow(Yi[c.id][0],c.id===5?.49:.22,f.x,f.y,28,5)),r.push(l,h,0,c.sign,1),_g(r,c,c.travel??yu(c.x-c.from)),r.pop()}let a=sa.get(e);a||(a={units:e.units,hits:[],frozen:[]},sa.set(e,a)),a.units!==e.units&&(a.hits.length=0,a.units=e.units,a.frozen=[]);for(let c of e.units)!c.frozen&&a.frozen[c.slot]&&!n.reduced&&a.hits.push({id:6,x:c.x,y:c.y+62,slot:1-c.slot,sign:-c.sign,clock:n.clock-.094}),a.frozen[c.slot]=!!c.frozen;for(let c=a.hits.length-1;c>=0;c--){let l=a.hits[c],h=n.clock-l.clock;h>.56||h<0?a.hits.splice(c,1):bg(r,l,h,t,s)}}i.restore()}Rr.hit=(i,t,e,n)=>{if(!i||!t||!Number.isFinite(n))return;let s=sa.get(i);(!s||s.units!==i.units)&&(s={units:i.units,hits:[],frozen:[]},sa.set(i,s));let{id:r,x:o,y:a,slot:c,sign:l,perfect:h}=t;s.hits.push({id:r,x:o,y:a,slot:c,sign:l,perfect:h,block:e,clock:n}),s.hits.length>6&&s.hits.shift()};var{sin:Ae,cos:Ye,abs:Rn,PI:rr}=Math,Dl=[[10907230,4344154,12819302,12454434,16722210,1.08],[5915251,3483720,12560329,6365834,12997119,.96],[2569026,8555938,13886714,1138305,1768191,.96],[12745576,7421486,13472344,8199451,16741148,1.24],[2110777,3167827,12224323,1719860,7864087,.88],[4923174,4400680,14647365,9770256,16737285,1.04],[5402529,4555689,14088447,3168394,9302015,.98],[2169908,5452654,11313614,5252975,15426047,.83],[10703661,6567456,15516293,6957586,16756261,1.08],[2630710,9068600,16173160,9245218,16758059,1.2],[14924991,5515322,16106379,10030118,16717385,.8],[1602672,2710113,15841874,1083265,1769434,1.12]],Sg=[[7496820,3294558,14136188,15242773,16758297],[2975857,1653568,12115663,1078628,4456395],[2628395,5132374,13345943,9701658,16718111],[9213102,3491683,11129826,1396868,8774399],[2366783,4272221,11974862,3415617,15035903],[1320775,2440291,7262463,2446977,8843007],[8797770,9050148,16755832,5578022,16729646],[3413799,8602406,16768404,8729619,16757813],[10135754,4346237,12641023,1451334,6344446],[1913909,3303523,14522201,8536604,5308383],[10000558,2635088,15136510,9613521,5823481],[5450816,3547702,12864043,8462366,16754228]],Je=(i,t=.1,e=.63,n=0)=>new Xi({color:i,metalness:t,roughness:e,emissive:n}),Fn=(i,t=1)=>{let e=new Ve;return e.scale.set(t,1,t),i.add(e),e};function ra(i,t,e,n=0,s=0,r=0){let o=new pe(t,e);return o.position.set(n,s,r),i.add(o),o}function aa(i,t,e,n){let s=e.flat(2),r=[],o=(e.length-1)*n;for(let c=0;c<o;c+=n)for(let l=0;l<n;l++){let h=c+l,u=c+(l+1)%n;r.push(h,h+n,u,u,h+n,u+n)}for(let c=1;c<n-1;c++)r.push(0,c,c+1,o,o+c+1,o+c);let a=new Te;return a.setAttribute("position",new oe(s,3)),a.setIndex(r),a.computeVertexNormals(),ra(i,a,t)}function an(i,t,e,n=12,s=1,r=null){let o=c=>Math.sign(c)*Math.pow(Rn(c),s),a=e.map(([c,l,h,u=0,f=0],p)=>Array.from({length:n},(x,M)=>{let m=M*rr*2/n,d=o(Ye(m)),S=o(Ae(m)),b=[u+l*d,c,f+h*S];return r?r(b,d,S,p,m):b}));return e[0][0]>e.at(-1)[0]&&a.reverse(),aa(i,t,a,n)}function qe(i,t,e,n=6){let s=e.map(a=>new et(...a)),r=[],o=new et(1,0,0);for(let a=0;a<e.length;a++){let c=e[a],l=s[a],h=s[Math.min(a+1,s.length-1)].clone().sub(s[Math.max(0,a-1)]).normalize();Math.abs(o.dot(h))>.97&&(o=Math.abs(h.y)<.9?new et(0,1,0):new et(0,0,1)),o.addScaledVector(h,-o.dot(h)).normalize();let u=o.clone().cross(h);r.push(Array.from({length:n},(f,p)=>{let x=p*2*rr/n;return l.clone().addScaledVector(o,c[3]*Ye(x)).addScaledVector(u,(c[4]??c[3])*Ae(x)).toArray()}))}return aa(i,t,r,n)}function Yt(i,t,e,...n){return qe(i,t,n.map(s=>[...s,e]),4)}function rn(i,t,e,n,s,r=.73){return ra(i,new Xo(r),t,e,n,s)}var oa=(i,t=.85)=>Math.sign(i)*Math.pow(Rn(i),t);function on(i,t,e,n,s=1.44,r=0,o=13){let a=[],c=[];for(let h=0;h<e.length;h++){let[u,f,p,x=0,M=0]=e[h],m=h/(e.length-1),d=Array.from({length:o},(b,A)=>{let I=A/(o-1)*2-1,C=n+I*s,T=oa(Ye(C)),L=oa(Ae(C)),F=(1-Rn(I))*Math.max(0,1-Rn(I*2.35))*Math.min(1,Rn(r)*.47),g=I*I;return[x+T*(f+F),u+r*(g-.5)*(.96-m*.7)+.13*Ae(9*I),M+L*(p+F)]}),S=d.map(([b,A,I])=>[x+(b-x)*(1-.52/f),A+.17-.34*m,M+(I-M)*(1-.52/p)]).reverse();a.push([...d,...S]),c.push(d)}return aa(i,t,a,o*2),c}function Nn(i,t,e,n,s,r,o=0,a=0,c=.15,l=13){an(i,t,[[-.55,.61],[-.41,1],[.38,1],[.54,.6]].map(([h,u])=>[e+r*h,n-.83*(1-u),s-.83*(1-u),a]),l,.88,([h,u,f],p,x,M,m)=>{let d=c*Ae(m*4+e*.91);return[h+p*d,u+o*x+c*Ye(m*3.1+e*.4),f+x*d]})}function sr(i,t,e,n,s,r,o,a=0){let c=Fn(i);c.position.set(e,n,s),c.rotation.y=-a,Yt(c,t,.54,[0,-o,-r],[.05,o,-r],[.12,o,r],[0,-o,r],[0,-o,-r]),Yt(c,t,.41,[.12,0,-r],[.58,0,-.8],[.13,0,1.3])}function Mn(i,t,e,n,s,r,o,a,c,l=0,h=7){let u=[[0,.93],[.12,1],[.46,.64],[.79,.31],[1,.018]].map(([f,p])=>[e+r*f+l*Ae(f*rr),n+o*f,s+a*f,c*p,c*p*.73]);qe(i,t,u,h)}function Pr(i,t,e,n,s=17){an(i,t,e,s,.93,([r,o,a],c,l,h,u)=>{let f=h&&h<e.length-1?n:0,p=f*(.66*Ae(5*u+o*.26)+.3*Ye(3*u-.62*o)+.46*Ye(9*u+.15*o));return[r+c*p,o+f*(1.12*l+1.12*Ye(3*u+h*.53)),a+l*p]})}var wg=[5910577,4470090,2374476,6960944,2506297,5253410,4346212,3417406,5451297,5390387,5709354,2507589],Tg=[3156279,2367024,2504003,4075561,2962742,3155240,3357004,2432560,5058595,3222569,2825513,2174516],si=(i,t)=>new Zt(i).multiplyScalar(t);function Mu(i,t,e=0){let[n,s,r,o,a]=(e?Sg:Dl)[t],c=1+(Dl[t][5]-1)*.84,[l,h,u,f,p,x,M,m,d,S,b,A]=Dl.map((E,v)=>t===v),I=h||x||d||A,C=p||m||b,T=l||S||M||u||A,L=Je(si(n,f?.66:.42),.04,.74),F=Je(si(s,T?.33:.38),T?.47:.19,T?.54:.73),g=Je(si(s,T?.52:.61),.39,.51),y=Je(si(r,.485),.61,.39),k=Je(u||M?9016995:7170660,.67,.39),q=Je(3420984,.59,.45),$=Je(1512731,.14,.73),Z=Je(si(o,.48),.013,.88),W=Je(si(o,.24),.03,.82),st=Je(u||M?3157300:4204325,.04,.68),O=Je(u||M?4669768:6833722,.07,.63),j=Je(e?si(s,.38):wg[t],.07,.82),at=Je(e?si(s,.3):Tg[t],.02,.87),vt=Je(d?9335125:x?5060144:p?8548700:h?6180185:M?6777208:6706252,.01,.92),gt=Je(si(a,.46),.08,.46,si(a,x?.85:.41)),ft=Je(M?11912402:h?8942979:10257511,.12,.58),V=Fn(i.chest,c),xt=Fn(i.hips,.55+.45*c);if(an(V,f||d||h||x?L:j,[[-7,8.4,11.3],[-1,9.3,12],[4,9.8,12.5],[9,10.6,14.4],[14,11,16.3],[17,11.5,17.4],[19,12.8,18],[22,13.4,18.3],[26,12.6,19.1],[29,11.1,20.5],[31,9.1,20],[33,7.8,17.4],[35,7.4,12.4],[37,6.6,8,.35],[39,6.2,6.6,1]],28,.89,([E,v,N],w,P,U,B)=>{let H=Rn(P),R=1.18*Math.sin(H*3.18),_=v>=19&&v<=29?1.54:v<17?.57:0,X=E>0?_*(R-.36)-.34*Ye(10*B):.64*Ye(6*B);return[E+w*X,v+(v>=15&&v<=32?R-H*1.65:0),N]}),an(V,$,[[32,7.1,7.3],[36,6.82,6.79,.48],[41,6.26,6.3,1.4],[46,6.29,6.05,1.58]],18),T){for(let v=0;v<4;v++){let N=1+v*4.76,w=11.66+v*.83,P=14+v*1.43,U=on(V,v%2?F:g,[[N-3,w,P],[N-2.41,w+.51,P+.51],[N+.7,w+.28,P+.46],[N+3,w+.66,P+1]],0,2.38,v===3?4.65:3.72,22);Yt(V,S?y:q,.37,...U[0])}let E=on(V,F,[[14,13.8,17.6],[15,14.54,18.8],[18,15,19.34],[22,15.2,20.43],[27,13.8,20.4],[31,11.69,18.72],[33.9,8.76,13.43]],0,1.79,S?9.3:6.4,21);Yt(V,S||A?y:k,.49,...E[0]);for(let v of[-1,1]){let N=E.map(w=>w[10+v*4]);Yt(V,S||A?y:q,.35,...N);for(let w of[1,3,5])rn(V,y,...N[w],.61)}if(u)for(let v of[-1,1]){for(let N=0;N<5;N++){let w=N*.49;Yt(V,N===0?gt:q,.5,[14.8,25-N*1.53,v*5],[15.15,25-N*1.4,v*8],[12.15-w*.18,28-N*1.5,v*13])}qe(V,$,[[10,31,v*9,2.2],[11,35,v*11,2],[-1,39,v*12,2.7],[-10,31,v*11,2.33],[-14,20,v*6,2.14]])}}if(h||x||A){for(let E of[-1,1]){for(let v=0;v<5;v++){let N=25-v*4.4,w=14.85-v*.66,P=19-v*1.07,U=5-v*.68,B=[[-4,N+2,E*P,1.4],[4,N+3,E*(P-.7),2.72],[w-3,N,E*(P*.67),2.95],[w-.2,N-U,E*6.6,2.02],[w+.8,N-U-1.6,E*(v%2?1.2:2),.12]];qe(V,v%2?F:g,B,x?5:9),qe(V,A?y:gt,B.map(([H,R,_,X],ht)=>[H+.48*X,R-.79*X+Ae(ht*13)*.4,_+E*.47*X,X*(x?.114:.064)+.05]),5)}for(let v=0;v<4;v++)Mn(V,g,-9,32-v*5,E*12,-6,9-v,4*E,2.84,-1)}if(x)for(let E=0;E<3;E++){let v=E*1.83;Yt(V,gt,.39,[14+v*.1,26,v],[16.4,22-v*.28,v-2],[15.7,21,v],[15.8,18,v-.8],[14.5,15,v+1.3])}}let Y=Je(8611145,.02,.78),ut=Je(5773591,.06,.65);if(f){on(V,Y,[[-3,12.8,14.1],[6,12.94,15.8],[11,13.16,16.3],[19,14.5,17.8],[24,15.11,16],[29,14.5,13]],0,1.21,.2);for(let E of[-1,1])qe(V,st,[[12.42,26,10*E,1.82],[8.8,35,11*E,1.56],[0,38,E*10,1.5],[-10,30,E*14,2]]);for(let E=0;E<11;E++){let v=Ae(E*2.39),N=11+4.4*Ye(v),w=11*v;Yt(V,ut,.32+Rn(Ae(E*.62))*.56,[N,25-E*.56,w],[N+.38,21-E*.83,w+1],[N-.46,20-E*1.03,w+.6])}}if(C){Pr(V,j,[[-4,10.8,14],[1,11,14.4],[6,11.3,15.82],[8,11.2,15.6],[11,12.4,16.4],[18,13.82,20],[24,15.9,21.1],[28,14.6,21.55],[32,11,19],[38,6,9]],.72,21);for(let E of[-1,1])qe(V,b?Z:F,[[8,34,E*12,2.64],[12.8,28,E*10,2.34],[16.23,22,E*6,2.36],[14.47,17,E*.98,2.22],[12.3,11,-E*5,1.9],[8,5,-E*12,2.17]],8)}if(l||p||S||d||b||f||M){let E=[[3,1,-14],[10.4,6,-11.2],[13.2,10,-7.3],[15,14,-3],[16.1,18,1.1],[16.2,22,5],[14.7,26,8.9],[10.89,30,12],[6.76,33.8,13.6],[0,35,14],[-7.6,32,14.6],[-10,28,12.4],[-14,22,7.3],[-13,14,.2],[-9,7,-9],[-6,1,-14]];qe(V,b?Z:st,E.map(([w,P,U])=>[w,P,U,.99,3.54]),10);for(let w of[-1,1]){let P=E.map(([U,B,H])=>[U+.62,B-1.69*w,H+1.86*w]);Yt(V,b?y:O,.31,...P.slice(1,7));for(let U=2;U<7;U+=2)rn(V,y,...P[U],.52)}let N=Fn(V);N.position.set(16.53,18,1),N.rotation.x=.8,sr(N,y,0,0,0,3.49,2.67)}if(!u&&!f&&!x&&!h){let E=C&&!b?F:d?L:Z,v=C?3.5:0;an(V,E,[[26,12.7+v,19+v],[29,13.8+v,19+v],[32,13.24+v,17+v],[35,11.75+v,14.3+v],[38,10.42+v,11+v],[41,9.4+v,9.1+v]],24,.93,([N,w,P],U,B,H,R)=>[N+.6*Ye(6*R),w-3.1*U+1.29*Ae(4*R+H*.61),P+.53*Ae(7*R)]);for(let N=0;N<3;N++){let w=31+N*3.1,P=14.4+v-N*1.22,U=18.3+v-N*2.34;an(V,N===1?C?$:W:E,[[-2,-.8],[-1.42,.09],[-.37,.68],[1,.45],[1.84,-.73]].map(([H,R])=>[w+H,P+R,U+R]),22,.96,([H,R,_],X,ht,G,it)=>{let yt=Ae(5*it+N*.72)*.67+.34*Ye(it*7+G*.36);return[H+X*yt,R+(N%2?-1:1)*ht*1.82-3.85*X+1.23*Ae(3*it-.75*N)+yt*.54,_+ht*yt]})}}else for(let E=0;E<3;E++)Nn(V,E===1&&u?gt:E===0?g:q,34+E*2.4,8.93-E*.75,11.2-E*1.51,E===1&&u?.8:2.55,.42,0,.35);Pr(xt,at,[[-12,6,10.53],[-10.3,9.4,15.26],[-7,11.32,17.23],[-3,12.5,18.3],[2,11.91,17.9],[9,10.88,16.1],[15,9.56,13.51],[20,9,12.4]],.53);for(let E=0;E<4;E++)Nn(xt,C||l||M?E%2?W:Z:E%2?j:st,1.9+E*3,12.97-E*.37,18-E*.56,4.41,1.82-E*.8,0,.71,20);Nn(xt,st,6.01,13.64,18.71,5.49,-1.7,-.1,.12,22);for(let E of[-1,1])Nn(xt,O,6.01+E*2.12,13.73,18.9,.75,-1.7,-.1,.08,22);sr(xt,y,13.85,6.15,0,4.1,2.97);for(let E=-5;E<=5;E++)E!==0&&rn(xt,y,13.8*oa(Ye(E*.34)),6.1-1.69*Ae(E*.34),18.86*oa(Ae(E*.34)),.54);if(l||p||u||f||M)for(let E=0;E<2;E++){let v=Fn(xt);v.position.set(3.2-E*9,3.7-E*1.5,18.48-E*1.21),v.rotation.y=E?-.43:.18,an(v,st,[[4,3.7,2.15],[2.5,4.27,3.22],[-4,3.87,3.09],[-7,3.6,2.4],[-7.52,3.1,1.93]],10,.54),an(v,O,[[4.16,4.12,2.73],[3.57,4.21,3.25],[0,3.93,3.6],[-1,3.09,3.57]],10,.54),rn(v,y,0,.12,3.66,.74)}if(p||u)for(let E=0;E<3;E++){let v=12.4-1.96*E,N=9+2.89*E;an(xt,F,[[7,1.12,1.12,v,N],[-4,1.56,1.56,v,N],[-5,1.2,1.2,v,N]],7);for(let w of[6.8,-1.81])qe(xt,w<0?gt:y,[[v,w,N,1.62],[v,w+1.16,N,1.62]],8)}if(!u&&!d){let E=f?33:C||S||M?25:13;for(let v=0;v<(f?1:3);v++){let N=v===0?.12:v===1?-.61:.69,w=E-v%2*4,P=f?.92:C?.48:.34,U=on(xt,f?Y:C?j:v%2?W:Z,[[-w,14,18],[-w*.74,14.2,18.95],[-w*.38,13.76,18],[1,12.97,17.91]],N,P,4.4,12);Yt(xt,f?ut:W,.37,...U[0])}}if(l||h||M||A)for(let E=0;E<14;E++){let v=1.6+E*.149,N=ra(xt,new bi(1.46,.344,4,7),k,15*Ye(v),4.6-10*Ae(rr*E/13),19.7*Ae(v));N.rotation.y=.5*rr-v,N.rotation.x=E%2?1.18:-.19}for(let E of[-1,1]){let v=E===1?"N":"F",N=Fn(i["arm"+v],c),w=Fn(i["fore"+v],c),P=Fn(i["thigh"+v],.44+.56*c),U=Fn(i["shin"+v],.44+.56*c),B=Fn(i["foot"+v],.65+.35*c),H=Fn(i["hand"+v],.55+.45*c),R=I||f?L:C?j:$,_=E*1.52;if(an(N,R,[[6.4,2.7,3.8],[5.3,5.23,6.27],[3.1,7.44,7.84],[0,8.17,8.02],[-4,8.48,7.88],[-7,8.03,7.38],[-10,7.86,6.5,.04],[-14,8.13,6.41,.4],[-18,7.44,5.9,.51],[-21,6.03,5.36,.41],[-24,5.24,5.1],[-27,4.51,4.92],[-29,3.31,3.51]],18,.93,([G,it,yt],St,Rt,zt,rt)=>[G+.34*Ye(rt*3+it*.23),it+.79*Ae(2*rt+it*.22),yt+.53*Ae(3*rt-it*.29)]),l||M||S||u||A||h||x){let G=Fn(N,(E>0?1:.9)*(S?1.09:1));if(G.position.set(0,.82,E*1.39),!(l&&E<0)){let it=l||S?-10:M?-12:-8,yt=on(G,F,[[it,8.77,9.1],[it+.6,9.58,9.45],[-5,10.48,10.48],[-2,11,11.3],[2,10.44,10.51],[5.3,9.4,9.32],[7.43,7.35,7.29],[8.65,4.88,4.82],[8.88,1.05,1.06]],_,2.55,3.26,19);Yt(G,S||A?y:q,.71,...yt[0]),Yt(G,k,.23,...yt[1]);for(let St=3;St<17;St+=3)rn(G,y,...yt[1][St],.54);if(l||u||S||M){let St=on(G,g,[[-6.85,10.5,10.9],[-6.31,11.1,11.31],[-1.42,11.71,11.95],[3.58,10.36,10.84],[6.68,8.13,8.78]],_,u?1.24:1.04,3.2);Yt(G,u?gt:S?y:k,.32,...St[0]);for(let Rt of[1,11])Yt(G,y,.29,...St.map(zt=>zt[Rt]))}if(l||S||M||A||h||x){let St=M?13:h?17:S?10:7,Rt=M?6:x?9:S||l?3:5;for(let zt=0;zt<Rt;zt++){let rt=zt/(Rt-1),ot=11*rt-6.1,At=(6.1+1.23*Ae(zt*9.71))*E,ct=(.57+.43*Rn(Ae(zt*1.98)))*St,pt=h?g:M?zt%2?k:ft:l?k:S?y:F;Mn(G,pt,ot,3.64-2*Rn(.5-rt),At,h?-10+rt*7:(rt-.73)*7,ct,E*(4.68+rt*3.1),M?3.11:x?3.45:l?2.74:2.08,h?1.56:0,M||x?4:7)}}if(l||S){let St=l?k:y;for(let Rt of[-1,1])Yt(G,St,.44,[0,3.1,E*11.85],[Rt*3,4.5,E*10.65],[Rt*6.92,2.52,E*9.86],[Rt*8.46,-1.23,E*9.55],[Rt*7.38,-4.66,E*9.72]),qe(G,q,[[0,2,E*11.88,1.27],[Rt*3.34,2.4,E*11.36,1.64],[Rt*6.74,-.36,E*10.62,.68],[Rt*5.61,-4.33,E*10.95,.11]]),rn(G,St,Rt*3.8,1.84,E*12.73,.66);ra(G,new bi(2.78,.57,6,14),St,0,-3.04,E*13.85),Yt(G,q,1.08,[0,1.44,E*11.96],[0,1.2,E*14.19],[0,-1.18,E*14.21],[0,-1.79,E*12])}if(u)for(let St=0;St<4;St++){let Rt=2-St*1.48;Yt(G,St===3?gt:q,.52,[-6.3,Rt,E*10.46],[-1,Rt,E*12.84],[4.15,Rt-1.6,E*11.81],[8.2,Rt-2.7,E*9.13])}if(M)for(let St=0;St<5;St++){let Rt=St*.43;Mn(G,St%2?k:g,-7+3.33*St,2.52,8.35*E,-2+St*.85,-11.82+3*Ye(St*2.1),E*(3+3.4*Ae(Rt*1.83)),2.84,.26,4)}if(x||h)for(let St of[4,7,10,14]){let Rt=yt.map((rt,ot)=>rt[St+(ot%3===0?1:0)]),zt=Rt[4];Mn(G,St%2?F:g,zt[0],zt[1]-2,zt[2],St%2?-3:2,3.6,E*3.03,1.98,-.21,4),Yt(G,gt,x?.48:.23,...Rt.slice(1,7))}}}else if(d)for(let G=0;G<36;G++){let it=rr*.41+G*2.4,yt=Ye(it),St=Ae(it),Rt=8-G*.53;Mn(N,[L,st,O][G%3],yt*3,Rt,St*3,11*yt-4,-11,11*St,4.04,2,5)}else if(f){Yt(N,ut,.53,[0,3,E*7.7],[3,0,E*7.93],[1,-4,E*8.15],[-1,-8,E*7.1]);for(let G=0;G<5;G++)Yt(N,$,.31,[-1,2-G*2.4,E*7.83],[4-G,1-G*2.4,E*7.84])}else Pr(N,b?Z:F,[[6,5.7,6.46],[2,9.03,8.92],[-4,10.6,9.47],[-6,10.44,9.21],[-9,9.93,8.84],[-13,9.87,8.35],[-16,9.35,7.64],[-20,8.23,6.82],[-21,6.83,6.22]],.64);for(let G=0;G<(C?2:3);G++)Nn(N,G===0?st:G===1?vt:I?st:O,-11.33-G*2.25,8.88+.67*C,7.46+C,2.54,G===2?-E:E*.91,.15,.23);if(I||sr(N,y,1,-11.34,7.78*E,1.78,1.19,_),C){let G=on(N,b?W:j,[[-14,10.45,9.33],[-6,11.98,10.92],[1,11.54,10.57],[5,9.84,8.93],[7.88,6,6]],_,1.78,5,14);Yt(N,p?st:Z,.72,...G[0]);for(let it of[3,6,9,12]){let yt=G[0][it];qe(N,m?F:b?Z:st,[[...yt,1.88],[yt[0]-.58,yt[1]-2,E*10.15,1.26],[yt[0]-1.51,yt[1]-3-3.21*Ae(it),E*10.07,.08]],5)}}an(w,R,[[4,3.61,4.26],[1,5.61,5.57],[-2,6.55,5.9,.37],[-5,7.04,6.21,.83],[-8,6.87,6.21,.93],[-11,6.18,5.32,.81],[-14,5.34,4.94,.39],[-17,4.53,4.3,.24],[-21,4.3,3.6],[-24,3.67,3.41]],17,.85);for(let G=0;G<7;G++){let it=G===0?0:Math.max(0,G-1)*.52;Nn(w,G%3?I||f?vt:st:C?W:O,-6-G*2.47,7.22-it,6.49-it*.91,3.19,G%2?E*1.51:-E*.62,.68-it*.22,.24)}if(!d&&!f){let G=on(w,T||I?F:W,[[-19.56,5.23,5.05,.2],[-18.83,5.76,5.27,.23],[-14,6.54,6.22,.39],[-9,7.93,7.33,.68],[-3,8.2,7.72,.47],[.16,7.48,7.14]],E*1.82,1.31,-2.16);for(let it of[0,5])Yt(w,S||A?y:q,.42,...G[it]);for(let it of[1,11]){Yt(w,u?gt:k,.28,...G.map(yt=>yt[it]));for(let yt of[1,3,4])rn(w,y,...G[yt][it],.49)}if(h||x||M||l||S||A)for(let it=0;it<3;it++){let yt=-3-it*4;Mn(w,M?ft:h||x?g:k,-4,yt,E*4,-5.75+it*.38,6.22-it*.89,E*2.34,1.82,-.26)}if(l||S||u||M)for(let it=0;it<(u?5:3);it++){let yt=-15.3+it*(u?2.57:3.85),St=6.9+(yt+15.3)*.164,Rt=on(w,it%2?F:g,[[yt,St,St-.42],[yt+.66,St+.34,St+.17],[yt+3.04,St+.54,St+.33],[yt+4.49,St+.44,St+.31]],E*1.59,1.18,-2.14,9);Yt(w,u&&it===0?gt:q,.34,...Rt[0]);for(let zt of[1,7])rn(w,y,...Rt[1][zt],.44)}if(x||h)for(let it=0;it<2;it++)Yt(w,gt,x?.39:.18,...G.map((yt,St)=>yt[4+2*it+St%2]))}Nn(w,st,-20.4,5.04,4.5,2.51,.37,0,.1);let X=I||f?L:u||S||M?q:$;an(H,X,[[2.21,3.69,3.2],[0,4.1,3.35],[-3,4.9,3.45,.32],[-5.7,5.28,3.33,.42],[-8,4.91,2.84,.5,.5*E],[-9,4.6,1.71,.56,.47*E]],12,.77);for(let G=0;G<4;G++){let it=4.25-G*2.46,yt=-8.54+.19*G*G,St=[[it*.89,-3.66,2.28*E,1.04],[it,yt+1.07,2.74*E,1.49],[it,yt-.72,2.29*E,1.41],[it,yt-1.42,-.75*E,1.43],[it-.2,yt-1.04,-2.54*E,1.26],[it-.37,yt+.54,-3.68*E,1.18],[it-.42,yt+2.85,-3.43*E,.88]];qe(H,X,St,7),qe(H,T?F:I?g:st,St.slice(1,3).map(([Rt,zt,rt,ot])=>[Rt,zt,rt+E*.56,ot*.89]),7),T&&rn(H,k,it,yt+.31,4.4*E,.41),I&&Mn(H,ft,it-.36,yt,-3.8*E,-.62,4.55,-1.16*E,.96)}if(qe(H,X,[[2,-1,-E*1.24,2.14],[4.92,-3.42,-E*2.34,2.32],[4.97,-5.4,-E*4.04,2.26],[1.6,-6.75,-E*4.79,1.69],[-.3,-7.11,-E*4.63,.69]],9),T&&on(H,F,[[-6.7,5.3,3.85],[-5.72,5.57,4.2],[-2.81,5.19,4.04],[-1.58,4.71,3.87]],_,1.14,.91,9),Pr(P,at,[[5.17,7.89,7.5],[1,10.41,9.65],[-4,11.36,10.17],[-9,11.32,10.16],[-11,11.41,10.32],[-13,10.98,9.61,.14],[-16.25,10.81,9.41,.41],[-19.54,10.33,9.37,.54],[-21,10.61,9.39,.56],[-24,9.34,8.18,.83],[-26,9.5,8.37,.67],[-28.72,8.27,7.72,.51],[-30.33,8.58,7.39,.26],[-33,7.36,7.17,.23],[-36,6.79,6.36],[-39,4.57,4.74]],.71,22),!C&&!f&&Nn(P,st,-16.3,11.72,10.36,3.75,-2*E,.42,.18),!C&&!f&&Nn(P,I?vt:O,-22.63,10.77,9.46,2.38,E*1.47,.66,.23),S||M||u||A||l&&E===1)for(let G=0;G<3;G++){let it=-23+G*5.25,yt=11.2+G*.74,St=on(P,G%2?F:g,[[it,yt-.35,yt-1.02],[it+.66,yt,yt-.72],[it+5,yt+.16,yt-.43],[it+7,yt-.35,yt-.71]],E*1.29,.99,4.09);Yt(P,S?y:q,.42,...St[0]);for(let Rt of[2,10])rn(P,y,...St[1][Rt],.57)}else{let it=on(P,C?j:h?F:f?Y:j,[[-(p||m?33:b?28:f?26:22),11.4,9.96],[-18,11.8,10.9],[-11,12.27,11.32],[-4,12.21,11.08],[0,11.81,10.76]],_,C||f?1.73:.88,3.22);if(Yt(P,C?Z:O,.49,...it[0]),Yt(P,st,.43,...it.map(yt=>yt[0])),C||I||f)for(let yt=2;yt<11;yt+=2){let St=it.map(zt=>zt[yt]),Rt=St[0];Yt(P,C?F:h||x?g:st,.44,...St),f||Mn(P,h||C?F:st,...Rt,-.68,-3.21-2.49*Ae(yt*.67),.39*E,1.54)}else sr(P,y,0,-15,E*11,2.91,1.38,_)}Pr(U,T?$:st,[[5.6,4.8,4.96],[3,6.54,6.43,.31],[0,7.19,7.04,.45],[-4,7.27,6.92,-.27],[-7,7.83,7,-.82],[-11,7.96,7.3,-1.27],[-14,7.83,7.24,-1.49],[-17,7.21,6.91,-1.54],[-21,6.51,6.07,-1.37],[-24,5.64,5.76,-.72],[-27,5.78,5.62,-.51],[-31,5.5,5.26,-.33],[-36,4.9,4.72]],.32);for(let G=0;G<4;G++){let it=-9.2-6.52*G,yt=9.14-Math.max(0,G-.4)*.95;Nn(U,G===0?I?st:O:G%2?st:I?j:O,it,yt,yt-.28,3.59,G%2?-1.26:2.09,-1.22+G*.34,.24),G%2===0&&sr(U,q,-1.34,it+1.88,E*(yt-.19),1.96,1.34,E*1.6)}let ht=on(U,T?g:I?F:st,[[-7.83,7.54,7.3],[-5,8.71,7.71],[-1,8.98,7.92],[3.8,8.31,7.68],[6.76,6.12,6.73]],0,1.73,3.82);Yt(U,S?y:q,.48,...ht[0]);for(let G of[1,11])rn(U,k,...ht[2][G],.73);if(!C&&!f&&!d){let G=on(U,I?g:F,[[-5,8.87,8.32],[-4.5,9.23,8.81],[1,9.55,9.07],[4.31,9.04,8.44],[6.39,7.44,7.13],[7.11,5.91,5.93]],E*.19,1.5,-3.69);Yt(U,S?y:q,.38,...G[4]);for(let it of[1,11])Yt(U,q,.34,...G.map(yt=>yt[it]));Yt(U,x||h?gt:q,.41,...G.map(it=>it[6]))}if(!d&&!f){let G=on(U,T?F:j,[[-30,6.71,6.42],[-28.61,7.02,6.74],[-22,7.79,7.67,-.54],[-14,9.24,8.72,-1.05],[-8.23,9.65,9.33,-1.11],[-6.34,9.81,9.31,-1.06]],0,1.48,-4.11,15);for(let it of[0,7,14])Yt(U,S?y:T?q:st,it===7?.47:.39,...G.map(yt=>yt[it]));for(let it of[1,13])for(let yt of[1,3,4])rn(U,y,...G[yt][it],.53)}if(h||x||M)for(let G=0;G<3;G++)Mn(U,M?ft:g,-5,-11-G*4,E*4,-4.2,4.7-G,E*2.45,1.41);if(an(B,$,[[-5.88,10.9,5.02,5.12],[-5.37,11.43,5.55,5.19],[-4.22,11.41,5.68,5.14],[-3.63,11.08,5.54,5.04]],20,.68,([G,it,yt],St,Rt)=>[G,it+1.06*Math.pow(Math.max(St,0),4),yt]),an(B,st,[[-4.59,11.05,5.54,5.05],[-2.93,11.25,5.48,5.04],[-1.16,10.43,5.36,4.86],[.4,8.09,5.15,2.61],[2,6.54,5.01,1.03],[4.18,5.86,5.33,.45],[7.27,5.54,5.07,-.29]],18,.76),d||h)for(let G=-1;G<=1;G++)Mn(B,ft,10.46,-1.72,G*3.27,6.41,-2.83,G*1.25,1.62,1.05);else{on(B,T?F:O,[[-4.39,10.99,5.71,5.48],[-2.34,11.42,5.82,5.08],[-.28,10.24,5.69,5.09],[.39,8.06,5.14,4.72]],0,1.31,.84,15);for(let G=0;G<3;G++)Yt(B,T?q:st,.49,[5+G*2.71,-2,5.52],[5+G*2.71,1-G*.66,4.22],[5+G*2.71,2-G*.68,0],[5+G*2.71,1-G*.66,-4.22],[5+G*2.71,-2,-5.52])}Nn(B,O,4.02,6.36,5.81,2.62,E*1.1,.23),sr(B,q,.6,5.09,E*5.81,1.58,1.26,_)}for(let E=0;E<3;E++){let v=i["tail"+E];if(A)for(let N=-1;N<=1;N++){let w=2.54-E*.68;qe(v,L,[[.9,2,5*N,w+.4],[-1,-6,6*N,w],[-.1,-15,5*N,E===2?.06:w-.18]]);for(let P=0;P<3;P++)rn(v,gt,-1-w,-3-4*P,N*6,.53)}else if(!u)for(let N=-1;N<=1;N++){let w=C||M?9:l||S?7:5.3,P=(C||M?9.8:7.69)*N,U=E===2?12+Ye(N*3)*4:15;an(v,N===1?Z:N===0?W:j,[[1,1.34,w,N,P],[-5,1.18,w*1.14,.4+N,P],[-U,1.12,E===2?.23:w,N,P]],10,.75,([B,H,R],_,X,ht,G)=>[B-.79*Ye(3*G+E*.28),H,R])}}let z=i.weapon;if(!z)return;function Q(E,v,N=k){let w=[],P=[];for(let[U,B,H,R=-1,_=.95]of v){let X=Math.min(_,H);w.push([[U,B-H,R],[U,B-H*.68,R-X*.66],[U,B,R-X],[U,B+H*.76,R-.63*X],[U,B+H,R],[U,B+H*.73,R+.71*X],[U,B,R+X],[U,B-.68*H,R+.66*X]]),P.push([U,B-H,R,.23])}aa(z,E,w.reverse(),8),qe(z,N,P,5)}function tt(E,v,N=1.48,w=st){Yt(z,w,N,[E,-5,-1],[v,-5,-1]);for(let P=0;P<5;P++){let U=-6.66+P*3.25;Yt(z,P%4===0?y:O,N+.26,[U,-5,-1],[U+.96,-5,-1])}for(let P of[E,v-2.2])Yt(z,y,N*1.52,[P,-5,-1],[P+2.2,-5,-1])}if(l){tt(-16,29,1.71),Q(q,[[9,-18,.03],[13,-16.24,2.7],[17,-14,5.22],[21,-12.56,7.36],[24.46,-11.11,8.48],[28,-11,8.22],[30.7,-14,6.45],[32,-20.3,1.34],[32.6,-22,.07]]),Yt(z,k,1.26,[20,-3,-1],[25,1.26,-1],[28,1.21,-1]),Yt(z,y,.44,[16,-14,0],[22,-15.86,.11],[27,-16.4,.15],[30.4,-18,-.21]);for(let E of[21.72,26.67])rn(z,k,E,-8.1,.12,.87)}else if(h){tt(-9,21,1.43,ft),qe(z,ft,[[16,-4,-1,2.16],[22,-3,-1,3.83],[26,-6,-1,3.72],[27,-12,-1,3.31],[24,-18,-1,2.92],[18,-21,-1,2.23],[11,-20.3,-1,1.48],[6,-17,-1,.64],[5,-14,-1,.04]],10),Yt(z,gt,.44,[21,-3.7,1.64],[25.5,-8,1.91],[25,-13,1.83],[23,-17,1.47],[18,-21,.64],[12,-20,.09]);for(let E=0;E<4;E++)Mn(z,F,24,-4-E*3,-1,6,-E,0,1.78,-.46)}else if(u||b||d||m){let E=m?1:b?5:3;for(let v=0;v<E;v++){let N=v-(E-1)*.5,w=N*(b?7:4),P=(d?23:m||b?29:27)-1.4*Rn(N),U=m?.82:3.88;qe(z,d?ft:m?k:q,[[N*1.92,-3,U,m?1.8:1.04],[N*2.88,-9,U+.79,m?3.14:1.36],[w*.81,-P*.72,U+.28,m?2.54:1.09],[w,-P,U-(d?4:0),.09]],m?4:6),d||Yt(z,u||m?gt:k,.28,[N*2.88,-9,U+1.94],[w*.81,-P*.72,U+1.27],[w*.98,-P*.94,U+.41])}m&&Yt(z,F,1.58,[-9,-9,.82],[9,-9,.82])}else if(f)tt(-8,10,1.32),Q(k,[[7,-5,.93],[9,-7.42,5.74],[13,-7.77,6.24],[26,-7.23,6.73],[28.21,-7.33,6.19],[29,-7,4.27]],ut),rn(z,$,25.9,-3.11,.07,.87);else if(p)tt(-8,16,1.18,y),Yt(z,F,1.91,[8,-5,-1],[16,-5,-1]),Yt(z,gt,1.38,[10,-5,-1],[14.5,-5,-1]),Q(k,[[16,-5,2.7],[19.67,-5,2.38],[23,-5,1.46],[29,-5,.08]]),Yt(z,y,.94,[7,-10,-1],[7,0,-1]);else if(x)for(let E=-2;E<=2;E++){let v=E*2.2;Mn(z,g,v,-7,2,-1,-5.54+Rn(E)*.78,.52,1.98,.49,5),Yt(z,gt,.6,[v,-5,4.06],[v+.9,-8,4.2],[v-.4,-11,2.92]),Mn(z,gt,v,-7,2.64,4+E,-2.61,4.91-Rn(E),1.01,1.55)}else if(M)tt(-9,10,1.58,F),Yt(z,y,1.19,[9,-12,-1],[9,1,-1]),Q(k,[[9,-5,2.7],[12,-5.8,4.1],[15,-5.2,3.64],[27,-5.5,3.26],[32,-6.8,2.83],[38,-9.6,.04]],gt),Yt(z,gt,.32,[11,-5,.07],[22,-5,-.02],[32,-7,-.02],[36,-9,-.6]);else if(S){tt(-17,31,1.96,q),an(z,F,[[5.87,6.42,5.82,24,-1],[4.32,7.21,6.56,24,-1],[2,5.64,5.18,24,-1],[-11,5.95,5.34,24,-1],[-13,7.14,6.46,24,-1],[-16,6.46,5.93,24,-1]],12,.34);for(let E of[-13.03,4.14])Nn(z,y,E,8.35,7.82,1.23,0,24);for(let E of[21,27])Yt(z,y,.66,[E,3,4.38],[E,-12,4.38]);rn(z,y,24,-5,4.72,2)}else if(A){tt(-23,33,1.41,F);for(let E=-1;E<=1;E++)qe(z,y,[[24,-5,-1,1.71],[27,-5+6*E,-1,1.49],[33,-5+7*E,-1,1.34],[39,-5+7*E,-1,.86],[43-2*Rn(E),-5+6*E,-1,.04]],6),Mn(z,gt,33,-5+7*E,-1,6,0,0,1.65,.21,5)}}var wi=Math.PI,{sin:ie,cos:Re}=Math,cn=i=>{i(1),i(-1)},ca=([i,t,e])=>new et(i,t,e),Ag=[[1,0,0],[.7,0,.7],[0,0,1],[0,1,0]];function bu(i,t,e=0){let n=new Ve,s=[.87,.93,.88,.94,.87,.94,.88,.86,.92,.89,.82,.92][t];n.scale.set(s,.92,s),n.position.y=-.44,i.head.add(n);let r=(K,Y)=>{Y.attributes.normal||Y.computeVertexNormals();let ut=new pe(Y,K);return n.add(ut),ut},o=(K,Y=.1,ut=.53,z=0)=>new Xi({color:K,metalness:Y,roughness:ut,emissive:z}),a=o(722960,0,.89),c=o(1642270,.05,.79),l=o(328458,0,1),h=o(14336926,.12,.43),u=o(12882514,.78,.34),f=o(3617090,.69,.38),p=o(9864843,.72,.35),x=o(15785915,.05,.31),M=o(3285031,.2,.6),m=(K,Y=K)=>o(Y,.14,.29,K),d=(K,Y,ut,z,Q,tt=Q,E=Q,v=0,N=0,w=9)=>{let P=r(K,new js(1,w,Math.max(4,w-3)));return P.scale.set(Q,tt,E),P.position.set(Y,ut,z),P.rotation.set(0,N,v,"YXZ"),P};function S(K,Y,ut){let z=new Te;z.setAttribute("position",new oe(Y,3)),z.setIndex(ut),r(K,z)}function b(K,Y,ut,z,Q=!0){let tt=[],E=[];for(let v=0;v<ut;v++)for(let N=0;N<Y;N++)if(tt.push(...z(v,N*2*wi/Y)),v>0){let w=v*Y+N,P=v*Y+(N+1)%Y;E.push(w-Y,w,P-Y,P-Y,w,P)}if(Q)for(let v of[0,(ut-1)*Y]){let N=[0,0,0],w=tt.length/3;for(let P=0;P<Y;P++)for(let U=0;U<3;U++)N[U]+=tt[(v+P)*3+U]/Y;tt.push(...N);for(let P=0;P<Y;P++){let U=v+P,B=v+(P+1)%Y;v?E.push(w,B,U):E.push(w,U,B)}}S(K,tt,E)}function A(K,Y,ut=16,z=0){b(K,ut,Y.length,(Q,tt)=>{let[E,v,N,w,P=0,U=0]=Y[Q],B=Re(tt),H=ie(tt),R=1+z*Re(tt*ut*.5);return[(v+N+(v-N)*B*R)*.5,E+P*H*H+U*Math.max(0,-B),w*H*R]})}function I(K,Y,ut=7,z=1){let Q=Y.map((v,N)=>ca(Y[Math.min(Y.length-1,N+1)]).sub(ca(Y[Math.max(0,N-1)])).normalize()),tt=new et(0,0,1),E=Q.map(v=>(Math.abs(v.dot(tt))>.98&&tt.set(0,1,0),Math.abs(v.dot(tt))>.98&&tt.set(1,0,0),tt.addScaledVector(v,-tt.dot(v)).normalize(),[tt.clone(),tt.clone().cross(v)]));b(K,ut,Y.length,(v,N)=>{let[w,P]=E[v],U=Y[v],B=U[3];return ca(U).addScaledVector(w,B*Re(N)).addScaledVector(P,z*B*ie(N)).toArray()})}function C(K,Y,ut,z=.5,Q=1){let tt=ca(Ag[Q]);tt.z*=Y;let E=ut.map(([B,H,R])=>new et(B,H,Y*R)),v=E.reduce((B,H)=>B.add(H),new et).divideScalar(E.length),N=new et;E.forEach((B,H)=>N.add(B.clone().sub(v).cross(E[(H+1)%E.length].clone().sub(v)))),N.dot(tt)<0&&E.reverse();let w=E.length,P=[],U=[];for(let[B,H]of[[.82,-.8],[1,0],[.8,.4],[.012,1]])for(let R of E)P.push(...v.clone().lerp(R,B).addScaledVector(tt,H*z).toArray());for(let B=0;B<3;B++)for(let H=0;H<w;H++){let R=H+B*w,_=(H+1)%w+B*w;U.push(R,_,R+w,_,_+w,R+w)}for(let B=1;B<w-1;B++)U.push(0,B+1,B,w*3,w*3+B,w*3+B+1);S(K,P,U)}let T=(K,Y,ut,z=7,Q=1)=>I(K,ut.map(([tt,E,v,N])=>[tt,E,Y*v,N]),z,Q),L=o(1512480,.06,.81),F=o(11372124,.25,.46),g=o(1117717,.04,.94),y=o(10191209,.63,.39),k=K=>ie(K*71.37+3.217)*.5+.5;function q(K,Y,ut=24,z=null){b(K,ut,Y.length,(Q,tt)=>{let[E,v,N,w,P=1,U=0]=Y[Q],B=Re(tt),H=ie(tt),R=ht=>Math.sign(ht)*Math.pow(Math.abs(ht),P),X=[(v+N)*.5+(v-N)*.5*R(B),E+U*H*H,w*R(H)];return z?z(X,Q,tt):X})}function $(K,Y){let ut=Math.min(K.length-1.00001,Y*(K.length-1)),z=Math.floor(ut),Q=ut-z;return K[z].map((tt,E)=>{let v=K[z+1][E],N=K[Math.max(z-1,0)][E],w=K[Math.min(z+2,K.length-1)][E];return tt+.5*Q*(v-N+Q*(2*N-5*tt+4*v-w+Q*(3*(tt-v)+w-N)))})}let Z=(K,Y,ut,z=6,Q=1,tt=8)=>T(K,Y,Array.from({length:tt+1},(E,v)=>$(ut,v/tt)),z,Q);function W(K,Y,ut=10,z=9,Q=4,tt=1){let E=m(Y.emissive.getHex(),16762810),v=[[.2,-.12,-2.62],[.15,.42,-1.7],[-.44,.69,-.48],[-2.31,1.58,2.52],[-1.85,.29,1.86],[-1.25,-.46,.35],[-.47,-.48,-1.27]],N=(w,P,U,B,H)=>C(w,K,v.map(([R,_,X])=>[ut+R*P+U,z+_*H,Q+X*P]),B);N(l,tt*1.35,-.3,.46,1.8),N(Y,tt,.25,.39,tt*.93),N(E,tt*.55,.27,.39,tt*.6),T(g,K,[[ut+.5,z+.35,Q-2,.11],[ut+.07,z+.6,Q-.62,.21],[ut-1.41,z+1.05,Q+1,.19],[ut-2.95,z+2.18,Q+3.5,.04]],5)}function st(K,Y,ut,z,Q,tt,E,v=x){cn(N=>{for(let w=0;w<ut;w++){let P=(w+.5)*z/ut,U=K-Math.pow(P/z,2)*Q,B=Y+.115*w,H=w===ut-2,R=tt*(H?1.39:.93)*(.93+k(w*N)*.14),_=z/ut*.49;T(v,N,[[U-.38,B+E*.52,P,_*.74],[U+.1,B-E*.38,P,_],[U-.01,B-E*R*.86,P,_*(H?.43:.92)],[U-.26,B-E*R,P,_*(H?.12:.6)]],6)}})}let O=o((e?[4798743,1062449,2758687,8688036,2366773,1386823,6563892,4335384,4608617,1324337,3357005,3085350]:[4067353,2299183,2565425,9853249,1451558,2692886,2111574,2166570,5781024,3615006,2759716,2431535])[t],.14,.72);A(O,[[-9,6.1,-8.6,7.77],[-7,6.45,-8.64,7.7],[-3,5.72,-8.7,7.53],[.33,5.64,-9.6,7.9],[5,4.4,-9,7.71],[9,4.3,-8,6.76]],18,.034);let j=(K,Y,ut,z,Q=.22)=>{b(K,36,6,(tt,E)=>{let v=[.07,.6,1,.84,.59,0][tt],N=ie(E*3.1+Y-.21*tt)*Q,w=ut+v+N;return[Re(E)*w-1.5,Y+(tt-2.5)*.49+ie(E)*z+Re(2*E+.45)*.38,w*ie(E)*.98]},!1)};t!==3&&t!==8&&(j(O,-4.75,8.35,1.32),j(t===6?f:L,-3.12,8.17,-.9),j(O,-1.66,8.37,.41));function at(K,Y,ut,z=0){let Q=[[[12.2,12.4,0],[12.35,13.4,4],[10,12,8.78],[8,8,10],[7.54,4.54,10],[6.68,-1.14,10.43],[3.77,-7,11.4],[2.65,-11.9,14]],[[10,17,0],[9,16.3,5],[6.74,13.36,9.85],[5.3,9,10.9],[4.63,4.55,11.2],[3.8,-1.82,12.1],[1,-7,13.41],[-.51,-12.56,14.86]],[[6,20.55,0],[5.65,19.5,5],[3.3,15.92,10.46],[1.6,11.5,11.47],[.16,4.45,11.42],[.83,-2.62,12.32],[-3,-7,13.84],[-3.4,-12.2,15]],[[0,22.64,0],[-1.64,21.28,5.8],[-1.13,17.4,10.57],[-2,11,11.9],[-3,4,11.8],[-3,-2,12.34],[-5.7,-8,13.16],[-6.3,-12.51,15.22]],[[-6,21.4+z,0],[-6,20+z,5.2],[-7.74,16.32+z*.7,9.72],[-8.75,10,10.8],[-8,4,11.12],[-9,-2,11.43],[-10,-7.3,12.94],[-10.7,-12.2,12.53]],[[-10,18+z,0],[-10,17+z,4.65],[-11.26,14.4+z*.6,7.46],[-12.6,9,8.42],[-12,4,8.63],[-13,-2,9.22],[-13.2,-7,10.22],[-14,-12,10.5]],[[-12-z,15.3+z,0],[-12-z,14,2],[-13,11.3,4],[-14,8,6],[-14.5,2,7],[-15,-4,7],[-15,-7,7.7],[-16.9,-12,8.71]],[[-13-z,14.87+z,0],[-14-z,12.9,0],[-14,10,0],[-15,8,0],[-15.9,2,0],[-16,-4,0],[-16.14,-7,0],[-17,-12,0]]];cn(tt=>{let E=[],v=[];function P(B,H){let[R,_,X]=$(Q.map(it=>$(it,H)),B),ht=(ie(H*wi)+.31*H)*ie(B*wi),G=ie(45*H+12*B+ie(7*B)*2.1)*.81+ie(84*H+32*B+ie(6*B)*2)*.34+ie(37*B-6*H)*H;return[R+ht*G*.28,_+ht*G*.5+(z&&H>.9?(H-.9)*13*ie(B*37):0),X+ht*G*1.33]}for(let B=0;B<=19;B++)for(let H=0;H<=23;H++){let[R,_,X]=P(B/19,H/23);if(E.push(R,_,tt*X),!B||!H)continue;let ht=B*24+H,G=[ht-23-2,ht-1,ht,ht-23-2,ht,ht-23-1];v.push(...tt===1?G:G.reverse())}S(K,E,v);let U=Array.from({length:24},(B,H)=>P(0,H/23));if(T(ut,tt,U.map(([B,H,R])=>[B-.58,H-.42,R-.68,1.47]),8),T(K,tt,U.map(([B,H,R])=>[B-.02,H,R,.73]),8),T(Y,tt,U.map(([B,H,R])=>[B+.45,H+.22,R+.45,.15]),5),!z)for(let B=4;B<20;B++){let[H,R,_]=U[B];T(y,tt,[[H+.24,R-.28,_+.42,.08],[H+.66,R,_+.59,.13],[H+.63,R+.22,_+.34,.06]],4)}}),j(K,-5.7,9.44,-1.6,.6),j(ut,-4.45,9.25,1.74,.4)}function vt(K,Y,ut,z){q(c,[[-1.4,9,-2,4.5],[1,10.6,-6.8,6.21,.84],[3,10.6,-8,6.74,.81],[5,9.9,-9,7],[8,8.95,-10,8.13],[10,8.94,-10.4,8.65],[13,9.57,-10.6,9],[17,9,-9,8],[21,4,-5,4.39]],24),q(K,[[-2.54,8.08,-1.7,4.2,.96,.8],[-2.1,10.4,-4.31,5.22,.96,1.12],[-.82,11.2,-4.71,6.14,.92,1.17],[.4,11.14,-5,6.88,.8,.69],[1.48,10.87,-3,6.4,.74,.85]],20),q(K,[[11.1,10.61,-10,9,.93,.6],[12.23,10.76,-10.3,9.52],[14.5,10.8,-10.9,9.14],[17.71,9.15,-9.84,8.31],[19.9,6.9,-7.43,6.43],[21.1,3.98,-4.4,4.6],[21.6,1,-2,2]],24),st(10.89,4.09,6,6.35,3.8,1.46,1,t===2?p:o(9733014,.23,.49)),st(10.9,1.27,6,6.35,3.9,1.37,-1,t===2?p:o(8548997,.24,.52)),cn(Q=>{C(K,Q,[[10.9,8.68,1.63],[8.95,7.56,4.7],[5.56,8.42,8.1],[4,7.26,8.58],[5.7,6,7.48],[9.33,4.43,4.9],[11.3,4.41,1.4]],1.18),Z(K,Q,[[9.8,7.37,3,.44],[8.35,7.21,6,.83],[6,7.3,8.15,1.1],[3.1,7,9.06,.76],[-.8,6,8.29,.34]],7),C(K,Q,[[-.55,7.8,8.43],[3.15,7.48,8.66],[4.42,4,7.15],[9,.3,4.92],[9,-1.4,3.5],[3,-.48,6.39],[-.81,3.28,7.69]],.99,2),C(K,Q,[[10.76,10.84,.2],[10.78,14.3,1.82],[6.46,15,7],[4,12.42,8.51],[6.73,11.86,7],[9.05,10.41,4.2]],1.36),W(Q,ut,10.04,9.34,4.25,.98),Z(Y,Q,[[11.13,9.94,.48,.36],[10.78,10.32,2.86,.64],[8.54,11.29,5.8,.74],[5.47,12.3,8.25,.58],[2.49,12.1,9,.07]],7),T(K,Q,[[10.8,10,.7,.45],[10.96,7,1.52,.47],[10.98,4.71,2.47,.65],[9.2,4.1,4.27,.39]],7),T(K,Q,[[11.3,4.35,.04,.36],[10.93,4.53,2.78,.5],[9.19,4.81,4.31,.53],[7.13,4.9,6.25,.26]],6),z&&T(Y,Q,[[9,1,4.15,.74],[10,-1,3,.64],[10,-3.36,1,.05]],7)}),C(l,1,[[11.13,8.8,0],[11.23,5.14,-1.53],[11.47,4.95,0],[11.23,5.14,1.53]],.3,0),I(K,[[11.25,5,0,.26],[11.4,6.8,0,.1],[11.16,9,0,.21]],5)}if(t===0){let K=o(e?5059619:3739161,.04,.86),Y=o(e?12813883:9182497,.11,.73),ut=o(e?3556441:4735304,.71,.46),z=o(8943990,.77,.36),Q=o(6115670,.66,.48),tt=m(e?16758297:16711697);at(K,Y,M),q(l,[[2,10,-7,8.35],[9.74,10.43,-8,9.23],[14,10,-8,9.41],[18,8,-9,8.7],[20.7,4,-6,5.25]]),q(ut,[[-3.63,9.64,-2.62,5.29,1,1.42],[-2.85,11.3,-4.24,6.41,.84,1.33],[-1.21,12.41,-5.7,7.27,.87,2.52],[2,12.7,-6.5,8.5,.87,1.88],[5.49,12.77,-7,9.53,.81,1.55],[7.95,12.6,-7.2,9.55,.76,1.57],[8.24,12.35,-7.23,9.42,.73,1.69]],32),q(f,[[10.9,11.88,-9.6,9.39,.76,1.94],[12.68,12.11,-9.2,9.43,.76,1.68],[15.5,10,-9,9]],22),cn(E=>{W(E,tt,11.47,9.66,4.35,.97),C(ut,E,[[12.15,11,.1],[12,14,2],[7,15,8.5],[6.4,13.4,9.7],[9,12.04,7],[10.54,11.46,4.55]],1.02),T(z,E,[[12.33,10.97,0,.25],[11.55,11.48,4.7,.32],[7.32,12.76,9,.25],[4,13.4,10,.12]]),T(Q,E,[[12.57,8.19,.11,.24],[12.12,8.38,4,.27],[9.38,8.97,7.5,.29],[5.22,10.1,9.4,.15]],6),T(z,E,[[10.73,-3.39,.1,.23],[10.6,-1.79,4.7,.28],[8.17,.23,7.35,.25],[5.9,2,8.45,.17]]),C(f,E,[[6,12,8.3],[6.4,3.5,8],[3,-5,9],[-.5,-1,8],[.36,8.7,8]],.47,2),T(z,E,[[7,11.8,9.35,.2],[7.1,5.2,10.2,.43],[4.4,-2,11.93,.36],[3,-5,12,.09]]);for(let[w,P,U]of[[8.9,13.6,7.7],[8.6,7.3,8.1],[7.54,4.35,8.37],[9.44,1.51,6.42],[6.37,-1,10.5]])d(a,w,P,E*U,.67,.67,.67,0,0,7),d(z,w+.16,P,E*(U+.23),.53,.53,.53,0,0,7);let v=w=>12.84-.053*w*w,N=[.04,1.55,2.98,4.11,5.44,6.6,7.22];T(g,E,N.map(w=>[v(w),3.12+w*.13,w,.44]),7),T(Y,E,N.map(w=>[v(w)+.34,3.12+w*.13,w,.143]),5);for(let w=0;w<4;w++){let P=1.05+w*1.46,U=3.12+.13*P,B=.44*(w%2?-1:1);for(let H of[1,-1])d(a,v(P+H*B),U+H*1.24,E*(P+H*B),.43,.45,.43,0,0,7);T(p,E,[[v(P+B)-.3,U+1.4,P+B,.19],[v(P+B)+.46,U+1.11,P+B,.18],[v(P)+.76,U,P,.18],[v(P-B)+.41,U-1.11,P-B,.21],[v(P-B)-.26,U-1.43,P-B,.22]],6)}Z(M,E,[[11.1,15.8,0,.37],[8.67,16.9,6.45,.57],[3.3,14.4,10.95,.88],[-3,11.3,12.3,.8],[-9.6,9.72,10.45,.14]],6);for(let[w,P,U]of[[10.2,16.5,4.38],[7.64,16.18,7.98],[4.68,15.11,10.28],[2.12,13.74,11.49],[-1.7,11.92,12.25]])d(y,w+.19,P+.2,E*(U+.31),.44,.44,.44,0,0,7)}),I(f,[[11.45,8,0,1.2],[11.74,11,0,1.1],[12.54,13,0,1.38],[10.83,16.23,0,1.52],[7.54,19.84,0,1.53],[3.32,22.26,0,1.39],[-2,22.9,0,1.35],[-7,21,0,1.14]],8,.58);for(let[E,v]of[[13.4,12.95],[11.52,16.4],[8.37,20.18],[3.6,22.86]])d(p,E,v,0,.57);C(Q,1,[[12.14,10.98,-.84],[12.14,10.98,.84],[13,7.81,1.32],[13.2,5.95,0],[13,7.81,-1.32]],.53,0);return}if(t===1){let K=o(e?2112313:3613758,.31,.52),Y=o(e?8964794:10390943,.38,.43),ut=o(e?1651506:2366762,.21,.53),z=o(e?3955287:4600657,.29,.45),Q=m(e?4456395:12392447);vt(K,Y,Q,!0),cn(tt=>{let E=[[-1,13.71,6.25,4.54],[-2.3,15.25,10,3.74],[-5,17,13,3.05],[-8.75,18.75,15,2.57],[-13.36,19.66,15.33,1.92],[-16.35,21.64,14.45,1.29],[-17.77,25.24,13.11,.82],[-16.34,28.38,12.63,.43],[-14.16,30.34,12.23,.03]],v=N=>$(E,N);T(ut,tt,Array.from({length:44},(N,w)=>{let P=v(w/43);return P[3]*=1+.067*Re(w*wi),P}),10);for(let N=0;N<11;N++){let w=v(.044+N*.059),P=v(.07+N*.059);w[3]*=1.06,P[3]*=1.1,T(N===1?Y:z,tt,[w,P],9)}for(let N=0;N<4;N++){let w=1.7+1.39*N;Z(N%2?z:K,tt,[[10.68-N,11+.72*N,w,.29],[9.23-N*1.51,15.4,w+1.67,1.51],[6.81-N*2.7,19,w+2,1.23],[3.1-N*3,22+.4*N,w+1,.15]],7)}Z(Y,tt,[[9.92,11,2,.19],[9.2,13,4.83,.34],[7.21,16.46,6.64,.52],[3.67,19.57,7.56,.31],[1.33,21.57,6.5,.03]]),Z(ut,tt,[[2,8.51,7,2.37],[-2,10.5,11,1.76],[-6,10.21,13.15,1.16],[-10,9,13,.83],[-12.42,6.62,11,.5],[-14,6,9.47,.05]],9),C(K,tt,[[8,9,6.3],[4,10,9],[-4,10.8,12.34],[.2,6,10.55],[5,4,8.54]],1.06,2),T(z,tt,[[9,8,5.3,.13],[6.85,8.2,8,.35],[4.4,9.5,9.69,.48],[-4,10.8,12.22,.08]]),T(Q,tt,[[9.8,8.3,4,.1],[7.4,8.67,7,.21],[4.1,10,9,.12],[2,11,9,.03]]),Z(z,tt,[[4,6,8.25,1.38],[6,3,7.48,1.19],[7,.05,6.3,.61],[5.76,-2.64,6,.04]]);for(let N=0;N<3;N++)Z(ut,tt,[[-5-N*1.5,10,6.34,1.7],[-6-N*1.56,6,8.74,1.51],[-5-N*1.4,1,9.64,1.38],[-7-N*1.55,-4,9.32,.68],[-10-N*1.19,-7,8.5,.1]]);C(K,tt,[[11.23,10,.2],[10.5,15,4],[8.9,19.35,3],[8.6,21,.38]],1.8),T(Y,tt,[[11.8,10.5,.35,.19],[11.6,14,2.64,.42],[9.88,18,3,.69],[6,22.5,0,.04]]),T(Q,tt,[[12.15,11.4,.66,.05],[12.46,14,1.48,.21],[11.06,17.1,1.12,.03]]),T(h,tt,[[8.22,5.2,5,.73],[8.84,3.4,5.53,.54],[8.42,1.7,5.46,.04]])}),I(K,[[8.73,15,0,2.7],[8.69,20,0,2.4],[6,22,0,1.7],[2,24,0,.03]]),I(Y,[[11.9,10,0,.17],[12.74,14,0,.55],[11.23,19,0,.7],[8.72,21,0,.54],[3,24,0,.04]]);return}if(t===2){let K=o(e?5459017:6451594,.72,.3),Y=m(e?16717098:57343);vt(K,p,Y,!1),cn(ut=>{C(K,ut,[[10.9,11.8,1],[10,17,1],[5,20,3],[2,17,9],[5,12,8],[9,11,5]],1.54),T(f,ut,[[10.8,12,.54,.39],[11.3,15,.53,.44],[9.8,17.92,.45,.26],[6,20.55,.47,.29],[0,21.5,.4,.26],[-8,18,.5,.5]]);for(let z=0;z<3;z++){let Q=4+z*2.7;T(f,ut,[[2,19-z*2,Q,.86],[-6,21-z*2,Q+2,1.12],[-12-z,17-z*2,Q+1,1.2],[-13-z,9,Q,.95],[-9-z,1,Q,1.1],[-6,-7,Q+1,.83]],8),T(Y,ut,[[-7.6,20-z*2,Q+2,.16],[-13-z,17-z*2,Q+1,.22],[-13.6-z,9,Q,.13],[-10-z,1,Q,.1]],5)}for(let[z,Q,tt]of[[4.7,9.5,f],[4.12,10.7,K],[3.3,11.1,f],[2.2,11.5,p],[1.35,11.8,Y]])d(tt,-1,12,Q*ut,z,z,.7,0,0,11);for(let z=0;z<4;z++){let Q=5+z*.7,tt=15+z*.9,E=9.16-.99*z;d(f,Q,tt,E*ut,.66,.56,.67,0,0,7),d(p,Q+.21,tt+.11,(E+.21)*ut,.42,.39,.45,0,0,7)}Z(p,ut,[[2,19.86,5.9,.26],[1,17,8.6,.44],[2,13.44,9.1,.5],[3.46,10.53,9,.21]]);for(let z=0;z<7;z++){let Q=4+z*.79;T(f,ut,[[-7.46,11,Q,.55],[-10,9.6,Q,.74],[-11.46,5.1,Q,.64],[-10,-.11,Q,.46]],6)}T(K,ut,[[4,9,9,1.13],[5,6,9,1.12],[5,2,8,.95],[9,-1,6,.83],[10,-1,3,.68]]),T(Y,ut,[[5.1,8,9.85,.19],[5.87,6,9.77,.17],[6,2,8.52,.23],[9.6,-1,6.53,.1]])});return}if(t===3){let K=o(e?7898523:11233106,.06,.65),Y=o(e?3158853:5840412,.08,.56),ut=o(e?3490656:9188381,.13,.61),z=o(e?7436693:9983042,.03,.57),Q=o(e?4080995:7745575,.02,.57);q(K,[[-3,8.13,-2,4.52,.83,1.3],[-1.85,10.45,-5.34,6.53,.81,1.02],[-.76,11.44,-6.84,8.14,.73,1.33],[.38,11.56,-8.84,9,.78,1.22],[1.68,10.98,-10,9.52,.78,1],[3.3,10.63,-10.25,9.74,.76,1],[5,11.12,-10.65,10,.78,.85],[7,11.29,-10.84,10.41,.84,.21],[8.65,10.64,-11,10.32,.81,.19],[9.65,9.67,-11.65,10.32,.84,.3],[10.67,9.8,-11.67,10.52,.87,.79],[11.62,11.36,-11.45,10.76,.86,.96],[12.72,11.65,-11.64,10.68,.9,1.11],[14.12,11.28,-11.57,10.74,.96,.48],[15.96,10.18,-10.45,10.14,1],[18,8.81,-9.41,9.14,1],[20,6.53,-7.42,7],[21.5,4.13,-4.21,4.26],[22,1,-1,1.17]],42,([v,N,w],P,U)=>{let B=Math.max(0,Re(U)),H=Math.exp(-((Math.abs(w)-5.9)**2)*.27);return[v+B*(H*(Math.exp(-((N-7.3)**2)*.4)-Math.exp(-((N-10.12)**2)*.5)*.8)+.22*ie(U*13+N*.37)),N,w]}),q(K,[[5.9,12.34,9,1.3],[6.58,14.54,8.4,2.52],[7.56,14.83,8.97,2.74],[8.56,13.4,8.21,2.1],[10.47,12.33,9.43,1.73],[12.71,11.9,9.47,1.67],[14.34,10.54,8.59,1.14]],15),C(g,1,[[8.14,1.46,-6.34],[9.4,3.8,-5.74],[11.5,5.23,-3.22],[11.72,5.61,0],[11.5,5.23,3.22],[9.4,3.8,5.74],[8.14,1.46,6.34],[10.36,1.7,3.57],[11.6,2.01,0],[10.36,1.7,-3.57]],1.54,0),cn(v=>{C(Y,v,[[10.45,10,1.91],[9.84,11,3.41],[8.27,11.48,6.41],[6.18,11.44,8.54],[7.12,9.29,7.44],[8.74,9.14,5.29],[9.79,9.26,3.04]],1.22),T(g,v,[[10.84,10.24,2.51,.06],[10.19,10.24,3.85,.54],[9.62,10.47,5.37,.64],[8.44,10.94,6.3,.17],[7.85,11.21,7,.01]]),d(m(e?6679295:16741136),10.18,10.34,v*4.68,.48,.42,.81,0,v*.42),Z(K,v,[[11.06,10.96,.21,.53],[10.65,11.64,3.78,1.36],[9.23,12.21,5.58,1.24],[5.85,13.66,8.83,.23]],8),Z(Y,v,[[11.5,13.37,.52,.06],[11,13.94,3,.18],[9.34,14.25,5.21,.13],[7.51,15.2,6.87,.07]]),Z(z,v,[[10.16,9.37,2,.14],[9.79,9.16,4.96,.49],[8.68,9.43,6.39,.38],[6.68,10.11,7.84,.04]]),Z(K,v,[[13.11,7.58,.81,.34],[12.37,7.02,2.31,.91],[11.56,6.41,3.78,.76],[10.49,4.52,5.35,.67],[9.75,2.12,6.21,.36]]),d(Y,13.77,6.59,v*1.61,.71,.39,.61),d(K,-.82,8.33,v*10.31,1.83,3.17,1.36,-.2),d(Q,-.18,8.55,v*11.37,1.23,2.36,.41,-.2),Z(K,v,[[.54,7,11.44,.21],[.12,8.2,11.77,.41],[.36,9.63,11.63,.32],[-.91,9.85,11.62,.28],[-1.33,8.44,11.57,.14]]),Z(Q,v,[[11.54,5.47,0,.61],[11.27,5.18,2.56,.54],[10.59,4.32,4,.34],[9.82,2.14,5.73,.32]]),Z(Q,v,[[11.75,1.48,0,.71],[11.38,1.49,2.72,.72],[10.31,1.21,4.71,.41],[9.76,1.29,6,.22]]);for(let N=0;N<5;N++){let w=.59+N*1.11,P=11.94-.067*w*w,U=4.94-w*w*.049,B=2.18-.021*w*w,H=(U-B)*.54;T(h,v,[[P-.37,U+.37,w,.51],[P,U-.39,w,.57],[P-.03,U-H,w,.5]],7),T(F,v,[[P-.4,B-.33,w,.48],[P-.13,B+.27,w,.53],[P-.18,B+.78*H,w,.48]],7)}});for(let v=0;v<28;v++){let N=k(v+5),w=k(v+1),P=7-17.5*w,U=5.1*k(v*3)-2.51,B=19.72-3*w;Z(v%5?ut:M,1,[[P,B,U,1.35],[P-.91,B+2.2,U,1.45],[P-3.32,B+4.78+N*2,U+.62,1.07],[P-6.12,B+5.73+N*3,U+.96,.02]],6,.71,6)}let E=[[[10.85,13.42,-3.27],[9.85,15.54,-3.77],[8.32,17.22,-4.75],[6.63,19.2,-4.27]],[[9.55,7.94,6.31],[8.16,6.21,7.95],[6.22,4.11,8.52],[3.22,2.41,9.72],[2,.54,9.43]],[[10.78,-1.34,1.66],[11.3,-.17,2],[11.28,1.03,1.76]]];for(let v of E){let N=w=>$(v,w);Z(Y,1,v.map(w=>[...w,.17]),6);for(let w=0;w<v.length*1.5;w++){let[P,U,B]=N((w+.3)/(v.length*1.5));I(a,[[P-.43,U+.42,B-.79,.12],[P+.44,U+.18,B-.42,.15],[P+.54,U-.08,B+.44,.13],[P-.44,U-.32,B+.74,.11]],5)}}return}if(t===4){let K=o(e?4663635:1647395,.25,.49),Y=o(e?10718129:11306601,.22,.57),ut=m(e?13445631:5356320),z=o(e?4068931:1328673,.33,.2);A(K,[[-5,5,-11,11],[2,8,-11,11],[11,10,-11,10],[16,8,-10,10]],18,.044),A(Y,[[-5,22,21,.63],[-.53,21,14,2],[4,18,1,6.2],[8,15,-3,8.66],[12,10,-3,9]],18),I(M,[[10,12,0,.24],[15,8,0,.25],[18,4,0,.24],[21,-.5,0,.15],[22,-5,0,.08]]);for(let Q=0;Q<8;Q++){let tt=8-Q*1.46,E=15+Q*.99;I(a,[[E-.59,tt,-1,.11],[E+.26,tt,0,.2],[E-.4,tt,1,.12]],6)}cn(Q=>{for(let[tt,E,v]of[[4.33,9.73,f],[3.99,10.6,u],[3.45,11.6,a],[3.09,12,z],[2.29,12.11,ut],[1.62,12.32,z]])d(v,E,10,Q*(4.7+(E-9)*.54),.93,tt,tt,0,-Q*.55,12);d(x,13.8,11,6*Q,.55),Z(M,Q,[[10,11,5,1.08],[6.2,10.54,8.65,1.2],[-.82,10.48,10.34,1.14],[-8,10.11,9.71,1.06],[-11,10.2,4,.35]]);for(let tt=0;tt<4;tt++)Z(K,Q,[[1-tt,12,8,2],[-1-tt*2,5,10.71,2.18],[3-tt*2,1.5,11.01,2.14],[5.4-tt*3,-5,9.44,1],[6-tt*3,-8,8.12,.14]],8),Z(M,Q,[[1-tt,13,9,.15],[1-tt*2,5,11.6,.41],[4-tt*2,1,12.48,.24],[5-tt*3,-7,10,.05]]),d(u,7-tt*3,10.54,(8.74+1.94*ie(tt*.89))*Q,.46,.41,.42,0,0,7)}),j(K,-5,10.82,1.67,.77),j(K,-3,10.22,-1.63,.44),A(K,[[13.2,10,-10,10],[14,20,-21,20,1.35],[14.76,20,-21,20,1.46],[15.2,12,-13,11],[23,10,-11,10],[25,8,-9,8]],32),A(M,[[15.63,12.23,-13,11.34],[18.5,11.65,-12.63,11.12]],23),I(u,[[12.33,15.67,-2,.33],[12.33,15.67,2,.33],[11.81,18.75,2,.31],[11.81,18.75,-2,.29],[12.33,15.67,-2,.33]]);for(let Q=0;Q<16;Q++)d(u,11.93*Re(wi*Q/8)-.22,17,11.16*ie(wi*Q/8),.42);return}if(t===5||t===6){let K=t===6?!e:!!e,Y=o(K?3295072:2694946,.31,.52),ut=o(K?11325416:6895666,.44,.33),z=m(K?3308205:13902851),Q=m(K?12253183:16751114),tt=o(K?6456225:3942700,.39,.39),E=o(K?11390689:9651750,.58,.35);if(q(Y,[[-2.65,8.35,-1,4.4,.85,.67],[-1.22,10.94,-5.5,6.11,.84,.83],[1.5,10.57,-7.8,7.37,.86,.27],[3.3,10.92,-9,7.51,.91],[5.44,10.53,-10,8.26,.9],[7.56,10.1,-10.65,8.62,.97],[9.2,9,-11,8.33,1],[11.3,10.72,-10.77,9.37,.93,1.3],[14.5,10.13,-10,9.04,.91],[17.71,9.15,-9.84,8.31],[19.9,6.9,-7.43,6.43],[21.1,3.98,-4.4,4.6],[21.6,1,-2,2]],26),C(tt,1,[[10.32,12.42,0],[10.61,8.77,1.31],[11.2,5.63,2.38],[12.68,5.82,.33],[12.44,5.8,-1.23],[10.56,6.19,-2.14]],1.37,0),cn(v=>{W(v,Q,10.11,9.33,4.36,1.12),C(tt,v,[[11.06,9.98,.54],[10.36,10.63,3.03],[6.71,11.76,7],[1.67,15.42,9.75],[5.32,15.3,7.79],[9,14,4]],1.97),C(tt,v,[[10.1,7.73,2.89],[8,7.66,6.42],[3.55,9.04,8.83],[2.98,7.19,9.31],[6.18,5,7.06],[8.93,4.17,4.73]],1.38),C(Y,v,[[8.22,4.47,5.12],[4.63,5.63,8.65],[1.7,6.71,9.2],[1.89,2.53,8.64],[7.89,-1.17,5.64],[10.35,-2.14,3.71]],1.05),Z(ut,v,[[11.27,10.31,.24,.21],[10.32,10.67,3.41,.4],[8.34,11.53,6.19,.47],[5.48,12.71,8.53,.32],[1.35,15.66,9.9,.05]]),T(l,v,[[11.73,10,.53,.27],[11.61,7.4,1.38,.33],[11.13,5.83,2.36,.62],[10.34,5.56,3.14,.11]],6),T(c,v,[[11.31,2.33,0,.61],[10.8,2.62,2.69,.55],[9.61,2.68,4.38,.56],[8.11,1.91,6,.37],[7.2,1.4,6.75,.16]])}),t===6){let v=o(K?6980249:8549495,.14,.56),N=o(K?11321291:12225905,.11,.44);q(tt,[[12.44,11.34,-10.55,9.91,.92,1.25],[13,11.81,-11.44,10.46,.92,1.34],[17,11.51,-11.6,10.68],[19,10.55,-10.46,10.26],[19.32,10.41,-10.42,10.04]],28),A(ut,[[12.91,12.1,-11.7,10.75,1.37],[13.62,12.31,-11.68,10.89,1.21]],30);for(let w=0;w<20;w++){let P=wi*w/10,U=Re(P),B=ie(P),H=19+Math.pow(Math.max(U,0),12)*6+(w%2?0:3.3),R=(_,X,ht)=>[U*_,X,B*(_-.79),ht];I(w%2?f:Y,[R(11.62,13.55+B*B,.25),R(11,17,1.34),R(11.7,19,1.42),R(12.3,H,.05)],6),I(E,[R(11.82,13.5+B*B,.11),R(12.18,17,.26),R(12.96,19,.38),R(12.3,H,.02)],5)}cn(w=>{for(let P=0;P<7;P++){let U=4-P*2.35,B=-8-4*k(P*w),H=7.85+1.6*ie(P*.64+.12),R=[[U,15,H,2],[U-1.6,7,H+1.31,2.14],[U-3,1,H+2,1.86],[U-3+P*.16,-3,H+2.72+k(P),1.67],[U-7+2.47*ie(P),B,H+4.82,.04]];Z(P%2?Y:v,w,R,7,1,8),Z(N,w,R.map(([_,X,ht,G])=>[_+.48,X,ht+.93*G,G*.18]),5)}for(let P=0;P<9;P++){let U=.48+P*.86,B=10.72-P*P*.091,H=-11.2+5*P/9+1.5*k(P*w),R=[[B-.81,1+.32*P,U,1.17],[B+.48,-1+.12*P,U,1.14],[B-.2,-4+.35*P,U+.4,1.05],[B+.26,H+2,U-.31,.64],[B-.45,H,U-.42,.03]];Z(P%3?v:Y,w,R,6,1,7),Z(N,w,R.map(([_,X,ht,G])=>[_+G*.95,X,ht+G*.18,G*.16]),4)}Z(v,w,[[11.74,4.46,.3,.53],[11.36,3.86,2.41,1.18],[10.62,2.83,4.15,1.08],[9.48,-.41,5.32,.93],[8.83,-5,6.14,.06]],7),Z(N,w,[[12.15,4.21,.1,.07],[12.32,3.76,2.58,.24],[11.58,2.78,4.68,.22],[10.52,-.41,5.74,.19],[8.83,-5,6.14,.02]],6)}),C(ut,1,[[12.53,10.6,0],[12.3,17,-2.47],[12.33,24,0],[12.3,17,2.47]],1.84,0),C(z,1,[[13.67,12,0],[14.01,17,-1.09],[13.53,21,0],[14.01,17,1.09]],.97,0)}else cn(v=>{let N=(w,P=.15)=>{T(z,v,w.map(([U,B,H,R=1])=>[U,B,H,R*P]),5)};N([[11.4,10.3,1,.1],[10.34,12,3,.94],[10.66,14,2.66],[8.53,15.14,5],[7.31,17.92,5],[5,20,6,.2]],.2),N([[10.43,7.91,3,.11],[10.87,6.47,4],[8,4.91,6.81],[8.66,2.62,6.71],[9.1,1.39,5.89],[8.32,-1,4,.1]]),N([[11.65,2.5,0],[10.94,2.68,2.81],[9.83,2.81,4.67],[8.2,1.87,6.25,.04]]),N([[10.87,2.76,1.7],[10.99,1.37,2.47],[10.24,-.51,3.73],[9.63,-1.57,3.4,.03]]);for(let w=0;w<5;w++){let P=w*3.1,U=5.1-P,B=11.4-.54*w,H=9.14-.12*(w-2.4)**2,R=k(w+6*v);C(w%2?tt:Y,v,[[U+2.4,B-3,H-1.84],[U+2,B+2,H-.54],[U+1,B+5,H+.13],[U-3,B+8.37+R*3,H+1.07],[U-2.2,B+1,H+.78],[U-1,B-2.3,H]],1.21,2),N([[U+2,B-2,H-.17,.13],[U+.75,B,H+1],[U-.5,B+3.46,H+1.43],[U-2,B+4.52,H+1.78],[U-2.7,B+6.6,H+1.66,.08]],.18);let _=21+R*5;Z(Y,v,[[U,15,H-4,2.94],[U-2,18,H-3,2.82],[U-4,_,H-1.15,.04]],6,.86,6),Z(z,v,[[U-.71,17,H-3,.93],[U-1,18.48,H-2.73,1.1],[U-2,_-.68,H-2.23,.55],[U-6,_+1,H-1.83,.03]],6,.8,6)}for(let w=0;w<5;w++){let P=9.1-w*3.6,U=k(w*v+7),B=22+6*U,H=1+3.17*k(2*w-v);Z(w%2?tt:Y,v,[[P,16,H,2.26],[P-2,20,H+.4,2.31],[P-4,B,H+1,.04]],7),Z(w%3?z:Q,v,[[P-1.41,17,H-.4,1.12],[P-3,20,H-.36,1.65],[P-4.1,B-2,H-.69,.89],[P-5.8+U,B+1.67,H-.32,.45],[P-6,B+3*U,H+.21,.03]],6,.72,8)}}),I(tt,[[10.53,10.86,0,1.04],[10.46,14,0,1.48],[9.2,17.7,0,1.24],[4.12,23.44,0,.07]],7),I(z,[[11.5,11,0,.13],[11.73,15,.59,.19],[10.29,18.14,-.38,.16],[7,20.86,0,.02]],5);return}if(t===7){let K=o(e?7747103:3283009,.27,.54),Y=o(e?13146217:7623556,.19,.54),ut=m(e?16751897:16526079);at(K,Y,a,4),q(l,[[-6.3,7,-6,8],[-1,8.7,-9,9.4],[5,10,-10,10],[11,10.41,-11,10],[16,8,-11,9],[20,6,-9,6]],24);for(let z=0;z<3;z++)j(z%2?L:K,-3-z*2,9.34+.42*z,1.9-z*1.93,.48);I(ut,[[8.86,1,0,.08],[10.14,5.2,0,.52],[10.41,7.7,0,.49],[10.33,13,0,.02]],6),d(m(16775935),10.53,6.11,0,.51,1.63,.37),cn(z=>{for(let Q=0;Q<3;Q++){let tt=8.5-Q*4;Z(K,z,[[tt,11,9,2.26],[tt-2,6,12,2.8],[tt-1,2,13,2.46],[tt-5,-3,15,1.34],[tt-4,-11,16,.03]]),Z(Y,z,[[tt,11,10,.13],[tt,6,13,.4],[tt+1,2,14,.36],[tt-4,-3,16,.25],[tt-4,-11,16,.02]])}T(K,z,[[9,16,6.64,.71],[10.45,11,6.71,.56],[9.13,8,7,.02]])});return}if(t===8){let K=o(e?7701664:8732965),Y=o(e?3358802:5448727),ut=o(e?14804468:13277278);A(Y,[[-3,7,-5,6],[1,8,-9,9],[8,11,-11,11],[16,8,-12,10],[21,5,-10,7],[23,1,-7,4]],20,.07),A(c,[[-3,14,4,4],[1,16,5,6],[5,18,4,6.6]],16),A(K,[[-4,12,0,4],[-3,16,1,6],[-1,16,2,6.25]],16),A(ut,[[4,17,5,6],[6,19,6,7],[9,17,4,5.25],[12,11,3,4]],16),st(17.68,4.35,5,6.11,4.67,1.35,1),st(15.31,-.85,4,5.64,4,1.46,-1),d(a,18,7.44,0,2.52,2.26,4.15,-.1,0,12),cn(z=>{d(l,19.86,7.82,2.02*z,.86,.75,1,0,.4*z),T(x,z,[[15.88,4.95,4,1.06],[15.95,2.83,4.58,.81],[14,0,4.72,.05]],8),W(z,m(e?6992889:16756224),10.57,11.61,4.62,1.29),T(K,z,[[11,11.8,1,.6],[9.85,13.71,4,1.61],[6.21,16.3,9.3,1.65],[1,18,13,.01]]),T(K,z,[[4,16,7,4.5],[1,21,11,3.55],[-3,26,13,.1]]),C(M,z,[[8.05,17,7.36],[3.64,21,9.2],[-2.2,25.25,12.5],[2.67,19.22,13.56]],.9),Z(K,z,[[11.46,10.36,3.8,.47],[9.8,9.24,6.43,2.1],[6.36,8.36,8.64,2.33],[2.8,4,10,1.77],[.36,-1,11,.05]],7),Z(ut,z,[[13.61,8.34,1.7,.34],[11,8.46,3.6,.93],[9.12,6.84,5.6,1.03],[8.46,4.23,7,.13]]),Z(Y,z,[[10.38,4,3.11,.61],[11.74,4.17,4.68,1.01],[13.88,4,4.53,.61],[16.36,4.35,3.44,.27]]);for(let Q=0;Q<20;Q++){let tt=Q*.167-.03,E=9.76+8.14*Re(tt),v=6+ie(tt),N=7.48+1.87*ie(tt),w=Q%7===0?ut:Q%2?K:Y,P=k(z*2.35+Q),U=k(Q-1.42+z*1.52),B=N+1.23*ie(Q*4),H=[[v,E,B-2,2.14],[v-3,E+Re(tt)*1.3,B+2,1.86],[v-6,E+Re(tt)*3.3-2*U,B+3.18,1.44],[v-8-U*3,E+Re(tt)*4.81-2.5,B+4.19,.84],[v-10-P*5.86,E+Re(tt)*5.25-6.85*U,B+3.11,.04]];Z(w,z,H,5,.79,6),Q%2&&Z(ut,z,H.map(([R,_,X,ht])=>[R,_,X+ht*.88,.12*ht]),4,1,6),T(Q%2?K:Y,z,[[v-5,E,N-2,2.07],[v-11,E+Re(tt)*2-U,N+.75,2.31],[v-14-P*3.86,E+Re(tt)*4-2*U,N+2,.98],[v-17-2*U,E+Re(tt)*6-4*P,N+1.5,.04]],5)}for(let Q=0;Q<11;Q++)Z(Q%2?K:Y,z,[[5.33,15.46,Q*.52,1.56],[2,19.37,Q*.71,2.2],[-3,22.11+k(Q),Q*.85,1.85],[-7-1.37*k(Q*z),24-Q*.37,Q*.85,1.08],[-12-2*k(Q),23.48-Q*.51,Q*.86,.03]],6,.92,6);for(let Q=0;Q<7;Q++){let tt=4+Q*1.13;T(Y,z,[[-5,4,tt,2.38],[-7,-1,tt,2.35],[-5,-6,tt+1,1.87],[-8,-10-k(Q)*3,tt+2,.08]],6)}});return}if(t===9){let K=o(e?13795912:12091963,.73,.32),Y=o(e?5864559:5718314,.7,.39),ut=o(e?1587506:2958887,.7,.42);A(ut,[[-4,10,-10,10],[1,10,-13,11.4],[9,10,-12,10.8],[16,9,-12,11],[21,7,-9,9],[23,3,-6,5]],24),A(l,[[7,11.2,-4,9],[14,11.18,-4,10]]),A(Y,[[11.9,12.94,-13,12.63,3],[16,13,-13,13,1],[21,9,-10,10],[24,4,-4,4]],24,.017),A(K,[[11.33,13.3,-13.1,13,3],[12.25,13.36,-13.3,13.07,3]],24),cn(z=>{W(z,m(e?5308383:16755456),11.9,9.92,4.51,1.08),C(ut,z,[[12.23,7,.6],[8.46,8.65,8.9],[5.3,11.2,10.78],[4,2,11.63],[5,-5.7,11.33],[12.7,-3.3,1.3]],1.54),T(K,z,[[12.68,7.62,1,.31],[10.61,8.4,6.9,.55],[6.23,10.3,11.5,.6],[1,11,12,.23]]),T(K,z,[[12.8,-3.18,1,.41],[10.33,-4.6,7,.62],[5,-5.7,11.33,.48],[4,4,12,.12]]),T(Y,z,[[11,-3.5,6,.22],[11,1,7,.42],[9.44,5.3,9.1,.42],[7.54,4.65,10.97,.45],[7.47,1.55,11.3,.51],[9.48,1.68,10.27,.13]]);for(let Q=0;Q<8;Q++){let tt=.33+Q*.37,E=(v,N,w)=>[v*Re(tt),N,v*ie(tt),w];(Q===1||Q===4)&&(T(f,z,[E(11,17,1.6),E(13.45,18.72,1.86),E(16,22,.03)],8),T(K,z,[E(12.88,18.3,2.05),E(13.65,19.27,1.97)],9)),T(Y,z,[E(12.98,15,.36),E(10.47,21,.46),E(4,24,.29)],5),d(K,13.1*Re(tt),13.3+2.7*ie(tt)**2,13.1*ie(tt)*z,.42)}Z(Y,z,[[11.88,6.58,2,.19],[10.78,7.53,6.31,.38],[7.28,8.11,9.68,.37],[6.14,8.35,10.42,.14]]);for(let[Q,tt]of[[4.13,Y],[3.57,f],[2.66,K],[2.06,ut],[.87,y]])d(tt,.25,9,z*(12.67-.32*Q),Q,Q,.64,0,0,10);for(let Q=0;Q<5;Q++){let tt=2.58+Q*1.38,E=12.57-.057*tt*tt;T(g,z,[[E,2.55+Q*.53,tt,.28],[E,4.16+Q*.43,tt,.31],[E-.22,5.26+Q*.43,tt,.17]],5),d(y,E-.31,-2.61-Q*.21,z*tt,.39,.39,.39,0,0,6)}}),C(K,1,[[13,-4,0],[12.51,7.54,-1.47],[12.95,12,-.78],[12.95,12,.78],[12.51,7.54,1.47]],.86,0),I(K,[[13.68,12,0,.41],[12.93,19,0,1.41],[8,23,0,1.77],[4,25,0,.02]],6);return}if(t===10){let K=o(e?11322842:12624296,.1,.36),Y=o(e?4084338:2233378,.33,.32),ut=o(e?9086654:4334133,.4,.43),z=o(e?2974881:10555172,.17,.3),Q=m(e?5299455:16711726);q(K,[[-1.71,7.43,1,2.4,.78],[-.83,9.25,-2,3.48,.81,.24],[.31,9.51,-4.8,4.71,.86,.54],[1.37,9.71,-6.27,5.27],[2.4,10.23,-7.39,5.77],[3.85,10.31,-8.41,6.64],[5,10.13,-9.6,7.41],[6.61,10.13,-10,8.32],[7.6,10.23,-10,8.34],[9.27,9.55,-10,8.18],[10.32,9.77,-10,8.25],[11.35,10.56,-10.11,8.94],[13.1,10.61,-11,8.98],[16,9.74,-11,8.81],[19,7.82,-8.46,7.51],[20.65,5,-7,5.75],[22,2,-5,4]],32,([tt,E,v],N,w)=>[tt+Math.max(0,Re(w))*.55*Math.exp(-((E-7.28)**2)*.5-(Math.abs(v)-5.33)**2*.55),E,v]),q(K,[[5.1,10.75,9.35,.86],[5.5,12.13,9.35,1.48],[6.16,12.31,9.21,1.42],[7.35,11.42,8.41,1.09],[10.75,10.34,8.18,1.16],[12.33,9.77,8.51,.59]],16),A(Y,[[-9,-5,-14,8],[-1,-3,-14,9],[9,-1,-13,9.66],[15,1,-12,9.87],[20,8,-10,8.22],[23,5,-8,6],[24,1,-5,4]],24,.04),cn(tt=>{C(a,tt,[[9.75,9.72,1.47],[9.74,10.8,3.52],[7.35,11.23,6.22],[5.49,11.32,7.3],[7.47,8.91,6],[9.1,8.82,3.8]],.94),T(c,tt,[[9.77,9.7,1.6,.11],[9.46,10.84,4,.41],[7.18,11,6.63,.32],[5.57,11.28,7.49,.01]]),T(Y,tt,[[5.2,21,3.43,.17],[8.42,17.63,5.4,.43],[8,12.74,6.55,.11],[8.28,9.23,6.03,.04]]),T(ut,tt,[[6.74,19,4.3,.15],[6.76,16,7.68,.65],[4.87,10,9,.37],[7.11,4.8,6.43,.21],[7.6,1.5,5.72,.05]]),d(Q,9.54,9.93,tt*4.09,.51,.5,.55),d(c,11.27,5.35,tt*.91,.42,.13,.43),Z(z,tt,[[10.61,2.03,0,.49],[10.48,2.1,.83,.5],[9.71,2.3,1.92,.34],[9.21,2.46,2.84,.04]]),Z(Y,tt,[[9.25,17.38,4.94,.04],[8,14.4,6.57,.14],[6.88,8.46,7.66,.19],[7.74,5.2,5.41,.03]]),Z(z,tt,[[7.71,7.88,6.35,.11],[7.55,5.86,5.84,.12],[7.32,3.11,4.54,.04]]),T(z,tt,[[9.05,3,3.74,.01],[10.7,2.86,1.16,.52],[11,2.33,0,.35]]),T(c,tt,[[11,2.48,0,.13],[10.1,2.4,2.53,.1],[8.15,3.21,4.4,.02]]),T(a,tt,[[10.63,11.54,1,.08],[9.68,11.91,4,.34],[7.13,13,7,.06]]),T(z,tt,[[8.64,8,5.55,.09],[8.76,6.7,4.22,.25],[7.54,5.4,5.52,.59],[6.12,6.4,6.45,.42],[6.72,7.42,6.28,.32],[7.58,7.1,5.6,.12]]),T(f,tt,[[10.53,13,1,.1],[9.54,14,4,.13],[10.22,16,2,.07],[9,18,2.32,.11],[7.4,19,3.52,.02]],5),T(f,tt,[[8.47,3,3.7,.1],[7.71,4.87,5.2,.11],[6.52,5,6.4,.15],[6.82,7.1,6.8,.03]],5);for(let E=0;E<8;E++){let v=6.9-E*1.91,N=7.65+3.45*ie(E*.39),w=17+E%3,P=[[5-E,21,3.8,1.68],[v,w,N,1.96],[v-1,12,N+.74,2.14],[v-2,6,N+.5,1.5],[v-3,-.67,N+1,1.41],[v-6,-8,N+2,1.34],[v-11,-18-E%3,N,.05]];Z(Y,tt,P,7,1,12),Z(ut,tt,P.map(([U,B,H,R])=>[U+.48,B,H+R*.9,R*.13]),5,1,12),Z(Y,tt,P.map(([U,B,H,R],_)=>[U+1.46*ie(_*.88)+R*.45,B+k(E*_),H+R*.77,R*.32]),5,.96,10)}T(Y,tt,[[7,20,2,.14],[9.4,16,4,.57],[8.97,13,6,.47],[5.5,7,8,.52],[7,1,7,.06]])});return}let gt=o(e?7614268:4794181,.29,.45),ft=o(e?3806502:3284802,.36,.33),V=o(e?14054965:13869397,.68,.34),xt=m(e?16748817:1768923);A(gt,[[-4,8,-8,9],[7,10,-11,11],[13,10,-13,11],[19,10,-12,10],[23,5,-8,7]],24,.08);for(let[K,Y]of[[15,u],[17,V],[20,u]]){let ut=[];for(let z=0;z<=36;z++){let Q=z/36*2*wi;ut.push([-6-ie(Q)*3,15+K*ie(Q),K*Re(Q),K===17?1.14:.41])}I(Y,ut,7)}for(let K=0;K<13;K++){let Y=wi*K/12;I(V,[[-6.3-ie(Y)*3,15+16*ie(Y),16*Re(Y),1.25],[-7-ie(Y)*3,15+20*ie(Y),20*Re(Y),.97],[-8-ie(Y)*3,15+24*ie(Y),24*Re(Y),.04]],5)}cn(K=>{T(V,K,[[-6.12,8.4,14,.48],[-4,10.4,12,1.33],[2,15,10.64,1.65],[5,18.43,8,1.06],[10,20.44,4,.65]]),T(u,K,[[-5,12.38,17,1.28],[-1.88,12.54,12,1.43],[2.5,15,9,.64]]),W(K,xt,11.1,11.46,5.33,1.45),C(gt,K,[[11,11,.16],[12,16,2],[7,19,8],[6,17,10],[5,14,11]],2),T(V,K,[[13,12,0,.26],[9,19,5,.73],[4,21,10,.65],[1,22,14,.18]]),T(u,K,[[11,15,1,.72],[10.4,21,4,.76],[8,23,4,.66],[7,28,5,.09]]);for(let Y=0;Y<7;Y++){let ut=10.13-.43*Y*Y,z=1.2+Y*1.92,Q=7+.71*Y,tt=4.7*k(Y*3.7+.12*K),E=Y%2?1:-1,v=k(Y),N=[[ut-2,Q,z,2.7],[ut+2,Q-2,z,1.94],[ut+3.2+E*v,Q-6-tt,z+1,1.64],[ut+2+E*v*2,Q-10-tt,z+3.34,1.33],[ut-2,Q-12-tt,z+4,1.18],[ut-6-v*2,Q-11-tt,z+3.44,.89],[ut-8-v*2,Q-9.15-tt,z+4,.58],[ut-6-v*2,Q-6-tt,z+4.2,.09]];Z(Y%2?ft:gt,K,N,8,1,13),Z(gt,K,N.map(([w,P,U,B])=>[w+.8*B,P,U+.42*B,B*.36]),5,1,12);for(let w=1;w<5;w++){let[P,U,B,H]=N[w];d(Y%2?u:ft,P+H*.92,U,B*K,H*.31,H*.37,H*.38,0,0,6)}}}),C(V,1,[[12,14,0],[12,21,-4.4],[9,28,0],[12,21,4.4]],1.34,0),C(xt,1,[[13,16,0],[13.2,21,-1.32],[11,25,0],[13.2,21,1.32]],1,0)}var{sin:Pn,cos:Zi,min:Ru,max:Ei,sqrt:Su,PI:Ur,abs:Eg}=Math,la=2*Ur,He=(i,t=0,e=1)=>Ei(t,Ru(e,i)),Ti=(i,t,e)=>i+(t-i)*e;function Me(i,t=0,e=1){let n=He((i-t)/(e-t));return n*n*(3-2*n)}var ce=(i,t,e,n,s)=>Me(i,t,e)*(1-Me(i,n,s)),Cg=Array.from({length:64},()=>new et),Pu=0;function Ai(i=0,t=0,e=0){return Cg[Pu++].set(i,t,e)}function or(i,t,e,n){return Ai(t,e,n).applyQuaternion(i.quaternion).add(i.position)}function Dt(i,t,e,n,s=1){i.x+=s*(t-i.x),i.y+=s*(e-i.y),i.z+=s*(n-i.z)}function Ir(i,t,e=0,n=0,s=0){i.position.copy(t),i.rotation.set(s,-e,-n,"ZYX"),i.scale.setScalar(1)}var Rg=new le,je=new et,On=new et,wu=new et,ar=new et,Nl=new et,ha=new et,Pg=new sn,Lr=new et,cr=new Oe,Ig=new et(0,1,0),Lg=new et(0,0,1);function Tu(i,t,e,n,s,r){i.position.copy(t),ar.subVectors(t,e);let o=ar.length();ar.multiplyScalar(1/o),Nl.crossVectors(s,ar).normalize().multiplyScalar(r),wu.crossVectors(ar,Nl),i.quaternion.setFromRotationMatrix(Rg.makeBasis(wu,ar,Nl)),i.scale.set(1,o/n,1)}function Au(i,t,e,n,s,r,o,a,c=0){if(je.subVectors(n,e),a){let S=(1-Me(je.length(),0,22))*(1-c);je.z+=Math.sign(s.z)*13*S,je.y-=S*5,n.copy(e).add(je)}let l=je.length(),h=r+o+10*c;l<.001?je.set(1,0,0):je.divideScalar(l);let u=He(l,a?15-5*c:19,h*(a?1.115:1.09));if(u!==l&&n.copy(e).addScaledVector(je,u),a){Lr.set(.59,-.14,.795*Math.sign(s.z)).normalize(),On.copy(s).addScaledVector(Lr,-s.dot(Lr));let S=-On.dot(je)/Ei(1e-4,1+Lr.dot(je));On.addScaledVector(Lr,S).addScaledVector(je,S)}else On.copy(s).addScaledVector(je,-s.dot(je));On.lengthSq()<1e-4&&(On.set(0,0,1),On.addScaledVector(je,-On.dot(je))),On.normalize();let f=Ei(0,u-h+2),p=1+(Su(f*f+1)+f)/(2*h),x=p*r,M=p*(o+10*c),m=(x*x-M*M+u*u)/(2*u),d=Su(Ei(.1,x*x-m*m));ha.copy(e).addScaledVector(je,m).addScaledVector(On,d),c>0&&n.lerp(ha,10*c/M),Tu(i,e,ha,r,On,a?-1:1),Tu(t,ha,n,o,On,a?-1:1)}var Eu=[[70,.51,.69,.095,24,21,16,27,24,43,44,-7,3.1],[67,.65,.82,.16,26,23,14,26,27,47,42,-8,3.35],[71,.49,.59,.12,21,20,19,37,18,42,46,-8,3.77],[68,.44,.51,.14,25,22,10,20,25,39,37,-9,2.45],[71,.61,.74,.08,23,21,16,26,23,45,39,-8,2.72],[69,.49,.65,.15,25,23,19,38,21,42,44,-7,3.56],[72,.59,.72,.07,23,19,16,34,23,41,46,-7,2.6],[68,.69,.83,.11,26,22,13,27,24,45,43,-9,3.32],[64,.53,.6,.25,29,24,19,21,24,45,32,-11,4.14],[69,.49,.55,.09,24,23,16,29,25,36,41,-9,2.39],[72,.66,.82,.08,23,20,16,30,22,44,45,-8,3.05],[68,.54,.73,.11,26,22,16,23,25,43,43,-9,2.81]],Ug=[[-13,104,89,101],[-17,124,80,113],[6,95,84,108],[-16,122,87,99],[13,112,81,104],[-7,77,85,101],[3,81,82,112],[-9,95,86,109],[3,86,82,98],[-17,123,88,97],[5,106,81,114],[-8,89,85,109]],Dg=[[27,-17],[19,-17],[0,-22],[22,-8],[28,0],[1,-8],[36,-4],[0,-24],[0,-18],[24,-10],[0,-24],[43,0]],Cu=[91,119,104,82,86,65,103,116,94,105,110,83];function Iu(i,t={}){Pu=0;let{id:e=0,clock:n=0,pose:s="idle",contact:r,walk:o=1,vy:a=0,gap:c=200,hp:l=100,reduced:h=!1}=t,u=He(t.t||0),f=Eu[e]||Eu[0],[p,x,M,m,d,S,b,A,I,C,T,L,F]=f,g=e===1||e===4||e===7||e===8||e===10||e===11,y=e===0||e===3||e===9,k=t.rage?1:0,q=He((42-l)/42),$=n*F+e*2.7,Z=h?.28:1,W=Pn($)*Z,st=Zi($)*Z,O=Pn($*.67+.7)*Z,j=Pn($*1.6)*Z,at=He((97-c)/33),vt=Z*Pn($*1.81+1.6*e),gt=y?.51:g?.79:1,ft=1.86*O+.94*vt*gt,V=p+.62*W-.65*Eg(vt)*gt-3*q-k,xt=1.14*O,K=x+.027*O,Y=M+.047*st-.026*vt,ut=.022*O,z=m+.014*st+.075*q+.035*k,Q=.075+.019*W+.07*q,tt=.23+.024*O,E=0,v=0,N=Ai(ft+b+st*1.3-2*at,V+A+st+k+q*2,I+O),w=Ai(ft+C+(g?2:1.2)*W-9*at+vt*gt,V+T+(g?2:1.3)*st+k,L-2*at),P=Ai(-d,6,13),U=Ai(S,6,-11),B=0,H=0,R=.59,_=.037,X=0,ht=null,G=0,it=0,yt=0,St=.32*W,Rt=0,zt=0,rt=.48,ot=.42,At=.56,ct=.12,pt=0,wt=0,Et=0,Ut=ce(u,.01,.17,.17,.37),J=ce(u,.166,.423,.46,.9),Ct=ce(u,.416,.528,.53,.78),mt=ce(u,.02,.22,.59,.99),_t=r?.dy!=null?-r.dy:null,Lt=r?.reach;switch(s){case"intro":{let nt=1-Me(u,.23,.91),Tt=ce(u,.14,.56,.58,.94),Pt=Me(u,.3,.71),It=Pn(Ur*Pt);V+=(y?-4:1)*nt-2*It,ft-=5*nt-1.6*Tt,Y+=.31*nt-.14*Tt,tt+=.43*(1-Me(u,.19,.68)),z+=.09*nt-.075*Tt,Q+=.26*(1-Me(u,.07,.49))-.08*Tt,U.x-=14*(1-Pt),U.y+=6*It,H=.085*It,Dt(N,ft+1,V+4,26,nt),Dt(w,ft+24,V+7,-15,nt),g?(Dt(N,4,V+26,32,Tt),Dt(w,49,V+39,-11,Tt),rt+=.35*Tt,ot+=.32*Tt):e%2===0?(Dt(N,17,V+36,23,Tt),Dt(w,32,V+40,-5,Tt)):(Dt(N,7,V+44,27,Tt),Dt(w,34,V+19,-17,Tt)),wt=.16*Tt;break}case"walk":{let nt=y?54:g?51:52,Tt=.515,Pt=(t.stride!=null?t.stride*11:n*o)/nt,It=o<0?-1:1,Ft=Pn(la*Pt);for(let Xt=0;Xt<2;Xt++){let ne=Xt?U:P,_e=Pt+(Xt?.5:0)+.25,te=_e-Math.floor(_e),fe=He((te-Tt)/(1-Tt)),re=Pn(Ur*fe)**2;ne.x=(Xt?1:-1)*(y?23:21.5)+nt*(Tt*.5-te+Me(fe)),ne.y+=re*(y?6:8);let Se=re*(.41*(fe*2-1)-.13);Xt?H=Se:B=Se}ft+=.74*Ft,V-=.95+1.03*Zi(2*la*Pt),xt+=2.8*Ft,R-=.21,_+=.05,z+=.035*It+.017*Ft,Q-=.025*It,K+=.087*Ft,Y-=.092*Ft,N.x+=Ft*2.5,N.y-=1.5*Zi(la*Pt),w.x-=Ft*3,w.y+=1.3*Zi(la*Pt),wt=.18*It,Et=.11*Ft;break}case"dash":case"backdash":{let nt=s==="dash"?1:-1,Tt=Pn(Ur*u),Pt=ce(u,.04,.32,.5,.95),It=ce(u,0,.18,.21,.53),Ft=ce(u,.54,.78,.79,1);ft+=nt*4*Tt,V-=6*It+5*Ft-2*Pt,z+=nt*(.17*Pt+.05*It),Q-=.05*Tt;let Xt=nt>0?P:U,ne=nt>0?U:P,_e=(nt>0?86:72)*nt;Xt.x+=_e*(Me(u,.2,.984)-Me(u)),ne.x+=_e*(Me(u,.01,.805)-Me(u)),Xt.y+=9*ce(u,.16,.5,.61,.99),ne.y+=9*ce(u,.01,.32,.41,.81),H=-.19*It,B=-.24*Ft,Dt(N,8-7*nt,V+28,26,Pt),Dt(w,38,V+40,-12,Pt),wt=.78*nt*Pt;break}case"jump":{let nt=He(a/403,-1,1),Tt=1-nt*nt;z=.14+.083*nt,Q-=.1*nt,Y+=.1*nt,Dt(P,-26,9+22*Tt,13),Dt(U,20+nt*5,10+36*Tt,-13),B=-.18-.48*Tt,H=-.48*Tt-.16*nt,Dt(N,12,V+37-9*nt,24),Dt(w,41,V+43+7*nt,-10),wt=.23+.3*Tt-.22*nt;break}case"block":{let nt=He((t.glint||0)*8),Tt=t.parry?1:0;ft-=5*nt,V-=7+3*nt,z=.185-.13*nt,Q=.29,Y=.35+.17*nt,K=.43,Dt(N,23-5*nt,V+45,16),Dt(w,33-5*nt+4*Tt,V+46,-9),rt=.32,ot=.19,Rt=-.28,zt=.24;break}case"crouch":case"uppercut":case"lowkick":{let nt=s==="crouch"?1:1-Me(u,.55,.975),Tt=s==="uppercut"?Me(u,.115,.427):0,Pt=nt*(1-Tt);if(V=Ti(V,39+W-3*Ut,Pt),ft-=Pt*7,P.x+=2*Pt,P.y+=6*Pt,B=-.41*Pt,At+=.31*Pt,ct+=.095*Pt,z+=.2*Pt,Q-=.06*Pt,Dt(N,17,V+34,22,Pt),Dt(w,36,V+40,-11,Pt),s==="lowkick"){let It=ce(u,.12,.408,.49,.83);ft+=4*J,V-=7*It,z-=.58*It,Q+=.04*J,K+=.53*J,Y+=.25*J,At+=.36*J,R+=.25*J,Dt(P,-23,10,16,J),Dt(U,17,11,-14,Ut),Dt(U,(Lt??89)-15.58+3*Ct,(_t??25)+3.65-4*Ct,2,J),H-=.23*J,_-=.09*J,Dt(N,-35,31,24,mt),Dt(w,19,V+40,-11,J),pt+=.34*J,Et=.3*mt}else if(s==="uppercut"){let It=_t??117,Ft=ce(u,.145,.418,.455,.876),Xt=Lt??80;V+=Ft*He((It-112)*.14,-4,4)+Ct*2,ft+=(7+14*He((Xt-64)/22))*Ft,z+=.11*Ut-.052*J-.065*Ct,K-=.56*Ft,Y-=1.26*J,ut-=.15*J,Q-=.14*J+.075*Ct,Dt(N,12,56,23,Ut);let ne=Me(u,.17,.423);Dt(N,Xt+Ct,It+17*Ct,4,J),N.y-=60*ne*(1-ne),G=J,Dt(w,35,108,-17,J),P.x+=5*Ft,P.y+=5*Ft,B-=.34*Ft,R-=.47*Ft,rt+=.29*J,Rt+=.25*J,wt=.23*Ft}break}case"punch":{let nt=Lt??85,Tt=He((nt-48)/41),Pt=1-Tt,It=t.technique||(t.repeat??t.repeated??1)%2===0,Ft=ce(u,.095,.385,.45,.84),Xt=Ut*(It?1:-1),ne=ce(u,.05,.22,.22,.423),_e=_t??117,te=y?1.06:g?.96:1;V-=2.2*Ut+1.6*Pt*J,ft+=J*(Tt*(It?17:12)-4)+Ct*2.15-2.8*Ut,z+=.105*J*Tt+.026*Ct-.035*Ut,Q-=.085*J,It?(K+=.1*Xt-.72*Ft,Y+=.14*Xt-1.28*J,Dt(N,5,V+32,29,Ut),Dt(N,nt+3*Ct,_e+te*Ct,4,J),G=J,N.z+=10*Pt*ne,X=J,Dt(w,35,107,-18,J),rt+=.76*J*Pt):(K+=.12*Ft+.04*Xt,Y+=.23*J+.12*Xt,Dt(w,35,V+40,-14,Ut),Dt(w,nt+3*Ct,_e+Ct,-1,J),it=J,w.z-=9*Pt*ne,Dt(N,18,V+A+3,22,J),zt-=.62*J,ot+=.87*J*Pt),B=-J*(It?.32:.14),R-=J*(It?.55:.18),wt=.27*J;break}case"kick":{let nt=ce(u,.015,.25,.685,.99),Tt=ce(u,.208,.423,.47,.755),Pt=He(((Lt??106)-46)/64),It=_t??93;V-=3*Ut,V+=2*Tt,ft-=6*nt,ft+=(.8+21.8*Pt)*Tt,z-=.1*nt+(.28+.14*Pt)*Tt,Q+=.16*Tt,K+=.37*Tt,Y+=.16*Tt,R+=.35*nt,P.x+=7*Tt,B-=.28*Tt,Dt(U,15,37,-10,nt),Dt(U,(Lt??106)-13.88+2*Ct,It-7.95-2*Ct,1,Tt),H=-.53*nt+1.05*Tt,pt=1.6*nt,ct+=.29*Tt,Dt(N,11,V+34,22,nt),Dt(w,32,V+45,-10,nt),Dt(N,-2,V+26,26,Tt),rt+=.19*nt,wt=-.19*nt;break}case"cast":{let[nt,Tt,Pt,It]=Ug[e],Ft=ce(u,0,.24,.25,.411),Xt=ce(u,.265,.425,.511,.888),ne=ce(u,.2,.394,.477,.82),_e=Tt>116;ft+=7*ne-6*Ft,V-=3*Ft+1.2*ne,z+=.13*ne-.067*Ft,Q+=.044*Ft-.058*ne,K+=.18*Ft-.55*ne,Y+=.31*Ft-1.01*ne,ut+=_e?.13*Ft:-.085*Ft,Dt(N,nt,Tt,29,Ft),Dt(N,Pt+2*Ct,It+(_e?-5:5)*Ct,3,Xt),N.y+=(_e?15:-8)*ce(u,.23,.33,.33,.425),G=Xt,Dt(w,43,107,-14,Ft),Dt(w,37,92,-21,ne),B=-.31*ne,R-=.53*ne,X=Xt,wt=.48*ne;break}case"special":case"fatal":{let nt=Cu[e]<=95,Tt=_t??Cu[e],Pt=Lt??104;if(i.weapon&&!t.cinematic){let[te,fe]=Dg[e],re=te>1,Se=Math.hypot(te,fe),Be=re?nt?-.14:.15:0;re&&(ht=Math.atan2(-fe,te)+Be);let Qt=He((106-Pt)/66),he=Ei(0,Se*Zi(Be)-9);Pt-=he,Tt-=Se*Pn(Be),re?Tt+=1.8:e!==5&&(Tt-=e===7?6+6*Qt:e===10?5+4*Qt:5+2*Qt,Pt+=1+Qt*(e===7?8:3)),ft-=He((31-Pt)/17)*9*J}let It=He((Pt-50)/56),Ft=ce(u,.14,.407,.51,.889),Xt=ce(u,.01,.177,.183,.365),ne=ce(u,.08,.23,.23,.418),_e=s==="fatal"?1.16:1;ft-=6*Xt,ft+=Ft*(28*It-2),V-=Xt*(nt?4:8)+Ft*(nt?6:1),Y+=.24*Xt-(1.04+.22*It)*J,K+=.17*Xt-.66*Ft,z+=Ft*(.045+.25*It)+.07*Ct-.055*Xt,ut+=J*(nt?.09:-.1),Q+=.08*Xt-.06*Ft,Dt(N,-11,nt?108:81,33,Xt),Dt(N,Pt+3*Ct,Tt+(nt?-5:7)*Ct,5,J),N.y+=(nt?12:-9)*ne*_e,N.z+=7*ne,G=J,X=J,Dt(w,33,88,-22,Ft),U.x+=Ft*6,U.y+=8*Xt,H-=.16*Xt,P.x-=Ft*4,B-=.39*Ft,R-=.57*Ft,wt=.59*Ft,Et=.18*Xt;break}case"breaker":{let nt=ce(u,.12,.405,.49,.95);ft-=6*Ut,V+=5*nt-12*Ut,z+=.3*Ut-.29*nt,Q+=.16*Ut-.34*nt,Y+=.42*nt,P.x-=6*nt,U.x+=7*nt,Dt(N,24,100,16,Ut),Dt(w,29,106,-14,Ut),Dt(N,-55,124,18,nt),Dt(w,60,130,-9,nt),wt=.51*nt;break}case"grab":case"toss":{let nt=s==="toss",Tt=nt?Me(u,.02,.44):0,Pt=nt?1-Me(u,.42,1):1,It=nt?1:Me(u,.25,.96),Ft=He(c-18,40,65)-7*It+20*Tt;ft+=(11-5*It+12*Tt)*Pt,V+=(-6-9*It+18*Tt)*Pt,z+=Pt*(.15-.35*It+.48*Tt),Y=Ti(Y,.1+.21*It,Pt),K-=.22*Pt,Q+=Pt*(-.19+.23*It-.15*Tt),Dt(N,Ft,87-10*It+34*Tt,11,Pt),Dt(w,Ft+4,105-9*It+32*Tt,-9,Pt),U.x+=8*Pt,P.x+=14*Tt*Pt,B-=.25*Tt*Pt,wt=.33*Tt*Pt;break}case"held":{let nt=Me(u,.25,.96);ft+=-4+7*nt,V-=8+6*nt,Q+=.14*nt,z=.04+.17*nt,Y=.36,Dt(N,33,90-10*nt,19),Dt(w,40,78-6*nt,-14);break}case"thrown":{let nt=ce(u,0,.29,.34,.72),Tt=ce(u,.08,.41,.49,.86),Pt=ce(u,.57,.84,.86,1);ft-=6*Pt,V-=15*Pt,z+=.27*Pt-.43*nt,Q-=.3*nt-.08*Pt,Y+=.25*nt,K+=.29*Tt,ut+=.17*nt,Dt(N,-11,V+26,27,nt),Dt(w,25,V+15,-12,nt),Dt(U,45,34,-13,Tt),Dt(P,3,21,17,Tt),H-=.48*Tt,B-=.35*Tt,wt=-.46*Tt;break}case"hurt":{let nt=(.22+.78*Me(u,0,.24))*(1-Me(u,.25,.98)),Tt=ce(u,0,.38,.43,1),Pt=(.6+.4*Me(u,0,.12))*(1-Me(u,.14,.72));switch(t.hitKind){case"uppercut":ft-=4*nt,V+=3*nt,z-=.37*nt,Q-=.56*Pt,Dt(N,-14,77,27,Tt),Dt(w,28,76,-16,Tt),Dt(P,-15,14,19,Tt),Dt(U,15,12,-9,Tt),H-=.65*Tt,B-=.47*Tt;break;case"lowkick":ft-=9*nt,V-=14*nt,z+=.28*nt,Q-=.13*Pt,Dt(U,5,19,-15,nt),H-=.54*nt,Dt(w,48,53,-15,Tt),Dt(N,-27,95,21,Tt);break;case"kick":ft-=10*nt,V-=9*nt,z+=.42*nt,Q+=.3*Pt,Dt(w,31,65,-13,nt),Dt(N,12,65,21,nt),Y-=.26*nt;break;case"fatal":case"special":ft-=7*nt,z-=.51*nt,Q-=.35*Pt,Dt(N,-36,77,29,Tt),Dt(w,24,71,-10,Tt),Dt(U,7,32,-10,Tt),Dt(P,-17,16,18,Tt),H-=.73*Tt,B-=.46*Tt;break;case"parry":ft-=7*nt,V-=6*nt,z-=.34*nt,Q+=.15*Tt,Dt(N,15,105,19,Tt),Dt(w,15,128,-10,nt);break;default:ft-=4*nt,V-=3*Tt,z-=.29*nt,Q-=.39*Pt,tt+=.48*Pt,Y+=.24*nt,Dt(N,-1,82,27,Tt),Dt(w,38,86,-16,Tt);break}wt=-.62*Tt;break}case"dizzy":{ft+=6*W,V-=8-1.6*O,z=.39+.14*W,Q=.58+.2*st,tt+=.2*O,ut+=.16*O,Dt(N,ft+4+st*5,V+5,23),Dt(w,ft+36+st*3,V+1,-13);break}case"down":case"prone":case"headless":{let nt=Me(u*u,.006,.394),Tt=ce(u,.61,.702,.71,.83),Pt=ce(u,0,.21,.23,.69),It=ce(u,.08,.42,.46,.81);ft=Ti(ft,-8,nt)-7*Pt,V=Ti(V,14.7,nt)-13*Pt+2.6*Tt,v=Ur*.5*nt+.03*Tt,z=Ti(z,.065,nt)-.21*It,Y=Ti(Y,.04,nt),K=Ti(K,.05,nt),Q=Ti(Q,.23,nt)-.29*It,tt+=.31*nt,Dt(N,-17,V+40,28,It),Dt(N,ft-3,V-3,36,nt),Dt(w,ft-4,V+2,-30,nt),yt=nt,Dt(P,ft-6,V-68,16,nt),Dt(U,ft-3,V-59,-20,nt),B-=.42*nt,H-=.19*nt,At+=2*nt,ct+=1.3*nt,wt=-1.42*nt;break}case"win":case"victory":{let nt=Me(u,.01,.59),Tt=ce(u,.1,.49,.59,.9);V+=4*nt,z-=.15*nt,Q-=.22*nt+.13*Tt,Y+=.56*nt,tt+=.76*nt,K+=.25*nt,g?(Dt(N,-55,114+21*Tt,12,nt),Dt(w,56,120+23*Tt,-8,nt),Q-=.29*Tt):e===0||e===6||e===2?(Dt(N,-30,155+8*Tt,17,nt),Dt(w,35,66,-16,nt)):(Dt(N,11,108,27,nt),Dt(w,31,63,-7,nt));break}}if(t.air&&(s==="punch"||s==="kick")){let nt=He(1-(a/430)**2);Dt(P,-31,17+27*nt,13,.83),B-=.48*nt,s==="punch"&&(Dt(U,26,23+27*nt,-9),H-=.36*nt)}if(!t.air&&t.startGap!=null&&["punch","uppercut","kick","lowkick","special","fatal"].includes(s)){let nt=He(t.startGap-c,0,26),Tt=Me(u,.11,.21)*(1-Me(u,.29,.69)),Pt=ce(u,.15,.37,.45,.69),It=He(nt/12);if(P.x-=nt*Tt*(s==="kick"?.28:.65),s!=="kick"&&s!=="lowkick"&&(P.y+=7*Pt*It),B-=.19*Pt*It,s!=="kick"&&s!=="lowkick"){let Ft=ce(u,.105,.23,.27,.431);U.x+=It*5*Ft,U.y+=It*7*Ft,H-=.13*It*Ft}}Ir(i.hips,Ai(ft,V,xt),K,.36*z,ut*.45),Ir(i.chest,or(i.hips,0,13,0),Y,z,ut),Ir(i.head,or(i.chest,2,42+St,0),tt,Q+.25*z,E+.47*ut);for(let nt=0;nt<2;nt++){let Tt=nt?"F":"N",Pt=nt?-1:1,It=nt?U:P,Ft=nt?w:N,Xt=nt?ct:At,ne=nt?ot:rt,_e=nt?H:B,te=nt?_:R,fe=or(i.hips,0,-2,9*Pt),re=or(i.chest,0,29,19*Pt),Se=i["thigh"+Tt],Be=i["shin"+Tt],Qt=i["foot"+Tt],he=i["arm"+Tt],we=i["fore"+Tt],de=i["hand"+Tt];if(s!=="down"&&s!=="prone"&&s!=="headless"&&(It.y=Ei(It.y,5.6*Zi(_e)+Ei(0,-14*Pn(_e)))),s==="down"||s==="prone"||s==="headless"){let D=Ei(0,6-V-(It.x-ft)*Pn(v)-(It.y-V)*Zi(v));It.x+=D*Pn(v),It.y+=D*Zi(v)}let un=Ai(1,.22+(nt?pt:0),Pt*Xt);Au(Se,Be,fe,It,un,36,34,!1),Ir(Qt,It,te,-_e);let gn=Ai(-.42+1.35*yt,-1,Pt*ne);Au(he,we,re,Ft,gn,25,22,!0,nt?it:G),de.position.copy(Ft);let ze=nt?zt:Rt;if(de.quaternion.copy(we.quaternion).multiply(cr.setFromAxisAngle(Ig,ze)),!nt&&i.weapon&&(e===0||e===1||e===3||e===4||e===6||e===9||e===11)){let Mt=Ti(e===11?.41:e===4?.72:e===9?.65:e===0?.6:.79,ht??(e===4||e===6||e===11?.24:.86),X);cr.setFromEuler(Pg.set(.03+.08*yt,.06,Mt,"ZXY"));let bt=i.weapon;bt.quaternion.copy(de.quaternion).invert().multiply(cr),bt.position.set(0,5,0).applyQuaternion(bt.quaternion),bt.position.y-=5}de.scale.setScalar(1)}let Ot=or(i.hips,-11,7,0);for(let nt=0;nt<3;nt++){let Tt=i["tail"+nt],Pt=Z*Pn(n*5.1-.73*nt+e),It=He((42-V)/20),Ft=.31+nt*.095+wt*(.5+.22*nt)+.065*Pt+Et,Xt=Ei(-1.5,Ru(1.55,Ft+It*(.37+.2*nt)));Ir(Tt,Ot,.32*K+.06*Pt,Xt,.095*Pt+.045*j),Ot=or(Tt,0,-14,0)}if(v){cr.setFromAxisAngle(Lg,v);let nt=Ai(ft,V,xt);for(let Tt in i){if(Tt==="weapon")continue;let Pt=i[Tt];Pt.position.sub(nt).applyQuaternion(cr).add(nt),Pt.quaternion.premultiply(cr)}}return i}var Dr=["hips","chest","head",...["N","F"].flatMap(i=>["thigh","shin","foot","arm","fore","hand"].map(t=>t+i)),"tail0","tail1","tail2","weapon"],Ng=()=>new et,Fl=i=>Math.max(0,Math.min(1,i));function ua(){let i={};for(let t of Dr)i[t]=new Bo,i[t].name=t;return i}function Fg(i){let t=[],e=[],n=[],s=[],r=[],o=[],a=Ng(),c=new Kt;if(i.updateMatrixWorld(!0),i.traverse(h=>{if(!h.isMesh)return;let u=h.geometry,f=h.material,p=h.matrixWorld,x=t.length/3,M=p.determinant()<0;u.attributes.normal||u.computeVertexNormals();let m=u.attributes,d=f.color,S=f.emissive||new Zt(0);c.getNormalMatrix(p);for(let A=0;A<m.position.count;A++){a.fromBufferAttribute(m.position,A).applyMatrix4(p),t.push(a.x,a.y,a.z);let I=.94+.06*Math.sin(a.x*1.78+a.y*3.13+a.z*1.315);a.fromBufferAttribute(m.normal,A).applyMatrix3(c).normalize(),e.push(a.x,a.y,a.z),n.push(d.r*I,d.g*I,d.b*I);let C=f.emissiveIntensity||1;r.push(S.r*C,S.g*C,S.b*C),s.push(f.metalness||0,f.roughness??.75)}let b=u.index?.array;for(let A=0,I=b?.length||m.position.count;A<I;A+=3){let C=b?b[A]:A,T=b?b[A+1]:A+1,L=b?b[A+2]:A+2;o.push(x+C,x+(M?L:T),x+(M?T:L))}}),!o.length)return null;let l=new Te;for(let[h,u,f]of[["position",t,3],["normal",e,3],["color",n,3],["shine",s,2],["glow",r,3]])l.setAttribute(h,new oe(u,f));return l.setIndex(o),l.computeBoundingSphere(),l}var xs=new Map;function Og(i,t){let e=i*2+t;if(!xs.has(e)){let n=ua();Mu(n,i,t),bu(n,i,t);let s={};for(let r of Dr)s[r]=Fg(n[r]);xs.set(e,{shapes:s,count:0})}return xs.get(e)}var ri;function Bg(){if(ri)return ri;let i=256,t=new Uint8Array(4*i*i),e=488486,n=()=>(e=Math.imul(e,1664525)+1013904223>>>0)/4294967296,s=()=>Math.min(255,Math.round(255*n()));for(let r=0;r<t.length;r+=4)t[r]=s(),t[r+1]=s(),t[r+2]=s(),t[r+3]=255;return ri=new ds(t,i,i),ri.magFilter=dn,ri.minFilter=jh,ri.generateMipmaps=!0,ri.wrapS=ri.wrapT=hs,ri.needsUpdate=!0,ri}var Ol=[["chest",22,15.2],["chest",7,11.8],["head",8,9.3],["hips",2,11],...["N","F"].flatMap(i=>[["thigh"+i,-13,8.5],["shin"+i,-11,6.7],["arm"+i,-8,7.9],["fore"+i,-11,6.6],["hand"+i,-5,5.1]])];function zg(){return new De({uniforms:{rim:{value:new Zt("#ff473b")},wear:{value:0},glint:{value:0},tint:{value:new Zt},rage:{value:0},cold:{value:0},hot:{value:0},mapGrain:{value:Bg()},joints:{value:Ol.map(()=>new Le)},count:{value:0},power:{value:0}},vertexColors:!0,side:Xn,vertexShader:`
    attribute vec2 shine;
    attribute vec3 glow;
    uniform vec4 joints[14];
    uniform int count;
    varying vec3 vN,vV,vC,vG,vP;
    varying vec4 vS;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vP=position;
      vV=-mv.xyz;
      vN=normalize(normalMatrix*normal);
      vec3 l=normalize(vec3(.44,.81,.45));
      float ao=0.;
      float shadow=0.;
      for(int i=0;i<14;i++){
        if(i>=count)break;
        vec4 joint=joints[i];
        vec3 p=joint.xyz-mv.xyz;
        float ds=dot(p,p)+.01;
        float inv=inversesqrt(ds);
        vec3 dir=p*inv;
        float radius=min(.985,inv*joint.w);
        float start=max(dot(dir,vN)+.085,0.);
        float far=1.-smoothstep(100.,2300.,ds);
        ao+=far*start*radius*radius;
        float a=dot(dir,l);
        float shade=smoothstep(.72,1.1,a+.38*radius*radius);
        shadow=max(shadow,shade*min(1.,radius*2.7)*smoothstep(.05,.4,start));
      }
      float height=(modelMatrix*vec4(position,1.)).y;
      vS=vec4(shine,exp(-1.06*ao)*mix(.36,1.,smoothstep(-2.,12.,height)),1.-.84*shadow);
      vG=glow;
      vC=color;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform vec3 rim,tint;
    uniform sampler2D mapGrain;
    uniform float wear,glint,rage,cold,hot,power;
    varying vec3 vN,vV,vC,vG,vP;
    varying vec4 vS;
    void main(){
      vec3 normal=normalize(vN)*(gl_FrontFacing?1.:-1.);
      vec3 eye=normalize(vV);
      float m=vS.x,r=vS.y,ao=vS.z;
      vec2 uv=vec2(vP.x+vP.z*.714,vP.y+.18*vP.x-.15*vP.z)/256.;
      vec3 fleck=texture2D(mapGrain,uv*.62).rgb;
      vec3 grain=texture2D(mapGrain,uv*3.1).rgb;
      vec3 streak=texture2D(mapGrain,uv*vec2(4.,.27)).rgb;
      vec3 n=normalize(normal+(.085+r*.145)*(grain-.5)+.043*(fleck-.5));
      vec3 l=normalize(vec3(.44,.81,.45));
      r=clamp(r+(fleck.x-.5)*.24+.12*(streak.y-.4),.15,.88);
      vec3 base=vC*(.68+.37*fleck.y+.19*grain.x+.08*streak.z);
      base+=.085*m*smoothstep(.78,.97,streak.r)*(.26+grain.g);
      float stain=smoothstep(.5,.71,fleck.x*.81+.29*grain.b);
      base=mix(base,vec3(.105,.0015,.004),wear*stain);
      float key=clamp(dot(n,l),0.,1.),sky=n.y*.5+.5;
      float warm=max(0.,dot(n,normalize(vec3(-.84,.18,.38))));
      float fr=pow(1.-clamp(dot(n,eye),0.,1.),3.);
      vec3 re=reflect(-eye,n);
      vec3 diffuse=mix(vec3(.10,.052,.045),vec3(.28,.35,.50),sky);
      diffuse+=vec3(2.07,1.82,1.54)*key*vS.w;
      diffuse+=vec3(.21,.29,.45)*warm;
      float sc=pow(max(0.,dot(n,normalize(l+eye))),mix(126.,17.,r*r));
      float stripe=pow(max(0.,1.-abs(re.y-.51)),14.);
      float stripe2=pow(max(0.,1.-abs(re.y+.55)),7.);
      float back=pow(max(0.,dot(n,normalize(vec3(-.7,.45,-.58)))),2.);
      float edge=max(0.,dot(n,normalize(vec3(.82,.13,-.57))));
      vec3 hi=mix(vec3(.13),sqrt(max(base,vec3(0.)))+.17,m);
      vec3 color=base*diffuse*(1.-.28*m);
      color+=hi*(sc*(1.55-r)*(.39+m)*vS.w+m*(stripe*.22+stripe2*.056));
      color+=vec3(.48,.72,1.0)*(.23*fr+.58*back)*(m+.25)*(.48+.52*sky);
      color+=rim*(.065+.24*m+.82*fr)*edge;
      color+=tint*(power*.24*(warm+fr)+rage*(fr*.74+.05))+vec3(1.,.15,.016)*(hot*(fr+.19));
      color*=ao;
      color+=vG*(2.3+rage+power);
      color=mix(color,vec3(.22,.63,1.1)*(.5+sky)*ao,cold*.52);
      color+=glint*vec3(1.,.75,.58)*.57;
      color=color*(1.+color*.19)/(1.+color*.72);
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`})}function Lu(i,t=0){let e=Og(i,t),n=new Ve,s=ua(),r=ua(),o=zg(),a=o.uniforms;e.count++;for(let M of Dr)(M==="weapon"?s.handN:n).add(s[M]),e.shapes[M]&&s[M].add(new pe(e.shapes[M],o));n.name="Rival"+i,s.weapon.visible=!1;let c="",l=1,h=ua();function u(M,m=0,d=!1){let S={id:i,pose:"idle",t:0,clock:0,hp:100,gap:100,stride:0,walk:0,vy:0,glint:0,...M};if(c!==M.pose&&c&&!d){l=0;for(let g of Dr)h[g].position.copy(s[g].position),h[g].quaternion.copy(s[g].quaternion),h[g].scale.copy(s[g].scale)}let A=["punch","kick","uppercut","lowkick","special","fatal","hurt","block","breaker","dash","backdash","held"].includes(M.pose),I=M.pose==="hurt"?.025:M.pose==="cast"?.1:A?.075:.133;l=d?1:Fl(l+m/I),c=M.pose,Iu(r,S);for(let g of Dr){let y=r[g],k=s[g];if(k.position.copy(y.position),k.quaternion.copy(y.quaternion),k.scale.copy(y.scale),l<1){let q=1-l*l*(3-2*l);k.position.lerp(h[g].position,q),k.quaternion.slerp(h[g].quaternion,q),k.scale.lerp(h[g].scale,q)}}let C=M.pose==="cast",T=C&&[3,4,11].includes(i)&&M.t>.415&&M.t<.96,L=M.armed&&[0,1,3,4,7,9,10,11].includes(i);s.weapon.visible=!T&&(L||C||!!(M.technique||M.pose==="fatal"||M.pose==="special")&&M.t<.82),a.power.value=C?Math.sin(M.t*Math.PI):0;let F=Fl(S.glint*6);a.wear.value=M.blood===!1?0:Fl((92-S.hp)*.012),a.glint.value=F,a.tint.value.set(M.tint||"#e32821"),a.rim.value.set(M.rim||"#ff5347"),a.rage.value=+!!M.rage,a.cold.value=+!!M.cold,a.hot.value=+!!M.hot}let f=new et;function p(M,m){n.updateMatrixWorld(!0);let d=a.count.value=m?4:Ol.length;for(let S=0;S<d;S++){let[b,A,I]=Ol[S],C=s[b];f.set(0,A,0).applyMatrix4(C.matrixWorld).applyMatrix4(M.matrixWorldInverse),a.joints.value[S].set(f.x,f.y,f.z,C.visible?I:0)}}function x(){if(n.removeFromParent(),o.dispose(),e.count--,xs.size>5){for(let[M,m]of xs)if(!m.count){for(let d of Object.values(m.shapes))d?.dispose();if(xs.delete(M),xs.size<=5)break}}}return{id:i,skin:t,obj:n,b:s,material:o,animate:u,light:p,dispose:x}}var{sin:Bn,cos:Kn,PI:Ci,abs:Nr,max:Bl,min:Uu}=Math,zl=2*Ci,jn=i=>new Zt(i),Du=[[1576731,5321792,9985619,9984056,5260368,16725270,16767883],[531253,2508148,6459819,10930382,4426417,4377343,13959167],[2364453,4728874,8933442,11956289,5587014,16735752,16767592],[1445155,3745095,7882880,11639404,4534357,12801023,16763135],[1511966,4272702,8737092,11434069,5324358,16724247,16758370]],Nu=[[83,185,304,437,553],[93,202,353,456,565],[79,191,326,440,538],[83,202,334,452,557],[74,204,372,454,565]];function Fu(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var kg;function Vg(){let i=Fu(803),t=256,e=t*t,n=new Float32Array(e),s=new Float32Array(e);for(let c=4;c<=t;c*=2){let l=Float32Array.from({length:c*c},()=>i()-.5),h=c-1,u=.43*Math.pow(c/4,-.23);for(let f=0;f<t;f++){let p=f*c/t,x=p|0,M=p-x;M*=M*(3-2*M);let m=x*c,d=(x+1&h)*c;for(let S=0;S<t;S++){let b=S*c/t,A=b|0,I=A+1&h,C=b-A;C*=C*(3-2*C);let T=(l[m+A]*(1-C)+l[m+I]*C)*(1-M)+(l[d+A]*(1-C)+l[d+I]*C)*M;n[f*t+S]+=T*u,c<=64&&(s[f*t+S]+=T*(c<=16?.52:.16))}}}let r=new Uint8ClampedArray(e*4),o=new Uint8ClampedArray(e*4);for(let c=0;c<e;c++){let l=n[c],h=i()-.5;r[4*c]=128+255*l,r[4*c+1]=128+255*s[c],r[4*c+2]=128+255*h,r[4*c+3]=255;let u=193+165*l+47*h-(h<-.35&&l<-.14?69:0);o[c*4]=o[c*4+1]=o[c*4+2]=u,o[c*4+3]=255}function a(c){let l=new ds(new Uint8Array(c.buffer),t,t);return l.wrapS=l.wrapT=hs,l.minFilter=mi,l.magFilter=dn,l.generateMipmaps=!0,l.needsUpdate=!0,l}return{dust:a(r),stone:a(o)}}var Hg=`
 varying vec3 vWorld;
 void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  vWorld=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,Gg=`
 uniform sampler2D dust;
 uniform vec3 base,hot,core;
 uniform float clock,arena;
 uniform vec3 post[5];
 varying vec3 vWorld;
 float stroke(float distanceToLine,float width){
   float px=max(0.35,fwidth(distanceToLine)*.6);
   return 1.-smoothstep(width-px,width+px,abs(distanceToLine));
 }
 void main(){
  vec2 p=vWorld.xz-vec2(320.,0.);
  vec3 ray=normalize(cameraPosition-vWorld);
  vec3 grit=texture2D(dust,p/136.).rgb-.5;
  vec3 rough=texture2D(dust,p/43.).rgb-.5;
  vec3 stains=texture2D(dust,p/340.+grit.rg*.017).rgb;
  float sheen=smoothstep(.22,.74,stains.g+grit.r*.5);
  vec2 slabSize=vec2(76.,53.);
  vec2 uv=(p+vec2(.75,27.)+1.6*rough.rg+.82*grit.gr)/slabSize;
  uv.x+=.5*mod(floor(uv.y),2.);
  vec2 brick=floor(uv);
  float tone=fract(sin(dot(brick,vec2(12.78,78.233)))*1734.54);
  vec2 slab=(fract(uv)-.5)*slabSize;
  vec2 dist=.5*slabSize-abs(slab);
  float seam=min(dist.x,dist.y)-.3*grit.b;
  float edge=smoothstep(.28,1.52,seam);
  float chips=1.-smoothstep(.85,2.4,seam);
  float bevel=chips*edge*clamp(.65+grit.r*2.+rough.b+.38*sign(slab.y),0.,1.);
  float light=clamp(.33+tone*.18+grit.r*.5+rough.r*.45+grit.b*.17,.08,.92);
  float crack=1.-smoothstep(.006,.034,abs(stains.r-.32+.2*grit.r+.13*rough.r));
  vec3 col=base*light*(1.-crack*.62);
  // A weathered brass seal, interrupted at the joints between the slabs.
  float r=length(p);
  float theta=atan(p.y,p.x);
  float star=abs(fract(theta*1.909859+.5)-.5)*2.;
  float spoke=abs(fract(theta*7.63944)-.5);
  float glyph=max(stroke(r-119.,.9),stroke(r-104.,1.4));
  glyph=max(glyph,stroke(r-111.+7.*cos(theta*24.),.6));
  glyph=max(glyph,stroke(r-96.+39.*star,1.5));
  glyph=max(glyph,stroke(r-56.,.68));
  glyph=max(glyph,stroke(r-123.,2.8)*(1.-smoothstep(.03,.08,spoke)));
  vec3 inlay=core*vec3(.39,.27,.15);
  float grate=0.;
  if(arena==2. || arena==4.){
    // Steel tread around an inspection hatch. Furnace vents cast light
    // through the grating, runway stripes break up the rainy rooftop.
    vec2 diag=abs(p)+grit.rg;
    float band=stroke(diag.y-96.,9.);
    float hazard=smoothstep(.04,.18,abs(fract((diag.x+diag.y)*.035)-.5));
    float caps=length(dist-vec2(4.));
    float rivet=stroke(caps-1.42,.47);
    glyph=max(rivet,max(stroke(diag.y-83.,1.),stroke(diag.y-110.,1.)));
    glyph=max(glyph,band*hazard);
    if(arena==2.){
      grate=stroke(diag.y-95.,9.)*stroke(4.5-9.*fract(p.x/9.),1.8);
      glyph=max(glyph,max(stroke(r-71.,1.8),stroke(r-59.,.9)));
      col*=1.-.42*stroke(r-50.,2.);
    }else{
      glyph=max(glyph,max(stroke(r-88.,2.3),stroke(r-80.,.8)));
      glyph=max(glyph,stroke(diag.x-24.,5.)*stroke(p.y,47.));
      glyph=max(glyph,stroke(p.x,24.)*stroke(p.y,6.));
    }
    inlay=vec3(.55,.265,.032);
  }else if(arena==1.){
    inlay=core*.66;
    col+=.14*core*smoothstep(.65,.92,stains.g+grit.r*.45+rough.b*.38);
    col+=.21*core*crack*crack;
  }else if(arena==3.){
    inlay=mix(hot,core,.41)*.54;
    col+=hot*crack*crack*.16;
  }
  col=mix(col,inlay,glyph*clamp(stains.r+.17+grit.b,0.,.77));
  // Offset streaks along the view ray simulate a rough, waterlogged surface.
  float reflected=p.x-ray.x*114.+grit.r*37.+rough.r*16.+grit.b*5.;
  float moon=1./(1.+reflected*reflected*.0019);
  float pulse=.9+.1*sin(clock*1.7);
  float streak=moon*(.31+sheen*.9)*pulse;
  vec3 glow=mix(hot,core,.16)*streak;
  for(int i=0;i<5;i++){
    vec2 delta=vWorld.xz-vec2(post[i].x,-99.);
    float x=delta.x-ray.x*56.+grit.r*26.+rough.r*20.;
    float reflection=1./(1.+x*x*.009+delta.y*delta.y*.00013);
    glow+=hot*reflection*post[i].y*post[i].z;
    col*=.47+.53*smoothstep(8.,39.,length(delta*vec2(1.,.88)));
  }
  float shimmer=max(.05,.4+grit.r*1.4+rough.b*.63+rough.r*.64);
  col+=glow*shimmer*(.40+sheen*.85);
  col+=vec3(.085,.096,.117)*sheen*shimmer;
  col+=bevel*(glow+base+vec3(.20))*.52;
  col=mix(col,hot*(.46+.33*sin(clock*2.+grit.r*8.)),grate);
  col*=.09+.91*edge;
  col*=1.-.62*smoothstep(48.,265.,abs(p.y));
  col*=1.-.38*smoothstep(220.,470.,abs(p.x));
  col=mix(col,base*.85+hot*.022,smoothstep(185.,360.,-p.y));
  gl_FragColor=vec4(col,1.);
  #include <colorspace_fragment>
 }`,Wg=`
 uniform float clock,falling;
 varying float level;
 void main(){
  float speed=fract(position.z*.373);
  float t=fract(position.y+clock*(.047+.124*speed));
  vec3 p=vec3(position.x+sin(7.*t+position.z)*13.+t*35.,221.*mix(t,1.-t,falling),position.z);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp((840.+1200.*speed)/gl_Position.w,1.,5.);
  level=sin(3.14159*t)*(.47+.29*sin(clock*5.+121.*position.y)+.24*speed);
 }`,Xg=`
 uniform vec3 core;
 varying float level;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  gl_FragColor=vec4(core,level*pow(max(0.,1.-dot(p,p)),1.6));
  #include <colorspace_fragment>
 }`,qg=`
 attribute vec4 lamp;
 varying vec2 coord;
 varying float seed;
 void main(){
  vec4 v=modelViewMatrix*vec4(lamp.xyz,1.);
  v.xy+=position.xy*lamp.w;
  coord=position.xy;seed=lamp.x;
  gl_Position=projectionMatrix*v;
 }`,Yg=`
 uniform vec3 hot,core;
 uniform float clock,flame;
 uniform sampler2D dust;
 varying vec2 coord;
 varying float seed;
 void main(){
   float d=length(coord);
   vec2 q=coord*vec2(6.,3.8);
   float t=clock*2.+seed;
   float n=texture2D(dust,coord*.83+vec2(seed*.02,-clock*.39)).r-.5;
   q.x+=(n*.76+.18*sin(5.*t+coord.y*15.))*max(q.y,0.);
   float shape=length(q*vec2(1.65,1.)-vec2(0.,.30));
   float spark=1.-smoothstep(.02,.74,shape-n*.59);
   float heart=1.-smoothstep(.03,.148,d);
   float bloom=pow(max(0.,1.-d),3.7);
   vec3 tint=mix(hot,core,min(1.,heart+spark*flame));
   gl_FragColor=vec4(tint,clamp((.36+.056*sin(8.*t)+n*.06)*bloom+spark*flame+.15*heart,0.,1.));
   #include <colorspace_fragment>
 }`,Zg=`
 varying vec2 st;
 void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,Jg=`
 uniform vec3 tint;
 uniform sampler2D dust; uniform float clock;
 varying vec2 st;
 void main(){
  vec2 p=st*vec2(2.2,.36);
  float n=texture2D(dust,p+vec2(clock*.013,clock*-.023)).g;
  n*=texture2D(dust,p*vec2(1.5,.87)-vec2(clock*.019,clock*.014)).r;
  gl_FragColor=vec4(tint,n*.60*(1.-smoothstep(.12,1.,st.y)));
  #include <colorspace_fragment>
 }`;function fa(){let i=[],t=[],e=[],n=[],s=new et,r=new et,o=new Kt,a=new le,c=new Oe,l=new et,h=new et(0,1,0),u=new sn;function f(x,M,m,d,S,b,A,I,C){let{position:T,normal:L}=x.attributes,F=x.index,g=jn(M);C?.isVector3?c.setFromUnitVectors(h,C):c.setFromEuler(u.set(...C||[0,0,0])),a.compose(r.set(m,d,S),c,l.set(b,A,I)),o.getNormalMatrix(a);for(let y=0,k=F?F.count:T.count;y<k;y++){let q=F?F.getX(y):y;r.fromBufferAttribute(T,q).applyMatrix4(a),s.fromBufferAttribute(L,q).applyMatrix3(o).normalize(),i.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z),e.push((Nr(s.x)>.72?r.z:r.x)/78,(Nr(s.y)>.72?r.z:r.y)/78);let $=.91+.09*s.y;n.push(g.r*$,g.g*$,g.b*$)}}function p(x,M){if(!i.length)return;let m=new Te;for(let[S,b,A]of[["position",i,3],["normal",t,3],["uv",e,2],["color",n,3]])m.setAttribute(S,new oe(b,A));let d=new pe(m,x);return M.add(d),d}return{part:f,mesh:p}}function Ou(i,t=0,e=!1){let n=Du[t]?Number(t):0,[s,r,o,a,c,l,h]=Du[n],u=n===1,f=n===2||n===4,p=Fu(1932+n),x=new Ve;x.name="Arena "+n,i.add(x);let{dust:M,stone:m}=kg??=Vg(),d={value:0},S=[],b=[],A=Nu[n].map(rt=>new et(rt,1,0)),I=new pe(new Dn(2050,940),new De({uniforms:{arena:{value:n},clock:d,dust:{value:M},base:{value:jn(c)},hot:{value:jn(l)},core:{value:jn(h)},post:{value:A}},vertexShader:Hg,fragmentShader:Gg,toneMapped:!1}));I.rotation.x=-Ci/2,I.position.set(320,0,80),I.receiveShadow=!1,x.add(I);let C=new Xi({vertexColors:!0,map:m,roughness:.71,metalness:f?.45:.21,flatShading:!0}),T=new Mi({vertexColors:!0,toneMapped:!1}),L=fa(),F=fa(),g=L,y=F,k=new fs,q=new Ks,$=new Wo,Z=new Wi(1,1,1,8),W=new Go(1,1,6),st=new bi(1,.17,4,9),O=new Wi(1,1,1,5),j=(rt,ot,At,ct,pt,wt,Et,Ut)=>g.part(k,rt,ot,At,ct,pt,wt,Et,Ut),at=(rt,ot,At,ct,pt,wt,Et)=>g.part(Z,rt,ot,At,ct,pt,wt,pt,Et),vt=(rt,ot,At,ct,pt,wt,Et)=>g.part(W,rt,ot,At,ct,pt,wt,pt,Et),gt=(rt,ot,At,ct,pt,wt,Et=y)=>Et.part(q,rt,ot,At,ct,pt,wt,pt),ft=(rt,ot,At,ct,pt=!1)=>{let wt=new et(At[0]-ot[0],At[1]-ot[1],At[2]-ot[2]),Et=wt.length();g.part(pt?k:O,rt,(ot[0]+At[0])/2,(ot[1]+At[1])/2,(ot[2]+At[2])/2,ct,Et,ct,wt.normalize())};function V(rt,ot,At,ct,pt,wt,Et){at(a,rt,ot,At,4.7,11,[Ci/2,0,0]);let Ut=[0];for(let Ct=1;Ct<=64;Ct++){let mt=pt-ot-4*wt*(1-2*(Ct-.5)/64);Ut.push(Ut[Ct-1]+Math.hypot(ct-rt,mt)/64)}Et=Math.ceil(Ut[64]/10.8);let J=0;for(let Ct=0;Ct<=Et;Ct++){let mt=Ut[64]*Ct/Et,_t=1;for(;_t<64&&Ut[_t]<mt;)_t++;J=(_t-1+(mt-Ut[_t-1])/(Ut[_t]-Ut[_t-1]))/64;let Lt=Math.atan2(pt-ot-4*wt*(1-2*J),ct-rt),Ot=Ct%2?.94:-.44;g.part(st,Ct%2?r:a,rt+(ct-rt)*J,ot+(pt-ot)*J-4*wt*J*(1-J),At,7.3,4.1,5.3,[Ot*Kn(Lt),Ot*Bn(Lt),Lt])}}function xt(rt,ot,At,ct){for(let[pt,wt,Et,Ut]of[[1.38,4,2,s],[1.24,2,5,o],[1.1,8,10,r],[1.15,3,15,a],[1,1,17,s]])at(Ut,rt,ot+Et*ct,At,pt*12*ct,wt*ct)}function K(rt,ot,At){xt(rt,0,ot,2.18*At),at(r,rt,171,ot,19*At,282);for(let ct=0;ct<7;ct++){let pt=ct*Ci/6;at(ct%2?r:o,rt+Kn(pt)*18*At,169,ot+Bn(pt)*18*At,2.15*At,280)}for(let ct of[40,51,140,146,153,220,232])at(ct===146?a:r,rt,ct,ot,(ct===146?26:23)*At,ct===146?6:3);if(u)for(let ct=0;ct<9;ct++)vt(o,rt+(p()-.5)*36*At,133,ot+p()*20,4*At,14+p()*37,[Ci,0,0]);else{for(let ct=-1;ct<2;ct++)gt(ct?r:a,rt+ct*12*At,114,ot+21*At,4*At,ct?17:28,g);gt(l,rt,113,ot+25*At,2.3*At,8)}}function Y(rt,ot,At,ct){for(let pt=0;pt<15;pt++){let wt=(pt+.5)*.083,Et=12*ct+(pt%5===0?4:0),Ut=rt+At*189*ct*(1-Kn(wt)),J=140+189*ct*Bn(wt);j(pt%2?r:s,Ut,J,ot,Et,15.2*ct,23*ct,[0,0,-At*wt]),j(o,Ut+At*10*ct*Kn(wt),J-10*ct*Bn(wt),ot+8*ct,4*ct,15.78*ct,8*ct,[0,0,-At*wt]),j(a,Ut-At*11*ct*Kn(wt),J+11*ct*Bn(wt),ot+4*ct,2*ct,16*ct,8*ct,[0,0,-At*wt])}}function ut(rt,ot,At){for(let ct of[-1,1])j(s,rt+24*ct,145,ot,9,306,12),j(r,rt+23*ct,145,ot+6,3,306,3);for(let ct=0;ct<6;ct++){let pt=ct*52;j(r,rt,pt,ot,60,8,20);for(let wt of[-1,1])ft(wt<0?r:s,[rt+wt*25,pt,ot],[rt-wt*25,pt+52,ot],5,!0);(ct===2||ct===4)&&(y.part(k,l,rt,pt+2,ot+11,31,2,2),S.push([rt,pt+2,ot+13,27]))}for(let ct=0;ct<3;ct++){let pt=rt+At*(35+ct*14),wt=206-ct*72;at(ct===1?r:s,pt,wt/2,ot,7-ct,wt);for(let Et=0;Et<4;Et++)at(a,pt,wt*(.12+.27*Et),ot,8.5-ct,3.8)}ft(s,[rt,231,ot],[rt+At*168,266,ot],11,!0),ft(r,[rt,123,ot],[rt+At*125,260,ot],8,!0)}function z(rt,ot,At,ct){for(let pt=0;pt<8;pt++){let wt=(46+p()*106)*ct,Et=(p()-.5)*.96;vt(pt%3?r:o,rt+41*At*p(),wt*.45,ot+p()*24,4+p()*14,wt,[0,0,Et])}}for(let rt=-6;rt<=6;rt++){let ot=320+rt*78;j(s,ot,3,-231,77.8,8,18),j(r,ot,8,-231,77.6,2.4,22),Nr(rt)>=2&&(j(r,ot,18,-231,23,19,21),j(o,ot,29,-231,29,4,26),f||vt(s,ot,44,-231,8,28)),f&&(j(s,ot,19,-233,3,27,3),j(r,ot,32,-233,79,2,3),j(s,ot,20,-233,79,1,1),n===2&&y.part(k,l,ot,4,-222,57,1,1))}for(let rt of[-1,1]){let ot=320-274*rt;if(f)if(ut(ot,-167,rt),ut(ot-160*rt,-216,rt),n===4){let ct=ot+119*rt;for(let pt of[-1,1])j(s,ct+pt*5,220,-159,1.3,96,2);at(a,ct,174,-157,10,9,[Ci/2,0,0]),at(s,ct,174,-151,5,4,[Ci/2,0,0]),j(r,ct,164,-157,6,20,5);for(let pt=0;pt<7;pt++){let wt=pt*.61;ft(a,[ct+8*rt*Bn(wt),149+8*Kn(wt),-157],[ct+8*rt*Bn(wt+.61),149+8*Kn(wt+.61),-157],Bl(1.2,3.8-.38*pt))}}else V(ot,155,-151,ot+139*rt,231,53,21),V(ot,204,-153,ot+116*rt,260,75,20);else{if(K(ot,-157,1.07),K(ot-149*rt,-198,1.52),K(ot+105*rt,-306,.76),Y(ot,-165,rt,.85),Y(ot-148*rt,-198,rt,.78),V(ot,143,-138,ot+114*rt,245,48,18),n===3){for(let ct=0;ct<6;ct++){let pt=ct/6*zl;gt(ct%2?o:s,ot+rt*44+Bn(pt)*24,102+Kn(pt)*24,-244,8,13,g)}g.part(st,a,ot+rt*44,102,-244,21,21,7),y.part(st,l,ot+rt*44,102,-242,15,15,6),gt(l,ot+rt*44,102,-242,6,16),S.push([ot+rt*44,102,-225,53])}u&&z(ot+30*rt,-207,rt,.8)}let At=320-337*rt;if(xt(At,0,-52,1.8),u)z(At,-54,-rt,1);else{at(r,At,50,-52,13,48);for(let ct of[42,68,72])at(a,At,ct,-52,ct===72?20:16,3);for(let ct=0;ct<7;ct++){let pt=zl*ct/7;vt(s,At+18*Kn(pt),83,-52+18*Bn(pt),3,29)}at(s,At,76,-52,20,6),y.part(Z,l,At,79,-52,15,2,15),S.push([At-6,86,-49,55],[At+5,86,-47,74])}for(let ct=0;ct<39;ct++){let pt=p(),wt=1+11*pt,Et=ot+(p()-.5)*223;g.part($,ct%3?s:r,Et,wt*.2,-121-p()*110,wt*1.6,wt*(.45+p()),wt*.82,[pt,.1,ct])}for(let ct=0;ct<5;ct++){let pt=ot-rt*(62+ct*45);j(s,pt,4,94,44.5,8,32),j(r,pt,9,94,43,3,35),ct%2===1&&(xt(pt,0,95,1.5),vt(s,pt,45,95,12,53))}}for(let rt=0;rt<5;rt++){let ot=Nu[n][rt],At=[1.11,.79,.55,.72,1.08][rt],ct=-99,pt=new Ve;pt.position.set(ot,0,ct),pt.scale.setScalar(At),x.add(pt),at(s,ot,1.8,ct,15*At,3.6),at(r,ot,4,ct,13*At,1.8),g=fa(),y=fa();let wt=33;if(u){for(let[Ct,mt,_t,Lt]of[[-7,35,.48,6],[7,38,-.54,8],[0,56,.09,9]])vt(o,Ct,mt*.53,0,Lt,mt,[0,0,_t]),vt(r,Ct,mt*.35,0,Lt+1,mt*.67,[0,0,_t]),y.part(W,l,Ct-1,mt*.51,3,Lt*.5,mt*.9,4,[0,0,_t]);wt=17}else if(n===2){at(r,0,23,0,10,37);for(let Ct of[7,21,37,42])at(Ct===21?a:s,0,Ct,0,12,3);for(let Ct=-2;Ct<3;Ct++){let mt=Ct*.49;y.part(k,l,10*Bn(mt),14,10*Kn(mt),2.3,9,1.5,[0,mt,0])}for(let Ct of[-1,1])at(a,Ct*14,22,0,2,24),j(s,11*Ct,34,0,10,3.5,4);at(s,0,29,10,5,3,[Ci/2,0,0]),y.part(Z,h,0,29,11.8,3.5,.7,3.5,[Ci/2,0,0]),wt=15}else if(n===4){for(let Ct of[-1,1])j(r,Ct*8,21,0,3,36,3),j(a,Ct*9,8,0,2,7,5);for(let Ct of[11,21,32,36])j(s,0,Ct,0,21,2.8,6);j(r,0,32,0,20,8,6),y.part(k,l,0,32,4,15,3.5,2),j(s,0,26,0,2,40,2),gt(h,0,46,0,2.6,3),wt=46}else{at(r,0,12,0,8,19),at(a,0,15,0,10,2),at(s,0,21,0,12,7),at(a,0,24,0,13,2);for(let Ct of[-1,1])vt(a,13*Ct,31,0,3,33,[0,0,-Ct*.255]),j(r,Ct*9,20,0,4,16,5,[0,0,-Ct*.62]);n===3?(gt(o,0,40,0,10,16,g),gt(l,0,40,5,7,11),gt(h,0,40,10,2,6),wt=40):(y.part(Z,l,0,25,0,9,2,9),gt(h,0,29,0,3.5,5),wt=30)}g.mesh(C,pt),y.mesh(T,pt),g=L,y=F;let Et=(n===0?.85:.57)*At,Ut=[ot,wt*At,ct+13*At,49*At],J={x:ot,k:At,obj:pt,lamp:Ut,idx:S.length,life:1.75+At*.79,wear:0,shock:0,flux:Et};S.push(Ut),b.push(J);for(let Ct=0;Ct<6;Ct++){let mt=2+2*p(),_t=ot+(p()-.5)*37*At,Lt=ct+(p()-.5)*18*At;g.part($,Ct%2?r:s,_t,3,Lt,mt,mt*1.6,mt,[p(),Ct,Ct*.4])}}L.mesh(C,x),F.mesh(T,x);let Q=new Dn(2,2),tt=new Ko;tt.setIndex(Q.index),tt.setAttribute("position",Q.attributes.position);let E=new Zs(new Float32Array(S.flat()),4).setUsage(Cl);tt.setAttribute("lamp",E),tt.instanceCount=S.length;let v=new De({uniforms:{clock:d,hot:{value:jn(l)},core:{value:jn(h)},dust:{value:M},flame:{value:n===0?1:0}},transparent:!0,blending:xi,depthWrite:!1,toneMapped:!1,vertexShader:qg,fragmentShader:Yg}),N=new pe(tt,v);N.frustumCulled=!1,N.renderOrder=2,x.add(N);let w=235,P=new Te,U=new Float32Array(w*3);for(let rt=0;rt<U.length;rt+=3)U[rt]=320+(p()-.5)*1030,U[rt+1]=p(),U[rt+2]=p()*339-248;P.setAttribute("position",new nn(U,3));let B=new ko(P,new De({uniforms:{clock:d,core:{value:jn(u?h:l).lerp(jn(h),.32)},falling:{value:u?1:0}},vertexShader:Wg,fragmentShader:Xg,transparent:!0,blending:xi,depthWrite:!1,toneMapped:!1}));B.frustumCulled=!1,B.renderOrder=3,x.add(B);let H=new pe(new Dn(1220,117),new De({uniforms:{clock:d,dust:{value:M},tint:{value:jn(c).lerp(jn(l),.23)}},vertexShader:Zg,fragmentShader:Jg,depthWrite:!1,transparent:!0,blending:xi,toneMapped:!1}));H.position.set(320,56,-136),H.renderOrder=1,x.add(H);for(let rt of[k,q,st,W,O,Z,Q])rt.dispose();let R=84,_=new zo($,C,R),X=new Float32Array($.attributes.position.count*3).fill(1);$.setAttribute("color",new nn(X,3)),_.instanceMatrix.setUsage(Cl),_.count=0,_.frustumCulled=!1,x.add(_);let ht=[],G=new Ge,it=0;function yt(rt,ot,At,ct){for(let pt=0;pt<ct;pt++){let wt=it;it=(it+1)%R;let Et=ht[wt]||(ht[wt]={}),Ut=(.7+p()*2.9)*(At*.16+.66);Object.assign(Et,{x:rt,y:11+p()*21,z:ot,vx:(p()-.5)*96*At,vy:58+p()*57*At,vz:(p()-.4)*62,angle:p()*zl,spin:14*p()-7,size:Ut,rest:!1,bounced:!1}),_.setColorAt(wt,jn([s,r,a,o][pt%4])),G.position.set(rt,Et.y,ot),G.scale.set(Ut,Ut*.68,Ut*.81),G.updateMatrix(),_.setMatrixAt(wt,G.matrix)}_.count=ht.length,_.instanceColor.needsUpdate=_.instanceMatrix.needsUpdate=!0}function St(rt,ot,At=1){if(!Number.isFinite(rt+ot+At)||At<.73)return!1;let ct=Uu(3,At),pt=null,wt=ct>1.65?189:121;for(let J of b)J.obj.visible&&Nr(rt-J.x)<wt&&(pt=J,wt=Nr(rt-J.x));if(!pt)return!1;let Et=pt;Et.wear+=ct*(ct>=1.85?1.4:1),Et.shock=.23;let Ut=Et.wear>=Et.life;return Ut&&(Et.obj.visible=!1,E.setW(Et.idx,0),A[b.indexOf(Et)].y=0,E.needsUpdate=!0),yt(Et.x,-99,ct,Ut?15:4),Ut}function Rt(rt,ot,At=e){d.value=rt,H.visible=!At,P.setDrawRange(0,At?73:w);let ct=!1;for(let wt=0;wt<b.length;wt++){let Et=b[wt];if(!Et.obj.visible)continue;Et.shock=Bl(0,Et.shock-ot),Et.obj.rotation.z=Bn(Et.shock*61)*Et.shock*.51;let Ut=1+.096*Bn(rt*11+wt)+.068*Kn(wt*2.7+rt*5);A[wt].z=Et.flux*Ut,E.setW(Et.idx,Et.lamp[3]*Ut)}E.needsUpdate=!0;let pt=Uu(.06,Bl(0,ot));for(let wt=0;wt<ht.length;wt++){let Et=ht[wt];Et.rest||(Et.x+=Et.vx*pt,Et.y+=Et.vy*pt,Et.z+=Et.vz*pt,Et.vy-=412*pt,Et.angle+=Et.spin*pt,Et.y<Et.size*.65&&Et.vy<0&&(Et.y=Et.size*.65,Et.vx*=.43,Et.vy*=-.33,Et.vz*=.53,Et.bounced&&(Et.rest=!0),Et.bounced=!0),G.position.set(Et.x,Et.y,Et.z),G.scale.set(Et.size,Et.size*.68,Et.size*.81),G.rotation.set(Et.angle*.3,Et.angle,Et.angle*.85),G.updateMatrix(),_.setMatrixAt(wt,G.matrix),ct=!0)}ct&&(_.instanceMatrix.needsUpdate=!0)}function zt(){x.removeFromParent();let rt=new Set;x.traverse(ot=>{ot.geometry&&ot.geometry.dispose(),ot.material&&rt.add(ot.material),ot.isInstancedMesh&&ot.dispose()});for(let ot of rt)ot.dispose();x.clear()}return Rt(0,0,e),{update:Rt,hit:St,dispose:zt,root:x}}function Bu(i){let t=i.getContext("2d",{alpha:!0}),e=new le,n=new le,s=new Kt,r,o,a,c,l,h=new Float32Array(4096);function u(p,x,M){let m=h[p],d=h[p+1],S=h[x],b=h[x+1],A=h[M],I=h[M+1],C=Math.max(Math.ceil(Math.min(m,S,A)),0),T=Math.min(Math.max(m,S,A)|0,r-1),L=Math.max(Math.ceil(Math.min(d,b,I)),0),F=Math.min(Math.max(d,b,I)|0,o-1);if(T<C||F<L)return;let g=S-m,y=b-d,k=A-m,q=I-d,$=g*q-y*k;if($<.012&&$>-.012)return;let Z=1/$,W=q*Z,st=-k*Z,O=-y*Z,j=g*Z,at=h[p+2],vt=h[x+2]-at,gt=h[M+2]-at,ft=h[p+3],V=h[x+3]-ft,xt=h[M+3]-ft,K=h[p+4],Y=h[x+4]-K,ut=h[M+4]-K,z=h[p+5],Q=h[x+5]-z,tt=h[M+5]-z,E=(C-m)*W+(L-d)*st,v=(C-m)*O+(L-d)*j;for(let N=L;N<=F;N++,E+=st,v+=j){let w=E,P=v,U=N*r+C;for(let B=C;B<=T;B++,w+=W,P+=O,U++){if(w<-1e-5||P<-1e-5||w+P>1.00001)continue;let H=at+vt*w+gt*P;H<=c[U]||(c[U]=H,l[U]=4278190080|z+Q*w+tt*P<<16|K+Y*w+ut*P<<8|(ft+V*w+xt*P|0))}}}function f(p,x){let M=p.geometry,m=M.index.array,d=M.attributes,S=d.position.array,b=d.normal.array,A=d.color.array,I=d.glow.array,C=d.shine.array;h.length<S.length*2&&(h=new Float32Array(S.length*2));let T=p.material.uniforms,L=T.glint.value*.9,F=T.cold.value*.45,g=T.hot.value,y=T.rage.value,k=T.rim.value,q=n.multiplyMatrices(x.matrixWorldInverse,p.matrixWorld),$=e.multiplyMatrices(x.projectionMatrix,q).elements,Z=s.getNormalMatrix(q).elements;for(let W=0,st=0,O=0;W<S.length;W+=3,st+=6,O+=2){let j=S[W],at=S[W+1],vt=S[W+2],gt=1/($[3]*j+$[7]*at+$[11]*vt+$[15]);h[st]=r*.5*(1+gt*($[0]*j+$[4]*at+$[8]*vt+$[12]))-.5,h[st+1]=o*.5*(1-gt*($[1]*j+$[5]*at+$[9]*vt+$[13]))-.5,h[st+2]=gt;let ft=b[W],V=b[W+1],xt=b[W+2],K=Z[0]*ft+Z[3]*V+Z[6]*xt,Y=Z[1]*ft+Z[4]*V+Z[7]*xt,ut=Z[2]*ft+Z[5]*V+Z[8]*xt,z=1/(Math.sqrt(K*K+Y*Y+ut*ut)||1);K*=z,Y*=z,ut*=z;let Q=C[O],tt=C[O+1],E=Y*.5+.5,v=Math.max(0,.42*K+.74*Y+.51*ut),N=.14+E*.56+1.43*v+.35*Math.max(0,-K*.75+ut*.54),w=Math.max(0,.234*K+.425*Y+.873*ut),P=w*w;P*=P,P*=P,P*=P,P*=P;let U=(.12+Q)*P*(1.46-tt),B=1-Math.abs(ut),H=B*B*B,R=Math.max(0,K*.8+Y*.28-ut*.48)*(.12+Q*.41+H*.68),_=H*(.14+Q*.44)*(.4+.6*E),X=L+U;h[st+3]=Math.min(255,255*Math.sqrt(A[W]*N+X+I[W]*2+R*k.r+(g*.7+y*.41)*H+.55*_+F*.3)),h[st+4]=Math.min(255,255*Math.sqrt(A[W+1]*N+X+I[W+1]*2+R*k.g+.77*_+F*.68)),h[st+5]=Math.min(255,255*Math.sqrt(A[W+2]*(N+E*.27)+X+I[W+2]*2+R*k.b+_+F))}for(let W=0;W<m.length;W+=3)u(m[W]*6,m[W+1]*6,m[W+2]*6)}return function(x,M){(r!==i.width||o!==i.height)&&(r=i.width,o=i.height,a=t.createImageData(r,o),c=new Float32Array(r*o),l=new Uint32Array(a.data.buffer)),l.fill(0),c.fill(0);for(let m of x)m.obj.visible&&(m.obj.updateMatrixWorld(!0),m.obj.traverseVisible(d=>{d.isMesh&&d.geometry.attributes.shine&&f(d,M)}));t.putImageData(a,0,0)}}var{PI:Vu,sin:In,cos:Ji,abs:_s,max:Fr,min:$g}=Math,kl=2*Vu,zu=[16724548,12801023,2943999,16742449,9568069,16732958,7593471,11569919,16757801,16764773,16724599,2621397],se=(i=0,t=0,e=0)=>new et(i,t,e),Or=i=>Fr(0,$g(1,i)),lr=i=>{let t=In(i*314.78+42.56)*11729;return t-Math.floor(t)},ln=(i,t,e)=>{let n=Or((e-i)/(t-i));return n*n*(3-2*n)},Kg=[["rib",-30,21,32,-.4,.15,134],["skull",-24,149,20,-.61,-.3,100],["clavicle",-45,61,17,-.44,-.12,117],["rib",29,-5,34,.48,.56,145],["sternum",-3,13,39,.2,.04,122],["spine",0,-44,-27,-.28,.6,154],["clavicle",43,62,18,.5,.12,126],["jaw",-12,112,29,-.44,.78,105],["rib",40,19,29,.54,-.38,154],["shoulder",-78,48,-3,-.48,-.4,138],["neck",0,91,-8,-.52,.04,109],["sternum",1,-5,38,.22,.33,153]],jg=`
 varying vec3 p;
 varying vec3 normalView;
 varying vec3 ray;
 void main(){
   vec4 positionView=modelViewMatrix*vec4(position,1.);
   p=(modelMatrix*vec4(position,1.)).xyz;
   normalView=normalMatrix*normal;
   ray=-positionView.xyz;
   gl_Position=projectionMatrix*positionView;
 }`,ku=`
 uniform vec3 tint;
 uniform vec3 center;
 uniform float pulse;
 uniform float sweep;
 uniform float power;
 uniform float mode;
 varying vec3 p;
 varying vec3 normalView;
 varying vec3 ray;
 void main(){
  vec3 n=normalize(normalView),look=normalize(ray);
  float edge=pow(1.-min(1.,abs(dot(n,look))),2.1);
  float lambert=max(0.,dot(n,normalize(vec3(-.25,.78,.62))));
  float shine=pow(max(0.,dot(n,normalize(look+vec3(-.33,.79,.43)))),16.);
  float nearStrike=exp(-length(p-center)*.029);
  float line=exp(-abs(p.y-sweep)*.17);
  float farZ=smoothstep(-47.,32.,p.z);
  float grain=fract(sin(dot(mod(floor(p*1.52),71.),vec3(12.81,31.12,23.531)))*47512.);
  vec3 icy=vec3(.017,.167,.41);
  vec3 hot=vec3(.44,.9,1.);
  vec3 rgb=icy*(.28+1.01*lambert+grain*.21)+(edge*1.34+lambert*lambert*.34+shine*.62)*hot;
  rgb*=.35+.59*farZ+.16*nearStrike;
  rgb+=vec3(.22,.7,1.)*line*.34;
  float opacity=1.;
  if(mode>3.5){ // gold, obsidian or painted metal on the striking hand
    rgb=vec3(.009,.013,.028)+(edge*.8+lambert*.12)*tint+vec3(.42,.55,.72)*shine;
  } else if(mode>2.5){ // cavities
    rgb=vec3(.001,.003,.012)+icy*edge*.28;
  } else if(mode>1.5){ // light tracing the attacker's weapon and fracture lines
    rgb=tint*(1.9+shine)+vec3(.7,.78,.85)*edge;
  } else if(mode>.5){ // translucent soft-tissue envelope
    opacity=power*(edge*.84+.035+line*.11);
    rgb=vec3(.015,.185,.56)+edge*vec3(.24,.76,.98);
  }
  rgb+=tint*nearStrike*pulse*(.35+edge+lambert*.64);
  rgb=rgb*(1.+rgb*.135)/(1.+rgb*.64);
  gl_FragColor=vec4(rgb,opacity);
  #include <colorspace_fragment>
 }`,Qg=`varying vec2 q;
 void main(){
   q=position.xy;gl_Position=vec4(q,.9999,1.);
 }`,t2=`varying vec2 q;
 uniform vec3 tint;uniform float pulse;uniform float aspect;uniform float phase;
 void main(){
   vec2 xy=q*vec2(aspect,1.);
   float d=length(xy),a=atan(xy.y,xy.x);
   float rays=sin(a*14.+phase)*.07+cos(a*37.-phase*4.)*.044+sin(a*91.+phase*2.)*.036;
   float haze=max(.0,1.08-d*.65+rays*d*.56);
   vec3 col=vec3(.0013,.003,.011)+vec3(.002,.047,.145)*haze*haze;
   col+=tint*(.48*pulse+.028)*haze*haze;
   col*=.94+.06*cos(gl_FragCoord.y*2.);
   gl_FragColor=vec4(col,1.);
   #include <colorspace_fragment>
 }`;function hr(i,t=16){let e=[],n=[];for(let r=0;r<i.length;r++){let[o,a,c,l=0,h=0]=i[r];for(let u=0;u<t;u++){let f=kl*u/t,p=r*t+u,x=r*t+(u+1)%t;e.push(h+a*In(f),o,l+c*Ji(f)),r&&n.push(p-t,x-t,p,p,x-t,x)}}let s=new Te;return s.setAttribute("position",new oe(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function Pe(i,t,e=se()){let n=[],s=[],r=[];function o(u,f=se(),p=se(1,1,1),x=null){u.scale(p.x,p.y,p.z),x&&u.applyQuaternion(x),u.translate(f.x-e.x,f.y-e.y,f.z-e.z);let M=n.length/3,m=u.attributes;if(n.push(...m.position.array),s.push(...m.normal.array),u.index)for(let d of u.index.array)r.push(d+M);else for(let d=0;d<m.position.count;d++)r.push(M+d);u.dispose()}function a(u,f,p,x,M,m,d=0,S=12){o(new js(1,S,Math.max(5,S>>1)),se(u,f,p),se(x,M,m),d?new Oe().setFromAxisAngle(se(0,0,1),d):null)}function c(u,f,p=10,x=7){o(new Yo(new Js(u.map(M=>Array.isArray(M)?se(...M):M)),p,f,x))}function l(u,f,p,x=p,M=8){let m=se(...u),d=se(...f),S=d.clone().sub(m),b=new Oe().setFromUnitVectors(se(0,1),S.clone().normalize());o(new Wi(x,p,S.length(),M),m.lerp(d,.5),se(1,1,1),b)}function h(){let u=new pe(new Te,t);return u.geometry.setAttribute("position",new oe(n,3)),u.geometry.setAttribute("normal",new oe(s,3)),u.geometry.setIndex(r),u.position.copy(e),i.add(u),u}return{add:o,oval:a,tube:c,segment:l,done:h}}function oi(i,t=0,e=0,n=0){let s=new Ve;return s.position.set(t,e,n),i.add(s),s}function Hu(){let i=new Ys,t=new Ke(36,1,.6,1500),e=oi(i),n=oi(e),s={tint:{value:new Zt},center:{value:se()},pulse:{value:0},sweep:{value:0},power:{value:1},aspect:{value:1},phase:{value:0}},r=(w,P=s.tint)=>new De({uniforms:{...s,tint:P,mode:{value:w}},vertexShader:jg,fragmentShader:ku,transparent:w===1,depthWrite:w!==1,blending:w===1?xi:Bi}),o=r(0),a=r(1),c=r(2),l=r(3),h=r(4),u=r(2,{value:new Zt}),f=new pe(new Dn(2,2),new De({uniforms:s,vertexShader:Qg,fragmentShader:t2,depthWrite:!1,depthTest:!1}));f.frustumCulled=!1,f.renderOrder=-10,i.add(f);let p=oi(n,0,137),x=Pe(p,o),M=Pe(p,l),m=Pe(p,u),d=oi(p,0,-8),S=Pe(d,o),b=Pe(p,o);x.add(hr([[-11,1,2,-7],[-8,21,22,-7],[-2,27,25,-5],[6,30,27,-4],[14,32,31,-1],[22,31,31,-1],[31,27,27,-2],[38,20,20,-3],[43,11,11,-4],[45,.1,.1,-4]],26)),x.oval(0,-8,18,16,11,13,0,18),x.oval(0,-9,-10,13,11,15,0,16),x.oval(0,-17,-9,10,7,10),S.oval(0,-20,28,8,5.25,4.35),x.oval(0,2,27,4,10,5);for(let w of[-1,1]){let P=U=>U*w;x.tube([[P(1),11,29],[P(9),15,30],[P(19),15,26],[P(25),12,20],[P(27),4,16]],3.35),x.tube([[P(4),5,29],[P(8),-2,28],[P(18),-4,24],[P(25),1,20],[P(26),8,18]],2.1),x.tube([[P(13),-13,19],[P(21),-3,21],[P(27),1,15],[P(29),2,3],[P(27),-3,-5]],3.5),x.tube([[P(8),-16,26],[P(12),-8,25],[P(15),-5,25],[P(21),-3,20]],2.1),M.oval(P(14),6,24,10.6,8.5,6,P(.13),18),M.oval(P(2.4),-6,31,2.4,6,2.4,P(.29)),m.oval(P(14),5.7,30,5.1,1.07,1.12,P(.26)),b.tube([[P(23),19,0],[P(34),26,-2],[P(39),37,-9]],5.2),b.segment([P(39),36,-9],[P(37),54,-14],5.5,0),S.tube([[P(24),5,-2],[P(22),-7,1],[P(19),-15,11],[P(10),-20,25],[0,-21,29]],4.15,13,9),S.oval(P(22),-6,3,4,8,7,P(-.17)),S.oval(P(24),5,-2,4,3.8,5),S.tube([[P(20),-4,9],[P(18),-11,12],[P(13),-15,18],[P(7),-17,25],[0,-17,27]],3.8),S.tube([[P(20),4,7],[P(22),-6,5],[P(18),-12,9],[P(10),-16,21]],2.8),x.oval(P(25),-3,-3,5,6,6),S.tube([[P(12),-14,22],[P(6),-15,26],[0,-15,27]],3.2);for(let U=0;U<7;U++){let B=(U+.5)*.212,H=P(In(B)*15.2),R=18+12.3*Ji(B);x.oval(H,-15.5,R,1.63,U===2?4.7:3.85,2.15),S.oval(H*.94,-13.6,R-.86,1.52,3.8,2.25)}}x.done(),M.done(),m.done(),S.done();let A=b.done(),I=Pe(p,a);I.add(hr([[-34,.1,.1,18],[-30,14,10,20],[-23,23,23,8],[-1,33,33,1],[8,35,34],[26,33,34,-2],[39,25,24,-4],[47,11,11,-4],[48,.1,.1,-4]],20)),I.done();let C=Pe(n,a);C.add(hr([[-153,52,36,-1],[-109,60,37,0],[-60,53,39,0],[-22,62,43,0],[18,72,48,-1],[45,86,47,-2],[60,84,38,-5],[70,55,30,-5],[79,25,24,-5],[86,19,20,-5],[89,13,13,-5]],28)),C.done();let T=[],L=[],F=[],g=[],y=Pe(n,a,se(0,77,-6));y.add(hr([[75,19,21,-4],[91,22,23,-7],[112,23,22,-5],[124,23,24,-3],[132,13,14,-3]],18));let k=y.done();k.material=r(1),k.material.fragmentShader=ku.replace("rgb=vec3(.015,.185,.56)","opacity*=smoothstep(74.,94.,p.y);rgb=vec3(.015,.185,.56)");let q=Pe(n,o);q.tube([[0,-99,-24],[0,-79,-31],[0,-22,-18],[0,42,-25],[0,61,-23]],3.8,18,8),q.done();for(let w=0;w<26;w++){let P=114-w*8.6,U=-27+18*ln(50,103,P)+9*In((P+64)*.035)*ln(40,-33,P),B=.68+.45*ln(104,-35,P),H=Pe(n,o,se(0,P,U));H.oval(0,P-3.8,U,6.6*B,2.1,5.3*B,0,8),H.add(hr([[-3,7,5],[-2,9,7],[1.7,9,7],[3.6,8,7]],9),se(0,P,U),se(B,1,B));for(let R of[-1,1])H.segment([R*4*B,P,U-3],[R*15*B,P+2,U-9],3,1.55,5),H.oval(R*6*B,P+2,U-7,2.8,2.4,3.4,0,7);H.segment([0,P,U-4],[0,P-3,U-16],3.7,1,6),T.push({m:H.done(),y:P,z:U})}let $=Pe(n,o);for(let w of[-1,1])$.oval(w*28,-100,-13,28,21,7,w*.48),$.tube([[w*41,-111,-8],[w*30,-122,5],[w*18,-133,19],[0,-131,20]],5.4),$.tube([[w*21,-91,-20],[w*10,-101,-19],[w*9,-119,-4],[w*24,-124,12]],6.8),$.oval(w*37,-124,0,10,11,10),$.segment([w*37,-124,0],[w*52,-137,0],7,7.8),$.segment([w*52,-137,0],[w*47,-239,9],7.8,5.9);$.done();let Z=Pe(n,o,se(0,15,37));Z.add(hr([[-14,.4,.5,39],[-6,4,2.6,40],[9,6.6,3.2,40],[31,5.4,2.9,39],[45,10,3.6,38],[54,10,3,36],[56,.1,.1,36]],12));for(let w=0;w<6;w++)Z.oval(0,43-w*8.4,41,5.5,.87,1.05);let W=Z.done();for(let w of[-1,1]){for(let R=0;R<12;R++){let _=55-R*8.6,X=28+33*In(.65+R*.2)+R*.66,ht=R<7?6:10+(R-7)*8,G=R<7?13:8+(R-7)*4,it=38-4*_s(5-R)*.46,yt=R>9?25:38,St=new Js([se(w*6,_,-30),se(w*X*.66,_+4,-38),se(w*X*.95,_,-23),se(w*X,_-8,-2),se(w*X*.82,_-16,22),se(w*(X*.42+ht*.36),_-17,it),se(w*ht,_-G,yt)]),Rt=.73,zt=St.getPoint(Rt),rt=2.57-R*.042;for(let ot=0;ot<2;ot++){let At=ot?zt:St.getPoint(0),ct=ot?St.getPoint(1):zt,pt=ot?ct:At,wt=Pe(n,o,pt),Et=Array.from({length:7},(Ct,mt)=>St.getPoint(ot?Rt+(1-Rt)*mt/6:Rt*mt/6));wt.tube(Et,rt,ot?7:15,8);let Ut=St.getTangent(Rt).multiplyScalar(ot?-1:1),J=zt.clone().addScaledVector(Ut,3.35);J.y+=ot?1.2:-1.2,wt.segment(zt.toArray(),J.toArray(),rt,.24,7),ot&&R>=7&&R<=9&&wt.tube([ct,se(w*(ht-2),_-G+6,38),se(w*(ht-8),_-G+13,38)],1.86,5,7),L.push({mesh:wt.done(),pivot:pt,mid:zt,s:w,k:ot,j:R})}}let P=oi(n,w*80,48,-3),U=Pe(P,o),B=Pe(P,a);U.oval(0,0,0,11.4,12.5,11.7,0,16),U.tube([[0,1,-1],[w*7,-31,-2],[w*15,-68,-5],[w*19,-92,2]],5.2,10,9),U.oval(w*19,-91,1,8.8,7.2,8),U.tube([[w*15,-95,2],[w*23,-124,13],[w*28,-163,24]],3.1),U.tube([[w*24,-94,3],[w*34,-125,16],[w*36,-161,25]],2.55),U.oval(w*32,-165,25,7,5,7);for(let R=0;R<5;R++){let _=24+R*4;U.tube([[w*(27+R*2.7),-166,25],[w*_,-181,30],[w*_,-192+R,32],[w*(_-3),-198+R,38]],1.45,6,5)}U.done(),F.push({arm:P,s:w}),B.oval(0,0,0,24,24,24),B.oval(w*10,-42,-3,19,54,18,w*.22),B.oval(w*25,-122,13,15,45,20,w*.14),B.done();let H=Pe(n,o);H.tube([[w*16,51,-37],[w*39,54,-38],[w*66,50,-23],[w*48,19,-31],[w*35,12,-38]],3.05),H.tube([[w*22,39,-40],[w*50,49,-35],[w*72,55,-16]],3.2),H.done();for(let R=0;R<2;R++){let _=se(w*5,51,36),X=se(w*43,62,17),ht=se(w*76,62,-4),G=Pe(n,o,R?ht:_);G.tube(R?[X,se(w*58,65,6),ht]:[_,se(w*17,57,38),se(w*28,59,32),X],3.15),G.oval(X.x,X.y,X.z,3,3,3),R&&G.oval(ht.x,ht.y,ht.z,6,5.5,6),g.push({s:w,i:R,mesh:G.done()})}}let st=oi(e),O=oi(st),j=Pe(O,h),at=Pe(O,o),vt=Pe(O,c),gt=Pe(O,a);for(let w of[-1,1])at.tube([[-183,14*w,-4],[-126,11*w,0],[-60,7*w,1]],4);j.segment([-150,0,0],[-60,0,0],23,13,9),j.segment([-61,0,0],[-48,0,0],18,19,10);for(let w=0;w<3;w++){let P=-68-w*13;vt.segment([P,0,0],[P-3,0,0],15+w*1.6,15.4+w*1.6,9)}for(let w of[-1,1])vt.tube([[-165,18*w,10],[-130,14*w,15],[-85,10*w,11],[-66,7*w,12]],1.15);at.oval(-45,0,0,13,15,7),gt.oval(-29,0,0,28,21,17);for(let w=0;w<4;w++){let P=w*9.2-13.8,U=-5-_s(w-1)*1.8;at.tube([[-48,P*.5,0],[-34,P*.82,3],[U-3,P,5],[U-3,P,-4],[U-11,P,-8]],3.65,11,8),j.oval(U,P,4,6,5.6,8),j.segment([-36,P*.77,8],[U-1,P,11],4.7,4.9,6),vt.tube([[-36,P*.73,12],[U-3,P,15],[U+2,P,10]],.98,5,5)}at.tube([[-44,-8,3],[-30,-17,9],[-18,-20,7],[-13,-17,-1]],4.7),j.oval(-26,-18,8,14,6,5,.13),j.done(),at.done(),vt.done(),gt.done();let ft=[];for(let w=0;w<12;w++){let P=oi(st),U=Pe(P,h),B=Pe(P,c),H=0,R=(_,X,ht=4,G=6)=>{let it=-7-_s(_)*.12;U.segment([it-9,_,G],[it,_,G],ht*1.5,ht*1.22,5),B.segment([it,_,G],[X,_*.85,G],ht,.08,5)};switch(w){case 0:for(let _ of[-14,-5,5,14])R(_,7,3,7);for(let _ of[-1,1])U.segment([-48,_*16,9],[-18,_*18,9],7,5,4),B.segment([-44,_*18,13],[-23,_*20,13],2,2,4);H=6;break;case 1:for(let _ of[-1,1]){U.tube([[-41,_*17,2],[-8,_*27,1],[9,_*22,2],[16,_*13,1]],5.8),B.tube([[-36,_*22,6],[-8,_*31,5],[11,_*24,5],[18,_*16,5]],1.4),B.segment([16,_*15,1],[18,_*5,1],5,0);for(let X=0;X<3;X++)B.segment([-8+X*7,_*22,2],[-5+X*7,_*13,2],2.7,.1)}H=16;break;case 2:for(let _ of[-1,1])U.segment([-43,13*_,12],[17,10*_,6],7,4,6),B.tube([[-43,13*_,19],[15,11*_,10],[25,8*_,3]],1.9,4),B.tube([[1,_*9,13],[13,_*4,12],[8,-_*4,8],[23,-_*7,4]],1.35,7,5);H=22;break;case 3:U.segment([5,-30,4],[5,30,4],11,12,4),B.segment([15,-30,4],[15,30,4],2,2,4);for(let _=-2;_<=2;_++)R(_*12,18,4,8);H=17;break;case 4:for(let _ of[-14,-7,0,7,14])R(_,27-_s(_)*.48,1.8);for(let _ of[-9,9])B.oval(-29,_,13,11,4.5,4);H=25;break;case 5:U.oval(-16,0,1,25,24,17,0,8);for(let _=0;_<7;_++){let X=_*7-20;B.tube([[-82,X*.8,13],[-48,X+4,16],[-26,X-3,17],[-12,X,17],[5,X*.7,6]],1.8,11,5)}H=7;break;case 6:for(let _=-3;_<=3;_++)R(7*_,31-_s(_)*5,4,2+lr(_)*8);H=30;break;case 7:for(let _=-1;_<=1;_++)U.segment([-27,_*10,3],[13,_*18,1],8,5,3),B.segment([13,_*18,1],[30,_*15,1],4,0,3);H=26;break;case 8:for(let _=-1;_<=1;_++){let X=_*12;U.tube([[-24,X,14],[6,X,17],[15,X,12]],4),B.segment([12,X,14],[25,X-3,-4],4.5,0,5)}H=23;break;case 9:U.segment([-22,0,0],[7,0,0],31,27,8),B.segment([7,0,0],[10,0,0],26,25,8),U.segment([10,0,0],[13,0,0],23,20,8);for(let _ of[-17,17])B.segment([-19,_,21],[4,_,18],1.9,1.9,5);H=12;break;case 10:for(let _=0;_<6;_++){let X=_*7-18;U.segment([-24,X,9],[7,X,9],4,1.8),B.tube([[-88,X,24],[-20,X,14],[1,X*1.4,8],[24,-X*.64,2]],.94,12,5)}H=22;break;case 11:for(let _=-2;_<=2;_++){let X=_*10,ht=[[-76,X*.5,7],[-39,X*1.36,9],[-9,X*1.32,14],[17,X*.73,6],[23,X*.9,2]];U.tube(ht,4.8),B.tube(ht.map(([G,it,yt])=>[G,it,yt+4.4]),1.2)}H=24}U.done(),B.done(),ft.push({shape:P,reach:H})}let V=oi(n),xt=Pe(V,l),K=Pe(V,c);for(let w=0;w<5;w++){let P=kl*w/5+.46,U=[];for(let B=0;B<7;B++){let H=3*B,R=(lr(w*28+B)-.5)*H*.39;U.push([Ji(P)*H-In(P)*R,In(P)*H+Ji(P)*R,-H*.13])}xt.tube(U,.97,9,5),K.tube(U.map(([B,H,R])=>[B,H,R+.77]),.43,9,5)}xt.done(),K.done();let Y=[],ut=new qo(1),z=new Ks(1),Q=new Mi({color:13306160});for(let w=0;w<39;w++){let P=w%4===0,U=new pe(P||w%3===0?z:ut,P?Q:w%3===0?c:o);n.add(U);let B=kl*lr(w),H=31+85*lr(w+30);Y.push({o:U,i:w,drop:P,dir:se(Ji(B)*H,In(B)*H,11+55*lr(w+17)),scale:.38+lr(w+160)*2})}let tt=oi(e),E=new pe(new bi(1,.007,4,64),new Mi({color:16777215,transparent:!0,opacity:.5,blending:xi,depthWrite:!1}));tt.add(E);function v(w,P,U=!1,B=!0){let{hero:H,rival:R,sign:_}=P,X=Or(P.position),ht=!!P.fatal,[G,it,yt,St,Rt,zt,rt]=Kg[H],ot=G==="skull",At=G==="jaw",ct=G==="neck",pt=G==="spine",wt=!U,Et=Or((X-.38)/.62),Ut=wt?Math.exp(-Et*8)*In(21*Et):0,J=ln(.49,.54,X)*(1-ln(.54,.77,X)),Ct=ln(.38,.435,X)*(1-ln(.435,.59,X)),mt=ln(.38,.46,X)*(wt?ht?1.26:1:.62),_t=mt*(1-.38*ln(.65,.95,X))+.3*Ut,Lt=s.tint.value.setHex(zu[H]);ht&&Lt.lerp(new Zt(16728105),.43),u.uniforms.tint.value.setHex(zu[R]);let Ot=s.center.value.set(it,yt,St);s.pulse.value=(wt?1:.4)*(Ct*1.35+J*.54),s.sweep.value=U?310:191-302*X,s.power.value=.7-.36*Ct,s.phase.value=U?0:X;let nt=s.aspect.value=w.domElement.width/Fr(1,w.domElement.height);e.scale.x=_,n.position.set(_t*4,1.5*Ut,-_t*5),n.rotation.set(-.043*_t,.05*_t,-.035*_t),p.position.set((ot?17:ct?13:7)*_t+3*Ut,137+(At?11:2)*_t,-5*_t),p.rotation.set((At?-.36:-.1)*_t,(ot?.48:.14)*_t,-.045-(ct?.32:ot?.26:.03)*_t),d.position.y=-8-(At?4.8:1.75)*_t,d.rotation.x=(At?.39:.18)*_t,k.rotation.z=-p.position.x*.021,k.scale.y=1+.016*(p.position.y-137),A.visible=[1,5,6,9,11].includes(R);for(let{m:Qt,y:he,z:we}of T){let de=ln(62,107,he),un=Fr(0,1-_s(he-yt)/31),gn=Ut*In(Et*12-he*.084)*2.1,ze=pt||ct?un*un*_t:0;Qt.position.set(de*p.position.x+gn+ze*14,he+de*(p.position.y-137),we-9*ze),Qt.rotation.z=de*p.rotation.z+ze*.61}for(let{arm:Qt,s:he}of F){let we=it*he>0&&(G==="shoulder"||G==="clavicle")?1:0;Qt.position.set(80*he+_t*we*8,48-_t*we*12,-3-_t*we*19),Qt.rotation.z=_t*we*he*.21,Qt.rotation.x=_t*(.12+.32*we)}for(let{s:Qt,i:he,mesh:we}of g){let de=it*Qt>0&&(G==="clavicle"||G==="shoulder")?mt+.31*Ut:0;we.rotation.z=Qt*de*(he?.33:.1),we.rotation.y=Qt*de*(he?-.34:.16)}for(let{mesh:Qt,mid:he,pivot:we,s:de,k:un,j:gn}of L){let lt=(G==="sternum"||G==="rib"&&it*de>0?Or(1-_s(yt-he.y)/(H===11?32:22)):0)*(mt+.35*Ut);Qt.position.copy(we),Qt.position.x+=de*(un?-2.4:2.4)*lt,Qt.rotation.z=lt*de*(gn%2?1:-1)*(un?.4:.14),Qt.rotation.y=de*lt*(un?.8:-.17),Qt.position.z-=lt*(un?9:2)}let Tt=G==="sternum"?_t:0;if(W.position.z=37-Tt*14,W.rotation.z=.24*Tt,V.visible=mt>0,V.position.set(it,yt,St+6-7*_t),ot&&V.position.set(it,yt-137,St).applyQuaternion(p.quaternion).add(p.position),At&&(V.position.set(-11,-17,27).applyQuaternion(d.quaternion).add(d.position),V.position.applyQuaternion(p.quaternion).add(p.position)),G==="shoulder"&&(V.position.copy(F[0].arm.position),V.position.z+=11),G==="clavicle"){let Qt=g[it>0?2:0].mesh;V.position.set(it,yt,St).sub(Qt.position).applyQuaternion(Qt.quaternion).add(Qt.position),V.position.z+=3}if(ct||pt){let Qt=T[ct?3:18].m;V.position.copy(Qt.position),V.position.z+=6}V.rotation.z=Rt+.08*Ut,V.rotation.y=ot?p.rotation.y-.8:Rt;let Pt=G==="clavicle"||G==="shoulder"||ct||pt?.47:At?.56:ot?.86:1;V.scale.setScalar(Fr(.001,mt*Pt));let Ft=(G==="sternum"||G==="rib"?se(it,yt,St):V.position.clone()).applyQuaternion(n.quaternion).add(n.position);Ot.copy(Ft),Ot.x*=_;let Xt=ln(.115,.385,X)**1.55,ne=ln(.47,.78,X);if(st.visible=X>.035&&ne<1,st.visible){let Qt=(U?76:190)*(1-Xt+ne),he=.18*(1-Xt)+.43+.4*ne;st.rotation.set(.15*In(H)-.41*ne,he,zt-.22*(1-Xt)+.19*ne,"ZYX");let we=se(1,0,0).applyQuaternion(st.quaternion);st.position.copy(Ft).addScaledVector(we,_t*5-Qt),O.position.x=-ft[H].reach;for(let de=0;de<ft.length;de++)ft[de].shape.visible=de===H,ft[de].shape.position.x=O.position.x}tt.position.copy(Ft),tt.position.z+=6,E.visible=wt&&Et>0&&Et<.52,E.scale.setScalar(12+Et*195),E.material.color.copy(Lt),E.material.opacity=(1-ln(0,.52,Et))*.43;for(let{o:Qt,i:he,drop:we,scale:de,dir:un}of Y){let gn=Or((Et-he%3*.035-(he%2?.195:0))*1.18);if(Qt.visible=gn>0&&gn<1&&(!we||B)&&(wt||he<8),!Qt.visible)continue;let ze=gn*(wt?1:.3),D=de*(1-ln(.58,1,gn));Qt.position.copy(V.position).addScaledVector(un,ze),Qt.position.x+=ze*17,Qt.position.y-=ze*ze*56,Qt.scale.set(D*(we?.43:1.55),D*(we?2.1:1),D*.58),Qt.rotation.set(he+ze*9,ze*6,he*1.3+ze*5)}let _e=wt?ln(.012,.34,X)*(1-.52*ln(.705,1,X)):1,fe=(U?rt*1.28:416+(rt-416)*_e-Ut*12-J*7)*(ht?.95:1)/(2*Math.tan(Vu/10))*Fr(1,.81/nt),re=se(0,20,0).lerp(Ot,.97*_e);wt&&(re.x+=Ut*2.8*_);let Se=_*(Rt*_e+(wt?-.31+.61*X:0)),Be=wt?.14-.21*X:.02;t.position.copy(re).addScaledVector(se(In(Se)*Ji(Be),In(Be),Ji(Se)*Ji(Be)),fe),t.aspect=nt,t.far=fe+1200,t.updateProjectionMatrix(),t.lookAt(re),t.rotateZ(_*(wt?Rt*.096+.057*Ut+.04*(X-.5):0)),w.render(i,t)}function N(){let w=new Set;i.traverse(P=>{P.isMesh&&(w.add(P.geometry),w.add(P.material))}),w.forEach(P=>P.dispose()),i.clear()}return{draw:v,dispose:N}}var{sin:hn,cos:ji,min:vs,max:ai,PI:zn,abs:e2,floor:Gl}=Math,Sn=i=>ai(0,vs(i,1)),Br=(i,t,e)=>i+(t-i)*e,ye=(i,t,e)=>{let n=Sn((i-t)/(e-t));return n*n*(3-2*n)},Ne=(i,t,e,n,s)=>ye(i,t,e)*(1-ye(i,n,s)),be=(i,t)=>{let e=hn(77.587*i+5.312*t)*38148.53;return e-Gl(e)},mn=(i=0,t=0,e=0)=>new et(i,t,e),n2=["#ffc07c","#8fdfff","#ff6616","#42eacc","#ffdf8c"],i2={A:["special neck slash","uppercut jaw lift","special heart drive","punch jaw crunch","special neck drive","uppercut heart lift","special heart crunch","punch jaw slash","special neck slash","special jaw crunch","punch neck drive","special heart lift"],B:["uppercut jaw lift","special neck slash","kick heart drive","special neck slash","punch heart crunch","special heart drive","punch neck slash","special neck slash","uppercut jaw lift","punch heart drive","special neck slash","uppercut jaw lift"],R:["punch heart drive","special jaw crunch","uppercut jaw lift","special heart drive","punch jaw slash","special jaw lift","special jaw drive","uppercut jaw lift","punch neck slash","special heart crunch","special heart drive","punch jaw crunch"],S:["punch jaw crunch","kick heart drive","kick heart lift","special heart drive","punch neck lift"]},s2=["chain","bone","arc","iron","venom","fire","frost","glass","claw","hammer","thread","tide"],r2=["bell","frost","fire","tide","hook"],o2=[[0,8],[1,3,7,10],[8],[]],a2=[1.11,1.05,.94,1.13,.77,1.19,.86,.93,1.06,1.25,1.02,1.12],Ju=[.15,-.15,.22,.07,-.04,.24,.14,-.16,.19,-.12,.1,-.21],Vl=new WeakMap,Hl=[[27,-22,-1],[19,-22,-1],[0,-27,4],[22,-13,-1],[28,-5,-1],[1,-13,1],[36,-9,-1],[0,-29,1],[0,-23,4],[24,-15,-1],[0,-29,4],[43,-5,-1]];function $u(i,t){let{hero:e,kind:n,map:s=0,x:r}=i,o=Sn(i.t),a=n==="stage"?3:n==="brutal"?2:n==="b"?1:0,c=a===3,l=a===2,[h,u,f]=i2["ABRS"[a]][c?s:e].split(" "),p=c?r2[s]:s2[e],x=!!t.blood&&o2[a].includes(e),M=c?1.12:a2[e],m=c?n2[s]:t.tints?.[e]||"#ff6944";return{t:o,id:e,m:a,map:s,x:r,stage:c,rapid:l,strike:h,target:u,motion:f,cut:x,effect:p,strength:M,tint:m,stamp:c?36+s:e*3+a,soft:!!t.reduced,spray:!!t.blood}}function Gu(i,t,e){i.obj.position.set(t,0,0),i.obj.rotation.set(0,0,0),i.obj.scale.set(e,1,1),i.obj.visible=!0;for(let[n,s]of Object.entries(i.b))s.visible=n!=="weapon"}var zr=[["hips"],["chest","hips"],["head","chest"],...["N","F"].flatMap(i=>[["arm"+i,"chest"],["fore"+i,"arm"+i],["hand"+i,"fore"+i],["thigh"+i,"hips"],["shin"+i,"thigh"+i],["foot"+i,"shin"+i]]),["tail0","hips"],["tail1","tail0"],["tail2","tail1"]],Ku=()=>zr.map(()=>({p:mn(),q:new Oe,s:mn()})),Wu=Ku(),Xu=Ku(),c2=new Oe;function qu(i,t){for(let e=0;e<zr.length;e++){let[n,s]=zr[e],r=i.b[n],o=i.b[s],{p:a,q:c,s:l}=t[e];a.copy(r.position),c.copy(r.quaternion),l.copy(r.scale),o&&a.sub(o.position).applyQuaternion(c2.copy(o.quaternion).invert())}}function ur(i,t,e,n){if(n<=0){i.animate(t,0,!0);return}if(n>=1){i.animate(e,0,!0);return}i.animate(t,0,!0),qu(i,Wu),i.animate(e,0,!0),qu(i,Xu);for(let s=0;s<zr.length;s++){let[r,o]=zr[s],a=i.b[r],c=i.b[o],l=Wu[s],h=Xu[s];a.position.lerpVectors(l.p,h.p,n),c&&a.position.applyQuaternion(c.quaternion).add(c.position),a.quaternion.slerpQuaternions(l.q,h.q,n),a.scale.lerpVectors(l.s,h.s,n)}}function kn(i,t,e=0,n=0,s=0){let r=i.b[t],o=i.obj;return mn(e,n,s).applyQuaternion(r.quaternion).add(r.position).multiply(o.scale).applyQuaternion(o.quaternion).add(o.position)}function l2(i,t){let e=i.b.weapon,n=mn(...Hl[t]).applyQuaternion(e.quaternion).add(e.position);return kn(i,"handN",n.x,n.y,n.z)}function h2(i,t,e,n,s){let{t:r,id:o,x:a}=e,c=.282,l=2,h=vs(l-1,Gl(r*l/c)),u=Sn(r*l/c-h),f=["punch","kick","uppercut","punch"][(h+o)%4],p=f==="kick"?83:110,x=Ne(u,0,.4,.58,1);i.obj.position.x=a-49+x*8,i.animate({...n,pose:f,repeated:h+1,t:u,contact:{dy:-p,reach:81}},0,!0);let M=Ne(u,.375,.49,.59,.99),m={...s,pose:"hurt",t:Sn((u-.394)/.73),hitKind:f,glint:.042*Ne(u,.41,.437,.46,.58)};ur(t,s,m,M),t.obj.position.x+=M*5}function u2(i,t,e,n){let{t:s,id:r,soft:o}=t,a=i.b.head,c=ai(0,(s-.413)/.234),l=vs(1,c),h=o?.31:1,u=l+.16*ye(c,1,1.38)+.042*ye(c,1.38,1.62),f=u*h,p=n.clone().premultiply(new Oe().setFromEuler(new sn(-2.51*f,1.64*f,4.91*f))),x=12.8,M=(S,b,A)=>A*hn(zn*Sn((c-S)/(b-S))),m=Br(e.y,x,l*l)+h*(77*l*(1-l)+M(1,1.38,6.6)+M(1.38,1.62,1.35)),d=mn(e.x+(51+r%3*5)*u,m,e.z+46*u);return a.position.copy(d).sub(i.obj.position).multiply(i.obj.scale).sub(mn(0,9,0).applyQuaternion(p)),a.quaternion.copy(p),d}function f2(i,t,e,n){let{t:s,motion:r,cut:o,soft:a,strength:c,effect:l,stage:h}=t,u=ai(0,s-.4),f=r==="crunch",p=r==="lift",x=r==="slash",M=f?.305:p?.426:x?.37:.36,m=Sn((u-.008)/M),d=ye(u,.008,.072),S=ye(m,.23,.69),b=f?"kick":p?"uppercut":x?"punch":"special",A={glint:(a?.009:.027)*Ne(u,0,.012,.024,.056),cold:l==="frost"&&u>.022,hot:l==="fire"&&u>.022&&u<.43},I={...e,...A,pose:"hurt",hitKind:b,t:.085+.21*ye(m,0,.4)},C={...e,...A,pose:"down",t:m};u<=.008?i.animate(e,0,!0):d<1?ur(i,e,I,d):ur(i,I,C,S);let T=1-(1-Sn((m-.03)/.74))**2,L=(a?.46:1)*c,F=h?54:f?13:o?16:p?48:x?23:39;i.obj.position.x+=T*F*L;let g=Sn((m-.09)/.62);i.obj.position.y=(p?29:f?0:h?10:4)*L*4*g*(1-g),i.obj.position.z-=ye(m,.12,.75)*(o?9:4),o&&s>=.413&&(n.mass=u2(i,t,n.origin,n.orientation)),n.landing=.408+M*.68,n.press=f}function d2(i,t,e,n){let{t:s,x:r,id:o,m:a,rapid:c,stage:l,cut:h,strike:u,effect:f,soft:p}=t,x=c?.282:.13,M=ye(s,c?.31:.282,.402),m=ye(s,.522,.762),d=c?0:Ne(s,0,.204,.264,.38),S=(a===1?10:6)*d,b=u==="kick"?91:u==="uppercut"?72:u==="punch"?75:81,A=!l&&u!=="kick",I=A?ai(1,mn(...Hl[o]).length()-12):0,C=n.hit,T=ai(1.4,vs(15,C.x-b-I-(r-49)));i.obj.position.x=r-49-S+T*M*(1-m);let L=C.x-i.obj.position.x-I,F=C.y-(h?2:0),g=c?.43:.445,y=l?.582:.641,k=s<.4?.184*ye(s,x,x+(.4-x)*.54)+.241*ye(s,x+(.4-x)*.5,.4):.425+.103*ye(s,.41,g+.036)+.472*ye(s,g+.036,y),q=Ne(s,.01,.133,.168,.298),$={...e,pose:l?"walk":a===1?"crouch":"idle",stride:-2*d,walk:-1},Z={...e,pose:u,t:k,technique:A,contact:{reach:L,dy:-F},rage:c,startGap:98,gap:98-T*M};if(s<x)ur(i,e,$,q);else if(s<y)ur(i,$,Z,ye(s,x,x+.051));else{let W={...e,pose:"victory",t:ye(s,y,.958)};ur(i,{...e,pose:"idle"},W,ye(s,y,y+.112))}if(i.b.weapon.visible=!0,A&&s>.258&&s<.62){let W=i.b.handN,st=i.b.weapon,O=[2,5,7,8,10].includes(o),j=mn(0,-5,0),at=mn(...Hl[o]).sub(j).applyQuaternion(st.quaternion).applyQuaternion(W.quaternion).normalize(),vt=C.clone().sub(kn(i,"handN",0,-5,0));vt.y+=ye(s,.412,.53)*(u==="uppercut"?36:h?-26:-11);let gt=new Oe().setFromUnitVectors(at,vt.normalize()),ft=Ne(s,.258,.393,.459,.62),V=new Oe().slerp(gt,ft);O?W.quaternion.premultiply(V):(st.quaternion.premultiply(W.quaternion.clone().invert().multiply(V).multiply(W.quaternion)),st.position.copy(j).sub(j.applyQuaternion(st.quaternion)))}if(!p&&s>.395&&s<.686){let W=Ne(s,.395,.463,.482,.686),st=f==="hammer"?.09:f==="claw"?-.15:Ju[o]*.49;i.obj.rotation.y=W*st}}function ju(i,t,e,n){let[s,r]=i,o=$u(t,e),{t:a,x:c,id:l,m:h,tint:u,soft:f,rapid:p,cut:x,target:M,stage:m}=o;Gu(s,c-49,1),Gu(r,c+49,-1);let d={pose:"idle",t:0,clock:a*3.1,armed:!0,cinematic:!0,hp:100,gap:98,reduced:f,blood:e.blood,tint:u,rim:u,glint:0},S={...d,pose:"dizzy",armed:!1,hp:27,tint:e.tints?.[r.id],clock:vs(.4,a)*3.1};r.animate({...S,clock:1.24},0,!0);let b=M==="heart"?kn(r,"chest",11,23,4):kn(r,"head",4,M==="jaw"?5:0,1),A={hit:b,origin:kn(r,"head",0,9),orientation:r.b.head.quaternion.clone()};Vl.set(i,A),p&&a<.282?h2(s,r,o,d,S):(d2(s,o,d,A),f2(r,o,S,A)),s.b.weapon.visible=!0,r.b.weapon.visible=!1;let I=Ne(a,.061,.356,.475,.741),C=Ne(a,.382,.403,.437,.542),T=ye(a,.22,.77),L=Ne(a,.516,.691,.723,.963),F=ye(a,.714,.983),g=h===1?-1:1,y=f?0:1,k=(m?41:x?73:57)*I+14*C,q=kn(r,"chest",0,15),$=f?0:I,Z=c+15+(b.x-c-23)*$+y*(L*vs(28,(q.x-c)*.24)-F*3),W=[0,2,6].includes(l)?ye(a,.673,.799):0,st=80+y*((b.y-88)*I-13*L+6*F+1.5*C)+12*W,O=f?0:g*(.29-.52*T+.13*F)+Ju[l]*.34,j=f?27:18-19*I+31*L-37*F,at=213+y*(1-k+L*9+10*F)+17*W,vt=f?260:202-56*I+L*58+F*27;return{cx:Z,cy:st,field:ai(at,vt/ai(.22,n)),yaw:O,el:j}}function Ki(i,t,e,n,s,r){if(r<=.002||n<=0)return;let o=i.createRadialGradient(t,e,0,t,e,n);o.addColorStop(0,s),o.addColorStop(.24,s+"75"),o.addColorStop(.61,s+"21"),o.addColorStop(1,s+"00"),i.globalAlpha=Sn(r),i.fillStyle=o,i.fillRect(t-n,e-n,2*n,2*n)}function bn(i,t,e,n,s,r,o,a){n<=0||s<=0||a<.01||(i.globalAlpha=Sn(a),i.fillStyle=o,i.beginPath(),i.ellipse(t,e,n,s,r,0,2*zn),i.fill())}function $i(i,t,e,n,s,r,o,a){a<=.001||(i.globalAlpha=Sn(a),i.strokeStyle=o,i.lineWidth=ai(.09,r),i.beginPath(),i.moveTo(t.x,t.y),i.quadraticCurveTo((t.x+e.x)*.5+n,(t.y+e.y)*.5+s,e.x,e.y),i.stroke())}function Yu(i,t,e,n){if(!(e<.001)){i.save(),i.translate(t.x,t.y),i.scale(e,e);for(let s=0;s<18;s++){let r=be(s,52),o=(r-.5)*53,a=5*(be(s,31)-.5);bn(i,o,a,3+9*be(s,25),.65+1.6*be(s,62),.1*r,"#250109",.83*n),bn(i,o,a-.56,2+8*be(s,25),.57+1.41*be(s,62),.1*r,s%3?"#5e0014":"#810319",.72*n),s%4===0&&bn(i,o,a+.31,2.1,.22,-.04,"#ffb4a0",.46*n)}i.restore()}}function p2(i,t,e,n,s,r,o){let{t:a,stamp:c,cut:l,soft:h}=t,u=ai(0,a-.405);if(!u)return;let f=h?.39:1,p=kn(n,"chest",0,41),x=r(p);if(e.mass){let S=e.mass,b=r(mn(S.x,0,S.z)),A=Sn(1-S.y/139);bn(i,b.x,b.y,10+7*(1-A),2.9,0,"#090106",.66*A),t.spray&&Yu(i,b,.37*ye(u,.27,.54),.85)}if(!t.spray)return;i.globalCompositeOperation="source-over";let M=kn(n,"chest",0,27,34);if(Yu(i,r(mn(M.x,0,35)),(l?1.26:.85)*ye(a,e.landing-.04,.98),.95),l){let S=.15+1.35*ye(a,.48,.66);bn(i,x.x,x.y,6.1,3.1,S,"#330009",.84);for(let b=0;b<11;b++){let A=9*(be(b,1)-.5),I=5*(be(b,2)-.5),C=x.x+ji(S)*A-hn(S)*I,T=x.y+hn(S)*A+ji(S)*I;bn(i,C,T,1+be(b,3)*2.1,1.3,S+.6*be(b,4),b%4?"#5c010b":"#9e0a13",.86),b%3===0&&bn(i,C,T-.3,1,.25,S,"#ee736f",.75)}}let m=t.motion==="crunch"?.62:1,d=o?31:h?24:l?154:87;for(let S=0;S<d;S++){let b=be(S,c+20),A=be(S,c),I=be(S,c+2),C=b*b*(l?.23:.082),T=u-C;if(T<=0)continue;let L=l&&C>.043?p:e.hit,F=m*f*(A-.22)*355,g=t.motion==="lift"?260:l?243:145,y=(I*g-68)*f,k=(be(S,c+1)-.5)*228,q=L.x+F*T,$=L.z+k*T+9,Z=L.y+y*T-920*T*T;if(Z<.3||$>119||e2($)>150)continue;let W=r(mn(q,Z,$)),st=r(mn(q+F*.012,Z+(y-1840*T)*.012,$+k*.012)),O=.42+b*b*(l?1.64:1.04),j=Math.atan2(st.y-W.y,st.x-W.x),at=Math.hypot(st.x-W.x,st.y-W.y),vt=.97-.19*I,gt=S%5===0?"#e42723":S%3?"#85010e":"#35000b";bn(i,W.x,W.y,O+at*(.24+b*.38),O*.64,j,gt,vt),S%5===0&&bn(i,W.x-.15,W.y-.27,O*.73,.19,j,"#ffb2a1",.58)}if(!(o||h))for(let S=0;S<10;S++){let b=be(S+75,c)*1.25;Ki(i,s.x+b*u*140,s.y-u*109*(be(S,c)-.32),8+u*94,"#78020a",(.28-.11*b)*Ne(u,0,.043,.09,.285))}}function m2(i,t,e,n,s,r,o,a){let c=Gl(29*s)+n*47,l=[t],h=a?8:15;for(let u=1;u<h;u++){let f=u/h,p=hn(zn*f);l.push({x:Br(t.x,e.x,f)+(be(u,c)-.5)*p*13,y:Br(t.y,e.y,f)+(be(u+60,c)-.5)*p*18})}l.push(e),i.beginPath(),i.moveTo(t.x,t.y);for(let u=1;u<=h;u++)i.lineTo(l[u].x,l[u].y);for(let[u,f,p]of[[5,.15,r],[1.5,.51,r],[.51,.94,"#e0faff"]])i.strokeStyle=p,i.lineWidth=u,i.globalAlpha=o*f,i.stroke()}function Zu(i,t,e,n,s){let r=ai(1,vs(46,Math.ceil(Math.hypot(t.x-e.x,t.y-e.y)/5)));for(let o=0;o<r;o++){let a=o/r,c=Br(t.x,e.x,a),l=Br(t.y,e.y,a)+hn(zn*a)*n,h=Math.atan2(e.y-t.y+ji(zn*a)*n*zn,e.x-t.x),u=o%2===0?1.6:.8;i.beginPath(),i.ellipse(c,l,3.9,u,h,0,2*zn),i.strokeStyle="#160d13",i.lineWidth=1.75,i.globalAlpha=s,i.stroke(),i.strokeStyle=o%3?"#938f8c":"#d6b895",i.lineWidth=.67,i.stroke()}}function g2(i,t,e,n,s,r,o){let{t:a,tint:c,stamp:l,effect:h,id:u,stage:f,soft:p}=t,x=Ne(a,.28,.399,.431,.564),M=Ne(a,.14,.36,.411,.584),m=Ne(a,.375,.427,.527,.76),d=r(l2(n,u)),S=r(e.hit),b=r(kn(n,"handN")),A=r(kn(s,"chest",0,22,6)),I=t.motion==="lift"?-1:1,C=p?.36:1,T=f?{x:S.x,y:S.y-99*(1-ye(a,.15,.403))}:d;if(i.globalCompositeOperation="lighter",Ki(i,T.x,T.y,18,c,.37*M*C),Ki(i,S.x,S.y,52,c,.31*x*C),Ki(i,S.x,S.y,16,"#ffe8bf",.71*Ne(a,.39,.404,.414,.462)*C),!(p||a>.84)){if(f&&(h==="hook"||h==="bell")){let L=h==="hook",F=Ne(a,.12,.27,.54,.697),g=ye(a,.165,.404)-ye(a,.45,.718),y=Ne(a,.295,.461,.511,.688),k=S.x+(L?26:-72)*(1-g)+(L?15:31)*y-(L?8:23),q=S.y-131*(1-g)-(L?0:12);i.globalCompositeOperation="source-over",i.save(),Zu(i,{x:k+23,y:q-216},{x:k,y:q-31},0,F),i.translate(k,q),i.rotate(L?.19*I*(1-2*g):-.54+.85*y);let $=i.createLinearGradient(-18,0,18,0);if($.addColorStop(0,"#170f11"),$.addColorStop(.24,"#633c21"),$.addColorStop(.39,"#9b7954"),$.addColorStop(.46,"#775434"),$.addColorStop(.51,"#9d7445"),$.addColorStop(.62,"#624025"),$.addColorStop(.86,"#351e1c"),$.addColorStop(1,"#705239"),i.globalAlpha=F,i.fillStyle=$,i.strokeStyle="#ffddb7",i.lineWidth=.49,L)i.beginPath(),i.moveTo(-2,-30),i.bezierCurveTo(-3,-16,-13,-10,-11,-6),i.bezierCurveTo(-9,9,13,6,9,-11),i.bezierCurveTo(6,1,-7,-1,-5,-9),i.lineTo(3,-30),i.closePath(),i.fill(),i.stroke();else{i.beginPath(),i.moveTo(-3,-32),i.bezierCurveTo(-17,-31,-7,-7,-21,-4),i.lineTo(-21,0),i.lineTo(21,0),i.lineTo(21,-4),i.bezierCurveTo(7,-7,17,-31,3,-32),i.closePath(),i.fill(),i.stroke();for(let[Z,W]of[[13,-23],[15,-9],[19,-4]])$i(i,{x:-Z,y:W},{x:Z,y:W},0,1.3,1,"#231509",F);for(let Z=0;Z<8;Z++){let W=(Z-3.5)*3.15;bn(i,W,-7,.86,1.23,0,"#1c0c07",F),bn(i,W-.23,-7.3,.67,.91,0,"#c3955f",F*.75)}for(let Z=0;Z<33;Z++){let W=(be(Z,87)-.5)*20,st=-6-be(Z,58)*22;$i(i,{x:W,y:st},{x:W+1.6,y:st-2.6},-.2,.4,.45,Z%3?"#230c0b":"#ffd89c",F*.36)}bn(i,0,0,18,2.1,0,"#10090b",F),bn(i,0,1,3.8,3.5,0,"#a37b4c",F)}i.restore(),i.globalCompositeOperation="lighter"}if(h==="chain"){i.globalCompositeOperation="source-over";{let L={x:b.x-10+hn(a*19)*6,y:b.y+15+5*hn(a*16)};Zu(i,b,L,6*(1-x),.66*M)}i.globalCompositeOperation="lighter"}if(h==="arc"||h==="venom"){let L=Ne(a,.297,.36,.428,.6);for(let F=0;F<(h==="arc"?3:1);F++){let g=r(kn(s,["head","chest","foreN"][F],0,6));h==="arc"?m2(i,T,g,l+F,a,c,L,o):($i(i,T,g,0,-13,1.3,c,.62*L),Ki(i,g.x,g.y,12,c,L*.65))}}else if(h==="tide"||h==="thread")for(let L=0;L<(o?3:6);L++){let F=r(kn(s,["armN","head","armF","hips","handN","chest"][L])),g=f?{x:S.x+72*ji(L*71),y:r(mn(e.hit.x,0,11)).y}:T,y=(1-x*.72)*21*hn(L*14+a*27);$i(i,g,F,y*2,y-12,.4+L*.13,c,.61*Ne(a,.22,.38,.49,.69)),$i(i,g,F,y*2,y-12,3,c,.087*m)}else if(h==="claw"||h==="glass"||h==="bone"||h==="iron"){let L=h==="claw"?3:h==="glass"?2:1,F=Ne(a,.371,.416,.427,.54);for(let g=0;g<L;g++){let y=(g-L*.5)*7,k=(a-.395)*256,q={x:S.x-29+k+y,y:S.y-I*27+y},$={x:S.x+26+k+y,y:S.y+I*28+y};$i(i,q,$,13,-13,1.23,c,.59*F),$i(i,q,$,13,-13,.57,"#fff2eb",.75*F)}}if(h==="fire"||h==="tide"){let L=Ne(a,.36,.5,.68,.863);for(let F=0;F<(o?12:32);F++){let g=(a*4+be(F,l))%1,y=be(F,l+2),k=f?S:A,q=k.x+ji(F*18)*22+g*7*hn(y*24+a*37),$=k.y+(f?46:20)-g*(45+64*y);Ki(i,q,$,7+14*y,c,L*hn(g*zn)*.21),o||bn(i,q,$,.55,2+y,-.22,c,hn(g*zn)*L*.82)}}if(h==="frost"&&f&&a<.52)for(let L=0;L<10;L++){let F=S.x+(be(L,87)-.5)*68,g=S.y-10-220*(1-ye(a,.23,.391+L*.007)),y=18+31*be(L,21);i.beginPath(),i.moveTo(F,g),i.lineTo(F-3,g-y),i.lineTo(F+2,g-y*.78),i.closePath(),i.globalAlpha=.76*M,i.fillStyle="#92dcff",i.fill()}if(!(a<=.396))for(let L=0;L<(o?14:t.cut?27:42);L++){let F=be(L,l),g=be(L+103,l)*2*zn,y=Sn((a-.387-.045*F)/(.136+.164*F));if(!y||y>=1)continue;let k=(h==="hammer"||h==="bell"?1.3:1)*(41+61*F),q=S.x+ji(g)*y*k,$=S.y+hn(g)*y*k*.67+y*y*50,Z=hn(zn*y)**.44,W=L%4?c:"#ffefd8";if(h==="frost"||h==="glass")i.save(),i.translate(q,$),i.rotate(F*8+y*5),i.globalAlpha=.67*Z,i.fillStyle=W,i.beginPath(),i.moveTo(-2,1),i.lineTo(1,-5*F),i.lineTo(1,2*F),i.closePath(),i.fill(),i.restore();else{let st={x:q-10*ji(g)*F,y:$-8*F*(hn(g)+y)};$i(i,{x:q,y:$},st,0,0,.2+.47*F,W,Z*(t.cut?.58:.76)),!o&&L%5===0&&Ki(i,q,$,5,c,.43*Z)}}}}function Qu(i,t,e,n,s){if(!n||!Vl.has(n))return;let[r,o]=n,a=Vl.get(n),c=$u(t,e),{t:l,soft:h}=c,u=s?f=>s(f.x,f.y,f.z):f=>({x:f.x,y:299-f.y});if(i.save(),i.lineCap="round",i.lineJoin="round",l>.4&&p2(i,c,a,o,u(a.hit),u,e.lite),l<.866&&g2(i,c,a,r,o,u,e.lite),l>a.landing&&!h){let f=Sn((l-a.landing)/.249),p=u(mn(o.obj.position.x+22,0,15));i.globalCompositeOperation="source-over";for(let x=0;x<(e.lite?6:14);x++){let M=ji(x*13.8),m=be(x,87),d=p.x+M*(23+(34+36*m)*f),S=p.y-f*m*24;Ki(i,d,S,5+f*(15+18*m),"#baa091",.31*hn(zn*f)*(1-f))}}i.restore()}var{sin:of,cos:x2,min:Wl,max:Qn,abs:tf,round:Xl,PI:af}=Math,ys=i=>Math.max(0,Math.min(1,i)),_2=i=>(i=ys(i),i*i*(3-2*i)),ef=["#ff5337","#57caff","#ff7a36","#b962ff","#ff5835"];function v2(i,t,e,n){let{phase:s,winner:r,elapsed:o,finished:a}=t,c=i.action,l={id:i.id,clock:n.clock,hp:i.hp,gap:t.gap,startGap:c?.startGap??t.gap,stride:i.stride,vy:i.vy,glint:i.glint,walk:i.walk*i.sign,hitKind:i.hitKind,parry:i.parry>0,air:c?.air,repeated:i.repeated,cold:i.freeze>0,hot:i.burn>0,technique:!!c?.tech,rage:i.rage>0,tint:e[i.id],reduced:n.reduced,blood:n.blood},h=(u,f=0)=>Object.assign(l,{pose:u,t:ys(f)});return s==="intro"?h("intro",o/1.53):s==="ko"?o<.24&&c?h(c.kind,c.p):r===-1?h("idle"):r===i.slot?h("win",(o-.25)/1.23):a&&r===0&&!i.hp?h("dizzy"):h("down",(o-.13)/.96):s==="choice"?h(i.slot?"dizzy":"idle"):t.grab?h(t.grab.f===i?"grab":"held",1-t.grab.left/t.grab.span):i.thrown&&i.stun>0?h("thrown",1-i.stun/i.stunMax):c?.throw&&c.p>=.5?h("toss",2*c.p-1):i.frozen>0?(l.clock=0,l.glint=i.glint*.32,h("hurt",.23)):i.stun>0?h("hurt",1-i.stun/i.stunMax):i.breaker?h("breaker",i.breaker.p):i.dash?h(i.dash.kind,i.dash.p):i.guard?h("block"):i.crouch?h("crouch"):i.warning?h(i.warning.kind==="throw"?"punch":i.warning.kind,.13*(1-i.warning.left/i.warning.span)):c?.kind==="cast"?h("cast",c.p):c?(l.contact=c.contact||globalThis.fighterContact(i,t.units[1-i.slot],c.kind),h(c.fatal?"fatal":c.kind,c.p)):h(i.y?"jump":i.walk?"walk":"idle")}function nf(){let i=new Ve,t=new Dn(2,2);for(let e=0;e<3;e++){let n=new De({transparent:!0,depthWrite:!1,uniforms:{alpha:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float alpha;varying vec2 v;void main(){gl_FragColor=vec4(.02,.009,.038,max(0.,1.-dot(v,v))*alpha);}"}),s=new pe(t,n);s.rotation.x=-af/2,i.add(s)}return i}function sf(i,t,e,n,s,r,o){let a=s/(2*Math.tan(15*af/180));i.aspect=t,i.position.set(e+a*of(r),n+o,a*x2(r)),i.lookAt(e,n,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}function rf(i,t,e,n,s=0){i.obj.scale.set(n,1,1),i.obj.rotation.set(0,0,0),i.obj.position.set(t,e,s),i.obj.visible=!0;for(let r of Object.values(i.b))r.visible=!0}function y2({game:i,stage:t,sky:e,plinth:n,cut:s,classic:r,model:o,bone:a,fx:c,backdrop:l}){let h,u=null,f=null,p="",x=[],M=-1,m=null,d=null,S=null,b=!1,A=new Ys,I=new Ke(30,1,2,2700),C=new Ve,T=new Ar("#ffefd9",2.4),L=new Ar("#ff5337",2);C.add(new $o("#ffece0","#806581",1.33),T,L),T.position.set(-.37,.83,.5),L.position.set(.66,.32,-1),A.add(C);let F=[nf(),nf()];A.add(...F);let g=c.getContext("2d"),y=1,k=1,q=320,$=247,Z=!0,W=!1,st="";function O(E=!1){let v=h;h=document.createElement("canvas"),h.id="volume",h.setAttribute("aria-hidden","true");let N={alpha:!0,antialias:!0,stencil:!1,powerPreference:"high-performance"};if(!E)try{let w=h.getContext("webgl2",N);w&&(u=new Fo({canvas:h,context:w,...N}),u.setClearColor(0,0),u.debug.onShaderError=(P,U,B,H)=>{console.error("BR shader",P.getProgramInfoLog(U),P.getShaderInfoLog(B),P.getShaderInfoLog(H)),b=!0},h.addEventListener("webglcontextlost",P=>{P.preventDefault(),b=!0}))}catch{b=!0}(!u||E||b)&&((u||b)&&(h=document.createElement("canvas")),h.id="volume",h.setAttribute("aria-hidden","true"),f=Bu(h),u=null,b=!1),v&&v.remove(),Z=!0,st="",i.dataset.graphics=u?"webgl":"software"}O();let j=new et,at=(E,v,N=0)=>j.set(E,v,N).project(I);function vt(E,v,N){b&&(gt(),O(!0)),(st!==v||h.parentNode!==E)&&(E.insertBefore(h,E.firstChild),v==="fight"&&E.append(h),st=v,Z=!0),v!=="scan"?(c.parentNode!==E&&E.append(c),c.hidden=!1):c.hidden=!0;let w=E.clientWidth||1,P=E.clientHeight||1,B=v==="fight"&&w/P<=1.2?Xl(P*.64):P,H=[w,P,N.lite,N.quality,v,!!u].join("/");if(Z||p!==H){Z=!1,p=H,W=N.lite;let R=u?W?920:N.quality===2?1950:1520:W?800:1210,_=Math.min(R/Qn(w,B),Qn(1,Math.min(2,globalThis.devicePixelRatio||1)));y=Qn(1,Xl(w*_)),k=Qn(1,Xl(B*_)),u?u.setSize(y,k,!1):(h.width=y,h.height=k),v!=="scan"&&(c.width=y,c.height=k)}return o.hidden=v==="model",a.hidden=v==="scan"||v==="gallery",r.hidden=v!=="fight"||!!u,w/B}function gt(){m?.dispose(),m=null,M=-1}function ft(E,v=!1){M===E&&!v||(gt(),M=E,L.color.set(ef[M]),A.fog=new Oo(["#421b29","#234772","#462123","#341e42","#442332"][M],605,1230),u&&(m=Ou(A,E,W)))}function V(E,v){for(;x.length>E.length;)x.pop().dispose();for(let N=0;N<E.length;N++){if(x[N]?.id===E[N]&&x[N].skin===v[N])continue;x[N]?.dispose();let w=x[N]=Lu(E[N],v[N]);A.add(w.obj)}}function xt(E,v){let N=F[E],w=v.obj.position.y,P=v.obj.position.x;N.visible=v.obj.visible,N.children.forEach((U,B)=>{let H=B?v.b[B===1?"footN":"footF"]:null;U.position.set(P+(H?H.position.x*v.obj.scale.x:0),.7+.05*B,H?H.position.z:0),U.scale.set(B?21:76,B?11:35,1);let R=H?H.position.y-6:0;U.material.uniforms.alpha.value=(B?.88:.67)*ys(1-(R+w)/(B?24:124))})}function K(E,v,N){return g.resetTransform(),g.clearRect(0,0,y,k),g.setTransform(E,0,0,E,v,N),(w,P,U=0)=>{let B=at(w,P,U);return{x:((1+B.x)*y*.5-v)/E,y:((1-B.y)*k*.5-N)/E}}}function Y(){for(let E of x)E.light?.(I,W);u?u.render(A,I):f(x,I)}function ut(E,v,N,w,P=0){let U=vt(n,"model",w);V([E],[v]);let B=x[0];m&&(m.root.visible=!1),F.forEach(G=>G.visible=!1),rf(B,0,0,1);let H=w.reduced?0:.1*of(N*.9),R=N<1&&!w.reduced;B.animate({pose:R?"intro":"idle",t:ys(N),clock:w.clock,hp:100,gap:112,tint:w.tints[E],rim:w.tints[E],reduced:w.reduced,armed:!0},.04,N<.05);let _=Math.max(E===1||E===4||E===11?180:169,117/U);sf(I,U,2,_*.455,_,.6+H+P,3),Y();let X=k/_,ht=K(X,y/2,k*.955-X*299);Rr(g,x,null,w,ht)}function z(E,v){return!u||b?(b&&st==="scan"&&h.remove(),a.hidden=!1,!1):(vt(s,"scan",v),d??=Hu(),d.draw(u,E,v.reduced,v.blood),!0)}function Q(E,v,N,w,P,U=null){let B=!!U?.gallery,H=B?s:t,R=vt(H,B?"gallery":"fight",w),_=E!==S;_&&(S=E,q=320,$=245),ft(N,_),m&&(m.root.visible=!0);let[X,ht]=E.units,G=(X.x+ht.x)*.5;V([X.id,ht.id],[w.skins[X.id],X.id===ht.id?1-w.skins[X.id]:w.skins[ht.id]]);let it=R<1.17,yt=w.clock,St=E.elapsed,Rt=E.phase==="intro"&&!E.training&&!w.reduced?1-_2((St-.24)/1.24):0,zt=E.round%2?1:-1,rt=E.phase==="ko"||E.phase==="choice",ot=tf(X.x-ht.x),At=Qn(X.y,ht.y),ct=Math.max(225+Qn(0,ot-110)*.15+At*.68,(ot+Qn(136,ot*.23))/R),pt=G-(!it&&ot<240?Wl(21,(240-ot)*.14):0);(_||E.phase==="intro")&&($=ct,q=pt);let[wt,Et,Ut]=P;$+=(ct-$)*Wl(1,v*($<ct?13:6.5)),q+=(pt-q)*Wl(1,v*11);let J=Qn($,(ot+100)/R),Ct=q-wt-Rt*zt*ot*.44,mt=J*.338*(1-Rt)+Et+Rt*(it?89:109),_t=J*(1-Ut-(rt?.075:0)),Lt=zt*Rt*.58,Ot=40-Rt*54;if(_t+=(Qn(it?209:149,130/R)-_t)*Rt,U)({cx:Ct,cy:mt,field:_t,yaw:Lt,el:Ot}=ju(x,U,w,R));else for(let te=0;te<2;te++){let fe=x[te],re=E.units[te];rf(fe,re.x,re.y,re.sign);let Se=v2(re,E,w.tints,w);Se.armed=!0,Se.rim=ef[N],fe.animate(Se,v,_||E.phase==="intro"&&St<.1)}sf(I,R,Ct,mt,Qn(132,_t),Lt,Ot);let nt=at(Ct,0),Tt=(nt.x+1)*y*.5,Pt=(1-nt.y)*k*.5,It=k/_t,Ft=Tt-Ct*It,Xt=Pt-299*It,ne=B?l:e;if(ne.style.transform="translate("+((320-Ct)*.021-Lt*12)+"%,"+(Pt/k-.83)*24+"%) scale("+Qn(1.13+Rt*.12+Ut,1.002+tf(Pt/k-.83)*.48)+")",u)x.forEach((te,fe)=>xt(fe,te)),m.update(w.reduced?0:yt,w.reduced?0:v,W);else if(!B){(r.width!==y||r.height!==k)&&(r.width=y,r.height=k);let te=r.getContext("2d");te.resetTransform(),te.clearRect(0,0,y,k),te.setTransform(It,0,0,It,Ft,Xt),globalThis.Arena.draw(te,v,yt,W,w.reduced,[4,11,15,14,4][N]);for(let fe of x){let re=fe.obj.position.x,Se=fe.obj.position.y;te.save(),te.translate(re,299),te.scale(1,.17);let Be=te.createRadialGradient(0,0,2,0,0,74);Be.addColorStop(0,"rgba(8,3,14,.91)"),Be.addColorStop(1,"rgba(8,3,14,0)"),te.fillStyle=Be,te.globalAlpha=ys(1-Se/142),te.fillRect(-75,-75,150,150),te.restore()}}Y();let _e=K(It,Ft,Xt);if(U?Qu(g,U,w,x,_e):Rr(g,x,E,w,_e),!U&&!w.reduced)for(let te of x){let fe=E.units[x.indexOf(te)],re=fe.action;if(!(!re&&!fe.rage&&!fe.freeze&&!fe.burn)&&re&&re.kind!=="cast"&&re.p>.21&&re.p<.57&&!re.throw&&re.contact!==!1){let Se=re.kind,Be=ys((re.p-.21)/.2),Qt=ys((.57-re.p)/.14),he=te.b[Se==="kick"||Se==="lowkick"?"footN":Se==="punch"&&!re.tech&&fe.repeated%2?"handF":"handN"],we=_e(...he.localToWorld(new et(0,-5,0)).toArray()),de=w.tints[fe.id],{x:un,y:gn}=we;g.save(),g.translate(un,gn),g.scale(fe.sign,1),g.globalCompositeOperation="lighter";let ze=g.createRadialGradient(0,0,1,0,0,re.tech?31:17);ze.addColorStop(0,de+"cf"),ze.addColorStop(1,de+"00"),g.globalAlpha=Qt*Be*(re.tech?.7:.115),g.fillStyle=ze,g.fillRect(-32,-32,64,64),g.globalAlpha*=.73;for(let D=0;D<3;D++){g.strokeStyle=D?"#ffcd97":de,g.lineWidth=1.6-D*.55;let lt=Se==="uppercut"?49:Se==="kick"?24:Se==="lowkick"?-17:7;g.beginPath(),g.moveTo(0,D*3),g.quadraticCurveTo(-31,-7+lt*.48+2*D,-45-D*6,lt+D*5),g.stroke()}g.restore()}}return{ink:g,x0:Ft,y0:Xt,scale:It,w:y,h:k,warning:(at(ht.x,ht.y+128).x+1)*.5}}function tt(){h.remove(),c.remove(),o.hidden=!1,r.hidden=!1,a.hidden=!1,st="",Z=!0}return{get accelerated(){return!!u},preview:ut,fight:Q,xray:z,hide:tt,hit(E,v,N){return m?m.hit(E,299-v,N):globalThis.Arena.hit(E,v,N)}}}globalThis.Forge={createGraphics:y2,castImpact:(...i)=>Rr.hit?.(...i)};})();
