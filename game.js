(()=>{var dx=0,Hp=1,px=2;var _o=1,mx=2,Ia=3,Hr=0,zn=1,We=2,nr=0,Gr=1,Hn=2,Gp=3,Vp=4,gx=5;var yo=100,xx=101,_x=102,yx=103,vx=104,Mx=200,bx=201,Sx=202,wx=203,Wp=204,$p=205,Ex=206,Tx=207,Ax=208,Rx=209,Cx=210,Ix=211,Px=212,Lx=213,Dx=214,ru=0,ou=1,au=2,ma=3,lu=4,cu=5,hu=6,uu=7,cc=0,Nx=1,Ux=2,ks=0,hc=1,uc=2,fc=3,vo=4,dc=5,pc=6,mc=7;var Xp=300,ir=301,Vr=302,gc=303,xc=304,Pr=1e3,Ds=1001,fu=1002,vn=1003,ku=1004;var qp=1005;var Si=1006,Fx=1007;var Mo=1008;var Oi=1009,Yp=1010,Zp=1011,Pa=1012,zu=1013,gs=1014,Ti=1015,Gn=1016,Hu=1017,Gu=1018,bo=1020,Jp=35902,Kp=35899,jp=1021,Qp=1022,xs=1023,Us=1026,zs=1027,Vu=1028,Wu=1029,Wr=1030,$u=1031;var Xu=1033,_c=33776,yc=33777,vc=33778,Mc=33779,qu=35840,Yu=35841,Zu=35842,Ju=35843,Ku=36196,ju=37492,Qu=37496,tf=37488,ef=37489,bc=37490,nf=37491,sf=37808,rf=37809,of=37810,af=37811,lf=37812,cf=37813,hf=37814,uf=37815,ff=37816,df=37817,pf=37818,mf=37819,gf=37820,xf=37821,_f=36492,yf=36494,vf=36495,Mf=36283,bf=36284,Sc=36285,Sf=36286;var Pl=2300,du=2301,iu=2302,Rp=2303,Cp=2400,Ip=2401,Pp=2402;var Ox=3200;var La=0,Bx=1,sr="",Pn="srgb",Ll="srgb-linear",Dl="linear",Xe="srgb";var su=7680;var kx=519,zx=512,Hx=513,Gx=514,tm=515,Vx=516,Wx=517,em=518,nm=519,im=35044;var sm="300 es",ts=2e3,ga=2001;function Z1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var J1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(J1.Float16Array=Float16Array);function K1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Nl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $x(){let n=Nl("canvas");return n.style.display="block",n}var Sg={},xa=null;function Ul(...n){let t="THREE."+n.shift();xa?xa("log",t,...n):console.log(t,...n)}function Xx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=Xx(n);let t="THREE."+n.shift();if(xa)xa("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Xx(n);let t="THREE."+n.shift();if(xa)xa("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function es(...n){let t=n.join(" ");t in Sg||(Sg[t]=!0,ue(...n))}function qx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Yx={[ru]:ru,[au]:hu,[lu]:lu,[ma]:cu,[ou]:ou,[hu]:au,[uu]:uu,[cu]:ma},Fs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ui=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wg=1234567,Al=Math.PI/180,lo=180/Math.PI;function rr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ui[n&255]+ui[n>>8&255]+ui[n>>16&255]+ui[n>>24&255]+"-"+ui[t&255]+ui[t>>8&255]+"-"+ui[t>>16&15|64]+ui[t>>24&255]+"-"+ui[e&63|128]+ui[e>>8&255]+"-"+ui[e>>16&255]+ui[e>>24&255]+ui[i&255]+ui[i>>8&255]+ui[i>>16&255]+ui[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function rm(n,t){return(n%t+t)%t}function j1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Q1(n,t,e){return n!==t?(e-n)/(t-n):0}function Rl(n,t,e){return(1-e)*n+e*t}function tM(n,t,e,i){return Rl(n,t,1-Math.exp(-e*i))}function eM(n,t=1){return t-Math.abs(rm(n,t*2)-t)}function nM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function iM(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function sM(n,t){return n+Math.floor(Math.random()*(t-n+1))}function rM(n,t){return n+Math.random()*(t-n)}function oM(n){return n*(.5-Math.random())}function aM(n){n!==void 0&&(wg=n);let t=wg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function lM(n){return n*Al}function cM(n){return n*lo}function hM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function uM(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function wc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function fM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function om(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function am(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=wf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Da={DEG2RAD:Al,RAD2DEG:lo,generateUUID:rr,clamp:Ee,euclideanModulo:rm,mapLinear:j1,inverseLerp:Q1,lerp:Rl,damp:tM,pingpong:eM,smoothstep:nM,smootherstep:iM,randInt:sM,randFloat:rM,randFloatSpread:oM,seededRandom:aM,degToRad:lM,radToDeg:cM,isPowerOfTwo:hM,ceilPowerOfTwo:uM,floorPowerOfTwo:wc,setQuaternionFromProperEuler:fM,normalize:am,denormalize:om},Mt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==u||h!==p){let g=l*d+c*u+h*p+f*_;g<0&&(d=-d,u=-u,p=-p,_=-_,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),S=Math.sin(v);x=Math.sin(x*v)/S,a=Math.sin(a*v)/S,l=l*x+d*a,c=c*x+u*a,h=h*x+p*a,f=f*x+_*a}else{l=l*x+d*a,c=c*x+u*a,h=h*x+p*a,f=f*x+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ep.copy(this).projectOnVector(t),this.sub(ep)}reflect(t){return this.sub(ep.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ep=new $,Eg=new Di,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],_=s[0],g=s[3],x=s[6],v=s[1],S=s[4],y=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*g+a*S+l*M,r[6]=o*x+a*y+l*m,r[1]=c*_+h*v+f*E,r[4]=c*g+h*S+f*M,r[7]=c*x+h*y+f*m,r[2]=d*_+u*v+p*E,r[5]=d*g+u*S+p*M,r[8]=d*x+u*y+p*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return es("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(np.makeScale(t,e)),this}rotate(t){return es("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(np.makeRotation(-t)),this}translate(t,e){return es("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(np.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},np=new _e,Tg=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ag=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dM(){let n={enabled:!0,workingColorSpace:Ll,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xe&&(s.r=js(s.r),s.g=js(s.g),s.b=js(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(s.r=pa(s.r),s.g=pa(s.g),s.b=pa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===sr?Dl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ll]:{primaries:t,whitePoint:i,transfer:Dl,toXYZ:Tg,fromXYZ:Ag,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:Tg,fromXYZ:Ag,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var De=dM();function js(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function pa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Jo,pu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Jo===void 0&&(Jo=Nl("canvas")),Jo.width=t.width,Jo.height=t.height;let s=Jo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Jo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Nl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=js(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(js(e[i]/255)*255):e[i]=js(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pM=0,_a=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ip(s[o].image)):r.push(ip(s[o]))}else r=ip(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ip(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?pu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var mM=0,sp=new $,wi=class n extends Fs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ds,s=Ds,r=Si,o=Mo,a=xs,l=Oi,c=n.DEFAULT_ANISOTROPY,h=sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=rr(),this.name="",this.source=new _a(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Mt(0,0),this.repeat=new Mt(1,1),this.center=new Mt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sp).x}get height(){return this.source.getSize(sp).y}get depth(){return this.source.getSize(sp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case Ds:t.x=t.x<0?0:1;break;case fu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case Ds:t.y=t.y<0?0:1;break;case fu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wi.DEFAULT_IMAGE=null;wi.DEFAULT_MAPPING=Xp;wi.DEFAULT_ANISOTROPY=1;var an=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(u+1)/2,E=(x+1)/2,M=(h+d)/4,m=(f+_)/4,b=(p+g)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=m/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-p)*(g-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-p)/v,this.y=(f-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mu=class extends Fs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new wi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new _a(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Tn=class extends mu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Fl=class extends wi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var gu=class extends wi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ve=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,p,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,p,_,g)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,p,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=u,x[7]=p,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Ko.setFromMatrixColumn(t,0).length(),r=1/Ko.setFromMatrixColumn(t,1).length(),o=1/Ko.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gM,t,xM)}lookAt(t,e,i){let s=this.elements;return Gi.subVectors(t,e),Gi.lengthSq()===0&&(Gi.z=1),Gi.normalize(),Ar.crossVectors(i,Gi),Ar.lengthSq()===0&&(Math.abs(i.z)===1?Gi.x+=1e-4:Gi.z+=1e-4,Gi.normalize(),Ar.crossVectors(i,Gi)),Ar.normalize(),bh.crossVectors(Gi,Ar),s[0]=Ar.x,s[4]=bh.x,s[8]=Gi.x,s[1]=Ar.y,s[5]=bh.y,s[9]=Gi.y,s[2]=Ar.z,s[6]=bh.z,s[10]=Gi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],_=i[6],g=i[10],x=i[14],v=i[3],S=i[7],y=i[11],E=i[15],M=s[0],m=s[4],b=s[8],D=s[12],R=s[1],N=s[5],z=s[9],k=s[13],V=s[2],K=s[6],nt=s[10],A=s[14],C=s[3],B=s[7],H=s[11],F=s[15];return r[0]=o*M+a*R+l*V+c*C,r[4]=o*m+a*N+l*K+c*B,r[8]=o*b+a*z+l*nt+c*H,r[12]=o*D+a*k+l*A+c*F,r[1]=h*M+f*R+d*V+u*C,r[5]=h*m+f*N+d*K+u*B,r[9]=h*b+f*z+d*nt+u*H,r[13]=h*D+f*k+d*A+u*F,r[2]=p*M+_*R+g*V+x*C,r[6]=p*m+_*N+g*K+x*B,r[10]=p*b+_*z+g*nt+x*H,r[14]=p*D+_*k+g*A+x*F,r[3]=v*M+S*R+y*V+E*C,r[7]=v*m+S*N+y*K+E*B,r[11]=v*b+S*z+y*nt+E*H,r[15]=v*D+S*k+y*A+E*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],g=t[11],x=t[15],v=l*u-c*d,S=a*u-c*f,y=a*d-l*f,E=o*u-c*h,M=o*d-l*h,m=o*f-a*h;return e*(_*v-g*S+x*y)-i*(p*v-g*E+x*M)+s*(p*S-_*E+x*m)-r*(p*y-_*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],g=t[14],x=t[15],v=e*a-i*o,S=e*l-s*o,y=e*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,b=h*_-f*p,D=h*g-d*p,R=h*x-u*p,N=f*g-d*_,z=f*x-u*_,k=d*x-u*g,V=v*k-S*z+y*N+E*R-M*D+m*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/V;return t[0]=(a*k-l*z+c*N)*K,t[1]=(s*z-i*k-r*N)*K,t[2]=(_*m-g*M+x*E)*K,t[3]=(d*M-f*m-u*E)*K,t[4]=(l*R-o*k-c*D)*K,t[5]=(e*k-s*R+r*D)*K,t[6]=(g*y-p*m-x*S)*K,t[7]=(h*m-d*y+u*S)*K,t[8]=(o*z-a*R+c*b)*K,t[9]=(i*R-e*z-r*b)*K,t[10]=(p*M-_*y+x*v)*K,t[11]=(f*y-h*M-u*v)*K,t[12]=(a*D-o*N-l*b)*K,t[13]=(e*N-i*D+s*b)*K,t[14]=(_*S-p*E-g*v)*K,t[15]=(h*E-f*S+d*v)*K,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,_=o*h,g=o*f,x=a*f,v=l*c,S=l*h,y=l*f,E=i.x,M=i.y,m=i.z;return s[0]=(1-(_+x))*E,s[1]=(u+y)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(d+x))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(p+S)*m,s[9]=(g-v)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Ko.set(s[0],s[1],s[2]).length(),a=Ko.set(s[4],s[5],s[6]).length(),l=Ko.set(s[8],s[9],s[10]).length();r<0&&(o=-o),hs.copy(this);let c=1/o,h=1/a,f=1/l;return hs.elements[0]*=c,hs.elements[1]*=c,hs.elements[2]*=c,hs.elements[4]*=h,hs.elements[5]*=h,hs.elements[6]*=h,hs.elements[8]*=f,hs.elements[9]*=f,hs.elements[10]*=f,e.setFromRotationMatrix(hs),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ts,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===ts)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ga)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ts,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===ts)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ga)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ko=new $,hs=new Ve,gM=new $(0,0,0),xM=new $(1,1,1),Ar=new $,bh=new $,Gi=new $,Rg=new Ve,Cg=new Di,Wi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Rg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cg.setFromEuler(this),this.setFromQuaternion(Cg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Ol=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_M=0,Ig=new $,jo=new Di,qs=new Ve,Sh=new $,gl=new $,yM=new $,vM=new Di,Pg=new $(1,0,0),Lg=new $(0,1,0),Dg=new $(0,0,1),Ng={type:"added"},MM={type:"removed"},Qo={type:"childadded",child:null},rp={type:"childremoved",child:null},op=!0,ap=!0,Je=class n extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Wi,i=new Di,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new _e}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=op,this.matrixWorldAutoUpdate=ap,this.matrixWorldNeedsUpdate=!1,this.layers=new Ol,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.multiply(jo),this}rotateOnWorldAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.premultiply(jo),this}rotateX(t){return this.rotateOnAxis(Pg,t)}rotateY(t){return this.rotateOnAxis(Lg,t)}rotateZ(t){return this.rotateOnAxis(Dg,t)}translateOnAxis(t,e){return Ig.copy(t).applyQuaternion(this.quaternion),this.position.add(Ig.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pg,t)}translateY(t){return this.translateOnAxis(Lg,t)}translateZ(t){return this.translateOnAxis(Dg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Sh.copy(t):Sh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),gl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qs.lookAt(gl,Sh,this.up):qs.lookAt(Sh,gl,this.up),this.quaternion.setFromRotationMatrix(qs),s&&(qs.extractRotation(s.matrixWorld),jo.setFromRotationMatrix(qs),this.quaternion.premultiply(jo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ng),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(MM),rp.child=t,this.dispatchEvent(rp),rp.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qs.multiply(t.parent.matrixWorld)),t.applyMatrix4(qs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ng),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,t,yM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gl,vM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),op}static set DEFAULT_MATRIX_AUTO_UPDATE(t){es('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),op=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ap}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){es('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ap=t}};Je.DEFAULT_UP=new $(0,1,0);var Oe=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},bM={type:"move"},ya=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},io={h:0,s:0,l:0};function lp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var St=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=i,De.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=De.workingColorSpace){if(t=rm(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=lp(o,r,t+1/3),this.g=lp(o,r,t),this.b=lp(o,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pn){let i=Zx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=js(t.r),this.g=js(t.g),this.b=js(t.b),this}copyLinearToSRGB(t){return this.r=pa(t.r),this.g=pa(t.g),this.b=pa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pn){return De.workingToColorSpace(fi.copy(this),t),Math.round(Ee(fi.r*255,0,255))*65536+Math.round(Ee(fi.g*255,0,255))*256+Math.round(Ee(fi.b*255,0,255))}getHexString(t=Pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(fi.copy(this),e);let i=fi.r,s=fi.g,r=fi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(fi.copy(this),e),t.r=fi.r,t.g=fi.g,t.b=fi.b,t}getStyle(t=Pn){De.workingToColorSpace(fi.copy(this),t);let e=fi.r,i=fi.g,s=fi.b;return t!==Pn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(us),this.setHSL(us.h+t,us.s+e,us.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(us),t.getHSL(io),us.s===0&&(us.h=io.h),io.s===0&&(io.h=us.h);let i=Rl(us.h,io.h,e),s=Rl(us.s,io.s,e),r=Rl(us.l,io.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fi=new St;St.NAMES=Zx;var co=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new St(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ho=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},fs=new $,Ys=new $,cp=new $,Zs=new $,ta=new $,ea=new $,Ug=new $,hp=new $,up=new $,fp=new $,dp=new an,pp=new an,mp=new an,va=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fs.subVectors(t,e),s.cross(fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fs.subVectors(s,e),Ys.subVectors(i,e),cp.subVectors(t,e);let o=fs.dot(fs),a=fs.dot(Ys),l=fs.dot(cp),c=Ys.dot(Ys),h=Ys.dot(cp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Zs)===null?!1:Zs.x>=0&&Zs.y>=0&&Zs.x+Zs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Zs.x),l.addScaledVector(o,Zs.y),l.addScaledVector(a,Zs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return dp.setScalar(0),pp.setScalar(0),mp.setScalar(0),dp.fromBufferAttribute(t,e),pp.fromBufferAttribute(t,i),mp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(dp,r.x),o.addScaledVector(pp,r.y),o.addScaledVector(mp,r.z),o}static isFrontFacing(t,e,i,s){return fs.subVectors(i,e),Ys.subVectors(t,e),fs.cross(Ys).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fs.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),fs.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ta.subVectors(s,i),ea.subVectors(r,i),hp.subVectors(t,i);let l=ta.dot(hp),c=ea.dot(hp);if(l<=0&&c<=0)return e.copy(i);up.subVectors(t,s);let h=ta.dot(up),f=ea.dot(up);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ta,o);fp.subVectors(t,r);let u=ta.dot(fp),p=ea.dot(fp);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(ea,a);let g=h*p-u*f;if(g<=0&&f-h>=0&&u-p>=0)return Ug.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Ug,a);let x=1/(g+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector(ta,o).addScaledVector(ea,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Os=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ds.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ds.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ds.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ds):ds.fromBufferAttribute(r,o),ds.applyMatrix4(t.matrixWorld),this.expandByPoint(ds);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wh.copy(i.boundingBox)),wh.applyMatrix4(t.matrixWorld),this.union(wh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ds),ds.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(xl),Eh.subVectors(this.max,xl),na.subVectors(t.a,xl),ia.subVectors(t.b,xl),sa.subVectors(t.c,xl),!gp(SM,na,ia,sa,Eh)))return!1;Rr.subVectors(ia,na),Cr.subVectors(sa,ia),so.subVectors(na,sa);let e=[0,-Rr.z,Rr.y,0,-Cr.z,Cr.y,0,-so.z,so.y,Rr.z,0,-Rr.x,Cr.z,0,-Cr.x,so.z,0,-so.x,-Rr.y,Rr.x,0,-Cr.y,Cr.x,0,-so.y,so.x,0];return gp(e,na,ia,sa,Eh)?(Th.crossVectors(Rr,Cr),e=[Th.x,Th.y,Th.z],gp(e,na,ia,sa,Eh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ds).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ds).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Js[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Js[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Js[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Js[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Js[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Js[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Js[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Js[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Js),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Js=[new $,new $,new $,new $,new $,new $,new $,new $],ds=new $,wh=new Os,na=new $,ia=new $,sa=new $,Rr=new $,Cr=new $,so=new $,xl=new $,Eh=new $,Th=new $,ro=new $,SM=[1,0,0,0,1,0,0,0,1];function gp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ro.fromArray(n,r);let a=s.x*Math.abs(ro.x)+s.y*Math.abs(ro.y)+s.z*Math.abs(ro.z),l=t.dot(ro),c=e.dot(ro),h=i.dot(ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var In=new $,Ah=new Mt,wM=0,en=class extends Fs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=im,this.updateRanges=[],this.gpuType=Ti,this.version=0,this._normalizationScale=t!==void 0?wf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ah.fromBufferAttribute(this,e),Ah.applyMatrix3(t),this.setXY(e,Ah.x,Ah.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.array)}};var Ma=class extends en{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ba=class extends en{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends en{constructor(t,e,i){super(new Float32Array(t),e,i)}},EM=new Os,_l=new $,xp=new $,Bs=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):EM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_l.subVectors(t,this.center);let e=_l.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_l,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_l.copy(t.center).add(xp)),this.expandByPoint(_l.copy(t.center).sub(xp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},TM=0,Qi=new Ve,_p=new Je,ra=new $,Vi=new Os,yl=new Os,Ps=new $,Rh=new $,Ch=new $,Me=class n extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:TM++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Z1(t)?ba:Ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Qi.makeRotationFromQuaternion(t),this.applyMatrix4(Qi),this}rotateX(t){return Qi.makeRotationX(t),this.applyMatrix4(Qi),this}rotateY(t){return Qi.makeRotationY(t),this.applyMatrix4(Qi),this}rotateZ(t){return Qi.makeRotationZ(t),this.applyMatrix4(Qi),this}translate(t,e,i){return Qi.makeTranslation(t,e,i),this.applyMatrix4(Qi),this}scale(t,e,i){return Qi.makeScale(t,e,i),this.applyMatrix4(Qi),this}lookAt(t){return _p.lookAt(t),_p.updateMatrix(),this.applyMatrix4(_p.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Vi.setFromBufferAttribute(r),this.morphTargetsRelative?(Rh.addVectors(this.boundingBox.min,Vi.min),Ch.addVectors(this.boundingBox.max,Vi.max),this.boundingBox.expandByPoint(Rh),this.boundingBox.expandByPoint(Ch)):(this.boundingBox.expandByPoint(Vi.min),this.boundingBox.expandByPoint(Vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Vi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];yl.setFromBufferAttribute(a),this.morphTargetsRelative?(Rh.addVectors(Vi.min,yl.min),Ch.addVectors(Vi.max,yl.max),Vi.expandByPoint(Rh),Vi.expandByPoint(Ch)):(Vi.expandByPoint(yl.min),Vi.expandByPoint(yl.max))}Vi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ps.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ps));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ps.fromBufferAttribute(a,c),l&&(ra.fromBufferAttribute(t,c),Ps.add(ra)),s=Math.max(s,i.distanceToSquared(Ps))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new en(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new $,l[D]=new $;let h=new $,f=new $,d=new $,u=new Mt,p=new Mt,_=new Mt,g=new $,x=new $;function v(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),u.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),f.sub(h),d.sub(h),p.sub(u),_.sub(u);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(z),x.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(z),a[D].add(g),a[R].add(g),a[N].add(g),l[D].add(x),l[R].add(x),l[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,R=S.length;D<R;++D){let N=S[D],z=N.start,k=N.count;for(let V=z,K=Math.min(t.count,z+k);V<K;V+=3)v(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new $,E=new $,M=new $,m=new $;function b(D){M.fromBufferAttribute(s,D),m.copy(M);let R=a[D];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),E.crossVectors(m,R);let z=E.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,z)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new en(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,f=new $;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ps.fromBufferAttribute(t,e),Ps.normalize(),t.setXYZ(e,Ps.x,Ps.y,Ps.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let x=0;x<h;x++)d[p++]=c[u++]}return new en(d,h,f)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=im,this.updateRanges=[],this.version=0,this.uuid=rr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Fg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=rr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var bi=new $,Sa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?wf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyMatrix4(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.applyNormalMatrix(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bi.fromBufferAttribute(this,e),bi.transformDirection(t),this.setXYZ(e,bi.x,bi.y,bi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ul("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new en(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ul("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):om(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):am(t,this.data.array)}},yp=new $,AM=new $,RM=new _e,ps=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=yp.subVectors(i,e).cross(AM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(yp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||RM.getNormalMatrix(t),s=this.coplanarPoint(yp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},CM=0,$i=class extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=Gr,this.side=Hr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wp,this.blendDst=$p,this.blendEquation=yo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new St(0,0,0),this.blendAlpha=0,this.depthFunc=ma,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=su,this.stencilZFail=su,this.stencilZPass=su,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new St().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ps().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Mt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Mt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ei=class extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},oa,vl=new $,aa=new $,la=new $,ca=new Mt,Ml=new Mt,Jx=new Ve,Ih=new $,bl=new $,Ph=new $,Og=new Mt,vp=new Mt,Bg=new Mt,Ni=class extends Je{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",oa===void 0){oa=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Bl(e,5);oa.setIndex([0,1,2,0,2,3]),oa.setAttribute("position",new Sa(i,3,0,!1)),oa.setAttribute("uv",new Sa(i,2,3,!1))}this.geometry=oa,this.material=t,this.center=new Mt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),aa.setFromMatrixScale(this.matrixWorld),Jx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),la.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&aa.multiplyScalar(-la.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Lh(Ih.set(-.5,-.5,0),la,o,aa,s,r),Lh(bl.set(.5,-.5,0),la,o,aa,s,r),Lh(Ph.set(.5,.5,0),la,o,aa,s,r),Og.set(0,0),vp.set(1,0),Bg.set(1,1);let a=t.ray.intersectTriangle(Ih,bl,Ph,!1,vl);if(a===null&&(Lh(bl.set(-.5,.5,0),la,o,aa,s,r),vp.set(0,1),a=t.ray.intersectTriangle(Ih,Ph,bl,!1,vl),a===null))return;let l=t.ray.origin.distanceTo(vl);l<t.near||l>t.far||e.push({distance:l,point:vl.clone(),uv:va.getInterpolation(vl,Ih,bl,Ph,Og,vp,Bg,new Mt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Lh(n,t,e,i,s,r){ca.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Ml.x=r*ca.x-s*ca.y,Ml.y=s*ca.x+r*ca.y):Ml.copy(ca),n.copy(t),n.x+=Ml.x,n.y+=Ml.y,n.applyMatrix4(Jx)}var Ks=new $,Mp=new $,Dh=new $,Nh=new $,wa=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ks)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ks.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ks.copy(this.origin).addScaledVector(this.direction,e),Ks.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Mp.copy(t).add(e).multiplyScalar(.5),Dh.copy(e).sub(t).normalize(),Nh.copy(this.origin).sub(Mp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Dh),a=Nh.dot(this.direction),l=-Nh.dot(Dh),c=Nh.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Mp).addScaledVector(Dh,d),u}intersectSphere(t,e){if(t.radius<0)return null;Ks.subVectors(t.center,this.origin);let i=Ks.dot(this.direction),s=Ks.dot(Ks)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ks)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=i.x-o.x,v=i.y-o.y,S=i.z-o.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),m,b,D,R,N,z,k,V,K,nt,A,C;if(y>=E&&y>=M?(D=l,z=f,K=p,C=x,l>=0?(m=c,b=h,R=d,N=u,k=_,V=g,nt=v,A=S):(m=h,b=c,R=u,N=d,k=g,V=_,nt=S,A=v)):E>=M?(D=c,z=d,K=_,C=v,c>=0?(m=h,b=l,R=u,N=f,k=g,V=p,nt=S,A=x):(m=l,b=h,R=f,N=u,k=p,V=g,nt=x,A=S)):(D=h,z=u,K=g,C=S,h>=0?(m=l,b=c,R=f,N=d,k=p,V=_,nt=x,A=v):(m=c,b=l,R=d,N=f,k=_,V=p,nt=v,A=x)),D===0)return null;let B=m/D,H=b/D,F=1/D,Y=R-B*z,Z=N-H*z,q=k-B*K,it=V-H*K,ut=nt-B*C,bt=A-H*C,rt=ut*it-bt*q,Tt=Y*bt-Z*ut,$t=q*Z-it*Y;if(s){if(rt<0||Tt<0||$t<0)return null}else if((rt<0||Tt<0||$t<0)&&(rt>0||Tt>0||$t>0))return null;let Gt=rt+Tt+$t;if(Gt===0)return null;let Kt=F*(rt*z+Tt*K+$t*C);return(Gt>0?Kt<0:Kt>0)?null:this.at(Kt/Gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kg=new Ve,oo=new wa,Uh=new Bs,zg=new $,Fh=new $,Oh=new $,Bh=new $,Hg=new $,Gg=new $,Vg=new $,kh=new Mt,zh=new Mt,Hh=new Mt,bp=new an,Gh=new an,Wg=new $,Vh=new $,ee=class extends Je{constructor(t=new Me,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Gh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(bp.fromBufferAttribute(o[c],e),a?Gh.addScaledVector(bp,f):Gh.addScaledVector(bp.sub(i),f))}i.add(Gh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Uh.copy(i.boundingSphere),Uh.applyMatrix4(r),oo.copy(t.ray).recast(t.near),!(Uh.containsPoint(oo.origin)===!1&&(oo.intersectSphere(Uh,zg)===null||oo.origin.distanceToSquared(zg)>(t.far-t.near)**2))&&(kg.copy(r).invert(),oo.copy(t.ray).applyMatrix4(kg),!(i.boundingBox!==null&&oo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,oo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],x=o[g.materialIndex],v=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,E=S;y<E;y+=3){let M=a.getX(y),m=a.getX(y+1),b=a.getX(y+2);s=Wh(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=p,x=_;g<x;g+=3){let v=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=Wh(this,o,t,i,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let g=d[p],x=o[g.materialIndex],v=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,E=S;y<E;y+=3){let M=y,m=y+1,b=y+2;s=Wh(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=p,x=_;g<x;g+=3){let v=g,S=g+1,y=g+2;s=Wh(this,o,t,i,c,h,f,v,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function IM(n,t,e,i,s,r,o,a){let l;if(t.side===zn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Hr,a),l===null)return null;Vh.copy(a),Vh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vh);return c<e.near||c>e.far?null:{distance:c,point:Vh.clone(),object:n}}function Wh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Fh),n.getVertexAttribute("position",l,Oh),n.getVertexAttribute("position",c,Bh);let h=IM(n,t,e,i,Fh,Oh,Bh,Wg);if(h){let f=new $;va.getBarycoord(Wg,Fh,Oh,Bh,f),s&&(n.getVertexAttribute("uv",a,kh),n.getVertexAttribute("uv",l,zh),n.getVertexAttribute("uv",c,Hh),h.uv=new Mt().addScaledVector(kh,f.x).addScaledVector(zh,f.y).addScaledVector(Hh,f.z)),r&&(n.getVertexAttribute("uv1",a,kh),n.getVertexAttribute("uv1",l,zh),n.getVertexAttribute("uv1",c,Hh),h.uv1=new Mt().addScaledVector(kh,f.x).addScaledVector(zh,f.y).addScaledVector(Hh,f.z)),o&&(n.getVertexAttribute("normal",a,Hg),n.getVertexAttribute("normal",l,Gg),n.getVertexAttribute("normal",c,Vg),h.normal=new $().addScaledVector(Hg,f.x).addScaledVector(Gg,f.y).addScaledVector(Vg,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new $,materialIndex:0};va.getNormal(Fh,Oh,Bh,d.normal),h.face=d,h.barycoord=f}return h}var kl=class extends wi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=vn,h=vn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Lr=class extends en{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ha=new Ve,$g=new Ve,$h=[],Xg=new Os,PM=new Ve,Sl=new ee,wl=new Bs,pi=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Lr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,PM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Os),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ha),Xg.copy(t.boundingBox).applyMatrix4(ha),this.boundingBox.union(Xg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ha),wl.copy(t.boundingSphere).applyMatrix4(ha),this.boundingSphere.union(wl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Sl.geometry=this.geometry,Sl.material=this.material,Sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wl.copy(this.boundingSphere),wl.applyMatrix4(i),t.ray.intersectsSphere(wl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ha),$g.multiplyMatrices(i,ha),Sl.matrixWorld=$g,Sl.raycast(t,$h);for(let o=0,a=$h.length;o<a;o++){let l=$h[o];l.instanceId=r,l.object=this,e.push(l)}$h.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Lr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new kl(new Float32Array(s*this.count),s,this.count,Vu,Ti));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ao=new Bs,LM=new Mt(.5,.5),Xh=new $,Dr=class{constructor(t=new ps,e=new ps,i=new ps,s=new ps,r=new ps,o=new ps){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ts,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],g=r[10],x=r[11],v=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-p,E-v).normalize(),s[1].setComponents(c+o,u+h,x+p,E+v).normalize(),s[2].setComponents(c+a,u+f,x+_,E+S).normalize(),s[3].setComponents(c-a,u-f,x-_,E-S).normalize(),i)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,u-d,x-g,E-y).normalize();else if(s[4].setComponents(c-l,u-d,x-g,E-y).normalize(),e===ts)s[5].setComponents(c+l,u+d,x+g,E+y).normalize();else if(e===ga)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(t){ao.center.set(0,0,0);let e=LM.distanceTo(t.center);return ao.radius=.7071067811865476+e,ao.applyMatrix4(t.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Xh.x=s.normal.x>0?t.max.x:t.min.x,Xh.y=s.normal.y>0?t.max.y:t.min.y,Xh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},qg=new Ve,xu=class n{constructor(){this.coordinateSystem=ts,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];qg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Dr),i[s].setFromProjectionMatrix(qg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Dr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Nr=class extends $i{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new St(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},_u=new $,yu=new $,Yg=new Ve,El=new wa,qh=new Bs,Sp=new $,Zg=new $,vu=class extends Je{constructor(t=new Me,e=new Nr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)_u.fromBufferAttribute(e,s-1),yu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=_u.distanceTo(yu);t.setAttribute("lineDistance",new Jt(i,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),qh.copy(i.boundingSphere),qh.applyMatrix4(s),qh.radius+=r,t.ray.intersectsSphere(qh)===!1)return;Yg.copy(s).invert(),El.copy(t.ray).applyMatrix4(Yg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=c){let x=h.getX(_),v=h.getX(_+1),S=Yh(this,t,El,l,x,v,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(p-1),g=h.getX(u),x=Yh(this,t,El,l,_,g,p-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=u,g=p-1;_<g;_+=c){let x=Yh(this,t,El,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Yh(this,t,El,l,p-1,u,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Yh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(_u.fromBufferAttribute(a,s),yu.fromBufferAttribute(a,r),e.distanceSqToSegment(_u,yu,Sp,Zg)>i)return;Sp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Sp);if(!(c<t.near||c>t.far))return{distance:c,point:Zg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Jg=new $,Kg=new $,uo=class extends vu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Jg.fromBufferAttribute(e,s),Kg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Jg.distanceTo(Kg);t.setAttribute("lineDistance",new Jt(i,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Qs=class extends $i{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new St(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jg=new Ve,Lp=new wa,Zh=new Bs,Jh=new $,Ur=class extends Je{constructor(t=new Me,e=new Qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Zh.copy(i.boundingSphere),Zh.applyMatrix4(s),Zh.radius+=r,t.ray.intersectsSphere(Zh)===!1)return;jg.copy(s).invert(),Lp.copy(t.ray).applyMatrix4(jg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,_=u;p<_;p++){let g=c.getX(p);Jh.fromBufferAttribute(f,g),Qg(Jh,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,_=u;p<_;p++)Jh.fromBufferAttribute(f,p),Qg(Jh,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qg(n,t,e,i,s,r,o){let a=Lp.distanceSqToPoint(n);if(a<e){let l=new $;Lp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var zl=class extends wi{constructor(t=[],e=ir,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ms=class extends wi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends wi{constructor(t,e,i=gs,s,r,o,a=vn,l=vn,c,h=Us,f=1){if(h!==Us&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new _a(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hl=class extends tr{constructor(t,e=gs,i=ir,s,r,o=vn,a=vn,l,c=Us){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gl=class extends wi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},An=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function p(_,g,x,v,S,y,E,M,m,b,D){let R=y/m,N=E/b,z=y/2,k=E/2,V=M/2,K=m+1,nt=b+1,A=0,C=0,B=new $;for(let H=0;H<nt;H++){let F=H*N-k;for(let Y=0;Y<K;Y++){let Z=Y*R-z;B[_]=Z*v,B[g]=F*S,B[x]=V,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[x]=M>0?1:-1,h.push(B.x,B.y,B.z),f.push(Y/m),f.push(1-H/b),A+=1}}for(let H=0;H<b;H++)for(let F=0;F<m;F++){let Y=d+F+K*H,Z=d+F+K*(H+1),q=d+(F+1)+K*(H+1),it=d+(F+1)+K*H;l.push(Y,Z,it),l.push(Z,q,it),C+=6}a.addGroup(u,C,D),u+=C,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Fr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new Mt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},si=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,_=[],g=i/2,x=0;v(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function v(){let y=new $,E=new $,M=0,m=(e-t)/i;for(let b=0;b<=r;b++){let D=[],R=b/r,N=R*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,V=k*l+a,K=Math.sin(V),nt=Math.cos(V);E.x=N*K,E.y=-R*i+g,E.z=N*nt,f.push(E.x,E.y,E.z),y.set(K,m,nt).normalize(),d.push(y.x,y.y,y.z),u.push(k,1-R),D.push(p++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let R=_[D][b],N=_[D+1][b],z=_[D+1][b+1],k=_[D][b+1];(t>0||D!==0)&&(h.push(R,N,k),M+=3),(e>0||D!==r-1)&&(h.push(N,z,k),M+=3)}c.addGroup(x,M,0),x+=M}function S(y){let E=p,M=new Mt,m=new $,b=0,D=y===!0?t:e,R=y===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*R,0),d.push(0,R,0),u.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let V=z/s*l+a,K=Math.cos(V),nt=Math.sin(V);m.x=D*nt,m.y=g*R,m.z=D*K,f.push(m.x,m.y,m.z),d.push(0,R,0),M.x=K*.5+.5,M.y=nt*.5*R+.5,u.push(M.x,M.y),p++}for(let z=0;z<s;z++){let k=E+z,V=N+z;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Or=class n extends si{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Vl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new $,y=new $,E=new $;for(let M=0;M<e.length;M+=3)u(e[M+0],S),u(e[M+1],y),u(e[M+2],E),l(S,y,E,v)}function l(v,S,y,E){let M=E+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let D=v.clone().lerp(y,b/M),R=S.clone().lerp(y,b/M),N=M-b;for(let z=0;z<=N;z++)z===0&&b===M?m[b][z]=D:m[b][z]=D.clone().lerp(R,z/N)}for(let b=0;b<M;b++)for(let D=0;D<2*(M-b)-1;D++){let R=Math.floor(D/2);D%2===0?(d(m[b][R+1]),d(m[b+1][R]),d(m[b][R])):(d(m[b][R+1]),d(m[b+1][R+1]),d(m[b+1][R]))}}function c(v){let S=new $;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new $;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=g(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;o.push(y,1-E)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],E=o[v+4],M=Math.max(S,y,E),m=Math.min(S,y,E);M>.9&&m<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function u(v,S){let y=v*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let v=new $,S=new $,y=new $,E=new $,M=new Mt,m=new Mt,b=new Mt;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),M.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),E.copy(v).add(S).add(y).divideScalar(3);let N=g(E);_(M,R+0,v,N),_(m,R+2,S,N),_(b,R+4,y,N)}}function _(v,S,y,E){E<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Kn=class n extends Vl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Mt:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Ve;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ea=class extends Xi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Mt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mu=class extends Ea{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function lm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var tx=new $,ex=new $,wp=new lm,Ep=new lm,Tp=new lm,Ta=class extends Xi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ex.subVectors(s[0],s[1]).add(s[0]),c=ex);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(tx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=tx),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),g<1e-4&&(g=_),wp.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,g),Ep.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,g),Tp.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,g)}else this.curveType==="catmullrom"&&(wp.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Ep.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Tp.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(wp.calc(l),Ep.calc(l),Tp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function nx(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function DM(n,t){let e=1-n;return e*e*t}function NM(n,t){return 2*(1-n)*n*t}function UM(n,t){return n*n*t}function Cl(n,t,e,i){return DM(n,t)+NM(n,e)+UM(n,i)}function FM(n,t){let e=1-n;return e*e*e*t}function OM(n,t){let e=1-n;return 3*e*e*n*t}function BM(n,t){return 3*(1-n)*n*n*t}function kM(n,t){return n*n*n*t}function Il(n,t,e,i,s){return FM(n,t)+OM(n,e)+BM(n,i)+kM(n,s)}var Wl=class extends Xi{constructor(t=new Mt,e=new Mt,i=new Mt,s=new Mt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Il(t,s.x,r.x,o.x,a.x),Il(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bu=class extends Xi{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Il(t,s.x,r.x,o.x,a.x),Il(t,s.y,r.y,o.y,a.y),Il(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},$l=class extends Xi{constructor(t=new Mt,e=new Mt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Mt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Mt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Su=class extends Xi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xl=class extends Xi{constructor(t=new Mt,e=new Mt,i=new Mt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Mt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Cl(t,s.x,r.x,o.x),Cl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},wu=class extends Xi{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Cl(t,s.x,r.x,o.x),Cl(t,s.y,r.y,o.y),Cl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ql=class extends Xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Mt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(nx(a,l.x,c.x,h.x,f.x),nx(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Mt().fromArray(s))}return this}},Dp=Object.freeze({__proto__:null,ArcCurve:Mu,CatmullRomCurve3:Ta,CubicBezierCurve:Wl,CubicBezierCurve3:bu,EllipseCurve:Ea,LineCurve:$l,LineCurve3:Su,QuadraticBezierCurve:Xl,QuadraticBezierCurve3:wu,SplineCurve:ql}),Eu=class extends Xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Dp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yl=class extends Eu{constructor(t){super(),this.type="Path",this.currentPoint=new Mt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new $l(this.currentPoint.clone(),new Mt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Xl(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Wl(this.currentPoint.clone(),new Mt(t,e),new Mt(i,s),new Mt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new ql(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new Ea(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ui=class extends Yl{constructor(t){super(t),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Yl().fromJSON(s))}return this}};function zM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Kx(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=$M(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Zl(r,o,e,a,l,c,0),o}function Kx(n,t,e,i,s){let r;if(s===nb(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=ix(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=ix(o/i|0,n[o],n[o+1],r);return r&&Aa(r,r.next)&&(Kl(r),r=r.next),r}function fo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Aa(e,e.next)||yn(e.prev,e,e.next)===0)){if(Kl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Zl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&JM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?GM(n,i,s,r):HM(n)){t.push(l.i,n.i,c.i),Kl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=VM(fo(n),t),Zl(n,t,e,i,s,r,2)):o===2&&WM(n,t,e,i,s,r):Zl(fo(n),t,e,i,s,r,1);break}}}function HM(n){let t=n.prev,e=n,i=n.next;if(yn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&Tl(s,a,r,l,o,c,p.x,p.y)&&yn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function GM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(yn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),_=Math.max(a,l,c),g=Math.max(h,f,d),x=Np(u,p,t,e,i),v=Np(_,g,t,e,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=x&&y&&y.z<=v;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Tl(a,h,l,f,c,d,S.x,S.y)&&yn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Tl(a,h,l,f,c,d,y.x,y.y)&&yn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=g&&S!==s&&S!==o&&Tl(a,h,l,f,c,d,S.x,S.y)&&yn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=g&&y!==s&&y!==o&&Tl(a,h,l,f,c,d,y.x,y.y)&&yn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function VM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Aa(i,s)&&Qx(i,e,e.next,s)&&Jl(i,s)&&Jl(s,i)&&(t.push(i.i,e.i,s.i),Kl(e),Kl(e.next),e=n=s),e=e.next}while(e!==n);return fo(e)}function WM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&QM(o,a)){let l=t_(o,a);o=fo(o,o.next),l=fo(l,l.next),Zl(o,t,e,i,s,r,0),Zl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function $M(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Kx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(jM(c))}s.sort(XM);for(let r=0;r<s.length;r++)e=qM(s[r],e);return e}function XM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function qM(n,t){let e=YM(n,t);if(!e)return t;let i=t_(e,n);return fo(i,i.next),fo(e,e.next)}function YM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Aa(n,e))return e;do{if(Aa(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&jx(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Jl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&ZM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function ZM(n,t){return yn(n.prev,n,t.prev)<0&&yn(t.next,n,n.next)<0}function JM(n,t,e,i){let s=n;do s.z===0&&(s.z=Np(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,KM(s)}function KM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Np(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function jM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function jx(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Tl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&jx(n,t,e,i,s,r,o,a)}function QM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!tb(n,t)&&(Jl(n,t)&&Jl(t,n)&&eb(n,t)&&(yn(n.prev,n,t.prev)||yn(n,t.prev,t))||Aa(n,t)&&yn(n.prev,n,n.next)>0&&yn(t.prev,t,t.next)>0)}function yn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Aa(n,t){return n.x===t.x&&n.y===t.y}function Qx(n,t,e,i){let s=jh(yn(n,t,e)),r=jh(yn(n,t,i)),o=jh(yn(e,i,n)),a=jh(yn(e,i,t));return!!(s!==r&&o!==a||s===0&&Kh(n,e,t)||r===0&&Kh(n,i,t)||o===0&&Kh(e,n,i)||a===0&&Kh(e,t,i))}function Kh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function jh(n){return n>0?1:n<0?-1:0}function tb(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Qx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Jl(n,t){return yn(n.prev,n,n.next)<0?yn(n,t,n.next)>=0&&yn(n,n.prev,t)>=0:yn(n,t,n.prev)<0||yn(n,n.next,t)<0}function eb(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function t_(n,t){let e=Up(n.i,n.x,n.y),i=Up(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ix(n,t,e,i){let s=Up(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Kl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Up(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nb(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Fp=class{static triangulate(t,e,i=2){return zM(t,e,i)}},Ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];sx(t),rx(i,t);let o=t.length;e.forEach(sx);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,rx(i,e[l]);let a=Fp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function sx(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function rx(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var er=class n extends Me{constructor(t=new Ui([new Mt(.5,.5),new Mt(-.5,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:ib,S,y=!1,E,M,m,b;if(x){S=x.getSpacedPoints(h),y=!0,d=!1;let _t=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,_t),M=new $,m=new $,b=new $}d||(g=0,u=0,p=0,_=0);let D=a.extractPoints(c),R=D.shape,N=D.holes;!Ns.isClockWise(R)&&(R=R.reverse());for(let _t=0,Dt=N.length;_t<Dt;_t++){let Lt=N[_t];Ns.isClockWise(Lt)&&(N[_t]=Lt.reverse())}function k(_t){let Lt=10000000000000001e-36,qt=_t[0];for(let Ot=1;Ot<=_t.length;Ot++){let le=Ot%_t.length,Xt=_t[le],te=Xt.x-qt.x,be=Xt.y-qt.y,Se=te*te+be*be,P=Math.max(Math.abs(Xt.x),Math.abs(Xt.y),Math.abs(qt.x),Math.abs(qt.y)),vt=Lt*P*P;if(Se<=vt){_t.splice(le,1),Ot--;continue}qt=Xt}}k(R),N.forEach(k);let V=N.length,K=R;for(let _t=0;_t<V;_t++){let Dt=N[_t];R=R.concat(Dt)}function nt(_t,Dt,Lt){return Dt||de("ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(Dt,Lt)}let A=R.length;function C(_t,Dt,Lt){let qt,Ot,le,Xt=_t.x-Dt.x,te=_t.y-Dt.y,be=Lt.x-_t.x,Se=Lt.y-_t.y,P=Xt*Xt+te*te,vt=Xt*Se-te*be;if(Math.abs(vt)>Number.EPSILON){let lt=Math.sqrt(P),wt=Math.sqrt(be*be+Se*Se),at=Dt.x-te/lt,Ht=Dt.y+Xt/lt,Et=Lt.x-Se/wt,At=Lt.y+be/wt,U=((Et-at)*Se-(At-Ht)*be)/(Xt*Se-te*be);qt=at+Xt*U-_t.x,Ot=Ht+te*U-_t.y;let T=qt*qt+Ot*Ot;if(T<=2)return new Mt(qt,Ot);le=Math.sqrt(T/2)}else{let lt=!1;Xt>Number.EPSILON?be>Number.EPSILON&&(lt=!0):Xt<-Number.EPSILON?be<-Number.EPSILON&&(lt=!0):Math.sign(te)===Math.sign(Se)&&(lt=!0),lt?(qt=-te,Ot=Xt,le=Math.sqrt(P)):(qt=Xt,Ot=te,le=Math.sqrt(P/2))}return new Mt(qt/le,Ot/le)}let B=[];for(let _t=0,Dt=K.length,Lt=Dt-1,qt=_t+1;_t<Dt;_t++,Lt++,qt++)Lt===Dt&&(Lt=0),qt===Dt&&(qt=0),B[_t]=C(K[_t],K[Lt],K[qt]);let H=[],F,Y=B.concat();for(let _t=0,Dt=V;_t<Dt;_t++){let Lt=N[_t];F=[];for(let qt=0,Ot=Lt.length,le=Ot-1,Xt=qt+1;qt<Ot;qt++,le++,Xt++)le===Ot&&(le=0),Xt===Ot&&(Xt=0),F[qt]=C(Lt[qt],Lt[le],Lt[Xt]);H.push(F),Y=Y.concat(F)}let Z;if(g===0)Z=Ns.triangulateShape(K,N);else{let _t=[],Dt=[];for(let Lt=0;Lt<g;Lt++){let qt=Lt/g,Ot=u*Math.cos(qt*Math.PI/2),le=p*Math.sin(qt*Math.PI/2)+_;for(let Xt=0,te=K.length;Xt<te;Xt++){let be=nt(K[Xt],B[Xt],le);Tt(be.x,be.y,-Ot),qt===0&&_t.push(be)}for(let Xt=0,te=V;Xt<te;Xt++){let be=N[Xt];F=H[Xt];let Se=[];for(let P=0,vt=be.length;P<vt;P++){let lt=nt(be[P],F[P],le);Tt(lt.x,lt.y,-Ot),qt===0&&Se.push(lt)}qt===0&&Dt.push(Se)}}Z=Ns.triangulateShape(_t,Dt)}let q=Z.length,it=p+_;for(let _t=0;_t<A;_t++){let Dt=d?nt(R[_t],Y[_t],it):R[_t];y?(m.copy(E.normals[0]).multiplyScalar(Dt.x),M.copy(E.binormals[0]).multiplyScalar(Dt.y),b.copy(S[0]).add(m).add(M),Tt(b.x,b.y,b.z)):Tt(Dt.x,Dt.y,0)}for(let _t=1;_t<=h;_t++)for(let Dt=0;Dt<A;Dt++){let Lt=d?nt(R[Dt],Y[Dt],it):R[Dt];y?(m.copy(E.normals[_t]).multiplyScalar(Lt.x),M.copy(E.binormals[_t]).multiplyScalar(Lt.y),b.copy(S[_t]).add(m).add(M),Tt(b.x,b.y,b.z)):Tt(Lt.x,Lt.y,f/h*_t)}for(let _t=g-1;_t>=0;_t--){let Dt=_t/g,Lt=u*Math.cos(Dt*Math.PI/2),qt=p*Math.sin(Dt*Math.PI/2)+_;for(let Ot=0,le=K.length;Ot<le;Ot++){let Xt=nt(K[Ot],B[Ot],qt);Tt(Xt.x,Xt.y,f+Lt)}for(let Ot=0,le=N.length;Ot<le;Ot++){let Xt=N[Ot];F=H[Ot];for(let te=0,be=Xt.length;te<be;te++){let Se=nt(Xt[te],F[te],qt);y?Tt(Se.x,Se.y+S[h-1].y,S[h-1].x+Lt):Tt(Se.x,Se.y,f+Lt)}}}ut(),bt();function ut(){let _t=s.length/3;if(d){let Dt=0,Lt=A*Dt;for(let qt=0;qt<q;qt++){let Ot=Z[qt];$t(Ot[2]+Lt,Ot[1]+Lt,Ot[0]+Lt)}Dt=h+g*2,Lt=A*Dt;for(let qt=0;qt<q;qt++){let Ot=Z[qt];$t(Ot[0]+Lt,Ot[1]+Lt,Ot[2]+Lt)}}else{for(let Dt=0;Dt<q;Dt++){let Lt=Z[Dt];$t(Lt[2],Lt[1],Lt[0])}for(let Dt=0;Dt<q;Dt++){let Lt=Z[Dt];$t(Lt[0]+A*h,Lt[1]+A*h,Lt[2]+A*h)}}i.addGroup(_t,s.length/3-_t,0)}function bt(){let _t=s.length/3,Dt=0;rt(K,Dt),Dt+=K.length;for(let Lt=0,qt=N.length;Lt<qt;Lt++){let Ot=N[Lt];rt(Ot,Dt),Dt+=Ot.length}i.addGroup(_t,s.length/3-_t,1)}function rt(_t,Dt){let Lt=_t.length;for(;--Lt>=0;){let qt=Lt,Ot=Lt-1;Ot<0&&(Ot=_t.length-1);for(let le=0,Xt=h+g*2;le<Xt;le++){let te=A*le,be=A*(le+1),Se=Dt+qt+te,P=Dt+Ot+te,vt=Dt+Ot+be,lt=Dt+qt+be;Gt(Se,P,vt,lt)}}}function Tt(_t,Dt,Lt){l.push(_t),l.push(Dt),l.push(Lt)}function $t(_t,Dt,Lt){Kt(_t),Kt(Dt),Kt(Lt);let qt=s.length/3,Ot=v.generateTopUV(i,s,qt-3,qt-2,qt-1);oe(Ot[0]),oe(Ot[1]),oe(Ot[2])}function Gt(_t,Dt,Lt,qt){Kt(_t),Kt(Dt),Kt(qt),Kt(Dt),Kt(Lt),Kt(qt);let Ot=s.length/3,le=v.generateSideWallUV(i,s,Ot-6,Ot-3,Ot-2,Ot-1);oe(le[0]),oe(le[1]),oe(le[3]),oe(le[1]),oe(le[2]),oe(le[3])}function Kt(_t){s.push(l[_t*3+0]),s.push(l[_t*3+1]),s.push(l[_t*3+2])}function oe(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return sb(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dp[s.type]().fromJSON(s)),new n(i,t.options)}},ib={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Mt(r,o),new Mt(a,l),new Mt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Mt(o,1-l),new Mt(c,1-f),new Mt(d,1-p),new Mt(_,1-x)]:[new Mt(a,1-l),new Mt(h,1-f),new Mt(u,1-p),new Mt(g,1-x)]}};function sb(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ns=class n extends Vl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},jl=class n extends Me{constructor(t=[new Mt(0,-.5),new Mt(.5,0),new Mt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new $,d=new Mt,u=new $,p=new $,_=new $,g=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-g,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-g,u.z=x*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let v=0;v<=e;v++){let S=i+v*h*s,y=Math.sin(S),E=Math.cos(S);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*y,f.y=t[M].y,f.z=t[M].x*E,o.push(f.x,f.y,f.z),d.x=v/e,d.y=M/(t.length-1),a.push(d.x,d.y);let m=l[3*M+0]*y,b=l[3*M+1],D=l[3*M+0]*E;c.push(m,b,D)}}for(let v=0;v<e;v++)for(let S=0;S<t.length-1;S++){let y=S+v*t.length,E=y,M=y+t.length,m=y+t.length+1,b=y+1;r.push(E,M,b),r.push(m,b,M)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],_=[],g=[];for(let x=0;x<h;x++){let v=x*d-o;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-v,0),_.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let S=v+c*x,y=v+c*(x+1),E=v+1+c*(x+1),M=v+1+c*x;u.push(S,y,M),u.push(y,E,M)}this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ql=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new $,p=new Mt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let x=0;x<i;x++){let v=x+g,S=v,y=v+i+1,E=v+i+2,M=v+1;a.push(S,y,M),a.push(y,E,M)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},po=class n extends Me{constructor(t=new Ui([new Mt(0,.5),new Mt(-.5,-.5),new Mt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;Ns.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=p.length;g<x;g++){let v=p[g];Ns.isClockWise(v)===!0&&(p[g]=v.reverse())}let _=Ns.triangulateShape(u,p);for(let g=0,x=p.length;g<x;g++){let v=p[g];u=u.concat(v)}for(let g=0,x=u.length;g<x;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,x=_.length;g<x;g++){let v=_[g],S=v[0]+f,y=v[1]+f,E=v[2]+f;i.push(S,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return rb(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function rb(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Bn=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new $,d=new $,u=[],p=[],_=[],g=[];for(let x=0;x<=i;x++){let v=[],S=x/i,y=o+S*a,E=t*Math.cos(y),M=Math.sqrt(t*t-E*E),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let D=b/e,R=s+D*r;f.x=-M*Math.cos(R),f.y=E,f.z=M*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(D+m,1-S),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let S=h[x][v+1],y=h[x][v],E=h[x+1][v],M=h[x+1][v+1];(x!==0||o>0)&&u.push(S,y,M),(x!==i-1||l<Math.PI)&&u.push(y,E,M)}this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kn=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new $,u=new $,p=new $;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(x/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(x,v,y),l.push(v,S,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function So(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ox(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ox(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function gi(n){let t={};for(let e=0;e<n.length;e++){let i=So(n[e]);for(let s in i)t[s]=i[s]}return t}function ox(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ob(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function cm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var or={clone:So,merge:gi},ab=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ab,this.fragmentShader=lb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=So(t.uniforms),this.uniformsGroups=ob(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new St().setHex(s.value);break;case"v2":this.uniforms[i].value=new Mt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new an().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ve().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ra=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Fi=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new St(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tc=class extends Fi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Mt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new St(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new St(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new St(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){es('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},mo=class extends $i{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new St(16777215),this.specular=new St(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mi=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new St(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new St(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=La,this.normalScale=new Mt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tu=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Au=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ua(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Qh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Br=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ru=class extends Br{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cp,endingEnd:Cp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ip:r=t,a=2*e-i;break;case Pp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Ip:o=t,l=2*i-e;break;case Pp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,g=_*p,x=-d*g+2*d*_-d*p,v=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-u)*g+(1.5+u)*_+.5*p,y=u*g-u*_;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+v*o[c+E]+S*o[l+E]+y*o[f+E];return r}},Cu=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},Iu=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pu=class extends Br{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[c+p],g=o[l+p],x=u*d+p*2,v=f[x],S=f[x+1],y=t*d+p*2,E=h[y],M=h[y+1],m=hb(i,e,v,E,s);r[p]=e_(m,_,S,M,g)}return r}};function e_(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function cb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function hb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=e_(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=cb(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var qi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ua(e,this.TimeBufferType),this.values=ua(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ua(t.times,Array),values:ua(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Qh(t.settings)&&(i.settings={inTangents:ua(t.settings.inTangents,Array),outTangents:ua(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Iu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ru(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pl:e=this.InterpolantFactoryMethodDiscrete;break;case du:e=this.InterpolantFactoryMethodLinear;break;case iu:e=this.InterpolantFactoryMethodSmooth;break;case Rp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pl;case this.InterpolantFactoryMethodLinear:return du;case this.InterpolantFactoryMethodSmooth:return iu;case this.InterpolantFactoryMethodBezier:return Rp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Qh(this.settings)&&(ax(this.settings.inTangents,t),ax(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Qh(this.settings)&&(lx(this.settings.inTangents,t),lx(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&K1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===iu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ax(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function lx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}qi.prototype.ValueTypeName="";qi.prototype.TimeBufferType=Float32Array;qi.prototype.ValueBufferType=Float32Array;qi.prototype.DefaultInterpolation=du;var kr=class extends qi{constructor(t,e,i){super(t,e,i)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Pl;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lu=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}};Lu.prototype.ValueTypeName="color";var Du=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}};Du.prototype.ValueTypeName="number";var Nu=class extends Br{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Di.slerpFlat(r,0,o,c-a,o,c,l);return r}},ec=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Nu(this.times,this.values,this.getValueSize(),t)}};ec.prototype.ValueTypeName="quaternion";ec.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends qi{constructor(t,e,i){super(t,e,i)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Pl;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Uu=class extends qi{constructor(t,e,i,s){super(t,e,i,s)}};Uu.prototype.ValueTypeName="vector";var Fu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},n_=new Fu,Ou=class{constructor(t){this.manager=t!==void 0?t:n_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ou.DEFAULT_MATERIAL_NAME="__DEFAULT";var go=class extends Je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new St(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},nc=class extends go{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new St(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Ap=new Ve,cx=new $,hx=new $,ic=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Mt(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dr,this._frameExtents=new Mt(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;cx.setFromMatrixPosition(t.matrixWorld),e.position.copy(cx),hx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hx),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Ap.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Ap,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ga||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Ap)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},tu=new $,eu=new Di,Ls=new $,sc=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ts,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(tu,eu,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,eu,Ls.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(tu,eu,Ls),Ls.x===1&&Ls.y===1&&Ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(tu,eu,Ls.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ir=new $,ux=new Mt,fx=new Mt,di=class extends sc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ir.x,Ir.y).multiplyScalar(-t/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-t/Ir.z)}getViewSize(t,e){return this.getViewBounds(t,ux,fx),e.subVectors(fx,ux)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Op=class extends ic{constructor(){super(new di(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=lo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},rc=class extends go{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Op}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var xo=class extends sc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Bp=class extends ic{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oc=class extends go{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new Bp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},ac=class extends go{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var fa=-90,da=1,Ca=class extends Je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new di(fa,da,t,e);s.layers=this.layers,this.add(s);let r=new di(fa,da,t,e);r.layers=this.layers,this.add(r);let o=new di(fa,da,t,e);o.layers=this.layers,this.add(o);let a=new di(fa,da,t,e);a.layers=this.layers,this.add(a);let l=new di(fa,da,t,e);l.layers=this.layers,this.add(l);let c=new di(fa,da,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ts)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ga)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Bu=class extends di{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},lc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=ub.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function ub(){this._document.hidden===!1&&this.reset()}var hm="\\[\\]\\.:\\/",fb=new RegExp("["+hm+"]","g"),um="[^"+hm+"]",db="[^"+hm.replace("\\.","")+"]",pb=/((?:WC+[\/:])*)/.source.replace("WC",um),mb=/(WCOD+)?/.source.replace("WCOD",db),gb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",um),xb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",um),_b=new RegExp("^"+pb+mb+gb+xb+"$"),yb=["material","materials","bones","map"],nu=["__proto__","constructor","prototype"],kp=class{constructor(t,e,i){let s=i||dn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},dn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fb,"")}static parseTrackName(t){let e=_b.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);yb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(nu.includes(i)||nu.includes(e.objectIndex)||nu.includes(s)||nu.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dn.Composite=kp;dn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dn.prototype.GetterByBindingType=[dn.prototype._getValue_direct,dn.prototype._getValue_array,dn.prototype._getValue_arrayElement,dn.prototype._getValue_toArray];dn.prototype.SetterByBindingTypeAndVersioning=[[dn.prototype._setValue_direct,dn.prototype._setValue_direct_setNeedsUpdate,dn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_array,dn.prototype._setValue_array_setNeedsUpdate,dn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_arrayElement,dn.prototype._setValue_arrayElement_setNeedsUpdate,dn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dn.prototype._setValue_fromArray,dn.prototype._setValue_fromArray_setNeedsUpdate,dn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var AR=new Float32Array(1);var zp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function fm(n,t,e,i){let s=vb(i);switch(e){case jp:return n*t;case Vu:return n*t/s.components*s.byteLength;case Wu:return n*t/s.components*s.byteLength;case Wr:return n*t*2/s.components*s.byteLength;case $u:return n*t*2/s.components*s.byteLength;case Qp:return n*t*3/s.components*s.byteLength;case xs:return n*t*4/s.components*s.byteLength;case Xu:return n*t*4/s.components*s.byteLength;case _c:case yc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yu:case Ju:return Math.max(n,16)*Math.max(t,8)/4;case qu:case Zu:return Math.max(n,8)*Math.max(t,8)/2;case Ku:case ju:case tf:case ef:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qu:case bc:case nf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case of:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case af:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case hf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case uf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ff:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case df:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case pf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case mf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case gf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case xf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _f:case yf:case vf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Mf:case bf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Sc:case Sf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vb(n){switch(n){case Oi:case Yp:return{byteLength:1,components:1};case Pa:case Zp:case Gn:return{byteLength:2,components:1};case Hu:case Gu:return{byteLength:2,components:4};case gs:case zu:case Ti:return{byteLength:4,components:1};case Jp:case Kp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function w_(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Eb(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],g=d[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,d[u]=g)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let g=d[p];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ab=`#ifdef USE_ALPHAHASH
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
#endif`,Rb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ib=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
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
#endif`,Db=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nb=`#ifdef USE_BATCHING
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
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kb=`#ifdef USE_IRIDESCENCE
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
#endif`,zb=`#ifdef USE_BUMPMAP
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
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Xb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,qb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Yb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Zb=`#define PI 3.141592653589793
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
} // validated`,Jb=`vec3 transformedNormal = objectNormal;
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
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,eS="gl_FragColor = linearToOutputTexel( gl_FragColor );",nS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rS=`#ifdef USE_ENVMAP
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
#endif`,oS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,aS=`#ifdef USE_ENVMAP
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
#endif`,lS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,uS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fS=`#ifdef USE_GRADIENTMAP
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
}`,dS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xS=`#ifdef USE_ANISOTROPY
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
#endif`,_S=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,vS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bS=`PhysicalMaterial material;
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
#endif`,SS=`uniform sampler2D dfgLUT;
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
}`,wS=`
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
#endif`,ES=`#if defined( RE_IndirectDiffuse )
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
#endif`,TS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,AS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,RS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,IS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,PS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,LS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,DS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,NS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,US=`#if defined( USE_POINTS_UV )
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
#endif`,FS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,OS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kS=`#if defined( USE_MORPHCOLORS )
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
#endif`,zS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,HS=`#ifdef USE_MORPHTARGETS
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
#endif`,GS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,WS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$S=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,XS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,YS=`#ifdef USE_NORMALMAP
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
#endif`,ZS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,KS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,QS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ew=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,nw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,iw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ow=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,hw=`float getShadowMask() {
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
}`,uw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fw=`#ifdef USE_SKINNING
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
#endif`,dw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pw=`#ifdef USE_SKINNING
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
#endif`,mw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_w=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yw=`#ifdef USE_TRANSMISSION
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
#endif`,vw=`#ifdef USE_TRANSMISSION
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
#endif`,Mw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ww=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ew=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Tw=`uniform sampler2D t2D;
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
}`,Aw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rw=`uniform float backgroundBlurriness;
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
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pw=`#include <common>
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
}`,Lw=`#if DEPTH_PACKING == 3200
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
}`,Dw=`#define DISTANCE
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
}`,Nw=`#define DISTANCE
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
}`,Uw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ow=`uniform float scale;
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
}`,Bw=`uniform vec3 diffuse;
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
}`,kw=`#include <common>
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
}`,zw=`uniform vec3 diffuse;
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
}`,Hw=`#define LAMBERT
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
}`,Gw=`#define LAMBERT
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
}`,Vw=`#define MATCAP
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
}`,Ww=`#define MATCAP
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
}`,$w=`#define NORMAL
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
}`,Xw=`#define NORMAL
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
}`,qw=`#define PHONG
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
}`,Yw=`#define PHONG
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
}`,Zw=`#define STANDARD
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
}`,Jw=`#define STANDARD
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
}`,Kw=`#define TOON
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
}`,jw=`#define TOON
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
}`,Qw=`uniform float size;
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
}`,tE=`uniform vec3 diffuse;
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
}`,eE=`#include <common>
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
}`,nE=`uniform vec3 color;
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
}`,iE=`uniform float rotation;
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
}`,sE=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:Tb,alphahash_pars_fragment:Ab,alphamap_fragment:Rb,alphamap_pars_fragment:Cb,alphatest_fragment:Ib,alphatest_pars_fragment:Pb,aomap_fragment:Lb,aomap_pars_fragment:Db,batching_pars_vertex:Nb,batching_vertex:Ub,begin_vertex:Fb,beginnormal_vertex:Ob,bsdfs:Bb,iridescence_fragment:kb,bumpmap_pars_fragment:zb,clipping_planes_fragment:Hb,clipping_planes_pars_fragment:Gb,clipping_planes_pars_vertex:Vb,clipping_planes_vertex:Wb,color_fragment:$b,color_pars_fragment:Xb,color_pars_vertex:qb,color_vertex:Yb,common:Zb,defaultnormal_vertex:Jb,displacementmap_pars_vertex:Kb,displacementmap_vertex:jb,emissivemap_fragment:Qb,emissivemap_pars_fragment:tS,colorspace_fragment:eS,colorspace_pars_fragment:nS,envmap_fragment:iS,envmap_common_pars_fragment:sS,envmap_pars_fragment:rS,envmap_pars_vertex:oS,envmap_physical_pars_fragment:xS,envmap_vertex:aS,fog_vertex:lS,fog_pars_vertex:cS,fog_fragment:hS,fog_pars_fragment:uS,gradientmap_pars_fragment:fS,lightmap_pars_fragment:dS,lights_lambert_fragment:pS,lights_lambert_pars_fragment:mS,lights_pars_begin:gS,lights_toon_fragment:_S,lights_toon_pars_fragment:yS,lights_phong_fragment:vS,lights_phong_pars_fragment:MS,lights_physical_fragment:bS,lights_physical_pars_fragment:SS,lights_fragment_begin:wS,lights_fragment_maps:ES,lights_fragment_end:TS,lightprobes_pars_fragment:AS,logdepthbuf_fragment:RS,logdepthbuf_pars_fragment:CS,logdepthbuf_pars_vertex:IS,logdepthbuf_vertex:PS,map_fragment:LS,map_pars_fragment:DS,map_particle_fragment:NS,map_particle_pars_fragment:US,metalnessmap_fragment:FS,metalnessmap_pars_fragment:OS,morphinstance_vertex:BS,morphcolor_vertex:kS,morphnormal_vertex:zS,morphtarget_pars_vertex:HS,morphtarget_vertex:GS,normal_fragment_begin:VS,normal_fragment_maps:WS,normal_pars_fragment:$S,normal_pars_vertex:XS,normal_vertex:qS,normalmap_pars_fragment:YS,clearcoat_normal_fragment_begin:ZS,clearcoat_normal_fragment_maps:JS,clearcoat_pars_fragment:KS,iridescence_pars_fragment:jS,opaque_fragment:QS,packing:tw,premultiplied_alpha_fragment:ew,project_vertex:nw,dithering_fragment:iw,dithering_pars_fragment:sw,roughnessmap_fragment:rw,roughnessmap_pars_fragment:ow,shadowmap_pars_fragment:aw,shadowmap_pars_vertex:lw,shadowmap_vertex:cw,shadowmask_pars_fragment:hw,skinbase_vertex:uw,skinning_pars_vertex:fw,skinning_vertex:dw,skinnormal_vertex:pw,specularmap_fragment:mw,specularmap_pars_fragment:gw,tonemapping_fragment:xw,tonemapping_pars_fragment:_w,transmission_fragment:yw,transmission_pars_fragment:vw,uv_pars_fragment:Mw,uv_pars_vertex:bw,uv_vertex:Sw,worldpos_vertex:ww,background_vert:Ew,background_frag:Tw,backgroundCube_vert:Aw,backgroundCube_frag:Rw,cube_vert:Cw,cube_frag:Iw,depth_vert:Pw,depth_frag:Lw,distance_vert:Dw,distance_frag:Nw,equirect_vert:Uw,equirect_frag:Fw,linedashed_vert:Ow,linedashed_frag:Bw,meshbasic_vert:kw,meshbasic_frag:zw,meshlambert_vert:Hw,meshlambert_frag:Gw,meshmatcap_vert:Vw,meshmatcap_frag:Ww,meshnormal_vert:$w,meshnormal_frag:Xw,meshphong_vert:qw,meshphong_frag:Yw,meshphysical_vert:Zw,meshphysical_frag:Jw,meshtoon_vert:Kw,meshtoon_frag:jw,points_vert:Qw,points_frag:tE,shadow_vert:eE,shadow_frag:nE,sprite_vert:iE,sprite_frag:sE},Ac=class extends Tn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new zl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:nr});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===Mo&&(e.minFilter=Si),new Ca(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Af=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ca(1,10,null),this._boxMesh=new ee(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ir||t.mapping===Vr?(this._cubemapMaterial===null&&(this._cubemapMaterial=s_(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i_(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s_(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i_(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Rf(n,t,e){return new Ac(n,{minFilter:Mo,generateMipmaps:t,type:Gn,colorSpace:Ll,depthBuffer:e})}function Fa(n,t,e){return new jn({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:zn,blending:nr,depthTest:!1,depthWrite:!1})}function i_(n){return Fa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s_(n){return Fa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var rE=256,r_=256,oE=512,mm=class{constructor(t){this._cubeMapGenerator=new Af(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(wc(6/r),16),rE),a=Math.min(2*o,r_),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=Rf(o,!1,!1),i.texture.minFilter=Si);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=aE());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ir||t.mapping===Vr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(wc(s),r_),oE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Rf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function aE(){return Fa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Yt={common:{diffuse:{value:new St(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new Mt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new St(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new St(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new St(16777215)},opacity:{value:1},center:{value:new Mt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Gs={basic:{uniforms:gi([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:gi([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new St(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:gi([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new St(0)},specular:{value:new St(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:gi([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new St(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:gi([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new St(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:gi([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:gi([Yt.points,Yt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:gi([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:gi([Yt.common,Yt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:gi([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:gi([Yt.sprite,Yt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:gi([Yt.common,Yt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:gi([Yt.lights,Yt.fog,{color:{value:new St(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Gs.physical={uniforms:gi([Gs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new Mt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new St(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new Mt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new St(0)},specularColor:{value:new St(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new Mt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Ef={r:0,b:0,g:0},lE=new Ve,E_=new _e;E_.set(-1,0,0,0,1,0,0,0,1);function cE(n,t,e,i,s,r){let o=new St(0),a=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===ir||m===Vr||m===gc||m===xc)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,m=u.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;p===null&&(p=new mm(n)),m.renderTarget=p.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let M=!1,m=_(E);m===null?S(o,a):m&&m.isColor&&(S(m,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new ee(new An(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:So(Gs.backgroundCube.uniforms),vertexShader:Gs.backgroundCube.vertexShader,fragmentShader:Gs.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(lE.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(E_),c.material.toneMapped=De.getTransfer(m.colorSpace)!==Xe,(h!==m||f!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ee(new On(2,2),new jn({name:"BackgroundMaterial",uniforms:So(Gs.background.uniforms),vertexShader:Gs.background.vertexShader,fragmentShader:Gs.background.fragmentShader,side:Hr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=De.getTransfer(m.colorSpace)!==Xe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Ef,cm(n)),e.buffers.color.setClear(Ef.r,Ef.g,Ef.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:x,addToRenderList:v,dispose:y}}function hE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(N,z,k,V,K){let nt=!1,A=f(N,V,k,z);r!==A&&(r=A,c(r.object)),nt=u(N,V,k,K),nt&&p(N,V,k,K),K!==null&&t.update(K,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(N,z,k,V),K!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,z,k,V){let K=V.wireframe===!0,nt=i[z.id];nt===void 0&&(nt={},i[z.id]=nt);let A=N.isInstancedMesh===!0?N.id:0,C=nt[A];C===void 0&&(C={},nt[A]=C);let B=C[k.id];B===void 0&&(B={},C[k.id]=B);let H=B[K];return H===void 0&&(H=d(l()),B[K]=H),H}function d(N){let z=[],k=[],V=[];for(let K=0;K<e;K++)z[K]=0,k[K]=0,V[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:V,object:N,attributes:{},index:null}}function u(N,z,k,V){let K=r.attributes,nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let F=K[B],Y=nt[B];if(Y===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),F===void 0||F.attribute!==Y||Y&&F.data!==Y.data)return!0;A++}return r.attributesNum!==A||r.index!==V}function p(N,z,k,V){let K={},nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let F=nt[B];F===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));let Y={};Y.attribute=F,F&&F.data&&(Y.data=F.data),K[B]=Y,A++}r.attributes=K,r.attributesNum=A,r.index=V}function _(){let N=r.newAttributes;for(let z=0,k=N.length;z<k;z++)N[z]=0}function g(N){x(N,0)}function x(N,z){let k=r.newAttributes,V=r.enabledAttributes,K=r.attributeDivisors;k[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),K[N]!==z&&(n.vertexAttribDivisor(N,z),K[N]=z)}function v(){let N=r.newAttributes,z=r.enabledAttributes;for(let k=0,V=z.length;k<V;k++)z[k]!==N[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function S(N,z,k,V,K,nt,A){A===!0?n.vertexAttribIPointer(N,z,k,K,nt):n.vertexAttribPointer(N,z,k,V,K,nt)}function y(N,z,k,V){_();let K=V.attributes,nt=k.getAttributes(),A=z.defaultAttributeValues;for(let C in nt){let B=nt[C];if(B.location>=0){let H=K[C];if(H===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),H!==void 0){let F=H.normalized,Y=H.itemSize,Z=t.get(H);if(Z===void 0)continue;let q=Z.buffer,it=Z.type,ut=Z.bytesPerElement,bt=it===n.INT||it===n.UNSIGNED_INT||H.gpuType===zu;if(H.isInterleavedBufferAttribute){let rt=H.data,Tt=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,$t=H.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let Gt=0;Gt<B.locationSize;Gt++)x(B.location+Gt,rt.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Gt=0;Gt<B.locationSize;Gt++)g(B.location+Gt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Gt=0;Gt<B.locationSize;Gt++)S(B.location+Gt,Y/B.locationSize,it,F,Tt*ut,($t+Y/B.locationSize*Gt)*ut,bt)}else{if(H.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)x(B.location+rt,H.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<B.locationSize;rt++)g(B.location+rt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let rt=0;rt<B.locationSize;rt++)S(B.location+rt,Y/B.locationSize,it,F,Y*ut,Y/B.locationSize*rt*ut,bt)}}else if(A!==void 0){let F=A[C];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(B.location,F);break;case 3:n.vertexAttrib3fv(B.location,F);break;case 4:n.vertexAttrib4fv(B.location,F);break;default:n.vertexAttrib1fv(B.location,F)}}}}v()}function E(){D();for(let N in i){let z=i[N];for(let k in z){let V=z[k];for(let K in V){let nt=V[K];for(let A in nt)h(nt[A].object),delete nt[A];delete V[K]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let k in z){let V=z[k];for(let K in V){let nt=V[K];for(let A in nt)h(nt[A].object),delete nt[A];delete V[K]}}delete i[N.id]}function m(N){for(let z in i){let k=i[z];for(let V in k){let K=k[V];if(K[N.id]===void 0)continue;let nt=K[N.id];for(let A in nt)h(nt[A].object),delete nt[A];delete K[N.id]}}}function b(N){for(let z in i){let k=i[z],V=N.isInstancedMesh===!0?N.id:0,K=k[V];if(K!==void 0){for(let nt in K){let A=K[nt];for(let C in A)h(A[C].object),delete A[C];delete K[nt]}delete k[V],Object.keys(k).length===0&&delete i[z]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function uE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function fE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==xs&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Oi&&m!==Ti&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:M}}function dE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ps,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||p===null||p.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,S=v*4,y=x.clippingState||null;l.value=y,y=h(p,d,S,u);for(let E=0;E!==S;++E)y[E]=e[E];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,p!==!0||g===null){let x=u+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,y=u;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var o_=256,pE=3,mE=20,T_=256,A_=16,gE=3,xE=new $,_E=new St,Ua=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Af(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=xE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(_E));let g=new Ca(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(o_,wc(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===Vr?this._setSize(t.image.length===0?o_:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rf(t,!1,!1),i=Math.log2(t)-pE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=yE(),this._integrationMaterial=vE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/A_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-gE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(T_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=ME());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function yE(){return Fa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${T_}u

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
	`)}function vE(){return Fa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:A_}},`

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
	`)}function ME(){return Fa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${mE}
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
	`)}function bE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===gc||u===xc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new Ac(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===gc||u===xc,_=u===ir||u===Vr;if(p||_){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Ua(n)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let v=d.image;return p&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new Ua(n)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,u){return u===gc?d.mapping=ir:u===xc&&(d.mapping=Vr),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function SE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&es("WebGLRenderer: "+i+" extension not supported."),s}}}function wE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(p){let _=p.index,g=p.attributes.position,x=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,S=g.count>=65535?ba:Ma,y=new S(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let m=_.array;x=_.version;for(let b=0,D=0;b<v;b+=3){let R=m[b+0],N=m[b+1],z=m[b+2];E[D++]=R,E[D++]=N,E[D++]=N,E[D++]=z,E[D++]=z,E[D++]=R}}else{x=g.version;for(let m=0,b=0;m<v;m+=3){let D=m+0,R=m+1,N=m+2;E[b++]=D,E[b++]=R,E[b++]=R,E[b++]=N,E[b++]=N,E[b++]=D}}y.version=x;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let _=r.get(p);if(_){let g=p.index;g!==null&&_.version<g.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function EE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=d[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function TE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function AE(n,t,e){let i=new WeakMap,s=new an;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let D=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*f),m=new Fl(M,y,E,f);m.type=Ti,m.needsUpdate=!0;let b=S*4;for(let R=0;R<f;R++){let N=g[R],z=x[R],k=v[R],V=y*E*4*R;for(let K=0;K<N.count;K++){let nt=K*b;u===!0&&(s.fromBufferAttribute(N,K),M[V+nt+0]=s.x,M[V+nt+1]=s.y,M[V+nt+2]=s.z,M[V+nt+3]=0),p===!0&&(s.fromBufferAttribute(z,K),M[V+nt+4]=s.x,M[V+nt+5]=s.y,M[V+nt+6]=s.z,M[V+nt+7]=0),_===!0&&(s.fromBufferAttribute(k,K),M[V+nt+8]=s.x,M[V+nt+9]=s.y,M[V+nt+10]=s.z,M[V+nt+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:m,size:new Mt(y,E)},i.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function RE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var CE={[hc]:"LINEAR_TONE_MAPPING",[uc]:"REINHARD_TONE_MAPPING",[fc]:"CINEON_TONE_MAPPING",[vo]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[dc]:"CUSTOM_TONE_MAPPING"};function IE(n,t,e,i,s,r){let o=new Tn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ee(h,f),u=new xo(-1,1,1,-1,0,1),p=null,_=null,g=!1,x,v=null,S=[],y=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<S.length;b++){let D=S[b];D.setSize&&D.setSize(M,m)}},this.setEffects=function(M){S=M,y=S.length>0&&S[0].isRenderPass===!0;let m=o.width,b=o.height;S.length>0&&a===null&&(a=new Tn(m,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new Tn(m,b,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new tr(m,b),r===!0&&(c.format=zs,c.type=bo)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<S.length;R++){let N=S[R];N.setSize&&N.setSize(m,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===ks&&S.length===0)return!1;if(v=m,m!==null){let b=m.width,D=m.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return y===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=ks,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let D=o,R=a;for(let N=0;N<S.length;N++){let z=S[N];z.enabled!==!1&&(z.render(M,R,D,b),z.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(p!==M.outputColorSpace||_!==M.toneMapping){p=M.outputColorSpace,_=M.toneMapping,f.defines={},De.getTransfer(p)===Xe&&(f.defines.SRGB_TRANSFER="");let N=CE[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(d,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var R_=new wi,C_=new tr(1,1),I_=new Hl(1),P_=new Fl,L_=new gu,D_=new zl,a_=[],l_=[],c_=new Float32Array(16),h_=new Float32Array(9),u_=new Float32Array(4);function Oa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=a_[s];if(r===void 0&&(r=new Float32Array(s),a_[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Vn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Wn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function If(n,t){let e=l_[t];e===void 0&&(e=new Int32Array(t),l_[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function PE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function LE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2fv(this.addr,t),Wn(e,t)}}function DE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Vn(e,t))return;n.uniform3fv(this.addr,t),Wn(e,t)}}function NE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4fv(this.addr,t),Wn(e,t)}}function UE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,i))return;u_.set(i),n.uniformMatrix2fv(this.addr,!1,u_),Wn(e,i)}}function FE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,i))return;h_.set(i),n.uniformMatrix3fv(this.addr,!1,h_),Wn(e,i)}}function OE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Vn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Wn(e,t)}else{if(Vn(e,i))return;c_.set(i),n.uniformMatrix4fv(this.addr,!1,c_),Wn(e,i)}}function BE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function kE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2iv(this.addr,t),Wn(e,t)}}function zE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3iv(this.addr,t),Wn(e,t)}}function HE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4iv(this.addr,t),Wn(e,t)}}function GE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function VE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Vn(e,t))return;n.uniform2uiv(this.addr,t),Wn(e,t)}}function WE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Vn(e,t))return;n.uniform3uiv(this.addr,t),Wn(e,t)}}function $E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Vn(e,t))return;n.uniform4uiv(this.addr,t),Wn(e,t)}}function Pf(n){return n.version===0&&(n.compareFunction=nm,n.needsUpdate=!0),n}function XE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Pf(C_):r=R_,e.setTexture2D(t||r,s)}function qE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||L_,s)}function YE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Pf(I_):r=D_,e.setTextureCube(t||r,s)}function ZE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||P_,s)}function JE(n){switch(n){case 5126:return PE;case 35664:return LE;case 35665:return DE;case 35666:return NE;case 35674:return UE;case 35675:return FE;case 35676:return OE;case 5124:case 35670:return BE;case 35667:case 35671:return kE;case 35668:case 35672:return zE;case 35669:case 35673:return HE;case 5125:return GE;case 36294:return VE;case 36295:return WE;case 36296:return $E;case 35678:case 36198:case 36298:case 36306:case 35682:return XE;case 35679:case 36299:case 36307:return qE;case 35680:case 36300:case 36308:case 36293:return YE;case 36289:case 36303:case 36311:case 36292:return ZE}}function KE(n,t){n.uniform1fv(this.addr,t)}function jE(n,t){let e=Oa(t,this.size,2);n.uniform2fv(this.addr,e)}function QE(n,t){let e=Oa(t,this.size,3);n.uniform3fv(this.addr,e)}function tT(n,t){let e=Oa(t,this.size,4);n.uniform4fv(this.addr,e)}function eT(n,t){let e=Oa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nT(n,t){let e=Oa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function iT(n,t){let e=Oa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function sT(n,t){n.uniform1iv(this.addr,t)}function rT(n,t){n.uniform2iv(this.addr,t)}function oT(n,t){n.uniform3iv(this.addr,t)}function aT(n,t){n.uniform4iv(this.addr,t)}function lT(n,t){n.uniform1uiv(this.addr,t)}function cT(n,t){n.uniform2uiv(this.addr,t)}function hT(n,t){n.uniform3uiv(this.addr,t)}function uT(n,t){n.uniform4uiv(this.addr,t)}function fT(n,t,e){let i=this.cache,s=t.length,r=If(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Pf(C_):o=R_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function dT(n,t,e){let i=this.cache,s=t.length,r=If(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||L_,r[o])}function pT(n,t,e){let i=this.cache,s=t.length,r=If(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Pf(I_):o=D_;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function mT(n,t,e){let i=this.cache,s=t.length,r=If(e,s);Vn(i,r)||(n.uniform1iv(this.addr,r),Wn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||P_,r[o])}function gT(n){switch(n){case 5126:return KE;case 35664:return jE;case 35665:return QE;case 35666:return tT;case 35674:return eT;case 35675:return nT;case 35676:return iT;case 5124:case 35670:return sT;case 35667:case 35671:return rT;case 35668:case 35672:return oT;case 35669:case 35673:return aT;case 5125:return lT;case 36294:return cT;case 36295:return hT;case 36296:return uT;case 35678:case 36198:case 36298:case 36306:case 35682:return fT;case 35679:case 36299:case 36307:return dT;case 35680:case 36300:case 36308:case 36293:return pT;case 36289:case 36303:case 36311:case 36292:return mT}}var gm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=JE(e.type)}},xm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gT(e.type)}},_m=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},dm=/(\w+)(\])?(\[|\.)?/g;function f_(n,t){n.seq.push(t),n.map[t.id]=t}function xT(n,t,e){let i=n.name,s=i.length;for(dm.lastIndex=0;;){let r=dm.exec(i),o=dm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){f_(e,c===void 0?new gm(a,n,t):new xm(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new _m(a),f_(e,f)),e=f}}}var Na=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);xT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function d_(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var _T=37297,yT=0;function vT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var p_=new _e;function MT(n){De._getMatrix(p_,De.workingColorSpace,n);let t=`mat3( ${p_.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(n)){case Dl:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function m_(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+vT(n.getShaderSource(t),a)}else return r}function bT(n,t){let e=MT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ST={[hc]:"Linear",[uc]:"Reinhard",[fc]:"Cineon",[vo]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[dc]:"Custom"};function wT(n,t){let e=ST[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tf=new $;function ET(){De.getLuminanceCoefficients(Tf);let n=Tf.x.toFixed(4),t=Tf.y.toFixed(4),e=Tf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function TT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tc).join(`
`)}function AT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function RT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Tc(n){return n!==""}function g_(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function x_(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var CT=/^[ \t]*#include +<([\w\d./]+)>/gm;function ym(n){return n.replace(CT,IT)}function IT(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ym(e)}var PT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function __(n){return n.replace(PT,LT)}function LT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function y_(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var DT={[_o]:"SHADOWMAP_TYPE_PCF",[Ia]:"SHADOWMAP_TYPE_VSM"};function NT(n){return DT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var UT={[Vr]:"ENVMAP_MODE_REFRACTION"};function FT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":UT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var OT={[cc]:"ENVMAP_BLENDING_MULTIPLY",[Nx]:"ENVMAP_BLENDING_MIX",[Ux]:"ENVMAP_BLENDING_ADD"};function BT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":OT[n.combine]||"ENVMAP_BLENDING_NONE"}function kT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=NT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=FT(e),f=BT(e),d=TT(e),u=AT(r),p=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Tc).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Tc).join(`
`),g.length>0&&(g+=`
`)):(_=[y_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tc).join(`
`),g=[y_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ks?"#define TONE_MAPPING":"",e.toneMapping!==ks?Ae.tonemapping_pars_fragment:"",e.toneMapping!==ks?wT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,bT("linearToOutputTexel",e.outputColorSpace),ET(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tc).join(`
`)),o=ym(o),o=g_(o,e),o=x_(o,e),a=ym(a),a=g_(a,e),a=x_(a,e),o=__(o),a=__(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===sm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+_+o,S=x+g+a,y=d_(s,s.VERTEX_SHADER,v),E=d_(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(E)||"",V=N.trim(),K=z.trim(),nt=k.trim(),A=!0,C=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,E);else{let B=m_(s,y,"vertex"),H=m_(s,E,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+B+`
`+H)}else V!==""?ue("WebGLProgram: Program Info Log:",V):(K===""||nt==="")&&(C=!1);C&&(R.diagnostics={runnable:A,programLog:V,vertexShader:{log:K,prefix:_},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(y),s.deleteShader(E),m=new Na(s,p),b=RT(s,p)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,_T)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yT++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var zT=0,vm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Mm(t),e.set(t,i)),i}},Mm=class{constructor(t){this.id=zT++,this.code=t,this.usedTimes=0}};function HT(n){return n===Wr||n===bc||n===Sc}function GT(n,t,e,i,s,r){let o=new Ol,a=new vm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function p(m,b,D,R,N,z){let k=R.fog,V=N.geometry,K=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,nt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,A=t.get(m.envMap||K,nt),C=d[m.type],B=i.precision;m.precision!==null&&(B=i.getMaxPrecision(m.precision),B!==m.precision&&ue("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,F=H!==void 0?H.length:0,Y=0;V.morphAttributes.position!==void 0&&(Y=1),V.morphAttributes.normal!==void 0&&(Y=2),V.morphAttributes.color!==void 0&&(Y=3);let Z,q,it,ut;if(C){let Rt=Gs[C];Z=Rt.vertexShader,q=Rt.fragmentShader}else{Z=m.vertexShader,q=m.fragmentShader;let Rt=a.getVertexShaderStage(m),kt=a.getFragmentShaderStage(m);a.update(m,Rt,kt),it=Rt.id,ut=kt.id}let bt=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,$t=N.isBatchedMesh===!0,Gt=!!m.map,Kt=!!m.matcap,oe=!!A,_t=oe&&A.isPMREMTexture===!0,Dt=!!m.aoMap,Lt=!!m.lightMap,qt=!!m.bumpMap&&m.wireframe===!1,Ot=!!m.normalMap,le=!!m.displacementMap,Xt=!!m.emissiveMap,te=!!m.metalnessMap,be=!!m.roughnessMap,Se=m.anisotropy>0,P=m.clearcoat>0,vt=m.diffuseRoughness>0,lt=m.dispersion>0,wt=m.retroreflectivity>0,at=m.iridescence>0,Ht=m.sheen>0,Et=m.transmission>0,At=Se&&!!m.anisotropyMap,U=P&&!!m.clearcoatMap,T=P&&!!m.clearcoatNormalMap,tt=P&&!!m.clearcoatRoughnessMap,yt=vt&&!!m.diffuseRoughnessMap,ft=at&&!!m.iridescenceMap,Pt=at&&!!m.iridescenceThicknessMap,Nt=Ht&&!!m.sheenColorMap,dt=Ht&&!!m.sheenRoughnessMap,pt=!!m.specularMap,Ut=!!m.specularColorMap,jt=!!m.specularIntensityMap,X=Et&&!!m.transmissionMap,mt=Et&&!!m.thicknessMap,Ct=!!m.gradientMap,O=!!m.alphaMap,G=m.alphaTest>0,W=!!m.alphaHash,et=!!m.extensions,j=ks;m.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(j=n.toneMapping);let gt=_t?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,xt={shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:Z,fragmentShader:q,defines:m.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:$t,batchingColor:$t&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Gt,matcap:Kt,envMap:oe,envMapMode:oe&&A.mapping,envMapPMREM:_t,envMapMaxLod:_t?gt.length-1:null,envMapSize:_t?gt[0].width:null,aoMap:Dt,lightMap:Lt,bumpMap:qt,normalMap:Ot,displacementMap:le,emissiveMap:Xt,normalMapObjectSpace:Ot&&m.normalMapType===Bx,normalMapTangentSpace:Ot&&m.normalMapType===La,packedNormalMap:Ot&&m.normalMapType===La&&HT(m.normalMap.format),metalnessMap:te,roughnessMap:be,anisotropy:Se,anisotropyMap:At,clearcoat:P,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:vt,diffuseRoughnessMap:yt,dispersion:lt,retroreflection:wt,iridescence:at,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:Ht,sheenColorMap:Nt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Ut,specularIntensityMap:jt,transmission:Et,transmissionMap:X,thicknessMap:mt,gradientMap:Ct,opaque:m.transparent===!1&&m.blending===Gr&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:G,alphaHash:W,combine:m.combine,mapUv:Gt&&u(m.map.channel),aoMapUv:Dt&&u(m.aoMap.channel),lightMapUv:Lt&&u(m.lightMap.channel),bumpMapUv:qt&&u(m.bumpMap.channel),normalMapUv:Ot&&u(m.normalMap.channel),displacementMapUv:le&&u(m.displacementMap.channel),emissiveMapUv:Xt&&u(m.emissiveMap.channel),metalnessMapUv:te&&u(m.metalnessMap.channel),roughnessMapUv:be&&u(m.roughnessMap.channel),anisotropyMapUv:At&&u(m.anisotropyMap.channel),clearcoatMapUv:U&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(m.sheenRoughnessMap.channel),specularMapUv:pt&&u(m.specularMap.channel),specularColorMapUv:Ut&&u(m.specularColorMap.channel),specularIntensityMapUv:jt&&u(m.specularIntensityMap.channel),transmissionMapUv:X&&u(m.transmissionMap.channel),thicknessMapUv:mt&&u(m.thicknessMap.channel),alphaMapUv:O&&u(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ot||Se),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Gt||O),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&Ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Gt&&m.map.isVideoTexture===!0&&De.getTransfer(m.map.colorSpace)===Xe,decodeVideoTextureEmissive:Xt&&m.emissiveMap.isVideoTexture===!0&&De.getTransfer(m.emissiveMap.colorSpace)===Xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===We,flipSided:m.side===zn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let D in m.defines)b.push(D),b.push(m.defines[D]);return m.isRawShaderMaterial===!1&&(g(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function v(m){let b=d[m.type],D;if(b){let R=Gs[b];D=or.clone(R.uniforms)}else D=m.uniforms;return D}function S(m,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new kT(n,b,m,s),c.push(D),h.set(b,D)),D}function y(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function VT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function WT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function v_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function M_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,_,g,x){let v=n[t];return v===void 0?(v={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:g,group:x},n[t]=v):(v.id=d.id,v.object=d,v.geometry=u,v.material=p,v.materialVariant=o(d),v.groupOrder=_,v.renderOrder=d.renderOrder,v.z=g,v.group=x),t++,v}function l(d,u,p,_,g,x,v){v.reversedDepth===!0&&(g=-g);let S=a(d,u,p,_,g,x);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,u,p,_,g,x){let v=a(d,u,p,_,g,x);p.transmission>0?i.unshift(v):p.transparent===!0?s.unshift(v):e.unshift(v)}function h(d,u){e.length>1&&e.sort(d||WT),i.length>1&&i.sort(u||v_),s.length>1&&s.sort(u||v_)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function $T(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new M_,n.set(i,[o])):s>=r.length?(o=new M_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function XT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new St};break;case"SpotLight":e={position:new $,direction:new $,color:new St,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new St,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new St,groundColor:new St};break;case"RectAreaLight":e={color:new St,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function qT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Mt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var YT=0;function ZT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function JT(n){let t=new XT,e=qT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Ve,o=new Ve;function a(c){let h=0,f=0,d=0,u=0,p=0,_=0,g=0,x=0,v=0,S=0,y=0,E=0,M=0,m=0,b=0,D=0;c.sort(ZT);for(let N=0,z=c.length;N<z;N++){let k=c[N],V=k.color,K=k.intensity,nt=k.distance,A=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Wr?A=k.shadow.map.texture:A=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*K,f+=V.g*K,d+=V.b*K;else if(k.isSunLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=A;let F=B.getViewportCount();for(let Y=0;Y<F;Y++)i.sunShadowMatrix[_+Y]=B.getMatrix(Y),i.sunShadowCascade[_+Y]=B._cascadeData[Y];_+=F,p++}i.sun[u]=C,u++}else if(k.isDirectionalLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=A,i.directionalShadowMatrix[g]=k.shadow.matrix,E++}i.directional[g]=C,g++}else if(k.isSpotLight){let C=t.get(k);C.position.setFromMatrixPosition(k.matrixWorld),C.color.copy(V).multiplyScalar(K),C.distance=nt,C.coneCos=Math.cos(k.angle),C.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),C.decay=k.decay,i.spot[v]=C;let B=k.shadow;if(k.map&&(i.spotLightMap[b]=k.map,b++,B.updateMatrices(k),k.castShadow&&D++),i.spotLightMatrix[v]=B.matrix,k.castShadow){let H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=A,m++}v++}else if(k.isRectAreaLight){let C=t.get(k);C.color.copy(V).multiplyScalar(K),C.halfWidth.set(k.width*.5,0,0),C.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=C,S++}else if(k.isPointLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),C.distance=k.distance,C.decay=k.decay,k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=A,i.pointShadowMatrix[x]=k.shadow.matrix,M++}i.point[x]=C,x++}else if(k.isHemisphereLight){let C=t.get(k);C.skyColor.copy(k.color).multiplyScalar(K),C.groundColor.copy(k.groundColor).multiplyScalar(K),i.hemi[y]=C,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Yt.LTC_FLOAT_1,i.rectAreaLTC2=Yt.LTC_FLOAT_2):(i.rectAreaLTC1=Yt.LTC_HALF_1,i.rectAreaLTC2=Yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=S,i.point.length=x,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=u,R.directionalLength=g,R.pointLength=x,R.spotLength=v,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=b,i.version=YT++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,g=0,x=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function b_(n){let t=new JT(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function KT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new b_(n),t.set(s,[a])):r>=o.length?(a=new b_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var jT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,QT=`uniform sampler2D shadow_pass;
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
}`,t2=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],e2=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],S_=new Ve,Ec=new $,pm=new $;function n2(n,t,e){let i=new Dr,s=new Mt,r=new Mt,o=new an,a=new Tu,l=new Au,c={},h=e.maxTextureSize,f={[Hr]:zn,[zn]:Hr,[We]:We},d=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Mt},radius:{value:4}},vertexShader:jT,fragmentShader:QT}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ee(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let x=this.type;this.render=function(M,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===mx&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_o);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(nr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=x!==this.type;k&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(K=>K.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,K=M.length;V<K;V++){let nt=M[V],A=nt.shadow;if(A===void 0){ue("WebGLShadowMap:",nt,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let C=A.getFrameExtents();s.multiply(C),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,A.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||k===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===Ia){if(nt.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Tn(s.x,s.y,{format:Wr,type:Gn,minFilter:Si,magFilter:Si,generateMipmaps:!1}),A.map.texture.name=nt.name+".shadowMap",A.map.depthTexture=new tr(s.x,s.y,Ti),A.map.depthTexture.name=nt.name+".shadowMapDepth",A.map.depthTexture.format=Us,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=vn,A.map.depthTexture.magFilter=vn}else nt.isPointLight?(A.map=new Ac(s.x),A.map.depthTexture=new Hl(s.x,gs)):(A.map=new Tn(s.x,s.y),A.map.depthTexture=new tr(s.x,s.y,gs)),A.map.depthTexture.name=nt.name+".shadowMap",A.map.depthTexture.format=Us,this.type===_o?(A.map.depthTexture.compareFunction=B?em:tm,A.map.depthTexture.minFilter=Si,A.map.depthTexture.magFilter=Si):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=vn,A.map.depthTexture.magFilter=vn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let H=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();nt.isPointLight!==!0&&A.updateMatrices(nt,b);let F=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:b.layers;for(let Y=0;Y<H;Y++){let Z=A.getCamera(Y);if(nt.isPointLight){let q=A.camera,it=A.matrix,ut=nt.distance||q.far;ut!==q.far&&(q.far=ut,q.updateProjectionMatrix()),Ec.setFromMatrixPosition(nt.matrixWorld),q.position.copy(Ec),pm.copy(q.position),pm.add(t2[Y]),q.up.copy(e2[Y]),q.lookAt(pm),q.updateMatrixWorld(),it.makeTranslation(-Ec.x,-Ec.y,-Ec.z),S_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),A._frustum.setFromProjectionMatrix(S_,q.coordinateSystem,q.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(A.map),n.clear());let q=A.getViewport(Y);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(o)}i=A.getFrustum(Y),y(m,b,Z,nt,F,this.type)}A.isPointLightShadow!==!0&&this.type===Ia&&v(A,b),A.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,N)};function v(M,m){let b=t.update(_);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Tn(s.x,s.y,{format:Wr,type:Gn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,b,d,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,b,u,_,null)}function S(M,m,b,D){let R=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=R.uuid,k=m.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let K=V[k];K===void 0&&(K=R.clone(),V[k]=K,m.addEventListener("dispose",E)),R=K}if(R.visible=m.visible,R.wireframe=m.wireframe,D===Ia?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=b}return R}function y(M,m,b,D,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===Ia)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let V=t.update(M),K=M.material;if(Array.isArray(K)){let nt=V.groups;for(let A=0,C=nt.length;A<C;A++){let B=nt[A],H=K[B.materialIndex];if(H&&H.visible){let F=S(M,H,D,N);M.onBeforeShadow(n,M,m,b,V,F,B),n.renderBufferDirect(b,null,V,F,M,B),M.onAfterShadow(n,M,m,b,V,F,B)}}}else if(K.visible){let nt=S(M,K,D,N);M.onBeforeShadow(n,M,m,b,V,nt,null),n.renderBufferDirect(b,null,V,nt,M,null),M.onAfterShadow(n,M,m,b,V,nt,null)}}let k=M.children;for(let V=0,K=k.length;V<K;V++)y(k[V],m,b,D,R,N)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let D=c[b],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function i2(n,t){function e(){let X=!1,mt=new an,Ct=null,O=new an(0,0,0,0);return{setMask:function(G){Ct!==G&&!X&&(n.colorMask(G,G,G,G),Ct=G)},setLocked:function(G){X=G},setClear:function(G,W,et,j,gt){gt===!0&&(G*=j,W*=j,et*=j),mt.set(G,W,et,j),O.equals(mt)===!1&&(n.clearColor(G,W,et,j),O.copy(mt))},reset:function(){X=!1,Ct=null,O.set(-1,0,0,0)}}}function i(){let X=!1,mt=!1,Ct=null,O=null,G=null;return{setReversed:function(W){if(mt!==W){let et=t.get("EXT_clip_control");W?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),mt=W;let j=G;G=null,this.setClear(j)}},getReversed:function(){return mt},setTest:function(W){W?rt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(W){Ct!==W&&!X&&(n.depthMask(W),Ct=W)},setFunc:function(W){if(mt&&(W=Yx[W]),O!==W){switch(W){case ru:n.depthFunc(n.NEVER);break;case ou:n.depthFunc(n.ALWAYS);break;case au:n.depthFunc(n.LESS);break;case ma:n.depthFunc(n.LEQUAL);break;case lu:n.depthFunc(n.EQUAL);break;case cu:n.depthFunc(n.GEQUAL);break;case hu:n.depthFunc(n.GREATER);break;case uu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=W}},setLocked:function(W){X=W},setClear:function(W){G!==W&&(G=W,mt&&(W=1-W),n.clearDepth(W))},reset:function(){X=!1,Ct=null,O=null,G=null,mt=!1}}}function s(){let X=!1,mt=null,Ct=null,O=null,G=null,W=null,et=null,j=null,gt=null;return{setTest:function(xt){X||(xt?rt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(xt){mt!==xt&&!X&&(n.stencilMask(xt),mt=xt)},setFunc:function(xt,Rt,kt){(Ct!==xt||O!==Rt||G!==kt)&&(n.stencilFunc(xt,Rt,kt),Ct=xt,O=Rt,G=kt)},setOp:function(xt,Rt,kt){(W!==xt||et!==Rt||j!==kt)&&(n.stencilOp(xt,Rt,kt),W=xt,et=Rt,j=kt)},setLocked:function(xt){X=xt},setClear:function(xt){gt!==xt&&(n.clearStencil(xt),gt=xt)},reset:function(){X=!1,mt=null,Ct=null,O=null,G=null,W=null,et=null,j=null,gt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],_=null,g=!1,x=null,v=null,S=null,y=null,E=null,M=null,m=null,b=new St(0,0,0),D=0,R=!1,N=null,z=null,k=null,V=null,K=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,C=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=C>=1):B.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=C>=2);let H=null,F={},Y=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),q=new an().fromArray(Y),it=new an().fromArray(Z);function ut(X,mt,Ct,O){let G=new Uint8Array(4),W=n.createTexture();n.bindTexture(X,W),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<Ct;et++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(mt+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return W}let bt={};bt[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(ma),Ot(!1),le(Hp),rt(n.CULL_FACE),Lt(nr);function rt(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function Tt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function $t(X,mt){return X===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===mt&&d[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),d[n.DRAW_FRAMEBUFFER]=mt,d[n.READ_FRAMEBUFFER]=mt,!0):d[X]===mt?!1:(n.bindFramebuffer(X,mt),d[X]=mt,!0)}function Gt(X){return X===n.FRAMEBUFFER&&(X=n.DRAW_FRAMEBUFFER),d[X]||null}function Kt(X,mt){let Ct=p,O=!1;if(X){Ct=u.get(mt),Ct===void 0&&(Ct=[],u.set(mt,Ct));let G=X.textures;if(Ct.length!==G.length||Ct[0]!==n.COLOR_ATTACHMENT0){for(let W=0,et=G.length;W<et;W++)Ct[W]=n.COLOR_ATTACHMENT0+W;Ct.length=G.length,O=!0}}else Ct[0]!==n.BACK&&(Ct[0]=n.BACK,O=!0);O&&n.drawBuffers(Ct)}function oe(X){return _!==X?(n.useProgram(X),_=X,!0):!1}let _t={[yo]:n.FUNC_ADD,[xx]:n.FUNC_SUBTRACT,[_x]:n.FUNC_REVERSE_SUBTRACT};_t[yx]=n.MIN,_t[vx]=n.MAX;let Dt={[Mx]:n.ZERO,[bx]:n.ONE,[Sx]:n.SRC_COLOR,[Wp]:n.SRC_ALPHA,[Cx]:n.SRC_ALPHA_SATURATE,[Ax]:n.DST_COLOR,[Ex]:n.DST_ALPHA,[wx]:n.ONE_MINUS_SRC_COLOR,[$p]:n.ONE_MINUS_SRC_ALPHA,[Rx]:n.ONE_MINUS_DST_COLOR,[Tx]:n.ONE_MINUS_DST_ALPHA,[Ix]:n.CONSTANT_COLOR,[Px]:n.ONE_MINUS_CONSTANT_COLOR,[Lx]:n.CONSTANT_ALPHA,[Dx]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt(X,mt,Ct,O,G,W,et,j,gt,xt){if(X===nr){g===!0&&(Tt(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),X!==gx){if(X!==x||xt!==R){if((v!==yo||E!==yo)&&(n.blendEquation(n.FUNC_ADD),v=yo,E=yo),xt)switch(X){case Gr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFunc(n.ONE,n.ONE);break;case Gp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",X);break}else switch(X){case Gr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Hn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Gp:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vp:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",X);break}S=null,y=null,M=null,m=null,b.set(0,0,0),D=0,x=X,R=xt}return}G=G||mt,W=W||Ct,et=et||O,(mt!==v||G!==E)&&(n.blendEquationSeparate(_t[mt],_t[G]),v=mt,E=G),(Ct!==S||O!==y||W!==M||et!==m)&&(n.blendFuncSeparate(Dt[Ct],Dt[O],Dt[W],Dt[et]),S=Ct,y=O,M=W,m=et),(j.equals(b)===!1||gt!==D)&&(n.blendColor(j.r,j.g,j.b,gt),b.copy(j),D=gt),x=X,R=!1}function qt(X,mt){X.side===We?Tt(n.CULL_FACE):rt(n.CULL_FACE);let Ct=X.side===zn;mt&&(Ct=!Ct),Ot(Ct),X.blending===Gr&&X.transparent===!1?Lt(nr):Lt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let O=X.stencilWrite;a.setTest(O),O&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),te(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(X){N!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),N=X)}function le(X){X!==dx?(rt(n.CULL_FACE),X!==z&&(X===Hp?n.cullFace(n.BACK):X===px?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),z=X}function Xt(X){X!==k&&(A&&n.lineWidth(X),k=X)}function te(X,mt,Ct){X?(rt(n.POLYGON_OFFSET_FILL),(V!==mt||K!==Ct)&&(V=mt,K=Ct,o.getReversed()&&(mt=-mt,Ct=-Ct),n.polygonOffset(mt,Ct))):Tt(n.POLYGON_OFFSET_FILL)}function be(X){X?rt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Se(X){X===void 0&&(X=n.TEXTURE0+nt-1),H!==X&&(n.activeTexture(X),H=X)}function P(X,mt,Ct){Ct===void 0&&(H===null?Ct=n.TEXTURE0+nt-1:Ct=H);let O=F[Ct];O===void 0&&(O={type:void 0,texture:void 0},F[Ct]=O),(O.type!==X||O.texture!==mt)&&(H!==Ct&&(n.activeTexture(Ct),H=Ct),n.bindTexture(X,mt||bt[X]),O.type=X,O.texture=mt)}function vt(){let X=F[H];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(X){de("WebGLState:",X)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(X){de("WebGLState:",X)}}function at(){try{n.texSubImage2D(...arguments)}catch(X){de("WebGLState:",X)}}function Ht(){try{n.texSubImage3D(...arguments)}catch(X){de("WebGLState:",X)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(X){de("WebGLState:",X)}}function At(){try{n.compressedTexSubImage3D(...arguments)}catch(X){de("WebGLState:",X)}}function U(){try{n.texStorage2D(...arguments)}catch(X){de("WebGLState:",X)}}function T(){try{n.texStorage3D(...arguments)}catch(X){de("WebGLState:",X)}}function tt(){try{n.texImage2D(...arguments)}catch(X){de("WebGLState:",X)}}function yt(){try{n.texImage3D(...arguments)}catch(X){de("WebGLState:",X)}}function ft(X){return f[X]!==void 0?f[X]:n.getParameter(X)}function Pt(X,mt){f[X]!==mt&&(n.pixelStorei(X,mt),f[X]=mt)}function Nt(X){q.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),q.copy(X))}function dt(X){it.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),it.copy(X))}function pt(X,mt){let Ct=c.get(mt);Ct===void 0&&(Ct=new WeakMap,c.set(mt,Ct));let O=Ct.get(X);O===void 0&&(O=n.getUniformBlockIndex(mt,X.name),n.uniformBlockBinding(mt,O,O),Ct.set(X,O))}function Ut(X,mt,Ct){let G=c.get(mt).get(X);l[G]!==Ct&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,Ct),l[G]=Ct)}function jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,F={},d={},l={},u=new WeakMap,p=[],_=null,g=!1,x=null,v=null,S=null,y=null,E=null,M=null,m=null,b=new St(0,0,0),D=0,R=!1,N=null,z=null,k=null,V=null,K=null,q.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Tt,bindFramebuffer:$t,getBoundFramebuffer:Gt,drawBuffers:Kt,useProgram:oe,setBlending:Lt,setMaterial:qt,setFlipSided:Ot,setCullFace:le,setLineWidth:Xt,setPolygonOffset:te,setScissorTest:be,activeTexture:Se,bindTexture:P,unbindTexture:vt,compressedTexImage2D:lt,compressedTexImage3D:wt,texImage2D:tt,texImage3D:yt,pixelStorei:Pt,getParameter:ft,updateUBOMapping:pt,uniformBlockBinding:Ut,texStorage2D:U,texStorage3D:T,texSubImage2D:at,texSubImage3D:Ht,compressedTexSubImage2D:Et,compressedTexSubImage3D:At,scissor:Nt,viewport:dt,reset:jt}}function s2(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Mt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(U=>p.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,T){return g?new OffscreenCanvas(U,T):Nl("canvas")}function v(U,T,tt){let yt=1,ft=At(U);if((ft.width>tt||ft.height>tt)&&(yt=tt/Math.max(ft.width,ft.height)),yt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Pt=Math.floor(yt*ft.width),Nt=Math.floor(yt*ft.height);d===void 0&&(d=x(Pt,Nt));let dt=T?x(Pt,Nt):d;return dt.width=Pt,dt.height=Nt,dt.getContext("2d").drawImage(U,0,0,Pt,Nt),ue("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Pt+"x"+Nt+")."),dt}else return"data"in U&&ue("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function S(U){return U.type===Ti&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function y(U){n.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(U,T,tt,yt,ft,Pt=!1){if(U!==null){if(n[U]!==void 0)return n[U];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Nt;yt&&(Nt=t.get("EXT_texture_norm16"),Nt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===n.RED&&(tt===n.FLOAT&&(dt=n.R32F),tt===n.HALF_FLOAT&&(dt=n.R16F),tt===n.UNSIGNED_BYTE&&(dt=n.R8),tt===n.UNSIGNED_SHORT&&Nt&&(dt=Nt.R16_EXT),tt===n.SHORT&&Nt&&(dt=Nt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.R8UI),tt===n.UNSIGNED_SHORT&&(dt=n.R16UI),tt===n.UNSIGNED_INT&&(dt=n.R32UI),tt===n.BYTE&&(dt=n.R8I),tt===n.SHORT&&(dt=n.R16I),tt===n.INT&&(dt=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(dt=n.RG32F),tt===n.HALF_FLOAT&&(dt=n.RG16F),tt===n.UNSIGNED_BYTE&&(dt=n.RG8),tt===n.UNSIGNED_SHORT&&Nt&&(dt=Nt.RG16_EXT),tt===n.SHORT&&Nt&&(dt=Nt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RG8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RG16UI),tt===n.UNSIGNED_INT&&(dt=n.RG32UI),tt===n.BYTE&&(dt=n.RG8I),tt===n.SHORT&&(dt=n.RG16I),tt===n.INT&&(dt=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),tt===n.UNSIGNED_INT&&(dt=n.RGB32UI),tt===n.BYTE&&(dt=n.RGB8I),tt===n.SHORT&&(dt=n.RGB16I),tt===n.INT&&(dt=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),tt===n.UNSIGNED_INT&&(dt=n.RGBA32UI),tt===n.BYTE&&(dt=n.RGBA8I),tt===n.SHORT&&(dt=n.RGBA16I),tt===n.INT&&(dt=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_SHORT&&Nt&&(dt=Nt.RGB16_EXT),tt===n.SHORT&&Nt&&(dt=Nt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),T===n.RGBA){let pt=Pt?Dl:De.getTransfer(ft);tt===n.FLOAT&&(dt=n.RGBA32F),tt===n.HALF_FLOAT&&(dt=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(dt=pt===Xe?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Nt&&(dt=Nt.RGBA16_EXT),tt===n.SHORT&&Nt&&(dt=Nt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function m(U,T){let tt;return U?T===null||T===gs||T===bo?tt=n.DEPTH24_STENCIL8:T===Ti?tt=n.DEPTH32F_STENCIL8:T===Pa&&(tt=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===gs||T===bo?tt=n.DEPTH_COMPONENT24:T===Ti?tt=n.DEPTH_COMPONENT32F:T===Pa&&(tt=n.DEPTH_COMPONENT16),tt}function b(U,T){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==vn&&U.minFilter!==Si?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function D(U){let T=new WeakRef(U);i.get(U).__ref=T,p.add(T),_.register(U,T,T)}function R(U){let T=i.get(U).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function N(U){k(U.target)}function z(U){V(U.target)}function k(U){U.removeEventListener("dispose",N),R(U),nt(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function V(U){U.removeEventListener("dispose",z),R(U),C(U)}function K(){for(let U of p){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):k(T))}p.clear(),f.clear()}function nt(U){let T=i.get(U);if(T.__webglInit===void 0)return;let tt=U.source,yt=u.get(tt);if(yt){let ft=yt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(U),Object.keys(yt).length===0&&u.delete(tt)}i.remove(U)}function A(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let tt=U.source,yt=u.get(tt);delete yt[T.__cacheKey],o.memory.textures--}function C(U){let T=i.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=U.depthTexture;if(tt&&tt.renderTarget===U&&k(tt),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let Pt=0;Pt<T.__webglFramebuffer[ft].length;Pt++)n.deleteFramebuffer(T.__webglFramebuffer[ft][Pt]);else n.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[ft]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let yt=U.textures;for(let ft=0,Pt=yt.length;ft<Pt;ft++){let Nt=i.get(yt[ft]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(yt[ft])}i.remove(U)}let B=0;function H(){B=0}function F(){return B}function Y(U){B=U}function Z(){let U=B;return U>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function q(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function it(U,T){let tt=i.get(U);if(U.isVideoTexture&&Ht(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&tt.__version!==U.version){let yt=U.image;if(yt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(tt,U,T);return}}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function ut(U,T){let tt=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){Lt(tt,U,T);return}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function bt(U,T){let tt=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){Lt(tt,U,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function rt(U,T){let tt=i.get(U);if(U.version>0&&tt.__version!==U.version){qt(tt,U,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}let Tt={[Pr]:n.REPEAT,[Ds]:n.CLAMP_TO_EDGE,[fu]:n.MIRRORED_REPEAT},$t={[vn]:n.NEAREST,[ku]:n.NEAREST_MIPMAP_NEAREST,[qp]:n.NEAREST_MIPMAP_LINEAR,[Si]:n.LINEAR,[Fx]:n.LINEAR_MIPMAP_NEAREST,[Mo]:n.LINEAR_MIPMAP_LINEAR},Gt={[zx]:n.NEVER,[nm]:n.ALWAYS,[Hx]:n.LESS,[tm]:n.LEQUAL,[Gx]:n.EQUAL,[em]:n.GEQUAL,[Vx]:n.GREATER,[Wx]:n.NOTEQUAL};function Kt(U,T){let tt=T.magFilter,yt=T.minFilter;if(T.type===Ti&&T.format!==Us&&T.format!==zs&&t.has("OES_texture_float_linear")===!1&&((tt!==vn||yt!==vn&&yt!==ku)&&es("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=vn,yt=yt!==vn&&yt!==Si&&T.mipmaps.length>0?ku:vn),n.texParameteri(U,n.TEXTURE_WRAP_S,Tt[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,Tt[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,Tt[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,$t[tt]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,$t[yt]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Gt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==qp&&T.minFilter!==Mo||T.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function oe(U,T){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",N),D(T));let yt=T.source,ft=u.get(yt);ft===void 0&&(ft={},u.set(yt,ft));let Pt=q(T);if(Pt!==U.__cacheKey){ft[Pt]===void 0&&(ft[Pt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ft[Pt].usedTimes++;let Nt=ft[U.__cacheKey];Nt!==void 0&&(ft[U.__cacheKey].usedTimes--,Nt.usedTimes===0&&A(T)),U.__cacheKey=Pt,U.__webglTexture=ft[Pt].texture}return tt}function _t(U,T,tt){return Math.floor(Math.floor(U/tt)/T)}function Dt(U,T,tt,yt){let Pt=U.updateRanges;if(Pt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,yt,T.data);else{Pt.sort((jt,X)=>jt.start-X.start);let Nt=0;for(let jt=1;jt<Pt.length;jt++){let X=Pt[Nt],mt=Pt[jt],Ct=X.start+X.count,O=_t(mt.start,T.width,4),G=_t(X.start,T.width,4);mt.start<=Ct+1&&O===G&&_t(mt.start+mt.count-1,T.width,4)===O?X.count=Math.max(X.count,mt.start+mt.count-X.start):(++Nt,Pt[Nt]=mt)}Pt.length=Nt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let jt=0,X=Pt.length;jt<X;jt++){let mt=Pt[jt],Ct=Math.floor(mt.start/4),O=Math.ceil(mt.count/4),G=Ct%T.width,W=Math.floor(Ct/T.width),et=O,j=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,G),e.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,G,W,et,j,tt,yt,T.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function Lt(U,T,tt){let yt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(yt=n.TEXTURE_3D);let ft=oe(U,T),Pt=T.source;e.bindTexture(yt,U.__webglTexture,n.TEXTURE0+tt);let Nt=i.get(Pt);if(Pt.version!==Nt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let j=De.getPrimaries(De.workingColorSpace),gt=T.colorSpace===sr?null:De.getPrimaries(T.colorSpace),xt=T.colorSpace===sr||j===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=v(T.image,!1,s.maxTextureSize);pt=Et(T,pt);let Ut=r.convert(T.format,T.colorSpace),jt=r.convert(T.type),X=M(T.internalFormat,Ut,jt,T.normalized,T.colorSpace,T.isVideoTexture);Kt(yt,T);let mt,Ct=T.mipmaps,O=T.isVideoTexture!==!0,G=Nt.__version===void 0||ft===!0,W=Pt.dataReady,et=b(T,pt);if(T.isDepthTexture)X=m(T.format===zs,T.type),G&&(O?e.texStorage2D(n.TEXTURE_2D,1,X,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,X,pt.width,pt.height,0,Ut,jt,null));else if(T.isDataTexture)if(Ct.length>0){O&&G&&e.texStorage2D(n.TEXTURE_2D,et,X,Ct[0].width,Ct[0].height);for(let j=0,gt=Ct.length;j<gt;j++)mt=Ct[j],O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Ut,jt,mt.data):e.texImage2D(n.TEXTURE_2D,j,X,mt.width,mt.height,0,Ut,jt,mt.data);T.generateMipmaps=!1}else O?(G&&e.texStorage2D(n.TEXTURE_2D,et,X,pt.width,pt.height),W&&Dt(T,pt,Ut,jt)):e.texImage2D(n.TEXTURE_2D,0,X,pt.width,pt.height,0,Ut,jt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,X,Ct[0].width,Ct[0].height,pt.depth);for(let j=0,gt=Ct.length;j<gt;j++)if(mt=Ct[j],T.format!==xs)if(Ut!==null)if(O){if(W)if(T.layerUpdates.size>0){let xt=fm(mt.width,mt.height,T.format,T.type);for(let Rt of T.layerUpdates){let kt=mt.data.subarray(Rt*xt/mt.data.BYTES_PER_ELEMENT,(Rt+1)*xt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Rt,mt.width,mt.height,1,Ut,kt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Ut,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,X,mt.width,mt.height,pt.depth,0,mt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Ut,jt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,X,mt.width,mt.height,pt.depth,0,Ut,jt,mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&G&&e.texStorage2D(n.TEXTURE_2D,et,X,Ct[0].width,Ct[0].height);for(let j=0,gt=Ct.length;j<gt;j++)mt=Ct[j],T.format!==xs?Ut!==null?O?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Ut,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,X,mt.width,mt.height,0,mt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Ut,jt,mt.data):e.texImage2D(n.TEXTURE_2D,j,X,mt.width,mt.height,0,Ut,jt,mt.data)}else if(T.isDataArrayTexture)if(O){if(G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,X,pt.width,pt.height,pt.depth),W)if(T.layerUpdates.size>0){let j=fm(pt.width,pt.height,T.format,T.type);for(let gt of T.layerUpdates){let xt=pt.data.subarray(gt*j/pt.data.BYTES_PER_ELEMENT,(gt+1)*j/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,pt.width,pt.height,1,Ut,jt,xt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Ut,jt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,X,pt.width,pt.height,pt.depth,0,Ut,jt,pt.data);else if(T.isData3DTexture)O?(G&&e.texStorage3D(n.TEXTURE_3D,et,X,pt.width,pt.height,pt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Ut,jt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,X,pt.width,pt.height,pt.depth,0,Ut,jt,pt.data);else if(T.isFramebufferTexture){if(G)if(O)e.texStorage2D(n.TEXTURE_2D,et,X,pt.width,pt.height);else{let j=pt.width,gt=pt.height;for(let xt=0;xt<et;xt++)e.texImage2D(n.TEXTURE_2D,xt,X,j,gt,0,Ut,jt,null),j>>=1,gt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==j){j.appendChild(pt),f.add(T),j.onpaint=kt=>{let ve=kt.changedElements;for(let tn of f)ve.includes(tn.image)&&(tn.needsUpdate=!0)},j.requestPaint();return}let gt;try{gt=j.getElementImageDefaultSize(pt)}catch(kt){if(kt.name!=="InvalidStateError")throw kt;j.requestPaint();return}let xt=Math.ceil(gt.width),Rt=Math.ceil(gt.height);if(xt===0||Rt===0)return;(G||U.__width!==xt||U.__height!==Rt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,xt,Rt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=xt,U.__height=Rt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,pt,{width:xt,height:Rt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Ct.length>0){if(O&&G){let j=At(Ct[0]);e.texStorage2D(n.TEXTURE_2D,et,X,j.width,j.height)}for(let j=0,gt=Ct.length;j<gt;j++)mt=Ct[j],O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Ut,jt,mt):e.texImage2D(n.TEXTURE_2D,j,X,Ut,jt,mt);T.generateMipmaps=!1}else if(O){if(G){let j=At(pt);e.texStorage2D(n.TEXTURE_2D,et,X,j.width,j.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,jt,pt)}else e.texImage2D(n.TEXTURE_2D,0,X,Ut,jt,pt);S(T)&&T.mipmapsAutoUpdate===!0&&y(yt),Nt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function qt(U,T,tt){if(T.image.length!==6)return;let yt=oe(U,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+tt);let Pt=i.get(ft);if(ft.version!==Pt.__version||yt===!0){e.activeTexture(n.TEXTURE0+tt);let Nt=De.getPrimaries(De.workingColorSpace),dt=T.colorSpace===sr?null:De.getPrimaries(T.colorSpace),pt=T.colorSpace===sr||Nt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,jt=T.image[0]&&T.image[0].isDataTexture,X=[];for(let Rt=0;Rt<6;Rt++)!Ut&&!jt?X[Rt]=v(T.image[Rt],!0,s.maxCubemapSize):X[Rt]=jt?T.image[Rt].image:T.image[Rt],X[Rt]=Et(T,X[Rt]);let mt=X[0],Ct=r.convert(T.format,T.colorSpace),O=r.convert(T.type),G=M(T.internalFormat,Ct,O,T.normalized,T.colorSpace),W=T.isVideoTexture!==!0,et=Pt.__version===void 0||yt===!0,j=ft.dataReady,gt=b(T,mt);Kt(n.TEXTURE_CUBE_MAP,T);let xt;if(T.isDepthTexture){if(G=m(T.format===zs,T.type),et)if(W)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,mt.width,mt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,G,mt.width,mt.height,0,Ct,O,null)}else if(Ut){W&&et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,G,mt.width,mt.height);for(let Rt=0;Rt<6;Rt++){xt=X[Rt].mipmaps;for(let kt=0;kt<xt.length;kt++){let ve=xt[kt];T.format!==xs?Ct!==null?W?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt,0,0,ve.width,ve.height,Ct,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt,G,ve.width,ve.height,0,ve.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt,0,0,ve.width,ve.height,Ct,O,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt,G,ve.width,ve.height,0,Ct,O,ve.data)}}}else{if(xt=T.mipmaps,W&&et){xt.length>0&&gt++;let Rt=At(X[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,G,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(jt){W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,X[Rt].width,X[Rt].height,Ct,O,X[Rt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,G,X[Rt].width,X[Rt].height,0,Ct,O,X[Rt].data);for(let kt=0;kt<xt.length;kt++){let tn=xt[kt].image[Rt].image;W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt+1,0,0,tn.width,tn.height,Ct,O,tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt+1,G,tn.width,tn.height,0,Ct,O,tn.data)}}else{W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Ct,O,X[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,G,Ct,O,X[Rt]);for(let kt=0;kt<xt.length;kt++){let ve=xt[kt];W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt+1,0,0,Ct,O,ve.image[Rt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,kt+1,G,Ct,O,ve.image[Rt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Pt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Ot(U,T,tt,yt,ft,Pt){let Nt=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),pt=M(tt.internalFormat,Nt,dt,tt.normalized,tt.colorSpace),Ut=i.get(T),jt=i.get(tt);if(jt.__renderTarget=T,!Ut.__hasExternalTextures){let X=Math.max(1,T.width>>Pt),mt=Math.max(1,T.height>>Pt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,Pt,pt,X,mt,T.depth,0,Nt,dt,null):e.texImage2D(ft,Pt,pt,X,mt,0,Nt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,ft,jt.__webglTexture,0,wt(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,ft,jt.__webglTexture,Pt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(U,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let yt=T.depthTexture,ft=yt&&yt.isDepthTexture?yt.type:null,Pt=m(T.stencilBuffer,ft),Nt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(T),Pt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(T),Pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Pt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,U)}else{let yt=T.textures;for(let ft=0;ft<yt.length;ft++){let Pt=yt[ft],Nt=r.convert(Pt.format,Pt.colorSpace),dt=r.convert(Pt.type),pt=M(Pt.internalFormat,Nt,dt,Pt.normalized,Pt.colorSpace);at(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(T),pt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xt(U,T,tt){let yt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(T.depthTexture);ft.__renderTarget=T;let Pt=yt?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||Pt.width!==T.width||Pt.height!==T.height)&&(Pt.width=T.width,Pt.height=T.height,T.depthTexture.needsUpdate=!0),yt?rt(T.depthTexture,0):it(T.depthTexture,0);let Nt=ft.__webglTexture,dt=wt(T),pt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Ut=T.depthTexture.format===zs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Us)at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,pt,Nt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,pt,Nt,0);else if(T.depthTexture.format===zs)at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,pt,Nt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,pt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(U){let T=i.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let yt=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),yt){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,yt.removeEventListener("dispose",ft)};yt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=yt}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let yt=0;yt<6;yt++)Xt(T.__webglFramebuffer[yt],U,yt);else U.texture.mipmaps.length>0?Xt(T.__webglFramebuffer[0],U,0):Xt(T.__webglFramebuffer,U,0);else if(tt){T.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[yt]),T.__webglDepthbuffer[yt]===void 0)T.__webglDepthbuffer[yt]=n.createRenderbuffer(),le(T.__webglDepthbuffer[yt],U,!1);else{let ft=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Pt)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),le(T.__webglDepthbuffer,U,!1);else{let ft=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Pt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,Pt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(U,T,tt){let yt=i.get(U);T!==void 0&&Ot(yt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&te(U)}function Se(U){let T=U.texture,tt=i.get(U),yt=i.get(T);U.addEventListener("dispose",z),D(U);let ft=U.textures,Pt=U.isWebGLCubeRenderTarget===!0,Nt=ft.length>1;if(Nt||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=T.version,o.memory.textures++),Pt){tt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){tt.__webglFramebuffer[dt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)tt.__webglFramebuffer[dt][pt]=n.createFramebuffer()}else tt.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)tt.__webglFramebuffer[dt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let dt=0,pt=ft.length;dt<pt;dt++){let Ut=i.get(ft[dt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&at(U)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let pt=ft[dt];tt.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[dt]);let Ut=r.convert(pt.format,pt.colorSpace),jt=r.convert(pt.type),X=M(pt.internalFormat,Ut,jt,pt.normalized,pt.colorSpace,U.isXRRenderTarget===!0),mt=wt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,X,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),le(tt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(tt.__webglFramebuffer[dt][pt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Ot(tt.__webglFramebuffer[dt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let dt=0,pt=ft.length;dt<pt;dt++){let Ut=ft[dt],jt=i.get(Ut),X=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(X=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,jt.__webglTexture),Kt(X,Ut),Ot(tt.__webglFramebuffer,U,Ut,n.COLOR_ATTACHMENT0+dt,X,0),S(Ut)&&y(X)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,yt.__webglTexture),Kt(dt,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(tt.__webglFramebuffer[pt],U,T,n.COLOR_ATTACHMENT0,dt,pt);else Ot(tt.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,dt,0);S(T)?y(dt):T.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&te(U)}function P(U){let T=U.textures;for(let tt=0,yt=T.length;tt<yt;tt++){let ft=T[tt];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let Pt=E(U),Nt=i.get(ft).__webglTexture;e.bindTexture(Pt,Nt),y(Pt),e.unbindTexture()}}}let vt=[];function lt(U){if(U.samples>0){if(at(U)===!1){let T=U.textures,tt=U.width,yt=U.height,ft=n.COLOR_BUFFER_BIT,Pt=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(U),dt=T.length>1;if(dt)for(let Ut=0;Ut<T.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<T.length;Ut++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let jt=i.get(T[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,jt,0)}n.blitFramebuffer(0,0,tt,yt,0,0,tt,yt,ft,n.NEAREST),l===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+Ut),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&vt.push(Pt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Ut=0;Ut<T.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let jt=i.get(T[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function wt(U){return Math.min(s.maxSamples,U.samples)}function at(U){let T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ht(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function Et(U,T){let tt=U.colorSpace,yt=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==Ll&&tt!==sr&&(De.getTransfer(tt)===Xe?(yt!==xs||ft!==Oi)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",tt)),T}function At(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=H,this.getTextureUnits=F,this.setTextureUnits=Y,this.setTexture2D=it,this.setTexture2DArray=ut,this.setTexture3D=bt,this.setTextureCube=rt,this.rebindTextures=be,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=lt,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=at,this.dispose=K}function r2(n,t){function e(i,s=sr){let r,o=De.getTransfer(s);if(i===Oi)return n.UNSIGNED_BYTE;if(i===Hu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Jp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Yp)return n.BYTE;if(i===Zp)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===zu)return n.INT;if(i===gs)return n.UNSIGNED_INT;if(i===Ti)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===jp)return n.ALPHA;if(i===Qp)return n.RGB;if(i===xs)return n.RGBA;if(i===Us)return n.DEPTH_COMPONENT;if(i===zs)return n.DEPTH_STENCIL;if(i===Vu)return n.RED;if(i===Wu)return n.RED_INTEGER;if(i===Wr)return n.RG;if(i===$u)return n.RG_INTEGER;if(i===Xu)return n.RGBA_INTEGER;if(i===_c||i===yc||i===vc||i===Mc)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===_c)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===_c)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qu||i===Yu||i===Zu||i===Ju)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===qu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Zu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ju)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ku||i===ju||i===Qu||i===tf||i===ef||i===bc||i===nf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ku||i===ju)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Qu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===tf)return r.COMPRESSED_R11_EAC;if(i===ef)return r.COMPRESSED_SIGNED_R11_EAC;if(i===bc)return r.COMPRESSED_RG11_EAC;if(i===nf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sf||i===rf||i===of||i===af||i===lf||i===cf||i===hf||i===uf||i===ff||i===df||i===pf||i===mf||i===gf||i===xf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===of)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===af)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===hf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===uf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ff)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===df)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===pf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===mf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===gf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===xf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_f||i===yf||i===vf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_f)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Mf||i===bf||i===Sc||i===Sf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Mf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var o2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a2=`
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

}`,bm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Gl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new jn({vertexShader:o2,fragmentShader:a2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new On(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Sm=class extends Fs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",g=new bm,x={},v=e.getContextAttributes(),S=null,y=null,E=[],M=[],m=new Mt,b=null,D=null,R=new di;R.viewport=new an;let N=new di;N.viewport=new an;let z=[R,N],k=new Bu,V=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=E[q];return it===void 0&&(it=new ya,E[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=E[q];return it===void 0&&(it=new ya,E[q]=it),it.getGripSpace()},this.getHand=function(q){let it=E[q];return it===void 0&&(it=new ya,E[q]=it),it.getHandSpace()};function nt(q){let it=M.indexOf(q.inputSource);if(it===-1)return;let ut=E[it];ut!==void 0&&(ut.update(q.inputSource,q.frame,c||o),ut.dispatchEvent({type:q.type,data:q.inputSource}))}function A(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",C);for(let q=0;q<E.length;q++){let it=M[q];it!==null&&(M[q]=null,E[q].disconnect(it))}V=null,K=null,g.reset();for(let q in x)delete x[q];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",A),s.addEventListener("inputsourceschange",C),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,bt=null,rt=null;v.depth&&(rt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=v.stencil?zs:Us,bt=v.stencil?bo:gs);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Tt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Tn(d.textureWidth,d.textureHeight,{format:xs,type:Oi,depthTexture:new tr(d.textureWidth,d.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ut={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Tn(u.framebufferWidth,u.framebufferHeight,{format:xs,type:Oi,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(q){for(let it=0;it<q.removed.length;it++){let ut=q.removed[it],bt=M.indexOf(ut);bt>=0&&(M[bt]=null,E[bt].disconnect(ut))}for(let it=0;it<q.added.length;it++){let ut=q.added[it],bt=M.indexOf(ut);if(bt===-1){for(let Tt=0;Tt<E.length;Tt++)if(Tt>=M.length){M.push(ut),bt=Tt;break}else if(M[Tt]===null){M[Tt]=ut,bt=Tt;break}if(bt===-1)break}let rt=E[bt];rt&&rt.connect(ut)}}function B(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let it=q.near,ut=q.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),k.near=N.near=R.near=it,k.far=N.far=R.far=ut,(V!==k.near||K!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,K=k.far),k.layers.mask=q.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let bt=q.parent,rt=k.cameras;B(k,bt);for(let Tt=0;Tt<rt.length;Tt++)B(rt[Tt],bt);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),H(q,k,bt)};function H(q,it,ut){ut===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(ut.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=lo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(q){return x[q]};let F=null;function Y(q,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let bt=!1;ut.length!==k.cameras.length&&(k.cameras.length=0,bt=!0);for(let Gt=0;Gt<ut.length;Gt++){let Kt=ut[Gt],oe=null;if(u!==null)oe=u.getViewport(Kt);else{let Dt=f.getViewSubImage(d,Kt);oe=Dt.viewport,Gt===0&&(t.setRenderTargetTextures(y,Dt.colorTexture,Dt.depthStencilTexture),t.setRenderTarget(y))}let _t=z[Gt];_t===void 0&&(_t=new di,_t.layers.enable(Gt),_t.viewport=new an,z[Gt]=_t),_t.matrix.fromArray(Kt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Kt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(oe.x,oe.y,oe.width,oe.height),Gt===0&&(k.matrix.copy(_t.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),bt===!0&&k.cameras.push(_t)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let Gt=f.getDepthInformation(ut[0]);Gt&&Gt.isValid&&Gt.texture&&g.init(Gt,s.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let Gt=0;Gt<ut.length;Gt++){let Kt=ut[Gt].camera;if(Kt){let oe=x[Kt];oe||(oe=new Gl,x[Kt]=oe);let _t=f.getCameraImage(Kt);oe.sourceTexture=_t}}}}for(let ut=0;ut<E.length;ut++){let bt=M[ut],rt=E[ut];bt!==null&&rt!==void 0&&rt.update(bt,it,c||o)}F&&F(q,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Z=new w_;Z.setAnimationLoop(Y),this.setAnimationLoop=function(q){F=q},this.dispose=function(){}}},l2=new Ve,N_=new _e;N_.set(-1,0,0,0,1,0,0,0,1);function c2(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,cm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,S,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&u(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),p(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===zn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===zn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),S=v.envMap,y=v.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(l2.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(N_),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===zn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function h2(n,t,e,i){let s={},r={};function o(v,S){let y=S.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,S){let y=s[v.id];y===void 0&&(p(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let S=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(v){let S=s[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,m=y.length;M<m;M++){let b=y[M];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],M,D,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,S,y,E){if(d(v,S,y,E)===!0){let M=v.__offset,m=v.value;if(Array.isArray(m)){let b=0;for(let D=0;D<m.length;D++){let R=m[D],N=_(R,!0);f(R,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function f(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function d(v,S,y,E){let M=v.value,m=S+"_"+y;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let b=E[m],D=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(D=!0);return D}return u(M,E,m)}function u(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let E=S[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,E=16;for(let m=0,b=S.length;m<b;m++){let D=Array.isArray(S[m])?S[m]:[S[m]];for(let R=0,N=D.length;R<N;R++){let z=D[R],k=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(S[m])||Array.isArray(z.value),K=y;for(let A=0,C=k.length;A<C;A++){let B=k[A],H=_(B,V),F=y%E,Y=F%H.boundary,Z=F+Y;y+=Y,Z!==0&&E-Z<H.storage&&(y+=E-Z),A===0&&(K=y),y+=H.storage}let nt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new nt((y-K)/Float32Array.BYTES_PER_ELEMENT),z.__offset=K}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function _(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let S=v.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var u2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hs=null;function f2(){return Hs===null&&(Hs=new kl(u2,16,16,Wr,Gn),Hs.name="DFG_LUT",Hs.minFilter=Si,Hs.magFilter=Si,Hs.wrapS=Ds,Hs.wrapT=Ds,Hs.generateMipmaps=!1,Hs.needsUpdate=!0),Hs}var Cf=class{constructor(t={}){let{canvas:e=$x(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Oi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=u,g=new Set([Xu,$u,Wu]),x=new Set([Oi,gs,Pa,bo,Hu,Gu]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ks,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,k=null,V=null,K=null;this._outputColorSpace=Pn;let nt=0,A=0,C=null,B=-1,H=null,F=new an,Y=new an,Z=null,q=new St(0),it=0,ut=e.width,bt=e.height,rt=1,Tt=null,$t=null,Gt=new an(0,0,ut,bt),Kt=new an(0,0,ut,bt),oe=!1,_t=new Dr,Dt=new xu,Lt=!1,qt=!1,Ot=new Ve,le=new $,Xt=new an,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Se(){return C===null?rt:1}let P=i;function vt(I,Q){return e.getContext(I,Q)}let lt,wt,at,Ht,Et,At,U,T,tt,yt,ft,Pt,Nt,dt,pt,Ut,jt,X,mt,Ct,O,G,W;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),P===null){let Q="webgl2";if(P=vt(Q,I),P===null)throw vt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(I){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),de("WebGLRenderer: "+I.message),I}function et(){lt=new SE(P),lt.init(),O=new r2(P,lt),wt=new fE(P,lt,t,O),at=new i2(P,lt),wt.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),k=P.createFramebuffer(),V=P.createFramebuffer(),K=P.createFramebuffer(),Ht=new TE(P),Et=new VT,At=new s2(P,lt,at,Et,wt,O,Ht),U=new bE(R),T=new Eb(P),G=new hE(P,T),tt=new wE(P,T,Ht,G),yt=new RE(P,tt,T,G,Ht),X=new AE(P,wt,At),pt=new dE(Et),ft=new GT(R,U,lt,wt,G,pt),Pt=new c2(R,Et),Nt=new $T,dt=new KT(lt),jt=new cE(R,U,at,yt,p,l),Ut=new n2(R,yt,wt),W=new h2(P,Ht,wt,at),mt=new uE(P,lt,Ht),Ct=new EE(P,lt,Ht),Ht.programs=ft.programs,R.capabilities=wt,R.extensions=lt,R.properties=Et,R.renderLists=Nt,R.shadowMap=Ut,R.state=at,R.info=Ht}_!==Oi&&(D=new IE(_,e.width,e.height,a,s,r));let j=new Sm(R,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=lt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=lt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(I){I===void 0||I===rt||(rt=I,this.setSize(ut,bt,!1))},this.getSize=function(I){return I.set(ut,bt)},this.setSize=function(I,Q,ct=!0){if(j.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=I,bt=Q,e.width=Math.floor(I*rt),e.height=Math.floor(Q*rt),ct===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(ut*rt,bt*rt).floor()},this.setDrawingBufferSize=function(I,Q,ct){ut=I,bt=Q,rt=ct,e.width=Math.floor(I*ct),e.height=Math.floor(Q*ct),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.setEffects=function(I){if(_===Oi){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Q=0;Q<I.length;Q++)if(I[Q].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(Gt)},this.setViewport=function(I,Q,ct,st){I.isVector4?Gt.set(I.x,I.y,I.z,I.w):Gt.set(I,Q,ct,st),at.viewport(F.copy(Gt).multiplyScalar(Se()).round())},this.getScissor=function(I){return I.copy(Kt)},this.setScissor=function(I,Q,ct,st){I.isVector4?Kt.set(I.x,I.y,I.z,I.w):Kt.set(I,Q,ct,st),at.scissor(Y.copy(Kt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){at.setScissorTest(oe=I)},this.setOpaqueSort=function(I){Tt=I},this.setTransparentSort=function(I){$t=I},this.getClearColor=function(I){return I.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor(...arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,ct=!0){let st=0;if(I){let ot=!1;if(C!==null){let Vt=C.texture.format;ot=g.has(Vt)}if(ot){let Vt=C.texture.type,ne=x.has(Vt),Wt=jt.getClearColor(),Zt=jt.getClearAlpha(),ce=Wt.r,xe=Wt.g,Fe=Wt.b;ne?(v[0]=ce,v[1]=xe,v[2]=Fe,v[3]=Zt,P.clearBufferuiv(P.COLOR,0,v)):(S[0]=ce,S[1]=xe,S[2]=Fe,S[3]=Zt,P.clearBufferiv(P.COLOR,0,S))}else st|=P.COLOR_BUFFER_BIT}Q&&(st|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),z=I},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),D!==null&&D.dispose(),jt.dispose(),Nt.dispose(),dt.dispose(),At.dispose(),Et.dispose(),U.dispose(),yt.dispose(),tt.dispose(),G.dispose(),W.dispose(),ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",ai),j.removeEventListener("sessionend",li),he.stop()};function gt(I){I.preventDefault(),Ul("WebGLRenderer: Context Lost."),N=!0}function xt(){Ul("WebGLRenderer: Context Restored."),N=!1;let I=Ht.autoReset,Q=Ut.enabled,ct=Ut.autoUpdate,st=Ut.needsUpdate,ot=Ut.type;et(),Ht.autoReset=I,Ut.enabled=Q,Ut.autoUpdate=ct,Ut.needsUpdate=st,Ut.type=ot}function Rt(I){de("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function kt(I){let Q=I.target;Q.removeEventListener("dispose",kt),ve(Q)}function ve(I){tn(I),Et.remove(I)}function tn(I){let Q=Et.get(I).programs;Q!==void 0&&(Q.forEach(function(ct){ft.releaseProgram(ct)}),(I.isShaderMaterial||I.isNodeMaterial)&&ft.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,ct,st,ot,Vt){Q===null&&(Q=te);let ne=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Wt=tp(I,Q,ct,st,ot);at.setMaterial(st,ne);let Zt=ct.index,ce=1;if(st.wireframe===!0){if(Zt=tt.getWireframeAttribute(ct),Zt===void 0)return;ce=2}let xe=ct.drawRange,Fe=ct.attributes.position,se=xe.start*ce,Le=(xe.start+xe.count)*ce;Vt!==null&&(se=Math.max(se,Vt.start*ce),Le=Math.min(Le,(Vt.start+Vt.count)*ce)),Zt!==null?(se=Math.max(se,0),Le=Math.min(Le,Zt.count)):Fe!=null&&(se=Math.max(se,0),Le=Math.min(Le,Fe.count));let wn=Le-se;if(wn<0||wn===1/0)return;G.setup(ot,st,Wt,ct,Zt);let un,on=mt;if(Zt!==null&&(un=T.get(Zt),on=Ct,on.setIndex(un)),ot.isMesh)st.wireframe===!0?(at.setLineWidth(st.wireframeLinewidth*Se()),on.setMode(P.LINES)):on.setMode(P.TRIANGLES);else if(ot.isLine){let ci=st.linewidth;ci===void 0&&(ci=1),at.setLineWidth(ci*Se()),ot.isLineSegments?on.setMode(P.LINES):ot.isLineLoop?on.setMode(P.LINE_LOOP):on.setMode(P.LINE_STRIP)}else ot.isPoints?on.setMode(P.POINTS):ot.isSprite&&on.setMode(P.TRIANGLES);if(ot.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))on.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let ci=ot._multiDrawStarts,ie=ot._multiDrawCounts,Mi=ot._multiDrawCount,Ze=Zt?T.get(Zt).bytesPerElement:1,eo=Et.get(st).currentProgram.getUniforms();for(let hi=0;hi<Mi;hi++)eo.setValue(P,"_gl_DrawID",hi),on.render(ci[hi]/Ze,ie[hi])}else if(ot.isInstancedMesh)on.renderInstances(se,wn,ot.count);else if(ct.isInstancedBufferGeometry){let ci=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ie=Math.min(ct.instanceCount,ci);on.renderInstances(se,wn,ie)}else on.render(se,wn)};function ni(I,Q,ct,st){z!==null&&I.isNodeMaterial&&z.setObject(st,I),Lt===!0&&pt.setState(I,ct,!1),I.transparent===!0&&I.side===We&&I.forceSinglePass===!1?(I.side=zn,I.needsUpdate=!0,Li(I,Q,st),I.side=Hr,I.needsUpdate=!0,Li(I,Q,st),I.side=We):Li(I,Q,st)}this.compile=function(I,Q,ct=null){ct===null&&(ct=I),z!==null&&z.renderStart(I,Q,ct),M=dt.get(ct),M.init(Q),b.push(M),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(M.pushLight(ot),ot.castShadow&&M.pushShadow(ot))}),I!==ct&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(M.pushLight(ot),ot.castShadow&&M.pushShadow(ot))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),qt=this.localClippingEnabled,Lt=pt.init(this.clippingPlanes,qt),Lt===!0&&pt.setGlobalState(this.clippingPlanes,Q),z!==null&&Ut.render(M.state.shadowsArray,ct,Q);let st=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Vt=ot.material;if(Vt)if(Array.isArray(Vt))for(let ne=0;ne<Vt.length;ne++){let Wt=Vt[ne];ni(Wt,ct,Q,ot),st.add(Wt)}else ni(Vt,ct,Q,ot),st.add(Vt)}),M=b.pop(),z!==null&&z.renderEnd(),st},this.compileAsync=function(I,Q,ct=null){let st=this.compile(I,Q,ct);return new Promise(ot=>{function Vt(){if(st.forEach(function(ne){let Zt=Et.get(ne).currentProgram;(Zt===void 0||Zt.isReady())&&st.delete(ne)}),st.size===0){ot(I);return}setTimeout(Vt,10)}lt.get("KHR_parallel_shader_compile")!==null?Vt():setTimeout(Vt,10)})};let Hi=null;function Pi(I){Hi&&Hi(I)}function ai(){he.stop()}function li(){he.start()}let he=new w_;he.setAnimationLoop(Pi),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(I){Hi=I,j.setAnimationLoop(I),I===null?he.stop():he.start()},j.addEventListener("sessionstart",ai),j.addEventListener("sessionend",li),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(I,Q);let ct=j.enabled===!0&&j.isPresenting===!0,st=D!==null&&(C===null||ct)&&D.begin(R,C);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(Q),Q=j.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,Q,C),M=dt.get(I,b.length),M.init(Q),M.state.textureUnits=At.getTextureUnits(),b.push(M),Ot.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Dt.setFromArrayCamera(Q):_t.setFromProjectionMatrix(Ot,ts,Q.reversedDepth),qt=this.localClippingEnabled,Lt=pt.init(this.clippingPlanes,qt),E=Nt.get(I,m.length),E.init(),m.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let ne=R.xr.getDepthSensingMesh();ne!==null&&ge(ne,Q,-1/0,R.sortObjects)}ge(I,Q,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Tt,$t),be=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,be&&jt.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&pt.beginShadows();let ot=M.state.shadowsArray;if(Ut.render(ot,I,Q),Lt===!0&&pt.endShadows(),(st&&D.hasRenderPass())===!1){let ne=E.opaque,Wt=E.transmissive;if(M.setupLights(),Q.isArrayCamera){let Zt=Q.cameras;if(Wt.length>0)for(let ce=0,xe=Zt.length;ce<xe;ce++){let Fe=Zt[ce];hn(ne,Wt,I,Fe)}be&&jt.render(I);for(let ce=0,xe=Zt.length;ce<xe;ce++){let Fe=Zt[ce];cn(E,I,Fe,Fe.viewport)}}else Wt.length>0&&hn(ne,Wt,I,Q),be&&jt.render(I),cn(E,I,Q)}C!==null&&A===0&&(At.updateMultisampleRenderTarget(C),At.updateRenderTargetMipmap(C)),st&&D.end(R),I.isScene===!0&&I.onAfterRender(R,I,Q),G.resetDefaultState(),B=-1,H=null,b.pop(),b.length>0?(M=b[b.length-1],At.setTextureUnits(M.state.textureUnits),Lt===!0&&pt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,z!==null&&z.renderEnd()};function ge(I,Q,ct,st){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let ne=Q.isArrayCamera?Dt:_t;if(!I.frustumCulled||I.intersectsFrustum(ne)){st&&Xt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let Wt=yt.update(I),Zt=I.material;Zt.visible&&E.push(I,Wt,Zt,ct,Xt.z,null,Q)}}else if(I.isMesh||I.isLine||I.isPoints){let ne=Q.isArrayCamera?Dt:_t;if(!I.frustumCulled||I.intersectsFrustum(ne)){let Wt=yt.update(I),Zt=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Xt.copy(I.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),Xt.copy(Wt.boundingSphere.center)),Xt.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(Zt)){let ce=Wt.groups;for(let xe=0,Fe=ce.length;xe<Fe;xe++){let se=ce[xe],Le=Zt[se.materialIndex];Le&&Le.visible&&E.push(I,Wt,Le,ct,Xt.z,se,Q)}}else Zt.visible&&E.push(I,Wt,Zt,ct,Xt.z,null,Q)}}}let Vt=I.children;for(let ne=0,Wt=Vt.length;ne<Wt;ne++)ge(Vt[ne],Q,ct,st)}function cn(I,Q,ct,st){let{opaque:ot,transmissive:Vt,transparent:ne}=I;M.setupLightsView(ct),Lt===!0&&pt.setGlobalState(R.clippingPlanes,ct),st&&at.viewport(F.copy(st)),ot.length>0&&_n(ot,Q,ct),Vt.length>0&&_n(Vt,Q,ct),ne.length>0&&_n(ne,Q,ct),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function hn(I,Q,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let se=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new Tn(1,1,{generateMipmaps:!0,type:se?Gn:Oi,minFilter:Mo,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Vt=M.state.transmissionRenderTarget[st.id],ne=st.viewport||F;Vt.setSize(ne.z*R.transmissionResolutionScale,ne.w*R.transmissionResolutionScale);let Wt=R.getRenderTarget(),Zt=R.getActiveCubeFace(),ce=R.getActiveMipmapLevel();R.setRenderTarget(Vt),R.getClearColor(q),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),be&&jt.render(ct);let xe=R.toneMapping;R.toneMapping=ks;let Fe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),Lt===!0&&pt.setGlobalState(R.clippingPlanes,st),_n(I,ct,st),At.updateMultisampleRenderTarget(Vt),At.updateRenderTargetMipmap(Vt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Le=0,wn=Q.length;Le<wn;Le++){let un=Q[Le],{object:on,geometry:ci,material:ie,group:Mi}=un;if(ie.side===We&&on.layers.test(st.layers)){let Ze=ie.side;ie.side=zn,ie.needsUpdate=!0,Sn(on,ct,st,ci,ie,Mi),ie.side=Ze,ie.needsUpdate=!0,se=!0}}se===!0&&(At.updateMultisampleRenderTarget(Vt),At.updateRenderTargetMipmap(Vt))}R.setRenderTarget(Wt,Zt,ce),R.setClearColor(q,it),Fe!==void 0&&(st.viewport=Fe),R.toneMapping=xe}function _n(I,Q,ct){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let ot=0,Vt=I.length;ot<Vt;ot++){let ne=I[ot],{object:Wt,geometry:Zt,group:ce}=ne,xe=ne.material;xe.allowOverride===!0&&st!==null&&(xe=st),Wt.layers.test(ct.layers)&&Sn(Wt,Q,ct,Zt,xe,ce)}}function Sn(I,Q,ct,st,ot,Vt){z!==null&&ot.isNodeMaterial&&z.setObject(I,ot),I.onBeforeRender(R,Q,ct,st,ot,Vt),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(R,Q,ct,st,I,Vt),ot.transparent===!0&&ot.side===We&&ot.forceSinglePass===!1?(ot.side=zn,ot.needsUpdate=!0,R.renderBufferDirect(ct,Q,st,ot,I,Vt),ot.side=Hr,ot.needsUpdate=!0,R.renderBufferDirect(ct,Q,st,ot,I,Vt),ot.side=We):R.renderBufferDirect(ct,Q,st,ot,I,Vt),I.onAfterRender(R,Q,ct,st,ot,Vt)}function Un(I){let Q=0;for(let ct of I)ct.texture!==null&&Q++;return Q}function Li(I,Q,ct){Q.isScene!==!0&&(Q=te);let st=Et.get(I),ot=M.state.lights,Vt=M.state.shadowsArray,ne=ot.state.version,Wt=ft.getParameters(I,ot.state,Vt,Q,ct,M.state.lightProbeGridArray),Zt=ft.getProgramCacheKey(Wt),ce=st.programs;st.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Q.environment:null,st.fog=Q.fog;let xe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;st.envMap=U.get(I.envMap||st.environment,xe),st.envMapRotation=st.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,ce===void 0&&(I.addEventListener("dispose",kt),ce=new Map,st.programs=ce,st.programVariants=new Map);let Fe=ce.get(Zt);if(Fe!==void 0){if(st.currentProgram===Fe&&st.lightsStateVersion===ne)return Zo(I,Wt),Fe}else Wt.uniforms=ft.getUniforms(I),z!==null&&I.isNodeMaterial&&z.build(I,ct,Wt),I.onBeforeCompile(Wt,R),Fe=ft.acquireProgram(Wt,Zt),ce.set(Zt,Fe),st.uniforms=Wt.uniforms;let se=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(se.clippingPlanes=pt.uniform),Zo(I,Wt),st.needsLights=Y1(I),st.lightsStateVersion=ne,st.needsLights&&(se.ambientLightColor.value=ot.state.ambient,se.sunLights.value=ot.state.sun,se.sunLightShadows.value=ot.state.sunShadow,se.directionalLights.value=ot.state.directional,se.directionalLightShadows.value=ot.state.directionalShadow,se.spotLights.value=ot.state.spot,se.spotLightShadows.value=ot.state.spotShadow,se.rectAreaLights.value=ot.state.rectArea,se.ltc_1.value=ot.state.rectAreaLTC1,se.ltc_2.value=ot.state.rectAreaLTC2,se.pointLights.value=ot.state.point,se.pointLightShadows.value=ot.state.pointShadow,se.hemisphereLights.value=ot.state.hemi,se.sunShadowMatrix.value=ot.state.sunShadowMatrix,se.sunShadowCascade.value=ot.state.sunShadowCascade,se.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,se.spotLightMatrix.value=ot.state.spotLightMatrix,se.spotLightMap.value=ot.state.spotLightMap,se.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Un(M.state.lightProbeGridArray),st.currentProgram=Fe,st.uniformsList=null,Fe}function ii(I,Q,ct,st,ot){let Vt=Et.get(I),ne=Vt.currentProgram.id+","+st+","+ot,Wt=Vt.programVariants.get(ne);return Wt===void 0?(Wt=Li(I,Q,ct),Vt.programVariants.set(ne,Wt)):(Vt.currentProgram=Wt,Vt.uniformsList=null,Vt.outputColorSpace=st,Vt.toneMapping=ot),Wt}function Cs(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=Na.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Zo(I,Q){let ct=Et.get(I);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function tp(I,Q,ct,st,ot){Q.isScene!==!0&&(Q=te),At.resetTextureUnits();let Vt=Q.fog,ne=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Q.environment:null,Wt=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:De.workingColorSpace,Zt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,ce=U.get(st.envMap||ne,Zt),xe=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Fe=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),se=!!ct.morphAttributes.position,Le=!!ct.morphAttributes.normal,wn=!!ct.morphAttributes.color,un=ks;st.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(un=R.toneMapping);let on=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ci=on!==void 0?on.length:0,ie=Et.get(st),Mi=M.state.lights;if(Lt===!0&&(qt===!0||I!==H)){let fn=I===H&&st.id===B;pt.setState(st,I,fn)}let Ze=!1,eo=!1;st.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==Mi.state.version||ot.isBatchedMesh&&ie.batching===!1||!ot.isBatchedMesh&&ie.batching===!0||ot.isBatchedMesh&&ie.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ie.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ie.instancing===!1||!ot.isInstancedMesh&&ie.instancing===!0||ot.isSkinnedMesh&&ie.skinning===!1||!ot.isSkinnedMesh&&ie.skinning===!0||ot.isInstancedMesh&&ie.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ie.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ie.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ie.instancingMorph===!1&&ot.morphTexture!==null||ie.envMap!==ce||st.fog===!0&&ie.fog!==Vt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==pt.numPlanes||ie.numIntersection!==pt.numIntersection)||ie.vertexAlphas!==xe||ie.vertexTangents!==Fe||ie.morphTargets!==se||ie.morphNormals!==Le||ie.morphColors!==wn||ie.morphTargetsCount!==ci||ie.numLightProbeGrids!==Un(M.state.lightProbeGridArray)?Ze=!0:(ie.outputColorSpace!==Wt||ie.toneMapping!==un)&&(eo=!0):(Ze=!0,ie.__version=st.version);let hi=ie.currentProgram;(Ze===!0||eo===!0)&&(hi=eo===!0?ii(st,Q,ot,Wt,un):Li(st,Q,ot),z&&st.isNodeMaterial&&z.onUpdateProgram(st,hi,ie));let Mh=!1,Tr=!1,no=!1,Ge=hi.getUniforms(),Jn=ie.uniforms;if(at.useProgram(hi.program)&&(Mh=!0,Tr=!0,no=!0),st.id!==B&&(B=st.id,Tr=!0),Mh||H!==I){at.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ge.setValue(P,"projectionMatrix",I.projectionMatrix),Ge.setValue(P,"viewMatrix",I.matrixWorldInverse);let Fn=Ge.map.cameraPosition;Fn!==void 0&&Fn.setValue(P,le.setFromMatrixPosition(I.matrixWorld)),wt.logarithmicDepthBuffer&&Ge.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&Ge.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,Tr=!0,no=!0)}if(ie.needsLights&&(Mi.state.sunShadowMap.length>0&&Ge.setValue(P,"sunShadowMap",Mi.state.sunShadowMap,At),Mi.state.directionalShadowMap.length>0&&Ge.setValue(P,"directionalShadowMap",Mi.state.directionalShadowMap,At),Mi.state.spotShadowMap.length>0&&Ge.setValue(P,"spotShadowMap",Mi.state.spotShadowMap,At),Mi.state.pointShadowMap.length>0&&Ge.setValue(P,"pointShadowMap",Mi.state.pointShadowMap,At)),ot.isSkinnedMesh){Ge.setOptional(P,ot,"bindMatrix"),Ge.setOptional(P,ot,"bindMatrixInverse");let fn=ot.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Ge.setValue(P,"boneTexture",fn.boneTexture,At))}ot.isBatchedMesh&&(Ge.setOptional(P,ot,"batchingTexture"),Ge.setValue(P,"batchingTexture",ot._matricesTexture,At),Ge.setOptional(P,ot,"batchingIdTexture"),Ge.setValue(P,"batchingIdTexture",ot._indirectTexture,At),Ge.setOptional(P,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Ge.setValue(P,"batchingColorTexture",ot._colorsTexture,At));let cs=ct.morphAttributes;if((cs.position!==void 0||cs.normal!==void 0||cs.color!==void 0)&&X.update(ot,ct,hi),(Tr||ie.receiveShadow!==ot.receiveShadow)&&(ie.receiveShadow=ot.receiveShadow,Ge.setValue(P,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Q.environment!==null&&(Jn.envMapIntensity.value=Q.environmentIntensity),Jn.dfgLUT!==void 0&&(Jn.dfgLUT.value=f2()),Tr){if(Ge.setValue(P,"toneMappingExposure",R.toneMappingExposure),ie.needsLights&&q1(Jn,no),Vt&&st.fog===!0&&Pt.refreshFogUniforms(Jn,Vt),Pt.refreshMaterialUniforms(Jn,st,rt,bt,M.state.transmissionRenderTarget[I.id]),ie.needsLights&&ie.numLightProbeGrids>0){let fn=y,Fn=0;for(let Is of M.state.lightProbeGridArray)Is.texture!==null&&(fn.textures[Fn]=Is.texture,fn.min[Fn]=Is.boundingBox.min,fn.max[Fn]=Is.boundingBox.max,fn.resolution[Fn]=Is.resolution,fn.intensity[Fn]=Is.intensity,Fn++);for(let Is in fn)fn[Is].length=Fn;Jn.probesSH.value=fn.textures,Jn.probesMin.value=fn.min,Jn.probesMax.value=fn.max,Jn.probesResolution.value=fn.resolution,Jn.probesIntensity.value=fn.intensity}Na.upload(P,Cs(ie),Jn,At)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Na.upload(P,Cs(ie),Jn,At),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&Ge.setValue(P,"center",ot.center),Ge.setValue(P,"modelViewMatrix",ot.modelViewMatrix),Ge.setValue(P,"normalMatrix",ot.normalMatrix),Ge.setValue(P,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let fn=st.uniformsGroups;for(let Fn=0,Is=fn.length;Fn<Is;Fn++){let bg=fn[Fn];W.update(bg,hi),W.bind(bg,hi)}}return hi}function q1(I,Q){I.ambientLightColor.needsUpdate=Q,I.sunLights.needsUpdate=Q,I.sunLightShadows.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function Y1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Q,ct){let st=Et.get(I);st.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Et.get(I.texture).__webglTexture=Q,Et.get(I.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let ct=Et.get(I);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,ct=0){C=I,nt=Q,A=ct;let st=null,ot=!1,Vt=!1;if(I){let Wt=Et.get(I);if(Wt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,Wt.__webglFramebuffer),F.copy(I.viewport),Y.copy(I.scissor),Z=I.scissorTest,at.viewport(F),at.scissor(Y),at.setScissorTest(Z),B=-1;return}else if(Wt.__webglFramebuffer===void 0)At.setupRenderTarget(I);else if(Wt.__hasExternalTextures)At.rebindTextures(I,Et.get(I.texture).__webglTexture,Et.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let xe=I.depthTexture;if(Wt.__boundDepthTexture!==xe){if(xe!==null&&Et.has(xe)&&(I.width!==xe.image.width||I.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");At.setupDepthRenderbuffer(I)}}let Zt=I.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Vt=!0);let ce=Et.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[Q])?st=ce[Q][ct]:st=ce[Q],ot=!0):I.samples>0&&At.useMultisampledRTT(I)===!1?st=Et.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?st=ce[ct]:st=ce,F.copy(I.viewport),Y.copy(I.scissor),Z=I.scissorTest}else F.copy(Gt).multiplyScalar(rt).round(),Y.copy(Kt).multiplyScalar(rt).round(),Z=oe;if(ct!==0&&(st=k),at.bindFramebuffer(P.FRAMEBUFFER,st)&&at.drawBuffers(I,st),at.viewport(F),at.scissor(Y),at.setScissorTest(Z),ot){let Wt=Et.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Wt.__webglTexture,ct)}else if(Vt){let Wt=Q;for(let Zt=0;Zt<I.textures.length;Zt++){let ce=Et.get(I.textures[Zt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Zt,ce.__webglTexture,ct,Wt)}}else if(I!==null&&ct!==0){let Wt=Et.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Wt.__webglTexture,ct)}B=-1};function Mg(I){let Q=Et.get(I);return(Q.__readFormat!==I.format||Q.__readType!==I.type)&&(Q.__readFormat=I.format,Q.__readType=I.type,Q.__formatReadable=wt.textureFormatReadable(I.format),Q.__typeReadable=wt.textureTypeReadable(I.type)),Q}this.readRenderTargetPixels=function(I,Q,ct,st,ot,Vt,ne,Wt=0){if(!(I&&I.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ne!==void 0&&(Zt=Zt[ne]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt){let ce=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Zt);try{let xe=I.textures[Wt],Fe=xe.format,se=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Wt);let Le=Mg(xe);if(Le.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Le.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-st&&ct>=0&&ct<=I.height-ot&&P.readPixels(Q,ct,st,ot,O.convert(Fe),O.convert(se),Vt)}finally{at.bindFramebuffer(P.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(I,Q,ct,st,ot,Vt,ne,Wt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Et.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ne!==void 0&&(Zt=Zt[ne]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt)if(Q>=0&&Q<=I.width-st&&ct>=0&&ct<=I.height-ot){let ce=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Zt);let xe=I.textures[Wt],Fe=xe.format,se=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Wt);let Le=Mg(xe);if(Le.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Le.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,wn),P.bufferData(P.PIXEL_PACK_BUFFER,Vt.byteLength,P.STREAM_READ),P.readPixels(Q,ct,st,ot,O.convert(Fe),O.convert(se),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(P.READ_FRAMEBUFFER,ce);let un=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await qx(P,un,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,wn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Vt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(wn),P.deleteSync(un),Vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,ct=0){let st=Math.pow(2,-ct),ot=Math.floor(I.image.width*st),Vt=Math.floor(I.image.height*st),ne=Q!==null?Q.x:0,Wt=Q!==null?Q.y:0;At.setTexture2D(I,0),at.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,ct,0,0,ne,Wt,ot,Vt),at.unbindTexture()},this.copyTextureToTexture=function(I,Q,ct=null,st=null,ot=0,Vt=0){let ne,Wt,Zt,ce,xe,Fe,se,Le,wn,un=I.isCompressedTexture?I.mipmaps[Vt]:I.image;if(ct!==null)ne=ct.max.x-ct.min.x,Wt=ct.max.y-ct.min.y,Zt=ct.isBox3?ct.max.z-ct.min.z:1,ce=ct.min.x,xe=ct.min.y,Fe=ct.isBox3?ct.min.z:0;else{let Ge=Math.pow(2,-ot);ne=Math.floor(I.width*Ge),Wt=Math.floor(I.height*Ge),I.isDataArrayTexture?Zt=un.depth:I.isData3DTexture?Zt=Math.floor(un.depth*Ge):Zt=1,ce=0,xe=0,Fe=0}st!==null?(se=st.x,Le=st.y,wn=st.z):(se=0,Le=0,wn=0);let on=O.convert(Q.format),ci=O.convert(Q.type),ie;Q.isData3DTexture?(At.setTexture3D(Q,0),ie=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(At.setTexture2DArray(Q,0),ie=P.TEXTURE_2D_ARRAY):(At.setTexture2D(Q,0),ie=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);let Mi=at.getParameter(P.UNPACK_ROW_LENGTH),Ze=at.getParameter(P.UNPACK_IMAGE_HEIGHT),eo=at.getParameter(P.UNPACK_SKIP_PIXELS),hi=at.getParameter(P.UNPACK_SKIP_ROWS),Mh=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,un.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,un.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,ce),at.pixelStorei(P.UNPACK_SKIP_ROWS,xe),at.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);let Tr=I.isDataArrayTexture||I.isData3DTexture,no=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let Ge=Et.get(I),Jn=Et.get(Q),cs=Et.get(Ge.__renderTarget),fn=Et.get(Jn.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,cs.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let Fn=0;Fn<Zt;Fn++)Tr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(I).__webglTexture,ot,Fe+Fn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Et.get(Q).__webglTexture,Vt,wn+Fn)),P.blitFramebuffer(ce,xe,ce+ne,xe+Wt,se,Le,se+ne,Le+Wt,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||Et.has(I)){let Ge=Et.get(I),Jn=Et.get(Q);at.bindFramebuffer(P.READ_FRAMEBUFFER,V),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,K);for(let cs=0;cs<Zt;cs++)Tr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,ot,Fe+cs):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ge.__webglTexture,ot),no?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Jn.__webglTexture,Vt,wn+cs):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Jn.__webglTexture,Vt),ot!==0?P.blitFramebuffer(ce,xe,ce+ne,xe+Wt,se,Le,se+ne,Le+Wt,P.COLOR_BUFFER_BIT,P.NEAREST):no?P.copyTexSubImage3D(ie,Vt,se,Le,wn+cs,ce,xe,ne,Wt):P.copyTexSubImage2D(ie,Vt,se,Le,ce,xe,ne,Wt);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else no?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(ie,Vt,se,Le,wn,ne,Wt,Zt,on,ci,un.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(ie,Vt,se,Le,wn,un.width,un.height,Zt,on,un.data):P.texSubImage3D(ie,Vt,se,Le,wn,ne,Wt,Zt,on,ci,un):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Vt,se,Le,ne,Wt,on,ci,un.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Vt,se,Le,un.width,un.height,on,un.data):P.texSubImage2D(P.TEXTURE_2D,Vt,se,Le,ne,Wt,on,ci,un);at.pixelStorei(P.UNPACK_ROW_LENGTH,Mi),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ze),at.pixelStorei(P.UNPACK_SKIP_PIXELS,eo),at.pixelStorei(P.UNPACK_SKIP_ROWS,hi),at.pixelStorei(P.UNPACK_SKIP_IMAGES,Mh),Vt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&P.generateMipmap(ie),at.unbindTexture()},this.initRenderTarget=function(I){Et.get(I).__webglFramebuffer===void 0&&At.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?At.setTextureCube(I,0):I.isData3DTexture?At.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?At.setTexture2DArray(I,0):At.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){nt=0,A=0,C=null,at.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ts}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Yi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var L=n=>document.querySelector(n),It=(n,t,e)=>Math.max(t,Math.min(e,n)),Ue=(n,t,e)=>n+(t-n)*e,Be=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),ht={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},wm=new Map;function Lf(n,t){let e=n+JSON.stringify(t||{});return wm.has(e)||wm.set(e,new mi({color:n,flatShading:!0,...t})),wm.get(e)}function _i(n,t,e,i,s=0,r=0,o=0,a){let l=new ee(new An(n,t,e),Lf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function U_(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var F_=n=>{let t=new ms(n);return t.colorSpace=Pn,new we({map:t})},O_="#10141c",B_="#ffffff";function Ba(n,t,e,i=O_,s=B_){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),U_(r.getContext("2d"),0,0,r.height,n,i,s),new ee(new On(t,e),F_(r))}function Df(n){let t=new ee(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function k_(){let n=new Map,t=[];return{sign(e,i,s,r=O_,o=B_){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ee(new On(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())U_(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=F_(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function nn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function mn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Em=null;function is(){if(Em)return Em;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Em=new ms(n)}function $r(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=z_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let p=z_(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function z_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Ti:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new en(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var d2=new Float64Array(1),yI=new Int32Array(d2.buffer);var ss={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},G_=6,Tm=20,H_=1.31,p2=-20,m2=36;function g2(n){let t=0,e=0;for(let i of n){for(let s of ss[i].turn||[])t+=s;for(let s of ss[i].climb||[])e+=s}return{h:t,y:e}}function ka(n,t){if(n.length>=Tm)return"The track is as long as it can be.";let{h:e,y:i}=g2([...n,t]);return e>H_?"The road points as far left as it can. Turn right first.":e<-H_?"The road points as far right as it can. Turn left first.":i>m2?"That is as high as the road goes. Add a drop first.":i<p2?"That is as low as the road goes. Add a climb first.":""}function _s(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(ka(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var Rc=(n,t,e)=>`made-${n}${t}${e.join("")}`;function Nf(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=ss[o].turn?.[a]||0,i+=ss[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Uf(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&ss[r].has||ka(t,r)||t.push(r)}return t}var ke={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},W_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},x2={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},_2={ramps:0,tunnels:0},Cm=n=>n==="lesson"?x2:n==="made"?_2:W_[n],$n=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],y2={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},v2={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function Im(n){let t=v2[n]||"rain",e=ke[n],i=y2[t],s=e.dim?.6:1,r=(o,a)=>new St(o).lerp(new St(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new St(o).lerp(new St(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new St(e.ground).lerp(new St(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var Am=n=>new St(n).lerp(new St(791860),.78).getHex(),Pm=n=>({...n,hills:n.hills.map(Am),peak:n.peak&&{...n.peak,color:Am(n.peak.color),top:n.peak.glow?n.peak.top:Am(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),wo=n=>n.storm?Im(n.place):n.night?Pm(ke[n.place]):ke[n.place],$_="2027-01-08",Rm=9;function M2(n){let t=Math.round((Date.parse(n)-Date.parse($_))/864e5),e=Math.floor(t/Rm),i=r=>{let o=nn(mn("places "+r)),a=Object.keys(ke).slice(0,Rm),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%Rm]}function os(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=$n[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=_s(n);if(i){let S=nn(mn(n+"name")),y=Object.keys(ke)[i.place],[E,M]=ke[y].names,m=b=>b[Math.floor(S()*b.length)];return{name:`${m(E)} ${m(M)}`,place:y,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=$_&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=nn(mn(n))(),l=Object.keys(ke).slice(0,s?3:o?9:7),c=r?M2(n):l[Math.floor(a*l.length)],h=nn(mn(n+"name")),[f,d]=ke[c].names,u=S=>S[Math.floor(h()*S.length)],p=`${u(f)} ${u(d)}`,_=Object.keys(W_),g=s?"classic":_[Math.floor(h()*_.length)],x=!s&&h()<.2,v=r&&!x&&nn(mn(n+"night"))()<.25;return{name:p,place:c,layout:g,old:s,mirror:!1,storm:x,night:v,base:n}}function re(n){return $r(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new St(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new en(h,3)),a}))}var Qt=(n,t,e,i=7)=>new si(n,t,e,i),$e=(n,t,e=8)=>new Or(n,t,e),Ft=(n,t,e)=>new An(n,t,e),Bi=(n,t=0)=>new ns(n,t),ar=(n,t)=>{let e=new Bn(n,10,5);return e.scale(1,t/n*2,1),e},V_=(n,t,e,i)=>{let s=new Or(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},b2=(n,t,e)=>{let i=new Ui([new Mt(-n/2,0),new Mt(n/2,0),new Mt(0,t)]),s=new er(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},S2=()=>{let n=new Ui([new Mt(-2.1,0),new Mt(.2,0),new Mt(.2,5.6)]),t=new er(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Vs=new we({vertexColors:!0}),rs=n=>{let t=re(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Ff={woods:()=>[re([[Qt(.3,.45,2),7030572,0,1],[$e(2.7,3.6),2256956,0,3.3],[$e(2.1,3.2),2918471,0,4.9],[$e(1.4,2.6),4629589,0,6.4]]),re([[Qt(.28,.4,2.6),7030572,0,1.3],[new ns(2.1,0),6989882,0,3.9],[new ns(1.5,0),9223234,1.1,4.8],[new ns(1.3,0),5216828,-1.2,3.4]]),re([[new Kn(1.5),9147012,0,.6]])],desert:()=>[re([[Qt(.55,.65,5,8),4160850,0,2.5],[new Bn(.55,8,4),4160850,0,5],[Qt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Qt(.36,.36,1.8),4951388,1.6,3.2],[new Bn(.36,7,4),4951388,1.6,4.1],[Qt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Qt(.33,.33,1.3),4951388,-1.35,3.8]]),re([[Qt(1.9,2.4,3.2,7),11558975,0,1.6],[Qt(1.4,1.75,2.2,7),12875082,.2,4.2],[Qt(1.1,1.3,.7,7),9324084,.2,5.6]]),re([[new Kn(1.6),11888703,0,.5],[new Kn(.8),13206614,1.7,.2]])],highlands:()=>[re([[Qt(.25,.35,1.4),5917252,0,.7],[$e(2.2,4.2,7),3036240,0,3],[$e(1.6,3.2,7),3893344,0,4.9],[$e(.95,2,7),15922943,0,6.2]]),re([[$e(2.6,4.6,5),7831708,0,2.3],[$e(1.15,2,5),16054271,0,3.75]]),re([[new Kn(1.7),9410476,0,.6],[new Kn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Qt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([V_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[re([...n,...t,[Bi(.26),7031340,e(6)-.3,7.45,.2],[Bi(.26),7031340,e(6)+.15,7.4,-.25]]),re([[Bi(1.3,1),5085768,0,.7],[Bi(1,1),7189070,1.1,.5],[Bi(.3),16740241,.3,1.9,.5],[Bi(.26),16765788,1.3,1.4,.3],[Bi(.26),16740241,-.6,1.5,-.6]]),re([[new Kn(1.4),13218956,0,.4],[new Kn(.8),14469538,1.4,.1]])]},city:()=>[re([[Ft(1.8,.8,1.8),5857656,0,.4],[Qt(.16,.2,2.4,6),5522236,0,1.9],[Bi(1.35,1),4164188,0,3.8],[Bi(.9,1),5217644,.8,4.5]]),re([[Qt(.12,.16,6,6),3817560,0,3],[Ft(.5,3.2,1.5),1448492,0,5.2]]),re([[Ft(3.2,1.1,1.3),5660280,0,.5],[Ft(3.4,.2,1.5),8094882,0,1.1]]),rs([[Ft(.6,2.7,.12),16727972,0,5.2,.55],[Ft(.6,2.7,.12),3135743,0,5.2,-.55],[Ft(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[re([[Qt(.26,.42,2.8,6),5980216,0,1.4],[Bi(1.9,1),15967936,0,3.9],[Bi(1.4,1),16368597,1.4,4.3,.4],[Bi(1.35,1),15239854,-1.4,3.6,-.3],[Bi(1.1,1),16504803,.1,5.2,-.5]]),re([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Qt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[$e(.55,1.5,4),9420894,t*1.2,i,e],[$e(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),re([[Ft(1,.3,1),10133664,0,.15],[Qt(.2,.26,1.1,6),9080976,0,.8],[Ft(.8,.16,.8),10133664,0,1.4],[Ft(.14,.5,.14),9080976,.27,1.7,.27],[Ft(.14,.5,.14),9080976,-.27,1.7,.27],[Ft(.14,.5,.14),9080976,.27,1.7,-.27],[Ft(.14,.5,.14),9080976,-.27,1.7,-.27],[$e(.85,.5,4),8225924,0,2.2]]),null,rs([[Ft(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[re([[Qt(.16,.4,4.6,6),2826790,0,2.3],[Qt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Qt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Qt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),re([[Qt(.85,.95,4.6,6),4866896,0,2.3],[Qt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Qt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Qt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),re([[new Kn(1.5),3813432,0,.5],[new Kn(.75),4865092,1.6,.2]]),null,rs([[ar(2.5,.14),16734740,.3,.02],[ar(1.5,.2),16752688,.5,.03]])],moon:()=>[re([[new Kn(1.7),9277854,0,.7],[new Kn(1.05),10725299,1.9,.35,.5],[new Kn(.7),7633030,-1.5,.25,.9]]),re([[$e(.7,3.4,5),5925532,0,1.6],[$e(.5,2.3,5),7044272,.8,1,.3,-.35],[$e(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Kn(.9),7633030,0,.1,.6]]),re([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[$e(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[ar(2.6,.1),5001310,0,.12]]),rs([[$e(.3,1.45,5),8381439,0,2.62],[$e(.2,.9,5),12033023,1.16,1.95,.3,-.35],[$e(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[re([[Qt(.34,.75,6.4,7),6967094,0,3.2],[$e(1,1.3,5),5915184,.4,.5,.3],[ar(3.4,1),2323514,0,6.6],[ar(2.6,.9),3117128,.7,7.6,.4],[ar(1.7,.8),5615694,-.4,8.5,-.3],[Qt(.05,.05,3,4),5216828,2.2,5,.6],[Qt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Qt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),re([[Qt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[V_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[$e(.24,.9,5),16734794,0,2.7]]),re([[Ft(1.5,1.1,1.5),10132614,0,.5],[Qt(.55,.62,2.6,8),11184527,.1,2.2],[Ft(1.4,.4,1.4),9145976,.1,3.6],[Ft(1.1,.8,.9),9145976,1.8,.3,.5,.3],[ar(.95,.2),6266954,.1,3.82],[ar(.8,.16),6266954,1.8,.72,.5]])]},Of={woods:()=>({solid:re([[Qt(2.1,3.3,13,8),15327954,0,6.5],[Qt(2.5,2.5,.5,8),8016440,0,12.8],[$e(2.6,3,8),10829871,0,14.6],[Ft(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ft(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ft(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:re([[Qt(3.4,5,10,8),11031866,0,5],[Qt(2.2,3,6,8),12875082,0,13],[new Kn(4.2),11558975,.4,19],[Qt(4.6,6,8,9),12083778,11,4,-3],[Qt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:re([[Ft(9,4,7),8015412,0,2],[Ft(9.2,.5,7.2),6109734,0,4.1],[b2(10.4,3.6,8.6),15922943,0,4.3],[Ft(1.1,3.4,1.1),7171964,2.8,7,-1],[Ft(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:rs([[Ft(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ft(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:re([[Qt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Qt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Qt(2.3,2.3,.4,12),3095116,0,18.4],[$e(1.7,1.7,12),13184820,0,21.4]]),glow:rs([[Qt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:re([[new kn(13,.35,6,40),8423592,0,17],[Ft(1,19,1),5857656,-4,8.6,1.6,-.42],[Ft(1,19,1),5857656,4,8.6,1.6,.42],[Ft(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ft(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:rs([[new kn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ft(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:re([[Ft(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ft(t,2.4,t),n%2?15852752:15325376,0,e],[$e(t*1.06,1.3,4),4020840,0,e+1.75],[Ft(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Qt(.1,.16,3,5),14066748,0,18]]),glow:rs([0,1,2,3].map(n=>[Ft(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:re([[$e(4.6,22,6),3090224,0,10.5],[$e(3.4,14,6),3879484,5.6,6.6,1.5],[$e(2.8,10,6),2761258,-4.6,4.6,2]]),glow:rs([[ar(7.4,.3),16734740,.6,.1,.6],[Ft(.34,7,.3),16742946,.7,5,3.05,.12],[Ft(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:re([[new Bn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Qt(6.3,6.6,1.2,14),9146790,0,.4],[new Bn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Qt(3.8,4,1,12),9146790,9.4,.3,1.5],[Qt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Bn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Qt(3,3.2,.9,12),9146790,-8.6,.3,2],[Qt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Qt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ft(2.6,.16,.16),10133942,-3,11.5,-6.5],[Qt(.25,.35,5,6),10133942,12.6,2.5,-5],[Qt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:rs([...[-2,-1,0,1,2].map(n=>[Ft(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ft(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ft(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Bi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:re([...[0,1,2,3,4].map(n=>[Ft(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ft(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ft(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ft(4.6,3.4,4.2),10132614,0,16.6],[Ft(5.4,.7,5),11907993,0,18.6],[Ft(1.6,2.4,.3),3095092,0,16.2,2.1],[Qt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Qt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:rs([[$e(.5,1.3,6),16752688,-4.6,2.3,12],[$e(.5,1.3,6),16752688,4.6,2.3,12],[Ft(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},X_=()=>re([[Ft(1.6,.7,4.6),16250094,0,.3],[Ft(1.7,.2,4.7),3108804,0,.62],[Qt(.07,.09,6.4,5),9071176,0,3.8,.3],[S2(),16777215,0,1]]);function q_(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=nn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new ms(n);r.wrapS=r.wrapT=Pr,r.colorSpace=Pn;let o=Object.assign(new mi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new An(l,c+24,h),d=f.attributes.uv,u=f.attributes.normal;for(let _=0;_<d.count;_++)d.setXY(_,u.getY(_)?.01:d.getX(_)*l/16,u.getY(_)?.01:d.getY(_)*(c+24)/32);f.translate(0,c/2-12,0);let p=_=>rs([[Ft(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Ft(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Ft(.3,.35,h+.5),_,l/2+.1,c-.6],[Ft(.3,.35,h+.5),_,-l/2-.1,c-.6],[Ft(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(p)}})}var Y_=52,w2=2.4,E2=1.25,T2=130,Dm=n=>Object.assign(n,{userData:{own:!0}}),A2=new St(1318204),Z_=n=>n.lerp(A2,.86),za=(n,t)=>Dm(new we({map:is(),color:n,transparent:!0,opacity:t,blending:Hn,depthWrite:!1,fog:!1}));function Nm(n){let t=new rc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Ni(Dm(new Ei({map:is(),color:16773590,transparent:!0,blending:Hn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var Lm=null;function Bf(n,t){t&&!n.userData.ahead&&(Lm||={geo:new On(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:za(16773324,.3)},n.add(n.userData.ahead=new ee(Lm.geo,Lm.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function J_(n,t){let e=[],i=t.spokes,s=t.half+w2,r=(v,S,y,E)=>{t.clear(v,S)&&e.push({x:v,z:S,face:Math.atan2(-E,y),lean:0,spin:0,way:0,down:!1})};for(let v of t.rings)for(let S=0,y=Math.round(Math.PI*2*v/Y_/2)*2;S<y;S++){let E=(S+.5)/y*Math.PI*2,M=S%2?1:-1,m=Math.sin(E),b=Math.cos(E);i.every(D=>Math.abs(Math.atan2(Math.sin(E-D),Math.cos(E-D)))*v>20)&&r(m*(v+s*M),b*(v+s*M),m*M,b*M)}for(let v of i)for(let S=44,y=0;S<t.ring-20;S+=Y_,y++){if(t.rings.some(b=>Math.abs(b-S)<20))continue;let E=y%2?1:-1,M=Math.cos(v)*E,m=-Math.sin(v)*E;r(Math.sin(v)*S+M*s,Math.cos(v)*S+m*s,M,m)}let o=(v,S)=>{let y=new pi(v,S,e.length);return y.frustumCulled=!1,n.add(y),y},a=o(re([[Qt(.09,.15,6.4,8),5857914,0,3.2],[Ft(2.3,.12,.12),5857914,-1.1,6.3],[Ft(1,.16,.4),3949398,-2.1,6.27]]),Rn);a.castShadow=!0;let l=o(re([[Ft(.84,.06,.3),16777215,-2.1,6.17]]),Dm(new we({color:t.night?new St(16765066).multiplyScalar(3):15986658}))),c=new On(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,za(16762490,.55)):null,f=new Je,d=new $,u=new $(0,1,0),p=new Di;function _(v,S){f.position.set(v.x,0,v.z),f.scale.setScalar(1),p.setFromAxisAngle(u,v.face),f.quaternion.setFromAxisAngle(d.set(Math.cos(v.way),0,-Math.sin(v.way)),v.lean).multiply(p),f.updateMatrix(),a.setMatrixAt(S,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(v.down?0:1),f.updateMatrix(),l.setMatrixAt(S,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(S,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(_);let g=t.night?Nm(n):null,x=0;return{posts:e,count(){let v=x;return x=0,v},update(v,S){let y=Math.hypot(v.vx,v.vz),E=Math.sin(v.h),M=Math.cos(v.h);e.forEach((m,b)=>{let D=m.x-v.x,R=m.z-v.z,N=Math.abs(D)+Math.abs(R);if(m.down&&m.spin&&(m.spin+=Math.sin(Math.max(.2,m.lean))*9*S,m.lean+=m.spin*S,m.lean>1.53&&(m.lean=1.53,m.spin=m.spin>1.2?-m.spin*.22:0),m.moved=!0),m.down){N>T2*1.4&&(m.down=!1,m.lean=m.spin=0,m.moved=!0);return}if(N>4||y<2||v.y>5)return;let z=Math.max(-1.2,Math.min(1.2,D*E+R*M));Math.hypot(D-E*z,R-M*z)>E2||(Object.assign(m,{down:!0,moved:!0,way:Math.atan2(v.vx,v.vz),spin:1.6+y*.07}),x++,v.vx*=.985,v.vz*=.985)})},frame(v){e.forEach((S,y)=>{S.moved&&(_(S,y),S.moved=!1)}),g?.frame(v)}}}var pe=8,pn=2,Eo=$,Um=200,Xn=(n,t)=>n.bank*It(t,-pe-1,pe+1),K_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function R2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=nn(7),s=o=>(o+pe)/(pe*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new ms(t);return r.wrapS=r.wrapT=Pr,r.colorSpace=Pn,r}var lr=R2(),To=new Fi({color:14673132,metalness:.8,roughness:.38,side:We}),Rn=new mi({vertexColors:!0,flatShading:!0}),Fm=new we({color:new St(16767392).multiplyScalar(2.4)});function Om(n,t){let e=new Oe,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Bn(760,32,40),r=[],o=new St,[a,l,c]=n.sky.map(_=>new St(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let g=h.getY(_);g<110?o.lerpColors(c,l,It(g/110,0,1)):o.lerpColors(l,a,It((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Jt(r,3)),e.add(new ee(s,i(new we({vertexColors:!0,side:zn,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new Eo(190,115,600),d=new Ni(i(new Ei({map:is(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Hn,depthWrite:!1})));d.position.copy(f),d.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(d);let u=new ee(new Fr(30,32),i(new we({color:new St(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let _=0;_<(n.clear?0:12);_++){let g=_/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,S=new Ni(i(new Ei({map:is(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(g)*x,v,Math.cos(g)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let _=[];for(let v=0;v<260;v++){let S=t()*Math.PI*2,y=.25+t()*1.2,E=740;_.push(Math.sin(S)*Math.cos(y)*E,Math.sin(y)*E,Math.cos(S)*Math.cos(y)*E)}let g=new Me;g.setAttribute("position",new Jt(_,3));let x=new Ur(g,i(new Qs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let g=_.getContext("2d"),x=nn(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,m=x()*256;for(let b=0;b<9;b++){let D=b/9*6.283,R=14+x()*32;g.lineTo(M+Math.cos(D)*R*1.3,m+Math.sin(D)*R)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,m=x()*256;g.beginPath(),g.moveTo(M,m),g.quadraticCurveTo(M+24,m-10,M+30+x()*44,m+4),g.stroke()}let v=g.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=v,g.fillRect(0,0,256,256);let S=new ms(_);S.colorSpace=Pn;let y=new Ni(Object.assign(new Ei({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));y.position.set(-190,205,610),y.scale.setScalar(150),e.add(y)}if(n.peak){let{x:_,r:g,h:x,color:v,top:S,glow:y}=n.peak,E=.72,M=R=>new St(R).lerp(c,y?.14:.32),m=(R,N,z,k,V,K=1)=>{let nt=new ee(new si(N,R,k-z,18,1,!0),i(new we({color:y&&K>1?new St(V).multiplyScalar(K):M(V),fog:!1})));nt.position.set(_,(z+k)/2-45,590),e.add(nt)},b=y?26:8,D=R=>g+(b-g)*(1-(1-R)**1.7);for(let R=0;R<6;R++)m(D(R/6),D((R+1)/6),x*R/6,x*(R+1)/6,!y&&(R+1)/6>E?S:v);if(y){m(b-1,b-5,x-1,x+3,S,2.4);let R=new Ni(i(new Ei({map:is(),color:S,fog:!1,transparent:!0,opacity:.55,blending:Hn,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function p(_,g,x,v){let S=[],y=[],E=[],M=[],b=(k,V,K,nt)=>{S.push(Math.sin(k)*K,V,Math.cos(k)*K),y.push(nt.r,nt.g,nt.b)};for(let k=0;k<84;k++){let V=k/84*Math.PI*2,K=V+Math.PI*2/84*(.7+t()*.3),nt=g*(.3+t()**2*.7)-25;b(V,-70,_,v),b(K,-70,_,v),b(K,nt,_,x),b(V,-70,_,v),b(K,nt,_,x),b(V,nt,_,x);for(let A=0;A<9;A++){let C=V+(K-V)*(.12+t()*.76),B=-20+t()*(nt+14);if(B>nt-5)continue;E.push(Math.sin(C)*(_-3),B,Math.cos(C)*(_-3));let H=new St(t()<.7?16765066:t()<.5?8378623:16748496);M.push(H.r,H.g,H.b)}}let D=new Me;D.setAttribute("position",new Jt(S,3)),D.setAttribute("color",new Jt(y,3));let R=new ee(D,i(new we({vertexColors:!0,fog:!1,side:We})));R.frustumCulled=!1,e.add(R);let N=new Me;N.setAttribute("position",new Jt(E,3)),N.setAttribute("color",new Jt(M,3));let z=new Ur(N,i(new Qs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));z.frustumCulled=!1,e.add(z)}return n.hills.forEach((_,g)=>{let x=660-g*55,v=96,S=[],y=[],E=new St(_).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new St(16180978).lerp(c,[.35,.2,.05][g]):null,m=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return p(x,m,E,E.clone().lerp(c,.3));for(let N=0;N<v;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(N*.37+g*2)));for(let N=0;N<v;N++){let z=N/v*Math.PI*2,k=(N+1)/v*Math.PI*2,V=b[N],K=b[(N+1)%v],nt=(F,Y)=>[Math.sin(F)*x,Y,Math.cos(F)*x],A=(F,Y)=>F.forEach((Z,q)=>{S.push(...Z),y.push(Y[q].r,Y[q].g,Y[q].b)}),C=E.clone().lerp(c,.35);A([nt(z,-70),nt(k,-70),nt(k,K-25)],[C,C,E]),A([nt(z,-70),nt(k,K-25),nt(z,V-25)],[C,E,E]);let B=b[(N+v-1)%v],H=k-z;if(M&&V>m*.62&&V>=B&&V>=K){let F=(Y,Z)=>[Math.sin(Y)*(x-2),Z,Math.cos(Y)*(x-2)];A([F(z,V-25),F(z-H*.55,V+(B-V)*.55-25),F(z+H*.55,V+(K-V)*.55-25)],[M,M,M])}}let D=new Me;D.setAttribute("position",new Jt(S,3)),D.setAttribute("color",new Jt(y,3));let R=new ee(D,i(new we({vertexColors:!0,fog:!1,side:We})));R.frustumCulled=!1,e.add(R)}),e}function C2(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([Fm,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let d=h.material.color,u=f.attributes.position.count,p=new Float32Array(u*3);for(let g=0;g<u;g++)p.set([d.r,d.g,d.b],g*3);f.setAttribute("color",new en(p,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let d=new ee($r(f),Rn);d.castShadow=!0,h.add(d),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),d=f.id+"|"+h.material.id;c.has(d)||c.set(d,{into:f,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:d}of c.values())h.add(new ee($r(d),f)),d.forEach(u=>u.dispose())}function Bm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==lr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function j_(n,t){let e=[new Eo(0,0,-60),new Eo(0,0,0),new Eo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=It(i+(n()-.5)*t.bend,-t.limit,t.limit),s=It(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function Q_(n){let{out:t,h:e}=Nf(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Eo(...r))}var ty=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},ey=391;function ny(n){let{base:t,layout:e,mirror:i,pieces:s}=os(n);if(s)return Q_(s);let r=nn(mn(t));for(let o=0;o<ey;o++)r();return ty(j_(r,Cm(e)),i)}function iy(n,t,e){Bm(n,e);let i=new Oe,s=new Oe;i.add(s),n.add(i);let r=new Map,o=(O,G=i)=>{let W=(G===s?"x":"w")+Math.floor(O/Um);if(!r.has(W)){let et=new Oe;et.userData.z=(Math.floor(O/Um)+.5)*Um,G.add(et),r.set(W,et)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:f,base:d,pieces:u}=os(t),p=wo(os(t)),_=Cm(c),g=nn(mn(d)),x=nn(mn(d+"scenery")),v=nn(mn(d+"features"));for(let O=0;O<ey;O++)g();let S=Om(p,x);n.add(S),n.fog=new co(p.fog,p.haze||.0023);let y=u?Q_(u):ty(j_(g,_),f),E=new Ta(y,!1,"centripetal"),M=Math.floor(E.getLength()/pn),m=[];for(let O=0;O<=M;O++){let G=O/M,W=E.getPointAt(G),et=E.getTangentAt(G).setY(0).normalize();m.push({pos:W,t:et,r:new Eo(et.z,0,-et.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<M-3;O++)m[O].curve=Be(Math.atan2(m[O-3].t.x,m[O-3].t.z),Math.atan2(m[O+3].t.x,m[O+3].t.z))/(6*pn);let b=24,D=M-40,R=D-b,N=O=>Math.floor(b+R*O);for(let O=0;O<6&&!_.plain&&!u;O++){let G=N(.08+O*.15+g()*.05);for(let W=G;W<G+30;W++)m[W]&&(m[W].patch=!0)}for(let O=0;O<_.ramps;O++){let G=N(.14+O*.9/_.ramps+g()*.03);for(let W=0;W<8;W++)m[G+W].lift=2.6*(W+1)/8}let z=[],k=O=>{let G=0,W=1/0;return m.forEach((et,j)=>{let gt=(et.pos.x-O.x)**2+(et.pos.z-O.z)**2;gt<W&&(W=gt,G=j)}),G};[...u||""].forEach((O,G)=>{let W=ss[O].has,et=W&&k(y[2+G*3]),j=W&&k(y[5+G*3]),gt=Math.round((et+j)/2);if(W==="ramp")for(let xt=0;xt<8;xt++)m[gt+xt].lift=2.6*(xt+1)/8;if(W==="patch")for(let xt=et+12;xt<j-12;xt++)m[xt].patch=!0;if(W==="tunnel"){z.push({a:et+14,b:j-12});for(let xt=et+14;xt<=j-12;xt++)m[xt].tunnel=!0}}),m.forEach(O=>O.y=O.pos.y+O.lift);let V=O=>m.slice(O-12,O+12).every(G=>!G.lift&&!G.tunnel),K=[1,2,3,4].map(O=>{let G=N(O/5)+10;for(let W=0;u&&W<90;W++){if(V(G+W))return G+W;if(V(G-W))return G-W}return G});for(let O=0;O<60&&!h&&z.length<_.tunnels;O++){let G=N(.07+v()*.8),W=G+34+Math.floor(v()*26);if(!(W>D-40||K.some(et=>et>G-10&&et<W+10)||z.some(et=>G<et.b+70&&W>et.a-70))&&!m.slice(G-14,W+20).some(et=>et.lift||Math.abs(et.curve)>.02)){z.push({a:G,b:W});for(let et=G;et<=W;et++)m[et].tunnel=!0}}let nt=(O,G=0)=>z.some(W=>O>W.a-G&&O<W.b+G),A=[];if(p.river)for(let O=0;O<4;O++){let G=N(.03+O*.24+v()*.05);A.push({from:G,to:Math.min(M-4,G+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let C=(O,G,W)=>W>12&&W<24&&A.some(et=>et.side===G&&O>et.from-3&&O<et.to+3),B=(O,G)=>O.map((W,et)=>{let j=0,gt=0;for(let xt=Math.max(0,et-G);xt<=Math.min(M,et+G);xt++)j+=O[xt],gt++;return j/gt}),H=B(m.map(O=>O.curve),8).map((O,G)=>m.slice(Math.max(0,G-6),G+12).some(W=>W.lift)||G<b+10?0:It(-O*6.5,-.12,.12));B(H,5).forEach((O,G)=>m[G].bank=O);let F=(O,G,W,et,j,gt,xt,Rt=!0,kt=0,ve=M)=>{let tn=[],ni=[],Hi=[],Pi=new St,ai=xt===lr;for(let ge=kt;ge<ve;ge++){let cn=m[ge],hn=m[ge+1],_n=(ii,Cs,Zo)=>[ii.pos.x+ii.r.x*Cs,(gt&&!(hn.lift<cn.lift)?ii.y:ii.pos.y)+Xn(ii,Cs)+Zo,ii.pos.z+ii.r.z*Cs],Sn=[_n(cn,O,W),_n(cn,G,et),_n(hn,G,et),_n(cn,O,W),_n(hn,G,et),_n(hn,O,W)];Pi.set(j(ge));for(let ii of Sn)tn.push(...ii),ni.push(Pi.r,Pi.g,Pi.b);let Un=ge*pn/(pe*2),Li=(ge+1)*pn/(pe*2);Hi.push(0,Un,1,Un,1,Li,0,Un,1,Li,0,Li)}let li=new Me;li.setAttribute("position",new Jt(tn,3)),li.setAttribute("color",new Jt(ni,3)),li.setAttribute("uv",new Jt(Hi,2)),li.computeVertexNormals();let he=new ee(li,xt?.isMaterial?xt:Object.assign(new mi({vertexColors:!0,side:We,map:ai?lr:null}),{userData:{own:!ai}}));ai&&(he.material.userData.own=!0),he.receiveShadow=Rt,he.frustumCulled=!1,i.add(he)},Y=p.storm==="rain"?Object.assign(new Fi({vertexColors:!0,side:We,map:lr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,Z=O=>Y?new St(O).multiplyScalar(.62):O;F(pe,-pe,0,0,O=>Z(m[O].lift?4033535:m[O].patch?p.patch:p.road),!0,Y||lr),F(.16,-.16,.03,.03,O=>O%6<3&&!m[O].patch&&!m[O].lift?16774872:m[O].patch?p.patch:p.road,!0);for(let O of[-1,1]){let G=(et,j,gt,xt,Rt,kt=!0)=>O>0?F(j,et,xt,gt,Rt,kt):F(-et,-j,gt,xt,Rt,kt);G(pe-.5,pe-.2,.035,.035,et=>m[et].patch?p.patch:15922423);let W=et=>et%2?16250094:14689836;G(pe-.05,pe+.2,.02,.18,W),G(pe+.2,pe+.62,.18,.18,W),G(pe+.62,pe+.82,.18,0,W),G(pe+.82,pe+1.3,-.02,-.02,()=>3948359),G(pe+1.3,26,-.05,-3,()=>p.ground,!1),G(26,80,-3,-28,()=>p.ground,!1),G(80,130,-28,-52,()=>p.ground,!1);for(let[et,j]of[[.42,.62],[.74,.94]])F(O*(pe+.98),O*(pe+.98),et,j,()=>16777215,!0,To,!1)}let q=p.sea&&Object.assign(new mo({color:p.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),it=new ee(new On(6e3,6e3),q||Lf(p.ground));it.rotation.x=-Math.PI/2,it.position.set(0,p.sea?p.sea.y:-58,1200),it.userData.keep=!0,i.add(it);let ut=O=>Object.assign(new we({color:new St(p.river.color).multiplyScalar(p.river.glow*O),side:We}),{userData:{own:!0}});for(let{from:O,to:G,side:W}of A){let et=j=>-.05-(j-pe-1.3)/16.7*2.95;F(W*14.5,W*21.5,et(14.5)+.06,et(21.5)+.06,()=>16777215,!1,ut(.55),!1,O,G),F(W*16,W*20,et(16)+.1,et(20)+.1,()=>16777215,!1,ut(1),!1,O,G)}for(let{a:O,b:G}of z){for(let he of[-1,1])F(he*(pe+.8),he*10.6,.01,.01,()=>4870504,!1,null,!0,O,G);let W=12,et=[],j=[],gt=new St,xt=(he,ge,cn,hn,_n,Sn=0)=>{let Un=m[he],Li=ge/W*Math.PI,ii=Math.cos(Li)*(cn+Sn),Cs=Un.pos.y+_n+Math.sin(Li)*(hn+Sn);return[Un.pos.x+Un.r.x*ii,Cs,Un.pos.z+Un.r.z*ii]},Rt=(he,ge,cn,hn,_n)=>{et.push(...he,...ge,...cn,...he,...cn,...hn),gt.set(_n);for(let Sn=0;Sn<6;Sn++)j.push(gt.r,gt.g,gt.b)},kt=Array.from({length:G-O+3},()=>Array.from({length:W+1},()=>v()*2.6)),ve=new St(p.ground).multiplyScalar(p.dim?1.25:.82),tn=ve.clone().multiplyScalar(.86);for(let he=O;he<G;he+=2)for(let ge=0;ge<W;ge++){let cn=Math.min(G,he+2),hn=he-O,_n=cn-O;Rt(xt(he,ge,10.4,9.5,-1.2),xt(he,ge+1,10.4,9.5,-1.2),xt(cn,ge+1,10.4,9.5,-1.2),xt(cn,ge,10.4,9.5,-1.2),hn/2%6<1?9147832:5857919),Rt(xt(he,ge,16,14.5,-4,kt[hn][ge]),xt(he,ge+1,16,14.5,-4,kt[hn][ge+1]),xt(cn,ge+1,16,14.5,-4,kt[_n][ge+1]),xt(cn,ge,16,14.5,-4,kt[_n][ge]),(hn/2+ge)%2?ve:tn)}for(let he of[O,G])for(let ge=0;ge<W;ge++)Rt(xt(he,ge,10.4,9.5,-1.2),xt(he,ge+1,10.4,9.5,-1.2),xt(he,ge+1,16,14.5,-4,kt[he-O][ge+1]),xt(he,ge,16,14.5,-4,kt[he-O][ge]),4870248);let ni=new Me;ni.setAttribute("position",new Jt(et,3)),ni.setAttribute("color",new Jt(j,3)),ni.computeVertexNormals();let Hi=new ee(ni,Object.assign(new mi({vertexColors:!0,side:We}),{userData:{own:!0}}));Hi.castShadow=!0,i.add(Hi);let Pi=[],ai=(he,ge,cn,hn,_n)=>{let Sn=(Zo,tp)=>xt(Zo,tp,_n,_n-.9,-1.2),Un=Sn(he,ge),Li=Sn(he,hn),ii=Sn(cn,hn),Cs=Sn(cn,ge);Pi.push(...Un,...Li,...ii,...Un,...ii,...Cs)};for(let he=O;he<G;he+=2)for(let[ge,cn]of[[2.6,2.7],[W-2.7,W-2.6]])ai(he,ge,Math.min(G,he+2),cn,10.25);for(let he of[O,G]){let ge=m[he],cn=he===O?-.08:.08;for(let hn=0;hn<W;hn++){let _n=Un=>(Un[0]+=ge.t.x*cn,Un[2]+=ge.t.z*cn,Un),Sn=[xt(he,hn,10.4,9.5,-1.2),xt(he,hn+1,10.4,9.5,-1.2),xt(he,hn+1,10.8,9.9,-1.2),xt(he,hn,10.8,9.9,-1.2)].map(_n);Pi.push(...Sn[0],...Sn[1],...Sn[2],...Sn[0],...Sn[2],...Sn[3])}}let li=new Me;li.setAttribute("position",new Jt(Pi,3)),i.add(new ee(li,Object.assign(new we({color:new St(l==="city"?3135743:16763274).multiplyScalar(1.7),side:We}),{userData:{own:!0}})))}let bt=new Je,rt=(O,G,W,{parent:et=i,shadow:j=!1}={})=>{let gt=new Map;for(let xt of W){let Rt=o(xt.v.z,et);gt.has(Rt)||gt.set(Rt,[]),gt.get(Rt).push(xt)}for(let[xt,Rt]of gt){let kt=new pi(O,G,Rt.length);Rt.forEach((ve,tn)=>{bt.position.copy(ve.v),bt.rotation.set(0,ve.rot||0,0),bt.scale.setScalar(ve.sc||1),bt.updateMatrix(),kt.setMatrixAt(tn,bt.matrix)}),kt.castShadow=j,kt.computeBoundingSphere(),xt.add(kt)}},Tt=(O,G,W)=>O.pos.y+Xn(O,W*Math.min(G,pe+1))-(G<26?.05+(G-pe-1.3)/16.7*2.95:G<80?3+(G-26)/54*25:28+(G-80)/50*24),$t=(O,G=pe+5)=>m.every((W,et)=>et%4||(W.pos.x-O.x)**2+(W.pos.z-O.z)**2>(W.tunnel?Math.max(G,21):G)**2),Gt=O=>!p.sea||O.y>p.sea.y+1.5,Kt=[];for(let O=0;O<M;O+=3)for(let G of[-1,1]){if(g()<.25)continue;let W=13+g()*40,et=m[O],j=et.pos.clone().addScaledVector(et.r,G*W);if(!$t(j))continue;j.y=Tt(et,W,G);let gt={v:j,sc:.7+g()*.8,rot:g()*7};Gt(j)&&!C(O,G,W)&&Kt.push(gt)}let[oe,_t,Dt,Lt,qt]=Ff[l](),Ot=Kt.filter((O,G)=>G%5);rt(oe,Rn,Ot.filter((O,G)=>G%3),{shadow:!0}),rt(_t,Rn,Ot.filter((O,G)=>!(G%3)),{shadow:!0}),rt(Dt,Rn,Kt.filter((O,G)=>!(G%5))),Lt&&rt(Lt,Vs,Ot.filter((O,G)=>!(G%3))),qt&&rt(qt,Vs,Kt.filter((O,G)=>!(G%5)));let le=[];for(let O=0;O<M;O+=2)for(let G of[-1,1]){let W=34+x()*60,et=m[O],j=et.pos.clone().addScaledVector(et.r,G*W).addScaledVector(et.t,x()*4);if(!$t(j))continue;j.y=Tt(et,W,G);let gt={v:j,sc:.9+x()*1.1,rot:x()*7};Gt(j)&&!p.towers&&le.push(gt)}if(rt(oe,Rn,le.filter((O,G)=>G%3),{parent:s}),rt(_t,Rn,le.filter((O,G)=>!(G%3)),{parent:s}),Lt&&rt(Lt,Vs,le.filter((O,G)=>!(G%3)),{parent:s}),p.towers){let O=[[],[],[]],G=et=>Math.min(...m.map((j,gt)=>gt%3?1/0:Math.hypot(j.pos.x-et.x,j.pos.z-et.z))),W=[];for(let et=4;et<M;et+=9)for(let j of[-1,1])for(let gt of[25,48,72]){let xt=m[et],Rt=gt+v()*9,kt=xt.pos.clone().addScaledVector(xt.r,j*Rt);if(v()<.12||G(kt)<21||W.some(tn=>(tn.x-kt.x)**2+(tn.z-kt.z)**2<400))continue;kt.y=Tt(xt,Rt,j),W.push(kt);let ve=gt===25?v()<.75?0:1:Math.floor(v()*3);O[ve].push({v:kt,rot:Math.atan2(xt.t.x,xt.t.z),tone:Math.floor(v()*3),far:gt>60})}q_().forEach(({geo:et,material:j,frames:gt},xt)=>{rt(et,j,O[xt].filter(Rt=>!Rt.far)),rt(et,j,O[xt].filter(Rt=>Rt.far),{parent:s}),gt.forEach((Rt,kt)=>rt(Rt,Vs,O[xt].filter(ve=>ve.tone===kt)))})}let Xt=Of[l](),te=[];for(let O=0;O<24&&te.length<3;O++){let G=N(.06+O%3*.3+v()*.24),W=v()<.5?1:-1,et=m[G],j=Xt.off+v()*6,gt=et.pos.clone().addScaledVector(et.r,W*j);gt.y=Tt(et,j,W)-.6,!(!$t(gt,Xt.off-12)||!Gt(gt)||te.some(xt=>xt.v.distanceTo(gt)<250))&&te.push({v:gt,rot:Math.atan2(-et.r.x*W,-et.r.z*W),sc:Xt.grow||1})}if(rt(Xt.solid,Rn,te,{shadow:!0}),Xt.glow&&rt(Xt.glow,Vs,te),p.sea){let O=[];for(let G=10;G<M;G+=26)for(let W of[-1,1]){let et=m[G],j=et.pos.clone().addScaledVector(et.r,W*(105+v()*90));j.y=p.sea.y;let gt={v:j,rot:v()*7,sc:1.2+v()*1.4};$t(j,95)&&O.push(gt)}rt(X_(),Rn,O)}let be=[];for(let O=0;O<M;O+=2)for(let G of[-1,1]){let W=pe+2.4+x()*5,et=m[O],j=et.pos.clone().addScaledVector(et.r,G*W).addScaledVector(et.t,x()*4);j.y=Tt(et,W,G);let gt={v:j,sc:.22+x()*.3,rot:x()*7};!nt(O,3)&&!C(O,G,W)&&be.push(gt)}rt(re([[$e(.9,1.6,5),p.tuft[0],0,.7],[$e(.7,1.1,5),p.tuft[1],.7,.5]]),Rn,be,{parent:s});let Se=[],P=[],vt=[],lt=[];for(let O=8;O<M-4;O+=15){if(nt(O,2))continue;let G=m[O],W=O/15%2<1?1:-1,et=Math.atan2(G.t.x,G.t.z)+(W>0?0:Math.PI),j=G.pos.clone().addScaledVector(G.r,W*(pe+2.1));j.y=G.y-G.lift+Xn(G,W*(pe+1))-.1,Se.push([O,W,3]),lt.push([O,W]),P.push({v:j,rot:et}),vt.push({v:j.clone().addScaledVector(G.r,-W*1.7).add(new Eo(0,6.35,0)),rot:et})}if(rt(re([[Qt(.1,.16,6.5,6),4870236,0,3.25],[Ft(1.9,.1,.1),4870236,-.9,6.5],[Ft(.66,.12,.36),2895928,-1.7,6.46]]),Rn,P),rt(Ft(.5,.07,.26),Fm,vt),p.night){let O=[],G=[],W=pe-.6,et=6;for(let[xt,Rt]of lt)for(let kt=-et;kt<et;kt++){let ve=m[xt+kt],tn=m[xt+kt+1];if(!ve||!tn||ve.tunnel||tn.tunnel)continue;let ni=(ai,li,he)=>{O.push(ai.pos.x+ai.r.x*li,(tn.lift<ve.lift?ai.pos.y:ai.y)+Xn(ai,li)+.05,ai.pos.z+ai.r.z*li),G.push(.5+(li-Rt*4)/22,he)},Hi=.5+kt/(et*2),Pi=.5+(kt+1)/(et*2);ni(ve,W,Hi),ni(ve,-W,Hi),ni(tn,-W,Pi),ni(ve,W,Hi),ni(tn,-W,Pi),ni(tn,W,Pi)}let j=new Me;j.setAttribute("position",new Jt(O,3)),j.setAttribute("uv",new Jt(G,2));let gt=new ee(j,za(16762490,.4));gt.material.side=We,gt.frustumCulled=!1,gt.userData.moving=!0,i.add(gt)}let wt=[];for(let O=0;O<=M;O+=2)for(let G of[-1,1]){let W=m[O],et=W.pos.clone().addScaledVector(W.r,G*(pe+1.04));et.y=(O&&m[O-1].lift>W.lift?W.pos.y:W.y)+Xn(W,G*(pe+1))+.42,wt.push({v:et,rot:Math.atan2(W.t.x,W.t.z)})}rt(Ft(.12,1.06,.16),Lf(5660009),wt);let at=k_(),Ht=(O,G,W,et=7.6)=>{let j=m[O],gt=new Oe,xt=pe+1.7;Se.push([O,1,3],[O,-1,3]);for(let kt of[-xt,xt])_i(.55,et+3,.55,5857648,kt,(et-3)/2,0,gt),_i(1.2,.5,1.2,2764600,kt,.1,0,gt);for(let kt of[et-.2,et+2.1])_i(xt*2+.55,.22,.3,5857648,0,kt,.12,gt);for(let kt=-xt+1.2;kt<xt-1;kt+=2.4){let ve=_i(.12,2.6,.12,7634317,kt,et+.95,.2,gt);ve.rotation.z=Math.round(kt/2.4)%2?.75:-.75}let Rt=at.sign(G,pe*2-1,2.1,"#11141d","#ffffff");Rt.position.set(0,et+.95,-.14),Rt.rotation.y=Math.PI,gt.add(Rt),_i(pe*2-.7,.22,.12,W,0,et+2,-.14,gt),_i(pe*2-.7,.22,.12,W,0,et-.1,-.14,gt);for(let kt of[-6,-2,2,6]){let ve=new ee(new An(.5,.14,.2),Fm);ve.position.set(kt,et-.38,-.1),gt.add(ve)}gt.position.set(j.pos.x,j.y,j.pos.z),gt.lookAt(gt.position.clone().add(j.t)),i.add(gt)};for(let O=150,G=0;O<M-60;O+=190,G++){if(m[O].lift||nt(O,8)||K.some(j=>Math.abs(j-O)<30))continue;let[W,et]=K_[G%K_.length];Ht(O,W,et)}let Et=[],At=[b+6,b+20,D-20,D-6];for(let O of At)for(let G of[-1,1]){let W=m[O],et=new Oe;Se.push([O,G,8]);for(let gt=0;gt<5;gt++)_i(1.7,1+gt*.8,14,gt%2?10134453:8555680,G*gt*1.7,(1+gt*.8)/2,0,et);for(let gt of[-7,0,7])_i(.22,9,.22,5857648,G*8.2,4.5,gt,et);let j=_i(7.6,.24,15,O<b+14?4033535:15025467,G*5,9,0,et);j.rotation.z=G*.12,et.position.copy(W.pos).addScaledVector(W.r,G*(pe+3.6)),et.position.y-=1,et.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(et);for(let gt=0;gt<3;gt++)for(let xt=-6;xt<=6;xt+=1.5){let Rt=W.pos.clone().addScaledVector(W.r,G*(pe+3.6+gt*2)).addScaledVector(W.t,xt+g()*.5);Rt.y=W.pos.y+1+gt,Et.push({v:Rt,sc:1,rot:g()*7,row:gt})}}let U=[15025467,4033535,15906852,15922423].map(O=>re([[Ft(.36,.48,.24),O,0,.24],[new ns(.15,0),13209446,0,.64]])),T=[];for(let O of At)for(let G of[-1,1])for(let W=0;W<5;W++)for(let et=-6.6;et<=6.6;et+=.8){if(x()<.25)continue;let j=m[O],gt=j.pos.clone().addScaledVector(j.r,G*(pe+3.6+W*1.7)).addScaledVector(j.t,et);gt.y=j.pos.y+W*.8,T.push({v:gt,rot:Math.atan2(j.t.x,j.t.z),shirt:Math.floor(x()*4)})}U.forEach((O,G)=>rt(O,Rn,T.filter(W=>W.shirt===G),{parent:G<2?i:s}));let tt=[],yt=[];for(let O=30;O<M-30;O+=4){let G=m[O];if(Math.abs(G.curve)<.014||nt(O,4))continue;let W=G.curve>0?-1:1,et=G.pos.clone().addScaledVector(G.r,W*(pe+2.4));et.y=G.y+Xn(G,W*(pe+1))-.2,tt.push({v:et}),Se.push([O,W,3]),O%12<4&&yt.push({i:O,outside:W})}let ft=()=>{let O=new kn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};rt(re([[ft(),1513759,0,.25],[ft(),15264752,0,.72],[ft(),1513759,0,1.19]]),Rn,tt,{shadow:!0});for(let{i:O,outside:G}of yt){let W=m[O],et=at.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");et.position.copy(W.pos).addScaledVector(W.r,G*(pe+3.3)),et.position.y+=2.2+Xn(W,G*(pe+1)),et.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(et)}let Pt=[Yi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,G=0;O<D-10;O+=85,G++){if(nt(O,6))continue;let W=m[O],et=G%2?1:-1,j=new Oe;_i(.3,4,.3,2764600,-4,2,0,j),_i(.3,4,.3,2764600,4,2,0,j);let gt=at.sign(Pt[G%Pt.length],10,2.8);gt.position.set(0,5.2,-.02),gt.rotation.y=Math.PI,j.add(gt),_i(10.2,3,.1,2764600,0,5.2,.07,j),j.position.copy(W.pos).addScaledVector(W.r,et*(pe+7)),j.position.y-=1.2,j.lookAt(j.position.clone().add(W.t)),i.add(j),Se.push([O,et,5])}Ht(b,Yi.gameName.toUpperCase(),"#3d8bff"),K.forEach((O,G)=>Ht(O,"CHECKPOINT "+(G+1),"#ff7a1a")),Ht(D,"FINISH","#3d8bff");let Nt=(O,G,W,et)=>{let j=m[G];O.position.copy(j.pos).addScaledVector(j.r,W),O.position.y=Math.max(j.y,m[G+2].y)+Xn(j,W)+et,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(j.t.x,j.t.z),Math.atan(j.bank)),i.add(O)},dt=new Ui([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new Mt(...O))),pt=[],Ut=Object.assign(new we({color:new St(3528447).multiplyScalar(2.4),side:We}),{userData:{own:!0}});for(let O=0;O<9;O++){let G=N(.05+O*.105+g()*.03),W=m[G];if(W.lift||m[G+6].lift)continue;let et=It(W.curve*260,-4,4),j=new Oe;for(let gt=0;gt<3;gt++){let xt=new ee(new po(dt),Ut);xt.rotation.x=Math.PI/2,xt.position.z=gt*2-2,j.add(xt)}Nt(j,G,et,.12),pt.push({i:G,x:j.position.x,z:j.position.z})}let jt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(G=>[Ft(.4,.42,.2),G%2?16250094:14689836,-1+G*.4,O,0])),X=[-1,1].flatMap(O=>[[Ft(.14,1.55,.14),2764600,O,.78,.14],[Ft(.3,.1,.8),2764600,O,.05,.14],[Ft(.22,.22,.22),16757279,O,1.66,.14]]),mt=[],Ct=re([...jt,...X]);for(let O=0;O<10&&!_.plain;O++){let G=N(.1+O*.088+g()*.02),W=m[G];if(m.slice(G-25,G+8).some(gt=>gt.lift||gt.tunnel)||K.some(gt=>Math.abs(gt-G)<8))continue;let et=(W.curve>0?-1:W.curve<0||g()<.5?1:-1)*(2.5+g()*3),j=new ee(Ct,Rn);j.castShadow=!0,j.position.copy(W.pos).addScaledVector(W.r,et),j.position.y=W.y+Xn(W,et),j.rotation.y=Math.atan2(W.t.x,W.t.z),j.userData.moving=!0,i.add(j),mt.push({i:G,x:j.position.x,z:j.position.z,y:j.position.y,off:et,mesh:j})}return at.paint(),C2(i,o,[Ut,at.surface]),{id:t,name:a,layout:c,S:m,n:M,start:b,finish:D,cps:K,pads:pt,hazards:mt,tunnels:z,biome:p,biomeName:l,mirror:f,wet:Y,night:!!p.night,lights:p.night?Nm(i):null,beside:Se,world:i,sky:S,extra:s,slices:[...r.values()]}}var kf=[0,45,85,125,165,205],sy=Math.PI*.75,I2=Math.PI*2.25;function zf(n){let t=1;for(;t<kf.length&&n>=kf[t];)t++;let e=kf[t-1],i=kf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function ry(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=zf(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,d=s/2,u=Math.min(i,s)/2-9,p=g=>sy+(I2-sy)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,d,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,v=x<r;t.beginPath(),t.arc(f,d,u,p(x),p(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=p(r);return t.beginPath(),t.moveTo(f+Math.cos(_)*u*.68,d+Math.sin(_)*u*.68),t.lineTo(f+Math.cos(_)*(u+5),d+Math.sin(_)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var km=.621371,P2=3.28084,L2=()=>/-(US|GB|LR)$/i.test(navigator.language||""),cr=ht.get("miles")??L2(),oy=()=>cr;function ay(n){cr=n,ht.set("miles",n)}var zm=()=>cr?"mph":"km/h",Hm=n=>n*(cr?km:1),hr=n=>`${Math.round(Hm(n))} ${zm()}`,as=(n,t=1)=>`${(n*(cr?km:1)).toFixed(t)} ${cr?"miles":"km"}`,Ao=n=>cr?`${+(n*km).toFixed(n<50?1:0)} miles`:`${n} km`,Xr=(n,t=1)=>`${Math.round(n*(cr?P2:1)/t)*t} ${cr?"ft":"m"}`;var Gm=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Cc=["","Bronze","Silver","Gold"],D2=["","\u{1F949}","\u{1F948}","\u{1F947}"],Hf=3528447,N2=11889663,U2=16761375,Vm={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Gm},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:hr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Xr(n)}},Ic=(n,t)=>t==null||!t?0:n.medals.filter(e=>Vm[n.kind].low?t<=e:t>=e).length;function ly(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(F,Y)=>[Math.sin(F)*Y,Math.cos(F)*Y],h=(F,Y,Z,q)=>Array.from({length:q},(it,ut)=>c(Y+(Z-Y)*(ut+1)/q,F)),f=(F,Y,Z,q)=>Array.from({length:q},(it,ut)=>c(s[F],Y+(Z-Y)*(ut+1)/q));function d(F,Y,Z){let q=[],it=F;for(let ut=0;ut<Z;ut++){it+=.2;let bt=c(it,Y);for(let rt=0;rt<40;rt++){let[Tt,$t]=c(it+t.random()*.06,Y+(ut%2?1:-1)*(12+t.random()*34));if(r(Tt,$t,9)){bt=[Tt,$t];break}}q.push(bt)}return q}let u=t.trials({arc:h,spoke:f,wild:d,ring:e,S:s,TURN:l}).map((F,Y)=>({id:`trial${Y}`,kind:"trial",...F}));for(let F of u){let[Y,Z]=F.route[0],[q,it]=F.from,ut=Math.atan2(Y-q,Z-it),bt=[q,it];t:for(let rt=0;rt<60;rt+=4)for(let Tt of F.open?[0,6,-6]:[i+4.5,-i-4.5]){let $t=q-Math.sin(ut)*rt+Math.cos(ut)*Tt,Gt=it-Math.cos(ut)*rt-Math.sin(ut)*Tt;if(r($t,Gt,5)){bt=[$t,Gt];break t}}[F.px,F.pz]=bt,F.h=Math.atan2(Y-F.px,Z-F.pz),F.x=F.px-Math.sin(F.h)*14,F.z=F.pz-Math.cos(F.h)*14}t.zones.forEach(([F,Y,Z=e],q)=>{let[it,ut]=c(F-34/Z,Z);u.push({id:`drift${q}`,kind:"drift",name:t.zoneNames[q],medals:t.driftMedals,from:F,to:Y,r:Z,x:it,z:ut,h:F-34/Z+Math.PI/2});for(let bt of[-i+.5,i-.5])o(Array.from({length:21},(rt,Tt)=>c(F+(Y-F)*Tt/20,Z+bt)),.4,.07,N2);for(let bt of[F,Y])g("DRIFT ZONE",...c(bt,Z),bt+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((F,Y)=>{let[Z,q]=c(F.a,40);u.push({id:`trap${Y}`,kind:"trap",name:t.trapNames[Y],medals:[190,225,245],x:Z,z:q,h:F.a})});{let F=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:F.x-Math.sin(F.dir)*70,z:F.z-Math.cos(F.dir)*70,h:F.dir})}let p=F=>Object.assign(F,{userData:{own:!0}}),_=(F,Y=1)=>p(new we({color:new St(F).multiplyScalar(1.6),transparent:Y<1,opacity:Y,depthWrite:Y>=1,side:We}));function g(F,Y,Z,q,it,ut,bt,rt){let Tt=new Oe,$t=t.steel,Gt=it/2-.3;for(let oe of[-Gt,Gt]){let _t=new ee(new An(rt?.5:.16,ut,rt?.5:.16),$t);_t.position.set(oe,ut/2,0),Tt.add(_t)}let Kt=Ba(F,it,rt?2:1.1,"#11141d",bt);Kt.position.y=ut,Tt.add(Df(Kt)),Tt.position.set(Y,0,Z),Tt.rotation.y=q+Math.PI,n.add(Tt)}let x=new Ql(3.1,4,36),v=new si(.5,.5,26,8,1,!0),S=_(Hf),y=_(Hf,.2);for(let F of u)if(F.kind==="trial"){let Y=new ee(x,S),Z=new ee(v,y);Y.rotation.x=-Math.PI/2,Y.position.set(F.px,.08,F.pz),Z.position.set(F.px,13,F.pz),n.add(Y,Z),g("TIME TRIAL",F.px+Math.sin(F.h)*5,F.pz+Math.cos(F.h)*5,F.h,4.4,3.4,"#35d6ff")}let E=new kn(i-.6,.26,8,40),M=new si(.6,.6,60,8,1,!0),m=[1,.3].map((F,Y)=>{let Z=new Oe,q=_(Hf,F);return Z.add(new ee(E,q)),Y||Z.add(new ee(M,y)),Z.children[0].position.y=1.6,Z.visible=!1,Z.userData.skin=q,n.add(Z),Z});function b(){m.forEach((F,Y)=>{let Z=N&&N.route[z+Y];if(F.visible=!!Z,!Z)return;let q=N.route[z+Y-1]||[N.px,N.pz];F.position.set(Z[0],0,Z[1]),F.rotation.y=Math.atan2(Z[0]-q[0],Z[1]-q[1]),F.userData.skin.color.set(z+Y===N.route.length-1?U2:Hf).multiplyScalar(1.6)})}let D=()=>{let F=ht.get("events"+a);return F&&typeof F=="object"?F:{}},R=F=>F.kind==="trap"?ht.get(`trap${a}${F.id.slice(4)}`):F.kind==="jump"?ht.get("jump"+a):D()[F.id],N=null,z=0,k=0,V=null,K=0,nt=null,A={};function C(){let F=ht.get("eventWins")||{},Y=Object.fromEntries(u.map(Z=>[t.id+"/"+Z.id,Ic(Z,A[Z.id])]).filter(([Z,q])=>q>(F[Z]||0)));Object.keys(Y).length&&ht.set("eventWins",{...F,...Y})}A=Object.fromEntries(u.map(F=>[F.id,R(F)])),C();function B(F,Y){let Z=A[F.id],q=Vm[F.kind],it=!Z||(q.low?Y<Z:Y>Z),ut=Ic(F,Y),bt=Ic(F,Z);it&&((F.kind==="trial"||F.kind==="drift")&&ht.set("events"+a,{...D(),[F.id]:+Y.toFixed(2)}),A[F.id]=Y,C());let rt=ut<3?`${Cc[ut+1]} is ${q.show(F.medals[ut])}`:"";return{text:`${D2[ut]} ${q.show(Y)}${it&&Z?"  NEW BEST":""}`.trim(),more:`${F.name}. ${ut?`${Cc[ut]} medal. `:""}${rt}`,secs:2.4,tone:ut?1040:520,medal:ut,fresh:ut>bt}}let H=()=>{N=null,V=null,b()};return{events:u,stop:H,get target(){return N?{x:N.route[z][0],z:N.route[z][1],name:z===N.route.length-1?"Finish":`Gate ${z+1}`}:null},get line(){if(N){let F=[...N.medals].reverse().find(Y=>k<=Y);return`\u23F1\uFE0F ${Gm(k)}   Gate ${z+1} of ${N.route.length}${F?`   ${Cc[N.medals.indexOf(F)+1]} ${Gm(F)}`:""}`}if(V){let F=V.medals.find(Y=>K<Y);return`\u{1F300} ${Math.round(K)} points${F?`   ${Cc[V.medals.indexOf(F)+1]} ${F}`:"   Gold!"}`}return""},table:()=>u.map(F=>{let Y=A[F.id],Z=Ic(F,Y),q=Vm[F.kind];return{...F,icon:q.icon,word:q.word,medal:Z,best:Y?q.show(Y):"",want:Z<3?`${Cc[Z+1]}: ${q.show(F.medals[Z])}`:"Gold won"}}),won:()=>u.filter(F=>Ic(F,A[F.id])).length,record(F,Y){let Z=u.find(it=>it.id===F);return B(Z,Y)},update(F,Y,Z){if(Z)return null;let q=u.find(Tt=>Tt.kind==="trial"&&Math.hypot(F.x-Tt.px,F.z-Tt.pz)<4.2)||null,it=q&&q!==nt;if(nt=q,it)return N=q,z=0,k=0,V=null,b(),{text:q.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){k+=Y;let[Tt,$t]=N.route[z];if(Math.hypot(F.x-Tt,F.z-$t)<i+1){if(z++,z<N.route.length)return b(),{tone:700+z*20};let Gt=N,Kt=k;return H(),B(Gt,Kt)}return k>N.medals[0]*1.6+8?(H(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let ut=Math.hypot(F.x,F.z),bt=(Math.atan2(F.x,F.z)+l*2)%l,rt=u.find(Tt=>Tt.kind==="drift"&&Math.abs(ut-Tt.r)<i+6&&((bt-Tt.from)%l+l)%l<Tt.to-Tt.from)||null;if(rt&&!V)return V=rt,K=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(V&&rt===V)F.drifting&&!F.air&&(K+=Math.abs(Math.sin(It(F.lead,-1.2,1.2)))*Math.hypot(F.vx,F.vz)*Y*10);else if(V){let Tt=V,$t=K;if(V=null,$t>20)return B(Tt,$t)}return null}}}var cy=3.4,F2=26,hy=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],ys={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},O2={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Wm=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Qt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Gf=(n,t,e)=>[[Ft(1.5,.18,.06),16774088,0,e,n],[Ft(1.5,.18,.06),16726576,0,e,-t]],B2=[()=>re([[Ft(1.8,.62,4),16777215,0,.72],[Ft(1.6,.58,2.2),1778224,0,1.3,-.35],[Ft(1.5,.12,1.8),16777215,0,1.62,-.4],...Gf(2.02,2.02,.78),...Wm(.82,1.25)]),()=>re([[Ft(1.95,1.75,4.6),16777215,0,1.4],[Ft(1.75,.62,.1),1778224,0,1.75,2.3],[Ft(1.99,.5,1),1778224,0,1.75,1.35],...Gf(2.33,2.33,.8),...Wm(.86,1.5)]),()=>re([[Ft(1.9,.6,4.9),16777215,0,.85],[Ft(1.7,.75,1.6),1778224,0,1.45,.45],[Ft(1.6,.12,1.4),16777215,0,1.86,.4],[Ft(1.5,.1,1.9),2764602,0,1.17,-1.4],...Gf(2.47,2.47,.9),...Wm(.86,1.55)])];function uy(n,t,e){let i=Math.PI*2,s=(A,C)=>[Math.sin(A)*C,Math.cos(A)*C],r=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)*A/3);return Array.from({length:H},(F,Y)=>s(C+(B-C)*Y/H,A))},o=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)/3);return Array.from({length:H},(F,Y)=>s(A,C+(B-C)*Y/H))};function a(A){let C=A.length,B=q=>A[(q+C)%C],H=A.map((q,it)=>{let[ut,bt]=B(it-1),[rt,Tt]=B(it+1),$t=Math.hypot(rt-ut,Tt-bt)||1;return[q[0]-(Tt-bt)/$t*cy,q[1]+(rt-ut)/$t*cy]});for(let q=0;q<3;q++)H=H.map((it,ut)=>{let bt=[0,0];for(let rt=-3;rt<=3;rt++){let Tt=H[(ut+rt+C)%C];bt[0]+=Tt[0]/7,bt[1]+=Tt[1]/7}return bt});let F=H.map((q,it)=>Math.hypot(H[(it+1)%C][0]-q[0],H[(it+1)%C][1]-q[1])||.01),Y=H.map((q,it)=>Math.atan2(H[(it+1)%C][0]-q[0],H[(it+1)%C][1]-q[1])),Z=Y.map((q,it)=>Math.abs(Be(Y[(it+C-2)%C],Y[(it+2)%C]))/(F[it]*4));return{pts:H,len:F,h:Y,bend:Z,N:C}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,C)=>{let B=l[C+1]??l[0]+i,H=[...o(A,0,t.ring),...r(t.ring,A,B),...o(B,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,f=new Je,d=21,u=B2.map(A=>{let C=new pi(A(),Rn,d/3);return C.castShadow=!0,C.frustumCulled=!1,n.add(C),C}),p=A=>new On(6,17).rotateX(-Math.PI/2).translate(0,.085,A+8),_=t.night&&za(16773324,.3),g=(A,C,B,H)=>{let F=new pi(A,C,H);return F.instanceMatrix=B,F.frustumCulled=!1,n.add(F),F},x=new Lr(new Float32Array(48),16);if(t.night){let A=Object.assign(new we({vertexColors:!0,color:new St(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([C,B],H)=>{g(re(Gf(C,C,B)),A,u[H].instanceMatrix,d/3),g(p(C),_,u[H].instanceMatrix,d/3)}),g(p(2),_,x,3)}let v=Array.from({length:d},(A,C)=>{let B=C%3,H=Math.floor(C/3),F=c[C%c.length];return u[B].setColorAt(H,new St(hy[Math.floor(h()*hy.length)])),{kind:B,slot:H,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((A,C)=>({rival:A,road:c[C*2%c.length],at:(C+.5)/3*c[C*2%c.length].N,v:0,top:24+C*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),y=[...v,...S],E=(A,C)=>{for(;C>0;){let B=Math.floor(A.at)%A.road.N,H=(1-A.at%1)*A.road.len[B];if(C<H){A.at+=C/A.road.len[B];break}C-=H,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function M(A){let{pts:C,h:B,N:H}=A.road,F=Math.floor(A.at)%H,Y=A.at%1,Z=C[F],q=C[(F+1)%H];A.x=Ue(Z[0],q[0],Y)+A.knock[0],A.z=Ue(Z[1],q[1],Y)+A.knock[1],A.h=B[F]+Be(B[F],B[(F+1)%H])*Y}for(let A of y)M(A);let m=(A,C)=>{let B=Math.floor(A.at),H=99;for(let F=0;F<14;F++)H=Math.min(H,Math.sqrt(C/Math.max(1e-4,A.road.bend[(B+F)%A.road.N])+F*3*14));return H},b=null,D=null,R=4,N=new Oe;{let A=(H,F)=>Object.assign(new we({color:new St(16761375).multiplyScalar(F),transparent:H<1,opacity:H,depthWrite:H>=1,side:We}),{userData:{own:!0}}),C=new ee(new kn(6.4,.26,8,40),A(1,1.6)),B=new ee(new si(.7,.7,70,8,1,!0),A(.22,1.4));C.position.y=1.6,B.position.y=35,N.add(C,B),N.visible=!1,n.add(N)}function z(A){let{road:C}=A,B=[],H=Math.floor(A.at),F=0;for(;B.length<ys.rings;)F+=C.len[H%C.N],H++,F>=ys.length*(B.length+1)/ys.rings&&B.push({x:C.pts[H%C.N][0],z:C.pts[H%C.N][1],h:C.h[H%C.N],after:F});for(let Y of B)Y.after=F-Y.after;b={c:A,count:3,clock:0,route:B,next:0,left:F,mine:F},k(),D={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let k=()=>{let A=b.route[b.next];N.position.set(A.x,0,A.z),N.rotation.y=A.h,N.visible=!0};function V(A){b=null,N.visible=!1,R=ys.rest,D=A||D}function K(A,C,B){let H=b?.c===A&&b.count<=0,F=Math.sin(A.h),Y=Math.cos(A.h);if(H)return Math.min(m(A,52),O2[A.rival.name]*(1-It((b.mine-b.left)/1400,-.05,.07)));let Z=Math.min(A.top,m(A,9));if(b?.c===A)return Math.min(m(A,30),Math.max(Z,Math.min(38,B)));let q=!1;for(let it of[...y,{x:C.x,z:C.z,v:B,h:C.h,me:!0}]){if(it===A||it.size<.5)continue;let ut=it.x-A.x,bt=it.z-A.z,rt=ut*F+bt*Y;if(rt<0||rt>F2||Math.abs(ut*Y-bt*F)>2.3)continue;let Tt=Math.cos(Be(A.h,it.h));!it.me&&Tt<.4||(Z=Math.min(Z,Math.max(0,it.v*Tt)+Math.max(0,rt-8)*.9),it.me&&rt<12&&B<3&&(q=!0))}return A.blocked=q,nt(A,C,B)?0:Z}function nt(A,C,B){if(B<8||A.v<.1&&A.calm||Math.abs(A.x-C.x)>160||Math.abs(A.z-C.z)>160||Math.abs(Math.cos(Be(A.h,Math.atan2(C.vx,C.vz))))>.75)return!1;let H=A.x-C.x,F=A.z-C.z;if(Math.abs(H*C.vz-F*C.vx)/B<4.2)return!1;let Z=Math.max(A.v,7),q=Math.sin(A.h)*Z,it=Math.cos(A.h)*Z;for(let ut=.1;ut<2.1;ut+=.1)if(Math.hypot(H+(q-C.vx)*ut,F+(it-C.vz)*ut)<6.5)return!0;return!1}return{solids:(A,C)=>y.filter(B=>B.size>.9&&Math.abs(B.x-A)<14&&Math.abs(B.z-C)<14).map(B=>({x:B.x,z:B.z,r:1.15,car:B})),bump(A,C,B){A.shove[0]=It(A.shove[0]-C*.9,-2,2),A.shove[1]=It(A.shove[1]-B*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!b)return null;let{x:A,z:C}=b.route[b.next];return{x:A,z:C,name:b.next===ys.rings-1?"Finish":`Ring ${b.next+1}`}},get line(){if(!b)return"";if(b.count>0)return`\u{1F3C1} Duel with ${b.c.rival.name}`;let A=Math.round(b.left-b.mine);return`\u{1F3C1} ${Xr(b.mine,5)} to go, ${A<0?"behind":"ahead"} by ${Xr(Math.abs(A))}`},get busy(){return!!b||R>ys.rest-3},get duel(){return b},cars:v,cruisers:S,get dots(){return e[0].car.visible?S.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return y.filter(A=>A.size>.5)},stop:()=>{b&&V({text:"",more:"Duel called off",tone:300})},summon(A,C){let B=S[A],H=0,F=1e9;return B.road.pts.forEach((Y,Z)=>{let q=(Y[0]-C.x)**2+(Y[1]-C.z)**2;q<F&&(F=q,H=Z)}),B.at=H,M(B),R=0,B},update(A,C,B){let H=Math.hypot(A.vx,A.vz),F=Math.sin(A.h),Y=Math.cos(A.h),Z=!1;for(let it of y){let ut=it.x-A.x,bt=it.z-A.z;if(Math.abs(ut)>20||Math.abs(bt)>20||it.size<.9){it.side=9;continue}let rt=ut*F+bt*Y,Tt=Math.abs(ut*Y-bt*F);it.side>0&&it.side<9&&rt<=0&&Tt<3.5&&Tt>1.9&&!it.calm&&H>27&&H-it.v*Math.cos(Be(A.h,it.h))>14&&(Z=!0),it.side=rt>0?Math.min(8,rt):0,rt<0&&(it.side=-1)}if(b){let it=b,ut=Math.ceil(it.count);if(gate=it.route[it.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),it.mine=off+gate.after,it.count>0)it.count-=C,it.count<=0?D={text:"GO",secs:.8,tone:990}:Math.ceil(it.count)<ut&&(D={text:String(Math.ceil(it.count)),secs:.8,tone:440});else{it.clock+=C;let bt=it.c.rival.name;off<ys.reach&&it.next<ys.rings-1?(it.next++,k(),D={tone:700+it.next*60}):off<ys.reach?V({text:"YOU WIN!",more:`You beat ${bt} by ${Xr(Math.max(1,it.left))}`,secs:2.2,tone:1040,won:!0}):it.left<=0?V({text:`${bt.toUpperCase()} WINS`,more:`You were ${Math.round(it.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||it.clock>90)&&V({text:"",more:`${bt} drove off`,tone:300})}}else if(B){R=Math.max(0,R-C);for(let it of S){let ut=Math.hypot(it.x-A.x,it.z-A.z);if(it.near=!R&&it.size>.9&&ut<ys.near&&H>9&&Math.abs(Be(it.h,A.h))<1?it.near+C:0,it.near>ys.wait){it.near=0,z(it);break}}}let q=D;return D=null,q||(Z?{near:!0}:null)},frame(A,C,B,H,F){let Y=Math.hypot(A.vx,A.vz);for(let Z of y){let q=B(Z)&&!(H&&Z.slot>3),it=Math.hypot(Z.x-A.x,Z.z-A.z);q&&Z.size<.05&&it<60&&C||(Z.size=It(Z.size+(q?1:-1)*C*3,0,1));let ut=K(Z,A,Y),bt=b?.c===Z&&b.count<=0;Z.calm=Math.max(0,(Z.calm||0)-C);let rt=Z.calm&&!bt?Math.min(ut,3):ut;Z.push=It((rt-Z.v)*3,-24,bt?19:6),Z.v=Math.max(0,Z.v+Z.push*C),E(Z,Z.v*C),bt&&(b.left-=Z.v*C);for(let oe of[0,1])Z.shove[oe]*=Math.exp(-C*.9),Z.knock[oe]+=(Z.shove[oe]-Z.knock[oe])*Math.min(1,C*16);let Tt=Z.h;if(M(Z),Z.turn=C?Be(Tt,Z.h)/C:0,Z.blocked&&it<14?(Z.stuck+=C,Z.stuck>1.6&&(Z.stuck=-5,F())):Z.stuck>0?Z.stuck=0:Z.stuck=Math.min(0,Z.stuck+C),!Z.rival){f.position.set(Z.x,0,Z.z),f.rotation.set(0,Z.h,0),f.scale.setScalar(Math.max(.001,Z.size)),f.updateMatrix(),u[Z.kind].setMatrixAt(Z.slot,f.matrix);continue}t.night&&(f.position.set(Z.x,0,Z.z),f.rotation.set(0,Z.h,0),f.scale.setScalar(Math.max(.001,Z.size)),f.updateMatrix(),f.matrix.toArray(x.array,S.indexOf(Z)*16),x.needsUpdate=!0);let{car:$t}=Z.rival,Gt=$t.userData;$t.visible=Z.size>.02,$t.position.set(Z.x,0,Z.z),$t.scale.setScalar(Math.max(.02,Z.size)),$t.rotation.set(0,Z.h,0),Z.rival.v=Z.v,Gt.body.rotation.z=It(Z.v*Z.turn/42,-1,1)*.085,Gt.body.rotation.x=-It(Z.push/36,-1,1)*.065;let Kt=Z.push<-7;Gt.halo.visible=Kt,Gt.brake.emissiveIntensity=Kt?3.4:2;for(let oe of Gt.wheels)oe.spin.rotation.x+=Z.v*C/.52,oe.front&&(oe.hub.rotation.y=It(Z.turn*.5,-.4,.4));for(let oe of Gt.flames)oe.visible=bt&&Z.push>5,oe.visible&&oe.scale.set(1,1,.7+Math.random()*.5)}for(let Z of u)Z.instanceMatrix.needsUpdate=!0;N.children[0].rotation.y+=C*.8}}}var Pc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>re([[Qt(.3,.22,.5,10),16251131,0,-.95],[Qt(.42,.3,.5,10),16251131,0,-.45],[Qt(.2,.42,.8,10),16251131,0,.2],[Qt(.22,.2,.22,10),14689836,0,.64],[new Bn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>re([[Ft(1.24,1.24,1.24),13208906],[Ft(1.3,.16,1.3),10118448,0,.57],[Ft(1.3,.16,1.3),10118448,0,-.57],[Ft(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>re([[Qt(.5,.5,1.3,12),3112182],[Qt(.53,.53,.1,12),16054011,0,.3],[Qt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>re([[$e(.36,1.1,10),16738842],[Qt(.17,.24,.2,10),16777215,0,.1],[Ft(.85,.08,.85),16738842,0,-.51]])}},$m=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),k2={pins:$m([1,2,3,4],1.7,0,1.5),crates:$m([4,3,2],1.36,1.3,0),barrels:$m([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},z2=["pins","crates","barrels","pins","cones","crates"],H2=26,G2=130;function fy(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(d=>z2.forEach(u=>{for(let p=0;p<400;p++){let _=d+(e()-.5)*2,g=60+e()*300,x=Math.sin(_)*g,v=Math.cos(_)*g,S=t.near(x,v);if(S.d<24||S.d>46||!t.clear(x,v)||i.some(R=>Math.hypot(R.x-x,R.z-v)<48))continue;let y=Math.atan2(x-S.x,v-S.z),E=Math.sin(y),M=Math.cos(y),m=u==="cones"?24:5,b=t.free(x,v,6);for(let R=-S.d+9;b&&R<=m;R+=5)b=t.free(x+E*R,v+M*R,3.4);if(!b)continue;let D={kind:u,x,z:v,h:y,items:[],awake:!1,down:0,clock:0};i.push(D);for(let[R,N,z]of k2[u]){let V={home:{x:x+M*R+E*N,y:z+Pc[u].h/2,z:v-E*R+M*N,face:y},n:s[u].length};s[u].push(V),D.items.push(V),r(V)}return}}));function r(d){Object.assign(d,{...d.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new Je;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Pc).map(([d,u])=>{let p=new pi(u.make(),Rn,Math.max(1,s[d].length));return p.castShadow=!0,p.frustumCulled=!1,n.add(p),s[d].forEach(_=>l(p,_)),[d,p]}));function l(d,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),d.setMatrixAt(u.n,o.matrix),d.instanceMatrix.needsUpdate=!0}let c=0;function h(d,u,p,_,g){u.hit||(u.hit=!0,d.down++,c++),Object.assign(u,{vx:p,vz:_,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(p,_);x>.5&&(u.face=Math.atan2(p,_),u.spin=Math.min(14,1.5+x/Pc[d.kind].h*.8)),d.awake=!0}function f(d,u,p){let _=Pc[d.kind],g=()=>_.h/2+(_.flat-_.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,y=d.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(y-u.roll)*Math.min(1,p*9),Math.abs(y-u.roll)<.02&&(u.roll=y,u.moving=!1),u.y=g();return}if(u.vy-=H2*p,u.x+=u.vx*p,u.y+=u.vy*p,u.z+=u.vz*p,u.roll+=u.spin*p,u.y<1.6){let S=Math.exp(-p*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*_.spring:0;let v=Math.exp(-p*2.2);u.vx*=v,u.vz*=v,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/_.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let d=c;return c=0,d},update(d,u){let p=null,_=Math.sin(d.h),g=Math.cos(d.h),x=Math.hypot(d.vx,d.vz);for(let v of i){let S=Math.hypot(d.x-v.x,d.z-v.z);if(S>G2){if(v.down&&!v.awake){for(let E of v.items)r(E),l(a[v.kind],E);v.down=0}}else if(S<60&&x>1.5&&d.y<1.6){let{r:E}=Pc[v.kind],M=!v.down;for(let m of v.items){if(m.y-d.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let b=m.x-d.x,D=m.z-d.z,R=It(b*_+D*g,-1.2,1.2),N=b-_*R,z=D-g*R,k=Math.hypot(N,z);if(k>E+.95)continue;let V=.8+Math.random()*.35,K=(1+x*.07)/Math.max(.3,k);h(v,m,d.vx*V+N*K,d.vz*V+z*K,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),d.vx*=.994,d.vz*=.994}if(M&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let m of v.items)if(!m.hit){let b=.25+Math.random()*.45;h(v,m,d.vx*b+Math.random()*4-2,d.vz*b+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(p={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let E of v.items)if(E.moving&&(f(v,E,u),v.awake=v.awake||E.moving,E.moved=!0,v.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of v.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let m=Math.hypot(M.x-E.x,M.z-E.z)||1;h(v,M,E.vx*.55+(M.x-E.x)/m*1.6,E.vz*.55+(M.z-E.z)/m*1.6,1)}}let y=v.clock;v.clock+=u,v.kind==="pins"&&y<1.5&&v.clock>=1.5&&(p=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return p},frame(d){for(let u of i)for(let p of u.items)p.moved&&(l(a[u.kind],p),p.moved=!1);for(let u in a)a[u].visible=i.some(p=>p.kind===u&&Math.hypot(p.x-d.x,p.z-d.z)<260)}}}var vs=520,yi=300,ur=7,Lc=160,Ms=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Ha={roam:{names:["woods","desert","highlands"],sky:()=>ke.desert,seed:"free-roam",save:"",rings:[yi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...ke.coast,peak:ke.volcano.peak}),seed:"isles",save:"-isles",rings:[yi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:ke.coast.sea.color}},Vf=16761375,Wf=Math.PI*2/3,dy={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Wf+.38,n*Wf+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Wf+.38,n*Wf+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},py=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Dc=(n,t)=>Math.floor(py(n,t)/(Math.PI*2/3))%3;function V2(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Ms){let a=It(t*Math.sin(o)+e*Math.cos(o),0,yi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var W2=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Ms[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Qn={len:16,width:10,high:3,soft:2.5};function $2(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Qn.len+Qn.soft||a>Qn.width/2+Qn.soft)continue;let l=o<=Qn.len?o/Qn.len:1-(o-Qn.len)/Qn.soft;return Qn.high*l*It((Qn.width/2+Qn.soft-a)/Qn.soft,0,1)}return 0}function my(n,t,e="roam",i=()=>{},s=[],r=!1){Bm(n,t);let o=Ha[e]||Ha.roam,a=o.names,l=W2(o),c=o.save,h=(P,vt)=>V2(o.rings,P,vt),f=(P,vt)=>$2(l,P,vt),d=Ms[o.lake.region]+o.lake.turn,u={x:Math.sin(d)*o.lake.far,z:Math.cos(d)*o.lake.far,r:o.lake.r},p=new Oe,_=new Oe;p.add(_),n.add(p);let g=nn(mn(o.seed)),x=r?Pm(o.sky()):o.sky(),v=(P,vt)=>(P.set(ke[a[vt]].fog),r?Z_(P):P),S=Om(x,nn(5));n.add(S),n.fog=new co(x.fog,.0023);let y=P=>Object.assign(P,{userData:{own:!0}}),E=(P,vt,lt=!1)=>{let wt=new ee(P,vt);return wt.receiveShadow=lt,p.add(wt),wt},M=(P,vt,lt,wt)=>{let at=new Me;return at.setAttribute("position",new Jt(P,3)),at.setAttribute("color",new Jt(vt,3)),lt&&at.setAttribute("uv",new Jt(lt,2)),at.computeVertexNormals(),E(at,y(new mi({vertexColors:!0,side:We,map:wt||null})),!0)};{let P=[],vt=[],lt=a.map(U=>new St(ke[U].ground)),wt=new St,at=180,Ht=[0,40,90,150,220,290,360,440,530,o.sea?560:720],Et=U=>{let T=(U/(Math.PI*2/3)%3+3)%3,tt=Math.floor(T),yt=T-tt;return wt.copy(lt[tt]),yt<.06?wt.lerp(lt[(tt+2)%3],.5-yt/.12):yt>.94&&wt.lerp(lt[(tt+1)%3],.5-(1-yt)/.12),[wt.r,wt.g,wt.b]},At=(U,T)=>[Math.sin(U)*T,-.02,Math.cos(U)*T];for(let U=0;U<at;U++){let T=U/at*Math.PI*2,tt=(U+1)/at*Math.PI*2;for(let yt=0;yt<Ht.length-1;yt++)for(let[ft,Pt]of[[T,Ht[yt]],[tt,Ht[yt+1]],[tt,Ht[yt]],[T,Ht[yt]],[T,Ht[yt+1]],[tt,Ht[yt+1]]])P.push(...At(ft,Pt)),vt.push(...Et(ft))}if(M(P,vt),o.sea){let U=E(new Fr(3e3,40),y(new mo({color:o.sea,specular:16771520,shininess:38})));U.rotation.x=-Math.PI/2,U.position.y=-1.2}}let m=(P,vt,lt,wt,at)=>{let Ht=[],Et=[],At=[],U=new St(wt),T=0;for(let tt=0;tt<P.length-1;tt++){let[yt,ft]=P[tt],[Pt,Nt]=P[tt+1],dt=Math.hypot(Pt-yt,Nt-ft),pt=(Nt-ft)/dt*vt,Ut=-(Pt-yt)/dt*vt;for(let[jt,X,mt,Ct]of[[yt+pt,ft+Ut,0,T],[yt-pt,ft-Ut,1,T],[Pt-pt,Nt-Ut,1,T+dt],[yt+pt,ft+Ut,0,T],[Pt-pt,Nt-Ut,1,T+dt],[Pt+pt,Nt+Ut,0,T+dt]])Ht.push(jt,lt,X),Et.push(U.r,U.g,U.b),At.push(mt,Ct/16);T+=dt}M(Ht,Et,At,at)},b=o.rings.map(P=>Array.from({length:145},(vt,lt)=>[Math.sin(lt/144*Math.PI*2)*P,Math.cos(lt/144*Math.PI*2)*P])),D=[...b,...Ms.map(P=>[[0,0],[Math.sin(P)*yi,Math.cos(P)*yi]])];D.forEach((P,vt)=>{if(m(P,ur,.02+vt*.002,5858432,lr),vt>=b.length)for(let lt=14;lt<yi-14;lt+=9){let[wt,at]=P[1],Ht=lt/yi,Et=(lt+4)/yi;m([[wt*Ht,at*Ht],[wt*Et,at*Et]],.16,.05,16774872)}});for(let P of b)m(P,.16,.05,16774872);let R=E(new Fr(u.r,48),y(new Fi({color:o.lake.color||ke[o.lake.place].patch,roughness:.15,metalness:.4})),!0);R.rotation.x=-Math.PI/2,R.position.set(u.x,.04,u.z);let N=new Map,z=new Map,k=new Je,V=(P,vt,lt)=>Math.floor(P/lt)+","+Math.floor(vt/lt),K=(P,vt,lt)=>{let wt=(lt===_?"x":"w")+V(P,vt,Lc);if(!N.has(wt)){let at=new Oe;at.userData={x:(Math.floor(P/Lc)+.5)*Lc,z:(Math.floor(vt/Lc)+.5)*Lc},lt.add(at),N.set(wt,at)}return N.get(wt)},nt=(P,vt,{parent:lt=p,shadow:wt=!1,material:at=Rn}={})=>{let Ht=new Map;for(let Et of vt){let At=K(Et.x,Et.z,lt);Ht.has(At)||Ht.set(At,[]),Ht.get(At).push(Et)}for(let[Et,At]of Ht){let U=new pi(P,at,At.length);At.forEach((T,tt)=>{k.position.set(T.x,0,T.z),k.rotation.set(0,T.rot||0,0),k.scale.setScalar(T.sc||1),k.updateMatrix(),U.setMatrixAt(tt,k.matrix)}),U.castShadow=wt,U.computeBoundingSphere(),Et.add(U)}},A=a.map(()=>[[],[],[],[]]),C=a.map(P=>ke[P].thick),B=(P,vt)=>l.some(lt=>Math.hypot(P-lt.x-Math.sin(lt.dir)*24,vt-lt.z-Math.cos(lt.dir)*24)<52);for(let P=-vs;P<vs;P+=21)for(let vt=-vs;vt<vs;vt+=21){let lt=P+g()*17,wt=vt+g()*17,at=Math.hypot(lt,wt),Ht=g(),Et=.7+g()*.7,At=g()*7;if(at>vs-8||at<36||h(lt,wt).d<ur+7||Math.hypot(lt-u.x,wt-u.z)<u.r+5||B(lt,wt)||Ht<.3)continue;let U=Dc(lt,wt),T=Ht<.55?3:Ht<.72?0:Ht<.88?1:2;if(A[U][T].push({x:lt,z:wt,sc:Et,rot:At}),T===3)continue;let tt=V(lt,wt,20);z.has(tt)||z.set(tt,[]),z.get(tt).push({x:lt,z:wt,r:C[U][T]*Et})}a.forEach((P,vt)=>{let[lt,wt,at,Ht,Et]=Ff[P](),At=A[vt][3].filter(T=>Math.hypot(T.x,T.z)<yi),U=A[vt][3].filter(T=>Math.hypot(T.x,T.z)>=yi);for(let T of At){let tt=V(T.x,T.z,20);z.has(tt)||z.set(tt,[]),z.get(tt).push({x:T.x,z:T.z,r:C[vt][0]*T.sc})}nt(lt,[...A[vt][0],...At],{shadow:!0}),nt(lt,U,{parent:_}),nt(wt,A[vt][1],{shadow:!0}),nt(at,A[vt][2]),Ht&&nt(Ht,A[vt][1],{material:Vs}),Et&&nt(Et,A[vt][2],{material:Vs})});let H=Array.from({length:360},(P,vt)=>({x:Math.sin(vt/360*Math.PI*2)*(vs+2),z:Math.cos(vt/360*Math.PI*2)*(vs+2),rot:vt/360*Math.PI*2}));nt(re([[Ft(.4,1.4,.4),14689836,0,.7],[Ft(9,.2,.1),16250094,0,1]]),H);for(let P of l){let vt=Qn.width+Qn.soft*2,lt=Qn.len+Qn.soft,wt=new On(vt,lt,Math.round(vt/1.25),Math.round(lt/1.25)).toNonIndexed(),at=wt.attributes.position,Ht=[];for(let Et=0;Et<at.count;Et++){let At=at.getX(Et),U=at.getY(Et)+lt/2,T=P.x+Math.sin(P.dir)*U+Math.cos(P.dir)*At,tt=P.z+Math.cos(P.dir)*U-Math.sin(P.dir)*At;at.setXYZ(Et,T,f(T,tt)+.06,tt);let yt=new St(Math.abs(At)>Qn.width/2||U>Qn.len?16742938:4033535);Ht.push(yt.r,yt.g,yt.b)}wt.setAttribute("color",new Jt(Ht,3)),wt.computeVertexNormals(),E(wt,y(new mi({vertexColors:!0,side:We})),!0)}let F=Ms.map((P,vt)=>{let lt=new Oe,wt=185;for(let Ht of[-ur-1.2,ur+1.2]){let Et=new ee(new An(.6,8,.6),To);Et.position.set(Ht,4,0),lt.add(Et)}let at=Ba("SPEED TRAP",ur*2+3,2.2,"#11141d","#ffd21f");return at.position.y=8,lt.add(Df(at)),lt.position.set(Math.sin(P)*wt,0,Math.cos(P)*wt),lt.rotation.y=P+Math.PI,p.add(lt),{k:vt,a:P,far:wt}}),Y=new Set((ht.get("wheels"+c)||[]).filter(P=>Number.isInteger(P))),Z=[];for(let[P,vt]of Ms.entries()){Z.push([Math.sin(vt)*80,Math.cos(vt)*80,1.3],[Math.sin(vt)*265,Math.cos(vt)*265,1.3]);let lt=vt+Math.PI/3;Z.push([Math.sin(lt)*yi,Math.cos(lt)*yi,1.3]);let wt=l[P*o.ramps.length];Z.push([wt.x+Math.sin(wt.dir)*30,wt.z+Math.cos(wt.dir)*30,3.6])}for(Z.push([u.x,u.z,1.3]);Z.length<24;){let P=g()*Math.PI*2,vt=90+g()*(vs-140),lt=Math.sin(P)*vt,wt=Math.cos(P)*vt;h(lt,wt).d>25&&!B(lt,wt)&&!(z.get(V(lt,wt,20))||[]).some(at=>Math.hypot(at.x-lt,at.z-wt)<at.r+4)&&Z.push([lt,wt,1.3])}a.forEach((P,vt)=>{let lt=Of[P]();for(let wt=0;wt<200;wt++){let at=Ms[vt]+(g()-.5)*1.7,Ht=70+g()*190,Et=Math.sin(at)*Ht,At=Math.cos(at)*Ht,U=h(Et,At),T=U.d>24&&!B(Et,At)&&Math.hypot(Et-u.x,At-u.z)>u.r+14&&!Z.some(([ft,Pt])=>Math.hypot(ft-Et,Pt-At)<18);for(let ft=-1;ft<=1&&T;ft++)for(let Pt=-1;Pt<=1;Pt++)(z.get(V(Et+ft*20,At+Pt*20,20))||[]).some(Nt=>Math.hypot(Nt.x-Et,Nt.z-At)<9+Nt.r)&&(T=!1);if(!T&&wt<199)continue;let tt=[{x:Et,z:At,rot:Math.atan2(U.x-Et,U.z-At)}];nt(lt.solid,tt,{shadow:!0}),lt.glow&&nt(lt.glow,tt,{material:Vs});let yt=V(Et,At,20);z.has(yt)||z.set(yt,[]),z.get(yt).push({x:Et,z:At,r:5});break}});let q=new si(.35,.35,30,8,1,!0),it=re([[new kn(.8,.22,8,20),Vf],[new Bn(.22,8,6),Vf],...[0,1,2,3,4].map(P=>{let vt=P/5*Math.PI*2,lt=Ft(.14,.75,.14);return lt.rotateZ(vt),[lt,Vf,-Math.sin(vt)*.38,Math.cos(vt)*.38]})]),ut=y(new we({color:new St(1.8,1.8,1.8),vertexColors:!0})),bt=y(new we({color:Vf,transparent:!0,opacity:.22,depthWrite:!1,blending:Hn,side:We})),rt=Z.map(([P,vt,lt],wt)=>{let at=new Oe,Ht=new ee(it.clone(),ut),Et=new ee(q,bt);return Ht.position.y=lt,Et.position.y=lt+17,at.add(Ht,Et),at.position.set(P,0,vt),at.visible=!Y.has(wt),p.add(at),{n:wt,x:P,y:lt,z:vt,group:at,spinner:Ht}});it.dispose();let Tt=(P,vt,lt)=>{if(Math.hypot(P,vt)>vs-12||B(P,vt))return!1;for(let wt=-1;wt<=1;wt++)for(let at=-1;at<=1;at++)if((z.get(V(P+wt*20,vt+at*20,20))||[]).some(Ht=>Math.hypot(Ht.x-P,Ht.z-vt)<Ht.r+lt))return!1;return!0},$t=ly(p,{...dy[Ha[e]?e:"roam"],id:Ha[e]?e:"roam",ring:yi,half:ur,spokes:Ms,free:Tt,pave:m,steel:To,save:c,random:nn(mn(o.seed+" events")),traps:F,ramp:l[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),Gt=fy(p,{spokes:Ms,near:h,free:Tt,random:nn(mn(o.seed+" smash")),clear:(P,vt)=>Math.hypot(P,vt)<vs-40&&Math.hypot(P-u.x,vt-u.z)>u.r+12&&!Z.some(([lt,wt])=>Math.hypot(lt-P,wt-vt)<16)&&!$t.events.some(lt=>Math.hypot(lt.x-P,lt.z-vt)<22||lt.px!==void 0&&Math.hypot(lt.px-P,lt.pz-vt)<22)}),Kt=uy(p,{rings:o.rings,ring:yi,spokes:Ms,random:nn(mn(o.seed+" traffic")),night:r},s),oe=dy[Ha[e]?e:"roam"].zones,_t=(P,vt)=>Math.abs(Math.hypot(P,vt)-yi)<20&&oe.some(([lt,wt])=>{let at=py(P,vt);return at>lt-.06&&at<wt+.06}),Dt=J_(p,{rings:o.rings,ring:yi,spokes:Ms,half:ur,night:r,clear:(P,vt)=>!B(P,vt)&&!_t(P,vt)&&Math.hypot(P-u.x,vt-u.z)>u.r+4&&!F.some(lt=>Math.hypot(Math.sin(lt.a)*lt.far-P,Math.cos(lt.a)*lt.far-vt)<18)}),Lt={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},qt={...x},Ot=new St,le=0,Xt=null,te=null,be=0,Se=null;return{id:Ha[e]?e:"roam",roam:!0,S:[Lt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:qt,biomeName:a[0],placeAt:P=>a[Dc(P.x,P.z)],world:p,sky:S,extra:_,wheels:rt,found:Y,roads:D,lake:u,edge:vs,heightAt:f,events:$t,traffic:Kt,smash:Gt,lamps:Dt,night:r,fallen:()=>Gt.count()+Dt.count(),count:()=>`${Y.size}/${rt.length} wheels, ${$t.won()}/${$t.events.length} events`,surface(P){le=Dc(P.x,P.z);let vt=Math.hypot(P.x-u.x,P.z-u.z)<u.r,lt=ke[a[le]];Lt.patch=vt||h(P.x,P.z).d>ur+.5&&Math.hypot(P.x,P.z)>18,qt.grip=vt?o.lake.grip:lt.patchName==="ice"?4.2:lt.grip,qt.patchName=vt?o.lake.word:lt.patchName==="ice"?"snow":lt.patchName,qt.dust=lt.dust},near(P,vt){let lt=[],wt=Math.floor(P/20),at=Math.floor(vt/20);for(let Ht=-1;Ht<=1;Ht++)for(let Et=-1;Et<=1;Et++){let At=z.get(`${wt+Ht},${at+Et}`);At&&lt.push(...At)}return lt.push(...Kt.solids(P,vt)),lt},nearestRoad:(P,vt)=>h(P,vt),update(P,vt,lt){let wt=lt?null:$t.update(P,vt,Kt.busy),at=Kt.update(P,vt,!lt&&!$t.line);wt=wt||at,Dt.update(P,vt);let Ht=Gt.update(P,vt);Ht&&!wt&&(wt=$t.line?{nitro:Ht.nitro,strike:Ht.strike}:Ht);for(let At of rt)!Y.has(At.n)&&Math.hypot(At.x-P.x,At.z-P.z)<3.2&&Math.abs(P.y+1-At.y)<3&&(Y.add(At.n),ht.set("wheels"+c,[...Y]),At.group.visible=!1,wt={text:Y.size===rt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Y.size}/${rt.length}`,secs:2,tone:880});let Et=Math.round(Math.hypot(P.vx,P.vz)*3.6);for(let At of F){let U=P.x*Math.sin(At.a)+P.z*Math.cos(At.a),T=Math.abs(P.x*Math.cos(At.a)-P.z*Math.sin(At.a));if(Xt&&T<ur+1&&(Xt[At.k]-At.far)*(U-At.far)<0&&Et>40){let tt=ht.get("trap"+c+At.k)||0;Et>tt&&ht.set("trap"+c+At.k,Et),wt=$t.record("trap"+At.k,Et)}}if(Xt=F.map(At=>P.x*Math.sin(At.a)+P.z*Math.cos(At.a)),P.air&&!te&&(te={x:P.x,z:P.z,t:0}),te&&P.air&&(te.t+=vt),te&&!P.air){let At=Math.round(Math.hypot(P.x-te.x,P.z-te.z));if(te.t>.45&&At>=5){let U=ht.get("jump"+c)||0;At>U&&ht.set("jump"+c,At),wt=$t.record("jump",At)}te=null}return wt},moved(){Xt=null,te=null,$t.stop(),Kt.stop()},frame(P,vt,lt,wt,at){Kt.frame(P,vt,()=>!lt&&!$t.target,wt,at),Gt.frame(P),Dt.frame(P),be+=vt;let Ht=ke[a[Dc(P.x,P.z)]].air;Ht!==Se&&(Se=Ht,i(Ht));for(let Et of rt)Et.spinner.rotation.y=be*2+Et.n;for(let Et of N.values())Et.visible=Math.hypot(Et.userData.x-P.x,Et.userData.z-P.z)<430;n.fog.color.lerp(v(Ot,Dc(P.x,P.z)),Math.min(1,vt*1.5))}}}var X2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",gy=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>X2[n%32]).join(""),Xm=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,qm=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Nc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}";var hP=new RegExp(`^(?:roam|roam-isles|${Nc})$`);var Ro=40,q2=.045;function xy(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let d=new Float32Array(Ro*12),u=new Float32Array(Ro*16),p=[];for(let v=0;v<Ro-1;v++)for(let S of[0,2]){let y=v*4+S;p.push(y,y+1,y+5,y,y+5,y+4)}let _=new Me;_.setIndex(p),_.setAttribute("position",new en(d,3)),_.setAttribute("color",new en(u,4));let g=new ee(_,new we({vertexColors:!0,transparent:!0,depthWrite:!1,side:We,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:f,ribbon:g,geo:_,pos:d,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=q2,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Ro-1&&l.trail.shift());let d=[...l.trail,c],u=new St(c.colour);for(let p=0;p<Ro;p++){let _=d[Math.max(0,p-(Ro-d.length))],g=It((p-(Ro-d.length))/d.length,0,1),x=2.2,v=_.x-Math.sin(_.h)*x,S=_.z-Math.cos(_.h)*x,y=.3+g*.55,E=Math.cos(_.h)*y,M=-Math.sin(_.h)*y;l.pos.set([v-E,_.y+.75,S-M,v+E,_.y+.75,S+M,v,_.y+.45,S,v,_.y+1.15,S],p*12);for(let m=0;m<4;m++)l.col.set([u.r,u.g,u.b,g*.8],(p*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let d of i.keys())l.some(u=>u.id===d)||o(d);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360);for(let d of l){let u=i.get(d.id)||r(d.id);a(u,d,h),s.set(d.x,d.y+2.7,d.z).applyMatrix4(t.matrixWorldInverse);let p=s.z>-1,_=Math.max(1,Math.abs(s.z)),g=s.x/(_*f*t.aspect),x=p?-1:s.y/(_*f),v=p?"\u25BC ":g<-.92?"\u25C0 ":g>.92?"\u25B6 ":"";g=It(g,-.86,.86),x=It(x,innerHeight>innerWidth?-.42:-.62,.7);let S=Math.hypot(d.x-c.x,d.z-c.z),y=`${v}${d.name} ${Xr(S,S<100?1:10)}`;y!==u.said&&(u.said=y,u.text.textContent=y);let E=Math.min(innerWidth/2,y.length*3.9+20),M=It((g+1)/2*innerWidth,E,innerWidth-E);u.tag.style.transform=`translate(-50%,-100%) translate(${M.toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`,u.dot.style.background=d.colour,u.tag.classList.toggle("hot",!!d.hot),u.tag.style.opacity=S<9&&!v?.35:1}}}}var qn={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},Ym=n=>Math.round(n*10)/10;function _y(n,t){let e=null,i=(o,a=qn.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:qn.rest,times:{},told:{},late:{},missed:qn.round-a,over:0,lost:0,alone:0,wait:qn.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:Ym(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=qn.rest,e.lost=0,e.wait=qn.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=qn.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>qn.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=qn.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=qn.rest,e.lost=0,e.wait=qn.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l){if(!e)return;if(e.over){let f=e.over;e.over+=o,f<2.5&&(e.over>=2.5||e.over>1&&l.every(d=>e.told[d.id]))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let c=l.filter(f=>f.id!==a),h=l.find(f=>f.id===a);if((e.alone=c.length?0:e.alone+o)>qn.alone)return e=null,t("off");if((e.lost=l.some(f=>f.id===e.it)?0:e.lost+o)>qn.gone+(e.n?0:qn.head)&&l.length&&(r(l.map(f=>f.id).sort()[0],null),e.it===a&&s(!1)),e.it===a&&h){let f=c.map(d=>({id:d.id,d:Math.hypot(d.x-h.x,d.z-h.z),up:Math.abs(d.y-h.y)})).filter(d=>d.up<2.6).sort((d,u)=>d.d-u.d)[0];e.rest<=0&&f?.d<qn.reach?(r(f.id,a),s(!1)):(e.wait-=o)<=0&&(e.wait=qn.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let f=e.missed>qn.round/3;f&&(e.late[a]=!0),e.times[a]=Ym(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:f}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:Ym(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var yy="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",vy=280,fr={go:.15,side:.25,turn:.06,high:.3};function Zm(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(vy,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,p=Ue(f[0],d[0],u),_=Ue(f[1],d[1],u),g=Ue(f[2],d[2],u),x=f[3]+Be(f[3],d[3])*u,v=1/0,S=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let z=(i[N].pos.x-p)**2+(i[N].pos.z-g)**2;z<v&&(v=z,S=N)}o=S;let y=i[o],E=p-y.pos.x,M=g-y.pos.z,m=E*y.r.x+M*y.r.z,b=It(Math.round(((o-s)*pn+E*y.t.x+M*y.t.z-a)/fr.go),0,255);a+=b*fr.go;let D=_-y.pos.y-Xn(y,m)-(E*y.t.x+M*y.t.z)*Y2(i,o),R=b*65536+It(Math.round(m/fr.side)+32,0,63)*1024+It(Math.round(Be(Math.atan2(y.t.x,y.t.z),x)/fr.turn)+16,0,31)*32+It(Math.round(D/fr.high),0,31);for(let N of[262144,4096,64,1])l+=yy[Math.floor(R/N)%64]}return l}var Y2=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/pn:0;function Jm(n,t,e){if(n.length%4||n.length<40||n.length>vy*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+yy.indexOf(f),0);o+=Math.floor(c/65536)*fr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*fr.side,turn:(Math.floor(c/32)%32-16)*fr.turn,high:c%32*fr.high})}let a=(l,c,h)=>{let[f,d,u,p]=[c-1,c,c+1,c+2].map(_=>r[It(_,0,r.length-1)][l]);return d+.5*h*(u-f+h*(2*f-5*d+4*u-p+h*(3*(d-u)+p-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),d=h-f,u=It(s+a("gone",f,d)/pn,0,i.length-1.001),p=Math.floor(u),_=u-p,g=i[p],x=i[p+1],v=It(a("side",f,d),-8,8),S=Math.atan2(g.t.x,g.t.z),y=E=>Ue(g.pos[E]+g.r[E]*v,x.pos[E]+x.r[E]*v,_);return[y("x"),Ue(g.pos.y,x.pos.y,_)+Xn(g,v)+Math.max(0,Ue(r[f].high,r[f+1].high,d)),y("z"),S+Be(S,Math.atan2(x.t.x,x.t.z))*_+Ue(r[f].turn,r[f+1].turn,d)]})}var qr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>Da.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},Km=Object.keys(qr),Z2=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${Km.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${qr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,$f="1.5",My=n=>n.setRGB(n.r**$f,n.g**$f,n.b**$f);function by(n){let t={uPattern:{value:0},uSecond:{value:new St(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+Z2).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+$f+" ) );")},t}var Sy=(n,t,e)=>{n.uPattern.value=Math.max(0,Km.indexOf(t)),n.uSecond.value.set(e)},wy=(n,t,e,i)=>qr[Km[n.uPattern.value]].look(t,e,i);var J2=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Yf=n=>Object.assign(new tc(n),{onBeforeCompile:J2}),K2=(n,t)=>new we({color:new St(n).multiplyScalar(t)}),Ey=Yf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Xf=Yf({color:14278374,metalness:1,roughness:.18}),j2=new Fi({color:1316379,metalness:.2,roughness:.6}),Ty=new Fi({color:1052948,roughness:.85}),Q2=K2(16773583,2.3),tA=new Fi({color:14100014,roughness:.4});function qf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=Da.clamp((t-r)/(a-r),0,1),d=a-r,u=(l-s)/Math.max(.001,a-i)*d,p=(h-o)/Math.max(.001,c-r)*d,_=f*f,g=_*f;return(2*g-3*_+1)*o+(g-2*_+f)*u+(-2*g+3*_)*l+(g-_)*p}}var Te=-2.16,je=2.3,Iy={Comet:{width:[[Te,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[je,.8]],shoulder:[[Te,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[je,.47]],deck:[[Te,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[je,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Te,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[je,.96]],shoulder:[[Te,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[je,.72]],deck:[[Te,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[je,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Te,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[je,.6]],shoulder:[[Te,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[je,.4]],deck:[[Te,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[je,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Te,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[je,1]],shoulder:[[Te,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[je,.8]],deck:[[Te,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[je,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Te,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[je,.72]],shoulder:[[Te,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[je,.52]],deck:[[Te,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[je,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Te,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[je,.74]],shoulder:[[Te,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[je,.74]],deck:[[Te,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[je,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Te,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[je,1]],shoulder:[[Te,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[je,.9]],deck:[[Te,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[je,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},eA=n=>({width:qf(n.width),shoulder:qf(n.shoulder),deck:qf(n.deck)}),dr=.46,Va=[[1.36,.99],[-1.32,1.05]];function nA(n){let t=.32;for(let[e]of Va){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,dr+Math.sqrt(s*s-i*i)))}return t}function iA({width:n,shoulder:t,deck:e},i){let s=n(i),r=nA(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Ga(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,d)=>{for(let u=e;u<=i;u++)r.push(n[d][u][0]*c,n[d][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let d=0;d<a-1;d++){let u=h+f*a+d,p=u+1,_=u+a,g=_+1;c>0?o.push(u,p,_,p,g,_):o.push(u,_,p,p,_,g)}}let l=new Me;return l.setAttribute("position",new Jt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function Ay(n,t,e){let i=new Ui([...n.map(([r,o])=>new Mt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new Mt(-r,o))]),s=new po(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Ry(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Ve().compose(new $(i,s,r),new Di().setFromEuler(new Wi(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,$r(e)]))}}}var me=(n,t,e)=>new An(n,t,e),Cn=(n,t,e=16,i=n)=>new si(n,i,t,e),sA={};function rA(n){let t=Iy[n],e=eA(t),{width:i,deck:s}=e,r=Ry(),o=[];for(let M=0;M<=72;M++)o.push(Te+(je-Te)*M/72);let a=o.map(M=>iA(e,M));r.add("trim",Ga(a,o,0,3)),r.add("paint",Ga(a,o,3,9)),r.add("paint",Ay(a[0],Te,!1)),r.add("paint",Ay(a.at(-1),je,!0));let l=qf(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let m=l(M),b=s(M)-.02,D=Math.max(0,m-b),R=Math.min(1,D/.5);return[[.86-.06*R,b],[.84-.26*R,b+D*.9],[(.84-.26*R)*.86,b+D*.975],[0,b+D]]});r.add("glass",Ga(h,c,0,1)),r.add("paint",Ga(h,c,1,2));let f=t.front-.72;r.add("paint",Ga(h,c,2,3,M=>M>t.glassTail&&M<f)),r.add("glass",Ga(h,c,2,3,M=>M<=t.glassTail||M>=f));for(let M of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),b=s(m);r.add("paint",me(.05,l(m)-b,.11),M*.71,(l(m)+b)/2-.02,m,0,0,M*.42);for(let D of[-.62,.62])r.add("trim",me(.012,.42,.018),M*(i(D)+.003),.66,D,0,0,M*-.04);r.add("chrome",me(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let d=i(2.2),u=s(je)-.43;if(r.add("trim",me(d*1.85,.05,.24),0,.29,2.2),r.add("trim",me(d*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",Cn(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",Cn(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",me(.5,.03,.03),0,.62,2.32),r.add("chrome",me(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",me(d*1.8,.2,.04),0,s(je)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",Cn(.115,.05,18),M,s(je)-.13,2.32,Math.PI/2),r.add("head",Cn(.09,.05,18),M,s(je)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",me(.74,.014,.03),0,s(je)+M,2.325)}else if(n==="Wisp")r.add("head",me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",me(.56,.04,.24),M*d/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",me(.46,.045,.085),M*d/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",me(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let D=0;D<3;D++)r.add("trim",me(.05,.035,.5),M*(i(-.9)-.06+D*.012),.56+D*.085,-.9,.12);let m=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",me(.2,.035,.05),M*(b-.14),m-.03,t.front-.28),r.add("paint",me(.14,.085,.1),M*b,m,t.front-.28,0,M*.2)}let p=i(Te),_=s(Te)-.16;if(r.add("trim",me(p*1.8,.26,.05),0,_-.02,Te-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let m of[0,.15])r.add("brake",Cn(.075,.05,16),M*(p-.2),_-.08+m,Te-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let m=0;m<3;m++)r.add("brake",me(.15,.16,.04),M*(p-.2-m*.2),_,Te-.045);else{if(r.add("brake",me(p*1.67,.085,.04),0,_+.02,Te-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",me(.3,.05,.04),M,_-.08,Te-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",Cn(.07,.05,16),M*.62,_-.1,Te-.04,Math.PI/2)}r.add("chrome",me(.44,.12,.02),0,_-.085,Te-.05),r.add("trim",me(.34,.05,.02),0,_-.085,Te-.055),r.add("trim",me(1.7,.14,.3),0,.36,Te+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",me(.035,.13,.36),M,.31,Te);for(let M of[-.55,.55])r.add("chrome",Cn(.095,.2),M,.47,Te-.04,Math.PI/2),r.add("trim",Cn(.068,.02),M,.47,Te-.145,Math.PI/2);for(let[M,m]of Va)for(let b of[-1,1])r.add("trim",Cn(.25,.04,20),b*(m+.08),dr,M,0,0,Math.PI/2),r.add("caliper",me(.07,.14,.2),b*(m+.125),dr+.15,M);if(n==="Comet"){let M=new Ui;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let m=new er(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",me(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",me(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",me(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",me(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",me(.19,.14,.09),m,1.65,.02),r.add("head",me(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",me(.36,.32,.04),m*1.02,.3,-1.92);let M=new kn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of Va)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),dr-.02,m)}else if(n==="Thumper"){let M=(m,b,D)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let z=m+(b-m)*N/16,k=m+(b-m)*(N+1)/16,V=D(z),K=D(k);r.add("trim",me(.2,.012,Math.hypot(k-z,K-V)+.012),R*.2,(V+K)/2+.034,(z+k)/2,-Math.atan2(K-V,k-z))}};M(t.front,je-.06,s),M(t.glassTail,f,m=>l(m)-.03),r.add("paint",me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",me(2,.07,.26),0,s(Te)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",me(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",me(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",me(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",me(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",me(.88,.03,.04),0,2,M);r.add("caliper",me(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",me(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",Cn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new ns(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",me(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",me(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",me(2,.34,.09),0,1.05,-2.1),r.add("trim",me(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",Cn(.05,.72,10),m*.82,1.52,-.86),r.add("trim",Cn(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",Cn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",Cn(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",Cn(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",Cn(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",Cn(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",Cn(.05,.95,10),1,1.42,.78),r.add("trim",me(.13,.13,.16),1,1.9,.82);let M=new kn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of Va)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),dr-.02,m);r.add("caliper",Cn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new kn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Ui;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let m=new er(M,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",m,b*.9,.96,-1.65),r.add("paint",Cn(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[dr,-.08],[dr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,m])=>new Mt(M,m)),x=new jl(g,24);x.rotateZ(Math.PI/2);let v=Ry(),S=t.spokes,y=new kn(.29,.035,8,24);y.rotateY(Math.PI/2);for(let M of[-1,1]){v.add("rim",y,M*.19);for(let m=0;m<S*2;m++){let b=(Math.floor(m/2)/S+(m%2?.2:-.2)/S)*Math.PI*2;v.add("rim",me(.035,.27,.15/S+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}v.add("rim",Cn(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,m)=>{let b=new Or(M,m,12,1,!0);return b.translate(0,m/2,0),b.rotateX(-Math.PI/2),b};return{lamp:_,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var Py=(n,t)=>new we({color:new St(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Hn,depthWrite:!1,side:We}),oA=Py(16738836,1.15),aA=Py(3120383,1.25),lA=new Ei({map:is(),color:16722462,transparent:!0,opacity:0,blending:Hn,depthWrite:!1});function jm(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Yf({color:t,metalness:.75,roughness:.24,envMap:Xf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var Cy=85,cA=new mi({vertexColors:!0});function hA(n,t,e,i){let s=i.uSecond.value,r=new St,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new St,c=(f,d,u=0,p=0,_=0,g=1)=>{let x=f.index?f.toNonIndexed():f.clone(),v=x.attributes.position.count,S=new Float32Array(v*3);l.set(d);for(let y=0;y<v;y++)l.toArray(S,y*3);if(d===e)for(let y=0,E=x.attributes.position;y<v;y++)My(r.copy(l).lerp(s,wy(i,E.getX(y),E.getY(y),E.getZ(y)))).toArray(S,y*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,p,_),x.setAttribute("color",new en(S,3)),a.push(x)};for(let[f,d]of Object.entries(n.body))o[f]!==void 0&&c(d,o[f],0,t.lift,0);for(let[f,d]of Va)for(let u of[-1,1]){let p=[u*d,dr*t.wheel,f,t.wheel];c(n.tyre,1052948,...p),c(n.rim,13225430,...p)}let h=new ee($r(a).scale(t.size||1,t.size||1,t.size||1),cA);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function Qm(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?Cy-10:Cy);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function Uc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),Sy(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Ws(n=15659509,t=!1,e="Comet"){let i=Iy[e],s=sA[e]||=rA(e),r=new Oe,o=new Oe,a=i.size||1;r.add(o);let l=new Oe;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Yf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=by(c),f=new Fi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),d={paint:c,trim:j2,glass:Ey,chrome:Xf,head:Q2,brake:f,caliper:tA,rubber:Ty};for(let[x,v]of Object.entries(s.body)){let S=new ee(v,d[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],p=[];for(let[x,v]of Va)for(let S of[-1,1]){let y=new Oe,E=new Oe;y.position.set(S*v*a,dr*i.wheel*a,x*a),y.scale.setScalar(i.wheel*a),y.add(E);let M=new ee(s.tyre,Ty);M.castShadow=!0;let m=new ee(s.rim,Xf);p.push(m),E.add(M,m),r.add(y),u.push({hub:y,spin:E,front:x>0})}let _=[];for(let x of[-.55,.55]){let v=new Oe;v.position.set(x,.47,Te-.14),v.visible=!1,v.add(new ee(s.flameOuter,oA),new ee(s.flameInner,aA)),l.add(v),_.push(v)}let g=new Ni(lA.clone());if(g.position.set(0,s.lamp,Te-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new we({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>hA(s,i,c.color,h),body:o,wheels:u,rims:p,flames:_,halo:g,skin:c,brake:f,shiny:[c,Ey,Xf]},r}var bs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},Co={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},t0={Bronze:1,Silver:2,Gold:3},Io=()=>{let n=ht.get("tour");return n&&typeof n=="object"?n:{}},Ly=(n,t)=>{let e=t0[n]||0;e>(ht.get("rank")||0)&&ht.set("rank",e);let i=Io();t.startsWith("tour-")&&e>(i[t]||0)&&ht.set("tour",{...i,[t]:e})},e0=n=>Object.keys(t0).find(t=>t0[t]===n)||"",uA=()=>(ht.get("wheels")?.length||0)+(ht.get("wheels-isles")?.length||0),n0=n=>{let t=bs[n].need;if(!t)return!0;let e=Object.values(Io());return uA()>=t.wheels||t.medal&&(ht.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Dy=n=>{let t=bs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var i0=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function Ny(n){return i0.map(t=>{let e=Ws(t.paint,!1,t.body);return Uc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function fA({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*pn/(53.5+17*i)}function Uy(n,t){let{S:e,start:i,finish:s}=t,r=fA(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*pn));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*pn));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+pn/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],pA(o,t,h,a/c/c)}}var dA={Gold:.955,Silver:.985,Bronze:1.035};function Fy(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*dA[r.medal]))}var Zf=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function pA(n,t,e,i){let{S:s}=t,r=s.length,o=Zf(s.map((u,p)=>It(n.lane*(1-Math.min(1,n.times[p]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let p=o[u.i]>=u.off?1:-1,_=3.2;if(Math.abs(o[u.i]-u.off)>_)continue;let g=Math.abs(u.off+p*_)<6?u.off+p*_:u.off-p*_;for(let x=-30;x<=22;x++){let v=u.i+x;if(v<0||v>=r)continue;let S=It(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Ue(o[v],g,S*S*(3-2*S))}}let a=s.map((u,p)=>[u.pos.x+u.r.x*o[p],u.pos.z+u.r.z*o[p]]),l=a.map((u,p)=>{let _=a[Math.min(p,r-2)],g=a[Math.min(p,r-2)+1];return Math.atan2(g[0]-_[0],g[1]-_[1])}),c=Zf(l.map((u,p)=>p?Be(l[p-1],u)/pn:0),3),h=Zf(c.map((u,p)=>Math.sign(u)*.34*It((e[p]*e[p]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=Zf(e.map((u,p)=>p<r-1?(e[p+1]**2-u*u)/(2*pn):0),2),d=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&d.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/pn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:d,pull:t.biome.gravity||30}}function Jf(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=It((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*pn,d=Math.sign(f)*It((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-d*a)*(h.form||1),h.chasing=d*a<-.02;let u=0,p=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let g=_===c?_.side:_.plan.line[_.i]+_.dodge,x=p+h.dodge-g;_!==h&&Math.abs(h.i-_.i)*pn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=It(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-p,6-p)}Fc(h,t)}}function Fc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Ue(g[s],g[s+1],c),c=It((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Ue(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ue(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let d=Ue(r.y,o.lift<r.lift-1?r.y:o.y,c)+Xn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/pn;n.air=!1;for(let g of a.jumps){let x=i-g.at,v=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&v>d&&(d=v,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,d,n.z);let p=a.h[s]+Be(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(u),p+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=It(n.v*n.v*_/42,-1,1)*.085,f.body.rotation.x=-It(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let g of f.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=It(_*9-n.slip*1.1,-.5,.5))}var ws=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Ss="week",Bc=2;function Oc(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var s0=null;function jf(n=Oc()){if(s0?.week===n)return s0;let t=nn(mn("week "+n)),e=nn(mn("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(Rc(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",Uf(t)));return s0={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var Po=n=>n.k===Ss?jf(n.week):ws[n.k],kc={Relaxed:.93,Normal:1,Expert:1.05},Oy=[10,7,5,3],Lo="You",r0=(n,t)=>({k:n,...n===Ss&&{week:Oc()},level:t,race:0,points:Object.fromEntries([Lo,...i0.map(e=>e.name)].map(e=>[e,0])),last:[]}),Qf=n=>n.k===Ss?Po(n).tracks[n.race]:`tour-${ws[n.k].tracks[n.race]}${ws[n.k].how||""}`,Wa=n=>n.race>=Po(n).tracks.length,mA={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function By(n,t){let[e,i]=mA[t.medal],s=nn(mn(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*kc[n.level]}function ky(n,t){t.forEach((e,i)=>{n.points[e]+=Oy[i]}),n.last=t,n.race++,ht.set("cupNow",Wa(n)?null:n)}var o0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Oy[n.last.indexOf(t)]||0})),Do=()=>{let n=ht.get("cups");return n&&typeof n=="object"?n:{}};function zy(n,t){if(n.k===Ss){let s=Hy(),r=t===1&&s.place!==1;return n.week<s.week?!1:(ht.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=Do(),i=ws[n.k].name;t<(e[i]||9)&&ht.set("cups",{...e,[i]:t})}function Hy(){let n=ht.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===Oc()?{week:n.week,place:n.place,won:t}:{week:Oc(),place:0,won:t}}function td(){let n=ht.get("cupNow"),t=n&&(ws[n.k]||n.k===Ss&&n.week===Oc())&&kc[n.level]&&r0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Wa(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Kf={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Gy(n){let t=Do(),e=td(),i=Hy(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Ss,jf()],...ws.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Ss?o.tracks.map(p=>{let _=os(p);return`${wo(_).emoji} ${_.name}${_.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(p=>`${(o.how==="s"?Im($n[p-1][1]):ke[$n[p-1][1]]).emoji} ${$n[p-1][0]}`).join(", ");let f=t[o.name],d=f?`${Kf[f]||""} Best: ${s(f)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${Kf[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${Bc} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Ss?u:d,a.type="button",a.className="cuppick"+(r===Ss?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var Vy=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],gA=[14723374,12174550,12154431];function Wy(n){let t=null,e=0,i=new $;function s(){t=new Oe,Vy.slice(0,3).forEach(({x:o,h:a},l)=>{_i(3.7,a,5.6,1778227,o,a/2,0,t),_i(3.8,.12,5.7,gA[l],o,a-.04,0,t);let c=Ba(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:d},u)=>{let{x:p,h:_,z:g=0}=Vy[u],x=new $(p,_+.02,g).applyAxisAngle(new $(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var zc=20,ed=["TV","Chase","Low","Above","Free"],$y=["roadside","low","roadside","above","front","roadside","chase","circle"],Yy=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Xy=10,qy=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Zy(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,d=0,u=0,p=new $,_=new $;function g(y,E,M){let m=Math.max(0,E),b=1/0;for(let D=m;D<=Math.min(t.n,M);D++){let R=t.S[D].pos,N=(R.x-y[0])**2+(R.z-y[2])**2;N<b&&(b=N,m=D)}return m}let x=(y,E=y.i)=>{let M=t.S[E];return(y.x-M.pos.x)*M.r.x+(y.z-M.pos.z)*M.r.z};function v(y){let E=n.position,M=g([E.x,0,E.z],y.i-10,y.i+10),m=t.S[M],b=x(E,M),D=b-It(b,-pe-.3,pe+.3);E.x-=m.r.x*D,E.z-=m.r.z*D,E.y=Math.max(E.y,m.y+Xn(m,b)+.5)}function S(y,E,M){h-=M;let m=c==="roadside"&&y.i>u&&Math.hypot(p.x-y.x,p.z-y.z)>46;if(h>0&&!m)return c;let b=D=>t.S.slice(y.i,y.i+D).some(R=>R.tunnel);if(c=$y[l++%$y.length],h=4.2+l*7%5*.4,f=y.h,c==="roadside"){let D=y.i+Math.round(It(E*1.5,24,88)/pn),R=l%4<2?1:-1,N=0,z=0;for(let k=0;k<24&&!z;k++){let V=D+(k>>1)*2,K=k%2?-R:R;!t.beside.some(([nt,A,C])=>A===K&&Math.abs(nt-V)<=C)&&!t.S.slice(Math.max(0,V-30),V+4).some(nt=>nt.lift)&&(N=V,z=K)}if(!z||N>t.n-3||b(N-y.i+14))c="low";else{let k=t.S[N],V=z*(pe+2.6);p.set(k.pos.x+k.r.x*V,k.pos.y+Xn(k,V)+1.8+l%3*.9,k.pos.z+k.r.z*V),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/zc)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=It(y,0,this.length),a=0,h=0;let E=Math.floor(r*zc);o=i?i[E][0]:g(e[E],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,E){let M=Math.min(e.length-2,Math.floor(r*zc)),m=It(r*zc-M,0,1),b=C=>e[It(C,0,e.length-1)],[D,R,N,z]=[M-1,M,M+1,M+2].map(b),k=Math.hypot(N[0]-R[0],N[2]-R[2])>12;y.x=k?R[0]:qy(D[0],R[0],N[0],z[0],m),y.z=k?R[2]:qy(D[2],R[2],N[2],z[2],m),y.y=k?R[1]:Ue(R[1],N[1],m),y.h=R[3]+Be(R[3],N[3])*m;let V=r>=this.length||k?0:zc;if(y.vx=(N[0]-R[0])*V,y.vz=(N[2]-R[2])*V,y.vy=(N[1]-R[1])*V,!i)return y.i=o=g(R,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let K=i[M],nt=i[M+1]||K,A=C=>Ue(K[C],nt[C],m);return y.i=K[0],y.drifting=!!K[1],y.boost=K[2],y.air=!!K[3],y.steer=A(4),y.charge=K[5],y.lead=A(6),E.roll=A(7),E.pitch=A(8),E.y=A(9),y.drifting&&(y.h-=y.steer*.2),K.slice(Xy).map((C,B)=>A(Xy+B))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,E){let M=Math.hypot(y.vx,y.vz),m=n.aspect<1?1.35:1;f+=Be(f,y.h)*(1-Math.exp(-7*E)),d+=E*.3;let b=(N,z,k)=>n.position.set(y.x+Math.sin(N)*z*m,y.y+k,y.z+Math.cos(N)*z*m),D=50;_.set(y.x,y.y+.8,y.z);let R=this.shot==="TV"?S(y,M,E):this.shot.toLowerCase();if(R==="roadside")n.position.copy(p),D=It(Math.atan(5.5*m/Math.max(4,p.distanceTo(_)))*115,12,62);else if(R==="chase")b(f+Math.PI,7.4,2.7),_.y+=.5,D=62;else if(R==="low")b(f+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,D=66;else if(R==="front")b(f+.35,6.4,1.3),D=56;else if(R==="above")b(f+Math.PI*.85,19,15),D=44;else if(R==="circle")b(d,9.5,2.6),D=52;else{let{yaw:N,up:z,far:k}=this.free,V=Math.cos(z)*k;n.position.set(y.x+Math.sin(N)*V,y.y+.7+Math.sin(z)*k,y.z+Math.cos(N)*V)}["chase","low","front","circle"].includes(R)&&v(y),n.lookAt(_),n.fov=D,n.updateProjectionMatrix()}}}async function Jy(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var $a={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Ky=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,jy=()=>Object.fromEntries(Object.entries($a).map(([n,[,t]])=>[n,[...t]])),Zi=jy();{let n=ht.get("keys");n&&Object.keys($a).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Ky.test(e)))&&(Zi=Object.fromEntries(Object.keys($a).map(t=>[t,n[t].slice(0,2)])))}var nd=n=>Object.keys(Zi).find(t=>Zi[t].includes(n));function Qy(n,t){if(!Ky.test(t))return!1;let e=Zi[n][0],i=nd(t);return i===n?Zi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Zi[i]=Zi[i].filter(s=>s!==t),Zi[i].length||(Zi[i]=[e])),Zi[n][0]=t),ht.set("keys",Zi),!0}function tv(){Zi=jy(),ht.drop(n=>n==="keys")}var ev=null,nv=async()=>{try{ev=await navigator.keyboard?.getLayoutMap?.()}catch{}},a0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},xA=n=>(!a0[n]||a0[n].length===1&&!n.startsWith("Arrow"))&&ev?.get(n)?.toUpperCase()||a0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),ti=n=>[...new Set(Zi[n].map(xA))];var sv="BOOTSPRINT1.",pr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,sd=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Xa=(n,t,e=()=>!1)=>{let i={...sd(n)};for(let[s,r]of Object.entries(sd(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&pr(r)&&(i[s]=pr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},id=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),rd={tour:Xa,stats:Xa,eventWins:Xa,cups:(n,t)=>Xa(n,t,()=>!0),events:(n,t)=>Xa(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>Xa(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>id(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>id(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!pr(t.won)||!pr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>id(n,t,e=>typeof e=="string"&&!!_s(e)).slice(0,8),badges:(n,t)=>id(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!pr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])rd[n]=(t,e)=>pr(e)?pr(t)?Math.max(t,e):e:t;var _A=new RegExp(`^(?:${Nc})$`);async function rv(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var iv=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},yA=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function ov(){let n={best:{}};for(let e in rd){let i=ht.get(e);i!==null&&(n[e]=i)}for(let e of ht.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=ht.get(e);pr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return sv+(typeof CompressionStream=="function"?"z"+iv(await rv(t,new CompressionStream("deflate-raw"))):"p"+iv(t))}async function av(n){let t=new RegExp(`${sv.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=yA(t[2]);if(t[1]==="z"&&(s=await rv(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=sd(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in rd)if(e[s]!==void 0&&e[s]!==null){let r=rd[s](ht.get(s),e[s]);r!=null&&ht.set(s,r)}let i=0;for(let[s,r]of Object.entries(sd(e.best)).slice(0,1e3)){if(!_A.test(s)||!Array.isArray(r)||!r.every(pr)||r[0]<12||r.length>8)continue;let o=ht.get("best4."+s);o&&o.time<=r[0]||(ht.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Yn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),cv=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ri=()=>cv(new Date),vA=()=>{let n=new Date;return n.setDate(n.getDate()-1),cv(n)};function l0(){let n=ht.get("streak");return n&&(n.day===ri()||n.day===vA())?n.n|0:0}function hv(){let n=ht.get("streak");if(n?.day===ri())return n.n|0;let t=l0()+1;return ht.set("streak",{day:ri(),n:t}),t}function uv(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function c0(n){let t=new RegExp(`^#race=(${Nc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!_s(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function od(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function fv(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var qa={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},lv=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function dv({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${lv(l,"drift boost")}`,c?`\u{1F4A5} ${lv(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${qa[r||""]} ${Yn(s)}, ${o} place`,a.map(p=>qa[p]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var xv=n=>{let t=ht.get(n);return t&&typeof t=="object"?t:{}},Ya=xv("stats"),ad=xv("goals"),Za=!1;function ld(){let n=ri();return ad.day!==n&&(ad={day:n,n:{},done:[]}),ad}var h0=!1,u0=n=>{h0=n};function Qe(n,t=1){if(h0)return;let e=ld();Ya[n]=(Ya[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Za=!0}function No(n,t){if(h0)return;let e=ld();t>(Ya[n]||0)&&(Ya[n]=t,Za=!0),t>(e.n[n]||0)&&(e.n[n]=t,Za=!0)}function gr(){!Za||gr.off||(Za=!1,ht.set("stats",Ya),ht.set("goals",ad))}function f0(){Za=!1,gr.off=!0}var Ne=n=>Ya[n]||0,mr=n=>n===1?"":"s",pv=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${mr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${mr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${mr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${mr(n)}`,[1,2]],["km",n=>`Drive ${Ao(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Ao(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${mr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${mr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${mr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${mr(n)} in free roam`,[1,2]],...Object.entries(ke).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${mr(e)} in ${t.label}`,[1,2]])];function cd(){let n=ld(),t=nn(mn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=pv[Math.floor(t()*pv.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${as(o).split(" ")[0]} of ${Ao(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function d0(){let n=cd().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)ld().done.push(t.i),Qe("stars");return n.length&&gr(),n}var Uo=()=>Math.floor(Ne("stars")),MA=()=>(ht.get("wheels")?.length||0)+(ht.get("wheels-isles")?.length||0),Hc=(n,t=1)=>Object.entries(Io()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,mv=()=>Object.values(Do()).filter(n=>n===1).length,gv=n=>Ao(Math.floor(n)),bA=[["\u{1F3C1}","First Finish","Finish a race",()=>Ne("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ne("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ne("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ne("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ne("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ne("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ne("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ne("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${hr(285)}`,()=>Ne("top"),285,hr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ne("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Ao(500)}`,()=>Ne("km"),500,gv],["\u{1F949}","Medal Wall",`Win a medal on all ${$n.length} tracks`,()=>Hc(""),$n.length],["\u{1F947}","Golden",`Win gold on all ${$n.length} tracks`,()=>Hc("",3),$n.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Hc("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>Hc("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Hc("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",mv,1],["\u{1F451}","Clean Sweep",`Win all ${ws.length} cups`,mv,ws.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",MA,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(ht.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ne("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ne("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ne("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ne("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ne("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Ao(15)} in one marathon`,()=>Ne("marathonKm"),15,gv],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ne("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag with friends",()=>Ne("tagWins"),1]],Gc=()=>bA.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function p0(){let n=ht.get("badges")||[],t=Gc().filter(e=>e.won&&!n.includes(e.name));return t.length&&ht.set("badges",[...n,...t.map(e=>e.name)]),t}function _v(){let n=[...ht.get("made")||[],...jf().tracks];ht.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of ht.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=ht.get(i);s?.path&&ht.set(i,{time:s.time,splits:s.splits})}}var SA={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Vc=[56,20,56],yv={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},wA=yv.rain.drops,EA=120,m0=30,g0=1400;function vv(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(B,H)=>{let F=Math.random()*Math.PI*2,Y=4+Math.random()*7;i.set([Math.cos(F)*Y,Math.sin(F)*Y*.65,H],B*3)};for(let B=0;B<70;B++)r(B,-5-Math.random()*40);let o=new Me;o.setAttribute("position",new en(s,3));let a=new Nr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new uo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:EA},()=>{let B=new Ni(new Ei({map:is(),transparent:!0,depthWrite:!1}));return B.visible=!1,n.add(B),{m:B,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new On(.38,1);h.rotateX(-Math.PI/2);let f=new pi(h,new we({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),g0);f.frustumCulled=!1,f.count=0,n.add(f);let d=[null,null],u=new Je,p=new $,_=new Float32Array(m0*6),g=new Me;g.setAttribute("position",new en(_,3));let x=new uo(g,new Nr({color:new St(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Hn}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:m0},()=>({p:new $,v:new $,life:0})),S=0,y=0,E=0,M=420,m=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),D=new Me;D.setAttribute("position",new en(b,3));let R=new Qs({map:is(),transparent:!0,depthWrite:!1,opacity:.85}),N=new Ur(D,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let z=null,k=0,V=new Float32Array(wA*6),K=new Me;K.setAttribute("position",new en(V,3));let nt=new uo(K,new Nr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));nt.frustumCulled=!1,nt.visible=!1,n.add(nt);let A=null,C=(B,H)=>(B%H+H)%H;return{air(B){if(A=yv[B]||null,A&&nt.material.color.set(A.color).multiplyScalar(A.bright),z=SA[B]||null,!z)return;let[H,F,,,Y,Z]=z;R.color.set(H).multiplyScalar(Z?2:1),R.size=F*2,R.blending=Z?Hn:Gr,R.needsUpdate=!0,D.setDrawRange(0,Y)},drift(B,H,F,Y){if(nt.visible=!!A&&F,k+=B,nt.visible){let{box:rt,up:Tt,speed:$t,drift:Gt,tail:Kt}=A,oe=Math.floor(A.drops*(Y?.4:1)),_t=[H.x,H.y+Tt,H.z];K.setDrawRange(0,oe*2);for(let Dt=0;Dt<oe;Dt++){let Lt=m[Dt*2%m.length],qt=m[(Dt*2+1)%m.length],Ot=m[Dt*3%m.length],le=$t*(1+Lt*.32),Xt=[Lt*97*rt[0]/44+k*Gt[0],qt*61*rt[1]/22-k*le,Ot*83*rt[2]/44+k*Gt[1]];for(let te=0;te<3;te++)Xt[te]=_t[te]+C(Xt[te]-_t[te],rt[te])-rt[te]/2;V.set([Xt[0],Xt[1],Xt[2],Xt[0]+Kt[0],Xt[1]+Kt[1],Xt[2]+Kt[2]],Dt*6)}K.attributes.position.needsUpdate=!0}if(N.visible=!!z&&F,!N.visible)return;let[,,Z,q,it,,ut=0]=z,bt=[H.x,H.y+2,H.z];for(let rt=0;rt<it;rt++){let Tt=m[rt*4],$t=m[rt*4+1],Gt=m[rt*4+2],Kt=.7+m[rt*4+3]*.6,oe=[Tt*Vc[0]+k*ut*Kt+Math.sin(k*Kt+Tt*40)*q,$t*Vc[1]-k*Z*Kt,Gt*Vc[2]+Math.cos(k*Kt*.8+Gt*40)*q];for(let _t=0;_t<3;_t++)b[rt*3+_t]=bt[_t]+C(oe[_t]-bt[_t],Vc[_t])-Vc[_t]/2}D.attributes.position.needsUpdate=!0},puff(B,H,F,Y,Z=0,q=1,it=0,ut=.7,bt=2,rt=.6,Tt=.65){let $t=c[S++%c.length];$t.m.position.set(B,H,F),$t.m.scale.setScalar(rt),$t.m.material.color.set(Y),$t.m.visible=!0,$t.v.set(Z,q,it),$t.life=$t.max=ut,$t.grow=bt,$t.alpha=Tt},mark(B,H,F,Y){p.set(H,F+.06,Y);let Z=d[B];if(!Z||Z.distanceTo(p)>6){d[B]=p.clone();return}let q=Z.distanceTo(p);q<.7||(u.position.copy(Z).lerp(p,.5),u.lookAt(p),u.scale.set(1,1,q*1.05),u.updateMatrix(),f.setMatrixAt(y++%g0,u.matrix),f.count=Math.min(y,g0),f.instanceMatrix.needsUpdate=!0,Z.copy(p))},lift(){d[0]=d[1]=null},spark(B,H,F,Y,Z){let q=v[E++%m0];q.p.set(B,H,F),q.v.set(Y+(Math.random()-.5)*9,2+Math.random()*5,Z+(Math.random()-.5)*9),q.life=.25+Math.random()*.3},clear(){c.forEach(B=>{B.life=0,B.m.visible=!1}),v.forEach(B=>B.life=0),y=f.count=0,this.lift()},streak(B,H,F){if(a.opacity=F,l.visible=F>.01,!!l.visible){for(let Y=0;Y<70;Y++){i[Y*3+2]+=H*B*1.4,i[Y*3+2]>-3&&r(Y,-35-Math.random()*10);let Z=i[Y*3],q=i[Y*3+1],it=i[Y*3+2];s.set([Z,q,it,Z,q,it-H*.06],Y*6)}o.attributes.position.needsUpdate=!0}},update(B){for(let H of c)H.life<=0||(H.life-=B,H.m.position.addScaledVector(H.v,B),H.m.scale.addScalar(H.grow*B),H.m.material.opacity=Math.max(0,H.life/H.max)*H.alpha,H.m.visible=H.life>0);v.forEach((H,F)=>{H.life>0&&(H.life-=B,H.v.y-=22*B,H.p.addScaledVector(H.v,B));let Y=H.life>0?.025:0;_.set([H.p.x,H.p.y,H.p.z,H.p.x-H.v.x*Y,H.p.y-H.v.y*Y,H.p.z-H.v.z*Y],F*6)}),g.attributes.position.needsUpdate=!0}}}function Mv(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,p,_,g)=>{t.save(),t.translate(u,p),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(u,p,_){let g=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=y;for(let E of c.roads)t.beginPath(),E.forEach(([M,m],b)=>b?t.lineTo(g(M),x(m)):t.moveTo(g(M),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let y=g(S.px??S.x),E=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&y>-5&&y<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,E,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let m=S.from+(S.to-S.from)*M/8;t.lineTo(g(Math.sin(m)*S.r),x(Math.cos(m)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let y=g(S.x),E=x(S.z);y>0&&y<i&&E>0&&E<s&&t.fillRect(y-2,E-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(It(g(v.x),7,i-7),It(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let y=It(g(S.x),5,i-5),E=It(x(S.z),5,s-5),M=y===g(S.x)&&E===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let S of _){let y=It(g(S.x),9,i-9),E=It(x(S.z),9,s-9);t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(y,E,5,0,Math.PI*2),t.fill(),t.stroke(),S.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(y,E,8,0,Math.PI*2),t.stroke())}f(i/2,s/2,u.h,p)}return{load(u){if(c=u.roam?u:null,c)return;let p=u.S.slice(u.start,u.finish).map(b=>b.pos),_=p.map(b=>b.x),g=p.map(b=>b.z),x=Math.min(..._),v=Math.max(..._),S=Math.min(...g),y=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,y-S));a=b=>i/2-(b.x-(x+v)/2)*E,l=b=>s/2-(b.z-(S+y)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,D]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=D,M.beginPath(),p.forEach((R,N)=>N?M.lineTo(a(R),l(R)):M.moveTo(a(R),l(R))),M.stroke();let m=p.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(m)-5,l(m)-3,10,6)},draw(u,p,_){if(c)return d(u,_,p);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of p)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,_)}}}var He,ki,Ja,$c,Xc,qc,x0,_0,y0,Yc,v0,M0,b0,S0,w0,Zc,Jc,hd,Ai={muted:!!ht.get("muted"),volume:It(ht.get("volume")??.7,0,1)};function ud(n){Object.assign(Ai,n),ht.set("muted",Ai.muted),ht.set("volume",Ai.volume),ki&&(ki.gain.value=Ai.muted?0:Ai.volume*1.4)}var Ln=(n,t,...e)=>{let i=n==="gain"?He.createGain():He.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Wc=()=>{let n=He.createBufferSource();return n.buffer=Ja,n.loop=!0,n.start(),n};function fd(){if(He)return void(He.state==="suspended"&&He.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;He=new n,ki=Ln("gain",{}),ki.connect(He.destination),ud({}),qc=Ln("lowpass",{frequency:600}),x0=Ln("gain",{gain:0}),qc.connect(x0).connect(ki),$c=He.createOscillator(),$c.type="sawtooth",$c.connect(qc),$c.start(),Xc=He.createOscillator(),Xc.type="square";let t=Ln("gain",{gain:.35});Xc.connect(t).connect(qc),Xc.start(),Zc=He.createOscillator(),Zc.type="sawtooth",Jc=Ln("gain",{gain:0}),hd=He.createStereoPanner?.(),Zc.connect(Ln("lowpass",{frequency:900})).connect(Jc),(hd?Jc.connect(hd):Jc).connect(ki),Zc.start(),Ja=He.createBuffer(1,He.sampleRate,He.sampleRate);let e=Ja.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;_0=Ln("bandpass",{frequency:1250,Q:14}),y0=Ln("bandpass",{frequency:2100,Q:18}),Yc=Ln("gain",{gain:0}),Wc().connect(_0).connect(Yc),Wc().connect(y0).connect(Yc),Yc.connect(ki),v0=Ln("gain",{gain:0}),Wc().connect(Ln("highpass",{frequency:2600})).connect(v0).connect(ki),b0=Ln("bandpass",{frequency:500,Q:.7}),M0=Ln("gain",{gain:0}),Wc().connect(b0).connect(M0).connect(ki),w0=Ln("bandpass",{frequency:2400,Q:.4}),S0=Ln("gain",{gain:0}),Wc().connect(w0).connect(S0).connect(ki)}var bv=()=>({ac:He,master:ki,noise:Ja,silent:Ai.muted||!Ai.volume});function Ce(n,t=.15,e=.08){if(!He||Ai.muted)return;let i=He.createOscillator(),s=Ln("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,He.currentTime),s.gain.exponentialRampToValueAtTime(.001,He.currentTime+t),i.connect(s).connect(ki),i.start(),i.stop(He.currentTime+t)}function Sv(){if(!He||Ai.muted)return;let n=He.currentTime,t=He.createBufferSource(),e=Ln("bandpass",{Q:1.3}),i=Ln("gain",{gain:0});t.buffer=Ja,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(ki),t.start(n),t.stop(n+.95)}function wv(n=1){if(!He||Ai.muted)return;let t=He.currentTime,e=He.createBufferSource(),i=Ln("lowpass",{frequency:700+Math.random()*900}),s=Ln("gain",{gain:0});e.buffer=Ja,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(ki),e.start(t,Math.random()*.5),e.stop(t+.25)}function dd(n,t=99,e=0,i=0,s=0){if(!He)return;let r=He.currentTime,{gear:o,rpm:a}=zf(i*3.6);Zc.frequency.setTargetAtTime((50+a*128+o*6)*It(1+s/160,.75,1.3),r,.05),Jc.gain.setTargetAtTime(n?.085*It(1-t/38,0,1)**2:0,r,.06),hd?.pan.setTargetAtTime(It(e,-1,1)*.8,r,.06)}function Ev(n,t){He&&(w0.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,He.currentTime,.1),S0.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,He.currentTime,.15))}function pd(n,t=0,e=0,i=!1,s=!1){if(!He)return;n||dd(!1);let r=He.currentTime,o=(h,f,d=.04)=>h.setTargetAtTime(f,r,d),{gear:a,rpm:l}=zf(t*3.6),c=42+l*118+a*6+(i?22:0);o($c.frequency,c),o(Xc.frequency,c*.5),o(qc.frequency,380+l*900),o(x0.gain,n?.04+l*.02:0),o(_0.frequency,1150+e*250+Math.random()*120),o(y0.frequency,2e3+Math.random()*220),o(Yc.gain,n?e*.5:0,.05),o(v0.gain,n&&s?.07:0,.02),o(b0.frequency,400+t*10),o(M0.gain,n?i?.09:t*6e-4:0,.08)}var Kc=[0,2,3,5,7,8,10],Tv=[0,2,4,5,7,9,11],Av=[0,2,3,5,7,9,10],md={woods:{bpm:124,key:45,scale:Kc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Av,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Kc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:Tv,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Kc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:Tv,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Kc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:Av,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Kc,chords:[0,6,3,4],warm:1,swing:.12}},TA=n=>440*2**((n-69)/12);function A0(n,t,e){let i=(g,x)=>{let v=n.createGain();return v.gain.value=g,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,v,S,y,E,M,m=0,b=0,D=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),z=i(0);if(R.type=g,R.frequency.value=x,R.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(E,v),N.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),v+S),z.gain.setValueAtTime(1e-4,v),z.gain.linearRampToValueAtTime(y,v+D),z.gain.setValueAtTime(y,v+Math.max(D,S*.55)),z.gain.exponentialRampToValueAtTime(1e-4,v+S),R.connect(N).connect(z).connect(M),m){let k=i(m,a);z.connect(k)}R.start(v),R.stop(v+S+.02)},f=(g,x,v,S,y)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),m=i(0);E.buffer=e,M.type=S,M.frequency.value=y,m.gain.setValueAtTime(v,g),m.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(m).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},d=(g,x)=>{let v=n.createOscillator(),S=i(0);v.frequency.setValueAtTime(150,g),v.frequency.exponentialRampToValueAtTime(46,g+.11),S.gain.setValueAtTime(x,g),S.gain.exponentialRampToValueAtTime(1e-4,g+.24),v.connect(S).connect(o),v.start(g),v.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,p="";function _(g){let x=nn(mn("tune "+g)),v=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(E=It(E+Math.floor(x()*5)-2,0,9),E))},[S,y]=[v(),v()];u=[S,S,y,S],p=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,v,S,y){S!==p&&_(S);let E=md[v]||md.woods,M=60/E.bpm,m=g%16,b=Math.floor(g/16),D=E.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),m%2&&(x+=E.swing*M/4);let R=(k,V=0)=>TA(E.key+12*V+E.scale[(k%7+7)%7]+12*Math.floor(k/7)),N=[0,2,4,5,7,9,11];if(m===0)for(let k of[0,2,4])for(let V of[-7,7])h("sawtooth",R(D+k,1),x,M*3.95,.022,620*E.warm+y*700,r,0,V,.12);(y>.1||m%2===0)&&h("square",R(D+[0,2,4,7][u.picks[m]],2),x,M*.3,y>.1?.024:.016,(900+y*1500)*E.warm,r,.5),y>.1&&(m%2===0&&h("sawtooth",R(D,m%8===6?1:0),x,M*.42,.1,340+y*260,r),f(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),y>.3&&(m%4===0&&d(x,.42),m%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),b%4===3&&m>12&&f(x,.08,.04+(m-12)*.02,"bandpass",1500));let z=u[b%4][m];if(y>.6&&z!==null&&b%8<4+(y>.85?4:0)){let k=R(D+N[z%7]%7+(z>6?7:0),2);h("triangle",k,x,M*.85,.06,2600,s,.45),h("sawtooth",k,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(md[g]||md.woods).bpm/4}}var Fo={volume:It(ht.get("music")??.5,0,1)},gd=null,xd=null,Ka=null,E0=0,ja=0,T0={place:"woods",seed:"",heat:0,muffled:!1};function R0(n){Fo.volume=It(n,0,1),ht.set("music",Fo.volume),xd&&(xd.gain.value=Fo.volume*1.1)}function Rv(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=bv();if(s){if(gd||(Ka=s.createBiquadFilter(),Ka.type="lowpass",Ka.frequency.value=12e3,xd=s.createGain(),Ka.connect(xd).connect(r),gd=A0(s,Ka,o),R0(Fo.volume)),T0.muffled!==i&&Ka.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),T0.place!==n&&(E0=Math.ceil(E0/16)*16),T0={place:n,seed:t,heat:e,muffled:i},a||!Fo.volume||document.hidden||s.state!=="running"){ja=0;return}for(ja<s.currentTime&&(ja=s.currentTime+.05);ja<s.currentTime+.2;)gd.step(E0++,ja,n,t,e),ja+=gd.beat(n)}}function Cv(n){let t=ht.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${ti("gas").join(" or ")} just before GO`,drift:`Tap ${ti("drift")[0]}${l?` or ${ti("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${ti("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,L("#tip").textContent=o?i[o]:"",L("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,ht.set("learned2",t))},hide:()=>r("")}}var Oo=[{title:"Speed up",keys:()=>`Hold ${ti("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${ti("left").join(" or ")} and right with ${ti("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${ti("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${hr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${ti("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${ti("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],AA=14,RA=1.3;function Iv({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Oo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Oo[e]?.begin?.(l)};return{get at(){return e},steps:Oo.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Oo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Oo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let d=Oo[e],u=d.need(c,i)&&i.secs>1.2,p=u?"Nice!":o(f)+(d.help&&i.secs>AA?" "+(d.help.call?d.help():d.help):"");p!==r&&(r=p,L("#lesson").className=u?"good":"",L("#lessonStep").textContent=`${e+1} of ${Oo.length}: ${d.title}`,L("#lessonText").textContent=p),u&&(s=RA,n(e))}}}var CA=8,Pv=Object.keys(ke).slice(0,9),Lv=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],IA={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function C0(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...Nf(t).out],c=l.map(y=>y.x),h=l.map(y=>y.z),f=Math.min(...c),d=Math.max(...c),u=Math.min(...h),p=Math.max(...h),_=Math.min((o-s*2)/Math.max(d-f,1),(a-s*2)/Math.max(p-u,1),i?.5:.2),g=y=>o/2-(y.x-(f+d)/2)*_,x=y=>a/2-(y.z-(u+p)/2)*_,v=(y,E,M,m)=>{r.lineWidth=M,r.strokeStyle=m,r.beginPath(),r.moveTo(g(l[y]),x(l[y]));for(let b=y;b<E;b++){let[D,R,N,z]=[l[Math.max(0,b-1)],l[b],l[b+1],l[Math.min(l.length-1,b+2)]];r.bezierCurveTo(g(R)+(g(N)-g(D))/6,x(R)+(x(N)-x(D))/6,g(N)-(g(z)-g(R))/6,x(N)-(x(z)-x(R))/6,g(N),x(N))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;v(0,S,e+6,"rgba(8,11,20,.8)"),v(0,S,e,"#ffffff"),i&&([...t].forEach((y,E)=>{let M=IA[ss[y].has];M&&v(1+E*3,4+E*3,e,M)}),t.length&&v(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(g(l[0]),x(l[0]),e+1,0,7),r.fill())}function Dv({race:n,best:t}){let e=String(ht.get("draft")||"").split("."),i=[...e[2]||""].filter((h,f,d)=>ss[h]&&!ka(d.slice(0,f),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(ht.get("made")||[]).filter(h=>typeof h=="string"&&_s(h)),a=Object.entries(ss).map(([h,f])=>{let d=document.createElement("button"),u=document.createElement("span"),p;return f.icon?(p=document.createElement("i"),p.textContent=f.icon):(p=document.createElement("canvas"),p.width=p.height=64,C0(p,h,{wide:7,extras:!1,room:9})),p.ariaHidden="true",u.textContent=f.name,d.type="button",d.append(p,u),d.onclick=()=>{let _=ka(i,h);if(_){L("#buildInfo").textContent=_;return}i.push(h),l()},[h,d]});L("#pieceList").replaceChildren(...a.map(([,h])=>h)),L("#buildPlace").append(...Pv.map((h,f)=>new Option(`${ke[h].emoji} ${ke[h].label}`,f)));function l(){ht.set("draft",`${s}.${r}.${i.join("")}`),L("#buildPlace").value=s;for(let[u,p]of Lv)L(u).ariaPressed=String(p===r);C0(L("#buildMap"),i.join(""));let h=G_-i.length,f=(i.length*186+230)/1e3;L("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>ss[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",L("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${os(Rc(s,r,i)).name}: ${as(f)}, ${i.length} of ${Tm} pieces.`;for(let[u,p]of a)p.ariaDisabled=String(!!ka(i,u));L("#buildGo").disabled=h>0,L("#buildUndo").disabled=L("#buildClear").disabled=!i.length;let d=o();L("#madeHead").hidden=L("#madeNote").hidden=!d.length,L("#madeList").replaceChildren(...d.map(u=>{let{pieces:p}=_s(u),_=os(u),g=document.createElement("button"),x=document.createElement("canvas"),v=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",C0(x,p,{wide:4,room:10}),v.textContent=`${ke[_.place].emoji} ${_.name}`,S.textContent=t(u)||"Not finished yet",g.type="button",g.className="trackpick",g.append(x,v," ",S),g.onclick=()=>{c(u),L("#buildGo").focus()},g}))}function c(h){let f=_s(h);f&&(s=f.place,r=f.sky,i=[...f.pieces],l())}L("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,f]of Lv)L(h).onclick=()=>{r=f,l()};return L("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},L("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},L("#buildLuck").onclick=()=>{i=Uf(),s=Math.floor(Math.random()*Pv.length),l()},L("#buildGo").onclick=()=>n(Rc(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let f=o();if(!f.length)return;let d=document.createElement("optgroup");d.label="Built tracks",h.append(d),d.append(...f.map(u=>{let p=os(u);return new Option(`${ke[p.place].emoji} ${p.name}${p.storm?", storm":p.night?", night":""}`,u)}))},remember(h){_s(h)&&ht.set("made",[h,...o().filter(f=>f!==h)].slice(0,CA))}}}var PA=2,I0=2,LA=32,DA=4,NA=n=>1.62*.885**(n-1);function Nv(){let n={stage:0,left:DA,metres:0,out:0,id:"",bag:[]};return P0(n),n}function P0(n){n.bag.length||(n.bag=$n.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function L0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*NA(n.stage)}function _d(n,t){n.left=Math.min(LA,Math.max(0,n.left)+t),n.out=0}var yd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*PA)/1e3,Uv=[330,190,75],Fv=.8;var UA=["Red","Blue","White","Lime"],FA=[5,3,2,1];function Ov(n,t){let e=UA.slice(0,n),i=$n.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var jc=n=>n.tracks[n.race],tl=n=>n.order[n.turn],Qa=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Qc=n=>Qa(n).find(t=>t.time!==null)||null;function Bv(n,t){return n.runs.push({seat:tl(n),...t}),n.turn++,n.turn<n.order.length?!1:(Qa(n).forEach((e,i)=>{e.got=e.time===null?0:FA[i],n.points[e.seat]+=e.got}),!0)}var D0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function kv(n){n.order=vd(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var vd=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Qa(n).findIndex(i=>i.seat===t.seat)-Qa(n).findIndex(i=>i.seat===e.seat));var zv=null;function Hv(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=zv=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=_=>(a.buttons[_]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let _ in h)h[_]!==!!e[_]&&(n[_]=h[_],e[_]=h[_]);for(let[_,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(_),e[g]=l(g);let f=a.axes[0]||0,d=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(d))>.6,p=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(d)>=Math.abs(f)?d<0?"up":"down":f<0?"left":"right":"";return p&&(p!==i||o>s)&&(s=o+(p===i?130:380),t(p)),i=p,!0}}function Gv(n,t){let e=Math.min(1,n);try{zv?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var OA="button, a[href], select, input, textarea";function N0(n,t){let e=[...n.querySelectorAll(OA)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),d=f.left+f.width/2-a,u=f.top+f.height/2-l,p=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(p<-4)continue;let _=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(d)*.2;p+_<c&&(c=p+_,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var el={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Ji=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},BA=new xo(-1,1,1,-1,0,1),U0=class extends Me{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},kA=new U0,Yr=class{constructor(t){this._mesh=new ee(kA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,BA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Md=class extends Ji{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof jn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=or.clone(t.uniforms),this.material=new jn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Yr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var th=class extends Ji{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},bd=class extends Ji{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Sd=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Mt);this._width=i.width,this._height=i.height,e=new Tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Md(el),this.copyPass.material.blending=nr,this.timer=new lc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}th!==void 0&&(o instanceof th?i=!0:o instanceof bd&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Mt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var wd=class extends Ji{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new St}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Vv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new St(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var nl=class n extends Ji{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Mt(t.x,t.y):new Mt(256,256),this.clearColor=new St(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Tn(r,o,{type:Gn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Tn(r,o,{type:Gn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Tn(r,o,{type:Gn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Vv;this.highPassUniforms=or.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new jn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Mt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=or.clone(el.uniforms),this.blendMaterial=new jn({uniforms:this.copyUniforms,vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,premultipliedAlpha:!0,blending:Hn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new St,this._oldClearAlpha=1,this._basic=new we,this._fsQuad=new Yr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Mt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new jn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Mt(.5,.5)},direction:{value:new Mt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new jn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};nl.BlurDirectionX=new Mt(1,0);nl.BlurDirectionY=new Mt(0,1);var eh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Ed=class extends Ji{constructor(){super(),this.isOutputPass=!0,this.uniforms=or.clone(eh.uniforms),this.material=new Ra({name:eh.name,uniforms:this.uniforms,vertexShader:eh.vertexShader,fragmentShader:eh.fragmentShader}),this._fsQuad=new Yr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},De.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===dc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var F0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],Wv=n=>F0.filter(([t,e],i)=>!i||F0[i-1][0]!==t||Math.min(n,F0[i-1][1])!==Math.min(n,e));function $v(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Td={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Bo=["shadows","glow","shake","particles"];function Xv(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function qv({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=y=>({level:y,...Td[y],shake:s}),o=ht.get("gfx"),a=o&&Td[o.level]&&Bo.every(y=>typeof o[y]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Bo.map(y=>[y,o[y]]))}:r(Xv()),h=null,f=()=>Math.floor(Date.now()/864e5),d=7,u=null;function p(){let y=Wv(devicePixelRatio||1),E=ht.get("autogfx"),M=E&&f()-E.day<d?y.findIndex(([D,R])=>D===E.level&&R===E.sharp):-1,m=M>=0?M:y.findIndex(D=>D[0]===Xv()),b=([D,R])=>Object.assign(c,r(D),{sharp:R});b(y[m]),u=M>=0&&E.settled?null:$v(y,m,(D,R)=>{b(D),ht.set("autogfx",{level:D[0],sharp:D[1],settled:R,day:f()}),v()})}a||p();let _=null,g=null;function x(){_=new Sd(n,new Tn(1,1,{type:Gn,samples:4}));let y=new nl(new Mt(256,256),.55,.4,1.75),E=y.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new wd(t,e)),_.addPass(y),_.addPass(new Ed)}function v(){let y=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(y),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(y),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",v),v();let S=()=>{l=!0,ht.set("gfx",Object.fromEntries(["level",...Bo].map(y=>[y,c[y]])))};return{settings:c,watch(y){h=y,y(c)},get chosen(){return l},get match(){return Bo.every(y=>y==="shake"||c[y]===Td[c.level][y])?c.level:""},pick(y){Object.assign(c,Td[y],{level:y}),S(),v()},toggle(y,E){c[y]=E,S(),v()},automatic(){l=!1,ht.set("gfx",null),ht.set("autogfx",null),p(),v()},report(y){return!l&&!!u?.report(y)},reflections(y){let E=new ho,[M,m,b]=y.sky.map(C=>new St(C)),D=new St(y.ground),R=new St,N=new Bn(20,32,24),z=N.attributes.position,k=[];for(let C=0;C<z.count;C++){let B=z.getY(C)/20;B<0?R.copy(D).multiplyScalar(.45):B<.25?R.lerpColors(b,m,B*4):R.lerpColors(m,M,Math.min(1,(B-.25)*2)),k.push(R.r,R.g,R.b)}N.setAttribute("color",new Jt(k,3)),E.add(new ee(N,new we({vertexColors:!0,side:zn})));let V=(C,B)=>new we({color:new St(C).multiplyScalar(B)}),K=new ee(new Bn(2.6,12,8),V(y.sun,6));K.position.set(8,6,16),E.add(K);for(let C of[-12,12]){let B=new ee(new An(.5,1.6,22),V(16777215,2));B.position.set(C,9,0),E.add(B)}let nt=new Ua(n),A=nt.fromScene(E,.02);return nt.dispose(),E.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()}),g?.dispose(),g=A,g.texture},render(){c.glow?_.render():n.render(t,e)}}}var sn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},O0={roll:[95,11],pitch:[120,13],heave:[190,13]},Er;try{Er=new Cf({canvas:L("#game"),antialias:!0})}catch(n){throw L("#nogl").hidden=!1,n}Er.shadowMap.enabled=!0;Er.shadowMap.type=_o;Er.toneMapping=vo;Er.toneMappingExposure=1;lr.anisotropy=Er.capabilities.getMaxAnisotropy();var bn=new ho,Ie=new di(62,1,.5,1600),W0=new nc(14478591,5591103,2.3);bn.add(W0);bn.add(new ac(16765600,.35));var Rs=new oc(16763024,3.3);Object.assign(Rs.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Rs.shadow.bias=-4e-4;Rs.shadow.normalBias=.03;Rs.shadow.radius=1.5;bn.add(Rs,Rs.target);var gn=qv({renderer:Er,scene:bn,camera:Ie,sun:Rs}),Zn=matchMedia("(prefers-reduced-motion: reduce)").matches,l1=Mv(L("#map")),HA=ry(L("#tach")),Ii=bs[ht.get("car")]&&n0(ht.get("car"))?ht.get("car"):"Comet",ei=Ws(16777215,!1,Ii);ei.rotation.order="YXZ";var c1=Ws(16777215,!0);bn.add(ei,c1);var ye=Ny(bn),Ke=vv(bn,Ie),Nn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},ah={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},$0=n=>ws.find(t=>t.prize===n),Vd=n=>!$0(n)||Do()[$0(n).name]===1,Xs=Nn[ht.get("paint")]&&Vd(ht.get("paint"))?ht.get("paint"):"White",h1=()=>Gc().filter(n=>n.won).length,GA=n=>h1()>=qr[n].need,ll=qr[ht.get("pattern")]&&GA(ht.get("pattern"))?ht.get("pattern"):"Plain",lh=Nn[ht.get("second")]&&Vd(ht.get("second"))?ht.get("second"):"Blue",Sr=(n=Nn[Xs],t=ll,e=Nn[lh])=>Uc(ei,n,t,e);Sr();var ln={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},X0=1/3,vi=matchMedia("(pointer: coarse)").matches,jr=Cv(vi),q0=n=>{vi&&!Zn&&navigator.vibrate?.(n)},Ts=ht.get("auto")??vi,Nd=!!ht.get("night"),Ud=ht.get("matched")??!0,Fd=ht.get("help")??!0,Mr=ht.get("brakeDrift")??!0,ji=c0(location.hash),J=null,zt="menu",fh={boosts:0,crashes:0},w,wr,Jr,Ki,Pe=0,ze=0,Ri=0,ko=0,Y0=0,oi=0,il=null,Od=new $,Dn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},sl=0,sh=0,rh=0,Pd=0,B0=0,Yv=0,_r=0,oh=0,cl=0,ch=0,Zv=0,Bd=!1,Jv=0,Bt=null,Go=null,vr=new Map,VA=xy(bn,Ie,L("#tags")),As=null,ae=null,br=new Map,fe=null,u1=()=>!!(Bt||As||ae),hh=()=>u1()?[]:ye,Vo=()=>Bt?[...Bt.peers.values()].filter(n=>n.p&&n.k===J.id):[],Z0=0,En=(n,t=1.4)=>{L("#msg").textContent=n,Y0=t},Wo=n=>"best4."+n;ht.drop(n=>/^best[23]?\./.test(n));var f1=[-1.05,1.05],sg=(n=!!J.night)=>{for(let t of ye)Bf(t.car,n&&!J.roam);for(let t of vr.values())Bf(t,n)};function Wd(n){let t=n.startsWith("roam")&&Nd;if(J?.id===n&&!!J.night===t)return;J=n.startsWith("roam")?my(bn,J,n,i=>Ke.air(i),ye,t):iy(bn,n,J),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[J.biome.storm]||J.biome.air),J.roam||Uy(ye,J);for(let i of ye)i.car.visible=!J.roam&&!Bt&&!ae,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!J.roam),l1.load(J),Rs.color.set(J.biome.light),W0.color.set(J.biome.fill[0]),W0.groundColor.set(J.biome.fill[1]),Rs.intensity=3.3*(J.biome.dim||1);let e=Go=gn.reflections(J.biome);for(let i of vr.values())Jd(i,e);for(let i of[ei,...ye.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;To.envMap=e,To.needsUpdate=!0,J.wet&&(J.wet.envMap=e,J.wet.envMapIntensity=.8),d1(gn.settings),sg()}function d1({detail:n}){J&&(J.extra.visible=n);for(let t of[ei,...ye.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}gn.watch(d1);function Qr(n){let t=J.S[n];w={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Dn)Dn[e]=0;ch=0,Od.set(w.x-t.t.x*9,w.y+4.2,w.z-t.t.z*9),_r=w.h,oh=0,sl=w.y,sh=rh=Pd=0}var Re=null,mh=Wy(bn),Ci=null;function WA(){let n=ji?.id===J.id?ji.ghost:null,t=Object.keys(bs)[n?.car],e=Object.keys(Nn)[n?.paint];Ci&&(bn.remove(Ci.car),Ci=null);let i=t&&e&&Jm(n.run,ji.time,J);i&&(Ci={path:i,colour:e,car:Ws(Nn[e],!0,t)},bn.add(Ci.car))}function xn(n){fd(),Wd(n),sg(),Re&&n!==Qf(Re)&&(Re=null),n.startsWith("made-")&&!Re&&jd.remember(n),ae&&n!==jc(ae)&&cg(),fe&&n!==fe.id&&(fe=null),n!==rn.map&&rn.stop();for(let t of ye)t.form=Re?By(Re,t):1;!Re&&!fe&&!J.roam&&Ud&&Fy(ye,ht.get("pace")??1.2,ht.get(Wo(n))?.time),mh.hide(),WA(),ml(),j0++,p1(n==="lesson"),Ki=J.roam||fe?null:ae?Qc(ae):ht.get(Wo(n)),fh={boosts:0,crashes:0},L("#split").textContent="",wr=[],qd=[],og=[],Jr=[],Pe=0,ze=J.roam||As||fe?.stage>1?0:3,Ri=0,ko=J.start,il=null,oi=0,Qr(J.roam?0:J.start-3),Ke.clear(),J.roam||Jf(ye,J,0),xh(),zi=0;for(let t of ye)J.roam||(t.car.visible=!u1()),t.ahead=!1;zt="race",Ye(null),L("#where").textContent=J.roam?"":(Re?`Race ${Re.race+1} of ${Po(Re).tracks.length}: `:ae?`${tl(ae)}'s turn: `:"")+J.name+Xd(J),J.roam?(J.moved(),En("Find the gold wheels",2.2)):fe?.stage>1?En(`Stage ${fe.stage}`,1.6):As||En("3",1),fe&&tR(),Ce(440)}function p1(n){document.body.classList.toggle("lesson",n),As=n?Iv({done:()=>{Ce(660,.12),Ce(880,.25)},over:()=>{ht.set("lesson",!0),to(),Ye("taught")}}):null}function $A(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;Qr(J.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),Ri=0,ko=J.start,wr=[],qd=[],Pe=0,En("Round again",1)}function rg(n,t,e){let{nitro:i}=w;Qr(0),Object.assign(w,{x:n,z:t,h:e,nitro:i}),_r=e,Od.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),J.moved(),Ke.clear()}function $d(){let{nitro:n,x:t,z:e}=w;if(J.roam){let i=J.nearestRoad(t,e);rg(i.x,i.z,i.h)}else Qr(ko);w.nitro=n,As?.did("reset"),Ce(220),En(J.roam?"Back on the road":"Back to checkpoint")}var ls=(n,t="")=>{w.boost=Math.max(w.boost,n),w.punch=1,t&&En(t,.9),Kv[t]&&Qe(Kv[t]),Sv()},Kv={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function gh(){if(!(zt!=="race"||ze>0)){if(w.nitro<X0-.001){En("DRIFT TO FILL NITRO",.7),Ce(150,.08);return}w.nitro=Math.max(0,w.nitro-X0),jr.learn("nitro"),As?.did("nitro"),ls(Math.min(2.6,Math.max(0,w.boost)+1.3),"NITRO")}}function Ad(n){let t=w.charge;w.drifting=!1,w.charge=0,w.latch=0,!(!n||t<sn.longDrift)&&(jr.learn("drift"),As?.did("boost"),fh.boosts++,t>2.4?ls(1.7,"MEGA BOOST"):t>1.7?ls(1.2,"SUPER BOOST"):ls(.8,"BOOST"))}function xh(){for(let n of J.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(J.S[n.i].t.x,J.S[n.i].t.z),0)}var zi=0,m1=()=>1+(ae?ae.runs.filter(n=>Ri&&n.splits?.[Ri-1]<Jr[Ri-1]).length:Bt?Vo().filter(n=>n.p[6]>w.i).length:ye.filter(n=>n.i>w.i).length),hl=n=>n+(["th","st","nd","rd"][n]||"th");function XA(){if(Bt)return"";if(fe)return as(yd(fe,J,w.i));if(ae){let i=Qc(ae);return i?`${i.seat}: ${Yn(i.time)}`:""}let n=ye.filter(i=>i.i>w.i).sort((i,s)=>i.i-s.i)[0],t=n||[...ye].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[w.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function k0(n,t,e,[i,s],r){Dn[t]+=((e-Dn[n])*i-Dn[t]*(Zn?2*Math.sqrt(i):s))*r,Dn[n]+=Dn[t]*r}function g1(n,t,e){if(J.roam&&w.vy>2&&w.y+w.vy*n>t+.008||w.y>t+.25||w.air&&w.y+w.vy*n>t){w.air=!0,w.airTime+=n,w.vy-=(J.biome.gravity||30)*n,w.y=Math.max(t,w.y+w.vy*n);return}if(w.air&&w.airTime>.25){if(gn.settings.particles)for(let s=0;s<10;s++)Ke.spark(w.x,w.y+.2,w.z,w.vx*.6,w.vz*.6);Ce(90,.2),oi=.35,Dn.yV-=Math.min(3.4,-w.vy*.22),Dn.pitchV+=Math.min(.7,-w.vy*.05),Math.abs(Be(w.h,e))<.25&&w.airTime>.45&&ls(.6,"CLEAN LANDING")}w.air=!1,w.airTime=0,w.vy=It((t-w.y)/n,-20,15),w.y=t}function x1(n){k0("roll","rollV",It(w.latG/42,-1,1)*.085,O0.roll,n),k0("pitch","pitchV",-It(w.longG/36,-1,1)*.065,O0.pitch,n),k0("y","yV",w.air?.06:-Math.min(.05,Math.abs(w.longG)*.0012),O0.heave,n)}function qA(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=w.vx-r,l=w.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,d=e;if(h>.7){let u=a*e-l*t>0?1:-1,p=a/c,_=l/c;f=_*u*2.2,d=-p*u*2.2,t=-p*.7+_*u*.714,e=-_*.7-p*u*.714}w.vx=a,w.vz=l,s(t,e,i),w.vx+=r,w.vz+=o,J.traffic.bump(n,f,d)}function YA(n,t){let e=(o,a,l)=>{w.x+=o*l,w.z+=a*l;let c=w.vx*o+w.vz*a;if(c>=0)return;let h=Math.hypot(w.vx,w.vz);w.vx-=o*c,w.vz-=a*c;let f=Math.hypot(w.vx,w.vz),d=h*(1-It((-c-4)/80,0,.35));f>1&&f<d&&(w.vx*=d/f,w.vz*=d/f),(t||h>8)&&(w.h+=Math.sign(Be(w.h,Math.atan2(f>1?w.vx:a,f>1?w.vz:-o)))*3*n),-c>9&&w.scrape<=0&&(Ce(110,.12),oi=Math.min(.5,-c/40),w.scrape=.25)};for(let o of J.near(w.x,w.z)){let a=w.x-o.x,l=w.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&w.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}qA(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(w.x,w.z);i>J.edge&&e(-w.x/i,-w.z/i,i-J.edge),g1(n,J.heightAt(w.x,w.z),Math.atan2(w.vx,w.vz)),x1(n);let s=J.update(w,n,rn.on),r=J.fallen();if(r&&(Qe("smash",r),wv(r),oi=Math.max(oi,.12),gn.settings.particles))for(let o=0;o<4;o++)Ke.spark(w.x+Math.sin(w.h)*2,w.y+.8,w.z+Math.cos(w.h)*2,w.vx*.7,w.vz*.7);s?.nitro&&(w.nitro=Math.min(1,w.nitro+s.nitro)),s?.strike&&(Qe("strike"),zi=1.2),s?.near?ls(.45,"NEAR MISS"):s&&(s.text&&En(s.text,s.secs),s.more&&Es(s.more),s.tone&&Ce(s.tone,.2),s.medal&&Qe("events"),s.won&&(Qe("duels"),zi=1.2,ls(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ce(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(zi=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ce(o,.18),120+a*110)))),w.wrong=0}function _1(n){if(ze>0){let C=ln.gas||Ts&&vi&&ln.drift;C&&il===null&&(il=ze),C||(il=null);let B=Math.ceil(ze);ze-=n,Math.ceil(ze)<B&&(En(ze>0?String(Math.ceil(ze)):"GO",.8),Ce(ze>0?440:880,.25),ze<=0&&il!==null&&il<.7&&(ls(1.1,"PERFECT START"),jr.learn("start")));return}if(Pe+=n,w.hurt-=n,w.boost-=n,w.scrape-=n,w.tap-=n,w.punch=Math.max(0,w.punch-n*2.5),fe&&(fe.left-=n)<=0){if(fe.out||(En("TIME'S UP",2),Ce(196,.5,.1),w.boost=0),fe.out+=n,fe.out>7||fe.out>1&&Math.hypot(w.vx,w.vz)<4)return nR()}else fe&&fe.left<5&&Math.ceil(fe.left)!==Math.ceil(fe.left+n)&&Ce(620,.08);let t=!(fe?.left<=0)&&(ln.gas||Ts&&!ln.brake);J.roam&&J.surface(w);let{S:e,biome:i,roam:s}=J,r=e[w.i],o=Math.sin(w.h),a=Math.cos(w.h),l=w.vx*o+w.vz*a,c=w.vx*a-w.vz*o,h=Math.hypot(w.vx,w.vz),f=Math.atan2(w.vx,w.vz),d=w.boost>0,u=w.draft>.3,p=bs[Ii],_=sn.top+p.top+(d?sn.boostExtra:0)+(u?6:0)+eg,g=It((ln.left?1:0)-(ln.right?1:0)+(ln.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(w.steer+=(g-w.steer)*Math.min(1,n*10),w.air)w.yaw=w.steer*.7,w.lead=0,w.h+=w.yaw*n;else{if(!w.drifting&&(ln.drift||ln.brake&&Mr||w.tap>0)&&x!==0&&l>sn.driftFrom&&(w.drifting=!0,w.latch=x,w.kick=.16,w.loose=0,w.charge=0),w.drifting&&(ln.drift&&x!==0&&(w.latch=x),w.loose=x===w.latch||ln.drift?0:w.loose+n,l<14?Ad(!1):w.loose>(x===-w.latch?.12:.25)&&Ad(!0)),w.drifting&&Math.abs(w.steer)>.3){let ut=n*(.6+.4*Math.abs(w.steer)),bt=w.charge;w.charge+=ut,w.nitro=Math.min(1,w.nitro+ut*sn.fill*(p.fill||1)),bt<sn.longDrift&&w.charge>=sn.longDrift&&Ce(990,.09,.05)}let C=w.drifting;t&&(l<-.5?l+=sn.brake*n:l+=(sn.accel*p.accel*(1-It(l/_,0,1)**2.2)+1)*n),d&&l<_&&(l=Math.min(_,l+30*n)),u&&t&&(l+=7*n),ln.brake&&(l-=(l>1?C?9:sn.brake:l>-12?14:0)*n),!t&&!ln.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!d&&(l-=l*.22*n),s||(l-=(e[Math.min(J.n,w.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[w.i].t.x*o+e[w.i].t.z*a));let B=r.patch?i.grip*p.loose:sn.grip*p.grip*(i.slick||1);C&&(B=Math.min(B,sn.driftGrip));let H=c*(1-Math.exp(-B*n));if(c-=H,C){let ut=Math.max(0,l)*Math.tan(sn.slip),bt=Math.abs(c)-ut;bt>0&&(c=Math.sign(c)*ut,H+=Math.sign(H)*bt),l+=Math.abs(H)*.55}let F=It(l/12,-1,1);t&&l>=-.5&&F<.4&&(F=.4);let Y=w.steer*(C?sn.driftTurn:sn.turn)*F/(1+Math.max(0,l-24)*.013);if(w.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,C&&(s||(Y+=(e[Math.min(J.n,w.i+6)].curve*Math.max(0,l)-Y)*sn.assist),Y-=Math.sign(w.lead)*Math.max(0,Math.abs(w.lead)-.3)*sn.steady),Fd&&!s&&!C){let ut=e[Math.min(J.n,w.i+5)].t,bt=Be(Math.atan2(ut.x,ut.z),w.h);Math.sign(bt)===Math.sign(Y)&&Math.abs(bt)<1.5&&(Y*=It(1-(Math.abs(bt)-.22)/.3,0,1))}let Z=Ue(sn.turnInSlow,sn.turnInFast,It(Math.abs(l)/sn.top,0,1));w.yaw+=(Y-w.yaw)*(1-Math.exp(-Z*n));let q=w.yaw;C&&w.kick>0&&(q+=w.latch*sn.kick,w.kick-=n);let it=Be(Math.atan2(r.t.x,r.t.z),w.h);!s&&C&&Math.abs(it)>1.05&&Math.sign(q)===Math.sign(it)&&(q=w.yaw=0),w.h+=q*n}w.vx=o*l+a*c,w.vz=a*l-o*c,w.x+=w.vx*n,w.z+=w.vz*n;let v=Math.hypot(w.vx,w.vz),S=w.air||ze>0?0:It((v-h)/n,-45,45),y=w.air||h<3?0:It(v*Be(f,Math.atan2(w.vx,w.vz))/n,-45,45);if(w.longG+=(S-w.longG)*Math.min(1,n*14),w.latG+=(y-w.latG)*Math.min(1,n*14),s)return YA(n,t);let E=w.i,M=1/0;for(let C=Math.max(0,w.i-8);C<=Math.min(J.n,w.i+12);C++){let B=(e[C].pos.x-w.x)**2+(e[C].pos.z-w.z)**2;B<M&&(M=B,E=C)}w.i=E;let m=e[E],b=Math.atan2(m.t.x,m.t.z),D=(w.x-m.pos.x)*m.r.x+(w.z-m.pos.z)*m.r.z,R=(w.x-m.pos.x)*m.t.x+(w.z-m.pos.z)*m.t.z,N=pe-.55;if(w.rub=Math.max(0,w.rub-n*.8),Math.abs(D)>N){let C=Math.sign(D),B=D-C*N;w.x-=m.r.x*B,w.z-=m.r.z*B;let H=w.vx*m.r.x+w.vz*m.r.z;if(H*C>0){let F=Math.hypot(w.vx,w.vz),Y=Math.abs(H),Z=w.vx*m.t.x+w.vz*m.t.z,q=Math.sign(Z)||(Math.cos(Be(w.h,b))<0?-1:1);Z=q*Math.max(Math.abs(Z),F*(1-It((Y-4)/80,0,sn.railHit))),w.rub=Math.min(1,w.rub+n*2.6),Z-=q*Math.max(0,Math.abs(Z)-sn.railSpeed)*w.rub**1.5*sn.railDrag*n,w.vx=m.t.x*Z,w.vz=m.t.z*Z;let it=b+(q<0&&F>12?Math.PI:0),ut=Be(w.h,it),bt=C*(Math.sin(w.h)*m.r.x+Math.cos(w.h)*m.r.z)>.05;Y>7&&bt?w.h+=ut*.7:(bt||F<8)&&(t||F>8)&&(w.h+=Math.sign(ut)*Math.min(Math.abs(ut),2.8*n)),Y>9&&w.scrape<=0&&(Ce(110,.12),oi=Math.min(.5,Y/40)),Y>22&&w.drifting&&Ad(!1)}Math.hypot(w.vx,w.vz)>8&&(w.scrape=.12,gn.settings.particles&&Math.random()<n*90&&Ke.spark(w.x+m.r.x*C*.9,w.y+.5,w.z+m.r.z*C*.9,w.vx*.5,w.vz*.5)),D=C*N}if(E===0&&R<0){w.x-=m.t.x*R,w.z-=m.t.z*R,w.vx=w.vz=0;let C=Be(w.h,b);t&&(w.h+=Math.sign(C)*Math.min(Math.abs(C),2.8*n))}let z=e[It(E+(R>=0?1:-1),0,J.n)],k=It(Math.abs(R)/pn,0,1),V=(Math.abs(z.lift-m.lift)>1?m.y:m.y+(z.y-m.y)*k)+Xn({bank:m.bank+(z.bank-m.bank)*k},D);g1(n,V,b),x1(n);for(let C of J.pads)!w.air&&Math.hypot(C.x-w.x,C.z-w.z)<3&&w.boost<.9&&ls(1.1,"BOOST PAD");for(let C of J.hazards){let B=Math.hypot(C.x-w.x,C.z-w.z),H=w.y-C.y<1.6;if(!C.hit&&H&&B<2.3){C.hit=!0,C.fly={x:w.vx*.7,y:9,z:w.vz*.7},og.push({at:Pe,hz:C,fly:{...C.fly}});let F=bs[Ii].tough?.85:.55;w.vx*=F,w.vz*=F,w.hurt=1,w.boost=0,Ad(!1),oi=.6,fh.crashes++,En("CRASH!"),Ce(70,.35,.14),q0(60)}else if(!C.hit&&!C.passed&&w.i>C.i&&(C.passed=!0,H&&B<4.2&&Math.hypot(w.vx,w.vz)>30&&(ls(.45,"NEAR MISS"),gn.settings.particles)))for(let F=0;F<9;F++)Ke.spark((w.x+C.x)/2,w.y+.5+Math.random(),(w.z+C.z)/2,w.vx*.7,w.vz*.7)}Jf(ye,J,n,w.i,Bt?null:w);for(let C of hh())C.i>w.i+2?C.ahead=!0:C.ahead&&w.i>C.i+2&&(C.ahead=!1,Qe("passed"),fe&&_d(fe,I0),En(fe?`Passed ${C.name}  +${I0} s`:`Passed ${C.name}!`,.9),Ce(600,.12));let K=!1;for(let C of hh()){let B=(C.x-w.x)*o+(C.z-w.z)*a,H=Math.abs((C.x-w.x)*a-(C.z-w.z)*o);B>3&&B<18&&H<2.2&&l>30&&(K=!0)}let nt=w.draft;w.draft=K?w.draft+n:Math.max(0,w.draft-n*2),nt<=.3&&w.draft>.3&&En("SLIPSTREAM",.8),w.draft>1.6&&(ls(.9,"SLINGSHOT"),w.draft=0);for(let C of hh()){let B=w.x-C.x,H=w.z-C.z,F=Math.hypot(B,H);if(F<2.5&&F>.01&&Math.abs(w.y-C.car.position.y)<2){let Y=(2.5-F)*.5;w.x+=B/F*Y,w.z+=H/F*Y,oi=Math.max(oi,.12)}}if(As){if(E>=J.cps[Ri]&&(ko=J.cps[Ri++]),As.update(n,{speed:Math.hypot(w.vx,w.vz),steer:w.steer,drifting:w.drifting},w,{touch:vi,auto:Ts,pad:Bd}),zt!=="race")return}else if(Ri<J.cps.length&&E>=J.cps[Ri]){if(fe){ko=J.cps[Ri++],Jr.push(Pe);let F=L0(fe,J,ye[0],Ri);_d(fe,F),En(`Checkpoint  +${F.toFixed(0)} s`),Ce(780);return}ko=J.cps[Ri];let C=Ki?.splits?.[Ri];Jr.push(Pe),Ri++,En(`Checkpoint ${Ri} \xB7 ${hl(m1())}`);let B=Pe-(C||ye[0].times[ko]),H=B<0;if(L("#split").textContent=`${H?"\u2212":"+"}${Math.abs(B).toFixed(2)}`,!C){let F=document.createElement("span");F.textContent=" to gold",L("#split").append(F)}L("#split").className=H?"gain":"loss",Z0=3,Ce(H?780:560)}w.wrong=Math.abs(Be(w.h,b))>2&&Math.hypot(w.vx,w.vz)>3?w.wrong+n:0,w.wrong>1&&En(vi?"WRONG WAY":`WRONG WAY  (${ti("reset")[0]} to reset)`,.3);let A=Math.floor(Pe*20);for(;wr.length<=A;)wr.push([+w.x.toFixed(2),+w.y.toFixed(2),+w.z.toFixed(2),+fg().toFixed(3)]),qd.push(Yy(w,Dn,ye));E>=J.finish&&(As?$A():ZA())}var Xd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),_h="",kd="";function ZA(){if(ae)return A1(Pe);if(fe)return eR();zt="done",Yd=1.5;let n=!Ki||Pe<Ki.time,t=1+(Bt?Vo().filter(p=>p.time&&p.timeOn===J.id&&p.time<Pe).length:ye.filter(p=>p.i>=J.finish).length);n&&ht.set(Wo(J.id),{time:Pe,splits:Jr,path:wr});let e=ye.find(p=>Pe<=p.finishTime)?.medal,i=It(Pe/ye[2].finishTime,.6,1.6),s=ht.get("pace");ht.set("pace",+(s?Ue(s,i,.4):i).toFixed(3)),Ly(e,J.id),Qe("races"),Qe("in-"+J.biomeName),t===1&&Qe("wins"),e&&Qe("medals"),e==="Gold"&&Qe("golds"),fh.crashes||Qe("clean"),J.biome.storm&&Qe("storm"),J.mirror&&Qe("mirror"),J.id===ri()&&(Qe("daily"),ht.get("streak")?.day!==ri()&&Qe("days"));let r=[...ye].reverse().find(p=>p.finishTime<Pe);zi=1.6,L("#resTitle").textContent=e&&!Re?`${e} medal, ${hl(t)} place`:`${hl(t)} place`,L("#resTime").textContent=Yn(Pe);let o=Ki&&Math.abs(Pe-Ki.time)<.005;L("#resNote").textContent=o?`Exactly your best (${Yn(Ki.time)})`:n?Ki?`New best, ${(Ki.time-Pe).toFixed(2)} s faster`:"First finish on this track":`+${(Pe-Ki.time).toFixed(2)} s off your best (${Yn(Ki.time)})`,L("#resGoal").textContent=r?`Only ${(Pe-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",L("#resMedals").replaceChildren(...ye.map(p=>R1(p,Pe<=p.finishTime,`${p.medal}
${Yn(p.finishTime)}`)));let a=fv(Jr,Pe,ye,[...J.cps,J.finish]);L("#resPace").textContent=a.map(p=>qa[p]).join(" "),L("#resPace").ariaLabel="Pace, part by part: "+a.map(p=>p.toLowerCase()||"slower than bronze").join(", "),L("#resWhere").textContent=`${ke[J.biomeName].emoji} ${J.name}${Xd(J)}`,Re&&ky(Re,[{name:Lo,at:Pe},...ye.map(p=>({name:p.name,at:Pe+(p.finishTime-p.clock)/p.form}))].sort((p,_)=>p.at-_.at).map(p=>p.name)),jA(),v1();let l=uv(Jr,Pe,Ki);L("#resSplits").replaceChildren(...l.map((p,_)=>{let g=document.createElement("li"),x=Math.abs(p)<.005;return g.className=x?"":p<0?"gain":"loss",g.textContent=`Part ${_+1}
${x?"even":(p<0?"\u2212":"+")+Math.abs(p).toFixed(2)}`,g})),L("#resSplits").hidden=!l.length;let c=J.id.startsWith("made-")&&!Re;L("#rebuild").hidden=!c,c&&Qe("built");let h=J.id===ri()?hv():0;L("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let f=ji?.id===J.id?Pe-ji.time:null;L("#resChallenge").textContent=f===null?"":f<0?`You beat their time by ${(-f).toFixed(2)} s. Send it back!`:`${f.toFixed(2)} s behind the time you were sent`;let d=od(J.id,Pe);_h=dv({game:Yi.gameName,id:J.id,name:J.name,emoji:J.biome.emoji,time:Pe,medal:e,place:hl(t),pace:a,...fh,days:h,link:d});let u=(p,_)=>Object.keys(p).indexOf(_).toString(36);kd=J.id&&od(J.id,Pe,`${u(bs,Ii)}${u(Nn,Xs)}${Zm(wr,Pe,J)}`),L("#shareGhost").textContent="Send my ghost",L("#shareGhost").hidden=!kd,L("#share").textContent="Share result",Bt&&Bt.done(J.id,+Pe.toFixed(2)),Q0(),Ye("results"),[523,659,784].forEach((p,_)=>setTimeout(()=>Ce(p,.2),_*130))}var z0=0,Rd=0,jv=0;function y1(n){if(zt!=="race"||ze>0)return;let t=Math.hypot(w.vx,w.vz),e=t*n/1e3;if(Qe("km",e),Qe("secs",n),J.roam&&Qe("roamKm",e),No("top",t*3.6),w.drifting&&!w.air?(z0+=n,Qe("drift",n),No("longDrift",z0)):w.drifting||(z0=0),w.air?(Rd+=n,Rd>.25&&Qe("air",n),No("longAir",Rd)):Rd=0,(jv-=n)<0){jv=1;for(let i of d0())Es(`\u2B50 Goal done: ${i.text}`,!0)}}var J0=0,Es=(n,t=!1)=>{L("#toast").textContent=n,J0=4,t&&Ce(1040,.18,.05)};function v1(n="#resNews"){let t=[...d0().map(e=>`\u2B50 Goal done: ${e.text}`),...p0().map(e=>`${e.icon} New badge: ${e.name}`)];L(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),L(n).hidden=!t.length,gr()}var Mn="",qd=[],og=[],Zr=null,Yd=0,qe=Zy(Ie);Zn&&(qe.shot="Chase");var M1=0;function b1(n,t={path:wr,tape:qd,hits:og,time:Pe}){if(n!=="photo"&&!Zr){if(t.path.length<40)return;M1=t.time,Zr={car:{...w},clocks:ye.map(e=>e.clock),aside:ye.map(e=>e.dodge)},qe.load({track:J,...t}),Ke.clear(),xh(),zi=0}Mn=n}function ml(){Zr&&(Object.assign(w,Zr.car),ye.forEach((n,t)=>{n.clock=Zr.clocks[t],n.dodge=Zr.aside[t],J.roam||Fc(n,J)}),Ke.clear()),Mn="",Zr=null,qe.paused=!1}function JA(n){qe.play(n)&&(Ke.clear(),xh());let t=qe.pose(w,Dn);ye.forEach((e,i)=>{e.clock=t?t[i]:qe.time,e.dodge=t?t[i+ye.length]:0,Fc(e,J)});for(let{hz:e,fly:i}of qe.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});Mn==="watch"&&document.activeElement!==L("#filmAt")&&(L("#filmAt").value=qe.time),L("#filmTime").textContent=Yn(qe.time)}function ag(n,t){b1(n,t),Mn===n&&(L("#film").dataset.how=n,L("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",L("#filmAt").max=qe.length,L("#filmNote").textContent="Drag the picture to look around",yh(),Ye("film"))}function lg(){if(Mn==="photo")return Mn="",Ye("pause");if(zt==="menu")return to(),k1(),Ye("records");Zn||Bt||ae?ml():Mn="back",Ye("results")}function yh(){L("#filmPlay").textContent=qe.paused?"Play":"Pause",L("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[qe.speed]}`,L("#filmShot").textContent=`Camera: ${qe.shot}`}var KA=()=>{Mn==="watch"&&qe.shot!=="Free"&&(qe.shot="Free",qe.free.yaw=Math.atan2(Ie.position.x-w.x,Ie.position.z-w.z),yh())},Ld=(n,t,e=1)=>{KA();let i=qe.free;i.yaw+=n,i.up=It(i.up+t,.02,1.45),i.far=It(i.far*e,3.6,40)};function jA(){L("#resCup").hidden=!Re,L("#again").textContent=Re?Wa(Re)?"To the podium":"Next race":"Race again",Re&&(L("#resCupName").textContent=`${Po(Re).name}, ${Wa(Re)?"final points":`after race ${Re.race} of ${Po(Re).tracks.length}`}`,L("#resCupList").replaceChildren(...o0(Re).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Lo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function S1(n){let t=td();if(Bt){L("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Re=t?.k===n?t:r0(n,L("#cupLevel").value),xn(Qf(Re))}function QA(){let n=o0(Re),t=1+n.findIndex(l=>l.name===Lo),{name:e,prize:i}=Po(Re),s=Do()[e]===1,r=Re.k===Ss;ml();let o=zy(Re,t);o&&Qe("stars",Bc),ht.set("cupLevel",Re.level),sg(!1),zt="podium";let a=mh.show(J,n.map(l=>l.name===Lo?{me:!0}:{car:ye.find(c=>c.name===l.name).car}));Object.assign(w,{x:a.x,y:a.y,z:a.z,h:a.h,i:J.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),cl=0;for(let l in Dn)Dn[l]=0;Ke.clear(),zi=t<4?6:0,L("#podTitle").textContent=`${Kf[t]||"\u{1F3C1}"} ${hl(t)} in the ${e}`,L("#podText").textContent=r?o?`You won this week's cup and earned ${Bc} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Re.level}.`:`Win it to earn ${Bc} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Re.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,L("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Lo&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),L("#podAgain").onclick=(l=>()=>S1(l))(Re.k),Re=null,D1(),Ye("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>Ce(l,.3),c*170))}function w1(){L("#cupList").replaceChildren(...Gy(S1)),L("#cupLevel").value=kc[ht.get("cupLevel")]?ht.get("cupLevel"):"Normal",L("#cupNote").textContent=td()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Zd(){Bt&&pg(),fe=Nv(),xn(fe.id)}function tR(){ye.forEach((n,t)=>{n.form=Fv,n.clock=n.times[Math.min(J.finish,J.start+Uv[t])],Fc(n,J),n.ahead=!0}),_d(fe,L0(fe,J,ye[0],0))}function eR(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;fe.metres=yd(fe,J,J.finish)*1e3,P0(fe),xn(fe.id),Qr(J.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),Qe("races"),Ce(660,.12),setTimeout(()=>Ce(880,.2),120)}function nR(){let n=yd(fe,J,w.i),t=Ne("marathonKm"),e=n>t;No("marathonKm",n),No("marathonStage",fe.stage),zt="done",Yd=1e9,e&&(zi=1.6),L("#overKm").textContent=as(n,2),L("#overStage").textContent=`You reached stage ${fe.stage}, ${J.name}.`,L("#overBest").textContent=e?t?`New best, ${as(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${as(t,2)}, on stage ${Ne("marathonStage")}.`,_h=`${Yi.gameName} marathon: ${as(n,2)}, stage ${fe.stage}
How far can you get?
${od("",0).split("#")[0]}`,L("#overShare").textContent="Share result",v1("#overNews"),Ye("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>Ce(i,.25),s*150))}function E1(n,t){cg(),to(),ae=Ov(n,t),u0(!0);for(let e of ae.seats){let i=Ws(Nn[e],!0,Ii);i.visible=!1,bn.add(i),br.set(e,i)}L("#restart").textContent="Skip this turn",hg("Get ready")}function cg(){if(ae){ae=null,u0(!1);for(let n of br.values())bn.remove(n);br.clear(),L("#restart").textContent="Restart",L("#podDone").hidden=!1,Sr()}}function hg(n){let t=tl(ae);if(Sr(Nn[t],"Plain"),J.id!==jc(ae)){Wd(jc(ae)),Qr(J.start-3),Pe=0,Ke.clear(),zt="menu";for(let e of ye)e.car.visible=!1}L("#turnTitle").textContent=`${t}, it's your turn`,L("#turnNews").textContent=n,L("#turnTrack").textContent=`${J.biome.emoji||ke[J.biomeName].emoji} ${J.name}, track ${ae.race+1} of ${ae.tracks.length}`,T1(),L("#turnGo").textContent=`Start ${t}'s turn`,Ye("turns")}function T1(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};L("#turnTimes").replaceChildren(...Qa(ae).map(e=>n(e.seat,e.time===null?"skipped":Yn(e.time),e.got===void 0?"":` (+${e.got})`))),L("#turnTimes").hidden=!ae.runs.length;let t=ae.tracks.length>1&&(ae.race>0||ae.turn>=ae.order.length);L("#turnPoints").hidden=L("#turnPointsName").hidden=!t,L("#turnPoints").replaceChildren(...vd(ae).map(e=>n(e.seat,e.points)))}function A1(n){let t=tl(ae),e=Qc(ae),i=Bv(ae,n===null?{time:n}:{time:n,splits:Jr,path:wr});zt="done",Yd=1e9;let s=Qc(ae);n!==null&&(zi=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>Ce(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Yn(n)}.`;if(!i)return hg(r);L("#turnTitle").textContent=s?`${s.seat} wins ${J.name}`:"Nobody finished",L("#turnNews").textContent=r,L("#turnTrack").textContent=`Track ${ae.race+1} of ${ae.tracks.length} is done.`,T1(),L("#turnGo").textContent=D0(ae)?"To the podium":"Next track",Ye("turns")}function ug(){if(zt==="podium")return;if(ae.turn<ae.order.length)return xn(jc(ae));if(!D0(ae))return kv(ae),hg("The player in front drives first.");let n=vd(ae),t=n[0];Sr(Nn[t.seat],"Plain");for(let[i,s]of br){bn.remove(s);let r=Ws(Nn[i],!1,Ii);bn.add(r),Go&&Jd(r,Go),r.visible=!1,br.set(i,r)}ml(),zt="podium";let e=mh.show(J,n.map((i,s)=>s?{car:br.get(i.seat)}:{me:!0}));Object.assign(w,{x:e.x,y:e.y,z:e.z,h:e.h,i:J.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),cl=0;for(let i in Dn)Dn[i]=0;Ke.clear(),zi=6,L("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",L("#podText").textContent="",L("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),L("#podDone").hidden=!0,L("#podAgain").onclick=((i,s)=>()=>E1(i,s))(ae.seats.length,ae.tracks.length),Ye("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>Ce(i,.3),s*170))}function R1(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var fg=(n=w)=>n.h+(n.drifting?n.steer*.2:0);function Jd(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=gn.settings.detail?1:0}function iR(n,t){let e=new Set;for(let a of Mn&&Mn!=="photo"?[]:Vo()){let l=vr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(bn.remove(l),l=null),l||(l=Ws(Nn[a.paint],!1,a.car),l.userData.kind=a.car,bn.add(l),vr.set(a.id,l),Bf(l,!!J.night),Go&&Jd(l,Go),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,Uc(l,Nn[a.paint],a.pattern,Nn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&jm(l,Co[a.rims][0]));let[h,f,d,u,p,_]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+p*g,v=d+_*g,S=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ue(l.position.x,x,S),Ue(l.position.y,f,S),Ue(l.position.z,v,S)),l.rotation.y+=Be(l.rotation.y,u)*S;for(let y of l.userData.wheels)y.spin.rotation.x+=Math.hypot(p,_)*n/.52;e.add(a.id)}let i=zt==="race"||zt==="paused"||zt==="done",s=Ci?.car.visible?[{id:"ghost",name:"Their ghost",colour:ah[Ci.colour],x:Ci.car.position.x,y:Ci.car.position.y,z:Ci.car.position.z,h:Ci.car.rotation.y}]:[];if(ae)for(let[a,l]of br)l.visible&&s.push({id:a,name:a,colour:ah[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=J.roam&&zt==="race"&&(J.events.target||J.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];VA.update(i&&(!Mn||Mn==="photo")?Vo().map(a=>{let l=vr.get(a.id);return{id:a.id,hot:rn.it===a.id,name:(rn.it===a.id?"IT: ":"")+$o(a),colour:ah[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],w,n);for(let[a,l]of vr)l.visible=e.has(a)&&zt!=="menu",(Bt&&!Bt.peers.has(a)||!Bt)&&(bn.remove(l),vr.delete(a))}function $o(n){let t=i=>`${i.paint} ${i.car}`,e=Bt?[{id:Bt.id,paint:Xs,car:Ii},...Bt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function C1(){let n=document.createElement("li");n.textContent=`You: ${$o({id:Bt?.id,paint:Xs,car:Ii})}`;let t=Bt&&[...Bt.peers.values()].find(e=>e.k);L("#mpFollow").hidden=!t,L("#mpWins").textContent=dg(),t&&(L("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),L("#mpList").replaceChildren(n,...Bt?[...Bt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${$o(e)}`,i}):[])}var Kr={},K0=0,j0=0,dg=()=>Bt&&Object.keys(Kr).length?`Wins so far: you: ${Kr.me||0}${[...Bt.peers.values()].map(n=>`, ${$o(n)}: ${Kr[n.id]||0}`).join("")}`:"";function Q0(){let n=Bt&&!J.roam?[...Bt.peers.values()].filter(e=>e.time&&e.timeOn===J.id):[];if(L("#resFriends").hidden=!n.length,!(Bt&&!J.roam&&zt==="done"?Vo().some(e=>!(e.time&&e.timeOn===J.id)):!0)&&n.length&&K0!==j0&&!n.some(e=>e.counted)){K0=j0;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Pe.toFixed(2)?e.id:"me";Kr[i]=(Kr[i]||0)+1}L("#resWins").textContent=dg();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Bt;L("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${$o(e)}: ${Yn(e.time)}`,i}))}var sR=(n=Zr?.car||w)=>({k:zt==="menu"||!n?"":J.id,p:n?[n.x,n.y,n.z,fg(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function $s(n){let t=!!(Yi.multiplayer.url&&Yi.multiplayer.key),e=ht.get("mpAge");L("#mpWho").hidden=!t,L("#mpAge").hidden=!t||e!==null,L("#mpOut").hidden=!t||!!Bt||e!==!0,L("#mpIn").hidden=!Bt,L("#mpHere").hidden=!!Bt,L("#mpRoom").textContent=Bt?Bt.code:"",n!==void 0?L("#mpNote").textContent=n:t?e===!1&&(L("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):L("#mpNote").textContent="Playing with friends isn't switched on yet.",C1()}var Qv=null,tg=0,rl=null,rR=()=>Qv||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Qv=null,e.remove(),t()},document.head.append(e)});async function I1(n){if(ht.get("mpAge")!==!0)return;pg(),$s("Joining\u2026");let t=++tg,e;try{e=await rR()}catch{return $s("Can't load the friends part of the game. Check your connection and try again.")}t!==tg||Bt||(Bt=e.joinRoom(Yi.multiplayer,n,{paint:Xs,car:Ii,pattern:ll,second:lh,rims:Ho},{paint:Object.keys(Nn),car:Object.keys(bs),pattern:Object.keys(qr),second:Object.keys(Nn),rims:Object.keys(Co)},sR,{players(){C1()},go(i){zt==="race"&&J.id===i&&!J.roam||xn(i)},done(){zt==="done"&&Q0()},tag(i,s){rn.hear(s,i.id,J.roam&&zt!=="menu"?J.id:"")},tagged(i,s){rn.heard(s,i.id)},news(i,s){Es(`${$o(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${qm[s]}`}`),Ce(s==="out"?330:740,.1,.05),zt==="done"&&Q0()},status(i){i==="full"?(Bt=null,$s(`That room is full (${4} players).`)):$s(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&rl?Es("Connection to your friends lost. Trying again\u2026"):i==="in"&&rl===!1&&Es("Back with your friends"),i==="in"?rl=!0:rl&&(rl=!1)}}),$s("Joining\u2026"))}function pg(){rn.stop(),tg++,rl=null,Kr={},K0=0;let n=Bt;Bt=null,n?.leave(),$s("")}var eg=0,t1=0,rn=_y(n=>Bt?.tell(n),lR),P1=n=>[...J.roam&&zt!=="menu"?[{id:Bt.id,x:w.x,y:w.y,z:w.z}]:[],...Vo().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e}})],ol=n=>n===Bt.id?"You":Bt.peers.has(n)?$o(Bt.peers.get(n)):"Someone who left",oR=()=>{let n=Math.ceil(rn.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return rn.it===Bt.id?`You're it! Touch another car  ${t}`:`${ol(rn.it)} is it. Keep away!  ${t}`};function aR(){if(!Bt?.peers.size)return L("#mp").classList.contains("on")?L("#mpNote").textContent="Tag needs at least one friend in the room.":Es("Tag needs at least one friend in the room");fd(),rn.begin(J.roam&&zt!=="menu"?J.id:"roam",[Bt.id,...Bt.peers.keys()])}function lR(n,t){if(n==="go"){xn(t.k);let e=[Bt.id,...Bt.peers.keys()].sort().indexOf(Bt.id)*Math.PI/2;rg(Math.sin(e)*14,Math.cos(e)*14,e),ze=t.it===Bt.id?qn.head:0,En(ze?"YOU'RE IT!":"DRIVE AWAY!",2),Es(ze?"Count to five, then touch another car":`${ol(t.it)} is it`),q0([60,40,60])}else if(n==="it"){let e=t.id===Bt.id;t.joined?Es(`A game of tag is on. ${e?"You are":`${ol(t.id)} is`} it`):t.by===Bt.id?(En("GOT THEM!",1.4),ls(.8),Qe("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>Ce(i,.15),s*90))):e?(En("YOU'RE IT!",2),oi=Math.max(oi,.35),Ce(180,.4,.1),q0([80,40,80])):(Es(`${ol(t.id)} is it now`),Ce(520,.1,.05))}else if(n==="time")En("TIME'S UP",2),Ce(196,.5,.1);else if(n==="off")Es("Nobody else is here, so the game of tag is over");else if(n==="end"){for(let s of t)s.won&&(Kr[s.id===Bt.id?"me":s.id]=(Kr[s.id===Bt.id?"me":s.id]||0)+1);let e=t.find(s=>s.id===Bt.id)?.won,i=t.filter(s=>s.won).map(s=>ol(s.id));if(e&&Qe("tagWins"),zt==="menu"||!J.roam)return;zt==="race"&&vh(),L("#tagTitle").textContent=e&&i.length===1?"You win!":i.length?`${i.join(" and ")} ${i.length>1?"win":"wins"}`:"Time's up",L("#tagRows").replaceChildren(...t.map(s=>{let r=document.createElement("li"),o=document.createElement("span"),a=document.createElement("b");return o.textContent=(s.won?"\u{1F3C6} ":"")+ol(s.id),a.textContent=s.late?"joined late":`${s.secs.toFixed(1)} s`,r.append(o,a),r})),L("#tagWins").textContent=dg(),ml(),Ye("tagDone"),e&&(zi=1.5,[523,659,784,1047].forEach((s,r)=>setTimeout(()=>Ce(s,.25),r*130)))}}function cR(n,t){if(eg=0,!Bt||!rn.map)return;let e=P1(t);if(rn.step(n,Bt.id,e),!rn.on||!Bt)return;if(rn.it===Bt.id){eg=rn.ready?rn.chase(Bt.id,e):0,zt==="race"&&ze<=0&&(w.nitro=Math.min(1,w.nitro+n*.05));return}let i=e.find(r=>r.id===rn.it),s=i?Math.hypot(i.x-w.x,i.z-w.z):999;s<70&&zt==="race"&&(t1-=n)<=0&&(t1=It(s/60,.3,1),Ce(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])L(n).onclick=aR;L("#tagRoam").onclick=()=>dl();function H0(n,t){let e=Math.max(0,Pe-Gd)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(zt==="race"||zt==="paused")&&ze<=0&&!!r,n.visible&&(n.position.set(Ue(s[0],r[0],o),Ue(s[1],r[1],o),Ue(s[2],r[2],o)),n.rotation.y=s[3]+Be(s[3],r[3])*o)}function hR(n,t,e,i){if(J.roam)return Math.atan((J.heightAt(n+e*1.4,t+i*1.4)-J.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=J.S[Math.max(0,w.i-1)],r=J.S[Math.min(J.n,w.i+1)];return s.lift>r.lift+1?ch:Math.atan((r.y-s.y)/(2*pn))*(s.t.x*e+s.t.z*i)}function uR(n,t){if(!J.roam)for(let e of hh()){let i=Math.abs(e.i-w.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&zt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Zn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!gn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of f1)Math.random()<n*26&&Ke.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,J.S[e.i].patch?J.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function dh(n,t){let e=Math.hypot(w.vx,w.vz),i=zt==="race"||!!Mn,s=w.boost>0&&i,r=Math.sin(w.h),o=Math.cos(w.h),a=ei.userData;ei.position.set(w.x,w.y,w.z),ei.rotation.y=fg();let l=Zn?.5:1;a.body.rotation.z=It(Dn.roll,-.12,.12)*l,a.body.rotation.x=It(Dn.pitch+(w.air?-.06:0),-.11,.11)*l,a.body.position.y=It(Dn.y,-.22,.1)*l;for(let A of J.hazards)A.fly&&A.hit&&zt!=="paused"&&(A.mesh.position.x+=A.fly.x*n,A.mesh.position.y+=A.fly.y*n,A.mesh.position.z+=A.fly.z*n,A.fly.y-=24*n,A.mesh.rotation.x+=9*n,A.mesh.position.y<-60&&(A.fly=null));let c=ln.brake&&zt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,cl=Ue(cl,w.air?0:Math.atan(J.S[w.i].bank),Math.min(1,n*10)),ei.rotation.z=cl,ch=Ue(ch,w.air?Math.atan(w.vy/Math.max(20,e))*.6:hR(w.x,w.z,r,o),Math.min(1,n*14)),ei.rotation.x=-ch;for(let A of a.flames)A.visible=s,s&&A.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Zn?1:.75+Math.random()*.6);let{particles:h,shake:f}=gn.settings,d=!!J.biome.storm,u=!J.roam&&!!J.S[w.i].tunnel;for(let A of a.wheels)A.spin.rotation.x+=e*n/.52,A.front&&(A.hub.rotation.y=It(w.steer*.42-(w.drifting?w.lead*.9:0),-.5,.5));if(i&&!w.air&&ze<=0){let A=!w.drifting&&Math.abs(w.steer)>.8&&e>32;if(f1.forEach((C,B)=>{let H=w.x-r*1.32+o*C,F=w.z-o*1.32-r*C,Y=w.y+Math.sin(cl)*C;w.drifting&&Ke.mark(B,H,Y,F),h&&(w.drifting?(Math.random()<n*40&&Ke.puff(H,Y+.35,F,w.charge>2.4?16743092:w.charge>1.7?16755797:w.charge>=sn.longDrift?8837375:16053752,-w.vx*.1,1.4,-w.vz*.1,.7,2.5,.7,.42),w.charge>=sn.longDrift&&Math.random()<n*14&&Ke.spark(H,Y+.1,F,w.vx*.55,w.vz*.55)):d&&e>16&&!J.S[w.i].tunnel?Math.random()<n*e*.5&&Ke.puff(H,Y+.25,F,J.biome.dust,w.vx*.35,1.6,w.vz*.35,.5,3,.4,.3):J.S[w.i].patch&&e>10?Math.random()<n*25&&Ke.puff(H,Y+.3,F,J.biome.dust,-w.vx*.08,1,-w.vz*.08):A&&Math.random()<n*40&&Ke.puff(H,Y+.25,F,14672874,w.vx*.6,.7,w.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(ln.gas||Ts)&&!ln.brake)for(let C of[-.55,.55])Math.random()<n*10&&Ke.puff(w.x-r*2.45+o*C,w.y+.47,w.z-o*2.45-r*C,11449792,w.vx*.86,.4,w.vz*.86,.24,1.2,.2,.3)}if((!w.drifting||w.air||!i)&&Ke.lift(),Ke.streak(n,e,Zn||zt!=="race"?0:Math.max(It((e-38)/30,0,1)*.55,w.draft>.1?.8:0)),zi>0&&!Zn&&h){zi-=n;for(let A=0;A<3;A++)Ke.puff(w.x+r*12+(Math.random()-.5)*14,w.y+6+Math.random()*3,w.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Ie.position,!u&&!Zn&&(h||!!J.biome.storm),!h);let p=zt==="race"||Mn==="watch"&&!qe.paused;if(Ev(p||zt==="menu"?J.biome.storm:"",u),d&&h&&i&&ze<=0){for(let A of hh())if(Math.abs(A.i-w.i)<45&&Math.random()<n*14){let C=J.S[A.i].t;Ke.puff(A.x-C.x*1.6,A.car.position.y+.4,A.z-C.z*1.6,J.biome.dust,C.x*14,1.8,C.z*14,.55,3.4,.5,.3)}}if(zt!=="paused"&&uR(n,i&&ze<=0),H0(c1,ae?null:Ki?.path),Ci&&H0(Ci.car,Ci.path),ae)for(let[A,C]of br)zt!=="podium"&&H0(C,ae.runs.find(B=>B.seat===A)?.path);let _=Ie.aspect<1?1.3:1,g=zo==="Far"?1.6:1,x=(8.4+(s&&!Zn?1.2:0))*_*g,v=w.drifting?w.h+Be(w.h,Math.atan2(w.vx,w.vz))*.5:w.h;if(Zn||zt!=="race")_r=v,oh=0;else for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);oh+=(Be(_r,v)*200-oh*24)*C,_r+=oh*C}let S=new $(w.x-Math.sin(_r)*x,w.y+3.35*_*g,w.z-Math.cos(_r)*x);Od.lerp(S,1-Math.exp(-11*n)),Ie.position.copy(Od);let y=w.vx*o-w.vz*r,E=!Zn&&zt==="race";for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);Pd+=(((E?It(-y*.09,-1.7,1.7):0)-rh)*55-Pd*11)*C,rh+=Pd*C,sh+=((w.y+(E?Dn.y*2.2:0)-sl)*110-sh*15)*C,sl+=sh*C}E||(sl=w.y,sh=0),Ie.position.x+=Math.cos(_r)*rh,Ie.position.z-=Math.sin(_r)*rh,Ie.position.y=sl+3.35*_*g,Bd&&f&&oi>Jv+.04&&Gv(oi*1.5,90+oi*350),Jv=oi=Math.max(0,oi-n*1.6);let M=f?oi+(s?.06:0)+It((e-42)/12,0,1)*.055:0;if(Ie.position.x+=(Math.random()-.5)*M,Ie.position.y+=(Math.random()-.5)*M,Ie.lookAt(w.x+r*6,Ue(w.y,sl,.5)+1.5,w.z+o*6),zo==="Bonnet"&&zt!=="menu"){let A=Math.sin(v),C=Math.cos(v);Ie.position.set(w.x+A*.8,w.y+1.62,w.z+C*.8),Ie.position.x+=(Math.random()-.5)*M*.4,Ie.position.y+=(Math.random()-.5)*M*.4,Ie.lookAt(w.x+A*14,w.y+1.1,w.z+C*14)}if(zt==="podium")mh.film(Ie,n);else if(mg){al+=Zn?0:n*.35;let A=Ie.aspect<1?9.5:7.4;Ie.position.set(w.x+Math.sin(w.h+al)*A,w.y+2.3,w.z+Math.cos(w.h+al)*A),Ie.lookAt(w.x,w.y+.75,w.z)}else if(zt==="menu"){al+=Zn?0:n*.13;let A=w.h+Math.sin(al)*.55-.35,C=Ie.aspect<1?17:13;Ie.position.set(w.x+r*3+Math.sin(A)*C,w.y+2.6,w.z+o*3+Math.cos(A)*C),Ie.lookAt(w.x+r*3,w.y+1.1,w.z+o*3)}U1(Mn!=="watch"&&["podium","menu","done"].includes(zt)),B0=Ue(B0,Zn||zt!=="race"?0:It(Dn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ie.rotateZ(-B0);let m=Zn?64:62+It(e/sn.top,0,1.2)**1.5*17+(s?7+w.punch*9:0);Ie.fov=Ue(Ie.fov,m,Math.min(1,n*(s&&w.punch>.5?10:5))),Ie.updateProjectionMatrix(),Mn&&qe.film(w,n),iR(n,performance.now()),J.sky.position.set(Ie.position.x,0,Ie.position.z),J.roam?J.frame(w,zt==="paused"?0:n,!!Bt,gn.settings.level==="low",()=>{Ce(392,.35,.05),Ce(494,.35,.05)}):J.lights?.frame(w);for(let A of ye)A.car.visible&&Qm(A.car,Ie);for(let A of vr.values())A.visible&&Qm(A,Ie);for(let A of J.slices)A.visible=A.userData.z-w.z>-350&&A.userData.z-w.z<750;Rs.position.set(w.x-38,w.y+44,w.z-28),Rs.target.position.set(w.x,w.y,w.z),L("#time").textContent=fe?Math.max(0,fe.left).toFixed(1):Yn(Pe),L("#clockChip").classList.toggle("hurry",!!fe&&fe.left<6);let b=rn.on?oR():J.roam?J.events.line||J.traffic.line:"";L("#event").classList.toggle("hot",rn.on&&rn.it===Bt?.id),L("#event").textContent!==b&&(L("#event").textContent=b),Z0>0&&(Z0-=n)<=0&&(L("#split").textContent="");let D=L("#lights"),R=zt==="race"&&!J.roam&&!(fe?.stage>1)&&Pe<.8?ze>0?String(3-Math.ceil(ze)+1):"go":"";D.dataset.n!==R&&(D.dataset.n=R),D.classList.toggle("now",ze>0&&ze<.7);let N=Math.round(e*3.6);L("#speed").textContent=Math.round(Hm(e*3.6)),L("#gear").textContent=HA.draw(N,s,n),L("#place").textContent=J.roam?J.count():fe?`Stage ${fe.stage}`:hl(m1()),(Yv-=n)<=0&&(Yv=.2,L("#gap").textContent=zt==="race"&&ze<=0&&!J.roam?XA():""),L("#progress").style.width=It((w.i-J.start)/(J.finish-J.start),0,1)*100+"%";let z=w.nitro>=X0-.001&&zt==="race"&&ze<=0;L("#charge").style.width=w.nitro*100+"%",L("#meter").classList.toggle("ready",z),L("#tNitro").classList.toggle("ready",z);let k=z?vi?"NITRO READY":Bd?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${ti("nitro")[0].toUpperCase()}`:"NITRO";L("#meterName").textContent!==k&&(L("#meterName").textContent=k),L("#rush").classList.toggle("on",s&&!Zn);let V=0,K=It(Math.round(e*1.8/pn),25,70);for(let A=w.i+8;A<Math.min(J.n,w.i+K);A++)if(Math.abs(J.S[A].curve)>.016){V=Math.sign(J.S[A].curve);break}(zt!=="race"||ze>0)&&(V=0),V!==Zv&&(Zv=V,L("#turn").textContent=V?V>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",V&&Ce(V>0?700:760,.07,.045)),zt==="race"&&!As?jr.update({counting:ze>0,bend:V,speed:e,drifting:w.drifting,ready:w.charge>=sn.longDrift,nitro:z}):jr.hide(),l1.draw(w,Bt?Vo().map(A=>({x:A.p[0],z:A.p[2],hot:rn.it===A.id,paint:parseInt(ah[A.paint].slice(1),16)})):ae?[...br].filter(([,A])=>A.visible).map(([A,C])=>({x:C.position.x,z:C.position.z,paint:parseInt(ah[A].slice(1),16)})):J.roam?J.traffic.dots:ye,Nn[ae&&tl(ae)||Xs]);let nt=w.drifting&&!w.air?It(.35+Math.abs(Be(w.h,Math.atan2(w.vx,w.vz)))*1.2,0,1):0;pd(p,e,nt,s,zt==="race"&&w.scrape>0),fR(p&&ze<=0,n,r,o),L1()}var nh=0;function fR(n,t,e,i){let s=99,r=null,o=Bt?[...vr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(w.vx,w.vz)})):J.roam?J.traffic.heard:ye.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-w.x,c.z-w.z);h<s&&(s=h,r=c)}if(!r||!n){dd(!1),nh=0;return}let a=r.x-w.x,l=r.z-w.z;dd(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,nh&&t>0&&Math.abs(nh-s)<6?(nh-s)/t:0),nh=s}var ih=0;function L1(){let n=J.roam?.3:It((w.i-J.start)/(J.finish-J.start),0,1),t=zt==="podium"?.9:zt==="paused"?ih:zt!=="race"?0:ze>0?.2:w.boost>0||w.charge>1?1:n>.8?.9:.4+n*.4;ih+=(t-ih)*(t>ih?.05:.01),Rv(J.roam?J.placeAt(w):J.biomeName,J.id,ih,zt==="paused")}function Ye(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&L(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==mg&&gR(n==="garage"),n==="title"&&J&&dR()}function dR(){let n=ht.get(Wo(J.id)),t=ji?.id===J.id,e=n&&ye.find(r=>n.time<=r.finishTime)?.medal,i=ke[J.biomeName];L("#trackName").textContent=`${i.emoji} ${J.id===ri()?"Today: ":""}${J.name}, ${i.label}${Xd(J)}`,L("#bestLine").textContent=n?`Your best on this track: ${Yn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",L("#titleMedals").replaceChildren(...ye.map(r=>R1(r,n&&n.time<=r.finishTime,`${r.medal}
${Yn(r.finishTime)}`)));let s=l0();L("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",L("#challenge").hidden=!t,t&&(L("#challenge").textContent=`You've been challenged: beat ${Yn(ji.time)} on this track.${ji.ghost?" Their ghost will race you.":""}`),L("#daily").textContent=t?"Race the challenge":"Race today's track",L("#lessonOpen").hidden=t||Ne("races")>0||!!ht.get("lesson"),L("#toToday").hidden=!t||J.id===ri()}function to(){rn.stop(),ml(),gr(),zt="menu",Re=null,fe=null,cg(),p1(!1),mh.hide(),Wd(ji?.id||ri()),Qr(J.start-3),Pe=0,Ke.clear(),Jf(ye,J,0),xh(),zi=0,Ye("title")}var vh=()=>{if(zt==="race"){gr(),zt="paused";for(let n in ln)ln[n]=!1;L("#tagGo").hidden=!Bt||!J.roam,L("#events").classList.toggle("off",rn.on),Ye("pause")}},dl=()=>{zt==="paused"&&(zt="race",Ye(null))};document.title=`${Yi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Yi.gameName);var D1=()=>L("#paints").replaceChildren(...Object.entries(Nn).map(([n,t])=>{let e=document.createElement("button"),i=Vd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Xs),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Sr(t),L("#paintNote").textContent=i?"":`Win the ${$0(n).name} to unlock ${n} paint.`,!!i){Xs=n,ht.set("paint",n),Bt?.change({paint:n});for(let s of L("#paints").children)s.ariaPressed=String(s===e)}},e}));D1();var pR=()=>{let n=h1();L("#patterns").replaceChildren(...Object.entries(qr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===ll),i.onclick=()=>{if(Sr(void 0,t),L("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){ll=t,ht.set("pattern",t),Bt?.change({pattern:ll}),L("#seconds").hidden=t==="Plain";for(let r of L("#patterns").children)r.ariaPressed=String(r===i)}},i})),L("#seconds").hidden=ll==="Plain",L("#seconds").replaceChildren(...Object.entries(Nn).filter(([t])=>Vd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===lh),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{lh=t,ht.set("second",t),Sr(),Bt?.change({second:lh});for(let s of L("#seconds").children)s.ariaPressed=String(s===i)},i}))},Ho=Co[ht.get("rims")]&&Uo()>=Co[ht.get("rims")][1]?ht.get("rims"):"Chrome",Kd=n=>{(n!=="Chrome"||ei.userData.rimSkin)&&jm(ei,Co[n][0])},mR=()=>L("#rims").replaceChildren(...Object.entries(Co).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Uo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Ho),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Kd(n),L("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Uo()}. Daily goals and the Cup of the Week earn them.`,!!s){Ho=n,ht.set("rims",n),Bt?.change({rims:Ho});for(let r of L("#rims").children)r.ariaPressed=String(r===i)}},i}));Kd(Ho);function N1(){L("#cars").replaceChildren(...Object.entries(bs).map(([n,t])=>{let e=document.createElement("button"),i=n0(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Ii),e.onclick=()=>{if(!i){gg(n),e1(n),L("#carNote").textContent=Dy(n);return}xR(n),N1(),L("#cars [aria-pressed=true]").focus()},e})),e1(Ii)}function e1(n){let t=bs[n];L("#carNote").textContent=t.about,L("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var mg=!1,al=0;function gR(n){mg=n,al=.6;for(let t of ye)t.car.visible=!n&&!J?.roam&&!Bt&&!ae;n?(N1(),mR(),pR(),L("#paintNote").textContent=L("#rimNote").textContent=L("#patternNote").textContent=""):(gg(Ii),Sr(),Kd(Ho))}function U1(n){if(!n){Ie.view?.enabled&&Ie.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=L(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return U1(!1);t>e?Ie.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ie.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function xR(n){gg(n),n!==Ii&&(Ii=n,ht.set("car",n),Bt?.change({car:n}))}var n1=Ii;function gg(n){if(n===n1)return;n1=n;let t=ei;ei=Ws(Nn[Xs],!1,n),ei.position.copy(t.position),ei.rotation.copy(t.rotation),Sr(),Kd(Ho),bn.remove(t),bn.add(ei),Go&&Jd(ei,Go),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Dd=["Chase","Far","Bonnet"],zo=Dd.includes(ht.get("view"))?ht.get("view"):"Chase",F1=()=>{L("#view").textContent=`Camera: ${zo}`};function O1(){zo=Dd[(Dd.indexOf(zo)+1)%Dd.length],ht.set("view",zo),F1(),zt==="race"&&En(`${zo} camera`,.8)}L("#view").onclick=O1;F1();L("#daily").onclick=()=>xn(ji?.id||ri());var B1=()=>{L("#byDay").ariaPressed=String(!Nd),L("#byNight").ariaPressed=String(Nd)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])L(n).onclick=()=>{Nd=t,ht.set("night",t),B1()};B1();L("#roam").onclick=()=>xn("roam");L("#isles").onclick=()=>xn("roam-isles");L("#tourOpen").onclick=()=>{xg(),Ye("tour")};L("#podDone").onclick=()=>{to(),w1(),Ye("cups")};L("#garageOpen").onclick=()=>Ye("garage");L("#cupsOpen").onclick=()=>{w1(),Ye("cups")};L("#cupLevel").append(...Object.keys(kc).map(n=>new Option(n,n)));L("#cupLevel").onchange=n=>ht.set("cupLevel",n.target.value);L("#recordsOpen").onclick=()=>{k1(),Ye("records")};function k1(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};L("#starCount").textContent=`You have ${Uo()} star${Uo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,L("#goalList").replaceChildren(...cd().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;L("#totals").replaceChildren(...[["Races",Ne("races")],["First places",Ne("wins")],["Distance",as(Ne("km"),Ne("km")<10?1:0)],["Time driving",e(Ne("secs"))],["Top speed",hr(Ne("top"))],["Longest drift",`${Ne("longDrift").toFixed(1)} s`],["Longest jump",`${Ne("longAir").toFixed(1)} s`],["Near misses",Ne("near")],["Rivals passed",Ne("passed")],["Things knocked over",Ne("smash")],["Strikes",Ne("strike")],["Longest marathon",as(Ne("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Gc();L("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,L("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=ht.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Io(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];L("#bestNone").hidden=!!o.length,L("#bestRuns").replaceChildren(...o.map(a=>{let l=ht.get(Wo(a)),c=os(a),h=n("li",""),f=`${c.name}${Xd({mirror:c.mirror,biome:wo(c)})}`;h.append(n("span",`${ke[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?qa[e0(r[a])]+" ":""}${Yn(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${f}`,d.onclick=()=>xn(a),h.append(d),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{Wd(a),Qr(J.start),ag("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var zd=!1,ul="",i1=()=>(zd?"m":"")+ul;L("#tourMirror").onclick=()=>{zd=!zd,xg()};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])L(n).onclick=()=>{ul=ul===t?"":t,xg()};function xg(){let n=Io(),t=Object.fromEntries($n.map((e,i)=>`tour-${i+1}${i1()}`).filter(e=>n[e]).map(e=>[e,n[e]]));L("#tourMirror").ariaPressed=String(zd),L("#tourNight").ariaPressed=String(ul==="n"),L("#tourStorm").ariaPressed=String(ul==="s"),L("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${$n.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,L("#tourList").replaceChildren(...$n.map(([e,i],s)=>{let r=`tour-${s+1}${i1()}`,o=document.createElement("button"),a=ht.get(Wo(r)),l=e0(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",_R(c,r),h.textContent=`${wo({place:i,storm:ul==="s"}).emoji} ${e}`,f.textContent=a?`${l?qa[l]+" ":""}${Yn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${ke[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{Bt?.go(r),xn(r)},o}))}function _R(n,t){let e=ny(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,f-h),u=_=>o/2-(_.x-(l+c)/2)*d,p=_=>o/2-(_.z-(h+f)/2)*d;i.lineJoin=i.lineCap="round";for(let[_,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),p(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),p(e[x]),(u(e[x])+u(e[x+1]))/2,(p(e[x])+p(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,p(e.at(-1))-5,10,10)}var jd=Dv({race:n=>{Bt?.go(n),xn(n)},best:n=>{let t=ht.get(Wo(n));return t?Yn(t.time):""}});L("#buildOpen").onclick=()=>{jd.refresh(),Ye("build")};L("#rebuild").onclick=()=>{let{id:n}=J;to(),jd.edit(n),Ye("build")};L("#mpOpen").onclick=()=>{let n=L("#mpTrack").value;jd.offer(L("#mpTrack")),L("#mpTrack").value=n,L("#mpTrack").selectedIndex<0&&(L("#mpTrack").value=""),Ye("mp"),$s(""),$s()};L("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));L("#ageGo").onclick=()=>{let n=+L("#ageMonth").value,t=+L("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){L("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);ht.set("mpAge",i>=13),L("#ageYear").value="",L("#ageMonth").value="",L("#mpNote").textContent="",$s(),L("#mp h2").focus()};L("#mpCreate").onclick=()=>I1(gy());var z1=()=>{let n=Xm(L("#mpCode").value);n?I1(n):L("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};L("#mpJoin").onclick=z1;L("#mpCode").onkeydown=n=>{n.key==="Enter"&&z1()};L("#mpLeave").onclick=pg;L("#mpFollow").onclick=()=>{let n=Bt&&[...Bt.peers.values()].find(t=>t.k);n&&xn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...qm.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Bt){Bt.say(e),Es(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));L("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Bt.code}`:Bt.code;try{await navigator.clipboard.writeText(t),L("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{L("#mpNote").textContent=t}};L("#mpTrack").append(new Option("Today's track",""),...$n.map(([n,t],e)=>new Option(`${ke[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>L("#mpTrack").value.startsWith("made-")?L("#mpTrack").value:L("#mpTrack").value?L("#mpTrack").value+(L("#mpMirror").checked?"m":"")+L("#mpSky").value:ri()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])L(n).onclick=()=>{let e=t();Bt?.go(e),xn(e)};addEventListener("pagehide",()=>{gr(),Bt?.leave()});L("#toToday").onclick=()=>{ji=null,to()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>xn("lesson");L("#taughtRace").onclick=()=>xn(ri());L("#random").onclick=()=>xn("practice-"+Math.random().toString(36).slice(2,8));var _g=()=>fe?Zd():ae?ug():Re?Wa(Re)?QA():xn(Qf(Re)):(Bt?.go(J.id),xn(J.id));L("#again").onclick=_g;L("#marathonGo").onclick=L("#overAgain").onclick=()=>Zd();L("#overShare").onclick=n=>yg(n.currentTarget,_h);L("#turnGo").onclick=()=>ug();L("#partyGo").onclick=()=>E1(+L("#partySize").value,+L("#partyRaces").value);L("#restart").onclick=()=>ae?A1(null):fe?Zd():xn(J.id);L("#resume").onclick=dl;async function yg(n,t){if(vi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{L("#resNote").textContent=t}}L("#watch").onclick=()=>{qe.paused=!1,ag("watch")};L("#events").onclick=()=>{yR(),Ye("eventList")};L("#eventsBack").onclick=()=>Ye("pause");function yR(){L("#eventRows").replaceChildren(...J.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{rg(n.x,n.z,n.h),dl(),En(n.name,1.6)},t.append(e,i,r),t}))}L("#photo").onclick=()=>{qe.shot="Free",qe.free.yaw=w.h+2.6,ag("photo")};L("#filmBack").onclick=lg;L("#filmPlay").onclick=()=>{qe.paused=!qe.paused,yh()};L("#filmSpeed").onclick=()=>{qe.speed={1:.5,.5:.25,.25:1}[qe.speed],yh()};L("#filmShot").onclick=()=>{qe.shot=ed[(ed.indexOf(qe.shot)+1)%ed.length],yh()};L("#filmAt").oninput=n=>{qe.seek(+n.target.value),Ke.clear(),xh()};L("#filmSnap").onclick=async()=>{gn.render();let n=[Yi.gameName,J.name+(J.mirror?" (mirrored)":""),Mn==="watch"&&Yn(M1)].filter(Boolean).join(", ");L("#filmNote").textContent=await Jy(Er.domElement,n,`boot-sprint-${J.id}.png`,vi)};{let n=new Map,t=L("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Ld(-r*.008,o*.006):n.size===2&&Ld(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Ld(0,0,Math.exp(It(i.deltaY,-120,120)*.002)),{passive:!0})}L("#share").onclick=n=>yg(n.currentTarget,_h);L("#shareGhost").onclick=n=>yg(n.currentTarget,kd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?to():Ye(n.dataset.go));L("#mute").textContent=Ai.muted?"Sound off":"Sound on";L("#mute").onclick=n=>{ud({muted:!Ai.muted}),n.currentTarget.textContent=Ai.muted?"Sound off":"Sound on",n.currentTarget.blur()};var s1=document.querySelectorAll("input.vol");for(let n of s1)n.value=Math.round(Ai.volume*100),n.oninput=()=>{ud({volume:n.value/100});for(let t of s1)t.value=n.value},n.onchange=()=>Ce(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Fo.volume*100),n.oninput=()=>{R0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,fd,{capture:!0});L("#auto").checked=Ts;L("#matched").checked=Ud;L("#miles").checked=oy();L("#steerHelp").checked=Fd;L("#brakeDrift").checked=Mr;L("#auto").onchange=n=>{vg(n.target.checked),ht.set("auto",Ts)};var H1=()=>{L("#unit").textContent=zm()};L("#miles").onchange=n=>{ay(n.target.checked),H1()};H1();L("#matched").onchange=n=>{Ud=n.target.checked,ht.set("matched",Ud)};L("#steerHelp").onchange=n=>{Fd=n.target.checked,ht.set("help",Fd)};L("#brakeDrift").onchange=n=>{Mr=n.target.checked,ht.set("brakeDrift",Mr),jr.words(vi,Ts,Mr)};function vg(n){Ts=n,L("#auto").checked=n,document.body.classList.toggle("auto",n),jr.words(vi,Ts,Mr)}vg(Ts);L("#pauseBtn").onclick=n=>{n.currentTarget.blur(),vh()};function Qd(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===gn.match);for(let n of Bo)L("#gfx-"+n).checked=gn.settings[n];L("#gfxAuto").hidden=!gn.chosen,L("#gfxNote").textContent=gn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${gn.settings.level[0].toUpperCase()+gn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var G1=()=>{Qd(),Ye("gfx")},Hd=()=>Ye(zt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=G1;L("#gfxBack").onclick=Hd;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{gn.pick(n.dataset.preset),Qd()};for(let n of Bo)L("#gfx-"+n).onchange=t=>{gn.toggle(n,t.target.checked),Qd()};L("#gfxAuto").onclick=()=>{gn.automatic(),Qd(),L("#gfxBack").focus()};var Xo=null;function qo(n=""){L("#keyRows").replaceChildren(...Object.entries($a).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=ti(t).join(" or "),o.textContent=Xo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{Xo=t,qo(`Press the new key for "${e}". Esc cancels.`),L(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),L("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=ti(t.dataset.key).join(" or ");jr.words(vi,Ts,Mr)}function vR(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=Xo,e=$a[t][0];Xo=null,n.code==="Escape"?qo("Nothing changed."):qo(Qy(t,n.code)?`"${e}" is now ${ti(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),L(`#keyRows [data-action=${t}]`).focus()}L("#keysOpen").onclick=()=>{qo(),Ye("keys")};L("#keysReset").onclick=()=>{Xo=null,tv(),qo("The keys are back to how they started.")};L("#keysBack").onclick=L("#savesBack").onclick=()=>{Xo=null,G1()};qo();nv().then(()=>qo());var ng=!1;L("#savesOpen").onclick=()=>{ng=!1,L("#wipe").textContent="Delete everything saved",L("#saveNote").textContent="",L("#saveText").value="",Ye("saves")};L("#saveCopy").onclick=async()=>{gr();let n=await ov();L("#saveText").value=n;try{await navigator.clipboard.writeText(n),L("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{L("#saveText").select(),L("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};L("#saveLoad").onclick=async()=>{let n=await av(L("#saveText").value);if(n<0)return void(L("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");L("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,f0(),setTimeout(()=>location.reload(),1400)};L("#wipe").onclick=()=>{if(!ng){ng=!0,L("#wipe").textContent="Press again to delete it all",L("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}f0(),ht.drop(()=>!0),location.reload()};var V1=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(L("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?lg():e&&n.target!==L("#filmAt")?(n.preventDefault(),Ld(...e)):n.code==="Space"&&Mn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),L("#filmPlay").click());return}if(Xo)return void vR(n);if(n.code==="Escape")return L("#gfx").classList.contains("on")?Hd():void(zt==="paused"?dl():vh());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(zt==="done")return _g();if(zt==="menu"&&L("#title").classList.contains("on"))return xn(ji?.id||ri());if(L("#turns").classList.contains("on"))return ug()}if(zt!=="race"&&zt!=="done")return;let t=nd(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ae&&!(Re&&zt==="done"))return fe?Zd():xn(J.id);if(zt==="race"){if(t==="camera")return O1();if(t==="reset"&&ze<=0)return $d();if(t==="nitro"){n.preventDefault(),n.repeat||gh();return}V1.includes(t)&&(ln[t]=!0,n.preventDefault(),vi&&W1(!1),!n.repeat&&(t==="drift"||t==="brake"&&Mr)&&(w.tap=.2))}}});addEventListener("keyup",n=>{let t=nd(n.code);V1.includes(t)&&(ln[t]=!1)});addEventListener("blur",vh);addEventListener("contextmenu",n=>{zt==="race"&&n.preventDefault()});function W1(n){n===vi&&document.body.classList.contains("touch")===n||(vi=n,document.body.classList.toggle("touch",n),vg(ht.get("auto")??n))}vi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&W1(!0)},{capture:!0});var MR=Hv(ln,n=>{if(L("#film").classList.contains("on")){(n==="ok"||n==="pause")&&lg();return}n==="pause"?L("#gfx").classList.contains("on")?Hd():zt==="paused"?dl():vh():n==="reset"&&zt==="race"&&ze<=0?$d():n==="nitro"&&gh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return N0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():zt==="done"?_g():t.id==="title"?xn(ji?.id||ri()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?dl():t.id==="gfx"?Hd():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),ln[n.dataset.k]=e,e&&w&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Mr)&&(w.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Yo=L("#steer"),ig=Yo.querySelectorAll("b"),ph=null,$1=n=>{let t=Yo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);ln.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),ig[0].classList.toggle("on",ln.axis>0),ig[1].classList.toggle("on",ln.axis<0)},bR=n=>{if(n.pointerId===ph){ph=null,ln.axis=0;for(let t of ig)t.classList.remove("on")}};Yo.addEventListener("pointerdown",n=>{n.preventDefault(),ph=n.pointerId,Yo.setPointerCapture?.(ph),$1(n)});Yo.addEventListener("pointermove",n=>{n.pointerId===ph&&$1(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Yo.addEventListener(n,bR);Yo.addEventListener("contextmenu",n=>n.preventDefault());L("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),gh()});L("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());L("#tNitro").onclick=n=>{n.detail===0&&gh()};L("#tReset").onclick=()=>{zt==="race"&&ze<=0&&$d()};var Cd=0,Id=0;function SR(n){zt==="race"&&(++Cd<=0||(Id+=Math.min(1,n),!(Cd<120&&Id<3)&&(Cd=gn.report(Cd/Id)?-30:0,Id=0)))}var fl=!!ht.get("fps"),G0=0,V0=performance.now();L("#fps").hidden=!fl;L("#gfx-fps").checked=fl;L("#gfx-fps").onchange=n=>{fl=n.target.checked,ht.set("fps",fl),L("#fps").hidden=!fl};function wR(n){G0++,!(n-V0<500)&&(fl&&(L("#fps").textContent=`${Math.round(G0*1e3/(n-V0))} fps`),G0=0,V0=n)}var pl=1/120,r1=performance.now(),uh=0,Gd=0,o1=0,xr=null,yr=ye.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function ER(){xr={P:w,x:w.x,y:w.y,z:w.z,h:w.h},ye.forEach((n,t)=>yr[t].from.copy(yr[t].to)),_1(pl),y1(pl),ye.forEach((n,t)=>{yr[t].to.copy(n.car.position),yr[t].from.distanceToSquared(yr[t].to)>16&&yr[t].from.copy(yr[t].to)})}function TR(n,t){if(zt!=="race"||xr?.P!==w||Math.hypot(w.x-xr.x,w.z-xr.z)>4)return Gd=0,dh(n,t);let e=uh/pl,{x:i,y:s,z:r,h:o}=w;Gd=pl-uh,w.x=Ue(xr.x,i,e),w.y=Ue(xr.y,s,e),w.z=Ue(xr.z,r,e),w.h=xr.h+Be(xr.h,o)*e,J.roam||ye.forEach((a,l)=>a.car.position.lerpVectors(yr[l].from,yr[l].to,e)),dh(n,t),Object.assign(w,{x:i,y:s,z:r,h:o})}function X1(n){let t=(n-r1)/1e3,e=Math.min(.1,t);for(r1=n,uh+=e,Bd=MR(),SR(t),wR(n),cR(t,n);uh>=pl;)zt==="race"&&ER(),uh-=pl;zt==="done"&&!Mn&&!Bt&&!Zn&&(Yd-=e)<0&&b1("back"),Mn==="photo"?(dh(0,n),pd(!1,0)):Mn?(JA(e),dh(qe.paused?0:e*qe.speed,n)):zt!=="paused"?TR(e,n):(pd(!1,0),L1()),Y0>0&&(Y0-=e)<=0&&(L("#msg").textContent=""),J0>0&&(J0-=e)<=0&&(L("#toast").textContent=""),(zt!=="paused"||Mn||(o1-=e)<=0)&&(gn.render(),o1=1/6),requestAnimationFrame(X1)}_v();p0();to();addEventListener("hashchange",()=>{(c0(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var a1=location.hash.startsWith("#room=")&&Xm(location.hash);a1&&(L("#mpCode").value=a1,Ye("mp"),$s(Yi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(X1);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:ln,step:n=>{_1(n),y1(n)},start:xn,rivals:ye,nitro:gh,get P(){return w},get track(){return J},get state(){return zt},get clock(){return Pe},gfx:gn,skip:()=>{ze=0},respawn:$d,get share(){return _h},get ghostLink(){return kd},get guest(){return Ci},get rec(){return wr},packGhost:Zm,unpackGhost:Jm,makeBand:A0,get cup(){return Re},add:Qe,most:No,goals:cd,badges:Gc,total:Ne,stars:Uo,reel:qe,get film(){return Mn},get late(){return Gd},camera:Ie,renderer:Er,scene:bn,draw:dh,moveFocus:N0,tag:{get it(){return rn.it},get on(){return rn.on},get left(){return rn.left},players:()=>P1(performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
