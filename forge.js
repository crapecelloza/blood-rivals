(()=>{/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var wu=0,gl=1,Tu=2;var _h=1,Eu=2,Kn=3,bi=0,on=1,Pn=2,yi=0,Mi=1,ei=2,xl=3,_l=4,Au=5,Wi=100,Cu=101,Ru=102,Pu=103,Iu=104,Lu=200,Uu=201,Du=202,Nu=203,Ma=204,Sa=205,Fu=206,Ou=207,Bu=208,zu=209,ku=210,Vu=211,Hu=212,Gu=213,Wu=214,ba=0,wa=1,Ta=2,bs=3,Ea=4,Aa=5,Ca=6,Ra=7,vh=0,Xu=1,qu=2,Si=0,Yu=1,Zu=2,Ju=3,$u=4,Ku=5,ju=6,Qu=7;var yh=300,ws=301,Ts=302,Pa=303,Ia=304,Ao=306,er=1e3,Yi=1001,La=1002,rn=1003,tf=1004;var mr=1005;var gn=1006,ko=1007;var Qn=1008;var ni=1009,Mh=1010,Sh=1011,nr=1012,Wc=1013,Zi=1014,Vn=1015,or=1016,Xc=1017,qc=1018,Es=1020,bh=35902,wh=1021,Th=1022,In=1023,Eh=1024,Ah=1025,ys=1026,As=1027,Yc=1028,Zc=1029,Ch=1030,Jc=1031;var $c=1033,Vr=33776,Hr=33777,Gr=33778,Wr=33779,Ua=35840,Da=35841,Na=35842,Fa=35843,Oa=36196,Ba=37492,za=37496,ka=37808,Va=37809,Ha=37810,Ga=37811,Wa=37812,Xa=37813,qa=37814,Ya=37815,Za=37816,Ja=37817,$a=37818,Ka=37819,ja=37820,Qa=37821,Xr=36492,tc=36494,ec=36495,Rh=36283,nc=36284,ic=36285,sc=36286;var Yr=2300,rc=2301,Vo=2302,vl=2400,yl=2401,Ml=2402;var ef=3200,nf=3201;var Ph=0,sf=1,vi="",zn="srgb",Ii="srgb-linear",Kc="display-p3",Co="display-p3-linear",Zr="linear",pe="srgb",Jr="rec709",$r="p3";var ss=7680;var Sl=519,rf=512,of=513,af=514,Ih=515,cf=516,lf=517,hf=518,uf=519,bl=35044,jc=35048;var wl="300 es",ti=2e3,Kr=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ho=Math.PI/180,oc=180/Math.PI;function ar(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function ff(i,t){return(i%t+t)%t}function Go(i,t,e){return(1-e)*i+e*t}function Gs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],x=n[8],y=s[0],m=s[3],p=s[6],M=s[1],v=s[4],S=s[7],E=s[2],I=s[5],P=s[8];return r[0]=o*y+a*M+c*E,r[3]=o*m+a*v+c*I,r[6]=o*p+a*S+c*P,r[1]=l*y+h*M+u*E,r[4]=l*m+h*v+u*I,r[7]=l*p+h*S+u*P,r[2]=d*y+f*M+x*E,r[5]=d*m+f*v+x*I,r[8]=d*p+f*S+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,d=a*c-h*r,f=l*r-o*c,x=e*u+n*d+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=u*y,t[1]=(s*l-h*n)*y,t[2]=(a*n-s*o)*y,t[3]=d*y,t[4]=(h*e-s*c)*y,t[5]=(s*r-a*e)*y,t[6]=f*y,t[7]=(n*c-l*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wo.makeScale(t,e)),this}rotate(t){return this.premultiply(Wo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wo=new Xt;function Lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function df(){let i=jr("canvas");return i.style.display="block",i}var Tl={};function qr(i){i in Tl||(Tl[i]=!0,console.warn(i))}function pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function mf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var El=new Xt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Al=new Xt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ws={[Ii]:{transfer:Zr,primaries:Jr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[zn]:{transfer:pe,primaries:Jr,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Co]:{transfer:Zr,primaries:$r,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Al),fromReference:i=>i.applyMatrix3(El)},[Kc]:{transfer:pe,primaries:$r,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Al),fromReference:i=>i.applyMatrix3(El).convertLinearToSRGB()}},xf=new Set([Ii,Co]),oe={enabled:!0,_workingColorSpace:Ii,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!xf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Ws[t].toReference,s=Ws[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ws[i].primaries},getTransfer:function(i){return i===vi?Zr:Ws[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ws[t].luminanceCoefficients)}};function Ms(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rs,ac=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=jr("canvas")),rs.width=t.width,rs.height=t.height;let n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ms(e[n]/255)*255):e[n]=Ms(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_f=0,Qr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(qo(s[o].image)):r.push(qo(s[o]))}else r=qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vf=0,xn=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Yi,s=Yi,r=gn,o=Qn,a=In,c=ni,l=i.DEFAULT_ANISOTROPY,h=vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=ar(),this.name="",this.source=new Qr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case er:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case La:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case er:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case La:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=yh;xn.DEFAULT_ANISOTROPY=1;var Se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],x=c[9],y=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(x+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,S=(f+1)/2,E=(p+1)/2,I=(h+d)/4,P=(u+y)/4,H=(x+m)/4;return v>S&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=I/n,r=P/n):S>E?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=I/s,r=H/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=P/r,s=H/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-x)*(m-x)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(u-y)/M,this.z=(d-h)/M,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cc=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Se(0,0,t,e),this.scissorTest=!1,this.viewport=new Se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ii=class extends cc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},to=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],x=r[o+2],y=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=f,t[e+2]=x,t[e+3]=y;return}if(u!==y||c!==d||l!==f||h!==x){let m=1-a,p=c*d+l*f+h*x+u*y,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),I=Math.atan2(E,p*M);m=Math.sin(m*I)/E,a=Math.sin(a*I)/E}let S=a*M;if(c=c*m+d*S,l=l*m+f*S,h=h*m+x*S,u=u*m+y*S,m===1-a){let E=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=E,l*=E,h*=E,u*=E}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],x=r[o+3];return t[e]=a*x+h*u+c*f-l*d,t[e+1]=c*x+h*d+l*u-a*f,t[e+2]=l*x+h*f+a*d-c*u,t[e+3]=h*x-a*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),d=c(n/2),f=c(s/2),x=c(r/2);switch(o){case"XYZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"YXZ":this._x=d*h*u+l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"ZXY":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u-d*f*x;break;case"ZYX":this._x=d*h*u-l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u+d*f*x;break;case"YZX":this._x=d*h*u+l*f*x,this._y=l*f*u+d*h*x,this._z=l*h*x-d*f*u,this._w=l*h*u-d*f*x;break;case"XZY":this._x=d*h*u-l*f*x,this._y=l*f*u-d*h*x,this._z=l*h*x+d*f*u,this._w=l*h*u+d*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yo.copy(this).projectOnVector(t),this.sub(Yo)}reflect(t){return this.sub(Yo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yo=new X,Cl=new ke,si=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(An.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(An.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=An.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,An):An.fromBufferAttribute(r,o),An.applyMatrix4(t.matrixWorld),this.expandByPoint(An);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gr.copy(n.boundingBox)),gr.applyMatrix4(t.matrixWorld),this.union(gr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,An),An.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xs),xr.subVectors(this.max,Xs),os.subVectors(t.a,Xs),as.subVectors(t.b,Xs),cs.subVectors(t.c,Xs),di.subVectors(as,os),pi.subVectors(cs,as),Oi.subVectors(os,cs);let e=[0,-di.z,di.y,0,-pi.z,pi.y,0,-Oi.z,Oi.y,di.z,0,-di.x,pi.z,0,-pi.x,Oi.z,0,-Oi.x,-di.y,di.x,0,-pi.y,pi.x,0,-Oi.y,Oi.x,0];return!Zo(e,os,as,cs,xr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,os,as,cs,xr))?!1:(_r.crossVectors(di,pi),e=[_r.x,_r.y,_r.z],Zo(e,os,as,cs,xr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,An).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(An).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new X,new X,new X,new X,new X,new X,new X,new X],An=new X,gr=new si,os=new X,as=new X,cs=new X,di=new X,pi=new X,Oi=new X,Xs=new X,xr=new X,_r=new X,Bi=new X;function Zo(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bi.fromArray(i,r);let a=s.x*Math.abs(Bi.x)+s.y*Math.abs(Bi.y)+s.z*Math.abs(Bi.z),c=t.dot(Bi),l=e.dot(Bi),h=n.dot(Bi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var yf=new si,qs=new X,Jo=new X,Ti=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):yf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qs.subVectors(t,this.center);let e=qs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Jo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qs.copy(t.center).add(Jo)),this.expandByPoint(qs.copy(t.center).sub(Jo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new X,$o=new X,vr=new X,mi=new X,Ko=new X,yr=new X,jo=new X,eo=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$o.copy(t).add(e).multiplyScalar(.5),vr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub($o);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vr),a=mi.dot(this.direction),c=-mi.dot(vr),l=mi.lengthSq(),h=Math.abs(1-o*o),u,d,f,x;if(h>0)if(u=o*c-a,d=o*a-c,x=r*h,u>=0)if(d>=-x)if(d<=x){let y=1/h;u*=y,d*=y,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-x?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=x?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($o).addScaledVector(vr,d),f}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Ko.subVectors(e,t),yr.subVectors(n,t),jo.crossVectors(Ko,yr);let o=this.direction.dot(jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;mi.subVectors(this.origin,t);let c=a*this.direction.dot(yr.crossVectors(mi,yr));if(c<0)return null;let l=a*this.direction.dot(Ko.cross(mi));if(l<0||c+l>o)return null;let h=-a*mi.dot(jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qt=class i{constructor(t,e,n,s,r,o,a,c,l,h,u,d,f,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,d,f,x,y,m)}set(t,e,n,s,r,o,a,c,l,h,u,d,f,x,y,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=x,p[11]=y,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),o=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,f=o*u,x=a*h,y=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+x*l,e[5]=d-y*l,e[9]=-a*c,e[2]=y-d*l,e[6]=x+f*l,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,x=l*h,y=l*u;e[0]=d+y*a,e[4]=x*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=f*a-x,e[6]=y+d*a,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,x=l*h,y=l*u;e[0]=d-y*a,e[4]=-o*u,e[8]=x+f*a,e[1]=f+x*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,f=o*u,x=a*h,y=a*u;e[0]=c*h,e[4]=x*l-f,e[8]=d*l+y,e[1]=c*u,e[5]=y*l+d,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,f=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=y-d*u,e[8]=x*u+f,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*u+x,e[10]=d-y*u}else if(t.order==="XZY"){let d=o*c,f=o*l,x=a*c,y=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+y,e[5]=o*h,e[9]=f*u-x,e[2]=x*u-f,e[6]=a*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mf,t,Sf)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),gi.crossVectors(n,pn),gi.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),gi.crossVectors(n,pn)),gi.normalize(),Mr.crossVectors(pn,gi),s[0]=gi.x,s[4]=Mr.x,s[8]=pn.x,s[1]=gi.y,s[5]=Mr.y,s[9]=pn.y,s[2]=gi.z,s[6]=Mr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],x=n[2],y=n[6],m=n[10],p=n[14],M=n[3],v=n[7],S=n[11],E=n[15],I=s[0],P=s[4],H=s[8],st=s[12],_=s[1],T=s[5],j=s[9],nt=s[13],R=s[2],F=s[6],N=s[10],L=s[14],U=s[3],z=s[7],B=s[11],V=s[15];return r[0]=o*I+a*_+c*R+l*U,r[4]=o*P+a*T+c*F+l*z,r[8]=o*H+a*j+c*N+l*B,r[12]=o*st+a*nt+c*L+l*V,r[1]=h*I+u*_+d*R+f*U,r[5]=h*P+u*T+d*F+f*z,r[9]=h*H+u*j+d*N+f*B,r[13]=h*st+u*nt+d*L+f*V,r[2]=x*I+y*_+m*R+p*U,r[6]=x*P+y*T+m*F+p*z,r[10]=x*H+y*j+m*N+p*B,r[14]=x*st+y*nt+m*L+p*V,r[3]=M*I+v*_+S*R+E*U,r[7]=M*P+v*T+S*F+E*z,r[11]=M*H+v*j+S*N+E*B,r[15]=M*st+v*nt+S*L+E*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],x=t[3],y=t[7],m=t[11],p=t[15];return x*(+r*c*u-s*l*u-r*a*d+n*l*d+s*a*f-n*c*f)+y*(+e*c*f-e*l*d+r*o*d-s*o*f+s*l*h-r*c*h)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*h-n*l*h)+p*(-s*a*h-e*c*u+e*a*d+s*o*u-n*o*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],x=t[12],y=t[13],m=t[14],p=t[15],M=u*m*l-y*d*l+y*c*f-a*m*f-u*c*p+a*d*p,v=x*d*l-h*m*l-x*c*f+o*m*f+h*c*p-o*d*p,S=h*y*l-x*u*l+x*a*f-o*y*f-h*a*p+o*u*p,E=x*u*c-h*y*c-x*a*d+o*y*d+h*a*m-o*u*m,I=e*M+n*v+s*S+r*E;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=M*P,t[1]=(y*d*r-u*m*r-y*s*f+n*m*f+u*s*p-n*d*p)*P,t[2]=(a*m*r-y*c*r+y*s*l-n*m*l-a*s*p+n*c*p)*P,t[3]=(u*c*r-a*d*r-u*s*l+n*d*l+a*s*f-n*c*f)*P,t[4]=v*P,t[5]=(h*m*r-x*d*r+x*s*f-e*m*f-h*s*p+e*d*p)*P,t[6]=(x*c*r-o*m*r-x*s*l+e*m*l+o*s*p-e*c*p)*P,t[7]=(o*d*r-h*c*r+h*s*l-e*d*l-o*s*f+e*c*f)*P,t[8]=S*P,t[9]=(x*u*r-h*y*r-x*n*f+e*y*f+h*n*p-e*u*p)*P,t[10]=(o*y*r-x*a*r+x*n*l-e*y*l-o*n*p+e*a*p)*P,t[11]=(h*a*r-o*u*r-h*n*l+e*u*l+o*n*f-e*a*f)*P,t[12]=E*P,t[13]=(h*y*s-x*u*s+x*n*d-e*y*d-h*n*m+e*u*m)*P,t[14]=(x*a*s-o*y*s-x*n*c+e*y*c+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*c-e*u*c-o*n*d+e*a*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,d=r*l,f=r*h,x=r*u,y=o*h,m=o*u,p=a*u,M=c*l,v=c*h,S=c*u,E=n.x,I=n.y,P=n.z;return s[0]=(1-(y+p))*E,s[1]=(f+S)*E,s[2]=(x-v)*E,s[3]=0,s[4]=(f-S)*I,s[5]=(1-(d+p))*I,s[6]=(m+M)*I,s[7]=0,s[8]=(x+v)*P,s[9]=(m-M)*P,s[10]=(1-(d+y))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),a=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);let l=1/r,h=1/o,u=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ti){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,x;if(a===ti)f=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Kr)f=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ti){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*l,f=(n+s)*h,x,y;if(a===ti)x=(o+r)*u,y=-2*u;else if(a===Kr)x=r*u,y=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=y,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new X,Cn=new Qt,Mf=new X(0,0,0),Sf=new X(1,1,1),gi=new X,Mr=new X,pn=new X,Rl=new Qt,Pl=new ke,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pl.setFromEuler(this),this.setFromQuaternion(Pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var no=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,Il=new X,hs=new ke,Zn=new Qt,Sr=new X,Ys=new X,wf=new X,Tf=new ke,Ll=new X(1,0,0),Ul=new X(0,1,0),Dl=new X(0,0,1),Nl={type:"added"},Ef={type:"removed"},us={type:"childadded",child:null},Qo={type:"childremoved",child:null},Ce=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new X,e=new an,n=new ke,s=new X(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qt},normalMatrix:{value:new Xt}}),this.matrix=new Qt,this.matrixWorld=new Qt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new no,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(Ll,t)}rotateY(t){return this.rotateOnAxis(Ul,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Il.copy(t).applyQuaternion(this.quaternion),this.position.add(Il.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ll,t)}translateY(t){return this.translateOnAxis(Ul,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Sr.copy(t):Sr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Ys,Sr,this.up):Zn.lookAt(Sr,Ys,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Zn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nl),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ef),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nl),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ys,Tf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),f=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new X(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Rn=new X,Jn=new X,ta=new X,$n=new X,fs=new X,ds=new X,Fl=new X,ea=new X,na=new X,ia=new X,sa=new Se,ra=new Se,oa=new Se,Xi=class i{constructor(t=new X,e=new X,n=new X){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Rn.subVectors(t,e),s.cross(Rn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Rn.subVectors(s,e),Jn.subVectors(n,e),ta.subVectors(t,e);let o=Rn.dot(Rn),a=Rn.dot(Jn),c=Rn.dot(ta),l=Jn.dot(Jn),h=Jn.dot(ta),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,x=(o*h-a*c)*d;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,n,s){return Rn.subVectors(n,e),Jn.subVectors(t,e),Rn.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Rn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;fs.subVectors(s,n),ds.subVectors(r,n),ea.subVectors(t,n);let c=fs.dot(ea),l=ds.dot(ea);if(c<=0&&l<=0)return e.copy(n);na.subVectors(t,s);let h=fs.dot(na),u=ds.dot(na);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(fs,o);ia.subVectors(t,r);let f=fs.dot(ia),x=ds.dot(ia);if(x>=0&&f<=x)return e.copy(r);let y=f*l-c*x;if(y<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ds,a);let m=h*x-f*u;if(m<=0&&u-h>=0&&f-x>=0)return Fl.subVectors(r,s),a=(u-h)/(u-h+(f-x)),e.copy(s).addScaledVector(Fl,a);let p=1/(m+y+d);return o=y*p,a=d*p,e.copy(n).addScaledVector(fs,o).addScaledVector(ds,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},br={h:0,s:0,l:0};function aa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=zn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=ff(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=zn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=zn){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}copyLinearToSRGB(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=zn){return oe.fromWorkingColorSpace(qe.copy(this),t),Math.round(Ye(qe.r*255,0,255))*65536+Math.round(Ye(qe.g*255,0,255))*256+Math.round(Ye(qe.b*255,0,255))}getHexString(t=zn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=zn){oe.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==zn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(br);let n=Go(xi.h,br.h,e),s=Go(xi.s,br.s,e),r=Go(xi.l,br.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Vt;Vt.NAMES=Uh;var Af=0,Ei=class extends wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Mi,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Sa,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ma&&(n.blendSrc=this.blendSrc),this.blendDst!==Sa&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},ri=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new X,wr=new kt,Ze=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=bl,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wr.fromBufferAttribute(this,e),wr.applyMatrix3(t),this.setXY(e,wr.x,wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Gs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Gs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Gs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Gs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Gs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bl&&(t.usage=this.usage),t}};var io=class extends Ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var so=class extends Ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cf=0,yn=new Qt,ca=new Ce,ps=new X,mn=new si,Zs=new si,De=new X,ue=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?so:io)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,n){return yn.makeTranslation(t,e,n),this.applyMatrix4(yn),this}scale(t,e,n){return yn.makeScale(t,e,n),this.applyMatrix4(yn),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(mn.min,Zs.min),mn.expandByPoint(De),De.addVectors(mn.max,Zs.max),mn.expandByPoint(De)):(mn.expandByPoint(Zs.min),mn.expandByPoint(Zs.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)De.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(t,l),De.add(ps)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let H=0;H<n.count;H++)a[H]=new X,c[H]=new X;let l=new X,h=new X,u=new X,d=new kt,f=new kt,x=new kt,y=new X,m=new X;function p(H,st,_){l.fromBufferAttribute(n,H),h.fromBufferAttribute(n,st),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,H),f.fromBufferAttribute(r,st),x.fromBufferAttribute(r,_),h.sub(l),u.sub(l),f.sub(d),x.sub(d);let T=1/(f.x*x.y-x.x*f.y);isFinite(T)&&(y.copy(h).multiplyScalar(x.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(T),a[H].add(y),a[st].add(y),a[_].add(y),c[H].add(m),c[st].add(m),c[_].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let H=0,st=M.length;H<st;++H){let _=M[H],T=_.start,j=_.count;for(let nt=T,R=T+j;nt<R;nt+=3)p(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}let v=new X,S=new X,E=new X,I=new X;function P(H){E.fromBufferAttribute(s,H),I.copy(E);let st=a[H];v.copy(st),v.sub(E.multiplyScalar(E.dot(st))).normalize(),S.crossVectors(I,st);let T=S.dot(c[H])<0?-1:1;o.setXYZW(H,v.x,v.y,v.z,T)}for(let H=0,st=M.length;H<st;++H){let _=M[H],T=_.start,j=_.count;for(let nt=T,R=T+j;nt<R;nt+=3)P(t.getX(nt+0)),P(t.getX(nt+1)),P(t.getX(nt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,c=new X,l=new X,h=new X,u=new X;if(t)for(let d=0,f=t.count;d<f;d+=3){let x=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,x=0;for(let y=0,m=c.length;y<m;y++){a.isInterleavedBufferAttribute?f=c[y]*a.data.stride+a.offset:f=c[y]*h;for(let p=0;p<h;p++)d[x++]=l[f++]}return new Ze(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ol=new Qt,zi=new eo,Tr=new Ti,Bl=new X,Er=new X,Ar=new X,Cr=new X,la=new X,Rr=new X,zl=new X,Pr=new X,te=class extends Ce{constructor(t=new ue,e=new ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Rr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(la.fromBufferAttribute(u,t),o?Rr.addScaledVector(la,h):Rr.addScaledVector(la.sub(e),h))}e.add(Rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(r),zi.copy(t.ray).recast(t.near),!(Tr.containsPoint(zi.origin)===!1&&(zi.intersectSphere(Tr,Bl)===null||zi.origin.distanceToSquared(Bl)>(t.far-t.near)**2))&&(Ol.copy(r).invert(),zi.copy(t.ray).applyMatrix4(Ol),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,E=v;S<E;S+=3){let I=a.getX(S),P=a.getX(S+1),H=a.getX(S+2);s=Ir(this,p,t,n,l,h,u,I,P,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(a.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let M=a.getX(m),v=a.getX(m+1),S=a.getX(m+2);s=Ir(this,o,t,n,l,h,u,M,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],p=o[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let S=M,E=v;S<E;S+=3){let I=S,P=S+1,H=S+2;s=Ir(this,p,t,n,l,h,u,I,P,H),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let m=x,p=y;m<p;m+=3){let M=m,v=m+1,S=m+2;s=Ir(this,o,t,n,l,h,u,M,v,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Rf(i,t,e,n,s,r,o,a){let c;if(t.side===on?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bi,a),c===null)return null;Pr.copy(a),Pr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Pr);return l<e.near||l>e.far?null:{distance:l,point:Pr.clone(),object:i}}function Ir(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Er),i.getVertexPosition(c,Ar),i.getVertexPosition(l,Cr);let h=Rf(i,t,e,n,Er,Ar,Cr,zl);if(h){let u=new X;Xi.getBarycoord(zl,Er,Ar,Cr,u),s&&(h.uv=Xi.getInterpolatedAttribute(s,a,c,l,u,new kt)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,a,c,l,u,new kt)),o&&(h.normal=Xi.getInterpolatedAttribute(o,a,c,l,u,new X),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new X,materialIndex:0};Xi.getNormal(Er,Ar,Cr,d.normal),h.face=d,h.barycoord=u}return h}var Ji=class i extends ue{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;x("z","y","x",-1,-1,n,e,t,o,r,0),x("z","y","x",1,-1,n,e,-t,o,r,1),x("x","z","y",1,1,t,n,e,s,o,2),x("x","z","y",1,-1,t,n,-e,s,o,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function x(y,m,p,M,v,S,E,I,P,H,st){let _=S/P,T=E/H,j=S/2,nt=E/2,R=I/2,F=P+1,N=H+1,L=0,U=0,z=new X;for(let B=0;B<N;B++){let V=B*T-nt;for(let it=0;it<F;it++){let dt=it*_-j;z[y]=dt*M,z[m]=V*v,z[p]=R,l.push(z.x,z.y,z.z),z[y]=0,z[m]=0,z[p]=I>0?1:-1,h.push(z.x,z.y,z.z),u.push(it/P),u.push(1-B/H),L+=1}}for(let B=0;B<H;B++)for(let V=0;V<P;V++){let it=d+V+F*B,dt=d+V+F*(B+1),G=d+(V+1)+F*(B+1),w=d+(V+1)+F*B;c.push(it,dt,w),c.push(dt,G,w),U+=6}a.addGroup(f,U,st),f+=U,d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Pf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Dh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var If={clone:Cs,merge:je},Lf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Uf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,be=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lf,this.fragmentShader=Uf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Pf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ro=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qt,this.projectionMatrix=new Qt,this.projectionMatrixInverse=new Qt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new X,kl=new kt,Vl=new kt,ze=class extends ro{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ho*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return oc*2*Math.atan(Math.tan(Ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,kl,Vl),e.subVectors(Vl,kl)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ho*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ms=-90,gs=1,hc=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(ms,gs,t,e);s.layers=this.layers,this.add(s);let r=new ze(ms,gs,t,e);r.layers=this.layers,this.add(r);let o=new ze(ms,gs,t,e);o.layers=this.layers,this.add(o);let a=new ze(ms,gs,t,e);a.layers=this.layers,this.add(a);let c=new ze(ms,gs,t,e);c.layers=this.layers,this.add(c);let l=new ze(ms,gs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=y,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},oo=class extends xn{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ws,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},uc=class extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new be({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:yi});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=gn),new hc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},ha=new X,Df=new X,Nf=new Xt,jn=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ha.subVectors(n,e).cross(Df.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ha),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nf.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ki=new Ti,Lr=new X,ir=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,o=new jn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],x=s[9],y=s[10],m=s[11],p=s[12],M=s[13],v=s[14],S=s[15];if(n[0].setComponents(c-r,d-l,m-f,S-p).normalize(),n[1].setComponents(c+r,d+l,m+f,S+p).normalize(),n[2].setComponents(c+o,d+h,m+x,S+M).normalize(),n[3].setComponents(c-o,d-h,m-x,S-M).normalize(),n[4].setComponents(c-a,d-u,m-y,S-v).normalize(),e===ti)n[5].setComponents(c+a,d+u,m+y,S+v).normalize();else if(e===Kr)n[5].setComponents(a,u,y,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ki.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ki.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ki)}intersectsSprite(t){return ki.center.set(0,0,0),ki.radius=.7071067811865476,ki.applyMatrix4(t.matrixWorld),this.intersectsSphere(ki)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lr.x=s.normal.x>0?t.max.x:t.min.x,Lr.y=s.normal.y>0?t.max.y:t.min.y,Lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Nh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Ff(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((f,x)=>f.start-x.start);let d=0;for(let f=1;f<u.length;f++){let x=u[d],y=u[f];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,u[d]=y)}u.length=d+1;for(let f=0,x=u.length;f<x;f++){let y=u[f];i.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Mn=class i extends ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,d=e/c,f=[],x=[],y=[],m=[];for(let p=0;p<h;p++){let M=p*d-o;for(let v=0;v<l;v++){let S=v*u-r;x.push(S,-M,0),y.push(0,0,1),m.push(v/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let M=0;M<a;M++){let v=M+l*p,S=M+l*(p+1),E=M+1+l*(p+1),I=M+1+l*p;f.push(v,S,I),f.push(S,E,I)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$f=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,od=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cd=`vec3 transformedNormal = objectNormal;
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
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",pd=`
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
}`,md=`#ifdef USE_ENVMAP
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
#endif`,gd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xd=`#ifdef USE_ENVMAP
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
#endif`,_d=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Td=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ed=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cd=`uniform bool receiveShadow;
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
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Pd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Id=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ld=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dd=`PhysicalMaterial material;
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
#endif`,Nd=`struct PhysicalMaterial {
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
}`,Fd=`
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
#endif`,Od=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jd=`#ifdef USE_MORPHTARGETS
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
#endif`,Qd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ap=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,cm=`#define TOON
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
}`,lm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,fm=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Of,alphahash_pars_fragment:Bf,alphamap_fragment:zf,alphamap_pars_fragment:kf,alphatest_fragment:Vf,alphatest_pars_fragment:Hf,aomap_fragment:Gf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:qf,begin_vertex:Yf,beginnormal_vertex:Zf,bsdfs:Jf,iridescence_fragment:$f,bumpmap_pars_fragment:Kf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:td,clipping_planes_vertex:ed,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:od,cube_uv_reflection_fragment:ad,defaultnormal_vertex:cd,displacementmap_pars_vertex:ld,displacementmap_vertex:hd,emissivemap_fragment:ud,emissivemap_pars_fragment:fd,colorspace_fragment:dd,colorspace_pars_fragment:pd,envmap_fragment:md,envmap_common_pars_fragment:gd,envmap_pars_fragment:xd,envmap_pars_vertex:_d,envmap_physical_pars_fragment:Rd,envmap_vertex:vd,fog_vertex:yd,fog_pars_vertex:Md,fog_fragment:Sd,fog_pars_fragment:bd,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Td,lights_lambert_fragment:Ed,lights_lambert_pars_fragment:Ad,lights_pars_begin:Cd,lights_toon_fragment:Pd,lights_toon_pars_fragment:Id,lights_phong_fragment:Ld,lights_phong_pars_fragment:Ud,lights_physical_fragment:Dd,lights_physical_pars_fragment:Nd,lights_fragment_begin:Fd,lights_fragment_maps:Od,lights_fragment_end:Bd,logdepthbuf_fragment:zd,logdepthbuf_pars_fragment:kd,logdepthbuf_pars_vertex:Vd,logdepthbuf_vertex:Hd,map_fragment:Gd,map_pars_fragment:Wd,map_particle_fragment:Xd,map_particle_pars_fragment:qd,metalnessmap_fragment:Yd,metalnessmap_pars_fragment:Zd,morphinstance_vertex:Jd,morphcolor_vertex:$d,morphnormal_vertex:Kd,morphtarget_pars_vertex:jd,morphtarget_vertex:Qd,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:cp,iridescence_pars_fragment:lp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:dp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:vp,shadowmap_vertex:yp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:bp,skinning_vertex:wp,skinnormal_vertex:Tp,specularmap_fragment:Ep,specularmap_pars_fragment:Ap,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Pp,transmission_pars_fragment:Ip,uv_pars_fragment:Lp,uv_pars_vertex:Up,uv_vertex:Dp,worldpos_vertex:Np,background_vert:Fp,background_frag:Op,backgroundCube_vert:Bp,backgroundCube_frag:zp,cube_vert:kp,cube_frag:Vp,depth_vert:Hp,depth_frag:Gp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:qp,equirect_frag:Yp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:$p,meshbasic_frag:Kp,meshlambert_vert:jp,meshlambert_frag:Qp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:om,meshphysical_frag:am,meshtoon_vert:cm,meshtoon_frag:lm,points_vert:hm,points_frag:um,shadow_vert:fm,shadow_frag:dm,sprite_vert:pm,sprite_frag:mm},Ut={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},kn={basic:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:je([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:je([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:je([Ut.points,Ut.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:je([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:je([Ut.common,Ut.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:je([Ut.sprite,Ut.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:je([Ut.common,Ut.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:je([Ut.lights,Ut.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};kn.physical={uniforms:je([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ur={r:0,b:0,g:0},Vi=new an,gm=new Qt;function xm(i,t,e,n,s,r,o){let a=new Vt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function x(M){let v=M.isScene===!0?M.background:null;return v&&v.isTexture&&(v=(M.backgroundBlurriness>0?e:t).get(v)),v}function y(M){let v=!1,S=x(M);S===null?p(a,c):S&&S.isColor&&(p(S,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,v){let S=x(v);S&&(S.isCubeTexture||S.mapping===Ao)?(h===void 0&&(h=new te(new Ji(1,1,1),new be({name:"BackgroundCubeMaterial",uniforms:Cs(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Vi.copy(v.backgroundRotation),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Vi)),h.material.toneMapped=oe.getTransfer(S.colorSpace)!==pe,(u!==S||d!==S.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new te(new Mn(2,2),new be({name:"BackgroundMaterial",uniforms:Cs(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=oe.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(u!==S||d!==S.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=S,d=S.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,v){M.getRGB(Ur,Dh(i)),n.buffers.color.setClear(Ur.r,Ur.g,Ur.b,v,o)}return{getClearColor:function(){return a},setClearColor:function(M,v=1){a.set(M),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,p(a,c)},render:y,addToRenderList:m}}function _m(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(_,T,j,nt,R){let F=!1,N=u(nt,j,T);r!==N&&(r=N,l(r.object)),F=f(_,nt,j,R),F&&x(_,nt,j,R),R!==null&&t.update(R,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(_,T,j,nt),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(R).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,T,j){let nt=j.wireframe===!0,R=n[_.id];R===void 0&&(R={},n[_.id]=R);let F=R[T.id];F===void 0&&(F={},R[T.id]=F);let N=F[nt];return N===void 0&&(N=d(c()),F[nt]=N),N}function d(_){let T=[],j=[],nt=[];for(let R=0;R<e;R++)T[R]=0,j[R]=0,nt[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:j,attributeDivisors:nt,object:_,attributes:{},index:null}}function f(_,T,j,nt){let R=r.attributes,F=T.attributes,N=0,L=j.getAttributes();for(let U in L)if(L[U].location>=0){let B=R[U],V=F[U];if(V===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(V=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(V=_.instanceColor)),B===void 0||B.attribute!==V||V&&B.data!==V.data)return!0;N++}return r.attributesNum!==N||r.index!==nt}function x(_,T,j,nt){let R={},F=T.attributes,N=0,L=j.getAttributes();for(let U in L)if(L[U].location>=0){let B=F[U];B===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(B=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(B=_.instanceColor));let V={};V.attribute=B,B&&B.data&&(V.data=B.data),R[U]=V,N++}r.attributes=R,r.attributesNum=N,r.index=nt}function y(){let _=r.newAttributes;for(let T=0,j=_.length;T<j;T++)_[T]=0}function m(_){p(_,0)}function p(_,T){let j=r.newAttributes,nt=r.enabledAttributes,R=r.attributeDivisors;j[_]=1,nt[_]===0&&(i.enableVertexAttribArray(_),nt[_]=1),R[_]!==T&&(i.vertexAttribDivisor(_,T),R[_]=T)}function M(){let _=r.newAttributes,T=r.enabledAttributes;for(let j=0,nt=T.length;j<nt;j++)T[j]!==_[j]&&(i.disableVertexAttribArray(j),T[j]=0)}function v(_,T,j,nt,R,F,N){N===!0?i.vertexAttribIPointer(_,T,j,R,F):i.vertexAttribPointer(_,T,j,nt,R,F)}function S(_,T,j,nt){y();let R=nt.attributes,F=j.getAttributes(),N=T.defaultAttributeValues;for(let L in F){let U=F[L];if(U.location>=0){let z=R[L];if(z===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(z=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(z=_.instanceColor)),z!==void 0){let B=z.normalized,V=z.itemSize,it=t.get(z);if(it===void 0)continue;let dt=it.buffer,G=it.type,w=it.bytesPerElement,W=G===i.INT||G===i.UNSIGNED_INT||z.gpuType===Wc;if(z.isInterleavedBufferAttribute){let q=z.data,ct=q.stride,bt=z.offset;if(q.isInstancedInterleavedBuffer){for(let Rt=0;Rt<U.locationSize;Rt++)p(U.location+Rt,q.meshPerAttribute);_.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let Rt=0;Rt<U.locationSize;Rt++)m(U.location+Rt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let Rt=0;Rt<U.locationSize;Rt++)v(U.location+Rt,V/U.locationSize,G,B,ct*w,(bt+V/U.locationSize*Rt)*w,W)}else{if(z.isInstancedBufferAttribute){for(let q=0;q<U.locationSize;q++)p(U.location+q,z.meshPerAttribute);_.isInstancedMesh!==!0&&nt._maxInstanceCount===void 0&&(nt._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let q=0;q<U.locationSize;q++)m(U.location+q);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let q=0;q<U.locationSize;q++)v(U.location+q,V/U.locationSize,G,B,V*w,V/U.locationSize*q*w,W)}}else if(N!==void 0){let B=N[L];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(U.location,B);break;case 3:i.vertexAttrib3fv(U.location,B);break;case 4:i.vertexAttrib4fv(U.location,B);break;default:i.vertexAttrib1fv(U.location,B)}}}}M()}function E(){H();for(let _ in n){let T=n[_];for(let j in T){let nt=T[j];for(let R in nt)h(nt[R].object),delete nt[R];delete T[j]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;let T=n[_.id];for(let j in T){let nt=T[j];for(let R in nt)h(nt[R].object),delete nt[R];delete T[j]}delete n[_.id]}function P(_){for(let T in n){let j=n[T];if(j[_.id]===void 0)continue;let nt=j[_.id];for(let R in nt)h(nt[R].object),delete nt[R];delete j[_.id]}}function H(){st(),o=!0,r!==s&&(r=s,l(r.object))}function st(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:H,resetDefaultState:st,dispose:E,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:y,enableAttribute:m,disableUnusedAttributes:M}}function vm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function a(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let f=0;for(let x=0;x<u;x++)f+=h[x];e.update(f,n,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)o(l[x],h[x],d[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let x=0;for(let y=0;y<u;y++)x+=h[y];for(let y=0;y<d.length;y++)e.update(x,n,d[y])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ym(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==In&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){let H=P===or&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ni&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Vn&&!H)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(d===!0){let P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=x>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:S,vertexTextures:E,maxSamples:I}}function Mm(i){let t=this,e=null,n=0,s=!1,r=!1,o=new jn,a=new Xt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let x=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||x===null||x.length===0||r&&!m)r?h(null):l();else{let M=r?0:n,v=M*4,S=p.clippingState||null;c.value=S,S=h(x,d,v,f);for(let E=0;E!==v;++E)S[E]=e[E];p.clippingState=S,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,x){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=c.value,x!==!0||m===null){let p=f+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,S=f;v!==y;++v,S+=4)o.copy(u[v]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}function Sm(i){let t=new WeakMap;function e(o,a){return a===Pa?o.mapping=ws:a===Ia&&(o.mapping=Ts),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Pa||a===Ia)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new uc(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ao=class extends ro{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vs=4,Hl=[.125,.215,.35,.446,.526,.582],qi=20,ua=new ao,Gl=new Vt,fa=null,da=0,pa=0,ma=!1,Gi=(1+Math.sqrt(5))/2,xs=1/Gi,Wl=[new X(-Gi,xs,0),new X(Gi,xs,0),new X(-xs,0,Gi),new X(xs,0,Gi),new X(0,Gi,-xs),new X(0,Gi,xs),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ql(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fa,da,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ws||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fa=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:or,format:In,colorSpace:Ii,depthBuffer:!1},s=Xl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Xl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=wm(r,t,e)}return s}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,n,s){let a=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Gl),h.toneMapping=Si,h.autoClear=!1;let f=new ri({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),x=new te(new Ji,f),y=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,y=!0):(f.color.copy(Gl),y=!0);for(let p=0;p<6;p++){let M=p%3;M===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):M===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let v=this._cubeSize;Dr(s,M*v,p>2?v:0,v,v),h.setRenderTarget(s),y&&h.render(x,a),h.render(t,a)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ws||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ql());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;Dr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,ua)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Wl[(s-r-1)%Wl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new te(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*qi-1),y=r/x,m=isFinite(r)?1+Math.floor(h*y):qi;m>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${qi}`);let p=[],M=0;for(let P=0;P<qi;++P){let H=P/y,st=Math.exp(-H*H/2);p.push(st),P===0?M+=st:P<m&&(M+=2*st)}for(let P=0;P<p.length;P++)p[P]=p[P]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=x,d.mipInt.value=v-n;let S=this._sizeLods[s],E=3*S*(s>v-vs?s-v+vs:0),I=4*(this._cubeSize-S);Dr(e,E,I,3*S,2*S),c.setRenderTarget(e),c.render(u,ua)}};function bm(i){let t=[],e=[],n=[],s=i,r=i-vs+1+Hl.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-vs?c=Hl[o-i+vs-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,x=6,y=3,m=2,p=1,M=new Float32Array(y*x*f),v=new Float32Array(m*x*f),S=new Float32Array(p*x*f);for(let I=0;I<f;I++){let P=I%3*2/3-1,H=I>2?0:-1,st=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];M.set(st,y*x*I),v.set(d,m*x*I);let _=[I,I,I,I,I,I];S.set(_,p*x*I)}let E=new ue;E.setAttribute("position",new Ze(M,y)),E.setAttribute("uv",new Ze(v,m)),E.setAttribute("faceIndex",new Ze(S,p)),t.push(E),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Xl(i,t,e){let n=new ii(i,t,e);return n.texture.mapping=Ao,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function wm(i,t,e){let n=new Float32Array(qi),s=new X(0,1,0);return new be({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function ql(){return new be({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Qc(),fragmentShader:`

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
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Yl(){return new be({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Qc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:yi,depthTest:!1,depthWrite:!1})}function Qc(){return`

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
	`}function Tm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Pa||c===Ia,h=c===ws||c===Ts;if(l||h){let u=t.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new co(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new co(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let y=d.morphAttributes[x];for(let m=0,p=y.length;m<p;m++)t.remove(y[m])}d.removeEventListener("dispose",o),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let x in d)t.update(d[x],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let x in f){let y=f[x];for(let m=0,p=y.length;m<p;m++)t.update(y[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,x=u.attributes.position,y=0;if(f!==null){let M=f.array;y=f.version;for(let v=0,S=M.length;v<S;v+=3){let E=M[v+0],I=M[v+1],P=M[v+2];d.push(E,I,I,P,P,E)}}else if(x!==void 0){let M=x.array;y=x.version;for(let v=0,S=M.length/3-1;v<S;v+=3){let E=v+0,I=v+1,P=v+2;d.push(E,I,I,P,P,E)}}else return;let m=new(Lh(d)?so:io)(d,1);m.version=y;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Cm(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,f){i.drawElements(n,f,r,d*o),e.update(f,n,1)}function l(d,f,x){x!==0&&(i.drawElementsInstanced(n,f,r,d*o,x),e.update(f,n,x))}function h(d,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,x);let m=0;for(let p=0;p<x;p++)m+=f[p];e.update(m,n,1)}function u(d,f,x,y){if(x===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],y[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,y,0,x);let p=0;for(let M=0;M<x;M++)p+=f[M];for(let M=0;M<y.length;M++)e.update(p,n,y[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Pm(i,t,e){let n=new WeakMap,s=new Se;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let st=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",st)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],v=0;f===!0&&(v=1),x===!0&&(v=2),y===!0&&(v=3);let S=a.attributes.position.count*v,E=1;S>t.maxTextureSize&&(E=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let I=new Float32Array(S*E*4*u),P=new to(I,S,E,u);P.type=Vn,P.needsUpdate=!0;let H=v*4;for(let _=0;_<u;_++){let T=m[_],j=p[_],nt=M[_],R=S*E*4*_;for(let F=0;F<T.count;F++){let N=F*H;f===!0&&(s.fromBufferAttribute(T,F),I[R+N+0]=s.x,I[R+N+1]=s.y,I[R+N+2]=s.z,I[R+N+3]=0),x===!0&&(s.fromBufferAttribute(j,F),I[R+N+4]=s.x,I[R+N+5]=s.y,I[R+N+6]=s.z,I[R+N+7]=0),y===!0&&(s.fromBufferAttribute(nt,F),I[R+N+8]=s.x,I[R+N+9]=s.y,I[R+N+10]=s.z,I[R+N+11]=nt.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new kt(S,E)},n.set(a,d),a.addEventListener("dispose",st)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Im(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var lo=class extends xn{constructor(t,e,n,s,r,o,a,c,l,h=ys){if(h!==ys&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ys&&(n=Zi),n===void 0&&h===As&&(n=Es),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Fh=new xn,Zl=new lo(1,1),Oh=new to,Bh=new lc,zh=new oo,Jl=[],$l=[],Kl=new Float32Array(16),jl=new Float32Array(9),Ql=new Float32Array(4);function Ns(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Jl[s];if(r===void 0&&(r=new Float32Array(s),Jl[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ro(i,t){let e=$l[t];e===void 0&&(e=new Int32Array(t),$l[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Pe(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Pe(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Pe(e,t)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;Ql.set(n),i.uniformMatrix2fv(this.addr,!1,Ql),Pe(e,n)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;jl.set(n),i.uniformMatrix3fv(this.addr,!1,jl),Pe(e,n)}}function Bm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Re(e,n))return;Kl.set(n),i.uniformMatrix4fv(this.addr,!1,Kl),Pe(e,n)}}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Pe(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Pe(e,t)}}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Pe(e,t)}}function Gm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Pe(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Pe(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Pe(e,t)}}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Zl.compareFunction=Ih,r=Zl):r=Fh,e.setTexture2D(t||r,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bh,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zh,s)}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Oh,s)}function Km(i){switch(i){case 5126:return Lm;case 35664:return Um;case 35665:return Dm;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return zm;case 35667:case 35671:return km;case 35668:case 35672:return Vm;case 35669:case 35673:return Hm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return $m}}function jm(i,t){i.uniform1fv(this.addr,t)}function Qm(i,t){let e=Ns(t,this.size,2);i.uniform2fv(this.addr,e)}function t0(i,t){let e=Ns(t,this.size,3);i.uniform3fv(this.addr,e)}function e0(i,t){let e=Ns(t,this.size,4);i.uniform4fv(this.addr,e)}function n0(i,t){let e=Ns(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function i0(i,t){let e=Ns(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function s0(i,t){let e=Ns(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function r0(i,t){i.uniform1iv(this.addr,t)}function o0(i,t){i.uniform2iv(this.addr,t)}function a0(i,t){i.uniform3iv(this.addr,t)}function c0(i,t){i.uniform4iv(this.addr,t)}function l0(i,t){i.uniform1uiv(this.addr,t)}function h0(i,t){i.uniform2uiv(this.addr,t)}function u0(i,t){i.uniform3uiv(this.addr,t)}function f0(i,t){i.uniform4uiv(this.addr,t)}function d0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Fh,r[o])}function p0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Bh,r[o])}function m0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||zh,r[o])}function g0(i,t,e){let n=this.cache,s=t.length,r=Ro(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Oh,r[o])}function x0(i){switch(i){case 5126:return jm;case 35664:return Qm;case 35665:return t0;case 35666:return e0;case 35674:return n0;case 35675:return i0;case 35676:return s0;case 5124:case 35670:return r0;case 35667:case 35671:return o0;case 35668:case 35672:return a0;case 35669:case 35673:return c0;case 5125:return l0;case 36294:return h0;case 36295:return u0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return d0;case 35679:case 36299:case 36307:return p0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}var fc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Km(e.type)}},dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=x0(e.type)}},pc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},ga=/(\w+)(\])?(\[|\.)?/g;function th(i,t){i.seq.push(t),i.map[t.id]=t}function _0(i,t,e){let n=i.name,s=n.length;for(ga.lastIndex=0;;){let r=ga.exec(n),o=ga.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){th(e,l===void 0?new fc(a,i,t):new dc(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new pc(a),th(e,u)),e=u}}}var Ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_0(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function eh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v0=37297,y0=0;function M0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function S0(i){let t=oe.getPrimaries(oe.workingColorSpace),e=oe.getPrimaries(i),n;switch(t===e?n="":t===$r&&e===Jr?n="LinearDisplayP3ToLinearSRGB":t===Jr&&e===$r&&(n="LinearSRGBToLinearDisplayP3"),i){case Ii:case Co:return[n,"LinearTransferOETF"];case zn:case Kc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function nh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+M0(i.getShaderSource(t),o)}else return s}function b0(i,t){let e=S0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function w0(i,t){let e;switch(t){case Yu:e="Linear";break;case Zu:e="Reinhard";break;case Ju:e="Cineon";break;case $u:e="ACESFilmic";break;case ju:e="AgX";break;case Qu:e="Neutral";break;case Ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nr=new X;function T0(){oe.getLuminanceCoefficients(Nr);let i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function A0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Ks(i){return i!==""}function ih(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R0=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(i){return i.replace(R0,I0)}var P0=new Map;function I0(i,t){let e=Zt[t];if(e===void 0){let n=P0.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mc(e)}var L0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(i){return i.replace(L0,U0)}function U0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function D0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ws:case Ts:t="ENVMAP_TYPE_CUBE";break;case Ao:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ts&&(t="ENVMAP_MODE_REFRACTION"),t}function O0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Xu:t="ENVMAP_BLENDING_MIX";break;case qu:t="ENVMAP_BLENDING_ADD";break}return t}function B0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function z0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=D0(e),l=N0(e),h=F0(e),u=O0(e),d=B0(e),f=E0(e),x=A0(r),y=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ks).join(`
`),p.length>0&&(p+=`
`)):(m=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),p=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Si?w0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,b0("linearToOutputTexel",e.outputColorSpace),T0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),o=mc(o),o=ih(o,e),o=sh(o,e),a=mc(a),a=ih(a,e),a=sh(a,e),o=rh(o),a=rh(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===wl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+o,S=M+p+a,E=eh(s,s.VERTEX_SHADER,v),I=eh(s,s.FRAGMENT_SHADER,S);s.attachShader(y,E),s.attachShader(y,I),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(T){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(y).trim(),nt=s.getShaderInfoLog(E).trim(),R=s.getShaderInfoLog(I).trim(),F=!0,N=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,E,I);else{let L=nh(s,E,"vertex"),U=nh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+j+`
`+L+`
`+U)}else j!==""?console.warn("THREE.WebGLProgram: Program Info Log:",j):(nt===""||R==="")&&(N=!1);N&&(T.diagnostics={runnable:F,programLog:j,vertexShader:{log:nt,prefix:m},fragmentShader:{log:R,prefix:p}})}s.deleteShader(E),s.deleteShader(I),H=new Ss(s,y),st=C0(s,y)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let st;this.getAttributes=function(){return st===void 0&&P(this),st};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(y,v0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=y0++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=E,this.fragmentShader=I,this}var k0=0,gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new xc(t),e.set(t,n)),n}},xc=class{constructor(t){this.id=k0++,this.code=t,this.usedTimes=0}};function V0(i,t,e,n,s,r,o){let a=new no,c=new gc,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.reverseDepthBuffer,f=s.vertexTextures,x=s.precision,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,j,nt,R){let F=nt.fog,N=R.geometry,L=_.isMeshStandardMaterial?nt.environment:null,U=(_.isMeshStandardMaterial?e:t).get(_.envMap||L),z=U&&U.mapping===Ao?U.image.height:null,B=y[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));let V=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,it=V!==void 0?V.length:0,dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let G,w,W,q;if(B){let he=kn[B];G=he.vertexShader,w=he.fragmentShader}else G=_.vertexShader,w=_.fragmentShader,c.update(_),W=c.getVertexShaderID(_),q=c.getFragmentShaderID(_);let ct=i.getRenderTarget(),bt=R.isInstancedMesh===!0,Rt=R.isBatchedMesh===!0,Mt=!!_.map,ht=!!_.matcap,D=!!U,Et=!!_.aoMap,Z=!!_.lightMap,et=!!_.bumpMap,at=!!_.normalMap,wt=!!_.displacementMap,J=!!_.emissiveMap,b=!!_.metalnessMap,g=!!_.roughnessMap,k=_.anisotropy>0,ut=_.clearcoat>0,ft=_.dispersion>0,pt=_.iridescence>0,Lt=_.sheen>0,Tt=_.transmission>0,At=k&&!!_.anisotropyMap,Ht=ut&&!!_.clearcoatMap,Q=ut&&!!_.clearcoatNormalMap,$=ut&&!!_.clearcoatRoughnessMap,xt=pt&&!!_.iridescenceMap,K=pt&&!!_.iridescenceThicknessMap,tt=Lt&&!!_.sheenColorMap,gt=Lt&&!!_.sheenRoughnessMap,vt=!!_.specularMap,It=!!_.specularColorMap,Y=!!_.specularIntensityMap,St=Tt&&!!_.transmissionMap,A=Tt&&!!_.thicknessMap,O=!!_.gradientMap,lt=!!_.alphaMap,yt=_.alphaTest>0,Dt=!!_.alphaHash,Kt=!!_.extensions,ee=Si;_.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(ee=i.toneMapping);let qt={shaderID:B,shaderType:_.type,shaderName:_.name,vertexShader:G,fragmentShader:w,defines:_.defines,customVertexShaderID:W,customFragmentShaderID:q,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Rt,batchingColor:Rt&&R._colorsTexture!==null,instancing:bt,instancingColor:bt&&R.instanceColor!==null,instancingMorph:bt&&R.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?i.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:Ii,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:ht,envMap:D,envMapMode:D&&U.mapping,envMapCubeUVHeight:z,aoMap:Et,lightMap:Z,bumpMap:et,normalMap:at,displacementMap:f&&wt,emissiveMap:J,normalMapObjectSpace:at&&_.normalMapType===sf,normalMapTangentSpace:at&&_.normalMapType===Ph,metalnessMap:b,roughnessMap:g,anisotropy:k,anisotropyMap:At,clearcoat:ut,clearcoatMap:Ht,clearcoatNormalMap:Q,clearcoatRoughnessMap:$,dispersion:ft,iridescence:pt,iridescenceMap:xt,iridescenceThicknessMap:K,sheen:Lt,sheenColorMap:tt,sheenRoughnessMap:gt,specularMap:vt,specularColorMap:It,specularIntensityMap:Y,transmission:Tt,transmissionMap:St,thicknessMap:A,gradientMap:O,opaque:_.transparent===!1&&_.blending===Mi&&_.alphaToCoverage===!1,alphaMap:lt,alphaTest:yt,alphaHash:Dt,combine:_.combine,mapUv:Mt&&m(_.map.channel),aoMapUv:Et&&m(_.aoMap.channel),lightMapUv:Z&&m(_.lightMap.channel),bumpMapUv:et&&m(_.bumpMap.channel),normalMapUv:at&&m(_.normalMap.channel),displacementMapUv:wt&&m(_.displacementMap.channel),emissiveMapUv:J&&m(_.emissiveMap.channel),metalnessMapUv:b&&m(_.metalnessMap.channel),roughnessMapUv:g&&m(_.roughnessMap.channel),anisotropyMapUv:At&&m(_.anisotropyMap.channel),clearcoatMapUv:Ht&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:Q&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:K&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:gt&&m(_.sheenRoughnessMap.channel),specularMapUv:vt&&m(_.specularMap.channel),specularColorMapUv:It&&m(_.specularColorMap.channel),specularIntensityMapUv:Y&&m(_.specularIntensityMap.channel),transmissionMapUv:St&&m(_.transmissionMap.channel),thicknessMapUv:A&&m(_.thicknessMap.channel),alphaMapUv:lt&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(at||k),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!N.attributes.uv&&(Mt||lt),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:d,skinning:R.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:it,morphTextureStride:dt,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&j.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&oe.getTransfer(_.map.colorSpace)===pe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Kt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&_.extensions.multiDraw===!0||Rt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function M(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let j in _.defines)T.push(j),T.push(_.defines[j]);return _.isRawShaderMaterial===!1&&(v(T,_),S(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function v(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapCubeUVHeight),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.morphAttributeCount),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function S(_,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reverseDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.alphaToCoverage&&a.enable(20),_.push(a.mask)}function E(_){let T=y[_.type],j;if(T){let nt=kn[T];j=If.clone(nt.uniforms)}else j=_.uniforms;return j}function I(_,T){let j;for(let nt=0,R=h.length;nt<R;nt++){let F=h[nt];if(F.cacheKey===T){j=F,++j.usedTimes;break}}return j===void 0&&(j=new z0(i,T,_,r),h.push(j)),j}function P(_){if(--_.usedTimes===0){let T=h.indexOf(_);h[T]=h[h.length-1],h.pop(),_.destroy()}}function H(_){c.remove(_)}function st(){c.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:E,acquireProgram:I,releaseProgram:P,releaseShaderCache:H,programs:h,dispose:st}}function H0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ch(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,f,x,y,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:x,renderOrder:u.renderOrder,z:y,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=x,p.renderOrder=u.renderOrder,p.z=y,p.group=m),t++,p}function a(u,d,f,x,y,m){let p=o(u,d,f,x,y,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,x,y,m){let p=o(u,d,f,x,y,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||G0),n.length>1&&n.sort(d||ah),s.length>1&&s.sort(d||ah)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function W0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new ch,i.set(n,[o])):s>=r.length?(o=new ch,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function X0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new X,color:new Vt};break;case"SpotLight":e={position:new X,direction:new X,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new X,halfWidth:new X,halfHeight:new X};break}return i[t.id]=e,e}}}function q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y0=0;function Z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J0(i){let t=new X0,e=q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new X);let s=new X,r=new Qt,o=new Qt;function a(l){let h=0,u=0,d=0;for(let st=0;st<9;st++)n.probe[st].set(0,0,0);let f=0,x=0,y=0,m=0,p=0,M=0,v=0,S=0,E=0,I=0,P=0;l.sort(Z0);for(let st=0,_=l.length;st<_;st++){let T=l[st],j=T.color,nt=T.intensity,R=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=j.r*nt,u+=j.g*nt,d+=j.b*nt;else if(T.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(T.sh.coefficients[N],nt);P++}else if(T.isDirectionalLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let L=T.shadow,U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.directionalShadow[f]=U,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=T.shadow.matrix,M++}n.directional[f]=N,f++}else if(T.isSpotLight){let N=t.get(T);N.position.setFromMatrixPosition(T.matrixWorld),N.color.copy(j).multiplyScalar(nt),N.distance=R,N.coneCos=Math.cos(T.angle),N.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),N.decay=T.decay,n.spot[y]=N;let L=T.shadow;if(T.map&&(n.spotLightMap[E]=T.map,E++,L.updateMatrices(T),T.castShadow&&I++),n.spotLightMatrix[y]=L.matrix,T.castShadow){let U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,n.spotShadow[y]=U,n.spotShadowMap[y]=F,S++}y++}else if(T.isRectAreaLight){let N=t.get(T);N.color.copy(j).multiplyScalar(nt),N.halfWidth.set(T.width*.5,0,0),N.halfHeight.set(0,T.height*.5,0),n.rectArea[m]=N,m++}else if(T.isPointLight){let N=t.get(T);if(N.color.copy(T.color).multiplyScalar(T.intensity),N.distance=T.distance,N.decay=T.decay,T.castShadow){let L=T.shadow,U=e.get(T);U.shadowIntensity=L.intensity,U.shadowBias=L.bias,U.shadowNormalBias=L.normalBias,U.shadowRadius=L.radius,U.shadowMapSize=L.mapSize,U.shadowCameraNear=L.camera.near,U.shadowCameraFar=L.camera.far,n.pointShadow[x]=U,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=T.shadow.matrix,v++}n.point[x]=N,x++}else if(T.isHemisphereLight){let N=t.get(T);N.skyColor.copy(T.color).multiplyScalar(nt),N.groundColor.copy(T.groundColor).multiplyScalar(nt),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let H=n.hash;(H.directionalLength!==f||H.pointLength!==x||H.spotLength!==y||H.rectAreaLength!==m||H.hemiLength!==p||H.numDirectionalShadows!==M||H.numPointShadows!==v||H.numSpotShadows!==S||H.numSpotMaps!==E||H.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=S,n.spotShadowMap.length=S,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=S+E-I,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,H.directionalLength=f,H.pointLength=x,H.spotLength=y,H.rectAreaLength=m,H.hemiLength=p,H.numDirectionalShadows=M,H.numPointShadows=v,H.numSpotShadows=S,H.numSpotMaps=E,H.numLightProbes=P,n.version=Y0++)}function c(l,h){let u=0,d=0,f=0,x=0,y=0,m=h.matrixWorldInverse;for(let p=0,M=l.length;p<M;p++){let v=l[p];if(v.isDirectionalLight){let S=n.directional[u];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),u++}else if(v.isSpotLight){let S=n.spot[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),o.identity(),r.copy(v.matrixWorld),r.premultiply(m),o.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let S=n.hemi[y];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),y++}}}return{setup:a,setupView:c,state:n}}function lh(i){let t=new J0(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function $0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new lh(i),t.set(s,[a])):r>=o.length?(a=new lh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var _c=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ef,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vc=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},K0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j0=`uniform sampler2D shadow_pass;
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
}`;function Q0(i,t,e){let n=new ir,s=new kt,r=new kt,o=new Se,a=new _c({depthPacking:nf}),c=new vc,l={},h=e.maxTextureSize,u={[bi]:on,[on]:bi,[Pn]:Pn},d=new be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:K0,fragmentShader:j0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let x=new ue;x.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new te(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(I,P,H){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let st=i.getRenderTarget(),_=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),j=i.state;j.setBlending(yi),j.buffers.color.setClear(1,1,1,1),j.buffers.depth.setTest(!0),j.setScissorTest(!1);let nt=p!==Kn&&this.type===Kn,R=p===Kn&&this.type!==Kn;for(let F=0,N=I.length;F<N;F++){let L=I[F],U=L.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",L,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let z=U.getFrameExtents();if(s.multiply(z),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,U.mapSize.y=r.y)),U.map===null||nt===!0||R===!0){let V=this.type!==Kn?{minFilter:rn,magFilter:rn}:{};U.map!==null&&U.map.dispose(),U.map=new ii(s.x,s.y,V),U.map.texture.name=L.name+".shadowMap",U.camera.updateProjectionMatrix()}i.setRenderTarget(U.map),i.clear();let B=U.getViewportCount();for(let V=0;V<B;V++){let it=U.getViewport(V);o.set(r.x*it.x,r.y*it.y,r.x*it.z,r.y*it.w),j.viewport(o),U.updateMatrices(L,V),n=U.getFrustum(),S(P,H,U.camera,L,this.type)}U.isPointLightShadow!==!0&&this.type===Kn&&M(U,H),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(st,_,T)};function M(I,P){let H=t.update(y);d.defines.VSM_SAMPLES!==I.blurSamples&&(d.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new ii(s.x,s.y)),d.uniforms.shadow_pass.value=I.map.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(P,null,H,d,y,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(P,null,H,f,y,null)}function v(I,P,H,st){let _=null,T=H.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)_=T;else if(_=H.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let j=_.uuid,nt=P.uuid,R=l[j];R===void 0&&(R={},l[j]=R);let F=R[nt];F===void 0&&(F=_.clone(),R[nt]=F,P.addEventListener("dispose",E)),_=F}if(_.visible=P.visible,_.wireframe=P.wireframe,st===Kn?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,H.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let j=i.properties.get(_);j.light=H}return _}function S(I,P,H,st,_){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Kn)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,I.matrixWorld);let nt=t.update(I),R=I.material;if(Array.isArray(R)){let F=nt.groups;for(let N=0,L=F.length;N<L;N++){let U=F[N],z=R[U.materialIndex];if(z&&z.visible){let B=v(I,z,st,_);I.onBeforeShadow(i,I,P,H,nt,B,U),i.renderBufferDirect(H,null,nt,B,I,U),I.onAfterShadow(i,I,P,H,nt,B,U)}}}else if(R.visible){let F=v(I,R,st,_);I.onBeforeShadow(i,I,P,H,nt,F,null),i.renderBufferDirect(H,null,nt,F,I,null),I.onAfterShadow(i,I,P,H,nt,F,null)}}let j=I.children;for(let nt=0,R=j.length;nt<R;nt++)S(j[nt],P,H,st,_)}function E(I){I.target.removeEventListener("dispose",E);for(let H in l){let st=l[H],_=I.target.uuid;_ in st&&(st[_].dispose(),delete st[_])}}}var t1={[ba]:wa,[Ta]:Ca,[Ea]:Ra,[bs]:Aa,[wa]:ba,[Ca]:Ta,[Ra]:Ea,[Aa]:bs};function e1(i){function t(){let Y=!1,St=new Se,A=null,O=new Se(0,0,0,0);return{setMask:function(lt){A!==lt&&!Y&&(i.colorMask(lt,lt,lt,lt),A=lt)},setLocked:function(lt){Y=lt},setClear:function(lt,yt,Dt,Kt,ee){ee===!0&&(lt*=Kt,yt*=Kt,Dt*=Kt),St.set(lt,yt,Dt,Kt),O.equals(St)===!1&&(i.clearColor(lt,yt,Dt,Kt),O.copy(St))},reset:function(){Y=!1,A=null,O.set(-1,0,0,0)}}}function e(){let Y=!1,St=!1,A=null,O=null,lt=null;return{setReversed:function(yt){St=yt},setTest:function(yt){yt?W(i.DEPTH_TEST):q(i.DEPTH_TEST)},setMask:function(yt){A!==yt&&!Y&&(i.depthMask(yt),A=yt)},setFunc:function(yt){if(St&&(yt=t1[yt]),O!==yt){switch(yt){case ba:i.depthFunc(i.NEVER);break;case wa:i.depthFunc(i.ALWAYS);break;case Ta:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case Ea:i.depthFunc(i.EQUAL);break;case Aa:i.depthFunc(i.GEQUAL);break;case Ca:i.depthFunc(i.GREATER);break;case Ra:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=yt}},setLocked:function(yt){Y=yt},setClear:function(yt){lt!==yt&&(i.clearDepth(yt),lt=yt)},reset:function(){Y=!1,A=null,O=null,lt=null}}}function n(){let Y=!1,St=null,A=null,O=null,lt=null,yt=null,Dt=null,Kt=null,ee=null;return{setTest:function(qt){Y||(qt?W(i.STENCIL_TEST):q(i.STENCIL_TEST))},setMask:function(qt){St!==qt&&!Y&&(i.stencilMask(qt),St=qt)},setFunc:function(qt,he,Oe){(A!==qt||O!==he||lt!==Oe)&&(i.stencilFunc(qt,he,Oe),A=qt,O=he,lt=Oe)},setOp:function(qt,he,Oe){(yt!==qt||Dt!==he||Kt!==Oe)&&(i.stencilOp(qt,he,Oe),yt=qt,Dt=he,Kt=Oe)},setLocked:function(qt){Y=qt},setClear:function(qt){ee!==qt&&(i.clearStencil(qt),ee=qt)},reset:function(){Y=!1,St=null,A=null,O=null,lt=null,yt=null,Dt=null,Kt=null,ee=null}}}let s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap,l={},h={},u=new WeakMap,d=[],f=null,x=!1,y=null,m=null,p=null,M=null,v=null,S=null,E=null,I=new Vt(0,0,0),P=0,H=!1,st=null,_=null,T=null,j=null,nt=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,N=0,L=i.getParameter(i.VERSION);L.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(L)[1]),F=N>=1):L.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),F=N>=2);let U=null,z={},B=i.getParameter(i.SCISSOR_BOX),V=i.getParameter(i.VIEWPORT),it=new Se().fromArray(B),dt=new Se().fromArray(V);function G(Y,St,A,O){let lt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(Y,yt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<A;Dt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(St+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return yt}let w={};w[i.TEXTURE_2D]=G(i.TEXTURE_2D,i.TEXTURE_2D,1),w[i.TEXTURE_CUBE_MAP]=G(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),w[i.TEXTURE_2D_ARRAY]=G(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),w[i.TEXTURE_3D]=G(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),W(i.DEPTH_TEST),r.setFunc(bs),Z(!1),et(gl),W(i.CULL_FACE),D(yi);function W(Y){l[Y]!==!0&&(i.enable(Y),l[Y]=!0)}function q(Y){l[Y]!==!1&&(i.disable(Y),l[Y]=!1)}function ct(Y,St){return h[Y]!==St?(i.bindFramebuffer(Y,St),h[Y]=St,Y===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=St),Y===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=St),!0):!1}function bt(Y,St){let A=d,O=!1;if(Y){A=u.get(St),A===void 0&&(A=[],u.set(St,A));let lt=Y.textures;if(A.length!==lt.length||A[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Dt=lt.length;yt<Dt;yt++)A[yt]=i.COLOR_ATTACHMENT0+yt;A.length=lt.length,O=!0}}else A[0]!==i.BACK&&(A[0]=i.BACK,O=!0);O&&i.drawBuffers(A)}function Rt(Y){return f!==Y?(i.useProgram(Y),f=Y,!0):!1}let Mt={[Wi]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};Mt[Pu]=i.MIN,Mt[Iu]=i.MAX;let ht={[Lu]:i.ZERO,[Uu]:i.ONE,[Du]:i.SRC_COLOR,[Ma]:i.SRC_ALPHA,[ku]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[Sa]:i.ONE_MINUS_SRC_ALPHA,[zu]:i.ONE_MINUS_DST_COLOR,[Ou]:i.ONE_MINUS_DST_ALPHA,[Vu]:i.CONSTANT_COLOR,[Hu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(Y,St,A,O,lt,yt,Dt,Kt,ee,qt){if(Y===yi){x===!0&&(q(i.BLEND),x=!1);return}if(x===!1&&(W(i.BLEND),x=!0),Y!==Au){if(Y!==y||qt!==H){if((m!==Wi||v!==Wi)&&(i.blendEquation(i.FUNC_ADD),m=Wi,v=Wi),qt)switch(Y){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case _l:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}p=null,M=null,S=null,E=null,I.set(0,0,0),P=0,y=Y,H=qt}return}lt=lt||St,yt=yt||A,Dt=Dt||O,(St!==m||lt!==v)&&(i.blendEquationSeparate(Mt[St],Mt[lt]),m=St,v=lt),(A!==p||O!==M||yt!==S||Dt!==E)&&(i.blendFuncSeparate(ht[A],ht[O],ht[yt],ht[Dt]),p=A,M=O,S=yt,E=Dt),(Kt.equals(I)===!1||ee!==P)&&(i.blendColor(Kt.r,Kt.g,Kt.b,ee),I.copy(Kt),P=ee),y=Y,H=!1}function Et(Y,St){Y.side===Pn?q(i.CULL_FACE):W(i.CULL_FACE);let A=Y.side===on;St&&(A=!A),Z(A),Y.blending===Mi&&Y.transparent===!1?D(yi):D(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),r.setFunc(Y.depthFunc),r.setTest(Y.depthTest),r.setMask(Y.depthWrite),s.setMask(Y.colorWrite);let O=Y.stencilWrite;o.setTest(O),O&&(o.setMask(Y.stencilWriteMask),o.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),o.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),wt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?W(i.SAMPLE_ALPHA_TO_COVERAGE):q(i.SAMPLE_ALPHA_TO_COVERAGE)}function Z(Y){st!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),st=Y)}function et(Y){Y!==wu?(W(i.CULL_FACE),Y!==_&&(Y===gl?i.cullFace(i.BACK):Y===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):q(i.CULL_FACE),_=Y}function at(Y){Y!==T&&(F&&i.lineWidth(Y),T=Y)}function wt(Y,St,A){Y?(W(i.POLYGON_OFFSET_FILL),(j!==St||nt!==A)&&(i.polygonOffset(St,A),j=St,nt=A)):q(i.POLYGON_OFFSET_FILL)}function J(Y){Y?W(i.SCISSOR_TEST):q(i.SCISSOR_TEST)}function b(Y){Y===void 0&&(Y=i.TEXTURE0+R-1),U!==Y&&(i.activeTexture(Y),U=Y)}function g(Y,St,A){A===void 0&&(U===null?A=i.TEXTURE0+R-1:A=U);let O=z[A];O===void 0&&(O={type:void 0,texture:void 0},z[A]=O),(O.type!==Y||O.texture!==St)&&(U!==A&&(i.activeTexture(A),U=A),i.bindTexture(Y,St||w[Y]),O.type=Y,O.texture=St)}function k(){let Y=z[U];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pt(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Tt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Ht(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function $(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function xt(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function K(Y){it.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),it.copy(Y))}function tt(Y){dt.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),dt.copy(Y))}function gt(Y,St){let A=c.get(St);A===void 0&&(A=new WeakMap,c.set(St,A));let O=A.get(Y);O===void 0&&(O=i.getUniformBlockIndex(St,Y.name),A.set(Y,O))}function vt(Y,St){let O=c.get(St).get(Y);a.get(St)!==O&&(i.uniformBlockBinding(St,O,Y.__bindingPointIndex),a.set(St,O))}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},U=null,z={},h={},u=new WeakMap,d=[],f=null,x=!1,y=null,m=null,p=null,M=null,v=null,S=null,E=null,I=new Vt(0,0,0),P=0,H=!1,st=null,_=null,T=null,j=null,nt=null,it.set(0,0,i.canvas.width,i.canvas.height),dt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:W,disable:q,bindFramebuffer:ct,drawBuffers:bt,useProgram:Rt,setBlending:D,setMaterial:Et,setFlipSided:Z,setCullFace:et,setLineWidth:at,setPolygonOffset:wt,setScissorTest:J,activeTexture:b,bindTexture:g,unbindTexture:k,compressedTexImage2D:ut,compressedTexImage3D:ft,texImage2D:$,texImage3D:xt,updateUBOMapping:gt,uniformBlockBinding:vt,texStorage2D:Ht,texStorage3D:Q,texSubImage2D:pt,texSubImage3D:Lt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:At,scissor:K,viewport:tt,reset:It}}function hh(i,t,e,n){let s=n1(n);switch(e){case wh:return i*t;case Eh:return i*t;case Ah:return i*t*2;case Yc:return i*t/s.components*s.byteLength;case Zc:return i*t/s.components*s.byteLength;case Ch:return i*t*2/s.components*s.byteLength;case Jc:return i*t*2/s.components*s.byteLength;case Th:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case $c:return i*t*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Da:case Fa:return Math.max(i,16)*Math.max(t,8)/4;case Ua:case Na:return Math.max(i,8)*Math.max(t,8)/2;case Oa:case Ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ka:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ja:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xr:case tc:case ec:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Rh:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function n1(i){switch(i){case ni:case Mh:return{byteLength:1,components:1};case nr:case Sh:case or:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Zi:case Wc:case Vn:return{byteLength:4,components:1};case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function i1(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(b,g){return f?new OffscreenCanvas(b,g):jr("canvas")}function y(b,g,k){let ut=1,ft=J(b);if((ft.width>k||ft.height>k)&&(ut=k/Math.max(ft.width,ft.height)),ut<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let pt=Math.floor(ut*ft.width),Lt=Math.floor(ut*ft.height);u===void 0&&(u=x(pt,Lt));let Tt=g?x(pt,Lt):u;return Tt.width=pt,Tt.height=Lt,Tt.getContext("2d").drawImage(b,0,0,pt,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+pt+"x"+Lt+")."),Tt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),b;return b}function m(b){return b.generateMipmaps&&b.minFilter!==rn&&b.minFilter!==gn}function p(b){i.generateMipmap(b)}function M(b,g,k,ut,ft=!1){if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let pt=g;if(g===i.RED&&(k===i.FLOAT&&(pt=i.R32F),k===i.HALF_FLOAT&&(pt=i.R16F),k===i.UNSIGNED_BYTE&&(pt=i.R8)),g===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(pt=i.R8UI),k===i.UNSIGNED_SHORT&&(pt=i.R16UI),k===i.UNSIGNED_INT&&(pt=i.R32UI),k===i.BYTE&&(pt=i.R8I),k===i.SHORT&&(pt=i.R16I),k===i.INT&&(pt=i.R32I)),g===i.RG&&(k===i.FLOAT&&(pt=i.RG32F),k===i.HALF_FLOAT&&(pt=i.RG16F),k===i.UNSIGNED_BYTE&&(pt=i.RG8)),g===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(pt=i.RG8UI),k===i.UNSIGNED_SHORT&&(pt=i.RG16UI),k===i.UNSIGNED_INT&&(pt=i.RG32UI),k===i.BYTE&&(pt=i.RG8I),k===i.SHORT&&(pt=i.RG16I),k===i.INT&&(pt=i.RG32I)),g===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(pt=i.RGB8UI),k===i.UNSIGNED_SHORT&&(pt=i.RGB16UI),k===i.UNSIGNED_INT&&(pt=i.RGB32UI),k===i.BYTE&&(pt=i.RGB8I),k===i.SHORT&&(pt=i.RGB16I),k===i.INT&&(pt=i.RGB32I)),g===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(pt=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(pt=i.RGBA16UI),k===i.UNSIGNED_INT&&(pt=i.RGBA32UI),k===i.BYTE&&(pt=i.RGBA8I),k===i.SHORT&&(pt=i.RGBA16I),k===i.INT&&(pt=i.RGBA32I)),g===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&(pt=i.RGB9_E5),g===i.RGBA){let Lt=ft?Zr:oe.getTransfer(ut);k===i.FLOAT&&(pt=i.RGBA32F),k===i.HALF_FLOAT&&(pt=i.RGBA16F),k===i.UNSIGNED_BYTE&&(pt=Lt===pe?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&(pt=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(pt=i.RGB5_A1)}return(pt===i.R16F||pt===i.R32F||pt===i.RG16F||pt===i.RG32F||pt===i.RGBA16F||pt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function v(b,g){let k;return b?g===null||g===Zi||g===Es?k=i.DEPTH24_STENCIL8:g===Vn?k=i.DEPTH32F_STENCIL8:g===nr&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Zi||g===Es?k=i.DEPTH_COMPONENT24:g===Vn?k=i.DEPTH_COMPONENT32F:g===nr&&(k=i.DEPTH_COMPONENT16),k}function S(b,g){return m(b)===!0||b.isFramebufferTexture&&b.minFilter!==rn&&b.minFilter!==gn?Math.log2(Math.max(g.width,g.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?g.mipmaps.length:1}function E(b){let g=b.target;g.removeEventListener("dispose",E),P(g),g.isVideoTexture&&h.delete(g)}function I(b){let g=b.target;g.removeEventListener("dispose",I),st(g)}function P(b){let g=n.get(b);if(g.__webglInit===void 0)return;let k=b.source,ut=d.get(k);if(ut){let ft=ut[g.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&H(b),Object.keys(ut).length===0&&d.delete(k)}n.remove(b)}function H(b){let g=n.get(b);i.deleteTexture(g.__webglTexture);let k=b.source,ut=d.get(k);delete ut[g.__cacheKey],o.memory.textures--}function st(b){let g=n.get(b);if(b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(g.__webglFramebuffer[ut]))for(let ft=0;ft<g.__webglFramebuffer[ut].length;ft++)i.deleteFramebuffer(g.__webglFramebuffer[ut][ft]);else i.deleteFramebuffer(g.__webglFramebuffer[ut]);g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer[ut])}else{if(Array.isArray(g.__webglFramebuffer))for(let ut=0;ut<g.__webglFramebuffer.length;ut++)i.deleteFramebuffer(g.__webglFramebuffer[ut]);else i.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&i.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&i.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let ut=0;ut<g.__webglColorRenderbuffer.length;ut++)g.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(g.__webglColorRenderbuffer[ut]);g.__webglDepthRenderbuffer&&i.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let k=b.textures;for(let ut=0,ft=k.length;ut<ft;ut++){let pt=n.get(k[ut]);pt.__webglTexture&&(i.deleteTexture(pt.__webglTexture),o.memory.textures--),n.remove(k[ut])}n.remove(b)}let _=0;function T(){_=0}function j(){let b=_;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),_+=1,b}function nt(b){let g=[];return g.push(b.wrapS),g.push(b.wrapT),g.push(b.wrapR||0),g.push(b.magFilter),g.push(b.minFilter),g.push(b.anisotropy),g.push(b.internalFormat),g.push(b.format),g.push(b.type),g.push(b.generateMipmaps),g.push(b.premultiplyAlpha),g.push(b.flipY),g.push(b.unpackAlignment),g.push(b.colorSpace),g.join()}function R(b,g){let k=n.get(b);if(b.isVideoTexture&&at(b),b.isRenderTargetTexture===!1&&b.version>0&&k.__version!==b.version){let ut=b.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{dt(k,b,g);return}}e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+g)}function F(b,g){let k=n.get(b);if(b.version>0&&k.__version!==b.version){dt(k,b,g);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+g)}function N(b,g){let k=n.get(b);if(b.version>0&&k.__version!==b.version){dt(k,b,g);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+g)}function L(b,g){let k=n.get(b);if(b.version>0&&k.__version!==b.version){G(k,b,g);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+g)}let U={[er]:i.REPEAT,[Yi]:i.CLAMP_TO_EDGE,[La]:i.MIRRORED_REPEAT},z={[rn]:i.NEAREST,[tf]:i.NEAREST_MIPMAP_NEAREST,[mr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[ko]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},B={[rf]:i.NEVER,[uf]:i.ALWAYS,[of]:i.LESS,[Ih]:i.LEQUAL,[af]:i.EQUAL,[hf]:i.GEQUAL,[cf]:i.GREATER,[lf]:i.NOTEQUAL};function V(b,g){if(g.type===Vn&&t.has("OES_texture_float_linear")===!1&&(g.magFilter===gn||g.magFilter===ko||g.magFilter===mr||g.magFilter===Qn||g.minFilter===gn||g.minFilter===ko||g.minFilter===mr||g.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(b,i.TEXTURE_WRAP_S,U[g.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,U[g.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,U[g.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,z[g.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,z[g.minFilter]),g.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,B[g.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===rn||g.minFilter!==mr&&g.minFilter!==Qn||g.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||n.get(g).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,s.getMaxAnisotropy())),n.get(g).__currentAnisotropy=g.anisotropy}}}function it(b,g){let k=!1;b.__webglInit===void 0&&(b.__webglInit=!0,g.addEventListener("dispose",E));let ut=g.source,ft=d.get(ut);ft===void 0&&(ft={},d.set(ut,ft));let pt=nt(g);if(pt!==b.__cacheKey){ft[pt]===void 0&&(ft[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),ft[pt].usedTimes++;let Lt=ft[b.__cacheKey];Lt!==void 0&&(ft[b.__cacheKey].usedTimes--,Lt.usedTimes===0&&H(g)),b.__cacheKey=pt,b.__webglTexture=ft[pt].texture}return k}function dt(b,g,k){let ut=i.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),g.isData3DTexture&&(ut=i.TEXTURE_3D);let ft=it(b,g),pt=g.source;e.bindTexture(ut,b.__webglTexture,i.TEXTURE0+k);let Lt=n.get(pt);if(pt.version!==Lt.__version||ft===!0){e.activeTexture(i.TEXTURE0+k);let Tt=oe.getPrimaries(oe.workingColorSpace),At=g.colorSpace===vi?null:oe.getPrimaries(g.colorSpace),Ht=g.colorSpace===vi||Tt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ht);let Q=y(g.image,!1,s.maxTextureSize);Q=wt(g,Q);let $=r.convert(g.format,g.colorSpace),xt=r.convert(g.type),K=M(g.internalFormat,$,xt,g.colorSpace,g.isVideoTexture);V(ut,g);let tt,gt=g.mipmaps,vt=g.isVideoTexture!==!0,It=Lt.__version===void 0||ft===!0,Y=pt.dataReady,St=S(g,Q);if(g.isDepthTexture)K=v(g.format===As,g.type),It&&(vt?e.texStorage2D(i.TEXTURE_2D,1,K,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,K,Q.width,Q.height,0,$,xt,null));else if(g.isDataTexture)if(gt.length>0){vt&&It&&e.texStorage2D(i.TEXTURE_2D,St,K,gt[0].width,gt[0].height);for(let A=0,O=gt.length;A<O;A++)tt=gt[A],vt?Y&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,tt.width,tt.height,$,xt,tt.data):e.texImage2D(i.TEXTURE_2D,A,K,tt.width,tt.height,0,$,xt,tt.data);g.generateMipmaps=!1}else vt?(It&&e.texStorage2D(i.TEXTURE_2D,St,K,Q.width,Q.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,$,xt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,K,Q.width,Q.height,0,$,xt,Q.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){vt&&It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,K,gt[0].width,gt[0].height,Q.depth);for(let A=0,O=gt.length;A<O;A++)if(tt=gt[A],g.format!==In)if($!==null)if(vt){if(Y)if(g.layerUpdates.size>0){let lt=hh(tt.width,tt.height,g.format,g.type);for(let yt of g.layerUpdates){let Dt=tt.data.subarray(yt*lt/tt.data.BYTES_PER_ELEMENT,(yt+1)*lt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,yt,tt.width,tt.height,1,$,Dt,0,0)}g.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,tt.width,tt.height,Q.depth,$,tt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,A,K,tt.width,tt.height,Q.depth,0,tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,A,0,0,0,tt.width,tt.height,Q.depth,$,xt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,A,K,tt.width,tt.height,Q.depth,0,$,xt,tt.data)}else{vt&&It&&e.texStorage2D(i.TEXTURE_2D,St,K,gt[0].width,gt[0].height);for(let A=0,O=gt.length;A<O;A++)tt=gt[A],g.format!==In?$!==null?vt?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,A,0,0,tt.width,tt.height,$,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,A,K,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Y&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,tt.width,tt.height,$,xt,tt.data):e.texImage2D(i.TEXTURE_2D,A,K,tt.width,tt.height,0,$,xt,tt.data)}else if(g.isDataArrayTexture)if(vt){if(It&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,K,Q.width,Q.height,Q.depth),Y)if(g.layerUpdates.size>0){let A=hh(Q.width,Q.height,g.format,g.type);for(let O of g.layerUpdates){let lt=Q.data.subarray(O*A/Q.data.BYTES_PER_ELEMENT,(O+1)*A/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,O,Q.width,Q.height,1,$,xt,lt)}g.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,$,xt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,Q.width,Q.height,Q.depth,0,$,xt,Q.data);else if(g.isData3DTexture)vt?(It&&e.texStorage3D(i.TEXTURE_3D,St,K,Q.width,Q.height,Q.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,$,xt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,K,Q.width,Q.height,Q.depth,0,$,xt,Q.data);else if(g.isFramebufferTexture){if(It)if(vt)e.texStorage2D(i.TEXTURE_2D,St,K,Q.width,Q.height);else{let A=Q.width,O=Q.height;for(let lt=0;lt<St;lt++)e.texImage2D(i.TEXTURE_2D,lt,K,A,O,0,$,xt,null),A>>=1,O>>=1}}else if(gt.length>0){if(vt&&It){let A=J(gt[0]);e.texStorage2D(i.TEXTURE_2D,St,K,A.width,A.height)}for(let A=0,O=gt.length;A<O;A++)tt=gt[A],vt?Y&&e.texSubImage2D(i.TEXTURE_2D,A,0,0,$,xt,tt):e.texImage2D(i.TEXTURE_2D,A,K,$,xt,tt);g.generateMipmaps=!1}else if(vt){if(It){let A=J(Q);e.texStorage2D(i.TEXTURE_2D,St,K,A.width,A.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,$,xt,Q)}else e.texImage2D(i.TEXTURE_2D,0,K,$,xt,Q);m(g)&&p(ut),Lt.__version=pt.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function G(b,g,k){if(g.image.length!==6)return;let ut=it(b,g),ft=g.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+k);let pt=n.get(ft);if(ft.version!==pt.__version||ut===!0){e.activeTexture(i.TEXTURE0+k);let Lt=oe.getPrimaries(oe.workingColorSpace),Tt=g.colorSpace===vi?null:oe.getPrimaries(g.colorSpace),At=g.colorSpace===vi||Lt===Tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,g.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,g.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Ht=g.isCompressedTexture||g.image[0].isCompressedTexture,Q=g.image[0]&&g.image[0].isDataTexture,$=[];for(let O=0;O<6;O++)!Ht&&!Q?$[O]=y(g.image[O],!0,s.maxCubemapSize):$[O]=Q?g.image[O].image:g.image[O],$[O]=wt(g,$[O]);let xt=$[0],K=r.convert(g.format,g.colorSpace),tt=r.convert(g.type),gt=M(g.internalFormat,K,tt,g.colorSpace),vt=g.isVideoTexture!==!0,It=pt.__version===void 0||ut===!0,Y=ft.dataReady,St=S(g,xt);V(i.TEXTURE_CUBE_MAP,g);let A;if(Ht){vt&&It&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,gt,xt.width,xt.height);for(let O=0;O<6;O++){A=$[O].mipmaps;for(let lt=0;lt<A.length;lt++){let yt=A[lt];g.format!==In?K!==null?vt?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt,0,0,yt.width,yt.height,K,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt,gt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt,0,0,yt.width,yt.height,K,tt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt,gt,yt.width,yt.height,0,K,tt,yt.data)}}}else{if(A=g.mipmaps,vt&&It){A.length>0&&St++;let O=J($[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,gt,O.width,O.height)}for(let O=0;O<6;O++)if(Q){vt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,$[O].width,$[O].height,K,tt,$[O].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,gt,$[O].width,$[O].height,0,K,tt,$[O].data);for(let lt=0;lt<A.length;lt++){let Dt=A[lt].image[O].image;vt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt+1,0,0,Dt.width,Dt.height,K,tt,Dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt+1,gt,Dt.width,Dt.height,0,K,tt,Dt.data)}}else{vt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,0,0,K,tt,$[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0,gt,K,tt,$[O]);for(let lt=0;lt<A.length;lt++){let yt=A[lt];vt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt+1,0,0,K,tt,yt.image[O]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+O,lt+1,gt,K,tt,yt.image[O])}}}m(g)&&p(i.TEXTURE_CUBE_MAP),pt.__version=ft.version,g.onUpdate&&g.onUpdate(g)}b.__version=g.version}function w(b,g,k,ut,ft,pt){let Lt=r.convert(k.format,k.colorSpace),Tt=r.convert(k.type),At=M(k.internalFormat,Lt,Tt,k.colorSpace);if(!n.get(g).__hasExternalTextures){let Q=Math.max(1,g.width>>pt),$=Math.max(1,g.height>>pt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,pt,At,Q,$,g.depth,0,Lt,Tt,null):e.texImage2D(ft,pt,At,Q,$,0,Lt,Tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),et(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ft,n.get(k).__webglTexture,0,Z(g)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ft,n.get(k).__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function W(b,g,k){if(i.bindRenderbuffer(i.RENDERBUFFER,b),g.depthBuffer){let ut=g.depthTexture,ft=ut&&ut.isDepthTexture?ut.type:null,pt=v(g.stencilBuffer,ft),Lt=g.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=Z(g);et(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Tt,pt,g.width,g.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,pt,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,pt,g.width,g.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,b)}else{let ut=g.textures;for(let ft=0;ft<ut.length;ft++){let pt=ut[ft],Lt=r.convert(pt.format,pt.colorSpace),Tt=r.convert(pt.type),At=M(pt.internalFormat,Lt,Tt,pt.colorSpace),Ht=Z(g);k&&et(g)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,At,g.width,g.height):et(g)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ht,At,g.width,g.height):i.renderbufferStorage(i.RENDERBUFFER,At,g.width,g.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function q(b,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(g.depthTexture).__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),R(g.depthTexture,0);let ut=n.get(g.depthTexture).__webglTexture,ft=Z(g);if(g.depthTexture.format===ys)et(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ut,0);else if(g.depthTexture.format===As)et(g)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function ct(b){let g=n.get(b),k=b.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==b.depthTexture){let ut=b.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),ut){let ft=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,ut.removeEventListener("dispose",ft)};ut.addEventListener("dispose",ft),g.__depthDisposeCallback=ft}g.__boundDepthTexture=ut}if(b.depthTexture&&!g.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");q(g.__webglFramebuffer,b)}else if(k){g.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer[ut]),g.__webglDepthbuffer[ut]===void 0)g.__webglDepthbuffer[ut]=i.createRenderbuffer(),W(g.__webglDepthbuffer[ut],b,!1);else{let ft=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=g.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,pt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=i.createRenderbuffer(),W(g.__webglDepthbuffer,b,!1);else{let ut=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=g.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(b,g,k){let ut=n.get(b);g!==void 0&&w(ut.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ct(b)}function Rt(b){let g=b.texture,k=n.get(b),ut=n.get(g);b.addEventListener("dispose",I);let ft=b.textures,pt=b.isWebGLCubeRenderTarget===!0,Lt=ft.length>1;if(Lt||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=g.version,o.memory.textures++),pt){k.__webglFramebuffer=[];for(let Tt=0;Tt<6;Tt++)if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer[Tt]=[];for(let At=0;At<g.mipmaps.length;At++)k.__webglFramebuffer[Tt][At]=i.createFramebuffer()}else k.__webglFramebuffer[Tt]=i.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer=[];for(let Tt=0;Tt<g.mipmaps.length;Tt++)k.__webglFramebuffer[Tt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let Tt=0,At=ft.length;Tt<At;Tt++){let Ht=n.get(ft[Tt]);Ht.__webglTexture===void 0&&(Ht.__webglTexture=i.createTexture(),o.memory.textures++)}if(b.samples>0&&et(b)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Tt=0;Tt<ft.length;Tt++){let At=ft[Tt];k.__webglColorRenderbuffer[Tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Tt]);let Ht=r.convert(At.format,At.colorSpace),Q=r.convert(At.type),$=M(At.internalFormat,Ht,Q,At.colorSpace,b.isXRRenderTarget===!0),xt=Z(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,$,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,k.__webglColorRenderbuffer[Tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),W(k.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),V(i.TEXTURE_CUBE_MAP,g);for(let Tt=0;Tt<6;Tt++)if(g.mipmaps&&g.mipmaps.length>0)for(let At=0;At<g.mipmaps.length;At++)w(k.__webglFramebuffer[Tt][At],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,At);else w(k.__webglFramebuffer[Tt],b,g,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0);m(g)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let Tt=0,At=ft.length;Tt<At;Tt++){let Ht=ft[Tt],Q=n.get(Ht);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),V(i.TEXTURE_2D,Ht),w(k.__webglFramebuffer,b,Ht,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,0),m(Ht)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let Tt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(Tt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Tt,ut.__webglTexture),V(Tt,g),g.mipmaps&&g.mipmaps.length>0)for(let At=0;At<g.mipmaps.length;At++)w(k.__webglFramebuffer[At],b,g,i.COLOR_ATTACHMENT0,Tt,At);else w(k.__webglFramebuffer,b,g,i.COLOR_ATTACHMENT0,Tt,0);m(g)&&p(Tt),e.unbindTexture()}b.depthBuffer&&ct(b)}function Mt(b){let g=b.textures;for(let k=0,ut=g.length;k<ut;k++){let ft=g[k];if(m(ft)){let pt=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Lt=n.get(ft).__webglTexture;e.bindTexture(pt,Lt),p(pt),e.unbindTexture()}}}let ht=[],D=[];function Et(b){if(b.samples>0){if(et(b)===!1){let g=b.textures,k=b.width,ut=b.height,ft=i.COLOR_BUFFER_BIT,pt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(b),Tt=g.length>1;if(Tt)for(let At=0;At<g.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let At=0;At<g.length;At++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let Ht=n.get(g[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,k,ut,0,0,k,ut,ft,i.NEAREST),c===!0&&(ht.length=0,D.length=0,ht.push(i.COLOR_ATTACHMENT0+At),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ht.push(pt),D.push(pt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Tt)for(let At=0;At<g.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[At]);let Ht=n.get(g[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let g=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[g])}}}function Z(b){return Math.min(s.maxSamples,b.samples)}function et(b){let g=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function at(b){let g=o.render.frame;h.get(b)!==g&&(h.set(b,g),b.update())}function wt(b,g){let k=b.colorSpace,ut=b.format,ft=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||k!==Ii&&k!==vi&&(oe.getTransfer(k)===pe?(ut!==In||ft!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),g}function J(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=T,this.setTexture2D=R,this.setTexture2DArray=F,this.setTexture3D=N,this.setTextureCube=L,this.rebindTextures=bt,this.setupRenderTarget=Rt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Et,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=w,this.useMultisampledRTT=et}function s1(i,t){function e(n,s=vi){let r,o=oe.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===nr)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===or)return i.HALF_FLOAT;if(n===wh)return i.ALPHA;if(n===Th)return i.RGB;if(n===In)return i.RGBA;if(n===Eh)return i.LUMINANCE;if(n===Ah)return i.LUMINANCE_ALPHA;if(n===ys)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===Ch)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===$c)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Gr||n===Wr)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ua||n===Da||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ua)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Na)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oa||n===Ba||n===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oa||n===Ba)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ka||n===Va||n===Ha||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===Ja||n===$a||n===Ka||n===ja||n===Qa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ha)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ga)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Za)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$a)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ka)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qa)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===tc||n===ec)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xr)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Rh||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yc=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ne=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},r1={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),p=this._getHandJoint(l,y);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,x=.005;l.inputState.pinching&&d>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r1)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},o1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,Mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new be({vertexShader:o1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sc=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,x=null,y=new Mc,m=e.getContextAttributes(),p=null,M=null,v=[],S=[],E=new kt,I=null,P=new ze;P.layers.enable(1),P.viewport=new Se;let H=new ze;H.layers.enable(2),H.viewport=new Se;let st=[P,H],_=new yc;_.layers.enable(1),_.layers.enable(2);let T=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let w=v[G];return w===void 0&&(w=new js,v[G]=w),w.getTargetRaySpace()},this.getControllerGrip=function(G){let w=v[G];return w===void 0&&(w=new js,v[G]=w),w.getGripSpace()},this.getHand=function(G){let w=v[G];return w===void 0&&(w=new js,v[G]=w),w.getHandSpace()};function nt(G){let w=S.indexOf(G.inputSource);if(w===-1)return;let W=v[w];W!==void 0&&(W.update(G.inputSource,G.frame,l||o),W.dispatchEvent({type:G.type,data:G.inputSource}))}function R(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",F);for(let G=0;G<v.length;G++){let w=S[G];w!==null&&(S[G]=null,v[G].disconnect(w))}T=null,j=null,y.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,M=null,dt.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",R),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let w={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,w),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ii(f.framebufferWidth,f.framebufferHeight,{format:In,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let w=null,W=null,q=null;m.depth&&(q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,w=m.stencil?As:ys,W=m.stencil?Es:Zi);let ct={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(ct),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ii(d.textureWidth,d.textureHeight,{format:In,type:ni,depthTexture:new lo(d.textureWidth,d.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,w),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),dt.setContext(s),dt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function F(G){for(let w=0;w<G.removed.length;w++){let W=G.removed[w],q=S.indexOf(W);q>=0&&(S[q]=null,v[q].disconnect(W))}for(let w=0;w<G.added.length;w++){let W=G.added[w],q=S.indexOf(W);if(q===-1){for(let bt=0;bt<v.length;bt++)if(bt>=S.length){S.push(W),q=bt;break}else if(S[bt]===null){S[bt]=W,q=bt;break}if(q===-1)break}let ct=v[q];ct&&ct.connect(W)}}let N=new X,L=new X;function U(G,w,W){N.setFromMatrixPosition(w.matrixWorld),L.setFromMatrixPosition(W.matrixWorld);let q=N.distanceTo(L),ct=w.projectionMatrix.elements,bt=W.projectionMatrix.elements,Rt=ct[14]/(ct[10]-1),Mt=ct[14]/(ct[10]+1),ht=(ct[9]+1)/ct[5],D=(ct[9]-1)/ct[5],Et=(ct[8]-1)/ct[0],Z=(bt[8]+1)/bt[0],et=Rt*Et,at=Rt*Z,wt=q/(-Et+Z),J=wt*-Et;if(w.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(J),G.translateZ(wt),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),ct[10]===-1)G.projectionMatrix.copy(w.projectionMatrix),G.projectionMatrixInverse.copy(w.projectionMatrixInverse);else{let b=Rt+wt,g=Mt+wt,k=et-J,ut=at+(q-J),ft=ht*Mt/g*b,pt=D*Mt/g*b;G.projectionMatrix.makePerspective(k,ut,ft,pt,b,g),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function z(G,w){w===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(w.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let w=G.near,W=G.far;y.texture!==null&&(y.depthNear>0&&(w=y.depthNear),y.depthFar>0&&(W=y.depthFar)),_.near=H.near=P.near=w,_.far=H.far=P.far=W,(T!==_.near||j!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),T=_.near,j=_.far);let q=G.parent,ct=_.cameras;z(_,q);for(let bt=0;bt<ct.length;bt++)z(ct[bt],q);ct.length===2?U(_,P,H):_.projectionMatrix.copy(P.projectionMatrix),B(G,_,q)};function B(G,w,W){W===null?G.matrix.copy(w.matrixWorld):(G.matrix.copy(W.matrixWorld),G.matrix.invert(),G.matrix.multiply(w.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(w.projectionMatrix),G.projectionMatrixInverse.copy(w.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=oc*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(G){c=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(_)};let V=null;function it(G,w){if(h=w.getViewerPose(l||o),x=w,h!==null){let W=h.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let q=!1;W.length!==_.cameras.length&&(_.cameras.length=0,q=!0);for(let bt=0;bt<W.length;bt++){let Rt=W[bt],Mt=null;if(f!==null)Mt=f.getViewport(Rt);else{let D=u.getViewSubImage(d,Rt);Mt=D.viewport,bt===0&&(t.setRenderTargetTextures(M,D.colorTexture,d.ignoreDepthValues?void 0:D.depthStencilTexture),t.setRenderTarget(M))}let ht=st[bt];ht===void 0&&(ht=new ze,ht.layers.enable(bt),ht.viewport=new Se,st[bt]=ht),ht.matrix.fromArray(Rt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Rt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),bt===0&&(_.matrix.copy(ht.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),q===!0&&_.cameras.push(ht)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")){let bt=u.getDepthInformation(W[0]);bt&&bt.isValid&&bt.texture&&y.init(t,bt,s.renderState)}}for(let W=0;W<v.length;W++){let q=S[W],ct=v[W];q!==null&&ct!==void 0&&ct.update(q,w,l||o)}V&&V(G,w),w.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:w}),x=null}let dt=new Nh;dt.setAnimationLoop(it),this.setAnimationLoop=function(G){V=G},this.dispose=function(){}}},Hi=new an,c1=new Qt;function l1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Dh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,S){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,S)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),y(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,M,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,S=M.envMapRotation;v&&(m.envMap.value=v,Hi.copy(S),Hi.x*=-1,Hi.y*=-1,Hi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Hi.y*=-1,Hi.z*=-1),m.envMapRotation.value.setFromMatrix4(c1.makeRotationFromEuler(Hi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function y(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h1(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,v){let S=v.program;n.uniformBlockBinding(M,S)}function l(M,v){let S=s[M.id];S===void 0&&(x(M),S=h(M),s[M.id]=S,M.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(M,E);let I=t.render.frame;r[M.id]!==I&&(d(M),r[M.id]=I)}function h(M){let v=u();M.__bindingPointIndex=v;let S=i.createBuffer(),E=M.__size,I=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,S),i.bufferData(i.UNIFORM_BUFFER,E,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,S),S}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],S=M.uniforms,E=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,P=S.length;I<P;I++){let H=Array.isArray(S[I])?S[I]:[S[I]];for(let st=0,_=H.length;st<_;st++){let T=H[st];if(f(T,I,st,E)===!0){let j=T.__offset,nt=Array.isArray(T.value)?T.value:[T.value],R=0;for(let F=0;F<nt.length;F++){let N=nt[F],L=y(N);typeof N=="number"||typeof N=="boolean"?(T.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,j+R,T.__data)):N.isMatrix3?(T.__data[0]=N.elements[0],T.__data[1]=N.elements[1],T.__data[2]=N.elements[2],T.__data[3]=0,T.__data[4]=N.elements[3],T.__data[5]=N.elements[4],T.__data[6]=N.elements[5],T.__data[7]=0,T.__data[8]=N.elements[6],T.__data[9]=N.elements[7],T.__data[10]=N.elements[8],T.__data[11]=0):(N.toArray(T.__data,R),R+=L.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,j,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,S,E){let I=M.value,P=v+"_"+S;if(E[P]===void 0)return typeof I=="number"||typeof I=="boolean"?E[P]=I:E[P]=I.clone(),!0;{let H=E[P];if(typeof I=="number"||typeof I=="boolean"){if(H!==I)return E[P]=I,!0}else if(H.equals(I)===!1)return H.copy(I),!0}return!1}function x(M){let v=M.uniforms,S=0,E=16;for(let P=0,H=v.length;P<H;P++){let st=Array.isArray(v[P])?v[P]:[v[P]];for(let _=0,T=st.length;_<T;_++){let j=st[_],nt=Array.isArray(j.value)?j.value:[j.value];for(let R=0,F=nt.length;R<F;R++){let N=nt[R],L=y(N),U=S%E,z=U%L.boundary,B=U+z;S+=z,B!==0&&E-B<L.storage&&(S+=E-B),j.__data=new Float32Array(L.storage/Float32Array.BYTES_PER_ELEMENT),j.__offset=S,S+=L.storage}}}let I=S%E;return I>0&&(S+=E-I),M.__size=S,M.__cache={},this}function y(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let S=o.indexOf(v.__bindingPointIndex);o.splice(S,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}var ho=class{constructor(t={}){let{canvas:e=df(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let f=new Uint32Array(4),x=new Int32Array(4),y=null,m=null,p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zn,this.toneMapping=Si,this.toneMappingExposure=1;let v=this,S=!1,E=0,I=0,P=null,H=-1,st=null,_=new Se,T=new Se,j=null,nt=new Vt(0),R=0,F=e.width,N=e.height,L=1,U=null,z=null,B=new Se(0,0,F,N),V=new Se(0,0,F,N),it=!1,dt=new ir,G=!1,w=!1,W=new Qt,q=new Qt,ct=new X,bt=new Se,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function ht(){return P===null?L:1}let D=n;function Et(C,rt){return e.getContext(C,rt)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r169"),e.addEventListener("webglcontextlost",O,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),D===null){let rt="webgl2";if(D=Et(rt,C),D===null)throw Et(rt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,et,at,wt,J,b,g,k,ut,ft,pt,Lt,Tt,At,Ht,Q,$,xt,K,tt,gt,vt,It,Y;function St(){Z=new Em(D),Z.init(),vt=new s1(D,Z),et=new ym(D,Z,t,vt),at=new e1(D),et.reverseDepthBuffer&&at.buffers.depth.setReversed(!0),wt=new Rm(D),J=new H0,b=new i1(D,Z,at,J,et,vt,wt),g=new Sm(v),k=new Tm(v),ut=new Ff(D),It=new _m(D,ut),ft=new Am(D,ut,wt,It),pt=new Im(D,ft,ut,wt),K=new Pm(D,et,b),Q=new Mm(J),Lt=new V0(v,g,k,Z,et,It,Q),Tt=new l1(v,J),At=new W0,Ht=new $0(Z),xt=new xm(v,g,k,at,pt,d,c),$=new Q0(v,pt,et),Y=new h1(D,wt,et,at),tt=new vm(D,Z,wt),gt=new Cm(D,Z,wt),wt.programs=Lt.programs,v.capabilities=et,v.extensions=Z,v.properties=J,v.renderLists=At,v.shadowMap=$,v.state=at,v.info=wt}St();let A=new Sc(v,D);this.xr=A,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(C){C!==void 0&&(L=C,this.setSize(F,N,!1))},this.getSize=function(C){return C.set(F,N)},this.setSize=function(C,rt,mt=!0){if(A.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,N=rt,e.width=Math.floor(C*L),e.height=Math.floor(rt*L),mt===!0&&(e.style.width=C+"px",e.style.height=rt+"px"),this.setViewport(0,0,C,rt)},this.getDrawingBufferSize=function(C){return C.set(F*L,N*L).floor()},this.setDrawingBufferSize=function(C,rt,mt){F=C,N=rt,L=mt,e.width=Math.floor(C*mt),e.height=Math.floor(rt*mt),this.setViewport(0,0,C,rt)},this.getCurrentViewport=function(C){return C.copy(_)},this.getViewport=function(C){return C.copy(B)},this.setViewport=function(C,rt,mt,_t){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,rt,mt,_t),at.viewport(_.copy(B).multiplyScalar(L).round())},this.getScissor=function(C){return C.copy(V)},this.setScissor=function(C,rt,mt,_t){C.isVector4?V.set(C.x,C.y,C.z,C.w):V.set(C,rt,mt,_t),at.scissor(T.copy(V).multiplyScalar(L).round())},this.getScissorTest=function(){return it},this.setScissorTest=function(C){at.setScissorTest(it=C)},this.setOpaqueSort=function(C){U=C},this.setTransparentSort=function(C){z=C},this.getClearColor=function(C){return C.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(C=!0,rt=!0,mt=!0){let _t=0;if(C){let ot=!1;if(P!==null){let Pt=P.texture.format;ot=Pt===$c||Pt===Jc||Pt===Zc}if(ot){let Pt=P.texture.type,Nt=Pt===ni||Pt===Zi||Pt===nr||Pt===Es||Pt===Xc||Pt===qc,Ft=xt.getClearColor(),Ot=xt.getClearAlpha(),Gt=Ft.r,Wt=Ft.g,Bt=Ft.b;Nt?(f[0]=Gt,f[1]=Wt,f[2]=Bt,f[3]=Ot,D.clearBufferuiv(D.COLOR,0,f)):(x[0]=Gt,x[1]=Wt,x[2]=Bt,x[3]=Ot,D.clearBufferiv(D.COLOR,0,x))}else _t|=D.COLOR_BUFFER_BIT}rt&&(_t|=D.DEPTH_BUFFER_BIT,D.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),mt&&(_t|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",O,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),At.dispose(),Ht.dispose(),J.dispose(),g.dispose(),k.dispose(),pt.dispose(),It.dispose(),Y.dispose(),Lt.dispose(),A.dispose(),A.removeEventListener("sessionstart",jt),A.removeEventListener("sessionend",le),ne.stop()};function O(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let C=wt.autoReset,rt=$.enabled,mt=$.autoUpdate,_t=$.needsUpdate,ot=$.type;St(),wt.autoReset=C,$.enabled=rt,$.autoUpdate=mt,$.needsUpdate=_t,$.type=ot}function yt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Dt(C){let rt=C.target;rt.removeEventListener("dispose",Dt),Kt(rt)}function Kt(C){ee(C),J.remove(C)}function ee(C){let rt=J.get(C).programs;rt!==void 0&&(rt.forEach(function(mt){Lt.releaseProgram(mt)}),C.isShaderMaterial&&Lt.releaseShaderCache(C))}this.renderBufferDirect=function(C,rt,mt,_t,ot,Pt){rt===null&&(rt=Rt);let Nt=ot.isMesh&&ot.matrixWorld.determinant()<0,Ft=Ee(C,rt,mt,_t,ot);at.setMaterial(_t,Nt);let Ot=mt.index,Gt=1;if(_t.wireframe===!0){if(Ot=ft.getWireframeAttribute(mt),Ot===void 0)return;Gt=2}let Wt=mt.drawRange,Bt=mt.attributes.position,ce=Wt.start*Gt,de=(Wt.start+Wt.count)*Gt;Pt!==null&&(ce=Math.max(ce,Pt.start*Gt),de=Math.min(de,(Pt.start+Pt.count)*Gt)),Ot!==null?(ce=Math.max(ce,0),de=Math.min(de,Ot.count)):Bt!=null&&(ce=Math.max(ce,0),de=Math.min(de,Bt.count));let Me=de-ce;if(Me<0||Me===1/0)return;It.setup(ot,_t,Ft,mt,Ot);let fn,se=tt;if(Ot!==null&&(fn=ut.get(Ot),se=gt,se.setIndex(fn)),ot.isMesh)_t.wireframe===!0?(at.setLineWidth(_t.wireframeLinewidth*ht()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(ot.isLine){let zt=_t.linewidth;zt===void 0&&(zt=1),at.setLineWidth(zt*ht()),ot.isLineSegments?se.setMode(D.LINES):ot.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else ot.isPoints?se.setMode(D.POINTS):ot.isSprite&&se.setMode(D.TRIANGLES);if(ot.isBatchedMesh)if(ot._multiDrawInstances!==null)se.renderMultiDrawInstances(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount,ot._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))se.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let zt=ot._multiDrawStarts,Be=ot._multiDrawCounts,re=ot._multiDrawCount,En=Ot?ut.get(Ot).bytesPerElement:1,is=J.get(_t).currentProgram.getUniforms();for(let dn=0;dn<re;dn++)is.setValue(D,"_gl_DrawID",dn),se.render(zt[dn]/En,Be[dn])}else if(ot.isInstancedMesh)se.renderInstances(ce,Me,ot.count);else if(mt.isInstancedBufferGeometry){let zt=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Be=Math.min(mt.instanceCount,zt);se.renderInstances(ce,Me,Be)}else se.render(ce,Me)};function qt(C,rt,mt){C.transparent===!0&&C.side===Pn&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,ie(C,rt,mt),C.side=bi,C.needsUpdate=!0,ie(C,rt,mt),C.side=Pn):ie(C,rt,mt)}this.compile=function(C,rt,mt=null){mt===null&&(mt=C),m=Ht.get(mt),m.init(rt),M.push(m),mt.traverseVisible(function(ot){ot.isLight&&ot.layers.test(rt.layers)&&(m.pushLight(ot),ot.castShadow&&m.pushShadow(ot))}),C!==mt&&C.traverseVisible(function(ot){ot.isLight&&ot.layers.test(rt.layers)&&(m.pushLight(ot),ot.castShadow&&m.pushShadow(ot))}),m.setupLights();let _t=new Set;return C.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Pt=ot.material;if(Pt)if(Array.isArray(Pt))for(let Nt=0;Nt<Pt.length;Nt++){let Ft=Pt[Nt];qt(Ft,mt,ot),_t.add(Ft)}else qt(Pt,mt,ot),_t.add(Pt)}),M.pop(),m=null,_t},this.compileAsync=function(C,rt,mt=null){let _t=this.compile(C,rt,mt);return new Promise(ot=>{function Pt(){if(_t.forEach(function(Nt){J.get(Nt).currentProgram.isReady()&&_t.delete(Nt)}),_t.size===0){ot(C);return}setTimeout(Pt,10)}Z.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let he=null;function Oe(C){he&&he(C)}function jt(){ne.stop()}function le(){ne.start()}let ne=new Nh;ne.setAnimationLoop(Oe),typeof self<"u"&&ne.setContext(self),this.setAnimationLoop=function(C){he=C,A.setAnimationLoop(C),C===null?ne.stop():ne.start()},A.addEventListener("sessionstart",jt),A.addEventListener("sessionend",le),this.render=function(C,rt){if(rt!==void 0&&rt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),rt.parent===null&&rt.matrixWorldAutoUpdate===!0&&rt.updateMatrixWorld(),A.enabled===!0&&A.isPresenting===!0&&(A.cameraAutoUpdate===!0&&A.updateCamera(rt),rt=A.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,rt,P),m=Ht.get(C,M.length),m.init(rt),M.push(m),q.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),dt.setFromProjectionMatrix(q),w=this.localClippingEnabled,G=Q.init(this.clippingPlanes,w),y=At.get(C,p.length),y.init(),p.push(y),A.enabled===!0&&A.isPresenting===!0){let Pt=v.xr.getDepthSensingMesh();Pt!==null&&Ue(Pt,rt,-1/0,v.sortObjects)}Ue(C,rt,0,v.sortObjects),y.finish(),v.sortObjects===!0&&y.sort(U,z),Mt=A.enabled===!1||A.isPresenting===!1||A.hasDepthSensing()===!1,Mt&&xt.addToRenderList(y,C),this.info.render.frame++,G===!0&&Q.beginShadows();let mt=m.state.shadowsArray;$.render(mt,C,rt),G===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let _t=y.opaque,ot=y.transmissive;if(m.setupLights(),rt.isArrayCamera){let Pt=rt.cameras;if(ot.length>0)for(let Nt=0,Ft=Pt.length;Nt<Ft;Nt++){let Ot=Pt[Nt];Bn(_t,ot,C,Ot)}Mt&&xt.render(C);for(let Nt=0,Ft=Pt.length;Nt<Ft;Nt++){let Ot=Pt[Nt];$e(y,C,Ot,Ot.viewport)}}else ot.length>0&&Bn(_t,ot,C,rt),Mt&&xt.render(C),$e(y,C,rt);P!==null&&(b.updateMultisampleRenderTarget(P),b.updateRenderTargetMipmap(P)),C.isScene===!0&&C.onAfterRender(v,C,rt),It.resetDefaultState(),H=-1,st=null,M.pop(),M.length>0?(m=M[M.length-1],G===!0&&Q.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?y=p[p.length-1]:y=null};function Ue(C,rt,mt,_t){if(C.visible===!1)return;if(C.layers.test(rt.layers)){if(C.isGroup)mt=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(rt);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||dt.intersectsSprite(C)){_t&&bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(q);let Nt=pt.update(C),Ft=C.material;Ft.visible&&y.push(C,Nt,Ft,mt,bt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||dt.intersectsObject(C))){let Nt=pt.update(C),Ft=C.material;if(_t&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),bt.copy(C.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),bt.copy(Nt.boundingSphere.center)),bt.applyMatrix4(C.matrixWorld).applyMatrix4(q)),Array.isArray(Ft)){let Ot=Nt.groups;for(let Gt=0,Wt=Ot.length;Gt<Wt;Gt++){let Bt=Ot[Gt],ce=Ft[Bt.materialIndex];ce&&ce.visible&&y.push(C,Nt,ce,mt,bt.z,Bt)}}else Ft.visible&&y.push(C,Nt,Ft,mt,bt.z,null)}}let Pt=C.children;for(let Nt=0,Ft=Pt.length;Nt<Ft;Nt++)Ue(Pt[Nt],rt,mt,_t)}function $e(C,rt,mt,_t){let ot=C.opaque,Pt=C.transmissive,Nt=C.transparent;m.setupLightsView(mt),G===!0&&Q.setGlobalState(v.clippingPlanes,mt),_t&&at.viewport(_.copy(_t)),ot.length>0&&Ke(ot,rt,mt),Pt.length>0&&Ke(Pt,rt,mt),Nt.length>0&&Ke(Nt,rt,mt),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Bn(C,rt,mt,_t){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_t.id]===void 0&&(m.state.transmissionRenderTarget[_t.id]=new ii(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?or:ni,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let Pt=m.state.transmissionRenderTarget[_t.id],Nt=_t.viewport||_;Pt.setSize(Nt.z,Nt.w);let Ft=v.getRenderTarget();v.setRenderTarget(Pt),v.getClearColor(nt),R=v.getClearAlpha(),R<1&&v.setClearColor(16777215,.5),v.clear(),Mt&&xt.render(mt);let Ot=v.toneMapping;v.toneMapping=Si;let Gt=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),m.setupLightsView(_t),G===!0&&Q.setGlobalState(v.clippingPlanes,_t),Ke(C,mt,_t),b.updateMultisampleRenderTarget(Pt),b.updateRenderTargetMipmap(Pt),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Bt=0,ce=rt.length;Bt<ce;Bt++){let de=rt[Bt],Me=de.object,fn=de.geometry,se=de.material,zt=de.group;if(se.side===Pn&&Me.layers.test(_t.layers)){let Be=se.side;se.side=on,se.needsUpdate=!0,Yt(Me,mt,_t,fn,se,zt),se.side=Be,se.needsUpdate=!0,Wt=!0}}Wt===!0&&(b.updateMultisampleRenderTarget(Pt),b.updateRenderTargetMipmap(Pt))}v.setRenderTarget(Ft),v.setClearColor(nt,R),Gt!==void 0&&(_t.viewport=Gt),v.toneMapping=Ot}function Ke(C,rt,mt){let _t=rt.isScene===!0?rt.overrideMaterial:null;for(let ot=0,Pt=C.length;ot<Pt;ot++){let Nt=C[ot],Ft=Nt.object,Ot=Nt.geometry,Gt=_t===null?Nt.material:_t,Wt=Nt.group;Ft.layers.test(mt.layers)&&Yt(Ft,rt,mt,Ot,Gt,Wt)}}function Yt(C,rt,mt,_t,ot,Pt){C.onBeforeRender(v,rt,mt,_t,ot,Pt),C.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ot.onBeforeRender(v,rt,mt,_t,C,Pt),ot.transparent===!0&&ot.side===Pn&&ot.forceSinglePass===!1?(ot.side=on,ot.needsUpdate=!0,v.renderBufferDirect(mt,rt,_t,ot,C,Pt),ot.side=bi,ot.needsUpdate=!0,v.renderBufferDirect(mt,rt,_t,ot,C,Pt),ot.side=Pn):v.renderBufferDirect(mt,rt,_t,ot,C,Pt),C.onAfterRender(v,rt,mt,_t,ot,Pt)}function ie(C,rt,mt){rt.isScene!==!0&&(rt=Rt);let _t=J.get(C),ot=m.state.lights,Pt=m.state.shadowsArray,Nt=ot.state.version,Ft=Lt.getParameters(C,ot.state,Pt,rt,mt),Ot=Lt.getProgramCacheKey(Ft),Gt=_t.programs;_t.environment=C.isMeshStandardMaterial?rt.environment:null,_t.fog=rt.fog,_t.envMap=(C.isMeshStandardMaterial?k:g).get(C.envMap||_t.environment),_t.envMapRotation=_t.environment!==null&&C.envMap===null?rt.environmentRotation:C.envMapRotation,Gt===void 0&&(C.addEventListener("dispose",Dt),Gt=new Map,_t.programs=Gt);let Wt=Gt.get(Ot);if(Wt!==void 0){if(_t.currentProgram===Wt&&_t.lightsStateVersion===Nt)return ae(C,Ft),Wt}else Ft.uniforms=Lt.getUniforms(C),C.onBeforeCompile(Ft,v),Wt=Lt.acquireProgram(Ft,Ot),Gt.set(Ot,Wt),_t.uniforms=Ft.uniforms;let Bt=_t.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Bt.clippingPlanes=Q.uniform),ae(C,Ft),_t.needsLights=nn(C),_t.lightsStateVersion=Nt,_t.needsLights&&(Bt.ambientLightColor.value=ot.state.ambient,Bt.lightProbe.value=ot.state.probe,Bt.directionalLights.value=ot.state.directional,Bt.directionalLightShadows.value=ot.state.directionalShadow,Bt.spotLights.value=ot.state.spot,Bt.spotLightShadows.value=ot.state.spotShadow,Bt.rectAreaLights.value=ot.state.rectArea,Bt.ltc_1.value=ot.state.rectAreaLTC1,Bt.ltc_2.value=ot.state.rectAreaLTC2,Bt.pointLights.value=ot.state.point,Bt.pointLightShadows.value=ot.state.pointShadow,Bt.hemisphereLights.value=ot.state.hemi,Bt.directionalShadowMap.value=ot.state.directionalShadowMap,Bt.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,Bt.spotShadowMap.value=ot.state.spotShadowMap,Bt.spotLightMatrix.value=ot.state.spotLightMatrix,Bt.spotLightMap.value=ot.state.spotLightMap,Bt.pointShadowMap.value=ot.state.pointShadowMap,Bt.pointShadowMatrix.value=ot.state.pointShadowMatrix),_t.currentProgram=Wt,_t.uniformsList=null,Wt}function fe(C){if(C.uniformsList===null){let rt=C.currentProgram.getUniforms();C.uniformsList=Ss.seqWithValue(rt.seq,C.uniforms)}return C.uniformsList}function ae(C,rt){let mt=J.get(C);mt.outputColorSpace=rt.outputColorSpace,mt.batching=rt.batching,mt.batchingColor=rt.batchingColor,mt.instancing=rt.instancing,mt.instancingColor=rt.instancingColor,mt.instancingMorph=rt.instancingMorph,mt.skinning=rt.skinning,mt.morphTargets=rt.morphTargets,mt.morphNormals=rt.morphNormals,mt.morphColors=rt.morphColors,mt.morphTargetsCount=rt.morphTargetsCount,mt.numClippingPlanes=rt.numClippingPlanes,mt.numIntersection=rt.numClipIntersection,mt.vertexAlphas=rt.vertexAlphas,mt.vertexTangents=rt.vertexTangents,mt.toneMapping=rt.toneMapping}function Ee(C,rt,mt,_t,ot){rt.isScene!==!0&&(rt=Rt),b.resetTextureUnits();let Pt=rt.fog,Nt=_t.isMeshStandardMaterial?rt.environment:null,Ft=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ii,Ot=(_t.isMeshStandardMaterial?k:g).get(_t.envMap||Nt),Gt=_t.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Wt=!!mt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),Bt=!!mt.morphAttributes.position,ce=!!mt.morphAttributes.normal,de=!!mt.morphAttributes.color,Me=Si;_t.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Me=v.toneMapping);let fn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,se=fn!==void 0?fn.length:0,zt=J.get(_t),Be=m.state.lights;if(G===!0&&(w===!0||C!==st)){let vn=C===st&&_t.id===H;Q.setState(_t,C,vn)}let re=!1;_t.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Be.state.version||zt.outputColorSpace!==Ft||ot.isBatchedMesh&&zt.batching===!1||!ot.isBatchedMesh&&zt.batching===!0||ot.isBatchedMesh&&zt.batchingColor===!0&&ot.colorTexture===null||ot.isBatchedMesh&&zt.batchingColor===!1&&ot.colorTexture!==null||ot.isInstancedMesh&&zt.instancing===!1||!ot.isInstancedMesh&&zt.instancing===!0||ot.isSkinnedMesh&&zt.skinning===!1||!ot.isSkinnedMesh&&zt.skinning===!0||ot.isInstancedMesh&&zt.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&zt.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&zt.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&zt.instancingMorph===!1&&ot.morphTexture!==null||zt.envMap!==Ot||_t.fog===!0&&zt.fog!==Pt||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==Q.numPlanes||zt.numIntersection!==Q.numIntersection)||zt.vertexAlphas!==Gt||zt.vertexTangents!==Wt||zt.morphTargets!==Bt||zt.morphNormals!==ce||zt.morphColors!==de||zt.toneMapping!==Me||zt.morphTargetsCount!==se)&&(re=!0):(re=!0,zt.__version=_t.version);let En=zt.currentProgram;re===!0&&(En=ie(_t,rt,ot));let is=!1,dn=!1,Oo=!1,we=En.getUniforms(),fi=zt.uniforms;if(at.useProgram(En.program)&&(is=!0,dn=!0,Oo=!0),_t.id!==H&&(H=_t.id,dn=!0),is||st!==C){et.reverseDepthBuffer?(W.copy(C.projectionMatrix),mf(W),gf(W),we.setValue(D,"projectionMatrix",W)):we.setValue(D,"projectionMatrix",C.projectionMatrix),we.setValue(D,"viewMatrix",C.matrixWorldInverse);let vn=we.map.cameraPosition;vn!==void 0&&vn.setValue(D,ct.setFromMatrixPosition(C.matrixWorld)),et.logarithmicDepthBuffer&&we.setValue(D,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&we.setValue(D,"isOrthographic",C.isOrthographicCamera===!0),st!==C&&(st=C,dn=!0,Oo=!0)}if(ot.isSkinnedMesh){we.setOptional(D,ot,"bindMatrix"),we.setOptional(D,ot,"bindMatrixInverse");let vn=ot.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),we.setValue(D,"boneTexture",vn.boneTexture,b))}ot.isBatchedMesh&&(we.setOptional(D,ot,"batchingTexture"),we.setValue(D,"batchingTexture",ot._matricesTexture,b),we.setOptional(D,ot,"batchingIdTexture"),we.setValue(D,"batchingIdTexture",ot._indirectTexture,b),we.setOptional(D,ot,"batchingColorTexture"),ot._colorsTexture!==null&&we.setValue(D,"batchingColorTexture",ot._colorsTexture,b));let Bo=mt.morphAttributes;if((Bo.position!==void 0||Bo.normal!==void 0||Bo.color!==void 0)&&K.update(ot,mt,En),(dn||zt.receiveShadow!==ot.receiveShadow)&&(zt.receiveShadow=ot.receiveShadow,we.setValue(D,"receiveShadow",ot.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(fi.envMap.value=Ot,fi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),_t.isMeshStandardMaterial&&_t.envMap===null&&rt.environment!==null&&(fi.envMapIntensity.value=rt.environmentIntensity),dn&&(we.setValue(D,"toneMappingExposure",v.toneMappingExposure),zt.needsLights&&un(fi,Oo),Pt&&_t.fog===!0&&Tt.refreshFogUniforms(fi,Pt),Tt.refreshMaterialUniforms(fi,_t,L,N,m.state.transmissionRenderTarget[C.id]),Ss.upload(D,fe(zt),fi,b)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(Ss.upload(D,fe(zt),fi,b),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&we.setValue(D,"center",ot.center),we.setValue(D,"modelViewMatrix",ot.modelViewMatrix),we.setValue(D,"normalMatrix",ot.normalMatrix),we.setValue(D,"modelMatrix",ot.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){let vn=_t.uniformsGroups;for(let zo=0,bu=vn.length;zo<bu;zo++){let ml=vn[zo];Y.update(ml,En),Y.bind(ml,En)}}return En}function un(C,rt){C.ambientLightColor.needsUpdate=rt,C.lightProbe.needsUpdate=rt,C.directionalLights.needsUpdate=rt,C.directionalLightShadows.needsUpdate=rt,C.pointLights.needsUpdate=rt,C.pointLightShadows.needsUpdate=rt,C.spotLights.needsUpdate=rt,C.spotLightShadows.needsUpdate=rt,C.rectAreaLights.needsUpdate=rt,C.hemisphereLights.needsUpdate=rt}function nn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(C,rt,mt){J.get(C.texture).__webglTexture=rt,J.get(C.depthTexture).__webglTexture=mt;let _t=J.get(C);_t.__hasExternalTextures=!0,_t.__autoAllocateDepthBuffer=mt===void 0,_t.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_t.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,rt){let mt=J.get(C);mt.__webglFramebuffer=rt,mt.__useDefaultFramebuffer=rt===void 0},this.setRenderTarget=function(C,rt=0,mt=0){P=C,E=rt,I=mt;let _t=!0,ot=null,Pt=!1,Nt=!1;if(C){let Ot=J.get(C);if(Ot.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(D.FRAMEBUFFER,null),_t=!1;else if(Ot.__webglFramebuffer===void 0)b.setupRenderTarget(C);else if(Ot.__hasExternalTextures)b.rebindTextures(C,J.get(C.texture).__webglTexture,J.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Bt=C.depthTexture;if(Ot.__boundDepthTexture!==Bt){if(Bt!==null&&J.has(Bt)&&(C.width!==Bt.image.width||C.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(C)}}let Gt=C.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Nt=!0);let Wt=J.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Wt[rt])?ot=Wt[rt][mt]:ot=Wt[rt],Pt=!0):C.samples>0&&b.useMultisampledRTT(C)===!1?ot=J.get(C).__webglMultisampledFramebuffer:Array.isArray(Wt)?ot=Wt[mt]:ot=Wt,_.copy(C.viewport),T.copy(C.scissor),j=C.scissorTest}else _.copy(B).multiplyScalar(L).floor(),T.copy(V).multiplyScalar(L).floor(),j=it;if(at.bindFramebuffer(D.FRAMEBUFFER,ot)&&_t&&at.drawBuffers(C,ot),at.viewport(_),at.scissor(T),at.setScissorTest(j),Pt){let Ot=J.get(C.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Ot.__webglTexture,mt)}else if(Nt){let Ot=J.get(C.texture),Gt=rt||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ot.__webglTexture,mt||0,Gt)}H=-1},this.readRenderTargetPixels=function(C,rt,mt,_t,ot,Pt,Nt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){at.bindFramebuffer(D.FRAMEBUFFER,Ft);try{let Ot=C.texture,Gt=Ot.format,Wt=Ot.type;if(!et.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!et.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}rt>=0&&rt<=C.width-_t&&mt>=0&&mt<=C.height-ot&&D.readPixels(rt,mt,_t,ot,vt.convert(Gt),vt.convert(Wt),Pt)}finally{let Ot=P!==null?J.get(P).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(C,rt,mt,_t,ot,Pt,Nt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ft=J.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ft=Ft[Nt]),Ft){let Ot=C.texture,Gt=Ot.format,Wt=Ot.type;if(!et.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!et.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(rt>=0&&rt<=C.width-_t&&mt>=0&&mt<=C.height-ot){at.bindFramebuffer(D.FRAMEBUFFER,Ft);let Bt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.bufferData(D.PIXEL_PACK_BUFFER,Pt.byteLength,D.STREAM_READ),D.readPixels(rt,mt,_t,ot,vt.convert(Gt),vt.convert(Wt),0);let ce=P!==null?J.get(P).__webglFramebuffer:null;at.bindFramebuffer(D.FRAMEBUFFER,ce);let de=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pf(D,de,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Bt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Pt),D.deleteBuffer(Bt),D.deleteSync(de),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,rt=null,mt=0){C.isTexture!==!0&&(qr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),rt=arguments[0]||null,C=arguments[1]);let _t=Math.pow(2,-mt),ot=Math.floor(C.image.width*_t),Pt=Math.floor(C.image.height*_t),Nt=rt!==null?rt.x:0,Ft=rt!==null?rt.y:0;b.setTexture2D(C,0),D.copyTexSubImage2D(D.TEXTURE_2D,mt,0,0,Nt,Ft,ot,Pt),at.unbindTexture()},this.copyTextureToTexture=function(C,rt,mt=null,_t=null,ot=0){C.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture function signature has changed."),_t=arguments[0]||null,C=arguments[1],rt=arguments[2],ot=arguments[3]||0,mt=null);let Pt,Nt,Ft,Ot,Gt,Wt;mt!==null?(Pt=mt.max.x-mt.min.x,Nt=mt.max.y-mt.min.y,Ft=mt.min.x,Ot=mt.min.y):(Pt=C.image.width,Nt=C.image.height,Ft=0,Ot=0),_t!==null?(Gt=_t.x,Wt=_t.y):(Gt=0,Wt=0);let Bt=vt.convert(rt.format),ce=vt.convert(rt.type);b.setTexture2D(rt,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,rt.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,rt.unpackAlignment);let de=D.getParameter(D.UNPACK_ROW_LENGTH),Me=D.getParameter(D.UNPACK_IMAGE_HEIGHT),fn=D.getParameter(D.UNPACK_SKIP_PIXELS),se=D.getParameter(D.UNPACK_SKIP_ROWS),zt=D.getParameter(D.UNPACK_SKIP_IMAGES),Be=C.isCompressedTexture?C.mipmaps[ot]:C.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,Be.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Be.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ft),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ot),C.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ot,Gt,Wt,Pt,Nt,Bt,ce,Be.data):C.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ot,Gt,Wt,Be.width,Be.height,Bt,Be.data):D.texSubImage2D(D.TEXTURE_2D,ot,Gt,Wt,Pt,Nt,Bt,ce,Be),D.pixelStorei(D.UNPACK_ROW_LENGTH,de),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me),D.pixelStorei(D.UNPACK_SKIP_PIXELS,fn),D.pixelStorei(D.UNPACK_SKIP_ROWS,se),D.pixelStorei(D.UNPACK_SKIP_IMAGES,zt),ot===0&&rt.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),at.unbindTexture()},this.copyTextureToTexture3D=function(C,rt,mt=null,_t=null,ot=0){C.isTexture!==!0&&(qr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),mt=arguments[0]||null,_t=arguments[1]||null,C=arguments[2],rt=arguments[3],ot=arguments[4]||0);let Pt,Nt,Ft,Ot,Gt,Wt,Bt,ce,de,Me=C.isCompressedTexture?C.mipmaps[ot]:C.image;mt!==null?(Pt=mt.max.x-mt.min.x,Nt=mt.max.y-mt.min.y,Ft=mt.max.z-mt.min.z,Ot=mt.min.x,Gt=mt.min.y,Wt=mt.min.z):(Pt=Me.width,Nt=Me.height,Ft=Me.depth,Ot=0,Gt=0,Wt=0),_t!==null?(Bt=_t.x,ce=_t.y,de=_t.z):(Bt=0,ce=0,de=0);let fn=vt.convert(rt.format),se=vt.convert(rt.type),zt;if(rt.isData3DTexture)b.setTexture3D(rt,0),zt=D.TEXTURE_3D;else if(rt.isDataArrayTexture||rt.isCompressedArrayTexture)b.setTexture2DArray(rt,0),zt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,rt.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,rt.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,rt.unpackAlignment);let Be=D.getParameter(D.UNPACK_ROW_LENGTH),re=D.getParameter(D.UNPACK_IMAGE_HEIGHT),En=D.getParameter(D.UNPACK_SKIP_PIXELS),is=D.getParameter(D.UNPACK_SKIP_ROWS),dn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Me.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Me.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ot),D.pixelStorei(D.UNPACK_SKIP_ROWS,Gt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Wt),C.isDataTexture||C.isData3DTexture?D.texSubImage3D(zt,ot,Bt,ce,de,Pt,Nt,Ft,fn,se,Me.data):rt.isCompressedArrayTexture?D.compressedTexSubImage3D(zt,ot,Bt,ce,de,Pt,Nt,Ft,fn,Me.data):D.texSubImage3D(zt,ot,Bt,ce,de,Pt,Nt,Ft,fn,se,Me),D.pixelStorei(D.UNPACK_ROW_LENGTH,Be),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re),D.pixelStorei(D.UNPACK_SKIP_PIXELS,En),D.pixelStorei(D.UNPACK_SKIP_ROWS,is),D.pixelStorei(D.UNPACK_SKIP_IMAGES,dn),ot===0&&rt.generateMipmaps&&D.generateMipmap(zt),at.unbindTexture()},this.initRenderTarget=function(C){J.get(C).__webglFramebuffer===void 0&&b.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?b.setTextureCube(C,0):C.isData3DTexture?b.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?b.setTexture2DArray(C,0):b.setTexture2D(C,0),at.unbindTexture()},this.resetState=function(){E=0,I=0,P=null,at.reset(),It.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Kc?"display-p3":"srgb",e.unpackColorSpace=oe.workingColorSpace===Co?"display-p3":"srgb"}};var uo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Rs=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var fo=class extends Ce{constructor(){super(),this.isBone=!0,this.type="Bone"}},sr=class extends xn{constructor(t=null,e=1,n=1,s,r,o,a,c,l=rn,h=rn,u,d){super(null,o,a,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ps=class extends Ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_s=new Qt,uh=new Qt,Fr=[],fh=new si,u1=new Qt,Js=new te,$s=new Ti,po=class extends te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),fh.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),$s.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union($s)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Js.geometry=this.geometry,Js.material=this.material,Js.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$s.copy(this.boundingSphere),$s.applyMatrix4(n),t.ray.intersectsSphere($s)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_s),uh.multiplyMatrices(n,_s),Js.matrixWorld=uh,Js.raycast(t,Fr);for(let o=0,a=Fr.length;o<a;o++){let c=Fr[o];c.instanceId=r,c.object=this,e.push(c)}Fr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sr(new Float32Array(s*this.count),s,this.count,Yc,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var bc=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dh=new Qt,wc=new eo,Or=new Ti,Br=new X,mo=class extends Ce{constructor(t=new ue,e=new bc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(s),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;dh.copy(s).invert(),wc.copy(t.ray).applyMatrix4(dh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let x=d,y=f;x<y;x++){let m=l.getX(x);Br.fromBufferAttribute(u,m),ph(Br,m,c,s,t,e,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let x=d,y=f;x<y;x++)Br.fromBufferAttribute(u,x),ph(Br,x,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ph(i,t,e,n,s,r,o){let a=wc.distanceSqToPoint(i);if(a<e){let c=new X;wc.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new kt:new X);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new X,s=[],r=[],o=[],a=new X,c=new Qt;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new X)}r[0]=new X,o[0]=new X;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(Ye(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,x))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Ye(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),o[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},go=class extends Ln{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Tc=class extends go{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var zr=new X,xa=new tl,_a=new tl,va=new tl,Is=class extends Ln{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new X){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(zr.subVectors(s[0],s[1]).add(s[0]),l=zr);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),xa.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,x,y,m),_a.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,x,y,m),va.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,x,y,m)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),_a.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),va.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(xa.calc(c),_a.calc(c),va.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function mh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function f1(i,t){let e=1-i;return e*e*t}function d1(i,t){return 2*(1-i)*i*t}function p1(i,t){return i*i*t}function Qs(i,t,e,n){return f1(i,t)+d1(i,e)+p1(i,n)}function m1(i,t){let e=1-i;return e*e*e*t}function g1(i,t){let e=1-i;return 3*e*e*i*t}function x1(i,t){return 3*(1-i)*i*i*t}function _1(i,t){return i*i*i*t}function tr(i,t,e,n,s){return m1(i,t)+g1(i,e)+x1(i,n)+_1(i,s)}var Ec=class extends Ln{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ac=class extends Ln{constructor(t=new X,e=new X,n=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,s.x,r.x,o.x,a.x),tr(t,s.y,r.y,o.y,a.y),tr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cc=class extends Ln{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rc=class extends Ln{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pc=class extends Ln{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Ln{constructor(t=new X,e=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new X){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Qs(t,s.x,r.x,o.x),Qs(t,s.y,r.y,o.y),Qs(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ic=class extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(mh(a,c.x,l.x,h.x,u.x),mh(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new kt().fromArray(s))}return this}},v1=Object.freeze({__proto__:null,ArcCurve:Tc,CatmullRomCurve3:Is,CubicBezierCurve:Ec,CubicBezierCurve3:Ac,EllipseCurve:go,LineCurve:Cc,LineCurve3:Rc,QuadraticBezierCurve:Pc,QuadraticBezierCurve3:xo,SplineCurve:Ic});var Ai=class i extends ue{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],x=0,y=[],m=n/2,p=0;M(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function M(){let S=new X,E=new X,I=0,P=(e-t)/n;for(let H=0;H<=r;H++){let st=[],_=H/r,T=_*(e-t)+t;for(let j=0;j<=s;j++){let nt=j/s,R=nt*c+a,F=Math.sin(R),N=Math.cos(R);E.x=T*F,E.y=-_*n+m,E.z=T*N,u.push(E.x,E.y,E.z),S.set(F,P,N).normalize(),d.push(S.x,S.y,S.z),f.push(nt,1-_),st.push(x++)}y.push(st)}for(let H=0;H<s;H++)for(let st=0;st<r;st++){let _=y[st][H],T=y[st+1][H],j=y[st+1][H+1],nt=y[st][H+1];t>0&&(h.push(_,T,nt),I+=3),e>0&&(h.push(T,j,nt),I+=3)}l.addGroup(p,I,0),p+=I}function v(S){let E=x,I=new kt,P=new X,H=0,st=S===!0?t:e,_=S===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),x++;let T=x;for(let j=0;j<=s;j++){let R=j/s*c+a,F=Math.cos(R),N=Math.sin(R);P.x=st*N,P.y=m*_,P.z=st*F,u.push(P.x,P.y,P.z),d.push(0,_,0),I.x=F*.5+.5,I.y=N*.5*_+.5,f.push(I.x,I.y),x++}for(let j=0;j<s;j++){let nt=E+j,R=T+j;S===!0?h.push(R,R+1,nt):h.push(R+1,R,nt),H+=3}l.addGroup(p,H,S===!0?1:2),p+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_o=class i extends Ai{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ls=class i extends ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let v=new X,S=new X,E=new X;for(let I=0;I<e.length;I+=3)f(e[I+0],v),f(e[I+1],S),f(e[I+2],E),c(v,S,E,M)}function c(M,v,S,E){let I=E+1,P=[];for(let H=0;H<=I;H++){P[H]=[];let st=M.clone().lerp(S,H/I),_=v.clone().lerp(S,H/I),T=I-H;for(let j=0;j<=T;j++)j===0&&H===I?P[H][j]=st:P[H][j]=st.clone().lerp(_,j/T)}for(let H=0;H<I;H++)for(let st=0;st<2*(I-H)-1;st++){let _=Math.floor(st/2);st%2===0?(d(P[H][_+1]),d(P[H+1][_]),d(P[H][_])):(d(P[H][_+1]),d(P[H+1][_+1]),d(P[H+1][_]))}}function l(M){let v=new X;for(let S=0;S<r.length;S+=3)v.x=r[S+0],v.y=r[S+1],v.z=r[S+2],v.normalize().multiplyScalar(M),r[S+0]=v.x,r[S+1]=v.y,r[S+2]=v.z}function h(){let M=new X;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let S=m(M)/2/Math.PI+.5,E=p(M)/Math.PI+.5;o.push(S,1-E)}x(),u()}function u(){for(let M=0;M<o.length;M+=6){let v=o[M+0],S=o[M+2],E=o[M+4],I=Math.max(v,S,E),P=Math.min(v,S,E);I>.9&&P<.1&&(v<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let S=M*3;v.x=t[S+0],v.y=t[S+1],v.z=t[S+2]}function x(){let M=new X,v=new X,S=new X,E=new X,I=new kt,P=new kt,H=new kt;for(let st=0,_=0;st<r.length;st+=9,_+=6){M.set(r[st+0],r[st+1],r[st+2]),v.set(r[st+3],r[st+4],r[st+5]),S.set(r[st+6],r[st+7],r[st+8]),I.set(o[_+0],o[_+1]),P.set(o[_+2],o[_+3]),H.set(o[_+4],o[_+5]),E.copy(M).add(v).add(S).divideScalar(3);let T=m(E);y(I,_+0,M,T),y(P,_+2,v,T),y(H,_+4,S,T)}}function y(M,v,S,E){E<0&&M.x===1&&(o[v]=M.x-1),S.x===0&&S.z===0&&(o[v]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},vo=class i extends Ls{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yo=class i extends Ls{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Us=class i extends Ls{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ci=class i extends ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new X,d=new X,f=[],x=[],y=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,S=0;p===0&&o===0?S=.5/e:p===n&&c===Math.PI&&(S=-.5/e);for(let E=0;E<=e;E++){let I=E/e;u.x=-t*Math.cos(s+I*r)*Math.sin(o+v*a),u.y=t*Math.cos(o+v*a),u.z=t*Math.sin(s+I*r)*Math.sin(o+v*a),x.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(I+S,1-v),M.push(l++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let v=h[p][M+1],S=h[p][M],E=h[p+1][M],I=h[p+1][M+1];(p!==0||o>0)&&f.push(v,S,I),(p!==n-1||c<Math.PI)&&f.push(S,E,I)}this.setIndex(f),this.setAttribute("position",new $t(x,3)),this.setAttribute("normal",new $t(y,3)),this.setAttribute("uv",new $t(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Mo=class i extends Ls{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ri=class i extends ue{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],c=[],l=[],h=new X,u=new X,d=new X;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){let y=x/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(y),u.y=(t+e*Math.cos(m))*Math.sin(y),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){let y=(s+1)*f+x-1,m=(s+1)*(f-1)+x-1,p=(s+1)*(f-1)+x,M=(s+1)*f+x;o.push(y,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var So=class i extends ue{constructor(t=new xo(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,c=new X,l=new kt,h=new X,u=[],d=[],f=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function y(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){h=t.getPointAt(v/e,h);let S=o.normals[v],E=o.binormals[v];for(let I=0;I<=s;I++){let P=I/s*Math.PI*2,H=Math.sin(P),st=-Math.cos(P);c.x=st*S.x+H*E.x,c.y=st*S.y+H*E.y,c.z=st*S.z+H*E.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let S=1;S<=s;S++){let E=(s+1)*(v-1)+(S-1),I=(s+1)*v+(S-1),P=(s+1)*v+S,H=(s+1)*(v-1)+S;x.push(E,I,H),x.push(I,P,H)}}function M(){for(let v=0;v<=e;v++)for(let S=0;S<=s;S++)l.x=v/e,l.y=S/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new v1[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pi=class extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function kr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function y1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ds=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Lc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case yl:r=t,a=2*e-n;break;case Ml:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yl:o=t,c=2*n-e;break;case Ml:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),y=x*x,m=y*x,p=-d*m+2*d*y-d*x,M=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,v=(-1-f)*m+(1.5+f)*y+.5*x,S=f*m-f*y;for(let E=0;E!==a;++E)r[E]=p*o[h+E]+M*o[l+E]+v*o[c+E]+S*o[u+E];return r}},Uc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==a;++d)r[d]=o[l+d]*u+o[c+d]*h;return r}},Dc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Un=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=kr(e,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:kr(t.times,Array),values:kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Dc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Lc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&y1(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,d=u-n,f=u+n;for(let x=0;x!==n;++x){let y=e[u+x];if(y!==e[d+x]||y!==e[f+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Un.prototype.TimeBufferType=Float32Array;Un.prototype.ValueBufferType=Float32Array;Un.prototype.DefaultInterpolation=rc;var $i=class extends Un{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Yr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Nc=class extends Un{};Nc.prototype.ValueTypeName="color";var Fc=class extends Un{};Fc.prototype.ValueTypeName="number";var Oc=class extends Ds{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},bo=class extends Un{InterpolantFactoryMethodLinear(t){return new Oc(this.times,this.values,this.getValueSize(),t)}};bo.prototype.ValueTypeName="quaternion";bo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Un{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Yr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Bc=class extends Un{};Bc.prototype.ValueTypeName="vector";var zc=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],x=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},M1=new zc,kc=class{constructor(t){this.manager=t!==void 0?t:M1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};kc.DEFAULT_MATERIAL_NAME="__DEFAULT";var wo=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},To=class extends wo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ya=new Qt,gh=new X,xh=new X,Vc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Qt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;gh.setFromMatrixPosition(t.matrixWorld),e.position.copy(gh),xh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xh),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Hc=class extends Vc{constructor(){super(new ao(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rr=class extends wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Hc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eo=class extends ue{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var el="\\[\\]\\.:\\/",S1=new RegExp("["+el+"]","g"),nl="[^"+el+"]",b1="[^"+el.replace("\\.","")+"]",w1=/((?:WC+[\/:])*)/.source.replace("WC",nl),T1=/(WCOD+)?/.source.replace("WCOD",b1),E1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),A1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),C1=new RegExp("^"+w1+T1+E1+A1+"$"),R1=["material","materials","bones","map"],Gc=class{constructor(t,e,n){let s=n||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ve=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(t){let e=C1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);R1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=Gc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"169"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="169");var{sin:Li,cos:ai,abs:cr,PI:Qe}=Math,il=[[10907230,4344154,12819302,12454434,16722210,1.08],[5915251,3483720,12560329,6365834,12997119,.96],[2569026,8555938,13886714,1138305,1768191,.96],[12745576,7421486,13472344,8199451,16741148,1.24],[2110777,3167827,12224323,1719860,7864087,.88],[4923174,4400680,14647365,9770256,16737285,1.04],[5402529,4555689,14088447,3168394,9302015,.98],[2169908,5452654,11313614,5252975,15426047,.83],[10703661,6567456,15516293,6957586,16756261,1.08],[2630710,9068600,16173160,9245218,16758059,1.2],[14924991,5515322,16106379,10030118,16717385,.8],[1602672,2710113,15841874,1083265,1769434,1.12]],P1=[[7496820,3294558,14136188,15242773,16758297],[2975857,1653568,12115663,1078628,4456395],[2628395,5132374,13345943,9701658,16718111],[9213102,3491683,11129826,1396868,8774399],[2366783,4272221,11974862,3415617,15035903],[1320775,2440291,7262463,2446977,8843007],[8797770,9050148,16755832,5578022,16729646],[3413799,8602406,16768404,8729619,16757813],[10135754,4346237,12641023,1451334,6344446],[1913909,3303523,14522201,8536604,5308383],[10000558,2635088,15136510,9613521,5823481],[5450816,3547702,12864043,8462366,16754228]],cn=(i,t=.1,e=.63,n=0)=>new Pi({color:i,metalness:t,roughness:e,emissive:n}),Hn=(i,t=1)=>{let e=new Ne;return e.scale.set(t,1,t),i.add(e),e};function Po(i,t,e,n=0,s=0,r=0){let o=new te(t,e);return o.position.set(n,s,r),i.add(o),o}function Ve(i,t,e,n,s,r,o,a,c=0,l=0,h=9){let u=Po(i,new Ci(1,h,Math.ceil(h*.7)),t,e,n,s);return u.scale.set(r,o,a),u.rotation.set(l,0,c),u}function kh(i,t,e,n){let s=e.flat(2),r=[],o=(e.length-1)*n;for(let c=0;c<o;c+=n)for(let l=0;l<n;l++){let h=c+l,u=c+(l+1)%n;r.push(h,h+n,u,u,h+n,u+n)}for(let c=1;c<n-1;c++)r.push(0,c,c+1,o,o+c+1,o+c);let a=new ue;return a.setAttribute("position",new $t(s,3)),a.setIndex(r),a.computeVertexNormals(),Po(i,a,t)}function ge(i,t,e,n=12,s=1,r=null){let o=c=>Math.sign(c)*Math.pow(cr(c),s),a=e.map(([c,l,h,u=0,d=0],f)=>Array.from({length:n},(x,y)=>{let m=y*Qe*2/n,p=o(ai(m)),M=o(Li(m)),v=[u+l*p,c,d+h*M];return r?r(v,p,M,f,m):v}));return e[0][0]>e.at(-1)[0]&&a.reverse(),kh(i,t,a,n)}function ye(i,t,e,n=6){let s=e.map(a=>new X(...a)),r=[],o=new X(1,0,0);for(let a=0;a<e.length;a++){let c=e[a],l=s[a],h=s[Math.min(a+1,s.length-1)].clone().sub(s[Math.max(0,a-1)]).normalize();Math.abs(o.dot(h))>.97&&(o=Math.abs(h.y)<.9?new X(0,1,0):new X(0,0,1)),o.addScaledVector(h,-o.dot(h)).normalize();let u=o.clone().cross(h);r.push(Array.from({length:n},(d,f)=>{let x=f*2*Qe/n;return l.clone().addScaledVector(o,c[3]*ai(x)).addScaledVector(u,(c[4]??c[3])*Li(x)).toArray()}))}return kh(i,t,r,n)}function Sn(i,t,e,...n){return ye(i,t,n.map(s=>[...s,e]),5)}function Gn(i,t,e,n,s,r=.73){return Po(i,new yo(r),t,e,n,s)}function ln(i,t,e,n,s,r,o=0,a=0,c=0){ge(i,t,[[e-r/2,n-.42,s-.42,o,a],[e-r*.32,n,s,o,a],[e+r*.32,n,s,o,a],[e+r/2,n-.42,s-.42,o,a]],12,1,([l,h,u],d,f)=>[l,h+c*f,u])}function me(i,t,e,n,s,r,o,a,c=0){let l=ge(i,t,[[-o,.08,.08,a*.1],[-o*.46,.68*a,.61*r,a*.32],[o*.34,a,r],[o*.76,a*.65,r*.8],[o,.05,.06,a*.3]],6,.75);return l.position.set(e,n,s),l.rotation.y=-c,l}function Vh(i,t,e=0){let[n,s,r,o,a]=(e?P1:il)[t],c=il[t][5],[l,h,u,d,f,x,y,m,p,M,v,S]=il.map((w,W)=>t===W),E=h||x||p||S,I=l||E||d,P=m||f,H=cn(n,u?.55:h||S?.21:.045,S?.34:.68),st=cn(s,p||d||P?.16:.68,P?.76:.36),_=cn(r,h||p?.33:.66,.29),T=cn(o,.05,.82),j=cn(d||p?4991262:3154218,.09,.69),nt=cn(u?1385268:P?n:1512480,.16,.71),R=cn(a,.24,.35,a),F=cn(u||y?r:10397109,.78,.26),N=cn(6559265,.02,.78),L=cn(new Vt(s).multiplyScalar(1.65),.57,.43),U=cn(new Vt(o).multiplyScalar(.43),.06,.9),z=cn(new Vt(o).multiplyScalar(1.47),.1,.69),B=Hn(i.chest,c),V=Hn(i.hips,v?.93:c),it=u||M||y,dt=P?st:I?H:nt;ge(B,dt,[[-8,7.3,9],[-2,9.3,12],[4,9.4,11.8],[10,10.6,13.4],[18,11.5,17.4],[24,12.4,19],[28,11,20],[31,8.5,18],[34,7.9,12],[38,6.6,6.1,1]],18,.86),ge(B,H,[[29,7.6,7.8],[37,6.9,6.2,1],[42,6.2,5.7,1.4],[46,7,6,1.4]]);for(let w of[-1,1]){if(Ve(B,dt,-3,31,w*10,6.9,4.7,12,.06,-w*.38),Ve(B,dt,-7.2,22,8*w,5.9,11.6,8.3,-.17,w*.27),!P){ge(B,it||v?st:H,[[v?13:15.5,1,3,10,7*w],[17.6,4.3,7.8,10.3,8.4*w],[21.5,5.4,9.4,10.5,9.8*w],[26,4.9,9.2,10.1,10.4*w],[29,3.8,9,8.5,10.3*w],[31.5,2.1,6,6.6,11*w]],12,it?.59:.84,([q,ct,bt],Rt,Mt)=>[q,ct+w*Mt*1.35,bt]);for(let q=0;q<3;q++){let ct=13.7-5.8*q;Ve(B,it||v?nt:H,9.5-q*.45,ct,w*3.65,3,3.47,3.94,0,w*.14,8),it||Ve(B,dt,5.65-q*.5,ct,w*(11.7-q*.9),3.5,5.3,3.27,-.23,-.33*w,7)}}if(h||x)for(let W=0;W<3;W++){let q=6+W*2;ye(B,R,[[q+2,30,w*14,.06],[q+4,27,w*13,.29],[15.81,24-W,w*(11-W*2),.49],[15.54,22-W,w*5,.08]],4)}if(h||x||y||S){for(let W=0;W<4;W++){let q=19-5.1*W,ct=[[2,q+4,w*(17-W*.95),1.2],[9,q+2,w*(14-W*1.1),2.7],[12.5-W*.45,q-.3,w*8,2.1],[12.6-W*.39,q-2.8,w*2,.15]];ye(B,st,ct,7),ye(B,W%2?L:R,ct.map(([bt,Rt,Mt,ht])=>[bt+ht*.75,Rt-ht*.52,Mt+w*.36,ht*.19]),5)}ye(B,st,[[-8,34,w*9,3.5],[-13,39,w*11,2],[-16,44,w*12,.08]])}if((u||M||y)&&(ye(B,_,[[14.8,17,w*1,.8],[15.5,20,w*10,1.3],[13,26,w*16,.85],[8,30,w*18,.21]]),ye(B,u?R:L,[[14,26,w*3,.1],[15.7,25,w*7,1.2],[14,27,w*13,.16]])),v)for(let W=0;W<5;W++)Sn(B,_,.32,[11.1,3+W*2,w*4.4],[12.9,4.5+W*2,0],[11.1,6+W*2,-w*4.4])}if(it||v)for(let w=0;w<3;w++){let W=3+w*5;ge(B,v?T:st,[[W-3,11+w*.7,13+w*1.1],[W-2,11.9+w*.7,14+w*1.1],[W+3.4,11.8+w*.7,14+w*1.1]],12,.77,([q,ct,bt],Rt)=>[q,ct-2*Rt*Rt,bt])}if(l||f||p||d){let w=Hn(B);w.position.set(0,16,0),w.rotation.x=.72,ge(w,j,[[-3.4,14.4,23],[-3,15.3,23.5],[3,15.3,23.5],[3.4,14.4,23]],20,.88,([W,q,ct],bt,Rt)=>[W+(Rt>0?1.6*Rt:2.4*Rt),q,ct]);for(let W of[-1,1])Sn(w,_,.26,[11,W*2.7,-13],[14.5,W*2.7,-6],[15.5,W*2.7,0],[15.4,W*2.7,6],[12,W*2.7,15]);for(let W=-1;W<=1;W++)Gn(w,F,15.5,W*2.5,5);if(me(w,_,15.9,0,-1,4.1,4.2,1.2),me(w,st,16.9,0,-1,3.6,3.5,1),l||d){Sn(B,N,.52,[12.8,29,-9],[15.5,25,-8],[15.8,22,-7],[15,19,-7]);for(let W=0;W<4;W++)Sn(B,nt,.24,[14.8,27-W*2,-10],[15.8,26-W*2,-8],[15.6,25-W*2,-5])}}if(d){ge(B,cn(11700580),[[0,11,13,3],[8,12,16,2],[15,13,19,3],[25,10,16,7],[28,7,10,8]],14,.66);for(let w=0;w<6;w++)Ve(B,N,16,14+w%3*3,ai(w*9)*7,.9,w%2?2:4,1.3)}if(l||m||f||M||y){let w=P?st:T;ge(B,w,[[28,7,12],[31,12.1,15],[34,12,15.2],[37,10,12],[40,9,9]],18,.82,([W,q,ct],bt,Rt,Mt,ht)=>[W,q-2*bt+.9*Li(ht*4+Mt),ct]);for(let W=0;W<2;W++)ln(B,W?w:P?nt:U,34+W*3,12-W,14-W*1.3,2,0,0,W?2:-2)}if(!I||h||x||S){let w=P?24:21,W=P?12:15;me(B,_,W,w,0,5.7,9,2.4),me(B,nt,W+1.6,w,0,4.9,8,2),me(B,R,W+3.1,w,0,2.8,6,1.6)}ge(V,E?H:nt,[[-10,7,9],[-7,10,15],[-1,11,16],[7,10,14],[18,10,12]],14,.8),ge(V,d?j:T,[[0,10,15],[2,12,16],[5,11,14.8],[8,12,16],[11,11,14],[14,11,13.1]],16,.85,([w,W,q],ct,bt,Rt,Mt)=>[w,W+bt*1.8,q]),ln(V,j,6.5,12.4,16.7,5.1,0,0,-1.7);for(let w=-3;w<=3;w++)Gn(V,_,12.5*ai(w*.45),6.5-1.6*Li(w*.45),16.7*Li(w*.45));me(V,_,12.8,6,0,5.8,6.3,2.3),me(V,nt,14.2,6,0,4.3,4.7,1.8),me(V,E||u||P?R:F,15.4,6,0,2.4,3.6,1.4),E||ge(V,d?cn(10188115):P?st:T,[[-21,1,1.1,13],[-15,1.2,5,12],[-6,1,7,11],[3,1,6,11]],10,.63,([w,W,q],ct,bt,Rt,Mt)=>[w+.52*ai(5*Mt),W,q]);for(let w of[-1,1]){let W=d||P;if(!E&&!v)for(let q=0;q<(W?1:3);q++){let ct=-10+q*5,bt=W?18:6;me(V,W||q%2?st:L,-1,ct,w*(16.6-q*.5),9-q,bt,2.5,w*Qe*.5)}if(l||S||M)for(let q=0;q<9;q++){let ct=q/8*1.9,bt=Po(V,new Ri(1.23,.37,4,7),q%3===0?_:F,12*ai(ct),3-6*Li(Qe*q/8),w*17*Li(ct));bt.rotation.y=.5*Qe-w*ct,bt.rotation.x=q%2?.91:-.14}}for(let w of[-1,1]){let W=w===1?"N":"F",q=Hn(i["arm"+W],c),ct=Hn(i["fore"+W],c),bt=Hn(i["thigh"+W],c*.96),Rt=Hn(i["shin"+W],c*.96),Mt=Hn(i["foot"+W],.44+.56*c),ht=Hn(i["hand"+W],.44+.56*c),D=I?H:P?st:v?H:nt;if(ge(q,D,[[5.9,3,3],[3,7.8,7.7],[-2,8.4,8.1],[-6,7.35,7],[-10,6.65,5.86],[-15,6.5,5.6,-.4],[-20,5.4,4.9],[-24,4.7,4.6],[-28,3.8,3.7]],12),Ve(q,D,3.2,-13,0,4.8,9.3,5.35,.04,0,10),Ve(q,D,-3.3,-11,w,4.6,10.4,5.1,.16,.06*w),E)for(let J=0;J<2;J++){let b=6-J*.5,g=-8-J*5;ye(q,p?st:L,[[-7,g,w*b*.33,.1],[-3,g-2,w*b,1.3],[1,g-3,w*(b+.3),1.1],[5,g-2,w*(b-1.6),.07]],5)}if((!E||S)&&(ln(q,d?j:u?nt:T,-11,8.1,6.9,3.8,0,0,w*1.35),ln(q,_,-13,8,6.9,1,0,0,w*1.35)),(u||M||y||f)&&(me(q,st,0,-13,w*5.7,6,9,2,w*Qe*.5),Sn(q,u?R:_,.46,[0,-17,w*6.8],[0,-12,w*7.9],[0,-7,w*7])),v)ln(q,_,-6,8.4,7.7,2.1),me(q,R,0,-6,w*7.6,2.2,3.3,1.3,w*Qe*.5);else if(!d&&!p){let J=Hn(q,w===1&&!P?1.06:.86);if(J.position.set(0,.3,w*1.8),ge(J,st,[[-8.3,8.9,8.2],[-7.6,10.3,9.8],[-6.3,10.7,10.6],[-.5,11,11.8],[4,10.2,10.4],[7,7.4,7.5],[8.8,3,3]],14,.76,([b,g,k],ut,ft)=>[b,g-.85*ft*w-1.6*cr(ut),k]),ln(J,E?L:_,-7.3,11.1,11,1.65,0,0,-1.2*w),l||M||y)for(let b of[-1,1]){ye(J,_,[[b*1,6,w*12,.29],[b*6,4,w*11.6,.59],[b*8,0,w*10,.39],[b*6,-4,w*11.6,.46],[b*1,-8,w*11.5,.19]],5);for(let g of[0,1,2])Gn(J,F,b*(7.95-cr(g-1)),2.8-3.1*g,w*10.56,.63)}if(!P){me(J,M?_:L,0,-1,w*10.4,8.3,8.4,2.1,w*Qe*.5),me(J,st,0,-1.2,w*11.7,6.8,7,1.75,w*Qe*.5),me(J,h||u||x||S?R:L,0,-1,w*13,2.2,4.3,1.3,w*Qe*.5);for(let b of[-1,1])Gn(J,_,b*5,-1,w*12.7,.88)}if(!u&&!P&&(w===1||E||y||M)){let b=(w===1?1:.73)*(h?1.25:1);for(let g=0;g<4;g++){let k=-7+g*4.4,ut=(g===1?15:g===2?11:g===0?10:7)*b,ft=h?-7:-4+g*.83,pt=g===1?1:6;Ve(J,M?L:st,k,4,w*pt,3.9,3.2,4,0,0,7),ye(J,y?_:x?R:h?L:M||S?_:F,[[k,3,w*pt,3.7],[k+ft*.38,5+ut*.33,w*(pt+1.6),2.5],[k+ft*.75,5+ut*.74,w*(pt+3),1.2],[k+ft,4+ut,w*(pt+4),.065]],7)}}if(u)for(let b=0;b<3;b++)Sn(J,R,.65,[-9,2-b*2.7,w*8],[-6,2-b*2.7,w*10.9],[-3,2-b*2.7,w*11.8])}else if(p)for(let J=0;J<24;J++){let b=Qe*.41+J*2.4,g=ai(b),k=Li(b),ut=6-J*.59;ye(q,J%3===0?st:H,[[4*g,ut,4*k,3.9],[8*g,ut-2,8*k,3.4],[12*g-3,ut-9,11*k,.07]],5)}else{Sn(q,N,.39,[0,3,w*7.6],[3,0,w*7.8],[1,-4,w*8.2],[-1,-8,w*6.8]);for(let J=0;J<4;J++)Sn(q,nt,.31,[-1,2-J*2.4,w*7.8],[4-J,1-J*2.4,w*7.3])}ge(ct,D,[[3.4,3.8,3.5],[0,5.6,5.3],[-5,6.7,6.4,1],[-10,6.3,5.8,1],[-16,4.9,4.3,.4],[-22,3.7,3.5],[-24,3.2,3.1]],11);let Et=E&&!S||d;if(!d&&(ge(ct,Et?H:st,[[-3,6.6,6.7],[-4,7.7,7.3],[-9,7.6,7.1,.5],[-15,6,6.1,.35],[-20,5.1,5.3]],10,.72,([J,b,g],k,ut,ft)=>[J,b+(ft<2?2.3*ut*w:0),g]),me(ct,Et?st:L,0,-10,w*6.8,5.6,11.6,1.9,w*Qe*.5),me(ct,h||u||x||S?R:_,0,-10,w*8.2,1.38,6.7,.85,w*Qe*.5),l||h||y||M||x))for(let J=0;J<3;J++){let b=-6-4*J;ye(ct,h||x?L:M?_:F,[[-4,b,w*4,2.5],[-7,b+1,w*5,1.6],[-11+J,b+6,w*6,.07]])}for(let J of[0,1]){let b=J?-19:-6,g=J?5.7:7.7;ln(ct,Et?j:P?T:_,b,g,g,J?3.3:2.1,.3,0,J?.7*w:1.75*w),Et||Gn(ct,F,4.8,b+.5,w*(g-1.43),.86)}if(ln(ct,u?R:j,-21.5,4.9,4.7,2),!d)for(let J=0;J<3;J++){let b=-7-J*3.3,g=7.6-J*.34;ye(ct,J===0?_:E?L:F,[[1,b+.3,w*(g-.6),.29],[5,b-1,w*(g-.94),.51],[g+.74,b-2,0,.49],[5,b-1,-w*(g-.94),.4],[2,b,-w*(g-.6),.19]],5)}let Z=E||d,et=Z||v?H:j;ge(ht,et,[[2,3.9,3.4],[0,4.1,3.6],[-3,5.25,4,.4],[-7,5.3,4.33,.2],[-9.6,4.35,3.55,.3]],10,.66);for(let J=0;J<4;J++){let b=4-J*2.54,g=-8.2+.22*J*J;if(Ve(ht,et,b,g,-w,1.61,2.95,3.9,-.08,w*.21,7),Z||v){if(E){let k=J%2?.54:.32;ye(ht,p?_:L,[[b,g+5,3.41*w,.06],[b,g+1.6,4.1*w,k],[b,g,4.64*w,k+.36],[b,g-4,3.29*w,.055]],5)}ye(ht,p?_:st,[[b,g,-w*3.1,1.38],[b,g+1,-w*5,.98],[b,g+4,-w*5.2,.09]],5)}else Ve(ht,st,b,g+.55,2.9*w,1.6,2.37,1.62,0,w*.14,6),Gn(ht,F,b,g-.14,4*w,.91)}Ve(ht,et,4.45,-4,-w*2.7,2.1,3.9,2.8,.29,w*.37,7),Ve(ht,et,2.2,-6.7,-w*4.2,3.24,2.2,1.72,.47,0,7),Z||me(ht,st,0,-3,w*3.55,4.8,4.3,1.49,w*Qe*.5);let at=E?H:P||d||v?st:nt;ge(bt,at,[[5,7.2,6.7],[-1,9.7,8.7],[-8,10.1,9.25],[-15,9.95,8.7,.45],[-24,8.1,6.8,.94],[-30,6.9,5.98,.49],[-35,6.2,5.7],[-39,4.2,4.9]],12,.93),Ve(bt,at,3.6,-17,w*4,5.73,14,4.8,.07,.07*w),Ve(bt,at,5.2,-24,-w*2.6,4,8,4.2,-.18,.06*w),(p||d||l||P||v)&&(ln(bt,l?T:j,-18,10.42,9.5,3.65,0,0,w*2.25),ln(bt,P?T:j,-22,9.57,8.74,2.3,.5,0,w*2.25)),!d&&!p&&(me(bt,it?st:E?L:v?T:st,2,-16,w*8.2,7.7,14,2.4,w*1.33),P||me(bt,E||u?R:_,3.2,-16,w*10.15,1.28,8.7,.8,w*1.33)),ge(Rt,at,[[4.8,4.6,4.4],[0,6.6,6.3],[-7,7.56,6.3,-.88],[-12,7.52,6.76,-1.4],[-20,6.33,5.5,-1.75],[-28,4.2,4.16,-.92],[-33,3.86,3.91],[-36,3.6,3.85]],11),p||(ge(Rt,d?j:st,[[-6,7.88,7,-.44],[-11,8.2,7.45,-1],[-20,7.31,6.29,-1.08],[-29,5.6,5.5],[-34,5.8,5.5]],11,.75),me(Rt,Et?st:L,6,-17,0,4.5,14,1.5),me(Rt,u||x?R:_,7.1,-15,0,.91,9.5,.9));for(let J=0;J<2;J++){let b=J?-28:-10,g=J?6.6:9.6;ln(Rt,J?T:j,b,g,g*.93,J?3.15:3,J?0:-.91,0,w*1.36),ln(Rt,_,b-1.46,g+.07,g*.93+.07,.72,J?0:-.91,0,w*1.36),Gn(Rt,F,0,b+1.4,w*g*.93,.83)}if(E||l||M||v||u||y){let J=u||h||x?R:l||M?_:L;for(let b=0;b<3;b++){let g=-13-b*4.3,k=7.2-.48*b;ye(Rt,st,[[-6,g-2,w*(k-1),.68],[-2,g,w*k,1.5],[3.6,g-1.4,w*(k-.77),1.8],[5,g-5,w*(k-2),.1]],6),ye(Rt,J,[[-6,g-2,w*(k-.36),.06],[-2,g-1,w*(k+.99),.34],[3.6,g-2.58,w*(k+.33),.34],[5,g-5,w*(k-1.2),.1]],4)}}Ve(Rt,at,1,0,0,6.76,6.2,6.2),p||(me(Rt,d?j:st,5.6,0,0,7.8,9,3.6),me(Rt,x||u||S?R:L,8.5,.15,0,4.36,5.26,1.4),me(Rt,st,2.8,-1,w*5.2,4.7,6.1,1.93,w*1.05),Gn(Rt,_,4.1,0,w*6.56,.99)),(h||y||x||M)&&ye(Rt,x||h?L:_,[[-4,-13,w*4,3.1],[-8,-10,w*6,2.4],[-12,-2,w*7,.08]],6);let wt=E&&!S;if(ge(Mt,wt?H:nt,[[-6,10.2,5.1,4.9],[-5.65,11.4,5.75,5],[-3.72,11.3,5.9,5],[-3.21,10.6,5.4,5]],14,.62),ge(Mt,wt?H:j,[[-4,10.85,5.41,4.85],[-1.85,10.43,5.35,4.6],[.6,7.38,5,2.5],[4.5,5.8,5.1],[7,5.22,5]],12,.7),wt){for(let J=-1;J<=1;J++)Ve(Mt,H,10,-2.61,J*3.6,4.43,2.9,2.56,-.1,0,7);for(let J=-1;J<=1;J++)ye(Mt,p?_:L,[[9,-2,J*3.4,2.42],[14,-1.65,J*3.9,1.83],[18,-4.8,J*4.7,.09]])}else{for(let J=0;J<3;J++){let b=Ve(Mt,d||P?j:J%2?st:L,4+4.05*J,1.63-J*1.86,0,4.9,2.31,5.79,-.4,0,8);J===2&&(b.rotation.z=-.22)}ln(Mt,_,5.1,6.08,5.73,1.6);for(let J=0;J<3;J++)Sn(Mt,J===0?_:F,.32,[3+J*3,-1,w*5.7],[4+J*3,2-J*1.4,w*4.96],[6+J*3,3-J*1.6,0],[4+J*3,2-J*1.4,-w*4.96]);Sn(Mt,L,.43,[-5,-4,w*4],[4,-4.36,w*5.96],[11,-4.44,w*5.52],[16,-4.55,w*2.7])}}for(let w=0;w<3;w++){let W=i["tail"+w];if(S)for(let q=-1;q<=1;q++){let ct=2.54-w*.68;ye(W,H,[[.9,2,5*q,ct+.4],[-1,-6,6*q,ct],[-.1,-15,5*q,w===2?.06:ct-.18]]);for(let bt=0;bt<3;bt++)Gn(W,R,-1-ct,-3-4*bt,q*6,.53)}else if(!u)for(let q=-1;q<=1;q++){let ct=P||y?7:l||M?5:3.3,bt=5.1*q,Rt=w===2?12+ai(q*3)*4:15;ge(W,q===1?T:q===0?U:z,[[1,1.34,ct,q,bt],[-5,1.18,ct*1.14,.4+q,bt],[-Rt,1.12,w===2?.23:ct,q,bt]],10,.75,([Mt,ht,D],Et,Z,et,at)=>[Mt-.79*ai(3*at+w*.28),ht,D])}}let G=i.weapon;if(!(!G||![0,2,3,6,9,10].includes(t))){if(u||v){for(let w=-1;w<=1;w++){let W=w*(v?10:4);ye(G,v?F:R,[[3*w,-4,3.8,1.56],[W*.7,-13,4.6,1.57],[W*(v?2.36:1.55),-25+cr(w)*4,3.75,.05]])}return}Sn(G,j,1.66,[-11,-5,-.87],[24,-5,-.87]);for(let w of[-10,10,19,23])Sn(G,_,2.1,[w-1,-5,-.87],[w+1,-5,-.87]);if(M){ge(G,st,[[3,6,5.7,22,-.8],[1,8,7.3,22,-.8],[-13,8,7.3,22,-.8],[-15,6,5.7,22,-.8]],8,.33);for(let w of[0,-12])ln(G,_,w,10.36,8.64,1.85,22,-.8);me(G,R,22,-5,6.6,4.6,5.3,1.4,Qe*.5)}else if(y)ye(G,_,[[22,-5,-.87,3.3],[26,-11,-.87,4],[25,-18,-.87,3.37],[21,-25,-.87,1.7],[10,-28,-.87,.12]],7);else{let w=d?L:F;ge(G,st,[[-3,7,2.9,21],[-8,6.4,2.75,21],[-16,11,1.47,20],[-19,12,.42,20]],8,.52,([W,q,ct],bt,Rt,Mt)=>[W,d?q:q+cr(bt)*(2-Mt*1.45),ct]),ye(G,w,[[7,-22,0,.14],[11,-20,0,1.45],[20,-19.2,0,1.92],[29,-20,0,1.45],[33,-22,0,.09]],6),Gn(G,_,21,-6,2.7,1.6)}}}var Fs=Math.PI,{sin:Ie,cos:Fe}=Math,tn=i=>{i(1),i(-1)},Io=([i,t,e])=>new X(i,t,e),I1=[[1,0,0],[.7,0,.7],[0,0,1],[0,1,0]];function Hh(i,t,e=0){let n=(R,F)=>{F.attributes.normal||F.computeVertexNormals();let N=new te(F,R);return i.head.add(N),N},s=(R,F=.1,N=.53,L=0)=>new Pi({color:R,metalness:F,roughness:N,emissive:L}),r=s(722960,0,.89),o=s(1642270,.05,.79),a=s(328458,0,1),c=s(14336926,.12,.43),l=s(12882514,.78,.34),h=s(3617090,.69,.38),u=s(9864843,.72,.35),d=s(15785915,.05,.31),f=s(3285031,.2,.6),x=(R,F=R)=>s(F,.14,.29,R),y=(R,F,N,L,U,z=U,B=U,V=0,it=0,dt=9)=>{let G=n(R,new Ci(1,dt,Math.max(4,dt-3)));return G.scale.set(U,z,B),G.position.set(F,N,L),G.rotation.set(0,it,V,"YXZ"),G};function m(R,F,N){let L=new ue;L.setAttribute("position",new $t(F,3)),L.setIndex(N),n(R,L)}function p(R,F,N,L,U=!0){let z=[],B=[];for(let V=0;V<N;V++)for(let it=0;it<F;it++)if(z.push(...L(V,it*2*Fs/F)),V>0){let dt=V*F+it,G=V*F+(it+1)%F;B.push(dt-F,dt,G-F,G-F,dt,G)}if(U)for(let V of[0,(N-1)*F]){let it=[0,0,0],dt=z.length/3;for(let G=0;G<F;G++)for(let w=0;w<3;w++)it[w]+=z[(V+G)*3+w]/F;z.push(...it);for(let G=0;G<F;G++){let w=V+G,W=V+(G+1)%F;V?B.push(dt,W,w):B.push(dt,w,W)}}m(R,z,B)}function M(R,F,N=16,L=0){p(R,N,F.length,(U,z)=>{let[B,V,it,dt,G=0,w=0]=F[U],W=Fe(z),q=Ie(z),ct=1+L*Fe(z*N*.5);return[(V+it+(V-it)*W*ct)*.5,B+G*q*q+w*Math.max(0,-W),dt*q*ct]})}function v(R,F,N=7,L=1){let U=F.map((V,it)=>Io(F[Math.min(F.length-1,it+1)]).sub(Io(F[Math.max(0,it-1)])).normalize()),z=new X(0,0,1),B=U.map(V=>(Math.abs(V.dot(z))>.98&&z.set(0,1,0),Math.abs(V.dot(z))>.98&&z.set(1,0,0),z.addScaledVector(V,-z.dot(V)).normalize(),[z.clone(),z.clone().cross(V)]));p(R,N,F.length,(V,it)=>{let[dt,G]=B[V],w=F[V],W=w[3];return Io(w).addScaledVector(dt,W*Fe(it)).addScaledVector(G,L*W*Ie(it)).toArray()})}function S(R,F,N,L=.5,U=1){let z=Io(I1[U]);z.z*=F;let B=N.map(([W,q,ct])=>new X(W,q,F*ct)),V=B.reduce((W,q)=>W.add(q),new X).divideScalar(B.length),it=new X;B.forEach((W,q)=>it.add(W.clone().sub(V).cross(B[(q+1)%B.length].clone().sub(V)))),it.dot(z)<0&&B.reverse();let dt=B.length,G=[],w=[];for(let[W,q]of[[.82,-.8],[1,0],[.8,.4],[.012,1]])for(let ct of B)G.push(...V.clone().lerp(ct,W).addScaledVector(z,q*L).toArray());for(let W=0;W<3;W++)for(let q=0;q<dt;q++){let ct=q+W*dt,bt=(q+1)%dt+W*dt;w.push(ct,bt,ct+dt,bt,bt+dt,ct+dt)}for(let W=1;W<dt-1;W++)w.push(0,W+1,W,dt*3,dt*3+W,dt*3+W+1);m(R,G,w)}let E=(R,F,N,L=7,U=1)=>v(R,N.map(([z,B,V,it])=>[z,B,F*V,it]),L,U);function I(R,F,N=10,L=9,U=4,z=1){let B=[[.25,-.68,-2.62],[0,.32,-1.7],[-2,1.66,2.4],[-1.85,-.03,1.8],[-1.1,-.8,.1]],V=(it,dt,G,w)=>S(it,R,B.map(([W,q,ct])=>[N+W*dt+G,L+q*dt,U+ct*dt]),w);V(a,z*1.35,-.3,.45),V(F,z,.25,.5),V(x(F.emissive.getHex(),16770777),z*.55,.36,.53)}function P(R,F,N,L,U,z,B,V=d){tn(it=>{for(let dt=0;dt<N;dt++){let G=(dt+.5)*L/N,w=R-Math.pow(G/L,2)*U,W=F+.1*dt,q=z*(dt===N-2?1.5:.94),ct=L/N*.49;E(V,it,[[w,W+B*.52,G,ct],[w+.1,W-B*.38,G,ct*.92],[w-.2,W-B*q,G,ct*.16]],6)}})}function H(R,F,N,L=0){M(N,[[-4,6,-13,10,3],[2,9,-14,11],[11,10,-13,11],[18,10,-10,8],[22,4,-7,4],[23,1,-4,2]],20,.02);let U=[[11,15,0],[10,14,5],[8,11,9],[7,7,10.6],[6,2,12],[4,-4,14],[1,-10,17]];tn(z=>{let B=[U,[[8,20,0],[7,19,6],[5,15,9.7],[3,10,12],[2,3,13],[-2,-3,15],[-3,-11,19]],[[0,23,0],[-1,22,6],[-3,18,11],[-4,11,12.6],[-4,3,13],[-7,-3,15],[-10,-10,18]],[[-8,22+L,0],[-9,21+L,5],[-10,16,10],[-12,10,11],[-13,3,12],[-14,-3,13],[-16,-9,16]],[[-14-L,15+L,0],[-14-L,14,2],[-15,12,4],[-16,8,7],[-17,2,8],[-18,-4,9],[-19,-10,11]],[[-15-L,14+L,0],[-16-L,13,0],[-17,11,0],[-18,8,0],[-19,2,0],[-20,-4,0],[-22,-10,0]]],V=[],it=[];B.forEach((dt,G)=>dt.forEach(([w,W,q],ct)=>{if(V.push(w,W,z*q),!G||!ct)return;let bt=G*7+ct,Rt=[bt-8,bt-1,bt,bt-8,bt,bt-7];it.push(...z===1?Rt:Rt.reverse())})),m(R,V,it),E(F,z,U.map(([dt,G,w])=>[dt+.2,G,w,.67]),8);for(let dt=0;dt<4;dt++)E(dt%2?R:N,z,[[9-dt*.92,16-dt*2,4+dt*2,.1],[4-dt*1.35,18-dt*3,8.35+dt*1.8,.69],[-3-dt*1.7,19-dt*3,10+dt*.78,.88],[-7-dt*2,18-dt*3,10.65+dt*.37,.7],[-10-dt*1.7,16-dt*4.5,9.36,.1]],7)})}function st(R,F,N,L){M(o,[[-2,9,-1,4],[1,11,-7,6],[7,10,-9,8],[11,8,-11,9],[16,10,-9,8.6],[20,5,-6,5],[21,1,-4,3]]),M(R,[[-2,9,-2,3.8],[-.8,11,-4,5.5],[1,10.7,-6,6.1],[1.6,9,-7,5.7]],12),M(R,[[11,10,-10,9],[15,11,-11,9.6],[18,9,-10,8.5],[21,5,-6,5.6],[21.5,2,-3,2]]),P(10.9,4.35,5,5.8,2.1,1.65,1),P(10.8,1.15,5,5.8,2,1.45,-1,R),tn(U=>{S(R,U,[[10.5,9,2],[9,7.8,4],[5,9,8.7],[4,6,9.1],[7,4,6],[10,3.8,4]],1.5),S(R,U,[[1,8,9],[5,6.5,8],[9,1,4],[8,-1,3],[2,1,7],[-1,5,9]],.9,2),S(R,U,[[11,11,.2],[11,14,2],[6,16,8],[4,13,9],[7,11,7],[9,10,4]],1.65),I(U,N,10.1,9.55,4,1.09),E(F,U,[[11.1,9.8,.48,.41],[10.8,10.65,3,.6],[8.3,12,6.45,.75],[4,14,10,.06]],7),E(R,U,[[10.8,10,.7,.45],[10.9,7,1.65,.53],[10.85,4.6,2.57,.96],[9.2,4.1,4.5,.57]],7),L&&E(F,U,[[9,1,4.15,1],[10,-1,3,.94],[10,-4,1,.05]],7)}),S(a,1,[[11.16,8.8,0],[11.3,5.1,-1.65],[11.7,4.9,0],[11.3,5.1,1.65]],.4,0)}if(t===0){let R=s(e?6962193:5311770,.1,.76),F=s(e?16756506:11544872,.27,.39),N=s(e?3557218:4470598,.72,.42),L=s(8483706,.72,.34),U=x(e?16758297:16711697);H(R,F,f),M(a,[[3,11,-5,9],[11,10.4,-7,9],[15,10,-8,8.4]]),M(N,[[-3,9,-3,5,1.1],[-2.5,11,-4,6.6,1],[1,12,-5,8.65,1],[7.6,12.55,-4,9.6,2],[8,12,-4,9.4,2]],20),M(h,[[11.3,11.8,-5,9.7,1.9],[14.5,11.8,-6,9.9,1],[16.4,10,-6,9]],22),tn(z=>{I(z,U,11.4,10,4.25,.95),S(N,z,[[12.15,11,.1],[12,14,2],[7,15,8.5],[6.4,13.4,9.7],[9,12.04,7],[10.54,11.46,4.55]],1.02),E(L,z,[[12.33,10.97,0,.25],[11.55,11.48,4.7,.32],[7.32,12.76,9,.25],[4,13.4,10,.12]]),S(N,z,[[11.8,7.7,.2],[10,8.4,6],[6.45,9.85,9.6],[5.3,5,9.5],[6,1,9.25],[9,-1,6.85],[11,-3.15,.42]],.74),E(u,z,[[12.57,7.94,.11,.21],[11.85,8.38,4,.27],[9.38,8.97,7.5,.29],[5.22,10.1,9.4,.15]],6),E(L,z,[[10.93,-3.31,.1,.3],[10,-1.79,4.7,.34],[7.9,.05,7.9,.32],[5.9,2,9.6,.27]]),S(h,z,[[6,12,9.3],[6.4,3.5,10],[3,-5,12],[-.5,-1,12],[.36,8.7,11]],.8,2),E(L,z,[[7,11.8,9.35,.2],[7.1,5.2,10.2,.43],[4.4,-2,11.93,.36],[3,-5,12,.09]]);for(let[B,V,it]of[[8.9,13.6,7.7],[6.8,7.9,9.55],[5.7,3.12,10.75],[8.75,1,7.9],[4.25,-1,12.55]])y(r,B,V,z*it,.78),y(L,B+.16,V,z*(it+.23),.57,.57,.57,0,0,7);E(R,z,[[5.65,7,10,.53],[1.61,5,12.84,1.42],[-4.7,2,13.43,2.1],[-11.46,-5,15,2.2],[-17,-10,14,.12]]),E(R,z,[[5.32,10.43,11.44,.25],[2,9,12.14,1.22],[-7.72,7.48,12.6,1.44],[-14.64,.42,12.3,.15]]),E(f,z,[[5.23,9.43,11.38,.14],[-1,6.21,13.24,.46],[-6.72,4.14,13.34,.72],[-12.38,-1.7,12.6,.03]]),E(R,z,[[4,2,11.5,.1],[.33,-2.14,14.33,1.45],[-2.25,-8.87,17.4,.51]]),E(o,z,[[12.7,3.6,.05,.4],[12.35,3.83,3,.48],[11,4.12,5.9,.39],[9.18,4.41,7.9,.08]]),E(F,z,[[13.1,3.61,.05,.16],[12.8,3.84,3,.19],[11.45,4.12,5.9,.17],[9.39,4.42,7.9,.03]]);for(let B=0;B<3;B++){let V=1.6+B*2.15,it=12.42-V*V*.061,dt=3.63+.1*V,G=.44*(B%2?-1:1);for(let w of[1,-1])y(r,it,dt+w*1.32,z*(V+w*G),.43);E(u,z,[[it-.35,dt+1.4,V+G,.25],[it+.48,dt+1.02,V+G,.27],[it+.84,dt,V,.21],[it+.44,dt-1.11,V-G,.26],[it-.35,dt-1.43,V-G,.22]],6)}}),v(h,[[11.45,8,0,1.2],[11.74,11,0,1.1],[11.55,16,0,1.5],[9,19.5,0,1.4],[2,23.2,0,1.36],[-6,23,0,1.2]],8,.58);for(let[z,B]of[[12.4,12.1],[12.2,15.7],[9.4,20.2],[3,23.75]])y(u,z,B,0,.69);S(L,1,[[12.7,11,-.86],[12.7,11,.86],[13,7.81,1.32],[13.2,5.95,0],[13,7.81,-1.32]],.53,0);return}if(t===1){let R=s(e?2245961:4204885,.43,.45),F=s(e?8967366:10060459,.46,.32),N=s(e?1651510:2365235,.43,.45),L=x(e?4456395:11672831);st(R,F,L,!0),tn(U=>{let z=[[-1,13,6.4,4.8],[-3,15,10.6,4.08],[-5,18,14.4,3.48],[-8,21.6,16,2.71],[-12.6,24,16.3,2.2],[-16.4,26,15.45,1.41],[-17.85,29,14.12,.96],[-17.15,32,12.28,.53],[-15.04,33.6,11.37,.03]];E(N,U,z,11);for(let B=0;B<6;B++){let V=z[B],it=z[B+1],dt=G=>V.map((w,W)=>(w+G*(it[W]-w))*(W===3?1.065:1));E(B===1?F:R,U,[dt(.35),dt(.55)],10)}E(R,U,[[4.4,15,5.7,2.38],[5,19,7.5,1.83],[6.2,23,9.5,1.21],[8.6,27.2,11.6,.03]],8),E(F,U,[[9,13,4,.29],[7.4,16.5,6.8,.76],[6.75,20,8.7,.77],[8.6,27.2,11.6,.02]]),E(N,U,[[1,9,7,3],[-1,11,12,2.29],[-4,12,16,1.65],[-8,13,17,1.27],[-12,12,16,.91],[-14.5,10,14,.62],[-16.3,10.6,12,.04]],9),S(R,U,[[8,9,6.3],[4,10,10],[-4,11.8,14],[.2,6,12],[5,4,10]],1.13,2),E(F,U,[[9,8,5.3,.13],[6.85,8.2,8,.35],[4.4,9.5,11,.48],[-4,11.8,14,.08]]),E(L,U,[[9.8,8.3,4,.1],[7.4,8.67,7,.21],[4.1,10,10,.12],[2,11,11,.03]]),E(R,U,[[4,6,8.66,1.64],[6,3,9,1.46],[7,-.6,8,.81],[5.76,-4.58,7,.04]]),E(N,U,[[-5,7,7,2.91],[-7,4,9,2.4],[-6,1,10,1.54],[-8,-5,12,.77],[-11,-8,11,.04]]);for(let B=0;B<3;B++)E(R,U,[[6-B*4,16,4,2.7],[5-B*4,20,4.55,1.95],[2-B*4,25-B,3,.05]],7);S(R,U,[[11.23,10,.2],[10.5,15,4],[8.9,19.35,3],[8.6,22,.38]],1.8),E(F,U,[[11.8,10.5,.35,.19],[11.6,14,2.64,.42],[9.88,18,3,.69],[6,24.5,0,.04]]),E(L,U,[[12.15,11.4,.66,.05],[12.46,14,1.48,.21],[11.06,17.1,1.12,.03]])}),v(R,[[8.73,15,0,2.7],[8.69,20,0,2.4],[7,24,0,1.7],[3,29,0,.08]]),v(F,[[11.9,10,0,.17],[12.74,14,0,.55],[11.23,19,0,.7],[8.72,24,0,.54],[3,29,0,.04]]);return}if(t===2){let R=s(e?7432042:10266304,.72,.3),F=x(e?16717098:57343);st(R,u,F,!1),tn(N=>{S(R,N,[[10.9,11.8,1],[10,17,1],[5,20,3],[2,17,9],[5,12,8],[9,11,5]],1.54),E(h,N,[[10.8,12,.54,.39],[11.3,15,.53,.44],[9.8,17.92,.45,.26],[6,20.55,.47,.29],[0,21.5,.4,.26],[-8,18,.5,.5]]);for(let L=0;L<3;L++){let U=4+L*2.7;E(h,N,[[2,19-L*2,U,.86],[-6,21-L*2,U+2,1.12],[-12-L,17-L*2,U+1,1.2],[-13-L,9,U,.95],[-9-L,1,U,1.1],[-6,-7,U+1,.83]],8),E(F,N,[[-7.6,20-L*2,U+2,.16],[-13-L,17-L*2,U+1,.22],[-13.6-L,9,U,.13],[-10-L,1,U,.1]],5)}for(let[L,U,z]of[[4.7,9.5,h],[4.12,10.7,R],[3.3,11.1,h],[2.2,11.5,u],[1.35,11.8,F]])y(z,-1,12,U*N,L,L,.7,0,0,11);for(let L=0;L<4;L++)y(r,5+L*.7,15+L*.9,(9.16-.99*L)*N,.42);E(R,N,[[4,9,9,1.13],[5,6,9,1.12],[5,2,8,.95],[9,-1,6,.83],[10,-1,3,.68]]),E(F,N,[[5.1,8,9.85,.19],[5.87,6,9.77,.17],[6,2,8.52,.23],[9.6,-1,6.53,.1]])});return}if(t===3){let R=s(e?9015463:12220008),F=s(e?2702675:6758181),N=s(e?3687782:13519637);M(R,[[-4,9,-4,7],[-2,11,-7,11],[3,12,-10,11.6],[7,11,-13,11.8],[13,10,-12,11],[19,8,-10,9],[22,3,-4,6]],22),y(o,10.88,4,0,2.4,4.6,8.4),P(13.45,6.24,6,7.4,2.36,2.24,1,c),P(13.45,1.8,6,7.4,2.5,2.16,-1,c),y(R,9.42,-.33,0,5.25,4.26,9,0,0,16),y(R,11.96,9.1,0,3.54,2.61,4,-.23,0,12),tn(L=>{y(o,10.45,11.33,L*5.2,1.43,1.62,3.7,0,L*.49),y(x(e?6679295:16741136),11.59,11.28,L*5.1,.76,.58,1.48,0,.4*L),E(R,L,[[10.33,12.36,.1,.76],[11,12.94,3,1.95],[9.3,13.86,6.29,1.79],[6,15,9,.49]],10),E(F,L,[[11.1,14.83,2,.17],[10.23,15.13,4,.34],[8.52,16,6.78,.07]]),E(R,L,[[13.21,7.5,2.14,.42],[12.35,7.14,5,1.18],[10.64,5.4,7.38,.91],[9.32,1,7.6,.52]],9),E(F,L,[[9.84,16.33,.68,.14],[9.74,16.46,2,.27],[8.3,17.38,4,.04]]),E(R,L,[[10.42,14,.14,.67],[11.52,12.55,.55,1.27],[11.98,9.95,1,1.17]],8),y(F,14.4,8.37,L*1.83,.76,.62,.9),y(R,7.77,7.1,L*7.42,3.56,4.17,3.04,.5),y(R,-.6,8,L*11.5,2.04,3.35,1.43,-.2),y(F,-.18,7.95,L*12.64,1.53,2.35,.48,-.2);for(let U=0;U<4;U++){let z=1+U*.74;E(N,L,[[5,18,z,2.9],[5-U,21,z,2.2],[1-U,26,z+1.6,1.32],[-3-U*2,29-U*.74,z+1.7,.05]],7)}});for(let L=0;L<6;L++)v(N,[[4-L*2.35,18,0,2.85],[2-L*2.35,25-L,0,1.37],[-2-L*2.35,29-L*1.3,0,.03]]);for(let[L,U,z,B,V,it,dt]of[[13.91,-2,2,.02,.98,.12,5],[8.6,14,-5.43,-.44,.93,.12,6],[9.33,5.8,9.74,-.88,-1,.21,7],[13.93,-.84,-5.7,-.66,.52,-.65,7]]){let G=w=>[L+w*B,U+w*V,z+w*it];v(F,[[...G(0),.23],[...G(dt),.21]]);for(let w=0;w<dt;w++){let[W,q,ct]=G(w+.17);v(r,[[W+.21,q-.2,ct-.72,.14],[W+.41,q,ct,.19],[W-.44,q+.24,ct+.85,.15]],5)}}return}if(t===4){let R=s(e?4663635:1647395,.25,.49),F=s(e?10718129:14268048,.22,.57),N=x(e?13445631:5566720),L=s(e?4068931:1328673,.33,.2);M(R,[[-5,5,-11,11],[2,8,-11,11],[11,10,-11,10],[16,8,-10,10]],18,.044),M(F,[[-5,22,21,.63],[-.53,21,14,2],[4,18,1,6.2],[8,15,-3,8.66],[12,10,-3,9]],18),v(f,[[10,12,0,.24],[15,8,0,.25],[18,4,0,.24],[21,-.5,0,.15],[22,-5,0,.08]]);for(let U=0;U<8;U++){let z=8-U*1.46,B=15+U*.99;v(r,[[B-.59,z,-1,.11],[B+.26,z,0,.2],[B-.4,z,1,.12]],6)}tn(U=>{for(let[z,B,V]of[[4.33,9.73,h],[3.99,10.6,l],[3.45,11.6,r],[3.08,12,N],[2.57,12.12,L],[1.51,12.61,N]])y(V,B,10,U*(4.7+(B-9)*.54),.93,z,z,0,-U*.55,12);y(d,13.8,11,6*U,.55);for(let z=0;z<4;z++)E(R,U,[[0,13,9,2.2],[-1-z*2,6,11.6,1.76],[3-z*2,1,11,1.94],[4-z*3,-7,10,.26]])}),M(R,[[13.2,10,-10,10],[14,20,-21,20,1.35],[14.76,20,-21,20,1.46],[15.2,12,-13,11],[23,10,-11,10],[25,8,-9,8]],32),M(f,[[15.63,12.23,-13,11.34],[18.5,11.65,-12.63,11.12]],23),v(l,[[12.33,15.67,-2,.33],[12.33,15.67,2,.33],[11.81,18.75,2,.31],[11.81,18.75,-2,.29],[12.33,15.67,-2,.33]]);for(let U=0;U<16;U++)y(l,11.93*Fe(Fs*U/8)-.22,17,11.16*Ie(Fs*U/8),.42);return}if(t===5||t===6){let R=t===6?!e:!!e,F=s(R?7970498:4727082,.43,.36),N=s(R?14548223:11094567,.4,.3),L=x(R?4381695:16729344),U=x(R?13629695:16758036);if(st(F,N,U,!0),t===6){M(F,[[12,11.7,-11,10.4],[14.3,12.3,-12,11.52],[16,11,-10.7,10.66]],20,.026),M(N,[[13.47,12.42,-12.21,11.6],[14.1,12.6,-12.33,11.7]],20);for(let z=0;z<16;z++){let B=Fs*z/8,V=Fe(B),it=Ie(B),dt=19+Math.pow(Math.max(V,0),10)*8+(z%2?2:6);v(F,[[V*10,13,it*10,1.54],[V*11,17,it*11,2.51],[V*13,dt,it*13,.05]],5),v(N,[[V*12,15,it*12,.3],[V*13,17,it*13,.5],[V*13,dt,it*13,.03]],5)}tn(z=>{for(let B=0;B<6;B++){E(F,z,[[4-B*2,14,9,2],[3-B*2,5,11,2.02],[-B*2,-2,12,1.86],[-4-B*2,-11+B*.55,15,.03]]),E(N,z,[[4-B*2,14,10,.41],[3-B*2,5,12.6,.57],[-B*2,-2,13.64,.42],[-4-B*2,-11+B*.55,15,.02]]);let V=.67+B*1.21;E(F,z,[[9.8-B*.4,1,V,1.6],[10-B*.4,-3,V,1.11],[8-B*.3,-11+B,V,.04]])}}),S(L,1,[[12.72,10,0],[12.5,17,-2.16],[12.96,24,0],[12.5,17,2.16]],2,0)}else tn(z=>{for(let B=0;B<6;B++){let V=9.1-3.8*B;E(F,z,[[V,12,6,3.28],[V-3,16,8,2.93],[V-6,21,10,.1]],6),E(L,z,[[V+.5,10,8.61,.12],[V-2,15,10.66,.45],[V-5,19,10.36,.1]],5),E(B%2?L:U,z,[[V-3,15,4,1.66],[V-5,21,5,2.18],[V-7+2*Ie(B),26+B%2,5.5,.96],[V-9,28+3*Fe(B),6,.01]],6)}E(L,z,[[11.46,10,.34,.1],[10.61,13,4,.37],[11.29,14,3,.52],[8.95,18,5,.3],[7,22,2,.04]]),E(L,z,[[10.8,7.8,3,.24],[10.3,6,4,.36],[7.28,5.11,7,.22],[8.78,1.22,6,.16],[8.32,-1,4,.06]])}),v(L,[[3,18,0,5],[.4,23,0,3.48],[.5,26,0,1.83],[-3,32,0,.05]],7);return}if(t===7){let R=s(e?7747103:5185891,.27,.54),F=s(e?13146217:10773184,.19,.54),N=x(e?16751897:16526079);H(R,F,r,4),y(a,5.77,4.81,0,5.67,11.23,9.76,0,0,16),v(N,[[10.6,1,0,.08],[11.72,5.2,0,.52],[11.78,7.7,0,.49],[10.6,13,0,.02]],6),y(x(16775935),12,6.11,0,.51,1.63,.37),tn(L=>{for(let U=0;U<3;U++){let z=8.5-U*4;E(R,L,[[z,11,9,2.26],[z-2,6,12,2.8],[z-1,2,13,2.46],[z-5,-3,15,1.34],[z-4,-11,16,.03]]),E(F,L,[[z,11,10,.13],[z,6,13,.4],[z+1,2,14,.36],[z-4,-3,16,.25],[z-4,-11,16,.02]])}E(R,L,[[9,16,6.64,.71],[10.45,11,6.71,.56],[9.13,8,7,.02]])});return}if(t===8){let R=s(e?7701664:10508334),F=s(e?3358802:5448727),N=s(e?14804468:13998424);M(F,[[-3,7,-5,6],[1,8,-9,9],[8,11,-11,11],[16,8,-12,10],[21,5,-10,7],[23,1,-7,4]],20,.07),M(o,[[-3,14,4,4],[1,16,5,6],[5,18,4,6.6]],16),M(R,[[-4,12,0,4],[-3,16,1,6],[-1,16,2,6.25]],16),M(N,[[4,17,5,6],[6,19,6,7],[9,17,4,5.25],[12,11,3,4]],16),P(17.68,4.35,5,6.11,4.67,1.35,1),P(15.31,-.85,4,5.64,4,1.46,-1),y(r,18,7.44,0,2.52,2.26,4.15,-.1,0,12),tn(L=>{y(a,19.86,7.82,2.02*L,.86,.75,1,0,.4*L),E(d,L,[[15.88,4.95,4,1.06],[15.95,2.83,4.58,.81],[14,0,4.72,.05]],8),I(L,x(e?6992889:16756224),10.57,11.61,4.62,1.29),E(R,L,[[11,11.8,1,.6],[9.85,13.71,4,1.61],[6.21,16.3,9.3,1.65],[1,18,13,.01]]),E(R,L,[[4,16,7,4.5],[1,21,11,3.55],[-3,26,13,.1]]),S(f,L,[[8.05,17,7.36],[3.64,21,9.2],[-2.2,25.25,12.5],[2.67,19.22,13.56]],.9);for(let U=0;U<11;U++){let z=U*.29-.03,B=10+8*Fe(z),V=5+Ie(z),it=9+2.6*Ie(z),dt=U%4===0?N:U%2?R:F;E(dt,L,[[V,B,it-2,2.66],[V-3,B+Fe(z)*2,it+2,2.3],[V-6,B+Fe(z)*4.5,it+4.35,1.44],[V-13,B+Fe(z)*6,it+4.52,.04]]),E(U%2?R:F,L,[[V-7,B,it-2,2.67],[V-12,B+Fe(z)*4,it+.7,2.83],[V-17,B+Fe(z)*7,it+1.5,.1]])}for(let U=0;U<5;U++)E(R,L,[[3,16,U,2],[0,21,U,2.35],[-5,24,U*2.35,1.55],[-11,25-U*.56,U*2,.03]])});return}if(t===9){let R=s(e?13795912:15773509,.73,.32),F=s(e?5864559:7950380,.7,.39),N=s(e?1587506:3745843,.7,.42);M(N,[[-4,10,-10,10],[1,10,-13,11.4],[9,10,-12,10.8],[16,9,-12,11],[21,7,-9,9],[23,3,-6,5]],24),M(a,[[7,11.2,-4,9],[14,11.18,-4,10]]),M(F,[[11.9,12.94,-13,12.63,3],[16,13,-13,13,1],[21,9,-10,10],[24,4,-4,4]],24,.017),M(R,[[11.33,13.3,-13.1,13,3],[12.25,13.36,-13.3,13.07,3]],24),tn(L=>{I(L,x(e?5308383:16755456),11.9,9.92,4.51,1.08),S(N,L,[[12.23,7,.6],[8.46,8.65,8.9],[5.3,11.2,10.78],[4,2,11.63],[5,-5.7,11.33],[12.7,-3.3,1.3]],1.54),E(R,L,[[12.68,7.62,1,.31],[10.61,8.4,6.9,.55],[6.23,10.3,11.5,.6],[1,11,12,.23]]),E(R,L,[[12.8,-3.18,1,.41],[10.33,-4.6,7,.62],[5,-5.7,11.33,.48],[4,4,12,.12]]),E(F,L,[[11,-3.5,6,.22],[11,1,7,.42],[9.44,5.3,9.1,.42],[7.54,4.65,10.97,.45],[7.47,1.55,11.3,.51],[9.48,1.68,10.27,.13]]);for(let U=0;U<5;U++){let z=.51+U*.58,B=(V,it,dt)=>[V*Fe(z),it,V*Ie(z),dt];E(h,L,[B(11,17,2.04),B(13.45,19,2.23),B(18,25,.03)],8),E(R,L,[B(12.88,18.3,2.38),B(13.65,19.27,2.3)],9),E(R,L,[B(12.98,15,.36),B(10.47,21,.46),B(4,24,.29)],5),y(R,13.1*Fe(z),13.3+2.7*Ie(z)**2,13.1*Ie(z)*L,.42)}}),S(R,1,[[13,-4,0],[12.51,7.54,-1.47],[12.95,12,-.78],[12.95,12,.78],[12.51,7.54,1.47]],.86,0),v(R,[[13.68,12,0,.41],[12.93,19,0,1.41],[8,23,0,1.77],[4,29,0,.02]],6);return}if(t===10){let R=s(e?11322842:15124179,.1,.36),F=s(e?4084338:2233378,.33,.32),N=s(e?9086654:4990527,.4,.43),L=s(e?2974881:10555172,.17,.3),U=x(e?5299455:16711726);M(R,[[-1.95,8,2,1.61],[-1,9.5,-2,3.24],[3,9.8,-7,6.42],[6,10.2,-8,7.67],[8,10.17,-9,8.28],[10,9.53,-10,8.1],[12,10.66,-11,8.6],[16,10.17,-11,8.98],[20,6,-9,7],[22,2,-5,4]],24),v(R,[[9.1,10,0,.91],[10.33,7,0,1.07],[11.3,5.74,0,1.16],[10,5.3,0,.65]],10),M(F,[[-9,-5,-14,8],[-1,-3,-14,9],[9,-1,-13,9.66],[15,1,-12,9.87],[20,8,-10,8.22],[23,5,-8,6],[24,1,-5,4]],24,.04),tn(z=>{S(r,z,[[9.75,9.72,1.47],[9.74,10.8,3.52],[7.35,11.23,6.22],[5.49,11.32,7.3],[7.47,8.91,6],[9.1,8.82,3.8]],.94),E(o,z,[[9.77,9.7,1.6,.11],[9.46,10.84,4,.41],[7.18,11,6.63,.32],[5.57,11.28,7.49,.01]]),E(F,z,[[5.2,21,3.43,.17],[8.42,17.63,5.4,.43],[8,12.74,6.55,.11],[8.28,9.23,6.03,.04]]),E(N,z,[[6.74,19,4.3,.15],[6.76,16,7.68,.65],[4.87,10,9,.37],[7.11,4.8,6.43,.21],[7.6,1.5,5.72,.05]]),y(U,9.54,9.93,z*4.09,.51,.5,.55),y(L,10,2.48,z*1,1.05,.65,1.96,.14,z*.22),E(L,z,[[9.05,3,3.74,.01],[10.7,2.86,1.16,.52],[11,2.33,0,.35]]),E(o,z,[[11,2.48,0,.13],[10.1,2.4,2.53,.1],[8.15,3.21,4.4,.02]]),E(r,z,[[10.63,11.54,1,.08],[9.68,11.91,4,.34],[7.13,13,7,.06]]),E(L,z,[[8.64,8,5.55,.09],[8.76,6.7,4.22,.25],[7.54,5.4,5.52,.59],[6.12,6.4,6.45,.42],[6.72,7.42,6.28,.32],[7.58,7.1,5.6,.12]]),E(h,z,[[10.53,13,1,.1],[9.54,14,4,.13],[10.22,16,2,.07],[9,18,2.32,.11],[7.4,19,3.52,.02]],5),E(h,z,[[8.47,3,3.7,.1],[7.71,4.87,5.2,.11],[6.52,5,6.4,.15],[6.82,7.1,6.8,.03]],5);for(let B=0;B<8;B++){let V=6-B*1.61,it=7.65+3.45*Ie(B*.39),dt=17+B%3,G=[[5-B,21,3.8,1.68],[V,dt,it,1.96],[V-1,12,it+.74,2.14],[V-2,6,it+.5,1.5],[V-3,-.67,it+1,1.41],[V-6,-8,it+2,1.34],[V-11,-18-B%3,it,.05]];E(F,z,G,8),E(N,z,G.map(([w,W,q,ct])=>[w+.48,W,q+ct*.9,ct*.17]),5)}E(F,z,[[7,20,2,.14],[9.4,16,4,.57],[8.97,13,6,.47],[5.5,7,8,.52],[7,1,7,.06]])});return}let _=s(e?7614268:6504295,.29,.45),T=s(e?3806502:3284802,.36,.33),j=s(e?14054965:16760661,.68,.34),nt=x(e?16748817:1768923);M(_,[[-4,8,-8,9],[7,10,-11,11],[13,10,-13,11],[19,10,-12,10],[23,5,-8,7]],24,.08);for(let[R,F]of[[15,l],[17,j],[20,l]]){let N=[];for(let L=0;L<=36;L++){let U=L/36*2*Fs;N.push([-6-Ie(U)*3,15+R*Ie(U),R*Fe(U),R===17?1.26:.41])}v(F,N,7)}for(let R=0;R<17;R++){let F=Fs*R/16;v(j,[[-6.3-Ie(F)*3,15+16*Ie(F),16*Fe(F),1.25],[-7-Ie(F)*3,15+20*Ie(F),20*Fe(F),.97],[-8-Ie(F)*3,15+27*Ie(F),27*Fe(F),.04]],5)}tn(R=>{E(j,R,[[-6.12,8.4,14,.48],[-4,10.4,12,1.33],[2,15,10.64,1.65],[5,18.43,8,1.06],[10,20.44,4,.65]]),E(l,R,[[-5,12.38,17,1.28],[-1.88,12.54,12,1.43],[2.5,15,9,.64]]),I(R,nt,11.1,11.46,5.33,1.45),S(_,R,[[11,11,.16],[12,16,2],[7,19,8],[6,17,10],[5,14,11]],2),E(j,R,[[13,12,0,.26],[9,19,5,.73],[4,21,10,.65],[1,22,14,.18]]),E(l,R,[[11,15,1,.72],[10.4,21,4,.76],[8,23,4,.66],[7,28,5,.09]]);for(let F=0;F<7;F++){let N=10.63-.43*F*F,L=1.2+F*1.92,U=7+.71*F,z=[[N-2,U,L,2.7],[N+2,U-2,L,1.94],[N+3.2,U-6,L+1,1.64],[N+2,U-10,L+3.34,1.33],[N-2,U-13,L+4,1.18],[N-6,U-12,L+3.44,.89],[N-8,U-9.15,L+4,.58],[N-6,U-6,L+4.2,.09]];E(F%2?T:_,R,z,8),E(_,R,z.map(([B,V,it,dt])=>[B+.8*dt,V,it+.42*dt,dt*.36]),5);for(let B=1;B<5;B++){let[V,it,dt,G]=z[B];y(F%2?l:T,V+G*.92,it,dt*R,G*.31,G*.37,G*.38,0,0,6)}}}),S(j,1,[[12,14,0],[12,21,-4.4],[9,28,0],[12,21,4.4]],1.34,0),S(nt,1,[[13,16,0],[13.2,21,-1.32],[11,25,0],[13.2,21,1.32]],1,0)}var{sin:He,cos:ji,min:$h,max:Di,sqrt:Gh,PI:Qi,abs:vg}=Math,Wh=2*Qi,We=(i,t=0,e=1)=>Di(t,$h(e,i)),Ui=(i,t,e)=>i+(t-i)*e;function Le(i,t=0,e=1){let n=We((i-t)/(e-t));return n*n*(3-2*n)}var Te=(i,t,e,n,s)=>Le(i,t,e)*(1-Le(i,n,s)),L1=Array.from({length:64},()=>new X),Kh=0;function ci(i=0,t=0,e=0){return L1[Kh++].set(i,t,e)}function Os(i,t,e,n){return ci(t,e,n).applyQuaternion(i.quaternion).add(i.position)}function Ct(i,t,e,n,s=1){i.x+=s*(t-i.x),i.y+=s*(e-i.y),i.z+=s*(n-i.z)}function lr(i,t,e=0,n=0,s=0){i.position.copy(t),i.rotation.set(s,-e,-n,"ZYX"),i.scale.setScalar(1)}var U1=new Qt,Ge=new X,bn=new X,Xh=new X,Bs=new X,sl=new X,Lo=new X,hr=new X,Uo=new ke,D1=new X(0,1,0),N1=new X(0,0,1);function qh(i,t,e,n,s,r){i.position.copy(t),Bs.subVectors(t,e);let o=Bs.length();Bs.multiplyScalar(1/o),sl.crossVectors(s,Bs).normalize().multiplyScalar(r),Xh.crossVectors(Bs,sl),i.quaternion.setFromRotationMatrix(U1.makeBasis(Xh,Bs,sl)),i.scale.set(1,o/n,1)}function Yh(i,t,e,n,s,r,o,a,c=0){if(Ge.subVectors(n,e),a){let M=(1-Le(Ge.length(),0,22))*(1-c);Ge.z+=Math.sign(s.z)*13*M,Ge.y-=M*5,n.copy(e).add(Ge)}let l=Ge.length(),h=r+o+10*c;l<.001?Ge.set(1,0,0):Ge.divideScalar(l);let u=We(l,a?15-5*c:19,h*(a?1.115:1.09));if(u!==l&&n.copy(e).addScaledVector(Ge,u),a){hr.set(.59,-.14,.795*Math.sign(s.z)).normalize(),bn.copy(s).addScaledVector(hr,-s.dot(hr));let M=-bn.dot(Ge)/Di(1e-4,1+hr.dot(Ge));bn.addScaledVector(hr,M).addScaledVector(Ge,M)}else bn.copy(s).addScaledVector(Ge,-s.dot(Ge));bn.lengthSq()<1e-4&&(bn.set(0,0,1),bn.addScaledVector(Ge,-bn.dot(Ge))),bn.normalize();let d=Di(0,u-h+2),f=1+(Gh(d*d+1)+d)/(2*h),x=f*r,y=f*(o+10*c),m=(x*x-y*y+u*u)/(2*u),p=Gh(Di(.1,x*x-m*m));Lo.copy(e).addScaledVector(Ge,m).addScaledVector(bn,p),c>0&&n.lerp(Lo,10*c/y),qh(i,e,Lo,r,bn,a?-1:1),qh(t,Lo,n,o,bn,a?-1:1)}var Zh=[[66,.54,.73,.13,34,30,17,34,21,47,42,-7,3.5],[63,.65,.82,.22,37,33,7,22,25,57,36,-8,4],[67,.52,.7,.14,30,29,21,38,19,44,44,-7,4.6],[64,.42,.55,.18,35,29,-5,6,26,48,34,-8,3.1],[66,.75,.93,.12,31,34,15,33,19,53,24,-6,3.4],[65,.61,.85,.16,35,32,9,23,23,50,36,-6,3.7],[68,.52,.71,.05,30,27,16,37,21,39,42,-9,3],[64,.72,.92,.17,36,32,2,10,24,50,45,-8,4.2],[57,.52,.65,.35,40,35,18,8,25,58,23,-7,5.2],[65,.42,.52,.11,34,31,14,34,24,42,38,-9,2.8],[68,.8,.99,.06,33,28,-5,16,24,50,45,-5,3.8],[65,.65,.8,.14,36,34,7,25,24,56,39,-7,3.4]],Jh=[91,119,104,82,86,65,103,116,94,105,110,83];function jh(i,t={}){Kh=0;let{id:e=0,clock:n=0,pose:s="idle",contact:r,walk:o=1,vy:a=0,gap:c=200,hp:l=100,reduced:h=!1}=t,u=We(t.t||0),d=Zh[e]||Zh[0],[f,x,y,m,p,M,v,S,E,I,P,H,st]=d,_=e===1||e===4||e===7||e===8||e===10||e===11,T=e===0||e===3||e===9,j=t.rage?1:0,nt=We((42-l)/42),R=n*st+e*2.7,F=h?.28:1,N=He(R)*F,L=ji(R)*F,U=He(R*.5+.7)*F,z=He(R*1.6)*F,B=We((109-c)/44),V=1.6*U,it=f+N*(1.15+.65*nt)-3*nt-1.6*j,dt=0,G=x+.023*U,w=y+.047*L,W=.022*U,q=m+.02*L+.075*nt+.055*j,ct=.055+.035*N+.07*nt,bt=.27+.055*U,Rt=0,Mt=0,ht=ci(V+v+L*2-3*B,it+S+1.6*L+2*j,E+U),D=ci(V+I+(_?3:1.7)*N-13*B,it+P+(_?3:1.2)*L+j,H-4*B),Et=ci(-p,6,16),Z=ci(M-7*B,6,-11),et=0,at=0,wt=.84,J=.025,b=0,g=0,k=0,ut=0,ft=0,pt=0,Lt=.48,Tt=.4,At=.74,Ht=.22,Q=0,$=0,xt=0,K=Te(u,0,.19,.205,.39),tt=Te(u,.19,.423,.556,.986),gt=Te(u,.46,.61,.63,.94),vt=Te(u,.02,.22,.59,.99),It=r?.dy!=null?-r.dy:null,Y=r?.reach;switch(s){case"intro":{let A=1-Le(u,.31,.89),O=Te(u,.06,.37,.45,.85),lt=T||e===8;it+=A*(lt?-13:3)+O*(lt?11:1),V+=A*-6+5*O,w+=.55*A-.31*O,bt+=.77*(1-Le(u,.24,.68)),q+=A*(lt?.37:-.06)-.15*O,ct+=.59*(1-Le(u,.09,.43))-.2*O,Ct(ht,-35,it+4,20,A),Ct(D,31,it+8,-7,A),_?(Ct(ht,-48,it+47,14,O),Ct(D,50,it+59,1,O),Lt+=.35*O,Tt+=.32*O):e%2===0?(Ct(ht,19,it+40,19,O),Ct(D,30,it+39,5,O),w-=.22*O):(Ct(ht,-34,it+70,23,O),Ct(D,40,it+21,-12,O)),$=.22*O;break}case"walk":{let A=t.stride??n*10*Math.sign(o),O=o<0?-1:1;for(let lt=0;lt<2;lt++){let yt=lt?Z:Et,Dt=(A+(lt?Qi:0))/Wh+.25,Kt=Dt-Math.floor(Dt),ee=We(Kt*2-1),qt=He(Qi*ee);yt.x+=Qi*11*(.5-2*Kt+2*Le(ee)),yt.y+=qt*(T?10:13);let he=qt*(.41*(ee*2-1)-.14);lt?at=he:et=he}V+=He(A)*2.2,it-=2.2+1.6*ji(2*A),q+=.055*O+.035*He(A),ct-=.025*O,G+=.16*He(A),w-=.105*He(A),ht.x+=He(A)*5,ht.y-=3*ji(A),D.x-=He(A)*4,D.y+=2*ji(A),$=.18*O,xt=.16*He(A);break}case"dash":case"backdash":{let A=s==="dash"?1:-1,O=He(Qi*u),lt=Te(u,.04,.32,.5,.95),yt=Te(u,0,.18,.21,.53),Dt=Te(u,.54,.78,.79,1);V+=A*8*O,it-=10*yt+8*Dt+3*O,q+=A*(.39*lt+.12*yt),ct-=.07*O,Et.x-=A*15*lt,Z.x-=A*18*lt,Z.y+=A>0?14*yt:11*Dt,Et.y+=A>0?11*Dt:14*yt,at=-.35*yt,et=-.38*Dt,Ct(ht,-29*A,it+20,26,lt),Ct(D,43,it+37,-11,lt),$=.93*A*lt;break}case"jump":{let A=We(a/403,-1,1),O=1-A*A;q=.11+.13*A,ct-=.18*A,w+=.12*A,Ct(Et,-34,14+28*O,13),Ct(Z,24+A*11,14+43*O,-13),et=-.31-.53*O,at=-.38*O-.22*A,Ct(ht,-17,it+44-17*A,22),Ct(D,41,it+48+13*A,-5),$=.25+.38*O-.32*A;break}case"block":{let A=We((t.glint||0)*8),O=t.parry?1:0;V-=5*A,it-=7+3*A,q=.185-.13*A,ct=.29,w=.35+.17*A,G=.43,Ct(ht,27-5*A,it+50,9),Ct(D,35-5*A+4*O,it+46,-9),Lt=.32,Tt=.19,ft=-.28,pt=.24;break}case"crouch":case"uppercut":case"lowkick":{let A=s==="crouch"?1:1-Le(u,.52,.98),O=A*(1-tt);if(it=Ui(it,34+N-5*K,A),V-=O*6+5*K,Et.x+=8*O,Et.y+=5*O,et=-.4*O,At+=.5*O,Ht+=.17*O,q+=.28*O,ct-=.08*O,Ct(ht,13,it+23,24,A),Ct(D,43,it+34,-11,A),s==="lowkick"){let lt=Te(u,.15,.39,.57,.86);V+=(10-12*We((58-(Y??89))/20))*tt,it-=7*lt,q-=.72*lt,ct+=.11*tt,G+=.34*tt,w+=.24*tt,At+=.7*tt,wt+=.35*tt,Ct(Et,-25,9,16,tt),Ct(Z,15,12,-15,K),Ct(Z,(Y??89)-15.58+4*gt,(It??25)+3.65-3*gt,2,tt),at-=.23*tt,J-=.09*tt,Ct(ht,-50,13,16,vt),Ct(D,18,it+42,0,tt),Q+=.34*tt,xt=.3*vt}else if(s==="uppercut"){let lt=It??117,yt=Te(u,.14,.422,.53,.9);it+=yt*(29+We((lt-112)*.25,-5,5))+gt*5,V+=(13+6*We(((Y??80)-73)/13))*yt,q+=.2*K-.05*tt-.24*gt,G-=.82*yt,w-=1.38*tt,W-=.18*tt,ct-=.24*tt+.12*gt,Ct(ht,7,48,20,K),Ct(ht,(Y??80)+2*gt,lt+18*gt,4,tt),b=tt,Ct(D,32,103,-16,tt),Et.x+=18*yt,Et.y+=5*yt,et-=.47*yt,wt-=.76*yt,Z.x+=5*tt,Lt+=.8*tt,ft+=.42*tt,$=.34*yt}break}case"punch":{let A=Y??85,O=We((A-48)/41),lt=t.technique||(t.repeat??t.repeated??1)%2===0,yt=Te(u,.13,.399,.51,.88),Dt=K*(lt?1:-1);it+=1.2*tt-5*K,V+=tt*(4+8*O)+gt*3-5*K,q+=.18*tt*O+.055*gt-.12*K,ct-=.14*tt,lt?(G+=.25*Dt-.78*yt,w+=.26*Dt-1.41*tt,Ct(ht,-23,it+28,28,K),Ct(ht,A+4*gt,It??117,4,tt),b=tt,Ct(D,26,103,-16,tt),Lt+=.33*tt,ft+=1.1*tt):(G+=.26*yt+.16*Dt,w+=.38*tt+.23*Dt,Ct(D,27,it+37,-14,K),Ct(D,A+4*gt,It??117,-1,tt),g=tt,Ct(ht,21,109,20,tt),pt-=1.12*tt),Et.x+=tt*10,Et.y+=3*tt,et-=.28*tt,wt-=tt*(lt?.95:.33),Z.x+=4*tt,$=.34*tt;break}case"kick":{let A=Te(u,.02,.25,.71,.99),O=Te(u,.224,.423,.53,.765),lt=We(((Y??106)-46)/64),yt=It??93;it-=4*K,it+=4*O,V-=6*A,V+=(9+15*lt)*O,q-=.17*A+(.42+.15*lt)*O,ct+=.22*O,G+=.64*O,w+=.33*O,Ct(Et,-14,6,12,A),Et.x+=12*O,wt+=.8*A,Ct(Z,17,45,-6,A),Ct(Z,(Y??106)-13.88+3*gt,yt-7.95-4*gt,1,O),at=-.76*A+1.28*O,Q=1.27*A,Ht+=.35*O,Ct(ht,-43,it+19,19,A),Ct(D,18,it+46,3,A),Ct(ht,-47,it+35,20,O),Lt+=.42*A,$=-.26*A;break}case"special":case"fatal":{let A=It??Jh[e],O=Jh[e]<=95,lt=Y??104,yt=We((lt-38)/68),Dt=Te(u,.16,.413,.59,.91),Kt=O?1:0;V-=11*K,V+=Dt*(7+18*yt),it-=K*(O?5:13)+tt*(O?7:2),w+=.42*K-1.5*tt,G+=.27*K-.82*Dt,q+=Dt*(.21+.18*yt)+.13*gt-.21*K,W+=tt*(O?.13:-.13),ct+=.17*K-.1*Dt,Ct(ht,-43,61+65*Kt,35,K),Ct(ht,lt+3*gt,A+(O?-6:9)*gt,4,tt),b=tt,Ct(D,43,86,-21,Dt),ft+=1.06*Dt,Z.x+=Dt*15,Z.y+=12*K,at-=.34*K,Et.x+=Dt*22,Et.y+=Dt*5,et-=.49*Dt,wt-=.89*Dt,$=1.1*Dt,xt=.4*K;break}case"breaker":{let A=Te(u,.12,.405,.49,.95);V-=6*K,it+=5*A-12*K,q+=.3*K-.29*A,ct+=.16*K-.34*A,w+=.42*A,Et.x-=6*A,Z.x+=7*A,Ct(ht,24,100,16,K),Ct(D,29,106,-14,K),Ct(ht,-55,124,18,A),Ct(D,60,130,-9,A),$=.51*A;break}case"grab":case"toss":{let A=s==="toss",O=A?Le(u,.02,.44):0,lt=A?1-Le(u,.42,1):1,yt=A?1:Le(u,.25,.96),Dt=We(c-18,40,65)-7*yt+20*O;V+=(11-5*yt+12*O)*lt,it+=(-6-9*yt+18*O)*lt,q+=lt*(.15-.35*yt+.48*O),w=Ui(w,.1+.21*yt,lt),G-=.22*lt,ct+=lt*(-.19+.23*yt-.15*O),Ct(ht,Dt,87-10*yt+34*O,11,lt),Ct(D,Dt+4,105-9*yt+32*O,-9,lt),Z.x+=8*lt,Et.x+=14*O*lt,et-=.25*O*lt,$=.33*O*lt;break}case"held":{let A=Le(u,.25,.96);V+=-4+7*A,it-=8+6*A,ct+=.14*A,q=.04+.17*A,w=.36,Ct(ht,33,90-10*A,19),Ct(D,40,78-6*A,-14);break}case"thrown":{let A=Le(u,.014,.9),O=He(Qi*A),lt=Te(u,.7,.87,.89,1);Mt=Wh*A,q+=.22*lt,ct+=.4*O,it-=4*(1-A)+15*lt,Ct(ht,8,105,24,O),Ct(D,46,99,-12,O),Ct(Z,36,49,-13,O),Ct(Et,-8,30,17,O),at-=.77*O,et-=.54*O,$=.6*O;break}case"hurt":{let A=(.22+.78*Le(u,0,.24))*(1-Le(u,.25,.98)),O=Te(u,0,.38,.43,1),lt=(.6+.4*Le(u,0,.12))*(1-Le(u,.14,.72));switch(t.hitKind){case"uppercut":V-=6*A,it+=5*A,q-=.56*A,ct-=1.1*lt,Ct(ht,-39,59,25,A),Ct(D,23,60,-11,A),Ct(Et,-15,14,19,O),Ct(Z,15,12,-9,O),at-=.65*O,et-=.47*O;break;case"lowkick":V-=12*A,it-=19*A,q+=.4*A,ct-=.21*lt,Ct(Z,-9,25,-15,A),at-=.78*A,Ct(D,48,53,-15,O),Ct(ht,-27,95,21,O);break;case"kick":V-=16*A,it-=14*A,q+=.69*A,ct+=.48*lt,Ct(D,31,65,-13,A),Ct(ht,12,65,21,A),w-=.26*A;break;case"fatal":case"special":V-=10*A,q-=.89*A,ct-=.58*lt,Ct(ht,-73,85,34,A),Ct(D,19,52,-9,O),Ct(Z,7,32,-10,O),Ct(Et,-17,16,18,O),at-=.73*O,et-=.46*O;break;case"parry":V-=7*A,it-=6*A,q-=.34*A,ct+=.15*O,Ct(ht,15,105,19,O),Ct(D,15,128,-10,A);break;default:V-=6*A,it-=4*O,q-=.42*A,ct-=.68*lt,bt+=.69*lt,w+=.36*A,Ct(ht,-18,71,29,O),Ct(D,43,78,-16,O);break}$=-.62*O;break}case"dizzy":{V+=6*N,it-=8-1.6*U,q=.39+.14*N,ct=.58+.2*L,bt+=.2*U,W+=.16*U,Ct(ht,V+4+L*5,it+5,23),Ct(D,V+36+L*3,it+1,-13);break}case"down":case"prone":case"headless":{let A=Le(u,.04,.68),O=Te(u,.67,.76,.76,.89),lt=Te(u,0,.21,.23,.69),yt=Te(u,.08,.42,.46,.81);V=Ui(V,-8,A),it=Ui(it,14.7,A)-11*lt+3*O,Mt=Qi*.5*A+.03*O,q=Ui(q,.065,A)-.21*yt,w=Ui(w,.04,A),G=Ui(G,.05,A),ct=Ui(ct,.23,A)-.29*yt,bt+=.31*A,Ct(ht,-17,it+40,28,yt),Ct(ht,V-3,it-3,36,A),Ct(D,V-4,it+2,-30,A),k=A,Ct(Et,V-6,it-68,16,A),Ct(Z,V-3,it-59,-20,A),et-=.42*A,at-=.19*A,At+=2*A,Ht+=1.3*A,$=-1.42*A;break}case"win":case"victory":{let A=Le(u,.01,.59),O=Te(u,.1,.49,.59,.9);it+=4*A,q-=.15*A,ct-=.22*A+.13*O,w+=.56*A,bt+=.76*A,G+=.25*A,_?(Ct(ht,-55,114+21*O,12,A),Ct(D,56,120+23*O,-8,A),ct-=.29*O):e===0||e===6||e===2?(Ct(ht,-30,155+8*O,17,A),Ct(D,35,66,-16,A)):(Ct(ht,11,108,27,A),Ct(D,31,63,-7,A));break}}if(t.air&&(s==="punch"||s==="kick")){let A=We(1-(a/430)**2);Ct(Et,-31,17+27*A,13,.83),et-=.48*A,s==="punch"&&(Ct(Z,26,23+27*A,-9),at-=.36*A)}lr(i.hips,ci(V,it,dt),G,.36*q,W*.45),lr(i.chest,Os(i.hips,0,13,0),w,q,W),lr(i.head,Os(i.chest,2,42+ut,0),bt,ct+.25*q,Rt+.47*W);for(let A=0;A<2;A++){let O=A?"F":"N",lt=A?-1:1,yt=A?Z:Et,Dt=A?D:ht,Kt=A?Ht:At,ee=A?Tt:Lt,qt=A?at:et,he=A?J:wt,Oe=Os(i.hips,0,-2,9*lt),jt=Os(i.chest,0,29,19*lt),le=i["thigh"+O],ne=i["shin"+O],Ue=i["foot"+O],$e=i["arm"+O],Bn=i["fore"+O],Ke=i["hand"+O];if(s!=="down"&&s!=="prone"&&s!=="headless"&&(yt.y=Di(yt.y,5.6*ji(qt)+Di(0,-14*He(qt)))),s==="down"||s==="prone"||s==="headless"){let ae=Di(0,6-it-(yt.x-V)*He(Mt)-(yt.y-it)*ji(Mt));yt.x+=ae*He(Mt),yt.y+=ae*ji(Mt)}let Yt=ci(1,.22+(A?Q:0),lt*Kt);Yh(le,ne,Oe,yt,Yt,36,34,!1),lr(Ue,yt,he,-qt);let ie=ci(-.42+1.35*k,-1,lt*ee);Yh($e,Bn,jt,Dt,ie,25,22,!0,A?g:b),Ke.position.copy(Dt);let fe=A?pt:ft;Ke.quaternion.copy(Bn.quaternion).multiply(Uo.setFromAxisAngle(D1,fe)),Ke.scale.setScalar(1)}let St=Os(i.hips,-11,7,0);for(let A=0;A<3;A++){let O=i["tail"+A],lt=F*He(n*5.1-.73*A+e),yt=We((42-it)/20),Dt=.31+A*.095+$*(.5+.22*A)+.065*lt+xt,Kt=Di(-1.5,$h(1.55,Dt+yt*(.37+.2*A)));lr(O,St,.32*G+.06*lt,Kt,.095*lt+.045*z),St=Os(O,0,-14,0)}if(Mt){Uo.setFromAxisAngle(N1,Mt);let A=ci(V,it,dt);for(let O in i){if(O==="weapon")continue;let lt=i[O];lt.position.sub(A).applyQuaternion(Uo).add(A),lt.quaternion.premultiply(Uo)}}return i}var ur=["hips","chest","head",...["N","F"].flatMap(i=>["thigh","shin","foot","arm","fore","hand"].map(t=>t+i)),"tail0","tail1","tail2","weapon"],F1=()=>new X,rl=i=>Math.max(0,Math.min(1,i));function Do(){let i={};for(let t of ur)i[t]=new fo,i[t].name=t;return i}function O1(i){let t=[],e=[],n=[],s=[],r=[],o=[],a=F1(),c=new Xt;if(i.updateMatrixWorld(!0),i.traverse(h=>{if(!h.isMesh)return;let u=h.geometry,d=h.material,f=h.matrixWorld,x=t.length/3,y=f.determinant()<0;u.attributes.normal||u.computeVertexNormals();let m=u.attributes,p=d.color,M=d.emissive||new Vt(0);c.getNormalMatrix(f);for(let S=0;S<m.position.count;S++){a.fromBufferAttribute(m.position,S).applyMatrix4(f),t.push(a.x,a.y,a.z);let E=.94+.06*Math.sin(a.x*1.78+a.y*3.13+a.z*1.315);a.fromBufferAttribute(m.normal,S).applyMatrix3(c).normalize(),e.push(a.x,a.y,a.z),n.push(p.r*E,p.g*E,p.b*E);let I=d.emissiveIntensity||1;r.push(M.r*I,M.g*I,M.b*I),s.push(d.metalness||0,d.roughness??.75)}let v=u.index?.array;for(let S=0,E=v?.length||m.position.count;S<E;S+=3){let I=v?v[S]:S,P=v?v[S+1]:S+1,H=v?v[S+2]:S+2;o.push(x+I,x+(y?H:P),x+(y?P:H))}}),!o.length)return null;let l=new ue;for(let[h,u,d]of[["position",t,3],["normal",e,3],["color",n,3],["shine",s,2],["glow",r,3]])l.setAttribute(h,new $t(u,d));return l.setIndex(o),l.computeBoundingSphere(),l}var ts=new Map;function B1(i,t){let e=i*2+t;if(!ts.has(e)){let n=Do();Vh(n,i,t),Hh(n,i,t);let s={};for(let r of ur)s[r]=O1(n[r]);ts.set(e,{shapes:s,count:0})}return ts.get(e)}function z1(){return new be({uniforms:{rim:{value:new Vt("#ff473b")},wear:{value:0},glint:{value:0},tint:{value:new Vt},rage:{value:0},cold:{value:0},hot:{value:0}},vertexColors:!0,side:Pn,vertexShader:`
    attribute vec2 shine;
    attribute vec3 glow;
    varying vec3 vN,vV,vC,vG,vP;
    varying vec2 vS;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      vP=position;
      vV=-mv.xyz;
      vN=normalMatrix*normal;
      vS=shine;
      vG=glow;
      vC=color;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    uniform vec3 rim,tint;
    uniform float wear,glint,rage,cold,hot;
    varying vec3 vN,vV,vC,vG,vP;
    varying vec2 vS;
    float hash(vec2 p){return fract(sin(dot(mod(p,97.),vec2(23.931,73.513)))*4325.135);}
    void main(){
      vec3 n=normalize(vN)*(gl_FrontFacing?1.:-1.);
      vec3 eye=normalize(vV);
      float m=vS.x,r=vS.y;
      float grain=hash(floor((vP.xy+vP.z*.53)*2.5));
      float scratches=step(.93,hash(floor(vec2(vP.x+vP.z+vP.y*.32,vP.y*.083)*5.)));
      float fleck=smoothstep(.72,.91,hash(floor(vP.xy*.38+vP.z*.22))+.16*grain);
      vec3 base=vC*(.87+.22*grain)+scratches*.029*m;
      base=mix(base,vec3(.255,.003,.009),wear*fleck);
      vec3 l=normalize(vec3(.48,.84,.59));
      float diffuse=max(0.,dot(n,l));
      float hemi=.5+.5*n.y;
      vec3 light=mix(vec3(.14,.08,.15),vec3(.52,.63,.89),hemi);
      light+=vec3(1.48,1.31,1.18)*diffuse;
      light+=vec3(.46,.51,.68)*max(dot(n,vec3(-.72,.1,.63)),0.);
      float fr=pow(1.-clamp(dot(n,eye),0.,1.),3.);
      vec3 h=normalize(eye+l);
      float spec=pow(max(0.,dot(n,h)),mix(112.,15.,r));
      vec3 re=reflect(-eye,n);
      float stripe=pow(max(0.,1.-abs(re.y-.47)),20.);
      float edge=pow(max(0.,dot(n,normalize(vec3(-.63,.37,-.69)))),2.);
      vec3 silver=vec3(.61,.8,1.);
      vec3 hi=mix(vec3(.28),sqrt(base)+.32,m);
      vec3 color=base*light*(1.-.23*m)+vG*(1.85+rage);
      color+=hi*(spec*(1.43-r)*(.43+m)+m*stripe*.41);
      color+=silver*(.43*fr+.68*edge)*(m+.18)*(.4+.56*hemi);
      color+=rim*(.065+.39*m+.94*fr)*max(0.,dot(n,vec3(.8,.28,-.48)));
      color+=tint*rage*(fr*.74+.05)+vec3(1.,.15,.016)*(hot*(fr+.19));
      color=mix(color,vec3(.22,.63,1.1)*(.5+hemi),cold*.48);
      color+=glint*vec3(1.,.75,.58)*.76;
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`})}function Qh(i,t=0){let e=B1(i,t),n=new Ne,s=Do(),r=Do(),o=z1(),a=o.uniforms;e.count++;for(let f of ur)(f==="weapon"?s.handN:n).add(s[f]),e.shapes[f]&&s[f].add(new te(e.shapes[f],o));n.name="Rival"+i,s.weapon.visible=!1;let c="",l=1,h=Do();function u(f,x=0,y=!1){let m={id:i,pose:"idle",t:0,clock:0,hp:100,gap:100,stride:0,walk:0,vy:0,glint:0,...f};if(c!==f.pose&&c&&!y){l=0;for(let S of ur)h[S].position.copy(s[S].position),h[S].quaternion.copy(s[S].quaternion),h[S].scale.copy(s[S].scale)}let M=["punch","kick","uppercut","lowkick","special","fatal","hurt","block","breaker","dash","backdash","held"].includes(f.pose);l=y?1:rl(l+x/(M?.052:.108)),c=f.pose,jh(r,m);for(let S of ur){let E=r[S],I=s[S];if(I.position.copy(E.position),I.quaternion.copy(E.quaternion),I.scale.copy(E.scale),l<1){let P=1-l*l*(3-2*l);I.position.lerp(h[S].position,P),I.quaternion.slerp(h[S].quaternion,P),I.scale.lerp(h[S].scale,P)}}s.weapon.visible=!!(f.technique||f.pose==="fatal"||f.pose==="special")&&f.t<.82;let v=rl(m.glint*6);a.wear.value=f.blood===!1?0:rl((92-m.hp)*.012),a.glint.value=v,a.tint.value.set(f.tint||"#e32821"),a.rim.value.set(f.rim||"#ff5347"),a.rage.value=+!!f.rage,a.cold.value=+!!f.cold,a.hot.value=+!!f.hot}function d(){if(n.removeFromParent(),o.dispose(),e.count--,ts.size>5){for(let[f,x]of ts)if(!x.count){for(let y of Object.values(x.shapes))y?.dispose();if(ts.delete(f),ts.size<=5)break}}}return{id:i,skin:t,obj:n,b:s,material:o,animate:u,dispose:d}}var{sin:wn,cos:Dn,PI:li,abs:fr,max:ol,min:tu}=Math,al=2*li,Nn=i=>new Vt(i),eu=[[1576731,5321792,9985619,9984056,5260368,16725270,16767883],[531253,2508148,6459819,10930382,4426417,4377343,13959167],[2364453,4728874,8933442,11956289,5587014,16735752,16767592],[1445155,3745095,7882880,11639404,4534357,12801023,16763135],[1511966,4272702,8737092,11434069,5324358,16724247,16758370]],nu=[[83,185,304,437,553],[93,202,353,456,565],[79,191,326,440,538],[83,202,334,452,557],[74,204,372,454,565]];function iu(i){return()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296}var k1;function V1(){let i=iu(803),t=256,e=t*t,n=new Float32Array(e),s=new Float32Array(e);for(let c=4;c<=t;c*=2){let l=Float32Array.from({length:c*c},()=>i()-.5),h=c-1,u=.43*Math.pow(c/4,-.23);for(let d=0;d<t;d++){let f=d*c/t,x=f|0,y=f-x;y*=y*(3-2*y);let m=x*c,p=(x+1&h)*c;for(let M=0;M<t;M++){let v=M*c/t,S=v|0,E=S+1&h,I=v-S;I*=I*(3-2*I);let P=(l[m+S]*(1-I)+l[m+E]*I)*(1-y)+(l[p+S]*(1-I)+l[p+E]*I)*y;n[d*t+M]+=P*u,c<=64&&(s[d*t+M]+=P*(c<=16?.52:.16))}}}let r=new Uint8ClampedArray(e*4),o=new Uint8ClampedArray(e*4);for(let c=0;c<e;c++){let l=n[c],h=i()-.5;r[4*c]=128+255*l,r[4*c+1]=128+255*s[c],r[4*c+2]=128+255*h,r[4*c+3]=255;let u=193+165*l+47*h-(h<-.35&&l<-.14?69:0);o[c*4]=o[c*4+1]=o[c*4+2]=u,o[c*4+3]=255}function a(c){let l=new sr(new Uint8Array(c.buffer),t,t);return l.wrapS=l.wrapT=er,l.minFilter=Qn,l.magFilter=gn,l.generateMipmaps=!0,l.needsUpdate=!0,l}return{dust:a(r),stone:a(o)}}var H1=`
 varying vec3 vWorld;
 void main(){
  vec4 p=modelMatrix*vec4(position,1.);
  vWorld=p.xyz;
  gl_Position=projectionMatrix*viewMatrix*p;
 }`,G1=`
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
 }`,W1=`
 uniform float clock,falling;
 varying float level;
 void main(){
  float speed=fract(position.z*.373);
  float t=fract(position.y+clock*(.047+.124*speed));
  vec3 p=vec3(position.x+sin(7.*t+position.z)*13.+t*35.,221.*mix(t,1.-t,falling),position.z);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  gl_PointSize=clamp((840.+1200.*speed)/gl_Position.w,1.,5.);
  level=sin(3.14159*t)*(.47+.29*sin(clock*5.+121.*position.y)+.24*speed);
 }`,X1=`
 uniform vec3 core;
 varying float level;
 void main(){
  vec2 p=gl_PointCoord*2.-1.;
  gl_FragColor=vec4(core,level*pow(max(0.,1.-dot(p,p)),1.6));
  #include <colorspace_fragment>
 }`,q1=`
 attribute vec4 lamp;
 varying vec2 coord;
 varying float seed;
 void main(){
  vec4 v=modelViewMatrix*vec4(lamp.xyz,1.);
  v.xy+=position.xy*lamp.w;
  coord=position.xy;seed=lamp.x;
  gl_Position=projectionMatrix*v;
 }`,Y1=`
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
 }`,Z1=`
 varying vec2 st;
 void main(){st=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,J1=`
 uniform vec3 tint;
 uniform sampler2D dust; uniform float clock;
 varying vec2 st;
 void main(){
  vec2 p=st*vec2(2.2,.36);
  float n=texture2D(dust,p+vec2(clock*.013,clock*-.023)).g;
  n*=texture2D(dust,p*vec2(1.5,.87)-vec2(clock*.019,clock*.014)).r;
  gl_FragColor=vec4(tint,n*.60*(1.-smoothstep(.12,1.,st.y)));
  #include <colorspace_fragment>
 }`;function No(){let i=[],t=[],e=[],n=[],s=new X,r=new X,o=new Xt,a=new Qt,c=new ke,l=new X,h=new X(0,1,0),u=new an;function d(x,y,m,p,M,v,S,E,I){let{position:P,normal:H}=x.attributes,st=x.index,_=Nn(y);I?.isVector3?c.setFromUnitVectors(h,I):c.setFromEuler(u.set(...I||[0,0,0])),a.compose(r.set(m,p,M),c,l.set(v,S,E)),o.getNormalMatrix(a);for(let T=0,j=st?st.count:P.count;T<j;T++){let nt=st?st.getX(T):T;r.fromBufferAttribute(P,nt).applyMatrix4(a),s.fromBufferAttribute(H,nt).applyMatrix3(o).normalize(),i.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z),e.push((fr(s.x)>.72?r.z:r.x)/78,(fr(s.y)>.72?r.z:r.y)/78);let R=.91+.09*s.y;n.push(_.r*R,_.g*R,_.b*R)}}function f(x,y){if(!i.length)return;let m=new ue;for(let[M,v,S]of[["position",i,3],["normal",t,3],["uv",e,2],["color",n,3]])m.setAttribute(M,new $t(v,S));let p=new te(m,x);return y.add(p),p}return{part:d,mesh:f}}function su(i,t=0,e=!1){let n=eu[t]?Number(t):0,[s,r,o,a,c,l,h]=eu[n],u=n===1,d=n===2||n===4,f=iu(1932+n),x=new Ne;x.name="Arena "+n,i.add(x);let{dust:y,stone:m}=k1??=V1(),p={value:0},M=[],v=[],S=nu[n].map(Q=>new X(Q,1,0)),E=new te(new Mn(2050,940),new be({uniforms:{arena:{value:n},clock:p,dust:{value:y},base:{value:Nn(c)},hot:{value:Nn(l)},core:{value:Nn(h)},post:{value:S}},vertexShader:H1,fragmentShader:G1,toneMapped:!1}));E.rotation.x=-li/2,E.position.set(320,0,80),E.receiveShadow=!1,x.add(E);let I=new Pi({vertexColors:!0,map:m,roughness:.71,metalness:d?.45:.21,flatShading:!0}),P=new ri({vertexColors:!0,toneMapped:!1}),H=No(),st=No(),_=H,T=st,j=new Ji,nt=new Us,R=new vo,F=new Ai(1,1,1,8),N=new _o(1,1,6),L=new Ri(1,.17,4,9),U=new Ai(1,1,1,5),z=(Q,$,xt,K,tt,gt,vt,It)=>_.part(j,Q,$,xt,K,tt,gt,vt,It),B=(Q,$,xt,K,tt,gt,vt)=>_.part(F,Q,$,xt,K,tt,gt,tt,vt),V=(Q,$,xt,K,tt,gt,vt)=>_.part(N,Q,$,xt,K,tt,gt,tt,vt),it=(Q,$,xt,K,tt,gt,vt=T)=>vt.part(nt,Q,$,xt,K,tt,gt,tt),dt=(Q,$,xt,K,tt=!1)=>{let gt=new X(xt[0]-$[0],xt[1]-$[1],xt[2]-$[2]),vt=gt.length();_.part(tt?j:U,Q,($[0]+xt[0])/2,($[1]+xt[1])/2,($[2]+xt[2])/2,K,vt,K,gt.normalize())};function G(Q,$,xt,K,tt,gt,vt){B(a,Q,$,xt,4.7,11,[li/2,0,0]);let It=[0];for(let St=1;St<=64;St++){let A=tt-$-4*gt*(1-2*(St-.5)/64);It.push(It[St-1]+Math.hypot(K-Q,A)/64)}vt=Math.ceil(It[64]/10.8);let Y=0;for(let St=0;St<=vt;St++){let A=It[64]*St/vt,O=1;for(;O<64&&It[O]<A;)O++;Y=(O-1+(A-It[O-1])/(It[O]-It[O-1]))/64;let lt=Math.atan2(tt-$-4*gt*(1-2*Y),K-Q),yt=St%2?.94:-.44;_.part(L,St%2?r:a,Q+(K-Q)*Y,$+(tt-$)*Y-4*gt*Y*(1-Y),xt,7.3,4.1,5.3,[yt*Dn(lt),yt*wn(lt),lt])}}function w(Q,$,xt,K){for(let[tt,gt,vt,It]of[[1.38,4,2,s],[1.24,2,5,o],[1.1,8,10,r],[1.15,3,15,a],[1,1,17,s]])B(It,Q,$+vt*K,xt,tt*12*K,gt*K)}function W(Q,$,xt){w(Q,0,$,2.18*xt),B(r,Q,171,$,19*xt,282);for(let K=0;K<7;K++){let tt=K*li/6;B(K%2?r:o,Q+Dn(tt)*18*xt,169,$+wn(tt)*18*xt,2.15*xt,280)}for(let K of[40,51,140,146,153,220,232])B(K===146?a:r,Q,K,$,(K===146?26:23)*xt,K===146?6:3);if(u)for(let K=0;K<9;K++)V(o,Q+(f()-.5)*36*xt,133,$+f()*20,4*xt,14+f()*37,[li,0,0]);else{for(let K=-1;K<2;K++)it(K?r:a,Q+K*12*xt,114,$+21*xt,4*xt,K?17:28,_);it(l,Q,113,$+25*xt,2.3*xt,8)}}function q(Q,$,xt,K){for(let tt=0;tt<15;tt++){let gt=(tt+.5)*.083,vt=12*K+(tt%5===0?4:0),It=Q+xt*189*K*(1-Dn(gt)),Y=140+189*K*wn(gt);z(tt%2?r:s,It,Y,$,vt,15.2*K,23*K,[0,0,-xt*gt]),z(o,It+xt*10*K*Dn(gt),Y-10*K*wn(gt),$+8*K,4*K,15.78*K,8*K,[0,0,-xt*gt]),z(a,It-xt*11*K*Dn(gt),Y+11*K*wn(gt),$+4*K,2*K,16*K,8*K,[0,0,-xt*gt])}}function ct(Q,$,xt){for(let K of[-1,1])z(s,Q+24*K,145,$,9,306,12),z(r,Q+23*K,145,$+6,3,306,3);for(let K=0;K<6;K++){let tt=K*52;z(r,Q,tt,$,60,8,20);for(let gt of[-1,1])dt(gt<0?r:s,[Q+gt*25,tt,$],[Q-gt*25,tt+52,$],5,!0);(K===2||K===4)&&(T.part(j,l,Q,tt+2,$+11,31,2,2),M.push([Q,tt+2,$+13,27]))}for(let K=0;K<3;K++){let tt=Q+xt*(35+K*14),gt=206-K*72;B(K===1?r:s,tt,gt/2,$,7-K,gt);for(let vt=0;vt<4;vt++)B(a,tt,gt*(.12+.27*vt),$,8.5-K,3.8)}dt(s,[Q,231,$],[Q+xt*168,266,$],11,!0),dt(r,[Q,123,$],[Q+xt*125,260,$],8,!0)}function bt(Q,$,xt,K){for(let tt=0;tt<8;tt++){let gt=(46+f()*106)*K,vt=(f()-.5)*.96;V(tt%3?r:o,Q+41*xt*f(),gt*.45,$+f()*24,4+f()*14,gt,[0,0,vt])}}for(let Q=-6;Q<=6;Q++){let $=320+Q*78;z(s,$,3,-231,77.8,8,18),z(r,$,8,-231,77.6,2.4,22),fr(Q)>=2&&(z(r,$,18,-231,23,19,21),z(o,$,29,-231,29,4,26),d||V(s,$,44,-231,8,28)),d&&(z(s,$,19,-233,3,27,3),z(r,$,32,-233,79,2,3),z(s,$,20,-233,79,1,1),n===2&&T.part(j,l,$,4,-222,57,1,1))}for(let Q of[-1,1]){let $=320-274*Q;if(d)if(ct($,-167,Q),ct($-160*Q,-216,Q),n===4){let K=$+119*Q;for(let tt of[-1,1])z(s,K+tt*5,220,-159,1.3,96,2);B(a,K,174,-157,10,9,[li/2,0,0]),B(s,K,174,-151,5,4,[li/2,0,0]),z(r,K,164,-157,6,20,5);for(let tt=0;tt<7;tt++){let gt=tt*.61;dt(a,[K+8*Q*wn(gt),149+8*Dn(gt),-157],[K+8*Q*wn(gt+.61),149+8*Dn(gt+.61),-157],ol(1.2,3.8-.38*tt))}}else G($,155,-151,$+139*Q,231,53,21),G($,204,-153,$+116*Q,260,75,20);else{if(W($,-157,1.07),W($-149*Q,-198,1.52),W($+105*Q,-306,.76),q($,-165,Q,.85),q($-148*Q,-198,Q,.78),G($,143,-138,$+114*Q,245,48,18),n===3){for(let K=0;K<6;K++){let tt=K/6*al;it(K%2?o:s,$+Q*44+wn(tt)*24,102+Dn(tt)*24,-244,8,13,_)}_.part(L,a,$+Q*44,102,-244,21,21,7),T.part(L,l,$+Q*44,102,-242,15,15,6),it(l,$+Q*44,102,-242,6,16),M.push([$+Q*44,102,-225,53])}u&&bt($+30*Q,-207,Q,.8)}let xt=320-337*Q;if(w(xt,0,-52,1.8),u)bt(xt,-54,-Q,1);else{B(r,xt,50,-52,13,48);for(let K of[42,68,72])B(a,xt,K,-52,K===72?20:16,3);for(let K=0;K<7;K++){let tt=al*K/7;V(s,xt+18*Dn(tt),83,-52+18*wn(tt),3,29)}B(s,xt,76,-52,20,6),T.part(F,l,xt,79,-52,15,2,15),M.push([xt-6,86,-49,55],[xt+5,86,-47,74])}for(let K=0;K<39;K++){let tt=f(),gt=1+11*tt,vt=$+(f()-.5)*223;_.part(R,K%3?s:r,vt,gt*.2,-121-f()*110,gt*1.6,gt*(.45+f()),gt*.82,[tt,.1,K])}for(let K=0;K<5;K++){let tt=$-Q*(62+K*45);z(s,tt,4,94,44.5,8,32),z(r,tt,9,94,43,3,35),K%2===1&&(w(tt,0,95,1.5),V(s,tt,45,95,12,53))}}for(let Q=0;Q<5;Q++){let $=nu[n][Q],xt=[1.11,.79,.55,.72,1.08][Q],K=-99,tt=new Ne;tt.position.set($,0,K),tt.scale.setScalar(xt),x.add(tt),B(s,$,1.8,K,15*xt,3.6),B(r,$,4,K,13*xt,1.8),_=No(),T=No();let gt=33;if(u){for(let[St,A,O,lt]of[[-7,35,.48,6],[7,38,-.54,8],[0,56,.09,9]])V(o,St,A*.53,0,lt,A,[0,0,O]),V(r,St,A*.35,0,lt+1,A*.67,[0,0,O]),T.part(N,l,St-1,A*.51,3,lt*.5,A*.9,4,[0,0,O]);gt=17}else if(n===2){B(r,0,23,0,10,37);for(let St of[7,21,37,42])B(St===21?a:s,0,St,0,12,3);for(let St=-2;St<3;St++){let A=St*.49;T.part(j,l,10*wn(A),14,10*Dn(A),2.3,9,1.5,[0,A,0])}for(let St of[-1,1])B(a,St*14,22,0,2,24),z(s,11*St,34,0,10,3.5,4);B(s,0,29,10,5,3,[li/2,0,0]),T.part(F,h,0,29,11.8,3.5,.7,3.5,[li/2,0,0]),gt=15}else if(n===4){for(let St of[-1,1])z(r,St*8,21,0,3,36,3),z(a,St*9,8,0,2,7,5);for(let St of[11,21,32,36])z(s,0,St,0,21,2.8,6);z(r,0,32,0,20,8,6),T.part(j,l,0,32,4,15,3.5,2),z(s,0,26,0,2,40,2),it(h,0,46,0,2.6,3),gt=46}else{B(r,0,12,0,8,19),B(a,0,15,0,10,2),B(s,0,21,0,12,7),B(a,0,24,0,13,2);for(let St of[-1,1])V(a,13*St,31,0,3,33,[0,0,-St*.255]),z(r,St*9,20,0,4,16,5,[0,0,-St*.62]);n===3?(it(o,0,40,0,10,16,_),it(l,0,40,5,7,11),it(h,0,40,10,2,6),gt=40):(T.part(F,l,0,25,0,9,2,9),it(h,0,29,0,3.5,5),gt=30)}_.mesh(I,tt),T.mesh(P,tt),_=H,T=st;let vt=(n===0?.85:.57)*xt,It=[$,gt*xt,K+13*xt,49*xt],Y={x:$,k:xt,obj:tt,lamp:It,idx:M.length,life:1.75+xt*.79,wear:0,shock:0,flux:vt};M.push(It),v.push(Y);for(let St=0;St<6;St++){let A=2+2*f(),O=$+(f()-.5)*37*xt,lt=K+(f()-.5)*18*xt;_.part(R,St%2?r:s,O,3,lt,A,A*1.6,A,[f(),St,St*.4])}}H.mesh(I,x),st.mesh(P,x);let Rt=new Mn(2,2),Mt=new Eo;Mt.setIndex(Rt.index),Mt.setAttribute("position",Rt.attributes.position);let ht=new Ps(new Float32Array(M.flat()),4).setUsage(jc);Mt.setAttribute("lamp",ht),Mt.instanceCount=M.length;let D=new be({uniforms:{clock:p,hot:{value:Nn(l)},core:{value:Nn(h)},dust:{value:y},flame:{value:n===0?1:0}},transparent:!0,blending:ei,depthWrite:!1,toneMapped:!1,vertexShader:q1,fragmentShader:Y1}),Et=new te(Mt,D);Et.frustumCulled=!1,Et.renderOrder=2,x.add(Et);let Z=235,et=new ue,at=new Float32Array(Z*3);for(let Q=0;Q<at.length;Q+=3)at[Q]=320+(f()-.5)*1030,at[Q+1]=f(),at[Q+2]=f()*339-248;et.setAttribute("position",new Ze(at,3));let wt=new mo(et,new be({uniforms:{clock:p,core:{value:Nn(u?h:l).lerp(Nn(h),.32)},falling:{value:u?1:0}},vertexShader:W1,fragmentShader:X1,transparent:!0,blending:ei,depthWrite:!1,toneMapped:!1}));wt.frustumCulled=!1,wt.renderOrder=3,x.add(wt);let J=new te(new Mn(1220,117),new be({uniforms:{clock:p,dust:{value:y},tint:{value:Nn(c).lerp(Nn(l),.23)}},vertexShader:Z1,fragmentShader:J1,depthWrite:!1,transparent:!0,blending:ei,toneMapped:!1}));J.position.set(320,56,-136),J.renderOrder=1,x.add(J);for(let Q of[j,nt,L,N,U,F,Rt])Q.dispose();let b=84,g=new po(R,I,b),k=new Float32Array(R.attributes.position.count*3).fill(1);R.setAttribute("color",new Ze(k,3)),g.instanceMatrix.setUsage(jc),g.count=0,g.frustumCulled=!1,x.add(g);let ut=[],ft=new Ce,pt=0;function Lt(Q,$,xt,K){for(let tt=0;tt<K;tt++){let gt=pt;pt=(pt+1)%b;let vt=ut[gt]||(ut[gt]={}),It=(.7+f()*2.9)*(xt*.16+.66);Object.assign(vt,{x:Q,y:11+f()*21,z:$,vx:(f()-.5)*96*xt,vy:58+f()*57*xt,vz:(f()-.4)*62,angle:f()*al,spin:14*f()-7,size:It,rest:!1,bounced:!1}),g.setColorAt(gt,Nn([s,r,a,o][tt%4])),ft.position.set(Q,vt.y,$),ft.scale.set(It,It*.68,It*.81),ft.updateMatrix(),g.setMatrixAt(gt,ft.matrix)}g.count=ut.length,g.instanceColor.needsUpdate=g.instanceMatrix.needsUpdate=!0}function Tt(Q,$,xt=1){if(!Number.isFinite(Q+$+xt)||xt<.73)return!1;let K=tu(3,xt),tt=null,gt=K>1.65?189:121;for(let Y of v)Y.obj.visible&&fr(Q-Y.x)<gt&&(tt=Y,gt=fr(Q-Y.x));if(!tt)return!1;let vt=tt;vt.wear+=K*(K>=1.85?1.4:1),vt.shock=.23;let It=vt.wear>=vt.life;return It&&(vt.obj.visible=!1,ht.setW(vt.idx,0),S[v.indexOf(vt)].y=0,ht.needsUpdate=!0),Lt(vt.x,-99,K,It?15:4),It}function At(Q,$,xt=e){p.value=Q,J.visible=!xt,et.setDrawRange(0,xt?73:Z);let K=!1;for(let gt=0;gt<v.length;gt++){let vt=v[gt];if(!vt.obj.visible)continue;vt.shock=ol(0,vt.shock-$),vt.obj.rotation.z=wn(vt.shock*61)*vt.shock*.51;let It=1+.096*wn(Q*11+gt)+.068*Dn(gt*2.7+Q*5);S[gt].z=vt.flux*It,ht.setW(vt.idx,vt.lamp[3]*It)}ht.needsUpdate=!0;let tt=tu(.06,ol(0,$));for(let gt=0;gt<ut.length;gt++){let vt=ut[gt];vt.rest||(vt.x+=vt.vx*tt,vt.y+=vt.vy*tt,vt.z+=vt.vz*tt,vt.vy-=412*tt,vt.angle+=vt.spin*tt,vt.y<vt.size*.65&&vt.vy<0&&(vt.y=vt.size*.65,vt.vx*=.43,vt.vy*=-.33,vt.vz*=.53,vt.bounced&&(vt.rest=!0),vt.bounced=!0),ft.position.set(vt.x,vt.y,vt.z),ft.scale.set(vt.size,vt.size*.68,vt.size*.81),ft.rotation.set(vt.angle*.3,vt.angle,vt.angle*.85),ft.updateMatrix(),g.setMatrixAt(gt,ft.matrix),K=!0)}K&&(g.instanceMatrix.needsUpdate=!0)}function Ht(){x.removeFromParent();let Q=new Set;x.traverse($=>{$.geometry&&$.geometry.dispose(),$.material&&Q.add($.material),$.isInstancedMesh&&$.dispose()});for(let $ of Q)$.dispose();x.clear()}return At(0,0,e),{update:At,hit:Tt,dispose:Ht,root:x}}function ru(i){let t=i.getContext("2d",{alpha:!0}),e=new Qt,n=new Qt,s=new Xt,r,o,a,c,l,h=new Float32Array(4096);function u(f,x,y){let m=h[f],p=h[f+1],M=h[x],v=h[x+1],S=h[y],E=h[y+1],I=Math.max(Math.ceil(Math.min(m,M,S)),0),P=Math.min(Math.max(m,M,S)|0,r-1),H=Math.max(Math.ceil(Math.min(p,v,E)),0),st=Math.min(Math.max(p,v,E)|0,o-1);if(P<I||st<H)return;let _=M-m,T=v-p,j=S-m,nt=E-p,R=_*nt-T*j;if(R<.012&&R>-.012)return;let F=1/R,N=nt*F,L=-j*F,U=-T*F,z=_*F,B=h[f+2],V=h[x+2]-B,it=h[y+2]-B,dt=h[f+3],G=h[x+3]-dt,w=h[y+3]-dt,W=h[f+4],q=h[x+4]-W,ct=h[y+4]-W,bt=h[f+5],Rt=h[x+5]-bt,Mt=h[y+5]-bt,ht=(I-m)*N+(H-p)*L,D=(I-m)*U+(H-p)*z;for(let Et=H;Et<=st;Et++,ht+=L,D+=z){let Z=ht,et=D,at=Et*r+I;for(let wt=I;wt<=P;wt++,Z+=N,et+=U,at++){if(Z<-1e-5||et<-1e-5||Z+et>1.00001)continue;let J=B+V*Z+it*et;J<=c[at]||(c[at]=J,l[at]=4278190080|bt+Rt*Z+Mt*et<<16|W+q*Z+ct*et<<8|(dt+G*Z+w*et|0))}}}function d(f,x){let y=f.geometry,m=y.index.array,p=y.attributes,M=p.position.array,v=p.normal.array,S=p.color.array,E=p.glow.array,I=p.shine.array;h.length<M.length*2&&(h=new Float32Array(M.length*2));let P=f.material.uniforms,H=P.glint.value*.9,st=P.cold.value*.45,_=P.hot.value,T=P.rage.value,j=P.rim.value,nt=n.multiplyMatrices(x.matrixWorldInverse,f.matrixWorld),R=e.multiplyMatrices(x.projectionMatrix,nt).elements,F=s.getNormalMatrix(nt).elements;for(let N=0,L=0,U=0;N<M.length;N+=3,L+=6,U+=2){let z=M[N],B=M[N+1],V=M[N+2],it=1/(R[3]*z+R[7]*B+R[11]*V+R[15]);h[L]=r*.5*(1+it*(R[0]*z+R[4]*B+R[8]*V+R[12]))-.5,h[L+1]=o*.5*(1-it*(R[1]*z+R[5]*B+R[9]*V+R[13]))-.5,h[L+2]=it;let dt=v[N],G=v[N+1],w=v[N+2],W=F[0]*dt+F[3]*G+F[6]*w,q=F[1]*dt+F[4]*G+F[7]*w,ct=F[2]*dt+F[5]*G+F[8]*w,bt=1/(Math.sqrt(W*W+q*q+ct*ct)||1);W*=bt,q*=bt,ct*=bt;let Rt=I[U],Mt=I[U+1],ht=q*.5+.5,D=Math.max(0,.42*W+.74*q+.51*ct),Et=.14+ht*.56+1.43*D+.35*Math.max(0,-W*.75+ct*.54),Z=Math.max(0,.234*W+.425*q+.873*ct),et=Z*Z;et*=et,et*=et,et*=et,et*=et;let at=(.12+Rt)*et*(1.46-Mt),wt=1-Math.abs(ct),J=wt*wt*wt,b=Math.max(0,W*.8+q*.28-ct*.48)*(.12+Rt*.41+J*.68),g=J*(.14+Rt*.44)*(.4+.6*ht),k=H+at;h[L+3]=Math.min(255,255*Math.sqrt(S[N]*Et+k+E[N]*2+b*j.r+(_*.7+T*.41)*J+.55*g+st*.3)),h[L+4]=Math.min(255,255*Math.sqrt(S[N+1]*Et+k+E[N+1]*2+b*j.g+.77*g+st*.68)),h[L+5]=Math.min(255,255*Math.sqrt(S[N+2]*(Et+ht*.27)+k+E[N+2]*2+b*j.b+g+st))}for(let N=0;N<m.length;N+=3)u(m[N]*6,m[N+1]*6,m[N+2]*6)}return function(x,y){(r!==i.width||o!==i.height)&&(r=i.width,o=i.height,a=t.createImageData(r,o),c=new Float32Array(r*o),l=new Uint32Array(a.data.buffer)),l.fill(0),c.fill(0);for(let m of x)m.obj.visible&&(m.obj.updateMatrixWorld(!0),m.obj.traverseVisible(p=>{p.isMesh&&p.geometry.attributes.shine&&d(p,y)}));t.putImageData(a,0,0)}}var{PI:cu,sin:_n,cos:Ni,abs:es,max:dr,min:$1}=Math,cl=2*cu,ou=[16724548,12801023,2943999,16742449,9568069,16732958,7593471,11569919,16757801,16764773,16724599,2621397],Jt=(i=0,t=0,e=0)=>new X(i,t,e),pr=i=>dr(0,$1(1,i)),zs=i=>{let t=_n(i*314.78+42.56)*11729;return t-Math.floor(t)},Je=(i,t,e)=>{let n=pr((e-i)/(t-i));return n*n*(3-2*n)},K1=[["rib",-30,21,32,-.4,.15,134],["skull",-24,149,20,-.61,-.3,100],["clavicle",-45,61,17,-.44,-.12,117],["rib",29,-5,34,.48,.56,145],["sternum",-3,13,39,.2,.04,122],["spine",0,-44,-27,-.28,.6,154],["clavicle",43,62,18,.5,.12,126],["jaw",-12,112,29,-.44,.78,105],["rib",40,19,29,.54,-.38,154],["shoulder",-78,48,-3,-.48,-.4,138],["neck",0,91,-8,-.52,.04,109],["sternum",1,-5,38,.22,.33,153]],j1=`
 varying vec3 p;
 varying vec3 normalView;
 varying vec3 ray;
 void main(){
   vec4 positionView=modelViewMatrix*vec4(position,1.);
   p=(modelMatrix*vec4(position,1.)).xyz;
   normalView=normalMatrix*normal;
   ray=-positionView.xyz;
   gl_Position=projectionMatrix*positionView;
 }`,au=`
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
  gl_FragColor=vec4(rgb,opacity);
  #include <colorspace_fragment>
 }`,Q1=`varying vec2 q;
 void main(){
   q=position.xy;gl_Position=vec4(q,.9999,1.);
 }`,tg=`varying vec2 q;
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
 }`;function ks(i,t=16){let e=[],n=[];for(let r=0;r<i.length;r++){let[o,a,c,l=0,h=0]=i[r];for(let u=0;u<t;u++){let d=cl*u/t,f=r*t+u,x=r*t+(u+1)%t;e.push(h+a*_n(d),o,l+c*Ni(d)),r&&n.push(f-t,x-t,f,f,x-t,x)}}let s=new ue;return s.setAttribute("position",new $t(e,3)),s.setIndex(n),s.computeVertexNormals(),s}function xe(i,t,e=Jt()){let n=[],s=[],r=[];function o(u,d=Jt(),f=Jt(1,1,1),x=null){u.scale(f.x,f.y,f.z),x&&u.applyQuaternion(x),u.translate(d.x-e.x,d.y-e.y,d.z-e.z);let y=n.length/3,m=u.attributes;if(n.push(...m.position.array),s.push(...m.normal.array),u.index)for(let p of u.index.array)r.push(p+y);else for(let p=0;p<m.position.count;p++)r.push(y+p);u.dispose()}function a(u,d,f,x,y,m,p=0,M=12){o(new Ci(1,M,Math.max(5,M>>1)),Jt(u,d,f),Jt(x,y,m),p?new ke().setFromAxisAngle(Jt(0,0,1),p):null)}function c(u,d,f=10,x=7){o(new So(new Is(u.map(y=>Array.isArray(y)?Jt(...y):y)),f,d,x))}function l(u,d,f,x=f,y=8){let m=Jt(...u),p=Jt(...d),M=p.clone().sub(m),v=new ke().setFromUnitVectors(Jt(0,1),M.clone().normalize());o(new Ai(x,f,M.length(),y),m.lerp(p,.5),Jt(1,1,1),v)}function h(){let u=new te(new ue,t);return u.geometry.setAttribute("position",new $t(n,3)),u.geometry.setAttribute("normal",new $t(s,3)),u.geometry.setIndex(r),u.position.copy(e),i.add(u),u}return{add:o,oval:a,tube:c,segment:l,done:h}}function Wn(i,t=0,e=0,n=0){let s=new Ne;return s.position.set(t,e,n),i.add(s),s}function lu(){let i=new Rs,t=new ze(36,1,.6,1500),e=Wn(i),n=Wn(e),s={tint:{value:new Vt},center:{value:Jt()},pulse:{value:0},sweep:{value:0},power:{value:1},aspect:{value:1},phase:{value:0}},r=(Z,et=s.tint)=>new be({uniforms:{...s,tint:et,mode:{value:Z}},vertexShader:j1,fragmentShader:au,transparent:Z===1,depthWrite:Z!==1,blending:Z===1?ei:Mi}),o=r(0),a=r(1),c=r(2),l=r(3),h=r(4),u=r(2,{value:new Vt}),d=new te(new Mn(2,2),new be({uniforms:s,vertexShader:Q1,fragmentShader:tg,depthWrite:!1,depthTest:!1}));d.frustumCulled=!1,d.renderOrder=-10,i.add(d);let f=Wn(n,0,137),x=xe(f,o),y=xe(f,l),m=xe(f,u),p=Wn(f,0,-8),M=xe(p,o),v=xe(f,o);x.add(ks([[-11,1,2,-7],[-8,21,22,-7],[-2,27,25,-5],[6,30,27,-4],[14,32,31,-1],[22,31,31,-1],[31,27,27,-2],[38,20,20,-3],[43,11,11,-4],[45,.1,.1,-4]],26)),x.oval(0,-8,18,16,11,13,0,18),x.oval(0,-9,-10,13,11,15,0,16),x.oval(0,-17,-9,10,7,10),M.oval(0,-20,28,8,5.25,4.35),x.oval(0,2,27,4,10,5);for(let Z of[-1,1]){let et=at=>at*Z;x.tube([[et(1),11,29],[et(9),15,30],[et(19),15,26],[et(25),12,20],[et(27),4,16]],3.35),x.tube([[et(4),5,29],[et(8),-2,28],[et(18),-4,24],[et(25),1,20],[et(26),8,18]],2.1),x.tube([[et(13),-13,19],[et(21),-3,21],[et(27),1,15],[et(29),2,3],[et(27),-3,-5]],3.5),x.tube([[et(8),-16,26],[et(12),-8,25],[et(15),-5,25],[et(21),-3,20]],2.1),y.oval(et(14),6,24,10.6,8.5,6,et(.13),18),y.oval(et(2.4),-6,31,2.4,6,2.4,et(.29)),m.oval(et(14),5.7,30,5.1,1.07,1.12,et(.26)),v.tube([[et(23),19,0],[et(34),26,-2],[et(39),37,-9]],5.2),v.segment([et(39),36,-9],[et(37),54,-14],5.5,0),M.tube([[et(24),5,-2],[et(22),-7,1],[et(19),-15,11],[et(10),-20,25],[0,-21,29]],4.15,13,9),M.oval(et(22),-6,3,4,8,7,et(-.17)),M.oval(et(24),5,-2,4,3.8,5),M.tube([[et(20),-4,9],[et(18),-11,12],[et(13),-15,18],[et(7),-17,25],[0,-17,27]],3.8),M.tube([[et(20),4,7],[et(22),-6,5],[et(18),-12,9],[et(10),-16,21]],2.8),x.oval(et(25),-3,-3,5,6,6),M.tube([[et(12),-14,22],[et(6),-15,26],[0,-15,27]],3.2);for(let at=0;at<7;at++){let wt=(at+.5)*.212,J=et(_n(wt)*15.2),b=18+12.3*Ni(wt);x.oval(J,-15.5,b,1.63,at===2?4.7:3.85,2.15),M.oval(J*.94,-13.6,b-.86,1.52,3.8,2.25)}}x.done(),y.done(),m.done(),M.done();let S=v.done(),E=xe(f,a);E.add(ks([[-34,.1,.1,18],[-30,14,10,20],[-23,23,23,8],[-1,33,33,1],[8,35,34],[26,33,34,-2],[39,25,24,-4],[47,11,11,-4],[48,.1,.1,-4]],20)),E.done();let I=xe(n,a);I.add(ks([[-153,52,36,-1],[-109,60,37,0],[-60,53,39,0],[-22,62,43,0],[18,72,48,-1],[45,86,47,-2],[60,84,38,-5],[70,55,30,-5],[79,25,24,-5],[86,19,20,-5],[89,13,13,-5]],28)),I.done();let P=[],H=[],st=[],_=[],T=xe(n,a,Jt(0,77,-6));T.add(ks([[75,19,21,-4],[91,22,23,-7],[112,23,22,-5],[124,23,24,-3],[132,13,14,-3]],18));let j=T.done();j.material=r(1),j.material.fragmentShader=au.replace("rgb=vec3(.015,.185,.56)","opacity*=smoothstep(74.,94.,p.y);rgb=vec3(.015,.185,.56)");let nt=xe(n,o);nt.tube([[0,-99,-24],[0,-79,-31],[0,-22,-18],[0,42,-25],[0,61,-23]],3.8,18,8),nt.done();for(let Z=0;Z<26;Z++){let et=114-Z*8.6,at=-27+18*Je(50,103,et)+9*_n((et+64)*.035)*Je(40,-33,et),wt=.68+.45*Je(104,-35,et),J=xe(n,o,Jt(0,et,at));J.oval(0,et-3.8,at,6.6*wt,2.1,5.3*wt,0,8),J.add(ks([[-3,7,5],[-2,9,7],[1.7,9,7],[3.6,8,7]],9),Jt(0,et,at),Jt(wt,1,wt));for(let b of[-1,1])J.segment([b*4*wt,et,at-3],[b*15*wt,et+2,at-9],3,1.55,5),J.oval(b*6*wt,et+2,at-7,2.8,2.4,3.4,0,7);J.segment([0,et,at-4],[0,et-3,at-16],3.7,1,6),P.push({m:J.done(),y:et,z:at})}let R=xe(n,o);for(let Z of[-1,1])R.oval(Z*28,-100,-13,28,21,7,Z*.48),R.tube([[Z*41,-111,-8],[Z*30,-122,5],[Z*18,-133,19],[0,-131,20]],5.4),R.tube([[Z*21,-91,-20],[Z*10,-101,-19],[Z*9,-119,-4],[Z*24,-124,12]],6.8),R.oval(Z*37,-124,0,10,11,10),R.segment([Z*37,-124,0],[Z*52,-137,0],7,7.8),R.segment([Z*52,-137,0],[Z*47,-239,9],7.8,5.9);R.done();let F=xe(n,o,Jt(0,15,37));F.add(ks([[-14,.4,.5,39],[-6,4,2.6,40],[9,6.6,3.2,40],[31,5.4,2.9,39],[45,10,3.6,38],[54,10,3,36],[56,.1,.1,36]],12));for(let Z=0;Z<6;Z++)F.oval(0,43-Z*8.4,41,5.5,.87,1.05);let N=F.done();for(let Z of[-1,1]){for(let b=0;b<12;b++){let g=55-b*8.6,k=28+33*_n(.65+b*.2)+b*.66,ut=b<7?6:10+(b-7)*8,ft=b<7?13:8+(b-7)*4,pt=38-4*es(5-b)*.46,Lt=b>9?25:38,Tt=new Is([Jt(Z*6,g,-30),Jt(Z*k*.66,g+4,-38),Jt(Z*k*.95,g,-23),Jt(Z*k,g-8,-2),Jt(Z*k*.82,g-16,22),Jt(Z*(k*.42+ut*.36),g-17,pt),Jt(Z*ut,g-ft,Lt)]),At=.73,Ht=Tt.getPoint(At),Q=2.57-b*.042;for(let $=0;$<2;$++){let xt=$?Ht:Tt.getPoint(0),K=$?Tt.getPoint(1):Ht,tt=$?K:xt,gt=xe(n,o,tt),vt=Array.from({length:7},(St,A)=>Tt.getPoint($?At+(1-At)*A/6:At*A/6));gt.tube(vt,Q,$?7:15,8);let It=Tt.getTangent(At).multiplyScalar($?-1:1),Y=Ht.clone().addScaledVector(It,3.35);Y.y+=$?1.2:-1.2,gt.segment(Ht.toArray(),Y.toArray(),Q,.24,7),$&&b>=7&&b<=9&&gt.tube([K,Jt(Z*(ut-2),g-ft+6,38),Jt(Z*(ut-8),g-ft+13,38)],1.86,5,7),H.push({mesh:gt.done(),pivot:tt,mid:Ht,s:Z,k:$,j:b})}}let et=Wn(n,Z*80,48,-3),at=xe(et,o),wt=xe(et,a);at.oval(0,0,0,11.4,12.5,11.7,0,16),at.tube([[0,1,-1],[Z*7,-31,-2],[Z*15,-68,-5],[Z*19,-92,2]],5.2,10,9),at.oval(Z*19,-91,1,8.8,7.2,8),at.tube([[Z*15,-95,2],[Z*23,-124,13],[Z*28,-163,24]],3.1),at.tube([[Z*24,-94,3],[Z*34,-125,16],[Z*36,-161,25]],2.55),at.oval(Z*32,-165,25,7,5,7);for(let b=0;b<5;b++){let g=24+b*4;at.tube([[Z*(27+b*2.7),-166,25],[Z*g,-181,30],[Z*g,-192+b,32],[Z*(g-3),-198+b,38]],1.45,6,5)}at.done(),st.push({arm:et,s:Z}),wt.oval(0,0,0,24,24,24),wt.oval(Z*10,-42,-3,19,54,18,Z*.22),wt.oval(Z*25,-122,13,15,45,20,Z*.14),wt.done();let J=xe(n,o);J.tube([[Z*16,51,-37],[Z*39,54,-38],[Z*66,50,-23],[Z*48,19,-31],[Z*35,12,-38]],3.05),J.tube([[Z*22,39,-40],[Z*50,49,-35],[Z*72,55,-16]],3.2),J.done();for(let b=0;b<2;b++){let g=Jt(Z*5,51,36),k=Jt(Z*43,62,17),ut=Jt(Z*76,62,-4),ft=xe(n,o,b?ut:g);ft.tube(b?[k,Jt(Z*58,65,6),ut]:[g,Jt(Z*17,57,38),Jt(Z*28,59,32),k],3.15),ft.oval(k.x,k.y,k.z,3,3,3),b&&ft.oval(ut.x,ut.y,ut.z,6,5.5,6),_.push({s:Z,i:b,mesh:ft.done()})}}let L=Wn(e),U=Wn(L),z=xe(U,h),B=xe(U,o),V=xe(U,c),it=xe(U,a);for(let Z of[-1,1])B.tube([[-183,14*Z,-4],[-126,11*Z,0],[-60,7*Z,1]],4);z.segment([-150,0,0],[-60,0,0],23,13,9),z.segment([-61,0,0],[-48,0,0],18,19,10);for(let Z=0;Z<3;Z++){let et=-68-Z*13;V.segment([et,0,0],[et-3,0,0],15+Z*1.6,15.4+Z*1.6,9)}for(let Z of[-1,1])V.tube([[-165,18*Z,10],[-130,14*Z,15],[-85,10*Z,11],[-66,7*Z,12]],1.15);B.oval(-45,0,0,13,15,7),it.oval(-29,0,0,28,21,17);for(let Z=0;Z<4;Z++){let et=Z*9.2-13.8,at=-5-es(Z-1)*1.8;B.tube([[-48,et*.5,0],[-34,et*.82,3],[at-3,et,5],[at-3,et,-4],[at-11,et,-8]],3.65,11,8),z.oval(at,et,4,6,5.6,8),z.segment([-36,et*.77,8],[at-1,et,11],4.7,4.9,6),V.tube([[-36,et*.73,12],[at-3,et,15],[at+2,et,10]],.98,5,5)}B.tube([[-44,-8,3],[-30,-17,9],[-18,-20,7],[-13,-17,-1]],4.7),z.oval(-26,-18,8,14,6,5,.13),z.done(),B.done(),V.done(),it.done();let dt=[];for(let Z=0;Z<12;Z++){let et=Wn(L),at=xe(et,h),wt=xe(et,c),J=0,b=(g,k,ut=4,ft=6)=>{let pt=-7-es(g)*.12;at.segment([pt-9,g,ft],[pt,g,ft],ut*1.5,ut*1.22,5),wt.segment([pt,g,ft],[k,g*.85,ft],ut,.08,5)};switch(Z){case 0:for(let g of[-14,-5,5,14])b(g,7,3,7);for(let g of[-1,1])at.segment([-48,g*16,9],[-18,g*18,9],7,5,4),wt.segment([-44,g*18,13],[-23,g*20,13],2,2,4);J=6;break;case 1:for(let g of[-1,1]){at.tube([[-41,g*17,2],[-8,g*27,1],[9,g*22,2],[16,g*13,1]],5.8),wt.tube([[-36,g*22,6],[-8,g*31,5],[11,g*24,5],[18,g*16,5]],1.4),wt.segment([16,g*15,1],[18,g*5,1],5,0);for(let k=0;k<3;k++)wt.segment([-8+k*7,g*22,2],[-5+k*7,g*13,2],2.7,.1)}J=16;break;case 2:for(let g of[-1,1])at.segment([-43,13*g,12],[17,10*g,6],7,4,6),wt.tube([[-43,13*g,19],[15,11*g,10],[25,8*g,3]],1.9,4),wt.tube([[1,g*9,13],[13,g*4,12],[8,-g*4,8],[23,-g*7,4]],1.35,7,5);J=22;break;case 3:at.segment([5,-30,4],[5,30,4],11,12,4),wt.segment([15,-30,4],[15,30,4],2,2,4);for(let g=-2;g<=2;g++)b(g*12,18,4,8);J=17;break;case 4:for(let g of[-14,-7,0,7,14])b(g,27-es(g)*.48,1.8);for(let g of[-9,9])wt.oval(-29,g,13,11,4.5,4);J=25;break;case 5:at.oval(-16,0,1,25,24,17,0,8);for(let g=0;g<7;g++){let k=g*7-20;wt.tube([[-82,k*.8,13],[-48,k+4,16],[-26,k-3,17],[-12,k,17],[5,k*.7,6]],1.8,11,5)}J=7;break;case 6:for(let g=-3;g<=3;g++)b(7*g,31-es(g)*5,4,2+zs(g)*8);J=30;break;case 7:for(let g=-1;g<=1;g++)at.segment([-27,g*10,3],[13,g*18,1],8,5,3),wt.segment([13,g*18,1],[30,g*15,1],4,0,3);J=26;break;case 8:for(let g=-1;g<=1;g++){let k=g*12;at.tube([[-24,k,14],[6,k,17],[15,k,12]],4),wt.segment([12,k,14],[25,k-3,-4],4.5,0,5)}J=23;break;case 9:at.segment([-22,0,0],[7,0,0],31,27,8),wt.segment([7,0,0],[10,0,0],26,25,8),at.segment([10,0,0],[13,0,0],23,20,8);for(let g of[-17,17])wt.segment([-19,g,21],[4,g,18],1.9,1.9,5);J=12;break;case 10:for(let g=0;g<6;g++){let k=g*7-18;at.segment([-24,k,9],[7,k,9],4,1.8),wt.tube([[-88,k,24],[-20,k,14],[1,k*1.4,8],[24,-k*.64,2]],.94,12,5)}J=22;break;case 11:for(let g=-2;g<=2;g++){let k=g*10,ut=[[-76,k*.5,7],[-39,k*1.36,9],[-9,k*1.32,14],[17,k*.73,6],[23,k*.9,2]];at.tube(ut,4.8),wt.tube(ut.map(([ft,pt,Lt])=>[ft,pt,Lt+4.4]),1.2)}J=24}at.done(),wt.done(),dt.push({shape:et,reach:J})}let G=Wn(n),w=xe(G,l),W=xe(G,c);for(let Z=0;Z<5;Z++){let et=cl*Z/5+.46,at=[];for(let wt=0;wt<7;wt++){let J=3*wt,b=(zs(Z*28+wt)-.5)*J*.39;at.push([Ni(et)*J-_n(et)*b,_n(et)*J+Ni(et)*b,-J*.13])}w.tube(at,.97,9,5),W.tube(at.map(([wt,J,b])=>[wt,J,b+.77]),.43,9,5)}w.done(),W.done();let q=[],ct=new Mo(1),bt=new Us(1),Rt=new ri({color:13306160});for(let Z=0;Z<39;Z++){let et=Z%4===0,at=new te(et||Z%3===0?bt:ct,et?Rt:Z%3===0?c:o);n.add(at);let wt=cl*zs(Z),J=31+85*zs(Z+30);q.push({o:at,i:Z,drop:et,dir:Jt(Ni(wt)*J,_n(wt)*J,11+55*zs(Z+17)),scale:.38+zs(Z+160)*2})}let Mt=Wn(e),ht=new te(new Ri(1,.007,4,64),new ri({color:16777215,transparent:!0,opacity:.5,blending:ei,depthWrite:!1}));Mt.add(ht);function D(Z,et,at=!1,wt=!0){let{hero:J,rival:b,sign:g}=et,k=pr(et.position),ut=!!et.fatal,[ft,pt,Lt,Tt,At,Ht,Q]=K1[J],$=ft==="skull",xt=ft==="jaw",K=ft==="neck",tt=ft==="spine",gt=!at,vt=pr((k-.38)/.62),It=gt?Math.exp(-vt*8)*_n(21*vt):0,Y=Je(.49,.54,k)*(1-Je(.54,.77,k)),St=Je(.38,.435,k)*(1-Je(.435,.59,k)),A=Je(.38,.46,k)*(gt?ut?1.26:1:.62),O=A*(1-.38*Je(.65,.95,k))+.3*It,lt=s.tint.value.setHex(ou[J]);ut&&lt.lerp(new Vt(16728105),.43),u.uniforms.tint.value.setHex(ou[b]);let yt=s.center.value.set(pt,Lt,Tt);s.pulse.value=(gt?1:.4)*(St*2.7+Y*.86),s.sweep.value=at?310:191-302*k,s.power.value=.7-.36*St,s.phase.value=at?0:k;let Dt=s.aspect.value=Z.domElement.width/dr(1,Z.domElement.height);e.scale.x=g,n.position.set(O*4,1.5*It,-O*5),n.rotation.set(-.043*O,.05*O,-.035*O),f.position.set(($?17:K?13:7)*O+3*It,137+(xt?11:2)*O,-5*O),f.rotation.set((xt?-.36:-.1)*O,($?.48:.14)*O,-.045-(K?.32:$?.26:.03)*O),p.position.y=-8-(xt?4.8:1.75)*O,p.rotation.x=(xt?.39:.18)*O,j.rotation.z=-f.position.x*.021,j.scale.y=1+.016*(f.position.y-137),S.visible=[1,5,6,9,11].includes(b);for(let{m:Yt,y:ie,z:fe}of P){let ae=Je(62,107,ie),Ee=dr(0,1-es(ie-Lt)/31),un=It*_n(vt*12-ie*.084)*2.1,nn=tt||K?Ee*Ee*O:0;Yt.position.set(ae*f.position.x+un+nn*14,ie+ae*(f.position.y-137),fe-9*nn),Yt.rotation.z=ae*f.rotation.z+nn*.61}for(let{arm:Yt,s:ie}of st){let fe=pt*ie>0&&(ft==="shoulder"||ft==="clavicle")?1:0;Yt.position.set(80*ie+O*fe*8,48-O*fe*12,-3-O*fe*19),Yt.rotation.z=O*fe*ie*.21,Yt.rotation.x=O*(.12+.32*fe)}for(let{s:Yt,i:ie,mesh:fe}of _){let ae=pt*Yt>0&&(ft==="clavicle"||ft==="shoulder")?A+.31*It:0;fe.rotation.z=Yt*ae*(ie?.33:.1),fe.rotation.y=Yt*ae*(ie?-.34:.16)}for(let{mesh:Yt,mid:ie,pivot:fe,s:ae,k:Ee,j:un}of H){let rt=(ft==="sternum"||ft==="rib"&&pt*ae>0?pr(1-es(Lt-ie.y)/(J===11?32:22)):0)*(A+.35*It);Yt.position.copy(fe),Yt.position.x+=ae*(Ee?-2.4:2.4)*rt,Yt.rotation.z=rt*ae*(un%2?1:-1)*(Ee?.4:.14),Yt.rotation.y=ae*rt*(Ee?.8:-.17),Yt.position.z-=rt*(Ee?9:2)}let Kt=ft==="sternum"?O:0;if(N.position.z=37-Kt*14,N.rotation.z=.24*Kt,G.visible=A>0,G.position.set(pt,Lt,Tt+6-7*O),$&&G.position.set(pt,Lt-137,Tt).applyQuaternion(f.quaternion).add(f.position),xt&&(G.position.set(-11,-17,27).applyQuaternion(p.quaternion).add(p.position),G.position.applyQuaternion(f.quaternion).add(f.position)),ft==="shoulder"&&(G.position.copy(st[0].arm.position),G.position.z+=11),ft==="clavicle"){let Yt=_[pt>0?2:0].mesh;G.position.set(pt,Lt,Tt).sub(Yt.position).applyQuaternion(Yt.quaternion).add(Yt.position),G.position.z+=3}if(K||tt){let Yt=P[K?3:18].m;G.position.copy(Yt.position),G.position.z+=6}G.rotation.z=At+.08*It,G.rotation.y=$?f.rotation.y-.8:At;let ee=ft==="clavicle"||ft==="shoulder"||K||tt?.47:xt?.56:$?.86:1;G.scale.setScalar(dr(.001,A*ee));let he=(ft==="sternum"||ft==="rib"?Jt(pt,Lt,Tt):G.position.clone()).applyQuaternion(n.quaternion).add(n.position);yt.copy(he),yt.x*=g;let Oe=Je(.125,.381,k),jt=Je(.423,.654,k);if(L.visible=k>.035&&jt<1,L.visible){let Yt=(at?76:190)*(1-Oe+jt),ie=.18*(1-Oe)+.43+.4*jt;L.rotation.set(.15*_n(J)-.41*jt,ie,Ht-.22*(1-Oe)+.19*jt,"ZYX");let fe=Jt(1,0,0).applyQuaternion(L.quaternion);L.position.copy(he).addScaledVector(fe,O*8-Yt),U.position.x=-dt[J].reach;for(let ae=0;ae<dt.length;ae++)dt[ae].shape.visible=ae===J,dt[ae].shape.position.x=U.position.x}Mt.position.copy(he),Mt.position.z+=6,ht.visible=gt&&vt>0&&vt<.52,ht.scale.setScalar(12+vt*195),ht.material.color.copy(lt),ht.material.opacity=(1-Je(0,.52,vt))*.68;for(let{o:Yt,i:ie,drop:fe,scale:ae,dir:Ee}of q){let un=pr((vt-ie%3*.035-(ie%2?.195:0))*1.18);if(Yt.visible=un>0&&un<1&&(!fe||wt)&&(gt||ie<8),!Yt.visible)continue;let nn=un*(gt?1:.3),C=ae*(1-Je(.58,1,un));Yt.position.copy(G.position).addScaledVector(Ee,nn),Yt.position.x+=nn*17,Yt.position.y-=nn*nn*56,Yt.scale.set(C*(fe?.43:1.55),C*(fe?2.1:1),C*.58),Yt.rotation.set(ie+nn*9,nn*6,ie*1.3+nn*5)}let le=gt?Je(.012,.34,k)*(1-.52*Je(.705,1,k)):1,Ue=(at?Q*1.28:416+(Q-416)*le-It*12-Y*7)*(ut?.95:1)/(2*Math.tan(cu/10))*dr(1,.81/Dt),$e=Jt(0,20,0).lerp(yt,.97*le);gt&&($e.x+=It*2.8*g);let Bn=g*(At*le+(gt?-.31+.61*k:0)),Ke=gt?.14-.21*k:.02;t.position.copy($e).addScaledVector(Jt(_n(Bn)*Ni(Ke),_n(Ke),Ni(Bn)*Ni(Ke)),Ue),t.aspect=Dt,t.far=Ue+1200,t.updateProjectionMatrix(),t.lookAt($e),t.rotateZ(g*(gt?At*.096+.057*It+.04*(k-.5):0)),Z.render(i,t)}function Et(){let Z=new Set;i.traverse(et=>{et.isMesh&&(Z.add(et.geometry),Z.add(et.material))}),Z.forEach(et=>et.dispose()),i.clear()}return{draw:D,dispose:Et}}var{sin:Tn,cos:Vs,min:eg,max:ui,PI:hn,abs:ng,floor:fl}=Math,On=i=>ui(0,eg(i,1)),Fi=(i,t,e)=>i+(t-i)*e,_e=(i,t,e)=>{let n=On((i-t)/(e-t));return n*n*(3-2*n)},Hs=(i,t,e,n,s)=>_e(i,t,e)*(1-_e(i,n,s)),hi=(i,t)=>{let e=Tn(77.587*i+5.312*t)*38148.53;return e-fl(e)},ig=["head part ash part rise ash glass void head crush rise sink".split(" "),"part rise slice crush void crush pike slice head crush slice ash".split(" "),"rise head part rise ash crush glass slice head crush rise void".split(" "),"crush pike ash sink head".split(" ")],sg=["uppercut special special punch uppercut special punch kick uppercut lowkick special special".split(" "),"lowkick uppercut punch special special kick uppercut punch special lowkick kick special".split(" "),"uppercut punch kick uppercut special kick punch special special lowkick kick punch".split(" ")],ul=[2,3,2,1,2,1,3,1,1,2,1,3],rg=[0,0,13,0,0,54,0,0,36,0,29,0],hu=[-26,-32,-36,-29,-28,-36,-31,-29,-26,-33,-34,-29],og=["#ffbf3b","#8feeff","#ff6705","#35e2bb","#ffec7a"],fu=["head","chest","armN","armF","foreN","foreF","handN","handF"],du=["hips","thighN","thighF","shinN","shinF","footN","footF","tail0","tail1","tail2"],Fo=[...fu,...du],Fn=new X,en=new X,ll=new ke,ag=new an;function pu(i,t){let{hero:e,kind:n,map:s=0}=i,r=On(i.t),o=On(r/.4),a=On((r-.4)/.6),c=n==="stage"?3:n==="brutal"?2:n==="b"?1:0,l=c===3?36+s:e*3+c,h=c===3,u=c===2,d=ig[c][h?s:e],f=h?"kick":sg[c][e],x=h?og[s]:t.tints?.[e]||"#ff6944",y=!c&&(e===7||e===10)||c===1&&e===1?19*_e(o,.4,1):0;return{id:e,t:r,q:o,u:a,mode:c,stamp:l,stage:h,rapid:u,effect:d,strike:f,tint:x,lift:y,focus:d==="head"||d==="rise"?120:d==="part"?68:d==="crush"?83:87}}function uu(i,t,e){let n=i.obj;n.visible=!0,n.position.set(t,0,0),n.scale.set(e,1,1),n.rotation.set(0,0,0);for(let s of Fo)i.b[s].visible=!0;i.b.weapon.visible=!1}function hl(i,t,e,n,s,r,o){ll.setFromEuler(ag.set(o,r,s,"ZYX"));for(let a of t){let c=i[a];c.position.sub(e).applyQuaternion(ll).add(n),c.quaternion.premultiply(ll)}}function cg(i,t,e,n){let s=_e(t,0,.68),r=4*s*(1-s),o=_e(t,.01,.51),a=n==="pike",c=n==="slice";if(Fn.copy(i.hips.position),en.copy(Fn),en.x+=20*o,en.y=Fi(Fn.y,16,o)+15*Tn(hn*o)*e,hl(i,du,Fn,en,1.49*o,-.12*o,.22*o),Fn.copy(i.chest.position),en.copy(Fn),en.x+=Fi(0,a?4:-15,s),en.y=Fi(Fn.y,22,s)+(a?78:c?24:46)*r*e,en.z+=22*r*e,hl(i,fu,Fn,en,(a?-1.49:1.55)*s,s*.17,r*.65*e),c){let l=i.head;l.position.x-=s*12,l.position.z+=s*17,l.position.y+=r*51*e,l.rotateZ(5.3*s*e);for(let h of["N","F"]){let u=h==="N"?1:-1;Fn.copy(i["arm"+h].position),en.copy(Fn),en.x+=u*23*s,en.y=Fi(en.y,13,s)+26*r*e,en.z+=u*18*s,hl(i,["arm"+h,"fore"+h,"hand"+h],Fn,en,.21*u*s,1.75*u*s,.6*s)}}}function lg(i,t,e,n,s){for(let r=0;r<Fo.length;r++){let o=i[Fo[r]],a=o.position.y,c=(n?.07:(144-a)*.0018)+hi(r,s)*.09,l=On((t-c)/(n?.63:.45)),h=4*l*(1-l);if(l===0)continue;if(l>=1){o.visible=!1;continue}let u=2*hn*hi(r+19,s);o.position.x+=Vs(u)*e*(44+50*hi(r+9,s))*l,o.position.z+=Tn(u)*e*55*l,o.position.y=n?Fi(a,5,l*l)+h*e*46:a+e*85*l,o.rotateX(e*l*(4+u)),o.rotateZ(4*e*l),o.scale.multiplyScalar(ui(.002,1-_e(l,0,n?1:.86)))}}function hg(i,t,e,n){let{effect:s,strike:r,u:o,rapid:a,t:c,id:l,q:h,lift:u,stamp:d,stage:f}=e,x=i.b,y=i.obj,m=n.reduced?.29:1;if(y.position.y=u*(1-_e(o,0,.22)),!o){if(a&&h<.63){let M=h/.63*ul[l],v=fl(M),S=M-v;t.hitKind=["punch","kick","lowkick","uppercut"][(v+l)%4],t.pose=S<.42?"dizzy":"hurt",t.t=On((S-.42)/.58),t.glint=.105*Hs(S,.41,.45,.46,.61)}else t.pose="dizzy";i.animate(t,0,!0);return}let p=Hs(o,0,.04,.05,.22);if(t.hitKind=r,t.glint=p*.16,t.cold=s==="glass"||s==="pike",t.hot=s==="ash",!n.blood||s==="crush"||s==="head"||s==="rise"){let M=n.blood&&s==="crush",v=_e(o,.05,M?.37:.69);if(t.pose="down",t.t=v,y.position.x-=23*v,i.animate(t,0,!0),!n.blood)return;if(M){x.head.visible=o<.085,x.chest.rotateY(.25*p);return}let S=s==="rise",E=S?-22:64,I=On(o/.72),P=Tn(hn*On((o-.72)/.18)),H=4*I*(1-I),st=x.head,_=f?-55*_e(o,0,.23)+35*_e(o,.23,.7):E*I,T=117+u;st.position.set(13-23*v-_,Fi(T,14,I)+((S?105:65)*H+10*P)*m-y.position.y,6+Tn(I*hn)*m*25),st.rotation.set(.46+m*I*4.33,.5-I*2.7,(S?-1:1)*m*I*5.31);return}if(t.pose="hurt",t.t=.31*_e(o,0,.13),i.animate(t,0,!0),s==="part"||s==="pike"||s==="slice")cg(x,o,m,s);else if(s==="void"||s==="sink"){let M=_e(o,.025,.79),v=1-_e(M,.69,1);if(y.visible=v>.01,s==="void"){let S=ui(.002,1-M);y.rotation.y=m*M*hn*2,y.scale.set(-S,S,S),y.position.y+=82*M,y.position.z-=M*71}else for(let S of Fo){let E=x[S],I=E.position.y,P=On((I-145*M+15)/21);P<.015&&(E.visible=!1),E.position.y=ui(0,I-145*M),E.position.x+=m*Tn(12*M)*9,E.scale.multiplyScalar(ui(.002,P))}}else lg(x,o,m,s==="glass",d)}function mu(i,t,e,n){let s=pu(t,e),{id:r,t:o,q:a,u:c,stamp:l,strike:h,rapid:u,stage:d,focus:f,lift:x,tint:y,effect:m}=s,[p,M]=i,v=t.x,S=v+48,E=e.reduced?0:1,I=_e(a,.04,.48),P=_e(a,.54,.97),H=_e(c,.1,.57),st=u?27:16,_=u&&r===7?_e(c,.06,.36):0,T=Fi(-48-st*I,hu[r],P)-H*(d?37:25);T=Fi(T,99,_);let j=u?rg[r]*Tn(hn*On((o-.127)/.35))*E:0,nt={pose:"idle",t:0,clock:o*3.1,hp:100,gap:48-T,reduced:e.reduced,blood:e.blood,tint:y,rim:y,glint:0};if(uu(p,v+T,1),uu(M,S,-1),p.obj.position.y=j,p.obj.position.z=Tn(_*hn)*21,p.obj.rotation.y=hn*_,u&&a<.63){let W=a/.63*ul[r],q=fl(W),ct=W-q;nt.pose=["punch","kick","lowkick","uppercut"][(q+r)%4],nt.t=ct,nt.repeated=1+q,nt.contact={reach:76,dy:nt.pose==="lowkick"?-29:nt.pose==="uppercut"?-115:-91},p.obj.position.x=v-48+Tn(ct*hn)*17*(1-q/ul[r])-st*_e(a,.3,.63)}else if(o<.23)nt.pose="walk",nt.stride=(T+48)/11,nt.walk=-1;else if(o<=.635){nt.t=o<=.4?.425*_e(o,.23,.4):.425+.575*_e(o,.42,.635),nt.pose=h,nt.technique=u||h==="special",nt.rage=u;let W=h==="lowkick"?25:f+x-j;nt.contact={reach:36-hu[r],dy:-W}}else nt.pose="victory",nt.t=_e(o,.635,.955);p.animate(nt,0,!0),hg(M,{...nt,t:0,technique:!1,rage:!1,contact:null,hp:1},s,e);let R=Hs(o,.05,.355,.49,.79),F=Hs(o,.39,.407,.453,.57),L=(m==="rise"||m==="pike"||m==="head")&&e.blood?Hs(c,0,.25,.44,.75)*E:0,U=_e(c,.39,.92),z=l%2===0?1:-1,B=E*(z*(.29-.32*_e(a,.17,.97))+.275*_e(c,.08,.91)),V=31+E*(17*Vs(a*hn)-21*R+32*H),it=v+E*(17*R+15*L-7*U)+_*34,dt=84+E*((f>100?20:5)*R+2*F+24*L),G=ui(137,214+E*(-(d?22:47)*R-13*F+34*L+11*U)),w=ui(215,48-T+119,_*80+178)+32*L;return{cx:it,cy:dt,field:ui(G,w/ui(.22,n)),yaw:B,el:V}}function gu(i,t,e){let n=pu(t,e),{t:s,u:r,q:o,tint:a,stamp:c,focus:l,lift:h,effect:u,rapid:d}=n,f=t.x+42,x=299-l-h,y=e.reduced?.18:1,m=u==="ash",p=u==="glass",M=Hs(s,.2,.4,.43,.65);if(i.save(),M){i.globalCompositeOperation="lighter";let v=i.createRadialGradient(f,x,0,f,x,64+22*M);v.addColorStop(0,"#ffeaba"),v.addColorStop(.21,a+"ae"),v.addColorStop(1,a+"00"),i.globalAlpha=M*y*(r?.42:.23),i.fillStyle=v,i.fillRect(f-90,x-90,180,180)}if(i.restore(),globalThis.Finales.draw(i,{hero:t.hero,rival:t.rival,kind:t.kind,arena:t.map,t:s,x:t.x,y:299,blood:e.blood,lite:e.lite,reduced:e.reduced,overlay:!0}),!e.reduced){if(i.save(),i.lineCap="round",i.globalCompositeOperation="lighter",s<.4&&!d){let v=_e(o,.08,.98);i.globalAlpha=Tn(o*hn)*.62;for(let S=0;S<(e.lite?11:27);S++){let E=hi(S,c),I=E*hn*2+.24*v,P=9+(120+35*hi(S+19,c))*(1-v),H=Vs(I),st=Tn(I);i.strokeStyle=S%4?a:"#fff7db",i.lineWidth=.42+E*.95,i.beginPath(),i.moveTo(f+P*H,x+P*st),i.lineTo(f+(P+13*E)*H,x+(P+13*E)*st),i.stroke()}}else if(r>0)for(let v=0;v<(e.lite?19:56);v++){let S=hi(v,c),E=On((r-S*.13)/(m||p?.84:.55));if(!E||E>=1)continue;let I=2*hn*hi(100+v,c),P=2*hn*hi(77+v,c),H=f+Vs(I)*(26+138*S)*E,st=(15+88*hi(44+v,c))*Tn(P),_=x+(m?-100*E:130*E*E)+st*E;_>299||(i.globalAlpha=.88*(1-E*E),p||m?(i.save(),i.translate(H,_),i.rotate(P+E*5),i.scale(.45+S,.5+ng(Vs(5*E+I))),i.fillStyle=v%4?a:"#ffefc9",i.beginPath(),i.moveTo(0,-8),i.lineTo(3,-1),i.lineTo(0,4),i.lineTo(-2,1),i.closePath(),i.fill(),i.strokeStyle="#ffeaff",i.lineWidth=.55,i.stroke(),i.restore()):(i.strokeStyle=v%4?a:"#ffefc9",i.lineWidth=.5+S*.87,i.beginPath(),i.moveTo(H,_),i.lineTo(H-9*S*Vs(I),_-(st+260*E)*.04),i.stroke()))}i.restore()}}var{sin:Mu,cos:ug,min:dl,max:Xn,abs:fg,round:pl,PI:Su}=Math,ns=i=>Math.max(0,Math.min(1,i)),dg=i=>(i=ns(i),i*i*(3-2*i)),xu=["#ff5337","#57caff","#ff7a36","#b962ff","#ff5835"];function pg(i,t,e,n){let{phase:s,winner:r,elapsed:o,finished:a}=t,c=i.action,l={id:i.id,clock:n.clock,hp:i.hp,gap:t.gap,stride:i.stride,vy:i.vy,glint:i.glint,walk:i.walk*i.sign,hitKind:i.hitKind,parry:i.parry>0,air:c?.air,repeated:i.repeated,cold:i.freeze>0,hot:i.burn>0,technique:!!c?.tech,rage:i.rage>0,tint:e[i.id],reduced:n.reduced,blood:n.blood},h=(u,d=0)=>Object.assign(l,{pose:u,t:ns(d)});return s==="intro"?h("intro",o/1.53):s==="ko"?o<.24&&c?h(c.kind,c.p):r===-1?h("idle"):r===i.slot?h("win",(o-.25)/1.23):a&&r===0&&!i.hp?h("dizzy"):h("down",(o-.13)/.96):s==="choice"?h(i.slot?"dizzy":"idle"):t.grab?h(t.grab.f===i?"grab":"held",1-t.grab.left/t.grab.span):i.thrown&&i.stun>0?h("thrown",1-i.stun/i.stunMax):c?.throw&&c.p>=.5?h("toss",2*c.p-1):i.stun>0?h("hurt",1-i.stun/i.stunMax):i.breaker?h("breaker",i.breaker.p):i.dash?h(i.dash.kind,i.dash.p):i.guard?h("block"):i.crouch?h("crouch"):i.warning?h(i.warning.kind==="throw"?"punch":i.warning.kind,.13*(1-i.warning.left/i.warning.span)):c?(l.contact=c.contact||globalThis.fighterContact(i,t.units[1-i.slot],c.kind),h(c.fatal?"fatal":c.kind,c.p)):h(i.y?"jump":i.walk?"walk":"idle")}function _u(){let i=new Ne,t=new Mn(2,2);for(let e=0;e<3;e++){let n=new be({transparent:!0,depthWrite:!1,uniforms:{alpha:{value:1}},vertexShader:"varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float alpha;varying vec2 v;void main(){gl_FragColor=vec4(.02,.009,.038,max(0.,1.-dot(v,v))*alpha);}"}),s=new te(t,n);s.rotation.x=-Su/2,i.add(s)}return i}function vu(i,t,e,n,s,r,o){let a=s/(2*Math.tan(15*Su/180));i.aspect=t,i.position.set(e+a*Mu(r),n+o,a*ug(r)),i.lookAt(e,n,0),i.updateProjectionMatrix(),i.updateMatrixWorld()}function yu(i,t,e,n,s=0){i.obj.scale.set(n,1,1),i.obj.rotation.set(0,0,0),i.obj.position.set(t,e,s),i.obj.visible=!0;for(let r of Object.values(i.b))r.visible=!0}function mg({game:i,stage:t,sky:e,plinth:n,cut:s,classic:r,model:o,bone:a,fx:c,backdrop:l}){let h,u=null,d=null,f="",x=[],y=-1,m=null,p=null,M=null,v=!1,S=new Rs,E=new ze(30,1,2,2700),I=new Ne,P=new rr("#ffefd9",2.4),H=new rr("#ff5337",2);I.add(new To("#ffece0","#806581",1.33),P,H),P.position.set(-.37,.83,.5),H.position.set(.66,.32,-1),S.add(I);let st=[_u(),_u()];S.add(...st);let _=c.getContext("2d"),T=1,j=1,nt=320,R=247,F=!0,N=!1,L="";function U(Mt=!1){let ht=h;h=document.createElement("canvas"),h.id="volume",h.setAttribute("aria-hidden","true");let D={alpha:!0,antialias:!0,stencil:!1,powerPreference:"high-performance"};if(!Mt)try{let Et=h.getContext("webgl2",D);Et&&(u=new ho({canvas:h,context:Et,...D}),u.setClearColor(0,0),u.debug.onShaderError=(Z,et,at,wt)=>{console.error("BR shader",Z.getProgramInfoLog(et),Z.getShaderInfoLog(at),Z.getShaderInfoLog(wt)),v=!0},h.addEventListener("webglcontextlost",Z=>{Z.preventDefault(),v=!0}))}catch{v=!0}(!u||Mt||v)&&((u||v)&&(h=document.createElement("canvas")),h.id="volume",h.setAttribute("aria-hidden","true"),d=ru(h),u=null,v=!1),ht&&ht.remove(),F=!0,L="",i.dataset.graphics=u?"webgl":"software"}U();let z=new X,B=(Mt,ht,D=0)=>z.set(Mt,ht,D).project(E);function V(Mt,ht,D){v&&(it(),U(!0)),(L!==ht||h.parentNode!==Mt)&&(Mt.insertBefore(h,Mt.firstChild),ht==="fight"&&Mt.append(h),L=ht,F=!0),ht==="fight"||ht==="gallery"?(c.parentNode!==Mt&&Mt.append(c),c.hidden=!1):c.hidden=!0;let Et=Mt.clientWidth||1,Z=Mt.clientHeight||1,at=ht==="fight"&&Et/Z<=1.2?pl(Z*.64):Z,wt=[Et,Z,D.lite,D.quality,ht,!!u].join("/");if(F||f!==wt){F=!1,f=wt,N=D.lite;let J=u?N?920:D.quality===2?1950:1520:N?800:1210,b=Math.min(J/Xn(Et,at),Xn(1,Math.min(2,globalThis.devicePixelRatio||1)));T=Xn(1,pl(Et*b)),j=Xn(1,pl(at*b)),u?u.setSize(T,j,!1):(h.width=T,h.height=j),(ht==="fight"||ht==="gallery")&&(c.width=T,c.height=j)}return o.hidden=ht==="model",a.hidden=ht==="scan"||ht==="gallery",r.hidden=ht!=="fight"||!!u,Et/at}function it(){m?.dispose(),m=null,y=-1}function dt(Mt,ht=!1){y===Mt&&!ht||(it(),y=Mt,H.color.set(xu[y]),S.fog=new uo(["#421b29","#234772","#462123","#341e42","#442332"][y],605,1230),u&&(m=su(S,Mt,N)))}function G(Mt,ht){for(;x.length>Mt.length;)x.pop().dispose();for(let D=0;D<Mt.length;D++){if(x[D]?.id===Mt[D]&&x[D].skin===ht[D])continue;x[D]?.dispose();let Et=x[D]=Qh(Mt[D],ht[D]);S.add(Et.obj)}}function w(Mt,ht){let D=st[Mt],Et=ht.obj.position.y,Z=ht.obj.position.x;D.visible=ht.obj.visible,D.children.forEach((et,at)=>{let wt=at?ht.b[at===1?"footN":"footF"]:null;et.position.set(Z+(wt?wt.position.x*ht.obj.scale.x:0),.7+.05*at,wt?wt.position.z:0),et.scale.set(at?21:76,at?11:35,1);let J=wt?wt.position.y-6:0;et.material.uniforms.alpha.value=(at?.88:.67)*ns(1-(J+Et)/(at?24:124))})}function W(){u?u.render(S,E):d(x,E)}function q(Mt,ht,D,Et,Z=0){let et=V(n,"model",Et);G([Mt],[ht]);let at=x[0];m&&(m.root.visible=!1),st.forEach(g=>g.visible=!1),yu(at,0,0,1);let wt=Et.reduced?0:.1*Mu(D*.9),J=D<1&&!Et.reduced;at.animate({pose:J?"intro":"idle",t:ns(D),clock:Et.clock,hp:100,gap:112,tint:Et.tints[Mt],rim:Et.tints[Mt],reduced:Et.reduced},.04,D<.05);let b=Math.max(Mt===1||Mt===4||Mt===11?180:169,117/et);vu(E,et,2,b*.455,b,.6+wt+Z,3),W()}function ct(Mt,ht){return!u||v?(v&&L==="scan"&&h.remove(),a.hidden=!1,!1):(V(s,"scan",ht),p??=lu(),p.draw(u,Mt,ht.reduced,ht.blood),!0)}function bt(Mt,ht,D,Et,Z,et=null){let at=!!et?.gallery,wt=at?s:t,J=V(wt,at?"gallery":"fight",Et),b=Mt!==M;b&&(M=Mt,nt=320,R=245),dt(D,b),m&&(m.root.visible=!0);let[g,k]=Mt.units,ut=(g.x+k.x)*.5;G([g.id,k.id],[Et.skins[g.id],g.id===k.id?1-Et.skins[g.id]:Et.skins[k.id]]);let ft=J<1.17,pt=Et.clock,Lt=Mt.elapsed,Tt=Mt.phase==="intro"&&!Mt.training&&!Et.reduced?1-dg((Lt-.24)/1.24):0,At=Mt.round%2?1:-1,Ht=Mt.phase==="ko"||Mt.phase==="choice",Q=fg(g.x-k.x),$=Xn(g.y,k.y),xt=Math.max(225+Xn(0,Q-110)*.15+$*.68,(Q+Xn(136,Q*.23))/J),K=ut-(!ft&&Q<240?dl(21,(240-Q)*.14):0);(b||Mt.phase==="intro")&&(R=xt,nt=K);let[tt,gt,vt]=Z;R+=(xt-R)*dl(1,ht*(R<xt?13:6.5)),nt+=(K-nt)*dl(1,ht*11);let It=Xn(R,(Q+100)/J),Y=nt-tt-Tt*At*Q*.44,St=It*.338+gt+Tt*34,A=It*(1-vt-(Ht?.075:0)),O=At*Tt*.58,lt=40-Tt*54;if(A+=(Xn(149,122/J)-A)*Tt,et)({cx:Y,cy:St,field:A,yaw:O,el:lt}=mu(x,et,Et,J));else for(let jt=0;jt<2;jt++){let le=x[jt],ne=Mt.units[jt];yu(le,ne.x,ne.y,ne.sign);let Ue=pg(ne,Mt,Et.tints,Et);Ue.rim=xu[D],le.animate(Ue,ht,b||Mt.phase==="intro"&&Lt<.1)}vu(E,J,Y,St,Xn(132,A),O,lt);let yt=B(Y,0),Dt=(yt.x+1)*T*.5,Kt=(1-yt.y)*j*.5,ee=j/A,qt=Dt-Y*ee,he=Kt-299*ee,Oe=at?l:e;if(Oe.style.transform="translate("+((320-Y)*.021-O*12)+"%,"+(Kt/j-.83)*24+"%) scale("+(1.13+Tt*.12+vt)+")",u)x.forEach((jt,le)=>w(le,jt)),m.update(Et.reduced?0:pt,Et.reduced?0:ht,N);else if(!at){(r.width!==T||r.height!==j)&&(r.width=T,r.height=j);let jt=r.getContext("2d");jt.resetTransform(),jt.clearRect(0,0,T,j),jt.setTransform(ee,0,0,ee,qt,he),globalThis.Arena.draw(jt,ht,pt,N,Et.reduced,[4,11,15,14,4][D]);for(let le of x){let ne=le.obj.position.x,Ue=le.obj.position.y;jt.save(),jt.translate(ne,299),jt.scale(1,.17);let $e=jt.createRadialGradient(0,0,2,0,0,74);$e.addColorStop(0,"rgba(8,3,14,.91)"),$e.addColorStop(1,"rgba(8,3,14,0)"),jt.fillStyle=$e,jt.globalAlpha=ns(1-Ue/142),jt.fillRect(-75,-75,150,150),jt.restore()}}if(W(),_.resetTransform(),_.clearRect(0,0,T,j),_.setTransform(ee,0,0,ee,qt,he),et)gu(_,et,Et);else if(!Et.reduced)for(let jt of x){let le=Mt.units[x.indexOf(jt)],ne=le.action;if(!(!ne&&!le.rage&&!le.freeze&&!le.burn)&&ne&&ne.p>.21&&ne.p<.57&&!ne.throw&&ne.contact!==!1){let Ue=ne.kind,$e=ns((ne.p-.21)/.2),Bn=ns((.57-ne.p)/.14),Ke=ne.contact||globalThis.fighterContact(le,Mt.units[1-le.slot],Ue),Yt=Et.tints[le.id],ie=le.x+le.sign*(17+(Ke.reach-17)*$e),fe=299-le.y+Ke.dy;_.save(),_.translate(ie,fe),_.scale(le.sign,1),_.globalCompositeOperation="lighter";let ae=_.createRadialGradient(0,0,1,0,0,ne.tech?31:17);ae.addColorStop(0,Yt+"cf"),ae.addColorStop(1,Yt+"00"),_.globalAlpha=Bn*$e*(ne.tech?.95:.33),_.fillStyle=ae,_.fillRect(-32,-32,64,64),_.globalAlpha*=.73;for(let Ee=0;Ee<3;Ee++){_.strokeStyle=Ee?"#ffcd97":Yt,_.lineWidth=1.6-Ee*.55;let un=Ue==="uppercut"?49:Ue==="kick"?24:Ue==="lowkick"?-17:7;_.beginPath(),_.moveTo(0,Ee*3),_.quadraticCurveTo(-31,-7+un*.48+2*Ee,-45-Ee*6,un+Ee*5),_.stroke()}_.restore()}}return{ink:_,x0:qt,y0:he,scale:ee,w:T,h:j,warning:(B(k.x,k.y+128).x+1)*.5}}function Rt(){h.remove(),c.remove(),o.hidden=!1,r.hidden=!1,a.hidden=!1,L="",F=!0}return{get accelerated(){return!!u},preview:q,fight:bt,xray:ct,hide:Rt,hit(Mt,ht,D){return m?m.hit(Mt,299-ht,D):globalThis.Arena.hit(Mt,ht,D)}}}globalThis.Forge={createGraphics:mg};})();
