(()=>{var Fg=0,_p=1,Og=2;var ro=1,Bg=2,pa=3,Ir=0,On=1,Ve=2,$s=0,Pr=1,Bn=2,yp=3,vp=4,kg=5;var oo=100,zg=101,Hg=102,Gg=103,Vg=104,Wg=200,Xg=201,$g=202,qg=203,Mp=204,bp=205,Yg=206,Zg=207,Jg=208,Kg=209,jg=210,Qg=211,tx=212,ex=213,nx=214,Gh=0,Vh=1,Wh=2,Qo=3,Xh=4,$h=5,qh=6,Yh=7,ql=0,ix=1,sx=2,As=0,Yl=1,Zl=2,Jl=3,ao=4,Kl=5,jl=6,Ql=7;var Sp=300,qs=301,Lr=302,tc=303,ec=304,vr=1e3,Ms=1001,Zh=1002,mn=1003,bu=1004;var Ep=1005;var xi=1006,rx=1007;var lo=1008;var Pi=1009,wp=1010,Tp=1011,ma=1012,Su=1013,as=1014,vi=1015,kn=1016,Eu=1017,wu=1018,co=1020,Ap=35902,Rp=35899,Cp=1021,Ip=1022,ls=1023,Ss=1026,Rs=1027,Tu=1028,Au=1029,Dr=1030,Ru=1031;var Cu=1033,nc=33776,ic=33777,sc=33778,rc=33779,Iu=35840,Pu=35841,Lu=35842,Du=35843,Nu=36196,Uu=37492,Fu=37496,Ou=37488,Bu=37489,oc=37490,ku=37491,zu=37808,Hu=37809,Gu=37810,Vu=37811,Wu=37812,Xu=37813,$u=37814,qu=37815,Yu=37816,Zu=37817,Ju=37818,Ku=37819,ju=37820,Qu=37821,tf=36492,ef=36494,nf=36495,sf=36283,rf=36284,ac=36285,of=36286;var ml=2300,Jh=2301,zh=2302,rp=2303,op=2400,ap=2401,lp=2402;var ox=3200;var ga=0,ax=1,Ys="",Rn="srgb",gl="srgb-linear",xl="linear",Ge="srgb";var Hh=7680;var lx=519,cx=512,hx=513,ux=514,Pp=515,fx=516,dx=517,Lp=518,Dp=519,Np=35044;var Up="300 es",Zi=2e3,ta=2001;function d1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var p1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(p1.Float16Array=Float16Array);function m1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _l(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function px(){let n=_l("canvas");return n.style.display="block",n}var $0={},ea=null;function yl(...n){let t="THREE."+n.shift();ea?ea("log",t,...n):console.log(t,...n)}function mx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=mx(n);let t="THREE."+n.shift();if(ea)ea("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=mx(n);let t="THREE."+n.shift();if(ea)ea("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ji(...n){let t=n.join(" ");t in $0||($0[t]=!0,ce(...n))}function gx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var xx={[Gh]:Gh,[Wh]:qh,[Xh]:Xh,[Qo]:$h,[Vh]:Vh,[qh]:Wh,[Yh]:Yh,[$h]:Qo},Es=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],q0=1234567,ul=Math.PI/180,Jr=180/Math.PI;function Zs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Fp(n,t){return(n%t+t)%t}function g1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function x1(n,t,e){return n!==t?(e-n)/(t-n):0}function fl(n,t,e){return(1-e)*n+e*t}function _1(n,t,e,i){return fl(n,t,1-Math.exp(-e*i))}function y1(n,t=1){return t-Math.abs(Fp(n,t*2)-t)}function v1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function M1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function b1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function S1(n,t){return n+Math.random()*(t-n)}function E1(n){return n*(.5-Math.random())}function w1(n){n!==void 0&&(q0=n);let t=q0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function T1(n){return n*ul}function A1(n){return n*Jr}function R1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function C1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function lc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function I1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function af(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Op(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Bp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=af(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var xa={DEG2RAD:ul,RAD2DEG:Jr,generateUUID:Zs,clamp:Se,euclideanModulo:Fp,mapLinear:g1,inverseLerp:x1,lerp:fl,damp:_1,pingpong:y1,smoothstep:v1,smootherstep:M1,randInt:b1,randFloat:S1,randFloatSpread:E1,seededRandom:w1,degToRad:T1,radToDeg:A1,isPowerOfTwo:R1,ceilPowerOfTwo:C1,floorPowerOfTwo:lc,setQuaternionFromProperEuler:I1,normalize:Bp,denormalize:Op},vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],m=r[o+2],y=r[o+3];if(f!==y||l!==d||c!==u||h!==m){let g=l*d+c*u+h*m+f*y;g<0&&(d=-d,u=-u,m=-m,y=-y,g=-g);let x=1-a;if(g<.9995){let M=Math.acos(g),S=Math.sin(M);x=Math.sin(x*M)/S,a=Math.sin(a*M)/S,l=l*x+d*a,c=c*x+u*a,h=h*x+m*a,f=f*x+y*a}else{l=l*x+d*a,c=c*x+u*a,h=h*x+m*a,f=f*x+y*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Y0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Y0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ld.copy(this).projectOnVector(t),this.sub(Ld)}reflect(t){return this.sub(Ld.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ld=new X,Y0=new Ai,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],m=i[8],y=s[0],g=s[3],x=s[6],M=s[1],S=s[4],_=s[7],w=s[2],v=s[5],p=s[8];return r[0]=o*y+a*M+l*w,r[3]=o*g+a*S+l*v,r[6]=o*x+a*_+l*p,r[1]=c*y+h*M+f*w,r[4]=c*g+h*S+f*v,r[7]=c*x+h*_+f*p,r[2]=d*y+u*M+m*w,r[5]=d*g+u*S+m*v,r[8]=d*x+u*_+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+i*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/m;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ji("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dd.makeScale(t,e)),this}rotate(t){return Ji("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dd.makeRotation(-t)),this}translate(t,e){return Ji("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dd=new xe,Z0=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J0=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function P1(){let n={enabled:!0,workingColorSpace:gl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ge&&(s.r=Gs(s.r),s.g=Gs(s.g),s.b=Gs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ge&&(s.r=jo(s.r),s.g=jo(s.g),s.b=jo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ys?xl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[gl]:{primaries:t,whitePoint:i,transfer:xl,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:t,whitePoint:i,transfer:Ge,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}var Ie=P1();function Gs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function jo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var No,Kh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{No===void 0&&(No=_l("canvas")),No.width=t.width,No.height=t.height;let s=No.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=No}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_l("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Gs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Gs(e[i]/255)*255):e[i]=Gs(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},L1=0,na=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:L1++}),this.uuid=Zs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Nd(s[o].image)):r.push(Nd(s[o]))}else r=Nd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Nd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var D1=0,Ud=new X,_i=class n extends Es{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ms,s=Ms,r=xi,o=lo,a=ls,l=Pi,c=n.DEFAULT_ANISOTROPY,h=Ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:D1++}),this.uuid=Zs(),this.name="",this.source=new na(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ud).x}get height(){return this.source.getSize(Ud).y}get depth(){return this.source.getSize(Ud).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Sp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vr:t.x=t.x-Math.floor(t.x);break;case Ms:t.x=t.x<0?0:1;break;case Zh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vr:t.y=t.y-Math.floor(t.y);break;case Ms:t.y=t.y<0?0:1;break;case Zh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Sp;_i.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],y=l[2],g=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-y)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+y)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,_=(u+1)/2,w=(x+1)/2,v=(h+d)/4,p=(f+y)/4,b=(m+g)/4;return S>_&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=v/i,r=p/i):_>w?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=v/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=p/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((g-m)*(g-m)+(f-y)*(f-y)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(f-y)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},jh=class extends Es{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new na(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends jh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},vl=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qh=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ke=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,m,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,m,y,g)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,m,y,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=u,x[7]=m,x[11]=y,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Uo.setFromMatrixColumn(t,0).length(),r=1/Uo.setFromMatrixColumn(t,1).length(),o=1/Uo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-y*c,e[9]=-a*l,e[2]=y-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,y=c*f;e[0]=d+y*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=y+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,y=c*f;e[0]=d-y*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=y-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,y=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+y,e[1]=l*f,e[5]=y*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=y-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-y*f}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,y=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+y,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=y*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(N1,t,U1)}lookAt(t,e,i){let s=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),gr.crossVectors(i,Ui),gr.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),gr.crossVectors(i,Ui)),gr.normalize(),rh.crossVectors(Ui,gr),s[0]=gr.x,s[4]=rh.x,s[8]=Ui.x,s[1]=gr.y,s[5]=rh.y,s[9]=Ui.y,s[2]=gr.z,s[6]=rh.z,s[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],m=i[2],y=i[6],g=i[10],x=i[14],M=i[3],S=i[7],_=i[11],w=i[15],v=s[0],p=s[4],b=s[8],D=s[12],C=s[1],N=s[5],H=s[9],z=s[13],V=s[2],J=s[6],et=s[10],R=s[14],P=s[3],B=s[7],G=s[11],F=s[15];return r[0]=o*v+a*C+l*V+c*P,r[4]=o*p+a*N+l*J+c*B,r[8]=o*b+a*H+l*et+c*G,r[12]=o*D+a*z+l*R+c*F,r[1]=h*v+f*C+d*V+u*P,r[5]=h*p+f*N+d*J+u*B,r[9]=h*b+f*H+d*et+u*G,r[13]=h*D+f*z+d*R+u*F,r[2]=m*v+y*C+g*V+x*P,r[6]=m*p+y*N+g*J+x*B,r[10]=m*b+y*H+g*et+x*G,r[14]=m*D+y*z+g*R+x*F,r[3]=M*v+S*C+_*V+w*P,r[7]=M*p+S*N+_*J+w*B,r[11]=M*b+S*H+_*et+w*G,r[15]=M*D+S*z+_*R+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],y=t[7],g=t[11],x=t[15],M=l*u-c*d,S=a*u-c*f,_=a*d-l*f,w=o*u-c*h,v=o*d-l*h,p=o*f-a*h;return e*(y*M-g*S+x*_)-i*(m*M-g*w+x*v)+s*(m*S-y*w+x*p)-r*(m*_-y*v+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],y=t[13],g=t[14],x=t[15],M=e*a-i*o,S=e*l-s*o,_=e*c-r*o,w=i*l-s*a,v=i*c-r*a,p=s*c-r*l,b=h*y-f*m,D=h*g-d*m,C=h*x-u*m,N=f*g-d*y,H=f*x-u*y,z=d*x-u*g,V=M*z-S*H+_*N+w*C-v*D+p*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(a*z-l*H+c*N)*J,t[1]=(s*H-i*z-r*N)*J,t[2]=(y*p-g*v+x*w)*J,t[3]=(d*v-f*p-u*w)*J,t[4]=(l*C-o*z-c*D)*J,t[5]=(e*z-s*C+r*D)*J,t[6]=(g*_-m*p-x*S)*J,t[7]=(h*p-d*_+u*S)*J,t[8]=(o*H-a*C+c*b)*J,t[9]=(i*C-e*H-r*b)*J,t[10]=(m*v-y*_+x*M)*J,t[11]=(f*_-h*v-u*M)*J,t[12]=(a*D-o*N-l*b)*J,t[13]=(e*N-i*D+s*b)*J,t[14]=(y*S-m*w-g*M)*J,t[15]=(h*w-f*S+d*M)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,y=o*h,g=o*f,x=a*f,M=l*c,S=l*h,_=l*f,w=i.x,v=i.y,p=i.z;return s[0]=(1-(y+x))*w,s[1]=(u+_)*w,s[2]=(m-S)*w,s[3]=0,s[4]=(u-_)*v,s[5]=(1-(d+x))*v,s[6]=(g+M)*v,s[7]=0,s[8]=(m+S)*p,s[9]=(g-M)*p,s[10]=(1-(d+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Uo.set(s[0],s[1],s[2]).length(),a=Uo.set(s[4],s[5],s[6]).length(),l=Uo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),es.copy(this);let c=1/o,h=1/a,f=1/l;return es.elements[0]*=c,es.elements[1]*=c,es.elements[2]*=c,es.elements[4]*=h,es.elements[5]*=h,es.elements[6]*=h,es.elements[8]*=f,es.elements[9]*=f,es.elements[10]*=f,e.setFromRotationMatrix(es),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Zi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),m,y;if(l)m=r/(o-r),y=o*r/(o-r);else if(a===Zi)m=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===ta)m=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Zi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),m,y;if(l)m=1/(o-r),y=o/(o-r);else if(a===Zi)m=-2/(o-r),y=-(o+r)/(o-r);else if(a===ta)m=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Uo=new X,es=new ke,N1=new X(0,0,0),U1=new X(1,1,1),gr=new X,rh=new X,Ui=new X,K0=new ke,j0=new Ai,Oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return K0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(K0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return j0.setFromEuler(this),this.setFromQuaternion(j0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Ml=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},F1=0,Q0=new X,Fo=new Ai,Os=new ke,oh=new X,tl=new X,O1=new X,B1=new Ai,tg=new X(1,0,0),eg=new X(0,1,0),ng=new X(0,0,1),ig={type:"added"},k1={type:"removed"},Oo={type:"childadded",child:null},Fd={type:"childremoved",child:null},Od=!0,Bd=!0,qe=class n extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:F1++}),this.uuid=Zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Oi,i=new Ai,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new xe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Od,this.matrixWorldAutoUpdate=Bd,this.matrixWorldNeedsUpdate=!1,this.layers=new Ml,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fo.setFromAxisAngle(t,e),this.quaternion.multiply(Fo),this}rotateOnWorldAxis(t,e){return Fo.setFromAxisAngle(t,e),this.quaternion.premultiply(Fo),this}rotateX(t){return this.rotateOnAxis(tg,t)}rotateY(t){return this.rotateOnAxis(eg,t)}rotateZ(t){return this.rotateOnAxis(ng,t)}translateOnAxis(t,e){return Q0.copy(t).applyQuaternion(this.quaternion),this.position.add(Q0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tg,t)}translateY(t){return this.translateOnAxis(eg,t)}translateZ(t){return this.translateOnAxis(ng,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Os.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?oh.copy(t):oh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Os.lookAt(tl,oh,this.up):Os.lookAt(oh,tl,this.up),this.quaternion.setFromRotationMatrix(Os),s&&(Os.extractRotation(s.matrixWorld),Fo.setFromRotationMatrix(Os),this.quaternion.premultiply(Fo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ig),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(k1),Fd.child=t,this.dispatchEvent(Fd),Fd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Os.multiply(t.parent.matrixWorld)),t.applyMatrix4(Os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ig),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,t,O1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tl,B1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Od}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Od=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ji('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bd=t}};qe.DEFAULT_UP=new X(0,1,0);var De=class extends qe{constructor(){super(),this.isGroup=!0,this.type="Group"}},z1={type:"move"},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),x=this._getHandJoint(c,y);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(z1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},_x={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function kd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ie.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ie.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ie.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ie.workingColorSpace){if(t=Fp(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=kd(o,r,t+1/3),this.g=kd(o,r,t),this.b=kd(o,r,t-1/3)}return Ie.colorSpaceToWorking(this,s),this}setStyle(t,e=Rn){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let i=_x[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Gs(t.r),this.g=Gs(t.g),this.b=Gs(t.b),this}copyLinearToSRGB(t){return this.r=jo(t.r),this.g=jo(t.g),this.b=jo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Ie.workingToColorSpace(oi.copy(this),t),Math.round(Se(oi.r*255,0,255))*65536+Math.round(Se(oi.g*255,0,255))*256+Math.round(Se(oi.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ie.workingColorSpace){Ie.workingToColorSpace(oi.copy(this),e);let i=oi.r,s=oi.g,r=oi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ie.workingColorSpace){return Ie.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Rn){Ie.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,s=oi.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ns),this.setHSL(ns.h+t,ns.s+e,ns.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ns),t.getHSL(Xr),ns.s===0&&(ns.h=Xr.h),Xr.s===0&&(Xr.h=ns.h);let i=fl(ns.h,Xr.h,e),s=fl(ns.s,Xr.s,e),r=fl(ns.l,Xr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new bt;bt.NAMES=_x;var Kr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new bt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var jr=class extends qe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},is=new X,Bs=new X,zd=new X,ks=new X,Bo=new X,ko=new X,sg=new X,Hd=new X,Gd=new X,Vd=new X,Wd=new nn,Xd=new nn,$d=new nn,sa=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),is.subVectors(t,e),s.cross(is);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){is.subVectors(s,e),Bs.subVectors(i,e),zd.subVectors(t,e);let o=is.dot(is),a=is.dot(Bs),l=is.dot(zd),c=Bs.dot(Bs),h=Bs.dot(zd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ks)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ks.x),l.addScaledVector(o,ks.y),l.addScaledVector(a,ks.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Wd.setScalar(0),Xd.setScalar(0),$d.setScalar(0),Wd.fromBufferAttribute(t,e),Xd.fromBufferAttribute(t,i),$d.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Wd,r.x),o.addScaledVector(Xd,r.y),o.addScaledVector($d,r.z),o}static isFrontFacing(t,e,i,s){return is.subVectors(i,e),Bs.subVectors(t,e),is.cross(Bs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return is.subVectors(this.c,this.b),Bs.subVectors(this.a,this.b),is.cross(Bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Bo.subVectors(s,i),ko.subVectors(r,i),Hd.subVectors(t,i);let l=Bo.dot(Hd),c=ko.dot(Hd);if(l<=0&&c<=0)return e.copy(i);Gd.subVectors(t,s);let h=Bo.dot(Gd),f=ko.dot(Gd);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Bo,o);Vd.subVectors(t,r);let u=Bo.dot(Vd),m=ko.dot(Vd);if(m>=0&&u<=m)return e.copy(r);let y=u*c-l*m;if(y<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(ko,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return sg.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(sg,a);let x=1/(g+y+d);return o=y*x,a=d*x,e.copy(i).addScaledVector(Bo,o).addScaledVector(ko,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ws=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ss.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ss.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ss.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ss):ss.fromBufferAttribute(r,o),ss.applyMatrix4(t.matrixWorld),this.expandByPoint(ss);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ah.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ah.copy(i.boundingBox)),ah.applyMatrix4(t.matrixWorld),this.union(ah)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ss),ss.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(el),lh.subVectors(this.max,el),zo.subVectors(t.a,el),Ho.subVectors(t.b,el),Go.subVectors(t.c,el),!qd(H1,zo,Ho,Go,lh)))return!1;xr.subVectors(Ho,zo),_r.subVectors(Go,Ho),$r.subVectors(zo,Go);let e=[0,-xr.z,xr.y,0,-_r.z,_r.y,0,-$r.z,$r.y,xr.z,0,-xr.x,_r.z,0,-_r.x,$r.z,0,-$r.x,-xr.y,xr.x,0,-_r.y,_r.x,0,-$r.y,$r.x,0];return qd(e,zo,Ho,Go,lh)?(ch.crossVectors(xr,_r),e=[ch.x,ch.y,ch.z],qd(e,zo,Ho,Go,lh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ss).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ss).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zs=[new X,new X,new X,new X,new X,new X,new X,new X],ss=new X,ah=new ws,zo=new X,Ho=new X,Go=new X,xr=new X,_r=new X,$r=new X,el=new X,lh=new X,ch=new X,qr=new X,H1=[1,0,0,0,1,0,0,0,1];function qd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){qr.fromArray(n,r);let a=s.x*Math.abs(qr.x)+s.y*Math.abs(qr.y)+s.z*Math.abs(qr.z),l=t.dot(qr),c=e.dot(qr),h=i.dot(qr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var An=new X,hh=new vt,G1=0,Qe=class extends Es{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:G1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Np,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?af(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)hh.fromBufferAttribute(this,e),hh.applyMatrix3(t),this.setXY(e,hh.x,hh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.array)}};var ra=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var oa=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},V1=new ws,nl=new X,Yd=new X,Ts=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):V1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;nl.subVectors(t,this.center);let e=nl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(nl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(nl.copy(t.center).add(Yd)),this.expandByPoint(nl.copy(t.center).sub(Yd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},W1=0,Yi=new ke,Zd=new qe,Vo=new X,Fi=new ws,il=new ws,ys=new X,uh=new X,fh=new X,ve=class n extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(d1(t)?oa:ra)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new xe().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yi.makeRotationFromQuaternion(t),this.applyMatrix4(Yi),this}rotateX(t){return Yi.makeRotationX(t),this.applyMatrix4(Yi),this}rotateY(t){return Yi.makeRotationY(t),this.applyMatrix4(Yi),this}rotateZ(t){return Yi.makeRotationZ(t),this.applyMatrix4(Yi),this}translate(t,e,i){return Yi.makeTranslation(t,e,i),this.applyMatrix4(Yi),this}scale(t,e,i){return Yi.makeScale(t,e,i),this.applyMatrix4(Yi),this}lookAt(t){return Zd.lookAt(t),Zd.updateMatrix(),this.applyMatrix4(Zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vo).negate(),this.translate(Vo.x,Vo.y,Vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(uh.addVectors(this.boundingBox.min,Fi.min),fh.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(uh),this.boundingBox.expandByPoint(fh)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];il.setFromBufferAttribute(a),this.morphTargetsRelative?(uh.addVectors(Fi.min,il.min),fh.addVectors(Fi.max,il.max),Fi.expandByPoint(uh),Fi.expandByPoint(fh)):(Fi.expandByPoint(il.min),Fi.expandByPoint(il.max))}Fi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ys.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ys));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ys.fromBufferAttribute(a,c),l&&(Vo.fromBufferAttribute(t,c),ys.add(Vo)),s=Math.max(s,i.distanceToSquared(ys))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new X,l[D]=new X;let h=new X,f=new X,d=new X,u=new vt,m=new vt,y=new vt,g=new X,x=new X;function M(D,C,N){c[D]=c[C]=c[N]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,C),d.fromBufferAttribute(i,N),u.fromBufferAttribute(r,D),m.fromBufferAttribute(r,C),y.fromBufferAttribute(r,N),f.sub(h),d.sub(h),m.sub(u),y.sub(u);let H=1/(m.x*y.y-y.x*m.y);isFinite(H)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(H),x.copy(d).multiplyScalar(m.x).addScaledVector(f,-y.x).multiplyScalar(H),a[D].add(g),a[C].add(g),a[N].add(g),l[D].add(x),l[C].add(x),l[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let D=0,C=S.length;D<C;++D){let N=S[D],H=N.start,z=N.count;for(let V=H,J=Math.min(t.count,H+z);V<J;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let _=new X,w=new X,v=new X,p=new X;function b(D){v.fromBufferAttribute(s,D),p.copy(v);let C=a[D];_.copy(C),_.sub(v.multiplyScalar(v.dot(C))).normalize(),_.lengthSq()===0&&(Math.abs(p.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(p,_).normalize()),w.crossVectors(p,C);let H=w.dot(l[D])<0?-1:1;o.setXYZW(D,_.x,_.y,_.z,H)}for(let D=0,C=i.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),y=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ys.fromBufferAttribute(t,e),ys.normalize(),t.setXYZ(e,ys.x,ys.y,ys.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)d[m++]=c[u++]}return new Qe(d,h,f)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},bl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Np,this.updateRanges=[],this.version=0,this.uuid=Zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=rg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function rg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Zs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gi=new X,aa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?af(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){yl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){yl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Op(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.data.array)}},Jd=new X,X1=new X,$1=new xe,rs=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Jd.subVectors(i,e).cross(X1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Jd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$1.getNormalMatrix(t),s=this.coplanarPoint(Jd).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},q1=0,Bi=class extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Zs(),this.name="",this.type="Material",this.blending=Pr,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mp,this.blendDst=bp,this.blendEquation=oo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new bt(0,0,0),this.blendAlpha=0,this.depthFunc=Qo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hh,this.stencilZFail=Hh,this.stencilZPass=Hh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new bt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new rs().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wo,sl=new X,Xo=new X,$o=new X,qo=new vt,rl=new vt,yx=new ke,dh=new X,ol=new X,ph=new X,og=new vt,Kd=new vt,ag=new vt,Ri=class extends qe{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",Wo===void 0){Wo=new ve;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new bl(e,5);Wo.setIndex([0,1,2,0,2,3]),Wo.setAttribute("position",new aa(i,3,0,!1)),Wo.setAttribute("uv",new aa(i,2,3,!1))}this.geometry=Wo,this.material=t,this.center=new vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xo.setFromMatrixScale(this.matrixWorld),yx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$o.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xo.multiplyScalar(-$o.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;mh(dh.set(-.5,-.5,0),$o,o,Xo,s,r),mh(ol.set(.5,-.5,0),$o,o,Xo,s,r),mh(ph.set(.5,.5,0),$o,o,Xo,s,r),og.set(0,0),Kd.set(1,0),ag.set(1,1);let a=t.ray.intersectTriangle(dh,ol,ph,!1,sl);if(a===null&&(mh(ol.set(-.5,.5,0),$o,o,Xo,s,r),Kd.set(0,1),a=t.ray.intersectTriangle(dh,ph,ol,!1,sl),a===null))return;let l=t.ray.origin.distanceTo(sl);l<t.near||l>t.far||e.push({distance:l,point:sl.clone(),uv:sa.getInterpolation(sl,dh,ol,ph,og,Kd,ag,new vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function mh(n,t,e,i,s,r){qo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(rl.x=r*qo.x-s*qo.y,rl.y=s*qo.x+r*qo.y):rl.copy(qo),n.copy(t),n.x+=rl.x,n.y+=rl.y,n.applyMatrix4(yx)}var Hs=new X,jd=new X,gh=new X,xh=new X,la=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hs.copy(this.origin).addScaledVector(this.direction,e),Hs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){jd.copy(t).add(e).multiplyScalar(.5),gh.copy(e).sub(t).normalize(),xh.copy(this.origin).sub(jd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(gh),a=xh.dot(this.direction),l=-xh.dot(gh),c=xh.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let y=1/h;f*=y,d*=y,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jd).addScaledVector(gh,d),u}intersectSphere(t,e){if(t.radius<0)return null;Hs.subVectors(t.center,this.origin);let i=Hs.dot(this.direction),s=Hs.dot(Hs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Hs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,m=e.x-o.x,y=e.y-o.y,g=e.z-o.z,x=i.x-o.x,M=i.y-o.y,S=i.z-o.z,_=Math.abs(l),w=Math.abs(c),v=Math.abs(h),p,b,D,C,N,H,z,V,J,et,R,P;if(_>=w&&_>=v?(D=l,H=f,J=m,P=x,l>=0?(p=c,b=h,C=d,N=u,z=y,V=g,et=M,R=S):(p=h,b=c,C=u,N=d,z=g,V=y,et=S,R=M)):w>=v?(D=c,H=d,J=y,P=M,c>=0?(p=h,b=l,C=u,N=f,z=g,V=m,et=S,R=x):(p=l,b=h,C=f,N=u,z=m,V=g,et=x,R=S)):(D=h,H=u,J=g,P=S,h>=0?(p=l,b=c,C=f,N=d,z=m,V=y,et=x,R=M):(p=c,b=l,C=d,N=f,z=y,V=m,et=M,R=x)),D===0)return null;let B=p/D,G=b/D,F=1/D,Y=C-B*H,$=N-G*H,q=z-B*J,tt=V-G*J,st=et-B*P,Mt=R-G*P,ht=st*tt-Mt*q,St=Y*Mt-$*st,Ht=q*$-tt*Y;if(s){if(ht<0||St<0||Ht<0)return null}else if((ht<0||St<0||Ht<0)&&(ht>0||St>0||Ht>0))return null;let Bt=ht+St+Ht;if(Bt===0)return null;let Kt=F*(ht*H+St*J+Ht*P);return(Bt>0?Kt<0:Kt>0)?null:this.at(Kt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},lg=new ke,Yr=new la,_h=new Ts,cg=new X,yh=new X,vh=new X,Mh=new X,hg=new X,ug=new X,fg=new X,bh=new vt,Sh=new vt,Eh=new vt,Qd=new nn,wh=new nn,dg=new X,Th=new X,ee=class extends qe{constructor(t=new ve,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){wh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(Qd.fromBufferAttribute(o[c],e),a?wh.addScaledVector(Qd,f):wh.addScaledVector(Qd.sub(i),f))}i.add(wh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_h.copy(i.boundingSphere),_h.applyMatrix4(r),Yr.copy(t.ray).recast(t.near),!(_h.containsPoint(Yr.origin)===!1&&(Yr.intersectSphere(_h,cg)===null||Yr.origin.distanceToSquared(cg)>(t.far-t.near)**2))&&(lg.copy(r).invert(),Yr.copy(t.ray).applyMatrix4(lg),!(i.boundingBox!==null&&Yr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],M=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let _=M,w=S;_<w;_+=3){let v=a.getX(_),p=a.getX(_+1),b=a.getX(_+2);s=Ah(this,x,t,i,c,h,f,v,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let g=m,x=y;g<x;g+=3){let M=a.getX(g),S=a.getX(g+1),_=a.getX(g+2);s=Ah(this,o,t,i,c,h,f,M,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,y=d.length;m<y;m++){let g=d[m],x=o[g.materialIndex],M=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let _=M,w=S;_<w;_+=3){let v=_,p=_+1,b=_+2;s=Ah(this,x,t,i,c,h,f,v,p,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let g=m,x=y;g<x;g+=3){let M=g,S=g+1,_=g+2;s=Ah(this,o,t,i,c,h,f,M,S,_),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Y1(n,t,e,i,s,r,o,a){let l;if(t.side===On?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Ir,a),l===null)return null;Th.copy(a),Th.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Th);return c<e.near||c>e.far?null:{distance:c,point:Th.clone(),object:n}}function Ah(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,yh),n.getVertexAttribute("position",l,vh),n.getVertexAttribute("position",c,Mh);let h=Y1(n,t,e,i,yh,vh,Mh,dg);if(h){let f=new X;sa.getBarycoord(dg,yh,vh,Mh,f),s&&(n.getVertexAttribute("uv",a,bh),n.getVertexAttribute("uv",l,Sh),n.getVertexAttribute("uv",c,Eh),h.uv=new vt().addScaledVector(bh,f.x).addScaledVector(Sh,f.y).addScaledVector(Eh,f.z)),r&&(n.getVertexAttribute("uv1",a,bh),n.getVertexAttribute("uv1",l,Sh),n.getVertexAttribute("uv1",c,Eh),h.uv1=new vt().addScaledVector(bh,f.x).addScaledVector(Sh,f.y).addScaledVector(Eh,f.z)),o&&(n.getVertexAttribute("normal",a,hg),n.getVertexAttribute("normal",l,ug),n.getVertexAttribute("normal",c,fg),h.normal=new X().addScaledVector(hg,f.x).addScaledVector(ug,f.y).addScaledVector(fg,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};sa.getNormal(yh,vh,Mh,d.normal),h.face=d,h.barycoord=f}return h}var Sl=class extends _i{constructor(t=null,e=1,i=1,s,r,o,a,l,c=mn,h=mn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mr=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Yo=new ke,pg=new ke,Rh=[],mg=new ws,Z1=new ke,al=new ee,ll=new Ts,li=class extends ee{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Mr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Z1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yo),mg.copy(t.boundingBox).applyMatrix4(Yo),this.boundingBox.union(mg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Yo),ll.copy(t.boundingSphere).applyMatrix4(Yo),this.boundingSphere.union(ll)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(al.geometry=this.geometry,al.material=this.material,al.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ll.copy(this.boundingSphere),ll.applyMatrix4(i),t.ray.intersectsSphere(ll)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Yo),pg.multiplyMatrices(i,Yo),al.matrixWorld=pg,al.raycast(t,Rh);for(let o=0,a=Rh.length;o<a;o++){let l=Rh[o];l.instanceId=r,l.object=this,e.push(l)}Rh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Mr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Sl(new Float32Array(s*this.count),s,this.count,Tu,vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Zr=new Ts,J1=new vt(.5,.5),Ch=new X,br=class{constructor(t=new rs,e=new rs,i=new rs,s=new rs,r=new rs,o=new rs){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Zi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],y=r[9],g=r[10],x=r[11],M=r[12],S=r[13],_=r[14],w=r[15];if(s[0].setComponents(c-o,u-h,x-m,w-M).normalize(),s[1].setComponents(c+o,u+h,x+m,w+M).normalize(),s[2].setComponents(c+a,u+f,x+y,w+S).normalize(),s[3].setComponents(c-a,u-f,x-y,w-S).normalize(),i)s[4].setComponents(l,d,g,_).normalize(),s[5].setComponents(c-l,u-d,x-g,w-_).normalize();else if(s[4].setComponents(c-l,u-d,x-g,w-_).normalize(),e===Zi)s[5].setComponents(c+l,u+d,x+g,w+_).normalize();else if(e===ta)s[5].setComponents(l,d,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zr)}intersectsSprite(t){Zr.center.set(0,0,0);let e=J1.distanceTo(t.center);return Zr.radius=.7071067811865476+e,Zr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ch.x=s.normal.x>0?t.max.x:t.min.x,Ch.y=s.normal.y>0?t.max.y:t.min.y,Ch.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ch)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gg=new ke,tu=class n{constructor(){this.coordinateSystem=Zi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];gg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new br),i[s].setFromProjectionMatrix(gg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new br),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Sr=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},eu=new X,nu=new X,xg=new ke,cl=new la,Ih=new Ts,tp=new X,_g=new X,iu=class extends qe{constructor(t=new ve,e=new Sr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)eu.fromBufferAttribute(e,s-1),nu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=eu.distanceTo(nu);t.setAttribute("lineDistance",new Zt(i,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ih.copy(i.boundingSphere),Ih.applyMatrix4(s),Ih.radius+=r,t.ray.intersectsSphere(Ih)===!1)return;xg.copy(s).invert(),cl.copy(t.ray).applyMatrix4(xg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let y=u,g=m-1;y<g;y+=c){let x=h.getX(y),M=h.getX(y+1),S=Ph(this,t,cl,l,x,M,y);S&&e.push(S)}if(this.isLineLoop){let y=h.getX(m-1),g=h.getX(u),x=Ph(this,t,cl,l,y,g,m-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let y=u,g=m-1;y<g;y+=c){let x=Ph(this,t,cl,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=Ph(this,t,cl,l,m-1,u,m-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ph(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(eu.fromBufferAttribute(a,s),nu.fromBufferAttribute(a,r),e.distanceSqToSegment(eu,nu,tp,_g)>i)return;tp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(tp);if(!(c<t.near||c>t.far))return{distance:c,point:_g.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var yg=new X,vg=new X,Qr=class extends iu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)yg.fromBufferAttribute(e,s),vg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yg.distanceTo(vg);t.setAttribute("lineDistance",new Zt(i,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vs=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mg=new ke,cp=new la,Lh=new Ts,Dh=new X,Er=class extends qe{constructor(t=new ve,e=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Lh.copy(i.boundingSphere),Lh.applyMatrix4(s),Lh.radius+=r,t.ray.intersectsSphere(Lh)===!1)return;Mg.copy(s).invert(),cp.copy(t.ray).applyMatrix4(Mg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,y=u;m<y;m++){let g=c.getX(m);Dh.fromBufferAttribute(f,g),bg(Dh,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,y=u;m<y;m++)Dh.fromBufferAttribute(f,m),bg(Dh,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bg(n,t,e,i,s,r,o){let a=cp.distanceSqToPoint(n);if(a<e){let l=new X;cp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var El=class extends _i{constructor(t=[],e=qs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},os=class extends _i{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ws=class extends _i{constructor(t,e,i=as,s,r,o,a=mn,l=mn,c,h=Ss,f=1){if(h!==Ss&&h!==Rs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new na(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wl=class extends Ws{constructor(t,e=as,i=qs,s,r,o=mn,a=mn,l,c=Ss){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Tl=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends ve{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function m(y,g,x,M,S,_,w,v,p,b,D){let C=_/p,N=w/b,H=_/2,z=w/2,V=v/2,J=p+1,et=b+1,R=0,P=0,B=new X;for(let G=0;G<et;G++){let F=G*N-z;for(let Y=0;Y<J;Y++){let $=Y*C-H;B[y]=$*M,B[g]=F*S,B[x]=V,c.push(B.x,B.y,B.z),B[y]=0,B[g]=0,B[x]=v>0?1:-1,h.push(B.x,B.y,B.z),f.push(Y/p),f.push(1-G/b),R+=1}}for(let G=0;G<b;G++)for(let F=0;F<p;F++){let Y=d+F+J*G,$=d+F+J*(G+1),q=d+(F+1)+J*(G+1),tt=d+(F+1)+J*G;l.push(Y,$,tt),l.push($,q,tt),P+=6}a.addGroup(u,P,D),u+=P,d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var wr=class n extends ve{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new vt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class n extends ve{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,y=[],g=i/2,x=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(d,3)),this.setAttribute("uv",new Zt(u,2));function M(){let _=new X,w=new X,v=0,p=(e-t)/i;for(let b=0;b<=r;b++){let D=[],C=b/r,N=C*(e-t)+t;for(let H=0;H<=s;H++){let z=H/s,V=z*l+a,J=Math.sin(V),et=Math.cos(V);w.x=N*J,w.y=-C*i+g,w.z=N*et,f.push(w.x,w.y,w.z),_.set(J,p,et).normalize(),d.push(_.x,_.y,_.z),u.push(z,1-C),D.push(m++)}y.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=y[D][b],N=y[D+1][b],H=y[D+1][b+1],z=y[D][b+1];(t>0||D!==0)&&(h.push(C,N,z),v+=3),(e>0||D!==r-1)&&(h.push(N,H,z),v+=3)}c.addGroup(x,v,0),x+=v}function S(_){let w=m,v=new vt,p=new X,b=0,D=_===!0?t:e,C=_===!0?1:-1;for(let H=1;H<=s;H++)f.push(0,g*C,0),d.push(0,C,0),u.push(.5,.5),m++;let N=m;for(let H=0;H<=s;H++){let V=H/s*l+a,J=Math.cos(V),et=Math.sin(V);p.x=D*et,p.y=g*C,p.z=D*J,f.push(p.x,p.y,p.z),d.push(0,C,0),v.x=J*.5+.5,v.y=et*.5*C+.5,u.push(v.x,v.y),m++}for(let H=0;H<s;H++){let z=w+H,V=N+H;_===!0?h.push(V,V+1,z):h.push(V+1,V,z),b+=3}c.addGroup(x,b,_===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tr=class n extends ei{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Al=class n extends ve{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new X,_=new X,w=new X;for(let v=0;v<e.length;v+=3)u(e[v+0],S),u(e[v+1],_),u(e[v+2],w),l(S,_,w,M)}function l(M,S,_,w){let v=w+1,p=[];for(let b=0;b<=v;b++){p[b]=[];let D=M.clone().lerp(_,b/v),C=S.clone().lerp(_,b/v),N=v-b;for(let H=0;H<=N;H++)H===0&&b===v?p[b][H]=D:p[b][H]=D.clone().lerp(C,H/N)}for(let b=0;b<v;b++)for(let D=0;D<2*(v-b)-1;D++){let C=Math.floor(D/2);D%2===0?(d(p[b][C+1]),d(p[b+1][C]),d(p[b][C])):(d(p[b][C+1]),d(p[b+1][C+1]),d(p[b+1][C]))}}function c(M){let S=new X;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(M),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let M=new X;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let _=g(M)/2/Math.PI+.5,w=x(M)/Math.PI+.5;o.push(_,1-w)}m(),f()}function f(){for(let M=0;M<o.length;M+=6){let S=o[M+0],_=o[M+2],w=o[M+4],v=Math.max(S,_,w),p=Math.min(S,_,w);v>.9&&p<.1&&(S<.2&&(o[M+0]+=1),_<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,S){let _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function m(){let M=new X,S=new X,_=new X,w=new X,v=new vt,p=new vt,b=new vt;for(let D=0,C=0;D<r.length;D+=9,C+=6){M.set(r[D+0],r[D+1],r[D+2]),S.set(r[D+3],r[D+4],r[D+5]),_.set(r[D+6],r[D+7],r[D+8]),v.set(o[C+0],o[C+1]),p.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),w.copy(M).add(S).add(_).divideScalar(3);let N=g(w);y(v,C+0,M,N),y(p,C+2,S,N),y(b,C+4,_,N)}}function y(M,S,_,w){w<0&&M.x===1&&(o[S]=M.x-1),_.x===0&&_.z===0&&(o[S]=w/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},$n=class n extends Al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new vt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,l=new ke;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ca=class extends ki{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new vt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},su=class extends ca{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function kp(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Sg=new X,Eg=new X,ep=new kp,np=new kp,ip=new kp,ha=class extends ki{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Eg.subVectors(s[0],s[1]).add(s[0]),c=Eg);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Sg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Sg),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),y=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);y<1e-4&&(y=1),m<1e-4&&(m=y),g<1e-4&&(g=y),ep.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,y,g),np.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,y,g),ip.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,y,g)}else this.curveType==="catmullrom"&&(ep.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),np.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),ip.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(ep.calc(l),np.calc(l),ip.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function K1(n,t){let e=1-n;return e*e*t}function j1(n,t){return 2*(1-n)*n*t}function Q1(n,t){return n*n*t}function dl(n,t,e,i){return K1(n,t)+j1(n,e)+Q1(n,i)}function tM(n,t){let e=1-n;return e*e*e*t}function eM(n,t){let e=1-n;return 3*e*e*n*t}function nM(n,t){return 3*(1-n)*n*n*t}function iM(n,t){return n*n*n*t}function pl(n,t,e,i,s){return tM(n,t)+eM(n,e)+nM(n,i)+iM(n,s)}var Rl=class extends ki{constructor(t=new vt,e=new vt,i=new vt,s=new vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pl(t,s.x,r.x,o.x,a.x),pl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ru=class extends ki{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(pl(t,s.x,r.x,o.x,a.x),pl(t,s.y,r.y,o.y,a.y),pl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Cl=class extends ki{constructor(t=new vt,e=new vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new vt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ou=class extends ki{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends ki{constructor(t=new vt,e=new vt,i=new vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new vt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(dl(t,s.x,r.x,o.x),dl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},au=class extends ki{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(dl(t,s.x,r.x,o.x),dl(t,s.y,r.y,o.y),dl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pl=class extends ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new vt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(wg(a,l.x,c.x,h.x,f.x),wg(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new vt().fromArray(s))}return this}},hp=Object.freeze({__proto__:null,ArcCurve:su,CatmullRomCurve3:ha,CubicBezierCurve:Rl,CubicBezierCurve3:ru,EllipseCurve:ca,LineCurve:Cl,LineCurve3:ou,QuadraticBezierCurve:Il,QuadraticBezierCurve3:au,SplineCurve:Pl}),lu=class extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new hp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new hp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ll=class extends lu{constructor(t){super(),this.type="Path",this.currentPoint=new vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Cl(this.currentPoint.clone(),new vt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Il(this.currentPoint.clone(),new vt(t,e),new vt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Rl(this.currentPoint.clone(),new vt(t,e),new vt(i,s),new vt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Pl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ca(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ci=class extends Ll{constructor(t){super(t),this.uuid=Zs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Ll().fromJSON(s))}return this}};function sM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=vx(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=cM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){let u=n[d],m=n[d+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Dl(r,o,e,a,l,c,0),o}function vx(n,t,e,i,s){let r;if(s===vM(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Tg(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Tg(o/i|0,n[o],n[o+1],r);return r&&ua(r,r.next)&&(Ul(r),r=r.next),r}function to(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ua(e,e.next)||pn(e.prev,e,e.next)===0)){if(Ul(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Dl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&pM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?oM(n,i,s,r):rM(n)){t.push(l.i,n.i,c.i),Ul(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=aM(to(n),t),Dl(n,t,e,i,s,r,2)):o===2&&lM(n,t,e,i,s,r):Dl(to(n),t,e,i,s,r,1);break}}}function rM(n){let t=n.prev,e=n,i=n.next;if(pn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&hl(s,a,r,l,o,c,m.x,m.y)&&pn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function oM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(pn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(h,f,d),y=Math.max(a,l,c),g=Math.max(h,f,d),x=up(u,m,t,e,i),M=up(y,g,t,e,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=x&&_&&_.z<=M;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&hl(a,h,l,f,c,d,S.x,S.y)&&pn(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=u&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&hl(a,h,l,f,c,d,_.x,_.y)&&pn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=y&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&hl(a,h,l,f,c,d,S.x,S.y)&&pn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=M;){if(_.x>=u&&_.x<=y&&_.y>=m&&_.y<=g&&_!==s&&_!==o&&hl(a,h,l,f,c,d,_.x,_.y)&&pn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function aM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ua(i,s)&&bx(i,e,e.next,s)&&Nl(i,s)&&Nl(s,i)&&(t.push(i.i,e.i,s.i),Ul(e),Ul(e.next),e=n=s),e=e.next}while(e!==n);return to(e)}function lM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&xM(o,a)){let l=Sx(o,a);o=to(o,o.next),l=to(l,l.next),Dl(o,t,e,i,s,r,0),Dl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function cM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=vx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(gM(c))}s.sort(hM);for(let r=0;r<s.length;r++)e=uM(s[r],e);return e}function hM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function uM(n,t){let e=fM(n,t);if(!e)return t;let i=Sx(e,n);return to(i,i.next),to(e,e.next)}function fM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ua(n,e))return e;do{if(ua(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Mx(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Nl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&dM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function dM(n,t){return pn(n.prev,n,t.prev)<0&&pn(t.next,n,n.next)<0}function pM(n,t,e,i){let s=n;do s.z===0&&(s.z=up(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,mM(s)}function mM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function up(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function gM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Mx(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function hl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Mx(n,t,e,i,s,r,o,a)}function xM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!_M(n,t)&&(Nl(n,t)&&Nl(t,n)&&yM(n,t)&&(pn(n.prev,n,t.prev)||pn(n,t.prev,t))||ua(n,t)&&pn(n.prev,n,n.next)>0&&pn(t.prev,t,t.next)>0)}function pn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ua(n,t){return n.x===t.x&&n.y===t.y}function bx(n,t,e,i){let s=Uh(pn(n,t,e)),r=Uh(pn(n,t,i)),o=Uh(pn(e,i,n)),a=Uh(pn(e,i,t));return!!(s!==r&&o!==a||s===0&&Nh(n,e,t)||r===0&&Nh(n,i,t)||o===0&&Nh(e,n,i)||a===0&&Nh(e,t,i))}function Nh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Uh(n){return n>0?1:n<0?-1:0}function _M(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Nl(n,t){return pn(n.prev,n,n.next)<0?pn(n,t,n.next)>=0&&pn(n,n.prev,t)>=0:pn(n,t,n.prev)<0||pn(n,n.next,t)<0}function yM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sx(n,t){let e=fp(n.i,n.x,n.y),i=fp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tg(n,t,e,i){let s=fp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ul(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var dp=class{static triangulate(t,e,i=2){return sM(t,e,i)}},bs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Ag(t),Rg(i,t);let o=t.length;e.forEach(Ag);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Rg(i,e[l]);let a=dp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ag(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Rg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Xs=class n extends ve{constructor(t=new Ci([new vt(.5,.5),new vt(-.5,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:MM,S,_=!1,w,v,p,b;if(x){S=x.getSpacedPoints(h),_=!0,d=!1;let ut=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,ut),v=new X,p=new X,b=new X}d||(g=0,u=0,m=0,y=0);let D=a.extractPoints(c),C=D.shape,N=D.holes;!bs.isClockWise(C)&&(C=C.reverse());for(let ut=0,Rt=N.length;ut<Rt;ut++){let Ct=N[ut];bs.isClockWise(Ct)&&(N[ut]=Ct.reverse())}function z(ut){let Ct=10000000000000001e-36,Gt=ut[0];for(let Dt=1;Dt<=ut.length;Dt++){let ae=Dt%ut.length,$t=ut[ae],jt=$t.x-Gt.x,Me=$t.y-Gt.y,Re=jt*jt+Me*Me,L=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Gt.x),Math.abs(Gt.y)),_t=Ct*L*L;if(Re<=_t){ut.splice(ae,1),Dt--;continue}Gt=$t}}z(C),N.forEach(z);let V=N.length,J=C;for(let ut=0;ut<V;ut++){let Rt=N[ut];C=C.concat(Rt)}function et(ut,Rt,Ct){return Rt||ue("ExtrudeGeometry: vec does not exist"),ut.clone().addScaledVector(Rt,Ct)}let R=C.length;function P(ut,Rt,Ct){let Gt,Dt,ae,$t=ut.x-Rt.x,jt=ut.y-Rt.y,Me=Ct.x-ut.x,Re=Ct.y-ut.y,L=$t*$t+jt*jt,_t=$t*Re-jt*Me;if(Math.abs(_t)>Number.EPSILON){let at=Math.sqrt(L),wt=Math.sqrt(Me*Me+Re*Re),lt=Rt.x-jt/at,kt=Rt.y+$t/at,gt=Ct.x-Re/wt,Nt=Ct.y+Me/wt,U=((gt-lt)*Re-(Nt-kt)*Me)/($t*Re-jt*Me);Gt=lt+$t*U-ut.x,Dt=kt+jt*U-ut.y;let A=Gt*Gt+Dt*Dt;if(A<=2)return new vt(Gt,Dt);ae=Math.sqrt(A/2)}else{let at=!1;$t>Number.EPSILON?Me>Number.EPSILON&&(at=!0):$t<-Number.EPSILON?Me<-Number.EPSILON&&(at=!0):Math.sign(jt)===Math.sign(Re)&&(at=!0),at?(Gt=-jt,Dt=$t,ae=Math.sqrt(L)):(Gt=$t,Dt=jt,ae=Math.sqrt(L/2))}return new vt(Gt/ae,Dt/ae)}let B=[];for(let ut=0,Rt=J.length,Ct=Rt-1,Gt=ut+1;ut<Rt;ut++,Ct++,Gt++)Ct===Rt&&(Ct=0),Gt===Rt&&(Gt=0),B[ut]=P(J[ut],J[Ct],J[Gt]);let G=[],F,Y=B.concat();for(let ut=0,Rt=V;ut<Rt;ut++){let Ct=N[ut];F=[];for(let Gt=0,Dt=Ct.length,ae=Dt-1,$t=Gt+1;Gt<Dt;Gt++,ae++,$t++)ae===Dt&&(ae=0),$t===Dt&&($t=0),F[Gt]=P(Ct[Gt],Ct[ae],Ct[$t]);G.push(F),Y=Y.concat(F)}let $;if(g===0)$=bs.triangulateShape(J,N);else{let ut=[],Rt=[];for(let Ct=0;Ct<g;Ct++){let Gt=Ct/g,Dt=u*Math.cos(Gt*Math.PI/2),ae=m*Math.sin(Gt*Math.PI/2)+y;for(let $t=0,jt=J.length;$t<jt;$t++){let Me=et(J[$t],B[$t],ae);St(Me.x,Me.y,-Dt),Gt===0&&ut.push(Me)}for(let $t=0,jt=V;$t<jt;$t++){let Me=N[$t];F=G[$t];let Re=[];for(let L=0,_t=Me.length;L<_t;L++){let at=et(Me[L],F[L],ae);St(at.x,at.y,-Dt),Gt===0&&Re.push(at)}Gt===0&&Rt.push(Re)}}$=bs.triangulateShape(ut,Rt)}let q=$.length,tt=m+y;for(let ut=0;ut<R;ut++){let Rt=d?et(C[ut],Y[ut],tt):C[ut];_?(p.copy(w.normals[0]).multiplyScalar(Rt.x),v.copy(w.binormals[0]).multiplyScalar(Rt.y),b.copy(S[0]).add(p).add(v),St(b.x,b.y,b.z)):St(Rt.x,Rt.y,0)}for(let ut=1;ut<=h;ut++)for(let Rt=0;Rt<R;Rt++){let Ct=d?et(C[Rt],Y[Rt],tt):C[Rt];_?(p.copy(w.normals[ut]).multiplyScalar(Ct.x),v.copy(w.binormals[ut]).multiplyScalar(Ct.y),b.copy(S[ut]).add(p).add(v),St(b.x,b.y,b.z)):St(Ct.x,Ct.y,f/h*ut)}for(let ut=g-1;ut>=0;ut--){let Rt=ut/g,Ct=u*Math.cos(Rt*Math.PI/2),Gt=m*Math.sin(Rt*Math.PI/2)+y;for(let Dt=0,ae=J.length;Dt<ae;Dt++){let $t=et(J[Dt],B[Dt],Gt);St($t.x,$t.y,f+Ct)}for(let Dt=0,ae=N.length;Dt<ae;Dt++){let $t=N[Dt];F=G[Dt];for(let jt=0,Me=$t.length;jt<Me;jt++){let Re=et($t[jt],F[jt],Gt);_?St(Re.x,Re.y+S[h-1].y,S[h-1].x+Ct):St(Re.x,Re.y,f+Ct)}}}st(),Mt();function st(){let ut=s.length/3;if(d){let Rt=0,Ct=R*Rt;for(let Gt=0;Gt<q;Gt++){let Dt=$[Gt];Ht(Dt[2]+Ct,Dt[1]+Ct,Dt[0]+Ct)}Rt=h+g*2,Ct=R*Rt;for(let Gt=0;Gt<q;Gt++){let Dt=$[Gt];Ht(Dt[0]+Ct,Dt[1]+Ct,Dt[2]+Ct)}}else{for(let Rt=0;Rt<q;Rt++){let Ct=$[Rt];Ht(Ct[2],Ct[1],Ct[0])}for(let Rt=0;Rt<q;Rt++){let Ct=$[Rt];Ht(Ct[0]+R*h,Ct[1]+R*h,Ct[2]+R*h)}}i.addGroup(ut,s.length/3-ut,0)}function Mt(){let ut=s.length/3,Rt=0;ht(J,Rt),Rt+=J.length;for(let Ct=0,Gt=N.length;Ct<Gt;Ct++){let Dt=N[Ct];ht(Dt,Rt),Rt+=Dt.length}i.addGroup(ut,s.length/3-ut,1)}function ht(ut,Rt){let Ct=ut.length;for(;--Ct>=0;){let Gt=Ct,Dt=Ct-1;Dt<0&&(Dt=ut.length-1);for(let ae=0,$t=h+g*2;ae<$t;ae++){let jt=R*ae,Me=R*(ae+1),Re=Rt+Gt+jt,L=Rt+Dt+jt,_t=Rt+Dt+Me,at=Rt+Gt+Me;Bt(Re,L,_t,at)}}}function St(ut,Rt,Ct){l.push(ut),l.push(Rt),l.push(Ct)}function Ht(ut,Rt,Ct){Kt(ut),Kt(Rt),Kt(Ct);let Gt=s.length/3,Dt=M.generateTopUV(i,s,Gt-3,Gt-2,Gt-1);re(Dt[0]),re(Dt[1]),re(Dt[2])}function Bt(ut,Rt,Ct,Gt){Kt(ut),Kt(Rt),Kt(Gt),Kt(Rt),Kt(Ct),Kt(Gt);let Dt=s.length/3,ae=M.generateSideWallUV(i,s,Dt-6,Dt-3,Dt-2,Dt-1);re(ae[0]),re(ae[1]),re(ae[3]),re(ae[1]),re(ae[2]),re(ae[3])}function Kt(ut){s.push(l[ut*3+0]),s.push(l[ut*3+1]),s.push(l[ut*3+2])}function re(ut){r.push(ut.x),r.push(ut.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return bM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new hp[s.type]().fromJSON(s)),new n(i,t.options)}},MM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new vt(r,o),new vt(a,l),new vt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],y=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new vt(o,1-l),new vt(c,1-f),new vt(d,1-m),new vt(y,1-x)]:[new vt(a,1-l),new vt(h,1-f),new vt(u,1-m),new vt(g,1-x)]}};function bM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ki=class n extends Al{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Fl=class n extends ve{constructor(t=[new vt(0,-.5),new vt(.5,0),new vt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,d=new vt,u=new X,m=new X,y=new X,g=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-g,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:g=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(m)}for(let M=0;M<=e;M++){let S=i+M*h*s,_=Math.sin(S),w=Math.cos(S);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*_,f.y=t[v].y,f.z=t[v].x*w,o.push(f.x,f.y,f.z),d.x=M/e,d.y=v/(t.length-1),a.push(d.x,d.y);let p=l[3*v+0]*_,b=l[3*v+1],D=l[3*v+0]*w;c.push(p,b,D)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let _=S+M*t.length,w=_,v=_+t.length,p=_+t.length+1,b=_+1;r.push(w,v,b),r.push(p,b,v)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var qn=class n extends ve{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],y=[],g=[];for(let x=0;x<h;x++){let M=x*d-o;for(let S=0;S<c;S++){let _=S*f-r;m.push(_,-M,0),y.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let S=M+c*x,_=M+c*(x+1),w=M+1+c*(x+1),v=M+1+c*x;u.push(S,_,v),u.push(_,w,v)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ol=class n extends ve{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new X,m=new vt;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}f+=d}for(let y=0;y<s;y++){let g=y*(i+1);for(let x=0;x<i;x++){let M=x+g,S=M,_=M+i+1,w=M+i+2,v=M+1;a.push(S,_,v),a.push(_,w,v)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},eo=class n extends ve{constructor(t=new Ci([new vt(0,.5),new vt(-.5,-.5),new vt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,m=d.holes;bs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=m.length;g<x;g++){let M=m[g];bs.isClockWise(M)===!0&&(m[g]=M.reverse())}let y=bs.triangulateShape(u,m);for(let g=0,x=m.length;g<x;g++){let M=m[g];u=u.concat(M)}for(let g=0,x=u.length;g<x;g++){let M=u[g];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let g=0,x=y.length;g<x;g++){let M=y[g],S=M[0]+f,_=M[1]+f,w=M[2]+f;i.push(S,_,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return SM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function SM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Un=class n extends ve{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,d=new X,u=[],m=[],y=[],g=[];for(let x=0;x<=i;x++){let M=[],S=x/i,_=o+S*a,w=t*Math.cos(_),v=Math.sqrt(t*t-w*w),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let D=b/e,C=s+D*r;f.x=-v*Math.cos(C),f.y=w,f.z=v*Math.sin(C),m.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(D+p,1-S),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let S=h[x][M+1],_=h[x][M],w=h[x+1][M],v=h[x+1][M+1];(x!==0||o>0)&&u.push(S,_,v),(x!==i-1||l<Math.PI)&&u.push(_,w,v)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class n extends ve{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new X,u=new X,m=new X;for(let y=0;y<=i;y++){let g=o+y/i*a;for(let x=0;x<=s;x++){let M=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(M),u.y=(t+e*Math.cos(g))*Math.sin(M),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(x/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let x=(s+1)*y+g-1,M=(s+1)*(y-1)+g-1,S=(s+1)*(y-1)+g,_=(s+1)*y+g;l.push(x,M,_),l.push(M,S,_)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ho(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cg(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=ho(n[e]);for(let s in i)t[s]=i[s]}return t}function Cg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function EM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function zp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ie.workingColorSpace}var Js={clone:ho,merge:hi},wM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wM,this.fragmentShader=TM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ho(t.uniforms),this.uniformsGroups=EM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new bt().setHex(s.value);break;case"v2":this.uniforms[i].value=new vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},fa=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Bl=class extends Ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new bt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new bt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new bt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ji('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},no=class extends Bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new bt(16777215),this.specular=new bt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ci=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=ql,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},cu=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ox,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},hu=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zo(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Fh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uu=class extends Ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:op,endingEnd:op}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ap:r=t,a=2*e-i;break;case lp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ap:o=t,l=2*i-e;break;case lp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),y=m*m,g=y*m,x=-d*g+2*d*y-d*m,M=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*m+1,S=(-1-u)*g+(1.5+u)*y+.5*m,_=u*g-u*y;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+M*o[c+w]+S*o[l+w]+_*o[f+w];return r}},fu=class extends Ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},du=class extends Ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},pu=class extends Ar{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(i-e)/(s-e),y=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*y+o[l+g]*m;return r}let d=a*2,u=t-1;for(let m=0;m!==a;++m){let y=o[c+m],g=o[l+m],x=u*d+m*2,M=f[x],S=f[x+1],_=t*d+m*2,w=h[_],v=h[_+1],p=RM(i,e,M,w,s);r[m]=Ex(p,y,S,v,g)}return r}};function Ex(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function AM(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function RM(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Ex(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=AM(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zo(e,this.TimeBufferType),this.values=Zo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Zo(t.times,Array),values:Zo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Fh(t.settings)&&(i.settings={inTangents:Zo(t.settings.inTangents,Array),outTangents:Zo(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new du(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ml:e=this.InterpolantFactoryMethodDiscrete;break;case Jh:e=this.InterpolantFactoryMethodLinear;break;case zh:e=this.InterpolantFactoryMethodSmooth;break;case rp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return Jh;case this.InterpolantFactoryMethodSmooth:return zh;case this.InterpolantFactoryMethodBezier:return rp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Fh(this.settings)&&(Ig(this.settings.inTangents,t),Ig(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Fh(this.settings)&&(Pg(this.settings.inTangents,t),Pg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&m1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===zh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let m=0;m!==i;++m){let y=e[f+m];if(y!==e[d+m]||y!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Fh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ig(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=Jh;var Rr=class extends zi{constructor(t,e,i){super(t,e,i)}};Rr.prototype.ValueTypeName="bool";Rr.prototype.ValueBufferType=Array;Rr.prototype.DefaultInterpolation=ml;Rr.prototype.InterpolantFactoryMethodLinear=void 0;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var mu=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};mu.prototype.ValueTypeName="color";var gu=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};gu.prototype.ValueTypeName="number";var xu=class extends Ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},kl=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new xu(this.times,this.values,this.getValueSize(),t)}};kl.prototype.ValueTypeName="quaternion";kl.prototype.InterpolantFactoryMethodSmooth=void 0;var Cr=class extends zi{constructor(t,e,i){super(t,e,i)}};Cr.prototype.ValueTypeName="string";Cr.prototype.ValueBufferType=Array;Cr.prototype.DefaultInterpolation=ml;Cr.prototype.InterpolantFactoryMethodLinear=void 0;Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var _u=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};_u.prototype.ValueTypeName="vector";var yu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wx=new yu,vu=class{constructor(t){this.manager=t!==void 0?t:wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};vu.DEFAULT_MATERIAL_NAME="__DEFAULT";var io=class extends qe{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new bt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},zl=class extends io{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},sp=new ke,Lg=new X,Dg=new X,Hl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new br,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lg),Dg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Dg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(sp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ta||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(sp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Oh=new X,Bh=new Ai,vs=new X,Gl=class extends qe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Oh,Bh,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oh,Bh,vs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Oh,Bh,vs),vs.x===1&&vs.y===1&&vs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oh,Bh,vs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},yr=new X,Ng=new vt,Ug=new vt,ai=class extends Gl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yr.x,yr.y).multiplyScalar(-t/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-t/yr.z)}getViewSize(t,e){return this.getViewBounds(t,Ng,Ug),e.subVectors(Ug,Ng)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ul*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},pp=class extends Hl{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Jr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Vl=class extends io{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new pp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var so=class extends Gl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mp=class extends Hl{constructor(){super(new so(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wl=class extends io{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(qe.DEFAULT_UP),this.updateMatrix(),this.target=new qe,this.shadow=new mp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Xl=class extends io{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Jo=-90,Ko=1,da=class extends qe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(Jo,Ko,t,e);s.layers=this.layers,this.add(s);let r=new ai(Jo,Ko,t,e);r.layers=this.layers,this.add(r);let o=new ai(Jo,Ko,t,e);o.layers=this.layers,this.add(o);let a=new ai(Jo,Ko,t,e);a.layers=this.layers,this.add(a);let l=new ai(Jo,Ko,t,e);l.layers=this.layers,this.add(l);let c=new ai(Jo,Ko,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Zi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ta)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Mu=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},$l=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=CM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function CM(){this._document.hidden===!1&&this.reset()}var Hp="\\[\\]\\.:\\/",IM=new RegExp("["+Hp+"]","g"),Gp="[^"+Hp+"]",PM="[^"+Hp.replace("\\.","")+"]",LM=/((?:WC+[\/:])*)/.source.replace("WC",Gp),DM=/(WCOD+)?/.source.replace("WCOD",PM),NM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Gp),UM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Gp),FM=new RegExp("^"+LM+DM+NM+UM+"$"),OM=["material","materials","bones","map"],kh=["__proto__","constructor","prototype"],gp=class{constructor(t,e,i){let s=i||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},cn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(IM,"")}static parseTrackName(t){let e=FM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);OM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(kh.includes(i)||kh.includes(e.objectIndex)||kh.includes(s)||kh.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=gp;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var FA=new Float32Array(1);var xp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Vp(n,t,e,i){let s=BM(i);switch(e){case Cp:return n*t;case Tu:return n*t/s.components*s.byteLength;case Au:return n*t/s.components*s.byteLength;case Dr:return n*t*2/s.components*s.byteLength;case Ru:return n*t*2/s.components*s.byteLength;case Ip:return n*t*3/s.components*s.byteLength;case ls:return n*t*4/s.components*s.byteLength;case Cu:return n*t*4/s.components*s.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Pu:case Du:return Math.max(n,16)*Math.max(t,8)/4;case Iu:case Lu:return Math.max(n,8)*Math.max(t,8)/2;case Nu:case Uu:case Ou:case Bu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fu:case oc:case ku:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Gu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Wu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Xu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case qu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ku:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Qu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case tf:case ef:case nf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case sf:case rf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ac:case of:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function BM(n){switch(n){case Pi:case wp:return{byteLength:1,components:1};case ma:case Tp:case kn:return{byteLength:2,components:1};case Eu:case wu:return{byteLength:2,components:4};case as:case Su:case vi:return{byteLength:4,components:1};case Ap:case Rp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function qx(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function VM(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let m=1;m<d.length;m++){let y=d[u],g=d[m];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++u,d[u]=g)}d.length=u+1;for(let m=0,y=d.length;m<y;m++){let g=d[m];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var WM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XM=`#ifdef USE_ALPHAHASH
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
#endif`,$M=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JM=`#ifdef USE_AOMAP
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
#endif`,KM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jM=`#ifdef USE_BATCHING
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
#endif`,QM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ib=`#ifdef USE_IRIDESCENCE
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
#endif`,sb=`#ifdef USE_BUMPMAP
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
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,db=`#define PI 3.141592653589793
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
} // validated`,pb=`vec3 transformedNormal = objectNormal;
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
#endif`,mb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yb="gl_FragColor = linearToOutputTexel( gl_FragColor );",vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mb=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sb=`#ifdef USE_ENVMAP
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
#endif`,Eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ib=`#ifdef USE_GRADIENTMAP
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
}`,Pb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Db=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Ub=`#ifdef USE_ANISOTROPY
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
#endif`,Fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ob=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zb=`PhysicalMaterial material;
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
#endif`,Hb=`uniform sampler2D dfgLUT;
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
}`,Gb=`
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
#endif`,Vb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$b=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qb=`#if defined( USE_POINTS_UV )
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
#endif`,tS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,eS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,iS=`#if defined( USE_MORPHCOLORS )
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
#endif`,sS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rS=`#ifdef USE_MORPHTARGETS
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
#endif`,oS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,aS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fS=`#ifdef USE_NORMALMAP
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
#endif`,dS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_S=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,MS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ES=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,AS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,RS=`float getShadowMask() {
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
}`,CS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,IS=`#ifdef USE_SKINNING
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
#endif`,PS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,LS=`#ifdef USE_SKINNING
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
#endif`,DS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,US=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,FS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,OS=`#ifdef USE_TRANSMISSION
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
#endif`,BS=`#ifdef USE_TRANSMISSION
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
#endif`,kS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,GS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,VS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,WS=`uniform sampler2D t2D;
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
}`,XS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$S=`uniform float backgroundBlurriness;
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
}`,qS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZS=`#include <common>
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
}`,JS=`#if DEPTH_PACKING == 3200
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
}`,KS=`#define DISTANCE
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
}`,jS=`#define DISTANCE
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
}`,QS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eE=`uniform float scale;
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
}`,nE=`uniform vec3 diffuse;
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
}`,iE=`#include <common>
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
}`,sE=`uniform vec3 diffuse;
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
}`,rE=`#define LAMBERT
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
}`,oE=`#define LAMBERT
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
}`,aE=`#define MATCAP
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
}`,lE=`#define MATCAP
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
}`,cE=`#define NORMAL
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
}`,hE=`#define NORMAL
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
}`,uE=`#define PHONG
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
}`,fE=`#define PHONG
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
}`,dE=`#define STANDARD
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
}`,pE=`#define STANDARD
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
}`,mE=`#define TOON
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
}`,gE=`#define TOON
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
}`,xE=`uniform float size;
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
}`,_E=`uniform vec3 diffuse;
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
}`,yE=`#include <common>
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
}`,vE=`uniform vec3 color;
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
}`,ME=`uniform float rotation;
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
}`,bE=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:WM,alphahash_pars_fragment:XM,alphamap_fragment:$M,alphamap_pars_fragment:qM,alphatest_fragment:YM,alphatest_pars_fragment:ZM,aomap_fragment:JM,aomap_pars_fragment:KM,batching_pars_vertex:jM,batching_vertex:QM,begin_vertex:tb,beginnormal_vertex:eb,bsdfs:nb,iridescence_fragment:ib,bumpmap_pars_fragment:sb,clipping_planes_fragment:rb,clipping_planes_pars_fragment:ob,clipping_planes_pars_vertex:ab,clipping_planes_vertex:lb,color_fragment:cb,color_pars_fragment:hb,color_pars_vertex:ub,color_vertex:fb,common:db,defaultnormal_vertex:pb,displacementmap_pars_vertex:mb,displacementmap_vertex:gb,emissivemap_fragment:xb,emissivemap_pars_fragment:_b,colorspace_fragment:yb,colorspace_pars_fragment:vb,envmap_fragment:Mb,envmap_common_pars_fragment:bb,envmap_pars_fragment:Sb,envmap_pars_vertex:Eb,envmap_physical_pars_fragment:Ub,envmap_vertex:wb,fog_vertex:Tb,fog_pars_vertex:Ab,fog_fragment:Rb,fog_pars_fragment:Cb,gradientmap_pars_fragment:Ib,lightmap_pars_fragment:Pb,lights_lambert_fragment:Lb,lights_lambert_pars_fragment:Db,lights_pars_begin:Nb,lights_toon_fragment:Fb,lights_toon_pars_fragment:Ob,lights_phong_fragment:Bb,lights_phong_pars_fragment:kb,lights_physical_fragment:zb,lights_physical_pars_fragment:Hb,lights_fragment_begin:Gb,lights_fragment_maps:Vb,lights_fragment_end:Wb,lightprobes_pars_fragment:Xb,logdepthbuf_fragment:$b,logdepthbuf_pars_fragment:qb,logdepthbuf_pars_vertex:Yb,logdepthbuf_vertex:Zb,map_fragment:Jb,map_pars_fragment:Kb,map_particle_fragment:jb,map_particle_pars_fragment:Qb,metalnessmap_fragment:tS,metalnessmap_pars_fragment:eS,morphinstance_vertex:nS,morphcolor_vertex:iS,morphnormal_vertex:sS,morphtarget_pars_vertex:rS,morphtarget_vertex:oS,normal_fragment_begin:aS,normal_fragment_maps:lS,normal_pars_fragment:cS,normal_pars_vertex:hS,normal_vertex:uS,normalmap_pars_fragment:fS,clearcoat_normal_fragment_begin:dS,clearcoat_normal_fragment_maps:pS,clearcoat_pars_fragment:mS,iridescence_pars_fragment:gS,opaque_fragment:xS,packing:_S,premultiplied_alpha_fragment:yS,project_vertex:vS,dithering_fragment:MS,dithering_pars_fragment:bS,roughnessmap_fragment:SS,roughnessmap_pars_fragment:ES,shadowmap_pars_fragment:wS,shadowmap_pars_vertex:TS,shadowmap_vertex:AS,shadowmask_pars_fragment:RS,skinbase_vertex:CS,skinning_pars_vertex:IS,skinning_vertex:PS,skinnormal_vertex:LS,specularmap_fragment:DS,specularmap_pars_fragment:NS,tonemapping_fragment:US,tonemapping_pars_fragment:FS,transmission_fragment:OS,transmission_pars_fragment:BS,uv_pars_fragment:kS,uv_pars_vertex:zS,uv_vertex:HS,worldpos_vertex:GS,background_vert:VS,background_frag:WS,backgroundCube_vert:XS,backgroundCube_frag:$S,cube_vert:qS,cube_frag:YS,depth_vert:ZS,depth_frag:JS,distance_vert:KS,distance_frag:jS,equirect_vert:QS,equirect_frag:tE,linedashed_vert:eE,linedashed_frag:nE,meshbasic_vert:iE,meshbasic_frag:sE,meshlambert_vert:rE,meshlambert_frag:oE,meshmatcap_vert:aE,meshmatcap_frag:lE,meshnormal_vert:cE,meshnormal_frag:hE,meshphong_vert:uE,meshphong_frag:fE,meshphysical_vert:dE,meshphysical_frag:pE,meshtoon_vert:mE,meshtoon_frag:gE,points_vert:xE,points_frag:_E,shadow_vert:yE,shadow_frag:vE,sprite_vert:ME,sprite_frag:bE},uc=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new El(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:ho(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:$s});r.uniforms.tEquirect.value=e;let o=new ee(s,r),a=e.minFilter;return e.minFilter===lo&&(e.minFilter=xi),new da(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},hf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new da(1,10,null),this._boxMesh=new ee(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===qs||t.mapping===Lr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ax(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ax(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uf(n,t,e){return new uc(n,{minFilter:lo,generateMipmaps:t,type:kn,colorSpace:gl,depthBuffer:e})}function va(n,t,e){return new Yn({name:n,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:On,blending:$s,depthTest:!1,depthWrite:!1})}function Tx(n){return va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ax(n){return va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var SE=256,Rx=256,EE=512,$p=class{constructor(t){this._cubeMapGenerator=new hf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(lc(6/r),16),SE),a=Math.min(2*o,Rx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=uf(o,!1,!1),i.texture.minFilter=xi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wE());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===qs||t.mapping===Lr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(lc(s),Rx),EE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wE(){return va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new bt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new bt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Is={basic:{uniforms:hi([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:hi([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:hi([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)},specular:{value:new bt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:hi([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:hi([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new bt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:hi([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:hi([Xt.points,Xt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:hi([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:hi([Xt.common,Xt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:hi([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:hi([Xt.sprite,Xt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:hi([Xt.common,Xt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:hi([Xt.lights,Xt.fog,{color:{value:new bt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Is.physical={uniforms:hi([Is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new bt(0)},specularColor:{value:new bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var lf={r:0,b:0,g:0},TE=new ke,Yx=new xe;Yx.set(-1,0,0,0,1,0,0,0,1);function AE(n,t,e,i,s,r){let o=new bt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,m=null;function y(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let p=v.mapping;(p===qs||p===Lr||p===tc||p===ec)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=g(w):v=t.get(v)}return v}function g(w){let v=w.background,p=u.get(w);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(w,p));let b=w.backgroundBlurriness;if(p.texture!==v||p.version!==v.pmremVersion||p.blurriness!==b){let D=v.image;if(!(D&&(v.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new $p(n)),p.renderTarget=m.fromTexture(v,b,p.renderTarget),p.texture!==v&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),v.addEventListener("dispose",p.onTextureDispose),p.texture=v),p.version=v.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(w){let v=!1,p=y(w);p===null?S(o,a):p&&p.isColor&&(S(p,1),v=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||v)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,v){let p=y(v);p&&p.isCubeTexture?(c===void 0&&(c=new ee(new Sn(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:ho(Is.backgroundCube.uniforms),vertexShader:Is.backgroundCube.vertexShader,fragmentShader:Is.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(TE.makeRotationFromEuler(v.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Yx),c.material.toneMapped=Ie.getTransfer(p.colorSpace)!==Ge,(h!==p||f!==p.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new ee(new qn(2,2),new Yn({name:"BackgroundMaterial",uniforms:ho(Is.background.uniforms),vertexShader:Is.background.vertexShader,fragmentShader:Is.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Ie.getTransfer(p.colorSpace)!==Ge,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,f=p.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,v){w.getRGB(lf,zp(n)),e.buffers.color.setClear(lf.r,lf.g,lf.b,v,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:M,dispose:_}}function RE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(N,H,z,V,J){let et=!1,R=f(N,V,z,H);r!==R&&(r=R,c(r.object)),et=u(N,V,z,J),et&&m(N,V,z,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(et||o)&&(o=!1,_(N,H,z,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,H,z,V){let J=V.wireframe===!0,et=i[H.id];et===void 0&&(et={},i[H.id]=et);let R=N.isInstancedMesh===!0?N.id:0,P=et[R];P===void 0&&(P={},et[R]=P);let B=P[z.id];B===void 0&&(B={},P[z.id]=B);let G=B[J];return G===void 0&&(G=d(l()),B[J]=G),G}function d(N){let H=[],z=[],V=[];for(let J=0;J<e;J++)H[J]=0,z[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:V,object:N,attributes:{},index:null}}function u(N,H,z,V){let J=r.attributes,et=H.attributes,R=0,P=z.getAttributes();for(let B in P)if(P[B].location>=0){let F=J[B],Y=et[B];if(Y===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),F===void 0||F.attribute!==Y||Y&&F.data!==Y.data)return!0;R++}return r.attributesNum!==R||r.index!==V}function m(N,H,z,V){let J={},et=H.attributes,R=0,P=z.getAttributes();for(let B in P)if(P[B].location>=0){let F=et[B];F===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));let Y={};Y.attribute=F,F&&F.data&&(Y.data=F.data),J[B]=Y,R++}r.attributes=J,r.attributesNum=R,r.index=V}function y(){let N=r.newAttributes;for(let H=0,z=N.length;H<z;H++)N[H]=0}function g(N){x(N,0)}function x(N,H){let z=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;z[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),J[N]!==H&&(n.vertexAttribDivisor(N,H),J[N]=H)}function M(){let N=r.newAttributes,H=r.enabledAttributes;for(let z=0,V=H.length;z<V;z++)H[z]!==N[z]&&(n.disableVertexAttribArray(z),H[z]=0)}function S(N,H,z,V,J,et,R){R===!0?n.vertexAttribIPointer(N,H,z,J,et):n.vertexAttribPointer(N,H,z,V,J,et)}function _(N,H,z,V){y();let J=V.attributes,et=z.getAttributes(),R=H.defaultAttributeValues;for(let P in et){let B=et[P];if(B.location>=0){let G=J[P];if(G===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(G=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(G=N.instanceColor)),G!==void 0){let F=G.normalized,Y=G.itemSize,$=t.get(G);if($===void 0)continue;let q=$.buffer,tt=$.type,st=$.bytesPerElement,Mt=tt===n.INT||tt===n.UNSIGNED_INT||G.gpuType===Su;if(G.isInterleavedBufferAttribute){let ht=G.data,St=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Ht=G.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let Bt=0;Bt<B.locationSize;Bt++)x(B.location+Bt,ht.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Bt=0;Bt<B.locationSize;Bt++)g(B.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let Bt=0;Bt<B.locationSize;Bt++)S(B.location+Bt,Y/B.locationSize,tt,F,St*st,(Ht+Y/B.locationSize*Bt)*st,Mt)}else{if(G.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)x(B.location+ht,G.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ht=0;ht<B.locationSize;ht++)g(B.location+ht);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ht=0;ht<B.locationSize;ht++)S(B.location+ht,Y/B.locationSize,tt,F,Y*st,Y/B.locationSize*ht*st,Mt)}}else if(R!==void 0){let F=R[P];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(B.location,F);break;case 3:n.vertexAttrib3fv(B.location,F);break;case 4:n.vertexAttrib4fv(B.location,F);break;default:n.vertexAttrib1fv(B.location,F)}}}}M()}function w(){D();for(let N in i){let H=i[N];for(let z in H){let V=H[z];for(let J in V){let et=V[J];for(let R in et)h(et[R].object),delete et[R];delete V[J]}}delete i[N]}}function v(N){if(i[N.id]===void 0)return;let H=i[N.id];for(let z in H){let V=H[z];for(let J in V){let et=V[J];for(let R in et)h(et[R].object),delete et[R];delete V[J]}}delete i[N.id]}function p(N){for(let H in i){let z=i[H];for(let V in z){let J=z[V];if(J[N.id]===void 0)continue;let et=J[N.id];for(let R in et)h(et[R].object),delete et[R];delete J[N.id]}}}function b(N){for(let H in i){let z=i[H],V=N.isInstancedMesh===!0?N.id:0,J=z[V];if(J!==void 0){for(let et in J){let R=J[et];for(let P in R)h(R[P].object),delete R[P];delete J[et]}delete z[V],Object.keys(z).length===0&&delete i[H]}}}function D(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:M}}function CE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function IE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==ls&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let b=p===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Pi&&p!==vi&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),v=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:y,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:v}}function PE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new rs,a=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let M=r?0:i,S=M*4,_=x.clippingState||null;l.value=_,_=h(m,d,S,u);for(let w=0;w!==S;++w)_[w]=e[w];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,m){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,m!==!0||g===null){let x=u+y*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,_=u;S!==y;++S,_+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(g,_),g[_+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Cx=256,LE=3,DE=20,Zx=256,Jx=16,NE=3,UE=new X,FE=new bt,ya=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new hf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=UE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(FE));let g=new da(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Cx,lc(t))}_fromTexture(t,e){t.mapping===qs||t.mapping===Lr?this._setSize(t.image.length===0?Cx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=uf(t,!1,!1),i=Math.log2(t)-LE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=OE(),this._integrationMaterial=BE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-NE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Zx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function OE(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zx}u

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
	`)}function BE(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jx}},`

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
	`)}function kE(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${DE}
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
	`)}function zE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===tc||u===ec)if(t.has(d)){let m=t.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let y=new uc(m.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),a(y.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===tc||u===ec,y=u===qs||u===Lr;if(m||y){let g=e.get(d),x=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new ya(n)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let M=d.image;return m&&M&&M.height>0||y&&M&&l(M)?(i===null&&(i=new ya(n)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,u){return u===tc?d.mapping=qs:u===ec&&(d.mapping=Lr),d}function l(d){let u=0,m=6;for(let y=0;y<m;y++)d[y]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function HE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ji("WebGLRenderer: "+i+" extension not supported."),s}}}function GE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let y=r.get(m);y&&(t.remove(y),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(m){let y=m.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function f(m){let y=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let M=y!==null?y.count:g.count-1,S=g.count>=65535?oa:ra,_=new S(Math.ceil(M/3)*6,1),w=_.array;if(y!==null){let p=y.array;x=y.version;for(let b=0,D=0;b<M;b+=3){let C=p[b+0],N=p[b+1],H=p[b+2];w[D++]=C,w[D++]=N,w[D++]=N,w[D++]=H,w[D++]=H,w[D++]=C}}else{x=g.version;for(let p=0,b=0;p<M;p+=3){let D=p+0,C=p+1,N=p+2;w[b++]=D,w[b++]=C,w[b++]=C,w[b++]=N,w[b++]=N,w[b++]=D}}_.version=x;let v=r.get(m);v&&t.remove(v),r.set(m,_)}function d(m){let y=r.get(m);if(y){let g=m.index;g!==null&&y.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let y=s[m].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function VE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let y=0;for(let g=0;g<u;g++)y+=d[g];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function WE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function XE(n,t,e){let i=new WeakMap,s=new nn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let D=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",D)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;u===!0&&(S=1),m===!0&&(S=2),y===!0&&(S=3);let _=a.attributes.position.count*S,w=1;_>t.maxTextureSize&&(w=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let v=new Float32Array(_*w*4*f),p=new vl(v,_,w,f);p.type=vi,p.needsUpdate=!0;let b=S*4;for(let C=0;C<f;C++){let N=g[C],H=x[C],z=M[C],V=_*w*4*C;for(let J=0;J<N.count;J++){let et=J*b;u===!0&&(s.fromBufferAttribute(N,J),v[V+et+0]=s.x,v[V+et+1]=s.y,v[V+et+2]=s.z,v[V+et+3]=0),m===!0&&(s.fromBufferAttribute(H,J),v[V+et+4]=s.x,v[V+et+5]=s.y,v[V+et+6]=s.z,v[V+et+7]=0),y===!0&&(s.fromBufferAttribute(z,J),v[V+et+8]=s.x,v[V+et+9]=s.y,v[V+et+10]=s.z,v[V+et+11]=z.itemSize===4?s.w:1)}}d={count:f,texture:p,size:new vt(_,w)},i.set(a,d),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $E(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var qE={[Yl]:"LINEAR_TONE_MAPPING",[Zl]:"REINHARD_TONE_MAPPING",[Jl]:"CINEON_TONE_MAPPING",[ao]:"ACES_FILMIC_TONE_MAPPING",[jl]:"AGX_TONE_MAPPING",[Ql]:"NEUTRAL_TONE_MAPPING",[Kl]:"CUSTOM_TONE_MAPPING"};function YE(n,t,e,i,s,r){let o=new bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ve;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ee(h,f),u=new so(-1,1,1,-1,0,1),m=null,y=null,g=!1,x,M=null,S=[],_=!1,w=performance.now();this.setSize=function(v,p){o.setSize(v,p),a!==null&&a.setSize(v,p),l!==null&&l.setSize(v,p);for(let b=0;b<S.length;b++){let D=S[b];D.setSize&&D.setSize(v,p)}},this.setEffects=function(v){S=v,_=S.length>0&&S[0].isRenderPass===!0;let p=o.width,b=o.height;S.length>0&&a===null&&(a=new bn(p,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(p,b,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&S.some(C=>C.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Ws(p,b),r===!0&&(c.format=Rs,c.type=co)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let C=0;C<S.length;C++){let N=S[C];N.setSize&&N.setSize(p,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(v,p){if(g||v.toneMapping===As&&S.length===0)return!1;if(M=p,p!==null){let b=p.width,D=p.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return _===!1&&v.setRenderTarget(o),x=v.toneMapping,v.toneMapping=As,!0},this.hasRenderPass=function(){return _},this.end=function(v){v.toneMapping=x,g=!0;let p=performance.now(),b=(p-w)/1e3;w=p;let D=o,C=a;for(let N=0;N<S.length;N++){let H=S[N];H.enabled!==!1&&(H.render(v,C,D,b),H.needsSwap!==!1&&(D=C,C=C===a?l:a))}if(m!==v.outputColorSpace||y!==v.toneMapping){m=v.outputColorSpace,y=v.toneMapping,f.defines={},Ie.getTransfer(m)===Ge&&(f.defines.SRGB_TRANSFER="");let N=qE[y];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=D.texture,v.setRenderTarget(M),v.render(d,u),M=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var Kx=new _i,jx=new Ws(1,1),Qx=new wl(1),t_=new vl,e_=new Qh,n_=new El,Ix=[],Px=[],Lx=new Float32Array(16),Dx=new Float32Array(9),Nx=new Float32Array(4);function Ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ix[s];if(r===void 0&&(r=new Float32Array(s),Ix[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function df(n,t){let e=Px[t];e===void 0&&(e=new Int32Array(t),Px[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function ZE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function JE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2fv(this.addr,t),Hn(e,t)}}function KE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zn(e,t))return;n.uniform3fv(this.addr,t),Hn(e,t)}}function jE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4fv(this.addr,t),Hn(e,t)}}function QE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Nx.set(i),n.uniformMatrix2fv(this.addr,!1,Nx),Hn(e,i)}}function tw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Dx.set(i),n.uniformMatrix3fv(this.addr,!1,Dx),Hn(e,i)}}function ew(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Lx.set(i),n.uniformMatrix4fv(this.addr,!1,Lx),Hn(e,i)}}function nw(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function iw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2iv(this.addr,t),Hn(e,t)}}function sw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3iv(this.addr,t),Hn(e,t)}}function rw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4iv(this.addr,t),Hn(e,t)}}function ow(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function aw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2uiv(this.addr,t),Hn(e,t)}}function lw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3uiv(this.addr,t),Hn(e,t)}}function cw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4uiv(this.addr,t),Hn(e,t)}}function pf(n){return n.version===0&&(n.compareFunction=Dp,n.needsUpdate=!0),n}function hw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=pf(jx):r=Kx,e.setTexture2D(t||r,s)}function uw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||e_,s)}function fw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=pf(Qx):r=n_,e.setTextureCube(t||r,s)}function dw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||t_,s)}function pw(n){switch(n){case 5126:return ZE;case 35664:return JE;case 35665:return KE;case 35666:return jE;case 35674:return QE;case 35675:return tw;case 35676:return ew;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return sw;case 35669:case 35673:return rw;case 5125:return ow;case 36294:return aw;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return dw}}function mw(n,t){n.uniform1fv(this.addr,t)}function gw(n,t){let e=Ma(t,this.size,2);n.uniform2fv(this.addr,e)}function xw(n,t){let e=Ma(t,this.size,3);n.uniform3fv(this.addr,e)}function _w(n,t){let e=Ma(t,this.size,4);n.uniform4fv(this.addr,e)}function yw(n,t){let e=Ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function vw(n,t){let e=Ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mw(n,t){let e=Ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function bw(n,t){n.uniform1iv(this.addr,t)}function Sw(n,t){n.uniform2iv(this.addr,t)}function Ew(n,t){n.uniform3iv(this.addr,t)}function ww(n,t){n.uniform4iv(this.addr,t)}function Tw(n,t){n.uniform1uiv(this.addr,t)}function Aw(n,t){n.uniform2uiv(this.addr,t)}function Rw(n,t){n.uniform3uiv(this.addr,t)}function Cw(n,t){n.uniform4uiv(this.addr,t)}function Iw(n,t,e){let i=this.cache,s=t.length,r=df(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=pf(jx):o=Kx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Pw(n,t,e){let i=this.cache,s=t.length,r=df(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||e_,r[o])}function Lw(n,t,e){let i=this.cache,s=t.length,r=df(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=pf(Qx):o=n_;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Dw(n,t,e){let i=this.cache,s=t.length,r=df(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||t_,r[o])}function Nw(n){switch(n){case 5126:return mw;case 35664:return gw;case 35665:return xw;case 35666:return _w;case 35674:return yw;case 35675:return vw;case 35676:return Mw;case 5124:case 35670:return bw;case 35667:case 35671:return Sw;case 35668:case 35672:return Ew;case 35669:case 35673:return ww;case 5125:return Tw;case 36294:return Aw;case 36295:return Rw;case 36296:return Cw;case 35678:case 36198:case 36298:case 36306:case 35682:return Iw;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return Lw;case 36289:case 36303:case 36311:case 36292:return Dw}}var qp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=pw(e.type)}},Yp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nw(e.type)}},Zp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Wp=/(\w+)(\])?(\[|\.)?/g;function Ux(n,t){n.seq.push(t),n.map[t.id]=t}function Uw(n,t,e){let i=n.name,s=i.length;for(Wp.lastIndex=0;;){let r=Wp.exec(i),o=Wp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ux(e,c===void 0?new qp(a,n,t):new Yp(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new Zp(a),Ux(e,f)),e=f}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Uw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Fx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fw=37297,Ow=0;function Bw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Ox=new xe;function kw(n){Ie._getMatrix(Ox,Ie.workingColorSpace,n);let t=`mat3( ${Ox.elements.map(e=>e.toFixed(4))} )`;switch(Ie.getTransfer(n)){case xl:return[t,"LinearTransferOETF"];case Ge:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bx(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Bw(n.getShaderSource(t),a)}else return r}function zw(n,t){let e=kw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hw={[Yl]:"Linear",[Zl]:"Reinhard",[Jl]:"Cineon",[ao]:"ACESFilmic",[jl]:"AgX",[Ql]:"Neutral",[Kl]:"Custom"};function Gw(n,t){let e=Hw[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cf=new X;function Vw(){Ie.getLuminanceCoefficients(cf);let n=cf.x.toFixed(4),t=cf.y.toFixed(4),e=cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ww(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function Xw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $w(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function hc(n){return n!==""}function kx(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function zx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jp(n){return n.replace(qw,Yw)}function Yw(n,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jp(e)}var Zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hx(n){return n.replace(Zw,Jw)}function Jw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gx(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Kw={[ro]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function jw(n){return Kw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Qw={[Lr]:"ENVMAP_MODE_REFRACTION"};function tT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Qw[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eT={[ql]:"ENVMAP_BLENDING_MULTIPLY",[ix]:"ENVMAP_BLENDING_MIX",[sx]:"ENVMAP_BLENDING_ADD"};function nT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":eT[n.combine]||"ENVMAP_BLENDING_NONE"}function iT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=jw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=tT(e),f=nT(e),d=Ww(e),u=Xw(r),m=s.createProgram(),y,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(hc).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(hc).join(`
`),g.length>0&&(g+=`
`)):(y=[Gx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),g=[Gx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==As?"#define TONE_MAPPING":"",e.toneMapping!==As?we.tonemapping_pars_fragment:"",e.toneMapping!==As?Gw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,zw("linearToOutputTexel",e.outputColorSpace),Vw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hc).join(`
`)),o=Jp(o),o=kx(o,e),o=zx(o,e),a=Jp(a),a=kx(a,e),a=zx(a,e),o=Hx(o),a=Hx(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===Up?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Up?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let M=x+y+o,S=x+g+a,_=Fx(s,s.VERTEX_SHADER,M),w=Fx(s,s.FRAGMENT_SHADER,S);s.attachShader(m,_),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function v(C){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",H=s.getShaderInfoLog(_)||"",z=s.getShaderInfoLog(w)||"",V=N.trim(),J=H.trim(),et=z.trim(),R=!0,P=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(R=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,_,w);else{let B=Bx(s,_,"vertex"),G=Bx(s,w,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+B+`
`+G)}else V!==""?ce("WebGLProgram: Program Info Log:",V):(J===""||et==="")&&(P=!1);P&&(C.diagnostics={runnable:R,programLog:V,vertexShader:{log:J,prefix:y},fragmentShader:{log:et,prefix:g}})}s.deleteShader(_),s.deleteShader(w),p=new _a(s,m),b=$w(s,m)}let p;this.getUniforms=function(){return p===void 0&&v(this),p};let b;this.getAttributes=function(){return b===void 0&&v(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,Fw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ow++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=_,this.fragmentShader=w,this}var sT=0,Kp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new jp(t),e.set(t,i)),i}},jp=class{constructor(t){this.id=sT++,this.code=t,this.usedTimes=0}};function rT(n){return n===Dr||n===oc||n===ac}function oT(n,t,e,i,s,r){let o=new Ml,a=new Kp,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,D,C,N,H){let z=C.fog,V=N.geometry,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?C.environment:null,et=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,R=t.get(p.envMap||J,et),P=d[p.type],B=i.precision;p.precision!==null&&(B=i.getMaxPrecision(p.precision),B!==p.precision&&ce("WebGLProgram.getParameters:",p.precision,"not supported, using",B,"instead."));let G=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,F=G!==void 0?G.length:0,Y=0;V.morphAttributes.position!==void 0&&(Y=1),V.morphAttributes.normal!==void 0&&(Y=2),V.morphAttributes.color!==void 0&&(Y=3);let $,q,tt,st;if(P){let Ut=Is[P];$=Ut.vertexShader,q=Ut.fragmentShader}else{$=p.vertexShader,q=p.fragmentShader;let Ut=a.getVertexShaderStage(p),pe=a.getFragmentShaderStage(p);a.update(p,Ut,pe),tt=Ut.id,st=pe.id}let Mt=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Ht=N.isBatchedMesh===!0,Bt=!!p.map,Kt=!!p.matcap,re=!!R,ut=re&&R.isPMREMTexture===!0,Rt=!!p.aoMap,Ct=!!p.lightMap,Gt=!!p.bumpMap&&p.wireframe===!1,Dt=!!p.normalMap,ae=!!p.displacementMap,$t=!!p.emissiveMap,jt=!!p.metalnessMap,Me=!!p.roughnessMap,Re=p.anisotropy>0,L=p.clearcoat>0,_t=p.diffuseRoughness>0,at=p.dispersion>0,wt=p.retroreflectivity>0,lt=p.iridescence>0,kt=p.sheen>0,gt=p.transmission>0,Nt=Re&&!!p.anisotropyMap,U=L&&!!p.clearcoatMap,A=L&&!!p.clearcoatNormalMap,Q=L&&!!p.clearcoatRoughnessMap,yt=_t&&!!p.diffuseRoughnessMap,ft=lt&&!!p.iridescenceMap,At=lt&&!!p.iridescenceThicknessMap,It=kt&&!!p.sheenColorMap,dt=kt&&!!p.sheenRoughnessMap,mt=!!p.specularMap,Pt=!!p.specularColorMap,Yt=!!p.specularIntensityMap,T=gt&&!!p.transmissionMap,O=gt&&!!p.thicknessMap,W=!!p.gradientMap,Z=!!p.alphaMap,nt=p.alphaTest>0,rt=!!p.alphaHash,Et=!!p.extensions,xt=As;p.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(xt=n.toneMapping);let zt=ut?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Vt={shaderID:P,shaderType:p.type,shaderName:p.name,vertexShader:$,fragmentShader:q,defines:p.defines,customVertexShaderID:tt,customFragmentShaderID:st,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:B,batching:Ht,batchingColor:Ht&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:Mt===null?n.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Ie.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:Bt,matcap:Kt,envMap:re,envMapMode:re&&R.mapping,envMapPMREM:ut,envMapMaxLod:ut?zt.length-1:null,envMapSize:ut?zt[0].width:null,aoMap:Rt,lightMap:Ct,bumpMap:Gt,normalMap:Dt,displacementMap:ae,emissiveMap:$t,normalMapObjectSpace:Dt&&p.normalMapType===ax,normalMapTangentSpace:Dt&&p.normalMapType===ga,packedNormalMap:Dt&&p.normalMapType===ga&&rT(p.normalMap.format),metalnessMap:jt,roughnessMap:Me,anisotropy:Re,anisotropyMap:Nt,clearcoat:L,clearcoatMap:U,clearcoatNormalMap:A,clearcoatRoughnessMap:Q,diffuseRoughness:_t,diffuseRoughnessMap:yt,dispersion:at,retroreflection:wt,iridescence:lt,iridescenceMap:ft,iridescenceThicknessMap:At,sheen:kt,sheenColorMap:It,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Pt,specularIntensityMap:Yt,transmission:gt,transmissionMap:T,thicknessMap:O,gradientMap:W,opaque:p.transparent===!1&&p.blending===Pr&&p.alphaToCoverage===!1,alphaMap:Z,alphaTest:nt,alphaHash:rt,combine:p.combine,mapUv:Bt&&u(p.map.channel),aoMapUv:Rt&&u(p.aoMap.channel),lightMapUv:Ct&&u(p.lightMap.channel),bumpMapUv:Gt&&u(p.bumpMap.channel),normalMapUv:Dt&&u(p.normalMap.channel),displacementMapUv:ae&&u(p.displacementMap.channel),emissiveMapUv:$t&&u(p.emissiveMap.channel),metalnessMapUv:jt&&u(p.metalnessMap.channel),roughnessMapUv:Me&&u(p.roughnessMap.channel),anisotropyMapUv:Nt&&u(p.anisotropyMap.channel),clearcoatMapUv:U&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:At&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:It&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(p.sheenRoughnessMap.channel),specularMapUv:mt&&u(p.specularMap.channel),specularColorMapUv:Pt&&u(p.specularColorMap.channel),specularIntensityMapUv:Yt&&u(p.specularIntensityMap.channel),transmissionMapUv:T&&u(p.transmissionMap.channel),thicknessMapUv:O&&u(p.thicknessMap.channel),alphaMapUv:Z&&u(p.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Dt||Re),vertexNormals:!!V.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(Bt||Z),fog:!!z,useFog:p.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||V.attributes.normal===void 0&&Dt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:H.filter(Ut=>Ut.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:Bt&&p.map.isVideoTexture===!0&&Ie.getTransfer(p.map.colorSpace)===Ge,decodeVideoTextureEmissive:$t&&p.emissiveMap.isVideoTexture===!0&&Ie.getTransfer(p.emissiveMap.colorSpace)===Ge,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ve,flipSided:p.side===On,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Et&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&p.extensions.multiDraw===!0||Ht)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Vt.vertexUv1s=l.has(1),Vt.vertexUv2s=l.has(2),Vt.vertexUv3s=l.has(3),l.clear(),Vt}function y(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function M(p){let b=d[p.type],D;if(b){let C=Is[b];D=Js.clone(C.uniforms)}else D=p.uniforms;return D}function S(p,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new iT(n,b,p,s),c.push(D),h.set(b,D)),D}function _(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function w(p){a.remove(p)}function v(){a.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:M,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:v}}function aT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function lT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,y,g,x){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:y,renderOrder:d.renderOrder,z:g,group:x},n[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=m,M.materialVariant=o(d),M.groupOrder=y,M.renderOrder=d.renderOrder,M.z=g,M.group=x),t++,M}function l(d,u,m,y,g,x,M){M.reversedDepth===!0&&(g=-g);let S=a(d,u,m,y,g,x);m.transmission>0?i.push(S):m.transparent===!0?s.push(S):e.push(S)}function c(d,u,m,y,g,x){let M=a(d,u,m,y,g,x);m.transmission>0?i.unshift(M):m.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||lT),i.length>1&&i.sort(u||Vx),s.length>1&&s.sort(u||Vx)}function f(){for(let d=t,u=n.length;d<u;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function cT(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Wx,n.set(i,[o])):s>=r.length?(o=new Wx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function hT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new bt};break;case"SpotLight":e={position:new X,direction:new X,color:new bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new bt,groundColor:new bt};break;case"RectAreaLight":e={color:new bt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function uT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fT=0;function dT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function pT(n){let t=new hT,e=uT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new ke,o=new ke;function a(c){let h=0,f=0,d=0,u=0,m=0,y=0,g=0,x=0,M=0,S=0,_=0,w=0,v=0,p=0,b=0,D=0;c.sort(dT);for(let N=0,H=c.length;N<H;N++){let z=c[N],V=z.color,J=z.intensity,et=z.distance,R=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===Dr?R=z.shadow.map.texture:R=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)h+=V.r*J,f+=V.g*J,d+=V.b*J;else if(z.isSunLight){let P=t.get(z);if(P.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let B=z.shadow,G=e.get(z);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[m]=G,i.sunShadowMap[m]=R;let F=B.getViewportCount();for(let Y=0;Y<F;Y++)i.sunShadowMatrix[y+Y]=B.getMatrix(Y),i.sunShadowCascade[y+Y]=B._cascadeData[Y];y+=F,m++}i.sun[u]=P,u++}else if(z.isDirectionalLight){let P=t.get(z);if(P.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let B=z.shadow,G=e.get(z);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,i.directionalShadow[g]=G,i.directionalShadowMap[g]=R,i.directionalShadowMatrix[g]=z.shadow.matrix,w++}i.directional[g]=P,g++}else if(z.isSpotLight){let P=t.get(z);P.position.setFromMatrixPosition(z.matrixWorld),P.color.copy(V).multiplyScalar(J),P.distance=et,P.coneCos=Math.cos(z.angle),P.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),P.decay=z.decay,i.spot[M]=P;let B=z.shadow;if(z.map&&(i.spotLightMap[b]=z.map,b++,B.updateMatrices(z),z.castShadow&&D++),i.spotLightMatrix[M]=B.matrix,z.castShadow){let G=e.get(z);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,i.spotShadow[M]=G,i.spotShadowMap[M]=R,p++}M++}else if(z.isRectAreaLight){let P=t.get(z);P.color.copy(V).multiplyScalar(J),P.halfWidth.set(z.width*.5,0,0),P.halfHeight.set(0,z.height*.5,0),i.rectArea[S]=P,S++}else if(z.isPointLight){let P=t.get(z);if(P.color.copy(z.color).multiplyScalar(z.intensity),P.distance=z.distance,P.decay=z.decay,z.castShadow){let B=z.shadow,G=e.get(z);G.shadowIntensity=B.intensity,G.shadowBias=B.bias,G.shadowNormalBias=B.normalBias,G.shadowRadius=B.radius,G.shadowMapSize=B.mapSize,G.shadowCameraNear=B.camera.near,G.shadowCameraFar=B.camera.far,i.pointShadow[x]=G,i.pointShadowMap[x]=R,i.pointShadowMatrix[x]=z.shadow.matrix,v++}i.point[x]=P,x++}else if(z.isHemisphereLight){let P=t.get(z);P.skyColor.copy(z.color).multiplyScalar(J),P.groundColor.copy(z.groundColor).multiplyScalar(J),i.hemi[_]=P,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let C=i.hash;(C.sunLength!==u||C.directionalLength!==g||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==S||C.hemiLength!==_||C.numSunShadows!==m||C.numDirectionalShadows!==w||C.numPointShadows!==v||C.numSpotShadows!==p||C.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=M,i.rectArea.length=S,i.point.length=x,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=v,i.pointShadowMap.length=v,i.pointShadowMatrix.length=v,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,C.sunLength=u,C.directionalLength=g,C.pointLength=x,C.spotLength=M,C.rectAreaLength=S,C.hemiLength=_,C.numSunShadows=m,C.numDirectionalShadows=w,C.numPointShadows=v,C.numSpotShadows=p,C.numSpotMaps=b,i.version=fT++)}function l(c,h){let f=0,d=0,u=0,m=0,y=0,g=0,x=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let _=c[M];if(_.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),f++}else if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(_.isSpotLight){let w=i.spot[m];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),m++}else if(_.isRectAreaLight){let w=i.rectArea[y];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let w=i.hemi[g];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Xx(n){let t=new pT(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function mT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Xx(n),t.set(s,[a])):r>=o.length?(a=new Xx(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var gT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xT=`uniform sampler2D shadow_pass;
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
}`,_T=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],yT=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],$x=new ke,cc=new X,Xp=new X;function vT(n,t,e){let i=new br,s=new vt,r=new vt,o=new nn,a=new cu,l=new hu,c={},h=e.maxTextureSize,f={[Ir]:On,[On]:Ir,[Ve]:Ve},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:gT,fragmentShader:xT}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ve;m.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new ee(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ro;let x=this.type;this.render=function(v,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||v.length===0)return;this.type===Bg&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ro);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),H=n.state;H.setBlending($s),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let z=x!==this.type;z&&p.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=v.length;V<J;V++){let et=v[V],R=et.shadow;if(R===void 0){ce("WebGLShadowMap:",et,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;s.copy(R.mapSize);let P=R.getFrameExtents();s.multiply(P),r.copy(R.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/P.x),s.x=r.x*P.x,R.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/P.y),s.y=r.y*P.y,R.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||z===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===pa){if(et.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new bn(s.x,s.y,{format:Dr,type:kn,minFilter:xi,magFilter:xi,generateMipmaps:!1}),R.map.texture.name=et.name+".shadowMap",R.map.depthTexture=new Ws(s.x,s.y,vi),R.map.depthTexture.name=et.name+".shadowMapDepth",R.map.depthTexture.format=Ss,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=mn,R.map.depthTexture.magFilter=mn}else et.isPointLight?(R.map=new uc(s.x),R.map.depthTexture=new wl(s.x,as)):(R.map=new bn(s.x,s.y),R.map.depthTexture=new Ws(s.x,s.y,as)),R.map.depthTexture.name=et.name+".shadowMap",R.map.depthTexture.format=Ss,this.type===ro?(R.map.depthTexture.compareFunction=B?Lp:Pp,R.map.depthTexture.minFilter=xi,R.map.depthTexture.magFilter=xi):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=mn,R.map.depthTexture.magFilter=mn);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==s.x||R.map.height!==s.y)&&R.map.setSize(s.x,s.y);let G=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();et.isPointLight!==!0&&R.updateMatrices(et,b);let F=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:b.layers;for(let Y=0;Y<G;Y++){let $=R.getCamera(Y);if(et.isPointLight){let q=R.camera,tt=R.matrix,st=et.distance||q.far;st!==q.far&&(q.far=st,q.updateProjectionMatrix()),cc.setFromMatrixPosition(et.matrixWorld),q.position.copy(cc),Xp.copy(q.position),Xp.add(_T[Y]),q.up.copy(yT[Y]),q.lookAt(Xp),q.updateMatrixWorld(),tt.makeTranslation(-cc.x,-cc.y,-cc.z),$x.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),R._frustum.setFromProjectionMatrix($x,q.coordinateSystem,q.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)n.setRenderTarget(R.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(R.map),n.clear());let q=R.getViewport(Y);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),H.viewport(o)}i=R.getFrustum(Y),_(p,b,$,et,F,this.type)}R.isPointLightShadow!==!0&&this.type===pa&&M(R,b),R.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,C,N)};function M(v,p){let b=t.update(y);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new bn(s.x,s.y,{format:Dr,type:kn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(p,null,b,d,y,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(p,null,b,u,y,null)}function S(v,p,b,D){let C=null,N=b.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let H=C.uuid,z=p.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let J=V[z];J===void 0&&(J=C.clone(),V[z]=J,p.addEventListener("dispose",w)),C=J}if(C.visible=p.visible,C.wireframe=p.wireframe,D===pa?C.side=p.shadowSide!==null?p.shadowSide:p.side:C.side=p.shadowSide!==null?p.shadowSide:f[p.side],C.alphaMap=p.alphaMap,C.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,C.map=p.map,C.clipShadows=p.clipShadows,C.clippingPlanes=p.clippingPlanes,C.clipIntersection=p.clipIntersection,C.displacementMap=p.displacementMap,C.displacementScale=p.displacementScale,C.displacementBias=p.displacementBias,C.wireframeLinewidth=p.wireframeLinewidth,C.linewidth=p.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let H=n.properties.get(C);H.light=b}return C}function _(v,p,b,D,C,N){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===pa)&&(!v.frustumCulled||v.intersectsFrustum(i))){v.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,v.matrixWorld);let V=t.update(v),J=v.material;if(Array.isArray(J)){let et=V.groups;for(let R=0,P=et.length;R<P;R++){let B=et[R],G=J[B.materialIndex];if(G&&G.visible){let F=S(v,G,D,N);v.onBeforeShadow(n,v,p,b,V,F,B),n.renderBufferDirect(b,null,V,F,v,B),v.onAfterShadow(n,v,p,b,V,F,B)}}}else if(J.visible){let et=S(v,J,D,N);v.onBeforeShadow(n,v,p,b,V,et,null),n.renderBufferDirect(b,null,V,et,v,null),v.onAfterShadow(n,v,p,b,V,et,null)}}let z=v.children;for(let V=0,J=z.length;V<J;V++)_(z[V],p,b,D,C,N)}function w(v){v.target.removeEventListener("dispose",w);for(let b in c){let D=c[b],C=v.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function MT(n,t){function e(){let T=!1,O=new nn,W=null,Z=new nn(0,0,0,0);return{setMask:function(nt){W!==nt&&!T&&(n.colorMask(nt,nt,nt,nt),W=nt)},setLocked:function(nt){T=nt},setClear:function(nt,rt,Et,xt,zt){zt===!0&&(nt*=xt,rt*=xt,Et*=xt),O.set(nt,rt,Et,xt),Z.equals(O)===!1&&(n.clearColor(nt,rt,Et,xt),Z.copy(O))},reset:function(){T=!1,W=null,Z.set(-1,0,0,0)}}}function i(){let T=!1,O=!1,W=null,Z=null,nt=null;return{setReversed:function(rt){if(O!==rt){let Et=t.get("EXT_clip_control");rt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),O=rt;let xt=nt;nt=null,this.setClear(xt)}},getReversed:function(){return O},setTest:function(rt){rt?ht(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(rt){W!==rt&&!T&&(n.depthMask(rt),W=rt)},setFunc:function(rt){if(O&&(rt=xx[rt]),Z!==rt){switch(rt){case Gh:n.depthFunc(n.NEVER);break;case Vh:n.depthFunc(n.ALWAYS);break;case Wh:n.depthFunc(n.LESS);break;case Qo:n.depthFunc(n.LEQUAL);break;case Xh:n.depthFunc(n.EQUAL);break;case $h:n.depthFunc(n.GEQUAL);break;case qh:n.depthFunc(n.GREATER);break;case Yh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=rt}},setLocked:function(rt){T=rt},setClear:function(rt){nt!==rt&&(nt=rt,O&&(rt=1-rt),n.clearDepth(rt))},reset:function(){T=!1,W=null,Z=null,nt=null,O=!1}}}function s(){let T=!1,O=null,W=null,Z=null,nt=null,rt=null,Et=null,xt=null,zt=null;return{setTest:function(Vt){T||(Vt?ht(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Vt){O!==Vt&&!T&&(n.stencilMask(Vt),O=Vt)},setFunc:function(Vt,Ut,pe){(W!==Vt||Z!==Ut||nt!==pe)&&(n.stencilFunc(Vt,Ut,pe),W=Vt,Z=Ut,nt=pe)},setOp:function(Vt,Ut,pe){(rt!==Vt||Et!==Ut||xt!==pe)&&(n.stencilOp(Vt,Ut,pe),rt=Vt,Et=Ut,xt=pe)},setLocked:function(Vt){T=Vt},setClear:function(Vt){zt!==Vt&&(n.clearStencil(Vt),zt=Vt)},reset:function(){T=!1,O=null,W=null,Z=null,nt=null,rt=null,Et=null,xt=null,zt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],y=null,g=!1,x=null,M=null,S=null,_=null,w=null,v=null,p=null,b=new bt(0,0,0),D=0,C=!1,N=null,H=null,z=null,V=null,J=null,et=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,P=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(P=parseFloat(/^WebGL (\d)/.exec(B)[1]),R=P>=1):B.indexOf("OpenGL ES")!==-1&&(P=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),R=P>=2);let G=null,F={},Y=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),q=new nn().fromArray(Y),tt=new nn().fromArray($);function st(T,O,W,Z){let nt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(T,rt),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Et=0;Et<W;Et++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(O,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(O+Et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return rt}let Mt={};Mt[n.TEXTURE_2D]=st(n.TEXTURE_2D,n.TEXTURE_2D,1),Mt[n.TEXTURE_CUBE_MAP]=st(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[n.TEXTURE_2D_ARRAY]=st(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Mt[n.TEXTURE_3D]=st(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(Qo),Dt(!1),ae(_p),ht(n.CULL_FACE),Ct($s);function ht(T){h[T]!==!0&&(n.enable(T),h[T]=!0)}function St(T){h[T]!==!1&&(n.disable(T),h[T]=!1)}function Ht(T,O){return T===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===O&&d[n.READ_FRAMEBUFFER]===O?!1:(n.bindFramebuffer(n.FRAMEBUFFER,O),d[n.DRAW_FRAMEBUFFER]=O,d[n.READ_FRAMEBUFFER]=O,!0):d[T]===O?!1:(n.bindFramebuffer(T,O),d[T]=O,!0)}function Bt(T){return T===n.FRAMEBUFFER&&(T=n.DRAW_FRAMEBUFFER),d[T]||null}function Kt(T,O){let W=m,Z=!1;if(T){W=u.get(O),W===void 0&&(W=[],u.set(O,W));let nt=T.textures;if(W.length!==nt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,Et=nt.length;rt<Et;rt++)W[rt]=n.COLOR_ATTACHMENT0+rt;W.length=nt.length,Z=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Z=!0);Z&&n.drawBuffers(W)}function re(T){return y!==T?(n.useProgram(T),y=T,!0):!1}let ut={[oo]:n.FUNC_ADD,[zg]:n.FUNC_SUBTRACT,[Hg]:n.FUNC_REVERSE_SUBTRACT};ut[Gg]=n.MIN,ut[Vg]=n.MAX;let Rt={[Wg]:n.ZERO,[Xg]:n.ONE,[$g]:n.SRC_COLOR,[Mp]:n.SRC_ALPHA,[jg]:n.SRC_ALPHA_SATURATE,[Jg]:n.DST_COLOR,[Yg]:n.DST_ALPHA,[qg]:n.ONE_MINUS_SRC_COLOR,[bp]:n.ONE_MINUS_SRC_ALPHA,[Kg]:n.ONE_MINUS_DST_COLOR,[Zg]:n.ONE_MINUS_DST_ALPHA,[Qg]:n.CONSTANT_COLOR,[tx]:n.ONE_MINUS_CONSTANT_COLOR,[ex]:n.CONSTANT_ALPHA,[nx]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(T,O,W,Z,nt,rt,Et,xt,zt,Vt){if(T===$s){g===!0&&(St(n.BLEND),g=!1);return}if(g===!1&&(ht(n.BLEND),g=!0),T!==kg){if(T!==x||Vt!==C){if((M!==oo||w!==oo)&&(n.blendEquation(n.FUNC_ADD),M=oo,w=oo),Vt)switch(T){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case yp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case vp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",T);break}else switch(T){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yp:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case vp:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",T);break}S=null,_=null,v=null,p=null,b.set(0,0,0),D=0,x=T,C=Vt}return}nt=nt||O,rt=rt||W,Et=Et||Z,(O!==M||nt!==w)&&(n.blendEquationSeparate(ut[O],ut[nt]),M=O,w=nt),(W!==S||Z!==_||rt!==v||Et!==p)&&(n.blendFuncSeparate(Rt[W],Rt[Z],Rt[rt],Rt[Et]),S=W,_=Z,v=rt,p=Et),(xt.equals(b)===!1||zt!==D)&&(n.blendColor(xt.r,xt.g,xt.b,zt),b.copy(xt),D=zt),x=T,C=!1}function Gt(T,O){T.side===Ve?St(n.CULL_FACE):ht(n.CULL_FACE);let W=T.side===On;O&&(W=!W),Dt(W),T.blending===Pr&&T.transparent===!1?Ct($s):Ct(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let Z=T.stencilWrite;a.setTest(Z),Z&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),jt(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(T){N!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),N=T)}function ae(T){T!==Fg?(ht(n.CULL_FACE),T!==H&&(T===_p?n.cullFace(n.BACK):T===Og?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),H=T}function $t(T){T!==z&&(R&&n.lineWidth(T),z=T)}function jt(T,O,W){T?(ht(n.POLYGON_OFFSET_FILL),(V!==O||J!==W)&&(V=O,J=W,o.getReversed()&&(O=-O,W=-W),n.polygonOffset(O,W))):St(n.POLYGON_OFFSET_FILL)}function Me(T){T?ht(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Re(T){T===void 0&&(T=n.TEXTURE0+et-1),G!==T&&(n.activeTexture(T),G=T)}function L(T,O,W){W===void 0&&(G===null?W=n.TEXTURE0+et-1:W=G);let Z=F[W];Z===void 0&&(Z={type:void 0,texture:void 0},F[W]=Z),(Z.type!==T||Z.texture!==O)&&(G!==W&&(n.activeTexture(W),G=W),n.bindTexture(T,O||Mt[T]),Z.type=T,Z.texture=O)}function _t(){let T=F[G];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function wt(){try{n.compressedTexImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function lt(){try{n.texSubImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function kt(){try{n.texSubImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function gt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function Nt(){try{n.compressedTexSubImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function U(){try{n.texStorage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function A(){try{n.texStorage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function Q(){try{n.texImage2D(...arguments)}catch(T){ue("WebGLState:",T)}}function yt(){try{n.texImage3D(...arguments)}catch(T){ue("WebGLState:",T)}}function ft(T){return f[T]!==void 0?f[T]:n.getParameter(T)}function At(T,O){f[T]!==O&&(n.pixelStorei(T,O),f[T]=O)}function It(T){q.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),q.copy(T))}function dt(T){tt.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),tt.copy(T))}function mt(T,O){let W=c.get(O);W===void 0&&(W=new WeakMap,c.set(O,W));let Z=W.get(T);Z===void 0&&(Z=n.getUniformBlockIndex(O,T.name),n.uniformBlockBinding(O,Z,Z),W.set(T,Z))}function Pt(T,O,W){let nt=c.get(O).get(T);l[nt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,nt,W),l[nt]=W)}function Yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},G=null,F={},d={},l={},u=new WeakMap,m=[],y=null,g=!1,x=null,M=null,S=null,_=null,w=null,v=null,p=null,b=new bt(0,0,0),D=0,C=!1,N=null,H=null,z=null,V=null,J=null,q.set(0,0,n.canvas.width,n.canvas.height),tt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:St,bindFramebuffer:Ht,getBoundFramebuffer:Bt,drawBuffers:Kt,useProgram:re,setBlending:Ct,setMaterial:Gt,setFlipSided:Dt,setCullFace:ae,setLineWidth:$t,setPolygonOffset:jt,setScissorTest:Me,activeTexture:Re,bindTexture:L,unbindTexture:_t,compressedTexImage2D:at,compressedTexImage3D:wt,texImage2D:Q,texImage3D:yt,pixelStorei:At,getParameter:ft,updateUBOMapping:mt,uniformBlockBinding:Pt,texStorage2D:U,texStorage3D:A,texSubImage2D:lt,texSubImage3D:kt,compressedTexSubImage2D:gt,compressedTexSubImage3D:Nt,scissor:It,viewport:dt,reset:Yt}}function bT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,y=new FinalizationRegistry(U=>m.delete(U)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,A){return g?new OffscreenCanvas(U,A):_l("canvas")}function M(U,A,Q){let yt=1,ft=Nt(U);if((ft.width>Q||ft.height>Q)&&(yt=Q/Math.max(ft.width,ft.height)),yt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let At=Math.floor(yt*ft.width),It=Math.floor(yt*ft.height);d===void 0&&(d=x(At,It));let dt=A?x(At,It):d;return dt.width=At,dt.height=It,dt.getContext("2d").drawImage(U,0,0,At,It),ce("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+At+"x"+It+")."),dt}else return"data"in U&&ce("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function S(U){return U.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function _(U){n.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(U,A,Q,yt,ft,At=!1){if(U!==null){if(n[U]!==void 0)return n[U];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let It;yt&&(It=t.get("EXT_texture_norm16"),It||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=A;if(A===n.RED&&(Q===n.FLOAT&&(dt=n.R32F),Q===n.HALF_FLOAT&&(dt=n.R16F),Q===n.UNSIGNED_BYTE&&(dt=n.R8),Q===n.UNSIGNED_SHORT&&It&&(dt=It.R16_EXT),Q===n.SHORT&&It&&(dt=It.R16_SNORM_EXT)),A===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(dt=n.R8UI),Q===n.UNSIGNED_SHORT&&(dt=n.R16UI),Q===n.UNSIGNED_INT&&(dt=n.R32UI),Q===n.BYTE&&(dt=n.R8I),Q===n.SHORT&&(dt=n.R16I),Q===n.INT&&(dt=n.R32I)),A===n.RG&&(Q===n.FLOAT&&(dt=n.RG32F),Q===n.HALF_FLOAT&&(dt=n.RG16F),Q===n.UNSIGNED_BYTE&&(dt=n.RG8),Q===n.UNSIGNED_SHORT&&It&&(dt=It.RG16_EXT),Q===n.SHORT&&It&&(dt=It.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(dt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(dt=n.RG16UI),Q===n.UNSIGNED_INT&&(dt=n.RG32UI),Q===n.BYTE&&(dt=n.RG8I),Q===n.SHORT&&(dt=n.RG16I),Q===n.INT&&(dt=n.RG32I)),A===n.RGB_INTEGER&&(Q===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),Q===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),Q===n.UNSIGNED_INT&&(dt=n.RGB32UI),Q===n.BYTE&&(dt=n.RGB8I),Q===n.SHORT&&(dt=n.RGB16I),Q===n.INT&&(dt=n.RGB32I)),A===n.RGBA_INTEGER&&(Q===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),Q===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),Q===n.UNSIGNED_INT&&(dt=n.RGBA32UI),Q===n.BYTE&&(dt=n.RGBA8I),Q===n.SHORT&&(dt=n.RGBA16I),Q===n.INT&&(dt=n.RGBA32I)),A===n.RGB&&(Q===n.UNSIGNED_SHORT&&It&&(dt=It.RGB16_EXT),Q===n.SHORT&&It&&(dt=It.RGB16_SNORM_EXT),Q===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),Q===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),A===n.RGBA){let mt=At?xl:Ie.getTransfer(ft);Q===n.FLOAT&&(dt=n.RGBA32F),Q===n.HALF_FLOAT&&(dt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(dt=mt===Ge?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT&&It&&(dt=It.RGBA16_EXT),Q===n.SHORT&&It&&(dt=It.RGBA16_SNORM_EXT),Q===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function p(U,A){let Q;return U?A===null||A===as||A===co?Q=n.DEPTH24_STENCIL8:A===vi?Q=n.DEPTH32F_STENCIL8:A===ma&&(Q=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===as||A===co?Q=n.DEPTH_COMPONENT24:A===vi?Q=n.DEPTH_COMPONENT32F:A===ma&&(Q=n.DEPTH_COMPONENT16),Q}function b(U,A){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==mn&&U.minFilter!==xi?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function D(U){let A=new WeakRef(U);i.get(U).__ref=A,m.add(A),y.register(U,A,A)}function C(U){let A=i.get(U).__ref;A!==void 0&&(m.delete(A),y.unregister(A))}function N(U){z(U.target)}function H(U){V(U.target)}function z(U){U.removeEventListener("dispose",N),C(U),et(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function V(U){U.removeEventListener("dispose",H),C(U),P(U)}function J(){for(let U of m){let A=U.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):z(A))}m.clear(),f.clear()}function et(U){let A=i.get(U);if(A.__webglInit===void 0)return;let Q=U.source,yt=u.get(Q);if(yt){let ft=yt[A.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&R(U),Object.keys(yt).length===0&&u.delete(Q)}i.remove(U)}function R(U){let A=i.get(U);n.deleteTexture(A.__webglTexture);let Q=U.source,yt=u.get(Q);delete yt[A.__cacheKey],o.memory.textures--}function P(U){let A=i.get(U);A.__depthDisposeCallback&&A.__depthDisposeCallback();let Q=U.depthTexture;if(Q&&Q.renderTarget===U&&z(Q),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(A.__webglFramebuffer[ft]))for(let At=0;At<A.__webglFramebuffer[ft].length;At++)n.deleteFramebuffer(A.__webglFramebuffer[ft][At]);else n.deleteFramebuffer(A.__webglFramebuffer[ft]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[ft])}else{if(Array.isArray(A.__webglFramebuffer))for(let ft=0;ft<A.__webglFramebuffer.length;ft++)n.deleteFramebuffer(A.__webglFramebuffer[ft]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ft=0;ft<A.__webglColorRenderbuffer.length;ft++)A.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[ft]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let yt=U.textures;for(let ft=0,At=yt.length;ft<At;ft++){let It=i.get(yt[ft]);It.__webglTexture&&(n.deleteTexture(It.__webglTexture),o.memory.textures--),i.remove(yt[ft])}i.remove(U)}let B=0;function G(){B=0}function F(){return B}function Y(U){B=U}function $(){let U=B;return U>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function q(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.mipmapsAutoUpdate),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function tt(U,A){let Q=i.get(U);if(U.isVideoTexture&&kt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Q.__version!==U.version){let yt=U.image;if(yt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(Q,U,A);return}}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+A)}function st(U,A){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Ct(Q,U,A);return}else U.isExternalTexture&&(Q.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+A)}function Mt(U,A){let Q=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Q.__version!==U.version){Ct(Q,U,A);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+A)}function ht(U,A){let Q=i.get(U);if(U.version>0&&Q.__version!==U.version){Gt(Q,U,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+A)}let St={[vr]:n.REPEAT,[Ms]:n.CLAMP_TO_EDGE,[Zh]:n.MIRRORED_REPEAT},Ht={[mn]:n.NEAREST,[bu]:n.NEAREST_MIPMAP_NEAREST,[Ep]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[rx]:n.LINEAR_MIPMAP_NEAREST,[lo]:n.LINEAR_MIPMAP_LINEAR},Bt={[cx]:n.NEVER,[Dp]:n.ALWAYS,[hx]:n.LESS,[Pp]:n.LEQUAL,[ux]:n.EQUAL,[Lp]:n.GEQUAL,[fx]:n.GREATER,[dx]:n.NOTEQUAL};function Kt(U,A){let Q=A.magFilter,yt=A.minFilter;if(A.type===vi&&A.format!==Ss&&A.format!==Rs&&t.has("OES_texture_float_linear")===!1&&((Q!==mn||yt!==mn&&yt!==bu)&&Ji("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Q=mn,yt=yt!==mn&&yt!==xi&&A.mipmaps.length>0?bu:mn),n.texParameteri(U,n.TEXTURE_WRAP_S,St[A.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,St[A.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,St[A.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Ht[Q]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Ht[yt]),A.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,Bt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===mn||A.minFilter!==Ep&&A.minFilter!==lo||A.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function re(U,A){let Q=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",N),D(A));let yt=A.source,ft=u.get(yt);ft===void 0&&(ft={},u.set(yt,ft));let At=q(A);if(At!==U.__cacheKey){ft[At]===void 0&&(ft[At]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Q=!0),ft[At].usedTimes++;let It=ft[U.__cacheKey];It!==void 0&&(ft[U.__cacheKey].usedTimes--,It.usedTimes===0&&R(A)),U.__cacheKey=At,U.__webglTexture=ft[At].texture}return Q}function ut(U,A,Q){return Math.floor(Math.floor(U/Q)/A)}function Rt(U,A,Q,yt){let At=U.updateRanges;if(At.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,Q,yt,A.data);else{At.sort((Yt,T)=>Yt.start-T.start);let It=0;for(let Yt=1;Yt<At.length;Yt++){let T=At[It],O=At[Yt],W=T.start+T.count,Z=ut(O.start,A.width,4),nt=ut(T.start,A.width,4);O.start<=W+1&&Z===nt&&ut(O.start+O.count-1,A.width,4)===Z?T.count=Math.max(T.count,O.start+O.count-T.start):(++It,At[It]=O)}At.length=It+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),mt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Yt=0,T=At.length;Yt<T;Yt++){let O=At[Yt],W=Math.floor(O.start/4),Z=Math.ceil(O.count/4),nt=W%A.width,rt=Math.floor(W/A.width),Et=Z,xt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,nt,rt,Et,xt,Q,yt,A.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Ct(U,A,Q){let yt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(yt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(yt=n.TEXTURE_3D);let ft=re(U,A),At=A.source;e.bindTexture(yt,U.__webglTexture,n.TEXTURE0+Q);let It=i.get(At);if(At.version!==It.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+Q),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let xt=Ie.getPrimaries(Ie.workingColorSpace),zt=A.colorSpace===Ys?null:Ie.getPrimaries(A.colorSpace),Vt=A.colorSpace===Ys||xt===zt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let mt=M(A.image,!1,s.maxTextureSize);mt=gt(A,mt);let Pt=r.convert(A.format,A.colorSpace),Yt=r.convert(A.type),T=v(A.internalFormat,Pt,Yt,A.normalized,A.colorSpace,A.isVideoTexture);Kt(yt,A);let O,W=A.mipmaps,Z=A.isVideoTexture!==!0,nt=It.__version===void 0||ft===!0,rt=At.dataReady,Et=b(A,mt);if(A.isDepthTexture)T=p(A.format===Rs,A.type),nt&&(Z?e.texStorage2D(n.TEXTURE_2D,1,T,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,T,mt.width,mt.height,0,Pt,Yt,null));else if(A.isDataTexture)if(W.length>0){Z&&nt&&e.texStorage2D(n.TEXTURE_2D,Et,T,W[0].width,W[0].height);for(let xt=0,zt=W.length;xt<zt;xt++)O=W[xt],Z?rt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,O.width,O.height,Pt,Yt,O.data):e.texImage2D(n.TEXTURE_2D,xt,T,O.width,O.height,0,Pt,Yt,O.data);A.generateMipmaps=!1}else Z?(nt&&e.texStorage2D(n.TEXTURE_2D,Et,T,mt.width,mt.height),rt&&Rt(A,mt,Pt,Yt)):e.texImage2D(n.TEXTURE_2D,0,T,mt.width,mt.height,0,Pt,Yt,mt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Z&&nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,T,W[0].width,W[0].height,mt.depth);for(let xt=0,zt=W.length;xt<zt;xt++)if(O=W[xt],A.format!==ls)if(Pt!==null)if(Z){if(rt)if(A.layerUpdates.size>0){let Vt=Vp(O.width,O.height,A.format,A.type);for(let Ut of A.layerUpdates){let pe=O.data.subarray(Ut*Vt/O.data.BYTES_PER_ELEMENT,(Ut+1)*Vt/O.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,Ut,O.width,O.height,1,Pt,pe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,O.width,O.height,mt.depth,Pt,O.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,xt,T,O.width,O.height,mt.depth,0,O.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,xt,0,0,0,O.width,O.height,mt.depth,Pt,Yt,O.data):e.texImage3D(n.TEXTURE_2D_ARRAY,xt,T,O.width,O.height,mt.depth,0,Pt,Yt,O.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Z&&nt&&e.texStorage2D(n.TEXTURE_2D,Et,T,W[0].width,W[0].height);for(let xt=0,zt=W.length;xt<zt;xt++)O=W[xt],A.format!==ls?Pt!==null?Z?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,xt,0,0,O.width,O.height,Pt,O.data):e.compressedTexImage2D(n.TEXTURE_2D,xt,T,O.width,O.height,0,O.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?rt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,O.width,O.height,Pt,Yt,O.data):e.texImage2D(n.TEXTURE_2D,xt,T,O.width,O.height,0,Pt,Yt,O.data)}else if(A.isDataArrayTexture)if(Z){if(nt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Et,T,mt.width,mt.height,mt.depth),rt)if(A.layerUpdates.size>0){let xt=Vp(mt.width,mt.height,A.format,A.type);for(let zt of A.layerUpdates){let Vt=mt.data.subarray(zt*xt/mt.data.BYTES_PER_ELEMENT,(zt+1)*xt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,zt,mt.width,mt.height,1,Pt,Yt,Vt)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Yt,mt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,T,mt.width,mt.height,mt.depth,0,Pt,Yt,mt.data);else if(A.isData3DTexture)Z?(nt&&e.texStorage3D(n.TEXTURE_3D,Et,T,mt.width,mt.height,mt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Yt,mt.data)):e.texImage3D(n.TEXTURE_3D,0,T,mt.width,mt.height,mt.depth,0,Pt,Yt,mt.data);else if(A.isFramebufferTexture){if(nt)if(Z)e.texStorage2D(n.TEXTURE_2D,Et,T,mt.width,mt.height);else{let xt=mt.width,zt=mt.height;for(let Vt=0;Vt<Et;Vt++)e.texImage2D(n.TEXTURE_2D,Vt,T,xt,zt,0,Pt,Yt,null),xt>>=1,zt>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let xt=n.canvas;if(xt.getAttribute("content")!=="drawable"&&xt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==xt){xt.appendChild(mt),f.add(A),xt.onpaint=pe=>{let rn=pe.changedElements;for(let Tn of f)rn.includes(Tn.image)&&(Tn.needsUpdate=!0)},xt.requestPaint();return}let zt;try{zt=xt.getElementImageDefaultSize(mt)}catch(pe){if(pe.name!=="InvalidStateError")throw pe;xt.requestPaint();return}let Vt=Math.ceil(zt.width),Ut=Math.ceil(zt.height);if(Vt===0||Ut===0)return;(nt||U.__width!==Vt||U.__height!==Ut)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Vt,Ut,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=Vt,U.__height=Ut),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,mt,{width:Vt,height:Ut}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(Z&&nt){let xt=Nt(W[0]);e.texStorage2D(n.TEXTURE_2D,Et,T,xt.width,xt.height)}for(let xt=0,zt=W.length;xt<zt;xt++)O=W[xt],Z?rt&&e.texSubImage2D(n.TEXTURE_2D,xt,0,0,Pt,Yt,O):e.texImage2D(n.TEXTURE_2D,xt,T,Pt,Yt,O);A.generateMipmaps=!1}else if(Z){if(nt){let xt=Nt(mt);e.texStorage2D(n.TEXTURE_2D,Et,T,xt.width,xt.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,Yt,mt)}else e.texImage2D(n.TEXTURE_2D,0,T,Pt,Yt,mt);S(A)&&A.mipmapsAutoUpdate===!0&&_(yt),It.__version=At.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Gt(U,A,Q){if(A.image.length!==6)return;let yt=re(U,A),ft=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+Q);let At=i.get(ft);if(ft.version!==At.__version||yt===!0){e.activeTexture(n.TEXTURE0+Q);let It=Ie.getPrimaries(Ie.workingColorSpace),dt=A.colorSpace===Ys?null:Ie.getPrimaries(A.colorSpace),mt=A.colorSpace===Ys||It===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Pt=A.isCompressedTexture||A.image[0].isCompressedTexture,Yt=A.image[0]&&A.image[0].isDataTexture,T=[];for(let Ut=0;Ut<6;Ut++)!Pt&&!Yt?T[Ut]=M(A.image[Ut],!0,s.maxCubemapSize):T[Ut]=Yt?A.image[Ut].image:A.image[Ut],T[Ut]=gt(A,T[Ut]);let O=T[0],W=r.convert(A.format,A.colorSpace),Z=r.convert(A.type),nt=v(A.internalFormat,W,Z,A.normalized,A.colorSpace),rt=A.isVideoTexture!==!0,Et=At.__version===void 0||yt===!0,xt=ft.dataReady,zt=b(A,O);Kt(n.TEXTURE_CUBE_MAP,A);let Vt;if(A.isDepthTexture){if(nt=p(A.format===Rs,A.type),Et)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,nt,O.width,O.height);else for(let Ut=0;Ut<6;Ut++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,nt,O.width,O.height,0,W,Z,null)}else if(Pt){rt&&Et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,nt,O.width,O.height);for(let Ut=0;Ut<6;Ut++){Vt=T[Ut].mipmaps;for(let pe=0;pe<Vt.length;pe++){let rn=Vt[pe];A.format!==ls?W!==null?rt?xt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,rn.width,rn.height,W,rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,nt,rn.width,rn.height,0,rn.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,0,0,rn.width,rn.height,W,Z,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe,nt,rn.width,rn.height,0,W,Z,rn.data)}}}else{if(Vt=A.mipmaps,rt&&Et){Vt.length>0&&zt++;let Ut=Nt(T[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,zt,nt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(Yt){rt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,T[Ut].width,T[Ut].height,W,Z,T[Ut].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,nt,T[Ut].width,T[Ut].height,0,W,Z,T[Ut].data);for(let pe=0;pe<Vt.length;pe++){let Tn=Vt[pe].image[Ut].image;rt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,Tn.width,Tn.height,W,Z,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,nt,Tn.width,Tn.height,0,W,Z,Tn.data)}}else{rt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,W,Z,T[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,nt,W,Z,T[Ut]);for(let pe=0;pe<Vt.length;pe++){let rn=Vt[pe];rt?xt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,0,0,W,Z,rn.image[Ut]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,pe+1,nt,W,Z,rn.image[Ut])}}}S(A)&&A.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),At.__version=ft.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Dt(U,A,Q,yt,ft,At){let It=r.convert(Q.format,Q.colorSpace),dt=r.convert(Q.type),mt=v(Q.internalFormat,It,dt,Q.normalized,Q.colorSpace),Pt=i.get(A),Yt=i.get(Q);if(Yt.__renderTarget=A,!Pt.__hasExternalTextures){let T=Math.max(1,A.width>>At),O=Math.max(1,A.height>>At);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,At,mt,T,O,A.depth,0,It,dt,null):e.texImage2D(ft,At,mt,T,O,0,It,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,ft,Yt.__webglTexture,0,wt(A)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,yt,ft,Yt.__webglTexture,At),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(U,A,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,U),A.depthBuffer){let yt=A.depthTexture,ft=yt&&yt.isDepthTexture?yt.type:null,At=p(A.stencilBuffer,ft),It=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(A),At,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(A),At,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,At,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,It,n.RENDERBUFFER,U)}else{let yt=A.textures;for(let ft=0;ft<yt.length;ft++){let At=yt[ft],It=r.convert(At.format,At.colorSpace),dt=r.convert(At.type),mt=v(At.internalFormat,It,dt,At.normalized,At.colorSpace);lt(A)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,wt(A),mt,A.width,A.height):Q?n.renderbufferStorageMultisample(n.RENDERBUFFER,wt(A),mt,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,mt,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(U,A,Q){let yt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(A.depthTexture);ft.__renderTarget=A;let At=yt?A.depthTexture.image[0]:A.depthTexture.image;(!ft.__webglTexture||At.width!==A.width||At.height!==A.height)&&(At.width=A.width,At.height=A.height,A.depthTexture.needsUpdate=!0),yt?ht(A.depthTexture,0):tt(A.depthTexture,0);let It=ft.__webglTexture,dt=wt(A),mt=yt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Q:n.TEXTURE_2D,Pt=A.depthTexture.format===Rs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ss)lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,mt,It,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,mt,It,0);else if(A.depthTexture.format===Rs)lt(A)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,mt,It,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,mt,It,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(U){let A=i.get(U),Q=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let yt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),yt){let ft=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,yt.removeEventListener("dispose",ft)};yt.addEventListener("dispose",ft),A.__depthDisposeCallback=ft}A.__boundDepthTexture=yt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer)if(Q)for(let yt=0;yt<6;yt++)$t(A.__webglFramebuffer[yt],U,yt);else U.texture.mipmaps.length>0?$t(A.__webglFramebuffer[0],U,0):$t(A.__webglFramebuffer,U,0);else if(Q){A.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[yt]),A.__webglDepthbuffer[yt]===void 0)A.__webglDepthbuffer[yt]=n.createRenderbuffer(),ae(A.__webglDepthbuffer[yt],U,!1);else{let ft=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=A.__webglDepthbuffer[yt];n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,At)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),ae(A.__webglDepthbuffer,U,!1);else{let ft=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,At),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,At)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(U,A,Q){let yt=i.get(U);A!==void 0&&Dt(yt.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&jt(U)}function Re(U){let A=U.texture,Q=i.get(U),yt=i.get(A);U.addEventListener("dispose",H),D(U);let ft=U.textures,At=U.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture()),yt.__version=A.version,o.memory.textures++),At){Q.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0){Q.__webglFramebuffer[dt]=[];for(let mt=0;mt<A.mipmaps.length;mt++)Q.__webglFramebuffer[dt][mt]=n.createFramebuffer()}else Q.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(A.mipmaps.length>0){Q.__webglFramebuffer=[];for(let dt=0;dt<A.mipmaps.length;dt++)Q.__webglFramebuffer[dt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(It)for(let dt=0,mt=ft.length;dt<mt;dt++){let Pt=i.get(ft[dt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&lt(U)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let mt=ft[dt];Q.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[dt]);let Pt=r.convert(mt.format,mt.colorSpace),Yt=r.convert(mt.type),T=v(mt.internalFormat,Pt,Yt,mt.normalized,mt.colorSpace,U.isXRRenderTarget===!0),O=wt(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,O,T,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(Q.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(At){e.bindTexture(n.TEXTURE_CUBE_MAP,yt.__webglTexture),Kt(n.TEXTURE_CUBE_MAP,A);for(let dt=0;dt<6;dt++)if(A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)Dt(Q.__webglFramebuffer[dt][mt],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else Dt(Q.__webglFramebuffer[dt],U,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);S(A)?_(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(It){for(let dt=0,mt=ft.length;dt<mt;dt++){let Pt=ft[dt],Yt=i.get(Pt),T=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(T=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(T,Yt.__webglTexture),Kt(T,Pt),Dt(Q.__webglFramebuffer,U,Pt,n.COLOR_ATTACHMENT0+dt,T,0),S(Pt)&&_(T)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,yt.__webglTexture),Kt(dt,A),A.mipmaps.length>0)for(let mt=0;mt<A.mipmaps.length;mt++)Dt(Q.__webglFramebuffer[mt],U,A,n.COLOR_ATTACHMENT0,dt,mt);else Dt(Q.__webglFramebuffer,U,A,n.COLOR_ATTACHMENT0,dt,0);S(A)?_(dt):A.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&jt(U)}function L(U){let A=U.textures;for(let Q=0,yt=A.length;Q<yt;Q++){let ft=A[Q];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let At=w(U),It=i.get(ft).__webglTexture;e.bindTexture(At,It),_(At),e.unbindTexture()}}}let _t=[];function at(U){if(U.samples>0){if(lt(U)===!1){let A=U.textures,Q=U.width,yt=U.height,ft=n.COLOR_BUFFER_BIT,At=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=i.get(U),dt=A.length>1;if(dt)for(let Pt=0;Pt<A.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Pt=0;Pt<A.length;Pt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let Yt=i.get(A[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Yt,0)}n.blitFramebuffer(0,0,Q,yt,0,0,Q,yt,ft,n.NEAREST),l===!0&&(_t.length=0,_t.push(n.COLOR_ATTACHMENT0+Pt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&_t.push(At),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Pt=0;Pt<A.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,It.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,It.__webglColorRenderbuffer[Pt]);let Yt=i.get(A[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,It.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let A=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function wt(U){return Math.min(s.maxSamples,U.samples)}function lt(U){let A=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function kt(U){let A=o.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function gt(U,A){let Q=U.colorSpace,yt=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Q!==gl&&Q!==Ys&&(Ie.getTransfer(Q)===Ge?(yt!==ls||ft!==Pi)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",Q)),A}function Nt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=$,this.resetTextureUnits=G,this.getTextureUnits=F,this.setTextureUnits=Y,this.setTexture2D=tt,this.setTexture2DArray=st,this.setTexture3D=Mt,this.setTextureCube=ht,this.rebindTextures=Me,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=lt,this.dispose=J}function ST(n,t){function e(i,s=Ys){let r,o=Ie.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Eu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ap)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Rp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===wp)return n.BYTE;if(i===Tp)return n.SHORT;if(i===ma)return n.UNSIGNED_SHORT;if(i===Su)return n.INT;if(i===as)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Cp)return n.ALPHA;if(i===Ip)return n.RGB;if(i===ls)return n.RGBA;if(i===Ss)return n.DEPTH_COMPONENT;if(i===Rs)return n.DEPTH_STENCIL;if(i===Tu)return n.RED;if(i===Au)return n.RED_INTEGER;if(i===Dr)return n.RG;if(i===Ru)return n.RG_INTEGER;if(i===Cu)return n.RGBA_INTEGER;if(i===nc||i===ic||i===sc||i===rc)if(o===Ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===nc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===nc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===rc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Iu||i===Pu||i===Lu||i===Du)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Iu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Du)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Nu||i===Uu||i===Fu||i===Ou||i===Bu||i===oc||i===ku)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Nu||i===Uu)return o===Ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Fu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ou)return r.COMPRESSED_R11_EAC;if(i===Bu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===oc)return r.COMPRESSED_RG11_EAC;if(i===ku)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zu||i===Hu||i===Gu||i===Vu||i===Wu||i===Xu||i===$u||i===qu||i===Yu||i===Zu||i===Ju||i===Ku||i===ju||i===Qu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===zu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Hu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Vu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Wu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$u)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ju)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ku)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ju)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qu)return o===Ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===tf||i===ef||i===nf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===tf)return o===Ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===nf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===sf||i===rf||i===ac||i===of)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===sf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===of)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===co?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ET=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wT=`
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

}`,Qp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Tl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yn({vertexShader:ET,fragmentShader:wT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ee(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},tm=class extends Es{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,y=typeof XRWebGLBinding<"u",g=new Qp,x={},M=e.getContextAttributes(),S=null,_=null,w=[],v=[],p=new vt,b=null,D=null,C=new ai;C.viewport=new nn;let N=new ai;N.viewport=new nn;let H=[C,N],z=new Mu,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let tt=w[q];return tt===void 0&&(tt=new ia,w[q]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(q){let tt=w[q];return tt===void 0&&(tt=new ia,w[q]=tt),tt.getGripSpace()},this.getHand=function(q){let tt=w[q];return tt===void 0&&(tt=new ia,w[q]=tt),tt.getHandSpace()};function et(q){let tt=v.indexOf(q.inputSource);if(tt===-1)return;let st=w[tt];st!==void 0&&(st.update(q.inputSource,q.frame,c||o),st.dispatchEvent({type:q.type,data:q.inputSource}))}function R(){s.removeEventListener("select",et),s.removeEventListener("selectstart",et),s.removeEventListener("selectend",et),s.removeEventListener("squeeze",et),s.removeEventListener("squeezestart",et),s.removeEventListener("squeezeend",et),s.removeEventListener("end",R),s.removeEventListener("inputsourceschange",P);for(let q=0;q<w.length;q++){let tt=v[q];tt!==null&&(v[q]=null,w[q].disconnect(tt))}V=null,J=null,g.reset();for(let q in x)delete x[q];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,_=null,$.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),D!==null){let q=D.camera;q.fov=D.fov,q.zoom=D.zoom,q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",et),s.addEventListener("selectstart",et),s.addEventListener("selectend",et),s.addEventListener("squeeze",et),s.addEventListener("squeezestart",et),s.addEventListener("squeezeend",et),s.addEventListener("end",R),s.addEventListener("inputsourceschange",P),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,Mt=null,ht=null;M.depth&&(ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=M.stencil?Rs:Ss,Mt=M.stencil?co:as);let St={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),_=new bn(d.textureWidth,d.textureHeight,{format:ls,type:Pi,depthTexture:new Ws(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let st={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new bn(u.framebufferWidth,u.framebufferHeight,{format:ls,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),$.setContext(s),$.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function P(q){for(let tt=0;tt<q.removed.length;tt++){let st=q.removed[tt],Mt=v.indexOf(st);Mt>=0&&(v[Mt]=null,w[Mt].disconnect(st))}for(let tt=0;tt<q.added.length;tt++){let st=q.added[tt],Mt=v.indexOf(st);if(Mt===-1){for(let St=0;St<w.length;St++)if(St>=v.length){v.push(st),Mt=St;break}else if(v[St]===null){v[St]=st,Mt=St;break}if(Mt===-1)break}let ht=w[Mt];ht&&ht.connect(st)}}function B(q,tt){tt===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(tt.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let tt=q.near,st=q.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(st=g.depthFar)),z.near=N.near=C.near=tt,z.far=N.far=C.far=st,(V!==z.near||J!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),V=z.near,J=z.far),z.layers.mask=q.layers.mask|6,C.layers.mask=z.layers.mask&-5,N.layers.mask=z.layers.mask&-3;let Mt=q.parent,ht=z.cameras;B(z,Mt);for(let St=0;St<ht.length;St++)B(ht[St],Mt);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&q.isPerspectiveCamera&&(D={camera:q,fov:q.fov,zoom:q.zoom}),G(q,z,Mt)};function G(q,tt,st){st===null?q.matrix.copy(tt.matrixWorld):(q.matrix.copy(st.matrixWorld),q.matrix.invert(),q.matrix.multiply(tt.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(tt.projectionMatrix),q.projectionMatrixInverse.copy(tt.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Jr*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(q){l=q,d!==null&&(d.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(q){return x[q]};let F=null;function Y(q,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let st=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let Mt=!1;st.length!==z.cameras.length&&(z.cameras.length=0,Mt=!0);for(let Bt=0;Bt<st.length;Bt++){let Kt=st[Bt],re=null;if(u!==null)re=u.getViewport(Kt);else{let Rt=f.getViewSubImage(d,Kt);re=Rt.viewport,Bt===0&&(t.setRenderTargetTextures(_,Rt.colorTexture,Rt.depthStencilTexture),t.setRenderTarget(_))}let ut=H[Bt];ut===void 0&&(ut=new ai,ut.layers.enable(Bt),ut.viewport=new nn,H[Bt]=ut),ut.matrix.fromArray(Kt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(Kt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(re.x,re.y,re.width,re.height),Bt===0&&(z.matrix.copy(ut.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Mt===!0&&z.cameras.push(ut)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let Bt=f.getDepthInformation(st[0]);Bt&&Bt.isValid&&Bt.texture&&g.init(Bt,s.renderState)}if(ht&&ht.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let Bt=0;Bt<st.length;Bt++){let Kt=st[Bt].camera;if(Kt){let re=x[Kt];re||(re=new Tl,x[Kt]=re);let ut=f.getCameraImage(Kt);re.sourceTexture=ut}}}}for(let st=0;st<w.length;st++){let Mt=v[st],ht=w[st];Mt!==null&&ht!==void 0&&ht.update(Mt,tt,c||o)}F&&F(q,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let $=new qx;$.setAnimationLoop(Y),this.setAnimationLoop=function(q){F=q},this.dispose=function(){}}},TT=new ke,i_=new xe;i_.set(-1,0,0,0,1,0,0,0,1);function AT(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,zp(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,M,S,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),d(g,x),x.isMeshPhysicalMaterial&&u(g,x,_)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),y(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,M,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===On&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===On&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let M=t.get(x),S=M.envMap,_=M.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(TT.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(i_),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,M,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*M,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function d(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,M){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function y(g,x){let M=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function RT(n,t,e,i){let s={},r={};function o(M,S){let _=S.program;i.uniformBlockBinding(M,_,s[M.id])}function a(M,S){let _=s[M.id];_===void 0&&(m(M),_=l(M),s[M.id]=_,M.addEventListener("dispose",g));let w=S.program;i.updateUBOMapping(M,w);let v=t.render.frame;r[M.id]!==v&&(c(M),r[M.id]=v)}function l(M){let S=n.createBuffer(),_=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],_=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let v=0,p=_.length;v<p;v++){let b=_[v];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],v,D,w);else h(b,v,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,S,_,w){if(d(M,S,_,w)===!0){let v=M.__offset,p=M.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){let C=p[D],N=y(C,!0);f(C,M.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,v,M.__data)}}function f(M,S,_){typeof M=="number"||typeof M=="boolean"?S[_]=M:M.isMatrix3?(S[_]=M.elements[0],S[_+1]=M.elements[1],S[_+2]=M.elements[2],S[_+3]=0,S[_+4]=M.elements[3],S[_+5]=M.elements[4],S[_+6]=M.elements[5],S[_+7]=0,S[_+8]=M.elements[6],S[_+9]=M.elements[7],S[_+10]=M.elements[8],S[_+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-_),_):M.toArray(S,_)}function d(M,S,_,w){let v=M.value,p=S+"_"+_;if(Array.isArray(v)){w[p]===void 0&&(w[p]=[]);let b=w[p],D=!1;for(let C=0;C<v.length;C++)u(v[C],b,C)===!0&&(D=!0);return D}return u(v,w,p)}function u(M,S,_){if(S[_]===void 0)return typeof M=="number"||typeof M=="boolean"?S[_]=M:ArrayBuffer.isView(M)?S[_]=M.slice():S[_]=M.clone(),!0;{let w=S[_];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return S[_]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function m(M){let S=M.uniforms,_=0,w=16;for(let p=0,b=S.length;p<b;p++){let D=Array.isArray(S[p])?S[p]:[S[p]];for(let C=0,N=D.length;C<N;C++){let H=D[C],z=Array.isArray(H.value)?H.value:[H.value],V=Array.isArray(S[p])||Array.isArray(H.value),J=_;for(let R=0,P=z.length;R<P;R++){let B=z[R],G=y(B,V),F=_%w,Y=F%G.boundary,$=F+Y;_+=Y,$!==0&&w-$<G.storage&&(_+=w-$),R===0&&(J=_),_+=G.storage}let et=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new et((_-J)/Float32Array.BYTES_PER_ELEMENT),H.__offset=J}}let v=_%w;return v>0&&(_+=w-v),M.__size=_,M.__cache={},this}function y(M,S){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=16,_.storage=48):M.isMatrix4?(_.boundary=16,_.storage=64):M.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(_.boundary=16,_.storage=M.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function g(M){let S=M.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var CT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Cs=null;function IT(){return Cs===null&&(Cs=new Sl(CT,16,16,Dr,kn),Cs.name="DFG_LUT",Cs.minFilter=xi,Cs.magFilter=xi,Cs.wrapS=Ms,Cs.wrapT=Ms,Cs.generateMipmaps=!1,Cs.needsUpdate=!0),Cs}var ff=class{constructor(t={}){let{canvas:e=px(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Pi}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let y=u,g=new Set([Cu,Ru,Au]),x=new Set([Pi,as,ma,co,Eu,wu]),M=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,p=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=As,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,H=null,z=null,V=null,J=null;this._outputColorSpace=Rn;let et=0,R=0,P=null,B=-1,G=null,F=new nn,Y=new nn,$=null,q=new bt(0),tt=0,st=e.width,Mt=e.height,ht=1,St=null,Ht=null,Bt=new nn(0,0,st,Mt),Kt=new nn(0,0,st,Mt),re=!1,ut=new br,Rt=new tu,Ct=!1,Gt=!1,Dt=new ke,ae=new X,$t=new nn,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Re(){return P===null?ht:1}let L=i;function _t(I,j){return e.getContext(I,j)}let at,wt,lt,kt,gt,Nt,U,A,Q,yt,ft,At,It,dt,mt,Pt,Yt,T,O,W,Z,nt,rt;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",zt,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",Ut,!1),L===null){let j="webgl2";if(L=_t(j,I),L===null)throw _t(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(I){throw e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),ue("WebGLRenderer: "+I.message),I}function Et(){at=new HE(L),at.init(),Z=new ST(L,at),wt=new IE(L,at,t,Z),lt=new MT(L,at),wt.reversedDepthBuffer&&d&&lt.buffers.depth.setReversed(!0),z=L.createFramebuffer(),V=L.createFramebuffer(),J=L.createFramebuffer(),kt=new WE(L),gt=new aT,Nt=new bT(L,at,lt,gt,wt,Z,kt),U=new zE(C),A=new VM(L),nt=new RE(L,A),Q=new GE(L,A,kt,nt),yt=new $E(L,Q,A,nt,kt),T=new XE(L,wt,Nt),mt=new PE(gt),ft=new oT(C,U,at,wt,nt,mt),At=new AT(C,gt),It=new cT,dt=new mT(at),Yt=new AE(C,U,lt,yt,m,l),Pt=new vT(C,yt,wt),rt=new RT(L,kt,wt,lt),O=new CE(L,at,kt),W=new VE(L,at,kt),kt.programs=ft.programs,C.capabilities=wt,C.extensions=at,C.properties=gt,C.renderLists=It,C.shadowMap=Pt,C.state=lt,C.info=kt}y!==Pi&&(D=new YE(y,e.width,e.height,a,s,r));let xt=new tm(C,L);this.xr=xt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=at.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=at.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(I){I===void 0||I===ht||(ht=I,this.setSize(st,Mt,!1))},this.getSize=function(I){return I.set(st,Mt)},this.setSize=function(I,j,ct=!0){if(xt.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}st=I,Mt=j,e.width=Math.floor(I*ht),e.height=Math.floor(j*ht),ct===!0&&(e.style.width=I+"px",e.style.height=j+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,j)},this.getDrawingBufferSize=function(I){return I.set(st*ht,Mt*ht).floor()},this.setDrawingBufferSize=function(I,j,ct){st=I,Mt=j,ht=ct,e.width=Math.floor(I*ct),e.height=Math.floor(j*ct),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,I,j)},this.setEffects=function(I){if(y===Pi){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let j=0;j<I.length;j++)if(I[j].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(Bt)},this.setViewport=function(I,j,ct,it){I.isVector4?Bt.set(I.x,I.y,I.z,I.w):Bt.set(I,j,ct,it),lt.viewport(F.copy(Bt).multiplyScalar(Re()).round())},this.getScissor=function(I){return I.copy(Kt)},this.setScissor=function(I,j,ct,it){I.isVector4?Kt.set(I.x,I.y,I.z,I.w):Kt.set(I,j,ct,it),lt.scissor(Y.copy(Kt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(I){lt.setScissorTest(re=I)},this.setOpaqueSort=function(I){St=I},this.setTransparentSort=function(I){Ht=I},this.getClearColor=function(I){return I.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(I=!0,j=!0,ct=!0){let it=0;if(I){let ot=!1;if(P!==null){let Ft=P.texture.format;ot=g.has(Ft)}if(ot){let Ft=P.texture.type,Qt=x.has(Ft),Ot=Yt.getClearColor(),qt=Yt.getClearAlpha(),le=Ot.r,me=Ot.g,Le=Ot.b;Qt?(M[0]=le,M[1]=me,M[2]=Le,M[3]=qt,L.clearBufferuiv(L.COLOR,0,M)):(S[0]=le,S[1]=me,S[2]=Le,S[3]=qt,L.clearBufferiv(L.COLOR,0,S))}else it|=L.COLOR_BUFFER_BIT}j&&(it|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(it|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),it!==0&&L.clear(it)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),H=I},this.dispose=function(){e.removeEventListener("webglcontextlost",zt,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",Ut,!1),D!==null&&D.dispose(),Yt.dispose(),It.dispose(),dt.dispose(),Nt.dispose(),gt.dispose(),U.dispose(),yt.dispose(),Q.dispose(),nt.dispose(),rt.dispose(),ft.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ge),xt.removeEventListener("sessionend",on),Xe.stop()};function zt(I){I.preventDefault(),yl("WebGLRenderer: Context Lost."),N=!0}function Vt(){yl("WebGLRenderer: Context Restored."),N=!1;let I=kt.autoReset,j=Pt.enabled,ct=Pt.autoUpdate,it=Pt.needsUpdate,ot=Pt.type;Et(),kt.autoReset=I,Pt.enabled=j,Pt.autoUpdate=ct,Pt.needsUpdate=it,Pt.type=ot}function Ut(I){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function pe(I){let j=I.target;j.removeEventListener("dispose",pe),rn(j)}function rn(I){Tn(I),gt.remove(I)}function Tn(I){let j=gt.get(I).programs;j!==void 0&&(j.forEach(function(ct){ft.releaseProgram(ct)}),(I.isShaderMaterial||I.isNodeMaterial)&&ft.releaseShaderCache(I))}this.renderBufferDirect=function(I,j,ct,it,ot,Ft){j===null&&(j=jt);let Qt=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Ot=h1(I,j,ct,it,ot);lt.setMaterial(it,Qt);let qt=ct.index,le=1;if(it.wireframe===!0){if(qt=Q.getWireframeAttribute(ct),qt===void 0)return;le=2}let me=ct.drawRange,Le=ct.attributes.position,ne=me.start*le,Ce=(me.start+me.count)*le;Ft!==null&&(ne=Math.max(ne,Ft.start*le),Ce=Math.min(Ce,(Ft.start+Ft.count)*le)),qt!==null?(ne=Math.max(ne,0),Ce=Math.min(Ce,qt.count)):Le!=null&&(ne=Math.max(ne,0),Ce=Math.min(Ce,Le.count));let vn=Ce-ne;if(vn<0||vn===1/0)return;nt.setup(ot,it,Ot,ct,qt);let an,en=O;if(qt!==null&&(an=A.get(qt),en=W,en.setIndex(an)),ot.isMesh)it.wireframe===!0?(lt.setLineWidth(it.wireframeLinewidth*Re()),en.setMode(L.LINES)):en.setMode(L.TRIANGLES);else if(ot.isLine){let ii=it.linewidth;ii===void 0&&(ii=1),lt.setLineWidth(ii*Re()),ot.isLineSegments?en.setMode(L.LINES):ot.isLineLoop?en.setMode(L.LINE_LOOP):en.setMode(L.LINE_STRIP)}else ot.isPoints?en.setMode(L.POINTS):ot.isSprite&&en.setMode(L.TRIANGLES);if(ot.isBatchedMesh)if(at.get("WEBGL_multi_draw"))en.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let ii=ot._multiDrawStarts,te=ot._multiDrawCounts,mi=ot._multiDrawCount,$e=qt?A.get(qt).bytesPerElement:1,Vr=gt.get(it).currentProgram.getUniforms();for(let si=0;si<mi;si++)Vr.setValue(L,"_gl_DrawID",si),en.render(ii[si]/$e,te[si])}else if(ot.isInstancedMesh)en.renderInstances(ne,vn,ot.count);else if(ct.isInstancedBufferGeometry){let ii=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,te=Math.min(ct.instanceCount,ii);en.renderInstances(ne,vn,te)}else en.render(ne,vn)};function pr(I,j,ct,it){H!==null&&I.isNodeMaterial&&H.setObject(it,I),Ct===!0&&mt.setState(I,ct,!1),I.transparent===!0&&I.side===Ve&&I.forceSinglePass===!1?(I.side=On,I.needsUpdate=!0,Fs(I,j,it),I.side=Ir,I.needsUpdate=!0,Fs(I,j,it),I.side=Ve):Fs(I,j,it)}this.compile=function(I,j,ct=null){ct===null&&(ct=I),H!==null&&H.renderStart(I,j,ct),v=dt.get(ct),v.init(j),b.push(v),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),I!==ct&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(j.layers)&&(v.pushLight(ot),ot.castShadow&&v.pushShadow(ot))}),v.setupLights(),H!==null&&H.updateLights(v.state.lightsArray),Gt=this.localClippingEnabled,Ct=mt.init(this.clippingPlanes,Gt),Ct===!0&&mt.setGlobalState(this.clippingPlanes,j),H!==null&&Pt.render(v.state.shadowsArray,ct,j);let it=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ft=ot.material;if(Ft)if(Array.isArray(Ft))for(let Qt=0;Qt<Ft.length;Qt++){let Ot=Ft[Qt];pr(Ot,ct,j,ot),it.add(Ot)}else pr(Ft,ct,j,ot),it.add(Ft)}),v=b.pop(),H!==null&&H.renderEnd(),it},this.compileAsync=function(I,j,ct=null){let it=this.compile(I,j,ct);return new Promise(ot=>{function Ft(){if(it.forEach(function(Qt){let qt=gt.get(Qt).currentProgram;(qt===void 0||qt.isReady())&&it.delete(Qt)}),it.size===0){ot(I);return}setTimeout(Ft,10)}at.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let qi=null;function _e(I){qi&&qi(I)}function ge(){Xe.stop()}function on(){Xe.start()}let Xe=new qx;Xe.setAnimationLoop(_e),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(I){qi=I,xt.setAnimationLoop(I),I===null?Xe.stop():Xe.start()},xt.addEventListener("sessionstart",ge),xt.addEventListener("sessionend",on),this.render=function(I,j){if(j!==void 0&&j.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;H!==null&&H.renderStart(I,j);let ct=xt.enabled===!0&&xt.isPresenting===!0,it=D!==null&&(P===null||ct)&&D.begin(C,P);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(j),j=xt.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,j,P),v=dt.get(I,b.length),v.init(j),v.state.textureUnits=Nt.getTextureUnits(),b.push(v),Dt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Rt.setFromArrayCamera(j):ut.setFromProjectionMatrix(Dt,Zi,j.reversedDepth),Gt=this.localClippingEnabled,Ct=mt.init(this.clippingPlanes,Gt),w=It.get(I,p.length),w.init(),p.push(w),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Qt=C.xr.getDepthSensingMesh();Qt!==null&&_n(Qt,j,-1/0,C.sortObjects)}_n(I,j,0,C.sortObjects),w.finish(),H!==null&&H.updateLights(v.state.lightsArray),C.sortObjects===!0&&w.sort(St,Ht),Me=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Me&&Yt.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&mt.beginShadows();let ot=v.state.shadowsArray;if(Pt.render(ot,I,j),Ct===!0&&mt.endShadows(),(it&&D.hasRenderPass())===!1){let Qt=w.opaque,Ot=w.transmissive;if(v.setupLights(),j.isArrayCamera){let qt=j.cameras;if(Ot.length>0)for(let le=0,me=qt.length;le<me;le++){let Le=qt[le];Dn(Qt,Ot,I,Le)}Me&&Yt.render(I);for(let le=0,me=qt.length;le<me;le++){let Le=qt[le];yn(w,I,Le,Le.viewport)}}else Ot.length>0&&Dn(Qt,Ot,I,j),Me&&Yt.render(I),yn(w,I,j)}P!==null&&R===0&&(Nt.updateMultisampleRenderTarget(P),Nt.updateRenderTargetMipmap(P)),it&&D.end(C),I.isScene===!0&&I.onAfterRender(C,I,j),nt.resetDefaultState(),B=-1,G=null,b.pop(),b.length>0?(v=b[b.length-1],Nt.setTextureUnits(v.state.textureUnits),Ct===!0&&mt.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,p.pop(),p.length>0?w=p[p.length-1]:w=null,H!==null&&H.renderEnd()};function _n(I,j,ct,it){if(I.visible===!1)return;if(I.layers.test(j.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(j);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let Qt=j.isArrayCamera?Rt:ut;if(!I.frustumCulled||I.intersectsFrustum(Qt)){it&&$t.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Dt);let Ot=yt.update(I),qt=I.material;qt.visible&&w.push(I,Ot,qt,ct,$t.z,null,j)}}else if(I.isMesh||I.isLine||I.isPoints){let Qt=j.isArrayCamera?Rt:ut;if(!I.frustumCulled||I.intersectsFrustum(Qt)){let Ot=yt.update(I),qt=I.material;if(it&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$t.copy(I.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),$t.copy(Ot.boundingSphere.center)),$t.applyMatrix4(I.matrixWorld).applyMatrix4(Dt)),Array.isArray(qt)){let le=Ot.groups;for(let me=0,Le=le.length;me<Le;me++){let ne=le[me],Ce=qt[ne.materialIndex];Ce&&Ce.visible&&w.push(I,Ot,Ce,ct,$t.z,ne,j)}}else qt.visible&&w.push(I,Ot,qt,ct,$t.z,null,j)}}}let Ft=I.children;for(let Qt=0,Ot=Ft.length;Qt<Ot;Qt++)_n(Ft[Qt],j,ct,it)}function yn(I,j,ct,it){let{opaque:ot,transmissive:Ft,transparent:Qt}=I;v.setupLightsView(ct),Ct===!0&&mt.setGlobalState(C.clippingPlanes,ct),it&&lt.viewport(F.copy(it)),ot.length>0&&Ni(ot,j,ct),Ft.length>0&&Ni(Ft,j,ct),Qt.length>0&&Ni(Qt,j,ct),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Dn(I,j,ct,it){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[it.id]===void 0){let ne=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[it.id]=new bn(1,1,{generateMipmaps:!0,type:ne?kn:Pi,minFilter:lo,samples:Math.max(4,wt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ie.workingColorSpace})}let Ft=v.state.transmissionRenderTarget[it.id],Qt=it.viewport||F;Ft.setSize(Qt.z*C.transmissionResolutionScale,Qt.w*C.transmissionResolutionScale);let Ot=C.getRenderTarget(),qt=C.getActiveCubeFace(),le=C.getActiveMipmapLevel();C.setRenderTarget(Ft),C.getClearColor(q),tt=C.getClearAlpha(),tt<1&&C.setClearColor(16777215,.5),C.clear(),Me&&Yt.render(ct);let me=C.toneMapping;C.toneMapping=As;let Le=it.viewport;if(it.viewport!==void 0&&(it.viewport=void 0),v.setupLightsView(it),Ct===!0&&mt.setGlobalState(C.clippingPlanes,it),Ni(I,ct,it),Nt.updateMultisampleRenderTarget(Ft),Nt.updateRenderTargetMipmap(Ft),at.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let Ce=0,vn=j.length;Ce<vn;Ce++){let an=j[Ce],{object:en,geometry:ii,material:te,group:mi}=an;if(te.side===Ve&&en.layers.test(it.layers)){let $e=te.side;te.side=On,te.needsUpdate=!0,Wn(en,ct,it,ii,te,mi),te.side=$e,te.needsUpdate=!0,ne=!0}}ne===!0&&(Nt.updateMultisampleRenderTarget(Ft),Nt.updateRenderTargetMipmap(Ft))}C.setRenderTarget(Ot,qt,le),C.setClearColor(q,tt),Le!==void 0&&(it.viewport=Le),C.toneMapping=me}function Ni(I,j,ct){let it=j.isScene===!0?j.overrideMaterial:null;for(let ot=0,Ft=I.length;ot<Ft;ot++){let Qt=I[ot],{object:Ot,geometry:qt,group:le}=Qt,me=Qt.material;me.allowOverride===!0&&it!==null&&(me=it),Ot.layers.test(ct.layers)&&Wn(Ot,j,ct,qt,me,le)}}function Wn(I,j,ct,it,ot,Ft){H!==null&&ot.isNodeMaterial&&H.setObject(I,ot),I.onBeforeRender(C,j,ct,it,ot,Ft),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(C,j,ct,it,I,Ft),ot.transparent===!0&&ot.side===Ve&&ot.forceSinglePass===!1?(ot.side=On,ot.needsUpdate=!0,C.renderBufferDirect(ct,j,it,ot,I,Ft),ot.side=Ir,ot.needsUpdate=!0,C.renderBufferDirect(ct,j,it,ot,I,Ft),ot.side=Ve):C.renderBufferDirect(ct,j,it,ot,I,Ft),I.onAfterRender(C,j,ct,it,ot,Ft)}function xs(I){let j=0;for(let ct of I)ct.texture!==null&&j++;return j}function Fs(I,j,ct){j.isScene!==!0&&(j=jt);let it=gt.get(I),ot=v.state.lights,Ft=v.state.shadowsArray,Qt=ot.state.version,Ot=ft.getParameters(I,ot.state,Ft,j,ct,v.state.lightProbeGridArray),qt=ft.getProgramCacheKey(Ot),le=it.programs;it.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?j.environment:null,it.fog=j.fog;let me=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;it.envMap=U.get(I.envMap||it.environment,me),it.envMapRotation=it.environment!==null&&I.envMap===null?j.environmentRotation:I.envMapRotation,le===void 0&&(I.addEventListener("dispose",pe),le=new Map,it.programs=le,it.programVariants=new Map);let Le=le.get(qt);if(Le!==void 0){if(it.currentProgram===Le&&it.lightsStateVersion===Qt)return V0(I,Ot),Le}else Ot.uniforms=ft.getUniforms(I),H!==null&&I.isNodeMaterial&&H.build(I,ct,Ot),I.onBeforeCompile(Ot,C),Le=ft.acquireProgram(Ot,qt),le.set(qt,Le),it.uniforms=Ot.uniforms;let ne=it.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(ne.clippingPlanes=mt.uniform),V0(I,Ot),it.needsLights=f1(I),it.lightsStateVersion=Qt,it.needsLights&&(ne.ambientLightColor.value=ot.state.ambient,ne.sunLights.value=ot.state.sun,ne.sunLightShadows.value=ot.state.sunShadow,ne.directionalLights.value=ot.state.directional,ne.directionalLightShadows.value=ot.state.directionalShadow,ne.spotLights.value=ot.state.spot,ne.spotLightShadows.value=ot.state.spotShadow,ne.rectAreaLights.value=ot.state.rectArea,ne.ltc_1.value=ot.state.rectAreaLTC1,ne.ltc_2.value=ot.state.rectAreaLTC2,ne.pointLights.value=ot.state.point,ne.pointLightShadows.value=ot.state.pointShadow,ne.hemisphereLights.value=ot.state.hemi,ne.sunShadowMatrix.value=ot.state.sunShadowMatrix,ne.sunShadowCascade.value=ot.state.sunShadowCascade,ne.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,ne.spotLightMatrix.value=ot.state.spotLightMatrix,ne.spotLightMap.value=ot.state.spotLightMap,ne.pointShadowMatrix.value=ot.state.pointShadowMatrix),it.numLightProbeGrids=xs(v.state.lightProbeGridArray),it.currentProgram=Le,it.uniformsList=null,Le}function Pd(I,j,ct,it,ot){let Ft=gt.get(I),Qt=Ft.currentProgram.id+","+it+","+ot,Ot=Ft.programVariants.get(Qt);return Ot===void 0?(Ot=Fs(I,j,ct),Ft.programVariants.set(Qt,Ot)):(Ft.currentProgram=Ot,Ft.uniformsList=null,Ft.outputColorSpace=it,Ft.toneMapping=ot),Ot}function G0(I){if(I.uniformsList===null){let j=I.currentProgram.getUniforms();I.uniformsList=_a.seqWithValue(j.seq,I.uniforms)}return I.uniformsList}function V0(I,j){let ct=gt.get(I);ct.outputColorSpace=j.outputColorSpace,ct.batching=j.batching,ct.batchingColor=j.batchingColor,ct.instancing=j.instancing,ct.instancingColor=j.instancingColor,ct.instancingMorph=j.instancingMorph,ct.skinning=j.skinning,ct.morphTargets=j.morphTargets,ct.morphNormals=j.morphNormals,ct.morphColors=j.morphColors,ct.morphTargetsCount=j.morphTargetsCount,ct.numClippingPlanes=j.numClippingPlanes,ct.numIntersection=j.numClipIntersection,ct.vertexAlphas=j.vertexAlphas,ct.vertexTangents=j.vertexTangents,ct.toneMapping=j.toneMapping}function h1(I,j,ct,it,ot){j.isScene!==!0&&(j=jt),Nt.resetTextureUnits();let Ft=j.fog,Qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial?j.environment:null,Ot=P===null?C.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Ie.workingColorSpace,qt=it.isMeshStandardMaterial||it.isMeshLambertMaterial&&!it.envMap||it.isMeshPhongMaterial&&!it.envMap,le=U.get(it.envMap||Qt,qt),me=it.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Le=!!ct.attributes.tangent&&(!!it.normalMap||it.anisotropy>0),ne=!!ct.morphAttributes.position,Ce=!!ct.morphAttributes.normal,vn=!!ct.morphAttributes.color,an=As;it.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(an=C.toneMapping);let en=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ii=en!==void 0?en.length:0,te=gt.get(it),mi=v.state.lights;if(Ct===!0&&(Gt===!0||I!==G)){let ln=I===G&&it.id===B;mt.setState(it,I,ln)}let $e=!1,Vr=!1;it.version===te.__version?te.needsLights&&te.lightsStateVersion!==mi.state.version||ot.isBatchedMesh&&te.batching===!1||!ot.isBatchedMesh&&te.batching===!0||ot.isBatchedMesh&&te.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&te.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&te.instancing===!1||!ot.isInstancedMesh&&te.instancing===!0||ot.isSkinnedMesh&&te.skinning===!1||!ot.isSkinnedMesh&&te.skinning===!0||ot.isInstancedMesh&&te.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&te.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&te.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&te.instancingMorph===!1&&ot.morphTexture!==null||te.envMap!==le||it.fog===!0&&te.fog!==Ft||te.numClippingPlanes!==void 0&&(te.numClippingPlanes!==mt.numPlanes||te.numIntersection!==mt.numIntersection)||te.vertexAlphas!==me||te.vertexTangents!==Le||te.morphTargets!==ne||te.morphNormals!==Ce||te.morphColors!==vn||te.morphTargetsCount!==ii||te.numLightProbeGrids!==xs(v.state.lightProbeGridArray)?$e=!0:(te.outputColorSpace!==Ot||te.toneMapping!==an)&&(Vr=!0):($e=!0,te.__version=it.version);let si=te.currentProgram;($e===!0||Vr===!0)&&(si=Vr===!0?Pd(it,j,ot,Ot,an):Fs(it,j,ot),H&&it.isNodeMaterial&&H.onUpdateProgram(it,si,te));let sh=!1,mr=!1,Wr=!1,Be=si.getUniforms(),Xn=te.uniforms;if(lt.useProgram(si.program)&&(sh=!0,mr=!0,Wr=!0),it.id!==B&&(B=it.id,mr=!0),sh||G!==I){lt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Be.setValue(L,"projectionMatrix",I.projectionMatrix),Be.setValue(L,"viewMatrix",I.matrixWorldInverse);let Nn=Be.map.cameraPosition;Nn!==void 0&&Nn.setValue(L,ae.setFromMatrixPosition(I.matrixWorld)),wt.logarithmicDepthBuffer&&Be.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(it.isMeshPhongMaterial||it.isMeshToonMaterial||it.isMeshLambertMaterial||it.isMeshBasicMaterial||it.isMeshStandardMaterial||it.isShaderMaterial)&&Be.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),G!==I&&(G=I,mr=!0,Wr=!0)}if(te.needsLights&&(mi.state.sunShadowMap.length>0&&Be.setValue(L,"sunShadowMap",mi.state.sunShadowMap,Nt),mi.state.directionalShadowMap.length>0&&Be.setValue(L,"directionalShadowMap",mi.state.directionalShadowMap,Nt),mi.state.spotShadowMap.length>0&&Be.setValue(L,"spotShadowMap",mi.state.spotShadowMap,Nt),mi.state.pointShadowMap.length>0&&Be.setValue(L,"pointShadowMap",mi.state.pointShadowMap,Nt)),ot.isSkinnedMesh){Be.setOptional(L,ot,"bindMatrix"),Be.setOptional(L,ot,"bindMatrixInverse");let ln=ot.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),Be.setValue(L,"boneTexture",ln.boneTexture,Nt))}ot.isBatchedMesh&&(Be.setOptional(L,ot,"batchingTexture"),Be.setValue(L,"batchingTexture",ot._matricesTexture,Nt),Be.setOptional(L,ot,"batchingIdTexture"),Be.setValue(L,"batchingIdTexture",ot._indirectTexture,Nt),Be.setOptional(L,ot,"batchingColorTexture"),ot._colorsTexture!==null&&Be.setValue(L,"batchingColorTexture",ot._colorsTexture,Nt));let ts=ct.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0)&&T.update(ot,ct,si),(mr||te.receiveShadow!==ot.receiveShadow)&&(te.receiveShadow=ot.receiveShadow,Be.setValue(L,"receiveShadow",ot.receiveShadow)),(it.isMeshStandardMaterial||it.isMeshLambertMaterial||it.isMeshPhongMaterial)&&it.envMap===null&&j.environment!==null&&(Xn.envMapIntensity.value=j.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=IT()),mr){if(Be.setValue(L,"toneMappingExposure",C.toneMappingExposure),te.needsLights&&u1(Xn,Wr),Ft&&it.fog===!0&&At.refreshFogUniforms(Xn,Ft),At.refreshMaterialUniforms(Xn,it,ht,Mt,v.state.transmissionRenderTarget[I.id]),te.needsLights&&te.numLightProbeGrids>0){let ln=_,Nn=0;for(let _s of v.state.lightProbeGridArray)_s.texture!==null&&(ln.textures[Nn]=_s.texture,ln.min[Nn]=_s.boundingBox.min,ln.max[Nn]=_s.boundingBox.max,ln.resolution[Nn]=_s.resolution,ln.intensity[Nn]=_s.intensity,Nn++);for(let _s in ln)ln[_s].length=Nn;Xn.probesSH.value=ln.textures,Xn.probesMin.value=ln.min,Xn.probesMax.value=ln.max,Xn.probesResolution.value=ln.resolution,Xn.probesIntensity.value=ln.intensity}_a.upload(L,G0(te),Xn,Nt)}if(it.isShaderMaterial&&it.uniformsNeedUpdate===!0&&(_a.upload(L,G0(te),Xn,Nt),it.uniformsNeedUpdate=!1),it.isSpriteMaterial&&Be.setValue(L,"center",ot.center),Be.setValue(L,"modelViewMatrix",ot.modelViewMatrix),Be.setValue(L,"normalMatrix",ot.normalMatrix),Be.setValue(L,"modelMatrix",ot.matrixWorld),it.uniformsGroups!==void 0){let ln=it.uniformsGroups;for(let Nn=0,_s=ln.length;Nn<_s;Nn++){let X0=ln[Nn];rt.update(X0,si),rt.bind(X0,si)}}return si}function u1(I,j){I.ambientLightColor.needsUpdate=j,I.sunLights.needsUpdate=j,I.sunLightShadows.needsUpdate=j,I.directionalLights.needsUpdate=j,I.directionalLightShadows.needsUpdate=j,I.pointLights.needsUpdate=j,I.pointLightShadows.needsUpdate=j,I.spotLights.needsUpdate=j,I.spotLightShadows.needsUpdate=j,I.rectAreaLights.needsUpdate=j,I.hemisphereLights.needsUpdate=j}function f1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return et},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(I,j,ct){let it=gt.get(I);it.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,it.__autoAllocateDepthBuffer===!1&&(it.__useRenderToTexture=!1),gt.get(I.texture).__webglTexture=j,gt.get(I.depthTexture).__webglTexture=it.__autoAllocateDepthBuffer?void 0:ct,it.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,j){let ct=gt.get(I);ct.__webglFramebuffer=j,ct.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(I,j=0,ct=0){P=I,et=j,R=ct;let it=null,ot=!1,Ft=!1;if(I){let Ot=gt.get(I);if(Ot.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(L.FRAMEBUFFER,Ot.__webglFramebuffer),F.copy(I.viewport),Y.copy(I.scissor),$=I.scissorTest,lt.viewport(F),lt.scissor(Y),lt.setScissorTest($),B=-1;return}else if(Ot.__webglFramebuffer===void 0)Nt.setupRenderTarget(I);else if(Ot.__hasExternalTextures)Nt.rebindTextures(I,gt.get(I.texture).__webglTexture,gt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let me=I.depthTexture;if(Ot.__boundDepthTexture!==me){if(me!==null&&gt.has(me)&&(I.width!==me.image.width||I.height!==me.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Nt.setupDepthRenderbuffer(I)}}let qt=I.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(Ft=!0);let le=gt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(le[j])?it=le[j][ct]:it=le[j],ot=!0):I.samples>0&&Nt.useMultisampledRTT(I)===!1?it=gt.get(I).__webglMultisampledFramebuffer:Array.isArray(le)?it=le[ct]:it=le,F.copy(I.viewport),Y.copy(I.scissor),$=I.scissorTest}else F.copy(Bt).multiplyScalar(ht).round(),Y.copy(Kt).multiplyScalar(ht).round(),$=re;if(ct!==0&&(it=z),lt.bindFramebuffer(L.FRAMEBUFFER,it)&&lt.drawBuffers(I,it),lt.viewport(F),lt.scissor(Y),lt.setScissorTest($),ot){let Ot=gt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ot.__webglTexture,ct)}else if(Ft){let Ot=j;for(let qt=0;qt<I.textures.length;qt++){let le=gt.get(I.textures[qt]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+qt,le.__webglTexture,ct,Ot)}}else if(I!==null&&ct!==0){let Ot=gt.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ot.__webglTexture,ct)}B=-1};function W0(I){let j=gt.get(I);return(j.__readFormat!==I.format||j.__readType!==I.type)&&(j.__readFormat=I.format,j.__readType=I.type,j.__formatReadable=wt.textureFormatReadable(I.format),j.__typeReadable=wt.textureTypeReadable(I.type)),j}this.readRenderTargetPixels=function(I,j,ct,it,ot,Ft,Qt,Ot=0){if(!(I&&I.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt]),Array.isArray(qt)&&(qt=qt[0]),qt){let le=lt.getBoundFramebuffer(L.READ_FRAMEBUFFER);lt.bindFramebuffer(L.READ_FRAMEBUFFER,qt);try{let me=I.textures[Ot],Le=me.format,ne=me.type;I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot);let Ce=W0(me);if(Ce.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=I.width-it&&ct>=0&&ct<=I.height-ot&&L.readPixels(j,ct,it,ot,Z.convert(Le),Z.convert(ne),Ft)}finally{lt.bindFramebuffer(L.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(I,j,ct,it,ot,Ft,Qt,Ot=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Qt!==void 0&&(qt=qt[Qt]),Array.isArray(qt)&&(qt=qt[0]),qt)if(j>=0&&j<=I.width-it&&ct>=0&&ct<=I.height-ot){let le=lt.getBoundFramebuffer(L.READ_FRAMEBUFFER);lt.bindFramebuffer(L.READ_FRAMEBUFFER,qt);let me=I.textures[Ot],Le=me.format,ne=me.type;I.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Ot);let Ce=W0(me);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,vn),L.bufferData(L.PIXEL_PACK_BUFFER,Ft.byteLength,L.STREAM_READ),L.readPixels(j,ct,it,ot,Z.convert(Le),Z.convert(ne),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(L.READ_FRAMEBUFFER,le);let an=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await gx(L,an,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,vn),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ft),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(vn),L.deleteSync(an),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,j=null,ct=0){let it=Math.pow(2,-ct),ot=Math.floor(I.image.width*it),Ft=Math.floor(I.image.height*it),Qt=j!==null?j.x:0,Ot=j!==null?j.y:0;Nt.setTexture2D(I,0),lt.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,ct,0,0,Qt,Ot,ot,Ft),lt.unbindTexture()},this.copyTextureToTexture=function(I,j,ct=null,it=null,ot=0,Ft=0){let Qt,Ot,qt,le,me,Le,ne,Ce,vn,an=I.isCompressedTexture?I.mipmaps[Ft]:I.image;if(ct!==null)Qt=ct.max.x-ct.min.x,Ot=ct.max.y-ct.min.y,qt=ct.isBox3?ct.max.z-ct.min.z:1,le=ct.min.x,me=ct.min.y,Le=ct.isBox3?ct.min.z:0;else{let Be=Math.pow(2,-ot);Qt=Math.floor(I.width*Be),Ot=Math.floor(I.height*Be),I.isDataArrayTexture?qt=an.depth:I.isData3DTexture?qt=Math.floor(an.depth*Be):qt=1,le=0,me=0,Le=0}it!==null?(ne=it.x,Ce=it.y,vn=it.z):(ne=0,Ce=0,vn=0);let en=Z.convert(j.format),ii=Z.convert(j.type),te;j.isData3DTexture?(Nt.setTexture3D(j,0),te=L.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(Nt.setTexture2DArray(j,0),te=L.TEXTURE_2D_ARRAY):(Nt.setTexture2D(j,0),te=L.TEXTURE_2D),lt.activeTexture(L.TEXTURE0),lt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,j.flipY),lt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),lt.pixelStorei(L.UNPACK_ALIGNMENT,j.unpackAlignment);let mi=lt.getParameter(L.UNPACK_ROW_LENGTH),$e=lt.getParameter(L.UNPACK_IMAGE_HEIGHT),Vr=lt.getParameter(L.UNPACK_SKIP_PIXELS),si=lt.getParameter(L.UNPACK_SKIP_ROWS),sh=lt.getParameter(L.UNPACK_SKIP_IMAGES);lt.pixelStorei(L.UNPACK_ROW_LENGTH,an.width),lt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,an.height),lt.pixelStorei(L.UNPACK_SKIP_PIXELS,le),lt.pixelStorei(L.UNPACK_SKIP_ROWS,me),lt.pixelStorei(L.UNPACK_SKIP_IMAGES,Le);let mr=I.isDataArrayTexture||I.isData3DTexture,Wr=j.isDataArrayTexture||j.isData3DTexture;if(I.isDepthTexture){let Be=gt.get(I),Xn=gt.get(j),ts=gt.get(Be.__renderTarget),ln=gt.get(Xn.__renderTarget);lt.bindFramebuffer(L.READ_FRAMEBUFFER,ts.__webglFramebuffer),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Nn=0;Nn<qt;Nn++)mr&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(I).__webglTexture,ot,Le+Nn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,gt.get(j).__webglTexture,Ft,vn+Nn)),L.blitFramebuffer(le,me,le+Qt,me+Ot,ne,Ce,ne+Qt,Ce+Ot,L.DEPTH_BUFFER_BIT,L.NEAREST);lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||gt.has(I)){let Be=gt.get(I),Xn=gt.get(j);lt.bindFramebuffer(L.READ_FRAMEBUFFER,V),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,J);for(let ts=0;ts<qt;ts++)mr?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Be.__webglTexture,ot,Le+ts):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Be.__webglTexture,ot),Wr?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Xn.__webglTexture,Ft,vn+ts):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Xn.__webglTexture,Ft),ot!==0?L.blitFramebuffer(le,me,le+Qt,me+Ot,ne,Ce,ne+Qt,Ce+Ot,L.COLOR_BUFFER_BIT,L.NEAREST):Wr?L.copyTexSubImage3D(te,Ft,ne,Ce,vn+ts,le,me,Qt,Ot):L.copyTexSubImage2D(te,Ft,ne,Ce,le,me,Qt,Ot);lt.bindFramebuffer(L.READ_FRAMEBUFFER,null),lt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Wr?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(te,Ft,ne,Ce,vn,Qt,Ot,qt,en,ii,an.data):j.isCompressedArrayTexture?L.compressedTexSubImage3D(te,Ft,ne,Ce,vn,an.width,an.height,qt,en,an.data):L.texSubImage3D(te,Ft,ne,Ce,vn,Qt,Ot,qt,en,ii,an):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ft,ne,Ce,Qt,Ot,en,ii,an.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ft,ne,Ce,an.width,an.height,en,an.data):L.texSubImage2D(L.TEXTURE_2D,Ft,ne,Ce,Qt,Ot,en,ii,an);lt.pixelStorei(L.UNPACK_ROW_LENGTH,mi),lt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,$e),lt.pixelStorei(L.UNPACK_SKIP_PIXELS,Vr),lt.pixelStorei(L.UNPACK_SKIP_ROWS,si),lt.pixelStorei(L.UNPACK_SKIP_IMAGES,sh),Ft===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&L.generateMipmap(te),lt.unbindTexture()},this.initRenderTarget=function(I){gt.get(I).__webglFramebuffer===void 0&&Nt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Nt.setTextureCube(I,0):I.isData3DTexture?Nt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Nt.setTexture2DArray(I,0):Nt.setTexture2D(I,0),lt.unbindTexture()},this.resetState=function(){et=0,R=0,P=null,lt.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ie._getUnpackColorSpace()}};var Hi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var k=n=>document.querySelector(n),Tt=(n,t,e)=>Math.max(t,Math.min(e,n)),Pe=(n,t,e)=>n+(t-n)*e,Ne=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),pt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},em=new Map;function mf(n,t){let e=n+JSON.stringify(t||{});return em.has(e)||em.set(e,new ci({color:n,flatShading:!0,...t})),em.get(e)}function fi(n,t,e,i,s=0,r=0,o=0,a){let l=new ee(new Sn(n,t,e),mf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function s_(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var r_=n=>{let t=new os(n);return t.colorSpace=Rn,new be({map:t})},o_="#10141c",a_="#ffffff";function ba(n,t,e,i=o_,s=a_){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),s_(r.getContext("2d"),0,0,r.height,n,i,s),new ee(new qn(t,e),r_(r))}function gf(n){let t=new ee(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function l_(){let n=new Map,t=[];return{sign(e,i,s,r=o_,o=a_){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ee(new qn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())s_(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=r_(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function fn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Cn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var nm=null;function ji(){if(nm)return nm;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),nm=new os(n)}function Nr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new ve;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=c_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][d]);let m=c_(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function c_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?vi:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){let y=h.getComponent(d,m);a.setComponent(d+f,m,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var PT=new Float64Array(1),RC=new Int32Array(PT.buffer);var Je={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},u_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},LT={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},sm=n=>n==="lesson"?LT:u_[n],Gn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],DT={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},NT={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function uo(n){let t=NT[n]||"rain",e=Je[n],i=DT[t],s=e.dim?.6:1,r=(o,a)=>new bt(o).lerp(new bt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new bt(o).lerp(new bt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new bt(e.ground).lerp(new bt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var f_="2027-01-08",im=9;function UT(n){let t=Math.round((Date.parse(n)-Date.parse(f_))/864e5),e=Math.floor(t/im),i=r=>{let o=fn(Cn("places "+r)),a=Object.keys(Je).slice(0,im),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%im]}function fc(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=Gn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=f_&&!isNaN(Date.parse(n)),r=s||/^practice-.{6}/.test(n),o=fn(Cn(n))(),a=Object.keys(Je).slice(0,i?3:r?9:7),l=s?UT(n):a[Math.floor(o*a.length)],c=fn(Cn(n+"name")),[h,f]=Je[l].names,d=g=>g[Math.floor(c()*g.length)],u=`${d(h)} ${d(f)}`,m=Object.keys(u_),y=i?"classic":m[Math.floor(c()*m.length)];return{name:u,place:l,layout:y,old:i,mirror:!1,storm:!i&&c()<.2,base:n}}function ie(n){return Nr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new bt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new Qe(h,3)),a}))}var Jt=(n,t,e,i=7)=>new ei(n,t,e,i),ze=(n,t,e=8)=>new Tr(n,t,e),Lt=(n,t,e)=>new Sn(n,t,e),Li=(n,t=0)=>new Ki(n,t),Ks=(n,t)=>{let e=new Un(n,10,5);return e.scale(1,t/n*2,1),e},h_=(n,t,e,i)=>{let s=new Tr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},FT=(n,t,e)=>{let i=new Ci([new vt(-n/2,0),new vt(n/2,0),new vt(0,t)]),s=new Xs(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},OT=()=>{let n=new Ci([new vt(-2.1,0),new vt(.2,0),new vt(.2,5.6)]),t=new Xs(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Ps=new be({vertexColors:!0}),Qi=n=>{let t=ie(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},xf={woods:()=>[ie([[Jt(.3,.45,2),7030572,0,1],[ze(2.7,3.6),2256956,0,3.3],[ze(2.1,3.2),2918471,0,4.9],[ze(1.4,2.6),4629589,0,6.4]]),ie([[Jt(.28,.4,2.6),7030572,0,1.3],[new Ki(2.1,0),6989882,0,3.9],[new Ki(1.5,0),9223234,1.1,4.8],[new Ki(1.3,0),5216828,-1.2,3.4]]),ie([[new $n(1.5),9147012,0,.6]])],desert:()=>[ie([[Jt(.55,.65,5,8),4160850,0,2.5],[new Un(.55,8,4),4160850,0,5],[Jt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Jt(.36,.36,1.8),4951388,1.6,3.2],[new Un(.36,7,4),4951388,1.6,4.1],[Jt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Jt(.33,.33,1.3),4951388,-1.35,3.8]]),ie([[Jt(1.9,2.4,3.2,7),11558975,0,1.6],[Jt(1.4,1.75,2.2,7),12875082,.2,4.2],[Jt(1.1,1.3,.7,7),9324084,.2,5.6]]),ie([[new $n(1.6),11888703,0,.5],[new $n(.8),13206614,1.7,.2]])],highlands:()=>[ie([[Jt(.25,.35,1.4),5917252,0,.7],[ze(2.2,4.2,7),3036240,0,3],[ze(1.6,3.2,7),3893344,0,4.9],[ze(.95,2,7),15922943,0,6.2]]),ie([[ze(2.6,4.6,5),7831708,0,2.3],[ze(1.15,2,5),16054271,0,3.75]]),ie([[new $n(1.7),9410476,0,.6],[new $n(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Jt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([h_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ie([...n,...t,[Li(.26),7031340,e(6)-.3,7.45,.2],[Li(.26),7031340,e(6)+.15,7.4,-.25]]),ie([[Li(1.3,1),5085768,0,.7],[Li(1,1),7189070,1.1,.5],[Li(.3),16740241,.3,1.9,.5],[Li(.26),16765788,1.3,1.4,.3],[Li(.26),16740241,-.6,1.5,-.6]]),ie([[new $n(1.4),13218956,0,.4],[new $n(.8),14469538,1.4,.1]])]},city:()=>[ie([[Lt(1.8,.8,1.8),5857656,0,.4],[Jt(.16,.2,2.4,6),5522236,0,1.9],[Li(1.35,1),4164188,0,3.8],[Li(.9,1),5217644,.8,4.5]]),ie([[Jt(.12,.16,6,6),3817560,0,3],[Lt(.5,3.2,1.5),1448492,0,5.2]]),ie([[Lt(3.2,1.1,1.3),5660280,0,.5],[Lt(3.4,.2,1.5),8094882,0,1.1]]),Qi([[Lt(.6,2.7,.12),16727972,0,5.2,.55],[Lt(.6,2.7,.12),3135743,0,5.2,-.55],[Lt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ie([[Jt(.26,.42,2.8,6),5980216,0,1.4],[Li(1.9,1),15967936,0,3.9],[Li(1.4,1),16368597,1.4,4.3,.4],[Li(1.35,1),15239854,-1.4,3.6,-.3],[Li(1.1,1),16504803,.1,5.2,-.5]]),ie([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Jt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[ze(.55,1.5,4),9420894,t*1.2,i,e],[ze(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ie([[Lt(1,.3,1),10133664,0,.15],[Jt(.2,.26,1.1,6),9080976,0,.8],[Lt(.8,.16,.8),10133664,0,1.4],[Lt(.14,.5,.14),9080976,.27,1.7,.27],[Lt(.14,.5,.14),9080976,-.27,1.7,.27],[Lt(.14,.5,.14),9080976,.27,1.7,-.27],[Lt(.14,.5,.14),9080976,-.27,1.7,-.27],[ze(.85,.5,4),8225924,0,2.2]]),null,Qi([[Lt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ie([[Jt(.16,.4,4.6,6),2826790,0,2.3],[Jt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Jt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Jt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ie([[Jt(.85,.95,4.6,6),4866896,0,2.3],[Jt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Jt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Jt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ie([[new $n(1.5),3813432,0,.5],[new $n(.75),4865092,1.6,.2]]),null,Qi([[Ks(2.5,.14),16734740,.3,.02],[Ks(1.5,.2),16752688,.5,.03]])],moon:()=>[ie([[new $n(1.7),9277854,0,.7],[new $n(1.05),10725299,1.9,.35,.5],[new $n(.7),7633030,-1.5,.25,.9]]),ie([[ze(.7,3.4,5),5925532,0,1.6],[ze(.5,2.3,5),7044272,.8,1,.3,-.35],[ze(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new $n(.9),7633030,0,.1,.6]]),ie([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[ze(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Ks(2.6,.1),5001310,0,.12]]),Qi([[ze(.3,1.45,5),8381439,0,2.62],[ze(.2,.9,5),12033023,1.16,1.95,.3,-.35],[ze(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ie([[Jt(.34,.75,6.4,7),6967094,0,3.2],[ze(1,1.3,5),5915184,.4,.5,.3],[Ks(3.4,1),2323514,0,6.6],[Ks(2.6,.9),3117128,.7,7.6,.4],[Ks(1.7,.8),5615694,-.4,8.5,-.3],[Jt(.05,.05,3,4),5216828,2.2,5,.6],[Jt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Jt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ie([[Jt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[h_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[ze(.24,.9,5),16734794,0,2.7]]),ie([[Lt(1.5,1.1,1.5),10132614,0,.5],[Jt(.55,.62,2.6,8),11184527,.1,2.2],[Lt(1.4,.4,1.4),9145976,.1,3.6],[Lt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Ks(.95,.2),6266954,.1,3.82],[Ks(.8,.16),6266954,1.8,.72,.5]])]},_f={woods:()=>({solid:ie([[Jt(2.1,3.3,13,8),15327954,0,6.5],[Jt(2.5,2.5,.5,8),8016440,0,12.8],[ze(2.6,3,8),10829871,0,14.6],[Lt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Lt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Lt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ie([[Jt(3.4,5,10,8),11031866,0,5],[Jt(2.2,3,6,8),12875082,0,13],[new $n(4.2),11558975,.4,19],[Jt(4.6,6,8,9),12083778,11,4,-3],[Jt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ie([[Lt(9,4,7),8015412,0,2],[Lt(9.2,.5,7.2),6109734,0,4.1],[FT(10.4,3.6,8.6),15922943,0,4.3],[Lt(1.1,3.4,1.1),7171964,2.8,7,-1],[Lt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Qi([[Lt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Lt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ie([[Jt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Jt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Jt(2.3,2.3,.4,12),3095116,0,18.4],[ze(1.7,1.7,12),13184820,0,21.4]]),glow:Qi([[Jt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ie([[new Fn(13,.35,6,40),8423592,0,17],[Lt(1,19,1),5857656,-4,8.6,1.6,-.42],[Lt(1,19,1),5857656,4,8.6,1.6,.42],[Lt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Lt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Qi([[new Fn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Lt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ie([[Lt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Lt(t,2.4,t),n%2?15852752:15325376,0,e],[ze(t*1.06,1.3,4),4020840,0,e+1.75],[Lt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Jt(.1,.16,3,5),14066748,0,18]]),glow:Qi([0,1,2,3].map(n=>[Lt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ie([[ze(4.6,22,6),3090224,0,10.5],[ze(3.4,14,6),3879484,5.6,6.6,1.5],[ze(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Qi([[Ks(7.4,.3),16734740,.6,.1,.6],[Lt(.34,7,.3),16742946,.7,5,3.05,.12],[Lt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ie([[new Un(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Jt(6.3,6.6,1.2,14),9146790,0,.4],[new Un(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Jt(3.8,4,1,12),9146790,9.4,.3,1.5],[Jt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Un(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Jt(3,3.2,.9,12),9146790,-8.6,.3,2],[Jt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Jt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Lt(2.6,.16,.16),10133942,-3,11.5,-6.5],[Jt(.25,.35,5,6),10133942,12.6,2.5,-5],[Jt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:Qi([...[-2,-1,0,1,2].map(n=>[Lt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Lt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Lt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Li(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ie([...[0,1,2,3,4].map(n=>[Lt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Lt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Lt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Lt(4.6,3.4,4.2),10132614,0,16.6],[Lt(5.4,.7,5),11907993,0,18.6],[Lt(1.6,2.4,.3),3095092,0,16.2,2.1],[Jt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Jt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:Qi([[ze(.5,1.3,6),16752688,-4.6,2.3,12],[ze(.5,1.3,6),16752688,4.6,2.3,12],[Lt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},d_=()=>ie([[Lt(1.6,.7,4.6),16250094,0,.3],[Lt(1.7,.2,4.7),3108804,0,.62],[Jt(.07,.09,6.4,5),9071176,0,3.8,.3],[OT(),16777215,0,1]]);function p_(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=fn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new os(n);r.wrapS=r.wrapT=vr,r.colorSpace=Rn;let o=Object.assign(new ci({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new Sn(l,c+24,h),d=f.attributes.uv,u=f.attributes.normal;for(let y=0;y<d.count;y++)d.setXY(y,u.getY(y)?.01:d.getX(y)*l/16,u.getY(y)?.01:d.getY(y)*(c+24)/32);f.translate(0,c/2-12,0);let m=y=>Qi([[Lt(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Lt(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Lt(.3,.35,h+.5),y,l/2+.1,c-.6],[Lt(.3,.35,h+.5),y,-l/2-.1,c-.6],[Lt(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(m)}})}var de=8,hn=2,Sa=X,rm=200,Zn=(n,t)=>n.bank*Tt(t,-de-1,de+1),m_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function BT(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=fn(7),s=o=>(o+de)/(de*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new os(t);return r.wrapS=r.wrapT=vr,r.colorSpace=Rn,r}var js=BT(),fo=new Ii({color:14673132,metalness:.8,roughness:.38,side:Ve}),En=new ci({vertexColors:!0,flatShading:!0}),om=new be({color:new bt(16767392).multiplyScalar(2.4)});function am(n,t){let e=new De,i=y=>Object.assign(y,{userData:{own:!0}}),s=new Un(760,32,40),r=[],o=new bt,[a,l,c]=n.sky.map(y=>new bt(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let g=h.getY(y);g<110?o.lerpColors(c,l,Tt(g/110,0,1)):o.lerpColors(l,a,Tt((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new ee(s,i(new be({vertexColors:!0,side:On,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new Sa(190,115,600),d=new Ri(i(new yi({map:ji(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Bn,depthWrite:!1})));d.position.copy(f),d.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(d);let u=new ee(new wr(30,32),i(new be({color:new bt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let g=y/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,S=new Ri(i(new yi({map:ji(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(g)*x,M,Math.cos(g)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let y=[];for(let M=0;M<260;M++){let S=t()*Math.PI*2,_=.25+t()*1.2,w=740;y.push(Math.sin(S)*Math.cos(_)*w,Math.sin(_)*w,Math.cos(S)*Math.cos(_)*w)}let g=new ve;g.setAttribute("position",new Zt(y,3));let x=new Er(g,i(new Vs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let g=y.getContext("2d"),x=fn(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let w=0;w<9;w++){g.fillStyle=w%3?"#4fa564":"#c2a765",g.beginPath();let v=x()*256,p=x()*256;for(let b=0;b<9;b++){let D=b/9*6.283,C=14+x()*32;g.lineTo(v+Math.cos(D)*C*1.3,p+Math.sin(D)*C)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let w=0;w<16;w++){g.lineWidth=3+x()*8;let v=x()*256,p=x()*256;g.beginPath(),g.moveTo(v,p),g.quadraticCurveTo(v+24,p-10,v+30+x()*44,p+4),g.stroke()}let M=g.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=M,g.fillRect(0,0,256,256);let S=new os(y);S.colorSpace=Rn;let _=new Ri(Object.assign(new yi({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));_.position.set(-190,205,610),_.scale.setScalar(150),e.add(_)}if(n.peak){let{x:y,r:g,h:x,color:M,top:S,glow:_}=n.peak,w=.72,v=C=>new bt(C).lerp(c,_?.14:.32),p=(C,N,H,z,V,J=1)=>{let et=new ee(new ei(N,C,z-H,18,1,!0),i(new be({color:_&&J>1?new bt(V).multiplyScalar(J):v(V),fog:!1})));et.position.set(y,(H+z)/2-45,590),e.add(et)},b=_?26:8,D=C=>g+(b-g)*(1-(1-C)**1.7);for(let C=0;C<6;C++)p(D(C/6),D((C+1)/6),x*C/6,x*(C+1)/6,!_&&(C+1)/6>w?S:M);if(_){p(b-1,b-5,x-1,x+3,S,2.4);let C=new Ri(i(new yi({map:ji(),color:S,fog:!1,transparent:!0,opacity:.55,blending:Bn,depthWrite:!1})));C.position.set(y,x-30,560),C.scale.set(230,170,1),e.add(C)}}function m(y,g,x,M){let S=[],_=[],w=[],v=[],b=(z,V,J,et)=>{S.push(Math.sin(z)*J,V,Math.cos(z)*J),_.push(et.r,et.g,et.b)};for(let z=0;z<84;z++){let V=z/84*Math.PI*2,J=V+Math.PI*2/84*(.7+t()*.3),et=g*(.3+t()**2*.7)-25;b(V,-70,y,M),b(J,-70,y,M),b(J,et,y,x),b(V,-70,y,M),b(J,et,y,x),b(V,et,y,x);for(let R=0;R<9;R++){let P=V+(J-V)*(.12+t()*.76),B=-20+t()*(et+14);if(B>et-5)continue;w.push(Math.sin(P)*(y-3),B,Math.cos(P)*(y-3));let G=new bt(t()<.7?16765066:t()<.5?8378623:16748496);v.push(G.r,G.g,G.b)}}let D=new ve;D.setAttribute("position",new Zt(S,3)),D.setAttribute("color",new Zt(_,3));let C=new ee(D,i(new be({vertexColors:!0,fog:!1,side:Ve})));C.frustumCulled=!1,e.add(C);let N=new ve;N.setAttribute("position",new Zt(w,3)),N.setAttribute("color",new Zt(v,3));let H=new Er(N,i(new Vs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));H.frustumCulled=!1,e.add(H)}return n.hills.forEach((y,g)=>{let x=660-g*55,M=96,S=[],_=[],w=new bt(y).lerp(c,[.5,.28,.08][g]),v=n.patchName==="ice"?new bt(16180978).lerp(c,[.35,.2,.05][g]):null,p=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return m(x,p,w,w.clone().lerp(c,.3));for(let N=0;N<M;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*p*(.75+.25*Math.sin(N*.37+g*2)));for(let N=0;N<M;N++){let H=N/M*Math.PI*2,z=(N+1)/M*Math.PI*2,V=b[N],J=b[(N+1)%M],et=(F,Y)=>[Math.sin(F)*x,Y,Math.cos(F)*x],R=(F,Y)=>F.forEach(($,q)=>{S.push(...$),_.push(Y[q].r,Y[q].g,Y[q].b)}),P=w.clone().lerp(c,.35);R([et(H,-70),et(z,-70),et(z,J-25)],[P,P,w]),R([et(H,-70),et(z,J-25),et(H,V-25)],[P,w,w]);let B=b[(N+M-1)%M],G=z-H;if(v&&V>p*.62&&V>=B&&V>=J){let F=(Y,$)=>[Math.sin(Y)*(x-2),$,Math.cos(Y)*(x-2)];R([F(H,V-25),F(H-G*.55,V+(B-V)*.55-25),F(H+G*.55,V+(J-V)*.55-25)],[v,v,v])}}let D=new ve;D.setAttribute("position",new Zt(S,3)),D.setAttribute("color",new Zt(_,3));let C=new ee(D,i(new be({vertexColors:!0,fog:!1,side:Ve})));C.frustumCulled=!1,e.add(C)}),e}function kT(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([om,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new X;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let d=h.material.color,u=f.attributes.position.count,m=new Float32Array(u*3);for(let g=0;g<u;g++)m.set([d.r,d.g,d.b],g*3);f.setAttribute("color",new Qe(m,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let d=new ee(Nr(f),En);d.castShadow=!0,h.add(d),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),d=f.id+"|"+h.material.id;c.has(d)||c.set(d,{into:f,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:d}of c.values())h.add(new ee(Nr(d),f)),d.forEach(u=>u.dispose())}function lm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==js&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function g_(n,t){let e=[new Sa(0,0,-60),new Sa(0,0,0),new Sa(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Tt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Tt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var x_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},__=391;function y_(n){let{base:t,layout:e,mirror:i}=fc(n),s=fn(Cn(t));for(let r=0;r<__;r++)s();return x_(g_(s,sm(e)),i)}function v_(n,t,e){lm(n,e);let i=new De,s=new De;i.add(s),n.add(i);let r=new Map,o=(T,O=i)=>{let W=(O===s?"x":"w")+Math.floor(T/rm);if(!r.has(W)){let Z=new De;Z.userData.z=(Math.floor(T/rm)+.5)*rm,O.add(Z),r.set(W,Z)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:f,storm:d,base:u}=fc(t),m=d?uo(l):Je[l],y=sm(c),g=fn(Cn(u)),x=fn(Cn(u+"scenery")),M=fn(Cn(u+"features"));for(let T=0;T<__;T++)g();let S=am(m,x);n.add(S),n.fog=new Kr(m.fog,m.haze||.0023);let _=x_(g_(g,y),f),w=new ha(_,!1,"centripetal"),v=Math.floor(w.getLength()/hn),p=[];for(let T=0;T<=v;T++){let O=T/v,W=w.getPointAt(O),Z=w.getTangentAt(O).setY(0).normalize();p.push({pos:W,t:Z,r:new Sa(Z.z,0,-Z.x),patch:!1,lift:0,curve:0,bank:0})}for(let T=3;T<v-3;T++)p[T].curve=Ne(Math.atan2(p[T-3].t.x,p[T-3].t.z),Math.atan2(p[T+3].t.x,p[T+3].t.z))/(6*hn);let b=24,D=v-40,C=D-b,N=T=>Math.floor(b+C*T);for(let T=0;T<6&&!y.plain;T++){let O=N(.08+T*.15+g()*.05);for(let W=O;W<O+30;W++)p[W]&&(p[W].patch=!0)}for(let T=0;T<y.ramps;T++){let O=N(.14+T*.9/y.ramps+g()*.03);for(let W=0;W<8;W++)p[O+W].lift=2.6*(W+1)/8}p.forEach(T=>T.y=T.pos.y+T.lift);let H=[1,2,3,4].map(T=>N(T/5)+10),z=[];for(let T=0;T<60&&!h&&z.length<y.tunnels;T++){let O=N(.07+M()*.8),W=O+34+Math.floor(M()*26);if(!(W>D-40||H.some(Z=>Z>O-10&&Z<W+10)||z.some(Z=>O<Z.b+70&&W>Z.a-70))&&!p.slice(O-14,W+20).some(Z=>Z.lift||Math.abs(Z.curve)>.02)){z.push({a:O,b:W});for(let Z=O;Z<=W;Z++)p[Z].tunnel=!0}}let V=(T,O=0)=>z.some(W=>T>W.a-O&&T<W.b+O),J=[];if(m.river)for(let T=0;T<4;T++){let O=N(.03+T*.24+M()*.05);J.push({from:O,to:Math.min(v-4,O+70+Math.floor(M()*70)),side:M()<.5?1:-1})}let et=(T,O,W)=>W>12&&W<24&&J.some(Z=>Z.side===O&&T>Z.from-3&&T<Z.to+3),R=(T,O)=>T.map((W,Z)=>{let nt=0,rt=0;for(let Et=Math.max(0,Z-O);Et<=Math.min(v,Z+O);Et++)nt+=T[Et],rt++;return nt/rt}),P=R(p.map(T=>T.curve),8).map((T,O)=>p.slice(Math.max(0,O-6),O+12).some(W=>W.lift)||O<b+10?0:Tt(-T*6.5,-.12,.12));R(P,5).forEach((T,O)=>p[O].bank=T);let B=(T,O,W,Z,nt,rt,Et,xt=!0,zt=0,Vt=v)=>{let Ut=[],pe=[],rn=[],Tn=new bt,pr=Et===js;for(let ge=zt;ge<Vt;ge++){let on=p[ge],Xe=p[ge+1],_n=(Wn,xs,Fs)=>[Wn.pos.x+Wn.r.x*xs,(rt&&!(Xe.lift<on.lift)?Wn.y:Wn.pos.y)+Zn(Wn,xs)+Fs,Wn.pos.z+Wn.r.z*xs],yn=[_n(on,T,W),_n(on,O,Z),_n(Xe,O,Z),_n(on,T,W),_n(Xe,O,Z),_n(Xe,T,W)];Tn.set(nt(ge));for(let Wn of yn)Ut.push(...Wn),pe.push(Tn.r,Tn.g,Tn.b);let Dn=ge*hn/(de*2),Ni=(ge+1)*hn/(de*2);rn.push(0,Dn,1,Dn,1,Ni,0,Dn,1,Ni,0,Ni)}let qi=new ve;qi.setAttribute("position",new Zt(Ut,3)),qi.setAttribute("color",new Zt(pe,3)),qi.setAttribute("uv",new Zt(rn,2)),qi.computeVertexNormals();let _e=new ee(qi,Et?.isMaterial?Et:Object.assign(new ci({vertexColors:!0,side:Ve,map:pr?js:null}),{userData:{own:!pr}}));pr&&(_e.material.userData.own=!0),_e.receiveShadow=xt,_e.frustumCulled=!1,i.add(_e)},G=m.storm==="rain"?Object.assign(new Ii({vertexColors:!0,side:Ve,map:js,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,F=T=>G?new bt(T).multiplyScalar(.62):T;B(de,-de,0,0,T=>F(p[T].lift?4033535:p[T].patch?m.patch:m.road),!0,G||js),B(.16,-.16,.03,.03,T=>T%6<3&&!p[T].patch&&!p[T].lift?16774872:p[T].patch?m.patch:m.road,!0);for(let T of[-1,1]){let O=(Z,nt,rt,Et,xt,zt=!0)=>T>0?B(nt,Z,Et,rt,xt,zt):B(-Z,-nt,rt,Et,xt,zt);O(de-.5,de-.2,.035,.035,Z=>p[Z].patch?m.patch:15922423);let W=Z=>Z%2?16250094:14689836;O(de-.05,de+.2,.02,.18,W),O(de+.2,de+.62,.18,.18,W),O(de+.62,de+.82,.18,0,W),O(de+.82,de+1.3,-.02,-.02,()=>3948359),O(de+1.3,26,-.05,-3,()=>m.ground,!1),O(26,80,-3,-28,()=>m.ground,!1),O(80,130,-28,-52,()=>m.ground,!1);for(let[Z,nt]of[[.42,.62],[.74,.94]])B(T*(de+.98),T*(de+.98),Z,nt,()=>16777215,!0,fo,!1)}let Y=m.sea&&Object.assign(new no({color:m.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),$=new ee(new qn(6e3,6e3),Y||mf(m.ground));$.rotation.x=-Math.PI/2,$.position.set(0,m.sea?m.sea.y:-58,1200),$.userData.keep=!0,i.add($);let q=T=>Object.assign(new be({color:new bt(m.river.color).multiplyScalar(m.river.glow*T),side:Ve}),{userData:{own:!0}});for(let{from:T,to:O,side:W}of J){let Z=nt=>-.05-(nt-de-1.3)/16.7*2.95;B(W*14.5,W*21.5,Z(14.5)+.06,Z(21.5)+.06,()=>16777215,!1,q(.55),!1,T,O),B(W*16,W*20,Z(16)+.1,Z(20)+.1,()=>16777215,!1,q(1),!1,T,O)}for(let{a:T,b:O}of z){for(let _e of[-1,1])B(_e*(de+.8),_e*10.6,.01,.01,()=>4870504,!1,null,!0,T,O);let W=12,Z=[],nt=[],rt=new bt,Et=(_e,ge,on,Xe,_n,yn=0)=>{let Dn=p[_e],Ni=ge/W*Math.PI,Wn=Math.cos(Ni)*(on+yn),xs=Dn.pos.y+_n+Math.sin(Ni)*(Xe+yn);return[Dn.pos.x+Dn.r.x*Wn,xs,Dn.pos.z+Dn.r.z*Wn]},xt=(_e,ge,on,Xe,_n)=>{Z.push(..._e,...ge,...on,..._e,...on,...Xe),rt.set(_n);for(let yn=0;yn<6;yn++)nt.push(rt.r,rt.g,rt.b)},zt=Array.from({length:O-T+3},()=>Array.from({length:W+1},()=>M()*2.6)),Vt=new bt(m.ground).multiplyScalar(m.dim?1.25:.82),Ut=Vt.clone().multiplyScalar(.86);for(let _e=T;_e<O;_e+=2)for(let ge=0;ge<W;ge++){let on=Math.min(O,_e+2),Xe=_e-T,_n=on-T;xt(Et(_e,ge,10.4,9.5,-1.2),Et(_e,ge+1,10.4,9.5,-1.2),Et(on,ge+1,10.4,9.5,-1.2),Et(on,ge,10.4,9.5,-1.2),Xe/2%6<1?9147832:5857919),xt(Et(_e,ge,16,14.5,-4,zt[Xe][ge]),Et(_e,ge+1,16,14.5,-4,zt[Xe][ge+1]),Et(on,ge+1,16,14.5,-4,zt[_n][ge+1]),Et(on,ge,16,14.5,-4,zt[_n][ge]),(Xe/2+ge)%2?Vt:Ut)}for(let _e of[T,O])for(let ge=0;ge<W;ge++)xt(Et(_e,ge,10.4,9.5,-1.2),Et(_e,ge+1,10.4,9.5,-1.2),Et(_e,ge+1,16,14.5,-4,zt[_e-T][ge+1]),Et(_e,ge,16,14.5,-4,zt[_e-T][ge]),4870248);let pe=new ve;pe.setAttribute("position",new Zt(Z,3)),pe.setAttribute("color",new Zt(nt,3)),pe.computeVertexNormals();let rn=new ee(pe,Object.assign(new ci({vertexColors:!0,side:Ve}),{userData:{own:!0}}));rn.castShadow=!0,i.add(rn);let Tn=[],pr=(_e,ge,on,Xe,_n)=>{let yn=(Fs,Pd)=>Et(Fs,Pd,_n,_n-.9,-1.2),Dn=yn(_e,ge),Ni=yn(_e,Xe),Wn=yn(on,Xe),xs=yn(on,ge);Tn.push(...Dn,...Ni,...Wn,...Dn,...Wn,...xs)};for(let _e=T;_e<O;_e+=2)for(let[ge,on]of[[2.6,2.7],[W-2.7,W-2.6]])pr(_e,ge,Math.min(O,_e+2),on,10.25);for(let _e of[T,O]){let ge=p[_e],on=_e===T?-.08:.08;for(let Xe=0;Xe<W;Xe++){let _n=Dn=>(Dn[0]+=ge.t.x*on,Dn[2]+=ge.t.z*on,Dn),yn=[Et(_e,Xe,10.4,9.5,-1.2),Et(_e,Xe+1,10.4,9.5,-1.2),Et(_e,Xe+1,10.8,9.9,-1.2),Et(_e,Xe,10.8,9.9,-1.2)].map(_n);Tn.push(...yn[0],...yn[1],...yn[2],...yn[0],...yn[2],...yn[3])}}let qi=new ve;qi.setAttribute("position",new Zt(Tn,3)),i.add(new ee(qi,Object.assign(new be({color:new bt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ve}),{userData:{own:!0}})))}let tt=new qe,st=(T,O,W,{parent:Z=i,shadow:nt=!1}={})=>{let rt=new Map;for(let Et of W){let xt=o(Et.v.z,Z);rt.has(xt)||rt.set(xt,[]),rt.get(xt).push(Et)}for(let[Et,xt]of rt){let zt=new li(T,O,xt.length);xt.forEach((Vt,Ut)=>{tt.position.copy(Vt.v),tt.rotation.set(0,Vt.rot||0,0),tt.scale.setScalar(Vt.sc||1),tt.updateMatrix(),zt.setMatrixAt(Ut,tt.matrix)}),zt.castShadow=nt,zt.computeBoundingSphere(),Et.add(zt)}},Mt=(T,O,W)=>T.pos.y+Zn(T,W*Math.min(O,de+1))-(O<26?.05+(O-de-1.3)/16.7*2.95:O<80?3+(O-26)/54*25:28+(O-80)/50*24),ht=(T,O=de+5)=>p.every((W,Z)=>Z%4||(W.pos.x-T.x)**2+(W.pos.z-T.z)**2>(W.tunnel?Math.max(O,21):O)**2),St=T=>!m.sea||T.y>m.sea.y+1.5,Ht=[];for(let T=0;T<v;T+=3)for(let O of[-1,1]){if(g()<.25)continue;let W=13+g()*40,Z=p[T],nt=Z.pos.clone().addScaledVector(Z.r,O*W);if(!ht(nt))continue;nt.y=Mt(Z,W,O);let rt={v:nt,sc:.7+g()*.8,rot:g()*7};St(nt)&&!et(T,O,W)&&Ht.push(rt)}let[Bt,Kt,re,ut,Rt]=xf[l](),Ct=Ht.filter((T,O)=>O%5);st(Bt,En,Ct.filter((T,O)=>O%3),{shadow:!0}),st(Kt,En,Ct.filter((T,O)=>!(O%3)),{shadow:!0}),st(re,En,Ht.filter((T,O)=>!(O%5))),ut&&st(ut,Ps,Ct.filter((T,O)=>!(O%3))),Rt&&st(Rt,Ps,Ht.filter((T,O)=>!(O%5)));let Gt=[];for(let T=0;T<v;T+=2)for(let O of[-1,1]){let W=34+x()*60,Z=p[T],nt=Z.pos.clone().addScaledVector(Z.r,O*W).addScaledVector(Z.t,x()*4);if(!ht(nt))continue;nt.y=Mt(Z,W,O);let rt={v:nt,sc:.9+x()*1.1,rot:x()*7};St(nt)&&!m.towers&&Gt.push(rt)}if(st(Bt,En,Gt.filter((T,O)=>O%3),{parent:s}),st(Kt,En,Gt.filter((T,O)=>!(O%3)),{parent:s}),ut&&st(ut,Ps,Gt.filter((T,O)=>!(O%3)),{parent:s}),m.towers){let T=[[],[],[]],O=Z=>Math.min(...p.map((nt,rt)=>rt%3?1/0:Math.hypot(nt.pos.x-Z.x,nt.pos.z-Z.z))),W=[];for(let Z=4;Z<v;Z+=9)for(let nt of[-1,1])for(let rt of[25,48,72]){let Et=p[Z],xt=rt+M()*9,zt=Et.pos.clone().addScaledVector(Et.r,nt*xt);if(M()<.12||O(zt)<21||W.some(Ut=>(Ut.x-zt.x)**2+(Ut.z-zt.z)**2<400))continue;zt.y=Mt(Et,xt,nt),W.push(zt);let Vt=rt===25?M()<.75?0:1:Math.floor(M()*3);T[Vt].push({v:zt,rot:Math.atan2(Et.t.x,Et.t.z),tone:Math.floor(M()*3),far:rt>60})}p_().forEach(({geo:Z,material:nt,frames:rt},Et)=>{st(Z,nt,T[Et].filter(xt=>!xt.far)),st(Z,nt,T[Et].filter(xt=>xt.far),{parent:s}),rt.forEach((xt,zt)=>st(xt,Ps,T[Et].filter(Vt=>Vt.tone===zt)))})}let Dt=_f[l](),ae=[];for(let T=0;T<24&&ae.length<3;T++){let O=N(.06+T%3*.3+M()*.24),W=M()<.5?1:-1,Z=p[O],nt=Dt.off+M()*6,rt=Z.pos.clone().addScaledVector(Z.r,W*nt);rt.y=Mt(Z,nt,W)-.6,!(!ht(rt,Dt.off-12)||!St(rt)||ae.some(Et=>Et.v.distanceTo(rt)<250))&&ae.push({v:rt,rot:Math.atan2(-Z.r.x*W,-Z.r.z*W),sc:Dt.grow||1})}if(st(Dt.solid,En,ae,{shadow:!0}),Dt.glow&&st(Dt.glow,Ps,ae),m.sea){let T=[];for(let O=10;O<v;O+=26)for(let W of[-1,1]){let Z=p[O],nt=Z.pos.clone().addScaledVector(Z.r,W*(105+M()*90));nt.y=m.sea.y;let rt={v:nt,rot:M()*7,sc:1.2+M()*1.4};ht(nt,95)&&T.push(rt)}st(d_(),En,T)}let $t=[];for(let T=0;T<v;T+=2)for(let O of[-1,1]){let W=de+2.4+x()*5,Z=p[T],nt=Z.pos.clone().addScaledVector(Z.r,O*W).addScaledVector(Z.t,x()*4);nt.y=Mt(Z,W,O);let rt={v:nt,sc:.22+x()*.3,rot:x()*7};!V(T,3)&&!et(T,O,W)&&$t.push(rt)}st(ie([[ze(.9,1.6,5),m.tuft[0],0,.7],[ze(.7,1.1,5),m.tuft[1],.7,.5]]),En,$t,{parent:s});let jt=[],Me=[],Re=[];for(let T=8;T<v-4;T+=15){if(V(T,2))continue;let O=p[T],W=T/15%2<1?1:-1,Z=Math.atan2(O.t.x,O.t.z)+(W>0?0:Math.PI),nt=O.pos.clone().addScaledVector(O.r,W*(de+2.1));nt.y=O.y-O.lift+Zn(O,W*(de+1))-.1,jt.push([T,W,3]),Me.push({v:nt,rot:Z}),Re.push({v:nt.clone().addScaledVector(O.r,-W*1.7).add(new Sa(0,6.35,0)),rot:Z})}st(ie([[Jt(.1,.16,6.5,6),4870236,0,3.25],[Lt(1.9,.1,.1),4870236,-.9,6.5],[Lt(.66,.12,.36),2895928,-1.7,6.46]]),En,Me),st(Lt(.5,.07,.26),om,Re);let L=[];for(let T=0;T<=v;T+=2)for(let O of[-1,1]){let W=p[T],Z=W.pos.clone().addScaledVector(W.r,O*(de+1.04));Z.y=(T&&p[T-1].lift>W.lift?W.pos.y:W.y)+Zn(W,O*(de+1))+.42,L.push({v:Z,rot:Math.atan2(W.t.x,W.t.z)})}st(Lt(.12,1.06,.16),mf(5660009),L);let _t=l_(),at=(T,O,W,Z=7.6)=>{let nt=p[T],rt=new De,Et=de+1.7;jt.push([T,1,3],[T,-1,3]);for(let zt of[-Et,Et])fi(.55,Z+3,.55,5857648,zt,(Z-3)/2,0,rt),fi(1.2,.5,1.2,2764600,zt,.1,0,rt);for(let zt of[Z-.2,Z+2.1])fi(Et*2+.55,.22,.3,5857648,0,zt,.12,rt);for(let zt=-Et+1.2;zt<Et-1;zt+=2.4){let Vt=fi(.12,2.6,.12,7634317,zt,Z+.95,.2,rt);Vt.rotation.z=Math.round(zt/2.4)%2?.75:-.75}let xt=_t.sign(O,de*2-1,2.1,"#11141d","#ffffff");xt.position.set(0,Z+.95,-.14),xt.rotation.y=Math.PI,rt.add(xt),fi(de*2-.7,.22,.12,W,0,Z+2,-.14,rt),fi(de*2-.7,.22,.12,W,0,Z-.1,-.14,rt);for(let zt of[-6,-2,2,6]){let Vt=new ee(new Sn(.5,.14,.2),om);Vt.position.set(zt,Z-.38,-.1),rt.add(Vt)}rt.position.set(nt.pos.x,nt.y,nt.pos.z),rt.lookAt(rt.position.clone().add(nt.t)),i.add(rt)};for(let T=150,O=0;T<v-60;T+=190,O++){if(p[T].lift||V(T,8)||H.some(nt=>Math.abs(nt-T)<30))continue;let[W,Z]=m_[O%m_.length];at(T,W,Z)}let wt=[],lt=[b+6,b+20,D-20,D-6];for(let T of lt)for(let O of[-1,1]){let W=p[T],Z=new De;jt.push([T,O,8]);for(let rt=0;rt<5;rt++)fi(1.7,1+rt*.8,14,rt%2?10134453:8555680,O*rt*1.7,(1+rt*.8)/2,0,Z);for(let rt of[-7,0,7])fi(.22,9,.22,5857648,O*8.2,4.5,rt,Z);let nt=fi(7.6,.24,15,T<b+14?4033535:15025467,O*5,9,0,Z);nt.rotation.z=O*.12,Z.position.copy(W.pos).addScaledVector(W.r,O*(de+3.6)),Z.position.y-=1,Z.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(Z);for(let rt=0;rt<3;rt++)for(let Et=-6;Et<=6;Et+=1.5){let xt=W.pos.clone().addScaledVector(W.r,O*(de+3.6+rt*2)).addScaledVector(W.t,Et+g()*.5);xt.y=W.pos.y+1+rt,wt.push({v:xt,sc:1,rot:g()*7,row:rt})}}let kt=[15025467,4033535,15906852,15922423].map(T=>ie([[Lt(.36,.48,.24),T,0,.24],[new Ki(.15,0),13209446,0,.64]])),gt=[];for(let T of lt)for(let O of[-1,1])for(let W=0;W<5;W++)for(let Z=-6.6;Z<=6.6;Z+=.8){if(x()<.25)continue;let nt=p[T],rt=nt.pos.clone().addScaledVector(nt.r,O*(de+3.6+W*1.7)).addScaledVector(nt.t,Z);rt.y=nt.pos.y+W*.8,gt.push({v:rt,rot:Math.atan2(nt.t.x,nt.t.z),shirt:Math.floor(x()*4)})}kt.forEach((T,O)=>st(T,En,gt.filter(W=>W.shirt===O),{parent:O<2?i:s}));let Nt=[],U=[];for(let T=30;T<v-30;T+=4){let O=p[T];if(Math.abs(O.curve)<.014||V(T,4))continue;let W=O.curve>0?-1:1,Z=O.pos.clone().addScaledVector(O.r,W*(de+2.4));Z.y=O.y+Zn(O,W*(de+1))-.2,Nt.push({v:Z}),jt.push([T,W,3]),T%12<4&&U.push({i:T,outside:W})}let A=()=>{let T=new Fn(.55,.24,5,9);return T.rotateX(Math.PI/2),T};st(ie([[A(),1513759,0,.25],[A(),15264752,0,.72],[A(),1513759,0,1.19]]),En,Nt,{shadow:!0});for(let{i:T,outside:O}of U){let W=p[T],Z=_t.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");Z.position.copy(W.pos).addScaledVector(W.r,O*(de+3.3)),Z.position.y+=2.2+Zn(W,O*(de+1)),Z.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(Z)}let Q=[Hi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let T=55,O=0;T<D-10;T+=85,O++){if(V(T,6))continue;let W=p[T],Z=O%2?1:-1,nt=new De;fi(.3,4,.3,2764600,-4,2,0,nt),fi(.3,4,.3,2764600,4,2,0,nt);let rt=_t.sign(Q[O%Q.length],10,2.8);rt.position.set(0,5.2,-.02),rt.rotation.y=Math.PI,nt.add(rt),fi(10.2,3,.1,2764600,0,5.2,.07,nt),nt.position.copy(W.pos).addScaledVector(W.r,Z*(de+7)),nt.position.y-=1.2,nt.lookAt(nt.position.clone().add(W.t)),i.add(nt),jt.push([T,Z,5])}at(b,Hi.gameName.toUpperCase(),"#3d8bff"),H.forEach((T,O)=>at(T,"CHECKPOINT "+(O+1),"#ff7a1a")),at(D,"FINISH","#3d8bff");let yt=(T,O,W,Z)=>{let nt=p[O];T.position.copy(nt.pos).addScaledVector(nt.r,W),T.position.y=Math.max(nt.y,p[O+2].y)+Zn(nt,W)+Z,T.rotation.order="YXZ",T.rotation.set(0,Math.atan2(nt.t.x,nt.t.z),Math.atan(nt.bank)),i.add(T)},ft=new Ci([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(T=>new vt(...T))),At=[],It=Object.assign(new be({color:new bt(3528447).multiplyScalar(2.4),side:Ve}),{userData:{own:!0}});for(let T=0;T<9;T++){let O=N(.05+T*.105+g()*.03),W=p[O];if(W.lift||p[O+6].lift)continue;let Z=Tt(W.curve*260,-4,4),nt=new De;for(let rt=0;rt<3;rt++){let Et=new ee(new eo(ft),It);Et.rotation.x=Math.PI/2,Et.position.z=rt*2-2,nt.add(Et)}yt(nt,O,Z,.12),At.push({i:O,x:nt.position.x,z:nt.position.z})}let dt=[.65,1.3].flatMap(T=>[0,1,2,3,4,5].map(O=>[Lt(.4,.42,.2),O%2?16250094:14689836,-1+O*.4,T,0])),mt=[-1,1].flatMap(T=>[[Lt(.14,1.55,.14),2764600,T,.78,.14],[Lt(.3,.1,.8),2764600,T,.05,.14],[Lt(.22,.22,.22),16757279,T,1.66,.14]]),Pt=[],Yt=ie([...dt,...mt]);for(let T=0;T<10&&!y.plain;T++){let O=N(.1+T*.088+g()*.02),W=p[O];if(p.slice(O-25,O+8).some(rt=>rt.lift||rt.tunnel)||H.some(rt=>Math.abs(rt-O)<8))continue;let Z=(W.curve>0?-1:W.curve<0||g()<.5?1:-1)*(2.5+g()*3),nt=new ee(Yt,En);nt.castShadow=!0,nt.position.copy(W.pos).addScaledVector(W.r,Z),nt.position.y=W.y+Zn(W,Z),nt.rotation.y=Math.atan2(W.t.x,W.t.z),nt.userData.moving=!0,i.add(nt),Pt.push({i:O,x:nt.position.x,z:nt.position.z,y:nt.position.y,off:Z,mesh:nt})}return _t.paint(),kT(i,o,[It,_t.surface]),{id:t,name:a,layout:c,S:p,n:v,start:b,finish:D,cps:H,pads:At,hazards:Pt,tunnels:z,biome:m,biomeName:l,mirror:f,wet:G,beside:jt,world:i,sky:S,extra:s,slices:[...r.values()]}}var yf=[0,45,85,125,165,205],M_=Math.PI*.75,zT=Math.PI*2.25;function vf(n){let t=1;for(;t<yf.length&&n>=yf[t];)t++;let e=yf[t-1],i=yf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function b_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=vf(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,d=s/2,u=Math.min(i,s)/2-9,m=g=>M_+(zT-M_)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,d,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,M=x<r;t.beginPath(),t.arc(f,d,u,m(x),m(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let y=m(r);return t.beginPath(),t.moveTo(f+Math.cos(y)*u*.68,d+Math.sin(y)*u*.68),t.lineTo(f+Math.cos(y)*(u+5),d+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var cm=.621371,HT=3.28084,GT=()=>/-(US|GB|LR)$/i.test(navigator.language||""),Qs=pt.get("miles")??GT(),S_=()=>Qs;function E_(n){Qs=n,pt.set("miles",n)}var hm=()=>Qs?"mph":"km/h",um=n=>n*(Qs?cm:1),tr=n=>`${Math.round(um(n))} ${hm()}`,Ls=(n,t=1)=>`${(n*(Qs?cm:1)).toFixed(t)} ${Qs?"miles":"km"}`,po=n=>Qs?`${+(n*cm).toFixed(n<50?1:0)} miles`:`${n} km`,Ur=(n,t=1)=>`${Math.round(n*(Qs?HT:1)/t)*t} ${Qs?"ft":"m"}`;var fm=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,dc=["","Bronze","Silver","Gold"],VT=["","\u{1F949}","\u{1F948}","\u{1F947}"],Mf=3528447,WT=11889663,XT=16761375,dm={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:fm},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:tr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Ur(n)}},pc=(n,t)=>t==null||!t?0:n.medals.filter(e=>dm[n.kind].low?t<=e:t>=e).length;function w_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(F,Y)=>[Math.sin(F)*Y,Math.cos(F)*Y],h=(F,Y,$,q)=>Array.from({length:q},(tt,st)=>c(Y+($-Y)*(st+1)/q,F)),f=(F,Y,$,q)=>Array.from({length:q},(tt,st)=>c(s[F],Y+($-Y)*(st+1)/q));function d(F,Y,$){let q=[],tt=F;for(let st=0;st<$;st++){tt+=.2;let Mt=c(tt,Y);for(let ht=0;ht<40;ht++){let[St,Ht]=c(tt+t.random()*.06,Y+(st%2?1:-1)*(12+t.random()*34));if(r(St,Ht,9)){Mt=[St,Ht];break}}q.push(Mt)}return q}let u=t.trials({arc:h,spoke:f,wild:d,ring:e,S:s,TURN:l}).map((F,Y)=>({id:`trial${Y}`,kind:"trial",...F}));for(let F of u){let[Y,$]=F.route[0],[q,tt]=F.from,st=Math.atan2(Y-q,$-tt),Mt=[q,tt];t:for(let ht=0;ht<60;ht+=4)for(let St of F.open?[0,6,-6]:[i+4.5,-i-4.5]){let Ht=q-Math.sin(st)*ht+Math.cos(st)*St,Bt=tt-Math.cos(st)*ht-Math.sin(st)*St;if(r(Ht,Bt,5)){Mt=[Ht,Bt];break t}}[F.px,F.pz]=Mt,F.h=Math.atan2(Y-F.px,$-F.pz),F.x=F.px-Math.sin(F.h)*14,F.z=F.pz-Math.cos(F.h)*14}t.zones.forEach(([F,Y,$=e],q)=>{let[tt,st]=c(F-34/$,$);u.push({id:`drift${q}`,kind:"drift",name:t.zoneNames[q],medals:t.driftMedals,from:F,to:Y,r:$,x:tt,z:st,h:F-34/$+Math.PI/2});for(let Mt of[-i+.5,i-.5])o(Array.from({length:21},(ht,St)=>c(F+(Y-F)*St/20,$+Mt)),.4,.07,WT);for(let Mt of[F,Y])g("DRIFT ZONE",...c(Mt,$),Mt+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((F,Y)=>{let[$,q]=c(F.a,40);u.push({id:`trap${Y}`,kind:"trap",name:t.trapNames[Y],medals:[190,225,245],x:$,z:q,h:F.a})});{let F=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:F.x-Math.sin(F.dir)*70,z:F.z-Math.cos(F.dir)*70,h:F.dir})}let m=F=>Object.assign(F,{userData:{own:!0}}),y=(F,Y=1)=>m(new be({color:new bt(F).multiplyScalar(1.6),transparent:Y<1,opacity:Y,depthWrite:Y>=1,side:Ve}));function g(F,Y,$,q,tt,st,Mt,ht){let St=new De,Ht=t.steel,Bt=tt/2-.3;for(let re of[-Bt,Bt]){let ut=new ee(new Sn(ht?.5:.16,st,ht?.5:.16),Ht);ut.position.set(re,st/2,0),St.add(ut)}let Kt=ba(F,tt,ht?2:1.1,"#11141d",Mt);Kt.position.y=st,St.add(gf(Kt)),St.position.set(Y,0,$),St.rotation.y=q+Math.PI,n.add(St)}let x=new Ol(3.1,4,36),M=new ei(.5,.5,26,8,1,!0),S=y(Mf),_=y(Mf,.2);for(let F of u)if(F.kind==="trial"){let Y=new ee(x,S),$=new ee(M,_);Y.rotation.x=-Math.PI/2,Y.position.set(F.px,.08,F.pz),$.position.set(F.px,13,F.pz),n.add(Y,$),g("TIME TRIAL",F.px+Math.sin(F.h)*5,F.pz+Math.cos(F.h)*5,F.h,4.4,3.4,"#35d6ff")}let w=new Fn(i-.6,.26,8,40),v=new ei(.6,.6,60,8,1,!0),p=[1,.3].map((F,Y)=>{let $=new De,q=y(Mf,F);return $.add(new ee(w,q)),Y||$.add(new ee(v,_)),$.children[0].position.y=1.6,$.visible=!1,$.userData.skin=q,n.add($),$});function b(){p.forEach((F,Y)=>{let $=N&&N.route[H+Y];if(F.visible=!!$,!$)return;let q=N.route[H+Y-1]||[N.px,N.pz];F.position.set($[0],0,$[1]),F.rotation.y=Math.atan2($[0]-q[0],$[1]-q[1]),F.userData.skin.color.set(H+Y===N.route.length-1?XT:Mf).multiplyScalar(1.6)})}let D=()=>{let F=pt.get("events"+a);return F&&typeof F=="object"?F:{}},C=F=>F.kind==="trap"?pt.get(`trap${a}${F.id.slice(4)}`):F.kind==="jump"?pt.get("jump"+a):D()[F.id],N=null,H=0,z=0,V=null,J=0,et=null,R={};function P(){let F=pt.get("eventWins")||{},Y=Object.fromEntries(u.map($=>[t.id+"/"+$.id,pc($,R[$.id])]).filter(([$,q])=>q>(F[$]||0)));Object.keys(Y).length&&pt.set("eventWins",{...F,...Y})}R=Object.fromEntries(u.map(F=>[F.id,C(F)])),P();function B(F,Y){let $=R[F.id],q=dm[F.kind],tt=!$||(q.low?Y<$:Y>$),st=pc(F,Y),Mt=pc(F,$);tt&&((F.kind==="trial"||F.kind==="drift")&&pt.set("events"+a,{...D(),[F.id]:+Y.toFixed(2)}),R[F.id]=Y,P());let ht=st<3?`${dc[st+1]} is ${q.show(F.medals[st])}`:"";return{text:`${VT[st]} ${q.show(Y)}${tt&&$?"  NEW BEST":""}`.trim(),more:`${F.name}. ${st?`${dc[st]} medal. `:""}${ht}`,secs:2.4,tone:st?1040:520,medal:st,fresh:st>Mt}}let G=()=>{N=null,V=null,b()};return{events:u,stop:G,get target(){return N?{x:N.route[H][0],z:N.route[H][1],name:H===N.route.length-1?"Finish":`Gate ${H+1}`}:null},get line(){if(N){let F=[...N.medals].reverse().find(Y=>z<=Y);return`\u23F1\uFE0F ${fm(z)}   Gate ${H+1} of ${N.route.length}${F?`   ${dc[N.medals.indexOf(F)+1]} ${fm(F)}`:""}`}if(V){let F=V.medals.find(Y=>J<Y);return`\u{1F300} ${Math.round(J)} points${F?`   ${dc[V.medals.indexOf(F)+1]} ${F}`:"   Gold!"}`}return""},table:()=>u.map(F=>{let Y=R[F.id],$=pc(F,Y),q=dm[F.kind];return{...F,icon:q.icon,word:q.word,medal:$,best:Y?q.show(Y):"",want:$<3?`${dc[$+1]}: ${q.show(F.medals[$])}`:"Gold won"}}),won:()=>u.filter(F=>pc(F,R[F.id])).length,record(F,Y){let $=u.find(tt=>tt.id===F);return B($,Y)},update(F,Y,$){if($)return null;let q=u.find(St=>St.kind==="trial"&&Math.hypot(F.x-St.px,F.z-St.pz)<4.2)||null,tt=q&&q!==et;if(et=q,tt)return N=q,H=0,z=0,V=null,b(),{text:q.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){z+=Y;let[St,Ht]=N.route[H];if(Math.hypot(F.x-St,F.z-Ht)<i+1){if(H++,H<N.route.length)return b(),{tone:700+H*20};let Bt=N,Kt=z;return G(),B(Bt,Kt)}return z>N.medals[0]*1.6+8?(G(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let st=Math.hypot(F.x,F.z),Mt=(Math.atan2(F.x,F.z)+l*2)%l,ht=u.find(St=>St.kind==="drift"&&Math.abs(st-St.r)<i+6&&((Mt-St.from)%l+l)%l<St.to-St.from)||null;if(ht&&!V)return V=ht,J=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(V&&ht===V)F.drifting&&!F.air&&(J+=Math.abs(Math.sin(Tt(F.lead,-1.2,1.2)))*Math.hypot(F.vx,F.vz)*Y*10);else if(V){let St=V,Ht=J;if(V=null,Ht>20)return B(St,Ht)}return null}}}var T_=52,$T=2.4,qT=1.25,YT=130,mm=n=>Object.assign(n,{userData:{own:!0}}),pm=n=>new bt(n).lerp(new bt(791860),.78).getHex(),A_=n=>({...n,hills:n.hills.map(pm),peak:n.peak&&{...n.peak,color:pm(n.peak.color),top:n.peak.glow?n.peak.top:pm(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),ZT=new bt(1318204),R_=n=>n.lerp(ZT,.86),gm=(n,t)=>mm(new be({map:ji(),color:n,transparent:!0,opacity:t,blending:Bn,depthWrite:!1,fog:!1}));function C_(n,t){let e=[],i=t.spokes,s=t.half+$T,r=(S,_,w,v)=>{t.clear(S,_)&&e.push({x:S,z:_,face:Math.atan2(-v,w),lean:0,spin:0,way:0,down:!1})};for(let S of t.rings)for(let _=0,w=Math.round(Math.PI*2*S/T_/2)*2;_<w;_++){let v=(_+.5)/w*Math.PI*2,p=_%2?1:-1,b=Math.sin(v),D=Math.cos(v);i.every(C=>Math.abs(Math.atan2(Math.sin(v-C),Math.cos(v-C)))*S>20)&&r(b*(S+s*p),D*(S+s*p),b*p,D*p)}for(let S of i)for(let _=44,w=0;_<t.ring-20;_+=T_,w++){if(t.rings.some(D=>Math.abs(D-_)<20))continue;let v=w%2?1:-1,p=Math.cos(S)*v,b=-Math.sin(S)*v;r(Math.sin(S)*_+p*s,Math.cos(S)*_+b*s,p,b)}let o=(S,_)=>{let w=new li(S,_,e.length);return w.frustumCulled=!1,n.add(w),w},a=o(ie([[Jt(.09,.15,6.4,8),5857914,0,3.2],[Lt(2.3,.12,.12),5857914,-1.1,6.3],[Lt(1,.16,.4),3949398,-2.1,6.27]]),En);a.castShadow=!0;let l=o(ie([[Lt(.84,.06,.3),16777215,-2.1,6.17]]),mm(new be({color:t.night?new bt(16765066).multiplyScalar(3):15986658}))),c=new qn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,gm(16762490,.55)):null,f=new qe,d=new X,u=new X(0,1,0),m=new Ai;function y(S,_){f.position.set(S.x,0,S.z),f.scale.setScalar(1),m.setFromAxisAngle(u,S.face),f.quaternion.setFromAxisAngle(d.set(Math.cos(S.way),0,-Math.sin(S.way)),S.lean).multiply(m),f.updateMatrix(),a.setMatrixAt(_,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(S.down?0:1),f.updateMatrix(),l.setMatrixAt(_,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(_,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let g=null,x=[];t.night&&(g=new Vl(16773590,62,130,.52,.8,.6),n.add(g,g.target),x=[-.62,.62].map(S=>{let _=new Ri(mm(new yi({map:ji(),color:16773590,transparent:!0,blending:Bn,depthWrite:!1})));return _.scale.setScalar(.9),_.userData.side=S,n.add(_),_}));let M=0;return{posts:e,beam:g,count(){let S=M;return M=0,S},update(S,_){let w=Math.hypot(S.vx,S.vz),v=Math.sin(S.h),p=Math.cos(S.h);e.forEach((b,D)=>{let C=b.x-S.x,N=b.z-S.z,H=Math.abs(C)+Math.abs(N);if(b.down&&b.spin&&(b.spin+=Math.sin(Math.max(.2,b.lean))*9*_,b.lean+=b.spin*_,b.lean>1.53&&(b.lean=1.53,b.spin=b.spin>1.2?-b.spin*.22:0),b.moved=!0),b.down){H>YT*1.4&&(b.down=!1,b.lean=b.spin=0,b.moved=!0);return}if(H>4||w<2||S.y>5)return;let z=Math.max(-1.2,Math.min(1.2,C*v+N*p));Math.hypot(C-v*z,N-p*z)>qT||(Object.assign(b,{down:!0,moved:!0,way:Math.atan2(S.vx,S.vz),spin:1.6+w*.07}),M++,S.vx*=.985,S.vz*=.985)})},frame(S){if(e.forEach((v,p)=>{v.moved&&(y(v,p),v.moved=!1)}),!g)return;let _=Math.sin(S.h),w=Math.cos(S.h);g.position.set(S.x+_*2.4,S.y+5,S.z+w*2.4),g.target.position.set(S.x+_*24,S.y-.5,S.z+w*24);for(let v of x)v.position.set(S.x+_*2.12+w*v.userData.side,S.y+.62,S.z+w*2.12-_*v.userData.side)}}}var I_=3.4,JT=26,P_=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],cs={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},KT={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},xm=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Jt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),bf=(n,t,e)=>[[Lt(1.5,.18,.06),16774088,0,e,n],[Lt(1.5,.18,.06),16726576,0,e,-t]],jT=[()=>ie([[Lt(1.8,.62,4),16777215,0,.72],[Lt(1.6,.58,2.2),1778224,0,1.3,-.35],[Lt(1.5,.12,1.8),16777215,0,1.62,-.4],...bf(2.02,2.02,.78),...xm(.82,1.25)]),()=>ie([[Lt(1.95,1.75,4.6),16777215,0,1.4],[Lt(1.75,.62,.1),1778224,0,1.75,2.3],[Lt(1.99,.5,1),1778224,0,1.75,1.35],...bf(2.33,2.33,.8),...xm(.86,1.5)]),()=>ie([[Lt(1.9,.6,4.9),16777215,0,.85],[Lt(1.7,.75,1.6),1778224,0,1.45,.45],[Lt(1.6,.12,1.4),16777215,0,1.86,.4],[Lt(1.5,.1,1.9),2764602,0,1.17,-1.4],...bf(2.47,2.47,.9),...xm(.86,1.55)])];function L_(n,t,e){let i=Math.PI*2,s=(R,P)=>[Math.sin(R)*P,Math.cos(R)*P],r=(R,P,B)=>{let G=Math.ceil(Math.abs(B-P)*R/3);return Array.from({length:G},(F,Y)=>s(P+(B-P)*Y/G,R))},o=(R,P,B)=>{let G=Math.ceil(Math.abs(B-P)/3);return Array.from({length:G},(F,Y)=>s(R,P+(B-P)*Y/G))};function a(R){let P=R.length,B=q=>R[(q+P)%P],G=R.map((q,tt)=>{let[st,Mt]=B(tt-1),[ht,St]=B(tt+1),Ht=Math.hypot(ht-st,St-Mt)||1;return[q[0]-(St-Mt)/Ht*I_,q[1]+(ht-st)/Ht*I_]});for(let q=0;q<3;q++)G=G.map((tt,st)=>{let Mt=[0,0];for(let ht=-3;ht<=3;ht++){let St=G[(st+ht+P)%P];Mt[0]+=St[0]/7,Mt[1]+=St[1]/7}return Mt});let F=G.map((q,tt)=>Math.hypot(G[(tt+1)%P][0]-q[0],G[(tt+1)%P][1]-q[1])||.01),Y=G.map((q,tt)=>Math.atan2(G[(tt+1)%P][0]-q[0],G[(tt+1)%P][1]-q[1])),$=Y.map((q,tt)=>Math.abs(Ne(Y[(tt+P-2)%P],Y[(tt+2)%P]))/(F[tt]*4));return{pts:G,len:F,h:Y,bend:$,N:P}}let l=t.spokes,c=[];for(let R of t.rings)c.push(a(r(R,0,i)),a(r(R,i,0)));l.forEach((R,P)=>{let B=l[P+1]??l[0]+i,G=[...o(R,0,t.ring),...r(t.ring,R,B),...o(B,t.ring,0)];c.push(a(G),a([...G].reverse()))});let h=t.random,f=new qe,d=21,u=jT.map(R=>{let P=new li(R(),En,d/3);return P.castShadow=!0,P.frustumCulled=!1,n.add(P),P}),m=R=>new qn(6,17).rotateX(-Math.PI/2).translate(0,.085,R+8),y=t.night&&gm(16773324,.3),g=(R,P,B,G)=>{let F=new li(R,P,G);return F.instanceMatrix=B,F.frustumCulled=!1,n.add(F),F},x=new Mr(new Float32Array(48),16);if(t.night){let R=Object.assign(new be({vertexColors:!0,color:new bt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([P,B],G)=>{g(ie(bf(P,P,B)),R,u[G].instanceMatrix,d/3),g(m(P),y,u[G].instanceMatrix,d/3)}),g(m(2),y,x,3)}let M=Array.from({length:d},(R,P)=>{let B=P%3,G=Math.floor(P/3),F=c[P%c.length];return u[B].setColorAt(G,new bt(P_[Math.floor(h()*P_.length)])),{kind:B,slot:G,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((R,P)=>({rival:R,road:c[P*2%c.length],at:(P+.5)/3*c[P*2%c.length].N,v:0,top:24+P*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),_=[...M,...S],w=(R,P)=>{for(;P>0;){let B=Math.floor(R.at)%R.road.N,G=(1-R.at%1)*R.road.len[B];if(P<G){R.at+=P/R.road.len[B];break}P-=G,R.at=Math.floor(R.at)+1,R.at>=R.road.N&&(R.at-=R.road.N)}};function v(R){let{pts:P,h:B,N:G}=R.road,F=Math.floor(R.at)%G,Y=R.at%1,$=P[F],q=P[(F+1)%G];R.x=Pe($[0],q[0],Y)+R.knock[0],R.z=Pe($[1],q[1],Y)+R.knock[1],R.h=B[F]+Ne(B[F],B[(F+1)%G])*Y}for(let R of _)v(R);let p=(R,P)=>{let B=Math.floor(R.at),G=99;for(let F=0;F<14;F++)G=Math.min(G,Math.sqrt(P/Math.max(1e-4,R.road.bend[(B+F)%R.road.N])+F*3*14));return G},b=null,D=null,C=4,N=new De;{let R=(G,F)=>Object.assign(new be({color:new bt(16761375).multiplyScalar(F),transparent:G<1,opacity:G,depthWrite:G>=1,side:Ve}),{userData:{own:!0}}),P=new ee(new Fn(6.4,.26,8,40),R(1,1.6)),B=new ee(new ei(.7,.7,70,8,1,!0),R(.22,1.4));P.position.y=1.6,B.position.y=35,N.add(P,B),N.visible=!1,n.add(N)}function H(R){let{road:P}=R,B=[],G=Math.floor(R.at),F=0;for(;B.length<cs.rings;)F+=P.len[G%P.N],G++,F>=cs.length*(B.length+1)/cs.rings&&B.push({x:P.pts[G%P.N][0],z:P.pts[G%P.N][1],h:P.h[G%P.N],after:F});for(let Y of B)Y.after=F-Y.after;b={c:R,count:3,clock:0,route:B,next:0,left:F,mine:F},z(),D={text:`DUEL: ${R.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let z=()=>{let R=b.route[b.next];N.position.set(R.x,0,R.z),N.rotation.y=R.h,N.visible=!0};function V(R){b=null,N.visible=!1,C=cs.rest,D=R||D}function J(R,P,B){let G=b?.c===R&&b.count<=0,F=Math.sin(R.h),Y=Math.cos(R.h);if(G)return Math.min(p(R,52),KT[R.rival.name]*(1-Tt((b.mine-b.left)/1400,-.05,.07)));let $=Math.min(R.top,p(R,9));if(b?.c===R)return Math.min(p(R,30),Math.max($,Math.min(38,B)));let q=!1;for(let tt of[..._,{x:P.x,z:P.z,v:B,h:P.h,me:!0}]){if(tt===R||tt.size<.5)continue;let st=tt.x-R.x,Mt=tt.z-R.z,ht=st*F+Mt*Y;if(ht<0||ht>JT||Math.abs(st*Y-Mt*F)>2.3)continue;let St=Math.cos(Ne(R.h,tt.h));!tt.me&&St<.4||($=Math.min($,Math.max(0,tt.v*St)+Math.max(0,ht-8)*.9),tt.me&&ht<12&&B<3&&(q=!0))}return R.blocked=q,et(R,P,B)?0:$}function et(R,P,B){if(B<8||R.v<.1&&R.calm||Math.abs(R.x-P.x)>160||Math.abs(R.z-P.z)>160||Math.abs(Math.cos(Ne(R.h,Math.atan2(P.vx,P.vz))))>.75)return!1;let G=R.x-P.x,F=R.z-P.z;if(Math.abs(G*P.vz-F*P.vx)/B<4.2)return!1;let $=Math.max(R.v,7),q=Math.sin(R.h)*$,tt=Math.cos(R.h)*$;for(let st=.1;st<2.1;st+=.1)if(Math.hypot(G+(q-P.vx)*st,F+(tt-P.vz)*st)<6.5)return!0;return!1}return{solids:(R,P)=>_.filter(B=>B.size>.9&&Math.abs(B.x-R)<14&&Math.abs(B.z-P)<14).map(B=>({x:B.x,z:B.z,r:1.15,car:B})),bump(R,P,B){R.shove[0]=Tt(R.shove[0]-P*.9,-2,2),R.shove[1]=Tt(R.shove[1]-B*.9,-2,2),R.calm||(R.v*=.7),R.calm=2},get target(){if(!b)return null;let{x:R,z:P}=b.route[b.next];return{x:R,z:P,name:b.next===cs.rings-1?"Finish":`Ring ${b.next+1}`}},get line(){if(!b)return"";if(b.count>0)return`\u{1F3C1} Duel with ${b.c.rival.name}`;let R=Math.round(b.left-b.mine);return`\u{1F3C1} ${Ur(b.mine,5)} to go, ${R<0?"behind":"ahead"} by ${Ur(Math.abs(R))}`},get busy(){return!!b||C>cs.rest-3},get duel(){return b},cars:M,cruisers:S,get dots(){return e[0].car.visible?S.map(R=>({x:R.x,z:R.z,paint:R.rival.paint})):[]},get heard(){return _.filter(R=>R.size>.5)},stop:()=>{b&&V({text:"",more:"Duel called off",tone:300})},summon(R,P){let B=S[R],G=0,F=1e9;return B.road.pts.forEach((Y,$)=>{let q=(Y[0]-P.x)**2+(Y[1]-P.z)**2;q<F&&(F=q,G=$)}),B.at=G,v(B),C=0,B},update(R,P,B){let G=Math.hypot(R.vx,R.vz),F=Math.sin(R.h),Y=Math.cos(R.h),$=!1;for(let tt of _){let st=tt.x-R.x,Mt=tt.z-R.z;if(Math.abs(st)>20||Math.abs(Mt)>20||tt.size<.9){tt.side=9;continue}let ht=st*F+Mt*Y,St=Math.abs(st*Y-Mt*F);tt.side>0&&tt.side<9&&ht<=0&&St<3.5&&St>1.9&&!tt.calm&&G>27&&G-tt.v*Math.cos(Ne(R.h,tt.h))>14&&($=!0),tt.side=ht>0?Math.min(8,ht):0,ht<0&&(tt.side=-1)}if(b){let tt=b,st=Math.ceil(tt.count);if(gate=tt.route[tt.next],off=Math.hypot(R.x-gate.x,R.z-gate.z),tt.mine=off+gate.after,tt.count>0)tt.count-=P,tt.count<=0?D={text:"GO",secs:.8,tone:990}:Math.ceil(tt.count)<st&&(D={text:String(Math.ceil(tt.count)),secs:.8,tone:440});else{tt.clock+=P;let Mt=tt.c.rival.name;off<cs.reach&&tt.next<cs.rings-1?(tt.next++,z(),D={tone:700+tt.next*60}):off<cs.reach?V({text:"YOU WIN!",more:`You beat ${Mt} by ${Ur(Math.max(1,tt.left))}`,secs:2.2,tone:1040,won:!0}):tt.left<=0?V({text:`${Mt.toUpperCase()} WINS`,more:`You were ${Math.round(tt.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||tt.clock>90)&&V({text:"",more:`${Mt} drove off`,tone:300})}}else if(B){C=Math.max(0,C-P);for(let tt of S){let st=Math.hypot(tt.x-R.x,tt.z-R.z);if(tt.near=!C&&tt.size>.9&&st<cs.near&&G>9&&Math.abs(Ne(tt.h,R.h))<1?tt.near+P:0,tt.near>cs.wait){tt.near=0,H(tt);break}}}let q=D;return D=null,q||($?{near:!0}:null)},frame(R,P,B,G,F){let Y=Math.hypot(R.vx,R.vz);for(let $ of _){let q=B($)&&!(G&&$.slot>3),tt=Math.hypot($.x-R.x,$.z-R.z);q&&$.size<.05&&tt<60&&P||($.size=Tt($.size+(q?1:-1)*P*3,0,1));let st=J($,R,Y),Mt=b?.c===$&&b.count<=0;$.calm=Math.max(0,($.calm||0)-P);let ht=$.calm&&!Mt?Math.min(st,3):st;$.push=Tt((ht-$.v)*3,-24,Mt?19:6),$.v=Math.max(0,$.v+$.push*P),w($,$.v*P),Mt&&(b.left-=$.v*P);for(let re of[0,1])$.shove[re]*=Math.exp(-P*.9),$.knock[re]+=($.shove[re]-$.knock[re])*Math.min(1,P*16);let St=$.h;if(v($),$.turn=P?Ne(St,$.h)/P:0,$.blocked&&tt<14?($.stuck+=P,$.stuck>1.6&&($.stuck=-5,F())):$.stuck>0?$.stuck=0:$.stuck=Math.min(0,$.stuck+P),!$.rival){f.position.set($.x,0,$.z),f.rotation.set(0,$.h,0),f.scale.setScalar(Math.max(.001,$.size)),f.updateMatrix(),u[$.kind].setMatrixAt($.slot,f.matrix);continue}t.night&&(f.position.set($.x,0,$.z),f.rotation.set(0,$.h,0),f.scale.setScalar(Math.max(.001,$.size)),f.updateMatrix(),f.matrix.toArray(x.array,S.indexOf($)*16),x.needsUpdate=!0);let{car:Ht}=$.rival,Bt=Ht.userData;Ht.visible=$.size>.02,Ht.position.set($.x,0,$.z),Ht.scale.setScalar(Math.max(.02,$.size)),Ht.rotation.set(0,$.h,0),$.rival.v=$.v,Bt.body.rotation.z=Tt($.v*$.turn/42,-1,1)*.085,Bt.body.rotation.x=-Tt($.push/36,-1,1)*.065;let Kt=$.push<-7;Bt.halo.visible=Kt,Bt.brake.emissiveIntensity=Kt?3.4:2;for(let re of Bt.wheels)re.spin.rotation.x+=$.v*P/.52,re.front&&(re.hub.rotation.y=Tt($.turn*.5,-.4,.4));for(let re of Bt.flames)re.visible=Mt&&$.push>5,re.visible&&re.scale.set(1,1,.7+Math.random()*.5)}for(let $ of u)$.instanceMatrix.needsUpdate=!0;N.children[0].rotation.y+=P*.8}}}var mc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>ie([[Jt(.3,.22,.5,10),16251131,0,-.95],[Jt(.42,.3,.5,10),16251131,0,-.45],[Jt(.2,.42,.8,10),16251131,0,.2],[Jt(.22,.2,.22,10),14689836,0,.64],[new Un(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>ie([[Lt(1.24,1.24,1.24),13208906],[Lt(1.3,.16,1.3),10118448,0,.57],[Lt(1.3,.16,1.3),10118448,0,-.57],[Lt(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>ie([[Jt(.5,.5,1.3,12),3112182],[Jt(.53,.53,.1,12),16054011,0,.3],[Jt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>ie([[ze(.36,1.1,10),16738842],[Jt(.17,.24,.2,10),16777215,0,.1],[Lt(.85,.08,.85),16738842,0,-.51]])}},_m=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),QT={pins:_m([1,2,3,4],1.7,0,1.5),crates:_m([4,3,2],1.36,1.3,0),barrels:_m([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},t2=["pins","crates","barrels","pins","cones","crates"],e2=26,n2=130;function D_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(d=>t2.forEach(u=>{for(let m=0;m<400;m++){let y=d+(e()-.5)*2,g=60+e()*300,x=Math.sin(y)*g,M=Math.cos(y)*g,S=t.near(x,M);if(S.d<24||S.d>46||!t.clear(x,M)||i.some(C=>Math.hypot(C.x-x,C.z-M)<48))continue;let _=Math.atan2(x-S.x,M-S.z),w=Math.sin(_),v=Math.cos(_),p=u==="cones"?24:5,b=t.free(x,M,6);for(let C=-S.d+9;b&&C<=p;C+=5)b=t.free(x+w*C,M+v*C,3.4);if(!b)continue;let D={kind:u,x,z:M,h:_,items:[],awake:!1,down:0,clock:0};i.push(D);for(let[C,N,H]of QT[u]){let V={home:{x:x+v*C+w*N,y:H+mc[u].h/2,z:M-w*C+v*N,face:_},n:s[u].length};s[u].push(V),D.items.push(V),r(V)}return}}));function r(d){Object.assign(d,{...d.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new qe;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(mc).map(([d,u])=>{let m=new li(u.make(),En,Math.max(1,s[d].length));return m.castShadow=!0,m.frustumCulled=!1,n.add(m),s[d].forEach(y=>l(m,y)),[d,m]}));function l(d,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),d.setMatrixAt(u.n,o.matrix),d.instanceMatrix.needsUpdate=!0}let c=0;function h(d,u,m,y,g){u.hit||(u.hit=!0,d.down++,c++),Object.assign(u,{vx:m,vz:y,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(m,y);x>.5&&(u.face=Math.atan2(m,y),u.spin=Math.min(14,1.5+x/mc[d.kind].h*.8)),d.awake=!0}function f(d,u,m){let y=mc[d.kind],g=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,_=d.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(_-u.roll)*Math.min(1,m*9),Math.abs(_-u.roll)<.02&&(u.roll=_,u.moving=!1),u.y=g();return}if(u.vy-=e2*m,u.x+=u.vx*m,u.y+=u.vy*m,u.z+=u.vz*m,u.roll+=u.spin*m,u.y<1.6){let S=Math.exp(-m*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let M=Math.exp(-m*2.2);u.vx*=M,u.vz*=M,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let d=c;return c=0,d},update(d,u){let m=null,y=Math.sin(d.h),g=Math.cos(d.h),x=Math.hypot(d.vx,d.vz);for(let M of i){let S=Math.hypot(d.x-M.x,d.z-M.z);if(S>n2){if(M.down&&!M.awake){for(let w of M.items)r(w),l(a[M.kind],w);M.down=0}}else if(S<60&&x>1.5&&d.y<1.6){let{r:w}=mc[M.kind],v=!M.down;for(let p of M.items){if(p.y-d.y>2.1||p.moving&&p.hit&&p.vy>0)continue;let b=p.x-d.x,D=p.z-d.z,C=Tt(b*y+D*g,-1.2,1.2),N=b-y*C,H=D-g*C,z=Math.hypot(N,H);if(z>w+.95)continue;let V=.8+Math.random()*.35,J=(1+x*.07)/Math.max(.3,z);h(M,p,d.vx*V+N*J,d.vz*V+H*J,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),d.vx*=.994,d.vz*=.994}if(v&&M.down){if(M.clock=0,M.kind==="crates"||M.kind==="barrels"){for(let p of M.items)if(!p.hit){let b=.25+Math.random()*.45;h(M,p,d.vx*b+Math.random()*4-2,d.vz*b+Math.random()*4-2,Math.random()*3)}}M.kind!=="pins"&&(m={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!M.awake)continue;M.awake=!1;for(let w of M.items)if(w.moving&&(f(M,w,u),M.awake=M.awake||w.moving,w.moved=!0,M.kind==="pins"&&Math.hypot(w.vx,w.vz)>1.2&&w.y<2.4)){for(let v of M.items)if(!v.hit&&Math.hypot(v.x-w.x,v.z-w.z)<1.05){let p=Math.hypot(v.x-w.x,v.z-w.z)||1;h(M,v,w.vx*.55+(v.x-w.x)/p*1.6,w.vz*.55+(v.z-w.z)/p*1.6,1)}}let _=M.clock;M.clock+=u,M.kind==="pins"&&_<1.5&&M.clock>=1.5&&(m=M.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${M.down} PIN${M.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:M.down*.06}),M.kind==="pins"&&M.clock<1.5&&(M.awake=!0)}return m},frame(d){for(let u of i)for(let m of u.items)m.moved&&(l(a[u.kind],m),m.moved=!1);for(let u in a)a[u].visible=i.some(m=>m.kind===u&&Math.hypot(m.x-d.x,m.z-d.z)<260)}}}var hs=520,di=300,er=7,gc=160,us=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Ea={roam:{names:["woods","desert","highlands"],sky:()=>Je.desert,seed:"free-roam",save:"",rings:[di],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Je.coast,peak:Je.volcano.peak}),seed:"isles",save:"-isles",rings:[di,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Je.coast.sea.color}},Sf=16761375,Ef=Math.PI*2/3,N_={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Ef+.38,n*Ef+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Ef+.38,n*Ef+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},U_=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),xc=(n,t)=>Math.floor(U_(n,t)/(Math.PI*2/3))%3;function i2(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of us){let a=Tt(t*Math.sin(o)+e*Math.cos(o),0,di),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var s2=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=us[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Jn={len:16,width:10,high:3,soft:2.5};function r2(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Jn.len+Jn.soft||a>Jn.width/2+Jn.soft)continue;let l=o<=Jn.len?o/Jn.len:1-(o-Jn.len)/Jn.soft;return Jn.high*l*Tt((Jn.width/2+Jn.soft-a)/Jn.soft,0,1)}return 0}function F_(n,t,e="roam",i=()=>{},s=[],r=!1){lm(n,t);let o=Ea[e]||Ea.roam,a=o.names,l=s2(o),c=o.save,h=(L,_t)=>i2(o.rings,L,_t),f=(L,_t)=>r2(l,L,_t),d=us[o.lake.region]+o.lake.turn,u={x:Math.sin(d)*o.lake.far,z:Math.cos(d)*o.lake.far,r:o.lake.r},m=new De,y=new De;m.add(y),n.add(m);let g=fn(Cn(o.seed)),x=r?A_(o.sky()):o.sky(),M=(L,_t)=>(L.set(Je[a[_t]].fog),r?R_(L):L),S=am(x,fn(5));n.add(S),n.fog=new Kr(x.fog,.0023);let _=L=>Object.assign(L,{userData:{own:!0}}),w=(L,_t,at=!1)=>{let wt=new ee(L,_t);return wt.receiveShadow=at,m.add(wt),wt},v=(L,_t,at,wt)=>{let lt=new ve;return lt.setAttribute("position",new Zt(L,3)),lt.setAttribute("color",new Zt(_t,3)),at&&lt.setAttribute("uv",new Zt(at,2)),lt.computeVertexNormals(),w(lt,_(new ci({vertexColors:!0,side:Ve,map:wt||null})),!0)};{let L=[],_t=[],at=a.map(U=>new bt(Je[U].ground)),wt=new bt,lt=180,kt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],gt=U=>{let A=(U/(Math.PI*2/3)%3+3)%3,Q=Math.floor(A),yt=A-Q;return wt.copy(at[Q]),yt<.06?wt.lerp(at[(Q+2)%3],.5-yt/.12):yt>.94&&wt.lerp(at[(Q+1)%3],.5-(1-yt)/.12),[wt.r,wt.g,wt.b]},Nt=(U,A)=>[Math.sin(U)*A,-.02,Math.cos(U)*A];for(let U=0;U<lt;U++){let A=U/lt*Math.PI*2,Q=(U+1)/lt*Math.PI*2;for(let yt=0;yt<kt.length-1;yt++)for(let[ft,At]of[[A,kt[yt]],[Q,kt[yt+1]],[Q,kt[yt]],[A,kt[yt]],[A,kt[yt+1]],[Q,kt[yt+1]]])L.push(...Nt(ft,At)),_t.push(...gt(ft))}if(v(L,_t),o.sea){let U=w(new wr(3e3,40),_(new no({color:o.sea,specular:16771520,shininess:38})));U.rotation.x=-Math.PI/2,U.position.y=-1.2}}let p=(L,_t,at,wt,lt)=>{let kt=[],gt=[],Nt=[],U=new bt(wt),A=0;for(let Q=0;Q<L.length-1;Q++){let[yt,ft]=L[Q],[At,It]=L[Q+1],dt=Math.hypot(At-yt,It-ft),mt=(It-ft)/dt*_t,Pt=-(At-yt)/dt*_t;for(let[Yt,T,O,W]of[[yt+mt,ft+Pt,0,A],[yt-mt,ft-Pt,1,A],[At-mt,It-Pt,1,A+dt],[yt+mt,ft+Pt,0,A],[At-mt,It-Pt,1,A+dt],[At+mt,It+Pt,0,A+dt]])kt.push(Yt,at,T),gt.push(U.r,U.g,U.b),Nt.push(O,W/16);A+=dt}v(kt,gt,Nt,lt)},b=o.rings.map(L=>Array.from({length:145},(_t,at)=>[Math.sin(at/144*Math.PI*2)*L,Math.cos(at/144*Math.PI*2)*L])),D=[...b,...us.map(L=>[[0,0],[Math.sin(L)*di,Math.cos(L)*di]])];D.forEach((L,_t)=>{if(p(L,er,.02+_t*.002,5858432,js),_t>=b.length)for(let at=14;at<di-14;at+=9){let[wt,lt]=L[1],kt=at/di,gt=(at+4)/di;p([[wt*kt,lt*kt],[wt*gt,lt*gt]],.16,.05,16774872)}});for(let L of b)p(L,.16,.05,16774872);let C=w(new wr(u.r,48),_(new Ii({color:o.lake.color||Je[o.lake.place].patch,roughness:.15,metalness:.4})),!0);C.rotation.x=-Math.PI/2,C.position.set(u.x,.04,u.z);let N=new Map,H=new Map,z=new qe,V=(L,_t,at)=>Math.floor(L/at)+","+Math.floor(_t/at),J=(L,_t,at)=>{let wt=(at===y?"x":"w")+V(L,_t,gc);if(!N.has(wt)){let lt=new De;lt.userData={x:(Math.floor(L/gc)+.5)*gc,z:(Math.floor(_t/gc)+.5)*gc},at.add(lt),N.set(wt,lt)}return N.get(wt)},et=(L,_t,{parent:at=m,shadow:wt=!1,material:lt=En}={})=>{let kt=new Map;for(let gt of _t){let Nt=J(gt.x,gt.z,at);kt.has(Nt)||kt.set(Nt,[]),kt.get(Nt).push(gt)}for(let[gt,Nt]of kt){let U=new li(L,lt,Nt.length);Nt.forEach((A,Q)=>{z.position.set(A.x,0,A.z),z.rotation.set(0,A.rot||0,0),z.scale.setScalar(A.sc||1),z.updateMatrix(),U.setMatrixAt(Q,z.matrix)}),U.castShadow=wt,U.computeBoundingSphere(),gt.add(U)}},R=a.map(()=>[[],[],[],[]]),P=a.map(L=>Je[L].thick),B=(L,_t)=>l.some(at=>Math.hypot(L-at.x-Math.sin(at.dir)*24,_t-at.z-Math.cos(at.dir)*24)<52);for(let L=-hs;L<hs;L+=21)for(let _t=-hs;_t<hs;_t+=21){let at=L+g()*17,wt=_t+g()*17,lt=Math.hypot(at,wt),kt=g(),gt=.7+g()*.7,Nt=g()*7;if(lt>hs-8||lt<36||h(at,wt).d<er+7||Math.hypot(at-u.x,wt-u.z)<u.r+5||B(at,wt)||kt<.3)continue;let U=xc(at,wt),A=kt<.55?3:kt<.72?0:kt<.88?1:2;if(R[U][A].push({x:at,z:wt,sc:gt,rot:Nt}),A===3)continue;let Q=V(at,wt,20);H.has(Q)||H.set(Q,[]),H.get(Q).push({x:at,z:wt,r:P[U][A]*gt})}a.forEach((L,_t)=>{let[at,wt,lt,kt,gt]=xf[L](),Nt=R[_t][3].filter(A=>Math.hypot(A.x,A.z)<di),U=R[_t][3].filter(A=>Math.hypot(A.x,A.z)>=di);for(let A of Nt){let Q=V(A.x,A.z,20);H.has(Q)||H.set(Q,[]),H.get(Q).push({x:A.x,z:A.z,r:P[_t][0]*A.sc})}et(at,[...R[_t][0],...Nt],{shadow:!0}),et(at,U,{parent:y}),et(wt,R[_t][1],{shadow:!0}),et(lt,R[_t][2]),kt&&et(kt,R[_t][1],{material:Ps}),gt&&et(gt,R[_t][2],{material:Ps})});let G=Array.from({length:360},(L,_t)=>({x:Math.sin(_t/360*Math.PI*2)*(hs+2),z:Math.cos(_t/360*Math.PI*2)*(hs+2),rot:_t/360*Math.PI*2}));et(ie([[Lt(.4,1.4,.4),14689836,0,.7],[Lt(9,.2,.1),16250094,0,1]]),G);for(let L of l){let _t=Jn.width+Jn.soft*2,at=Jn.len+Jn.soft,wt=new qn(_t,at,Math.round(_t/1.25),Math.round(at/1.25)).toNonIndexed(),lt=wt.attributes.position,kt=[];for(let gt=0;gt<lt.count;gt++){let Nt=lt.getX(gt),U=lt.getY(gt)+at/2,A=L.x+Math.sin(L.dir)*U+Math.cos(L.dir)*Nt,Q=L.z+Math.cos(L.dir)*U-Math.sin(L.dir)*Nt;lt.setXYZ(gt,A,f(A,Q)+.06,Q);let yt=new bt(Math.abs(Nt)>Jn.width/2||U>Jn.len?16742938:4033535);kt.push(yt.r,yt.g,yt.b)}wt.setAttribute("color",new Zt(kt,3)),wt.computeVertexNormals(),w(wt,_(new ci({vertexColors:!0,side:Ve})),!0)}let F=us.map((L,_t)=>{let at=new De,wt=185;for(let kt of[-er-1.2,er+1.2]){let gt=new ee(new Sn(.6,8,.6),fo);gt.position.set(kt,4,0),at.add(gt)}let lt=ba("SPEED TRAP",er*2+3,2.2,"#11141d","#ffd21f");return lt.position.y=8,at.add(gf(lt)),at.position.set(Math.sin(L)*wt,0,Math.cos(L)*wt),at.rotation.y=L+Math.PI,m.add(at),{k:_t,a:L,far:wt}}),Y=new Set((pt.get("wheels"+c)||[]).filter(L=>Number.isInteger(L))),$=[];for(let[L,_t]of us.entries()){$.push([Math.sin(_t)*80,Math.cos(_t)*80,1.3],[Math.sin(_t)*265,Math.cos(_t)*265,1.3]);let at=_t+Math.PI/3;$.push([Math.sin(at)*di,Math.cos(at)*di,1.3]);let wt=l[L*o.ramps.length];$.push([wt.x+Math.sin(wt.dir)*30,wt.z+Math.cos(wt.dir)*30,3.6])}for($.push([u.x,u.z,1.3]);$.length<24;){let L=g()*Math.PI*2,_t=90+g()*(hs-140),at=Math.sin(L)*_t,wt=Math.cos(L)*_t;h(at,wt).d>25&&!B(at,wt)&&!(H.get(V(at,wt,20))||[]).some(lt=>Math.hypot(lt.x-at,lt.z-wt)<lt.r+4)&&$.push([at,wt,1.3])}a.forEach((L,_t)=>{let at=_f[L]();for(let wt=0;wt<200;wt++){let lt=us[_t]+(g()-.5)*1.7,kt=70+g()*190,gt=Math.sin(lt)*kt,Nt=Math.cos(lt)*kt,U=h(gt,Nt),A=U.d>24&&!B(gt,Nt)&&Math.hypot(gt-u.x,Nt-u.z)>u.r+14&&!$.some(([ft,At])=>Math.hypot(ft-gt,At-Nt)<18);for(let ft=-1;ft<=1&&A;ft++)for(let At=-1;At<=1;At++)(H.get(V(gt+ft*20,Nt+At*20,20))||[]).some(It=>Math.hypot(It.x-gt,It.z-Nt)<9+It.r)&&(A=!1);if(!A&&wt<199)continue;let Q=[{x:gt,z:Nt,rot:Math.atan2(U.x-gt,U.z-Nt)}];et(at.solid,Q,{shadow:!0}),at.glow&&et(at.glow,Q,{material:Ps});let yt=V(gt,Nt,20);H.has(yt)||H.set(yt,[]),H.get(yt).push({x:gt,z:Nt,r:5});break}});let q=new ei(.35,.35,30,8,1,!0),tt=ie([[new Fn(.8,.22,8,20),Sf],[new Un(.22,8,6),Sf],...[0,1,2,3,4].map(L=>{let _t=L/5*Math.PI*2,at=Lt(.14,.75,.14);return at.rotateZ(_t),[at,Sf,-Math.sin(_t)*.38,Math.cos(_t)*.38]})]),st=_(new be({color:new bt(1.8,1.8,1.8),vertexColors:!0})),Mt=_(new be({color:Sf,transparent:!0,opacity:.22,depthWrite:!1,blending:Bn,side:Ve})),ht=$.map(([L,_t,at],wt)=>{let lt=new De,kt=new ee(tt.clone(),st),gt=new ee(q,Mt);return kt.position.y=at,gt.position.y=at+17,lt.add(kt,gt),lt.position.set(L,0,_t),lt.visible=!Y.has(wt),m.add(lt),{n:wt,x:L,y:at,z:_t,group:lt,spinner:kt}});tt.dispose();let St=(L,_t,at)=>{if(Math.hypot(L,_t)>hs-12||B(L,_t))return!1;for(let wt=-1;wt<=1;wt++)for(let lt=-1;lt<=1;lt++)if((H.get(V(L+wt*20,_t+lt*20,20))||[]).some(kt=>Math.hypot(kt.x-L,kt.z-_t)<kt.r+at))return!1;return!0},Ht=w_(m,{...N_[Ea[e]?e:"roam"],id:Ea[e]?e:"roam",ring:di,half:er,spokes:us,free:St,pave:p,steel:fo,save:c,random:fn(Cn(o.seed+" events")),traps:F,ramp:l[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),Bt=D_(m,{spokes:us,near:h,free:St,random:fn(Cn(o.seed+" smash")),clear:(L,_t)=>Math.hypot(L,_t)<hs-40&&Math.hypot(L-u.x,_t-u.z)>u.r+12&&!$.some(([at,wt])=>Math.hypot(at-L,wt-_t)<16)&&!Ht.events.some(at=>Math.hypot(at.x-L,at.z-_t)<22||at.px!==void 0&&Math.hypot(at.px-L,at.pz-_t)<22)}),Kt=L_(m,{rings:o.rings,ring:di,spokes:us,random:fn(Cn(o.seed+" traffic")),night:r},s),re=N_[Ea[e]?e:"roam"].zones,ut=(L,_t)=>Math.abs(Math.hypot(L,_t)-di)<20&&re.some(([at,wt])=>{let lt=U_(L,_t);return lt>at-.06&&lt<wt+.06}),Rt=C_(m,{rings:o.rings,ring:di,spokes:us,half:er,night:r,clear:(L,_t)=>!B(L,_t)&&!ut(L,_t)&&Math.hypot(L-u.x,_t-u.z)>u.r+4&&!F.some(at=>Math.hypot(Math.sin(at.a)*at.far-L,Math.cos(at.a)*at.far-_t)<18)}),Ct={pos:new X,t:new X(0,0,1),r:new X(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Gt={...x},Dt=new bt,ae=0,$t=null,jt=null,Me=0,Re=null;return{id:Ea[e]?e:"roam",roam:!0,S:[Ct],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Gt,biomeName:a[0],placeAt:L=>a[xc(L.x,L.z)],world:m,sky:S,extra:y,wheels:ht,found:Y,roads:D,lake:u,edge:hs,heightAt:f,events:Ht,traffic:Kt,smash:Bt,lamps:Rt,night:r,fallen:()=>Bt.count()+Rt.count(),count:()=>`${Y.size}/${ht.length} wheels, ${Ht.won()}/${Ht.events.length} events`,surface(L){ae=xc(L.x,L.z);let _t=Math.hypot(L.x-u.x,L.z-u.z)<u.r,at=Je[a[ae]];Ct.patch=_t||h(L.x,L.z).d>er+.5&&Math.hypot(L.x,L.z)>18,Gt.grip=_t?o.lake.grip:at.patchName==="ice"?4.2:at.grip,Gt.patchName=_t?o.lake.word:at.patchName==="ice"?"snow":at.patchName,Gt.dust=at.dust},near(L,_t){let at=[],wt=Math.floor(L/20),lt=Math.floor(_t/20);for(let kt=-1;kt<=1;kt++)for(let gt=-1;gt<=1;gt++){let Nt=H.get(`${wt+kt},${lt+gt}`);Nt&&at.push(...Nt)}return at.push(...Kt.solids(L,_t)),at},nearestRoad:(L,_t)=>h(L,_t),update(L,_t){let at=Ht.update(L,_t,Kt.busy),wt=Kt.update(L,_t,!Ht.line);at=at||wt,Rt.update(L,_t);let lt=Bt.update(L,_t);lt&&!at&&(at=Ht.line?{nitro:lt.nitro,strike:lt.strike}:lt);for(let gt of ht)!Y.has(gt.n)&&Math.hypot(gt.x-L.x,gt.z-L.z)<3.2&&Math.abs(L.y+1-gt.y)<3&&(Y.add(gt.n),pt.set("wheels"+c,[...Y]),gt.group.visible=!1,at={text:Y.size===ht.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Y.size}/${ht.length}`,secs:2,tone:880});let kt=Math.round(Math.hypot(L.vx,L.vz)*3.6);for(let gt of F){let Nt=L.x*Math.sin(gt.a)+L.z*Math.cos(gt.a),U=Math.abs(L.x*Math.cos(gt.a)-L.z*Math.sin(gt.a));if($t&&U<er+1&&($t[gt.k]-gt.far)*(Nt-gt.far)<0&&kt>40){let A=pt.get("trap"+c+gt.k)||0;kt>A&&pt.set("trap"+c+gt.k,kt),at=Ht.record("trap"+gt.k,kt)}}if($t=F.map(gt=>L.x*Math.sin(gt.a)+L.z*Math.cos(gt.a)),L.air&&!jt&&(jt={x:L.x,z:L.z,t:0}),jt&&L.air&&(jt.t+=_t),jt&&!L.air){let gt=Math.round(Math.hypot(L.x-jt.x,L.z-jt.z));if(jt.t>.45&&gt>=5){let Nt=pt.get("jump"+c)||0;gt>Nt&&pt.set("jump"+c,gt),at=Ht.record("jump",gt)}jt=null}return at},moved(){$t=null,jt=null,Ht.stop(),Kt.stop()},frame(L,_t,at,wt,lt){Kt.frame(L,_t,()=>!at&&!Ht.target,wt,lt),Bt.frame(L),Rt.frame(L),Me+=_t;let kt=Je[a[xc(L.x,L.z)]].air;kt!==Re&&(Re=kt,i(kt));for(let gt of ht)gt.spinner.rotation.y=Me*2+gt.n;for(let gt of N.values())gt.visible=Math.hypot(gt.userData.x-L.x,gt.userData.z-L.z)<430;n.fog.color.lerp(M(Dt,xc(L.x,L.z)),Math.min(1,_t*1.5))}}}var o2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",O_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>o2[n%32]).join(""),ym=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,vm=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],_c="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",pI=new RegExp(`^(?:roam|roam-isles|${_c})$`);var mo=40,a2=.045;function B_(n,t,e){let i=new Map,s=new X;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let d=new Float32Array(mo*12),u=new Float32Array(mo*16),m=[];for(let M=0;M<mo-1;M++)for(let S of[0,2]){let _=M*4+S;m.push(_,_+1,_+5,_,_+5,_+4)}let y=new ve;y.setIndex(m),y.setAttribute("position",new Qe(d,3)),y.setAttribute("color",new Qe(u,4));let g=new ee(y,new be({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ve,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:f,ribbon:g,geo:y,pos:d,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=a2,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>mo-1&&l.trail.shift());let d=[...l.trail,c],u=new bt(c.colour);for(let m=0;m<mo;m++){let y=d[Math.max(0,m-(mo-d.length))],g=Tt((m-(mo-d.length))/d.length,0,1),x=2.2,M=y.x-Math.sin(y.h)*x,S=y.z-Math.cos(y.h)*x,_=.3+g*.55,w=Math.cos(y.h)*_,v=-Math.sin(y.h)*_;l.pos.set([M-w,y.y+.75,S-v,M+w,y.y+.75,S+v,M,y.y+.45,S,M,y.y+1.15,S],m*12);for(let p=0;p<4;p++)l.col.set([u.r,u.g,u.b,g*.8],(m*4+p)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let d of i.keys())l.some(u=>u.id===d)||o(d);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360);for(let d of l){let u=i.get(d.id)||r(d.id);a(u,d,h),s.set(d.x,d.y+2.7,d.z).applyMatrix4(t.matrixWorldInverse);let m=s.z>-1,y=Math.max(1,Math.abs(s.z)),g=s.x/(y*f*t.aspect),x=m?-1:s.y/(y*f),M=m?"\u25BC ":g<-.92?"\u25C0 ":g>.92?"\u25B6 ":"";g=Tt(g,-.86,.86),x=Tt(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((g+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let S=Math.hypot(d.x-c.x,d.z-c.z),_=`${M}${d.name} ${Ur(S,S<100?1:10)}`;_!==u.said&&(u.said=_,u.text.textContent=_),u.dot.style.background=d.colour,u.tag.style.opacity=S<9&&!M?.35:1}}}}var k_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",z_=280,nr={go:.15,side:.25,turn:.06,high:.3};function Mm(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(z_,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,m=Pe(f[0],d[0],u),y=Pe(f[1],d[1],u),g=Pe(f[2],d[2],u),x=f[3]+Ne(f[3],d[3])*u,M=1/0,S=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let H=(i[N].pos.x-m)**2+(i[N].pos.z-g)**2;H<M&&(M=H,S=N)}o=S;let _=i[o],w=m-_.pos.x,v=g-_.pos.z,p=w*_.r.x+v*_.r.z,b=Tt(Math.round(((o-s)*hn+w*_.t.x+v*_.t.z-a)/nr.go),0,255);a+=b*nr.go;let D=y-_.pos.y-Zn(_,p)-(w*_.t.x+v*_.t.z)*l2(i,o),C=b*65536+Tt(Math.round(p/nr.side)+32,0,63)*1024+Tt(Math.round(Ne(Math.atan2(_.t.x,_.t.z),x)/nr.turn)+16,0,31)*32+Tt(Math.round(D/nr.high),0,31);for(let N of[262144,4096,64,1])l+=k_[Math.floor(C/N)%64]}return l}var l2=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/hn:0;function bm(n,t,e){if(n.length%4||n.length<40||n.length>z_*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+k_.indexOf(f),0);o+=Math.floor(c/65536)*nr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*nr.side,turn:(Math.floor(c/32)%32-16)*nr.turn,high:c%32*nr.high})}let a=(l,c,h)=>{let[f,d,u,m]=[c-1,c,c+1,c+2].map(y=>r[Tt(y,0,r.length-1)][l]);return d+.5*h*(u-f+h*(2*f-5*d+4*u-m+h*(3*(d-u)+m-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),d=h-f,u=Tt(s+a("gone",f,d)/hn,0,i.length-1.001),m=Math.floor(u),y=u-m,g=i[m],x=i[m+1],M=Tt(a("side",f,d),-8,8),S=Math.atan2(g.t.x,g.t.z),_=w=>Pe(g.pos[w]+g.r[w]*M,x.pos[w]+x.r[w]*M,y);return[_("x"),Pe(g.pos.y,x.pos.y,y)+Zn(g,M)+Math.max(0,Pe(r[f].high,r[f+1].high,d)),_("z"),S+Ne(S,Math.atan2(x.t.x,x.t.z))*y+Pe(r[f].turn,r[f+1].turn,d)]})}var Fr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>xa.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},Sm=Object.keys(Fr),c2=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${Sm.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Fr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,wf="1.5",H_=n=>n.setRGB(n.r**wf,n.g**wf,n.b**wf);function G_(n){let t={uPattern:{value:0},uSecond:{value:new bt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+c2).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+wf+" ) );")},t}var V_=(n,t,e)=>{n.uPattern.value=Math.max(0,Sm.indexOf(t)),n.uSecond.value.set(e)},W_=(n,t,e,i)=>Fr[Sm[n.uPattern.value]].look(t,e,i);var h2=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Rf=n=>Object.assign(new Bl(n),{onBeforeCompile:h2}),u2=(n,t)=>new be({color:new bt(n).multiplyScalar(t)}),X_=Rf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Tf=Rf({color:14278374,metalness:1,roughness:.18}),f2=new Ii({color:1316379,metalness:.2,roughness:.6}),$_=new Ii({color:1052948,roughness:.85}),d2=u2(16773583,2.3),p2=new Ii({color:14100014,roughness:.4});function Af(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=xa.clamp((t-r)/(a-r),0,1),d=a-r,u=(l-s)/Math.max(.001,a-i)*d,m=(h-o)/Math.max(.001,c-r)*d,y=f*f,g=y*f;return(2*g-3*y+1)*o+(g-2*y+f)*u+(-2*g+3*y)*l+(g-y)*m}}var Ee=-2.16,Ke=2.3,J_={Comet:{width:[[Ee,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[Ke,.8]],shoulder:[[Ee,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[Ke,.47]],deck:[[Ee,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[Ke,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Ee,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[Ke,.96]],shoulder:[[Ee,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[Ke,.72]],deck:[[Ee,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[Ke,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Ee,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[Ke,.6]],shoulder:[[Ee,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[Ke,.4]],deck:[[Ee,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[Ke,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Ee,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[Ke,1]],shoulder:[[Ee,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[Ke,.8]],deck:[[Ee,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[Ke,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Ee,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[Ke,.72]],shoulder:[[Ee,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[Ke,.52]],deck:[[Ee,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[Ke,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Ee,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[Ke,.74]],shoulder:[[Ee,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[Ke,.74]],deck:[[Ee,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[Ke,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Ee,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[Ke,1]],shoulder:[[Ee,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[Ke,.9]],deck:[[Ee,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[Ke,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},m2=n=>({width:Af(n.width),shoulder:Af(n.shoulder),deck:Af(n.deck)}),ir=.46,Ta=[[1.36,.99],[-1.32,1.05]];function g2(n){let t=.32;for(let[e]of Ta){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,ir+Math.sqrt(s*s-i*i)))}return t}function x2({width:n,shoulder:t,deck:e},i){let s=n(i),r=g2(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function wa(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,d)=>{for(let u=e;u<=i;u++)r.push(n[d][u][0]*c,n[d][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let d=0;d<a-1;d++){let u=h+f*a+d,m=u+1,y=u+a,g=y+1;c>0?o.push(u,m,y,m,g,y):o.push(u,y,m,m,y,g)}}let l=new ve;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function q_(n,t,e){let i=new Ci([...n.map(([r,o])=>new vt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new vt(-r,o))]),s=new eo(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Y_(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new ke().compose(new X(i,s,r),new Ai().setFromEuler(new Oi(o,a,l)),new X(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Nr(e)]))}}}var fe=(n,t,e)=>new Sn(n,t,e),wn=(n,t,e=16,i=n)=>new ei(n,i,t,e),_2={};function y2(n){let t=J_[n],e=m2(t),{width:i,deck:s}=e,r=Y_(),o=[];for(let v=0;v<=72;v++)o.push(Ee+(Ke-Ee)*v/72);let a=o.map(v=>x2(e,v));r.add("trim",wa(a,o,0,3)),r.add("paint",wa(a,o,3,9)),r.add("paint",q_(a[0],Ee,!1)),r.add("paint",q_(a.at(-1),Ke,!0));let l=Af(t.roof),c=[];for(let v=0;v<=40;v++)c.push(t.from+(t.front-t.from)*v/40);let h=c.map(v=>{let p=l(v),b=s(v)-.02,D=Math.max(0,p-b),C=Math.min(1,D/.5);return[[.86-.06*C,b],[.84-.26*C,b+D*.9],[(.84-.26*C)*.86,b+D*.975],[0,b+D]]});r.add("glass",wa(h,c,0,1)),r.add("paint",wa(h,c,1,2));let f=t.front-.72;r.add("paint",wa(h,c,2,3,v=>v>t.glassTail&&v<f)),r.add("glass",wa(h,c,2,3,v=>v<=t.glassTail||v>=f));for(let v of[-1,1]){let p=Math.max(t.glassTail+.1,-.62),b=s(p);r.add("paint",fe(.05,l(p)-b,.11),v*.71,(l(p)+b)/2-.02,p,0,0,v*.42);for(let D of[-.62,.62])r.add("trim",fe(.012,.42,.018),v*(i(D)+.003),.66,D,0,0,v*-.04);r.add("chrome",fe(.03,.03,.16),v*(i(-.42)+.005),.78,-.42)}let d=i(2.2),u=s(Ke)-.43;if(r.add("trim",fe(d*1.85,.05,.24),0,.29,2.2),r.add("trim",fe(d*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let v of[-1,1])r.add("chrome",wn(.2,.1,20),v*.56,.82,2.14,Math.PI/2-.12),r.add("head",wn(.155,.1,20),v*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",fe(.5,.03,.03),0,.62,2.32),r.add("chrome",fe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",fe(d*1.8,.2,.04),0,s(Ke)-.13,2.3);for(let v of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",wn(.115,.05,18),v,s(Ke)-.13,2.32,Math.PI/2),r.add("head",wn(.09,.05,18),v,s(Ke)-.13,2.335,Math.PI/2);for(let v of[-.2,-.13,-.06])r.add("chrome",fe(.74,.014,.03),0,s(Ke)+v,2.325)}else if(n==="Wisp")r.add("head",fe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let v of[-.54,.54])r.add("trim",fe(.56,.04,.24),v*d/.85,s(2.04)+.012,2.04,.36,v>0?.14:-.14),r.add("head",fe(.46,.045,.085),v*d/.85,s(2.07)+.032,2.07,.36,v>0?.14:-.14);for(let v of[-1,1]){if(r.add("trim",fe(.12,.1,1.5),v*1,.33,0),n==="Comet"||n==="Arrow")for(let D=0;D<3;D++)r.add("trim",fe(.05,.035,.5),v*(i(-.9)-.06+D*.012),.56+D*.085,-.9,.12);let p=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",fe(.2,.035,.05),v*(b-.14),p-.03,t.front-.28),r.add("paint",fe(.14,.085,.1),v*b,p,t.front-.28,0,v*.2)}let m=i(Ee),y=s(Ee)-.16;if(r.add("trim",fe(m*1.8,.26,.05),0,y-.02,Ee-.015),n==="Badger"||n==="Pebble")for(let v of[-1,1])for(let p of[0,.15])r.add("brake",wn(.075,.05,16),v*(m-.2),y-.08+p,Ee-.04,Math.PI/2);else if(n==="Thumper")for(let v of[-1,1])for(let p=0;p<3;p++)r.add("brake",fe(.15,.16,.04),v*(m-.2-p*.2),y,Ee-.045);else{if(r.add("brake",fe(m*1.67,.085,.04),0,y+.02,Ee-.045),n==="Comet")for(let v of[-.72,.72])r.add("brake",fe(.3,.05,.04),v,y-.08,Ee-.045);if(n==="Arrow")for(let v of[-1,1])r.add("brake",wn(.07,.05,16),v*.62,y-.1,Ee-.04,Math.PI/2)}r.add("chrome",fe(.44,.12,.02),0,y-.085,Ee-.05),r.add("trim",fe(.34,.05,.02),0,y-.085,Ee-.055),r.add("trim",fe(1.7,.14,.3),0,.36,Ee+.08,-.25);for(let v of[-.24,0,.24])r.add("trim",fe(.035,.13,.36),v,.31,Ee);for(let v of[-.55,.55])r.add("chrome",wn(.095,.2),v,.47,Ee-.04,Math.PI/2),r.add("trim",wn(.068,.02),v,.47,Ee-.145,Math.PI/2);for(let[v,p]of Ta)for(let b of[-1,1])r.add("trim",wn(.25,.04,20),b*(p+.08),ir,v,0,0,Math.PI/2),r.add("caliper",fe(.07,.14,.2),b*(p+.125),ir+.15,v);if(n==="Comet"){let v=new Ci;v.moveTo(-.22,0),v.quadraticCurveTo(.02,.09,.22,.02),v.quadraticCurveTo(0,-.02,-.22,0);let p=new Xs(v,{depth:2.08,bevelEnabled:!1,curveSegments:6});p.translate(0,0,-1.04),p.rotateY(-Math.PI/2),r.add("paint",p,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",fe(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",fe(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",fe(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",fe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",fe(1,.05,.09),0,1.57,.02);for(let p of[-.36,-.12,.12,.36])r.add("trim",fe(.19,.14,.09),p,1.65,.02),r.add("head",fe(.14,.09,.02),p,1.65,.07);for(let p of[-1,1])r.add("trim",fe(.36,.32,.04),p*1.02,.3,-1.92);let v=new Fn(.62,.055,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[p]of Ta)for(let b of[-1,1])r.add("trim",v,b*(i(p)-.01),ir-.02,p)}else if(n==="Thumper"){let v=(p,b,D)=>{for(let C of[-1,1])for(let N=0;N<16;N++){let H=p+(b-p)*N/16,z=p+(b-p)*(N+1)/16,V=D(H),J=D(z);r.add("trim",fe(.2,.012,Math.hypot(z-H,J-V)+.012),C*.2,(V+J)/2+.034,(H+z)/2,-Math.atan2(J-V,z-H))}};v(t.front,Ke-.06,s),v(t.glassTail,f,p=>l(p)-.03),r.add("paint",fe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",fe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",fe(2,.07,.26),0,s(Ee)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",fe(1.7,.045,.3),0,1.16,-2,-.1);for(let v of[-1,1])r.add("paint",fe(.045,.32,.3),v*.84,1.02,-1.98,-.15),r.add("trim",fe(.03,.1,1.1),v*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let v of[-1,1])r.add("chrome",fe(.04,.04,.9),v*.42,1.98,-.3);for(let v of[-.62,0])r.add("chrome",fe(.88,.03,.04),0,2,v);r.add("caliper",fe(.66,.22,.44),0,2.12,-.32);for(let v of[-1,1])r.add("trim",fe(.05,.235,.455),v*.2,2.12,-.32);r.add("trim",wn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Ki(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let p of[-1,1])r.add("paint",fe(.1,.34,1.5),p*1.03,1.05,-1.38),r.add("trim",fe(.13,.04,1.52),p*1.03,1.235,-1.38);r.add("paint",fe(2,.34,.09),0,1.05,-2.1),r.add("trim",fe(1.94,.03,1.42),0,.925,-1.38);for(let p of[-1,1])r.add("trim",wn(.05,.72,10),p*.82,1.52,-.86),r.add("trim",wn(.045,.95,10),p*.82,1.45,-1.18,.72);r.add("trim",wn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let p of[-.54,-.18,.18,.54])r.add("trim",wn(.12,.1,14),p,1.98,-.86,Math.PI/2),r.add("head",wn(.095,.1,14),p,1.98,-.84,Math.PI/2);for(let p of[-.42,.42])r.add("chrome",wn(.04,.62,10),p,.62,2.44);for(let p of[.4,.66,.92])r.add("chrome",wn(.04,p>.9?.9:1.5,10),0,p,2.45,0,0,Math.PI/2);r.add("trim",wn(.05,.95,10),1,1.42,.78),r.add("trim",fe(.13,.13,.16),1,1.9,.82);let v=new Fn(.64,.07,6,16,Math.PI);v.rotateY(Math.PI/2);for(let[p]of Ta)for(let b of[-1,1])r.add("trim",v,b*(i(p)-.01),ir-.02,p);r.add("caliper",wn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Fn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let v=new Ci;v.moveTo(-.5,0),v.lineTo(.45,0),v.lineTo(-.4,.42),v.lineTo(-.55,.4);let p=new Xs(v,{depth:.05,bevelEnabled:!1});p.translate(0,0,-.025),p.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",p,b*.9,.96,-1.65),r.add("paint",wn(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[ir,-.08],[ir,.08],[.455,.17],[.4,.22],[.27,.2]].map(([v,p])=>new vt(v,p)),x=new Fl(g,24);x.rotateZ(Math.PI/2);let M=Y_(),S=t.spokes,_=new Fn(.29,.035,8,24);_.rotateY(Math.PI/2);for(let v of[-1,1]){M.add("rim",_,v*.19);for(let p=0;p<S*2;p++){let b=(Math.floor(p/2)/S+(p%2?.2:-.2)/S)*Math.PI*2;M.add("rim",fe(.035,.27,.15/S+.006),v*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}M.add("rim",wn(.085,.05,12),v*.2,0,0,0,0,Math.PI/2)}let w=(v,p)=>{let b=new Tr(v,p,12,1,!0);return b.translate(0,p/2,0),b.rotateX(-Math.PI/2),b};return{lamp:y,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:w(.2,2),flameInner:w(.11,1.1)}}var K_=(n,t)=>new be({color:new bt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Bn,depthWrite:!1,side:Ve}),v2=K_(16738836,1.15),M2=K_(3120383,1.25),b2=new yi({map:ji(),color:16722462,transparent:!0,opacity:0,blending:Bn,depthWrite:!1});function Em(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Rf({color:t,metalness:.75,roughness:.24,envMap:Tf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var Z_=85,S2=new ci({vertexColors:!0});function E2(n,t,e,i){let s=i.uSecond.value,r=new bt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new bt,c=(f,d,u=0,m=0,y=0,g=1)=>{let x=f.index?f.toNonIndexed():f.clone(),M=x.attributes.position.count,S=new Float32Array(M*3);l.set(d);for(let _=0;_<M;_++)l.toArray(S,_*3);if(d===e)for(let _=0,w=x.attributes.position;_<M;_++)H_(r.copy(l).lerp(s,W_(i,w.getX(_),w.getY(_),w.getZ(_)))).toArray(S,_*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,m,y),x.setAttribute("color",new Qe(S,3)),a.push(x)};for(let[f,d]of Object.entries(n.body))o[f]!==void 0&&c(d,o[f],0,t.lift,0);for(let[f,d]of Ta)for(let u of[-1,1]){let m=[u*d,ir*t.wheel,f,t.wheel];c(n.tyre,1052948,...m),c(n.rim,13225430,...m)}let h=new ee(Nr(a).scale(t.size||1,t.size||1,t.size||1),S2);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function wm(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?Z_-10:Z_);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function yc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),V_(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Ds(n=15659509,t=!1,e="Comet"){let i=J_[e],s=_2[e]||=y2(e),r=new De,o=new De,a=i.size||1;r.add(o);let l=new De;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Rf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=G_(c),f=new Ii({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),d={paint:c,trim:f2,glass:X_,chrome:Tf,head:d2,brake:f,caliper:p2,rubber:$_};for(let[x,M]of Object.entries(s.body)){let S=new ee(M,d[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],m=[];for(let[x,M]of Ta)for(let S of[-1,1]){let _=new De,w=new De;_.position.set(S*M*a,ir*i.wheel*a,x*a),_.scale.setScalar(i.wheel*a),_.add(w);let v=new ee(s.tyre,$_);v.castShadow=!0;let p=new ee(s.rim,Tf);m.push(p),w.add(v,p),r.add(_),u.push({hub:_,spin:w,front:x>0})}let y=[];for(let x of[-.55,.55]){let M=new De;M.position.set(x,.47,Ee-.14),M.visible=!1,M.add(new ee(s.flameOuter,v2),new ee(s.flameInner,M2)),l.add(M),y.push(M)}let g=new Ri(b2.clone());if(g.position.set(0,s.lamp,Ee-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new be({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(M=>{M.isMesh&&(M.material=x,M.castShadow=M.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>E2(s,i,c.color,h),body:o,wheels:u,rims:m,flames:y,halo:g,skin:c,brake:f,shiny:[c,X_,Tf]},r}var fs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},go={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Tm={Bronze:1,Silver:2,Gold:3},xo=()=>{let n=pt.get("tour");return n&&typeof n=="object"?n:{}},j_=(n,t)=>{let e=Tm[n]||0;e>(pt.get("rank")||0)&&pt.set("rank",e);let i=xo();t.startsWith("tour-")&&e>(i[t]||0)&&pt.set("tour",{...i,[t]:e})},Am=n=>Object.keys(Tm).find(t=>Tm[t]===n)||"",w2=()=>(pt.get("wheels")?.length||0)+(pt.get("wheels-isles")?.length||0),Rm=n=>{let t=fs[n].need;if(!t)return!0;let e=Object.values(xo());return w2()>=t.wheels||t.medal&&(pt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Q_=n=>{let t=fs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Cm=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function ty(n){return Cm.map(t=>{let e=Ds(t.paint,!1,t.body);return yc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function T2({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*hn/(53.5+17*i)}function ey(n,t){let{S:e,start:i,finish:s}=t,r=T2(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*hn));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*hn));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+hn/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],R2(o,t,h,a/c/c)}}var A2={Gold:.955,Silver:.985,Bronze:1.035};function ny(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*A2[r.medal]))}var Cf=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function R2(n,t,e,i){let{S:s}=t,r=s.length,o=Cf(s.map((u,m)=>Tt(n.lane*(1-Math.min(1,n.times[m]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let m=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let g=Math.abs(u.off+m*y)<6?u.off+m*y:u.off-m*y;for(let x=-30;x<=22;x++){let M=u.i+x;if(M<0||M>=r)continue;let S=Tt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Pe(o[M],g,S*S*(3-2*S))}}let a=s.map((u,m)=>[u.pos.x+u.r.x*o[m],u.pos.z+u.r.z*o[m]]),l=a.map((u,m)=>{let y=a[Math.min(m,r-2)],g=a[Math.min(m,r-2)+1];return Math.atan2(g[0]-y[0],g[1]-y[1])}),c=Cf(l.map((u,m)=>m?Ne(l[m-1],u)/hn:0),3),h=Cf(c.map((u,m)=>Math.sign(u)*.34*Tt((e[m]*e[m]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=Cf(e.map((u,m)=>m<r-1?(e[m+1]**2-u*u)/(2*hn):0),2),d=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&d.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/hn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:d,pull:t.biome.gravity||30}}function If(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Tt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*hn,d=Math.sign(f)*Tt((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-d*a)*(h.form||1),h.chasing=d*a<-.02;let u=0,m=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let g=y===c?y.side:y.plan.line[y.i]+y.dodge,x=m+h.dodge-g;y!==h&&Math.abs(h.i-y.i)*hn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Tt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-m,6-m)}vc(h,t)}}function vc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Pe(g[s],g[s+1],c),c=Tt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Pe(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Pe(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let d=Pe(r.y,o.lift<r.lift-1?r.y:o.y,c)+Zn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/hn;n.air=!1;for(let g of a.jumps){let x=i-g.at,M=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&M>d&&(d=M,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,d,n.z);let m=a.h[s]+Ne(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),m+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Tt(n.v*n.v*y/42,-1,1)*.085,f.body.rotation.x=-Tt(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let g of f.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Tt(y*9-n.slip*1.1,-.5,.5))}var Mi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],Mc={Relaxed:.93,Normal:1,Expert:1.05},iy=[10,7,5,3],_o="You",Im=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([_o,...Cm.map(e=>e.name)].map(e=>[e,0])),last:[]}),Pf=n=>`tour-${Mi[n.k].tracks[n.race]}${Mi[n.k].how||""}`,Aa=n=>n.race>=Mi[n.k].tracks.length,C2={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function sy(n,t){let[e,i]=C2[t.medal],s=fn(Cn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Mc[n.level]}function ry(n,t){t.forEach((e,i)=>{n.points[e]+=iy[i]}),n.last=t,n.race++,pt.set("cupNow",Aa(n)?null:n)}var Pm=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:iy[n.last.indexOf(t)]||0})),yo=()=>{let n=pt.get("cups");return n&&typeof n=="object"?n:{}};function oy(n,t){let e=yo(),i=Mi[n.k].name;t<(e[i]||9)&&pt.set("cups",{...e,[i]:t})}function Lf(){let n=pt.get("cupNow"),t=n&&Mi[n.k]&&Mc[n.level]&&Im(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Aa(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Lm={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function ay(n){let t=yo(),e=Lf();return Mi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(f=>`${(i.how==="s"?uo(Gn[f-1][1]):Je[Gn[f-1][1]]).emoji} ${Gn[f-1][0]}`).join(", ");let c=t[i.name],h=c?`${Lm[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var ly=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],I2=[14723374,12174550,12154431];function cy(n){let t=null,e=0,i=new X;function s(){t=new De,ly.slice(0,3).forEach(({x:o,h:a},l)=>{fi(3.7,a,5.6,1778227,o,a/2,0,t),fi(3.8,.12,5.7,I2[l],o,a-.04,0,t);let c=ba(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:d},u)=>{let{x:m,h:y,z:g=0}=ly[u],x=new X(m,y+.02,g).applyAxisAngle(new X(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var bc=20,Df=["TV","Chase","Low","Above","Free"],hy=["roadside","low","roadside","above","front","roadside","chase","circle"],dy=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],uy=10,fy=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function py(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,d=0,u=0,m=new X,y=new X;function g(_,w,v){let p=Math.max(0,w),b=1/0;for(let D=p;D<=Math.min(t.n,v);D++){let C=t.S[D].pos,N=(C.x-_[0])**2+(C.z-_[2])**2;N<b&&(b=N,p=D)}return p}let x=(_,w=_.i)=>{let v=t.S[w];return(_.x-v.pos.x)*v.r.x+(_.z-v.pos.z)*v.r.z};function M(_){let w=n.position,v=g([w.x,0,w.z],_.i-10,_.i+10),p=t.S[v],b=x(w,v),D=b-Tt(b,-de-.3,de+.3);w.x-=p.r.x*D,w.z-=p.r.z*D,w.y=Math.max(w.y,p.y+Zn(p,b)+.5)}function S(_,w,v){h-=v;let p=c==="roadside"&&_.i>u&&Math.hypot(m.x-_.x,m.z-_.z)>46;if(h>0&&!p)return c;let b=D=>t.S.slice(_.i,_.i+D).some(C=>C.tunnel);if(c=hy[l++%hy.length],h=4.2+l*7%5*.4,f=_.h,c==="roadside"){let D=_.i+Math.round(Tt(w*1.5,24,88)/hn),C=l%4<2?1:-1,N=0,H=0;for(let z=0;z<24&&!H;z++){let V=D+(z>>1)*2,J=z%2?-C:C;!t.beside.some(([et,R,P])=>R===J&&Math.abs(et-V)<=P)&&!t.S.slice(Math.max(0,V-30),V+4).some(et=>et.lift)&&(N=V,H=J)}if(!H||N>t.n-3||b(N-_.i+14))c="low";else{let z=t.S[N],V=H*(de+2.6);m.set(z.pos.x+z.r.x*V,z.pos.y+Zn(z,V)+1.8+l%3*.9,z.pos.z+z.r.z*V),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/bc)},load(_){({track:t,path:e,tape:i=null,hits:s=[]}=_),l=0,this.seek(0)},seek(_){r=Tt(_,0,this.length),a=0,h=0;let w=Math.floor(r*bc);o=i?i[w][0]:g(e[w],0,t.n)},play(_){return this.paused?!1:r>=this.length?(a+=_)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+_*this.speed),!1)},pose(_,w){let v=Math.min(e.length-2,Math.floor(r*bc)),p=Tt(r*bc-v,0,1),b=P=>e[Tt(P,0,e.length-1)],[D,C,N,H]=[v-1,v,v+1,v+2].map(b),z=Math.hypot(N[0]-C[0],N[2]-C[2])>12;_.x=z?C[0]:fy(D[0],C[0],N[0],H[0],p),_.z=z?C[2]:fy(D[2],C[2],N[2],H[2],p),_.y=z?C[1]:Pe(C[1],N[1],p),_.h=C[3]+Ne(C[3],N[3])*p;let V=r>=this.length||z?0:bc;if(_.vx=(N[0]-C[0])*V,_.vz=(N[2]-C[2])*V,_.vy=(N[1]-C[1])*V,!i)return _.i=o=g(C,o-2,o+12),_.drifting=_.air=!1,_.boost=_.steer=_.charge=0,null;let J=i[v],et=i[v+1]||J,R=P=>Pe(J[P],et[P],p);return _.i=J[0],_.drifting=!!J[1],_.boost=J[2],_.air=!!J[3],_.steer=R(4),_.charge=J[5],_.lead=R(6),w.roll=R(7),w.pitch=R(8),w.y=R(9),_.drifting&&(_.h-=_.steer*.2),J.slice(uy).map((P,B)=>R(uy+B))},hitsSoFar:()=>s.filter(_=>_.at<=r),film(_,w){let v=Math.hypot(_.vx,_.vz),p=n.aspect<1?1.35:1;f+=Ne(f,_.h)*(1-Math.exp(-7*w)),d+=w*.3;let b=(N,H,z)=>n.position.set(_.x+Math.sin(N)*H*p,_.y+z,_.z+Math.cos(N)*H*p),D=50;y.set(_.x,_.y+.8,_.z);let C=this.shot==="TV"?S(_,v,w):this.shot.toLowerCase();if(C==="roadside")n.position.copy(m),D=Tt(Math.atan(5.5*p/Math.max(4,m.distanceTo(y)))*115,12,62);else if(C==="chase")b(f+Math.PI,7.4,2.7),y.y+=.5,D=62;else if(C==="low")b(f+Math.PI*(x(_)>0?1.2:.8),5,.75),y.x+=Math.sin(_.h)*3,y.z+=Math.cos(_.h)*3,D=66;else if(C==="front")b(f+.35,6.4,1.3),D=56;else if(C==="above")b(f+Math.PI*.85,19,15),D=44;else if(C==="circle")b(d,9.5,2.6),D=52;else{let{yaw:N,up:H,far:z}=this.free,V=Math.cos(H)*z;n.position.set(_.x+Math.sin(N)*V,_.y+.7+Math.sin(H)*z,_.z+Math.cos(N)*V)}["chase","low","front","circle"].includes(C)&&M(_),n.lookAt(y),n.fov=D,n.updateProjectionMatrix()}}}async function my(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var Ra={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},gy=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,xy=()=>Object.fromEntries(Object.entries(Ra).map(([n,[,t]])=>[n,[...t]])),Gi=xy();{let n=pt.get("keys");n&&Object.keys(Ra).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>gy.test(e)))&&(Gi=Object.fromEntries(Object.keys(Ra).map(t=>[t,n[t].slice(0,2)])))}var Nf=n=>Object.keys(Gi).find(t=>Gi[t].includes(n));function _y(n,t){if(!gy.test(t))return!1;let e=Gi[n][0],i=Nf(t);return i===n?Gi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Gi[i]=Gi[i].filter(s=>s!==t),Gi[i].length||(Gi[i]=[e])),Gi[n][0]=t),pt.set("keys",Gi),!0}function yy(){Gi=xy(),pt.drop(n=>n==="keys")}var vy=null,My=async()=>{try{vy=await navigator.keyboard?.getLayoutMap?.()}catch{}},Dm={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},P2=n=>(!Dm[n]||Dm[n].length===1&&!n.startsWith("Arrow"))&&vy?.get(n)?.toUpperCase()||Dm[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Kn=n=>[...new Set(Gi[n].map(P2))];var Sy="BOOTSPRINT1.",vo=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Uf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Ca=(n,t,e=()=>!1)=>{let i={...Uf(n)};for(let[s,r]of Object.entries(Uf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&vo(r)&&(i[s]=vo(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Nm=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),Ff={tour:Ca,stats:Ca,eventWins:Ca,cups:(n,t)=>Ca(n,t,()=>!0),events:(n,t)=>Ca(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>Ca(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Nm(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Nm(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Nm(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!vo(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])Ff[n]=(t,e)=>vo(e)?vo(t)?Math.max(t,e):e:t;var L2=new RegExp(`^(?:${_c})$`);async function Ey(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var by=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},D2=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function wy(){let n={best:{}};for(let e in Ff){let i=pt.get(e);i!==null&&(n[e]=i)}for(let e of pt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=pt.get(e);vo(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Sy+(typeof CompressionStream=="function"?"z"+by(await Ey(t,new CompressionStream("deflate-raw"))):"p"+by(t))}async function Ty(n){let t=new RegExp(`${Sy.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=D2(t[2]);if(t[1]==="z"&&(s=await Ey(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Uf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in Ff)if(e[s]!==void 0&&e[s]!==null){let r=Ff[s](pt.get(s),e[s]);r!=null&&pt.set(s,r)}let i=0;for(let[s,r]of Object.entries(Uf(e.best)).slice(0,1e3)){if(!L2.test(s)||!Array.isArray(r)||!r.every(vo)||r[0]<20||r.length>8)continue;let o=pt.get("best4."+s);o&&o.time<=r[0]||(pt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var jn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Ry=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ni=()=>Ry(new Date),N2=()=>{let n=new Date;return n.setDate(n.getDate()-1),Ry(n)};function Um(){let n=pt.get("streak");return n&&(n.day===ni()||n.day===N2())?n.n|0:0}function Cy(){let n=pt.get("streak");if(n?.day===ni())return n.n|0;let t=Um()+1;return pt.set("streak",{day:ni(),n:t}),t}function Iy(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function Py(n){let t=new RegExp(`^#race=(${_c}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Of(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function Ly(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Ia={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},Ay=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function Dy({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",u=[`\u{1F525} ${Ay(l,"drift boost")}`,c?`\u{1F4A5} ${Ay(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${Ia[r||""]} ${jn(s)}, ${o} place`,a.map(m=>Ia[m]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var Oy=n=>{let t=pt.get(n);return t&&typeof t=="object"?t:{}},Pa=Oy("stats"),kf=Oy("goals"),La=!1;function zf(){let n=ni();return kf.day!==n&&(kf={day:n,n:{},done:[]}),kf}var Fm=!1,Om=n=>{Fm=n};function un(n,t=1){if(Fm)return;let e=zf();Pa[n]=(Pa[n]||0)+t,e.n[n]=(e.n[n]||0)+t,La=!0}function Mo(n,t){if(Fm)return;let e=zf();t>(Pa[n]||0)&&(Pa[n]=t,La=!0),t>(e.n[n]||0)&&(e.n[n]=t,La=!0)}function rr(){!La||rr.off||(La=!1,pt.set("stats",Pa),pt.set("goals",kf))}function Bm(){La=!1,rr.off=!0}var Ue=n=>Pa[n]||0,sr=n=>n===1?"":"s",Ny=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${sr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${sr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${sr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${sr(n)}`,[1,2]],["km",n=>`Drive ${po(n)}`,[6,9,15]],["roamKm",n=>`Drive ${po(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${sr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${sr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${sr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${sr(n)} in free roam`,[1,2]],...Object.entries(Je).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${sr(e)} in ${t.label}`,[1,2]])];function Hf(){let n=zf(),t=fn(Cn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=Ny[Math.floor(t()*Ny.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${Ls(o).split(" ")[0]} of ${po(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function km(){let n=Hf().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)zf().done.push(t.i),un("stars");return n.length&&rr(),n}var bo=()=>Math.floor(Ue("stars")),U2=()=>(pt.get("wheels")?.length||0)+(pt.get("wheels-isles")?.length||0),Bf=(n,t=1)=>Object.entries(xo()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,Uy=()=>Object.values(yo()).filter(n=>n===1).length,Fy=n=>po(Math.floor(n)),F2=[["\u{1F3C1}","First Finish","Finish a race",()=>Ue("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ue("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ue("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ue("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ue("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ue("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ue("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ue("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${tr(285)}`,()=>Ue("top"),285,tr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ue("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${po(500)}`,()=>Ue("km"),500,Fy],["\u{1F949}","Medal Wall",`Win a medal on all ${Gn.length} tracks`,()=>Bf(""),Gn.length],["\u{1F947}","Golden",`Win gold on all ${Gn.length} tracks`,()=>Bf("",3),Gn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Bf("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Bf("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",Uy,1],["\u{1F451}","Clean Sweep",`Win all ${Mi.length} cups`,Uy,Mi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",U2,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(pt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ue("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ue("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ue("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ue("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ue("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${po(15)} in one marathon`,()=>Ue("marathonKm"),15,Fy]],Sc=()=>F2.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function zm(){let n=pt.get("badges")||[],t=Sc().filter(e=>e.won&&!n.includes(e.name));return t.length&&pt.set("badges",[...n,...t.map(e=>e.name)]),t}function By(){pt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of pt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=pt.get(e);i?.path&&pt.set(e,{time:i.time,splits:i.splits})}}var O2={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Ec=[56,20,56],ky={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},B2=ky.rain.drops,k2=120,Hm=30,Gm=1400;function zy(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(B,G)=>{let F=Math.random()*Math.PI*2,Y=4+Math.random()*7;i.set([Math.cos(F)*Y,Math.sin(F)*Y*.65,G],B*3)};for(let B=0;B<70;B++)r(B,-5-Math.random()*40);let o=new ve;o.setAttribute("position",new Qe(s,3));let a=new Sr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Qr(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:k2},()=>{let B=new Ri(new yi({map:ji(),transparent:!0,depthWrite:!1}));return B.visible=!1,n.add(B),{m:B,life:0,max:1,v:new X,grow:0,alpha:1}}),h=new qn(.38,1);h.rotateX(-Math.PI/2);let f=new li(h,new be({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Gm);f.frustumCulled=!1,f.count=0,n.add(f);let d=[null,null],u=new qe,m=new X,y=new Float32Array(Hm*6),g=new ve;g.setAttribute("position",new Qe(y,3));let x=new Qr(g,new Sr({color:new bt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Bn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:Hm},()=>({p:new X,v:new X,life:0})),S=0,_=0,w=0,v=420,p=Float32Array.from({length:v*4},()=>Math.random()),b=new Float32Array(v*3),D=new ve;D.setAttribute("position",new Qe(b,3));let C=new Vs({map:ji(),transparent:!0,depthWrite:!1,opacity:.85}),N=new Er(D,C);N.frustumCulled=!1,N.visible=!1,n.add(N);let H=null,z=0,V=new Float32Array(B2*6),J=new ve;J.setAttribute("position",new Qe(V,3));let et=new Qr(J,new Sr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));et.frustumCulled=!1,et.visible=!1,n.add(et);let R=null,P=(B,G)=>(B%G+G)%G;return{air(B){if(R=ky[B]||null,R&&et.material.color.set(R.color).multiplyScalar(R.bright),H=O2[B]||null,!H)return;let[G,F,,,Y,$]=H;C.color.set(G).multiplyScalar($?2:1),C.size=F*2,C.blending=$?Bn:Pr,C.needsUpdate=!0,D.setDrawRange(0,Y)},drift(B,G,F,Y){if(et.visible=!!R&&F,z+=B,et.visible){let{box:ht,up:St,speed:Ht,drift:Bt,tail:Kt}=R,re=Math.floor(R.drops*(Y?.4:1)),ut=[G.x,G.y+St,G.z];J.setDrawRange(0,re*2);for(let Rt=0;Rt<re;Rt++){let Ct=p[Rt*2%p.length],Gt=p[(Rt*2+1)%p.length],Dt=p[Rt*3%p.length],ae=Ht*(1+Ct*.32),$t=[Ct*97*ht[0]/44+z*Bt[0],Gt*61*ht[1]/22-z*ae,Dt*83*ht[2]/44+z*Bt[1]];for(let jt=0;jt<3;jt++)$t[jt]=ut[jt]+P($t[jt]-ut[jt],ht[jt])-ht[jt]/2;V.set([$t[0],$t[1],$t[2],$t[0]+Kt[0],$t[1]+Kt[1],$t[2]+Kt[2]],Rt*6)}J.attributes.position.needsUpdate=!0}if(N.visible=!!H&&F,!N.visible)return;let[,,$,q,tt,,st=0]=H,Mt=[G.x,G.y+2,G.z];for(let ht=0;ht<tt;ht++){let St=p[ht*4],Ht=p[ht*4+1],Bt=p[ht*4+2],Kt=.7+p[ht*4+3]*.6,re=[St*Ec[0]+z*st*Kt+Math.sin(z*Kt+St*40)*q,Ht*Ec[1]-z*$*Kt,Bt*Ec[2]+Math.cos(z*Kt*.8+Bt*40)*q];for(let ut=0;ut<3;ut++)b[ht*3+ut]=Mt[ut]+P(re[ut]-Mt[ut],Ec[ut])-Ec[ut]/2}D.attributes.position.needsUpdate=!0},puff(B,G,F,Y,$=0,q=1,tt=0,st=.7,Mt=2,ht=.6,St=.65){let Ht=c[S++%c.length];Ht.m.position.set(B,G,F),Ht.m.scale.setScalar(ht),Ht.m.material.color.set(Y),Ht.m.visible=!0,Ht.v.set($,q,tt),Ht.life=Ht.max=st,Ht.grow=Mt,Ht.alpha=St},mark(B,G,F,Y){m.set(G,F+.06,Y);let $=d[B];if(!$||$.distanceTo(m)>6){d[B]=m.clone();return}let q=$.distanceTo(m);q<.7||(u.position.copy($).lerp(m,.5),u.lookAt(m),u.scale.set(1,1,q*1.05),u.updateMatrix(),f.setMatrixAt(_++%Gm,u.matrix),f.count=Math.min(_,Gm),f.instanceMatrix.needsUpdate=!0,$.copy(m))},lift(){d[0]=d[1]=null},spark(B,G,F,Y,$){let q=M[w++%Hm];q.p.set(B,G,F),q.v.set(Y+(Math.random()-.5)*9,2+Math.random()*5,$+(Math.random()-.5)*9),q.life=.25+Math.random()*.3},clear(){c.forEach(B=>{B.life=0,B.m.visible=!1}),M.forEach(B=>B.life=0),_=f.count=0,this.lift()},streak(B,G,F){if(a.opacity=F,l.visible=F>.01,!!l.visible){for(let Y=0;Y<70;Y++){i[Y*3+2]+=G*B*1.4,i[Y*3+2]>-3&&r(Y,-35-Math.random()*10);let $=i[Y*3],q=i[Y*3+1],tt=i[Y*3+2];s.set([$,q,tt,$,q,tt-G*.06],Y*6)}o.attributes.position.needsUpdate=!0}},update(B){for(let G of c)G.life<=0||(G.life-=B,G.m.position.addScaledVector(G.v,B),G.m.scale.addScalar(G.grow*B),G.m.material.opacity=Math.max(0,G.life/G.max)*G.alpha,G.m.visible=G.life>0);M.forEach((G,F)=>{G.life>0&&(G.life-=B,G.v.y-=22*B,G.p.addScaledVector(G.v,B));let Y=G.life>0?.025:0;y.set([G.p.x,G.p.y,G.p.z,G.p.x-G.v.x*Y,G.p.y-G.v.y*Y,G.p.z-G.v.z*Y],F*6)}),g.attributes.position.needsUpdate=!0}}}function Hy(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,m,y,g)=>{t.save(),t.translate(u,m),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(u,m,y){let g=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,_]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=_;for(let w of c.roads)t.beginPath(),w.forEach(([v,p],b)=>b?t.lineTo(g(v),x(p)):t.moveTo(g(v),x(p))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let _=g(S.px??S.x),w=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&_>-5&&_<i+5&&w>-5&&w<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(_,w,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let v=0;v<=8;v++){let p=S.from+(S.to-S.from)*v/8;t.lineTo(g(Math.sin(p)*S.r),x(Math.cos(p)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let _=g(S.x),w=x(S.z);_>0&&_<i&&w>0&&w<s&&t.fillRect(_-2,w-2,4,4)}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Tt(g(M.x),7,i-7),Tt(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let _=Tt(g(S.x),5,i-5),w=Tt(x(S.z),5,s-5),v=_===g(S.x)&&w===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(_,w,v?3.6:2,0,Math.PI*2),t.fill()}for(let S of y)t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Tt(g(S.x),7,i-7),Tt(x(S.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();f(i/2,s/2,u.h,m)}return{load(u){if(c=u.roam?u:null,c)return;let m=u.S.slice(u.start,u.finish).map(b=>b.pos),y=m.map(b=>b.x),g=m.map(b=>b.z),x=Math.min(...y),M=Math.max(...y),S=Math.min(...g),_=Math.max(...g),w=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,_-S));a=b=>i/2-(b.x-(x+M)/2)*w,l=b=>s/2-(b.z-(S+_)/2)*w;let v=e.getContext("2d");v.setTransform(o,0,0,o,0,0),v.clearRect(0,0,i,s),v.lineJoin=v.lineCap="round";for(let[b,D]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])v.lineWidth=b,v.strokeStyle=D,v.beginPath(),m.forEach((C,N)=>N?v.lineTo(a(C),l(C)):v.moveTo(a(C),l(C))),v.stroke();let p=m.at(-1);v.fillStyle="#ffd21f",v.fillRect(a(p)-5,l(p)-3,10,6)},draw(u,m,y){if(c)return d(u,y,m);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of m)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,y)}}}var Oe,Di,Da,Tc,Ac,Rc,Vm,Wm,Xm,Cc,$m,qm,Ym,Zm,Jm,Ic,Pc,Gf,bi={muted:!!pt.get("muted"),volume:Tt(pt.get("volume")??.7,0,1)};function Vf(n){Object.assign(bi,n),pt.set("muted",bi.muted),pt.set("volume",bi.volume),Di&&(Di.gain.value=bi.muted?0:bi.volume*1.4)}var In=(n,t,...e)=>{let i=n==="gain"?Oe.createGain():Oe.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},wc=()=>{let n=Oe.createBufferSource();return n.buffer=Da,n.loop=!0,n.start(),n};function Km(){if(Oe)return void(Oe.state==="suspended"&&Oe.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Oe=new n,Di=In("gain",{}),Di.connect(Oe.destination),Vf({}),Rc=In("lowpass",{frequency:600}),Vm=In("gain",{gain:0}),Rc.connect(Vm).connect(Di),Tc=Oe.createOscillator(),Tc.type="sawtooth",Tc.connect(Rc),Tc.start(),Ac=Oe.createOscillator(),Ac.type="square";let t=In("gain",{gain:.35});Ac.connect(t).connect(Rc),Ac.start(),Ic=Oe.createOscillator(),Ic.type="sawtooth",Pc=In("gain",{gain:0}),Gf=Oe.createStereoPanner?.(),Ic.connect(In("lowpass",{frequency:900})).connect(Pc),(Gf?Pc.connect(Gf):Pc).connect(Di),Ic.start(),Da=Oe.createBuffer(1,Oe.sampleRate,Oe.sampleRate);let e=Da.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Wm=In("bandpass",{frequency:1250,Q:14}),Xm=In("bandpass",{frequency:2100,Q:18}),Cc=In("gain",{gain:0}),wc().connect(Wm).connect(Cc),wc().connect(Xm).connect(Cc),Cc.connect(Di),$m=In("gain",{gain:0}),wc().connect(In("highpass",{frequency:2600})).connect($m).connect(Di),Ym=In("bandpass",{frequency:500,Q:.7}),qm=In("gain",{gain:0}),wc().connect(Ym).connect(qm).connect(Di),Jm=In("bandpass",{frequency:2400,Q:.4}),Zm=In("gain",{gain:0}),wc().connect(Jm).connect(Zm).connect(Di)}var Gy=()=>({ac:Oe,master:Di,noise:Da,silent:bi.muted||!bi.volume});function He(n,t=.15,e=.08){if(!Oe||bi.muted)return;let i=Oe.createOscillator(),s=In("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Oe.currentTime),s.gain.exponentialRampToValueAtTime(.001,Oe.currentTime+t),i.connect(s).connect(Di),i.start(),i.stop(Oe.currentTime+t)}function Vy(){if(!Oe||bi.muted)return;let n=Oe.currentTime,t=Oe.createBufferSource(),e=In("bandpass",{Q:1.3}),i=In("gain",{gain:0});t.buffer=Da,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Di),t.start(n),t.stop(n+.95)}function Wy(n=1){if(!Oe||bi.muted)return;let t=Oe.currentTime,e=Oe.createBufferSource(),i=In("lowpass",{frequency:700+Math.random()*900}),s=In("gain",{gain:0});e.buffer=Da,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Di),e.start(t,Math.random()*.5),e.stop(t+.25)}function Wf(n,t=99,e=0,i=0,s=0){if(!Oe)return;let r=Oe.currentTime,{gear:o,rpm:a}=vf(i*3.6);Ic.frequency.setTargetAtTime((50+a*128+o*6)*Tt(1+s/160,.75,1.3),r,.05),Pc.gain.setTargetAtTime(n?.085*Tt(1-t/38,0,1)**2:0,r,.06),Gf?.pan.setTargetAtTime(Tt(e,-1,1)*.8,r,.06)}function Xy(n,t){Oe&&(Jm.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Oe.currentTime,.1),Zm.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Oe.currentTime,.15))}function Xf(n,t=0,e=0,i=!1,s=!1){if(!Oe)return;n||Wf(!1);let r=Oe.currentTime,o=(h,f,d=.04)=>h.setTargetAtTime(f,r,d),{gear:a,rpm:l}=vf(t*3.6),c=42+l*118+a*6+(i?22:0);o(Tc.frequency,c),o(Ac.frequency,c*.5),o(Rc.frequency,380+l*900),o(Vm.gain,n?.04+l*.02:0),o(Wm.frequency,1150+e*250+Math.random()*120),o(Xm.frequency,2e3+Math.random()*220),o(Cc.gain,n?e*.5:0,.05),o($m.gain,n&&s?.07:0,.02),o(Ym.frequency,400+t*10),o(qm.gain,n?i?.09:t*6e-4:0,.08)}var Lc=[0,2,3,5,7,8,10],$y=[0,2,4,5,7,9,11],qy=[0,2,3,5,7,9,10],$f={woods:{bpm:124,key:45,scale:Lc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:qy,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Lc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:$y,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Lc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:$y,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Lc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:qy,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Lc,chords:[0,6,3,4],warm:1,swing:.12}},z2=n=>440*2**((n-69)/12);function t0(n,t,e){let i=(g,x)=>{let M=n.createGain();return M.gain.value=g,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,M,S,_,w,v,p=0,b=0,D=.006)=>{let C=n.createOscillator(),N=n.createBiquadFilter(),H=i(0);if(C.type=g,C.frequency.value=x,C.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(w,M),N.frequency.exponentialRampToValueAtTime(Math.max(90,w*.35),M+S),H.gain.setValueAtTime(1e-4,M),H.gain.linearRampToValueAtTime(_,M+D),H.gain.setValueAtTime(_,M+Math.max(D,S*.55)),H.gain.exponentialRampToValueAtTime(1e-4,M+S),C.connect(N).connect(H).connect(v),p){let z=i(p,a);H.connect(z)}C.start(M),C.stop(M+S+.02)},f=(g,x,M,S,_)=>{let w=n.createBufferSource(),v=n.createBiquadFilter(),p=i(0);w.buffer=e,v.type=S,v.frequency.value=_,p.gain.setValueAtTime(M,g),p.gain.exponentialRampToValueAtTime(1e-4,g+x),w.connect(v).connect(p).connect(o),w.start(g,g*7.3%.5),w.stop(g+x+.02)},d=(g,x)=>{let M=n.createOscillator(),S=i(0);M.frequency.setValueAtTime(150,g),M.frequency.exponentialRampToValueAtTime(46,g+.11),S.gain.setValueAtTime(x,g),S.gain.exponentialRampToValueAtTime(1e-4,g+.24),M.connect(S).connect(o),M.start(g),M.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,m="";function y(g){let x=fn(Cn("tune "+g)),M=()=>{let w=2+Math.floor(x()*4);return Array.from({length:16},(v,p)=>x()>(p%4===0?.85:p%2===0?.5:.14)?null:(w=Tt(w+Math.floor(x()*5)-2,0,9),w))},[S,_]=[M(),M()];u=[S,S,_,S],m=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,M,S,_){S!==m&&y(S);let w=$f[M]||$f.woods,v=60/w.bpm,p=g%16,b=Math.floor(g/16),D=w.chords[b%4];a.delayTime.setValueAtTime(v*.75,x),p%2&&(x+=w.swing*v/4);let C=(z,V=0)=>z2(w.key+12*V+w.scale[(z%7+7)%7]+12*Math.floor(z/7)),N=[0,2,4,5,7,9,11];if(p===0)for(let z of[0,2,4])for(let V of[-7,7])h("sawtooth",C(D+z,1),x,v*3.95,.022,620*w.warm+_*700,r,0,V,.12);(_>.1||p%2===0)&&h("square",C(D+[0,2,4,7][u.picks[p]],2),x,v*.3,_>.1?.024:.016,(900+_*1500)*w.warm,r,.5),_>.1&&(p%2===0&&h("sawtooth",C(D,p%8===6?1:0),x,v*.42,.1,340+_*260,r),f(x,p%4===2?.09:.03,p%4===2?.05:.022,"highpass",8200)),_>.3&&(p%4===0&&d(x,.42),p%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),b%4===3&&p>12&&f(x,.08,.04+(p-12)*.02,"bandpass",1500));let H=u[b%4][p];if(_>.6&&H!==null&&b%8<4+(_>.85?4:0)){let z=C(D+N[H%7]%7+(H>6?7:0),2);h("triangle",z,x,v*.85,.06,2600,s,.45),h("sawtooth",z,x,v*.7,.014,1900*w.warm,s,.3,6)}},beat:g=>60/($f[g]||$f.woods).bpm/4}}var So={volume:Tt(pt.get("music")??.5,0,1)},qf=null,Yf=null,Na=null,jm=0,Ua=0,Qm={place:"woods",seed:"",heat:0,muffled:!1};function e0(n){So.volume=Tt(n,0,1),pt.set("music",So.volume),Yf&&(Yf.gain.value=So.volume*1.1)}function Yy(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=Gy();if(s){if(qf||(Na=s.createBiquadFilter(),Na.type="lowpass",Na.frequency.value=12e3,Yf=s.createGain(),Na.connect(Yf).connect(r),qf=t0(s,Na,o),e0(So.volume)),Qm.muffled!==i&&Na.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Qm.place!==n&&(jm=Math.ceil(jm/16)*16),Qm={place:n,seed:t,heat:e,muffled:i},a||!So.volume||document.hidden||s.state!=="running"){Ua=0;return}for(Ua<s.currentTime&&(Ua=s.currentTime+.05);Ua<s.currentTime+.2;)qf.step(jm++,Ua,n,t,e),Ua+=qf.beat(n)}}function Zy(n){let t=pt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Kn("gas").join(" or ")} just before GO`,drift:`Tap ${Kn("drift")[0]}${l?` or ${Kn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Kn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,k("#tip").textContent=o?i[o]:"",k("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,pt.set("learned2",t))},hide:()=>r("")}}var Eo=[{title:"Speed up",keys:()=>`Hold ${Kn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Kn("left").join(" or ")} and right with ${Kn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Kn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${tr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Kn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Kn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],H2=14,G2=1.3;function Jy({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Eo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Eo[e]?.begin?.(l)};return{get at(){return e},steps:Eo.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Eo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Eo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let d=Eo[e],u=d.need(c,i)&&i.secs>1.2,m=u?"Nice!":o(f)+(d.help&&i.secs>H2?" "+(d.help.call?d.help():d.help):"");m!==r&&(r=m,k("#lesson").className=u?"good":"",k("#lessonStep").textContent=`${e+1} of ${Eo.length}: ${d.title}`,k("#lessonText").textContent=m),u&&(s=G2,n(e))}}}var V2=2,n0=2,W2=32,X2=4,$2=n=>1.62*.885**(n-1);function Ky(){let n={stage:0,left:X2,metres:0,out:0,id:"",bag:[]};return i0(n),n}function i0(n){n.bag.length||(n.bag=Gn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":""}`}function s0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*$2(n.stage)}function Zf(n,t){n.left=Math.min(W2,Math.max(0,n.left)+t),n.out=0}var Jf=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*V2)/1e3,jy=[330,190,75],Qy=.8;var q2=["Red","Blue","White","Lime"],Y2=[5,3,2,1];function tv(n,t){let e=q2.slice(0,n),i=Gn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var Dc=n=>n.tracks[n.race],Oa=n=>n.order[n.turn],Fa=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Nc=n=>Fa(n).find(t=>t.time!==null)||null;function ev(n,t){return n.runs.push({seat:Oa(n),...t}),n.turn++,n.turn<n.order.length?!1:(Fa(n).forEach((e,i)=>{e.got=e.time===null?0:Y2[i],n.points[e.seat]+=e.got}),!0)}var r0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function nv(n){n.order=Kf(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var Kf=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Fa(n).findIndex(i=>i.seat===t.seat)-Fa(n).findIndex(i=>i.seat===e.seat));var iv=null;function sv(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=iv=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(y),e[g]=l(g);let f=a.axes[0]||0,d=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(d))>.6,m=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(d)>=Math.abs(f)?d<0?"up":"down":f<0?"left":"right":"";return m&&(m!==i||o>s)&&(s=o+(m===i?130:380),t(m)),i=m,!0}}function rv(n,t){let e=Math.min(1,n);try{iv?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var Z2="button, a[href], select, input, textarea";function o0(n,t){let e=[...n.querySelectorAll(Z2)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),d=f.left+f.width/2-a,u=f.top+f.height/2-l,m=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(m<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(d)*.2;m+y<c&&(c=m+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Ba={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},J2=new so(-1,1,1,-1,0,1),a0=class extends ve{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},K2=new a0,Or=class{constructor(t){this._mesh=new ee(K2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,J2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var jf=class extends Vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Yn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Js.clone(t.uniforms),this.material=new Yn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Or(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Uc=class extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Qf=class extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var td=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new vt);this._width=i.width,this._height=i.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new jf(Ba),this.copyPass.material.blending=$s,this.timer=new $l}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Uc!==void 0&&(o instanceof Uc?i=!0:o instanceof Qf&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ed=class extends Vi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new bt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var ov={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new bt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var ka=class n extends Vi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new vt(t.x,t.y):new vt(256,256),this.clearColor=new bt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new bn(r,o,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new bn(r,o,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=ov;this.highPassUniforms=Js.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new vt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Js.clone(Ba.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:Ba.vertexShader,fragmentShader:Ba.fragmentShader,premultipliedAlpha:!0,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new bt,this._oldClearAlpha=1,this._basic=new be,this._fsQuad=new Or(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new vt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Yn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};ka.BlurDirectionX=new vt(1,0);ka.BlurDirectionY=new vt(0,1);var Fc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var nd=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Js.clone(Fc.uniforms),this.material=new fa({name:Fc.name,uniforms:this.uniforms,vertexShader:Fc.vertexShader,fragmentShader:Fc.fragmentShader}),this._fsQuad=new Or(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ie.getTransfer(this._outputColorSpace)===Ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Yl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ao?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ql?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Kl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var l0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],av=n=>l0.filter(([t,e],i)=>!i||l0[i-1][0]!==t||Math.min(n,l0[i-1][1])!==Math.min(n,e));function lv(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var id={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},wo=["shadows","glow","shake","particles"];function cv(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function hv({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=_=>({level:_,...id[_],shake:s}),o=pt.get("gfx"),a=o&&id[o.level]&&wo.every(_=>typeof o[_]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(wo.map(_=>[_,o[_]]))}:r(cv()),h=null,f=()=>Math.floor(Date.now()/864e5),d=7,u=null;function m(){let _=av(devicePixelRatio||1),w=pt.get("autogfx"),v=w&&f()-w.day<d?_.findIndex(([D,C])=>D===w.level&&C===w.sharp):-1,p=v>=0?v:_.findIndex(D=>D[0]===cv()),b=([D,C])=>Object.assign(c,r(D),{sharp:C});b(_[p]),u=v>=0&&w.settled?null:lv(_,p,(D,C)=>{b(D),pt.set("autogfx",{level:D[0],sharp:D[1],settled:C,day:f()}),M()})}a||m();let y=null,g=null;function x(){y=new td(n,new bn(1,1,{type:kn,samples:4}));let _=new ka(new vt(256,256),.55,.4,1.75),w=_.materialHighPassFilter;w.fragmentShader=w.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),w.fragmentShader=w.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new ed(t,e)),y.addPass(_),y.addPass(new nd)}function M(){let _=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(_),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(_),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",M),M();let S=()=>{l=!0,pt.set("gfx",Object.fromEntries(["level",...wo].map(_=>[_,c[_]])))};return{settings:c,watch(_){h=_,_(c)},get chosen(){return l},get match(){return wo.every(_=>_==="shake"||c[_]===id[c.level][_])?c.level:""},pick(_){Object.assign(c,id[_],{level:_}),S(),M()},toggle(_,w){c[_]=w,S(),M()},automatic(){l=!1,pt.set("gfx",null),pt.set("autogfx",null),m(),M()},report(_){return!l&&!!u?.report(_)},reflections(_){let w=new jr,[v,p,b]=_.sky.map(P=>new bt(P)),D=new bt(_.ground),C=new bt,N=new Un(20,32,24),H=N.attributes.position,z=[];for(let P=0;P<H.count;P++){let B=H.getY(P)/20;B<0?C.copy(D).multiplyScalar(.45):B<.25?C.lerpColors(b,p,B*4):C.lerpColors(p,v,Math.min(1,(B-.25)*2)),z.push(C.r,C.g,C.b)}N.setAttribute("color",new Zt(z,3)),w.add(new ee(N,new be({vertexColors:!0,side:On})));let V=(P,B)=>new be({color:new bt(P).multiplyScalar(B)}),J=new ee(new Un(2.6,12,8),V(_.sun,6));J.position.set(8,6,16),w.add(J);for(let P of[-12,12]){let B=new ee(new Sn(.5,1.6,22),V(16777215,2));B.position.set(P,9,0),w.add(B)}let et=new ya(n),R=et.fromScene(w,.02);return et.dispose(),w.traverse(P=>{P.geometry?.dispose(),P.material?.dispose()}),g?.dispose(),g=R,g.texture},render(){c.glow?y.render():n.render(t,e)}}}var tn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},c0={roll:[95,11],pitch:[120,13],heave:[190,13]},dr;try{dr=new ff({canvas:k("#game"),antialias:!0})}catch(n){throw k("#nogl").hidden=!1,n}dr.shadowMap.enabled=!0;dr.shadowMap.type=ro;dr.toneMapping=ao;dr.toneMappingExposure=1;js.anisotropy=dr.capabilities.getMaxAnisotropy();var xn=new jr,Te=new ai(62,1,.5,1600),g0=new zl(14478591,5591103,2.3);xn.add(g0);xn.add(new Xl(16765600,.35));var gs=new Wl(16763024,3.3);Object.assign(gs.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});gs.shadow.bias=-4e-4;gs.shadow.normalBias=.03;gs.shadow.radius=1.5;xn.add(gs,gs.target);var dn=hv({renderer:dr,scene:xn,camera:Te,sun:gs}),Vn=matchMedia("(prefers-reduced-motion: reduce)").matches,Ev=Hy(k("#map")),Q2=b_(k("#tach")),Ti=fs[pt.get("car")]&&Rm(pt.get("car"))?pt.get("car"):"Comet",ti=Ds(16777215,!1,Ti);ti.rotation.order="YXZ";var wv=Ds(16777215,!0);xn.add(ti,wv);var ye=ty(xn),Ze=zy(xn,Te),Ln={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},Gc={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},x0=n=>Mi.find(t=>t.prize===n),vd=n=>!x0(n)||yo()[x0(n).name]===1,Us=Ln[pt.get("paint")]&&vd(pt.get("paint"))?pt.get("paint"):"White",Tv=()=>Sc().filter(n=>n.won).length,tA=n=>Tv()>=Fr[n].need,Wa=Fr[pt.get("pattern")]&&tA(pt.get("pattern"))?pt.get("pattern"):"Plain",Vc=Ln[pt.get("second")]&&vd(pt.get("second"))?pt.get("second"):"Blue",ur=(n=Ln[Us],t=Wa,e=Ln[Vc])=>yc(ti,n,t,e);ur();var sn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},_0=1/3,pi=matchMedia("(pointer: coarse)").matches,Hr=Zy(pi),eA=n=>{pi&&!Vn&&navigator.vibrate?.(n)},ps=pt.get("auto")??pi,ud=!!pt.get("night"),fd=pt.get("matched")??!0,dd=pt.get("help")??!0,cr=pt.get("brakeDrift")??!0,Xi=Py(location.hash),K=null,Wt="menu",qc={boosts:0,crashes:0},E,fr,zr,Wi,Ae=0,Ye=0,Si=0,To=0,y0=0,Ei=0,za=null,pd=new X,Pn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},Ha=0,kc=0,zc=0,ld=0,h0=0,uv=0,ar=0,Hc=0,Xa=0,Wc=0,fv=0,md=!1,dv=0,se=null,Co=null,Br=new Map,nA=B_(xn,Te,k("#tags")),ms=null,oe=null,hr=new Map,he=null,Av=()=>!!(se||ms||oe),Xc=()=>Av()?[]:ye,Ja=()=>se?[...se.peers.values()].filter(n=>n.p&&n.k===K.id):[],v0=0,Qn=(n,t=1.4)=>{k("#msg").textContent=n,y0=t},Ka=n=>"best4."+n;pt.drop(n=>/^best[23]?\./.test(n));var Rv=[-1.05,1.05];function Md(n){let t=n.startsWith("roam")&&ud;if(K?.id===n&&!!K.night===t)return;K=n.startsWith("roam")?F_(xn,K,n,i=>Ze.air(i),ye,t):v_(xn,n,K),Ze.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[K.biome.storm]||K.biome.air),K.roam||ey(ye,K);for(let i of ye)i.car.visible=!K.roam&&!se&&!oe,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!K.roam),Ev.load(K),gs.color.set(K.biome.light),g0.color.set(K.biome.fill[0]),g0.groundColor.set(K.biome.fill[1]),gs.intensity=3.3*(K.biome.dim||1);let e=Co=dn.reflections(K.biome);for(let i of Br.values())Ad(i,e);for(let i of[ti,...ye.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;fo.envMap=e,fo.needsUpdate=!0,K.wet&&(K.wet.envMap=e,K.wet.envMapIntensity=.8),Cv(dn.settings)}function Cv({detail:n}){K&&(K.extra.visible=n);for(let t of[ti,...ye.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}dn.watch(Cv);function Gr(n){let t=K.S[n];E={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Pn)Pn[e]=0;Wc=0,pd.set(E.x-t.t.x*9,E.y+4.2,E.z-t.t.z*9),ar=E.h,Hc=0,Ha=E.y,kc=zc=ld=0}var Fe=null,jc=cy(xn),wi=null;function iA(){let n=Xi?.id===K.id?Xi.ghost:null,t=Object.keys(fs)[n?.car],e=Object.keys(Ln)[n?.paint];wi&&(xn.remove(wi.car),wi=null);let i=t&&e&&bm(n.run,Xi.time,K);i&&(wi={path:i,colour:e,car:Ds(Ln[e],!0,t)},xn.add(wi.car))}function Mn(n){Km(),Md(n),Fe&&n!==Pf(Fe)&&(Fe=null),oe&&n!==Dc(oe)&&P0(),he&&n!==he.id&&(he=null);for(let t of ye)t.form=Fe?sy(Fe,t):1;!Fe&&!he&&!K.roam&&fd&&ny(ye,pt.get("pace")??1.2,pt.get(Ka(n))?.time),jc.hide(),iA(),nh(),S0++,Iv(n==="lesson"),Wi=K.roam||he?null:oe?Nc(oe):pt.get(Ka(n)),qc={boosts:0,crashes:0},k("#split").textContent="",fr=[],Ed=[],R0=[],zr=[],Ae=0,Ye=K.roam||ms||he?.stage>1?0:3,Si=0,To=K.start,za=null,Ei=0,Gr(K.roam?0:K.start-3),Ze.clear(),K.roam||If(ye,K,0),th(),$i=0;for(let t of ye)K.roam||(t.car.visible=!Av()),t.ahead=!1;Wt="race",je(null),k("#where").textContent=K.roam?"":(Fe?`Race ${Fe.race+1} of ${Mi[Fe.k].tracks.length}: `:oe?`${Oa(oe)}'s turn: `:"")+K.name+Sd(K),K.roam?(K.moved(),Qn("Find the gold wheels",2.2)):he?.stage>1?Qn(`Stage ${he.stage}`,1.6):ms||Qn("3",1),he&&dA(),He(440)}function Iv(n){document.body.classList.toggle("lesson",n),ms=n?Jy({done:()=>{He(660,.12),He(880,.25)},over:()=>{pt.set("lesson",!0),Do(),je("taught")}}):null}function sA(){let n=Math.hypot(E.vx,E.vz),{nitro:t}=E;Gr(K.start),Object.assign(E,{vx:Math.sin(E.h)*n,vz:Math.cos(E.h)*n,nitro:t}),Si=0,To=K.start,fr=[],Ed=[],Ae=0,Qn("Round again",1)}function Pv(n,t,e){let{nitro:i}=E;Gr(0),Object.assign(E,{x:n,z:t,h:e,nitro:i}),ar=e,pd.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),K.moved(),Ze.clear()}function bd(){let{nitro:n,x:t,z:e}=E;if(K.roam){let i=K.nearestRoad(t,e);Pv(i.x,i.z,i.h)}else Gr(To);E.nitro=n,ms?.did("reset"),He(220),Qn(K.roam?"Back on the road":"Back to checkpoint")}var ds=(n,t="")=>{E.boost=Math.max(E.boost,n),E.punch=1,t&&Qn(t,.9),pv[t]&&un(pv[t]),Vy()},pv={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Qc(){if(!(Wt!=="race"||Ye>0)){if(E.nitro<_0-.001){Qn("DRIFT TO FILL NITRO",.7),He(150,.08);return}E.nitro=Math.max(0,E.nitro-_0),Hr.learn("nitro"),ms?.did("nitro"),ds(Math.min(2.6,Math.max(0,E.boost)+1.3),"NITRO")}}function sd(n){let t=E.charge;E.drifting=!1,E.charge=0,E.latch=0,!(!n||t<tn.longDrift)&&(Hr.learn("drift"),ms?.did("boost"),qc.boosts++,t>2.4?ds(1.7,"MEGA BOOST"):t>1.7?ds(1.2,"SUPER BOOST"):ds(.8,"BOOST"))}function th(){for(let n of K.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(K.S[n.i].t.x,K.S[n.i].t.z),0)}var $i=0,Lv=()=>1+(oe?oe.runs.filter(n=>Si&&n.splits?.[Si-1]<zr[Si-1]).length:se?Ja().filter(n=>n.p[6]>E.i).length:ye.filter(n=>n.i>E.i).length),$a=n=>n+(["th","st","nd","rd"][n]||"th");function rA(){if(se)return"";if(he)return Ls(Jf(he,K,E.i));if(oe){let i=Nc(oe);return i?`${i.seat}: ${jn(i.time)}`:""}let n=ye.filter(i=>i.i>E.i).sort((i,s)=>i.i-s.i)[0],t=n||[...ye].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[E.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function u0(n,t,e,[i,s],r){Pn[t]+=((e-Pn[n])*i-Pn[t]*(Vn?2*Math.sqrt(i):s))*r,Pn[n]+=Pn[t]*r}function Dv(n,t,e){if(K.roam&&E.vy>2&&E.y+E.vy*n>t+.008||E.y>t+.25||E.air&&E.y+E.vy*n>t){E.air=!0,E.airTime+=n,E.vy-=(K.biome.gravity||30)*n,E.y=Math.max(t,E.y+E.vy*n);return}if(E.air&&E.airTime>.25){if(dn.settings.particles)for(let s=0;s<10;s++)Ze.spark(E.x,E.y+.2,E.z,E.vx*.6,E.vz*.6);He(90,.2),Ei=.35,Pn.yV-=Math.min(3.4,-E.vy*.22),Pn.pitchV+=Math.min(.7,-E.vy*.05),Math.abs(Ne(E.h,e))<.25&&E.airTime>.45&&ds(.6,"CLEAN LANDING")}E.air=!1,E.airTime=0,E.vy=Tt((t-E.y)/n,-20,15),E.y=t}function Nv(n){u0("roll","rollV",Tt(E.latG/42,-1,1)*.085,c0.roll,n),u0("pitch","pitchV",-Tt(E.longG/36,-1,1)*.065,c0.pitch,n),u0("y","yV",E.air?.06:-Math.min(.05,Math.abs(E.longG)*.0012),c0.heave,n)}function oA(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=E.vx-r,l=E.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,d=e;if(h>.7){let u=a*e-l*t>0?1:-1,m=a/c,y=l/c;f=y*u*2.2,d=-m*u*2.2,t=-m*.7+y*u*.714,e=-y*.7-m*u*.714}E.vx=a,E.vz=l,s(t,e,i),E.vx+=r,E.vz+=o,K.traffic.bump(n,f,d)}function aA(n,t){let e=(o,a,l)=>{E.x+=o*l,E.z+=a*l;let c=E.vx*o+E.vz*a;if(c>=0)return;let h=Math.hypot(E.vx,E.vz);E.vx-=o*c,E.vz-=a*c;let f=Math.hypot(E.vx,E.vz),d=h*(1-Tt((-c-4)/80,0,.35));f>1&&f<d&&(E.vx*=d/f,E.vz*=d/f),(t||h>8)&&(E.h+=Math.sign(Ne(E.h,Math.atan2(f>1?E.vx:a,f>1?E.vz:-o)))*3*n),-c>9&&E.scrape<=0&&(He(110,.12),Ei=Math.min(.5,-c/40),E.scrape=.25)};for(let o of K.near(E.x,E.z)){let a=E.x-o.x,l=E.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&E.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}oA(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(E.x,E.z);i>K.edge&&e(-E.x/i,-E.z/i,i-K.edge),Dv(n,K.heightAt(E.x,E.z),Math.atan2(E.vx,E.vz)),Nv(n);let s=K.update(E,n),r=K.fallen();if(r&&(un("smash",r),Wy(r),Ei=Math.max(Ei,.12),dn.settings.particles))for(let o=0;o<4;o++)Ze.spark(E.x+Math.sin(E.h)*2,E.y+.8,E.z+Math.cos(E.h)*2,E.vx*.7,E.vz*.7);s?.nitro&&(E.nitro=Math.min(1,E.nitro+s.nitro)),s?.strike&&(un("strike"),$i=1.2),s?.near?ds(.45,"NEAR MISS"):s&&(s.text&&Qn(s.text,s.secs),s.more&&qa(s.more),s.tone&&He(s.tone,.2),s.medal&&un("events"),s.won&&(un("duels"),$i=1.2,ds(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>He(o,.18),120+a*110))),s.fresh&&(s.medal===3&&($i=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>He(o,.18),120+a*110)))),E.wrong=0}function Uv(n){if(Ye>0){let P=sn.gas||ps&&pi&&sn.drift;P&&za===null&&(za=Ye),P||(za=null);let B=Math.ceil(Ye);Ye-=n,Math.ceil(Ye)<B&&(Qn(Ye>0?String(Math.ceil(Ye)):"GO",.8),He(Ye>0?440:880,.25),Ye<=0&&za!==null&&za<.7&&(ds(1.1,"PERFECT START"),Hr.learn("start")));return}if(Ae+=n,E.hurt-=n,E.boost-=n,E.scrape-=n,E.tap-=n,E.punch=Math.max(0,E.punch-n*2.5),he&&(he.left-=n)<=0){if(he.out||(Qn("TIME'S UP",2),He(196,.5,.1),E.boost=0),he.out+=n,he.out>7||he.out>1&&Math.hypot(E.vx,E.vz)<4)return mA()}else he&&he.left<5&&Math.ceil(he.left)!==Math.ceil(he.left+n)&&He(620,.08);let t=!(he?.left<=0)&&(sn.gas||ps&&!sn.brake);K.roam&&K.surface(E);let{S:e,biome:i,roam:s}=K,r=e[E.i],o=Math.sin(E.h),a=Math.cos(E.h),l=E.vx*o+E.vz*a,c=E.vx*a-E.vz*o,h=Math.hypot(E.vx,E.vz),f=Math.atan2(E.vx,E.vz),d=E.boost>0,u=E.draft>.3,m=fs[Ti],y=tn.top+m.top+(d?tn.boostExtra:0)+(u?6:0),g=Tt((sn.left?1:0)-(sn.right?1:0)+(sn.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(E.steer+=(g-E.steer)*Math.min(1,n*10),E.air)E.yaw=E.steer*.7,E.lead=0,E.h+=E.yaw*n;else{if(!E.drifting&&(sn.drift||sn.brake&&cr||E.tap>0)&&x!==0&&l>tn.driftFrom&&(E.drifting=!0,E.latch=x,E.kick=.16,E.loose=0,E.charge=0),E.drifting&&(sn.drift&&x!==0&&(E.latch=x),E.loose=x===E.latch||sn.drift?0:E.loose+n,l<14?sd(!1):E.loose>(x===-E.latch?.12:.25)&&sd(!0)),E.drifting&&Math.abs(E.steer)>.3){let st=n*(.6+.4*Math.abs(E.steer)),Mt=E.charge;E.charge+=st,E.nitro=Math.min(1,E.nitro+st*tn.fill*(m.fill||1)),Mt<tn.longDrift&&E.charge>=tn.longDrift&&He(990,.09,.05)}let P=E.drifting;t&&(l<-.5?l+=tn.brake*n:l+=(tn.accel*m.accel*(1-Tt(l/y,0,1)**2.2)+1)*n),d&&l<y&&(l=Math.min(y,l+30*n)),u&&t&&(l+=7*n),sn.brake&&(l-=(l>1?P?9:tn.brake:l>-12?14:0)*n),!t&&!sn.brake&&(l-=l*.45*n),l>y&&(l-=(l-y)*1.6*n),r.patch&&i.patchName!=="ice"&&!d&&(l-=l*.22*n),s||(l-=(e[Math.min(K.n,E.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[E.i].t.x*o+e[E.i].t.z*a));let B=r.patch?i.grip*m.loose:tn.grip*m.grip*(i.slick||1);P&&(B=Math.min(B,tn.driftGrip));let G=c*(1-Math.exp(-B*n));if(c-=G,P){let st=Math.max(0,l)*Math.tan(tn.slip),Mt=Math.abs(c)-st;Mt>0&&(c=Math.sign(c)*st,G+=Math.sign(G)*Mt),l+=Math.abs(G)*.55}let F=Tt(l/12,-1,1);t&&l>=-.5&&F<.4&&(F=.4);let Y=E.steer*(P?tn.driftTurn:tn.turn)*F/(1+Math.max(0,l-24)*.013);if(E.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,P&&(s||(Y+=(e[Math.min(K.n,E.i+6)].curve*Math.max(0,l)-Y)*tn.assist),Y-=Math.sign(E.lead)*Math.max(0,Math.abs(E.lead)-.3)*tn.steady),dd&&!s&&!P){let st=e[Math.min(K.n,E.i+5)].t,Mt=Ne(Math.atan2(st.x,st.z),E.h);Math.sign(Mt)===Math.sign(Y)&&Math.abs(Mt)<1.5&&(Y*=Tt(1-(Math.abs(Mt)-.22)/.3,0,1))}let $=Pe(tn.turnInSlow,tn.turnInFast,Tt(Math.abs(l)/tn.top,0,1));E.yaw+=(Y-E.yaw)*(1-Math.exp(-$*n));let q=E.yaw;P&&E.kick>0&&(q+=E.latch*tn.kick,E.kick-=n);let tt=Ne(Math.atan2(r.t.x,r.t.z),E.h);!s&&P&&Math.abs(tt)>1.05&&Math.sign(q)===Math.sign(tt)&&(q=E.yaw=0),E.h+=q*n}E.vx=o*l+a*c,E.vz=a*l-o*c,E.x+=E.vx*n,E.z+=E.vz*n;let M=Math.hypot(E.vx,E.vz),S=E.air||Ye>0?0:Tt((M-h)/n,-45,45),_=E.air||h<3?0:Tt(M*Ne(f,Math.atan2(E.vx,E.vz))/n,-45,45);if(E.longG+=(S-E.longG)*Math.min(1,n*14),E.latG+=(_-E.latG)*Math.min(1,n*14),s)return aA(n,t);let w=E.i,v=1/0;for(let P=Math.max(0,E.i-8);P<=Math.min(K.n,E.i+12);P++){let B=(e[P].pos.x-E.x)**2+(e[P].pos.z-E.z)**2;B<v&&(v=B,w=P)}E.i=w;let p=e[w],b=Math.atan2(p.t.x,p.t.z),D=(E.x-p.pos.x)*p.r.x+(E.z-p.pos.z)*p.r.z,C=(E.x-p.pos.x)*p.t.x+(E.z-p.pos.z)*p.t.z,N=de-.55;if(E.rub=Math.max(0,E.rub-n*.8),Math.abs(D)>N){let P=Math.sign(D),B=D-P*N;E.x-=p.r.x*B,E.z-=p.r.z*B;let G=E.vx*p.r.x+E.vz*p.r.z;if(G*P>0){let F=Math.hypot(E.vx,E.vz),Y=Math.abs(G),$=E.vx*p.t.x+E.vz*p.t.z,q=Math.sign($)||(Math.cos(Ne(E.h,b))<0?-1:1);$=q*Math.max(Math.abs($),F*(1-Tt((Y-4)/80,0,tn.railHit))),E.rub=Math.min(1,E.rub+n*2.6),$-=q*Math.max(0,Math.abs($)-tn.railSpeed)*E.rub**1.5*tn.railDrag*n,E.vx=p.t.x*$,E.vz=p.t.z*$;let tt=b+(q<0&&F>12?Math.PI:0),st=Ne(E.h,tt),Mt=P*(Math.sin(E.h)*p.r.x+Math.cos(E.h)*p.r.z)>.05;Y>7&&Mt?E.h+=st*.7:(Mt||F<8)&&(t||F>8)&&(E.h+=Math.sign(st)*Math.min(Math.abs(st),2.8*n)),Y>9&&E.scrape<=0&&(He(110,.12),Ei=Math.min(.5,Y/40)),Y>22&&E.drifting&&sd(!1)}Math.hypot(E.vx,E.vz)>8&&(E.scrape=.12,dn.settings.particles&&Math.random()<n*90&&Ze.spark(E.x+p.r.x*P*.9,E.y+.5,E.z+p.r.z*P*.9,E.vx*.5,E.vz*.5)),D=P*N}if(w===0&&C<0){E.x-=p.t.x*C,E.z-=p.t.z*C,E.vx=E.vz=0;let P=Ne(E.h,b);t&&(E.h+=Math.sign(P)*Math.min(Math.abs(P),2.8*n))}let H=e[Tt(w+(C>=0?1:-1),0,K.n)],z=Tt(Math.abs(C)/hn,0,1),V=(Math.abs(H.lift-p.lift)>1?p.y:p.y+(H.y-p.y)*z)+Zn({bank:p.bank+(H.bank-p.bank)*z},D);Dv(n,V,b),Nv(n);for(let P of K.pads)!E.air&&Math.hypot(P.x-E.x,P.z-E.z)<3&&E.boost<.9&&ds(1.1,"BOOST PAD");for(let P of K.hazards){let B=Math.hypot(P.x-E.x,P.z-E.z),G=E.y-P.y<1.6;if(!P.hit&&G&&B<2.3){P.hit=!0,P.fly={x:E.vx*.7,y:9,z:E.vz*.7},R0.push({at:Ae,hz:P,fly:{...P.fly}});let F=fs[Ti].tough?.85:.55;E.vx*=F,E.vz*=F,E.hurt=1,E.boost=0,sd(!1),Ei=.6,qc.crashes++,Qn("CRASH!"),He(70,.35,.14),eA(60)}else if(!P.hit&&!P.passed&&E.i>P.i&&(P.passed=!0,G&&B<4.2&&Math.hypot(E.vx,E.vz)>30&&(ds(.45,"NEAR MISS"),dn.settings.particles)))for(let F=0;F<9;F++)Ze.spark((E.x+P.x)/2,E.y+.5+Math.random(),(E.z+P.z)/2,E.vx*.7,E.vz*.7)}If(ye,K,n,E.i,se?null:E);for(let P of Xc())P.i>E.i+2?P.ahead=!0:P.ahead&&E.i>P.i+2&&(P.ahead=!1,un("passed"),he&&Zf(he,n0),Qn(he?`Passed ${P.name}  +${n0} s`:`Passed ${P.name}!`,.9),He(600,.12));let J=!1;for(let P of Xc()){let B=(P.x-E.x)*o+(P.z-E.z)*a,G=Math.abs((P.x-E.x)*a-(P.z-E.z)*o);B>3&&B<18&&G<2.2&&l>30&&(J=!0)}let et=E.draft;E.draft=J?E.draft+n:Math.max(0,E.draft-n*2),et<=.3&&E.draft>.3&&Qn("SLIPSTREAM",.8),E.draft>1.6&&(ds(.9,"SLINGSHOT"),E.draft=0);for(let P of Xc()){let B=E.x-P.x,G=E.z-P.z,F=Math.hypot(B,G);if(F<2.5&&F>.01&&Math.abs(E.y-P.car.position.y)<2){let Y=(2.5-F)*.5;E.x+=B/F*Y,E.z+=G/F*Y,Ei=Math.max(Ei,.12)}}if(ms){if(w>=K.cps[Si]&&(To=K.cps[Si++]),ms.update(n,{speed:Math.hypot(E.vx,E.vz),steer:E.steer,drifting:E.drifting},E,{touch:pi,auto:ps,pad:md}),Wt!=="race")return}else if(Si<K.cps.length&&w>=K.cps[Si]){if(he){To=K.cps[Si++],zr.push(Ae);let F=s0(he,K,ye[0],Si);Zf(he,F),Qn(`Checkpoint  +${F.toFixed(0)} s`),He(780);return}To=K.cps[Si];let P=Wi?.splits?.[Si];zr.push(Ae),Si++,Qn(`Checkpoint ${Si} \xB7 ${$a(Lv())}`);let B=Ae-(P||ye[0].times[To]),G=B<0;if(k("#split").textContent=`${G?"\u2212":"+"}${Math.abs(B).toFixed(2)}`,!P){let F=document.createElement("span");F.textContent=" to gold",k("#split").append(F)}k("#split").className=G?"gain":"loss",v0=3,He(G?780:560)}E.wrong=Math.abs(Ne(E.h,b))>2&&Math.hypot(E.vx,E.vz)>3?E.wrong+n:0,E.wrong>1&&Qn(pi?"WRONG WAY":`WRONG WAY  (${Kn("reset")[0]} to reset)`,.3);let R=Math.floor(Ae*20);for(;fr.length<=R;)fr.push([+E.x.toFixed(2),+E.y.toFixed(2),+E.z.toFixed(2),+N0().toFixed(3)]),Ed.push(dy(E,Pn,ye));w>=K.finish&&(ms?sA():lA())}var Sd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),eh="",gd="";function lA(){if(oe)return Wv(Ae);if(he)return pA();Wt="done",wd=1.5;let n=!Wi||Ae<Wi.time,t=1+(se?Ja().filter(u=>u.time&&u.timeOn===K.id&&u.time<Ae).length:ye.filter(u=>u.i>=K.finish).length);n&&pt.set(Ka(K.id),{time:Ae,splits:zr,path:fr});let e=ye.find(u=>Ae<=u.finishTime)?.medal,i=Tt(Ae/ye[2].finishTime,.6,1.6),s=pt.get("pace");pt.set("pace",+(s?Pe(s,i,.4):i).toFixed(3)),j_(e,K.id),un("races"),un("in-"+K.biomeName),t===1&&un("wins"),e&&un("medals"),e==="Gold"&&un("golds"),qc.crashes||un("clean"),K.biome.storm&&un("storm"),K.mirror&&un("mirror"),K.id===ni()&&(un("daily"),pt.get("streak")?.day!==ni()&&un("days"));let r=[...ye].reverse().find(u=>u.finishTime<Ae);$i=1.6,k("#resTitle").textContent=e&&!Fe?`${e} medal, ${$a(t)} place`:`${$a(t)} place`,k("#resTime").textContent=jn(Ae);let o=Wi&&Math.abs(Ae-Wi.time)<.005;k("#resNote").textContent=o?`Exactly your best (${jn(Wi.time)})`:n?Wi?`New best, ${(Wi.time-Ae).toFixed(2)} s faster`:"First finish on this track":`+${(Ae-Wi.time).toFixed(2)} s off your best (${jn(Wi.time)})`,k("#resGoal").textContent=r?`Only ${(Ae-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",k("#resMedals").replaceChildren(...ye.map(u=>Xv(u,Ae<=u.finishTime,`${u.medal}
${jn(u.finishTime)}`)));let a=Ly(zr,Ae,ye,[...K.cps,K.finish]);k("#resPace").textContent=a.map(u=>Ia[u]).join(" "),k("#resPace").ariaLabel="Pace, part by part: "+a.map(u=>u.toLowerCase()||"slower than bronze").join(", "),k("#resWhere").textContent=`${Je[K.biomeName].emoji} ${K.name}${Sd(K)}`,Fe&&ry(Fe,[{name:_o,at:Ae},...ye.map(u=>({name:u.name,at:Ae+(u.finishTime-u.clock)/u.form}))].sort((u,m)=>u.at-m.at).map(u=>u.name)),uA(),Ov();let l=Iy(zr,Ae,Wi);k("#resSplits").replaceChildren(...l.map((u,m)=>{let y=document.createElement("li"),g=Math.abs(u)<.005;return y.className=g?"":u<0?"gain":"loss",y.textContent=`Part ${m+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,y})),k("#resSplits").hidden=!l.length;let c=K.id===ni()?Cy():0;k("#resStreak").textContent=c>1?`${c} days in a row on the daily track`:"";let h=Xi?.id===K.id?Ae-Xi.time:null;k("#resChallenge").textContent=h===null?"":h<0?`You beat their time by ${(-h).toFixed(2)} s. Send it back!`:`${h.toFixed(2)} s behind the time you were sent`;let f=Of(K.id,Ae);eh=Dy({game:Hi.gameName,id:K.id,name:K.name,emoji:K.biome.emoji,time:Ae,medal:e,place:$a(t),pace:a,...qc,days:c,link:f});let d=(u,m)=>Object.keys(u).indexOf(m).toString(36);gd=K.id&&Of(K.id,Ae,`${d(fs,Ti)}${d(Ln,Us)}${Mm(fr,Ae,K)}`),k("#shareGhost").textContent="Send my ghost",k("#shareGhost").hidden=!gd,k("#share").textContent="Share result",se&&se.done(K.id,+Ae.toFixed(2)),E0(),je("results"),[523,659,784].forEach((u,m)=>setTimeout(()=>He(u,.2),m*130))}var f0=0,rd=0,mv=0;function Fv(n){if(Wt!=="race"||Ye>0)return;let t=Math.hypot(E.vx,E.vz),e=t*n/1e3;if(un("km",e),un("secs",n),K.roam&&un("roamKm",e),Mo("top",t*3.6),E.drifting&&!E.air?(f0+=n,un("drift",n),Mo("longDrift",f0)):E.drifting||(f0=0),E.air?(rd+=n,rd>.25&&un("air",n),Mo("longAir",rd)):rd=0,(mv-=n)<0){mv=1;for(let i of km())qa(`\u2B50 Goal done: ${i.text}`,!0)}}var M0=0,qa=(n,t=!1)=>{k("#toast").textContent=n,M0=4,t&&He(1040,.18,.05)};function Ov(n="#resNews"){let t=[...km().map(e=>`\u2B50 Goal done: ${e.text}`),...zm().map(e=>`${e.icon} New badge: ${e.name}`)];k(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),k(n).hidden=!t.length,rr()}var gn="",Ed=[],R0=[],kr=null,wd=0,We=py(Te);Vn&&(We.shot="Chase");var Bv=0;function kv(n,t={path:fr,tape:Ed,hits:R0,time:Ae}){if(n!=="photo"&&!kr){if(t.path.length<40)return;Bv=t.time,kr={car:{...E},clocks:ye.map(e=>e.clock),aside:ye.map(e=>e.dodge)},We.load({track:K,...t}),Ze.clear(),th(),$i=0}gn=n}function nh(){kr&&(Object.assign(E,kr.car),ye.forEach((n,t)=>{n.clock=kr.clocks[t],n.dodge=kr.aside[t],K.roam||vc(n,K)}),Ze.clear()),gn="",kr=null,We.paused=!1}function cA(n){We.play(n)&&(Ze.clear(),th());let t=We.pose(E,Pn);ye.forEach((e,i)=>{e.clock=t?t[i]:We.time,e.dodge=t?t[i+ye.length]:0,vc(e,K)});for(let{hz:e,fly:i}of We.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});gn==="watch"&&document.activeElement!==k("#filmAt")&&(k("#filmAt").value=We.time),k("#filmTime").textContent=jn(We.time)}function C0(n,t){kv(n,t),gn===n&&(k("#film").dataset.how=n,k("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",k("#filmAt").max=We.length,k("#filmNote").textContent="Drag the picture to look around",ih(),je("film"))}function I0(){if(gn==="photo")return gn="",je("pause");if(Wt==="menu")return Do(),n1(),je("records");Vn||se||oe?nh():gn="back",je("results")}function ih(){k("#filmPlay").textContent=We.paused?"Play":"Pause",k("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[We.speed]}`,k("#filmShot").textContent=`Camera: ${We.shot}`}var hA=()=>{gn==="watch"&&We.shot!=="Free"&&(We.shot="Free",We.free.yaw=Math.atan2(Te.position.x-E.x,Te.position.z-E.z),ih())},cd=(n,t,e=1)=>{hA();let i=We.free;i.yaw+=n,i.up=Tt(i.up+t,.02,1.45),i.far=Tt(i.far*e,3.6,40)};function uA(){k("#resCup").hidden=!Fe,k("#again").textContent=Fe?Aa(Fe)?"To the podium":"Next race":"Race again",Fe&&(k("#resCupName").textContent=`${Mi[Fe.k].name}, ${Aa(Fe)?"final points":`after race ${Fe.race} of ${Mi[Fe.k].tracks.length}`}`,k("#resCupList").replaceChildren(...Pm(Fe).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===_o&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function zv(n){let t=Lf();if(se){k("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Fe=t?.k===n?t:Im(n,k("#cupLevel").value),Mn(Pf(Fe))}function fA(){let n=Pm(Fe),t=1+n.findIndex(o=>o.name===_o),{name:e,prize:i}=Mi[Fe.k],s=yo()[e]===1;nh(),oy(Fe,t),pt.set("cupLevel",Fe.level),Wt="podium";let r=jc.show(K,n.map(o=>o.name===_o?{me:!0}:{car:ye.find(a=>a.name===o.name).car}));Object.assign(E,{x:r.x,y:r.y,z:r.z,h:r.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Xa=0;for(let o in Pn)Pn[o]=0;Ze.clear(),$i=t<4?6:0,k("#podTitle").textContent=`${Lm[t]||"\u{1F3C1}"} ${$a(t)} in the ${e}`,k("#podText").textContent=t===1?s?`You won it again, on ${Fe.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,k("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===_o&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),k("#podAgain").onclick=(o=>()=>zv(o))(Fe.k),Fe=null,Jv(),je("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>He(o,.3),a*170))}function Hv(){k("#cupList").replaceChildren(...ay(zv)),k("#cupLevel").value=Mc[pt.get("cupLevel")]?pt.get("cupLevel"):"Normal",k("#cupNote").textContent=Lf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Td(){se&&U0(),he=Ky(),Mn(he.id)}function dA(){ye.forEach((n,t)=>{n.form=Qy,n.clock=n.times[Math.min(K.finish,K.start+jy[t])],vc(n,K),n.ahead=!0}),Zf(he,s0(he,K,ye[0],0))}function pA(){let n=Math.hypot(E.vx,E.vz),{nitro:t}=E;he.metres=Jf(he,K,K.finish)*1e3,i0(he),Mn(he.id),Gr(K.start),Object.assign(E,{vx:Math.sin(E.h)*n,vz:Math.cos(E.h)*n,nitro:t}),un("races"),He(660,.12),setTimeout(()=>He(880,.2),120)}function mA(){let n=Jf(he,K,E.i),t=Ue("marathonKm"),e=n>t;Mo("marathonKm",n),Mo("marathonStage",he.stage),Wt="done",wd=1e9,e&&($i=1.6),k("#overKm").textContent=Ls(n,2),k("#overStage").textContent=`You reached stage ${he.stage}, ${K.name}.`,k("#overBest").textContent=e?t?`New best, ${Ls(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${Ls(t,2)}, on stage ${Ue("marathonStage")}.`,eh=`${Hi.gameName} marathon: ${Ls(n,2)}, stage ${he.stage}
How far can you get?
${Of("",0).split("#")[0]}`,k("#overShare").textContent="Share result",Ov("#overNews"),je("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>He(i,.25),s*150))}function Gv(n,t){P0(),Do(),oe=tv(n,t),Om(!0);for(let e of oe.seats){let i=Ds(Ln[e],!0,Ti);i.visible=!1,xn.add(i),hr.set(e,i)}k("#restart").textContent="Skip this turn",L0("Get ready")}function P0(){if(oe){oe=null,Om(!1);for(let n of hr.values())xn.remove(n);hr.clear(),k("#restart").textContent="Restart",k("#podDone").hidden=!1,ur()}}function L0(n){let t=Oa(oe);if(ur(Ln[t],"Plain"),K.id!==Dc(oe)){Md(Dc(oe)),Gr(K.start-3),Ae=0,Ze.clear(),Wt="menu";for(let e of ye)e.car.visible=!1}k("#turnTitle").textContent=`${t}, it's your turn`,k("#turnNews").textContent=n,k("#turnTrack").textContent=`${K.biome.emoji||Je[K.biomeName].emoji} ${K.name}, track ${oe.race+1} of ${oe.tracks.length}`,Vv(),k("#turnGo").textContent=`Start ${t}'s turn`,je("turns")}function Vv(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};k("#turnTimes").replaceChildren(...Fa(oe).map(e=>n(e.seat,e.time===null?"skipped":jn(e.time),e.got===void 0?"":` (+${e.got})`))),k("#turnTimes").hidden=!oe.runs.length;let t=oe.tracks.length>1&&(oe.race>0||oe.turn>=oe.order.length);k("#turnPoints").hidden=k("#turnPointsName").hidden=!t,k("#turnPoints").replaceChildren(...Kf(oe).map(e=>n(e.seat,e.points)))}function Wv(n){let t=Oa(oe),e=Nc(oe),i=ev(oe,n===null?{time:n}:{time:n,splits:zr,path:fr});Wt="done",wd=1e9;let s=Nc(oe);n!==null&&($i=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>He(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${jn(n)}.`;if(!i)return L0(r);k("#turnTitle").textContent=s?`${s.seat} wins ${K.name}`:"Nobody finished",k("#turnNews").textContent=r,k("#turnTrack").textContent=`Track ${oe.race+1} of ${oe.tracks.length} is done.`,Vv(),k("#turnGo").textContent=r0(oe)?"To the podium":"Next track",je("turns")}function D0(){if(Wt==="podium")return;if(oe.turn<oe.order.length)return Mn(Dc(oe));if(!r0(oe))return nv(oe),L0("The player in front drives first.");let n=Kf(oe),t=n[0];ur(Ln[t.seat],"Plain");for(let[i,s]of hr){xn.remove(s);let r=Ds(Ln[i],!1,Ti);xn.add(r),Co&&Ad(r,Co),r.visible=!1,hr.set(i,r)}nh(),Wt="podium";let e=jc.show(K,n.map((i,s)=>s?{car:hr.get(i.seat)}:{me:!0}));Object.assign(E,{x:e.x,y:e.y,z:e.z,h:e.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Xa=0;for(let i in Pn)Pn[i]=0;Ze.clear(),$i=6,k("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",k("#podText").textContent="",k("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),k("#podDone").hidden=!0,k("#podAgain").onclick=((i,s)=>()=>Gv(i,s))(oe.seats.length,oe.tracks.length),je("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>He(i,.3),s*170))}function Xv(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var N0=(n=E)=>n.h+(n.drifting?n.steer*.2:0);function Ad(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=dn.settings.detail?1:0}function gA(n,t){let e=new Set;for(let a of gn&&gn!=="photo"?[]:Ja()){let l=Br.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(xn.remove(l),l=null),l||(l=Ds(Ln[a.paint],!1,a.car),l.userData.kind=a.car,xn.add(l),Br.set(a.id,l),Co&&Ad(l,Co),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,yc(l,Ln[a.paint],a.pattern,Ln[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&Em(l,go[a.rims][0]));let[h,f,d,u,m,y]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+m*g,M=d+y*g,S=Math.hypot(x-l.position.x,M-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Pe(l.position.x,x,S),Pe(l.position.y,f,S),Pe(l.position.z,M,S)),l.rotation.y+=Ne(l.rotation.y,u)*S;for(let _ of l.userData.wheels)_.spin.rotation.x+=Math.hypot(m,y)*n/.52;e.add(a.id)}let i=Wt==="race"||Wt==="paused"||Wt==="done",s=wi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Gc[wi.colour],x:wi.car.position.x,y:wi.car.position.y,z:wi.car.position.z,h:wi.car.rotation.y}]:[];if(oe)for(let[a,l]of hr)l.visible&&s.push({id:a,name:a,colour:Gc[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=K.roam&&Wt==="race"&&(K.events.target||K.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];nA.update(i&&(!gn||gn==="photo")?Ja().map(a=>{let l=Br.get(a.id);return{id:a.id,name:ja(a),colour:Gc[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],E,n);for(let[a,l]of Br)l.visible=e.has(a)&&Wt!=="menu",(se&&!se.peers.has(a)||!se)&&(xn.remove(l),Br.delete(a))}function ja(n){let t=i=>`${i.paint} ${i.car}`,e=se?[{id:se.id,paint:Us,car:Ti},...se.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function $v(){let n=document.createElement("li");n.textContent=`You: ${ja({id:se?.id,paint:Us,car:Ti})}`;let t=se&&[...se.peers.values()].find(e=>e.k);k("#mpFollow").hidden=!t,k("#mpWins").textContent=qv(),t&&(k("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),k("#mpList").replaceChildren(n,...se?[...se.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${ja(e)}`,i}):[])}var Ya={},b0=0,S0=0,qv=()=>se&&Object.keys(Ya).length?`Wins so far: you: ${Ya.me||0}${[...se.peers.values()].map(n=>`, ${ja(n)}: ${Ya[n.id]||0}`).join("")}`:"";function E0(){let n=se&&!K.roam?[...se.peers.values()].filter(e=>e.time&&e.timeOn===K.id):[];if(k("#resFriends").hidden=!n.length,!(se&&!K.roam&&Wt==="done"?Ja().some(e=>!(e.time&&e.timeOn===K.id)):!0)&&n.length&&b0!==S0&&!n.some(e=>e.counted)){b0=S0;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ae.toFixed(2)?e.id:"me";Ya[i]=(Ya[i]||0)+1}k("#resWins").textContent=qv();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!se;k("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${ja(e)}: ${jn(e.time)}`,i}))}var xA=(n=kr?.car||E)=>({k:Wt==="menu"||!n?"":K.id,p:n?[n.x,n.y,n.z,N0(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ns(n){let t=!!(Hi.multiplayer.url&&Hi.multiplayer.key),e=pt.get("mpAge");k("#mpWho").hidden=!t,k("#mpAge").hidden=!t||e!==null,k("#mpOut").hidden=!t||!!se||e!==!0,k("#mpIn").hidden=!se,k("#mpHere").hidden=!!se,k("#mpRoom").textContent=se?se.code:"",n!==void 0?k("#mpNote").textContent=n:t?e===!1&&(k("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):k("#mpNote").textContent="Playing with friends isn't switched on yet.",$v()}var gv=null,w0=0,Ga=null,_A=()=>gv||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{gv=null,e.remove(),t()},document.head.append(e)});async function Yv(n){if(pt.get("mpAge")!==!0)return;U0(),Ns("Joining\u2026");let t=++w0,e;try{e=await _A()}catch{return Ns("Can't load the friends part of the game. Check your connection and try again.")}t!==w0||se||(se=e.joinRoom(Hi.multiplayer,n,{paint:Us,car:Ti,pattern:Wa,second:Vc,rims:Ro},{paint:Object.keys(Ln),car:Object.keys(fs),pattern:Object.keys(Fr),second:Object.keys(Ln),rims:Object.keys(go)},xA,{players(){$v()},go(i){Wt==="race"&&K.id===i&&!K.roam||Mn(i)},done(){Wt==="done"&&E0()},news(i,s){qa(`${ja(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${vm[s]}`}`),He(s==="out"?330:740,.1,.05),Wt==="done"&&E0()},status(i){i==="full"?(se=null,Ns(`That room is full (${4} players).`)):Ns(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Ga?qa("Connection to your friends lost. Trying again\u2026"):i==="in"&&Ga===!1&&qa("Back with your friends"),i==="in"?Ga=!0:Ga&&(Ga=!1)}}),Ns("Joining\u2026"))}function U0(){w0++,Ga=null,Ya={},b0=0;let n=se;se=null,n?.leave(),Ns("")}function d0(n,t){let e=Math.max(0,Ae-yd)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Wt==="race"||Wt==="paused")&&Ye<=0&&!!r,n.visible&&(n.position.set(Pe(s[0],r[0],o),Pe(s[1],r[1],o),Pe(s[2],r[2],o)),n.rotation.y=s[3]+Ne(s[3],r[3])*o)}function yA(n,t,e,i){if(K.roam)return Math.atan((K.heightAt(n+e*1.4,t+i*1.4)-K.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=K.S[Math.max(0,E.i-1)],r=K.S[Math.min(K.n,E.i+1)];return s.lift>r.lift+1?Wc:Math.atan((r.y-s.y)/(2*hn))*(s.t.x*e+s.t.z*i)}function vA(n,t){if(!K.roam)for(let e of Xc()){let i=Math.abs(e.i-E.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Wt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Vn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!dn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of Rv)Math.random()<n*26&&Ze.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,K.S[e.i].patch?K.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function Yc(n,t){let e=Math.hypot(E.vx,E.vz),i=Wt==="race"||!!gn,s=E.boost>0&&i,r=Math.sin(E.h),o=Math.cos(E.h),a=ti.userData;ti.position.set(E.x,E.y,E.z),ti.rotation.y=N0();let l=Vn?.5:1;a.body.rotation.z=Tt(Pn.roll,-.12,.12)*l,a.body.rotation.x=Tt(Pn.pitch+(E.air?-.06:0),-.11,.11)*l,a.body.position.y=Tt(Pn.y,-.22,.1)*l;for(let R of K.hazards)R.fly&&R.hit&&Wt!=="paused"&&(R.mesh.position.x+=R.fly.x*n,R.mesh.position.y+=R.fly.y*n,R.mesh.position.z+=R.fly.z*n,R.fly.y-=24*n,R.mesh.rotation.x+=9*n,R.mesh.position.y<-60&&(R.fly=null));let c=sn.brake&&Wt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Xa=Pe(Xa,E.air?0:Math.atan(K.S[E.i].bank),Math.min(1,n*10)),ti.rotation.z=Xa,Wc=Pe(Wc,E.air?Math.atan(E.vy/Math.max(20,e))*.6:yA(E.x,E.z,r,o),Math.min(1,n*14)),ti.rotation.x=-Wc;for(let R of a.flames)R.visible=s,s&&R.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Vn?1:.75+Math.random()*.6);let{particles:h,shake:f}=dn.settings,d=!!K.biome.storm,u=!K.roam&&!!K.S[E.i].tunnel;for(let R of a.wheels)R.spin.rotation.x+=e*n/.52,R.front&&(R.hub.rotation.y=Tt(E.steer*.42-(E.drifting?E.lead*.9:0),-.5,.5));if(i&&!E.air&&Ye<=0){let R=!E.drifting&&Math.abs(E.steer)>.8&&e>32;if(Rv.forEach((P,B)=>{let G=E.x-r*1.32+o*P,F=E.z-o*1.32-r*P,Y=E.y+Math.sin(Xa)*P;E.drifting&&Ze.mark(B,G,Y,F),h&&(E.drifting?(Math.random()<n*40&&Ze.puff(G,Y+.35,F,E.charge>2.4?16743092:E.charge>1.7?16755797:E.charge>=tn.longDrift?8837375:16053752,-E.vx*.1,1.4,-E.vz*.1,.7,2.5,.7,.42),E.charge>=tn.longDrift&&Math.random()<n*14&&Ze.spark(G,Y+.1,F,E.vx*.55,E.vz*.55)):d&&e>16&&!K.S[E.i].tunnel?Math.random()<n*e*.5&&Ze.puff(G,Y+.25,F,K.biome.dust,E.vx*.35,1.6,E.vz*.35,.5,3,.4,.3):K.S[E.i].patch&&e>10?Math.random()<n*25&&Ze.puff(G,Y+.3,F,K.biome.dust,-E.vx*.08,1,-E.vz*.08):R&&Math.random()<n*40&&Ze.puff(G,Y+.25,F,14672874,E.vx*.6,.7,E.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(sn.gas||ps)&&!sn.brake)for(let P of[-.55,.55])Math.random()<n*10&&Ze.puff(E.x-r*2.45+o*P,E.y+.47,E.z-o*2.45-r*P,11449792,E.vx*.86,.4,E.vz*.86,.24,1.2,.2,.3)}if((!E.drifting||E.air||!i)&&Ze.lift(),Ze.streak(n,e,Vn||Wt!=="race"?0:Math.max(Tt((e-38)/30,0,1)*.55,E.draft>.1?.8:0)),$i>0&&!Vn&&h){$i-=n;for(let R=0;R<3;R++)Ze.puff(E.x+r*12+(Math.random()-.5)*14,E.y+6+Math.random()*3,E.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ze.update(n),Ze.drift(n,Te.position,!u&&!Vn&&(h||!!K.biome.storm),!h);let m=Wt==="race"||gn==="watch"&&!We.paused;if(Xy(m||Wt==="menu"?K.biome.storm:"",u),d&&h&&i&&Ye<=0){for(let R of Xc())if(Math.abs(R.i-E.i)<45&&Math.random()<n*14){let P=K.S[R.i].t;Ze.puff(R.x-P.x*1.6,R.car.position.y+.4,R.z-P.z*1.6,K.biome.dust,P.x*14,1.8,P.z*14,.55,3.4,.5,.3)}}if(Wt!=="paused"&&vA(n,i&&Ye<=0),d0(wv,oe?null:Wi?.path),wi&&d0(wi.car,wi.path),oe)for(let[R,P]of hr)Wt!=="podium"&&d0(P,oe.runs.find(B=>B.seat===R)?.path);let y=Te.aspect<1?1.3:1,g=Ao==="Far"?1.6:1,x=(8.4+(s&&!Vn?1.2:0))*y*g,M=E.drifting?E.h+Ne(E.h,Math.atan2(E.vx,E.vz))*.5:E.h;if(Vn||Wt!=="race")ar=M,Hc=0;else for(let R=n;R>0;R-=.01){let P=Math.min(.01,R);Hc+=(Ne(ar,M)*200-Hc*24)*P,ar+=Hc*P}let S=new X(E.x-Math.sin(ar)*x,E.y+3.35*y*g,E.z-Math.cos(ar)*x);pd.lerp(S,1-Math.exp(-11*n)),Te.position.copy(pd);let _=E.vx*o-E.vz*r,w=!Vn&&Wt==="race";for(let R=n;R>0;R-=.01){let P=Math.min(.01,R);ld+=(((w?Tt(-_*.09,-1.7,1.7):0)-zc)*55-ld*11)*P,zc+=ld*P,kc+=((E.y+(w?Pn.y*2.2:0)-Ha)*110-kc*15)*P,Ha+=kc*P}w||(Ha=E.y,kc=0),Te.position.x+=Math.cos(ar)*zc,Te.position.z-=Math.sin(ar)*zc,Te.position.y=Ha+3.35*y*g,md&&f&&Ei>dv+.04&&rv(Ei*1.5,90+Ei*350),dv=Ei=Math.max(0,Ei-n*1.6);let v=f?Ei+(s?.06:0)+Tt((e-42)/12,0,1)*.055:0;if(Te.position.x+=(Math.random()-.5)*v,Te.position.y+=(Math.random()-.5)*v,Te.lookAt(E.x+r*6,Pe(E.y,Ha,.5)+1.5,E.z+o*6),Ao==="Bonnet"&&Wt!=="menu"){let R=Math.sin(M),P=Math.cos(M);Te.position.set(E.x+R*.8,E.y+1.62,E.z+P*.8),Te.position.x+=(Math.random()-.5)*v*.4,Te.position.y+=(Math.random()-.5)*v*.4,Te.lookAt(E.x+R*14,E.y+1.1,E.z+P*14)}if(Wt==="podium")jc.film(Te,n);else if(F0){Va+=Vn?0:n*.35;let R=Te.aspect<1?9.5:7.4;Te.position.set(E.x+Math.sin(E.h+Va)*R,E.y+2.3,E.z+Math.cos(E.h+Va)*R),Te.lookAt(E.x,E.y+.75,E.z)}else if(Wt==="menu"){Va+=Vn?0:n*.13;let R=E.h+Math.sin(Va)*.55-.35,P=Te.aspect<1?17:13;Te.position.set(E.x+r*3+Math.sin(R)*P,E.y+2.6,E.z+o*3+Math.cos(R)*P),Te.lookAt(E.x+r*3,E.y+1.1,E.z+o*3)}jv(gn!=="watch"&&["podium","menu","done"].includes(Wt)),h0=Pe(h0,Vn||Wt!=="race"?0:Tt(Pn.roll,-.1,.1)*.45,Math.min(1,n*6)),Te.rotateZ(-h0);let p=Vn?64:62+Tt(e/tn.top,0,1.2)**1.5*17+(s?7+E.punch*9:0);Te.fov=Pe(Te.fov,p,Math.min(1,n*(s&&E.punch>.5?10:5))),Te.updateProjectionMatrix(),gn&&We.film(E,n),gA(n,performance.now()),K.sky.position.set(Te.position.x,0,Te.position.z),K.roam&&K.frame(E,Wt==="paused"?0:n,!!se,dn.settings.level==="low",()=>{He(392,.35,.05),He(494,.35,.05)});for(let R of ye)R.car.visible&&wm(R.car,Te);for(let R of Br.values())R.visible&&wm(R,Te);for(let R of K.slices)R.visible=R.userData.z-E.z>-350&&R.userData.z-E.z<750;gs.position.set(E.x-38,E.y+44,E.z-28),gs.target.position.set(E.x,E.y,E.z),k("#time").textContent=he?Math.max(0,he.left).toFixed(1):jn(Ae),k("#clockChip").classList.toggle("hurry",!!he&&he.left<6);let b=K.roam?K.events.line||K.traffic.line:"";k("#event").textContent!==b&&(k("#event").textContent=b),v0>0&&(v0-=n)<=0&&(k("#split").textContent="");let D=k("#lights"),C=Wt==="race"&&!K.roam&&!(he?.stage>1)&&Ae<.8?Ye>0?String(3-Math.ceil(Ye)+1):"go":"";D.dataset.n!==C&&(D.dataset.n=C),D.classList.toggle("now",Ye>0&&Ye<.7);let N=Math.round(e*3.6);k("#speed").textContent=Math.round(um(e*3.6)),k("#gear").textContent=Q2.draw(N,s,n),k("#place").textContent=K.roam?K.count():he?`Stage ${he.stage}`:$a(Lv()),(uv-=n)<=0&&(uv=.2,k("#gap").textContent=Wt==="race"&&Ye<=0&&!K.roam?rA():""),k("#progress").style.width=Tt((E.i-K.start)/(K.finish-K.start),0,1)*100+"%";let H=E.nitro>=_0-.001&&Wt==="race"&&Ye<=0;k("#charge").style.width=E.nitro*100+"%",k("#meter").classList.toggle("ready",H),k("#tNitro").classList.toggle("ready",H);let z=H?pi?"NITRO READY":md?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Kn("nitro")[0].toUpperCase()}`:"NITRO";k("#meterName").textContent!==z&&(k("#meterName").textContent=z),k("#rush").classList.toggle("on",s&&!Vn);let V=0,J=Tt(Math.round(e*1.8/hn),25,70);for(let R=E.i+8;R<Math.min(K.n,E.i+J);R++)if(Math.abs(K.S[R].curve)>.016){V=Math.sign(K.S[R].curve);break}(Wt!=="race"||Ye>0)&&(V=0),V!==fv&&(fv=V,k("#turn").textContent=V?V>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",V&&He(V>0?700:760,.07,.045)),Wt==="race"&&!ms?Hr.update({counting:Ye>0,bend:V,speed:e,drifting:E.drifting,ready:E.charge>=tn.longDrift,nitro:H}):Hr.hide(),Ev.draw(E,se?Ja().map(R=>({x:R.p[0],z:R.p[2],paint:parseInt(Gc[R.paint].slice(1),16)})):oe?[...hr].filter(([,R])=>R.visible).map(([R,P])=>({x:P.position.x,z:P.position.z,paint:parseInt(Gc[R].slice(1),16)})):K.roam?K.traffic.dots:ye,Ln[oe&&Oa(oe)||Us]);let et=E.drifting&&!E.air?Tt(.35+Math.abs(Ne(E.h,Math.atan2(E.vx,E.vz)))*1.2,0,1):0;Xf(m,e,et,s,Wt==="race"&&E.scrape>0),MA(m&&Ye<=0,n,r,o),Zv()}var Oc=0;function MA(n,t,e,i){let s=99,r=null,o=se?[...Br.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(E.vx,E.vz)})):K.roam?K.traffic.heard:ye.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-E.x,c.z-E.z);h<s&&(s=h,r=c)}if(!r||!n){Wf(!1),Oc=0;return}let a=r.x-E.x,l=r.z-E.z;Wf(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Oc&&t>0&&Math.abs(Oc-s)<6?(Oc-s)/t:0),Oc=s}var Bc=0;function Zv(){let n=K.roam?.3:Tt((E.i-K.start)/(K.finish-K.start),0,1),t=Wt==="podium"?.9:Wt==="paused"?Bc:Wt!=="race"?0:Ye>0?.2:E.boost>0||E.charge>1?1:n>.8?.9:.4+n*.4;Bc+=(t-Bc)*(t>Bc?.05:.01),Yy(K.roam?K.placeAt(E):K.biomeName,K.id,Bc,Wt==="paused")}function je(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&k(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==F0&&wA(n==="garage"),n==="title"&&K&&bA()}function bA(){let n=pt.get(Ka(K.id)),t=Xi?.id===K.id,e=n&&ye.find(r=>n.time<=r.finishTime)?.medal,i=Je[K.biomeName];k("#trackName").textContent=`${i.emoji} ${K.id===ni()?"Today: ":""}${K.name}, ${i.label}${Sd(K)}`,k("#bestLine").textContent=n?`Your best on this track: ${jn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",k("#titleMedals").replaceChildren(...ye.map(r=>Xv(r,n&&n.time<=r.finishTime,`${r.medal}
${jn(r.finishTime)}`)));let s=Um();k("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",k("#challenge").hidden=!t,t&&(k("#challenge").textContent=`You've been challenged: beat ${jn(Xi.time)} on this track.${Xi.ghost?" Their ghost will race you.":""}`),k("#daily").textContent=t?"Race the challenge":"Race today's track",k("#lessonOpen").hidden=t||Ue("races")>0||!!pt.get("lesson"),k("#toToday").hidden=!t||K.id===ni()}function Do(){nh(),rr(),Wt="menu",Fe=null,he=null,P0(),Iv(!1),jc.hide(),Md(Xi?.id||ni()),Gr(K.start-3),Ae=0,Ze.clear(),If(ye,K,0),th(),$i=0,je("title")}var Rd=()=>{if(Wt==="race"){rr(),Wt="paused";for(let n in sn)sn[n]=!1;je("pause")}},Zc=()=>{Wt==="paused"&&(Wt="race",je(null))};document.title=`${Hi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Hi.gameName);var Jv=()=>k("#paints").replaceChildren(...Object.entries(Ln).map(([n,t])=>{let e=document.createElement("button"),i=vd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Us),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(ur(t),k("#paintNote").textContent=i?"":`Win the ${x0(n).name} to unlock ${n} paint.`,!!i){Us=n,pt.set("paint",n),se?.change({paint:n});for(let s of k("#paints").children)s.ariaPressed=String(s===e)}},e}));Jv();var SA=()=>{let n=Tv();k("#patterns").replaceChildren(...Object.entries(Fr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Wa),i.onclick=()=>{if(ur(void 0,t),k("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Wa=t,pt.set("pattern",t),se?.change({pattern:Wa}),k("#seconds").hidden=t==="Plain";for(let r of k("#patterns").children)r.ariaPressed=String(r===i)}},i})),k("#seconds").hidden=Wa==="Plain",k("#seconds").replaceChildren(...Object.entries(Ln).filter(([t])=>vd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Vc),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Vc=t,pt.set("second",t),ur(),se?.change({second:Vc});for(let s of k("#seconds").children)s.ariaPressed=String(s===i)},i}))},Ro=go[pt.get("rims")]&&bo()>=go[pt.get("rims")][1]?pt.get("rims"):"Chrome",Cd=n=>{(n!=="Chrome"||ti.userData.rimSkin)&&Em(ti,go[n][0])},EA=()=>k("#rims").replaceChildren(...Object.entries(go).map(([n,[t,e]])=>{let i=document.createElement("button"),s=bo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Ro),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Cd(n),k("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${bo()}. Daily goals earn them.`,!!s){Ro=n,pt.set("rims",n),se?.change({rims:Ro});for(let r of k("#rims").children)r.ariaPressed=String(r===i)}},i}));Cd(Ro);function Kv(){k("#cars").replaceChildren(...Object.entries(fs).map(([n,t])=>{let e=document.createElement("button"),i=Rm(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Ti),e.onclick=()=>{if(!i){O0(n),xv(n),k("#carNote").textContent=Q_(n);return}TA(n),Kv(),k("#cars [aria-pressed=true]").focus()},e})),xv(Ti)}function xv(n){let t=fs[n];k("#carNote").textContent=t.about,k("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var F0=!1,Va=0;function wA(n){F0=n,Va=.6;for(let t of ye)t.car.visible=!n&&!K?.roam&&!se&&!oe;n?(Kv(),EA(),SA(),k("#paintNote").textContent=k("#rimNote").textContent=k("#patternNote").textContent=""):(O0(Ti),ur(),Cd(Ro))}function jv(n){if(!n){Te.view?.enabled&&Te.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=k(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return jv(!1);t>e?Te.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Te.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function TA(n){O0(n),n!==Ti&&(Ti=n,pt.set("car",n),se?.change({car:n}))}var _v=Ti;function O0(n){if(n===_v)return;_v=n;let t=ti;ti=Ds(Ln[Us],!1,n),ti.position.copy(t.position),ti.rotation.copy(t.rotation),ur(),Cd(Ro),xn.remove(t),xn.add(ti),Co&&Ad(ti,Co),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var hd=["Chase","Far","Bonnet"],Ao=hd.includes(pt.get("view"))?pt.get("view"):"Chase",Qv=()=>{k("#view").textContent=`Camera: ${Ao}`};function t1(){Ao=hd[(hd.indexOf(Ao)+1)%hd.length],pt.set("view",Ao),Qv(),Wt==="race"&&Qn(`${Ao} camera`,.8)}k("#view").onclick=t1;Qv();k("#daily").onclick=()=>Mn(Xi?.id||ni());var e1=()=>{k("#byDay").ariaPressed=String(!ud),k("#byNight").ariaPressed=String(ud)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])k(n).onclick=()=>{ud=t,pt.set("night",t),e1()};e1();k("#roam").onclick=()=>Mn("roam");k("#isles").onclick=()=>Mn("roam-isles");k("#tourOpen").onclick=()=>{B0(),je("tour")};k("#podDone").onclick=()=>{Do(),Hv(),je("cups")};k("#garageOpen").onclick=()=>je("garage");k("#cupsOpen").onclick=()=>{Hv(),je("cups")};k("#cupLevel").append(...Object.keys(Mc).map(n=>new Option(n,n)));k("#cupLevel").onchange=n=>pt.set("cupLevel",n.target.value);k("#recordsOpen").onclick=()=>{n1(),je("records")};function n1(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};k("#starCount").textContent=`You have ${bo()} star${bo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,k("#goalList").replaceChildren(...Hf().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;k("#totals").replaceChildren(...[["Races",Ue("races")],["First places",Ue("wins")],["Distance",Ls(Ue("km"),Ue("km")<10?1:0)],["Time driving",e(Ue("secs"))],["Top speed",tr(Ue("top"))],["Longest drift",`${Ue("longDrift").toFixed(1)} s`],["Longest jump",`${Ue("longAir").toFixed(1)} s`],["Near misses",Ue("near")],["Rivals passed",Ue("passed")],["Things knocked over",Ue("smash")],["Strikes",Ue("strike")],["Longest marathon",Ls(Ue("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Sc();k("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,k("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=pt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=xo(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];k("#bestNone").hidden=!!o.length,k("#bestRuns").replaceChildren(...o.map(a=>{let l=pt.get(Ka(a)),c=fc(a),h=n("li",""),f=`${c.name}${Sd({mirror:c.mirror,biome:c.storm?uo(c.place):{}})}`;h.append(n("span",`${Je[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Ia[Am(r[a])]+" ":""}${jn(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${f}`,d.onclick=()=>Mn(a),h.append(d),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{Md(a),Gr(K.start),C0("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var xd=!1,Jc=!1,yv=()=>(xd?"m":"")+(Jc?"s":"");k("#tourMirror").onclick=()=>{xd=!xd,B0()};k("#tourStorm").onclick=()=>{Jc=!Jc,B0()};function B0(){let n=xo(),t=Object.fromEntries(Gn.map((e,i)=>`tour-${i+1}${yv()}`).filter(e=>n[e]).map(e=>[e,n[e]]));k("#tourMirror").ariaPressed=String(xd),k("#tourStorm").ariaPressed=String(Jc),k("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${Gn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,k("#tourList").replaceChildren(...Gn.map(([e,i],s)=>{let r=`tour-${s+1}${yv()}`,o=document.createElement("button"),a=pt.get(Ka(r)),l=Am(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",AA(c,r),h.textContent=`${(Jc?uo(i):Je[i]).emoji} ${e}`,f.textContent=a?`${l?Ia[l]+" ":""}${jn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${Je[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{se?.go(r),Mn(r)},o}))}function AA(n,t){let e=y_(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,f-h),u=y=>o/2-(y.x-(l+c)/2)*d,m=y=>o/2-(y.z-(h+f)/2)*d;i.lineJoin=i.lineCap="round";for(let[y,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),m(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),m(e[x]),(u(e[x])+u(e[x+1]))/2,(m(e[x])+m(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,m(e.at(-1))-5,10,10)}k("#mpOpen").onclick=()=>{je("mp"),Ns(""),Ns()};k("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));k("#ageGo").onclick=()=>{let n=+k("#ageMonth").value,t=+k("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){k("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);pt.set("mpAge",i>=13),k("#ageYear").value="",k("#ageMonth").value="",k("#mpNote").textContent="",Ns(),k("#mp h2").focus()};k("#mpCreate").onclick=()=>Yv(O_());var i1=()=>{let n=ym(k("#mpCode").value);n?Yv(n):k("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};k("#mpJoin").onclick=i1;k("#mpCode").onkeydown=n=>{n.key==="Enter"&&i1()};k("#mpLeave").onclick=U0;k("#mpFollow").onclick=()=>{let n=se&&[...se.peers.values()].find(t=>t.k);n&&Mn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...vm.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(se){se.say(e),qa(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));k("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${se.code}`:se.code;try{await navigator.clipboard.writeText(t),k("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{k("#mpNote").textContent=t}};k("#mpTrack").append(new Option("Today's track",""),...Gn.map(([n,t],e)=>new Option(`${Je[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>k("#mpTrack").value?k("#mpTrack").value+(k("#mpMirror").checked?"m":"")+(k("#mpStorm").checked?"s":""):ni()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])k(n).onclick=()=>{let e=t();se?.go(e),Mn(e)};addEventListener("pagehide",()=>{rr(),se?.leave()});k("#toToday").onclick=()=>{Xi=null,Do()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Mn("lesson");k("#taughtRace").onclick=()=>Mn(ni());k("#random").onclick=()=>Mn("practice-"+Math.random().toString(36).slice(2,8));var k0=()=>he?Td():oe?D0():Fe?Aa(Fe)?fA():Mn(Pf(Fe)):(se?.go(K.id),Mn(K.id));k("#again").onclick=k0;k("#marathonGo").onclick=k("#overAgain").onclick=()=>Td();k("#overShare").onclick=n=>z0(n.currentTarget,eh);k("#turnGo").onclick=()=>D0();k("#partyGo").onclick=()=>Gv(+k("#partySize").value,+k("#partyRaces").value);k("#restart").onclick=()=>oe?Wv(null):he?Td():Mn(K.id);k("#resume").onclick=Zc;async function z0(n,t){if(pi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{k("#resNote").textContent=t}}k("#watch").onclick=()=>{We.paused=!1,C0("watch")};k("#events").onclick=()=>{RA(),je("eventList")};k("#eventsBack").onclick=()=>je("pause");function RA(){k("#eventRows").replaceChildren(...K.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{Pv(n.x,n.z,n.h),Zc(),Qn(n.name,1.6)},t.append(e,i,r),t}))}k("#photo").onclick=()=>{We.shot="Free",We.free.yaw=E.h+2.6,C0("photo")};k("#filmBack").onclick=I0;k("#filmPlay").onclick=()=>{We.paused=!We.paused,ih()};k("#filmSpeed").onclick=()=>{We.speed={1:.5,.5:.25,.25:1}[We.speed],ih()};k("#filmShot").onclick=()=>{We.shot=Df[(Df.indexOf(We.shot)+1)%Df.length],ih()};k("#filmAt").oninput=n=>{We.seek(+n.target.value),Ze.clear(),th()};k("#filmSnap").onclick=async()=>{dn.render();let n=[Hi.gameName,K.name+(K.mirror?" (mirrored)":""),gn==="watch"&&jn(Bv)].filter(Boolean).join(", ");k("#filmNote").textContent=await my(dr.domElement,n,`boot-sprint-${K.id}.png`,pi)};{let n=new Map,t=k("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?cd(-r*.008,o*.006):n.size===2&&cd(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>cd(0,0,Math.exp(Tt(i.deltaY,-120,120)*.002)),{passive:!0})}k("#share").onclick=n=>z0(n.currentTarget,eh);k("#shareGhost").onclick=n=>z0(n.currentTarget,gd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Do():je(n.dataset.go));k("#mute").textContent=bi.muted?"Sound off":"Sound on";k("#mute").onclick=n=>{Vf({muted:!bi.muted}),n.currentTarget.textContent=bi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var vv=document.querySelectorAll("input.vol");for(let n of vv)n.value=Math.round(bi.volume*100),n.oninput=()=>{Vf({volume:n.value/100});for(let t of vv)t.value=n.value},n.onchange=()=>He(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(So.volume*100),n.oninput=()=>{e0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Km,{capture:!0});k("#auto").checked=ps;k("#matched").checked=fd;k("#miles").checked=S_();k("#steerHelp").checked=dd;k("#brakeDrift").checked=cr;k("#auto").onchange=n=>{H0(n.target.checked),pt.set("auto",ps)};var s1=()=>{k("#unit").textContent=hm()};k("#miles").onchange=n=>{E_(n.target.checked),s1()};s1();k("#matched").onchange=n=>{fd=n.target.checked,pt.set("matched",fd)};k("#steerHelp").onchange=n=>{dd=n.target.checked,pt.set("help",dd)};k("#brakeDrift").onchange=n=>{cr=n.target.checked,pt.set("brakeDrift",cr),Hr.words(pi,ps,cr)};function H0(n){ps=n,k("#auto").checked=n,document.body.classList.toggle("auto",n),Hr.words(pi,ps,cr)}H0(ps);k("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Rd()};function Id(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===dn.match);for(let n of wo)k("#gfx-"+n).checked=dn.settings[n];k("#gfxAuto").hidden=!dn.chosen,k("#gfxNote").textContent=dn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${dn.settings.level[0].toUpperCase()+dn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var r1=()=>{Id(),je("gfx")},_d=()=>je(Wt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=r1;k("#gfxBack").onclick=_d;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{dn.pick(n.dataset.preset),Id()};for(let n of wo)k("#gfx-"+n).onchange=t=>{dn.toggle(n,t.target.checked),Id()};k("#gfxAuto").onclick=()=>{dn.automatic(),Id(),k("#gfxBack").focus()};var Io=null;function Po(n=""){k("#keyRows").replaceChildren(...Object.entries(Ra).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Kn(t).join(" or "),o.textContent=Io===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{Io=t,Po(`Press the new key for "${e}". Esc cancels.`),k(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),k("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Kn(t.dataset.key).join(" or ");Hr.words(pi,ps,cr)}function CA(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=Io,e=Ra[t][0];Io=null,n.code==="Escape"?Po("Nothing changed."):Po(_y(t,n.code)?`"${e}" is now ${Kn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),k(`#keyRows [data-action=${t}]`).focus()}k("#keysOpen").onclick=()=>{Po(),je("keys")};k("#keysReset").onclick=()=>{Io=null,yy(),Po("The keys are back to how they started.")};k("#keysBack").onclick=k("#savesBack").onclick=()=>{Io=null,r1()};Po();My().then(()=>Po());var T0=!1;k("#savesOpen").onclick=()=>{T0=!1,k("#wipe").textContent="Delete everything saved",k("#saveNote").textContent="",k("#saveText").value="",je("saves")};k("#saveCopy").onclick=async()=>{rr();let n=await wy();k("#saveText").value=n;try{await navigator.clipboard.writeText(n),k("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{k("#saveText").select(),k("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};k("#saveLoad").onclick=async()=>{let n=await Ty(k("#saveText").value);if(n<0)return void(k("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");k("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Bm(),setTimeout(()=>location.reload(),1400)};k("#wipe").onclick=()=>{if(!T0){T0=!0,k("#wipe").textContent="Press again to delete it all",k("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Bm(),pt.drop(()=>!0),location.reload()};var o1=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(k("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?I0():e&&n.target!==k("#filmAt")?(n.preventDefault(),cd(...e)):n.code==="Space"&&gn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),k("#filmPlay").click());return}if(Io)return void CA(n);if(n.code==="Escape")return k("#gfx").classList.contains("on")?_d():void(Wt==="paused"?Zc():Rd());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Wt==="done")return k0();if(Wt==="menu"&&k("#title").classList.contains("on"))return Mn(Xi?.id||ni());if(k("#turns").classList.contains("on"))return D0()}if(Wt!=="race"&&Wt!=="done")return;let t=Nf(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!oe&&!(Fe&&Wt==="done"))return he?Td():Mn(K.id);if(Wt==="race"){if(t==="camera")return t1();if(t==="reset"&&Ye<=0)return bd();if(t==="nitro"){n.preventDefault(),n.repeat||Qc();return}o1.includes(t)&&(sn[t]=!0,n.preventDefault(),pi&&a1(!1),!n.repeat&&(t==="drift"||t==="brake"&&cr)&&(E.tap=.2))}}});addEventListener("keyup",n=>{let t=Nf(n.code);o1.includes(t)&&(sn[t]=!1)});addEventListener("blur",Rd);addEventListener("contextmenu",n=>{Wt==="race"&&n.preventDefault()});function a1(n){n===pi&&document.body.classList.contains("touch")===n||(pi=n,document.body.classList.toggle("touch",n),H0(pt.get("auto")??n))}pi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&a1(!0)},{capture:!0});var IA=sv(sn,n=>{if(k("#film").classList.contains("on")){(n==="ok"||n==="pause")&&I0();return}n==="pause"?k("#gfx").classList.contains("on")?_d():Wt==="paused"?Zc():Rd():n==="reset"&&Wt==="race"&&Ye<=0?bd():n==="nitro"&&Qc();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return o0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Wt==="done"?k0():t.id==="title"?Mn(Xi?.id||ni()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?Zc():t.id==="gfx"?_d():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),sn[n.dataset.k]=e,e&&E&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&cr)&&(E.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Lo=k("#steer"),A0=Lo.querySelectorAll("b"),Kc=null,l1=n=>{let t=Lo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);sn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),A0[0].classList.toggle("on",sn.axis>0),A0[1].classList.toggle("on",sn.axis<0)},PA=n=>{if(n.pointerId===Kc){Kc=null,sn.axis=0;for(let t of A0)t.classList.remove("on")}};Lo.addEventListener("pointerdown",n=>{n.preventDefault(),Kc=n.pointerId,Lo.setPointerCapture?.(Kc),l1(n)});Lo.addEventListener("pointermove",n=>{n.pointerId===Kc&&l1(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Lo.addEventListener(n,PA);Lo.addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Qc()});k("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").onclick=n=>{n.detail===0&&Qc()};k("#tReset").onclick=()=>{Wt==="race"&&Ye<=0&&bd()};var od=0,ad=0;function LA(n){Wt==="race"&&(++od<=0||(ad+=Math.min(1,n),!(od<120&&ad<3)&&(od=dn.report(od/ad)?-30:0,ad=0)))}var Za=!!pt.get("fps"),p0=0,m0=performance.now();k("#fps").hidden=!Za;k("#gfx-fps").checked=Za;k("#gfx-fps").onchange=n=>{Za=n.target.checked,pt.set("fps",Za),k("#fps").hidden=!Za};function DA(n){p0++,!(n-m0<500)&&(Za&&(k("#fps").textContent=`${Math.round(p0*1e3/(n-m0))} fps`),p0=0,m0=n)}var Qa=1/120,Mv=performance.now(),$c=0,yd=0,bv=0,or=null,lr=ye.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function NA(){or={P:E,x:E.x,y:E.y,z:E.z,h:E.h},ye.forEach((n,t)=>lr[t].from.copy(lr[t].to)),Uv(Qa),Fv(Qa),ye.forEach((n,t)=>{lr[t].to.copy(n.car.position),lr[t].from.distanceToSquared(lr[t].to)>16&&lr[t].from.copy(lr[t].to)})}function UA(n,t){if(Wt!=="race"||or?.P!==E||Math.hypot(E.x-or.x,E.z-or.z)>4)return yd=0,Yc(n,t);let e=$c/Qa,{x:i,y:s,z:r,h:o}=E;yd=Qa-$c,E.x=Pe(or.x,i,e),E.y=Pe(or.y,s,e),E.z=Pe(or.z,r,e),E.h=or.h+Ne(or.h,o)*e,K.roam||ye.forEach((a,l)=>a.car.position.lerpVectors(lr[l].from,lr[l].to,e)),Yc(n,t),Object.assign(E,{x:i,y:s,z:r,h:o})}function c1(n){let t=(n-Mv)/1e3,e=Math.min(.1,t);for(Mv=n,$c+=e,md=IA(),LA(t),DA(n);$c>=Qa;)Wt==="race"&&NA(),$c-=Qa;Wt==="done"&&!gn&&!se&&!Vn&&(wd-=e)<0&&kv("back"),gn==="photo"?(Yc(0,n),Xf(!1,0)):gn?(cA(e),Yc(We.paused?0:e*We.speed,n)):Wt!=="paused"?UA(e,n):(Xf(!1,0),Zv()),y0>0&&(y0-=e)<=0&&(k("#msg").textContent=""),M0>0&&(M0-=e)<=0&&(k("#toast").textContent=""),(Wt!=="paused"||gn||(bv-=e)<=0)&&(dn.render(),bv=1/6),requestAnimationFrame(c1)}By();zm();Do();var Sv=location.hash.startsWith("#room=")&&ym(location.hash);Sv&&(k("#mpCode").value=Sv,je("mp"),Ns(Hi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(c1);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:sn,step:n=>{Uv(n),Fv(n)},start:Mn,rivals:ye,nitro:Qc,get P(){return E},get track(){return K},get state(){return Wt},get clock(){return Ae},gfx:dn,skip:()=>{Ye=0},respawn:bd,get share(){return eh},get ghostLink(){return gd},get guest(){return wi},get rec(){return fr},packGhost:Mm,unpackGhost:bm,makeBand:t0,get cup(){return Fe},add:un,most:Mo,goals:Hf,badges:Sc,total:Ue,stars:bo,reel:We,get film(){return gn},get late(){return yd},camera:Te,renderer:dr,scene:xn,draw:Yc,moveFocus:o0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
