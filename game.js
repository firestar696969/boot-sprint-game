(()=>{var xx=0,$p=1,yx=2;var vo=1,_x=2,La=3,Wr=0,Hn=1,$e=2,sr=0,$r=1,Gn=2,Xp=3,qp=4,vx=5;var Mo=100,Mx=101,bx=102,Sx=103,wx=104,Ex=200,Tx=201,Ax=202,Rx=203,Yp=204,Zp=205,Cx=206,Ix=207,Px=208,Lx=209,Dx=210,Nx=211,Ux=212,Fx=213,Ox=214,au=0,lu=1,cu=2,xa=3,hu=4,uu=5,fu=6,du=7,uc=0,Bx=1,kx=2,Hs=0,fc=1,dc=2,pc=3,bo=4,mc=5,gc=6,xc=7;var Jp=300,rr=301,Xr=302,yc=303,_c=304,Nr=1e3,Us=1001,pu=1002,_n=1003,Hu=1004;var Kp=1005;var wi=1006,zx=1007;var So=1008;var Bi=1009,jp=1010,Qp=1011,Da=1012,Gu=1013,ys=1014,Ai=1015,Vn=1016,Vu=1017,Wu=1018,wo=1020,tm=35902,em=35899,nm=1021,im=1022,_s=1023,Os=1026,Gs=1027,$u=1028,Xu=1029,qr=1030,qu=1031;var Yu=1033,vc=33776,Mc=33777,bc=33778,Sc=33779,Zu=35840,Ju=35841,Ku=35842,ju=35843,Qu=36196,tf=37492,ef=37496,nf=37488,sf=37489,wc=37490,rf=37491,of=37808,af=37809,lf=37810,cf=37811,hf=37812,uf=37813,ff=37814,df=37815,pf=37816,mf=37817,gf=37818,xf=37819,yf=37820,_f=37821,vf=36492,Mf=36494,bf=36495,Sf=36283,wf=36284,Ec=36285,Ef=36286;var Dl=2300,mu=2301,ru=2302,Lp=2303,Dp=2400,Np=2401,Up=2402;var Hx=3200;var Na=0,Gx=1,or="",Ln="srgb",Nl="srgb-linear",Ul="linear",qe="srgb";var ou=7680;var Vx=519,Wx=512,$x=513,Xx=514,sm=515,qx=516,Yx=517,rm=518,om=519,am=35044;var lm="300 es",ns=2e3,ya=2001;function sM(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var rM={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(rM.Float16Array=Float16Array);function oM(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Zx(){let n=Fl("canvas");return n.style.display="block",n}var Ag={},_a=null;function Ol(...n){let t="THREE."+n.shift();_a?_a("log",t,...n):console.log(t,...n)}function Jx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function he(...n){n=Jx(n);let t="THREE."+n.shift();if(_a)_a("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=Jx(n);let t="THREE."+n.shift();if(_a)_a("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function is(...n){let t=n.join(" ");t in Ag||(Ag[t]=!0,he(...n))}function Kx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var jx={[au]:au,[cu]:fu,[hu]:hu,[xa]:uu,[lu]:lu,[fu]:cu,[du]:du,[uu]:xa},Bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rg=1234567,Cl=Math.PI/180,ho=180/Math.PI;function ar(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fi[n&255]+fi[n>>8&255]+fi[n>>16&255]+fi[n>>24&255]+"-"+fi[t&255]+fi[t>>8&255]+"-"+fi[t>>16&15|64]+fi[t>>24&255]+"-"+fi[e&63|128]+fi[e>>8&255]+"-"+fi[e>>16&255]+fi[e>>24&255]+fi[i&255]+fi[i>>8&255]+fi[i>>16&255]+fi[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function cm(n,t){return(n%t+t)%t}function aM(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function lM(n,t,e){return n!==t?(e-n)/(t-n):0}function Il(n,t,e){return(1-e)*n+e*t}function cM(n,t,e,i){return Il(n,t,1-Math.exp(-e*i))}function hM(n,t=1){return t-Math.abs(cm(n,t*2)-t)}function uM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function fM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function dM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function pM(n,t){return n+Math.random()*(t-n)}function mM(n){return n*(.5-Math.random())}function gM(n){n!==void 0&&(Rg=n);let t=Rg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function xM(n){return n*Cl}function yM(n){return n*ho}function _M(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function vM(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Tc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function MM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*u,a*h,a*c);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Tf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function um(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Tf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ua={DEG2RAD:Cl,RAD2DEG:ho,generateUUID:ar,clamp:Ee,euclideanModulo:cm,mapLinear:aM,inverseLerp:lM,lerp:Il,damp:cM,pingpong:hM,smoothstep:uM,smootherstep:fM,randInt:dM,randFloat:pM,randFloatSpread:mM,seededRandom:gM,degToRad:xM,radToDeg:yM,isPowerOfTwo:_M,ceilPowerOfTwo:vM,floorPowerOfTwo:Tc,setQuaternionFromProperEuler:MM,normalize:um,denormalize:hm},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],p=r[o+0],u=r[o+1],f=r[o+2],y=r[o+3];if(d!==y||l!==p||c!==u||h!==f){let g=l*p+c*u+h*f+d*y;g<0&&(p=-p,u=-u,f=-f,y=-y,g=-g);let x=1-a;if(g<.9995){let _=Math.acos(g),S=Math.sin(_);x=Math.sin(x*_)/S,a=Math.sin(a*_)/S,l=l*x+p*a,c=c*x+u*a,h=h*x+f*a,d=d*x+y*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+f*a,d=d*x+y*a;let _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],p=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+h*d+l*u-c*p,t[e+1]=l*f+h*p+c*d-a*u,t[e+2]=c*f+h*u+a*p-l*d,t[e+3]=h*f-a*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),p=l(i/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"YZX":this._x=p*h*d+c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d-p*u*f;break;case"XZY":this._x=p*h*d-c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d+p*u*f;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=i+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Cg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Cg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return rp.copy(this).projectOnVector(t),this.sub(rp)}reflect(t){return this.sub(rp.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rp=new X,Cg=new Ni,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],u=i[5],f=i[8],y=s[0],g=s[3],x=s[6],_=s[1],S=s[4],v=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*y+a*_+l*E,r[3]=o*g+a*S+l*M,r[6]=o*x+a*v+l*m,r[1]=c*y+h*_+d*E,r[4]=c*g+h*S+d*M,r[7]=c*x+h*v+d*m,r[2]=p*y+u*_+f*E,r[5]=p*g+u*S+f*M,r[8]=p*x+u*v+f*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,u=c*r-o*l,f=e*d+i*p+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return is("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(op.makeScale(t,e)),this}rotate(t){return is("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(op.makeRotation(-t)),this}translate(t,e){return is("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(op.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},op=new _e,Ig=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Pg=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bM(){let n={enabled:!0,workingColorSpace:Nl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qe&&(s.r=tr(s.r),s.g=tr(s.g),s.b=tr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qe&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===or?Ul:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Nl]:{primaries:t,whitePoint:i,transfer:Ul,toXYZ:Ig,fromXYZ:Pg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:i,transfer:qe,toXYZ:Ig,fromXYZ:Pg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),n}var Ne=bM();function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var jo,gu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{jo===void 0&&(jo=Fl("canvas")),jo.width=t.width,jo.height=t.height;let s=jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=jo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Fl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=tr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(tr(e[i]/255)*255):e[i]=tr(e[i]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},SM=0,va=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:SM++}),this.uuid=ar(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ap(s[o].image)):r.push(ap(s[o]))}else r=ap(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ap(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var wM=0,lp=new X,Ei=class n extends Bs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Us,s=Us,r=wi,o=So,a=_s,l=Bi,c=n.DEFAULT_ANISOTROPY,h=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=ar(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lp).x}get height(){return this.source.getSize(lp).y}get depth(){return this.source.getSize(lp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case Us:t.x=t.x<0?0:1;break;case pu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case Us:t.y=t.y<0?0:1;break;case pu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ei.DEFAULT_IMAGE=null;Ei.DEFAULT_MAPPING=Jp;Ei.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],f=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(f+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,E=(x+1)/2,M=(h+p)/4,m=(d+y)/4,b=(f+g)/4;return S>v&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=m/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=b/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-f)*(g-f)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-f)/_,this.y=(d-y)/_,this.z=(p-h)/_,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xu=class extends Bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ei({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new va(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends xu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Bl=class extends Ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yu=class extends Ei{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var We=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,g)}set(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=p,x[3]=u,x[7]=f,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Qo.setFromMatrixColumn(t,0).length(),r=1/Qo.setFromMatrixColumn(t,1).length(),o=1/Qo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*d,f=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+f*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=f+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,f=c*h,y=c*d;e[0]=p+y*a,e[4]=f*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-f,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,f=c*h,y=c*d;e[0]=p-y*a,e[4]=-o*d,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*d,f=a*h,y=a*d;e[0]=l*h,e[4]=f*c-u,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=u*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=y-p*d,e[8]=f*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+f,e[10]=p-y*d}else if(t.order==="XZY"){let p=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+y,e[5]=o*h,e[9]=u*d-f,e[2]=f*d-u,e[6]=a*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(EM,t,TM)}lookAt(t,e,i){let s=this.elements;return Vi.subVectors(t,e),Vi.lengthSq()===0&&(Vi.z=1),Vi.normalize(),Ir.crossVectors(i,Vi),Ir.lengthSq()===0&&(Math.abs(i.z)===1?Vi.x+=1e-4:Vi.z+=1e-4,Vi.normalize(),Ir.crossVectors(i,Vi)),Ir.normalize(),wh.crossVectors(Vi,Ir),s[0]=Ir.x,s[4]=wh.x,s[8]=Vi.x,s[1]=Ir.y,s[5]=wh.y,s[9]=Vi.y,s[2]=Ir.z,s[6]=wh.z,s[10]=Vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],u=i[13],f=i[2],y=i[6],g=i[10],x=i[14],_=i[3],S=i[7],v=i[11],E=i[15],M=s[0],m=s[4],b=s[8],L=s[12],A=s[1],N=s[5],B=s[9],k=s[13],V=s[2],J=s[6],nt=s[10],z=s[14],W=s[3],R=s[7],F=s[11],D=s[15];return r[0]=o*M+a*A+l*V+c*W,r[4]=o*m+a*N+l*J+c*R,r[8]=o*b+a*B+l*nt+c*F,r[12]=o*L+a*k+l*z+c*D,r[1]=h*M+d*A+p*V+u*W,r[5]=h*m+d*N+p*J+u*R,r[9]=h*b+d*B+p*nt+u*F,r[13]=h*L+d*k+p*z+u*D,r[2]=f*M+y*A+g*V+x*W,r[6]=f*m+y*N+g*J+x*R,r[10]=f*b+y*B+g*nt+x*F,r[14]=f*L+y*k+g*z+x*D,r[3]=_*M+S*A+v*V+E*W,r[7]=_*m+S*N+v*J+E*R,r[11]=_*b+S*B+v*nt+E*F,r[15]=_*L+S*k+v*z+E*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],f=t[3],y=t[7],g=t[11],x=t[15],_=l*u-c*p,S=a*u-c*d,v=a*p-l*d,E=o*u-c*h,M=o*p-l*h,m=o*d-a*h;return e*(y*_-g*S+x*v)-i*(f*_-g*E+x*M)+s*(f*S-y*E+x*m)-r*(f*v-y*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],f=t[12],y=t[13],g=t[14],x=t[15],_=e*a-i*o,S=e*l-s*o,v=e*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,b=h*y-d*f,L=h*g-p*f,A=h*x-u*f,N=d*g-p*y,B=d*x-u*y,k=p*x-u*g,V=_*k-S*B+v*N+E*A-M*L+m*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(a*k-l*B+c*N)*J,t[1]=(s*B-i*k-r*N)*J,t[2]=(y*m-g*M+x*E)*J,t[3]=(p*M-d*m-u*E)*J,t[4]=(l*A-o*k-c*L)*J,t[5]=(e*k-s*A+r*L)*J,t[6]=(g*v-f*m-x*S)*J,t[7]=(h*m-p*v+u*S)*J,t[8]=(o*B-a*A+c*b)*J,t[9]=(i*A-e*B-r*b)*J,t[10]=(f*M-y*v+x*_)*J,t[11]=(d*v-h*M-u*_)*J,t[12]=(a*L-o*N-l*b)*J,t[13]=(e*N-i*L+s*b)*J,t[14]=(y*S-f*E-g*_)*J,t[15]=(h*E-d*S+p*_)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,u=r*h,f=r*d,y=o*h,g=o*d,x=a*d,_=l*c,S=l*h,v=l*d,E=i.x,M=i.y,m=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+v)*E,s[2]=(f-S)*E,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(p+x))*M,s[6]=(g+_)*M,s[7]=0,s[8]=(f+S)*m,s[9]=(g-_)*m,s[10]=(1-(p+y))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Qo.set(s[0],s[1],s[2]).length(),a=Qo.set(s[4],s[5],s[6]).length(),l=Qo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),fs.copy(this);let c=1/o,h=1/a,d=1/l;return fs.elements[0]*=c,fs.elements[1]*=c,fs.elements[2]*=c,fs.elements[4]*=h,fs.elements[5]*=h,fs.elements[6]*=h,fs.elements[8]*=d,fs.elements[9]*=d,fs.elements[10]*=d,e.setFromRotationMatrix(fs),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ns,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===ns)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ya)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ns,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===ns)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===ya)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Qo=new X,fs=new We,EM=new X(0,0,0),TM=new X(1,1,1),Ir=new X,wh=new X,Vi=new X,Lg=new We,Dg=new Ni,$i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dg.setFromEuler(this),this.setFromQuaternion(Dg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var kl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},AM=0,Ng=new X,ta=new Ni,Zs=new We,Eh=new X,yl=new X,RM=new X,CM=new Ni,Ug=new X(1,0,0),Fg=new X(0,1,0),Og=new X(0,0,1),Bg={type:"added"},IM={type:"removed"},ea={type:"childadded",child:null},cp={type:"childremoved",child:null},hp=!0,up=!0,Ke=class n extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new $i,i=new Ni,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new _e}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=hp,this.matrixWorldAutoUpdate=up,this.matrixWorldNeedsUpdate=!1,this.layers=new kl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.multiply(ta),this}rotateOnWorldAxis(t,e){return ta.setFromAxisAngle(t,e),this.quaternion.premultiply(ta),this}rotateX(t){return this.rotateOnAxis(Ug,t)}rotateY(t){return this.rotateOnAxis(Fg,t)}rotateZ(t){return this.rotateOnAxis(Og,t)}translateOnAxis(t,e){return Ng.copy(t).applyQuaternion(this.quaternion),this.position.add(Ng.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ug,t)}translateY(t){return this.translateOnAxis(Fg,t)}translateZ(t){return this.translateOnAxis(Og,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Eh.copy(t):Eh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),yl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zs.lookAt(yl,Eh,this.up):Zs.lookAt(Eh,yl,this.up),this.quaternion.setFromRotationMatrix(Zs),s&&(Zs.extractRotation(s.matrixWorld),ta.setFromRotationMatrix(Zs),this.quaternion.premultiply(ta.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bg),ea.child=t,this.dispatchEvent(ea),ea.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(IM),cp.child=t,this.dispatchEvent(cp),cp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bg),ea.child=t,this.dispatchEvent(ea),ea.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,t,RM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yl,CM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),hp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),up}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){is('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),up=t}};Ke.DEFAULT_UP=new X(0,1,0);var Be=class extends Ke{constructor(){super(),this.isGroup=!0,this.type="Group"}},PM={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;c.inputState.pinching&&p>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(PM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Qx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ro={h:0,s:0,l:0};function fp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ne.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ne.workingColorSpace){if(t=cm(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=fp(o,r,t+1/3),this.g=fp(o,r,t),this.b=fp(o,r,t-1/3)}return Ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function i(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let i=Qx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Ne.workingToColorSpace(di.copy(this),t),Math.round(Ee(di.r*255,0,255))*65536+Math.round(Ee(di.g*255,0,255))*256+Math.round(Ee(di.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(di.copy(this),e);let i=di.r,s=di.g,r=di.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(di.copy(this),e),t.r=di.r,t.g=di.g,t.b=di.b,t}getStyle(t=Ln){Ne.workingToColorSpace(di.copy(this),t);let e=di.r,i=di.g,s=di.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ro),ds.s===0&&(ds.h=ro.h),ro.s===0&&(ro.h=ds.h);let i=Il(ds.h,ro.h,e),s=Il(ds.s,ro.s,e),r=Il(ds.l,ro.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},di=new wt;wt.NAMES=Qx;var uo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fo=class extends Ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ps=new X,Js=new X,dp=new X,Ks=new X,na=new X,ia=new X,kg=new X,pp=new X,mp=new X,gp=new X,xp=new an,yp=new an,_p=new an,ba=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ps.subVectors(t,e),s.cross(ps);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ps.subVectors(s,e),Js.subVectors(i,e),dp.subVectors(t,e);let o=ps.dot(ps),a=ps.dot(Js),l=ps.dot(dp),c=Js.dot(Js),h=Js.dot(dp),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ks)===null?!1:Ks.x>=0&&Ks.y>=0&&Ks.x+Ks.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ks.x),l.addScaledVector(o,Ks.y),l.addScaledVector(a,Ks.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return xp.setScalar(0),yp.setScalar(0),_p.setScalar(0),xp.fromBufferAttribute(t,e),yp.fromBufferAttribute(t,i),_p.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(xp,r.x),o.addScaledVector(yp,r.y),o.addScaledVector(_p,r.z),o}static isFrontFacing(t,e,i,s){return ps.subVectors(i,e),Js.subVectors(t,e),ps.cross(Js).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ps.subVectors(this.c,this.b),Js.subVectors(this.a,this.b),ps.cross(Js).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;na.subVectors(s,i),ia.subVectors(r,i),pp.subVectors(t,i);let l=na.dot(pp),c=ia.dot(pp);if(l<=0&&c<=0)return e.copy(i);mp.subVectors(t,s);let h=na.dot(mp),d=ia.dot(mp);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(na,o);gp.subVectors(t,r);let u=na.dot(gp),f=ia.dot(gp);if(f>=0&&u<=f)return e.copy(r);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(ia,a);let g=h*f-u*d;if(g<=0&&d-h>=0&&u-f>=0)return kg.subVectors(r,s),a=(d-h)/(d-h+(u-f)),e.copy(s).addScaledVector(kg,a);let x=1/(g+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(na,o).addScaledVector(ia,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ks=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ms.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ms.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ms.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ms):ms.fromBufferAttribute(r,o),ms.applyMatrix4(t.matrixWorld),this.expandByPoint(ms);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Th.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Th.copy(i.boundingBox)),Th.applyMatrix4(t.matrixWorld),this.union(Th)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ms),ms.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(_l),Ah.subVectors(this.max,_l),sa.subVectors(t.a,_l),ra.subVectors(t.b,_l),oa.subVectors(t.c,_l),!vp(LM,sa,ra,oa,Ah)))return!1;Pr.subVectors(ra,sa),Lr.subVectors(oa,ra),oo.subVectors(sa,oa);let e=[0,-Pr.z,Pr.y,0,-Lr.z,Lr.y,0,-oo.z,oo.y,Pr.z,0,-Pr.x,Lr.z,0,-Lr.x,oo.z,0,-oo.x,-Pr.y,Pr.x,0,-Lr.y,Lr.x,0,-oo.y,oo.x,0];return vp(e,sa,ra,oa,Ah)?(Rh.crossVectors(Pr,Lr),e=[Rh.x,Rh.y,Rh.z],vp(e,sa,ra,oa,Ah)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ms).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ms).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(js),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},js=[new X,new X,new X,new X,new X,new X,new X,new X],ms=new X,Th=new ks,sa=new X,ra=new X,oa=new X,Pr=new X,Lr=new X,oo=new X,_l=new X,Ah=new X,Rh=new X,ao=new X,LM=[1,0,0,0,1,0,0,0,1];function vp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ao.fromArray(n,r);let a=s.x*Math.abs(ao.x)+s.y*Math.abs(ao.y)+s.z*Math.abs(ao.z),l=t.dot(ao),c=e.dot(ao),h=i.dot(ao);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Pn=new X,Ch=new bt,DM=0,nn=class extends Bs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:DM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=am,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?Tf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ch.fromBufferAttribute(this,e),Ch.applyMatrix3(t),this.setXY(e,Ch.x,Ch.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.array)}};var Sa=class extends nn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var wa=class extends nn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Kt=class extends nn{constructor(t,e,i){super(new Float32Array(t),e,i)}},NM=new ks,vl=new X,Mp=new X,zs=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):NM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vl.subVectors(t,this.center);let e=vl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(vl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Mp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vl.copy(t.center).add(Mp)),this.expandByPoint(vl.copy(t.center).sub(Mp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},UM=0,es=new We,bp=new Ke,aa=new X,Wi=new ks,Ml=new ks,Ds=new X,Ih=new X,Ph=new X,Me=class n extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(sM(t)?wa:Sa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return es.makeRotationFromQuaternion(t),this.applyMatrix4(es),this}rotateX(t){return es.makeRotationX(t),this.applyMatrix4(es),this}rotateY(t){return es.makeRotationY(t),this.applyMatrix4(es),this}rotateZ(t){return es.makeRotationZ(t),this.applyMatrix4(es),this}translate(t,e,i){return es.makeTranslation(t,e,i),this.applyMatrix4(es),this}scale(t,e,i){return es.makeScale(t,e,i),this.applyMatrix4(es),this}lookAt(t){return bp.lookAt(t),bp.updateMatrix(),this.applyMatrix4(bp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Kt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ks);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ih.addVectors(this.boundingBox.min,Wi.min),Ph.addVectors(this.boundingBox.max,Wi.max),this.boundingBox.expandByPoint(Ih),this.boundingBox.expandByPoint(Ph)):(this.boundingBox.expandByPoint(Wi.min),this.boundingBox.expandByPoint(Wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ml.setFromBufferAttribute(a),this.morphTargetsRelative?(Ih.addVectors(Wi.min,Ml.min),Ph.addVectors(Wi.max,Ml.max),Wi.expandByPoint(Ih),Wi.expandByPoint(Ph)):(Wi.expandByPoint(Ml.min),Wi.expandByPoint(Ml.max))}Wi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ds.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ds));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ds.fromBufferAttribute(a,c),l&&(aa.fromBufferAttribute(t,c),Ds.add(aa)),s=Math.max(s,i.distanceToSquared(Ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new nn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new X,l[L]=new X;let h=new X,d=new X,p=new X,u=new bt,f=new bt,y=new bt,g=new X,x=new X;function _(L,A,N){c[L]=c[A]=c[N]=1,h.fromBufferAttribute(i,L),d.fromBufferAttribute(i,A),p.fromBufferAttribute(i,N),u.fromBufferAttribute(r,L),f.fromBufferAttribute(r,A),y.fromBufferAttribute(r,N),d.sub(h),p.sub(h),f.sub(u),y.sub(u);let B=1/(f.x*y.y-y.x*f.y);isFinite(B)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(p,-f.y).multiplyScalar(B),x.copy(p).multiplyScalar(f.x).addScaledVector(d,-y.x).multiplyScalar(B),a[L].add(g),a[A].add(g),a[N].add(g),l[L].add(x),l[A].add(x),l[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,A=S.length;L<A;++L){let N=S[L],B=N.start,k=N.count;for(let V=B,J=Math.min(t.count,B+k);V<J;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new X,E=new X,M=new X,m=new X;function b(L){M.fromBufferAttribute(s,L),m.copy(M);let A=a[L];v.copy(A),v.sub(M.multiplyScalar(M.dot(A))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),E.crossVectors(m,A);let B=E.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,B)}for(let L=0,A=i.count;L<A;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new nn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,d=new X;if(t)for(let p=0,u=t.count;p<u;p+=3){let f=t.getX(p+0),y=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ds.fromBufferAttribute(t,e),Ds.normalize(),t.setXYZ(e,Ds.x,Ds.y,Ds.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),u=0,f=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)p[f++]=c[u++]}return new nn(p,h,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},zl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=am,this.updateRanges=[],this.version=0,this.uuid=ar()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=zg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function zg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ar()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Si=new X,Ea=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Tf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Si.fromBufferAttribute(this,e),Si.applyMatrix4(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Si.fromBufferAttribute(this,e),Si.applyNormalMatrix(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Si.fromBufferAttribute(this,e),Si.transformDirection(t),this.setXYZ(e,Si.x,Si.y,Si.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ol("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new nn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ol("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):hm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):um(t,this.data.array)}},Sp=new X,FM=new X,OM=new _e,gs=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sp.subVectors(i,e).cross(FM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Sp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||OM.getNormalMatrix(t),s=this.coplanarPoint(Sp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},BM=0,Xi=class extends Bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:BM++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=$r,this.side=Wr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yp,this.blendDst=Zp,this.blendEquation=Mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ou,this.stencilZFail=ou,this.stencilZPass=ou,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new gs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ti=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},la,bl=new X,ca=new X,ha=new X,ua=new bt,Sl=new bt,ty=new We,Lh=new X,wl=new X,Dh=new X,Hg=new bt,wp=new bt,Gg=new bt,Ui=class extends Ke{constructor(t=new Ti){if(super(),this.isSprite=!0,this.type="Sprite",la===void 0){la=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new zl(e,5);la.setIndex([0,1,2,0,2,3]),la.setAttribute("position",new Ea(i,3,0,!1)),la.setAttribute("uv",new Ea(i,2,3,!1))}this.geometry=la,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ca.setFromMatrixScale(this.matrixWorld),ty.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ha.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ca.multiplyScalar(-ha.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Nh(Lh.set(-.5,-.5,0),ha,o,ca,s,r),Nh(wl.set(.5,-.5,0),ha,o,ca,s,r),Nh(Dh.set(.5,.5,0),ha,o,ca,s,r),Hg.set(0,0),wp.set(1,0),Gg.set(1,1);let a=t.ray.intersectTriangle(Lh,wl,Dh,!1,bl);if(a===null&&(Nh(wl.set(-.5,.5,0),ha,o,ca,s,r),wp.set(0,1),a=t.ray.intersectTriangle(Lh,Dh,wl,!1,bl),a===null))return;let l=t.ray.origin.distanceTo(bl);l<t.near||l>t.far||e.push({distance:l,point:bl.clone(),uv:ba.getInterpolation(bl,Lh,wl,Dh,Hg,wp,Gg,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Nh(n,t,e,i,s,r){ua.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Sl.x=r*ua.x-s*ua.y,Sl.y=s*ua.x+r*ua.y):Sl.copy(ua),n.copy(t),n.x+=Sl.x,n.y+=Sl.y,n.applyMatrix4(ty)}var Qs=new X,Ep=new X,Uh=new X,Fh=new X,Ta=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Qs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Qs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Qs.copy(this.origin).addScaledVector(this.direction,e),Qs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ep.copy(t).add(e).multiplyScalar(.5),Uh.copy(e).sub(t).normalize(),Fh.copy(this.origin).sub(Ep);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uh),a=Fh.dot(this.direction),l=-Fh.dot(Uh),c=Fh.lengthSq(),h=Math.abs(1-o*o),d,p,u,f;if(h>0)if(d=o*l-a,p=o*a-l,f=r*h,d>=0)if(p>=-f)if(p<=f){let y=1/h;d*=y,p*=y,u=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ep).addScaledVector(Uh,p),u}intersectSphere(t,e){if(t.radius<0)return null;Qs.subVectors(t.center,this.origin);let i=Qs.dot(this.direction),s=Qs.dot(Qs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Qs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,p=t.y-o.y,u=t.z-o.z,f=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,_=i.y-o.y,S=i.z-o.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(h),m,b,L,A,N,B,k,V,J,nt,z,W;if(v>=E&&v>=M?(L=l,B=d,J=f,W=x,l>=0?(m=c,b=h,A=p,N=u,k=y,V=g,nt=_,z=S):(m=h,b=c,A=u,N=p,k=g,V=y,nt=S,z=_)):E>=M?(L=c,B=p,J=y,W=_,c>=0?(m=h,b=l,A=u,N=d,k=g,V=f,nt=S,z=x):(m=l,b=h,A=d,N=u,k=f,V=g,nt=x,z=S)):(L=h,B=u,J=g,W=S,h>=0?(m=l,b=c,A=d,N=p,k=f,V=y,nt=x,z=_):(m=c,b=l,A=p,N=d,k=y,V=f,nt=_,z=x)),L===0)return null;let R=m/L,F=b/L,D=1/L,G=A-R*B,et=N-F*B,Y=k-R*J,it=V-F*J,ct=nt-R*W,st=z-F*W,rt=ct*it-st*Y,St=G*st-et*ct,Nt=Y*et-it*G;if(s){if(rt<0||St<0||Nt<0)return null}else if((rt<0||St<0||Nt<0)&&(rt>0||St>0||Nt>0))return null;let Ot=rt+St+Nt;if(Ot===0)return null;let Zt=D*(rt*B+St*J+Nt*W);return(Ot>0?Zt<0:Zt>0)?null:this.at(Zt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=uc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vg=new We,lo=new Ta,Oh=new zs,Wg=new X,Bh=new X,kh=new X,zh=new X,$g=new X,Xg=new X,qg=new X,Hh=new bt,Gh=new bt,Vh=new bt,Tp=new an,Wh=new an,Yg=new X,$h=new X,ee=class extends Ke{constructor(t=new Me,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Wh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Tp.fromBufferAttribute(o[c],e),a?Wh.addScaledVector(Tp,d):Wh.addScaledVector(Tp.sub(i),d))}i.add(Wh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Oh.copy(i.boundingSphere),Oh.applyMatrix4(r),lo.copy(t.ray).recast(t.near),!(Oh.containsPoint(lo.origin)===!1&&(lo.intersectSphere(Oh,Wg)===null||lo.origin.distanceToSquared(Wg)>(t.far-t.near)**2))&&(Vg.copy(r).invert(),lo.copy(t.ray).applyMatrix4(Vg),!(i.boundingBox!==null&&lo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,lo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let g=p[f],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=_,E=S;v<E;v+=3){let M=a.getX(v),m=a.getX(v+1),b=a.getX(v+2);s=Xh(this,x,t,i,c,h,d,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let g=f,x=y;g<x;g+=3){let _=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=Xh(this,o,t,i,c,h,d,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let g=p[f],x=o[g.materialIndex],_=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=_,E=S;v<E;v+=3){let M=v,m=v+1,b=v+2;s=Xh(this,x,t,i,c,h,d,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=f,x=y;g<x;g+=3){let _=g,S=g+1,v=g+2;s=Xh(this,o,t,i,c,h,d,_,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function kM(n,t,e,i,s,r,o,a){let l;if(t.side===Hn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Wr,a),l===null)return null;$h.copy(a),$h.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($h);return c<e.near||c>e.far?null:{distance:c,point:$h.clone(),object:n}}function Xh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Bh),n.getVertexAttribute("position",l,kh),n.getVertexAttribute("position",c,zh);let h=kM(n,t,e,i,Bh,kh,zh,Yg);if(h){let d=new X;ba.getBarycoord(Yg,Bh,kh,zh,d),s&&(n.getVertexAttribute("uv",a,Hh),n.getVertexAttribute("uv",l,Gh),n.getVertexAttribute("uv",c,Vh),h.uv=new bt().addScaledVector(Hh,d.x).addScaledVector(Gh,d.y).addScaledVector(Vh,d.z)),r&&(n.getVertexAttribute("uv1",a,Hh),n.getVertexAttribute("uv1",l,Gh),n.getVertexAttribute("uv1",c,Vh),h.uv1=new bt().addScaledVector(Hh,d.x).addScaledVector(Gh,d.y).addScaledVector(Vh,d.z)),o&&(n.getVertexAttribute("normal",a,$g),n.getVertexAttribute("normal",l,Xg),n.getVertexAttribute("normal",c,qg),h.normal=new X().addScaledVector($g,d.x).addScaledVector(Xg,d.y).addScaledVector(qg,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};ba.getNormal(Bh,kh,zh,p.normal),h.face=p,h.barycoord=d}return h}var Hl=class extends Ei{constructor(t=null,e=1,i=1,s,r,o,a,l,c=_n,h=_n,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ur=class extends nn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fa=new We,Zg=new We,qh=[],Jg=new ks,zM=new We,El=new ee,Tl=new zs,mi=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,zM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ks),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fa),Jg.copy(t.boundingBox).applyMatrix4(fa),this.boundingBox.union(Jg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fa),Tl.copy(t.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(Tl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(El.geometry=this.geometry,El.material=this.material,El.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(i),t.ray.intersectsSphere(Tl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),Zg.multiplyMatrices(i,fa),El.matrixWorld=Zg,El.raycast(t,qh);for(let o=0,a=qh.length;o<a;o++){let l=qh[o];l.instanceId=r,l.object=this,e.push(l)}qh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hl(new Float32Array(s*this.count),s,this.count,$u,Ai));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},co=new zs,HM=new bt(.5,.5),Yh=new X,Fr=class{constructor(t=new gs,e=new gs,i=new gs,s=new gs,r=new gs,o=new gs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ns,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],y=r[9],g=r[10],x=r[11],_=r[12],S=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-f,E-_).normalize(),s[1].setComponents(c+o,u+h,x+f,E+_).normalize(),s[2].setComponents(c+a,u+d,x+y,E+S).normalize(),s[3].setComponents(c-a,u-d,x-y,E-S).normalize(),i)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,u-p,x-g,E-v).normalize();else if(s[4].setComponents(c-l,u-p,x-g,E-v).normalize(),e===ns)s[5].setComponents(c+l,u+p,x+g,E+v).normalize();else if(e===ya)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),co.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),co.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(co)}intersectsSprite(t){co.center.set(0,0,0);let e=HM.distanceTo(t.center);return co.radius=.7071067811865476+e,co.applyMatrix4(t.matrixWorld),this.intersectsSphere(co)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Yh.x=s.normal.x>0?t.max.x:t.min.x,Yh.y=s.normal.y>0?t.max.y:t.min.y,Yh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Kg=new We,_u=class n{constructor(){this.coordinateSystem=ns,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Kg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Fr),i[s].setFromProjectionMatrix(Kg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Fr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Or=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},vu=new X,Mu=new X,jg=new We,Al=new Ta,Zh=new zs,Ap=new X,Qg=new X,bu=class extends Ke{constructor(t=new Me,e=new Or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)vu.fromBufferAttribute(e,s-1),Mu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=vu.distanceTo(Mu);t.setAttribute("lineDistance",new Kt(i,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zh.copy(i.boundingSphere),Zh.applyMatrix4(s),Zh.radius+=r,t.ray.intersectsSphere(Zh)===!1)return;jg.copy(s).invert(),Al.copy(t.ray).applyMatrix4(jg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=u,g=f-1;y<g;y+=c){let x=h.getX(y),_=h.getX(y+1),S=Jh(this,t,Al,l,x,_,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(f-1),g=h.getX(u),x=Jh(this,t,Al,l,y,g,f-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let y=u,g=f-1;y<g;y+=c){let x=Jh(this,t,Al,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Jh(this,t,Al,l,f-1,u,f-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Jh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(vu.fromBufferAttribute(a,s),Mu.fromBufferAttribute(a,r),e.distanceSqToSegment(vu,Mu,Ap,Qg)>i)return;Ap.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ap);if(!(c<t.near||c>t.far))return{distance:c,point:Qg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var tx=new X,ex=new X,po=class extends bu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)tx.fromBufferAttribute(e,s),ex.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+tx.distanceTo(ex);t.setAttribute("lineDistance",new Kt(i,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},nx=new We,Fp=new Ta,Kh=new zs,jh=new X,Br=class extends Ke{constructor(t=new Me,e=new er){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Kh.copy(i.boundingSphere),Kh.applyMatrix4(s),Kh.radius+=r,t.ray.intersectsSphere(Kh)===!1)return;nx.copy(s).invert(),Fp.copy(t.ray).applyMatrix4(nx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let f=p,y=u;f<y;f++){let g=c.getX(f);jh.fromBufferAttribute(d,g),ix(jh,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let f=p,y=u;f<y;f++)jh.fromBufferAttribute(d,f),ix(jh,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ix(n,t,e,i,s,r,o){let a=Fp.distanceSqToPoint(n);if(a<e){let l=new X;Fp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Gl=class extends Ei{constructor(t=[],e=rr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xs=class extends Ei{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var nr=class extends Ei{constructor(t,e,i=ys,s,r,o,a=_n,l=_n,c,h=Os,d=1){if(h!==Os&&h!==Gs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new va(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vl=class extends nr{constructor(t,e=ys,i=rr,s,r,o=_n,a=_n,l,c=Os){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wl=class extends Ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Rn=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,u=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2));function f(y,g,x,_,S,v,E,M,m,b,L){let A=v/m,N=E/b,B=v/2,k=E/2,V=M/2,J=m+1,nt=b+1,z=0,W=0,R=new X;for(let F=0;F<nt;F++){let D=F*N-k;for(let G=0;G<J;G++){let et=G*A-B;R[y]=et*_,R[g]=D*S,R[x]=V,c.push(R.x,R.y,R.z),R[y]=0,R[g]=0,R[x]=M>0?1:-1,h.push(R.x,R.y,R.z),d.push(G/m),d.push(1-F/b),z+=1}}for(let F=0;F<b;F++)for(let D=0;D<m;D++){let G=p+D+J*F,et=p+D+J*(F+1),Y=p+(D+1)+J*(F+1),it=p+(D+1)+J*F;l.push(G,et,it),l.push(et,Y,it),W+=6}a.addGroup(u,W,L),u+=W,p+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var kr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(a,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ri=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],f=0,y=[],g=i/2,x=0;_(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Kt(d,3)),this.setAttribute("normal",new Kt(p,3)),this.setAttribute("uv",new Kt(u,2));function _(){let v=new X,E=new X,M=0,m=(e-t)/i;for(let b=0;b<=r;b++){let L=[],A=b/r,N=A*(e-t)+t;for(let B=0;B<=s;B++){let k=B/s,V=k*l+a,J=Math.sin(V),nt=Math.cos(V);E.x=N*J,E.y=-A*i+g,E.z=N*nt,d.push(E.x,E.y,E.z),v.set(J,m,nt).normalize(),p.push(v.x,v.y,v.z),u.push(k,1-A),L.push(f++)}y.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let A=y[L][b],N=y[L+1][b],B=y[L+1][b+1],k=y[L][b+1];(t>0||L!==0)&&(h.push(A,N,k),M+=3),(e>0||L!==r-1)&&(h.push(N,B,k),M+=3)}c.addGroup(x,M,0),x+=M}function S(v){let E=f,M=new bt,m=new X,b=0,L=v===!0?t:e,A=v===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,g*A,0),p.push(0,A,0),u.push(.5,.5),f++;let N=f;for(let B=0;B<=s;B++){let V=B/s*l+a,J=Math.cos(V),nt=Math.sin(V);m.x=L*nt,m.y=g*A,m.z=L*J,d.push(m.x,m.y,m.z),p.push(0,A,0),M.x=J*.5+.5,M.y=nt*.5*A+.5,u.push(M.x,M.y),f++}for(let B=0;B<s;B++){let k=E+B,V=N+B;v===!0?h.push(V,V+1,k):h.push(V+1,V,k),b+=3}c.addGroup(x,b,v===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zr=class n extends ri{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$l=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let S=new X,v=new X,E=new X;for(let M=0;M<e.length;M+=3)u(e[M+0],S),u(e[M+1],v),u(e[M+2],E),l(S,v,E,_)}function l(_,S,v,E){let M=E+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let L=_.clone().lerp(v,b/M),A=S.clone().lerp(v,b/M),N=M-b;for(let B=0;B<=N;B++)B===0&&b===M?m[b][B]=L:m[b][B]=L.clone().lerp(A,B/N)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let A=Math.floor(L/2);L%2===0?(p(m[b][A+1]),p(m[b+1][A]),p(m[b][A])):(p(m[b][A+1]),p(m[b+1][A+1]),p(m[b+1][A]))}}function c(_){let S=new X;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(_),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let _=new X;for(let S=0;S<r.length;S+=3){_.x=r[S+0],_.y=r[S+1],_.z=r[S+2];let v=g(_)/2/Math.PI+.5,E=x(_)/Math.PI+.5;o.push(v,1-E)}f(),d()}function d(){for(let _=0;_<o.length;_+=6){let S=o[_+0],v=o[_+2],E=o[_+4],M=Math.max(S,v,E),m=Math.min(S,v,E);M>.9&&m<.1&&(S<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),E<.2&&(o[_+4]+=1))}}function p(_){r.push(_.x,_.y,_.z)}function u(_,S){let v=_*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function f(){let _=new X,S=new X,v=new X,E=new X,M=new bt,m=new bt,b=new bt;for(let L=0,A=0;L<r.length;L+=9,A+=6){_.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(o[A+0],o[A+1]),m.set(o[A+2],o[A+3]),b.set(o[A+4],o[A+5]),E.copy(_).add(S).add(v).divideScalar(3);let N=g(E);y(M,A+0,_,N),y(m,A+2,S,N),y(b,A+4,v,N)}}function y(_,S,v,E){E<0&&_.x===1&&(o[S]=_.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function x(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},jn=class n extends $l{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var qi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,l=new We;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Aa=class extends qi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Su=class extends Aa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function fm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var sx=new X,rx=new X,Rp=new fm,Cp=new fm,Ip=new fm,Ra=class extends qi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(rx.subVectors(s[0],s[1]).add(s[0]),c=rx);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(sx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sx),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),f<1e-4&&(f=y),g<1e-4&&(g=y),Rp.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,f,y,g),Cp.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,f,y,g),Ip.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,f,y,g)}else this.curveType==="catmullrom"&&(Rp.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),Cp.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),Ip.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return i.set(Rp.calc(l),Cp.calc(l),Ip.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ox(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function GM(n,t){let e=1-n;return e*e*t}function VM(n,t){return 2*(1-n)*n*t}function WM(n,t){return n*n*t}function Pl(n,t,e,i){return GM(n,t)+VM(n,e)+WM(n,i)}function $M(n,t){let e=1-n;return e*e*e*t}function XM(n,t){let e=1-n;return 3*e*e*n*t}function qM(n,t){return 3*(1-n)*n*n*t}function YM(n,t){return n*n*n*t}function Ll(n,t,e,i,s){return $M(n,t)+XM(n,e)+qM(n,i)+YM(n,s)}var Xl=class extends qi{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ll(t,s.x,r.x,o.x,a.x),Ll(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wu=class extends qi{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ll(t,s.x,r.x,o.x,a.x),Ll(t,s.y,r.y,o.y,a.y),Ll(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ql=class extends qi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eu=class extends qi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yl=class extends qi{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Pl(t,s.x,r.x,o.x),Pl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tu=class extends qi{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Pl(t,s.x,r.x,o.x),Pl(t,s.y,r.y,o.y),Pl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zl=class extends qi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(ox(a,l.x,c.x,h.x,d.x),ox(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Op=Object.freeze({__proto__:null,ArcCurve:Su,CatmullRomCurve3:Ra,CubicBezierCurve:Xl,CubicBezierCurve3:wu,EllipseCurve:Aa,LineCurve:ql,LineCurve3:Eu,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:Tu,SplineCurve:Zl}),Au=class extends qi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Op[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Op[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jl=class extends Au{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ql(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Yl(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Xl(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Zl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Aa(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Fi=class extends Jl{constructor(t){super(t),this.uuid=ar(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Jl().fromJSON(s))}return this}};function ZM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=ey(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=tb(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let p=e;p<s;p+=e){let u=n[p],f=n[p+1];u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>d&&(d=f)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Kl(r,o,e,a,l,c,0),o}function ey(n,t,e,i,s){let r;if(s===ub(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ax(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ax(o/i|0,n[o],n[o+1],r);return r&&Ca(r,r.next)&&(Ql(r),r=r.next),r}function mo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ca(e,e.next)||yn(e.prev,e,e.next)===0)){if(Ql(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Kl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&rb(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?KM(n,i,s,r):JM(n)){t.push(l.i,n.i,c.i),Ql(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=jM(mo(n),t),Kl(n,t,e,i,s,r,2)):o===2&&QM(n,t,e,i,s,r):Kl(mo(n),t,e,i,s,r,1);break}}}function JM(n){let t=n.prev,e=n,i=n.next;if(yn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&Rl(s,a,r,l,o,c,f.x,f.y)&&yn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function KM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(yn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,u=Math.min(a,l,c),f=Math.min(h,d,p),y=Math.max(a,l,c),g=Math.max(h,d,p),x=Bp(u,f,t,e,i),_=Bp(y,g,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=x&&v&&v.z<=_;){if(S.x>=u&&S.x<=y&&S.y>=f&&S.y<=g&&S!==s&&S!==o&&Rl(a,h,l,d,c,p,S.x,S.y)&&yn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=y&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&Rl(a,h,l,d,c,p,v.x,v.y)&&yn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=y&&S.y>=f&&S.y<=g&&S!==s&&S!==o&&Rl(a,h,l,d,c,p,S.x,S.y)&&yn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=u&&v.x<=y&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&Rl(a,h,l,d,c,p,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function jM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ca(i,s)&&iy(i,e,e.next,s)&&jl(i,s)&&jl(s,i)&&(t.push(i.i,e.i,s.i),Ql(e),Ql(e.next),e=n=s),e=e.next}while(e!==n);return mo(e)}function QM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lb(o,a)){let l=sy(o,a);o=mo(o,o.next),l=mo(l,l.next),Kl(o,t,e,i,s,r,0),Kl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function tb(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=ey(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(ab(c))}s.sort(eb);for(let r=0;r<s.length;r++)e=nb(s[r],e);return e}function eb(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function nb(n,t){let e=ib(n,t);if(!e)return t;let i=sy(e,n);return mo(i,i.next),mo(e,e.next)}function ib(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ca(n,e))return e;do{if(Ca(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&ny(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);jl(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&sb(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function sb(n,t){return yn(n.prev,n,t.prev)<0&&yn(t.next,n,n.next)<0}function rb(n,t,e,i){let s=n;do s.z===0&&(s.z=Bp(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ob(s)}function ob(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Bp(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ab(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function ny(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Rl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&ny(n,t,e,i,s,r,o,a)}function lb(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!cb(n,t)&&(jl(n,t)&&jl(t,n)&&hb(n,t)&&(yn(n.prev,n,t.prev)||yn(n,t.prev,t))||Ca(n,t)&&yn(n.prev,n,n.next)>0&&yn(t.prev,t,t.next)>0)}function yn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ca(n,t){return n.x===t.x&&n.y===t.y}function iy(n,t,e,i){let s=tu(yn(n,t,e)),r=tu(yn(n,t,i)),o=tu(yn(e,i,n)),a=tu(yn(e,i,t));return!!(s!==r&&o!==a||s===0&&Qh(n,e,t)||r===0&&Qh(n,i,t)||o===0&&Qh(e,n,i)||a===0&&Qh(e,t,i))}function Qh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function tu(n){return n>0?1:n<0?-1:0}function cb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&iy(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function jl(n,t){return yn(n.prev,n,n.next)<0?yn(n,t,n.next)>=0&&yn(n,n.prev,t)>=0:yn(n,t,n.prev)<0||yn(n,n.next,t)<0}function hb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function sy(n,t){let e=kp(n.i,n.x,n.y),i=kp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ax(n,t,e,i){let s=kp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ql(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function kp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ub(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var zp=class{static triangulate(t,e,i=2){return ZM(t,e,i)}},Fs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];lx(t),cx(i,t);let o=t.length;e.forEach(lx);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,cx(i,e[l]);let a=zp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function lx(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function cx(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ir=class n extends Me{constructor(t=new Fi([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Kt(s,3)),this.setAttribute("uv",new Kt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:fb,S,v=!1,E,M,m,b;if(x){S=x.getSpacedPoints(h),v=!0,p=!1;let _t=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,_t),M=new X,m=new X,b=new X}p||(g=0,u=0,f=0,y=0);let L=a.extractPoints(c),A=L.shape,N=L.holes;!Fs.isClockWise(A)&&(A=A.reverse());for(let _t=0,Dt=N.length;_t<Dt;_t++){let Lt=N[_t];Fs.isClockWise(Lt)&&(N[_t]=Lt.reverse())}function k(_t){let Lt=10000000000000001e-36,Xt=_t[0];for(let kt=1;kt<=_t.length;kt++){let ae=kt%_t.length,$t=_t[ae],te=$t.x-Xt.x,be=$t.y-Xt.y,Se=te*te+be*be,I=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Xt.x),Math.abs(Xt.y)),Mt=Lt*I*I;if(Se<=Mt){_t.splice(ae,1),kt--;continue}Xt=$t}}k(A),N.forEach(k);let V=N.length,J=A;for(let _t=0;_t<V;_t++){let Dt=N[_t];A=A.concat(Dt)}function nt(_t,Dt,Lt){return Dt||fe("ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(Dt,Lt)}let z=A.length;function W(_t,Dt,Lt){let Xt,kt,ae,$t=_t.x-Dt.x,te=_t.y-Dt.y,be=Lt.x-_t.x,Se=Lt.y-_t.y,I=$t*$t+te*te,Mt=$t*Se-te*be;if(Math.abs(Mt)>Number.EPSILON){let ht=Math.sqrt(I),Et=Math.sqrt(be*be+Se*Se),lt=Dt.x-te/ht,Gt=Dt.y+$t/ht,Tt=Lt.x-Se/Et,At=Lt.y+be/Et,U=((Tt-lt)*Se-(At-Gt)*be)/($t*Se-te*be);Xt=lt+$t*U-_t.x,kt=Gt+te*U-_t.y;let T=Xt*Xt+kt*kt;if(T<=2)return new bt(Xt,kt);ae=Math.sqrt(T/2)}else{let ht=!1;$t>Number.EPSILON?be>Number.EPSILON&&(ht=!0):$t<-Number.EPSILON?be<-Number.EPSILON&&(ht=!0):Math.sign(te)===Math.sign(Se)&&(ht=!0),ht?(Xt=-te,kt=$t,ae=Math.sqrt(I)):(Xt=$t,kt=te,ae=Math.sqrt(I/2))}return new bt(Xt/ae,kt/ae)}let R=[];for(let _t=0,Dt=J.length,Lt=Dt-1,Xt=_t+1;_t<Dt;_t++,Lt++,Xt++)Lt===Dt&&(Lt=0),Xt===Dt&&(Xt=0),R[_t]=W(J[_t],J[Lt],J[Xt]);let F=[],D,G=R.concat();for(let _t=0,Dt=V;_t<Dt;_t++){let Lt=N[_t];D=[];for(let Xt=0,kt=Lt.length,ae=kt-1,$t=Xt+1;Xt<kt;Xt++,ae++,$t++)ae===kt&&(ae=0),$t===kt&&($t=0),D[Xt]=W(Lt[Xt],Lt[ae],Lt[$t]);F.push(D),G=G.concat(D)}let et;if(g===0)et=Fs.triangulateShape(J,N);else{let _t=[],Dt=[];for(let Lt=0;Lt<g;Lt++){let Xt=Lt/g,kt=u*Math.cos(Xt*Math.PI/2),ae=f*Math.sin(Xt*Math.PI/2)+y;for(let $t=0,te=J.length;$t<te;$t++){let be=nt(J[$t],R[$t],ae);St(be.x,be.y,-kt),Xt===0&&_t.push(be)}for(let $t=0,te=V;$t<te;$t++){let be=N[$t];D=F[$t];let Se=[];for(let I=0,Mt=be.length;I<Mt;I++){let ht=nt(be[I],D[I],ae);St(ht.x,ht.y,-kt),Xt===0&&Se.push(ht)}Xt===0&&Dt.push(Se)}}et=Fs.triangulateShape(_t,Dt)}let Y=et.length,it=f+y;for(let _t=0;_t<z;_t++){let Dt=p?nt(A[_t],G[_t],it):A[_t];v?(m.copy(E.normals[0]).multiplyScalar(Dt.x),M.copy(E.binormals[0]).multiplyScalar(Dt.y),b.copy(S[0]).add(m).add(M),St(b.x,b.y,b.z)):St(Dt.x,Dt.y,0)}for(let _t=1;_t<=h;_t++)for(let Dt=0;Dt<z;Dt++){let Lt=p?nt(A[Dt],G[Dt],it):A[Dt];v?(m.copy(E.normals[_t]).multiplyScalar(Lt.x),M.copy(E.binormals[_t]).multiplyScalar(Lt.y),b.copy(S[_t]).add(m).add(M),St(b.x,b.y,b.z)):St(Lt.x,Lt.y,d/h*_t)}for(let _t=g-1;_t>=0;_t--){let Dt=_t/g,Lt=u*Math.cos(Dt*Math.PI/2),Xt=f*Math.sin(Dt*Math.PI/2)+y;for(let kt=0,ae=J.length;kt<ae;kt++){let $t=nt(J[kt],R[kt],Xt);St($t.x,$t.y,d+Lt)}for(let kt=0,ae=N.length;kt<ae;kt++){let $t=N[kt];D=F[kt];for(let te=0,be=$t.length;te<be;te++){let Se=nt($t[te],D[te],Xt);v?St(Se.x,Se.y+S[h-1].y,S[h-1].x+Lt):St(Se.x,Se.y,d+Lt)}}}ct(),st();function ct(){let _t=s.length/3;if(p){let Dt=0,Lt=z*Dt;for(let Xt=0;Xt<Y;Xt++){let kt=et[Xt];Nt(kt[2]+Lt,kt[1]+Lt,kt[0]+Lt)}Dt=h+g*2,Lt=z*Dt;for(let Xt=0;Xt<Y;Xt++){let kt=et[Xt];Nt(kt[0]+Lt,kt[1]+Lt,kt[2]+Lt)}}else{for(let Dt=0;Dt<Y;Dt++){let Lt=et[Dt];Nt(Lt[2],Lt[1],Lt[0])}for(let Dt=0;Dt<Y;Dt++){let Lt=et[Dt];Nt(Lt[0]+z*h,Lt[1]+z*h,Lt[2]+z*h)}}i.addGroup(_t,s.length/3-_t,0)}function st(){let _t=s.length/3,Dt=0;rt(J,Dt),Dt+=J.length;for(let Lt=0,Xt=N.length;Lt<Xt;Lt++){let kt=N[Lt];rt(kt,Dt),Dt+=kt.length}i.addGroup(_t,s.length/3-_t,1)}function rt(_t,Dt){let Lt=_t.length;for(;--Lt>=0;){let Xt=Lt,kt=Lt-1;kt<0&&(kt=_t.length-1);for(let ae=0,$t=h+g*2;ae<$t;ae++){let te=z*ae,be=z*(ae+1),Se=Dt+Xt+te,I=Dt+kt+te,Mt=Dt+kt+be,ht=Dt+Xt+be;Ot(Se,I,Mt,ht)}}}function St(_t,Dt,Lt){l.push(_t),l.push(Dt),l.push(Lt)}function Nt(_t,Dt,Lt){Zt(_t),Zt(Dt),Zt(Lt);let Xt=s.length/3,kt=_.generateTopUV(i,s,Xt-3,Xt-2,Xt-1);ye(kt[0]),ye(kt[1]),ye(kt[2])}function Ot(_t,Dt,Lt,Xt){Zt(_t),Zt(Dt),Zt(Xt),Zt(Dt),Zt(Lt),Zt(Xt);let kt=s.length/3,ae=_.generateSideWallUV(i,s,kt-6,kt-3,kt-2,kt-1);ye(ae[0]),ye(ae[1]),ye(ae[3]),ye(ae[1]),ye(ae[2]),ye(ae[3])}function Zt(_t){s.push(l[_t*3+0]),s.push(l[_t*3+1]),s.push(l[_t*3+2])}function ye(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return db(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Op[s.type]().fromJSON(s)),new n(i,t.options)}},fb={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],p=t[s*3],u=t[s*3+1],f=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-d),new bt(p,1-f),new bt(y,1-x)]:[new bt(a,1-l),new bt(h,1-d),new bt(u,1-f),new bt(g,1-x)]}};function db(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ss=class n extends $l{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},tc=class n extends Me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new X,p=new bt,u=new X,f=new X,y=new X,g=0,x=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,x=t[_+1].y-t[_].y,u.x=x*1,u.y=-g,u.z=x*0,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(f)}for(let _=0;_<=e;_++){let S=i+_*h*s,v=Math.sin(S),E=Math.cos(S);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*v,d.y=t[M].y,d.z=t[M].x*E,o.push(d.x,d.y,d.z),p.x=_/e,p.y=M/(t.length-1),a.push(p.x,p.y);let m=l[3*M+0]*v,b=l[3*M+1],L=l[3*M+0]*E;c.push(m,b,L)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let v=S+_*t.length,E=v,M=v+t.length,m=v+t.length+1,b=v+1;r.push(E,M,b),r.push(m,b,M)}this.setIndex(r),this.setAttribute("position",new Kt(o,3)),this.setAttribute("uv",new Kt(a,2)),this.setAttribute("normal",new Kt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Bn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,u=[],f=[],y=[],g=[];for(let x=0;x<h;x++){let _=x*p-o;for(let S=0;S<c;S++){let v=S*d-r;f.push(v,-_,0),y.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let _=0;_<a;_++){let S=_+c*x,v=_+c*(x+1),E=_+1+c*(x+1),M=_+1+c*x;u.push(S,v,M),u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ec=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/s,u=new X,f=new bt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/e+1)/2,f.y=(u.y/e+1)/2,h.push(f.x,f.y)}d+=p}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let _=x+g,S=_,v=_+i+1,E=_+i+2,M=_+1;a.push(S,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new Kt(l,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},go=class n extends Me{constructor(t=new Fi([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Kt(s,3)),this.setAttribute("normal",new Kt(r,3)),this.setAttribute("uv",new Kt(o,2));function c(h){let d=s.length/3,p=h.extractPoints(e),u=p.shape,f=p.holes;Fs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=f.length;g<x;g++){let _=f[g];Fs.isClockWise(_)===!0&&(f[g]=_.reverse())}let y=Fs.triangulateShape(u,f);for(let g=0,x=f.length;g<x;g++){let _=f[g];u=u.concat(_)}for(let g=0,x=u.length;g<x;g++){let _=u[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,x=y.length;g<x;g++){let _=y[g],S=_[0]+d,v=_[1]+d,E=_[2]+d;i.push(S,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return pb(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function pb(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var kn=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new X,p=new X,u=[],f=[],y=[],g=[];for(let x=0;x<=i;x++){let _=[],S=x/i,v=o+S*a,E=t*Math.cos(v),M=Math.sqrt(t*t-E*E),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let L=b/e,A=s+L*r;d.x=-M*Math.cos(A),d.y=E,d.z=M*Math.sin(A),f.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),g.push(L+m,1-S),_.push(c++)}h.push(_)}for(let x=0;x<i;x++)for(let _=0;_<e;_++){let S=h[x][_+1],v=h[x][_],E=h[x+1][_],M=h[x+1][_+1];(x!==0||o>0)&&u.push(S,v,M),(x!==i-1||l<Math.PI)&&u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Kt(f,3)),this.setAttribute("normal",new Kt(y,3)),this.setAttribute("uv",new Kt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new X,u=new X,f=new X;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let x=0;x<=s;x++){let _=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(_),u.y=(t+e*Math.cos(g))*Math.sin(_),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(_),p.y=t*Math.sin(_),f.subVectors(u,p).normalize(),h.push(f.x,f.y,f.z),d.push(x/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,v=(s+1)*y+g;l.push(x,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new Kt(c,3)),this.setAttribute("normal",new Kt(h,3)),this.setAttribute("uv",new Kt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Eo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(hx(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(hx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function xi(n){let t={};for(let e=0;e<n.length;e++){let i=Eo(n[e]);for(let s in i)t[s]=i[s]}return t}function hx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function mb(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function dm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var lr={clone:Eo,merge:xi},gb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gb,this.fragmentShader=xb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Eo(t.uniforms),this.uniformsGroups=mb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new We().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ia=class extends Qn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Oi=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nc=class extends Oi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){is('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},xo=class extends Xi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var gi=class extends Xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Na,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=uc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ru=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Cu=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function da(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function eu(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Hr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Iu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dp,endingEnd:Dp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Np:r=t,a=2*e-i;break;case Up:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Np:o=t,l=2*i-e;break;case Up:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(i-e)/(s-e),y=f*f,g=y*f,x=-p*g+2*p*y-p*f,_=(1+p)*g+(-1.5-2*p)*y+(-.5+p)*f+1,S=(-1-u)*g+(1.5+u)*y+.5*f,v=u*g-u*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+_*o[c+E]+S*o[l+E]+v*o[d+E];return r}},Pu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},Lu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Du=class extends Hr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(i-e)/(s-e),y=1-f;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*f;return r}let p=a*2,u=t-1;for(let f=0;f!==a;++f){let y=o[c+f],g=o[l+f],x=u*p+f*2,_=d[x],S=d[x+1],v=t*p+f*2,E=h[v],M=h[v+1],m=_b(i,e,_,E,s);r[f]=ry(m,y,S,M,g)}return r}};function ry(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function yb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function _b(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=ry(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=yb(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Yi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),eu(t.settings)&&(i.settings={inTangents:da(t.settings.inTangents,Array),outTangents:da(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Lu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Pu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Du(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Dl:e=this.InterpolantFactoryMethodDiscrete;break;case mu:e=this.InterpolantFactoryMethodLinear;break;case ru:e=this.InterpolantFactoryMethodSmooth;break;case Lp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return he("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dl;case this.InterpolantFactoryMethodLinear:return mu;case this.InterpolantFactoryMethodSmooth:return ru;case this.InterpolantFactoryMethodBezier:return Lp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;eu(this.settings)&&(ux(this.settings.inTangents,t),ux(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;eu(this.settings)&&(fx(this.settings.inTangents,t),fx(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&oM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ru,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,u=d+i;for(let f=0;f!==i;++f){let y=e[d+f];if(y!==e[p+f]||y!==e[u+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,eu(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ux(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function fx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Yi.prototype.ValueTypeName="";Yi.prototype.TimeBufferType=Float32Array;Yi.prototype.ValueBufferType=Float32Array;Yi.prototype.DefaultInterpolation=mu;var Gr=class extends Yi{constructor(t,e,i){super(t,e,i)}};Gr.prototype.ValueTypeName="bool";Gr.prototype.ValueBufferType=Array;Gr.prototype.DefaultInterpolation=Dl;Gr.prototype.InterpolantFactoryMethodLinear=void 0;Gr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nu=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};Nu.prototype.ValueTypeName="color";var Uu=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};Uu.prototype.ValueTypeName="number";var Fu=class extends Hr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ni.slerpFlat(r,0,o,c-a,o,c,l);return r}},ic=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Fu(this.times,this.values,this.getValueSize(),t)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends Yi{constructor(t,e,i){super(t,e,i)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Dl;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ou=class extends Yi{constructor(t,e,i,s){super(t,e,i,s)}};Ou.prototype.ValueTypeName="vector";var Bu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],f=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},oy=new Bu,ku=class{constructor(t){this.manager=t!==void 0?t:oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ku.DEFAULT_MATERIAL_NAME="__DEFAULT";var yo=class extends Ke{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},sc=class extends yo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pp=new We,dx=new X,px=new X,rc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Bi,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dx.setFromMatrixPosition(t.matrixWorld),e.position.copy(dx),px.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(px),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Pp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ya||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Pp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nu=new X,iu=new Ni,Ns=new X,oc=class extends Ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ns,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nu,iu,Ns),Ns.x===1&&Ns.y===1&&Ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,iu,Ns.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(nu,iu,Ns),Ns.x===1&&Ns.y===1&&Ns.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,iu,Ns.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Dr=new X,mx=new bt,gx=new bt,pi=class extends oc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ho*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Cl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ho*2*Math.atan(Math.tan(Cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Dr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z),Dr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Dr.x,Dr.y).multiplyScalar(-t/Dr.z)}getViewSize(t,e){return this.getViewBounds(t,mx,gx),e.subVectors(gx,mx)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Cl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hp=class extends rc{constructor(){super(new pi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ho*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},ac=class extends yo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Hp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var _o=class extends oc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gp=class extends rc{constructor(){super(new _o(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},lc=class extends yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ke.DEFAULT_UP),this.updateMatrix(),this.target=new Ke,this.shadow=new Gp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},cc=class extends yo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var pa=-90,ma=1,Pa=class extends Ke{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pi(pa,ma,t,e);s.layers=this.layers,this.add(s);let r=new pi(pa,ma,t,e);r.layers=this.layers,this.add(r);let o=new pi(pa,ma,t,e);o.layers=this.layers,this.add(o);let a=new pi(pa,ma,t,e);a.layers=this.layers,this.add(a);let l=new pi(pa,ma,t,e);l.layers=this.layers,this.add(l);let c=new pi(pa,ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ns)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},zu=class extends pi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},hc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=vb.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function vb(){this._document.hidden===!1&&this.reset()}var pm="\\[\\]\\.:\\/",Mb=new RegExp("["+pm+"]","g"),mm="[^"+pm+"]",bb="[^"+pm.replace("\\.","")+"]",Sb=/((?:WC+[\/:])*)/.source.replace("WC",mm),wb=/(WCOD+)?/.source.replace("WCOD",bb),Eb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",mm),Tb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",mm),Ab=new RegExp("^"+Sb+wb+Eb+Tb+"$"),Rb=["material","materials","bones","map"],su=["__proto__","constructor","prototype"],Vp=class{constructor(t,e,i){let s=i||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},dn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mb,"")}static parseTrackName(t){let e=Ab.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Rb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(su.includes(i)||su.includes(e.objectIndex)||su.includes(s)||su.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=Vp;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var BR=new Float32Array(1);var Wp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function gm(n,t,e,i){let s=Cb(i);switch(e){case nm:return n*t;case $u:return n*t/s.components*s.byteLength;case Xu:return n*t/s.components*s.byteLength;case qr:return n*t*2/s.components*s.byteLength;case qu:return n*t*2/s.components*s.byteLength;case im:return n*t*3/s.components*s.byteLength;case _s:return n*t*4/s.components*s.byteLength;case Yu:return n*t*4/s.components*s.byteLength;case vc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bc:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ju:case ju:return Math.max(n,16)*Math.max(t,8)/4;case Zu:case Ku:return Math.max(n,8)*Math.max(t,8)/2;case Qu:case tf:case nf:case sf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ef:case wc:case rf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case of:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case hf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case uf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ff:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case df:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case pf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case mf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case gf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case _f:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case vf:case Mf:case bf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sf:case wf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ec:case Ef:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cb(n){switch(n){case Bi:case jp:return{byteLength:1,components:1};case Da:case Qp:case Vn:return{byteLength:2,components:1};case Vu:case Wu:return{byteLength:2,components:4};case ys:case Gu:case Ai:return{byteLength:4,components:1};case tm:case em:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ry(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nb(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let d=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,d);else{p.sort(s);let u=0;for(let f=1;f<p.length;f++){let y=p[u],g=p[f];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,p[u]=g)}p.length=u+1;for(let f=0,y=p.length;f<y;f++){let g=p[f];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fb=`#ifdef USE_ALPHAHASH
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
#endif`,Ob=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hb=`#ifdef USE_AOMAP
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
#endif`,Gb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vb=`#ifdef USE_BATCHING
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
#endif`,Wb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$b=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yb=`#ifdef USE_IRIDESCENCE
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
#endif`,Zb=`#ifdef USE_BUMPMAP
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
#endif`,Jb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,nS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,iS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,sS=`#define PI 3.141592653589793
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
} // validated`,rS=`vec3 transformedNormal = objectNormal;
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
#endif`,oS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,aS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hS="gl_FragColor = linearToOutputTexel( gl_FragColor );",uS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fS=`#ifdef USE_ENVMAP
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
#endif`,dS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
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
#endif`,mS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gS=`#ifdef USE_ENVMAP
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
#endif`,xS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_S=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,MS=`#ifdef USE_GRADIENTMAP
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
}`,bS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,SS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ES=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,TS=`#ifdef USE_ANISOTROPY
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
#endif`,AS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,RS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,CS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,IS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,PS=`PhysicalMaterial material;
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
#endif`,LS=`uniform sampler2D dfgLUT;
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
}`,DS=`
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
#endif`,NS=`#if defined( RE_IndirectDiffuse )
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
#endif`,US=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,FS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,OS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,BS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,HS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,GS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,WS=`#if defined( USE_POINTS_UV )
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
#endif`,$S=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,XS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,YS=`#if defined( USE_MORPHCOLORS )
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
#endif`,ZS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JS=`#ifdef USE_MORPHTARGETS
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
#endif`,KS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,QS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ew=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,iw=`#ifdef USE_NORMALMAP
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
#endif`,sw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ow=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,aw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,uw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_w=`float getShadowMask() {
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
}`,vw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mw=`#ifdef USE_SKINNING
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
#endif`,bw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sw=`#ifdef USE_SKINNING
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
#endif`,ww=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ew=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Aw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rw=`#ifdef USE_TRANSMISSION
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
#endif`,Cw=`#ifdef USE_TRANSMISSION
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
#endif`,Iw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Uw=`uniform sampler2D t2D;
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
}`,Fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ow=`uniform float backgroundBlurriness;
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
}`,Bw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zw=`#include <common>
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
}`,Hw=`#if DEPTH_PACKING == 3200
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
}`,Gw=`#define DISTANCE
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
}`,Vw=`#define DISTANCE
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
}`,Ww=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$w=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xw=`uniform float scale;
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
}`,qw=`uniform vec3 diffuse;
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
}`,Yw=`#include <common>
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
}`,Zw=`uniform vec3 diffuse;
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
}`,Jw=`#define LAMBERT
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
}`,Kw=`#define LAMBERT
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
}`,jw=`#define MATCAP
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
}`,Qw=`#define MATCAP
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
}`,tE=`#define NORMAL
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
}`,eE=`#define NORMAL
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
}`,nE=`#define PHONG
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
}`,iE=`#define PHONG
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
}`,sE=`#define STANDARD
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
}`,rE=`#define STANDARD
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
}`,oE=`#define TOON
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
}`,aE=`#define TOON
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
}`,lE=`uniform float size;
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
}`,cE=`uniform vec3 diffuse;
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
}`,hE=`#include <common>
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
}`,uE=`uniform vec3 color;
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
}`,fE=`uniform float rotation;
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
}`,dE=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Ub,alphahash_pars_fragment:Fb,alphamap_fragment:Ob,alphamap_pars_fragment:Bb,alphatest_fragment:kb,alphatest_pars_fragment:zb,aomap_fragment:Hb,aomap_pars_fragment:Gb,batching_pars_vertex:Vb,batching_vertex:Wb,begin_vertex:$b,beginnormal_vertex:Xb,bsdfs:qb,iridescence_fragment:Yb,bumpmap_pars_fragment:Zb,clipping_planes_fragment:Jb,clipping_planes_pars_fragment:Kb,clipping_planes_pars_vertex:jb,clipping_planes_vertex:Qb,color_fragment:tS,color_pars_fragment:eS,color_pars_vertex:nS,color_vertex:iS,common:sS,defaultnormal_vertex:rS,displacementmap_pars_vertex:oS,displacementmap_vertex:aS,emissivemap_fragment:lS,emissivemap_pars_fragment:cS,colorspace_fragment:hS,colorspace_pars_fragment:uS,envmap_fragment:fS,envmap_common_pars_fragment:dS,envmap_pars_fragment:pS,envmap_pars_vertex:mS,envmap_physical_pars_fragment:TS,envmap_vertex:gS,fog_vertex:xS,fog_pars_vertex:yS,fog_fragment:_S,fog_pars_fragment:vS,gradientmap_pars_fragment:MS,lightmap_pars_fragment:bS,lights_lambert_fragment:SS,lights_lambert_pars_fragment:wS,lights_pars_begin:ES,lights_toon_fragment:AS,lights_toon_pars_fragment:RS,lights_phong_fragment:CS,lights_phong_pars_fragment:IS,lights_physical_fragment:PS,lights_physical_pars_fragment:LS,lights_fragment_begin:DS,lights_fragment_maps:NS,lights_fragment_end:US,lightprobes_pars_fragment:FS,logdepthbuf_fragment:OS,logdepthbuf_pars_fragment:BS,logdepthbuf_pars_vertex:kS,logdepthbuf_vertex:zS,map_fragment:HS,map_pars_fragment:GS,map_particle_fragment:VS,map_particle_pars_fragment:WS,metalnessmap_fragment:$S,metalnessmap_pars_fragment:XS,morphinstance_vertex:qS,morphcolor_vertex:YS,morphnormal_vertex:ZS,morphtarget_pars_vertex:JS,morphtarget_vertex:KS,normal_fragment_begin:jS,normal_fragment_maps:QS,normal_pars_fragment:tw,normal_pars_vertex:ew,normal_vertex:nw,normalmap_pars_fragment:iw,clearcoat_normal_fragment_begin:sw,clearcoat_normal_fragment_maps:rw,clearcoat_pars_fragment:ow,iridescence_pars_fragment:aw,opaque_fragment:lw,packing:cw,premultiplied_alpha_fragment:hw,project_vertex:uw,dithering_fragment:fw,dithering_pars_fragment:dw,roughnessmap_fragment:pw,roughnessmap_pars_fragment:mw,shadowmap_pars_fragment:gw,shadowmap_pars_vertex:xw,shadowmap_vertex:yw,shadowmask_pars_fragment:_w,skinbase_vertex:vw,skinning_pars_vertex:Mw,skinning_vertex:bw,skinnormal_vertex:Sw,specularmap_fragment:ww,specularmap_pars_fragment:Ew,tonemapping_fragment:Tw,tonemapping_pars_fragment:Aw,transmission_fragment:Rw,transmission_pars_fragment:Cw,uv_pars_fragment:Iw,uv_pars_vertex:Pw,uv_vertex:Lw,worldpos_vertex:Dw,background_vert:Nw,background_frag:Uw,backgroundCube_vert:Fw,backgroundCube_frag:Ow,cube_vert:Bw,cube_frag:kw,depth_vert:zw,depth_frag:Hw,distance_vert:Gw,distance_frag:Vw,equirect_vert:Ww,equirect_frag:$w,linedashed_vert:Xw,linedashed_frag:qw,meshbasic_vert:Yw,meshbasic_frag:Zw,meshlambert_vert:Jw,meshlambert_frag:Kw,meshmatcap_vert:jw,meshmatcap_frag:Qw,meshnormal_vert:tE,meshnormal_frag:eE,meshphong_vert:nE,meshphong_frag:iE,meshphysical_vert:sE,meshphysical_frag:rE,meshtoon_vert:oE,meshtoon_frag:aE,points_vert:lE,points_frag:cE,shadow_vert:hE,shadow_frag:uE,sprite_vert:fE,sprite_frag:dE},Cc=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Gl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Eo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Hn,blending:sr});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===So&&(e.minFilter=wi),new Pa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Cf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Pa(1,10,null),this._boxMesh=new ee(new Rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===rr||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=ly(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ay(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ly(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ay(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function If(n,t,e){return new Cc(n,{minFilter:So,generateMipmaps:t,type:Vn,colorSpace:Nl,depthBuffer:e})}function Ba(n,t,e){return new Qn({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Hn,blending:sr,depthTest:!1,depthWrite:!1})}function ay(n){return Ba(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ly(n){return Ba(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pE=256,cy=256,mE=512,_m=class{constructor(t){this._cubeMapGenerator=new Cf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Tc(6/r),16),pE),a=Math.min(2*o,cy),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=If(o,!1,!1),i.texture.minFilter=wi);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=gE());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===rr||t.mapping===Xr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Tc(s),cy),mE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=If(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function gE(){return Ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Ws={basic:{uniforms:xi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:xi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:xi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:xi([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:xi([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:xi([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:xi([qt.points,qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:xi([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:xi([qt.common,qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:xi([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:xi([qt.sprite,qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:xi([qt.common,qt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:xi([qt.lights,qt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Ws.physical={uniforms:xi([Ws.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Af={r:0,b:0,g:0},xE=new We,Cy=new _e;Cy.set(-1,0,0,0,1,0,0,0,1);function yE(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,d=0,p=null,u=new WeakMap,f=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===rr||m===Xr||m===yc||m===_c)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,m=u.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;f===null&&(f=new _m(n)),m.renderTarget=f.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let M=!1,m=y(E);m===null?S(o,a):m&&m.isColor&&(S(m,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,M){let m=y(M);m&&m.isCubeTexture?(c===void 0&&(c=new ee(new Rn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Eo(Ws.backgroundCube.uniforms),vertexShader:Ws.backgroundCube.vertexShader,fragmentShader:Ws.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xE.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cy),c.material.toneMapped=Ne.getTransfer(m.colorSpace)!==qe,(h!==m||d!==m.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,d=m.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ee(new Bn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Eo(Ws.background.uniforms),vertexShader:Ws.background.vertexShader,fragmentShader:Ws.background.fragmentShader,side:Wr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(m.colorSpace)!==qe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||d!==m.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,d=m.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Af,dm(n)),e.buffers.color.setClear(Af.r,Af.g,Af.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:x,addToRenderList:_,dispose:v}}function _E(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(N,B,k,V,J){let nt=!1,z=d(N,V,k,B);r!==z&&(r=z,c(r.object)),nt=u(N,V,k,J),nt&&f(N,V,k,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,v(N,B,k,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,B,k,V){let J=V.wireframe===!0,nt=i[B.id];nt===void 0&&(nt={},i[B.id]=nt);let z=N.isInstancedMesh===!0?N.id:0,W=nt[z];W===void 0&&(W={},nt[z]=W);let R=W[k.id];R===void 0&&(R={},W[k.id]=R);let F=R[J];return F===void 0&&(F=p(l()),R[J]=F),F}function p(N){let B=[],k=[],V=[];for(let J=0;J<e;J++)B[J]=0,k[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:k,attributeDivisors:V,object:N,attributes:{},index:null}}function u(N,B,k,V){let J=r.attributes,nt=B.attributes,z=0,W=k.getAttributes();for(let R in W)if(W[R].location>=0){let D=J[R],G=nt[R];if(G===void 0&&(R==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),R==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),D===void 0||D.attribute!==G||G&&D.data!==G.data)return!0;z++}return r.attributesNum!==z||r.index!==V}function f(N,B,k,V){let J={},nt=B.attributes,z=0,W=k.getAttributes();for(let R in W)if(W[R].location>=0){let D=nt[R];D===void 0&&(R==="instanceMatrix"&&N.instanceMatrix&&(D=N.instanceMatrix),R==="instanceColor"&&N.instanceColor&&(D=N.instanceColor));let G={};G.attribute=D,D&&D.data&&(G.data=D.data),J[R]=G,z++}r.attributes=J,r.attributesNum=z,r.index=V}function y(){let N=r.newAttributes;for(let B=0,k=N.length;B<k;B++)N[B]=0}function g(N){x(N,0)}function x(N,B){let k=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;k[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),J[N]!==B&&(n.vertexAttribDivisor(N,B),J[N]=B)}function _(){let N=r.newAttributes,B=r.enabledAttributes;for(let k=0,V=B.length;k<V;k++)B[k]!==N[k]&&(n.disableVertexAttribArray(k),B[k]=0)}function S(N,B,k,V,J,nt,z){z===!0?n.vertexAttribIPointer(N,B,k,J,nt):n.vertexAttribPointer(N,B,k,V,J,nt)}function v(N,B,k,V){y();let J=V.attributes,nt=k.getAttributes(),z=B.defaultAttributeValues;for(let W in nt){let R=nt[W];if(R.location>=0){let F=J[W];if(F===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(F=N.instanceColor)),F!==void 0){let D=F.normalized,G=F.itemSize,et=t.get(F);if(et===void 0)continue;let Y=et.buffer,it=et.type,ct=et.bytesPerElement,st=it===n.INT||it===n.UNSIGNED_INT||F.gpuType===Gu;if(F.isInterleavedBufferAttribute){let rt=F.data,St=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Nt=F.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Ot=0;Ot<R.locationSize;Ot++)x(R.location+Ot,rt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ot=0;Ot<R.locationSize;Ot++)g(R.location+Ot);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Ot=0;Ot<R.locationSize;Ot++)S(R.location+Ot,G/R.locationSize,it,D,St*ct,(Nt+G/R.locationSize*Ot)*ct,st)}else{if(F.isInstancedBufferAttribute){for(let rt=0;rt<R.locationSize;rt++)x(R.location+rt,F.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let rt=0;rt<R.locationSize;rt++)g(R.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let rt=0;rt<R.locationSize;rt++)S(R.location+rt,G/R.locationSize,it,D,G*ct,G/R.locationSize*rt*ct,st)}}else if(z!==void 0){let D=z[W];if(D!==void 0)switch(D.length){case 2:n.vertexAttrib2fv(R.location,D);break;case 3:n.vertexAttrib3fv(R.location,D);break;case 4:n.vertexAttrib4fv(R.location,D);break;default:n.vertexAttrib1fv(R.location,D)}}}}_()}function E(){L();for(let N in i){let B=i[N];for(let k in B){let V=B[k];for(let J in V){let nt=V[J];for(let z in nt)h(nt[z].object),delete nt[z];delete V[J]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let B=i[N.id];for(let k in B){let V=B[k];for(let J in V){let nt=V[J];for(let z in nt)h(nt[z].object),delete nt[z];delete V[J]}}delete i[N.id]}function m(N){for(let B in i){let k=i[B];for(let V in k){let J=k[V];if(J[N.id]===void 0)continue;let nt=J[N.id];for(let z in nt)h(nt[z].object),delete nt[z];delete J[N.id]}}}function b(N){for(let B in i){let k=i[B],V=N.isInstancedMesh===!0?N.id:0,J=k[V];if(J!==void 0){for(let nt in J){let z=J[nt];for(let W in z)h(z[W].object),delete z[W];delete J[nt]}delete k[V],Object.keys(k).length===0&&delete i[B]}}}function L(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function vE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function ME(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==_s&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===Vn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Bi&&m!==Ai&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:M}}function bE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new gs,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||s;return s=p,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||f===null||f.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,S=_*4,v=x.clippingState||null;l.value=v,v=h(f,p,S,u);for(let E=0;E!==S;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,u,f){let y=d!==null?d.length:0,g=null;if(y!==0){if(g=l.value,f!==!0||g===null){let x=u+y*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=u;S!==y;++S,v+=4)o.copy(d[S]).applyMatrix4(_,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var hy=256,SE=3,wE=20,Iy=256,Py=16,EE=3,TE=new X,AE=new wt,Oa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Cf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=TE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(AE));let g=new Pa(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(hy,Tc(t))}_fromTexture(t,e){t.mapping===rr||t.mapping===Xr?this._setSize(t.image.length===0?hy:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=If(t,!1,!1),i=Math.log2(t)-SE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=If(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=RE(),this._integrationMaterial=CE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Py);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-EE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Iy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=IE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function RE(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iy}u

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
	`)}function CE(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Py}},`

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
	`)}function IE(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wE}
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
	`)}function PE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===yc||u===_c)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let y=new Cc(f.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,f=u===yc||u===_c,y=u===rr||u===Xr;if(f||y){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Oa(n)),g=f?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let _=p.image;return f&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Oa(n)),g=f?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,u){return u===yc?p.mapping=rr:u===_c&&(p.mapping=Xr),p}function l(p){let u=0,f=6;for(let y=0;y<f;y++)p[y]!==void 0&&u++;return u===f}function c(p){let u=p.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function LE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&is("WebGLRenderer: "+i+" extension not supported."),s}}}function DE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(f){let y=f.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function d(f){let y=f.index,g=f.attributes.position,x=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,S=g.count>=65535?wa:Sa,v=new S(Math.ceil(_/3)*6,1),E=v.array;if(y!==null){let m=y.array;x=y.version;for(let b=0,L=0;b<_;b+=3){let A=m[b+0],N=m[b+1],B=m[b+2];E[L++]=A,E[L++]=N,E[L++]=N,E[L++]=B,E[L++]=B,E[L++]=A}}else{x=g.version;for(let m=0,b=0;m<_;m+=3){let L=m+0,A=m+1,N=m+2;E[b++]=L,E[b++]=A,E[b++]=A,E[b++]=N,E[b++]=N,E[b++]=L}}v.version=x;let M=r.get(f);M&&t.remove(M),r.set(f,v)}function p(f){let y=r.get(f);if(y){let g=f.index;g!==null&&y.version<g.version&&d(f)}else d(f);return r.get(f)}function u(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function NE(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,d*o,u),e.update(p,i,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,u);let y=0;for(let g=0;g<u;g++)y+=p[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function UE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function FE(n,t,e){let i=new WeakMap,s=new an;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==d){let L=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],S=0;u===!0&&(S=1),f===!0&&(S=2),y===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*d),m=new Bl(M,v,E,d);m.type=Ai,m.needsUpdate=!0;let b=S*4;for(let A=0;A<d;A++){let N=g[A],B=x[A],k=_[A],V=v*E*4*A;for(let J=0;J<N.count;J++){let nt=J*b;u===!0&&(s.fromBufferAttribute(N,J),M[V+nt+0]=s.x,M[V+nt+1]=s.y,M[V+nt+2]=s.z,M[V+nt+3]=0),f===!0&&(s.fromBufferAttribute(B,J),M[V+nt+4]=s.x,M[V+nt+5]=s.y,M[V+nt+6]=s.z,M[V+nt+7]=0),y===!0&&(s.fromBufferAttribute(k,J),M[V+nt+8]=s.x,M[V+nt+9]=s.y,M[V+nt+10]=s.z,M[V+nt+11]=k.itemSize===4?s.w:1)}}p={count:d,texture:m,size:new bt(v,E)},i.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function OE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var BE={[fc]:"LINEAR_TONE_MAPPING",[dc]:"REINHARD_TONE_MAPPING",[pc]:"CINEON_TONE_MAPPING",[bo]:"ACES_FILMIC_TONE_MAPPING",[gc]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[mc]:"CUSTOM_TONE_MAPPING"};function kE(n,t,e,i,s,r){let o=new An(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let d=new Ia({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new ee(h,d),u=new _o(-1,1,1,-1,0,1),f=null,y=null,g=!1,x,_=null,S=[],v=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(M,m)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let m=o.width,b=o.height;S.length>0&&a===null&&(a=new An(m,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new An(m,b,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(A=>A.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new nr(m,b),r===!0&&(c.format=Gs,c.type=wo)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let A=0;A<S.length;A++){let N=S[A];N.setSize&&N.setSize(m,b),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Hs&&S.length===0)return!1;if(_=m,m!==null){let b=m.width,L=m.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Hs,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let L=o,A=a;for(let N=0;N<S.length;N++){let B=S[N];B.enabled!==!1&&(B.render(M,A,L,b),B.needsSwap!==!1&&(L=A,A=A===a?l:a))}if(f!==M.outputColorSpace||y!==M.toneMapping){f=M.outputColorSpace,y=M.toneMapping,d.defines={},Ne.getTransfer(f)===qe&&(d.defines.SRGB_TRANSFER="");let N=BE[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(_),M.render(p,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Ly=new Ei,Dy=new nr(1,1),Ny=new Vl(1),Uy=new Bl,Fy=new yu,Oy=new Gl,uy=[],fy=[],dy=new Float32Array(16),py=new Float32Array(9),my=new Float32Array(4);function ka(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=uy[s];if(r===void 0&&(r=new Float32Array(s),uy[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Wn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Lf(n,t){let e=fy[t];e===void 0&&(e=new Int32Array(t),fy[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function zE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function HE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;n.uniform2fv(this.addr,t),$n(e,t)}}function GE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;n.uniform3fv(this.addr,t),$n(e,t)}}function VE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;n.uniform4fv(this.addr,t),$n(e,t)}}function WE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Wn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,i))return;my.set(i),n.uniformMatrix2fv(this.addr,!1,my),$n(e,i)}}function $E(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Wn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,i))return;py.set(i),n.uniformMatrix3fv(this.addr,!1,py),$n(e,i)}}function XE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Wn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$n(e,t)}else{if(Wn(e,i))return;dy.set(i),n.uniformMatrix4fv(this.addr,!1,dy),$n(e,i)}}function qE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function YE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;n.uniform2iv(this.addr,t),$n(e,t)}}function ZE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;n.uniform3iv(this.addr,t),$n(e,t)}}function JE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;n.uniform4iv(this.addr,t),$n(e,t)}}function KE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;n.uniform2uiv(this.addr,t),$n(e,t)}}function QE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;n.uniform3uiv(this.addr,t),$n(e,t)}}function tT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;n.uniform4uiv(this.addr,t),$n(e,t)}}function Df(n){return n.version===0&&(n.compareFunction=om,n.needsUpdate=!0),n}function eT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Df(Dy):r=Ly,e.setTexture2D(t||r,s)}function nT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Fy,s)}function iT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Df(Ny):r=Oy,e.setTextureCube(t||r,s)}function sT(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Uy,s)}function rT(n){switch(n){case 5126:return zE;case 35664:return HE;case 35665:return GE;case 35666:return VE;case 35674:return WE;case 35675:return $E;case 35676:return XE;case 5124:case 35670:return qE;case 35667:case 35671:return YE;case 35668:case 35672:return ZE;case 35669:case 35673:return JE;case 5125:return KE;case 36294:return jE;case 36295:return QE;case 36296:return tT;case 35678:case 36198:case 36298:case 36306:case 35682:return eT;case 35679:case 36299:case 36307:return nT;case 35680:case 36300:case 36308:case 36293:return iT;case 36289:case 36303:case 36311:case 36292:return sT}}function oT(n,t){n.uniform1fv(this.addr,t)}function aT(n,t){let e=ka(t,this.size,2);n.uniform2fv(this.addr,e)}function lT(n,t){let e=ka(t,this.size,3);n.uniform3fv(this.addr,e)}function cT(n,t){let e=ka(t,this.size,4);n.uniform4fv(this.addr,e)}function hT(n,t){let e=ka(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function uT(n,t){let e=ka(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function fT(n,t){let e=ka(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function dT(n,t){n.uniform1iv(this.addr,t)}function pT(n,t){n.uniform2iv(this.addr,t)}function mT(n,t){n.uniform3iv(this.addr,t)}function gT(n,t){n.uniform4iv(this.addr,t)}function xT(n,t){n.uniform1uiv(this.addr,t)}function yT(n,t){n.uniform2uiv(this.addr,t)}function _T(n,t){n.uniform3uiv(this.addr,t)}function vT(n,t){n.uniform4uiv(this.addr,t)}function MT(n,t,e){let i=this.cache,s=t.length,r=Lf(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Df(Dy):o=Ly;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function bT(n,t,e){let i=this.cache,s=t.length,r=Lf(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Fy,r[o])}function ST(n,t,e){let i=this.cache,s=t.length,r=Lf(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Df(Ny):o=Oy;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function wT(n,t,e){let i=this.cache,s=t.length,r=Lf(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),$n(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Uy,r[o])}function ET(n){switch(n){case 5126:return oT;case 35664:return aT;case 35665:return lT;case 35666:return cT;case 35674:return hT;case 35675:return uT;case 35676:return fT;case 5124:case 35670:return dT;case 35667:case 35671:return pT;case 35668:case 35672:return mT;case 35669:case 35673:return gT;case 5125:return xT;case 36294:return yT;case 36295:return _T;case 36296:return vT;case 35678:case 36198:case 36298:case 36306:case 35682:return MT;case 35679:case 36299:case 36307:return bT;case 35680:case 36300:case 36308:case 36293:return ST;case 36289:case 36303:case 36311:case 36292:return wT}}var vm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rT(e.type)}},Mm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ET(e.type)}},bm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},xm=/(\w+)(\])?(\[|\.)?/g;function gy(n,t){n.seq.push(t),n.map[t.id]=t}function TT(n,t,e){let i=n.name,s=i.length;for(xm.lastIndex=0;;){let r=xm.exec(i),o=xm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){gy(e,c===void 0?new vm(a,n,t):new Mm(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new bm(a),gy(e,d)),e=d}}}var Fa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);TT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function xy(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var AT=37297,RT=0;function CT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var yy=new _e;function IT(n){Ne._getMatrix(yy,Ne.workingColorSpace,n);let t=`mat3( ${yy.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(n)){case Ul:return[t,"LinearTransferOETF"];case qe:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function _y(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+CT(n.getShaderSource(t),a)}else return r}function PT(n,t){let e=IT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var LT={[fc]:"Linear",[dc]:"Reinhard",[pc]:"Cineon",[bo]:"ACESFilmic",[gc]:"AgX",[xc]:"Neutral",[mc]:"Custom"};function DT(n,t){let e=LT[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rf=new X;function NT(){Ne.getLuminanceCoefficients(Rf);let n=Rf.x.toFixed(4),t=Rf.y.toFixed(4),e=Rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function UT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rc).join(`
`)}function FT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function OT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Rc(n){return n!==""}function vy(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function My(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var BT=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sm(n){return n.replace(BT,kT)}function kT(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Sm(e)}var zT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function by(n){return n.replace(zT,HT)}function HT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Sy(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var GT={[vo]:"SHADOWMAP_TYPE_PCF",[La]:"SHADOWMAP_TYPE_VSM"};function VT(n){return GT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var WT={[Xr]:"ENVMAP_MODE_REFRACTION"};function $T(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":WT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var XT={[uc]:"ENVMAP_BLENDING_MULTIPLY",[Bx]:"ENVMAP_BLENDING_MIX",[kx]:"ENVMAP_BLENDING_ADD"};function qT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":XT[n.combine]||"ENVMAP_BLENDING_NONE"}function YT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=VT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$T(e),d=qT(e),p=UT(e),u=FT(r),f=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Rc).join(`
`),g.length>0&&(g+=`
`)):(y=[Sy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rc).join(`
`),g=[Sy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hs?"#define TONE_MAPPING":"",e.toneMapping!==Hs?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Hs?DT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,PT("linearToOutputTexel",e.outputColorSpace),NT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rc).join(`
`)),o=Sm(o),o=vy(o,e),o=My(o,e),a=Sm(a),a=vy(a,e),a=My(a,e),o=by(o),a=by(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===lm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=x+y+o,S=x+g+a,v=xy(s,s.VERTEX_SHADER,_),E=xy(s,s.FRAGMENT_SHADER,S);s.attachShader(f,v),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",B=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(E)||"",V=N.trim(),J=B.trim(),nt=k.trim(),z=!0,W=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,v,E);else{let R=_y(s,v,"vertex"),F=_y(s,E,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+V+`
`+R+`
`+F)}else V!==""?he("WebGLProgram: Program Info Log:",V):(J===""||nt==="")&&(W=!1);W&&(A.diagnostics={runnable:z,programLog:V,vertexShader:{log:J,prefix:y},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(v),s.deleteShader(E),m=new Fa(s,f),b=OT(s,f)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(f,AT)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=RT++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=E,this}var ZT=0,wm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Em(t),e.set(t,i)),i}},Em=class{constructor(t){this.id=ZT++,this.code=t,this.usedTimes=0}};function JT(n){return n===qr||n===wc||n===Ec}function KT(n,t,e,i,s,r){let o=new kl,a=new wm,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function f(m,b,L,A,N,B){let k=A.fog,V=N.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?A.environment:null,nt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,z=t.get(m.envMap||J,nt),W=p[m.type],R=i.precision;m.precision!==null&&(R=i.getMaxPrecision(m.precision),R!==m.precision&&he("WebGLProgram.getParameters:",m.precision,"not supported, using",R,"instead."));let F=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,D=F!==void 0?F.length:0,G=0;V.morphAttributes.position!==void 0&&(G=1),V.morphAttributes.normal!==void 0&&(G=2),V.morphAttributes.color!==void 0&&(G=3);let et,Y,it,ct;if(W){let Rt=Ws[W];et=Rt.vertexShader,Y=Rt.fragmentShader}else{et=m.vertexShader,Y=m.fragmentShader;let Rt=a.getVertexShaderStage(m),Ht=a.getFragmentShaderStage(m);a.update(m,Rt,Ht),it=Rt.id,ct=Ht.id}let st=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Nt=N.isBatchedMesh===!0,Ot=!!m.map,Zt=!!m.matcap,ye=!!z,_t=ye&&z.isPMREMTexture===!0,Dt=!!m.aoMap,Lt=!!m.lightMap,Xt=!!m.bumpMap&&m.wireframe===!1,kt=!!m.normalMap,ae=!!m.displacementMap,$t=!!m.emissiveMap,te=!!m.metalnessMap,be=!!m.roughnessMap,Se=m.anisotropy>0,I=m.clearcoat>0,Mt=m.diffuseRoughness>0,ht=m.dispersion>0,Et=m.retroreflectivity>0,lt=m.iridescence>0,Gt=m.sheen>0,Tt=m.transmission>0,At=Se&&!!m.anisotropyMap,U=I&&!!m.clearcoatMap,T=I&&!!m.clearcoatNormalMap,Q=I&&!!m.clearcoatRoughnessMap,vt=Mt&&!!m.diffuseRoughnessMap,dt=lt&&!!m.iridescenceMap,Pt=lt&&!!m.iridescenceThicknessMap,Ut=Gt&&!!m.sheenColorMap,pt=Gt&&!!m.sheenRoughnessMap,mt=!!m.specularMap,Ft=!!m.specularColorMap,jt=!!m.specularIntensityMap,q=Tt&&!!m.transmissionMap,gt=Tt&&!!m.thicknessMap,It=!!m.gradientMap,O=!!m.alphaMap,H=m.alphaTest>0,$=!!m.alphaHash,tt=!!m.extensions,K=Hs;m.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(K=n.toneMapping);let xt=_t?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,yt={shaderID:W,shaderType:m.type,shaderName:m.name,vertexShader:et,fragmentShader:Y,defines:m.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:R,batching:Nt,batchingColor:Nt&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ne.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ot,matcap:Zt,envMap:ye,envMapMode:ye&&z.mapping,envMapPMREM:_t,envMapMaxLod:_t?xt.length-1:null,envMapSize:_t?xt[0].width:null,aoMap:Dt,lightMap:Lt,bumpMap:Xt,normalMap:kt,displacementMap:ae,emissiveMap:$t,normalMapObjectSpace:kt&&m.normalMapType===Gx,normalMapTangentSpace:kt&&m.normalMapType===Na,packedNormalMap:kt&&m.normalMapType===Na&&JT(m.normalMap.format),metalnessMap:te,roughnessMap:be,anisotropy:Se,anisotropyMap:At,clearcoat:I,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:Q,diffuseRoughness:Mt,diffuseRoughnessMap:vt,dispersion:ht,retroreflection:Et,iridescence:lt,iridescenceMap:dt,iridescenceThicknessMap:Pt,sheen:Gt,sheenColorMap:Ut,sheenRoughnessMap:pt,specularMap:mt,specularColorMap:Ft,specularIntensityMap:jt,transmission:Tt,transmissionMap:q,thicknessMap:gt,gradientMap:It,opaque:m.transparent===!1&&m.blending===$r&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:H,alphaHash:$,combine:m.combine,mapUv:Ot&&u(m.map.channel),aoMapUv:Dt&&u(m.aoMap.channel),lightMapUv:Lt&&u(m.lightMap.channel),bumpMapUv:Xt&&u(m.bumpMap.channel),normalMapUv:kt&&u(m.normalMap.channel),displacementMapUv:ae&&u(m.displacementMap.channel),emissiveMapUv:$t&&u(m.emissiveMap.channel),metalnessMapUv:te&&u(m.metalnessMap.channel),roughnessMapUv:be&&u(m.roughnessMap.channel),anisotropyMapUv:At&&u(m.anisotropyMap.channel),clearcoatMapUv:U&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:pt&&u(m.sheenRoughnessMap.channel),specularMapUv:mt&&u(m.specularMap.channel),specularColorMapUv:Ft&&u(m.specularColorMap.channel),specularIntensityMapUv:jt&&u(m.specularIntensityMap.channel),transmissionMapUv:q&&u(m.transmissionMap.channel),thicknessMapUv:gt&&u(m.thicknessMap.channel),alphaMapUv:O&&u(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(kt||Se),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Ot||O),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&kt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:D,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Ot&&m.map.isVideoTexture===!0&&Ne.getTransfer(m.map.colorSpace)===qe,decodeVideoTextureEmissive:$t&&m.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(m.emissiveMap.colorSpace)===qe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===$e,flipSided:m.side===Hn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:tt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&m.extensions.multiDraw===!0||Nt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function y(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(g(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function _(m){let b=p[m.type],L;if(b){let A=Ws[b];L=lr.clone(A.uniforms)}else L=m.uniforms;return L}function S(m,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new YT(n,b,m,s),c.push(L),h.set(b,L)),L}function v(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function jT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function QT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function wy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ey(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,f,y,g,x){let _=n[t];return _===void 0?(_={id:p.id,object:p,geometry:u,material:f,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:g,group:x},n[t]=_):(_.id=p.id,_.object=p,_.geometry=u,_.material=f,_.materialVariant=o(p),_.groupOrder=y,_.renderOrder=p.renderOrder,_.z=g,_.group=x),t++,_}function l(p,u,f,y,g,x,_){_.reversedDepth===!0&&(g=-g);let S=a(p,u,f,y,g,x);f.transmission>0?i.push(S):f.transparent===!0?s.push(S):e.push(S)}function c(p,u,f,y,g,x){let _=a(p,u,f,y,g,x);f.transmission>0?i.unshift(_):f.transparent===!0?s.unshift(_):e.unshift(_)}function h(p,u){e.length>1&&e.sort(p||QT),i.length>1&&i.sort(u||wy),s.length>1&&s.sort(u||wy)}function d(){for(let p=t,u=n.length;p<u;p++){let f=n[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function t2(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Ey,n.set(i,[o])):s>=r.length?(o=new Ey,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function e2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new wt};break;case"SpotLight":e={position:new X,direction:new X,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function n2(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var i2=0;function s2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function r2(n){let t=new e2,e=n2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new We,o=new We;function a(c){let h=0,d=0,p=0,u=0,f=0,y=0,g=0,x=0,_=0,S=0,v=0,E=0,M=0,m=0,b=0,L=0;c.sort(s2);for(let N=0,B=c.length;N<B;N++){let k=c[N],V=k.color,J=k.intensity,nt=k.distance,z=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===qr?z=k.shadow.map.texture:z=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*J,d+=V.g*J,p+=V.b*J;else if(k.isSunLight){let W=t.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let R=k.shadow,F=e.get(k);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),i.sunShadow[f]=F,i.sunShadowMap[f]=z;let D=R.getViewportCount();for(let G=0;G<D;G++)i.sunShadowMatrix[y+G]=R.getMatrix(G),i.sunShadowCascade[y+G]=R._cascadeData[G];y+=D,f++}i.sun[u]=W,u++}else if(k.isDirectionalLight){let W=t.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let R=k.shadow,F=e.get(k);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,i.directionalShadow[g]=F,i.directionalShadowMap[g]=z,i.directionalShadowMatrix[g]=k.shadow.matrix,E++}i.directional[g]=W,g++}else if(k.isSpotLight){let W=t.get(k);W.position.setFromMatrixPosition(k.matrixWorld),W.color.copy(V).multiplyScalar(J),W.distance=nt,W.coneCos=Math.cos(k.angle),W.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),W.decay=k.decay,i.spot[_]=W;let R=k.shadow;if(k.map&&(i.spotLightMap[b]=k.map,b++,R.updateMatrices(k),k.castShadow&&L++),i.spotLightMatrix[_]=R.matrix,k.castShadow){let F=e.get(k);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,i.spotShadow[_]=F,i.spotShadowMap[_]=z,m++}_++}else if(k.isRectAreaLight){let W=t.get(k);W.color.copy(V).multiplyScalar(J),W.halfWidth.set(k.width*.5,0,0),W.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=W,S++}else if(k.isPointLight){let W=t.get(k);if(W.color.copy(k.color).multiplyScalar(k.intensity),W.distance=k.distance,W.decay=k.decay,k.castShadow){let R=k.shadow,F=e.get(k);F.shadowIntensity=R.intensity,F.shadowBias=R.bias,F.shadowNormalBias=R.normalBias,F.shadowRadius=R.radius,F.shadowMapSize=R.mapSize,F.shadowCameraNear=R.camera.near,F.shadowCameraFar=R.camera.far,i.pointShadow[x]=F,i.pointShadowMap[x]=z,i.pointShadowMatrix[x]=k.shadow.matrix,M++}i.point[x]=W,x++}else if(k.isHemisphereLight){let W=t.get(k);W.skyColor.copy(k.color).multiplyScalar(J),W.groundColor.copy(k.groundColor).multiplyScalar(J),i.hemi[v]=W,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let A=i.hash;(A.sunLength!==u||A.directionalLength!==g||A.pointLength!==x||A.spotLength!==_||A.rectAreaLength!==S||A.hemiLength!==v||A.numSunShadows!==f||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==m||A.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=x,i.hemi.length=v,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,A.sunLength=u,A.directionalLength=g,A.pointLength=x,A.spotLength=_,A.rectAreaLength=S,A.hemiLength=v,A.numSunShadows=f,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=m,A.numSpotMaps=b,i.version=i2++)}function l(c,h){let d=0,p=0,u=0,f=0,y=0,g=0,x=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),d++}else if(v.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(v.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(v.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Ty(n){let t=new r2(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function o2(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ty(n),t.set(s,[a])):r>=o.length?(a=new Ty(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var a2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,l2=`uniform sampler2D shadow_pass;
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
}`,c2=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],h2=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Ay=new We,Ac=new X,ym=new X;function u2(n,t,e){let i=new Fr,s=new bt,r=new bt,o=new an,a=new Ru,l=new Cu,c={},h=e.maxTextureSize,d={[Wr]:Hn,[Hn]:Wr,[$e]:$e},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:a2,fragmentShader:l2}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new Me;f.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ee(f,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vo;let x=this.type;this.render=function(M,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===_x&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vo);let L=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),B=n.state;B.setBlending(sr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let k=x!==this.type;k&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=M.length;V<J;V++){let nt=M[V],z=nt.shadow;if(z===void 0){he("WebGLShadowMap:",nt,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let W=z.getFrameExtents();s.multiply(W),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,z.mapSize.y=r.y));let R=n.state.buffers.depth.getReversed();if(z.camera._reversedDepth=R,z.map===null||k===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===La){if(nt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new An(s.x,s.y,{format:qr,type:Vn,minFilter:wi,magFilter:wi,generateMipmaps:!1}),z.map.texture.name=nt.name+".shadowMap",z.map.depthTexture=new nr(s.x,s.y,Ai),z.map.depthTexture.name=nt.name+".shadowMapDepth",z.map.depthTexture.format=Os,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n}else nt.isPointLight?(z.map=new Cc(s.x),z.map.depthTexture=new Vl(s.x,ys)):(z.map=new An(s.x,s.y),z.map.depthTexture=new nr(s.x,s.y,ys)),z.map.depthTexture.name=nt.name+".shadowMap",z.map.depthTexture.format=Os,this.type===vo?(z.map.depthTexture.compareFunction=R?rm:sm,z.map.depthTexture.minFilter=wi,z.map.depthTexture.magFilter=wi):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_n,z.map.depthTexture.magFilter=_n);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let F=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();nt.isPointLight!==!0&&z.updateMatrices(nt,b);let D=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:b.layers;for(let G=0;G<F;G++){let et=z.getCamera(G);if(nt.isPointLight){let Y=z.camera,it=z.matrix,ct=nt.distance||Y.far;ct!==Y.far&&(Y.far=ct,Y.updateProjectionMatrix()),Ac.setFromMatrixPosition(nt.matrixWorld),Y.position.copy(Ac),ym.copy(Y.position),ym.add(c2[G]),Y.up.copy(h2[G]),Y.lookAt(ym),Y.updateMatrixWorld(),it.makeTranslation(-Ac.x,-Ac.y,-Ac.z),Ay.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Ay,Y.coordinateSystem,Y.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)n.setRenderTarget(z.map,G),n.clear();else{G===0&&(n.setRenderTarget(z.map),n.clear());let Y=z.getViewport(G);o.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),B.viewport(o)}i=z.getFrustum(G),v(m,b,et,nt,D,this.type)}z.isPointLightShadow!==!0&&this.type===La&&_(z,b),z.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(L,A,N)};function _(M,m){let b=t.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new An(s.x,s.y,{format:qr,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,b,p,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,b,u,y,null)}function S(M,m,b,L){let A=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=b.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let B=A.uuid,k=m.uuid,V=c[B];V===void 0&&(V={},c[B]=V);let J=V[k];J===void 0&&(J=A.clone(),V[k]=J,m.addEventListener("dispose",E)),A=J}if(A.visible=m.visible,A.wireframe=m.wireframe,L===La?A.side=m.shadowSide!==null?m.shadowSide:m.side:A.side=m.shadowSide!==null?m.shadowSide:d[m.side],A.alphaMap=m.alphaMap,A.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,A.map=m.map,A.clipShadows=m.clipShadows,A.clippingPlanes=m.clippingPlanes,A.clipIntersection=m.clipIntersection,A.displacementMap=m.displacementMap,A.displacementScale=m.displacementScale,A.displacementBias=m.displacementBias,A.wireframeLinewidth=m.wireframeLinewidth,A.linewidth=m.linewidth,b.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let B=n.properties.get(A);B.light=b}return A}function v(M,m,b,L,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===La)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let V=t.update(M),J=M.material;if(Array.isArray(J)){let nt=V.groups;for(let z=0,W=nt.length;z<W;z++){let R=nt[z],F=J[R.materialIndex];if(F&&F.visible){let D=S(M,F,L,N);M.onBeforeShadow(n,M,m,b,V,D,R),n.renderBufferDirect(b,null,V,D,M,R),M.onAfterShadow(n,M,m,b,V,D,R)}}}else if(J.visible){let nt=S(M,J,L,N);M.onBeforeShadow(n,M,m,b,V,nt,null),n.renderBufferDirect(b,null,V,nt,M,null),M.onAfterShadow(n,M,m,b,V,nt,null)}}let k=M.children;for(let V=0,J=k.length;V<J;V++)v(k[V],m,b,L,A,N)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],A=M.target.uuid;A in L&&(L[A].dispose(),delete L[A])}}}function f2(n,t){function e(){let q=!1,gt=new an,It=null,O=new an(0,0,0,0);return{setMask:function(H){It!==H&&!q&&(n.colorMask(H,H,H,H),It=H)},setLocked:function(H){q=H},setClear:function(H,$,tt,K,xt){xt===!0&&(H*=K,$*=K,tt*=K),gt.set(H,$,tt,K),O.equals(gt)===!1&&(n.clearColor(H,$,tt,K),O.copy(gt))},reset:function(){q=!1,It=null,O.set(-1,0,0,0)}}}function i(){let q=!1,gt=!1,It=null,O=null,H=null;return{setReversed:function($){if(gt!==$){let tt=t.get("EXT_clip_control");$?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),gt=$;let K=H;H=null,this.setClear(K)}},getReversed:function(){return gt},setTest:function($){$?rt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function($){It!==$&&!q&&(n.depthMask($),It=$)},setFunc:function($){if(gt&&($=jx[$]),O!==$){switch($){case au:n.depthFunc(n.NEVER);break;case lu:n.depthFunc(n.ALWAYS);break;case cu:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case hu:n.depthFunc(n.EQUAL);break;case uu:n.depthFunc(n.GEQUAL);break;case fu:n.depthFunc(n.GREATER);break;case du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=$}},setLocked:function($){q=$},setClear:function($){H!==$&&(H=$,gt&&($=1-$),n.clearDepth($))},reset:function(){q=!1,It=null,O=null,H=null,gt=!1}}}function s(){let q=!1,gt=null,It=null,O=null,H=null,$=null,tt=null,K=null,xt=null;return{setTest:function(yt){q||(yt?rt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(yt){gt!==yt&&!q&&(n.stencilMask(yt),gt=yt)},setFunc:function(yt,Rt,Ht){(It!==yt||O!==Rt||H!==Ht)&&(n.stencilFunc(yt,Rt,Ht),It=yt,O=Rt,H=Ht)},setOp:function(yt,Rt,Ht){($!==yt||tt!==Rt||K!==Ht)&&(n.stencilOp(yt,Rt,Ht),$=yt,tt=Rt,K=Ht)},setLocked:function(yt){q=yt},setClear:function(yt){xt!==yt&&(n.clearStencil(yt),xt=yt)},reset:function(){q=!1,gt=null,It=null,O=null,H=null,$=null,tt=null,K=null,xt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,f=[],y=null,g=!1,x=null,_=null,S=null,v=null,E=null,M=null,m=null,b=new wt(0,0,0),L=0,A=!1,N=null,B=null,k=null,V=null,J=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,W=0,R=n.getParameter(n.VERSION);R.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(R)[1]),z=W>=1):R.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(R)[1]),z=W>=2);let F=null,D={},G=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),Y=new an().fromArray(G),it=new an().fromArray(et);function ct(q,gt,It,O){let H=new Uint8Array(4),$=n.createTexture();n.bindTexture(q,$),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<It;tt++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(gt,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,H):n.texImage2D(gt+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,H);return $}let st={};st[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(xa),kt(!1),ae($p),rt(n.CULL_FACE),Lt(sr);function rt(q){h[q]!==!0&&(n.enable(q),h[q]=!0)}function St(q){h[q]!==!1&&(n.disable(q),h[q]=!1)}function Nt(q,gt){return q===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===gt&&p[n.READ_FRAMEBUFFER]===gt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,gt),p[n.DRAW_FRAMEBUFFER]=gt,p[n.READ_FRAMEBUFFER]=gt,!0):p[q]===gt?!1:(n.bindFramebuffer(q,gt),p[q]=gt,!0)}function Ot(q){return q===n.FRAMEBUFFER&&(q=n.DRAW_FRAMEBUFFER),p[q]||null}function Zt(q,gt){let It=f,O=!1;if(q){It=u.get(gt),It===void 0&&(It=[],u.set(gt,It));let H=q.textures;if(It.length!==H.length||It[0]!==n.COLOR_ATTACHMENT0){for(let $=0,tt=H.length;$<tt;$++)It[$]=n.COLOR_ATTACHMENT0+$;It.length=H.length,O=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,O=!0);O&&n.drawBuffers(It)}function ye(q){return y!==q?(n.useProgram(q),y=q,!0):!1}let _t={[Mo]:n.FUNC_ADD,[Mx]:n.FUNC_SUBTRACT,[bx]:n.FUNC_REVERSE_SUBTRACT};_t[Sx]=n.MIN,_t[wx]=n.MAX;let Dt={[Ex]:n.ZERO,[Tx]:n.ONE,[Ax]:n.SRC_COLOR,[Yp]:n.SRC_ALPHA,[Dx]:n.SRC_ALPHA_SATURATE,[Px]:n.DST_COLOR,[Cx]:n.DST_ALPHA,[Rx]:n.ONE_MINUS_SRC_COLOR,[Zp]:n.ONE_MINUS_SRC_ALPHA,[Lx]:n.ONE_MINUS_DST_COLOR,[Ix]:n.ONE_MINUS_DST_ALPHA,[Nx]:n.CONSTANT_COLOR,[Ux]:n.ONE_MINUS_CONSTANT_COLOR,[Fx]:n.CONSTANT_ALPHA,[Ox]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(q,gt,It,O,H,$,tt,K,xt,yt){if(q===sr){g===!0&&(St(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),q!==vx){if(q!==x||yt!==A){if((_!==Mo||E!==Mo)&&(n.blendEquation(n.FUNC_ADD),_=Mo,E=Mo),yt)switch(q){case $r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFunc(n.ONE,n.ONE);break;case Xp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case qp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",q);break}else switch(q){case $r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Xp:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qp:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",q);break}S=null,v=null,M=null,m=null,b.set(0,0,0),L=0,x=q,A=yt}return}H=H||gt,$=$||It,tt=tt||O,(gt!==_||H!==E)&&(n.blendEquationSeparate(_t[gt],_t[H]),_=gt,E=H),(It!==S||O!==v||$!==M||tt!==m)&&(n.blendFuncSeparate(Dt[It],Dt[O],Dt[$],Dt[tt]),S=It,v=O,M=$,m=tt),(K.equals(b)===!1||xt!==L)&&(n.blendColor(K.r,K.g,K.b,xt),b.copy(K),L=xt),x=q,A=!1}function Xt(q,gt){q.side===$e?St(n.CULL_FACE):rt(n.CULL_FACE);let It=q.side===Hn;gt&&(It=!It),kt(It),q.blending===$r&&q.transparent===!1?Lt(sr):Lt(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),r.setMask(q.colorWrite);let O=q.stencilWrite;a.setTest(O),O&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),te(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(q){N!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),N=q)}function ae(q){q!==xx?(rt(n.CULL_FACE),q!==B&&(q===$p?n.cullFace(n.BACK):q===yx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),B=q}function $t(q){q!==k&&(z&&n.lineWidth(q),k=q)}function te(q,gt,It){q?(rt(n.POLYGON_OFFSET_FILL),(V!==gt||J!==It)&&(V=gt,J=It,o.getReversed()&&(gt=-gt,It=-It),n.polygonOffset(gt,It))):St(n.POLYGON_OFFSET_FILL)}function be(q){q?rt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Se(q){q===void 0&&(q=n.TEXTURE0+nt-1),F!==q&&(n.activeTexture(q),F=q)}function I(q,gt,It){It===void 0&&(F===null?It=n.TEXTURE0+nt-1:It=F);let O=D[It];O===void 0&&(O={type:void 0,texture:void 0},D[It]=O),(O.type!==q||O.texture!==gt)&&(F!==It&&(n.activeTexture(It),F=It),n.bindTexture(q,gt||st[q]),O.type=q,O.texture=gt)}function Mt(){let q=D[F];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ht(){try{n.compressedTexImage2D(...arguments)}catch(q){fe("WebGLState:",q)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(q){fe("WebGLState:",q)}}function lt(){try{n.texSubImage2D(...arguments)}catch(q){fe("WebGLState:",q)}}function Gt(){try{n.texSubImage3D(...arguments)}catch(q){fe("WebGLState:",q)}}function Tt(){try{n.compressedTexSubImage2D(...arguments)}catch(q){fe("WebGLState:",q)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(q){fe("WebGLState:",q)}}function U(){try{n.texStorage2D(...arguments)}catch(q){fe("WebGLState:",q)}}function T(){try{n.texStorage3D(...arguments)}catch(q){fe("WebGLState:",q)}}function Q(){try{n.texImage2D(...arguments)}catch(q){fe("WebGLState:",q)}}function vt(){try{n.texImage3D(...arguments)}catch(q){fe("WebGLState:",q)}}function dt(q){return d[q]!==void 0?d[q]:n.getParameter(q)}function Pt(q,gt){d[q]!==gt&&(n.pixelStorei(q,gt),d[q]=gt)}function Ut(q){Y.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),Y.copy(q))}function pt(q){it.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),it.copy(q))}function mt(q,gt){let It=c.get(gt);It===void 0&&(It=new WeakMap,c.set(gt,It));let O=It.get(q);O===void 0&&(O=n.getUniformBlockIndex(gt,q.name),n.uniformBlockBinding(gt,O,O),It.set(q,O))}function Ft(q,gt,It){let H=c.get(gt).get(q);l[H]!==It&&(n.bindBufferBase(n.UNIFORM_BUFFER,H,It),l[H]=It)}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},F=null,D={},p={},l={},u=new WeakMap,f=[],y=null,g=!1,x=null,_=null,S=null,v=null,E=null,M=null,m=null,b=new wt(0,0,0),L=0,A=!1,N=null,B=null,k=null,V=null,J=null,Y.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:St,bindFramebuffer:Nt,getBoundFramebuffer:Ot,drawBuffers:Zt,useProgram:ye,setBlending:Lt,setMaterial:Xt,setFlipSided:kt,setCullFace:ae,setLineWidth:$t,setPolygonOffset:te,setScissorTest:be,activeTexture:Se,bindTexture:I,unbindTexture:Mt,compressedTexImage2D:ht,compressedTexImage3D:Et,texImage2D:Q,texImage3D:vt,pixelStorei:Pt,getParameter:dt,updateUBOMapping:mt,uniformBlockBinding:Ft,texStorage2D:U,texStorage3D:T,texSubImage2D:lt,texSubImage3D:Gt,compressedTexSubImage2D:Tt,compressedTexSubImage3D:At,scissor:Ut,viewport:pt,reset:jt}}function d2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,d=new Set,p,u=new WeakMap,f=new Set,y=new FinalizationRegistry(U=>f.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,T){return g?new OffscreenCanvas(U,T):Fl("canvas")}function _(U,T,Q){let vt=1,dt=At(U);if((dt.width>Q||dt.height>Q)&&(vt=Q/Math.max(dt.width,dt.height)),vt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Pt=Math.floor(vt*dt.width),Ut=Math.floor(vt*dt.height);p===void 0&&(p=x(Pt,Ut));let pt=T?x(Pt,Ut):p;return pt.width=Pt,pt.height=Ut,pt.getContext("2d").drawImage(U,0,0,Pt,Ut),he("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Pt+"x"+Ut+")."),pt}else return"data"in U&&he("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),U;return U}function S(U){return U.type===Ai&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function v(U){n.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,T,Q,vt,dt,Pt=!1){if(U!==null){if(n[U]!==void 0)return n[U];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ut;vt&&(Ut=t.get("EXT_texture_norm16"),Ut||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pt=T;if(T===n.RED&&(Q===n.FLOAT&&(pt=n.R32F),Q===n.HALF_FLOAT&&(pt=n.R16F),Q===n.UNSIGNED_BYTE&&(pt=n.R8),Q===n.UNSIGNED_SHORT&&Ut&&(pt=Ut.R16_EXT),Q===n.SHORT&&Ut&&(pt=Ut.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(pt=n.R8UI),Q===n.UNSIGNED_SHORT&&(pt=n.R16UI),Q===n.UNSIGNED_INT&&(pt=n.R32UI),Q===n.BYTE&&(pt=n.R8I),Q===n.SHORT&&(pt=n.R16I),Q===n.INT&&(pt=n.R32I)),T===n.RG&&(Q===n.FLOAT&&(pt=n.RG32F),Q===n.HALF_FLOAT&&(pt=n.RG16F),Q===n.UNSIGNED_BYTE&&(pt=n.RG8),Q===n.UNSIGNED_SHORT&&Ut&&(pt=Ut.RG16_EXT),Q===n.SHORT&&Ut&&(pt=Ut.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(pt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(pt=n.RG16UI),Q===n.UNSIGNED_INT&&(pt=n.RG32UI),Q===n.BYTE&&(pt=n.RG8I),Q===n.SHORT&&(pt=n.RG16I),Q===n.INT&&(pt=n.RG32I)),T===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(pt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(pt=n.RGB16UI),Q===n.UNSIGNED_INT&&(pt=n.RGB32UI),Q===n.BYTE&&(pt=n.RGB8I),Q===n.SHORT&&(pt=n.RGB16I),Q===n.INT&&(pt=n.RGB32I)),T===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(pt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(pt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(pt=n.RGBA32UI),Q===n.BYTE&&(pt=n.RGBA8I),Q===n.SHORT&&(pt=n.RGBA16I),Q===n.INT&&(pt=n.RGBA32I)),T===n.RGB&&(Q===n.UNSIGNED_SHORT&&Ut&&(pt=Ut.RGB16_EXT),Q===n.SHORT&&Ut&&(pt=Ut.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(pt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(pt=n.R11F_G11F_B10F)),T===n.RGBA){let mt=Pt?Ul:Ne.getTransfer(dt);Q===n.FLOAT&&(pt=n.RGBA32F),Q===n.HALF_FLOAT&&(pt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(pt=mt===qe?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&Ut&&(pt=Ut.RGBA16_EXT),Q===n.SHORT&&Ut&&(pt=Ut.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(pt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(pt=n.RGB5_A1)}return(pt===n.R16F||pt===n.R32F||pt===n.RG16F||pt===n.RG32F||pt===n.RGBA16F||pt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),pt}function m(U,T){let Q;return U?T===null||T===ys||T===wo?Q=n.DEPTH24_STENCIL8:T===Ai?Q=n.DEPTH32F_STENCIL8:T===Da&&(Q=n.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ys||T===wo?Q=n.DEPTH_COMPONENT24:T===Ai?Q=n.DEPTH_COMPONENT32F:T===Da&&(Q=n.DEPTH_COMPONENT16),Q}function b(U,T){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==_n&&U.minFilter!==wi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function L(U){let T=new WeakRef(U);i.get(U).__ref=T,f.add(T),y.register(U,T,T)}function A(U){let T=i.get(U).__ref;T!==void 0&&(f.delete(T),y.unregister(T))}function N(U){k(U.target)}function B(U){V(U.target)}function k(U){U.removeEventListener("dispose",N),A(U),nt(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&d.delete(U)}function V(U){U.removeEventListener("dispose",B),A(U),W(U)}function J(){for(let U of f){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):k(T))}f.clear(),d.clear()}function nt(U){let T=i.get(U);if(T.__webglInit===void 0)return;let Q=U.source,vt=u.get(Q);if(vt){let dt=vt[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&z(U),Object.keys(vt).length===0&&u.delete(Q)}i.remove(U)}function z(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let Q=U.source,vt=u.get(Q);delete vt[T.__cacheKey],o.memory.textures--}function W(U){let T=i.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&k(Q),U.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let Pt=0;Pt<T.__webglFramebuffer[dt].length;Pt++)n.deleteFramebuffer(T.__webglFramebuffer[dt][Pt]);else n.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)n.deleteFramebuffer(T.__webglFramebuffer[dt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let vt=U.textures;for(let dt=0,Pt=vt.length;dt<Pt;dt++){let Ut=i.get(vt[dt]);Ut.__webglTexture&&(n.deleteTexture(Ut.__webglTexture),o.memory.textures--),i.remove(vt[dt])}i.remove(U)}let R=0;function F(){R=0}function D(){return R}function G(U){R=U}function et(){let U=R;return U>=s.maxTextures&&he("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),R+=1,U}function Y(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function it(U,T){let Q=i.get(U);if(U.isVideoTexture&&Gt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let vt=U.image;if(vt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Q,U,T);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+T)}function ct(U,T){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Lt(Q,U,T);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+T)}function st(U,T){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Lt(Q,U,T);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+T)}function rt(U,T){let Q=i.get(U);if(U.version>0&&Q.__version!==U.version){Xt(Q,U,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+T)}let St={[Nr]:n.REPEAT,[Us]:n.CLAMP_TO_EDGE,[pu]:n.MIRRORED_REPEAT},Nt={[_n]:n.NEAREST,[Hu]:n.NEAREST_MIPMAP_NEAREST,[Kp]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[zx]:n.LINEAR_MIPMAP_NEAREST,[So]:n.LINEAR_MIPMAP_LINEAR},Ot={[Wx]:n.NEVER,[om]:n.ALWAYS,[$x]:n.LESS,[sm]:n.LEQUAL,[Xx]:n.EQUAL,[rm]:n.GEQUAL,[qx]:n.GREATER,[Yx]:n.NOTEQUAL};function Zt(U,T){let Q=T.magFilter,vt=T.minFilter;if(T.type===Ai&&T.format!==Os&&T.format!==Gs&&t.has("OES_texture_float_linear")===!1&&((Q!==_n||vt!==_n&&vt!==Hu)&&is("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=_n,vt=vt!==_n&&vt!==wi&&T.mipmaps.length>0?Hu:_n),n.texParameteri(U,n.TEXTURE_WRAP_S,St[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,St[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,St[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Nt[Q]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Nt[vt]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Ot[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==Kp&&T.minFilter!==So||T.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let dt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,dt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ye(U,T){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",N),L(T));let vt=T.source,dt=u.get(vt);dt===void 0&&(dt={},u.set(vt,dt));let Pt=Y(T);if(Pt!==U.__cacheKey){dt[Pt]===void 0&&(dt[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),dt[Pt].usedTimes++;let Ut=dt[U.__cacheKey];Ut!==void 0&&(dt[U.__cacheKey].usedTimes--,Ut.usedTimes===0&&z(T)),U.__cacheKey=Pt,U.__webglTexture=dt[Pt].texture}return Q}function _t(U,T,Q){return Math.floor(Math.floor(U/Q)/T)}function Dt(U,T,Q,vt){let Pt=U.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Q,vt,T.data);else{Pt.sort((jt,q)=>jt.start-q.start);let Ut=0;for(let jt=1;jt<Pt.length;jt++){let q=Pt[Ut],gt=Pt[jt],It=q.start+q.count,O=_t(gt.start,T.width,4),H=_t(q.start,T.width,4);gt.start<=It+1&&O===H&&_t(gt.start+gt.count-1,T.width,4)===O?q.count=Math.max(q.count,gt.start+gt.count-q.start):(++Ut,Pt[Ut]=gt)}Pt.length=Ut+1;let pt=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let jt=0,q=Pt.length;jt<q;jt++){let gt=Pt[jt],It=Math.floor(gt.start/4),O=Math.ceil(gt.count/4),H=It%T.width,$=Math.floor(It/T.width),tt=O,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,H),e.pixelStorei(n.UNPACK_SKIP_ROWS,$),e.texSubImage2D(n.TEXTURE_2D,0,H,$,tt,K,Q,vt,T.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,pt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ft)}}function Lt(U,T,Q){let vt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=n.TEXTURE_3D);let dt=ye(U,T),Pt=T.source;e.bindTexture(vt,U.__webglTexture,n.TEXTURE0+Q);let Ut=i.get(Pt);if(Pt.version!==Ut.__version||dt===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let K=Ne.getPrimaries(Ne.workingColorSpace),xt=T.colorSpace===or?null:Ne.getPrimaries(T.colorSpace),yt=T.colorSpace===or||K===xt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=_(T.image,!1,s.maxTextureSize);mt=Tt(T,mt);let Ft=r.convert(T.format,T.colorSpace),jt=r.convert(T.type),q=M(T.internalFormat,Ft,jt,T.normalized,T.colorSpace,T.isVideoTexture);Zt(vt,T);let gt,It=T.mipmaps,O=T.isVideoTexture!==!0,H=Ut.__version===void 0||dt===!0,$=Pt.dataReady,tt=b(T,mt);if(T.isDepthTexture)q=m(T.format===Gs,T.type),H&&(O?e.texStorage2D(n.TEXTURE_2D,1,q,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,q,mt.width,mt.height,0,Ft,jt,null));else if(T.isDataTexture)if(It.length>0){O&&H&&e.texStorage2D(n.TEXTURE_2D,tt,q,It[0].width,It[0].height);for(let K=0,xt=It.length;K<xt;K++)gt=It[K],O?$&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,gt.width,gt.height,Ft,jt,gt.data):e.texImage2D(n.TEXTURE_2D,K,q,gt.width,gt.height,0,Ft,jt,gt.data);T.generateMipmaps=!1}else O?(H&&e.texStorage2D(n.TEXTURE_2D,tt,q,mt.width,mt.height),$&&Dt(T,mt,Ft,jt)):e.texImage2D(n.TEXTURE_2D,0,q,mt.width,mt.height,0,Ft,jt,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&H&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,q,It[0].width,It[0].height,mt.depth);for(let K=0,xt=It.length;K<xt;K++)if(gt=It[K],T.format!==_s)if(Ft!==null)if(O){if($)if(T.layerUpdates.size>0){let yt=gm(gt.width,gt.height,T.format,T.type);for(let Rt of T.layerUpdates){let Ht=gt.data.subarray(Rt*yt/gt.data.BYTES_PER_ELEMENT,(Rt+1)*yt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Rt,gt.width,gt.height,1,Ft,Ht)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,gt.width,gt.height,mt.depth,Ft,gt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,q,gt.width,gt.height,mt.depth,0,gt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?$&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,gt.width,gt.height,mt.depth,Ft,jt,gt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,q,gt.width,gt.height,mt.depth,0,Ft,jt,gt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&H&&e.texStorage2D(n.TEXTURE_2D,tt,q,It[0].width,It[0].height);for(let K=0,xt=It.length;K<xt;K++)gt=It[K],T.format!==_s?Ft!==null?O?$&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,gt.width,gt.height,Ft,gt.data):e.compressedTexImage2D(n.TEXTURE_2D,K,q,gt.width,gt.height,0,gt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?$&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,gt.width,gt.height,Ft,jt,gt.data):e.texImage2D(n.TEXTURE_2D,K,q,gt.width,gt.height,0,Ft,jt,gt.data)}else if(T.isDataArrayTexture)if(O){if(H&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,q,mt.width,mt.height,mt.depth),$)if(T.layerUpdates.size>0){let K=gm(mt.width,mt.height,T.format,T.type);for(let xt of T.layerUpdates){let yt=mt.data.subarray(xt*K/mt.data.BYTES_PER_ELEMENT,(xt+1)*K/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xt,mt.width,mt.height,1,Ft,jt,yt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Ft,jt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,q,mt.width,mt.height,mt.depth,0,Ft,jt,mt.data);else if(T.isData3DTexture)O?(H&&e.texStorage3D(n.TEXTURE_3D,tt,q,mt.width,mt.height,mt.depth),$&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Ft,jt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,q,mt.width,mt.height,mt.depth,0,Ft,jt,mt.data);else if(T.isFramebufferTexture){if(H)if(O)e.texStorage2D(n.TEXTURE_2D,tt,q,mt.width,mt.height);else{let K=mt.width,xt=mt.height;for(let yt=0;yt<tt;yt++)e.texImage2D(n.TEXTURE_2D,yt,q,K,xt,0,Ft,jt,null),K>>=1,xt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let K=n.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==K){K.appendChild(mt),d.add(T),K.onpaint=Ht=>{let ve=Ht.changedElements;for(let en of d)ve.includes(en.image)&&(en.needsUpdate=!0)},K.requestPaint();return}let xt;try{xt=K.getElementImageDefaultSize(mt)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;K.requestPaint();return}let yt=Math.ceil(xt.width),Rt=Math.ceil(xt.height);if(yt===0||Rt===0)return;(H||U.__width!==yt||U.__height!==Rt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,yt,Rt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=yt,U.__height=Rt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,mt,{width:yt,height:Rt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(O&&H){let K=At(It[0]);e.texStorage2D(n.TEXTURE_2D,tt,q,K.width,K.height)}for(let K=0,xt=It.length;K<xt;K++)gt=It[K],O?$&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Ft,jt,gt):e.texImage2D(n.TEXTURE_2D,K,q,Ft,jt,gt);T.generateMipmaps=!1}else if(O){if(H){let K=At(mt);e.texStorage2D(n.TEXTURE_2D,tt,q,K.width,K.height)}$&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ft,jt,mt)}else e.texImage2D(n.TEXTURE_2D,0,q,Ft,jt,mt);S(T)&&T.mipmapsAutoUpdate===!0&&v(vt),Ut.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Xt(U,T,Q){if(T.image.length!==6)return;let vt=ye(U,T),dt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Q);let Pt=i.get(dt);if(dt.version!==Pt.__version||vt===!0){e.activeTexture(n.TEXTURE0+Q);let Ut=Ne.getPrimaries(Ne.workingColorSpace),pt=T.colorSpace===or?null:Ne.getPrimaries(T.colorSpace),mt=T.colorSpace===or||Ut===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Ft=T.isCompressedTexture||T.image[0].isCompressedTexture,jt=T.image[0]&&T.image[0].isDataTexture,q=[];for(let Rt=0;Rt<6;Rt++)!Ft&&!jt?q[Rt]=_(T.image[Rt],!0,s.maxCubemapSize):q[Rt]=jt?T.image[Rt].image:T.image[Rt],q[Rt]=Tt(T,q[Rt]);let gt=q[0],It=r.convert(T.format,T.colorSpace),O=r.convert(T.type),H=M(T.internalFormat,It,O,T.normalized,T.colorSpace),$=T.isVideoTexture!==!0,tt=Pt.__version===void 0||vt===!0,K=dt.dataReady,xt=b(T,gt);Zt(n.TEXTURE_CUBE_MAP,T);let yt;if(T.isDepthTexture){if(H=m(T.format===Gs,T.type),tt)if($)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,H,gt.width,gt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,H,gt.width,gt.height,0,It,O,null)}else if(Ft){$&&tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,H,gt.width,gt.height);for(let Rt=0;Rt<6;Rt++){yt=q[Rt].mipmaps;for(let Ht=0;Ht<yt.length;Ht++){let ve=yt[Ht];T.format!==_s?It!==null?$?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,0,0,ve.width,ve.height,It,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,H,ve.width,ve.height,0,ve.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,0,0,ve.width,ve.height,It,O,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht,H,ve.width,ve.height,0,It,O,ve.data)}}}else{if(yt=T.mipmaps,$&&tt){yt.length>0&&xt++;let Rt=At(q[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,xt,H,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(jt){$?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,q[Rt].width,q[Rt].height,It,O,q[Rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,H,q[Rt].width,q[Rt].height,0,It,O,q[Rt].data);for(let Ht=0;Ht<yt.length;Ht++){let en=yt[Ht].image[Rt].image;$?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,0,0,en.width,en.height,It,O,en.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,H,en.width,en.height,0,It,O,en.data)}}else{$?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,It,O,q[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,H,It,O,q[Rt]);for(let Ht=0;Ht<yt.length;Ht++){let ve=yt[Ht];$?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,0,0,It,O,ve.image[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Ht+1,H,It,O,ve.image[Rt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),Pt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function kt(U,T,Q,vt,dt,Pt){let Ut=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),mt=M(Q.internalFormat,Ut,pt,Q.normalized,Q.colorSpace),Ft=i.get(T),jt=i.get(Q);if(jt.__renderTarget=T,!Ft.__hasExternalTextures){let q=Math.max(1,T.width>>Pt),gt=Math.max(1,T.height>>Pt);dt===n.TEXTURE_3D||dt===n.TEXTURE_2D_ARRAY?e.texImage3D(dt,Pt,mt,q,gt,T.depth,0,Ut,pt,null):e.texImage2D(dt,Pt,mt,q,gt,0,Ut,pt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,dt,jt.__webglTexture,0,Et(T)):(dt===n.TEXTURE_2D||dt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,dt,jt.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(U,T,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let vt=T.depthTexture,dt=vt&&vt.isDepthTexture?vt.type:null,Pt=m(T.stencilBuffer,dt),Ut=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(T),Pt,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(T),Pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ut,n.RENDERBUFFER,U)}else{let vt=T.textures;for(let dt=0;dt<vt.length;dt++){let Pt=vt[dt],Ut=r.convert(Pt.format,Pt.colorSpace),pt=r.convert(Pt.type),mt=M(Pt.internalFormat,Ut,pt,Pt.normalized,Pt.colorSpace);lt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(T),mt,T.width,T.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(T),mt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,mt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(U,T,Q){let vt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=i.get(T.depthTexture);dt.__renderTarget=T;let Pt=vt?T.depthTexture.image[0]:T.depthTexture.image;(!dt.__webglTexture||Pt.width!==T.width||Pt.height!==T.height)&&(Pt.width=T.width,Pt.height=T.height,T.depthTexture.needsUpdate=!0),vt?rt(T.depthTexture,0):it(T.depthTexture,0);let Ut=dt.__webglTexture,pt=Et(T),mt=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Ft=T.depthTexture.format===Gs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Os)lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ft,mt,Ut,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ft,mt,Ut,0);else if(T.depthTexture.format===Gs)lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ft,mt,Ut,0,pt):n.framebufferTexture2D(n.FRAMEBUFFER,Ft,mt,Ut,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(U){let T=i.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let vt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){let dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",dt)};vt.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=vt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(Q)for(let vt=0;vt<6;vt++)$t(T.__webglFramebuffer[vt],U,vt);else U.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],U,0):$t(T.__webglFramebuffer,U,0);else if(Q){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=n.createRenderbuffer(),ae(T.__webglDepthbuffer[vt],U,!1);else{let dt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Pt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ae(T.__webglDepthbuffer,U,!1);else{let dt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(U,T,Q){let vt=i.get(U);T!==void 0&&kt(vt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&te(U)}function Se(U){let T=U.texture,Q=i.get(U),vt=i.get(T);U.addEventListener("dispose",B),L(U);let dt=U.textures,Pt=U.isWebGLCubeRenderTarget===!0,Ut=dt.length>1;if(Ut||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=T.version,o.memory.textures++),Pt){Q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0){Q.__webglFramebuffer[pt]=[];for(let mt=0;mt<T.mipmaps.length;mt++)Q.__webglFramebuffer[pt][mt]=n.createFramebuffer()}else Q.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pt=0;pt<T.mipmaps.length;pt++)Q.__webglFramebuffer[pt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Ut)for(let pt=0,mt=dt.length;pt<mt;pt++){let Ft=i.get(dt[pt]);Ft.__webglTexture===void 0&&(Ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&lt(U)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pt=0;pt<dt.length;pt++){let mt=dt[pt];Q.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[pt]);let Ft=r.convert(mt.format,mt.colorSpace),jt=r.convert(mt.type),q=M(mt.internalFormat,Ft,jt,mt.normalized,mt.colorSpace,U.isXRRenderTarget===!0),gt=Et(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,gt,q,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),Zt(n.TEXTURE_CUBE_MAP,T);for(let pt=0;pt<6;pt++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)kt(Q.__webglFramebuffer[pt][mt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,mt);else kt(Q.__webglFramebuffer[pt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);S(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ut){for(let pt=0,mt=dt.length;pt<mt;pt++){let Ft=dt[pt],jt=i.get(Ft),q=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(q=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(q,jt.__webglTexture),Zt(q,Ft),kt(Q.__webglFramebuffer,U,Ft,n.COLOR_ATTACHMENT0+pt,q,0),S(Ft)&&v(q)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(pt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(pt,vt.__webglTexture),Zt(pt,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)kt(Q.__webglFramebuffer[mt],U,T,n.COLOR_ATTACHMENT0,pt,mt);else kt(Q.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,pt,0);S(T)?v(pt):T.mipmaps.length>0&&n.texParameteri(pt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&te(U)}function I(U){let T=U.textures;for(let Q=0,vt=T.length;Q<vt;Q++){let dt=T[Q];if(S(dt)&&dt.mipmapsAutoUpdate===!0){let Pt=E(U),Ut=i.get(dt).__webglTexture;e.bindTexture(Pt,Ut),v(Pt),e.unbindTexture()}}}let Mt=[];function ht(U){if(U.samples>0){if(lt(U)===!1){let T=U.textures,Q=U.width,vt=U.height,dt=n.COLOR_BUFFER_BIT,Pt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ut=i.get(U),pt=T.length>1;if(pt)for(let Ft=0;Ft<T.length;Ft++)e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Ft=0;Ft<T.length;Ft++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(dt|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(dt|=n.STENCIL_BUFFER_BIT)),pt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ft]);let jt=i.get(T[Ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,Q,vt,0,0,Q,vt,dt,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+Ft),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&Mt.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let Ft=0;Ft<T.length;Ft++){e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.RENDERBUFFER,Ut.__webglColorRenderbuffer[Ft]);let jt=i.get(T[Ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ut.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ft,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Et(U){return Math.min(s.maxSamples,U.samples)}function lt(U){let T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Gt(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function Tt(U,T){let Q=U.colorSpace,vt=U.format,dt=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==Nl&&Q!==or&&(Ne.getTransfer(Q)===qe?(vt!==_s||dt!==Bi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",Q)),T}function At(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=et,this.resetTextureUnits=F,this.getTextureUnits=D,this.setTextureUnits=G,this.setTexture2D=it,this.setTexture2DArray=ct,this.setTexture3D=st,this.setTextureCube=rt,this.rebindTextures=be,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=I,this.updateMultisampleRenderTarget=ht,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=lt,this.dispose=J}function p2(n,t){function e(i,s=or){let r,o=Ne.getTransfer(s);if(i===Bi)return n.UNSIGNED_BYTE;if(i===Vu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===tm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===em)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===jp)return n.BYTE;if(i===Qp)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===Gu)return n.INT;if(i===ys)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===Vn)return n.HALF_FLOAT;if(i===nm)return n.ALPHA;if(i===im)return n.RGB;if(i===_s)return n.RGBA;if(i===Os)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===$u)return n.RED;if(i===Xu)return n.RED_INTEGER;if(i===qr)return n.RG;if(i===qu)return n.RG_INTEGER;if(i===Yu)return n.RGBA_INTEGER;if(i===vc||i===Mc||i===bc||i===Sc)if(o===qe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Zu||i===Ju||i===Ku||i===ju)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Zu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ju)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ku)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Qu||i===tf||i===ef||i===nf||i===sf||i===wc||i===rf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Qu||i===tf)return o===qe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===ef)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===nf)return r.COMPRESSED_R11_EAC;if(i===sf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wc)return r.COMPRESSED_RG11_EAC;if(i===rf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===of||i===af||i===lf||i===cf||i===hf||i===uf||i===ff||i===df||i===pf||i===mf||i===gf||i===xf||i===yf||i===_f)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===of)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===af)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===hf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===uf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ff)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===df)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===pf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===mf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===gf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yf)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_f)return o===qe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===vf||i===Mf||i===bf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===vf)return o===qe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Mf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sf||i===wf||i===Ec||i===Ef)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ec)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ef)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var m2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,g2=`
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

}`,Tm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Wl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Qn({vertexShader:m2,fragmentShader:g2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new Bn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Am=class extends Bs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,f=null,y=typeof XRWebGLBinding<"u",g=new Tm,x={},_=e.getContextAttributes(),S=null,v=null,E=[],M=[],m=new bt,b=null,L=null,A=new pi;A.viewport=new an;let N=new pi;N.viewport=new an;let B=[A,N],k=new zu,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=E[Y];return it===void 0&&(it=new Ma,E[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=E[Y];return it===void 0&&(it=new Ma,E[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=E[Y];return it===void 0&&(it=new Ma,E[Y]=it),it.getHandSpace()};function nt(Y){let it=M.indexOf(Y.inputSource);if(it===-1)return;let ct=E[it];ct!==void 0&&(ct.update(Y.inputSource,Y.frame,c||o),ct.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",W);for(let Y=0;Y<E.length;Y++){let it=M[Y];it!==null&&(M[Y]=null,E[Y].disconnect(it))}V=null,J=null,g.reset();for(let Y in x)delete x[Y];if(t.setRenderTarget(S),u=null,p=null,d=null,s=null,v=null,et.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),L!==null){let Y=L.camera;Y.fov=L.fov,Y.zoom=L.zoom,Y.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",z),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,st=null,rt=null;_.depth&&(rt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=_.stencil?Gs:Os,st=_.stencil?wo:ys);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(St),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new An(p.textureWidth,p.textureHeight,{format:_s,type:Bi,depthTexture:new nr(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ct={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new An(u.framebufferWidth,u.framebufferHeight,{format:_s,type:Bi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),et.setContext(s),et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Y){for(let it=0;it<Y.removed.length;it++){let ct=Y.removed[it],st=M.indexOf(ct);st>=0&&(M[st]=null,E[st].disconnect(ct))}for(let it=0;it<Y.added.length;it++){let ct=Y.added[it],st=M.indexOf(ct);if(st===-1){for(let St=0;St<E.length;St++)if(St>=M.length){M.push(ct),st=St;break}else if(M[St]===null){M[St]=ct,st=St;break}if(st===-1)break}let rt=E[st];rt&&rt.connect(ct)}}function R(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let it=Y.near,ct=Y.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ct=g.depthFar)),k.near=N.near=A.near=it,k.far=N.far=A.far=ct,(V!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,J=k.far),k.layers.mask=Y.layers.mask|6,A.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let st=Y.parent,rt=k.cameras;R(k,st);for(let St=0;St<rt.length;St++)R(rt[St],st);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&Y.isPerspectiveCamera&&(L={camera:Y,fov:Y.fov,zoom:Y.zoom}),F(Y,k,st)};function F(Y,it,ct){ct===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(ct.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=ho*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(Y){l=Y,p!==null&&(p.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(Y){return x[Y]};let D=null;function G(Y,it){if(h=it.getViewerPose(c||o),f=it,h!==null){let ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let st=!1;ct.length!==k.cameras.length&&(k.cameras.length=0,st=!0);for(let Ot=0;Ot<ct.length;Ot++){let Zt=ct[Ot],ye=null;if(u!==null)ye=u.getViewport(Zt);else{let Dt=d.getViewSubImage(p,Zt);ye=Dt.viewport,Ot===0&&(t.setRenderTargetTextures(v,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(v))}let _t=B[Ot];_t===void 0&&(_t=new pi,_t.layers.enable(Ot),_t.viewport=new an,B[Ot]=_t),_t.matrix.fromArray(Zt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Zt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(ye.x,ye.y,ye.width,ye.height),Ot===0&&(k.matrix.copy(_t.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),st===!0&&k.cameras.push(_t)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Ot=d.getDepthInformation(ct[0]);Ot&&Ot.isValid&&Ot.texture&&g.init(Ot,s.renderState)}if(rt&&rt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Ot=0;Ot<ct.length;Ot++){let Zt=ct[Ot].camera;if(Zt){let ye=x[Zt];ye||(ye=new Wl,x[Zt]=ye);let _t=d.getCameraImage(Zt);ye.sourceTexture=_t}}}}for(let ct=0;ct<E.length;ct++){let st=M[ct],rt=E[ct];st!==null&&rt!==void 0&&rt.update(st,it,c||o)}D&&D(Y,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),f=null}let et=new Ry;et.setAnimationLoop(G),this.setAnimationLoop=function(Y){D=Y},this.dispose=function(){}}},x2=new We,By=new _e;By.set(-1,0,0,0,1,0,0,0,1);function y2(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,dm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,_,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),f(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,_,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Hn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Hn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let _=t.get(x),S=_.envMap,v=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(x2.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(By),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,_,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*_,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,_){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Hn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let _=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function _2(n,t,e,i){let s={},r={};function o(_,S){let v=S.program;i.uniformBlockBinding(_,v,s[_.id])}function a(_,S){let v=s[_.id];v===void 0&&(f(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(_,E);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let S=n.createBuffer(),v=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,m=v.length;M<m;M++){let b=v[M];if(Array.isArray(b))for(let L=0,A=b.length;L<A;L++)h(b[L],M,L,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,v,E){if(p(_,S,v,E)===!0){let M=_.__offset,m=_.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let A=m[L],N=y(A,!0);d(A,_.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(m,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function d(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function p(_,S,v,E){let M=_.value,m=S+"_"+v;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let b=E[m],L=!1;for(let A=0;A<M.length;A++)u(M[A],b,A)===!0&&(L=!0);return L}return u(M,E,m)}function u(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let E=S[v];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function f(_){let S=_.uniforms,v=0,E=16;for(let m=0,b=S.length;m<b;m++){let L=Array.isArray(S[m])?S[m]:[S[m]];for(let A=0,N=L.length;A<N;A++){let B=L[A],k=Array.isArray(B.value)?B.value:[B.value],V=Array.isArray(S[m])||Array.isArray(B.value),J=v;for(let z=0,W=k.length;z<W;z++){let R=k[z],F=y(R,V),D=v%E,G=D%F.boundary,et=D+G;v+=G,et!==0&&E-et<F.storage&&(v+=E-et),z===0&&(J=v),v+=F.storage}let nt=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new nt((v-J)/Float32Array.BYTES_PER_ELEMENT),B.__offset=J}}let M=v%E;return M>0&&(v+=E-M),_.__size=v,_.__cache={},this}function y(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):he("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(_){let S=_.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:x}}var v2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vs=null;function M2(){return Vs===null&&(Vs=new Hl(v2,16,16,qr,Vn),Vs.name="DFG_LUT",Vs.minFilter=wi,Vs.magFilter=wi,Vs.wrapS=Us,Vs.wrapT=Us,Vs.generateMipmaps=!1,Vs.needsUpdate=!0),Vs}var Pf=class{constructor(t={}){let{canvas:e=Zx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Bi}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=u,g=new Set([Yu,qu,Xu]),x=new Set([Bi,ys,Da,wo,Vu,Wu]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,B=null,k=null,V=null,J=null;this._outputColorSpace=Ln;let nt=0,z=0,W=null,R=-1,F=null,D=new an,G=new an,et=null,Y=new wt(0),it=0,ct=e.width,st=e.height,rt=1,St=null,Nt=null,Ot=new an(0,0,ct,st),Zt=new an(0,0,ct,st),ye=!1,_t=new Fr,Dt=new _u,Lt=!1,Xt=!1,kt=new We,ae=new X,$t=new an,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Se(){return W===null?rt:1}let I=i;function Mt(C,j){return e.getContext(C,j)}let ht,Et,lt,Gt,Tt,At,U,T,Q,vt,dt,Pt,Ut,pt,mt,Ft,jt,q,gt,It,O,H,$;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",xt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),I===null){let j="webgl2";if(I=Mt(j,C),I===null)throw Mt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(C){throw e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),fe("WebGLRenderer: "+C.message),C}function tt(){ht=new LE(I),ht.init(),O=new p2(I,ht),Et=new ME(I,ht,t,O),lt=new f2(I,ht),Et.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),k=I.createFramebuffer(),V=I.createFramebuffer(),J=I.createFramebuffer(),Gt=new UE(I),Tt=new jT,At=new d2(I,ht,lt,Tt,Et,O,Gt),U=new PE(A),T=new Nb(I),H=new _E(I,T),Q=new DE(I,T,Gt,H),vt=new OE(I,Q,T,H,Gt),q=new FE(I,Et,At),mt=new bE(Tt),dt=new KT(A,U,ht,Et,H,mt),Pt=new y2(A,Tt),Ut=new t2,pt=new o2(ht),jt=new yE(A,U,lt,vt,f,l),Ft=new u2(A,vt,Et),$=new _2(I,Gt,Et,lt),gt=new vE(I,ht,Gt),It=new NE(I,ht,Gt),Gt.programs=dt.programs,A.capabilities=Et,A.extensions=ht,A.properties=Tt,A.renderLists=Ut,A.shadowMap=Ft,A.state=lt,A.info=Gt}y!==Bi&&(L=new kE(y,e.width,e.height,a,s,r));let K=new Am(A,I);this.xr=K,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let C=ht.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ht.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(C){C===void 0||C===rt||(rt=C,this.setSize(ct,st,!1))},this.getSize=function(C){return C.set(ct,st)},this.setSize=function(C,j,ut=!0){if(K.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=C,st=j,e.width=Math.floor(C*rt),e.height=Math.floor(j*rt),ut===!0&&(e.style.width=C+"px",e.style.height=j+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(ct*rt,st*rt).floor()},this.setDrawingBufferSize=function(C,j,ut){ct=C,st=j,rt=ut,e.width=Math.floor(C*ut),e.height=Math.floor(j*ut),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,C,j)},this.setEffects=function(C){if(y===Bi){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let j=0;j<C.length;j++)if(C[j].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(D)},this.getViewport=function(C){return C.copy(Ot)},this.setViewport=function(C,j,ut,ot){C.isVector4?Ot.set(C.x,C.y,C.z,C.w):Ot.set(C,j,ut,ot),lt.viewport(D.copy(Ot).multiplyScalar(Se()).round())},this.getScissor=function(C){return C.copy(Zt)},this.setScissor=function(C,j,ut,ot){C.isVector4?Zt.set(C.x,C.y,C.z,C.w):Zt.set(C,j,ut,ot),lt.scissor(G.copy(Zt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(C){lt.setScissorTest(ye=C)},this.setOpaqueSort=function(C){St=C},this.setTransparentSort=function(C){Nt=C},this.getClearColor=function(C){return C.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,ut=!0){let ot=0;if(C){let at=!1;if(W!==null){let Vt=W.texture.format;at=g.has(Vt)}if(at){let Vt=W.texture.type,ne=x.has(Vt),Wt=jt.getClearColor(),Jt=jt.getClearAlpha(),le=Wt.r,ge=Wt.g,Oe=Wt.b;ne?(_[0]=le,_[1]=ge,_[2]=Oe,_[3]=Jt,I.clearBufferuiv(I.COLOR,0,_)):(S[0]=le,S[1]=ge,S[2]=Oe,S[3]=Jt,I.clearBufferiv(I.COLOR,0,S))}else ot|=I.COLOR_BUFFER_BIT}j&&(ot|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ut&&(ot|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&I.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){e.removeEventListener("webglcontextlost",xt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),L!==null&&L.dispose(),jt.dispose(),Ut.dispose(),pt.dispose(),At.dispose(),Tt.dispose(),U.dispose(),vt.dispose(),Q.dispose(),H.dispose(),$.dispose(),dt.dispose(),K.dispose(),K.removeEventListener("sessionstart",li),K.removeEventListener("sessionend",ci),ce.stop()};function xt(C){C.preventDefault(),Ol("WebGLRenderer: Context Lost."),N=!0}function yt(){Ol("WebGLRenderer: Context Restored."),N=!1;let C=Gt.autoReset,j=Ft.enabled,ut=Ft.autoUpdate,ot=Ft.needsUpdate,at=Ft.type;tt(),Gt.autoReset=C,Ft.enabled=j,Ft.autoUpdate=ut,Ft.needsUpdate=ot,Ft.type=at}function Rt(C){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Ht(C){let j=C.target;j.removeEventListener("dispose",Ht),ve(j)}function ve(C){en(C),Tt.remove(C)}function en(C){let j=Tt.get(C).programs;j!==void 0&&(j.forEach(function(ut){dt.releaseProgram(ut)}),(C.isShaderMaterial||C.isNodeMaterial)&&dt.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,ut,ot,at,Vt){j===null&&(j=te);let ne=at.isMesh&&at.matrixWorld.determinantAffine()<0,Wt=sp(C,j,ut,ot,at);lt.setMaterial(ot,ne);let Jt=ut.index,le=1;if(ot.wireframe===!0){if(Jt=Q.getWireframeAttribute(ut),Jt===void 0)return;le=2}let ge=ut.drawRange,Oe=ut.attributes.position,se=ge.start*le,De=(ge.start+ge.count)*le;Vt!==null&&(se=Math.max(se,Vt.start*le),De=Math.min(De,(Vt.start+Vt.count)*le)),Jt!==null?(se=Math.max(se,0),De=Math.min(De,Jt.count)):Oe!=null&&(se=Math.max(se,0),De=Math.min(De,Oe.count));let En=De-se;if(En<0||En===1/0)return;H.setup(at,ot,Wt,ut,Jt);let un,on=gt;if(Jt!==null&&(un=T.get(Jt),on=It,on.setIndex(un)),at.isMesh)ot.wireframe===!0?(lt.setLineWidth(ot.wireframeLinewidth*Se()),on.setMode(I.LINES)):on.setMode(I.TRIANGLES);else if(at.isLine){let hi=ot.linewidth;hi===void 0&&(hi=1),lt.setLineWidth(hi*Se()),at.isLineSegments?on.setMode(I.LINES):at.isLineLoop?on.setMode(I.LINE_LOOP):on.setMode(I.LINE_STRIP)}else at.isPoints?on.setMode(I.POINTS):at.isSprite&&on.setMode(I.TRIANGLES);if(at.isBatchedMesh)if(ht.get("WEBGL_multi_draw"))on.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let hi=at._multiDrawStarts,ie=at._multiDrawCounts,bi=at._multiDrawCount,Je=Jt?T.get(Jt).bytesPerElement:1,io=Tt.get(ot).currentProgram.getUniforms();for(let ui=0;ui<bi;ui++)io.setValue(I,"_gl_DrawID",ui),on.render(hi[ui]/Je,ie[ui])}else if(at.isInstancedMesh)on.renderInstances(se,En,at.count);else if(ut.isInstancedBufferGeometry){let hi=ut._maxInstanceCount!==void 0?ut._maxInstanceCount:1/0,ie=Math.min(ut.instanceCount,hi);on.renderInstances(se,En,ie)}else on.render(se,En)};function ii(C,j,ut,ot){B!==null&&C.isNodeMaterial&&B.setObject(ot,C),Lt===!0&&mt.setState(C,ut,!1),C.transparent===!0&&C.side===$e&&C.forceSinglePass===!1?(C.side=Hn,C.needsUpdate=!0,Di(C,j,ot),C.side=Wr,C.needsUpdate=!0,Di(C,j,ot),C.side=$e):Di(C,j,ot)}this.compile=function(C,j,ut=null){ut===null&&(ut=C),B!==null&&B.renderStart(C,j,ut),M=pt.get(ut),M.init(j),b.push(M),ut.traverseVisible(function(at){at.isLight&&at.layers.test(j.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),C!==ut&&C.traverseVisible(function(at){at.isLight&&at.layers.test(j.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),Xt=this.localClippingEnabled,Lt=mt.init(this.clippingPlanes,Xt),Lt===!0&&mt.setGlobalState(this.clippingPlanes,j),B!==null&&Ft.render(M.state.shadowsArray,ut,j);let ot=new Set;return C.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let Vt=at.material;if(Vt)if(Array.isArray(Vt))for(let ne=0;ne<Vt.length;ne++){let Wt=Vt[ne];ii(Wt,ut,j,at),ot.add(Wt)}else ii(Vt,ut,j,at),ot.add(Vt)}),M=b.pop(),B!==null&&B.renderEnd(),ot},this.compileAsync=function(C,j,ut=null){let ot=this.compile(C,j,ut);return new Promise(at=>{function Vt(){if(ot.forEach(function(ne){let Jt=Tt.get(ne).currentProgram;(Jt===void 0||Jt.isReady())&&ot.delete(ne)}),ot.size===0){at(C);return}setTimeout(Vt,10)}ht.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Gi=null;function Li(C){Gi&&Gi(C)}function li(){ce.stop()}function ci(){ce.start()}let ce=new Ry;ce.setAnimationLoop(Li),typeof self<"u"&&ce.setContext(self),this.setAnimationLoop=function(C){Gi=C,K.setAnimationLoop(C),C===null?ce.stop():ce.start()},K.addEventListener("sessionstart",li),K.addEventListener("sessionend",ci),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;B!==null&&B.renderStart(C,j);let ut=K.enabled===!0&&K.isPresenting===!0,ot=L!==null&&(W===null||ut)&&L.begin(A,W);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(j),j=K.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,j,W),M=pt.get(C,b.length),M.init(j),M.state.textureUnits=At.getTextureUnits(),b.push(M),kt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Dt.setFromArrayCamera(j):_t.setFromProjectionMatrix(kt,ns,j.reversedDepth),Xt=this.localClippingEnabled,Lt=mt.init(this.clippingPlanes,Xt),E=Ut.get(C,m.length),E.init(),m.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let ne=A.xr.getDepthSensingMesh();ne!==null&&me(ne,j,-1/0,A.sortObjects)}me(C,j,0,A.sortObjects),E.finish(),B!==null&&B.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(St,Nt),be=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,be&&jt.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&mt.beginShadows();let at=M.state.shadowsArray;if(Ft.render(at,C,j),Lt===!0&&mt.endShadows(),(ot&&L.hasRenderPass())===!1){let ne=E.opaque,Wt=E.transmissive;if(M.setupLights(),j.isArrayCamera){let Jt=j.cameras;if(Wt.length>0)for(let le=0,ge=Jt.length;le<ge;le++){let Oe=Jt[le];hn(ne,Wt,C,Oe)}be&&jt.render(C);for(let le=0,ge=Jt.length;le<ge;le++){let Oe=Jt[le];cn(E,C,Oe,Oe.viewport)}}else Wt.length>0&&hn(ne,Wt,C,j),be&&jt.render(C),cn(E,C,j)}W!==null&&z===0&&(At.updateMultisampleRenderTarget(W),At.updateRenderTargetMipmap(W)),ot&&L.end(A),C.isScene===!0&&C.onAfterRender(A,C,j),H.resetDefaultState(),R=-1,F=null,b.pop(),b.length>0?(M=b[b.length-1],At.setTextureUnits(M.state.textureUnits),Lt===!0&&mt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,B!==null&&B.renderEnd()};function me(C,j,ut,ot){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)ut=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let ne=j.isArrayCamera?Dt:_t;if(!C.frustumCulled||C.intersectsFrustum(ne)){ot&&$t.setFromMatrixPosition(C.matrixWorld).applyMatrix4(kt);let Wt=vt.update(C),Jt=C.material;Jt.visible&&E.push(C,Wt,Jt,ut,$t.z,null,j)}}else if(C.isMesh||C.isLine||C.isPoints){let ne=j.isArrayCamera?Dt:_t;if(!C.frustumCulled||C.intersectsFrustum(ne)){let Wt=vt.update(C),Jt=C.material;if(ot&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),$t.copy(C.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),$t.copy(Wt.boundingSphere.center)),$t.applyMatrix4(C.matrixWorld).applyMatrix4(kt)),Array.isArray(Jt)){let le=Wt.groups;for(let ge=0,Oe=le.length;ge<Oe;ge++){let se=le[ge],De=Jt[se.materialIndex];De&&De.visible&&E.push(C,Wt,De,ut,$t.z,se,j)}}else Jt.visible&&E.push(C,Wt,Jt,ut,$t.z,null,j)}}}let Vt=C.children;for(let ne=0,Wt=Vt.length;ne<Wt;ne++)me(Vt[ne],j,ut,ot)}function cn(C,j,ut,ot){let{opaque:at,transmissive:Vt,transparent:ne}=C;M.setupLightsView(ut),Lt===!0&&mt.setGlobalState(A.clippingPlanes,ut),ot&&lt.viewport(D.copy(ot)),at.length>0&&xn(at,j,ut),Vt.length>0&&xn(Vt,j,ut),ne.length>0&&xn(ne,j,ut),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function hn(C,j,ut,ot){if((ut.isScene===!0?ut.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ot.id]===void 0){let se=ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ot.id]=new An(1,1,{generateMipmaps:!0,type:se?Vn:Bi,minFilter:So,samples:Math.max(4,Et.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ne.workingColorSpace})}let Vt=M.state.transmissionRenderTarget[ot.id],ne=ot.viewport||D;Vt.setSize(ne.z*A.transmissionResolutionScale,ne.w*A.transmissionResolutionScale);let Wt=A.getRenderTarget(),Jt=A.getActiveCubeFace(),le=A.getActiveMipmapLevel();A.setRenderTarget(Vt),A.getClearColor(Y),it=A.getClearAlpha(),it<1&&A.setClearColor(16777215,.5),A.clear(),be&&jt.render(ut);let ge=A.toneMapping;A.toneMapping=Hs;let Oe=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),M.setupLightsView(ot),Lt===!0&&mt.setGlobalState(A.clippingPlanes,ot),xn(C,ut,ot),At.updateMultisampleRenderTarget(Vt),At.updateRenderTargetMipmap(Vt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let De=0,En=j.length;De<En;De++){let un=j[De],{object:on,geometry:hi,material:ie,group:bi}=un;if(ie.side===$e&&on.layers.test(ot.layers)){let Je=ie.side;ie.side=Hn,ie.needsUpdate=!0,wn(on,ut,ot,hi,ie,bi),ie.side=Je,ie.needsUpdate=!0,se=!0}}se===!0&&(At.updateMultisampleRenderTarget(Vt),At.updateRenderTargetMipmap(Vt))}A.setRenderTarget(Wt,Jt,le),A.setClearColor(Y,it),Oe!==void 0&&(ot.viewport=Oe),A.toneMapping=ge}function xn(C,j,ut){let ot=j.isScene===!0?j.overrideMaterial:null;for(let at=0,Vt=C.length;at<Vt;at++){let ne=C[at],{object:Wt,geometry:Jt,group:le}=ne,ge=ne.material;ge.allowOverride===!0&&ot!==null&&(ge=ot),Wt.layers.test(ut.layers)&&wn(Wt,j,ut,Jt,ge,le)}}function wn(C,j,ut,ot,at,Vt){B!==null&&at.isNodeMaterial&&B.setObject(C,at),C.onBeforeRender(A,j,ut,ot,at,Vt),C.modelViewMatrix.multiplyMatrices(ut.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),at.onBeforeRender(A,j,ut,ot,C,Vt),at.transparent===!0&&at.side===$e&&at.forceSinglePass===!1?(at.side=Hn,at.needsUpdate=!0,A.renderBufferDirect(ut,j,ot,at,C,Vt),at.side=Wr,at.needsUpdate=!0,A.renderBufferDirect(ut,j,ot,at,C,Vt),at.side=$e):A.renderBufferDirect(ut,j,ot,at,C,Vt),C.onAfterRender(A,j,ut,ot,at,Vt)}function Fn(C){let j=0;for(let ut of C)ut.texture!==null&&j++;return j}function Di(C,j,ut){j.isScene!==!0&&(j=te);let ot=Tt.get(C),at=M.state.lights,Vt=M.state.shadowsArray,ne=at.state.version,Wt=dt.getParameters(C,at.state,Vt,j,ut,M.state.lightProbeGridArray),Jt=dt.getProgramCacheKey(Wt),le=ot.programs;ot.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?j.environment:null,ot.fog=j.fog;let ge=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ot.envMap=U.get(C.envMap||ot.environment,ge),ot.envMapRotation=ot.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,le===void 0&&(C.addEventListener("dispose",Ht),le=new Map,ot.programs=le,ot.programVariants=new Map);let Oe=le.get(Jt);if(Oe!==void 0){if(ot.currentProgram===Oe&&ot.lightsStateVersion===ne)return Ko(C,Wt),Oe}else Wt.uniforms=dt.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,ut,Wt),C.onBeforeCompile(Wt,A),Oe=dt.acquireProgram(Wt,Jt),le.set(Jt,Oe),ot.uniforms=Wt.uniforms;let se=ot.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(se.clippingPlanes=mt.uniform),Ko(C,Wt),ot.needsLights=iM(C),ot.lightsStateVersion=ne,ot.needsLights&&(se.ambientLightColor.value=at.state.ambient,se.sunLights.value=at.state.sun,se.sunLightShadows.value=at.state.sunShadow,se.directionalLights.value=at.state.directional,se.directionalLightShadows.value=at.state.directionalShadow,se.spotLights.value=at.state.spot,se.spotLightShadows.value=at.state.spotShadow,se.rectAreaLights.value=at.state.rectArea,se.ltc_1.value=at.state.rectAreaLTC1,se.ltc_2.value=at.state.rectAreaLTC2,se.pointLights.value=at.state.point,se.pointLightShadows.value=at.state.pointShadow,se.hemisphereLights.value=at.state.hemi,se.sunShadowMatrix.value=at.state.sunShadowMatrix,se.sunShadowCascade.value=at.state.sunShadowCascade,se.directionalShadowMatrix.value=at.state.directionalShadowMatrix,se.spotLightMatrix.value=at.state.spotLightMatrix,se.spotLightMap.value=at.state.spotLightMap,se.pointShadowMatrix.value=at.state.pointShadowMatrix),ot.numLightProbeGrids=Fn(M.state.lightProbeGridArray),ot.currentProgram=Oe,ot.uniformsList=null,Oe}function si(C,j,ut,ot,at){let Vt=Tt.get(C),ne=Vt.currentProgram.id+","+ot+","+at,Wt=Vt.programVariants.get(ne);return Wt===void 0?(Wt=Di(C,j,ut),Vt.programVariants.set(ne,Wt)):(Vt.currentProgram=Wt,Vt.uniformsList=null,Vt.outputColorSpace=ot,Vt.toneMapping=at),Wt}function Ps(C){if(C.uniformsList===null){let j=C.currentProgram.getUniforms();C.uniformsList=Fa.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Ko(C,j){let ut=Tt.get(C);ut.outputColorSpace=j.outputColorSpace,ut.batching=j.batching,ut.batchingColor=j.batchingColor,ut.instancing=j.instancing,ut.instancingColor=j.instancingColor,ut.instancingMorph=j.instancingMorph,ut.skinning=j.skinning,ut.morphTargets=j.morphTargets,ut.morphNormals=j.morphNormals,ut.morphColors=j.morphColors,ut.morphTargetsCount=j.morphTargetsCount,ut.numClippingPlanes=j.numClippingPlanes,ut.numIntersection=j.numClipIntersection,ut.vertexAlphas=j.vertexAlphas,ut.vertexTangents=j.vertexTangents,ut.toneMapping=j.toneMapping}function sp(C,j,ut,ot,at){j.isScene!==!0&&(j=te),At.resetTextureUnits();let Vt=j.fog,ne=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?j.environment:null,Wt=W===null?A.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:Ne.workingColorSpace,Jt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,le=U.get(ot.envMap||ne,Jt),ge=ot.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,Oe=!!ut.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),se=!!ut.morphAttributes.position,De=!!ut.morphAttributes.normal,En=!!ut.morphAttributes.color,un=Hs;ot.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(un=A.toneMapping);let on=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,hi=on!==void 0?on.length:0,ie=Tt.get(ot),bi=M.state.lights;if(Lt===!0&&(Xt===!0||C!==F)){let fn=C===F&&ot.id===R;mt.setState(ot,C,fn)}let Je=!1,io=!1;ot.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==bi.state.version||at.isBatchedMesh&&ie.batching===!1||!at.isBatchedMesh&&ie.batching===!0||at.isBatchedMesh&&ie.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ie.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ie.instancing===!1||!at.isInstancedMesh&&ie.instancing===!0||at.isSkinnedMesh&&ie.skinning===!1||!at.isSkinnedMesh&&ie.skinning===!0||at.isInstancedMesh&&ie.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ie.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ie.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ie.instancingMorph===!1&&at.morphTexture!==null||ie.envMap!==le||ot.fog===!0&&ie.fog!==Vt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==mt.numPlanes||ie.numIntersection!==mt.numIntersection)||ie.vertexAlphas!==ge||ie.vertexTangents!==Oe||ie.morphTargets!==se||ie.morphNormals!==De||ie.morphColors!==En||ie.morphTargetsCount!==hi||ie.numLightProbeGrids!==Fn(M.state.lightProbeGridArray)?Je=!0:(ie.outputColorSpace!==Wt||ie.toneMapping!==un)&&(io=!0):(Je=!0,ie.__version=ot.version);let ui=ie.currentProgram;(Je===!0||io===!0)&&(ui=io===!0?si(ot,j,at,Wt,un):Di(ot,j,at),B&&ot.isNodeMaterial&&B.onUpdateProgram(ot,ui,ie));let Sh=!1,Cr=!1,so=!1,Ve=ui.getUniforms(),Kn=ie.uniforms;if(lt.useProgram(ui.program)&&(Sh=!0,Cr=!0,so=!0),ot.id!==R&&(R=ot.id,Cr=!0),Sh||F!==C){lt.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),Ve.setValue(I,"projectionMatrix",C.projectionMatrix),Ve.setValue(I,"viewMatrix",C.matrixWorldInverse);let On=Ve.map.cameraPosition;On!==void 0&&On.setValue(I,ae.setFromMatrixPosition(C.matrixWorld)),Et.logarithmicDepthBuffer&&Ve.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ve.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),F!==C&&(F=C,Cr=!0,so=!0)}if(ie.needsLights&&(bi.state.sunShadowMap.length>0&&Ve.setValue(I,"sunShadowMap",bi.state.sunShadowMap,At),bi.state.directionalShadowMap.length>0&&Ve.setValue(I,"directionalShadowMap",bi.state.directionalShadowMap,At),bi.state.spotShadowMap.length>0&&Ve.setValue(I,"spotShadowMap",bi.state.spotShadowMap,At),bi.state.pointShadowMap.length>0&&Ve.setValue(I,"pointShadowMap",bi.state.pointShadowMap,At)),at.isSkinnedMesh){Ve.setOptional(I,at,"bindMatrix"),Ve.setOptional(I,at,"bindMatrixInverse");let fn=at.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ve.setValue(I,"boneTexture",fn.boneTexture,At))}at.isBatchedMesh&&(Ve.setOptional(I,at,"batchingTexture"),Ve.setValue(I,"batchingTexture",at._matricesTexture,At),Ve.setOptional(I,at,"batchingIdTexture"),Ve.setValue(I,"batchingIdTexture",at._indirectTexture,At),Ve.setOptional(I,at,"batchingColorTexture"),at._colorsTexture!==null&&Ve.setValue(I,"batchingColorTexture",at._colorsTexture,At));let us=ut.morphAttributes;if((us.position!==void 0||us.normal!==void 0||us.color!==void 0)&&q.update(at,ut,ui),(Cr||ie.receiveShadow!==at.receiveShadow)&&(ie.receiveShadow=at.receiveShadow,Ve.setValue(I,"receiveShadow",at.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&j.environment!==null&&(Kn.envMapIntensity.value=j.environmentIntensity),Kn.dfgLUT!==void 0&&(Kn.dfgLUT.value=M2()),Cr){if(Ve.setValue(I,"toneMappingExposure",A.toneMappingExposure),ie.needsLights&&nM(Kn,so),Vt&&ot.fog===!0&&Pt.refreshFogUniforms(Kn,Vt),Pt.refreshMaterialUniforms(Kn,ot,rt,st,M.state.transmissionRenderTarget[C.id]),ie.needsLights&&ie.numLightProbeGrids>0){let fn=v,On=0;for(let Ls of M.state.lightProbeGridArray)Ls.texture!==null&&(fn.textures[On]=Ls.texture,fn.min[On]=Ls.boundingBox.min,fn.max[On]=Ls.boundingBox.max,fn.resolution[On]=Ls.resolution,fn.intensity[On]=Ls.intensity,On++);for(let Ls in fn)fn[Ls].length=On;Kn.probesSH.value=fn.textures,Kn.probesMin.value=fn.min,Kn.probesMax.value=fn.max,Kn.probesResolution.value=fn.resolution,Kn.probesIntensity.value=fn.intensity}Fa.upload(I,Ps(ie),Kn,At)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Fa.upload(I,Ps(ie),Kn,At),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ve.setValue(I,"center",at.center),Ve.setValue(I,"modelViewMatrix",at.modelViewMatrix),Ve.setValue(I,"normalMatrix",at.normalMatrix),Ve.setValue(I,"modelMatrix",at.matrixWorld),ot.uniformsGroups!==void 0){let fn=ot.uniformsGroups;for(let On=0,Ls=fn.length;On<Ls;On++){let Tg=fn[On];$.update(Tg,ui),$.bind(Tg,ui)}}return ui}function nM(C,j){C.ambientLightColor.needsUpdate=j,C.sunLights.needsUpdate=j,C.sunLightShadows.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function iM(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(C,j,ut){let ot=Tt.get(C);ot.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),Tt.get(C.texture).__webglTexture=j,Tt.get(C.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:ut,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){let ut=Tt.get(C);ut.__webglFramebuffer=j,ut.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,ut=0){W=C,nt=j,z=ut;let ot=null,at=!1,Vt=!1;if(C){let Wt=Tt.get(C);if(Wt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(I.FRAMEBUFFER,Wt.__webglFramebuffer),D.copy(C.viewport),G.copy(C.scissor),et=C.scissorTest,lt.viewport(D),lt.scissor(G),lt.setScissorTest(et),R=-1;return}else if(Wt.__webglFramebuffer===void 0)At.setupRenderTarget(C);else if(Wt.__hasExternalTextures)At.rebindTextures(C,Tt.get(C.texture).__webglTexture,Tt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ge=C.depthTexture;if(Wt.__boundDepthTexture!==ge){if(ge!==null&&Tt.has(ge)&&(C.width!==ge.image.width||C.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(C)}}let Jt=C.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Vt=!0);let le=Tt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(le[j])?ot=le[j][ut]:ot=le[j],at=!0):C.samples>0&&At.useMultisampledRTT(C)===!1?ot=Tt.get(C).__webglMultisampledFramebuffer:Array.isArray(le)?ot=le[ut]:ot=le,D.copy(C.viewport),G.copy(C.scissor),et=C.scissorTest}else D.copy(Ot).multiplyScalar(rt).round(),G.copy(Zt).multiplyScalar(rt).round(),et=ye;if(ut!==0&&(ot=k),lt.bindFramebuffer(I.FRAMEBUFFER,ot)&&lt.drawBuffers(C,ot),lt.viewport(D),lt.scissor(G),lt.setScissorTest(et),at){let Wt=Tt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+j,Wt.__webglTexture,ut)}else if(Vt){let Wt=j;for(let Jt=0;Jt<C.textures.length;Jt++){let le=Tt.get(C.textures[Jt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Jt,le.__webglTexture,ut,Wt)}}else if(C!==null&&ut!==0){let Wt=Tt.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Wt.__webglTexture,ut)}R=-1};function Eg(C){let j=Tt.get(C);return(j.__readFormat!==C.format||j.__readType!==C.type)&&(j.__readFormat=C.format,j.__readType=C.type,j.__formatReadable=Et.textureFormatReadable(C.format),j.__typeReadable=Et.textureTypeReadable(C.type)),j}this.readRenderTargetPixels=function(C,j,ut,ot,at,Vt,ne,Wt=0){if(!(C&&C.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Jt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ne!==void 0&&(Jt=Jt[ne]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt){let le=lt.getBoundFramebuffer(I.READ_FRAMEBUFFER);lt.bindFramebuffer(I.READ_FRAMEBUFFER,Jt);try{let ge=C.textures[Wt],Oe=ge.format,se=ge.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Wt);let De=Eg(ge);if(De.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(De.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ot&&ut>=0&&ut<=C.height-at&&I.readPixels(j,ut,ot,at,O.convert(Oe),O.convert(se),Vt)}finally{lt.bindFramebuffer(I.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(C,j,ut,ot,at,Vt,ne,Wt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Jt=Tt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ne!==void 0&&(Jt=Jt[ne]),Array.isArray(Jt)&&(Jt=Jt[0]),Jt)if(j>=0&&j<=C.width-ot&&ut>=0&&ut<=C.height-at){let le=lt.getBoundFramebuffer(I.READ_FRAMEBUFFER);lt.bindFramebuffer(I.READ_FRAMEBUFFER,Jt);let ge=C.textures[Wt],Oe=ge.format,se=ge.type;C.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Wt);let De=Eg(ge);if(De.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(De.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let En=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,En),I.bufferData(I.PIXEL_PACK_BUFFER,Vt.byteLength,I.STREAM_READ),I.readPixels(j,ut,ot,at,O.convert(Oe),O.convert(se),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(I.READ_FRAMEBUFFER,le);let un=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Kx(I,un,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,En),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Vt),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(En),I.deleteSync(un),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,ut=0){let ot=Math.pow(2,-ut),at=Math.floor(C.image.width*ot),Vt=Math.floor(C.image.height*ot),ne=j!==null?j.x:0,Wt=j!==null?j.y:0;At.setTexture2D(C,0),lt.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,ut,0,0,ne,Wt,at,Vt),lt.unbindTexture()},this.copyTextureToTexture=function(C,j,ut=null,ot=null,at=0,Vt=0){let ne,Wt,Jt,le,ge,Oe,se,De,En,un=C.isCompressedTexture?C.mipmaps[Vt]:C.image;if(ut!==null)ne=ut.max.x-ut.min.x,Wt=ut.max.y-ut.min.y,Jt=ut.isBox3?ut.max.z-ut.min.z:1,le=ut.min.x,ge=ut.min.y,Oe=ut.isBox3?ut.min.z:0;else{let Ve=Math.pow(2,-at);ne=Math.floor(C.width*Ve),Wt=Math.floor(C.height*Ve),C.isDataArrayTexture?Jt=un.depth:C.isData3DTexture?Jt=Math.floor(un.depth*Ve):Jt=1,le=0,ge=0,Oe=0}ot!==null?(se=ot.x,De=ot.y,En=ot.z):(se=0,De=0,En=0);let on=O.convert(j.format),hi=O.convert(j.type),ie;j.isData3DTexture?(At.setTexture3D(j,0),ie=I.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(At.setTexture2DArray(j,0),ie=I.TEXTURE_2D_ARRAY):(At.setTexture2D(j,0),ie=I.TEXTURE_2D),lt.activeTexture(I.TEXTURE0),lt.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,j.flipY),lt.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),lt.pixelStorei(I.UNPACK_ALIGNMENT,j.unpackAlignment);let bi=lt.getParameter(I.UNPACK_ROW_LENGTH),Je=lt.getParameter(I.UNPACK_IMAGE_HEIGHT),io=lt.getParameter(I.UNPACK_SKIP_PIXELS),ui=lt.getParameter(I.UNPACK_SKIP_ROWS),Sh=lt.getParameter(I.UNPACK_SKIP_IMAGES);lt.pixelStorei(I.UNPACK_ROW_LENGTH,un.width),lt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,un.height),lt.pixelStorei(I.UNPACK_SKIP_PIXELS,le),lt.pixelStorei(I.UNPACK_SKIP_ROWS,ge),lt.pixelStorei(I.UNPACK_SKIP_IMAGES,Oe);let Cr=C.isDataArrayTexture||C.isData3DTexture,so=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){let Ve=Tt.get(C),Kn=Tt.get(j),us=Tt.get(Ve.__renderTarget),fn=Tt.get(Kn.__renderTarget);lt.bindFramebuffer(I.READ_FRAMEBUFFER,us.__webglFramebuffer),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let On=0;On<Jt;On++)Cr&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(C).__webglTexture,at,Oe+On),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Tt.get(j).__webglTexture,Vt,En+On)),I.blitFramebuffer(le,ge,le+ne,ge+Wt,se,De,se+ne,De+Wt,I.DEPTH_BUFFER_BIT,I.NEAREST);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(at!==0||C.isRenderTargetTexture||Tt.has(C)){let Ve=Tt.get(C),Kn=Tt.get(j);lt.bindFramebuffer(I.READ_FRAMEBUFFER,V),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,J);for(let us=0;us<Jt;us++)Cr?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ve.__webglTexture,at,Oe+us):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ve.__webglTexture,at),so?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Kn.__webglTexture,Vt,En+us):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Kn.__webglTexture,Vt),at!==0?I.blitFramebuffer(le,ge,le+ne,ge+Wt,se,De,se+ne,De+Wt,I.COLOR_BUFFER_BIT,I.NEAREST):so?I.copyTexSubImage3D(ie,Vt,se,De,En+us,le,ge,ne,Wt):I.copyTexSubImage2D(ie,Vt,se,De,le,ge,ne,Wt);lt.bindFramebuffer(I.READ_FRAMEBUFFER,null),lt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else so?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(ie,Vt,se,De,En,ne,Wt,Jt,on,hi,un.data):j.isCompressedArrayTexture?I.compressedTexSubImage3D(ie,Vt,se,De,En,un.width,un.height,Jt,on,un.data):I.texSubImage3D(ie,Vt,se,De,En,ne,Wt,Jt,on,hi,un):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Vt,se,De,ne,Wt,on,hi,un.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Vt,se,De,un.width,un.height,on,un.data):I.texSubImage2D(I.TEXTURE_2D,Vt,se,De,ne,Wt,on,hi,un);lt.pixelStorei(I.UNPACK_ROW_LENGTH,bi),lt.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Je),lt.pixelStorei(I.UNPACK_SKIP_PIXELS,io),lt.pixelStorei(I.UNPACK_SKIP_ROWS,ui),lt.pixelStorei(I.UNPACK_SKIP_IMAGES,Sh),Vt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&I.generateMipmap(ie),lt.unbindTexture()},this.initRenderTarget=function(C){Tt.get(C).__webglFramebuffer===void 0&&At.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?At.setTextureCube(C,0):C.isData3DTexture?At.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?At.setTexture2DArray(C,0):At.setTexture2D(C,0),lt.unbindTexture()},this.resetState=function(){nt=0,z=0,W=null,lt.reset(),H.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ns}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var Zi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var P=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),Fe=(n,t,e)=>n+(t-n)*e,Ce=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),ft={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Rm=new Map;function Nf(n,t){let e=n+JSON.stringify(t||{});return Rm.has(e)||Rm.set(e,new gi({color:n,flatShading:!0,...t})),Rm.get(e)}function _i(n,t,e,i,s=0,r=0,o=0,a){let l=new ee(new Rn(n,t,e),Nf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function ky(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var zy=n=>{let t=new xs(n);return t.colorSpace=Ln,new we({map:t})},Hy="#10141c",Gy="#ffffff";function za(n,t,e,i=Hy,s=Gy){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),ky(r.getContext("2d"),0,0,r.height,n,i,s),new ee(new Bn(t,e),zy(r))}function Uf(n){let t=new ee(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function Vy(){let n=new Map,t=[];return{sign(e,i,s,r=Hy,o=Gy){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ee(new Bn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())ky(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=zy(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function sn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function mn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Cm=null;function rs(){if(Cm)return Cm;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Cm=new xs(n)}function Yr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],p=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let f=0;f<u.count;++f)d.push(u.getX(f)+h);h+=n[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Wy(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let f=Wy(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Wy(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ai:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new nn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,u=h.count;p<u;p++)for(let f=0;f<e;f++){let y=h.getComponent(p,f);a.setComponent(p+d,f,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var b2=new Float64Array(1),II=new Int32Array(b2.buffer);var os={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},Xy=6,Im=20,$y=1.31,S2=-20,w2=36;function E2(n){let t=0,e=0;for(let i of n){for(let s of os[i].turn||[])t+=s;for(let s of os[i].climb||[])e+=s}return{h:t,y:e}}function Ha(n,t){if(n.length>=Im)return"The track is as long as it can be.";let{h:e,y:i}=E2([...n,t]);return e>$y?"The road points as far left as it can. Turn right first.":e<-$y?"The road points as far right as it can. Turn left first.":i>w2?"That is as high as the road goes. Add a drop first.":i<S2?"That is as low as the road goes. Add a climb first.":""}function vs(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(Ha(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var Ic=(n,t,e)=>`made-${n}${t}${e.join("")}`;function Ff(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=os[o].turn?.[a]||0,i+=os[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Of(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&os[r].has||Ha(t,r)||t.push(r)}return t}var ke={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},Yy={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},T2={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},A2={ramps:0,tunnels:0},Dm=n=>n==="lesson"?T2:n==="made"?A2:Yy[n],Xn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],R2={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},C2={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function Nm(n){let t=C2[n]||"rain",e=ke[n],i=R2[t],s=e.dim?.6:1,r=(o,a)=>new wt(o).lerp(new wt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new wt(o).lerp(new wt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new wt(e.ground).lerp(new wt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var Pm=n=>new wt(n).lerp(new wt(791860),.78).getHex(),Um=n=>({...n,hills:n.hills.map(Pm),peak:n.peak&&{...n.peak,color:Pm(n.peak.color),top:n.peak.glow?n.peak.top:Pm(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),To=n=>n.storm?Nm(n.place):n.night?Um(ke[n.place]):ke[n.place],Zy="2027-01-08",Lm=9;function I2(n){let t=Math.round((Date.parse(n)-Date.parse(Zy))/864e5),e=Math.floor(t/Lm),i=r=>{let o=sn(mn("places "+r)),a=Object.keys(ke).slice(0,Lm),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%Lm]}function ls(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Xn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=vs(n);if(i){let S=sn(mn(n+"name")),v=Object.keys(ke)[i.place],[E,M]=ke[v].names,m=b=>b[Math.floor(S()*b.length)];return{name:`${m(E)} ${m(M)}`,place:v,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=Zy&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=sn(mn(n))(),l=Object.keys(ke).slice(0,s?3:o?9:7),c=r?I2(n):l[Math.floor(a*l.length)],h=sn(mn(n+"name")),[d,p]=ke[c].names,u=S=>S[Math.floor(h()*S.length)],f=`${u(d)} ${u(p)}`,y=Object.keys(Yy),g=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,_=r&&!x&&sn(mn(n+"night"))()<.25;return{name:f,place:c,layout:g,old:s,mirror:!1,storm:x,night:_,base:n}}function re(n){return Yr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new wt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);return a.setAttribute("color",new nn(h,3)),a}))}var Qt=(n,t,e,i=7)=>new ri(n,t,e,i),Xe=(n,t,e=8)=>new zr(n,t,e),Bt=(n,t,e)=>new Rn(n,t,e),ki=(n,t=0)=>new ss(n,t),cr=(n,t)=>{let e=new kn(n,10,5);return e.scale(1,t/n*2,1),e},qy=(n,t,e,i)=>{let s=new zr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},P2=(n,t,e)=>{let i=new Fi([new bt(-n/2,0),new bt(n/2,0),new bt(0,t)]),s=new ir(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},L2=()=>{let n=new Fi([new bt(-2.1,0),new bt(.2,0),new bt(.2,5.6)]),t=new ir(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},$s=new we({vertexColors:!0}),as=n=>{let t=re(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Bf={woods:()=>[re([[Qt(.3,.45,2),7030572,0,1],[Xe(2.7,3.6),2256956,0,3.3],[Xe(2.1,3.2),2918471,0,4.9],[Xe(1.4,2.6),4629589,0,6.4]]),re([[Qt(.28,.4,2.6),7030572,0,1.3],[new ss(2.1,0),6989882,0,3.9],[new ss(1.5,0),9223234,1.1,4.8],[new ss(1.3,0),5216828,-1.2,3.4]]),re([[new jn(1.5),9147012,0,.6]])],desert:()=>[re([[Qt(.55,.65,5,8),4160850,0,2.5],[new kn(.55,8,4),4160850,0,5],[Qt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Qt(.36,.36,1.8),4951388,1.6,3.2],[new kn(.36,7,4),4951388,1.6,4.1],[Qt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Qt(.33,.33,1.3),4951388,-1.35,3.8]]),re([[Qt(1.9,2.4,3.2,7),11558975,0,1.6],[Qt(1.4,1.75,2.2,7),12875082,.2,4.2],[Qt(1.1,1.3,.7,7),9324084,.2,5.6]]),re([[new jn(1.6),11888703,0,.5],[new jn(.8),13206614,1.7,.2]])],highlands:()=>[re([[Qt(.25,.35,1.4),5917252,0,.7],[Xe(2.2,4.2,7),3036240,0,3],[Xe(1.6,3.2,7),3893344,0,4.9],[Xe(.95,2,7),15922943,0,6.2]]),re([[Xe(2.6,4.6,5),7831708,0,2.3],[Xe(1.15,2,5),16054271,0,3.75]]),re([[new jn(1.7),9410476,0,.6],[new jn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Qt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([qy(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[re([...n,...t,[ki(.26),7031340,e(6)-.3,7.45,.2],[ki(.26),7031340,e(6)+.15,7.4,-.25]]),re([[ki(1.3,1),5085768,0,.7],[ki(1,1),7189070,1.1,.5],[ki(.3),16740241,.3,1.9,.5],[ki(.26),16765788,1.3,1.4,.3],[ki(.26),16740241,-.6,1.5,-.6]]),re([[new jn(1.4),13218956,0,.4],[new jn(.8),14469538,1.4,.1]])]},city:()=>[re([[Bt(1.8,.8,1.8),5857656,0,.4],[Qt(.16,.2,2.4,6),5522236,0,1.9],[ki(1.35,1),4164188,0,3.8],[ki(.9,1),5217644,.8,4.5]]),re([[Qt(.12,.16,6,6),3817560,0,3],[Bt(.5,3.2,1.5),1448492,0,5.2]]),re([[Bt(3.2,1.1,1.3),5660280,0,.5],[Bt(3.4,.2,1.5),8094882,0,1.1]]),as([[Bt(.6,2.7,.12),16727972,0,5.2,.55],[Bt(.6,2.7,.12),3135743,0,5.2,-.55],[Bt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[re([[Qt(.26,.42,2.8,6),5980216,0,1.4],[ki(1.9,1),15967936,0,3.9],[ki(1.4,1),16368597,1.4,4.3,.4],[ki(1.35,1),15239854,-1.4,3.6,-.3],[ki(1.1,1),16504803,.1,5.2,-.5]]),re([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Qt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Xe(.55,1.5,4),9420894,t*1.2,i,e],[Xe(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),re([[Bt(1,.3,1),10133664,0,.15],[Qt(.2,.26,1.1,6),9080976,0,.8],[Bt(.8,.16,.8),10133664,0,1.4],[Bt(.14,.5,.14),9080976,.27,1.7,.27],[Bt(.14,.5,.14),9080976,-.27,1.7,.27],[Bt(.14,.5,.14),9080976,.27,1.7,-.27],[Bt(.14,.5,.14),9080976,-.27,1.7,-.27],[Xe(.85,.5,4),8225924,0,2.2]]),null,as([[Bt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[re([[Qt(.16,.4,4.6,6),2826790,0,2.3],[Qt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Qt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Qt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),re([[Qt(.85,.95,4.6,6),4866896,0,2.3],[Qt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Qt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Qt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),re([[new jn(1.5),3813432,0,.5],[new jn(.75),4865092,1.6,.2]]),null,as([[cr(2.5,.14),16734740,.3,.02],[cr(1.5,.2),16752688,.5,.03]])],moon:()=>[re([[new jn(1.7),9277854,0,.7],[new jn(1.05),10725299,1.9,.35,.5],[new jn(.7),7633030,-1.5,.25,.9]]),re([[Xe(.7,3.4,5),5925532,0,1.6],[Xe(.5,2.3,5),7044272,.8,1,.3,-.35],[Xe(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new jn(.9),7633030,0,.1,.6]]),re([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Xe(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[cr(2.6,.1),5001310,0,.12]]),as([[Xe(.3,1.45,5),8381439,0,2.62],[Xe(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Xe(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[re([[Qt(.34,.75,6.4,7),6967094,0,3.2],[Xe(1,1.3,5),5915184,.4,.5,.3],[cr(3.4,1),2323514,0,6.6],[cr(2.6,.9),3117128,.7,7.6,.4],[cr(1.7,.8),5615694,-.4,8.5,-.3],[Qt(.05,.05,3,4),5216828,2.2,5,.6],[Qt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Qt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),re([[Qt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[qy(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Xe(.24,.9,5),16734794,0,2.7]]),re([[Bt(1.5,1.1,1.5),10132614,0,.5],[Qt(.55,.62,2.6,8),11184527,.1,2.2],[Bt(1.4,.4,1.4),9145976,.1,3.6],[Bt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[cr(.95,.2),6266954,.1,3.82],[cr(.8,.16),6266954,1.8,.72,.5]])]},kf={woods:()=>({solid:re([[Qt(2.1,3.3,13,8),15327954,0,6.5],[Qt(2.5,2.5,.5,8),8016440,0,12.8],[Xe(2.6,3,8),10829871,0,14.6],[Bt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Bt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Bt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:re([[Qt(3.4,5,10,8),11031866,0,5],[Qt(2.2,3,6,8),12875082,0,13],[new jn(4.2),11558975,.4,19],[Qt(4.6,6,8,9),12083778,11,4,-3],[Qt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:re([[Bt(9,4,7),8015412,0,2],[Bt(9.2,.5,7.2),6109734,0,4.1],[P2(10.4,3.6,8.6),15922943,0,4.3],[Bt(1.1,3.4,1.1),7171964,2.8,7,-1],[Bt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:as([[Bt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Bt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:re([[Qt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Qt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Qt(2.3,2.3,.4,12),3095116,0,18.4],[Xe(1.7,1.7,12),13184820,0,21.4]]),glow:as([[Qt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:re([[new zn(13,.35,6,40),8423592,0,17],[Bt(1,19,1),5857656,-4,8.6,1.6,-.42],[Bt(1,19,1),5857656,4,8.6,1.6,.42],[Bt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Bt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:as([[new zn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Bt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:re([[Bt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Bt(t,2.4,t),n%2?15852752:15325376,0,e],[Xe(t*1.06,1.3,4),4020840,0,e+1.75],[Bt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Qt(.1,.16,3,5),14066748,0,18]]),glow:as([0,1,2,3].map(n=>[Bt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:re([[Xe(4.6,22,6),3090224,0,10.5],[Xe(3.4,14,6),3879484,5.6,6.6,1.5],[Xe(2.8,10,6),2761258,-4.6,4.6,2]]),glow:as([[cr(7.4,.3),16734740,.6,.1,.6],[Bt(.34,7,.3),16742946,.7,5,3.05,.12],[Bt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:re([[new kn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Qt(6.3,6.6,1.2,14),9146790,0,.4],[new kn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Qt(3.8,4,1,12),9146790,9.4,.3,1.5],[Qt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new kn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Qt(3,3.2,.9,12),9146790,-8.6,.3,2],[Qt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Qt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Bt(2.6,.16,.16),10133942,-3,11.5,-6.5],[Qt(.25,.35,5,6),10133942,12.6,2.5,-5],[Qt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:as([...[-2,-1,0,1,2].map(n=>[Bt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Bt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Bt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[ki(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:re([...[0,1,2,3,4].map(n=>[Bt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Bt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Bt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Bt(4.6,3.4,4.2),10132614,0,16.6],[Bt(5.4,.7,5),11907993,0,18.6],[Bt(1.6,2.4,.3),3095092,0,16.2,2.1],[Qt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Qt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:as([[Xe(.5,1.3,6),16752688,-4.6,2.3,12],[Xe(.5,1.3,6),16752688,4.6,2.3,12],[Bt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Jy=()=>re([[Bt(1.6,.7,4.6),16250094,0,.3],[Bt(1.7,.2,4.7),3108804,0,.62],[Qt(.07,.09,6.4,5),9071176,0,3.8,.3],[L2(),16777215,0,1]]);function Ky(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=sn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new xs(n);r.wrapS=r.wrapT=Nr,r.colorSpace=Ln;let o=Object.assign(new gi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let d=new Rn(l,c+24,h),p=d.attributes.uv,u=d.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,u.getY(y)?.01:p.getX(y)*l/16,u.getY(y)?.01:p.getY(y)*(c+24)/32);d.translate(0,c/2-12,0);let f=y=>as([[Bt(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Bt(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Bt(.3,.35,h+.5),y,l/2+.1,c-.6],[Bt(.3,.35,h+.5),y,-l/2-.1,c-.6],[Bt(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:d,material:o,frames:[16727972,3135743,16763210].map(f)}})}var jy=52,D2=2.4,N2=1.25,U2=130,Om=n=>Object.assign(n,{userData:{own:!0}}),F2=new wt(1318204),Qy=n=>n.lerp(F2,.86),Ga=(n,t)=>Om(new we({map:rs(),color:n,transparent:!0,opacity:t,blending:Gn,depthWrite:!1,fog:!1}));function Bm(n){let t=new ac(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Ui(Om(new Ti({map:rs(),color:16773590,transparent:!0,blending:Gn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var Fm=null;function zf(n,t){t&&!n.userData.ahead&&(Fm||={geo:new Bn(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:Ga(16773324,.3)},n.add(n.userData.ahead=new ee(Fm.geo,Fm.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function t_(n,t){let e=[],i=t.spokes,s=t.half+D2,r=(_,S,v,E)=>{t.clear(_,S)&&e.push({x:_,z:S,face:Math.atan2(-E,v),lean:0,spin:0,way:0,down:!1})};for(let _ of t.rings)for(let S=0,v=Math.round(Math.PI*2*_/jy/2)*2;S<v;S++){let E=(S+.5)/v*Math.PI*2,M=S%2?1:-1,m=Math.sin(E),b=Math.cos(E);i.every(L=>Math.abs(Math.atan2(Math.sin(E-L),Math.cos(E-L)))*_>20)&&r(m*(_+s*M),b*(_+s*M),m*M,b*M)}for(let _ of i)for(let S=44,v=0;S<t.ring-20;S+=jy,v++){if(t.rings.some(b=>Math.abs(b-S)<20))continue;let E=v%2?1:-1,M=Math.cos(_)*E,m=-Math.sin(_)*E;r(Math.sin(_)*S+M*s,Math.cos(_)*S+m*s,M,m)}let o=(_,S)=>{let v=new mi(_,S,e.length);return v.frustumCulled=!1,n.add(v),v},a=o(re([[Qt(.09,.15,6.4,8),5857914,0,3.2],[Bt(2.3,.12,.12),5857914,-1.1,6.3],[Bt(1,.16,.4),3949398,-2.1,6.27]]),Cn);a.castShadow=!0;let l=o(re([[Bt(.84,.06,.3),16777215,-2.1,6.17]]),Om(new we({color:t.night?new wt(16765066).multiplyScalar(3):15986658}))),c=new Bn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,Ga(16762490,.55)):null,d=new Ke,p=new X,u=new X(0,1,0),f=new Ni;function y(_,S){d.position.set(_.x,0,_.z),d.scale.setScalar(1),f.setFromAxisAngle(u,_.face),d.quaternion.setFromAxisAngle(p.set(Math.cos(_.way),0,-Math.sin(_.way)),_.lean).multiply(f),d.updateMatrix(),a.setMatrixAt(S,d.matrix),a.instanceMatrix.needsUpdate=!0,d.scale.setScalar(_.down?0:1),d.updateMatrix(),l.setMatrixAt(S,d.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(S,d.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let g=t.night?Bm(n):null,x=0;return{posts:e,count(){let _=x;return x=0,_},update(_,S){let v=Math.hypot(_.vx,_.vz),E=Math.sin(_.h),M=Math.cos(_.h);e.forEach((m,b)=>{let L=m.x-_.x,A=m.z-_.z,N=Math.abs(L)+Math.abs(A);if(m.down&&m.spin&&(m.spin+=Math.sin(Math.max(.2,m.lean))*9*S,m.lean+=m.spin*S,m.lean>1.53&&(m.lean=1.53,m.spin=m.spin>1.2?-m.spin*.22:0),m.moved=!0),m.down){N>U2*1.4&&(m.down=!1,m.lean=m.spin=0,m.moved=!0);return}if(N>4||v<2||_.y>5)return;let B=Math.max(-1.2,Math.min(1.2,L*E+A*M));Math.hypot(L-E*B,A-M*B)>N2||(Object.assign(m,{down:!0,moved:!0,way:Math.atan2(_.vx,_.vz),spin:1.6+v*.07}),x++,_.vx*=.985,_.vz*=.985)})},frame(_){e.forEach((S,v)=>{S.moved&&(y(S,v),S.moved=!1)}),g?.frame(_)}}}var de=8,pn=2,Ao=X,km=200,qn=(n,t)=>n.bank*Ct(t,-de-1,de+1),e_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function O2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=sn(7),s=o=>(o+de)/(de*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let d=0;d<5;d++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new xs(t);return r.wrapS=r.wrapT=Nr,r.colorSpace=Ln,r}var hr=O2(),Ro=new Oi({color:14673132,metalness:.8,roughness:.38,side:$e}),Cn=new gi({vertexColors:!0,flatShading:!0}),zm=new we({color:new wt(16767392).multiplyScalar(2.4)});function Hm(n,t){let e=new Be,i=y=>Object.assign(y,{userData:{own:!0}}),s=new kn(760,32,40),r=[],o=new wt,[a,l,c]=n.sky.map(y=>new wt(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let g=h.getY(y);g<110?o.lerpColors(c,l,Ct(g/110,0,1)):o.lerpColors(l,a,Ct((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Kt(r,3)),e.add(new ee(s,i(new we({vertexColors:!0,side:Hn,fog:!1,depthWrite:!1,toneMapped:!0}))));let d=new Ao(190,115,600),p=new Ui(i(new Ti({map:rs(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Gn,depthWrite:!1})));p.position.copy(d),p.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(p);let u=new ee(new kr(30,32),i(new we({color:new wt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(d),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let g=y/12*Math.PI*2+t()*.3,x=560,_=90+t()*150,S=new Ui(i(new Ti({map:rs(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(g)*x,_,Math.cos(g)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let y=[];for(let _=0;_<260;_++){let S=t()*Math.PI*2,v=.25+t()*1.2,E=740;y.push(Math.sin(S)*Math.cos(v)*E,Math.sin(v)*E,Math.cos(S)*Math.cos(v)*E)}let g=new Me;g.setAttribute("position",new Kt(y,3));let x=new Br(g,i(new er({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let g=y.getContext("2d"),x=sn(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,m=x()*256;for(let b=0;b<9;b++){let L=b/9*6.283,A=14+x()*32;g.lineTo(M+Math.cos(L)*A*1.3,m+Math.sin(L)*A)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,m=x()*256;g.beginPath(),g.moveTo(M,m),g.quadraticCurveTo(M+24,m-10,M+30+x()*44,m+4),g.stroke()}let _=g.createRadialGradient(168,96,30,128,128,128);_.addColorStop(0,"rgba(4,6,16,0)"),_.addColorStop(.62,"rgba(4,6,16,.18)"),_.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=_,g.fillRect(0,0,256,256);let S=new xs(y);S.colorSpace=Ln;let v=new Ui(Object.assign(new Ti({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));v.position.set(-190,205,610),v.scale.setScalar(150),e.add(v)}if(n.peak){let{x:y,r:g,h:x,color:_,top:S,glow:v}=n.peak,E=.72,M=A=>new wt(A).lerp(c,v?.14:.32),m=(A,N,B,k,V,J=1)=>{let nt=new ee(new ri(N,A,k-B,18,1,!0),i(new we({color:v&&J>1?new wt(V).multiplyScalar(J):M(V),fog:!1})));nt.position.set(y,(B+k)/2-45,590),e.add(nt)},b=v?26:8,L=A=>g+(b-g)*(1-(1-A)**1.7);for(let A=0;A<6;A++)m(L(A/6),L((A+1)/6),x*A/6,x*(A+1)/6,!v&&(A+1)/6>E?S:_);if(v){m(b-1,b-5,x-1,x+3,S,2.4);let A=new Ui(i(new Ti({map:rs(),color:S,fog:!1,transparent:!0,opacity:.55,blending:Gn,depthWrite:!1})));A.position.set(y,x-30,560),A.scale.set(230,170,1),e.add(A)}}function f(y,g,x,_){let S=[],v=[],E=[],M=[],b=(k,V,J,nt)=>{S.push(Math.sin(k)*J,V,Math.cos(k)*J),v.push(nt.r,nt.g,nt.b)};for(let k=0;k<84;k++){let V=k/84*Math.PI*2,J=V+Math.PI*2/84*(.7+t()*.3),nt=g*(.3+t()**2*.7)-25;b(V,-70,y,_),b(J,-70,y,_),b(J,nt,y,x),b(V,-70,y,_),b(J,nt,y,x),b(V,nt,y,x);for(let z=0;z<9;z++){let W=V+(J-V)*(.12+t()*.76),R=-20+t()*(nt+14);if(R>nt-5)continue;E.push(Math.sin(W)*(y-3),R,Math.cos(W)*(y-3));let F=new wt(t()<.7?16765066:t()<.5?8378623:16748496);M.push(F.r,F.g,F.b)}}let L=new Me;L.setAttribute("position",new Kt(S,3)),L.setAttribute("color",new Kt(v,3));let A=new ee(L,i(new we({vertexColors:!0,fog:!1,side:$e})));A.frustumCulled=!1,e.add(A);let N=new Me;N.setAttribute("position",new Kt(E,3)),N.setAttribute("color",new Kt(M,3));let B=new Br(N,i(new er({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));B.frustumCulled=!1,e.add(B)}return n.hills.forEach((y,g)=>{let x=660-g*55,_=96,S=[],v=[],E=new wt(y).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new wt(16180978).lerp(c,[.35,.2,.05][g]):null,m=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return f(x,m,E,E.clone().lerp(c,.3));for(let N=0;N<_;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(N*.37+g*2)));for(let N=0;N<_;N++){let B=N/_*Math.PI*2,k=(N+1)/_*Math.PI*2,V=b[N],J=b[(N+1)%_],nt=(D,G)=>[Math.sin(D)*x,G,Math.cos(D)*x],z=(D,G)=>D.forEach((et,Y)=>{S.push(...et),v.push(G[Y].r,G[Y].g,G[Y].b)}),W=E.clone().lerp(c,.35);z([nt(B,-70),nt(k,-70),nt(k,J-25)],[W,W,E]),z([nt(B,-70),nt(k,J-25),nt(B,V-25)],[W,E,E]);let R=b[(N+_-1)%_],F=k-B;if(M&&V>m*.62&&V>=R&&V>=J){let D=(G,et)=>[Math.sin(G)*(x-2),et,Math.cos(G)*(x-2)];z([D(B,V-25),D(B-F*.55,V+(R-V)*.55-25),D(B+F*.55,V+(J-V)*.55-25)],[M,M,M])}}let L=new Me;L.setAttribute("position",new Kt(S,3)),L.setAttribute("color",new Kt(v,3));let A=new ee(L,i(new we({vertexColors:!0,fog:!1,side:$e})));A.frustumCulled=!1,e.add(A)}),e}function B2(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([zm,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new X;for(let h of i){let d=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(h.matrixWorld);let p=h.material.color,u=d.attributes.position.count,f=new Float32Array(u*3);for(let g=0;g<u;g++)f.set([p.r,p.g,p.b],g*3);d.setAttribute("color",new nn(f,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(d),h.geometry.dispose(),h.removeFromParent()}for(let[h,d]of a){let p=new ee(Yr(d),Cn);p.castShadow=!0,h.add(p),d.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let d=t(l.setFromMatrixPosition(h.matrixWorld).z),p=d.id+"|"+h.material.id;c.has(p)||c.set(p,{into:d,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:d,list:p}of c.values())h.add(new ee(Yr(p),d)),p.forEach(u=>u.dispose())}function Gm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==hr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function n_(n,t){let e=[new Ao(0,0,-60),new Ao(0,0,0),new Ao(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function i_(n){let{out:t,h:e}=Ff(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Ao(...r))}var s_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},r_=391;function o_(n){let{base:t,layout:e,mirror:i,pieces:s}=ls(n);if(s)return i_(s);let r=sn(mn(t));for(let o=0;o<r_;o++)r();return s_(n_(r,Dm(e)),i)}function a_(n,t,e){Gm(n,e);let i=new Be,s=new Be;i.add(s),n.add(i);let r=new Map,o=(O,H=i)=>{let $=(H===s?"x":"w")+Math.floor(O/km);if(!r.has($)){let tt=new Be;tt.userData.z=(Math.floor(O/km)+.5)*km,H.add(tt),r.set($,tt)}return r.get($)},{name:a,place:l,layout:c,old:h,mirror:d,base:p,pieces:u}=ls(t),f=To(ls(t)),y=Dm(c),g=sn(mn(p)),x=sn(mn(p+"scenery")),_=sn(mn(p+"features"));for(let O=0;O<r_;O++)g();let S=Hm(f,x);n.add(S),n.fog=new uo(f.fog,f.haze||.0023);let v=u?i_(u):s_(n_(g,y),d),E=new Ra(v,!1,"centripetal"),M=Math.floor(E.getLength()/pn),m=[];for(let O=0;O<=M;O++){let H=O/M,$=E.getPointAt(H),tt=E.getTangentAt(H).setY(0).normalize();m.push({pos:$,t:tt,r:new Ao(tt.z,0,-tt.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<M-3;O++)m[O].curve=Ce(Math.atan2(m[O-3].t.x,m[O-3].t.z),Math.atan2(m[O+3].t.x,m[O+3].t.z))/(6*pn);let b=24,L=M-40,A=L-b,N=O=>Math.floor(b+A*O);for(let O=0;O<6&&!y.plain&&!u;O++){let H=N(.08+O*.15+g()*.05);for(let $=H;$<H+30;$++)m[$]&&(m[$].patch=!0)}for(let O=0;O<y.ramps;O++){let H=N(.14+O*.9/y.ramps+g()*.03);for(let $=0;$<8;$++)m[H+$].lift=2.6*($+1)/8}let B=[],k=O=>{let H=0,$=1/0;return m.forEach((tt,K)=>{let xt=(tt.pos.x-O.x)**2+(tt.pos.z-O.z)**2;xt<$&&($=xt,H=K)}),H};[...u||""].forEach((O,H)=>{let $=os[O].has,tt=$&&k(v[2+H*3]),K=$&&k(v[5+H*3]),xt=Math.round((tt+K)/2);if($==="ramp")for(let yt=0;yt<8;yt++)m[xt+yt].lift=2.6*(yt+1)/8;if($==="patch")for(let yt=tt+12;yt<K-12;yt++)m[yt].patch=!0;if($==="tunnel"){B.push({a:tt+14,b:K-12});for(let yt=tt+14;yt<=K-12;yt++)m[yt].tunnel=!0}}),m.forEach(O=>O.y=O.pos.y+O.lift);let V=O=>m.slice(O-12,O+12).every(H=>!H.lift&&!H.tunnel),J=[1,2,3,4].map(O=>{let H=N(O/5)+10;for(let $=0;u&&$<90;$++){if(V(H+$))return H+$;if(V(H-$))return H-$}return H});for(let O=0;O<60&&!h&&B.length<y.tunnels;O++){let H=N(.07+_()*.8),$=H+34+Math.floor(_()*26);if(!($>L-40||J.some(tt=>tt>H-10&&tt<$+10)||B.some(tt=>H<tt.b+70&&$>tt.a-70))&&!m.slice(H-14,$+20).some(tt=>tt.lift||Math.abs(tt.curve)>.02)){B.push({a:H,b:$});for(let tt=H;tt<=$;tt++)m[tt].tunnel=!0}}let nt=(O,H=0)=>B.some($=>O>$.a-H&&O<$.b+H),z=[];if(f.river)for(let O=0;O<4;O++){let H=N(.03+O*.24+_()*.05);z.push({from:H,to:Math.min(M-4,H+70+Math.floor(_()*70)),side:_()<.5?1:-1})}let W=(O,H,$)=>$>12&&$<24&&z.some(tt=>tt.side===H&&O>tt.from-3&&O<tt.to+3),R=(O,H)=>O.map(($,tt)=>{let K=0,xt=0;for(let yt=Math.max(0,tt-H);yt<=Math.min(M,tt+H);yt++)K+=O[yt],xt++;return K/xt}),F=R(m.map(O=>O.curve),8).map((O,H)=>m.slice(Math.max(0,H-6),H+12).some($=>$.lift)||H<b+10?0:Ct(-O*6.5,-.12,.12));R(F,5).forEach((O,H)=>m[H].bank=O);let D=(O,H,$,tt,K,xt,yt,Rt=!0,Ht=0,ve=M)=>{let en=[],ii=[],Gi=[],Li=new wt,li=yt===hr;for(let me=Ht;me<ve;me++){let cn=m[me],hn=m[me+1],xn=(si,Ps,Ko)=>[si.pos.x+si.r.x*Ps,(xt&&!(hn.lift<cn.lift)?si.y:si.pos.y)+qn(si,Ps)+Ko,si.pos.z+si.r.z*Ps],wn=[xn(cn,O,$),xn(cn,H,tt),xn(hn,H,tt),xn(cn,O,$),xn(hn,H,tt),xn(hn,O,$)];Li.set(K(me));for(let si of wn)en.push(...si),ii.push(Li.r,Li.g,Li.b);let Fn=me*pn/(de*2),Di=(me+1)*pn/(de*2);Gi.push(0,Fn,1,Fn,1,Di,0,Fn,1,Di,0,Di)}let ci=new Me;ci.setAttribute("position",new Kt(en,3)),ci.setAttribute("color",new Kt(ii,3)),ci.setAttribute("uv",new Kt(Gi,2)),ci.computeVertexNormals();let ce=new ee(ci,yt?.isMaterial?yt:Object.assign(new gi({vertexColors:!0,side:$e,map:li?hr:null}),{userData:{own:!li}}));li&&(ce.material.userData.own=!0),ce.receiveShadow=Rt,ce.frustumCulled=!1,i.add(ce)},G=f.storm==="rain"?Object.assign(new Oi({vertexColors:!0,side:$e,map:hr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,et=O=>G?new wt(O).multiplyScalar(.62):O;D(de,-de,0,0,O=>et(m[O].lift?4033535:m[O].patch?f.patch:f.road),!0,G||hr),D(.16,-.16,.03,.03,O=>O%6<3&&!m[O].patch&&!m[O].lift?16774872:m[O].patch?f.patch:f.road,!0);for(let O of[-1,1]){let H=(tt,K,xt,yt,Rt,Ht=!0)=>O>0?D(K,tt,yt,xt,Rt,Ht):D(-tt,-K,xt,yt,Rt,Ht);H(de-.5,de-.2,.035,.035,tt=>m[tt].patch?f.patch:15922423);let $=tt=>tt%2?16250094:14689836;H(de-.05,de+.2,.02,.18,$),H(de+.2,de+.62,.18,.18,$),H(de+.62,de+.82,.18,0,$),H(de+.82,de+1.3,-.02,-.02,()=>3948359),H(de+1.3,26,-.05,-3,()=>f.ground,!1),H(26,80,-3,-28,()=>f.ground,!1),H(80,130,-28,-52,()=>f.ground,!1);for(let[tt,K]of[[.42,.62],[.74,.94]])D(O*(de+.98),O*(de+.98),tt,K,()=>16777215,!0,Ro,!1)}let Y=f.sea&&Object.assign(new xo({color:f.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),it=new ee(new Bn(6e3,6e3),Y||Nf(f.ground));it.rotation.x=-Math.PI/2,it.position.set(0,f.sea?f.sea.y:-58,1200),it.userData.keep=!0,i.add(it);let ct=O=>Object.assign(new we({color:new wt(f.river.color).multiplyScalar(f.river.glow*O),side:$e}),{userData:{own:!0}});for(let{from:O,to:H,side:$}of z){let tt=K=>-.05-(K-de-1.3)/16.7*2.95;D($*14.5,$*21.5,tt(14.5)+.06,tt(21.5)+.06,()=>16777215,!1,ct(.55),!1,O,H),D($*16,$*20,tt(16)+.1,tt(20)+.1,()=>16777215,!1,ct(1),!1,O,H)}for(let{a:O,b:H}of B){for(let ce of[-1,1])D(ce*(de+.8),ce*10.6,.01,.01,()=>4870504,!1,null,!0,O,H);let $=12,tt=[],K=[],xt=new wt,yt=(ce,me,cn,hn,xn,wn=0)=>{let Fn=m[ce],Di=me/$*Math.PI,si=Math.cos(Di)*(cn+wn),Ps=Fn.pos.y+xn+Math.sin(Di)*(hn+wn);return[Fn.pos.x+Fn.r.x*si,Ps,Fn.pos.z+Fn.r.z*si]},Rt=(ce,me,cn,hn,xn)=>{tt.push(...ce,...me,...cn,...ce,...cn,...hn),xt.set(xn);for(let wn=0;wn<6;wn++)K.push(xt.r,xt.g,xt.b)},Ht=Array.from({length:H-O+3},()=>Array.from({length:$+1},()=>_()*2.6)),ve=new wt(f.ground).multiplyScalar(f.dim?1.25:.82),en=ve.clone().multiplyScalar(.86);for(let ce=O;ce<H;ce+=2)for(let me=0;me<$;me++){let cn=Math.min(H,ce+2),hn=ce-O,xn=cn-O;Rt(yt(ce,me,10.4,9.5,-1.2),yt(ce,me+1,10.4,9.5,-1.2),yt(cn,me+1,10.4,9.5,-1.2),yt(cn,me,10.4,9.5,-1.2),hn/2%6<1?9147832:5857919),Rt(yt(ce,me,16,14.5,-4,Ht[hn][me]),yt(ce,me+1,16,14.5,-4,Ht[hn][me+1]),yt(cn,me+1,16,14.5,-4,Ht[xn][me+1]),yt(cn,me,16,14.5,-4,Ht[xn][me]),(hn/2+me)%2?ve:en)}for(let ce of[O,H])for(let me=0;me<$;me++)Rt(yt(ce,me,10.4,9.5,-1.2),yt(ce,me+1,10.4,9.5,-1.2),yt(ce,me+1,16,14.5,-4,Ht[ce-O][me+1]),yt(ce,me,16,14.5,-4,Ht[ce-O][me]),4870248);let ii=new Me;ii.setAttribute("position",new Kt(tt,3)),ii.setAttribute("color",new Kt(K,3)),ii.computeVertexNormals();let Gi=new ee(ii,Object.assign(new gi({vertexColors:!0,side:$e}),{userData:{own:!0}}));Gi.castShadow=!0,i.add(Gi);let Li=[],li=(ce,me,cn,hn,xn)=>{let wn=(Ko,sp)=>yt(Ko,sp,xn,xn-.9,-1.2),Fn=wn(ce,me),Di=wn(ce,hn),si=wn(cn,hn),Ps=wn(cn,me);Li.push(...Fn,...Di,...si,...Fn,...si,...Ps)};for(let ce=O;ce<H;ce+=2)for(let[me,cn]of[[2.6,2.7],[$-2.7,$-2.6]])li(ce,me,Math.min(H,ce+2),cn,10.25);for(let ce of[O,H]){let me=m[ce],cn=ce===O?-.08:.08;for(let hn=0;hn<$;hn++){let xn=Fn=>(Fn[0]+=me.t.x*cn,Fn[2]+=me.t.z*cn,Fn),wn=[yt(ce,hn,10.4,9.5,-1.2),yt(ce,hn+1,10.4,9.5,-1.2),yt(ce,hn+1,10.8,9.9,-1.2),yt(ce,hn,10.8,9.9,-1.2)].map(xn);Li.push(...wn[0],...wn[1],...wn[2],...wn[0],...wn[2],...wn[3])}}let ci=new Me;ci.setAttribute("position",new Kt(Li,3)),i.add(new ee(ci,Object.assign(new we({color:new wt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:$e}),{userData:{own:!0}})))}let st=new Ke,rt=(O,H,$,{parent:tt=i,shadow:K=!1}={})=>{let xt=new Map;for(let yt of $){let Rt=o(yt.v.z,tt);xt.has(Rt)||xt.set(Rt,[]),xt.get(Rt).push(yt)}for(let[yt,Rt]of xt){let Ht=new mi(O,H,Rt.length);Rt.forEach((ve,en)=>{st.position.copy(ve.v),st.rotation.set(0,ve.rot||0,0),st.scale.setScalar(ve.sc||1),st.updateMatrix(),Ht.setMatrixAt(en,st.matrix)}),Ht.castShadow=K,Ht.computeBoundingSphere(),yt.add(Ht)}},St=(O,H,$)=>O.pos.y+qn(O,$*Math.min(H,de+1))-(H<26?.05+(H-de-1.3)/16.7*2.95:H<80?3+(H-26)/54*25:28+(H-80)/50*24),Nt=(O,H=de+5)=>m.every(($,tt)=>tt%4||($.pos.x-O.x)**2+($.pos.z-O.z)**2>($.tunnel?Math.max(H,21):H)**2),Ot=O=>!f.sea||O.y>f.sea.y+1.5,Zt=[];for(let O=0;O<M;O+=3)for(let H of[-1,1]){if(g()<.25)continue;let $=13+g()*40,tt=m[O],K=tt.pos.clone().addScaledVector(tt.r,H*$);if(!Nt(K))continue;K.y=St(tt,$,H);let xt={v:K,sc:.7+g()*.8,rot:g()*7};Ot(K)&&!W(O,H,$)&&Zt.push(xt)}let[ye,_t,Dt,Lt,Xt]=Bf[l](),kt=Zt.filter((O,H)=>H%5);rt(ye,Cn,kt.filter((O,H)=>H%3),{shadow:!0}),rt(_t,Cn,kt.filter((O,H)=>!(H%3)),{shadow:!0}),rt(Dt,Cn,Zt.filter((O,H)=>!(H%5))),Lt&&rt(Lt,$s,kt.filter((O,H)=>!(H%3))),Xt&&rt(Xt,$s,Zt.filter((O,H)=>!(H%5)));let ae=[];for(let O=0;O<M;O+=2)for(let H of[-1,1]){let $=34+x()*60,tt=m[O],K=tt.pos.clone().addScaledVector(tt.r,H*$).addScaledVector(tt.t,x()*4);if(!Nt(K))continue;K.y=St(tt,$,H);let xt={v:K,sc:.9+x()*1.1,rot:x()*7};Ot(K)&&!f.towers&&ae.push(xt)}if(rt(ye,Cn,ae.filter((O,H)=>H%3),{parent:s}),rt(_t,Cn,ae.filter((O,H)=>!(H%3)),{parent:s}),Lt&&rt(Lt,$s,ae.filter((O,H)=>!(H%3)),{parent:s}),f.towers){let O=[[],[],[]],H=tt=>Math.min(...m.map((K,xt)=>xt%3?1/0:Math.hypot(K.pos.x-tt.x,K.pos.z-tt.z))),$=[];for(let tt=4;tt<M;tt+=9)for(let K of[-1,1])for(let xt of[25,48,72]){let yt=m[tt],Rt=xt+_()*9,Ht=yt.pos.clone().addScaledVector(yt.r,K*Rt);if(_()<.12||H(Ht)<21||$.some(en=>(en.x-Ht.x)**2+(en.z-Ht.z)**2<400))continue;Ht.y=St(yt,Rt,K),$.push(Ht);let ve=xt===25?_()<.75?0:1:Math.floor(_()*3);O[ve].push({v:Ht,rot:Math.atan2(yt.t.x,yt.t.z),tone:Math.floor(_()*3),far:xt>60})}Ky().forEach(({geo:tt,material:K,frames:xt},yt)=>{rt(tt,K,O[yt].filter(Rt=>!Rt.far)),rt(tt,K,O[yt].filter(Rt=>Rt.far),{parent:s}),xt.forEach((Rt,Ht)=>rt(Rt,$s,O[yt].filter(ve=>ve.tone===Ht)))})}let $t=kf[l](),te=[];for(let O=0;O<24&&te.length<3;O++){let H=N(.06+O%3*.3+_()*.24),$=_()<.5?1:-1,tt=m[H],K=$t.off+_()*6,xt=tt.pos.clone().addScaledVector(tt.r,$*K);xt.y=St(tt,K,$)-.6,!(!Nt(xt,$t.off-12)||!Ot(xt)||te.some(yt=>yt.v.distanceTo(xt)<250))&&te.push({v:xt,rot:Math.atan2(-tt.r.x*$,-tt.r.z*$),sc:$t.grow||1})}if(rt($t.solid,Cn,te,{shadow:!0}),$t.glow&&rt($t.glow,$s,te),f.sea){let O=[];for(let H=10;H<M;H+=26)for(let $ of[-1,1]){let tt=m[H],K=tt.pos.clone().addScaledVector(tt.r,$*(105+_()*90));K.y=f.sea.y;let xt={v:K,rot:_()*7,sc:1.2+_()*1.4};Nt(K,95)&&O.push(xt)}rt(Jy(),Cn,O)}let be=[];for(let O=0;O<M;O+=2)for(let H of[-1,1]){let $=de+2.4+x()*5,tt=m[O],K=tt.pos.clone().addScaledVector(tt.r,H*$).addScaledVector(tt.t,x()*4);K.y=St(tt,$,H);let xt={v:K,sc:.22+x()*.3,rot:x()*7};!nt(O,3)&&!W(O,H,$)&&be.push(xt)}rt(re([[Xe(.9,1.6,5),f.tuft[0],0,.7],[Xe(.7,1.1,5),f.tuft[1],.7,.5]]),Cn,be,{parent:s});let Se=[],I=[],Mt=[],ht=[];for(let O=8;O<M-4;O+=15){if(nt(O,2))continue;let H=m[O],$=O/15%2<1?1:-1,tt=Math.atan2(H.t.x,H.t.z)+($>0?0:Math.PI),K=H.pos.clone().addScaledVector(H.r,$*(de+2.1));K.y=H.y-H.lift+qn(H,$*(de+1))-.1,Se.push([O,$,3]),ht.push([O,$]),I.push({v:K,rot:tt}),Mt.push({v:K.clone().addScaledVector(H.r,-$*1.7).add(new Ao(0,6.35,0)),rot:tt})}if(rt(re([[Qt(.1,.16,6.5,6),4870236,0,3.25],[Bt(1.9,.1,.1),4870236,-.9,6.5],[Bt(.66,.12,.36),2895928,-1.7,6.46]]),Cn,I),rt(Bt(.5,.07,.26),zm,Mt),f.night){let O=[],H=[],$=de-.6,tt=6;for(let[yt,Rt]of ht)for(let Ht=-tt;Ht<tt;Ht++){let ve=m[yt+Ht],en=m[yt+Ht+1];if(!ve||!en||ve.tunnel||en.tunnel)continue;let ii=(li,ci,ce)=>{O.push(li.pos.x+li.r.x*ci,(en.lift<ve.lift?li.pos.y:li.y)+qn(li,ci)+.05,li.pos.z+li.r.z*ci),H.push(.5+(ci-Rt*4)/22,ce)},Gi=.5+Ht/(tt*2),Li=.5+(Ht+1)/(tt*2);ii(ve,$,Gi),ii(ve,-$,Gi),ii(en,-$,Li),ii(ve,$,Gi),ii(en,-$,Li),ii(en,$,Li)}let K=new Me;K.setAttribute("position",new Kt(O,3)),K.setAttribute("uv",new Kt(H,2));let xt=new ee(K,Ga(16762490,.4));xt.material.side=$e,xt.frustumCulled=!1,xt.userData.moving=!0,i.add(xt)}let Et=[];for(let O=0;O<=M;O+=2)for(let H of[-1,1]){let $=m[O],tt=$.pos.clone().addScaledVector($.r,H*(de+1.04));tt.y=(O&&m[O-1].lift>$.lift?$.pos.y:$.y)+qn($,H*(de+1))+.42,Et.push({v:tt,rot:Math.atan2($.t.x,$.t.z)})}rt(Bt(.12,1.06,.16),Nf(5660009),Et);let lt=Vy(),Gt=(O,H,$,tt=7.6)=>{let K=m[O],xt=new Be,yt=de+1.7;Se.push([O,1,3],[O,-1,3]);for(let Ht of[-yt,yt])_i(.55,tt+3,.55,5857648,Ht,(tt-3)/2,0,xt),_i(1.2,.5,1.2,2764600,Ht,.1,0,xt);for(let Ht of[tt-.2,tt+2.1])_i(yt*2+.55,.22,.3,5857648,0,Ht,.12,xt);for(let Ht=-yt+1.2;Ht<yt-1;Ht+=2.4){let ve=_i(.12,2.6,.12,7634317,Ht,tt+.95,.2,xt);ve.rotation.z=Math.round(Ht/2.4)%2?.75:-.75}let Rt=lt.sign(H,de*2-1,2.1,"#11141d","#ffffff");Rt.position.set(0,tt+.95,-.14),Rt.rotation.y=Math.PI,xt.add(Rt),_i(de*2-.7,.22,.12,$,0,tt+2,-.14,xt),_i(de*2-.7,.22,.12,$,0,tt-.1,-.14,xt);for(let Ht of[-6,-2,2,6]){let ve=new ee(new Rn(.5,.14,.2),zm);ve.position.set(Ht,tt-.38,-.1),xt.add(ve)}xt.position.set(K.pos.x,K.y,K.pos.z),xt.lookAt(xt.position.clone().add(K.t)),i.add(xt)};for(let O=150,H=0;O<M-60;O+=190,H++){if(m[O].lift||nt(O,8)||J.some(K=>Math.abs(K-O)<30))continue;let[$,tt]=e_[H%e_.length];Gt(O,$,tt)}let Tt=[],At=[b+6,b+20,L-20,L-6];for(let O of At)for(let H of[-1,1]){let $=m[O],tt=new Be;Se.push([O,H,8]);for(let xt=0;xt<5;xt++)_i(1.7,1+xt*.8,14,xt%2?10134453:8555680,H*xt*1.7,(1+xt*.8)/2,0,tt);for(let xt of[-7,0,7])_i(.22,9,.22,5857648,H*8.2,4.5,xt,tt);let K=_i(7.6,.24,15,O<b+14?4033535:15025467,H*5,9,0,tt);K.rotation.z=H*.12,tt.position.copy($.pos).addScaledVector($.r,H*(de+3.6)),tt.position.y-=1,tt.rotation.y=Math.atan2($.t.x,$.t.z),i.add(tt);for(let xt=0;xt<3;xt++)for(let yt=-6;yt<=6;yt+=1.5){let Rt=$.pos.clone().addScaledVector($.r,H*(de+3.6+xt*2)).addScaledVector($.t,yt+g()*.5);Rt.y=$.pos.y+1+xt,Tt.push({v:Rt,sc:1,rot:g()*7,row:xt})}}let U=[15025467,4033535,15906852,15922423].map(O=>re([[Bt(.36,.48,.24),O,0,.24],[new ss(.15,0),13209446,0,.64]])),T=[];for(let O of At)for(let H of[-1,1])for(let $=0;$<5;$++)for(let tt=-6.6;tt<=6.6;tt+=.8){if(x()<.25)continue;let K=m[O],xt=K.pos.clone().addScaledVector(K.r,H*(de+3.6+$*1.7)).addScaledVector(K.t,tt);xt.y=K.pos.y+$*.8,T.push({v:xt,rot:Math.atan2(K.t.x,K.t.z),shirt:Math.floor(x()*4)})}U.forEach((O,H)=>rt(O,Cn,T.filter($=>$.shirt===H),{parent:H<2?i:s}));let Q=[],vt=[];for(let O=30;O<M-30;O+=4){let H=m[O];if(Math.abs(H.curve)<.014||nt(O,4))continue;let $=H.curve>0?-1:1,tt=H.pos.clone().addScaledVector(H.r,$*(de+2.4));tt.y=H.y+qn(H,$*(de+1))-.2,Q.push({v:tt}),Se.push([O,$,3]),O%12<4&&vt.push({i:O,outside:$})}let dt=()=>{let O=new zn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};rt(re([[dt(),1513759,0,.25],[dt(),15264752,0,.72],[dt(),1513759,0,1.19]]),Cn,Q,{shadow:!0});for(let{i:O,outside:H}of vt){let $=m[O],tt=lt.sign($.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");tt.position.copy($.pos).addScaledVector($.r,H*(de+3.3)),tt.position.y+=2.2+qn($,H*(de+1)),tt.rotation.y=Math.atan2($.t.x,$.t.z)+Math.PI,i.add(tt)}let Pt=[Zi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,H=0;O<L-10;O+=85,H++){if(nt(O,6))continue;let $=m[O],tt=H%2?1:-1,K=new Be;_i(.3,4,.3,2764600,-4,2,0,K),_i(.3,4,.3,2764600,4,2,0,K);let xt=lt.sign(Pt[H%Pt.length],10,2.8);xt.position.set(0,5.2,-.02),xt.rotation.y=Math.PI,K.add(xt),_i(10.2,3,.1,2764600,0,5.2,.07,K),K.position.copy($.pos).addScaledVector($.r,tt*(de+7)),K.position.y-=1.2,K.lookAt(K.position.clone().add($.t)),i.add(K),Se.push([O,tt,5])}Gt(b,Zi.gameName.toUpperCase(),"#3d8bff"),J.forEach((O,H)=>Gt(O,"CHECKPOINT "+(H+1),"#ff7a1a")),Gt(L,"FINISH","#3d8bff");let Ut=(O,H,$,tt)=>{let K=m[H];O.position.copy(K.pos).addScaledVector(K.r,$),O.position.y=Math.max(K.y,m[H+2].y)+qn(K,$)+tt,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(K.t.x,K.t.z),Math.atan(K.bank)),i.add(O)},pt=new Fi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new bt(...O))),mt=[],Ft=Object.assign(new we({color:new wt(3528447).multiplyScalar(2.4),side:$e}),{userData:{own:!0}});for(let O=0;O<9;O++){let H=N(.05+O*.105+g()*.03),$=m[H];if($.lift||m[H+6].lift)continue;let tt=Ct($.curve*260,-4,4),K=new Be;for(let xt=0;xt<3;xt++){let yt=new ee(new go(pt),Ft);yt.rotation.x=Math.PI/2,yt.position.z=xt*2-2,K.add(yt)}Ut(K,H,tt,.12),mt.push({i:H,x:K.position.x,z:K.position.z})}let jt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(H=>[Bt(.4,.42,.2),H%2?16250094:14689836,-1+H*.4,O,0])),q=[-1,1].flatMap(O=>[[Bt(.14,1.55,.14),2764600,O,.78,.14],[Bt(.3,.1,.8),2764600,O,.05,.14],[Bt(.22,.22,.22),16757279,O,1.66,.14]]),gt=[],It=re([...jt,...q]);for(let O=0;O<10&&!y.plain;O++){let H=N(.1+O*.088+g()*.02),$=m[H];if(m.slice(H-25,H+8).some(xt=>xt.lift||xt.tunnel)||J.some(xt=>Math.abs(xt-H)<8))continue;let tt=($.curve>0?-1:$.curve<0||g()<.5?1:-1)*(2.5+g()*3),K=new ee(It,Cn);K.castShadow=!0,K.position.copy($.pos).addScaledVector($.r,tt),K.position.y=$.y+qn($,tt),K.rotation.y=Math.atan2($.t.x,$.t.z),K.userData.moving=!0,i.add(K),gt.push({i:H,x:K.position.x,z:K.position.z,y:K.position.y,off:tt,mesh:K})}return lt.paint(),B2(i,o,[Ft,lt.surface]),{id:t,name:a,layout:c,S:m,n:M,start:b,finish:L,cps:J,pads:mt,hazards:gt,tunnels:B,biome:f,biomeName:l,mirror:d,wet:G,night:!!f.night,lights:f.night?Bm(i):null,beside:Se,world:i,sky:S,extra:s,slices:[...r.values()]}}var Hf=[0,45,85,125,165,205],l_=Math.PI*.75,k2=Math.PI*2.25;function Gf(n){let t=1;for(;t<Hf.length&&n>=Hf[t];)t++;let e=Hf[t-1],i=Hf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function c_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Gf(o);r+=(h-r)*Math.min(1,l*12);let d=i/2,p=s/2,u=Math.min(i,s)/2-9,f=g=>l_+(k2-l_)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(d,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,_=x<r;t.beginPath(),t.arc(d,p,u,f(x),f(x+.025)),t.lineWidth=9,t.strokeStyle=_?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=_?a?14:6:0,t.stroke()}t.shadowBlur=0;let y=f(r);return t.beginPath(),t.moveTo(d+Math.cos(y)*u*.68,p+Math.sin(y)*u*.68),t.lineTo(d+Math.cos(y)*(u+5),p+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Vm=.621371,z2=3.28084,H2=()=>/-(US|GB|LR)$/i.test(navigator.language||""),ur=ft.get("miles")??H2(),h_=()=>ur;function u_(n){ur=n,ft.set("miles",n)}var Wm=()=>ur?"mph":"km/h",$m=n=>n*(ur?Vm:1),fr=n=>`${Math.round($m(n))} ${Wm()}`,cs=(n,t=1)=>`${(n*(ur?Vm:1)).toFixed(t)} ${ur?"miles":"km"}`,Co=n=>ur?`${+(n*Vm).toFixed(n<50?1:0)} miles`:`${n} km`,dr=(n,t=1)=>`${Math.round(n*(ur?z2:1)/t)*t} ${ur?"ft":"m"}`;var Xm=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Pc=["","Bronze","Silver","Gold"],G2=["","\u{1F949}","\u{1F948}","\u{1F947}"],Vf=3528447,V2=11889663,W2=16761375,qm={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Xm},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:fr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>dr(n)}},Lc=(n,t)=>t==null||!t?0:n.medals.filter(e=>qm[n.kind].low?t<=e:t>=e).length;function f_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(D,G)=>[Math.sin(D)*G,Math.cos(D)*G],h=(D,G,et,Y)=>Array.from({length:Y},(it,ct)=>c(G+(et-G)*(ct+1)/Y,D)),d=(D,G,et,Y)=>Array.from({length:Y},(it,ct)=>c(s[D],G+(et-G)*(ct+1)/Y));function p(D,G,et){let Y=[],it=D;for(let ct=0;ct<et;ct++){it+=.2;let st=c(it,G);for(let rt=0;rt<40;rt++){let[St,Nt]=c(it+t.random()*.06,G+(ct%2?1:-1)*(12+t.random()*34));if(r(St,Nt,9)){st=[St,Nt];break}}Y.push(st)}return Y}let u=t.trials({arc:h,spoke:d,wild:p,ring:e,S:s,TURN:l}).map((D,G)=>({id:`trial${G}`,kind:"trial",...D}));for(let D of u){let[G,et]=D.route[0],[Y,it]=D.from,ct=Math.atan2(G-Y,et-it),st=[Y,it];t:for(let rt=0;rt<60;rt+=4)for(let St of D.open?[0,6,-6]:[i+4.5,-i-4.5]){let Nt=Y-Math.sin(ct)*rt+Math.cos(ct)*St,Ot=it-Math.cos(ct)*rt-Math.sin(ct)*St;if(r(Nt,Ot,5)){st=[Nt,Ot];break t}}[D.px,D.pz]=st,D.h=Math.atan2(G-D.px,et-D.pz),D.x=D.px-Math.sin(D.h)*14,D.z=D.pz-Math.cos(D.h)*14}t.zones.forEach(([D,G,et=e],Y)=>{let[it,ct]=c(D-34/et,et);u.push({id:`drift${Y}`,kind:"drift",name:t.zoneNames[Y],medals:t.driftMedals,from:D,to:G,r:et,x:it,z:ct,h:D-34/et+Math.PI/2});for(let st of[-i+.5,i-.5])o(Array.from({length:21},(rt,St)=>c(D+(G-D)*St/20,et+st)),.4,.07,V2);for(let st of[D,G])g("DRIFT ZONE",...c(st,et),st+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((D,G)=>{let[et,Y]=c(D.a,40);u.push({id:`trap${G}`,kind:"trap",name:t.trapNames[G],medals:[190,225,245],x:et,z:Y,h:D.a})});{let D=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:D.x-Math.sin(D.dir)*70,z:D.z-Math.cos(D.dir)*70,h:D.dir})}let f=D=>Object.assign(D,{userData:{own:!0}}),y=(D,G=1)=>f(new we({color:new wt(D).multiplyScalar(1.6),transparent:G<1,opacity:G,depthWrite:G>=1,side:$e}));function g(D,G,et,Y,it,ct,st,rt){let St=new Be,Nt=t.steel,Ot=it/2-.3;for(let ye of[-Ot,Ot]){let _t=new ee(new Rn(rt?.5:.16,ct,rt?.5:.16),Nt);_t.position.set(ye,ct/2,0),St.add(_t)}let Zt=za(D,it,rt?2:1.1,"#11141d",st);Zt.position.y=ct,St.add(Uf(Zt)),St.position.set(G,0,et),St.rotation.y=Y+Math.PI,n.add(St)}let x=new ec(3.1,4,36),_=new ri(.5,.5,26,8,1,!0),S=y(Vf),v=y(Vf,.2);for(let D of u)if(D.kind==="trial"){let G=new ee(x,S),et=new ee(_,v);G.rotation.x=-Math.PI/2,G.position.set(D.px,.08,D.pz),et.position.set(D.px,13,D.pz),n.add(G,et),g("TIME TRIAL",D.px+Math.sin(D.h)*5,D.pz+Math.cos(D.h)*5,D.h,4.4,3.4,"#35d6ff")}let E=new zn(i-.6,.26,8,40),M=new ri(.6,.6,60,8,1,!0),m=[1,.3].map((D,G)=>{let et=new Be,Y=y(Vf,D);return et.add(new ee(E,Y)),G||et.add(new ee(M,v)),et.children[0].position.y=1.6,et.visible=!1,et.userData.skin=Y,n.add(et),et});function b(){m.forEach((D,G)=>{let et=N&&N.route[B+G];if(D.visible=!!et,!et)return;let Y=N.route[B+G-1]||[N.px,N.pz];D.position.set(et[0],0,et[1]),D.rotation.y=Math.atan2(et[0]-Y[0],et[1]-Y[1]),D.userData.skin.color.set(B+G===N.route.length-1?W2:Vf).multiplyScalar(1.6)})}let L=()=>{let D=ft.get("events"+a);return D&&typeof D=="object"?D:{}},A=D=>D.kind==="trap"?ft.get(`trap${a}${D.id.slice(4)}`):D.kind==="jump"?ft.get("jump"+a):L()[D.id],N=null,B=0,k=0,V=null,J=0,nt=null,z={};function W(){let D=ft.get("eventWins")||{},G=Object.fromEntries(u.map(et=>[t.id+"/"+et.id,Lc(et,z[et.id])]).filter(([et,Y])=>Y>(D[et]||0)));Object.keys(G).length&&ft.set("eventWins",{...D,...G})}z=Object.fromEntries(u.map(D=>[D.id,A(D)])),W();function R(D,G){let et=z[D.id],Y=qm[D.kind],it=!et||(Y.low?G<et:G>et),ct=Lc(D,G),st=Lc(D,et);it&&((D.kind==="trial"||D.kind==="drift")&&ft.set("events"+a,{...L(),[D.id]:+G.toFixed(2)}),z[D.id]=G,W());let rt=ct<3?`${Pc[ct+1]} is ${Y.show(D.medals[ct])}`:"";return{text:`${G2[ct]} ${Y.show(G)}${it&&et?"  NEW BEST":""}`.trim(),more:`${D.name}. ${ct?`${Pc[ct]} medal. `:""}${rt}`,secs:2.4,tone:ct?1040:520,medal:ct,fresh:ct>st}}let F=()=>{N=null,V=null,b()};return{events:u,stop:F,get target(){return N?{x:N.route[B][0],z:N.route[B][1],name:B===N.route.length-1?"Finish":`Gate ${B+1}`}:null},get line(){if(N){let D=[...N.medals].reverse().find(G=>k<=G);return`\u23F1\uFE0F ${Xm(k)}   Gate ${B+1} of ${N.route.length}${D?`   ${Pc[N.medals.indexOf(D)+1]} ${Xm(D)}`:""}`}if(V){let D=V.medals.find(G=>J<G);return`\u{1F300} ${Math.round(J)} points${D?`   ${Pc[V.medals.indexOf(D)+1]} ${D}`:"   Gold!"}`}return""},table:()=>u.map(D=>{let G=z[D.id],et=Lc(D,G),Y=qm[D.kind];return{...D,icon:Y.icon,word:Y.word,medal:et,best:G?Y.show(G):"",want:et<3?`${Pc[et+1]}: ${Y.show(D.medals[et])}`:"Gold won"}}),won:()=>u.filter(D=>Lc(D,z[D.id])).length,record(D,G){let et=u.find(it=>it.id===D);return R(et,G)},update(D,G,et){if(et)return null;let Y=u.find(St=>St.kind==="trial"&&Math.hypot(D.x-St.px,D.z-St.pz)<4.2)||null,it=Y&&Y!==nt;if(nt=Y,it)return N=Y,B=0,k=0,V=null,b(),{text:Y.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){k+=G;let[St,Nt]=N.route[B];if(Math.hypot(D.x-St,D.z-Nt)<i+1){if(B++,B<N.route.length)return b(),{tone:700+B*20};let Ot=N,Zt=k;return F(),R(Ot,Zt)}return k>N.medals[0]*1.6+8?(F(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let ct=Math.hypot(D.x,D.z),st=(Math.atan2(D.x,D.z)+l*2)%l,rt=u.find(St=>St.kind==="drift"&&Math.abs(ct-St.r)<i+6&&((st-St.from)%l+l)%l<St.to-St.from)||null;if(rt&&!V)return V=rt,J=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(V&&rt===V)D.drifting&&!D.air&&(J+=Math.abs(Math.sin(Ct(D.lead,-1.2,1.2)))*Math.hypot(D.vx,D.vz)*G*10);else if(V){let St=V,Nt=J;if(V=null,Nt>20)return R(St,Nt)}return null}}}var d_=3.4,$2=26,p_=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Ms={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},X2={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Ym=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Qt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Wf=(n,t,e)=>[[Bt(1.5,.18,.06),16774088,0,e,n],[Bt(1.5,.18,.06),16726576,0,e,-t]],q2=[()=>re([[Bt(1.8,.62,4),16777215,0,.72],[Bt(1.6,.58,2.2),1778224,0,1.3,-.35],[Bt(1.5,.12,1.8),16777215,0,1.62,-.4],...Wf(2.02,2.02,.78),...Ym(.82,1.25)]),()=>re([[Bt(1.95,1.75,4.6),16777215,0,1.4],[Bt(1.75,.62,.1),1778224,0,1.75,2.3],[Bt(1.99,.5,1),1778224,0,1.75,1.35],...Wf(2.33,2.33,.8),...Ym(.86,1.5)]),()=>re([[Bt(1.9,.6,4.9),16777215,0,.85],[Bt(1.7,.75,1.6),1778224,0,1.45,.45],[Bt(1.6,.12,1.4),16777215,0,1.86,.4],[Bt(1.5,.1,1.9),2764602,0,1.17,-1.4],...Wf(2.47,2.47,.9),...Ym(.86,1.55)])];function Zm(n,t,e,i){let{car:s}=n,r=s.userData;s.visible=t.size>.02,s.position.set(t.x,0,t.z),s.scale.setScalar(Math.max(.02,t.size)),s.rotation.set(0,t.h,0),n.v=t.v,r.body.rotation.z=Ct(t.v*t.turn/42,-1,1)*.085,r.body.rotation.x=-Ct(t.push/36,-1,1)*.065;let o=t.push<-7;r.halo.visible=o,r.brake.emissiveIntensity=o?3.4:2;for(let a of r.wheels)a.spin.rotation.x+=t.v*e/.52,a.front&&(a.hub.rotation.y=Ct(t.turn*.5,-.4,.4));for(let a of r.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.5)}function m_(n,t,e){let i=Math.PI*2,s=(R,F)=>[Math.sin(R)*F,Math.cos(R)*F],r=(R,F,D)=>{let G=Math.ceil(Math.abs(D-F)*R/3);return Array.from({length:G},(et,Y)=>s(F+(D-F)*Y/G,R))},o=(R,F,D)=>{let G=Math.ceil(Math.abs(D-F)/3);return Array.from({length:G},(et,Y)=>s(R,F+(D-F)*Y/G))};function a(R){let F=R.length,D=ct=>R[(ct+F)%F],G=R.map((ct,st)=>{let[rt,St]=D(st-1),[Nt,Ot]=D(st+1),Zt=Math.hypot(Nt-rt,Ot-St)||1;return[ct[0]-(Ot-St)/Zt*d_,ct[1]+(Nt-rt)/Zt*d_]});for(let ct=0;ct<3;ct++)G=G.map((st,rt)=>{let St=[0,0];for(let Nt=-3;Nt<=3;Nt++){let Ot=G[(rt+Nt+F)%F];St[0]+=Ot[0]/7,St[1]+=Ot[1]/7}return St});let et=G.map((ct,st)=>Math.hypot(G[(st+1)%F][0]-ct[0],G[(st+1)%F][1]-ct[1])||.01),Y=G.map((ct,st)=>Math.atan2(G[(st+1)%F][0]-ct[0],G[(st+1)%F][1]-ct[1])),it=Y.map((ct,st)=>Math.abs(Ce(Y[(st+F-2)%F],Y[(st+2)%F]))/(et[st]*4));return{pts:G,len:et,h:Y,bend:it,N:F}}let l=t.spokes,c=[];for(let R of t.rings)c.push(a(r(R,0,i)),a(r(R,i,0)));l.forEach((R,F)=>{let D=l[F+1]??l[0]+i,G=[...o(R,0,t.ring),...r(t.ring,R,D),...o(D,t.ring,0)];c.push(a(G),a([...G].reverse()))});let h=t.random,d=new Ke,p=21,u=q2.map(R=>{let F=new mi(R(),Cn,p/3);return F.castShadow=!0,F.frustumCulled=!1,n.add(F),F}),f=R=>new Bn(6,17).rotateX(-Math.PI/2).translate(0,.085,R+8),y=t.night&&Ga(16773324,.3),g=(R,F,D,G)=>{let et=new mi(R,F,G);return et.instanceMatrix=D,et.frustumCulled=!1,n.add(et),et},x=new Ur(new Float32Array(48),16);if(t.night){let R=Object.assign(new we({vertexColors:!0,color:new wt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([F,D],G)=>{g(re(Wf(F,F,D)),R,u[G].instanceMatrix,p/3),g(f(F),y,u[G].instanceMatrix,p/3)}),g(f(2),y,x,3)}let _=Array.from({length:p},(R,F)=>{let D=F%3,G=Math.floor(F/3),et=c[F%c.length];return u[D].setColorAt(G,new wt(p_[Math.floor(h()*p_.length)])),{kind:D,slot:G,road:et,at:h()*et.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((R,F)=>({rival:R,road:c[F*2%c.length],at:(F+.5)/3*c[F*2%c.length].N,v:0,top:24+F*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),v=[..._,...S],E=(R,F)=>{for(;F>0;){let D=Math.floor(R.at)%R.road.N,G=(1-R.at%1)*R.road.len[D];if(F<G){R.at+=F/R.road.len[D];break}F-=G,R.at=Math.floor(R.at)+1,R.at>=R.road.N&&(R.at-=R.road.N)}};function M(R){let{pts:F,h:D,N:G}=R.road,et=Math.floor(R.at)%G,Y=R.at%1,it=F[et],ct=F[(et+1)%G];R.x=Fe(it[0],ct[0],Y)+R.knock[0],R.z=Fe(it[1],ct[1],Y)+R.knock[1],R.h=D[et]+Ce(D[et],D[(et+1)%G])*Y}for(let R of v)M(R);let m=(R,F)=>{let D=Math.floor(R.at),G=99;for(let et=0;et<14;et++)G=Math.min(G,Math.sqrt(F/Math.max(1e-4,R.road.bend[(D+et)%R.road.N])+et*3*14));return G},b=null,L=null,A=4,N=!1,B=new Be;{let R=(G,et)=>Object.assign(new we({color:new wt(16761375).multiplyScalar(et),transparent:G<1,opacity:G,depthWrite:G>=1,side:$e}),{userData:{own:!0}}),F=new ee(new zn(6.4,.26,8,40),R(1,1.6)),D=new ee(new ri(.7,.7,70,8,1,!0),R(.22,1.4));F.position.y=1.6,D.position.y=35,B.add(F,D),B.visible=!1,n.add(B)}function k(R){let{road:F}=R,D=[],G=Math.floor(R.at),et=0;for(;D.length<Ms.rings;)et+=F.len[G%F.N],G++,et>=Ms.length*(D.length+1)/Ms.rings&&D.push({x:F.pts[G%F.N][0],z:F.pts[G%F.N][1],h:F.h[G%F.N],after:et});for(let Y of D)Y.after=et-Y.after;b={c:R,count:3,clock:0,route:D,next:0,left:et,mine:et},V(),L={text:`DUEL: ${R.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let V=()=>{let R=b.route[b.next];B.position.set(R.x,0,R.z),B.rotation.y=R.h,B.visible=!0};function J(R){b=null,B.visible=!1,A=Ms.rest,L=R||L}function nt(R,F,D){let G=b?.c===R&&b.count<=0,et=Math.sin(R.h),Y=Math.cos(R.h);if(G)return Math.min(m(R,52),X2[R.rival.name]*(1-Ct((b.mine-b.left)/1400,-.05,.07)));let it=Math.min(R.top,m(R,9));if(b?.c===R)return Math.min(m(R,30),Math.max(it,Math.min(38,D)));let ct=!1;for(let st of[...v,{x:F.x,z:F.z,v:D,h:F.h,me:!0}]){if(st===R||st.size<.5)continue;let rt=st.x-R.x,St=st.z-R.z,Nt=rt*et+St*Y;if(Nt<0||Nt>$2||Math.abs(rt*Y-St*et)>2.3)continue;let Ot=Math.cos(Ce(R.h,st.h));!st.me&&Ot<.4||(it=Math.min(it,Math.max(0,st.v*Ot)+Math.max(0,Nt-8)*.9),st.me&&Nt<12&&D<3&&(ct=!0))}return R.blocked=ct,z(R,F,D)?0:it}function z(R,F,D){if(D<8||R.v<.1&&R.calm||Math.abs(R.x-F.x)>160||Math.abs(R.z-F.z)>160||Math.abs(Math.cos(Ce(R.h,Math.atan2(F.vx,F.vz))))>.75)return!1;let G=R.x-F.x,et=R.z-F.z;if(Math.abs(G*F.vz-et*F.vx)/D<4.2)return!1;let it=Math.max(R.v,7),ct=Math.sin(R.h)*it,st=Math.cos(R.h)*it;for(let rt=.1;rt<2.1;rt+=.1)if(Math.hypot(G+(ct-F.vx)*rt,et+(st-F.vz)*rt)<6.5)return!0;return!1}function W(R,F){t.night&&(d.position.set(F.x,0,F.z),d.rotation.set(0,F.h,0),d.scale.setScalar(Math.max(.001,F.size)),d.updateMatrix(),d.matrix.toArray(x.array,R*16),x.needsUpdate=!0)}return{beam:W,solids:(R,F)=>v.filter(D=>D.size>.9&&Math.abs(D.x-R)<14&&Math.abs(D.z-F)<14).map(D=>({x:D.x,z:D.z,r:1.15,car:D})),bump(R,F,D){R.shove[0]=Ct(R.shove[0]-F*.9,-2,2),R.shove[1]=Ct(R.shove[1]-D*.9,-2,2),R.calm||(R.v*=.7),R.calm=2},get target(){if(!b)return null;let{x:R,z:F}=b.route[b.next];return{x:R,z:F,name:b.next===Ms.rings-1?"Finish":`Ring ${b.next+1}`}},get line(){if(!b)return"";if(b.count>0)return`\u{1F3C1} Duel with ${b.c.rival.name}`;let R=Math.round(b.left-b.mine);return`\u{1F3C1} ${dr(b.mine,5)} to go, ${R<0?"behind":"ahead"} by ${dr(Math.abs(R))}`},get busy(){return!!b||A>Ms.rest-3},get duel(){return b},cars:_,cruisers:S,get dots(){return e[0].car.visible&&!N?S.map(R=>({x:R.x,z:R.z,paint:R.rival.paint})):[]},get heard(){return v.filter(R=>R.size>.5)},lend(R){N=R;for(let F of S)F.size=0,F.rival.car.visible=!1},stop:()=>{b&&J({text:"",more:"Duel called off",tone:300})},summon(R,F){let D=S[R],G=0,et=1e9;return D.road.pts.forEach((Y,it)=>{let ct=(Y[0]-F.x)**2+(Y[1]-F.z)**2;ct<et&&(et=ct,G=it)}),D.at=G,M(D),A=0,D},update(R,F,D){let G=Math.hypot(R.vx,R.vz),et=Math.sin(R.h),Y=Math.cos(R.h),it=!1;for(let st of v){let rt=st.x-R.x,St=st.z-R.z;if(Math.abs(rt)>20||Math.abs(St)>20||st.size<.9){st.side=9;continue}let Nt=rt*et+St*Y,Ot=Math.abs(rt*Y-St*et);st.side>0&&st.side<9&&Nt<=0&&Ot<3.5&&Ot>1.9&&!st.calm&&G>27&&G-st.v*Math.cos(Ce(R.h,st.h))>14&&(it=!0),st.side=Nt>0?Math.min(8,Nt):0,Nt<0&&(st.side=-1)}if(b){let st=b,rt=Math.ceil(st.count),St=st.route[st.next],Nt=Math.hypot(R.x-St.x,R.z-St.z);if(st.mine=Nt+St.after,st.count>0)st.count-=F,st.count<=0?L={text:"GO",secs:.8,tone:990}:Math.ceil(st.count)<rt&&(L={text:String(Math.ceil(st.count)),secs:.8,tone:440});else{st.clock+=F;let Ot=st.c.rival.name;Nt<Ms.reach&&st.next<Ms.rings-1?(st.next++,V(),L={tone:700+st.next*60}):Nt<Ms.reach?J({text:"YOU WIN!",more:`You beat ${Ot} by ${dr(Math.max(1,st.left))}`,secs:2.2,tone:1040,won:!0}):st.left<=0?J({text:`${Ot.toUpperCase()} WINS`,more:`You were ${dr(st.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(Nt>700||st.clock>90)&&J({text:"",more:`${Ot} drove off`,tone:300})}}else if(D){A=Math.max(0,A-F);for(let st of S){let rt=Math.hypot(st.x-R.x,st.z-R.z);if(st.near=!A&&st.size>.9&&rt<Ms.near&&G>9&&Math.abs(Ce(st.h,R.h))<1?st.near+F:0,st.near>Ms.wait){st.near=0,k(st);break}}}let ct=L;return L=null,ct||(it?{near:!0}:null)},frame(R,F,D,G,et){let Y=Math.hypot(R.vx,R.vz);for(let it of v){let ct=D(it)&&!(G&&it.slot>3),st=Math.hypot(it.x-R.x,it.z-R.z);ct&&it.size<.05&&st<60&&F||(it.size=Ct(it.size+(ct?1:-1)*F*3,0,1));let rt=nt(it,R,Y),St=b?.c===it&&b.count<=0;it.calm=Math.max(0,(it.calm||0)-F);let Nt=it.calm&&!St?Math.min(rt,3):rt;it.push=Ct((Nt-it.v)*3,-24,St?19:6),it.v=Math.max(0,it.v+it.push*F),E(it,it.v*F),St&&(b.left-=it.v*F);for(let Zt of[0,1])it.shove[Zt]*=Math.exp(-F*.9),it.knock[Zt]+=(it.shove[Zt]-it.knock[Zt])*Math.min(1,F*16);let Ot=it.h;if(M(it),it.turn=F?Ce(Ot,it.h)/F:0,it.blocked&&st<14?(it.stuck+=F,it.stuck>1.6&&(it.stuck=-5,et())):it.stuck>0?it.stuck=0:it.stuck=Math.min(0,it.stuck+F),!it.rival){d.position.set(it.x,0,it.z),d.rotation.set(0,it.h,0),d.scale.setScalar(Math.max(.001,it.size)),d.updateMatrix(),u[it.kind].setMatrixAt(it.slot,d.matrix);continue}N||(W(S.indexOf(it),it),Zm(it.rival,it,F,St&&it.push>5))}for(let it of u)it.instanceMatrix.needsUpdate=!0;B.children[0].rotation.y+=F*.8}}}var Dc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>re([[Qt(.3,.22,.5,10),16251131,0,-.95],[Qt(.42,.3,.5,10),16251131,0,-.45],[Qt(.2,.42,.8,10),16251131,0,.2],[Qt(.22,.2,.22,10),14689836,0,.64],[new kn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>re([[Bt(1.24,1.24,1.24),13208906],[Bt(1.3,.16,1.3),10118448,0,.57],[Bt(1.3,.16,1.3),10118448,0,-.57],[Bt(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>re([[Qt(.5,.5,1.3,12),3112182],[Qt(.53,.53,.1,12),16054011,0,.3],[Qt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>re([[Xe(.36,1.1,10),16738842],[Qt(.17,.24,.2,10),16777215,0,.1],[Bt(.85,.08,.85),16738842,0,-.51]])}},Jm=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),Y2={pins:Jm([1,2,3,4],1.7,0,1.5),crates:Jm([4,3,2],1.36,1.3,0),barrels:Jm([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},Z2=["pins","crates","barrels","pins","cones","crates"],J2=26,K2=130;function g_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(p=>Z2.forEach(u=>{for(let f=0;f<400;f++){let y=p+(e()-.5)*2,g=60+e()*300,x=Math.sin(y)*g,_=Math.cos(y)*g,S=t.near(x,_);if(S.d<24||S.d>46||!t.clear(x,_)||i.some(A=>Math.hypot(A.x-x,A.z-_)<48))continue;let v=Math.atan2(x-S.x,_-S.z),E=Math.sin(v),M=Math.cos(v),m=u==="cones"?24:5,b=t.free(x,_,6);for(let A=-S.d+9;b&&A<=m;A+=5)b=t.free(x+E*A,_+M*A,3.4);if(!b)continue;let L={kind:u,x,z:_,h:v,items:[],awake:!1,down:0,clock:0};i.push(L);for(let[A,N,B]of Y2[u]){let V={home:{x:x+M*A+E*N,y:B+Dc[u].h/2,z:_-E*A+M*N,face:v},n:s[u].length};s[u].push(V),L.items.push(V),r(V)}return}}));function r(p){Object.assign(p,{...p.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new Ke;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Dc).map(([p,u])=>{let f=new mi(u.make(),Cn,Math.max(1,s[p].length));return f.castShadow=!0,f.frustumCulled=!1,n.add(f),s[p].forEach(y=>l(f,y)),[p,f]}));function l(p,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),p.setMatrixAt(u.n,o.matrix),p.instanceMatrix.needsUpdate=!0}let c=0;function h(p,u,f,y,g){u.hit||(u.hit=!0,p.down++,c++),Object.assign(u,{vx:f,vz:y,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(f,y);x>.5&&(u.face=Math.atan2(f,y),u.spin=Math.min(14,1.5+x/Dc[p.kind].h*.8)),p.awake=!0}function d(p,u,f){let y=Dc[p.kind],g=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,v=p.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(v-u.roll)*Math.min(1,f*9),Math.abs(v-u.roll)<.02&&(u.roll=v,u.moving=!1),u.y=g();return}if(u.vy-=J2*f,u.x+=u.vx*f,u.y+=u.vy*f,u.z+=u.vz*f,u.roll+=u.spin*f,u.y<1.6){let S=Math.exp(-f*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let _=Math.exp(-f*2.2);u.vx*=_,u.vz*=_,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let p=c;return c=0,p},update(p,u){let f=null,y=Math.sin(p.h),g=Math.cos(p.h),x=Math.hypot(p.vx,p.vz);for(let _ of i){let S=Math.hypot(p.x-_.x,p.z-_.z);if(S>K2){if(_.down&&!_.awake){for(let E of _.items)r(E),l(a[_.kind],E);_.down=0}}else if(S<60&&x>1.5&&p.y<1.6){let{r:E}=Dc[_.kind],M=!_.down;for(let m of _.items){if(m.y-p.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let b=m.x-p.x,L=m.z-p.z,A=Ct(b*y+L*g,-1.2,1.2),N=b-y*A,B=L-g*A,k=Math.hypot(N,B);if(k>E+.95)continue;let V=.8+Math.random()*.35,J=(1+x*.07)/Math.max(.3,k);h(_,m,p.vx*V+N*J,p.vz*V+B*J,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),p.vx*=.994,p.vz*=.994}if(M&&_.down){if(_.clock=0,_.kind==="crates"||_.kind==="barrels"){for(let m of _.items)if(!m.hit){let b=.25+Math.random()*.45;h(_,m,p.vx*b+Math.random()*4-2,p.vz*b+Math.random()*4-2,Math.random()*3)}}_.kind!=="pins"&&(f={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!_.awake)continue;_.awake=!1;for(let E of _.items)if(E.moving&&(d(_,E,u),_.awake=_.awake||E.moving,E.moved=!0,_.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of _.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let m=Math.hypot(M.x-E.x,M.z-E.z)||1;h(_,M,E.vx*.55+(M.x-E.x)/m*1.6,E.vz*.55+(M.z-E.z)/m*1.6,1)}}let v=_.clock;_.clock+=u,_.kind==="pins"&&v<1.5&&_.clock>=1.5&&(f=_.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${_.down} PIN${_.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:_.down*.06}),_.kind==="pins"&&_.clock<1.5&&(_.awake=!0)}return f},frame(p){for(let u of i)for(let f of u.items)f.moved&&(l(a[u.kind],f),f.moved=!1);for(let u in a)a[u].visible=i.some(f=>f.kind===u&&Math.hypot(f.x-p.x,f.z-p.z)<260)}}}var bs=520,vi=300,pr=7,Nc=160,Ss=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Va={roam:{names:["woods","desert","highlands"],sky:()=>ke.desert,seed:"free-roam",save:"",rings:[vi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...ke.coast,peak:ke.volcano.peak}),seed:"isles",save:"-isles",rings:[vi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:ke.coast.sea.color}},$f=16761375,Xf=Math.PI*2/3,x_={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Xf+.38,n*Xf+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Xf+.38,n*Xf+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},y_=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Uc=(n,t)=>Math.floor(y_(n,t)/(Math.PI*2/3))%3;function j2(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Ss){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,vi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var Q2=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Ss[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),ti={len:16,width:10,high:3,soft:2.5};function tA(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>ti.len+ti.soft||a>ti.width/2+ti.soft)continue;let l=o<=ti.len?o/ti.len:1-(o-ti.len)/ti.soft;return ti.high*l*Ct((ti.width/2+ti.soft-a)/ti.soft,0,1)}return 0}function __(n,t,e="roam",i=()=>{},s=[],r=!1){Gm(n,t);let o=Va[e]||Va.roam,a=o.names,l=Q2(o),c=o.save,h=(I,Mt)=>j2(o.rings,I,Mt),d=(I,Mt)=>tA(l,I,Mt),p=Ss[o.lake.region]+o.lake.turn,u={x:Math.sin(p)*o.lake.far,z:Math.cos(p)*o.lake.far,r:o.lake.r},f=new Be,y=new Be;f.add(y),n.add(f);let g=sn(mn(o.seed)),x=r?Um(o.sky()):o.sky(),_=(I,Mt)=>(I.set(ke[a[Mt]].fog),r?Qy(I):I),S=Hm(x,sn(5));n.add(S),n.fog=new uo(x.fog,.0023);let v=I=>Object.assign(I,{userData:{own:!0}}),E=(I,Mt,ht=!1)=>{let Et=new ee(I,Mt);return Et.receiveShadow=ht,f.add(Et),Et},M=(I,Mt,ht,Et)=>{let lt=new Me;return lt.setAttribute("position",new Kt(I,3)),lt.setAttribute("color",new Kt(Mt,3)),ht&&lt.setAttribute("uv",new Kt(ht,2)),lt.computeVertexNormals(),E(lt,v(new gi({vertexColors:!0,side:$e,map:Et||null})),!0)};{let I=[],Mt=[],ht=a.map(U=>new wt(ke[U].ground)),Et=new wt,lt=180,Gt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],Tt=U=>{let T=(U/(Math.PI*2/3)%3+3)%3,Q=Math.floor(T),vt=T-Q;return Et.copy(ht[Q]),vt<.06?Et.lerp(ht[(Q+2)%3],.5-vt/.12):vt>.94&&Et.lerp(ht[(Q+1)%3],.5-(1-vt)/.12),[Et.r,Et.g,Et.b]},At=(U,T)=>[Math.sin(U)*T,-.02,Math.cos(U)*T];for(let U=0;U<lt;U++){let T=U/lt*Math.PI*2,Q=(U+1)/lt*Math.PI*2;for(let vt=0;vt<Gt.length-1;vt++)for(let[dt,Pt]of[[T,Gt[vt]],[Q,Gt[vt+1]],[Q,Gt[vt]],[T,Gt[vt]],[T,Gt[vt+1]],[Q,Gt[vt+1]]])I.push(...At(dt,Pt)),Mt.push(...Tt(dt))}if(M(I,Mt),o.sea){let U=E(new kr(3e3,40),v(new xo({color:o.sea,specular:16771520,shininess:38})));U.rotation.x=-Math.PI/2,U.position.y=-1.2}}let m=(I,Mt,ht,Et,lt)=>{let Gt=[],Tt=[],At=[],U=new wt(Et),T=0;for(let Q=0;Q<I.length-1;Q++){let[vt,dt]=I[Q],[Pt,Ut]=I[Q+1],pt=Math.hypot(Pt-vt,Ut-dt),mt=(Ut-dt)/pt*Mt,Ft=-(Pt-vt)/pt*Mt;for(let[jt,q,gt,It]of[[vt+mt,dt+Ft,0,T],[vt-mt,dt-Ft,1,T],[Pt-mt,Ut-Ft,1,T+pt],[vt+mt,dt+Ft,0,T],[Pt-mt,Ut-Ft,1,T+pt],[Pt+mt,Ut+Ft,0,T+pt]])Gt.push(jt,ht,q),Tt.push(U.r,U.g,U.b),At.push(gt,It/16);T+=pt}M(Gt,Tt,At,lt)},b=o.rings.map(I=>Array.from({length:145},(Mt,ht)=>[Math.sin(ht/144*Math.PI*2)*I,Math.cos(ht/144*Math.PI*2)*I])),L=[...b,...Ss.map(I=>[[0,0],[Math.sin(I)*vi,Math.cos(I)*vi]])];L.forEach((I,Mt)=>{if(m(I,pr,.02+Mt*.002,5858432,hr),Mt>=b.length)for(let ht=14;ht<vi-14;ht+=9){let[Et,lt]=I[1],Gt=ht/vi,Tt=(ht+4)/vi;m([[Et*Gt,lt*Gt],[Et*Tt,lt*Tt]],.16,.05,16774872)}});for(let I of b)m(I,.16,.05,16774872);let A=E(new kr(u.r,48),v(new Oi({color:o.lake.color||ke[o.lake.place].patch,roughness:.15,metalness:.4})),!0);A.rotation.x=-Math.PI/2,A.position.set(u.x,.04,u.z);let N=new Map,B=new Map,k=new Ke,V=(I,Mt,ht)=>Math.floor(I/ht)+","+Math.floor(Mt/ht),J=(I,Mt,ht)=>{let Et=(ht===y?"x":"w")+V(I,Mt,Nc);if(!N.has(Et)){let lt=new Be;lt.userData={x:(Math.floor(I/Nc)+.5)*Nc,z:(Math.floor(Mt/Nc)+.5)*Nc},ht.add(lt),N.set(Et,lt)}return N.get(Et)},nt=(I,Mt,{parent:ht=f,shadow:Et=!1,material:lt=Cn}={})=>{let Gt=new Map;for(let Tt of Mt){let At=J(Tt.x,Tt.z,ht);Gt.has(At)||Gt.set(At,[]),Gt.get(At).push(Tt)}for(let[Tt,At]of Gt){let U=new mi(I,lt,At.length);At.forEach((T,Q)=>{k.position.set(T.x,0,T.z),k.rotation.set(0,T.rot||0,0),k.scale.setScalar(T.sc||1),k.updateMatrix(),U.setMatrixAt(Q,k.matrix)}),U.castShadow=Et,U.computeBoundingSphere(),Tt.add(U)}},z=a.map(()=>[[],[],[],[]]),W=a.map(I=>ke[I].thick),R=(I,Mt)=>l.some(ht=>Math.hypot(I-ht.x-Math.sin(ht.dir)*24,Mt-ht.z-Math.cos(ht.dir)*24)<52);for(let I=-bs;I<bs;I+=21)for(let Mt=-bs;Mt<bs;Mt+=21){let ht=I+g()*17,Et=Mt+g()*17,lt=Math.hypot(ht,Et),Gt=g(),Tt=.7+g()*.7,At=g()*7;if(lt>bs-8||lt<36||h(ht,Et).d<pr+7||Math.hypot(ht-u.x,Et-u.z)<u.r+5||R(ht,Et)||Gt<.3)continue;let U=Uc(ht,Et),T=Gt<.55?3:Gt<.72?0:Gt<.88?1:2;if(z[U][T].push({x:ht,z:Et,sc:Tt,rot:At}),T===3)continue;let Q=V(ht,Et,20);B.has(Q)||B.set(Q,[]),B.get(Q).push({x:ht,z:Et,r:W[U][T]*Tt})}a.forEach((I,Mt)=>{let[ht,Et,lt,Gt,Tt]=Bf[I](),At=z[Mt][3].filter(T=>Math.hypot(T.x,T.z)<vi),U=z[Mt][3].filter(T=>Math.hypot(T.x,T.z)>=vi);for(let T of At){let Q=V(T.x,T.z,20);B.has(Q)||B.set(Q,[]),B.get(Q).push({x:T.x,z:T.z,r:W[Mt][0]*T.sc})}nt(ht,[...z[Mt][0],...At],{shadow:!0}),nt(ht,U,{parent:y}),nt(Et,z[Mt][1],{shadow:!0}),nt(lt,z[Mt][2]),Gt&&nt(Gt,z[Mt][1],{material:$s}),Tt&&nt(Tt,z[Mt][2],{material:$s})});let F=Array.from({length:360},(I,Mt)=>({x:Math.sin(Mt/360*Math.PI*2)*(bs+2),z:Math.cos(Mt/360*Math.PI*2)*(bs+2),rot:Mt/360*Math.PI*2}));nt(re([[Bt(.4,1.4,.4),14689836,0,.7],[Bt(9,.2,.1),16250094,0,1]]),F);for(let I of l){let Mt=ti.width+ti.soft*2,ht=ti.len+ti.soft,Et=new Bn(Mt,ht,Math.round(Mt/1.25),Math.round(ht/1.25)).toNonIndexed(),lt=Et.attributes.position,Gt=[];for(let Tt=0;Tt<lt.count;Tt++){let At=lt.getX(Tt),U=lt.getY(Tt)+ht/2,T=I.x+Math.sin(I.dir)*U+Math.cos(I.dir)*At,Q=I.z+Math.cos(I.dir)*U-Math.sin(I.dir)*At;lt.setXYZ(Tt,T,d(T,Q)+.06,Q);let vt=new wt(Math.abs(At)>ti.width/2||U>ti.len?16742938:4033535);Gt.push(vt.r,vt.g,vt.b)}Et.setAttribute("color",new Kt(Gt,3)),Et.computeVertexNormals(),E(Et,v(new gi({vertexColors:!0,side:$e})),!0)}let D=Ss.map((I,Mt)=>{let ht=new Be,Et=185;for(let Gt of[-pr-1.2,pr+1.2]){let Tt=new ee(new Rn(.6,8,.6),Ro);Tt.position.set(Gt,4,0),ht.add(Tt)}let lt=za("SPEED TRAP",pr*2+3,2.2,"#11141d","#ffd21f");return lt.position.y=8,ht.add(Uf(lt)),ht.position.set(Math.sin(I)*Et,0,Math.cos(I)*Et),ht.rotation.y=I+Math.PI,f.add(ht),{k:Mt,a:I,far:Et}}),G=new Set((ft.get("wheels"+c)||[]).filter(I=>Number.isInteger(I))),et=[];for(let[I,Mt]of Ss.entries()){et.push([Math.sin(Mt)*80,Math.cos(Mt)*80,1.3],[Math.sin(Mt)*265,Math.cos(Mt)*265,1.3]);let ht=Mt+Math.PI/3;et.push([Math.sin(ht)*vi,Math.cos(ht)*vi,1.3]);let Et=l[I*o.ramps.length];et.push([Et.x+Math.sin(Et.dir)*30,Et.z+Math.cos(Et.dir)*30,3.6])}for(et.push([u.x,u.z,1.3]);et.length<24;){let I=g()*Math.PI*2,Mt=90+g()*(bs-140),ht=Math.sin(I)*Mt,Et=Math.cos(I)*Mt;h(ht,Et).d>25&&!R(ht,Et)&&!(B.get(V(ht,Et,20))||[]).some(lt=>Math.hypot(lt.x-ht,lt.z-Et)<lt.r+4)&&et.push([ht,Et,1.3])}a.forEach((I,Mt)=>{let ht=kf[I]();for(let Et=0;Et<200;Et++){let lt=Ss[Mt]+(g()-.5)*1.7,Gt=70+g()*190,Tt=Math.sin(lt)*Gt,At=Math.cos(lt)*Gt,U=h(Tt,At),T=U.d>24&&!R(Tt,At)&&Math.hypot(Tt-u.x,At-u.z)>u.r+14&&!et.some(([dt,Pt])=>Math.hypot(dt-Tt,Pt-At)<18);for(let dt=-1;dt<=1&&T;dt++)for(let Pt=-1;Pt<=1;Pt++)(B.get(V(Tt+dt*20,At+Pt*20,20))||[]).some(Ut=>Math.hypot(Ut.x-Tt,Ut.z-At)<9+Ut.r)&&(T=!1);if(!T&&Et<199)continue;let Q=[{x:Tt,z:At,rot:Math.atan2(U.x-Tt,U.z-At)}];nt(ht.solid,Q,{shadow:!0}),ht.glow&&nt(ht.glow,Q,{material:$s});let vt=V(Tt,At,20);B.has(vt)||B.set(vt,[]),B.get(vt).push({x:Tt,z:At,r:5});break}});let Y=new ri(.35,.35,30,8,1,!0),it=re([[new zn(.8,.22,8,20),$f],[new kn(.22,8,6),$f],...[0,1,2,3,4].map(I=>{let Mt=I/5*Math.PI*2,ht=Bt(.14,.75,.14);return ht.rotateZ(Mt),[ht,$f,-Math.sin(Mt)*.38,Math.cos(Mt)*.38]})]),ct=v(new we({color:new wt(1.8,1.8,1.8),vertexColors:!0})),st=v(new we({color:$f,transparent:!0,opacity:.22,depthWrite:!1,blending:Gn,side:$e})),rt=et.map(([I,Mt,ht],Et)=>{let lt=new Be,Gt=new ee(it.clone(),ct),Tt=new ee(Y,st);return Gt.position.y=ht,Tt.position.y=ht+17,lt.add(Gt,Tt),lt.position.set(I,0,Mt),lt.visible=!G.has(Et),f.add(lt),{n:Et,x:I,y:ht,z:Mt,group:lt,spinner:Gt}});it.dispose();let St=(I,Mt,ht)=>{if(Math.hypot(I,Mt)>bs-12||R(I,Mt))return!1;for(let Et=-1;Et<=1;Et++)for(let lt=-1;lt<=1;lt++)if((B.get(V(I+Et*20,Mt+lt*20,20))||[]).some(Gt=>Math.hypot(Gt.x-I,Gt.z-Mt)<Gt.r+ht))return!1;return!0},Nt=f_(f,{...x_[Va[e]?e:"roam"],id:Va[e]?e:"roam",ring:vi,half:pr,spokes:Ss,free:St,pave:m,steel:Ro,save:c,random:sn(mn(o.seed+" events")),traps:D,ramp:l[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),Ot=g_(f,{spokes:Ss,near:h,free:St,random:sn(mn(o.seed+" smash")),clear:(I,Mt)=>Math.hypot(I,Mt)<bs-40&&Math.hypot(I-u.x,Mt-u.z)>u.r+12&&!et.some(([ht,Et])=>Math.hypot(ht-I,Et-Mt)<16)&&!Nt.events.some(ht=>Math.hypot(ht.x-I,ht.z-Mt)<22||ht.px!==void 0&&Math.hypot(ht.px-I,ht.pz-Mt)<22)}),Zt=m_(f,{rings:o.rings,ring:vi,spokes:Ss,random:sn(mn(o.seed+" traffic")),night:r},s),ye=x_[Va[e]?e:"roam"].zones,_t=(I,Mt)=>Math.abs(Math.hypot(I,Mt)-vi)<20&&ye.some(([ht,Et])=>{let lt=y_(I,Mt);return lt>ht-.06&&lt<Et+.06}),Dt=t_(f,{rings:o.rings,ring:vi,spokes:Ss,half:pr,night:r,clear:(I,Mt)=>!R(I,Mt)&&!_t(I,Mt)&&Math.hypot(I-u.x,Mt-u.z)>u.r+4&&!D.some(ht=>Math.hypot(Math.sin(ht.a)*ht.far-I,Math.cos(ht.a)*ht.far-Mt)<18)}),Lt={pos:new X,t:new X(0,0,1),r:new X(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Xt={...x},kt=new wt,ae=0,$t=null,te=null,be=0,Se=null;return{id:Va[e]?e:"roam",roam:!0,S:[Lt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Xt,biomeName:a[0],placeAt:I=>a[Uc(I.x,I.z)],world:f,sky:S,extra:y,wheels:rt,found:G,roads:L,lake:u,edge:bs,heightAt:d,events:Nt,traffic:Zt,smash:Ot,lamps:Dt,night:r,fallen:()=>Ot.count()+Dt.count(),count:()=>`${G.size}/${rt.length} wheels, ${Nt.won()}/${Nt.events.length} events`,surface(I){ae=Uc(I.x,I.z);let Mt=Math.hypot(I.x-u.x,I.z-u.z)<u.r,ht=ke[a[ae]];Lt.patch=Mt||h(I.x,I.z).d>pr+.5&&Math.hypot(I.x,I.z)>18,Xt.grip=Mt?o.lake.grip:ht.patchName==="ice"?4.2:ht.grip,Xt.patchName=Mt?o.lake.word:ht.patchName==="ice"?"snow":ht.patchName,Xt.dust=ht.dust},near(I,Mt){let ht=[],Et=Math.floor(I/20),lt=Math.floor(Mt/20);for(let Gt=-1;Gt<=1;Gt++)for(let Tt=-1;Tt<=1;Tt++){let At=B.get(`${Et+Gt},${lt+Tt}`);At&&ht.push(...At)}return ht.push(...Zt.solids(I,Mt)),ht},nearestRoad:(I,Mt)=>h(I,Mt),update(I,Mt,ht){let Et=ht?null:Nt.update(I,Mt,Zt.busy),lt=Zt.update(I,Mt,!ht&&!Nt.line);Et=Et||lt,Dt.update(I,Mt);let Gt=Ot.update(I,Mt);Gt&&!Et&&(Et=Nt.line?{nitro:Gt.nitro,strike:Gt.strike}:Gt);for(let At of rt)!G.has(At.n)&&Math.hypot(At.x-I.x,At.z-I.z)<3.2&&Math.abs(I.y+1-At.y)<3&&(G.add(At.n),ft.set("wheels"+c,[...G]),At.group.visible=!1,Et={text:G.size===rt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${G.size}/${rt.length}`,secs:2,tone:880});let Tt=Math.round(Math.hypot(I.vx,I.vz)*3.6);for(let At of D){let U=I.x*Math.sin(At.a)+I.z*Math.cos(At.a),T=Math.abs(I.x*Math.cos(At.a)-I.z*Math.sin(At.a));if($t&&T<pr+1&&($t[At.k]-At.far)*(U-At.far)<0&&Tt>40){let Q=ft.get("trap"+c+At.k)||0;Tt>Q&&ft.set("trap"+c+At.k,Tt),Et=Nt.record("trap"+At.k,Tt)}}if($t=D.map(At=>I.x*Math.sin(At.a)+I.z*Math.cos(At.a)),I.air&&!te&&(te={x:I.x,z:I.z,t:0}),te&&I.air&&(te.t+=Mt),te&&!I.air){let At=Math.round(Math.hypot(I.x-te.x,I.z-te.z));if(te.t>.45&&At>=5){let U=ft.get("jump"+c)||0;At>U&&ft.set("jump"+c,At),Et=Nt.record("jump",At)}te=null}return Et},moved(){$t=null,te=null,Nt.stop(),Zt.stop()},frame(I,Mt,ht,Et,lt){Zt.frame(I,Mt,()=>!ht&&!Nt.target,Et,lt),Ot.frame(I),Dt.frame(I),be+=Mt;let Gt=ke[a[Uc(I.x,I.z)]].air;Gt!==Se&&(Se=Gt,i(Gt));for(let Tt of rt)Tt.spinner.rotation.y=be*2+Tt.n;for(let Tt of N.values())Tt.visible=Math.hypot(Tt.userData.x-I.x,Tt.userData.z-I.z)<430;n.fog.color.lerp(_(kt,Uc(I.x,I.z)),Math.min(1,Mt*1.5))}}}var eA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",v_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>eA[n%32]).join(""),Km=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,jm=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Fc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}";var MP=new RegExp(`^(?:roam|roam-isles|${Fc})$`);var Io=40,nA=.045;function M_(n,t,e){let i=new Map,s=new X;function r(l){let c=document.createElement("div"),h=document.createElement("i"),d=document.createElement("span");c.className="tag",c.append(h,d),e.append(c);let p=new Float32Array(Io*12),u=new Float32Array(Io*16),f=[];for(let _=0;_<Io-1;_++)for(let S of[0,2]){let v=_*4+S;f.push(v,v+1,v+5,v,v+5,v+4)}let y=new Me;y.setIndex(f),y.setAttribute("position",new nn(p,3)),y.setAttribute("color",new nn(u,4));let g=new ee(y,new we({vertexColors:!0,transparent:!0,depthWrite:!1,side:$e,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:d,ribbon:g,geo:y,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let d=l.trail.at(-1);d&&Math.hypot(d.x-c.x,d.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=nA,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Io-1&&l.trail.shift());let p=[...l.trail,c],u=new wt(c.colour);for(let f=0;f<Io;f++){let y=p[Math.max(0,f-(Io-p.length))],g=Ct((f-(Io-p.length))/p.length,0,1),x=2.2,_=y.x-Math.sin(y.h)*x,S=y.z-Math.cos(y.h)*x,v=.3+g*.55,E=Math.cos(y.h)*v,M=-Math.sin(y.h)*v;l.pos.set([_-E,y.y+.75,S-M,_+E,y.y+.75,S+M,_,y.y+.45,S,_,y.y+1.15,S],f*12);for(let m=0;m<4;m++)l.col.set([u.r,u.g,u.b,g*.8],(f*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let u of i.keys())l.some(f=>f.id===u)||o(u);if(!l.length)return;t.updateMatrixWorld();let d=Math.tan(t.fov*Math.PI/360),p=[];for(let u of l){let f=i.get(u.id)||r(u.id);a(f,u,h),s.set(u.x,u.y+2.7,u.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,g=Math.max(1,Math.abs(s.z)),x=s.x/(g*d*t.aspect),_=y?-1:s.y/(g*d),S=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=Ct(x,-.86,.86),_=Ct(_,innerHeight>innerWidth?-.42:-.62,.7);let v=Math.hypot(u.x-c.x,u.z-c.z),E=`${S}${u.name} ${dr(v,v<100?1:10)}`;E!==f.said&&(f.said=E,f.text.textContent=E);let M=Math.min(innerWidth/2,E.length*3.9+20),m=innerWidth-(innerHeight>innerWidth||_>-.2?0:175),b=Ct((x+1)/2*innerWidth,M,m-M),L=(1-_)/2*innerHeight;for(let A of p)Math.abs(A.px-b)<A.half+M&&Math.abs(A.py-L)<26&&(L=A.py+(_<-.4?27:-27));p.push({px:b,py:L,half:M}),f.tag.style.transform=`translate(-50%,-100%) translate(${b.toFixed(1)}px,${L.toFixed(1)}px)`,f.dot.style.background=u.colour,f.tag.classList.toggle("hot",!!u.hot),f.tag.style.opacity=v<9&&!S?.35:1}}}}var Yn={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},qf=n=>Math.round(n*10)/10;function b_(n,t){let e=null,i=(o,a=Yn.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:Yn.rest,times:{},told:{},late:{},missed:Yn.round-a,over:0,lost:0,alone:0,wait:Yn.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:qf(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=Yn.rest,e.lost=0,e.wait=Yn.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=Yn.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>Yn.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=Yn.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=Yn.rest,e.lost=0,e.wait=Yn.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let u=e.over;e.over+=o,u<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(f=>e.told[f.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,d=l.filter(u=>u.id!==h),p=l.find(u=>u.id===h);if((e.alone=d.length?0:e.alone+o)>Yn.alone)return e=null,t("off");if((e.lost=l.some(u=>u.id===e.it)?0:e.lost+o)>Yn.gone+(e.n?0:Yn.head)&&l.length&&(r(l.map(u=>u.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&p){let u=d.map(f=>({id:f.id,d:Math.hypot(f.x-p.x,f.z-p.z),up:Math.abs(f.y-p.y)})).filter(f=>f.up<2.6).sort((f,y)=>f.d-y.d)[0];e.rest<=0&&u?.d<Yn.reach?(r(u.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=Yn.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let u=e.missed>Yn.round/3;if(u&&(e.late[a]=!0),c)for(let f of l)e.told[f.id]=!0,e.times[f.id]=qf(e.times[f.id]||0);e.times[a]=qf(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:u}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:qf(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var iA={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},sA=13,rA=130;function S_(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let d=o.find(y=>y.id===a),p=r.h,u=iA[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),g=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,_)=>x.d-_.d)[0];if(g&&l&&(g.p.id!==r.after?(r.after=g.p.id,r.effort=0):(r.effort+=h)>sA&&(r.tired=r.after,r.after="")),g){let x=Math.min(1.1,Math.hypot(g.p.x-r.x,g.p.z-r.z)/60);p=Math.atan2(g.p.x+g.p.vx*x-r.x,g.p.z+g.p.vz*x-r.z)}u=l?u+c:12}else if(d&&Math.hypot(d.x-r.x,d.z-r.z)<rA){let y=Math.hypot(d.x-r.x,d.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),p=Math.atan2(r.x-d.x,r.z-d.z)+(r.bend||0)}else r.mood+=h*.35,u=30,p=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let f=Math.hypot(r.x,r.z);if(f>t.edge-90){let y=Math.atan2(r.x,r.z),g=Ce(y,p);Math.abs(g)<1.9&&(p=y+(g<0?-1:1)*(1.45+Ct((f-t.edge+90)/90,0,1)*.8))}return{way:p,pace:u,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:d}=a,p=Math.max(12,r.v*.8),u=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],f=null;for(let E of u){let M=E.x-r.x,m=E.z-r.z,b=M*l+m*c,L=M*c-m*l,A=E.r+2;b>0&&b<p&&Math.abs(L)<A&&(!f||b<f.ahead)&&(f={ahead:b,aside:L,need:A});let N=Math.hypot(M,m),B=E.r+1.1;N<B&&N>.01&&r.y<2.5&&(r.x-=M/N*(B-N),r.z-=m/N*(B-N),r.v*=Math.exp(-o*2.5))}let y=Ce(r.h,h);f&&(y=(f.aside>0?-1:1)*Math.max(.35,Math.atan2(f.need-Math.abs(f.aside),f.ahead)*2.2));let g=(a.hunts?2.5:1.7)*Math.min(1,r.v/12+.3)/(1+Math.max(0,r.v-24)*.013),x=Ct(y*4,-g,g);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let _=d*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=Ct((_-r.v)*3,-24,20),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let S=Math.hypot(r.x,r.z);S>t.edge-1&&(r.x*=(t.edge-1)/S,r.z*=(t.edge-1)/S);let v=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=Ct((r.ground-v)/o,0,14),r.y=r.ground,r.ground<v-.3&&(r.y=v+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let d=Math.min(h,.025);for(let p of e)s(p,d,i(p,o,a,l,a===p.id?c(p.id):0,d))}e.forEach((h,d)=>{Zm(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(d,h)})},stop(){t.traffic.lend(!1)}}}var w_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",E_=280,mr={go:.15,side:.25,turn:.06,high:.3};function Qm(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(E_,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),d=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,f=Fe(d[0],p[0],u),y=Fe(d[1],p[1],u),g=Fe(d[2],p[2],u),x=d[3]+Ce(d[3],p[3])*u,_=1/0,S=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let B=(i[N].pos.x-f)**2+(i[N].pos.z-g)**2;B<_&&(_=B,S=N)}o=S;let v=i[o],E=f-v.pos.x,M=g-v.pos.z,m=E*v.r.x+M*v.r.z,b=Ct(Math.round(((o-s)*pn+E*v.t.x+M*v.t.z-a)/mr.go),0,255);a+=b*mr.go;let L=y-v.pos.y-qn(v,m)-(E*v.t.x+M*v.t.z)*oA(i,o),A=b*65536+Ct(Math.round(m/mr.side)+32,0,63)*1024+Ct(Math.round(Ce(Math.atan2(v.t.x,v.t.z),x)/mr.turn)+16,0,31)*32+Ct(Math.round(L/mr.high),0,31);for(let N of[262144,4096,64,1])l+=w_[Math.floor(A/N)%64]}return l}var oA=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/pn:0;function t0(n,t,e){if(n.length%4||n.length<40||n.length>E_*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,d)=>h*64+w_.indexOf(d),0);o+=Math.floor(c/65536)*mr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*mr.side,turn:(Math.floor(c/32)%32-16)*mr.turn,high:c%32*mr.high})}let a=(l,c,h)=>{let[d,p,u,f]=[c-1,c,c+1,c+2].map(y=>r[Ct(y,0,r.length-1)][l]);return p+.5*h*(u-d+h*(2*d-5*p+4*u-f+h*(3*(p-u)+f-d)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),d=Math.floor(h),p=h-d,u=Ct(s+a("gone",d,p)/pn,0,i.length-1.001),f=Math.floor(u),y=u-f,g=i[f],x=i[f+1],_=Ct(a("side",d,p),-8,8),S=Math.atan2(g.t.x,g.t.z),v=E=>Fe(g.pos[E]+g.r[E]*_,x.pos[E]+x.r[E]*_,y);return[v("x"),Fe(g.pos.y,x.pos.y,y)+qn(g,_)+Math.max(0,Fe(r[d].high,r[d+1].high,p)),v("z"),S+Ce(S,Math.atan2(x.t.x,x.t.z))*y+Fe(r[d].turn,r[d+1].turn,p)]})}var Zr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>Ua.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},e0=Object.keys(Zr),aA=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${e0.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Zr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Yf="1.5",T_=n=>n.setRGB(n.r**Yf,n.g**Yf,n.b**Yf);function A_(n){let t={uPattern:{value:0},uSecond:{value:new wt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+aA).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Yf+" ) );")},t}var R_=(n,t,e)=>{n.uPattern.value=Math.max(0,e0.indexOf(t)),n.uSecond.value.set(e)},C_=(n,t,e,i)=>Zr[e0[n.uPattern.value]].look(t,e,i);var lA=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Kf=n=>Object.assign(new nc(n),{onBeforeCompile:lA}),cA=(n,t)=>new we({color:new wt(n).multiplyScalar(t)}),I_=Kf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Zf=Kf({color:14278374,metalness:1,roughness:.18}),hA=new Oi({color:1316379,metalness:.2,roughness:.6}),P_=new Oi({color:1052948,roughness:.85}),uA=cA(16773583,2.3),fA=new Oi({color:14100014,roughness:.4});function Jf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],d=Ua.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,f=(h-o)/Math.max(.001,c-r)*p,y=d*d,g=y*d;return(2*g-3*y+1)*o+(g-2*y+d)*u+(-2*g+3*y)*l+(g-y)*f}}var Te=-2.16,Qe=2.3,U_={Comet:{width:[[Te,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[Qe,.8]],shoulder:[[Te,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[Qe,.47]],deck:[[Te,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[Qe,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Te,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[Qe,.96]],shoulder:[[Te,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[Qe,.72]],deck:[[Te,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[Qe,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Te,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[Qe,.6]],shoulder:[[Te,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[Qe,.4]],deck:[[Te,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[Qe,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Te,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[Qe,1]],shoulder:[[Te,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[Qe,.8]],deck:[[Te,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[Qe,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Te,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[Qe,.72]],shoulder:[[Te,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[Qe,.52]],deck:[[Te,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[Qe,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Te,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[Qe,.74]],shoulder:[[Te,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[Qe,.74]],deck:[[Te,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[Qe,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Te,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[Qe,1]],shoulder:[[Te,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[Qe,.9]],deck:[[Te,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[Qe,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},dA=n=>({width:Jf(n.width),shoulder:Jf(n.shoulder),deck:Jf(n.deck)}),gr=.46,$a=[[1.36,.99],[-1.32,1.05]];function pA(n){let t=.32;for(let[e]of $a){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,gr+Math.sqrt(s*s-i*i)))}return t}function mA({width:n,shoulder:t,deck:e},i){let s=n(i),r=pA(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Wa(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((d,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],d)});for(let d=0;d<t.length-1;d++)if(s((t[d]+t[d+1])/2))for(let p=0;p<a-1;p++){let u=h+d*a+p,f=u+1,y=u+a,g=y+1;c>0?o.push(u,f,y,f,g,y):o.push(u,y,f,f,y,g)}}let l=new Me;return l.setAttribute("position",new Kt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function L_(n,t,e){let i=new Fi([...n.map(([r,o])=>new bt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new bt(-r,o))]),s=new go(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function D_(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new We().compose(new X(i,s,r),new Ni().setFromEuler(new $i(o,a,l)),new X(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Yr(e)]))}}}var pe=(n,t,e)=>new Rn(n,t,e),In=(n,t,e=16,i=n)=>new ri(n,i,t,e),gA={};function xA(n){let t=U_[n],e=dA(t),{width:i,deck:s}=e,r=D_(),o=[];for(let M=0;M<=72;M++)o.push(Te+(Qe-Te)*M/72);let a=o.map(M=>mA(e,M));r.add("trim",Wa(a,o,0,3)),r.add("paint",Wa(a,o,3,9)),r.add("paint",L_(a[0],Te,!1)),r.add("paint",L_(a.at(-1),Qe,!0));let l=Jf(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let m=l(M),b=s(M)-.02,L=Math.max(0,m-b),A=Math.min(1,L/.5);return[[.86-.06*A,b],[.84-.26*A,b+L*.9],[(.84-.26*A)*.86,b+L*.975],[0,b+L]]});r.add("glass",Wa(h,c,0,1)),r.add("paint",Wa(h,c,1,2));let d=t.front-.72;r.add("paint",Wa(h,c,2,3,M=>M>t.glassTail&&M<d)),r.add("glass",Wa(h,c,2,3,M=>M<=t.glassTail||M>=d));for(let M of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),b=s(m);r.add("paint",pe(.05,l(m)-b,.11),M*.71,(l(m)+b)/2-.02,m,0,0,M*.42);for(let L of[-.62,.62])r.add("trim",pe(.012,.42,.018),M*(i(L)+.003),.66,L,0,0,M*-.04);r.add("chrome",pe(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(Qe)-.43;if(r.add("trim",pe(p*1.85,.05,.24),0,.29,2.2),r.add("trim",pe(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",In(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",In(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",pe(.5,.03,.03),0,.62,2.32),r.add("chrome",pe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",pe(p*1.8,.2,.04),0,s(Qe)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",In(.115,.05,18),M,s(Qe)-.13,2.32,Math.PI/2),r.add("head",In(.09,.05,18),M,s(Qe)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",pe(.74,.014,.03),0,s(Qe)+M,2.325)}else if(n==="Wisp")r.add("head",pe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",pe(.56,.04,.24),M*p/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",pe(.46,.045,.085),M*p/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",pe(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",pe(.05,.035,.5),M*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let m=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",pe(.2,.035,.05),M*(b-.14),m-.03,t.front-.28),r.add("paint",pe(.14,.085,.1),M*b,m,t.front-.28,0,M*.2)}let f=i(Te),y=s(Te)-.16;if(r.add("trim",pe(f*1.8,.26,.05),0,y-.02,Te-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let m of[0,.15])r.add("brake",In(.075,.05,16),M*(f-.2),y-.08+m,Te-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let m=0;m<3;m++)r.add("brake",pe(.15,.16,.04),M*(f-.2-m*.2),y,Te-.045);else{if(r.add("brake",pe(f*1.67,.085,.04),0,y+.02,Te-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",pe(.3,.05,.04),M,y-.08,Te-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",In(.07,.05,16),M*.62,y-.1,Te-.04,Math.PI/2)}r.add("chrome",pe(.44,.12,.02),0,y-.085,Te-.05),r.add("trim",pe(.34,.05,.02),0,y-.085,Te-.055),r.add("trim",pe(1.7,.14,.3),0,.36,Te+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",pe(.035,.13,.36),M,.31,Te);for(let M of[-.55,.55])r.add("chrome",In(.095,.2),M,.47,Te-.04,Math.PI/2),r.add("trim",In(.068,.02),M,.47,Te-.145,Math.PI/2);for(let[M,m]of $a)for(let b of[-1,1])r.add("trim",In(.25,.04,20),b*(m+.08),gr,M,0,0,Math.PI/2),r.add("caliper",pe(.07,.14,.2),b*(m+.125),gr+.15,M);if(n==="Comet"){let M=new Fi;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let m=new ir(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",pe(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",pe(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",pe(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",pe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",pe(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",pe(.19,.14,.09),m,1.65,.02),r.add("head",pe(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",pe(.36,.32,.04),m*1.02,.3,-1.92);let M=new zn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of $a)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),gr-.02,m)}else if(n==="Thumper"){let M=(m,b,L)=>{for(let A of[-1,1])for(let N=0;N<16;N++){let B=m+(b-m)*N/16,k=m+(b-m)*(N+1)/16,V=L(B),J=L(k);r.add("trim",pe(.2,.012,Math.hypot(k-B,J-V)+.012),A*.2,(V+J)/2+.034,(B+k)/2,-Math.atan2(J-V,k-B))}};M(t.front,Qe-.06,s),M(t.glassTail,d,m=>l(m)-.03),r.add("paint",pe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",pe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",pe(2,.07,.26),0,s(Te)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",pe(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",pe(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",pe(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",pe(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",pe(.88,.03,.04),0,2,M);r.add("caliper",pe(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",pe(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",In(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new ss(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",pe(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",pe(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",pe(2,.34,.09),0,1.05,-2.1),r.add("trim",pe(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",In(.05,.72,10),m*.82,1.52,-.86),r.add("trim",In(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",In(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",In(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",In(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",In(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",In(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",In(.05,.95,10),1,1.42,.78),r.add("trim",pe(.13,.13,.16),1,1.9,.82);let M=new zn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of $a)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),gr-.02,m);r.add("caliper",In(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new zn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Fi;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let m=new ir(M,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",m,b*.9,.96,-1.65),r.add("paint",In(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[gr,-.08],[gr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,m])=>new bt(M,m)),x=new tc(g,24);x.rotateZ(Math.PI/2);let _=D_(),S=t.spokes,v=new zn(.29,.035,8,24);v.rotateY(Math.PI/2);for(let M of[-1,1]){_.add("rim",v,M*.19);for(let m=0;m<S*2;m++){let b=(Math.floor(m/2)/S+(m%2?.2:-.2)/S)*Math.PI*2;_.add("rim",pe(.035,.27,.15/S+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}_.add("rim",In(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,m)=>{let b=new zr(M,m,12,1,!0);return b.translate(0,m/2,0),b.rotateX(-Math.PI/2),b};return{lamp:y,body:r.merged(),tyre:x,rim:_.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var F_=(n,t)=>new we({color:new wt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Gn,depthWrite:!1,side:$e}),yA=F_(16738836,1.15),_A=F_(3120383,1.25),vA=new Ti({map:rs(),color:16722462,transparent:!0,opacity:0,blending:Gn,depthWrite:!1});function n0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Kf({color:t,metalness:.75,roughness:.24,envMap:Zf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var N_=85,MA=new gi({vertexColors:!0});function bA(n,t,e,i){let s=i.uSecond.value,r=new wt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new wt,c=(d,p,u=0,f=0,y=0,g=1)=>{let x=d.index?d.toNonIndexed():d.clone(),_=x.attributes.position.count,S=new Float32Array(_*3);l.set(p);for(let v=0;v<_;v++)l.toArray(S,v*3);if(p===e)for(let v=0,E=x.attributes.position;v<_;v++)T_(r.copy(l).lerp(s,C_(i,E.getX(v),E.getY(v),E.getZ(v)))).toArray(S,v*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,f,y),x.setAttribute("color",new nn(S,3)),a.push(x)};for(let[d,p]of Object.entries(n.body))o[d]!==void 0&&c(p,o[d],0,t.lift,0);for(let[d,p]of $a)for(let u of[-1,1]){let f=[u*p,gr*t.wheel,d,t.wheel];c(n.tyre,1052948,...f),c(n.rim,13225430,...f)}let h=new ee(Yr(a).scale(t.size||1,t.size||1,t.size||1),MA);return h.castShadow=!0,h.visible=!1,a.forEach(d=>d.dispose()),h}function i0(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?N_-10:N_);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function Oc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),R_(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Xs(n=15659509,t=!1,e="Comet"){let i=U_[e],s=gA[e]||=xA(e),r=new Be,o=new Be,a=i.size||1;r.add(o);let l=new Be;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Kf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=A_(c),d=new Oi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:hA,glass:I_,chrome:Zf,head:uA,brake:d,caliper:fA,rubber:P_};for(let[x,_]of Object.entries(s.body)){let S=new ee(_,p[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],f=[];for(let[x,_]of $a)for(let S of[-1,1]){let v=new Be,E=new Be;v.position.set(S*_*a,gr*i.wheel*a,x*a),v.scale.setScalar(i.wheel*a),v.add(E);let M=new ee(s.tyre,P_);M.castShadow=!0;let m=new ee(s.rim,Zf);f.push(m),E.add(M,m),r.add(v),u.push({hub:v,spin:E,front:x>0})}let y=[];for(let x of[-.55,.55]){let _=new Be;_.position.set(x,.47,Te-.14),_.visible=!1,_.add(new ee(s.flameOuter,yA),new ee(s.flameInner,_A)),l.add(_),y.push(_)}let g=new Ui(vA.clone());if(g.position.set(0,s.lamp,Te-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new we({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(_=>{_.isMesh&&(_.material=x,_.castShadow=_.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>bA(s,i,c.color,h),body:o,wheels:u,rims:f,flames:y,halo:g,skin:c,brake:d,shiny:[c,I_,Zf]},r}var ws={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},Po={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},s0={Bronze:1,Silver:2,Gold:3},Lo=()=>{let n=ft.get("tour");return n&&typeof n=="object"?n:{}},O_=(n,t)=>{let e=s0[n]||0;e>(ft.get("rank")||0)&&ft.set("rank",e);let i=Lo();t.startsWith("tour-")&&e>(i[t]||0)&&ft.set("tour",{...i,[t]:e})},r0=n=>Object.keys(s0).find(t=>s0[t]===n)||"",SA=()=>(ft.get("wheels")?.length||0)+(ft.get("wheels-isles")?.length||0),o0=n=>{let t=ws[n].need;if(!t)return!0;let e=Object.values(Lo());return SA()>=t.wheels||t.medal&&(ft.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},B_=n=>{let t=ws[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var a0=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function k_(n){return a0.map(t=>{let e=Xs(t.paint,!1,t.body);return Oc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function wA({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*pn/(53.5+17*i)}function z_(n,t){let{S:e,start:i,finish:s}=t,r=wA(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(d=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(d.curve),1e-4))));for(let d=l.length-2;d>=0;d--)l[d]=Math.min(l[d],Math.sqrt(l[d+1]**2+44*pn));l[i]=0;for(let d=i+1;d<l.length;d++)l[d]=Math.min(l[d],Math.sqrt(l[d-1]**2+2*o.accel*pn));o.times=new Array(e.length).fill(0);for(let d=i+1;d<e.length;d++)o.times[d]=o.times[d-1]+pn/Math.max(3,(l[d]+l[d-1])/2);let c=r*o.ease/o.times[s],h=l.map(d=>d/c);o.times=o.times.map(d=>d*c),o.finishTime=o.times[s],TA(o,t,h,a/c/c)}}var EA={Gold:.955,Silver:.985,Bronze:1.035};function H_(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*EA[r.medal]))}var jf=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function TA(n,t,e,i){let{S:s}=t,r=s.length,o=jf(s.map((u,f)=>Ct(n.lane*(1-Math.min(1,n.times[f]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let f=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let g=Math.abs(u.off+f*y)<6?u.off+f*y:u.off-f*y;for(let x=-30;x<=22;x++){let _=u.i+x;if(_<0||_>=r)continue;let S=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[_]=Fe(o[_],g,S*S*(3-2*S))}}let a=s.map((u,f)=>[u.pos.x+u.r.x*o[f],u.pos.z+u.r.z*o[f]]),l=a.map((u,f)=>{let y=a[Math.min(f,r-2)],g=a[Math.min(f,r-2)+1];return Math.atan2(g[0]-y[0],g[1]-y[1])}),c=jf(l.map((u,f)=>f?Ce(l[f-1],u)/pn:0),3),h=jf(c.map((u,f)=>Math.sign(u)*.34*Ct((e[f]*e[f]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),d=jf(e.map((u,f)=>f<r-1?(e[f+1]**2-u*u)/(2*pn):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/pn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:d,v:e,jumps:p,pull:t.biome.gravity||30}}function Qf(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let d=(h.i-i)*pn,p=Math.sign(d)*Ct((Math.abs(d)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,f=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let g=y===c?y.side:y.plan.line[y.i]+y.dodge,x=f+h.dodge-g;y!==h&&Math.abs(h.i-y.i)*pn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-f,6-f)}Bc(h,t)}}function Bc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Fe(g[s],g[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,d=n.car.userData;n.x=Fe(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Fe(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Fe(r.y,o.lift<r.lift-1?r.y:o.y,c)+qn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/pn;n.air=!1;for(let g of a.jumps){let x=i-g.at,_=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&_>p&&(p=_,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let f=a.h[s]+Ce(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),f+n.slip,n.air?0:Math.atan(r.bank)),d.body.rotation.z=Ct(n.v*n.v*y/42,-1,1)*.085,d.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,d.brake.emissiveIntensity=n.braking?3.4:2,d.halo.visible=n.braking;for(let g of d.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Ct(y*9-n.slip*1.1,-.5,.5))}var Ts=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Es="week",zc=2;function kc(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var l0=null;function ed(n=kc()){if(l0?.week===n)return l0;let t=sn(mn("week "+n)),e=sn(mn("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(Ic(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",Of(t)));return l0={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var Do=n=>n.k===Es?ed(n.week):Ts[n.k],Hc={Relaxed:.93,Normal:1,Expert:1.05},G_=[10,7,5,3],No="You",c0=(n,t)=>({k:n,...n===Es&&{week:kc()},level:t,race:0,points:Object.fromEntries([No,...a0.map(e=>e.name)].map(e=>[e,0])),last:[]}),nd=n=>n.k===Es?Do(n).tracks[n.race]:`tour-${Ts[n.k].tracks[n.race]}${Ts[n.k].how||""}`,Xa=n=>n.race>=Do(n).tracks.length,AA={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function V_(n,t){let[e,i]=AA[t.medal],s=sn(mn(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Hc[n.level]}function W_(n,t){t.forEach((e,i)=>{n.points[e]+=G_[i]}),n.last=t,n.race++,ft.set("cupNow",Xa(n)?null:n)}var h0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:G_[n.last.indexOf(t)]||0})),Uo=()=>{let n=ft.get("cups");return n&&typeof n=="object"?n:{}};function $_(n,t){if(n.k===Es){let s=X_(),r=t===1&&s.place!==1;return n.week<s.week?!1:(ft.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=Uo(),i=Ts[n.k].name;t<(e[i]||9)&&ft.set("cups",{...e,[i]:t})}function X_(){let n=ft.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===kc()?{week:n.week,place:n.place,won:t}:{week:kc(),place:0,won:t}}function id(){let n=ft.get("cupNow"),t=n&&(Ts[n.k]||n.k===Es&&n.week===kc())&&Hc[n.level]&&c0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Xa(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var td={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function q_(n){let t=Uo(),e=id(),i=X_(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Es,ed()],...Ts.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Es?o.tracks.map(f=>{let y=ls(f);return`${To(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(f=>`${(o.how==="s"?Nm(Xn[f-1][1]):ke[Xn[f-1][1]]).emoji} ${Xn[f-1][0]}`).join(", ");let d=t[o.name],p=d?`${td[d]||""} Best: ${s(d)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${td[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${zc} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Es?u:p,a.type="button",a.className="cuppick"+(r===Es?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var Y_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],RA=[14723374,12174550,12154431];function Z_(n){let t=null,e=0,i=new X;function s(){t=new Be,Y_.slice(0,3).forEach(({x:o,h:a},l)=>{_i(3.7,a,5.6,1778227,o,a/2,0,t),_i(3.8,.12,5.7,RA[l],o,a-.04,0,t);let c=za(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:d,car:p},u)=>{let{x:f,h:y,z:g=0}=Y_[u],x=new X(f,y+.02,g).applyAxisAngle(new X(0,1,0),c).add(t.position);d?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Gc=20,sd=["TV","Chase","Low","Above","Free"],J_=["roadside","low","roadside","above","front","roadside","chase","circle"],Q_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],K_=10,j_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function tv(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,d=0,p=0,u=0,f=new X,y=new X;function g(v,E,M){let m=Math.max(0,E),b=1/0;for(let L=m;L<=Math.min(t.n,M);L++){let A=t.S[L].pos,N=(A.x-v[0])**2+(A.z-v[2])**2;N<b&&(b=N,m=L)}return m}let x=(v,E=v.i)=>{let M=t.S[E];return(v.x-M.pos.x)*M.r.x+(v.z-M.pos.z)*M.r.z};function _(v){let E=n.position,M=g([E.x,0,E.z],v.i-10,v.i+10),m=t.S[M],b=x(E,M),L=b-Ct(b,-de-.3,de+.3);E.x-=m.r.x*L,E.z-=m.r.z*L,E.y=Math.max(E.y,m.y+qn(m,b)+.5)}function S(v,E,M){h-=M;let m=c==="roadside"&&v.i>u&&Math.hypot(f.x-v.x,f.z-v.z)>46;if(h>0&&!m)return c;let b=L=>t.S.slice(v.i,v.i+L).some(A=>A.tunnel);if(c=J_[l++%J_.length],h=4.2+l*7%5*.4,d=v.h,c==="roadside"){let L=v.i+Math.round(Ct(E*1.5,24,88)/pn),A=l%4<2?1:-1,N=0,B=0;for(let k=0;k<24&&!B;k++){let V=L+(k>>1)*2,J=k%2?-A:A;!t.beside.some(([nt,z,W])=>z===J&&Math.abs(nt-V)<=W)&&!t.S.slice(Math.max(0,V-30),V+4).some(nt=>nt.lift)&&(N=V,B=J)}if(!B||N>t.n-3||b(N-v.i+14))c="low";else{let k=t.S[N],V=B*(de+2.6);f.set(k.pos.x+k.r.x*V,k.pos.y+qn(k,V)+1.8+l%3*.9,k.pos.z+k.r.z*V),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Gc)},load(v){({track:t,path:e,tape:i=null,hits:s=[]}=v),l=0,this.seek(0)},seek(v){r=Ct(v,0,this.length),a=0,h=0;let E=Math.floor(r*Gc);o=i?i[E][0]:g(e[E],0,t.n)},play(v){return this.paused?!1:r>=this.length?(a+=v)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+v*this.speed),!1)},pose(v,E){let M=Math.min(e.length-2,Math.floor(r*Gc)),m=Ct(r*Gc-M,0,1),b=W=>e[Ct(W,0,e.length-1)],[L,A,N,B]=[M-1,M,M+1,M+2].map(b),k=Math.hypot(N[0]-A[0],N[2]-A[2])>12;v.x=k?A[0]:j_(L[0],A[0],N[0],B[0],m),v.z=k?A[2]:j_(L[2],A[2],N[2],B[2],m),v.y=k?A[1]:Fe(A[1],N[1],m),v.h=A[3]+Ce(A[3],N[3])*m;let V=r>=this.length||k?0:Gc;if(v.vx=(N[0]-A[0])*V,v.vz=(N[2]-A[2])*V,v.vy=(N[1]-A[1])*V,!i)return v.i=o=g(A,o-2,o+12),v.drifting=v.air=!1,v.boost=v.steer=v.charge=0,null;let J=i[M],nt=i[M+1]||J,z=W=>Fe(J[W],nt[W],m);return v.i=J[0],v.drifting=!!J[1],v.boost=J[2],v.air=!!J[3],v.steer=z(4),v.charge=J[5],v.lead=z(6),E.roll=z(7),E.pitch=z(8),E.y=z(9),v.drifting&&(v.h-=v.steer*.2),J.slice(K_).map((W,R)=>z(K_+R))},hitsSoFar:()=>s.filter(v=>v.at<=r),film(v,E){let M=Math.hypot(v.vx,v.vz),m=n.aspect<1?1.35:1;d+=Ce(d,v.h)*(1-Math.exp(-7*E)),p+=E*.3;let b=(N,B,k)=>n.position.set(v.x+Math.sin(N)*B*m,v.y+k,v.z+Math.cos(N)*B*m),L=50;y.set(v.x,v.y+.8,v.z);let A=this.shot==="TV"?S(v,M,E):this.shot.toLowerCase();if(A==="roadside")n.position.copy(f),L=Ct(Math.atan(5.5*m/Math.max(4,f.distanceTo(y)))*115,12,62);else if(A==="chase")b(d+Math.PI,7.4,2.7),y.y+=.5,L=62;else if(A==="low")b(d+Math.PI*(x(v)>0?1.2:.8),5,.75),y.x+=Math.sin(v.h)*3,y.z+=Math.cos(v.h)*3,L=66;else if(A==="front")b(d+.35,6.4,1.3),L=56;else if(A==="above")b(d+Math.PI*.85,19,15),L=44;else if(A==="circle")b(p,9.5,2.6),L=52;else{let{yaw:N,up:B,far:k}=this.free,V=Math.cos(B)*k;n.position.set(v.x+Math.sin(N)*V,v.y+.7+Math.sin(B)*k,v.z+Math.cos(N)*V)}["chase","low","front","circle"].includes(A)&&_(v),n.lookAt(y),n.fov=L,n.updateProjectionMatrix()}}}async function ev(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let d=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[d]}))try{return await navigator.share({files:[d]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var qa={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},nv=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,iv=()=>Object.fromEntries(Object.entries(qa).map(([n,[,t]])=>[n,[...t]])),Ji=iv();{let n=ft.get("keys");n&&Object.keys(qa).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>nv.test(e)))&&(Ji=Object.fromEntries(Object.keys(qa).map(t=>[t,n[t].slice(0,2)])))}var rd=n=>Object.keys(Ji).find(t=>Ji[t].includes(n));function sv(n,t){if(!nv.test(t))return!1;let e=Ji[n][0],i=rd(t);return i===n?Ji[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Ji[i]=Ji[i].filter(s=>s!==t),Ji[i].length||(Ji[i]=[e])),Ji[n][0]=t),ft.set("keys",Ji),!0}function rv(){Ji=iv(),ft.drop(n=>n==="keys")}var ov=null,av=async()=>{try{ov=await navigator.keyboard?.getLayoutMap?.()}catch{}},u0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},CA=n=>(!u0[n]||u0[n].length===1&&!n.startsWith("Arrow"))&&ov?.get(n)?.toUpperCase()||u0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),ei=n=>[...new Set(Ji[n].map(CA))];var cv="BOOTSPRINT1.",xr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,ad=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Ya=(n,t,e=()=>!1)=>{let i={...ad(n)};for(let[s,r]of Object.entries(ad(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&xr(r)&&(i[s]=xr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},od=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),ld={tour:Ya,stats:Ya,eventWins:Ya,cups:(n,t)=>Ya(n,t,()=>!0),events:(n,t)=>Ya(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>Ya(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>od(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>od(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!xr(t.won)||!xr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>od(n,t,e=>typeof e=="string"&&!!vs(e)).slice(0,8),badges:(n,t)=>od(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!xr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])ld[n]=(t,e)=>xr(e)?xr(t)?Math.max(t,e):e:t;var IA=new RegExp(`^(?:${Fc})$`);async function hv(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var lv=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},PA=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function uv(){let n={best:{}};for(let e in ld){let i=ft.get(e);i!==null&&(n[e]=i)}for(let e of ft.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=ft.get(e);xr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return cv+(typeof CompressionStream=="function"?"z"+lv(await hv(t,new CompressionStream("deflate-raw"))):"p"+lv(t))}async function fv(n){let t=new RegExp(`${cv.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=PA(t[2]);if(t[1]==="z"&&(s=await hv(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=ad(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in ld)if(e[s]!==void 0&&e[s]!==null){let r=ld[s](ft.get(s),e[s]);r!=null&&ft.set(s,r)}let i=0;for(let[s,r]of Object.entries(ad(e.best)).slice(0,1e3)){if(!IA.test(s)||!Array.isArray(r)||!r.every(xr)||r[0]<12||r.length>8)continue;let o=ft.get("best4."+s);o&&o.time<=r[0]||(ft.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Zn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),pv=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,oi=()=>pv(new Date),LA=()=>{let n=new Date;return n.setDate(n.getDate()-1),pv(n)};function f0(){let n=ft.get("streak");return n&&(n.day===oi()||n.day===LA())?n.n|0:0}function mv(){let n=ft.get("streak");if(n?.day===oi())return n.n|0;let t=f0()+1;return ft.set("streak",{day:oi(),n:t}),t}function gv(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function d0(n){let t=new RegExp(`^#race=(${Fc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!vs(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function cd(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function xv(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Za={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},dv=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function yv({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:d}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${dv(l,"drift boost")}`,c?`\u{1F4A5} ${dv(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${Za[r||""]} ${Zn(s)}, ${o} place`,a.map(f=>Za[f]).join(""),u.join("  "),d&&`Beat my time: ${d}`].filter(Boolean).join(`
`)}var bv=n=>{let t=ft.get(n);return t&&typeof t=="object"?t:{}},Ja=bv("stats"),hd=bv("goals"),Ka=!1;function ud(){let n=oi();return hd.day!==n&&(hd={day:n,n:{},done:[]}),hd}var p0=!1,m0=n=>{p0=n};function tn(n,t=1){if(p0)return;let e=ud();Ja[n]=(Ja[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Ka=!0}function Fo(n,t){if(p0)return;let e=ud();t>(Ja[n]||0)&&(Ja[n]=t,Ka=!0),t>(e.n[n]||0)&&(e.n[n]=t,Ka=!0)}function _r(){!Ka||_r.off||(Ka=!1,ft.set("stats",Ja),ft.set("goals",hd))}function g0(){Ka=!1,_r.off=!0}var Ue=n=>Ja[n]||0,yr=n=>n===1?"":"s",_v=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${yr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${yr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${yr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${yr(n)}`,[1,2]],["km",n=>`Drive ${Co(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Co(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${yr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${yr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${yr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${yr(n)} in free roam`,[1,2]],...Object.entries(ke).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${yr(e)} in ${t.label}`,[1,2]])];function fd(){let n=ud(),t=sn(mn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=_v[Math.floor(t()*_v.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${cs(o).split(" ")[0]} of ${Co(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function x0(){let n=fd().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)ud().done.push(t.i),tn("stars");return n.length&&_r(),n}var Oo=()=>Math.floor(Ue("stars")),DA=()=>(ft.get("wheels")?.length||0)+(ft.get("wheels-isles")?.length||0),Vc=(n,t=1)=>Object.entries(Lo()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,vv=()=>Object.values(Uo()).filter(n=>n===1).length,Mv=n=>Co(Math.floor(n)),NA=[["\u{1F3C1}","First Finish","Finish a race",()=>Ue("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ue("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ue("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ue("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ue("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ue("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ue("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ue("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${fr(285)}`,()=>Ue("top"),285,fr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ue("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Co(500)}`,()=>Ue("km"),500,Mv],["\u{1F949}","Medal Wall",`Win a medal on all ${Xn.length} tracks`,()=>Vc(""),Xn.length],["\u{1F947}","Golden",`Win gold on all ${Xn.length} tracks`,()=>Vc("",3),Xn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Vc("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>Vc("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Vc("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",vv,1],["\u{1F451}","Clean Sweep",`Win all ${Ts.length} cups`,vv,Ts.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",DA,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(ft.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ue("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ue("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ue("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ue("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ue("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Co(15)} in one marathon`,()=>Ue("marathonKm"),15,Mv],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ue("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>Ue("tagWins"),1]],Wc=()=>NA.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function y0(){let n=ft.get("badges")||[],t=Wc().filter(e=>e.won&&!n.includes(e.name));return t.length&&ft.set("badges",[...n,...t.map(e=>e.name)]),t}function Sv(){let n=[...ft.get("made")||[],...ed().tracks];ft.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of ft.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=ft.get(i);s?.path&&ft.set(i,{time:s.time,splits:s.splits})}}var UA={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},$c=[56,20,56],wv={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},FA=wv.rain.drops,OA=120,_0=30,v0=1400;function Ev(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(R,F)=>{let D=Math.random()*Math.PI*2,G=4+Math.random()*7;i.set([Math.cos(D)*G,Math.sin(D)*G*.65,F],R*3)};for(let R=0;R<70;R++)r(R,-5-Math.random()*40);let o=new Me;o.setAttribute("position",new nn(s,3));let a=new Or({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new po(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:OA},()=>{let R=new Ui(new Ti({map:rs(),transparent:!0,depthWrite:!1}));return R.visible=!1,n.add(R),{m:R,life:0,max:1,v:new X,grow:0,alpha:1}}),h=new Bn(.38,1);h.rotateX(-Math.PI/2);let d=new mi(h,new we({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),v0);d.frustumCulled=!1,d.count=0,n.add(d);let p=[null,null],u=new Ke,f=new X,y=new Float32Array(_0*6),g=new Me;g.setAttribute("position",new nn(y,3));let x=new po(g,new Or({color:new wt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Gn}));x.frustumCulled=!1,n.add(x);let _=Array.from({length:_0},()=>({p:new X,v:new X,life:0})),S=0,v=0,E=0,M=420,m=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),L=new Me;L.setAttribute("position",new nn(b,3));let A=new er({map:rs(),transparent:!0,depthWrite:!1,opacity:.85}),N=new Br(L,A);N.frustumCulled=!1,N.visible=!1,n.add(N);let B=null,k=0,V=new Float32Array(FA*6),J=new Me;J.setAttribute("position",new nn(V,3));let nt=new po(J,new Or({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));nt.frustumCulled=!1,nt.visible=!1,n.add(nt);let z=null,W=(R,F)=>(R%F+F)%F;return{air(R){if(z=wv[R]||null,z&&nt.material.color.set(z.color).multiplyScalar(z.bright),B=UA[R]||null,!B)return;let[F,D,,,G,et]=B;A.color.set(F).multiplyScalar(et?2:1),A.size=D*2,A.blending=et?Gn:$r,A.needsUpdate=!0,L.setDrawRange(0,G)},drift(R,F,D,G){if(nt.visible=!!z&&D,k+=R,nt.visible){let{box:rt,up:St,speed:Nt,drift:Ot,tail:Zt}=z,ye=Math.floor(z.drops*(G?.4:1)),_t=[F.x,F.y+St,F.z];J.setDrawRange(0,ye*2);for(let Dt=0;Dt<ye;Dt++){let Lt=m[Dt*2%m.length],Xt=m[(Dt*2+1)%m.length],kt=m[Dt*3%m.length],ae=Nt*(1+Lt*.32),$t=[Lt*97*rt[0]/44+k*Ot[0],Xt*61*rt[1]/22-k*ae,kt*83*rt[2]/44+k*Ot[1]];for(let te=0;te<3;te++)$t[te]=_t[te]+W($t[te]-_t[te],rt[te])-rt[te]/2;V.set([$t[0],$t[1],$t[2],$t[0]+Zt[0],$t[1]+Zt[1],$t[2]+Zt[2]],Dt*6)}J.attributes.position.needsUpdate=!0}if(N.visible=!!B&&D,!N.visible)return;let[,,et,Y,it,,ct=0]=B,st=[F.x,F.y+2,F.z];for(let rt=0;rt<it;rt++){let St=m[rt*4],Nt=m[rt*4+1],Ot=m[rt*4+2],Zt=.7+m[rt*4+3]*.6,ye=[St*$c[0]+k*ct*Zt+Math.sin(k*Zt+St*40)*Y,Nt*$c[1]-k*et*Zt,Ot*$c[2]+Math.cos(k*Zt*.8+Ot*40)*Y];for(let _t=0;_t<3;_t++)b[rt*3+_t]=st[_t]+W(ye[_t]-st[_t],$c[_t])-$c[_t]/2}L.attributes.position.needsUpdate=!0},puff(R,F,D,G,et=0,Y=1,it=0,ct=.7,st=2,rt=.6,St=.65){let Nt=c[S++%c.length];Nt.m.position.set(R,F,D),Nt.m.scale.setScalar(rt),Nt.m.material.color.set(G),Nt.m.visible=!0,Nt.v.set(et,Y,it),Nt.life=Nt.max=ct,Nt.grow=st,Nt.alpha=St},mark(R,F,D,G){f.set(F,D+.06,G);let et=p[R];if(!et||et.distanceTo(f)>6){p[R]=f.clone();return}let Y=et.distanceTo(f);Y<.7||(u.position.copy(et).lerp(f,.5),u.lookAt(f),u.scale.set(1,1,Y*1.05),u.updateMatrix(),d.setMatrixAt(v++%v0,u.matrix),d.count=Math.min(v,v0),d.instanceMatrix.needsUpdate=!0,et.copy(f))},lift(){p[0]=p[1]=null},spark(R,F,D,G,et){let Y=_[E++%_0];Y.p.set(R,F,D),Y.v.set(G+(Math.random()-.5)*9,2+Math.random()*5,et+(Math.random()-.5)*9),Y.life=.25+Math.random()*.3},clear(){c.forEach(R=>{R.life=0,R.m.visible=!1}),_.forEach(R=>R.life=0),v=d.count=0,this.lift()},streak(R,F,D){if(a.opacity=D,l.visible=D>.01,!!l.visible){for(let G=0;G<70;G++){i[G*3+2]+=F*R*1.4,i[G*3+2]>-3&&r(G,-35-Math.random()*10);let et=i[G*3],Y=i[G*3+1],it=i[G*3+2];s.set([et,Y,it,et,Y,it-F*.06],G*6)}o.attributes.position.needsUpdate=!0}},update(R){for(let F of c)F.life<=0||(F.life-=R,F.m.position.addScaledVector(F.v,R),F.m.scale.addScalar(F.grow*R),F.m.material.opacity=Math.max(0,F.life/F.max)*F.alpha,F.m.visible=F.life>0);_.forEach((F,D)=>{F.life>0&&(F.life-=R,F.v.y-=22*R,F.p.addScaledVector(F.v,R));let G=F.life>0?.025:0;y.set([F.p.x,F.p.y,F.p.z,F.p.x-F.v.x*G,F.p.y-F.v.y*G,F.p.z-F.v.z*G],D*6)}),g.attributes.position.needsUpdate=!0}}}function Tv(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,d=(u,f,y,g)=>{t.save(),t.translate(u,f),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,f,y){let g=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,v]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=v;for(let E of c.roads)t.beginPath(),E.forEach(([M,m],b)=>b?t.lineTo(g(M),x(m)):t.moveTo(g(M),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let v=g(S.px??S.x),E=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&v>-5&&v<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let m=S.from+(S.to-S.from)*M/8;t.lineTo(g(Math.sin(m)*S.r),x(Math.cos(m)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let v=g(S.x),E=x(S.z);v>0&&v<i&&E>0&&E<s&&t.fillRect(v-2,E-2,4,4)}let _=c.events.target;_&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(g(_.x),7,i-7),Ct(x(_.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let v=Ct(g(S.x),5,i-5),E=Ct(x(S.z),5,s-5),M=v===g(S.x)&&E===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(v,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let S of y){let v=Ct(g(S.x),9,i-9),E=Ct(x(S.z),9,s-9);t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.fill(),t.stroke(),S.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(v,E,8,0,Math.PI*2),t.stroke())}d(i/2,s/2,u.h,f)}return{load(u){if(c=u.roam?u:null,c)return;let f=u.S.slice(u.start,u.finish).map(b=>b.pos),y=f.map(b=>b.x),g=f.map(b=>b.z),x=Math.min(...y),_=Math.max(...y),S=Math.min(...g),v=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,_-x),(s-r*2)/Math.max(1,v-S));a=b=>i/2-(b.x-(x+_)/2)*E,l=b=>s/2-(b.z-(S+v)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=L,M.beginPath(),f.forEach((A,N)=>N?M.lineTo(a(A),l(A)):M.moveTo(a(A),l(A))),M.stroke();let m=f.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(m)-5,l(m)-3,10,6)},draw(u,f,y){if(c)return p(u,y,f);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of f)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();d(a(u),l(u),u.h,y)}}}var Ge,zi,ja,qc,Yc,Zc,M0,b0,S0,Jc,w0,E0,T0,A0,R0,Kc,jc,dd,Ri={muted:!!ft.get("muted"),volume:Ct(ft.get("volume")??.7,0,1)};function pd(n){Object.assign(Ri,n),ft.set("muted",Ri.muted),ft.set("volume",Ri.volume),zi&&(zi.gain.value=Ri.muted?0:Ri.volume*1.4)}var Dn=(n,t,...e)=>{let i=n==="gain"?Ge.createGain():Ge.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Xc=()=>{let n=Ge.createBufferSource();return n.buffer=ja,n.loop=!0,n.start(),n};function md(){if(Ge)return void(Ge.state==="suspended"&&Ge.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Ge=new n,zi=Dn("gain",{}),zi.connect(Ge.destination),pd({}),Zc=Dn("lowpass",{frequency:600}),M0=Dn("gain",{gain:0}),Zc.connect(M0).connect(zi),qc=Ge.createOscillator(),qc.type="sawtooth",qc.connect(Zc),qc.start(),Yc=Ge.createOscillator(),Yc.type="square";let t=Dn("gain",{gain:.35});Yc.connect(t).connect(Zc),Yc.start(),Kc=Ge.createOscillator(),Kc.type="sawtooth",jc=Dn("gain",{gain:0}),dd=Ge.createStereoPanner?.(),Kc.connect(Dn("lowpass",{frequency:900})).connect(jc),(dd?jc.connect(dd):jc).connect(zi),Kc.start(),ja=Ge.createBuffer(1,Ge.sampleRate,Ge.sampleRate);let e=ja.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;b0=Dn("bandpass",{frequency:1250,Q:14}),S0=Dn("bandpass",{frequency:2100,Q:18}),Jc=Dn("gain",{gain:0}),Xc().connect(b0).connect(Jc),Xc().connect(S0).connect(Jc),Jc.connect(zi),w0=Dn("gain",{gain:0}),Xc().connect(Dn("highpass",{frequency:2600})).connect(w0).connect(zi),T0=Dn("bandpass",{frequency:500,Q:.7}),E0=Dn("gain",{gain:0}),Xc().connect(T0).connect(E0).connect(zi),R0=Dn("bandpass",{frequency:2400,Q:.4}),A0=Dn("gain",{gain:0}),Xc().connect(R0).connect(A0).connect(zi)}var Av=()=>({ac:Ge,master:zi,noise:ja,silent:Ri.muted||!Ri.volume});function Ie(n,t=.15,e=.08){if(!Ge||Ri.muted)return;let i=Ge.createOscillator(),s=Dn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Ge.currentTime),s.gain.exponentialRampToValueAtTime(.001,Ge.currentTime+t),i.connect(s).connect(zi),i.start(),i.stop(Ge.currentTime+t)}function Rv(){if(!Ge||Ri.muted)return;let n=Ge.currentTime,t=Ge.createBufferSource(),e=Dn("bandpass",{Q:1.3}),i=Dn("gain",{gain:0});t.buffer=ja,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(zi),t.start(n),t.stop(n+.95)}function Cv(n=1){if(!Ge||Ri.muted)return;let t=Ge.currentTime,e=Ge.createBufferSource(),i=Dn("lowpass",{frequency:700+Math.random()*900}),s=Dn("gain",{gain:0});e.buffer=ja,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(zi),e.start(t,Math.random()*.5),e.stop(t+.25)}function gd(n,t=99,e=0,i=0,s=0){if(!Ge)return;let r=Ge.currentTime,{gear:o,rpm:a}=Gf(i*3.6);Kc.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),jc.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),dd?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function Iv(n,t){Ge&&(R0.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Ge.currentTime,.1),A0.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Ge.currentTime,.15))}function xd(n,t=0,e=0,i=!1,s=!1){if(!Ge)return;n||gd(!1);let r=Ge.currentTime,o=(h,d,p=.04)=>h.setTargetAtTime(d,r,p),{gear:a,rpm:l}=Gf(t*3.6),c=42+l*118+a*6+(i?22:0);o(qc.frequency,c),o(Yc.frequency,c*.5),o(Zc.frequency,380+l*900),o(M0.gain,n?.04+l*.02:0),o(b0.frequency,1150+e*250+Math.random()*120),o(S0.frequency,2e3+Math.random()*220),o(Jc.gain,n?e*.5:0,.05),o(w0.gain,n&&s?.07:0,.02),o(T0.frequency,400+t*10),o(E0.gain,n?i?.09:t*6e-4:0,.08)}var Qc=[0,2,3,5,7,8,10],Pv=[0,2,4,5,7,9,11],Lv=[0,2,3,5,7,9,10],yd={woods:{bpm:124,key:45,scale:Qc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Lv,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Qc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:Pv,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Qc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:Pv,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Qc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:Lv,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Qc,chords:[0,6,3,4],warm:1,swing:.12}},BA=n=>440*2**((n-69)/12);function P0(n,t,e){let i=(g,x)=>{let _=n.createGain();return _.gain.value=g,x&&_.connect(x),_},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,_,S,v,E,M,m=0,b=0,L=.006)=>{let A=n.createOscillator(),N=n.createBiquadFilter(),B=i(0);if(A.type=g,A.frequency.value=x,A.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(E,_),N.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),_+S),B.gain.setValueAtTime(1e-4,_),B.gain.linearRampToValueAtTime(v,_+L),B.gain.setValueAtTime(v,_+Math.max(L,S*.55)),B.gain.exponentialRampToValueAtTime(1e-4,_+S),A.connect(N).connect(B).connect(M),m){let k=i(m,a);B.connect(k)}A.start(_),A.stop(_+S+.02)},d=(g,x,_,S,v)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),m=i(0);E.buffer=e,M.type=S,M.frequency.value=v,m.gain.setValueAtTime(_,g),m.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(m).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},p=(g,x)=>{let _=n.createOscillator(),S=i(0);_.frequency.setValueAtTime(150,g),_.frequency.exponentialRampToValueAtTime(46,g+.11),S.gain.setValueAtTime(x,g),S.gain.exponentialRampToValueAtTime(1e-4,g+.24),_.connect(S).connect(o),_.start(g),_.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,f="";function y(g){let x=sn(mn("tune "+g)),_=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(E=Ct(E+Math.floor(x()*5)-2,0,9),E))},[S,v]=[_(),_()];u=[S,S,v,S],f=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,_,S,v){S!==f&&y(S);let E=yd[_]||yd.woods,M=60/E.bpm,m=g%16,b=Math.floor(g/16),L=E.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),m%2&&(x+=E.swing*M/4);let A=(k,V=0)=>BA(E.key+12*V+E.scale[(k%7+7)%7]+12*Math.floor(k/7)),N=[0,2,4,5,7,9,11];if(m===0)for(let k of[0,2,4])for(let V of[-7,7])h("sawtooth",A(L+k,1),x,M*3.95,.022,620*E.warm+v*700,r,0,V,.12);(v>.1||m%2===0)&&h("square",A(L+[0,2,4,7][u.picks[m]],2),x,M*.3,v>.1?.024:.016,(900+v*1500)*E.warm,r,.5),v>.1&&(m%2===0&&h("sawtooth",A(L,m%8===6?1:0),x,M*.42,.1,340+v*260,r),d(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),v>.3&&(m%4===0&&p(x,.42),m%8===4&&(d(x,.15,.12,"bandpass",1900),d(x,.06,.06,"highpass",4200)),b%4===3&&m>12&&d(x,.08,.04+(m-12)*.02,"bandpass",1500));let B=u[b%4][m];if(v>.6&&B!==null&&b%8<4+(v>.85?4:0)){let k=A(L+N[B%7]%7+(B>6?7:0),2);h("triangle",k,x,M*.85,.06,2600,s,.45),h("sawtooth",k,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(yd[g]||yd.woods).bpm/4}}var Bo={volume:Ct(ft.get("music")??.5,0,1)},_d=null,vd=null,Qa=null,C0=0,tl=0,I0={place:"woods",seed:"",heat:0,muffled:!1};function L0(n){Bo.volume=Ct(n,0,1),ft.set("music",Bo.volume),vd&&(vd.gain.value=Bo.volume*1.1)}function Dv(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=Av();if(s){if(_d||(Qa=s.createBiquadFilter(),Qa.type="lowpass",Qa.frequency.value=12e3,vd=s.createGain(),Qa.connect(vd).connect(r),_d=P0(s,Qa,o),L0(Bo.volume)),I0.muffled!==i&&Qa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),I0.place!==n&&(C0=Math.ceil(C0/16)*16),I0={place:n,seed:t,heat:e,muffled:i},a||!Bo.volume||document.hidden||s.state!=="running"){tl=0;return}for(tl<s.currentTime&&(tl=s.currentTime+.05);tl<s.currentTime+.2;)_d.step(C0++,tl,n,t,e),tl+=_d.beat(n)}}function Nv(n){let t=ft.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${ei("gas").join(" or ")} just before GO`,drift:`Tap ${ei("drift")[0]}${l?` or ${ei("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${ei("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,P("#tip").textContent=o?i[o]:"",P("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:d}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&d&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,ft.set("learned2",t))},hide:()=>r("")}}var ko=[{title:"Speed up",keys:()=>`Hold ${ei("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${ei("left").join(" or ")} and right with ${ei("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${ei("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${fr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${ei("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${ei("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],kA=14,zA=1.3;function Uv({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=ko[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},ko[e]?.begin?.(l)};return{get at(){return e},steps:ko.length,did(l){i&&i[l]++},update(l,c,h,d){if(e<0&&a(h),e>=ko.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=ko.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let p=ko[e],u=p.need(c,i)&&i.secs>1.2,f=u?"Nice!":o(d)+(p.help&&i.secs>kA?" "+(p.help.call?p.help():p.help):"");f!==r&&(r=f,P("#lesson").className=u?"good":"",P("#lessonStep").textContent=`${e+1} of ${ko.length}: ${p.title}`,P("#lessonText").textContent=f),u&&(s=zA,n(e))}}}var HA=8,Fv=Object.keys(ke).slice(0,9),Ov=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],GA={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function D0(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...Ff(t).out],c=l.map(v=>v.x),h=l.map(v=>v.z),d=Math.min(...c),p=Math.max(...c),u=Math.min(...h),f=Math.max(...h),y=Math.min((o-s*2)/Math.max(p-d,1),(a-s*2)/Math.max(f-u,1),i?.5:.2),g=v=>o/2-(v.x-(d+p)/2)*y,x=v=>a/2-(v.z-(u+f)/2)*y,_=(v,E,M,m)=>{r.lineWidth=M,r.strokeStyle=m,r.beginPath(),r.moveTo(g(l[v]),x(l[v]));for(let b=v;b<E;b++){let[L,A,N,B]=[l[Math.max(0,b-1)],l[b],l[b+1],l[Math.min(l.length-1,b+2)]];r.bezierCurveTo(g(A)+(g(N)-g(L))/6,x(A)+(x(N)-x(L))/6,g(N)-(g(B)-g(A))/6,x(N)-(x(B)-x(A))/6,g(N),x(N))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;_(0,S,e+6,"rgba(8,11,20,.8)"),_(0,S,e,"#ffffff"),i&&([...t].forEach((v,E)=>{let M=GA[os[v].has];M&&_(1+E*3,4+E*3,e,M)}),t.length&&_(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(g(l[0]),x(l[0]),e+1,0,7),r.fill())}function Bv({race:n,best:t}){let e=String(ft.get("draft")||"").split("."),i=[...e[2]||""].filter((h,d,p)=>os[h]&&!Ha(p.slice(0,d),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(ft.get("made")||[]).filter(h=>typeof h=="string"&&vs(h)),a=Object.entries(os).map(([h,d])=>{let p=document.createElement("button"),u=document.createElement("span"),f;return d.icon?(f=document.createElement("i"),f.textContent=d.icon):(f=document.createElement("canvas"),f.width=f.height=64,D0(f,h,{wide:7,extras:!1,room:9})),f.ariaHidden="true",u.textContent=d.name,p.type="button",p.append(f,u),p.onclick=()=>{let y=Ha(i,h);if(y){P("#buildInfo").textContent=y;return}i.push(h),l()},[h,p]});P("#pieceList").replaceChildren(...a.map(([,h])=>h)),P("#buildPlace").append(...Fv.map((h,d)=>new Option(`${ke[h].emoji} ${ke[h].label}`,d)));function l(){ft.set("draft",`${s}.${r}.${i.join("")}`),P("#buildPlace").value=s;for(let[u,f]of Ov)P(u).ariaPressed=String(f===r);D0(P("#buildMap"),i.join(""));let h=Xy-i.length,d=(i.length*186+230)/1e3;P("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>os[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",P("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${ls(Ic(s,r,i)).name}: ${cs(d)}, ${i.length} of ${Im} pieces.`;for(let[u,f]of a)f.ariaDisabled=String(!!Ha(i,u));P("#buildGo").disabled=h>0,P("#buildUndo").disabled=P("#buildClear").disabled=!i.length;let p=o();P("#madeHead").hidden=P("#madeNote").hidden=!p.length,P("#madeList").replaceChildren(...p.map(u=>{let{pieces:f}=vs(u),y=ls(u),g=document.createElement("button"),x=document.createElement("canvas"),_=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",D0(x,f,{wide:4,room:10}),_.textContent=`${ke[y.place].emoji} ${y.name}`,S.textContent=t(u)||"Not finished yet",g.type="button",g.className="trackpick",g.append(x,_," ",S),g.onclick=()=>{c(u),P("#buildGo").focus()},g}))}function c(h){let d=vs(h);d&&(s=d.place,r=d.sky,i=[...d.pieces],l())}P("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,d]of Ov)P(h).onclick=()=>{r=d,l()};return P("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},P("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},P("#buildLuck").onclick=()=>{i=Of(),s=Math.floor(Math.random()*Fv.length),l()},P("#buildGo").onclick=()=>n(Ic(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let d=o();if(!d.length)return;let p=document.createElement("optgroup");p.label="Built tracks",h.append(p),p.append(...d.map(u=>{let f=ls(u);return new Option(`${ke[f.place].emoji} ${f.name}${f.storm?", storm":f.night?", night":""}`,u)}))},remember(h){vs(h)&&ft.set("made",[h,...o().filter(d=>d!==h)].slice(0,HA))}}}var VA=2,N0=2,WA=32,$A=4,XA=n=>1.62*.885**(n-1);function kv(){let n={stage:0,left:$A,metres:0,out:0,id:"",bag:[]};return U0(n),n}function U0(n){n.bag.length||(n.bag=Xn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function F0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*XA(n.stage)}function Md(n,t){n.left=Math.min(WA,Math.max(0,n.left)+t),n.out=0}var bd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*VA)/1e3,zv=[330,190,75],Hv=.8;var qA=["Red","Blue","White","Lime"],YA=[5,3,2,1];function Gv(n,t){let e=qA.slice(0,n),i=Xn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var th=n=>n.tracks[n.race],nl=n=>n.order[n.turn],el=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),eh=n=>el(n).find(t=>t.time!==null)||null;function Vv(n,t){return n.runs.push({seat:nl(n),...t}),n.turn++,n.turn<n.order.length?!1:(el(n).forEach((e,i)=>{e.got=e.time===null?0:YA[i],n.points[e.seat]+=e.got}),!0)}var O0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function Wv(n){n.order=Sd(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var Sd=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||el(n).findIndex(i=>i.seat===t.seat)-el(n).findIndex(i=>i.seat===e.seat));var $v=null;function Xv(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=$v=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(y),e[g]=l(g);let d=a.axes[0]||0,p=a.axes[1]||0,u=Math.max(Math.abs(d),Math.abs(p))>.6,f=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(p)>=Math.abs(d)?p<0?"up":"down":d<0?"left":"right":"";return f&&(f!==i||o>s)&&(s=o+(f===i?130:380),t(f)),i=f,!0}}function qv(n,t){let e=Math.min(1,n);try{$v?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var ZA="button, a[href], select, input, textarea";function B0(n,t){let e=[...n.querySelectorAll(ZA)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let d=h.getBoundingClientRect(),p=d.left+d.width/2-a,u=d.top+d.height/2-l,f=t==="up"?o.top-d.bottom:t==="down"?d.top-o.bottom:t==="left"?o.left-d.right:d.left-o.right;if(f<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+d.height)/2)*3+Math.abs(u)*.2:Math.max(0,d.left-o.right,o.left-d.right)+Math.abs(p)*.2;f+y<c&&(c=f+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var il={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ki=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},JA=new _o(-1,1,1,-1,0,1),k0=class extends Me{constructor(){super(),this.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Kt([0,2,0,0,2,0],2))}},KA=new k0,Jr=class{constructor(t){this._mesh=new ee(KA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,JA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var wd=class extends Ki{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Qn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=lr.clone(t.uniforms),this.material=new Qn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Jr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nh=class extends Ki{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Ed=class extends Ki{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Td=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new bt);this._width=i.width,this._height=i.height,e=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new wd(il),this.copyPass.material.blending=sr,this.timer=new hc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}nh!==void 0&&(o instanceof nh?i=!0:o instanceof Ed&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ad=class extends Ki{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Yv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var sl=class n extends Ki{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,o,{type:Vn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new An(r,o,{type:Vn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new An(r,o,{type:Vn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Yv;this.highPassUniforms=lr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Qn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=lr.clone(il.uniforms),this.blendMaterial=new Qn({uniforms:this.copyUniforms,vertexShader:il.vertexShader,fragmentShader:il.fragmentShader,premultipliedAlpha:!0,blending:Gn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new we,this._fsQuad=new Jr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Qn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Qn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};sl.BlurDirectionX=new bt(1,0);sl.BlurDirectionY=new bt(0,1);var ih={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Rd=class extends Ki{constructor(){super(),this.isOutputPass=!0,this.uniforms=lr.clone(ih.uniforms),this.material=new Ia({name:ih.name,uniforms:this.uniforms,vertexShader:ih.vertexShader,fragmentShader:ih.fragmentShader}),this._fsQuad=new Jr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ne.getTransfer(this._outputColorSpace)===qe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===fc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===bo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===xc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===mc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var z0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],Zv=n=>z0.filter(([t,e],i)=>!i||z0[i-1][0]!==t||Math.min(n,z0[i-1][1])!==Math.min(n,e));function Jv(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Cd={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},zo=["shadows","glow","shake","particles"];function Kv(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function jv({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=v=>({level:v,...Cd[v],shake:s}),o=ft.get("gfx"),a=o&&Cd[o.level]&&zo.every(v=>typeof o[v]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(zo.map(v=>[v,o[v]]))}:r(Kv()),h=null,d=()=>Math.floor(Date.now()/864e5),p=7,u=null;function f(){let v=Zv(devicePixelRatio||1),E=ft.get("autogfx"),M=E&&d()-E.day<p?v.findIndex(([L,A])=>L===E.level&&A===E.sharp):-1,m=M>=0?M:v.findIndex(L=>L[0]===Kv()),b=([L,A])=>Object.assign(c,r(L),{sharp:A});b(v[m]),u=M>=0&&E.settled?null:Jv(v,m,(L,A)=>{b(L),ft.set("autogfx",{level:L[0],sharp:L[1],settled:A,day:d()}),_()})}a||f();let y=null,g=null;function x(){y=new Td(n,new An(1,1,{type:Vn,samples:4}));let v=new sl(new bt(256,256),.55,.4,1.75),E=v.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new Ad(t,e)),y.addPass(v),y.addPass(new Rd)}function _(){let v=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(v),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(v),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",_),_();let S=()=>{l=!0,ft.set("gfx",Object.fromEntries(["level",...zo].map(v=>[v,c[v]])))};return{settings:c,watch(v){h=v,v(c)},get chosen(){return l},get match(){return zo.every(v=>v==="shake"||c[v]===Cd[c.level][v])?c.level:""},pick(v){Object.assign(c,Cd[v],{level:v}),S(),_()},toggle(v,E){c[v]=E,S(),_()},automatic(){l=!1,ft.set("gfx",null),ft.set("autogfx",null),f(),_()},report(v){return!l&&!!u?.report(v)},reflections(v){let E=new fo,[M,m,b]=v.sky.map(W=>new wt(W)),L=new wt(v.ground),A=new wt,N=new kn(20,32,24),B=N.attributes.position,k=[];for(let W=0;W<B.count;W++){let R=B.getY(W)/20;R<0?A.copy(L).multiplyScalar(.45):R<.25?A.lerpColors(b,m,R*4):A.lerpColors(m,M,Math.min(1,(R-.25)*2)),k.push(A.r,A.g,A.b)}N.setAttribute("color",new Kt(k,3)),E.add(new ee(N,new we({vertexColors:!0,side:Hn})));let V=(W,R)=>new we({color:new wt(W).multiplyScalar(R)}),J=new ee(new kn(2.6,12,8),V(v.sun,6));J.position.set(8,6,16),E.add(J);for(let W of[-12,12]){let R=new ee(new Rn(.5,1.6,22),V(16777215,2));R.position.set(W,9,0),E.add(R)}let nt=new Oa(n),z=nt.fromScene(E,.02);return nt.dispose(),E.traverse(W=>{W.geometry?.dispose(),W.material?.dispose()}),g?.dispose(),g=z,g.texture},render(){c.glow?y.render():n.render(t,e)}}}var rn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},H0={roll:[95,11],pitch:[120,13],heave:[190,13]},Rr;try{Rr=new Pf({canvas:P("#game"),antialias:!0})}catch(n){throw P("#nogl").hidden=!1,n}Rr.shadowMap.enabled=!0;Rr.shadowMap.type=vo;Rr.toneMapping=bo;Rr.toneMappingExposure=1;hr.anisotropy=Rr.capabilities.getMaxAnisotropy();var bn=new fo,Pe=new pi(62,1,.5,1600),Y0=new sc(14478591,5591103,2.3);bn.add(Y0);bn.add(new cc(16765600,.35));var Is=new lc(16763024,3.3);Object.assign(Is.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Is.shadow.bias=-4e-4;Is.shadow.normalBias=.03;Is.shadow.radius=1.5;bn.add(Is,Is.target);var gn=jv({renderer:Rr,scene:bn,camera:Pe,sun:Is}),Jn=matchMedia("(prefers-reduced-motion: reduce)").matches,d1=Tv(P("#map")),QA=c_(P("#tach")),Pi=ws[ft.get("car")]&&o0(ft.get("car"))?ft.get("car"):"Comet",ni=Xs(16777215,!1,Pi);ni.rotation.order="YXZ";var p1=Xs(16777215,!0);bn.add(ni,p1);var xe=k_(bn),je=Ev(bn,Pe),Un={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},ch={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},Z0=n=>Ts.find(t=>t.prize===n),qd=n=>!Z0(n)||Uo()[Z0(n).name]===1,Ys=Un[ft.get("paint")]&&qd(ft.get("paint"))?ft.get("paint"):"White",m1=()=>Wc().filter(n=>n.won).length,tR=n=>m1()>=Zr[n].need,hl=Zr[ft.get("pattern")]&&tR(ft.get("pattern"))?ft.get("pattern"):"Plain",hh=Un[ft.get("second")]&&qd(ft.get("second"))?ft.get("second"):"Blue",Tr=(n=Un[Ys],t=hl,e=Un[hh])=>Oc(ni,n,t,e);Tr();var ln={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},J0=1/3,Mi=matchMedia("(pointer: coarse)").matches,to=Nv(Mi),K0=n=>{Mi&&!Jn&&navigator.vibrate?.(n)},Rs=ft.get("auto")??Mi,Od=!!ft.get("night"),Bd=ft.get("matched")??!0,kd=ft.get("help")??!0,wr=ft.get("brakeDrift")??!0,ts=d0(location.hash),Z=null,zt="menu",ph={boosts:0,crashes:0},w,Ar,jr,ji,Le=0,He=0,Ci=0,Ho=0,j0=0,ai=0,rl=null,zd=new X,Nn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ol=0,oh=0,ah=0,Nd=0,G0=0,Qv=0,Mr=0,lh=0,ul=0,uh=0,t1=0,Hd=!1,e1=0,Yt=null,Wo=null,Sr=new Map,eR=M_(bn,Pe,P("#tags")),Cs=null,oe=null,Er=new Map,ue=null,g1=()=>!!(Yt||Cs||oe),fh=()=>g1()?[]:xe,$o=()=>Yt?[...Yt.peers.values()].filter(n=>n.p&&n.k===Z.id):[],Q0=0,Tn=(n,t=1.4)=>{P("#msg").textContent=n,j0=t},Xo=n=>"best4."+n;ft.drop(n=>/^best[23]?\./.test(n));var x1=[-1.05,1.05],ag=(n=!!Z.night)=>{for(let t of xe)zf(t.car,n&&!Z.roam);for(let t of Sr.values())zf(t,n)};function Yd(n){let t=n.startsWith("roam")&&Od;if(Z?.id===n&&!!Z.night===t)return;Z=n.startsWith("roam")?__(bn,Z,n,i=>je.air(i),xe,t):a_(bn,n,Z),je.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[Z.biome.storm]||Z.biome.air),Z.roam||z_(xe,Z);for(let i of xe)i.car.visible=!Z.roam&&!Yt&&!oe,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!Z.roam),d1.load(Z),Is.color.set(Z.biome.light),Y0.color.set(Z.biome.fill[0]),Y0.groundColor.set(Z.biome.fill[1]),Is.intensity=3.3*(Z.biome.dim||1);let e=Wo=gn.reflections(Z.biome);for(let i of Sr.values())tp(i,e);for(let i of[ni,...xe.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;Ro.envMap=e,Ro.needsUpdate=!0,Z.wet&&(Z.wet.envMap=e,Z.wet.envMapIntensity=.8),y1(gn.settings),ag()}function y1({detail:n}){Z&&(Z.extra.visible=n);for(let t of[ni,...xe.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}gn.watch(y1);function eo(n){let t=Z.S[n];w={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Nn)Nn[e]=0;uh=0,zd.set(w.x-t.t.x*9,w.y+4.2,w.z-t.t.z*9),Mr=w.h,lh=0,ol=w.y,oh=ah=Nd=0}var Re=null,xh=Z_(bn),Ii=null;function nR(){let n=ts?.id===Z.id?ts.ghost:null,t=Object.keys(ws)[n?.car],e=Object.keys(Un)[n?.paint];Ii&&(bn.remove(Ii.car),Ii=null);let i=t&&e&&t0(n.run,ts.time,Z);i&&(Ii={path:i,colour:e,car:Xs(Un[e],!0,t)},bn.add(Ii.car))}function Sn(n){md(),Yd(n),ag(),Re&&n!==nd(Re)&&(Re=null),n.startsWith("made-")&&!Re&&np.remember(n),oe&&n!==th(oe)&&fg(),ue&&n!==ue.id&&(ue=null),n!==ze.map&&yg();for(let t of xe)t.form=Re?V_(Re,t):1;!Re&&!ue&&!Z.roam&&Bd&&H_(xe,ft.get("pace")??1.2,ft.get(Xo(n))?.time),xh.hide(),nR(),xl(),ng++,_1(n==="lesson"),ji=Z.roam||ue?null:oe?eh(oe):ft.get(Xo(n)),ph={boosts:0,crashes:0},P("#split").textContent="",Ar=[],Kd=[],cg=[],jr=[],Le=0,He=Z.roam||Cs||ue?.stage>1?0:3,Ci=0,Ho=Z.start,rl=null,ai=0,eo(Z.roam?0:Z.start-3),je.clear(),Z.roam||Qf(xe,Z,0),_h(),Hi=0;for(let t of xe)Z.roam||(t.car.visible=!g1()),t.ahead=!1;zt="race",Ze(null),P("#where").textContent=Z.roam?"":(Re?`Race ${Re.race+1} of ${Do(Re).tracks.length}: `:oe?`${nl(oe)}'s turn: `:"")+Z.name+Jd(Z),Z.roam?(Z.moved(),Tn("Find the gold wheels",2.2)):ue?.stage>1?Tn(`Stage ${ue.stage}`,1.6):Cs||Tn("3",1),ue&&fR(),Ie(440)}function _1(n){document.body.classList.toggle("lesson",n),Cs=n?Uv({done:()=>{Ie(660,.12),Ie(880,.25)},over:()=>{ft.set("lesson",!0),no(),Ze("taught")}}):null}function iR(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;eo(Z.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),Ci=0,Ho=Z.start,Ar=[],Kd=[],Le=0,Tn("Round again",1)}function lg(n,t,e){let{nitro:i}=w;eo(0),Object.assign(w,{x:n,z:t,h:e,nitro:i}),Mr=e,zd.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),Z.moved(),je.clear()}function Zd(){let{nitro:n,x:t,z:e}=w;if(Z.roam){let i=Z.nearestRoad(t,e);lg(i.x,i.z,i.h)}else eo(Ho);w.nitro=n,Cs?.did("reset"),Ie(220),Tn(Z.roam?"Back on the road":"Back to checkpoint")}var hs=(n,t="")=>{w.boost=Math.max(w.boost,n),w.punch=1,t&&Tn(t,.9),n1[t]&&tn(n1[t]),Rv()},n1={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function yh(){if(!(zt!=="race"||He>0)){if(w.nitro<J0-.001){Tn("DRIFT TO FILL NITRO",.7),Ie(150,.08);return}w.nitro=Math.max(0,w.nitro-J0),to.learn("nitro"),Cs?.did("nitro"),hs(Math.min(2.6,Math.max(0,w.boost)+1.3),"NITRO")}}function Id(n){let t=w.charge;w.drifting=!1,w.charge=0,w.latch=0,!(!n||t<rn.longDrift)&&(to.learn("drift"),Cs?.did("boost"),ph.boosts++,t>2.4?hs(1.7,"MEGA BOOST"):t>1.7?hs(1.2,"SUPER BOOST"):hs(.8,"BOOST"))}function _h(){for(let n of Z.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(Z.S[n.i].t.x,Z.S[n.i].t.z),0)}var Hi=0,v1=()=>1+(oe?oe.runs.filter(n=>Ci&&n.splits?.[Ci-1]<jr[Ci-1]).length:Yt?$o().filter(n=>n.p[6]>w.i).length:xe.filter(n=>n.i>w.i).length),fl=n=>n+(["th","st","nd","rd"][n]||"th");function sR(){if(Yt)return"";if(ue)return cs(bd(ue,Z,w.i));if(oe){let i=eh(oe);return i?`${i.seat}: ${Zn(i.time)}`:""}let n=xe.filter(i=>i.i>w.i).sort((i,s)=>i.i-s.i)[0],t=n||[...xe].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[w.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function V0(n,t,e,[i,s],r){Nn[t]+=((e-Nn[n])*i-Nn[t]*(Jn?2*Math.sqrt(i):s))*r,Nn[n]+=Nn[t]*r}function M1(n,t,e){if(Z.roam&&w.vy>2&&w.y+w.vy*n>t+.008||w.y>t+.25||w.air&&w.y+w.vy*n>t){w.air=!0,w.airTime+=n,w.vy-=(Z.biome.gravity||30)*n,w.y=Math.max(t,w.y+w.vy*n);return}if(w.air&&w.airTime>.25){if(gn.settings.particles)for(let s=0;s<10;s++)je.spark(w.x,w.y+.2,w.z,w.vx*.6,w.vz*.6);Ie(90,.2),ai=.35,Nn.yV-=Math.min(3.4,-w.vy*.22),Nn.pitchV+=Math.min(.7,-w.vy*.05),Math.abs(Ce(w.h,e))<.25&&w.airTime>.45&&hs(.6,"CLEAN LANDING")}w.air=!1,w.airTime=0,w.vy=Ct((t-w.y)/n,-20,15),w.y=t}function b1(n){V0("roll","rollV",Ct(w.latG/42,-1,1)*.085,H0.roll,n),V0("pitch","pitchV",-Ct(w.longG/36,-1,1)*.065,H0.pitch,n),V0("y","yV",w.air?.06:-Math.min(.05,Math.abs(w.longG)*.0012),H0.heave,n)}function rR(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=w.vx-r,l=w.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,d=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,f=a/c,y=l/c;d=y*u*2.2,p=-f*u*2.2,t=-f*.7+y*u*.714,e=-y*.7-f*u*.714}w.vx=a,w.vz=l,s(t,e,i),w.vx+=r,w.vz+=o,Z.traffic.bump(n,d,p)}function oR(n,t){let e=(o,a,l)=>{w.x+=o*l,w.z+=a*l;let c=w.vx*o+w.vz*a;if(c>=0)return;let h=Math.hypot(w.vx,w.vz);w.vx-=o*c,w.vz-=a*c;let d=Math.hypot(w.vx,w.vz),p=h*(1-Ct((-c-4)/80,0,.35));d>1&&d<p&&(w.vx*=p/d,w.vz*=p/d),(t||h>8)&&(w.h+=Math.sign(Ce(w.h,Math.atan2(d>1?w.vx:a,d>1?w.vz:-o)))*3*n),-c>9&&w.scrape<=0&&(Ie(110,.12),ai=Math.min(.5,-c/40),w.scrape=.25)};for(let o of Z.near(w.x,w.z)){let a=w.x-o.x,l=w.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&w.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}rR(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(w.x,w.z);i>Z.edge&&e(-w.x/i,-w.z/i,i-Z.edge),M1(n,Z.heightAt(w.x,w.z),Math.atan2(w.vx,w.vz)),b1(n);let s=Z.update(w,n,ze.on),r=Z.fallen();if(r&&(tn("smash",r),Cv(r),ai=Math.max(ai,.12),gn.settings.particles))for(let o=0;o<4;o++)je.spark(w.x+Math.sin(w.h)*2,w.y+.8,w.z+Math.cos(w.h)*2,w.vx*.7,w.vz*.7);s?.nitro&&(w.nitro=Math.min(1,w.nitro+s.nitro)),s?.strike&&(tn("strike"),Hi=1.2),s?.near?hs(.45,"NEAR MISS"):s&&(s.text&&Tn(s.text,s.secs),s.more&&As(s.more),s.tone&&Ie(s.tone,.2),s.medal&&tn("events"),s.won&&(tn("duels"),Hi=1.2,hs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ie(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Hi=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ie(o,.18),120+a*110)))),w.wrong=0}function S1(n){if(He>0){let W=ln.gas||Rs&&Mi&&ln.drift;W&&rl===null&&(rl=He),W||(rl=null);let R=Math.ceil(He);He-=n,Math.ceil(He)<R&&(Tn(He>0?String(Math.ceil(He)):"GO",.8),Ie(He>0?440:880,.25),He<=0&&rl!==null&&rl<.7&&(hs(1.1,"PERFECT START"),to.learn("start")));return}if(Le+=n,w.hurt-=n,w.boost-=n,w.scrape-=n,w.tap-=n,w.punch=Math.max(0,w.punch-n*2.5),ue&&(ue.left-=n)<=0){if(ue.out||(Tn("TIME'S UP",2),Ie(196,.5,.1),w.boost=0),ue.out+=n,ue.out>7||ue.out>1&&Math.hypot(w.vx,w.vz)<4)return pR()}else ue&&ue.left<5&&Math.ceil(ue.left)!==Math.ceil(ue.left+n)&&Ie(620,.08);let t=!(ue?.left<=0)&&(ln.gas||Rs&&!ln.brake);Z.roam&&Z.surface(w);let{S:e,biome:i,roam:s}=Z,r=e[w.i],o=Math.sin(w.h),a=Math.cos(w.h),l=w.vx*o+w.vz*a,c=w.vx*a-w.vz*o,h=Math.hypot(w.vx,w.vz),d=Math.atan2(w.vx,w.vz),p=w.boost>0,u=w.draft>.3,f=ws[Pi],y=rn.top+f.top+(p?rn.boostExtra:0)+(u?6:0)+Vd,g=Ct((ln.left?1:0)-(ln.right?1:0)+(ln.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(w.steer+=(g-w.steer)*Math.min(1,n*10),w.air)w.yaw=w.steer*.7,w.lead=0,w.h+=w.yaw*n;else{if(!w.drifting&&(ln.drift||ln.brake&&wr||w.tap>0)&&x!==0&&l>rn.driftFrom&&(w.drifting=!0,w.latch=x,w.kick=.16,w.loose=0,w.charge=0),w.drifting&&(ln.drift&&x!==0&&(w.latch=x),w.loose=x===w.latch||ln.drift?0:w.loose+n,l<14?Id(!1):w.loose>(x===-w.latch?.12:.25)&&Id(!0)),w.drifting&&Math.abs(w.steer)>.3){let ct=n*(.6+.4*Math.abs(w.steer)),st=w.charge;w.charge+=ct,w.nitro=Math.min(1,w.nitro+ct*rn.fill*(f.fill||1)),st<rn.longDrift&&w.charge>=rn.longDrift&&Ie(990,.09,.05)}let W=w.drifting;t&&(l<-.5?l+=rn.brake*n:l+=(rn.accel*f.accel*(1-Ct(l/y,0,1)**2.2)+1)*n),p&&l<y&&(l=Math.min(y,l+30*n)),u&&t&&(l+=7*n),ln.brake&&(l-=(l>1?W?9:rn.brake:l>-12?14:0)*n),!t&&!ln.brake&&(l-=l*.45*n),l>y&&(l-=(l-y)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min(Z.n,w.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[w.i].t.x*o+e[w.i].t.z*a));let R=r.patch?i.grip*f.loose:rn.grip*f.grip*(i.slick||1);W&&(R=Math.min(R,rn.driftGrip));let F=c*(1-Math.exp(-R*n));if(c-=F,W){let ct=Math.max(0,l)*Math.tan(rn.slip),st=Math.abs(c)-ct;st>0&&(c=Math.sign(c)*ct,F+=Math.sign(F)*st),l+=Math.abs(F)*.55}let D=Ct(l/12,-1,1);t&&l>=-.5&&D<.4&&(D=.4);let G=w.steer*(W?rn.driftTurn:rn.turn)*D/(1+Math.max(0,l-24)*.013);if(w.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,W&&(s||(G+=(e[Math.min(Z.n,w.i+6)].curve*Math.max(0,l)-G)*rn.assist),G-=Math.sign(w.lead)*Math.max(0,Math.abs(w.lead)-.3)*rn.steady),kd&&!s&&!W){let ct=e[Math.min(Z.n,w.i+5)].t,st=Ce(Math.atan2(ct.x,ct.z),w.h);Math.sign(st)===Math.sign(G)&&Math.abs(st)<1.5&&(G*=Ct(1-(Math.abs(st)-.22)/.3,0,1))}let et=Fe(rn.turnInSlow,rn.turnInFast,Ct(Math.abs(l)/rn.top,0,1));w.yaw+=(G-w.yaw)*(1-Math.exp(-et*n));let Y=w.yaw;W&&w.kick>0&&(Y+=w.latch*rn.kick,w.kick-=n);let it=Ce(Math.atan2(r.t.x,r.t.z),w.h);!s&&W&&Math.abs(it)>1.05&&Math.sign(Y)===Math.sign(it)&&(Y=w.yaw=0),w.h+=Y*n}w.vx=o*l+a*c,w.vz=a*l-o*c,w.x+=w.vx*n,w.z+=w.vz*n;let _=Math.hypot(w.vx,w.vz),S=w.air||He>0?0:Ct((_-h)/n,-45,45),v=w.air||h<3?0:Ct(_*Ce(d,Math.atan2(w.vx,w.vz))/n,-45,45);if(w.longG+=(S-w.longG)*Math.min(1,n*14),w.latG+=(v-w.latG)*Math.min(1,n*14),s)return oR(n,t);let E=w.i,M=1/0;for(let W=Math.max(0,w.i-8);W<=Math.min(Z.n,w.i+12);W++){let R=(e[W].pos.x-w.x)**2+(e[W].pos.z-w.z)**2;R<M&&(M=R,E=W)}w.i=E;let m=e[E],b=Math.atan2(m.t.x,m.t.z),L=(w.x-m.pos.x)*m.r.x+(w.z-m.pos.z)*m.r.z,A=(w.x-m.pos.x)*m.t.x+(w.z-m.pos.z)*m.t.z,N=de-.55;if(w.rub=Math.max(0,w.rub-n*.8),Math.abs(L)>N){let W=Math.sign(L),R=L-W*N;w.x-=m.r.x*R,w.z-=m.r.z*R;let F=w.vx*m.r.x+w.vz*m.r.z;if(F*W>0){let D=Math.hypot(w.vx,w.vz),G=Math.abs(F),et=w.vx*m.t.x+w.vz*m.t.z,Y=Math.sign(et)||(Math.cos(Ce(w.h,b))<0?-1:1);et=Y*Math.max(Math.abs(et),D*(1-Ct((G-4)/80,0,rn.railHit))),w.rub=Math.min(1,w.rub+n*2.6),et-=Y*Math.max(0,Math.abs(et)-rn.railSpeed)*w.rub**1.5*rn.railDrag*n,w.vx=m.t.x*et,w.vz=m.t.z*et;let it=b+(Y<0&&D>12?Math.PI:0),ct=Ce(w.h,it),st=W*(Math.sin(w.h)*m.r.x+Math.cos(w.h)*m.r.z)>.05;G>7&&st?w.h+=ct*.7:(st||D<8)&&(t||D>8)&&(w.h+=Math.sign(ct)*Math.min(Math.abs(ct),2.8*n)),G>9&&w.scrape<=0&&(Ie(110,.12),ai=Math.min(.5,G/40)),G>22&&w.drifting&&Id(!1)}Math.hypot(w.vx,w.vz)>8&&(w.scrape=.12,gn.settings.particles&&Math.random()<n*90&&je.spark(w.x+m.r.x*W*.9,w.y+.5,w.z+m.r.z*W*.9,w.vx*.5,w.vz*.5)),L=W*N}if(E===0&&A<0){w.x-=m.t.x*A,w.z-=m.t.z*A,w.vx=w.vz=0;let W=Ce(w.h,b);t&&(w.h+=Math.sign(W)*Math.min(Math.abs(W),2.8*n))}let B=e[Ct(E+(A>=0?1:-1),0,Z.n)],k=Ct(Math.abs(A)/pn,0,1),V=(Math.abs(B.lift-m.lift)>1?m.y:m.y+(B.y-m.y)*k)+qn({bank:m.bank+(B.bank-m.bank)*k},L);M1(n,V,b),b1(n);for(let W of Z.pads)!w.air&&Math.hypot(W.x-w.x,W.z-w.z)<3&&w.boost<.9&&hs(1.1,"BOOST PAD");for(let W of Z.hazards){let R=Math.hypot(W.x-w.x,W.z-w.z),F=w.y-W.y<1.6;if(!W.hit&&F&&R<2.3){W.hit=!0,W.fly={x:w.vx*.7,y:9,z:w.vz*.7},cg.push({at:Le,hz:W,fly:{...W.fly}});let D=ws[Pi].tough?.85:.55;w.vx*=D,w.vz*=D,w.hurt=1,w.boost=0,Id(!1),ai=.6,ph.crashes++,Tn("CRASH!"),Ie(70,.35,.14),K0(60)}else if(!W.hit&&!W.passed&&w.i>W.i&&(W.passed=!0,F&&R<4.2&&Math.hypot(w.vx,w.vz)>30&&(hs(.45,"NEAR MISS"),gn.settings.particles)))for(let D=0;D<9;D++)je.spark((w.x+W.x)/2,w.y+.5+Math.random(),(w.z+W.z)/2,w.vx*.7,w.vz*.7)}Qf(xe,Z,n,w.i,Yt?null:w);for(let W of fh())W.i>w.i+2?W.ahead=!0:W.ahead&&w.i>W.i+2&&(W.ahead=!1,tn("passed"),ue&&Md(ue,N0),Tn(ue?`Passed ${W.name}  +${N0} s`:`Passed ${W.name}!`,.9),Ie(600,.12));let J=!1;for(let W of fh()){let R=(W.x-w.x)*o+(W.z-w.z)*a,F=Math.abs((W.x-w.x)*a-(W.z-w.z)*o);R>3&&R<18&&F<2.2&&l>30&&(J=!0)}let nt=w.draft;w.draft=J?w.draft+n:Math.max(0,w.draft-n*2),nt<=.3&&w.draft>.3&&Tn("SLIPSTREAM",.8),w.draft>1.6&&(hs(.9,"SLINGSHOT"),w.draft=0);for(let W of fh()){let R=w.x-W.x,F=w.z-W.z,D=Math.hypot(R,F);if(D<2.5&&D>.01&&Math.abs(w.y-W.car.position.y)<2){let G=(2.5-D)*.5;w.x+=R/D*G,w.z+=F/D*G,ai=Math.max(ai,.12)}}if(Cs){if(E>=Z.cps[Ci]&&(Ho=Z.cps[Ci++]),Cs.update(n,{speed:Math.hypot(w.vx,w.vz),steer:w.steer,drifting:w.drifting},w,{touch:Mi,auto:Rs,pad:Hd}),zt!=="race")return}else if(Ci<Z.cps.length&&E>=Z.cps[Ci]){if(ue){Ho=Z.cps[Ci++],jr.push(Le);let D=F0(ue,Z,xe[0],Ci);Md(ue,D),Tn(`Checkpoint  +${D.toFixed(0)} s`),Ie(780);return}Ho=Z.cps[Ci];let W=ji?.splits?.[Ci];jr.push(Le),Ci++,Tn(`Checkpoint ${Ci} \xB7 ${fl(v1())}`);let R=Le-(W||xe[0].times[Ho]),F=R<0;if(P("#split").textContent=`${F?"\u2212":"+"}${Math.abs(R).toFixed(2)}`,!W){let D=document.createElement("span");D.textContent=" to gold",P("#split").append(D)}P("#split").className=F?"gain":"loss",Q0=3,Ie(F?780:560)}w.wrong=Math.abs(Ce(w.h,b))>2&&Math.hypot(w.vx,w.vz)>3?w.wrong+n:0,w.wrong>1&&Tn(Mi?"WRONG WAY":`WRONG WAY  (${ei("reset")[0]} to reset)`,.3);let z=Math.floor(Le*20);for(;Ar.length<=z;)Ar.push([+w.x.toFixed(2),+w.y.toFixed(2),+w.z.toFixed(2),+mg().toFixed(3)]),Kd.push(Q_(w,Nn,xe));E>=Z.finish&&(Cs?iR():aR())}var Jd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),vh="",Gd="";function aR(){if(oe)return L1(Le);if(ue)return dR();zt="done",jd=1.5;let n=!ji||Le<ji.time,t=1+(Yt?$o().filter(f=>f.time&&f.timeOn===Z.id&&f.time<Le).length:xe.filter(f=>f.i>=Z.finish).length);n&&ft.set(Xo(Z.id),{time:Le,splits:jr,path:Ar});let e=xe.find(f=>Le<=f.finishTime)?.medal,i=Ct(Le/xe[2].finishTime,.6,1.6),s=ft.get("pace");ft.set("pace",+(s?Fe(s,i,.4):i).toFixed(3)),O_(e,Z.id),tn("races"),tn("in-"+Z.biomeName),t===1&&tn("wins"),e&&tn("medals"),e==="Gold"&&tn("golds"),ph.crashes||tn("clean"),Z.biome.storm&&tn("storm"),Z.mirror&&tn("mirror"),Z.id===oi()&&(tn("daily"),ft.get("streak")?.day!==oi()&&tn("days"));let r=[...xe].reverse().find(f=>f.finishTime<Le);Hi=1.6,P("#resTitle").textContent=e&&!Re?`${e} medal, ${fl(t)} place`:`${fl(t)} place`,P("#resTime").textContent=Zn(Le);let o=ji&&Math.abs(Le-ji.time)<.005;P("#resNote").textContent=o?`Exactly your best (${Zn(ji.time)})`:n?ji?`New best, ${(ji.time-Le).toFixed(2)} s faster`:"First finish on this track":`+${(Le-ji.time).toFixed(2)} s off your best (${Zn(ji.time)})`,P("#resGoal").textContent=r?`Only ${(Le-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",P("#resMedals").replaceChildren(...xe.map(f=>D1(f,Le<=f.finishTime,`${f.medal}
${Zn(f.finishTime)}`)));let a=xv(jr,Le,xe,[...Z.cps,Z.finish]);P("#resPace").textContent=a.map(f=>Za[f]).join(" "),P("#resPace").ariaLabel="Pace, part by part: "+a.map(f=>f.toLowerCase()||"slower than bronze").join(", "),P("#resWhere").textContent=`${ke[Z.biomeName].emoji} ${Z.name}${Jd(Z)}`,Re&&W_(Re,[{name:No,at:Le},...xe.map(f=>({name:f.name,at:Le+(f.finishTime-f.clock)/f.form}))].sort((f,y)=>f.at-y.at).map(f=>f.name)),hR(),E1();let l=gv(jr,Le,ji);P("#resSplits").replaceChildren(...l.map((f,y)=>{let g=document.createElement("li"),x=Math.abs(f)<.005;return g.className=x?"":f<0?"gain":"loss",g.textContent=`Part ${y+1}
${x?"even":(f<0?"\u2212":"+")+Math.abs(f).toFixed(2)}`,g})),P("#resSplits").hidden=!l.length;let c=Z.id.startsWith("made-")&&!Re;P("#rebuild").hidden=!c,c&&tn("built");let h=Z.id===oi()?mv():0;P("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let d=ts?.id===Z.id?Le-ts.time:null;P("#resChallenge").textContent=d===null?"":d<0?`You beat their time by ${(-d).toFixed(2)} s. Send it back!`:`${d.toFixed(2)} s behind the time you were sent`;let p=cd(Z.id,Le);vh=yv({game:Zi.gameName,id:Z.id,name:Z.name,emoji:Z.biome.emoji,time:Le,medal:e,place:fl(t),pace:a,...ph,days:h,link:p});let u=(f,y)=>Object.keys(f).indexOf(y).toString(36);Gd=Z.id&&cd(Z.id,Le,`${u(ws,Pi)}${u(Un,Ys)}${Qm(Ar,Le,Z)}`),P("#shareGhost").textContent="Send my ghost",P("#shareGhost").hidden=!Gd,P("#share").textContent="Share result",Yt&&Yt.done(Z.id,+Le.toFixed(2)),ig(),Ze("results"),[523,659,784].forEach((f,y)=>setTimeout(()=>Ie(f,.2),y*130))}var W0=0,Pd=0,i1=0;function w1(n){if(zt!=="race"||He>0)return;let t=Math.hypot(w.vx,w.vz),e=t*n/1e3;if(tn("km",e),tn("secs",n),Z.roam&&tn("roamKm",e),Fo("top",t*3.6),w.drifting&&!w.air?(W0+=n,tn("drift",n),Fo("longDrift",W0)):w.drifting||(W0=0),w.air?(Pd+=n,Pd>.25&&tn("air",n),Fo("longAir",Pd)):Pd=0,(i1-=n)<0){i1=1;for(let i of x0())As(`\u2B50 Goal done: ${i.text}`,!0)}}var tg=0,As=(n,t=!1)=>{P("#toast").textContent=n,tg=4,t&&Ie(1040,.18,.05)};function E1(n="#resNews"){let t=[...x0().map(e=>`\u2B50 Goal done: ${e.text}`),...y0().map(e=>`${e.icon} New badge: ${e.name}`)];P(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),P(n).hidden=!t.length,_r()}var Mn="",Kd=[],cg=[],Kr=null,jd=0,Ye=tv(Pe);Jn&&(Ye.shot="Chase");var T1=0;function A1(n,t={path:Ar,tape:Kd,hits:cg,time:Le}){if(n!=="photo"&&!Kr){if(t.path.length<40)return;T1=t.time,Kr={car:{...w},clocks:xe.map(e=>e.clock),aside:xe.map(e=>e.dodge)},Ye.load({track:Z,...t}),je.clear(),_h(),Hi=0}Mn=n}function xl(){Kr&&(Object.assign(w,Kr.car),xe.forEach((n,t)=>{n.clock=Kr.clocks[t],n.dodge=Kr.aside[t],Z.roam||Bc(n,Z)}),je.clear()),Mn="",Kr=null,Ye.paused=!1}function lR(n){Ye.play(n)&&(je.clear(),_h());let t=Ye.pose(w,Nn);xe.forEach((e,i)=>{e.clock=t?t[i]:Ye.time,e.dodge=t?t[i+xe.length]:0,Bc(e,Z)});for(let{hz:e,fly:i}of Ye.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});Mn==="watch"&&document.activeElement!==P("#filmAt")&&(P("#filmAt").value=Ye.time),P("#filmTime").textContent=Zn(Ye.time)}function hg(n,t){A1(n,t),Mn===n&&(P("#film").dataset.how=n,P("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",P("#filmAt").max=Ye.length,P("#filmNote").textContent="Drag the picture to look around",Mh(),Ze("film"))}function ug(){if(Mn==="photo")return Mn="",Ze("pause");if(zt==="menu")return no(),Y1(),Ze("records");Jn||Yt||oe?xl():Mn="back",Ze("results")}function Mh(){P("#filmPlay").textContent=Ye.paused?"Play":"Pause",P("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Ye.speed]}`,P("#filmShot").textContent=`Camera: ${Ye.shot}`}var cR=()=>{Mn==="watch"&&Ye.shot!=="Free"&&(Ye.shot="Free",Ye.free.yaw=Math.atan2(Pe.position.x-w.x,Pe.position.z-w.z),Mh())},Ud=(n,t,e=1)=>{cR();let i=Ye.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function hR(){P("#resCup").hidden=!Re,P("#again").textContent=Re?Xa(Re)?"To the podium":"Next race":"Race again",Re&&(P("#resCupName").textContent=`${Do(Re).name}, ${Xa(Re)?"final points":`after race ${Re.race} of ${Do(Re).tracks.length}`}`,P("#resCupList").replaceChildren(...h0(Re).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===No&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function R1(n){let t=id();if(Yt){P("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Re=t?.k===n?t:c0(n,P("#cupLevel").value),Sn(nd(Re))}function uR(){let n=h0(Re),t=1+n.findIndex(l=>l.name===No),{name:e,prize:i}=Do(Re),s=Uo()[e]===1,r=Re.k===Es;xl();let o=$_(Re,t);o&&tn("stars",zc),ft.set("cupLevel",Re.level),ag(!1),zt="podium";let a=xh.show(Z,n.map(l=>l.name===No?{me:!0}:{car:xe.find(c=>c.name===l.name).car}));Object.assign(w,{x:a.x,y:a.y,z:a.z,h:a.h,i:Z.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),ul=0;for(let l in Nn)Nn[l]=0;je.clear(),Hi=t<4?6:0,P("#podTitle").textContent=`${td[t]||"\u{1F3C1}"} ${fl(t)} in the ${e}`,P("#podText").textContent=r?o?`You won this week's cup and earned ${zc} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Re.level}.`:`Win it to earn ${zc} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Re.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,P("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===No&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),P("#podAgain").onclick=(l=>()=>R1(l))(Re.k),Re=null,H1(),Ze("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>Ie(l,.3),c*170))}function C1(){P("#cupList").replaceChildren(...q_(R1)),P("#cupLevel").value=Hc[ft.get("cupLevel")]?ft.get("cupLevel"):"Normal",P("#cupNote").textContent=id()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Qd(){Yt&&xg(),ue=kv(),Sn(ue.id)}function fR(){xe.forEach((n,t)=>{n.form=Hv,n.clock=n.times[Math.min(Z.finish,Z.start+zv[t])],Bc(n,Z),n.ahead=!0}),Md(ue,F0(ue,Z,xe[0],0))}function dR(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;ue.metres=bd(ue,Z,Z.finish)*1e3,U0(ue),Sn(ue.id),eo(Z.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),tn("races"),Ie(660,.12),setTimeout(()=>Ie(880,.2),120)}function pR(){let n=bd(ue,Z,w.i),t=Ue("marathonKm"),e=n>t;Fo("marathonKm",n),Fo("marathonStage",ue.stage),zt="done",jd=1e9,e&&(Hi=1.6),P("#overKm").textContent=cs(n,2),P("#overStage").textContent=`You reached stage ${ue.stage}, ${Z.name}.`,P("#overBest").textContent=e?t?`New best, ${cs(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${cs(t,2)}, on stage ${Ue("marathonStage")}.`,vh=`${Zi.gameName} marathon: ${cs(n,2)}, stage ${ue.stage}
How far can you get?
${cd("",0).split("#")[0]}`,P("#overShare").textContent="Share result",E1("#overNews"),Ze("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>Ie(i,.25),s*150))}function I1(n,t){fg(),no(),oe=Gv(n,t),m0(!0);for(let e of oe.seats){let i=Xs(Un[e],!0,Pi);i.visible=!1,bn.add(i),Er.set(e,i)}P("#restart").textContent="Skip this turn",dg("Get ready")}function fg(){if(oe){oe=null,m0(!1);for(let n of Er.values())bn.remove(n);Er.clear(),P("#restart").textContent="Restart",P("#podDone").hidden=!1,Tr()}}function dg(n){let t=nl(oe);if(Tr(Un[t],"Plain"),Z.id!==th(oe)){Yd(th(oe)),eo(Z.start-3),Le=0,je.clear(),zt="menu";for(let e of xe)e.car.visible=!1}P("#turnTitle").textContent=`${t}, it's your turn`,P("#turnNews").textContent=n,P("#turnTrack").textContent=`${Z.biome.emoji||ke[Z.biomeName].emoji} ${Z.name}, track ${oe.race+1} of ${oe.tracks.length}`,P1(),P("#turnGo").textContent=`Start ${t}'s turn`,Ze("turns")}function P1(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};P("#turnTimes").replaceChildren(...el(oe).map(e=>n(e.seat,e.time===null?"skipped":Zn(e.time),e.got===void 0?"":` (+${e.got})`))),P("#turnTimes").hidden=!oe.runs.length;let t=oe.tracks.length>1&&(oe.race>0||oe.turn>=oe.order.length);P("#turnPoints").hidden=P("#turnPointsName").hidden=!t,P("#turnPoints").replaceChildren(...Sd(oe).map(e=>n(e.seat,e.points)))}function L1(n){let t=nl(oe),e=eh(oe),i=Vv(oe,n===null?{time:n}:{time:n,splits:jr,path:Ar});zt="done",jd=1e9;let s=eh(oe);n!==null&&(Hi=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>Ie(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Zn(n)}.`;if(!i)return dg(r);P("#turnTitle").textContent=s?`${s.seat} wins ${Z.name}`:"Nobody finished",P("#turnNews").textContent=r,P("#turnTrack").textContent=`Track ${oe.race+1} of ${oe.tracks.length} is done.`,P1(),P("#turnGo").textContent=O0(oe)?"To the podium":"Next track",Ze("turns")}function pg(){if(zt==="podium")return;if(oe.turn<oe.order.length)return Sn(th(oe));if(!O0(oe))return Wv(oe),dg("The player in front drives first.");let n=Sd(oe),t=n[0];Tr(Un[t.seat],"Plain");for(let[i,s]of Er){bn.remove(s);let r=Xs(Un[i],!1,Pi);bn.add(r),Wo&&tp(r,Wo),r.visible=!1,Er.set(i,r)}xl(),zt="podium";let e=xh.show(Z,n.map((i,s)=>s?{car:Er.get(i.seat)}:{me:!0}));Object.assign(w,{x:e.x,y:e.y,z:e.z,h:e.h,i:Z.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),ul=0;for(let i in Nn)Nn[i]=0;je.clear(),Hi=6,P("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",P("#podText").textContent="",P("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),P("#podDone").hidden=!0,P("#podAgain").onclick=((i,s)=>()=>I1(i,s))(oe.seats.length,oe.tracks.length),Ze("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>Ie(i,.3),s*170))}function D1(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var mg=(n=w)=>n.h+(n.drifting?n.steer*.2:0);function tp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=gn.settings.detail?1:0}function mR(n,t){let e=new Set;for(let a of Mn&&Mn!=="photo"?[]:$o()){let l=Sr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(bn.remove(l),l=null),l||(l=Xs(Un[a.paint],!1,a.car),l.userData.kind=a.car,bn.add(l),Sr.set(a.id,l),zf(l,!!Z.night),Wo&&tp(l,Wo),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,Oc(l,Un[a.paint],a.pattern,Un[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&n0(l,Po[a.rims][0]));let[h,d,p,u,f,y]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+f*g,_=p+y*g,S=Math.hypot(x-l.position.x,_-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Fe(l.position.x,x,S),Fe(l.position.y,d,S),Fe(l.position.z,_,S)),l.rotation.y+=Ce(l.rotation.y,u)*S;for(let v of l.userData.wheels)v.spin.rotation.x+=Math.hypot(f,y)*n/.52;e.add(a.id)}let i=zt==="race"||zt==="paused"||zt==="done",s=Ii?.car.visible?[{id:"ghost",name:"Their ghost",colour:ch[Ii.colour],x:Ii.car.position.x,y:Ii.car.position.y,z:Ii.car.position.z,h:Ii.car.rotation.y}]:[];if(vn)for(let a of vn.all)s.push({id:a.id,hot:ze.it===a.id,name:(ze.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(oe)for(let[a,l]of Er)l.visible&&s.push({id:a,name:a,colour:ch[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=Z.roam&&zt==="race"&&(Z.events.target||Z.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];eR.update(i&&(!Mn||Mn==="photo")?$o().map(a=>{let l=Sr.get(a.id);return{id:a.id,hot:ze.it===a.id,name:(ze.it===a.id?"IT: ":"")+qo(a),colour:ch[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],w,n);for(let[a,l]of Sr)l.visible=e.has(a)&&zt!=="menu",(Yt&&!Yt.peers.has(a)||!Yt)&&(bn.remove(l),Sr.delete(a))}function qo(n){let t=i=>`${i.paint} ${i.car}`,e=Yt?[{id:Yt.id,paint:Ys,car:Pi},...Yt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function N1(){let n=document.createElement("li");n.textContent=`You: ${qo({id:Yt?.id,paint:Ys,car:Pi})}`;let t=Yt&&[...Yt.peers.values()].find(e=>e.k);P("#mpFollow").hidden=!t,P("#mpWins").textContent=gg(),t&&(P("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),P("#mpList").replaceChildren(n,...Yt?[...Yt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${qo(e)}`,i}):[])}var Qr={},eg=0,ng=0,gg=()=>Yt&&Object.keys(Qr).length?`Wins so far: you: ${Qr.me||0}${[...Yt.peers.values()].map(n=>`, ${qo(n)}: ${Qr[n.id]||0}`).join("")}`:"";function ig(){let n=Yt&&!Z.roam?[...Yt.peers.values()].filter(e=>e.time&&e.timeOn===Z.id):[];if(P("#resFriends").hidden=!n.length,!(Yt&&!Z.roam&&zt==="done"?$o().some(e=>!(e.time&&e.timeOn===Z.id)):!0)&&n.length&&eg!==ng&&!n.some(e=>e.counted)){eg=ng;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Le.toFixed(2)?e.id:"me";Qr[i]=(Qr[i]||0)+1}P("#resWins").textContent=gg();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Yt;P("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${qo(e)}: ${Zn(e.time)}`,i}))}var gR=(n=Kr?.car||w)=>({k:zt==="menu"||!n?"":Z.id,p:n?[n.x,n.y,n.z,mg(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function qs(n){let t=!!(Zi.multiplayer.url&&Zi.multiplayer.key),e=ft.get("mpAge");P("#mpWho").hidden=!t,P("#mpAge").hidden=!t||e!==null,P("#mpOut").hidden=!t||!!Yt||e!==!0,P("#mpIn").hidden=!Yt,P("#mpHere").hidden=!!Yt,P("#mpRoom").textContent=Yt?Yt.code:"",n!==void 0?P("#mpNote").textContent=n:t?e===!1&&(P("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):P("#mpNote").textContent="Playing with friends isn't switched on yet.",N1()}var s1=null,sg=0,al=null,xR=()=>s1||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{s1=null,e.remove(),t()},document.head.append(e)});async function U1(n){if(ft.get("mpAge")!==!0)return;xg(),qs("Joining\u2026");let t=++sg,e;try{e=await xR()}catch{return qs("Can't load the friends part of the game. Check your connection and try again.")}t!==sg||Yt||(Yt=e.joinRoom(Zi.multiplayer,n,{paint:Ys,car:Pi,pattern:hl,second:hh,rims:Vo},{paint:Object.keys(Un),car:Object.keys(ws),pattern:Object.keys(Zr),second:Object.keys(Un),rims:Object.keys(Po)},gR,{players(){N1()},go(i){zt==="race"&&Z.id===i&&!Z.roam||Sn(i)},done(){zt==="done"&&ig()},tag(i,s){ze.hear(s,i.id,Z.roam&&zt!=="menu"?Z.id:"")},tagged(i,s){ze.heard(s,i.id)},news(i,s){As(`${qo(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${jm[s]}`}`),Ie(s==="out"?330:740,.1,.05),zt==="done"&&ig()},status(i){i==="full"?(Yt=null,qs(`That room is full (${4} players).`)):qs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&al?As("Connection to your friends lost. Trying again\u2026"):i==="in"&&al===!1&&As("Back with your friends"),i==="in"?al=!0:al&&(al=!1)}}),qs("Joining\u2026"))}function xg(){yg(),sg++,al=null,Qr={},eg=0;let n=Yt;Yt=null,n?.leave(),qs("")}var Vd=0,r1=0,vn=null,ze=b_(n=>Yt?.tell(n),_R),yg=()=>{ze.stop(),Vd=0,vn?.stop(),vn=null},Qi=()=>Yt?Yt.id:"me",ll=n=>n===Qi()?"You":vn?vn.all.find(t=>t.id===n)?.name:Yt?.peers.has(n)?qo(Yt.peers.get(n)):"Someone who left",F1=()=>Yt?[Yt.id,...Yt.peers.keys()]:["me",...xe.map((n,t)=>"bot"+t)],O1=n=>[...Z.roam&&zt!=="menu"?[{id:Qi(),x:w.x,y:w.y,z:w.z,vx:w.vx,vz:w.vz}]:[],...vn?vn.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...$o().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],yR=()=>{let n=Math.ceil(ze.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return ze.it===Qi()?`You're it! Touch another car  ${t}`:`${ll(ze.it)} is it. Keep away!  ${t}`};function B1(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if(Yt&&!Yt.peers.size){P("#mpNote").textContent=P("#mapNote").textContent=t,zt!=="menu"&&As(t);return}md(),ze.begin(typeof n=="string"?n:Z.roam&&zt!=="menu"?Z.id:"roam",F1())}function _R(n,t){if(n==="go"){Sn(t.k);let e=s=>F1().sort().indexOf(s)*Math.PI/2,i=e(Qi());if(lg(Math.sin(i)*14,Math.cos(i)*14,i),!Yt){vn=S_(xe,Z);for(let s of vn.all)vn.line(s,e(s.id))}He=t.it===Qi()?Yn.head:0,Tn(He?"YOU'RE IT!":"DRIVE AWAY!",2),As(He?"Count to five, then touch another car":`${ll(t.it)} is it`),K0([60,40,60])}else if(n==="it"){let e=t.id===Qi();t.joined?As(`A game of tag is on. ${e?"You are":`${ll(t.id)} is`} it`):t.by===Qi()?(Tn("GOT THEM!",1.4),hs(.8),tn("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>Ie(i,.15),s*90))):e?(Tn("YOU'RE IT!",2),ai=Math.max(ai,.35),Ie(180,.4,.1),K0([80,40,80])):(As(`${ll(t.id)} is it now`),Ie(520,.1,.05))}else if(n==="time")Tn("TIME'S UP",2),Ie(196,.5,.1);else if(n==="off")As("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===Qi()?"me":r;if(Yt)for(let r of t)r.won&&(Qr[e(r.id)]=(Qr[e(r.id)]||0)+1);let i=t.find(r=>r.id===Qi())?.won,s=t.filter(r=>r.won).map(r=>ll(r.id));if(i&&tn("tagWins"),zt==="menu"||!Z.roam)return;zt==="race"&&bh(),P("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",P("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+ll(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),P("#tagWins").textContent=gg(),xl(),Ze("tagDone"),i&&(Hi=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>Ie(r,.25),o*130))),vn?.stop(),vn=null}}function k1(n,t){if(Vd=0,!ze.map||vn&&zt!=="race")return;let e=vn?Math.min(.1,n):n,i=O1(t);if(ze.step(e,Qi(),i,!!vn),vn)for(let o of i)o.secs=ze.timeOf(o.id);if(vn?.step(e,i,ze.it,ze.ready,o=>ze.chase(o,i)),!ze.on)return;if(ze.it===Qi()){Vd=ze.ready?ze.chase(Qi(),i):0,zt==="race"&&He<=0&&(w.nitro=Math.min(1,w.nitro+e*.05));return}let s=i.find(o=>o.id===ze.it),r=s?Math.hypot(s.x-w.x,s.z-w.z):999;r<70&&zt==="race"&&(r1-=e)<=0&&(r1=Ct(r/60,.3,1),Ie(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])P(n).onclick=B1;P("#tagRoam").onclick=()=>ml();function $0(n,t){let e=Math.max(0,Le-Xd)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(zt==="race"||zt==="paused")&&He<=0&&!!r,n.visible&&(n.position.set(Fe(s[0],r[0],o),Fe(s[1],r[1],o),Fe(s[2],r[2],o)),n.rotation.y=s[3]+Ce(s[3],r[3])*o)}function vR(n,t,e,i){if(Z.roam)return Math.atan((Z.heightAt(n+e*1.4,t+i*1.4)-Z.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=Z.S[Math.max(0,w.i-1)],r=Z.S[Math.min(Z.n,w.i+1)];return s.lift>r.lift+1?uh:Math.atan((r.y-s.y)/(2*pn))*(s.t.x*e+s.t.z*i)}function MR(n,t){if(!Z.roam)for(let e of fh()){let i=Math.abs(e.i-w.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&zt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Jn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!gn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of x1)Math.random()<n*26&&je.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,Z.S[e.i].patch?Z.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function mh(n,t){let e=Math.hypot(w.vx,w.vz),i=zt==="race"||!!Mn,s=w.boost>0&&i,r=Math.sin(w.h),o=Math.cos(w.h),a=ni.userData;ni.position.set(w.x,w.y,w.z),ni.rotation.y=mg();let l=Jn?.5:1;a.body.rotation.z=Ct(Nn.roll,-.12,.12)*l,a.body.rotation.x=Ct(Nn.pitch+(w.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(Nn.y,-.22,.1)*l;for(let z of Z.hazards)z.fly&&z.hit&&zt!=="paused"&&(z.mesh.position.x+=z.fly.x*n,z.mesh.position.y+=z.fly.y*n,z.mesh.position.z+=z.fly.z*n,z.fly.y-=24*n,z.mesh.rotation.x+=9*n,z.mesh.position.y<-60&&(z.fly=null));let c=ln.brake&&zt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,ul=Fe(ul,w.air?0:Math.atan(Z.S[w.i].bank),Math.min(1,n*10)),ni.rotation.z=ul,uh=Fe(uh,w.air?Math.atan(w.vy/Math.max(20,e))*.6:vR(w.x,w.z,r,o),Math.min(1,n*14)),ni.rotation.x=-uh;for(let z of a.flames)z.visible=s,s&&z.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Jn?1:.75+Math.random()*.6);let{particles:h,shake:d}=gn.settings,p=!!Z.biome.storm,u=!Z.roam&&!!Z.S[w.i].tunnel;for(let z of a.wheels)z.spin.rotation.x+=e*n/.52,z.front&&(z.hub.rotation.y=Ct(w.steer*.42-(w.drifting?w.lead*.9:0),-.5,.5));if(i&&!w.air&&He<=0){let z=!w.drifting&&Math.abs(w.steer)>.8&&e>32;if(x1.forEach((W,R)=>{let F=w.x-r*1.32+o*W,D=w.z-o*1.32-r*W,G=w.y+Math.sin(ul)*W;w.drifting&&je.mark(R,F,G,D),h&&(w.drifting?(Math.random()<n*40&&je.puff(F,G+.35,D,w.charge>2.4?16743092:w.charge>1.7?16755797:w.charge>=rn.longDrift?8837375:16053752,-w.vx*.1,1.4,-w.vz*.1,.7,2.5,.7,.42),w.charge>=rn.longDrift&&Math.random()<n*14&&je.spark(F,G+.1,D,w.vx*.55,w.vz*.55)):p&&e>16&&!Z.S[w.i].tunnel?Math.random()<n*e*.5&&je.puff(F,G+.25,D,Z.biome.dust,w.vx*.35,1.6,w.vz*.35,.5,3,.4,.3):Z.S[w.i].patch&&e>10?Math.random()<n*25&&je.puff(F,G+.3,D,Z.biome.dust,-w.vx*.08,1,-w.vz*.08):z&&Math.random()<n*40&&je.puff(F,G+.25,D,14672874,w.vx*.6,.7,w.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(ln.gas||Rs)&&!ln.brake)for(let W of[-.55,.55])Math.random()<n*10&&je.puff(w.x-r*2.45+o*W,w.y+.47,w.z-o*2.45-r*W,11449792,w.vx*.86,.4,w.vz*.86,.24,1.2,.2,.3)}if((!w.drifting||w.air||!i)&&je.lift(),je.streak(n,e,Jn||zt!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,w.draft>.1?.8:0)),Hi>0&&!Jn&&h){Hi-=n;for(let z=0;z<3;z++)je.puff(w.x+r*12+(Math.random()-.5)*14,w.y+6+Math.random()*3,w.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}je.update(n),je.drift(n,Pe.position,!u&&!Jn&&(h||!!Z.biome.storm),!h);let f=zt==="race"||Mn==="watch"&&!Ye.paused;if(Iv(f||zt==="menu"?Z.biome.storm:"",u),p&&h&&i&&He<=0){for(let z of fh())if(Math.abs(z.i-w.i)<45&&Math.random()<n*14){let W=Z.S[z.i].t;je.puff(z.x-W.x*1.6,z.car.position.y+.4,z.z-W.z*1.6,Z.biome.dust,W.x*14,1.8,W.z*14,.55,3.4,.5,.3)}}if(zt!=="paused"&&MR(n,i&&He<=0),$0(p1,oe?null:ji?.path),Ii&&$0(Ii.car,Ii.path),oe)for(let[z,W]of Er)zt!=="podium"&&$0(W,oe.runs.find(R=>R.seat===z)?.path);let y=Pe.aspect<1?1.3:1,g=Go==="Far"?1.6:1,x=(8.4+(s&&!Jn?1.2:0))*y*g,_=w.drifting?w.h+Ce(w.h,Math.atan2(w.vx,w.vz))*.5:w.h;if(Jn||zt!=="race")Mr=_,lh=0;else for(let z=n;z>0;z-=.01){let W=Math.min(.01,z);lh+=(Ce(Mr,_)*200-lh*24)*W,Mr+=lh*W}let S=new X(w.x-Math.sin(Mr)*x,w.y+3.35*y*g,w.z-Math.cos(Mr)*x);zd.lerp(S,1-Math.exp(-11*n)),Pe.position.copy(zd);let v=w.vx*o-w.vz*r,E=!Jn&&zt==="race";for(let z=n;z>0;z-=.01){let W=Math.min(.01,z);Nd+=(((E?Ct(-v*.09,-1.7,1.7):0)-ah)*55-Nd*11)*W,ah+=Nd*W,oh+=((w.y+(E?Nn.y*2.2:0)-ol)*110-oh*15)*W,ol+=oh*W}E||(ol=w.y,oh=0),Pe.position.x+=Math.cos(Mr)*ah,Pe.position.z-=Math.sin(Mr)*ah,Pe.position.y=ol+3.35*y*g,Hd&&d&&ai>e1+.04&&qv(ai*1.5,90+ai*350),e1=ai=Math.max(0,ai-n*1.6);let M=d?ai+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(Pe.position.x+=(Math.random()-.5)*M,Pe.position.y+=(Math.random()-.5)*M,Pe.lookAt(w.x+r*6,Fe(w.y,ol,.5)+1.5,w.z+o*6),Go==="Bonnet"&&zt!=="menu"){let z=Math.sin(_),W=Math.cos(_);Pe.position.set(w.x+z*.8,w.y+1.62,w.z+W*.8),Pe.position.x+=(Math.random()-.5)*M*.4,Pe.position.y+=(Math.random()-.5)*M*.4,Pe.lookAt(w.x+z*14,w.y+1.1,w.z+W*14)}if(zt==="podium")xh.film(Pe,n);else if(_g){cl+=Jn?0:n*.35;let z=Pe.aspect<1?9.5:7.4;Pe.position.set(w.x+Math.sin(w.h+cl)*z,w.y+2.3,w.z+Math.cos(w.h+cl)*z),Pe.lookAt(w.x,w.y+.75,w.z)}else if(zt==="menu"){cl+=Jn?0:n*.13;let z=w.h+Math.sin(cl)*.55-.35,W=Pe.aspect<1?17:13;Pe.position.set(w.x+r*3+Math.sin(z)*W,w.y+2.6,w.z+o*3+Math.cos(z)*W),Pe.lookAt(w.x+r*3,w.y+1.1,w.z+o*3)}V1(Mn!=="watch"&&["podium","menu","done"].includes(zt)),G0=Fe(G0,Jn||zt!=="race"?0:Ct(Nn.roll,-.1,.1)*.45,Math.min(1,n*6)),Pe.rotateZ(-G0);let m=Jn?64:62+Ct(e/rn.top,0,1.2)**1.5*17+(s?7+w.punch*9:0);Pe.fov=Fe(Pe.fov,m,Math.min(1,n*(s&&w.punch>.5?10:5))),Pe.updateProjectionMatrix(),Mn&&Ye.film(w,n),mR(n,performance.now()),Z.sky.position.set(Pe.position.x,0,Pe.position.z),Z.roam?Z.frame(w,zt==="paused"?0:n,!!Yt||!!vn,gn.settings.level==="low",()=>{Ie(392,.35,.05),Ie(494,.35,.05)}):Z.lights?.frame(w);for(let z of xe)z.car.visible&&i0(z.car,Pe);for(let z of Sr.values())z.visible&&i0(z,Pe);for(let z of Z.slices)z.visible=z.userData.z-w.z>-350&&z.userData.z-w.z<750;Is.position.set(w.x-38,w.y+44,w.z-28),Is.target.position.set(w.x,w.y,w.z),P("#time").textContent=ue?Math.max(0,ue.left).toFixed(1):Zn(Le),P("#clockChip").classList.toggle("hurry",!!ue&&ue.left<6);let b=ze.on?yR():Z.roam?Z.events.line||Z.traffic.line:"";P("#event").classList.toggle("hot",ze.on&&ze.it===Qi()),P("#event").textContent!==b&&(P("#event").textContent=b),Q0>0&&(Q0-=n)<=0&&(P("#split").textContent="");let L=P("#lights"),A=zt==="race"&&!Z.roam&&!(ue?.stage>1)&&Le<.8?He>0?String(3-Math.ceil(He)+1):"go":"";L.dataset.n!==A&&(L.dataset.n=A),L.classList.toggle("now",He>0&&He<.7);let N=Math.round(e*3.6);P("#speed").textContent=Math.round($m(e*3.6)),P("#gear").textContent=QA.draw(N,s,n),P("#place").textContent=Z.roam?Z.count():ue?`Stage ${ue.stage}`:fl(v1()),(Qv-=n)<=0&&(Qv=.2,P("#gap").textContent=zt==="race"&&He<=0&&!Z.roam?sR():""),P("#progress").style.width=Ct((w.i-Z.start)/(Z.finish-Z.start),0,1)*100+"%";let B=w.nitro>=J0-.001&&zt==="race"&&He<=0;P("#charge").style.width=w.nitro*100+"%",P("#meter").classList.toggle("ready",B),P("#tNitro").classList.toggle("ready",B);let k=B?Mi?"NITRO READY":Hd?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${ei("nitro")[0].toUpperCase()}`:"NITRO";P("#meterName").textContent!==k&&(P("#meterName").textContent=k),P("#rush").classList.toggle("on",s&&!Jn);let V=0,J=Ct(Math.round(e*1.8/pn),25,70);for(let z=w.i+8;z<Math.min(Z.n,w.i+J);z++)if(Math.abs(Z.S[z].curve)>.016){V=Math.sign(Z.S[z].curve);break}(zt!=="race"||He>0)&&(V=0),V!==t1&&(t1=V,P("#turn").textContent=V?V>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",V&&Ie(V>0?700:760,.07,.045)),zt==="race"&&!Cs?to.update({counting:He>0,bend:V,speed:e,drifting:w.drifting,ready:w.charge>=rn.longDrift,nitro:B}):to.hide(),d1.draw(w,Yt?$o().map(z=>({x:z.p[0],z:z.p[2],hot:ze.it===z.id,paint:parseInt(ch[z.paint].slice(1),16)})):oe?[...Er].filter(([,z])=>z.visible).map(([z,W])=>({x:W.position.x,z:W.position.z,paint:parseInt(ch[z].slice(1),16)})):vn?vn.all.map(z=>({x:z.x,z:z.z,paint:z.rival.paint,hot:ze.it===z.id})):Z.roam?Z.traffic.dots:xe,Un[oe&&nl(oe)||Ys]);let nt=w.drifting&&!w.air?Ct(.35+Math.abs(Ce(w.h,Math.atan2(w.vx,w.vz)))*1.2,0,1):0;xd(f,e,nt,s,zt==="race"&&w.scrape>0),bR(f&&He<=0,n,r,o),z1()}var sh=0;function bR(n,t,e,i){let s=99,r=null,o=Yt?[...Sr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(w.vx,w.vz)})):vn?vn.all:Z.roam?Z.traffic.heard:xe.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-w.x,c.z-w.z);h<s&&(s=h,r=c)}if(!r||!n){gd(!1),sh=0;return}let a=r.x-w.x,l=r.z-w.z;gd(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,sh&&t>0&&Math.abs(sh-s)<6?(sh-s)/t:0),sh=s}var rh=0;function z1(){let n=Z.roam?.3:Ct((w.i-Z.start)/(Z.finish-Z.start),0,1),t=zt==="podium"?.9:zt==="paused"?rh:zt!=="race"?0:He>0?.2:w.boost>0||w.charge>1?1:n>.8?.9:.4+n*.4;rh+=(t-rh)*(t>rh?.05:.01),Dv(Z.roam?Z.placeAt(w):Z.biomeName,Z.id,rh,zt==="paused")}function Ze(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&P(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==_g&&TR(n==="garage"),n==="title"&&Z&&SR()}function SR(){let n=ft.get(Xo(Z.id)),t=ts?.id===Z.id,e=n&&xe.find(r=>n.time<=r.finishTime)?.medal,i=ke[Z.biomeName];P("#trackName").textContent=`${i.emoji} ${Z.id===oi()?"Today: ":""}${Z.name}, ${i.label}${Jd(Z)}`,P("#bestLine").textContent=n?`Your best on this track: ${Zn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",P("#titleMedals").replaceChildren(...xe.map(r=>D1(r,n&&n.time<=r.finishTime,`${r.medal}
${Zn(r.finishTime)}`)));let s=f0();P("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",P("#challenge").hidden=!t,t&&(P("#challenge").textContent=`You've been challenged: beat ${Zn(ts.time)} on this track.${ts.ghost?" Their ghost will race you.":""}`),P("#daily").textContent=t?"Race the challenge":"Race today's track",P("#lessonOpen").hidden=t||Ue("races")>0||!!ft.get("lesson"),P("#toToday").hidden=!t||Z.id===oi()}function no(){yg(),xl(),_r(),zt="menu",Re=null,ue=null,fg(),_1(!1),xh.hide(),Yd(ts?.id||oi()),eo(Z.start-3),Le=0,je.clear(),Qf(xe,Z,0),_h(),Hi=0,Ze("title")}var bh=()=>{if(zt==="race"){_r(),zt="paused";for(let n in ln)ln[n]=!1;P("#tagGo").hidden=!Z.roam||ze.on&&!!Yt,P("#tagGo").textContent=ze.on?"New game of tag":"Play tag",P("#restart").hidden=ze.on,P("#events").classList.toggle("off",ze.on),Ze("pause")}},ml=()=>{zt==="paused"&&(zt="race",Ze(null))};document.title=`${Zi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Zi.gameName);var H1=()=>P("#paints").replaceChildren(...Object.entries(Un).map(([n,t])=>{let e=document.createElement("button"),i=qd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Ys),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Tr(t),P("#paintNote").textContent=i?"":`Win the ${Z0(n).name} to unlock ${n} paint.`,!!i){Ys=n,ft.set("paint",n),Yt?.change({paint:n});for(let s of P("#paints").children)s.ariaPressed=String(s===e)}},e}));H1();var wR=()=>{let n=m1();P("#patterns").replaceChildren(...Object.entries(Zr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===hl),i.onclick=()=>{if(Tr(void 0,t),P("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){hl=t,ft.set("pattern",t),Yt?.change({pattern:hl}),P("#seconds").hidden=t==="Plain";for(let r of P("#patterns").children)r.ariaPressed=String(r===i)}},i})),P("#seconds").hidden=hl==="Plain",P("#seconds").replaceChildren(...Object.entries(Un).filter(([t])=>qd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===hh),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{hh=t,ft.set("second",t),Tr(),Yt?.change({second:hh});for(let s of P("#seconds").children)s.ariaPressed=String(s===i)},i}))},Vo=Po[ft.get("rims")]&&Oo()>=Po[ft.get("rims")][1]?ft.get("rims"):"Chrome",ep=n=>{(n!=="Chrome"||ni.userData.rimSkin)&&n0(ni,Po[n][0])},ER=()=>P("#rims").replaceChildren(...Object.entries(Po).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Oo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Vo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(ep(n),P("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Oo()}. Daily goals and the Cup of the Week earn them.`,!!s){Vo=n,ft.set("rims",n),Yt?.change({rims:Vo});for(let r of P("#rims").children)r.ariaPressed=String(r===i)}},i}));ep(Vo);function G1(){P("#cars").replaceChildren(...Object.entries(ws).map(([n,t])=>{let e=document.createElement("button"),i=o0(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Pi),e.onclick=()=>{if(!i){vg(n),o1(n),P("#carNote").textContent=B_(n);return}AR(n),G1(),P("#cars [aria-pressed=true]").focus()},e})),o1(Pi)}function o1(n){let t=ws[n];P("#carNote").textContent=t.about,P("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var _g=!1,cl=0;function TR(n){_g=n,cl=.6;for(let t of xe)t.car.visible=!n&&!Z?.roam&&!Yt&&!oe;n?(G1(),ER(),wR(),P("#paintNote").textContent=P("#rimNote").textContent=P("#patternNote").textContent=""):(vg(Pi),Tr(),ep(Vo))}function V1(n){if(!n){Pe.view?.enabled&&Pe.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=P(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return V1(!1);t>e?Pe.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Pe.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function AR(n){vg(n),n!==Pi&&(Pi=n,ft.set("car",n),Yt?.change({car:n}))}var a1=Pi;function vg(n){if(n===a1)return;a1=n;let t=ni;ni=Xs(Un[Ys],!1,n),ni.position.copy(t.position),ni.rotation.copy(t.rotation),Tr(),ep(Vo),bn.remove(t),bn.add(ni),Wo&&tp(ni,Wo),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Fd=["Chase","Far","Bonnet"],Go=Fd.includes(ft.get("view"))?ft.get("view"):"Chase",W1=()=>{P("#view").textContent=`Camera: ${Go}`};function $1(){Go=Fd[(Fd.indexOf(Go)+1)%Fd.length],ft.set("view",Go),W1(),zt==="race"&&Tn(`${Go} camera`,.8)}P("#view").onclick=$1;W1();P("#daily").onclick=()=>Sn(ts?.id||oi());var X1=()=>{P("#byDay").ariaPressed=String(!Od),P("#byNight").ariaPressed=String(Od)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])P(n).onclick=()=>{Od=t,ft.set("night",t),X1()};X1();var q1=!1,RR=[P("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])P(n).onclick=()=>{q1=t,P("#toExplore").ariaPressed=String(!t),P("#toTag").ariaPressed=String(t),P("#mapNote").textContent=RR[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"]])P(n).onclick=()=>q1?B1(t):Sn(t);P("#tourOpen").onclick=()=>{Mg(),Ze("tour")};P("#podDone").onclick=()=>{no(),C1(),Ze("cups")};P("#garageOpen").onclick=()=>Ze("garage");P("#cupsOpen").onclick=()=>{C1(),Ze("cups")};P("#cupLevel").append(...Object.keys(Hc).map(n=>new Option(n,n)));P("#cupLevel").onchange=n=>ft.set("cupLevel",n.target.value);P("#recordsOpen").onclick=()=>{Y1(),Ze("records")};function Y1(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};P("#starCount").textContent=`You have ${Oo()} star${Oo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,P("#goalList").replaceChildren(...fd().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;P("#totals").replaceChildren(...[["Races",Ue("races")],["First places",Ue("wins")],["Distance",cs(Ue("km"),Ue("km")<10?1:0)],["Time driving",e(Ue("secs"))],["Top speed",fr(Ue("top"))],["Longest drift",`${Ue("longDrift").toFixed(1)} s`],["Longest jump",`${Ue("longAir").toFixed(1)} s`],["Near misses",Ue("near")],["Rivals passed",Ue("passed")],["Things knocked over",Ue("smash")],["Strikes",Ue("strike")],["Longest marathon",cs(Ue("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Wc();P("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,P("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=ft.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Lo(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];P("#bestNone").hidden=!!o.length,P("#bestRuns").replaceChildren(...o.map(a=>{let l=ft.get(Xo(a)),c=ls(a),h=n("li",""),d=`${c.name}${Jd({mirror:c.mirror,biome:To(c)})}`;h.append(n("span",`${ke[c.place].emoji} ${d}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Za[r0(r[a])]+" ":""}${Zn(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${d}`,p.onclick=()=>Sn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${d}`,u.onclick=()=>{Yd(a),eo(Z.start),hg("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Wd=!1,dl="",l1=()=>(Wd?"m":"")+dl;P("#tourMirror").onclick=()=>{Wd=!Wd,Mg()};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])P(n).onclick=()=>{dl=dl===t?"":t,Mg()};function Mg(){let n=Lo(),t=Object.fromEntries(Xn.map((e,i)=>`tour-${i+1}${l1()}`).filter(e=>n[e]).map(e=>[e,n[e]]));P("#tourMirror").ariaPressed=String(Wd),P("#tourNight").ariaPressed=String(dl==="n"),P("#tourStorm").ariaPressed=String(dl==="s"),P("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${Xn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,P("#tourList").replaceChildren(...Xn.map(([e,i],s)=>{let r=`tour-${s+1}${l1()}`,o=document.createElement("button"),a=ft.get(Xo(r)),l=r0(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),d=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",CR(c,r),h.textContent=`${To({place:i,storm:dl==="s"}).emoji} ${e}`,d.textContent=a?`${l?Za[l]+" ":""}${Zn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",d),o.ariaLabel=`${h.textContent} ${d.textContent}, ${ke[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{Yt?.go(r),Sn(r)},o}))}function CR(n,t){let e=o_(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,d]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,d-h),u=y=>o/2-(y.x-(l+c)/2)*p,f=y=>o/2-(y.z-(h+d)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),f(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),f(e[x]),(u(e[x])+u(e[x+1]))/2,(f(e[x])+f(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,f(e.at(-1))-5,10,10)}var np=Bv({race:n=>{Yt?.go(n),Sn(n)},best:n=>{let t=ft.get(Xo(n));return t?Zn(t.time):""}});P("#buildOpen").onclick=()=>{np.refresh(),Ze("build")};P("#rebuild").onclick=()=>{let{id:n}=Z;no(),np.edit(n),Ze("build")};P("#mpOpen").onclick=()=>{let n=P("#mpTrack").value;np.offer(P("#mpTrack")),P("#mpTrack").value=n,P("#mpTrack").selectedIndex<0&&(P("#mpTrack").value=""),Ze("mp"),qs(""),qs()};P("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));P("#ageGo").onclick=()=>{let n=+P("#ageMonth").value,t=+P("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){P("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);ft.set("mpAge",i>=13),P("#ageYear").value="",P("#ageMonth").value="",P("#mpNote").textContent="",qs(),P("#mp h2").focus()};P("#mpCreate").onclick=()=>U1(v_());var Z1=()=>{let n=Km(P("#mpCode").value);n?U1(n):P("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};P("#mpJoin").onclick=Z1;P("#mpCode").onkeydown=n=>{n.key==="Enter"&&Z1()};P("#mpLeave").onclick=xg;P("#mpFollow").onclick=()=>{let n=Yt&&[...Yt.peers.values()].find(t=>t.k);n&&Sn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...jm.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Yt){Yt.say(e),As(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));P("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Yt.code}`:Yt.code;try{await navigator.clipboard.writeText(t),P("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{P("#mpNote").textContent=t}};P("#mpTrack").append(new Option("Today's track",""),...Xn.map(([n,t],e)=>new Option(`${ke[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>P("#mpTrack").value.startsWith("made-")?P("#mpTrack").value:P("#mpTrack").value?P("#mpTrack").value+(P("#mpMirror").checked?"m":"")+P("#mpSky").value:oi()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])P(n).onclick=()=>{let e=t();Yt?.go(e),Sn(e)};addEventListener("pagehide",()=>{_r(),Yt?.leave()});P("#toToday").onclick=()=>{ts=null,no()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Sn("lesson");P("#taughtRace").onclick=()=>Sn(oi());P("#random").onclick=()=>Sn("practice-"+Math.random().toString(36).slice(2,8));var bg=()=>ue?Qd():oe?pg():Re?Xa(Re)?uR():Sn(nd(Re)):(Yt?.go(Z.id),Sn(Z.id));P("#again").onclick=bg;P("#marathonGo").onclick=P("#overAgain").onclick=()=>Qd();P("#overShare").onclick=n=>Sg(n.currentTarget,vh);P("#turnGo").onclick=()=>pg();P("#partyGo").onclick=()=>I1(+P("#partySize").value,+P("#partyRaces").value);P("#restart").onclick=()=>oe?L1(null):ue?Qd():Sn(Z.id);P("#resume").onclick=ml;async function Sg(n,t){if(Mi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{P("#resNote").textContent=t}}P("#watch").onclick=()=>{Ye.paused=!1,hg("watch")};P("#events").onclick=()=>{IR(),Ze("eventList")};P("#eventsBack").onclick=()=>Ze("pause");function IR(){P("#eventRows").replaceChildren(...Z.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{lg(n.x,n.z,n.h),ml(),Tn(n.name,1.6)},t.append(e,i,r),t}))}P("#photo").onclick=()=>{Ye.shot="Free",Ye.free.yaw=w.h+2.6,hg("photo")};P("#filmBack").onclick=ug;P("#filmPlay").onclick=()=>{Ye.paused=!Ye.paused,Mh()};P("#filmSpeed").onclick=()=>{Ye.speed={1:.5,.5:.25,.25:1}[Ye.speed],Mh()};P("#filmShot").onclick=()=>{Ye.shot=sd[(sd.indexOf(Ye.shot)+1)%sd.length],Mh()};P("#filmAt").oninput=n=>{Ye.seek(+n.target.value),je.clear(),_h()};P("#filmSnap").onclick=async()=>{gn.render();let n=[Zi.gameName,Z.name+(Z.mirror?" (mirrored)":""),Mn==="watch"&&Zn(T1)].filter(Boolean).join(", ");P("#filmNote").textContent=await ev(Rr.domElement,n,`boot-sprint-${Z.id}.png`,Mi)};{let n=new Map,t=P("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Ud(-r*.008,o*.006):n.size===2&&Ud(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Ud(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}P("#share").onclick=n=>Sg(n.currentTarget,vh);P("#shareGhost").onclick=n=>Sg(n.currentTarget,Gd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?no():Ze(n.dataset.go));P("#mute").textContent=Ri.muted?"Sound off":"Sound on";P("#mute").onclick=n=>{pd({muted:!Ri.muted}),n.currentTarget.textContent=Ri.muted?"Sound off":"Sound on",n.currentTarget.blur()};var c1=document.querySelectorAll("input.vol");for(let n of c1)n.value=Math.round(Ri.volume*100),n.oninput=()=>{pd({volume:n.value/100});for(let t of c1)t.value=n.value},n.onchange=()=>Ie(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Bo.volume*100),n.oninput=()=>{L0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,md,{capture:!0});P("#auto").checked=Rs;P("#matched").checked=Bd;P("#miles").checked=h_();P("#steerHelp").checked=kd;P("#brakeDrift").checked=wr;P("#auto").onchange=n=>{wg(n.target.checked),ft.set("auto",Rs)};var J1=()=>{P("#unit").textContent=Wm()};P("#miles").onchange=n=>{u_(n.target.checked),J1()};J1();P("#matched").onchange=n=>{Bd=n.target.checked,ft.set("matched",Bd)};P("#steerHelp").onchange=n=>{kd=n.target.checked,ft.set("help",kd)};P("#brakeDrift").onchange=n=>{wr=n.target.checked,ft.set("brakeDrift",wr),to.words(Mi,Rs,wr)};function wg(n){Rs=n,P("#auto").checked=n,document.body.classList.toggle("auto",n),to.words(Mi,Rs,wr)}wg(Rs);P("#pauseBtn").onclick=n=>{n.currentTarget.blur(),bh()};function ip(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===gn.match);for(let n of zo)P("#gfx-"+n).checked=gn.settings[n];P("#gfxAuto").hidden=!gn.chosen,P("#gfxNote").textContent=gn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${gn.settings.level[0].toUpperCase()+gn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var K1=()=>{ip(),Ze("gfx")},$d=()=>Ze(zt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=K1;P("#gfxBack").onclick=$d;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{gn.pick(n.dataset.preset),ip()};for(let n of zo)P("#gfx-"+n).onchange=t=>{gn.toggle(n,t.target.checked),ip()};P("#gfxAuto").onclick=()=>{gn.automatic(),ip(),P("#gfxBack").focus()};var Yo=null;function Zo(n=""){P("#keyRows").replaceChildren(...Object.entries(qa).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=ei(t).join(" or "),o.textContent=Yo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{Yo=t,Zo(`Press the new key for "${e}". Esc cancels.`),P(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),P("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=ei(t.dataset.key).join(" or ");to.words(Mi,Rs,wr)}function PR(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=Yo,e=qa[t][0];Yo=null,n.code==="Escape"?Zo("Nothing changed."):Zo(sv(t,n.code)?`"${e}" is now ${ei(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),P(`#keyRows [data-action=${t}]`).focus()}P("#keysOpen").onclick=()=>{Zo(),Ze("keys")};P("#keysReset").onclick=()=>{Yo=null,rv(),Zo("The keys are back to how they started.")};P("#keysBack").onclick=P("#savesBack").onclick=()=>{Yo=null,K1()};Zo();av().then(()=>Zo());var rg=!1;P("#savesOpen").onclick=()=>{rg=!1,P("#wipe").textContent="Delete everything saved",P("#saveNote").textContent="",P("#saveText").value="",Ze("saves")};P("#saveCopy").onclick=async()=>{_r();let n=await uv();P("#saveText").value=n;try{await navigator.clipboard.writeText(n),P("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{P("#saveText").select(),P("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};P("#saveLoad").onclick=async()=>{let n=await fv(P("#saveText").value);if(n<0)return void(P("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");P("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,g0(),setTimeout(()=>location.reload(),1400)};P("#wipe").onclick=()=>{if(!rg){rg=!0,P("#wipe").textContent="Press again to delete it all",P("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}g0(),ft.drop(()=>!0),location.reload()};var j1=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(P("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?ug():e&&n.target!==P("#filmAt")?(n.preventDefault(),Ud(...e)):n.code==="Space"&&Mn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),P("#filmPlay").click());return}if(Yo)return void PR(n);if(n.code==="Escape")return P("#gfx").classList.contains("on")?$d():void(zt==="paused"?ml():bh());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(zt==="done")return bg();if(zt==="menu"&&P("#title").classList.contains("on"))return Sn(ts?.id||oi());if(P("#turns").classList.contains("on"))return pg()}if(zt!=="race"&&zt!=="done")return;let t=rd(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!oe&&!(Re&&zt==="done"))return ue?Qd():Sn(Z.id);if(zt==="race"){if(t==="camera")return $1();if(t==="reset"&&He<=0)return Zd();if(t==="nitro"){n.preventDefault(),n.repeat||yh();return}j1.includes(t)&&(ln[t]=!0,n.preventDefault(),Mi&&Q1(!1),!n.repeat&&(t==="drift"||t==="brake"&&wr)&&(w.tap=.2))}}});addEventListener("keyup",n=>{let t=rd(n.code);j1.includes(t)&&(ln[t]=!1)});addEventListener("blur",bh);addEventListener("contextmenu",n=>{zt==="race"&&n.preventDefault()});function Q1(n){n===Mi&&document.body.classList.contains("touch")===n||(Mi=n,document.body.classList.toggle("touch",n),wg(ft.get("auto")??n))}Mi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Q1(!0)},{capture:!0});var LR=Xv(ln,n=>{if(P("#film").classList.contains("on")){(n==="ok"||n==="pause")&&ug();return}n==="pause"?P("#gfx").classList.contains("on")?$d():zt==="paused"?ml():bh():n==="reset"&&zt==="race"&&He<=0?Zd():n==="nitro"&&yh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return B0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():zt==="done"?bg():t.id==="title"?Sn(ts?.id||oi()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?ml():t.id==="gfx"?$d():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),ln[n.dataset.k]=e,e&&w&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&wr)&&(w.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Jo=P("#steer"),og=Jo.querySelectorAll("b"),gh=null,tM=n=>{let t=Jo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);ln.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),og[0].classList.toggle("on",ln.axis>0),og[1].classList.toggle("on",ln.axis<0)},DR=n=>{if(n.pointerId===gh){gh=null,ln.axis=0;for(let t of og)t.classList.remove("on")}};Jo.addEventListener("pointerdown",n=>{n.preventDefault(),gh=n.pointerId,Jo.setPointerCapture?.(gh),tM(n)});Jo.addEventListener("pointermove",n=>{n.pointerId===gh&&tM(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Jo.addEventListener(n,DR);Jo.addEventListener("contextmenu",n=>n.preventDefault());P("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),yh()});P("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());P("#tNitro").onclick=n=>{n.detail===0&&yh()};P("#tReset").onclick=()=>{zt==="race"&&He<=0&&Zd()};var Ld=0,Dd=0;function NR(n){zt==="race"&&(++Ld<=0||(Dd+=Math.min(1,n),!(Ld<120&&Dd<3)&&(Ld=gn.report(Ld/Dd)?-30:0,Dd=0)))}var pl=!!ft.get("fps"),X0=0,q0=performance.now();P("#fps").hidden=!pl;P("#gfx-fps").checked=pl;P("#gfx-fps").onchange=n=>{pl=n.target.checked,ft.set("fps",pl),P("#fps").hidden=!pl};function UR(n){X0++,!(n-q0<500)&&(pl&&(P("#fps").textContent=`${Math.round(X0*1e3/(n-q0))} fps`),X0=0,q0=n)}var gl=1/120,h1=performance.now(),dh=0,Xd=0,u1=0,vr=null,br=xe.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function FR(){vr={P:w,x:w.x,y:w.y,z:w.z,h:w.h},xe.forEach((n,t)=>br[t].from.copy(br[t].to)),S1(gl),w1(gl),xe.forEach((n,t)=>{br[t].to.copy(n.car.position),br[t].from.distanceToSquared(br[t].to)>16&&br[t].from.copy(br[t].to)})}function OR(n,t){if(zt!=="race"||vr?.P!==w||Math.hypot(w.x-vr.x,w.z-vr.z)>4)return Xd=0,mh(n,t);let e=dh/gl,{x:i,y:s,z:r,h:o}=w;Xd=gl-dh,w.x=Fe(vr.x,i,e),w.y=Fe(vr.y,s,e),w.z=Fe(vr.z,r,e),w.h=vr.h+Ce(vr.h,o)*e,Z.roam||xe.forEach((a,l)=>a.car.position.lerpVectors(br[l].from,br[l].to,e)),mh(n,t),Object.assign(w,{x:i,y:s,z:r,h:o})}function eM(n){let t=(n-h1)/1e3,e=Math.min(.1,t);for(h1=n,dh+=e,Hd=LR(),NR(t),UR(n),k1(t,n);dh>=gl;)zt==="race"&&FR(),dh-=gl;zt==="done"&&!Mn&&!Yt&&!Jn&&(jd-=e)<0&&A1("back"),Mn==="photo"?(mh(0,n),xd(!1,0)):Mn?(lR(e),mh(Ye.paused?0:e*Ye.speed,n)):zt!=="paused"?OR(e,n):(xd(!1,0),z1()),j0>0&&(j0-=e)<=0&&(P("#msg").textContent=""),tg>0&&(tg-=e)<=0&&(P("#toast").textContent=""),(zt!=="paused"||Mn||(u1-=e)<=0)&&(gn.render(),u1=1/6),requestAnimationFrame(eM)}Sv();y0();no();addEventListener("hashchange",()=>{(d0(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var f1=location.hash.startsWith("#room=")&&Km(location.hash);f1&&(P("#mpCode").value=f1,Ze("mp"),qs(Zi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(eM);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:ln,step:n=>{S1(n),w1(n)},start:Sn,rivals:xe,nitro:yh,get P(){return w},get track(){return Z},get state(){return zt},get clock(){return Le},gfx:gn,skip:()=>{He=0},respawn:Zd,get share(){return vh},get ghostLink(){return Gd},get guest(){return Ii},get rec(){return Ar},packGhost:Qm,unpackGhost:t0,makeBand:P0,get cup(){return Re},add:tn,most:Fo,goals:fd,badges:Wc,total:Ue,stars:Oo,reel:Ye,get film(){return Mn},get late(){return Xd},camera:Pe,renderer:Rr,scene:bn,draw:mh,moveFocus:B0,tag:{get it(){return ze.it},get on(){return ze.on},get left(){return ze.left},players:()=>O1(performance.now()),frame:n=>k1(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
