(()=>{var Qg=0,Up=1,tx=2;var mo=1,ex=2,wa=3,Or=0,On=1,Xe=2,js=0,Br=1,Bn=2,Fp=3,Op=4,nx=5;var go=100,ix=101,sx=102,rx=103,ox=104,ax=200,lx=201,cx=202,hx=203,Bp=204,kp=205,ux=206,fx=207,dx=208,px=209,mx=210,gx=211,xx=212,_x=213,yx=214,Qh=0,tu=1,eu=2,ca=3,nu=4,iu=5,su=6,ru=7,nc=0,vx=1,Mx=2,Ns=0,ic=1,sc=2,rc=3,xo=4,oc=5,ac=6,lc=7;var zp=300,Qs=301,kr=302,cc=303,hc=304,Ar=1e3,Rs=1001,ou=1002,gn=1003,Du=1004;var Hp=1005;var xi=1006,bx=1007;var _o=1008;var Pi=1009,Gp=1010,Vp=1011,Ea=1012,Nu=1013,ls=1014,vi=1015,kn=1016,Uu=1017,Fu=1018,yo=1020,Wp=35902,Xp=35899,$p=1021,qp=1022,cs=1023,Is=1026,Us=1027,Ou=1028,Bu=1029,zr=1030,ku=1031;var zu=1033,uc=33776,fc=33777,dc=33778,pc=33779,Hu=35840,Gu=35841,Vu=35842,Wu=35843,Xu=36196,$u=37492,qu=37496,Yu=37488,Zu=37489,mc=37490,Ju=37491,Ku=37808,ju=37809,Qu=37810,tf=37811,ef=37812,nf=37813,sf=37814,rf=37815,of=37816,af=37817,lf=37818,cf=37819,hf=37820,uf=37821,ff=36492,df=36494,pf=36495,mf=36283,gf=36284,gc=36285,xf=36286;var wl=2300,au=2301,Kh=2302,bp=2303,Sp=2400,wp=2401,Ep=2402;var Sx=3200;var Ta=0,wx=1,tr="",Cn="srgb",El="srgb-linear",Tl="linear",We="srgb";var jh=7680;var Ex=519,Tx=512,Ax=513,Rx=514,Yp=515,Cx=516,Ix=517,Zp=518,Jp=519,Kp=35044;var jp="300 es",qi=2e3,ha=2001;function N1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var U1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(U1.Float16Array=Float16Array);function F1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Al(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Px(){let n=Al("canvas");return n.style.display="block",n}var cg={},ua=null;function Rl(...n){let t="THREE."+n.shift();ua?ua("log",t,...n):console.log(t,...n)}function Lx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function he(...n){n=Lx(n);let t="THREE."+n.shift();if(ua)ua("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Lx(n);let t="THREE."+n.shift();if(ua)ua("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yi(...n){let t=n.join(" ");t in cg||(cg[t]=!0,he(...n))}function Dx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Nx={[Qh]:Qh,[eu]:su,[nu]:nu,[ca]:iu,[tu]:tu,[su]:eu,[ru]:ru,[iu]:ca},Ps=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hg=1234567,vl=Math.PI/180,ro=180/Math.PI;function er(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Qp(n,t){return(n%t+t)%t}function O1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function B1(n,t,e){return n!==t?(e-n)/(t-n):0}function Ml(n,t,e){return(1-e)*n+e*t}function k1(n,t,e,i){return Ml(n,t,1-Math.exp(-e*i))}function z1(n,t=1){return t-Math.abs(Qp(n,t*2)-t)}function H1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function G1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function V1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function W1(n,t){return n+Math.random()*(t-n)}function X1(n){return n*(.5-Math.random())}function $1(n){n!==void 0&&(hg=n);let t=hg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function q1(n){return n*vl}function Y1(n){return n*ro}function Z1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function J1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function xc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function K1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*u,a*h,a*c);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _f(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function tm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=_f(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function em(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=_f(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Aa={DEG2RAD:vl,RAD2DEG:ro,generateUUID:er,clamp:Se,euclideanModulo:Qp,mapLinear:O1,inverseLerp:B1,lerp:Ml,damp:k1,pingpong:z1,smoothstep:H1,smootherstep:G1,randInt:V1,randFloat:W1,randFloatSpread:X1,seededRandom:$1,degToRad:q1,radToDeg:Y1,isPowerOfTwo:Z1,ceilPowerOfTwo:J1,floorPowerOfTwo:xc,setQuaternionFromProperEuler:K1,normalize:em,denormalize:tm},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],p=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==u||h!==p){let m=l*d+c*u+h*p+f*_;m<0&&(d=-d,u=-u,p=-p,_=-_,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),S=Math.sin(M);x=Math.sin(x*M)/S,a=Math.sin(a*M)/S,l=l*x+d*a,c=c*x+u*a,h=h*x+p*a,f=f*x+_*a}else{l=l*x+d*a,c=c*x+u*a,h=h*x+p*a,f=f*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],p=r[o+3];return t[e]=a*p+h*f+l*u-c*d,t[e+1]=l*p+h*d+c*f-a*u,t[e+2]=c*p+h*u+a*d-l*f,t[e+3]=h*p-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"YXZ":this._x=d*h*f+c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"ZXY":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f-d*u*p;break;case"ZYX":this._x=d*h*f-c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f+d*u*p;break;case"YZX":this._x=d*h*f+c*u*p,this._y=c*u*f+d*h*p,this._z=c*h*p-d*u*f,this._w=c*h*f-d*u*p;break;case"XZY":this._x=d*h*f-c*u*p,this._y=c*u*f-d*h*p,this._z=c*h*p+d*u*f,this._w=c*h*f+d*u*p;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ug.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ug.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zd.copy(this).projectOnVector(t),this.sub(Zd)}reflect(t){return this.sub(Zd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zd=new W,ug=new Ai,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],p=i[8],_=s[0],m=s[3],x=s[6],M=s[1],S=s[4],y=s[7],E=s[2],b=s[5],g=s[8];return r[0]=o*_+a*M+l*E,r[3]=o*m+a*S+l*b,r[6]=o*x+a*y+l*g,r[1]=c*_+h*M+f*E,r[4]=c*m+h*S+f*b,r[7]=c*x+h*y+f*g,r[2]=d*_+u*M+p*E,r[5]=d*m+u*S+p*b,r[8]=d*x+u*y+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,p=e*f+i*d+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jd.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jd.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Jd=new _e,fg=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dg=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function j1(){let n={enabled:!0,workingColorSpace:El,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tr?Tl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[El]:{primaries:t,whitePoint:i,transfer:Tl,toXYZ:fg,fromXYZ:dg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:fg,fromXYZ:dg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var Le=j1();function Ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function la(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wo,lu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wo===void 0&&(Wo=Al("canvas")),Wo.width=t.width,Wo.height=t.height;let s=Wo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Al("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ys(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ys(e[i]/255)*255):e[i]=Ys(e[i]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Q1=0,fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=er(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Kd(s[o].image)):r.push(Kd(s[o]))}else r=Kd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Kd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?lu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var tM=0,jd=new W,_i=class n extends Ps{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Rs,s=Rs,r=xi,o=_o,a=cs,l=Pi,c=n.DEFAULT_ANISOTROPY,h=tr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=er(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jd).x}get height(){return this.source.getSize(jd).y}get depth(){return this.source.getSize(jd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ar:t.x=t.x-Math.floor(t.x);break;case Rs:t.x=t.x<0?0:1;break;case ou:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ar:t.y=t.y-Math.floor(t.y);break;case Rs:t.y=t.y<0?0:1;break;case ou:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=zp;_i.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],p=l[9],_=l[2],m=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(u+1)/2,E=(x+1)/2,b=(h+d)/4,g=(f+_)/4,v=(p+m)/4;return S>y&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=g/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=v/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=v/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(f-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cu=class extends Ps{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends cu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Cl=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var hu=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,p,_,m)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,p,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=u,x[7]=p,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Xo.setFromMatrixColumn(t,0).length(),r=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+p*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=p+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d+_*a,e[4]=p*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-p,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,p=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=p+u*a,e[1]=u+p*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,p=a*h,_=a*f;e[0]=l*h,e[4]=p*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=p*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+p,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,p=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-p,e[2]=p*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(eM,t,nM)}lookAt(t,e,i){let s=this.elements;return Ni.subVectors(t,e),Ni.lengthSq()===0&&(Ni.z=1),Ni.normalize(),Sr.crossVectors(i,Ni),Sr.lengthSq()===0&&(Math.abs(i.z)===1?Ni.x+=1e-4:Ni.z+=1e-4,Ni.normalize(),Sr.crossVectors(i,Ni)),Sr.normalize(),gh.crossVectors(Ni,Sr),s[0]=Sr.x,s[4]=gh.x,s[8]=Ni.x,s[1]=Sr.y,s[5]=gh.y,s[9]=Ni.y,s[2]=Sr.z,s[6]=gh.z,s[10]=Ni.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],p=i[2],_=i[6],m=i[10],x=i[14],M=i[3],S=i[7],y=i[11],E=i[15],b=s[0],g=s[4],v=s[8],L=s[12],R=s[1],N=s[5],z=s[9],k=s[13],V=s[2],J=s[6],nt=s[10],A=s[14],C=s[3],B=s[7],H=s[11],F=s[15];return r[0]=o*b+a*R+l*V+c*C,r[4]=o*g+a*N+l*J+c*B,r[8]=o*v+a*z+l*nt+c*H,r[12]=o*L+a*k+l*A+c*F,r[1]=h*b+f*R+d*V+u*C,r[5]=h*g+f*N+d*J+u*B,r[9]=h*v+f*z+d*nt+u*H,r[13]=h*L+f*k+d*A+u*F,r[2]=p*b+_*R+m*V+x*C,r[6]=p*g+_*N+m*J+x*B,r[10]=p*v+_*z+m*nt+x*H,r[14]=p*L+_*k+m*A+x*F,r[3]=M*b+S*R+y*V+E*C,r[7]=M*g+S*N+y*J+E*B,r[11]=M*v+S*z+y*nt+E*H,r[15]=M*L+S*k+y*A+E*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],p=t[3],_=t[7],m=t[11],x=t[15],M=l*u-c*d,S=a*u-c*f,y=a*d-l*f,E=o*u-c*h,b=o*d-l*h,g=o*f-a*h;return e*(_*M-m*S+x*y)-i*(p*M-m*E+x*b)+s*(p*S-_*E+x*g)-r*(p*y-_*b+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],p=t[12],_=t[13],m=t[14],x=t[15],M=e*a-i*o,S=e*l-s*o,y=e*c-r*o,E=i*l-s*a,b=i*c-r*a,g=s*c-r*l,v=h*_-f*p,L=h*m-d*p,R=h*x-u*p,N=f*m-d*_,z=f*x-u*_,k=d*x-u*m,V=M*k-S*z+y*N+E*R-b*L+g*v;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(a*k-l*z+c*N)*J,t[1]=(s*z-i*k-r*N)*J,t[2]=(_*g-m*b+x*E)*J,t[3]=(d*b-f*g-u*E)*J,t[4]=(l*R-o*k-c*L)*J,t[5]=(e*k-s*R+r*L)*J,t[6]=(m*y-p*g-x*S)*J,t[7]=(h*g-d*y+u*S)*J,t[8]=(o*z-a*R+c*v)*J,t[9]=(i*R-e*z-r*v)*J,t[10]=(p*b-_*y+x*M)*J,t[11]=(f*y-h*b-u*M)*J,t[12]=(a*L-o*N-l*v)*J,t[13]=(e*N-i*L+s*v)*J,t[14]=(_*S-p*E-m*M)*J,t[15]=(h*E-f*S+d*M)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,p=r*f,_=o*h,m=o*f,x=a*f,M=l*c,S=l*h,y=l*f,E=i.x,b=i.y,g=i.z;return s[0]=(1-(_+x))*E,s[1]=(u+y)*E,s[2]=(p-S)*E,s[3]=0,s[4]=(u-y)*b,s[5]=(1-(d+x))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+S)*g,s[9]=(m-M)*g,s[10]=(1-(d+_))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Xo.set(s[0],s[1],s[2]).length(),a=Xo.set(s[4],s[5],s[6]).length(),l=Xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ns.copy(this);let c=1/o,h=1/a,f=1/l;return ns.elements[0]*=c,ns.elements[1]*=c,ns.elements[2]*=c,ns.elements[4]*=h,ns.elements[5]*=h,ns.elements[6]*=h,ns.elements[8]*=f,ns.elements[9]*=f,ns.elements[10]*=f,e.setFromRotationMatrix(ns),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=qi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===qi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ha)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===qi)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===ha)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xo=new W,ns=new He,eM=new W(0,0,0),nM=new W(1,1,1),Sr=new W,gh=new W,Ni=new W,pg=new He,mg=new Ai,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mg.setFromEuler(this),this.setFromQuaternion(mg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Il=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},iM=0,gg=new W,$o=new Ai,Vs=new He,xh=new W,cl=new W,sM=new W,rM=new Ai,xg=new W(1,0,0),_g=new W(0,1,0),yg=new W(0,0,1),vg={type:"added"},oM={type:"removed"},qo={type:"childadded",child:null},Qd={type:"childremoved",child:null},tp=!0,ep=!0,Ye=class n extends Ps{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=er(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Fi,i=new Ai,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new _e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=tp,this.matrixWorldAutoUpdate=ep,this.matrixWorldNeedsUpdate=!1,this.layers=new Il,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $o.setFromAxisAngle(t,e),this.quaternion.multiply($o),this}rotateOnWorldAxis(t,e){return $o.setFromAxisAngle(t,e),this.quaternion.premultiply($o),this}rotateX(t){return this.rotateOnAxis(xg,t)}rotateY(t){return this.rotateOnAxis(_g,t)}rotateZ(t){return this.rotateOnAxis(yg,t)}translateOnAxis(t,e){return gg.copy(t).applyQuaternion(this.quaternion),this.position.add(gg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(xg,t)}translateY(t){return this.translateOnAxis(_g,t)}translateZ(t){return this.translateOnAxis(yg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xh.copy(t):xh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vs.lookAt(cl,xh,this.up):Vs.lookAt(xh,cl,this.up),this.quaternion.setFromRotationMatrix(Vs),s&&(Vs.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(Vs),this.quaternion.premultiply($o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(vg),qo.child=t,this.dispatchEvent(qo),qo.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(oM),Qd.child=t,this.dispatchEvent(Qd),Qd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(vg),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,t,sM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cl,rM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tp}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tp=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ep}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ep=t}};Ye.DEFAULT_UP=new W(0,1,0);var Oe=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},aM={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Oe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Oe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Oe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),x=this._getHandJoint(c,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,p=.005;c.inputState.pinching&&d>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(aM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Oe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ux={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},is={h:0,s:0,l:0},to={h:0,s:0,l:0};function np(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=Qp(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=np(o,r,t+1/3),this.g=np(o,r,t),this.b=np(o,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let i=Ux[t.toLowerCase()];return i!==void 0?this.setHex(i,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Le.workingToColorSpace(oi.copy(this),t),Math.round(Se(oi.r*255,0,255))*65536+Math.round(Se(oi.g*255,0,255))*256+Math.round(Se(oi.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(oi.copy(this),e);let i=oi.r,s=oi.g,r=oi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Cn){Le.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,s=oi.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(is),this.setHSL(is.h+t,is.s+e,is.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(is),t.getHSL(to),is.s===0&&(is.h=to.h),to.s===0&&(to.h=is.h);let i=Ml(is.h,to.h,e),s=Ml(is.s,to.s,e),r=Ml(is.l,to.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new Et;Et.NAMES=Ux;var oo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ao=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ss=new W,Ws=new W,ip=new W,Xs=new W,Yo=new W,Zo=new W,Mg=new W,sp=new W,rp=new W,op=new W,ap=new nn,lp=new nn,cp=new nn,pa=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ss.subVectors(t,e),s.cross(ss);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ss.subVectors(s,e),Ws.subVectors(i,e),ip.subVectors(t,e);let o=ss.dot(ss),a=ss.dot(Ws),l=ss.dot(ip),c=Ws.dot(Ws),h=Ws.dot(ip),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Xs)===null?!1:Xs.x>=0&&Xs.y>=0&&Xs.x+Xs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Xs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Xs.x),l.addScaledVector(o,Xs.y),l.addScaledVector(a,Xs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return ap.setScalar(0),lp.setScalar(0),cp.setScalar(0),ap.fromBufferAttribute(t,e),lp.fromBufferAttribute(t,i),cp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(ap,r.x),o.addScaledVector(lp,r.y),o.addScaledVector(cp,r.z),o}static isFrontFacing(t,e,i,s){return ss.subVectors(i,e),Ws.subVectors(t,e),ss.cross(Ws).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ss.subVectors(this.c,this.b),Ws.subVectors(this.a,this.b),ss.cross(Ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yo.subVectors(s,i),Zo.subVectors(r,i),sp.subVectors(t,i);let l=Yo.dot(sp),c=Zo.dot(sp);if(l<=0&&c<=0)return e.copy(i);rp.subVectors(t,s);let h=Yo.dot(rp),f=Zo.dot(rp);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Yo,o);op.subVectors(t,r);let u=Yo.dot(op),p=Zo.dot(op);if(p>=0&&u<=p)return e.copy(r);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Zo,a);let m=h*p-u*f;if(m<=0&&f-h>=0&&u-p>=0)return Mg.subVectors(r,s),a=(f-h)/(f-h+(u-p)),e.copy(s).addScaledVector(Mg,a);let x=1/(m+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector(Yo,o).addScaledVector(Zo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ls=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(rs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(rs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=rs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,rs):rs.fromBufferAttribute(r,o),rs.applyMatrix4(t.matrixWorld),this.expandByPoint(rs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_h.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_h.copy(i.boundingBox)),_h.applyMatrix4(t.matrixWorld),this.union(_h)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,rs),rs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hl),yh.subVectors(this.max,hl),Jo.subVectors(t.a,hl),Ko.subVectors(t.b,hl),jo.subVectors(t.c,hl),!hp(lM,Jo,Ko,jo,yh)))return!1;wr.subVectors(Ko,Jo),Er.subVectors(jo,Ko),eo.subVectors(Jo,jo);let e=[0,-wr.z,wr.y,0,-Er.z,Er.y,0,-eo.z,eo.y,wr.z,0,-wr.x,Er.z,0,-Er.x,eo.z,0,-eo.x,-wr.y,wr.x,0,-Er.y,Er.x,0,-eo.y,eo.x,0];return hp(e,Jo,Ko,jo,yh)?(vh.crossVectors(wr,Er),e=[vh.x,vh.y,vh.z],hp(e,Jo,Ko,jo,yh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$s=[new W,new W,new W,new W,new W,new W,new W,new W],rs=new W,_h=new Ls,Jo=new W,Ko=new W,jo=new W,wr=new W,Er=new W,eo=new W,hl=new W,yh=new W,vh=new W,no=new W,lM=[1,0,0,0,1,0,0,0,1];function hp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){no.fromArray(n,r);let a=s.x*Math.abs(no.x)+s.y*Math.abs(no.y)+s.z*Math.abs(no.z),l=t.dot(no),c=e.dot(no),h=i.dot(no);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rn=new W,Mh=new bt,cM=0,Qe=class extends Ps{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Kp,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?_f(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Mh.fromBufferAttribute(this,e),Mh.applyMatrix3(t),this.setXY(e,Mh.x,Mh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):em(t,this.array)}};var ma=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ga=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},hM=new Ls,ul=new W,up=new W,Ds=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):hM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ul.subVectors(t,this.center);let e=ul.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ul,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(up.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ul.copy(t.center).add(up)),this.expandByPoint(ul.copy(t.center).sub(up))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},uM=0,$i=new He,fp=new Ye,Qo=new W,Ui=new Ls,fl=new Ls,Ts=new W,bh=new W,Sh=new W,Me=class n extends Ps{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=er(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(N1(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,i){return $i.makeTranslation(t,e,i),this.applyMatrix4($i),this}scale(t,e,i){return $i.makeScale(t,e,i),this.applyMatrix4($i),this}lookAt(t){return fp.lookAt(t),fp.updateMatrix(),this.applyMatrix4(fp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ui.setFromBufferAttribute(r),this.morphTargetsRelative?(bh.addVectors(this.boundingBox.min,Ui.min),Sh.addVectors(this.boundingBox.max,Ui.max),this.boundingBox.expandByPoint(bh),this.boundingBox.expandByPoint(Sh)):(this.boundingBox.expandByPoint(Ui.min),this.boundingBox.expandByPoint(Ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ds);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Ui.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];fl.setFromBufferAttribute(a),this.morphTargetsRelative?(bh.addVectors(Ui.min,fl.min),Sh.addVectors(Ui.max,fl.max),Ui.expandByPoint(bh),Ui.expandByPoint(Sh)):(Ui.expandByPoint(fl.min),Ui.expandByPoint(fl.max))}Ui.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Ts.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ts));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ts.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(t,c),Ts.add(Qo)),s=Math.max(s,i.distanceToSquared(Ts))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new W,l[L]=new W;let h=new W,f=new W,d=new W,u=new bt,p=new bt,_=new bt,m=new W,x=new W;function M(L,R,N){c[L]=c[R]=c[N]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,N),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),f.sub(h),d.sub(h),p.sub(u),_.sub(u);let z=1/(p.x*_.y-_.x*p.y);isFinite(z)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(z),x.copy(d).multiplyScalar(p.x).addScaledVector(f,-_.x).multiplyScalar(z),a[L].add(m),a[R].add(m),a[N].add(m),l[L].add(x),l[R].add(x),l[N].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,R=S.length;L<R;++L){let N=S[L],z=N.start,k=N.count;for(let V=z,J=Math.min(t.count,z+k);V<J;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new W,E=new W,b=new W,g=new W;function v(L){b.fromBufferAttribute(s,L),g.copy(b);let R=a[L];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(g.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(g,y).normalize()),E.crossVectors(g,R);let z=E.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,z)}for(let L=0,R=i.count;L<R;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let d=0,u=t.count;d<u;d+=3){let p=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ts.fromBufferAttribute(t,e),Ts.normalize(),t.setXYZ(e,Ts.x,Ts.y,Ts.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let x=0;x<h;x++)d[p++]=c[u++]}return new Qe(d,h,f)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kp,this.updateRanges=[],this.version=0,this.uuid=er()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function bg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=er()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gi=new W,xa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?_f(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Rl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Rl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):tm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):em(t,this.data.array)}},dp=new W,fM=new W,dM=new _e,os=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=dp.subVectors(i,e).cross(fM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(dp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||dM.getNormalMatrix(t),s=this.coplanarPoint(dp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},pM=0,Oi=class extends Ps{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=er(),this.name="",this.type="Material",this.blending=Br,this.side=Or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bp,this.blendDst=kp,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ex,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jh,this.stencilZFail=jh,this.stencilZPass=jh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new os().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ta,dl=new W,ea=new W,na=new W,ia=new bt,pl=new bt,Fx=new He,wh=new W,ml=new W,Eh=new W,Sg=new bt,pp=new bt,wg=new bt,Ri=class extends Ye{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Pl(e,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new xa(i,3,0,!1)),ta.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=ta,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Fx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-na.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Th(wh.set(-.5,-.5,0),na,o,ea,s,r),Th(ml.set(.5,-.5,0),na,o,ea,s,r),Th(Eh.set(.5,.5,0),na,o,ea,s,r),Sg.set(0,0),pp.set(1,0),wg.set(1,1);let a=t.ray.intersectTriangle(wh,ml,Eh,!1,dl);if(a===null&&(Th(ml.set(-.5,.5,0),na,o,ea,s,r),pp.set(0,1),a=t.ray.intersectTriangle(wh,Eh,ml,!1,dl),a===null))return;let l=t.ray.origin.distanceTo(dl);l<t.near||l>t.far||e.push({distance:l,point:dl.clone(),uv:pa.getInterpolation(dl,wh,ml,Eh,Sg,pp,wg,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Th(n,t,e,i,s,r){ia.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(pl.x=r*ia.x-s*ia.y,pl.y=s*ia.x+r*ia.y):pl.copy(ia),n.copy(t),n.x+=pl.x,n.y+=pl.y,n.applyMatrix4(Fx)}var qs=new W,mp=new W,Ah=new W,Rh=new W,_a=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=qs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qs.copy(this.origin).addScaledVector(this.direction,e),qs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){mp.copy(t).add(e).multiplyScalar(.5),Ah.copy(e).sub(t).normalize(),Rh.copy(this.origin).sub(mp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ah),a=Rh.dot(this.direction),l=-Rh.dot(Ah),c=Rh.lengthSq(),h=Math.abs(1-o*o),f,d,u,p;if(h>0)if(f=o*l-a,d=o*a-l,p=r*h,f>=0)if(d>=-p)if(d<=p){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(mp).addScaledVector(Ah,d),u}intersectSphere(t,e){if(t.radius<0)return null;qs.subVectors(t.center,this.origin);let i=qs.dot(this.direction),s=qs.dot(qs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,qs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,p=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,S=i.z-o.z,y=Math.abs(l),E=Math.abs(c),b=Math.abs(h),g,v,L,R,N,z,k,V,J,nt,A,C;if(y>=E&&y>=b?(L=l,z=f,J=p,C=x,l>=0?(g=c,v=h,R=d,N=u,k=_,V=m,nt=M,A=S):(g=h,v=c,R=u,N=d,k=m,V=_,nt=S,A=M)):E>=b?(L=c,z=d,J=_,C=M,c>=0?(g=h,v=l,R=u,N=f,k=m,V=p,nt=S,A=x):(g=l,v=h,R=f,N=u,k=p,V=m,nt=x,A=S)):(L=h,z=u,J=m,C=S,h>=0?(g=l,v=c,R=f,N=d,k=p,V=_,nt=x,A=M):(g=c,v=l,R=d,N=f,k=_,V=p,nt=M,A=x)),L===0)return null;let B=g/L,H=v/L,F=1/L,q=R-B*z,Y=N-H*z,Z=k-B*J,it=V-H*J,ht=nt-B*C,wt=A-H*C,ut=ht*it-wt*Z,St=q*wt-Y*ht,Gt=Z*Y-it*q;if(s){if(ut<0||St<0||Gt<0)return null}else if((ut<0||St<0||Gt<0)&&(ut>0||St>0||Gt>0))return null;let kt=ut+St+Gt;if(kt===0)return null;let jt=F*(ut*z+St*J+Gt*C);return(kt>0?jt<0:jt>0)?null:this.at(jt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eg=new He,io=new _a,Ch=new Ds,Tg=new W,Ih=new W,Ph=new W,Lh=new W,Ag=new W,Rg=new W,Cg=new W,Dh=new bt,Nh=new bt,Uh=new bt,gp=new nn,Fh=new nn,Ig=new W,Oh=new W,ie=class extends Ye{constructor(t=new Me,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Fh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(gp.fromBufferAttribute(o[c],e),a?Fh.addScaledVector(gp,f):Fh.addScaledVector(gp.sub(i),f))}i.add(Fh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ch.copy(i.boundingSphere),Ch.applyMatrix4(r),io.copy(t.ray).recast(t.near),!(Ch.containsPoint(io.origin)===!1&&(io.intersectSphere(Ch,Tg)===null||io.origin.distanceToSquared(Tg)>(t.far-t.near)**2))&&(Eg.copy(r).invert(),io.copy(t.ray).applyMatrix4(Eg),!(i.boundingBox!==null&&io.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,io)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=o[m.materialIndex],M=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=M,E=S;y<E;y+=3){let b=a.getX(y),g=a.getX(y+1),v=a.getX(y+2);s=Bh(this,x,t,i,c,h,f,b,g,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,x=_;m<x;m+=3){let M=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);s=Bh(this,o,t,i,c,h,f,M,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=d.length;p<_;p++){let m=d[p],x=o[m.materialIndex],M=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=M,E=S;y<E;y+=3){let b=y,g=y+1,v=y+2;s=Bh(this,x,t,i,c,h,f,b,g,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,x=_;m<x;m+=3){let M=m,S=m+1,y=m+2;s=Bh(this,o,t,i,c,h,f,M,S,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function mM(n,t,e,i,s,r,o,a){let l;if(t.side===On?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Or,a),l===null)return null;Oh.copy(a),Oh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Oh);return c<e.near||c>e.far?null:{distance:c,point:Oh.clone(),object:n}}function Bh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Ih),n.getVertexAttribute("position",l,Ph),n.getVertexAttribute("position",c,Lh);let h=mM(n,t,e,i,Ih,Ph,Lh,Ig);if(h){let f=new W;pa.getBarycoord(Ig,Ih,Ph,Lh,f),s&&(n.getVertexAttribute("uv",a,Dh),n.getVertexAttribute("uv",l,Nh),n.getVertexAttribute("uv",c,Uh),h.uv=new bt().addScaledVector(Dh,f.x).addScaledVector(Nh,f.y).addScaledVector(Uh,f.z)),r&&(n.getVertexAttribute("uv1",a,Dh),n.getVertexAttribute("uv1",l,Nh),n.getVertexAttribute("uv1",c,Uh),h.uv1=new bt().addScaledVector(Dh,f.x).addScaledVector(Nh,f.y).addScaledVector(Uh,f.z)),o&&(n.getVertexAttribute("normal",a,Ag),n.getVertexAttribute("normal",l,Rg),n.getVertexAttribute("normal",c,Cg),h.normal=new W().addScaledVector(Ag,f.x).addScaledVector(Rg,f.y).addScaledVector(Cg,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};pa.getNormal(Ih,Ph,Lh,d.normal),h.face=d,h.barycoord=f}return h}var Ll=class extends _i{constructor(t=null,e=1,i=1,s,r,o,a,l,c=gn,h=gn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rr=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sa=new He,Pg=new He,kh=[],Lg=new Ls,gM=new He,gl=new ie,xl=new Ds,li=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,gM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ls),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),Lg.copy(t.boundingBox).applyMatrix4(sa),this.boundingBox.union(Lg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ds),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),xl.copy(t.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(xl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(gl.geometry=this.geometry,gl.material=this.material,gl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xl.copy(this.boundingSphere),xl.applyMatrix4(i),t.ray.intersectsSphere(xl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),Pg.multiplyMatrices(i,sa),gl.matrixWorld=Pg,gl.raycast(t,kh);for(let o=0,a=kh.length;o<a;o++){let l=kh[o];l.instanceId=r,l.object=this,e.push(l)}kh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Rr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ll(new Float32Array(s*this.count),s,this.count,Ou,vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},so=new Ds,xM=new bt(.5,.5),zh=new W,Cr=class{constructor(t=new os,e=new os,i=new os,s=new os,r=new os,o=new os){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],p=r[8],_=r[9],m=r[10],x=r[11],M=r[12],S=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-p,E-M).normalize(),s[1].setComponents(c+o,u+h,x+p,E+M).normalize(),s[2].setComponents(c+a,u+f,x+_,E+S).normalize(),s[3].setComponents(c-a,u-f,x-_,E-S).normalize(),i)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,u-d,x-m,E-y).normalize();else if(s[4].setComponents(c-l,u-d,x-m,E-y).normalize(),e===qi)s[5].setComponents(c+l,u+d,x+m,E+y).normalize();else if(e===ha)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),so.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),so.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(so)}intersectsSprite(t){so.center.set(0,0,0);let e=xM.distanceTo(t.center);return so.radius=.7071067811865476+e,so.applyMatrix4(t.matrixWorld),this.intersectsSphere(so)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(zh.x=s.normal.x>0?t.max.x:t.min.x,zh.y=s.normal.y>0?t.max.y:t.min.y,zh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Dg=new He,uu=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Dg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Cr),i[s].setFromProjectionMatrix(Dg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ir=class extends Oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fu=new W,du=new W,Ng=new He,_l=new _a,Hh=new Ds,xp=new W,Ug=new W,pu=class extends Ye{constructor(t=new Me,e=new Ir){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)fu.fromBufferAttribute(e,s-1),du.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=fu.distanceTo(du);t.setAttribute("lineDistance",new Jt(i,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hh.copy(i.boundingSphere),Hh.applyMatrix4(s),Hh.radius+=r,t.ray.intersectsSphere(Hh)===!1)return;Ng.copy(s).invert(),_l.copy(t.ray).applyMatrix4(Ng);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,m=p-1;_<m;_+=c){let x=h.getX(_),M=h.getX(_+1),S=Gh(this,t,_l,l,x,M,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(u),x=Gh(this,t,_l,l,_,m,p-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let _=u,m=p-1;_<m;_+=c){let x=Gh(this,t,_l,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Gh(this,t,_l,l,p-1,u,p-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Gh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(fu.fromBufferAttribute(a,s),du.fromBufferAttribute(a,r),e.distanceSqToSegment(fu,du,xp,Ug)>i)return;xp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xp);if(!(c<t.near||c>t.far))return{distance:c,point:Ug.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Fg=new W,Og=new W,lo=class extends pu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Fg.fromBufferAttribute(e,s),Og.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fg.distanceTo(Og);t.setAttribute("lineDistance",new Jt(i,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zs=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bg=new He,Tp=new _a,Vh=new Ds,Wh=new W,Pr=class extends Ye{constructor(t=new Me,e=new Zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vh.copy(i.boundingSphere),Vh.applyMatrix4(s),Vh.radius+=r,t.ray.intersectsSphere(Vh)===!1)return;Bg.copy(s).invert(),Tp.copy(t.ray).applyMatrix4(Bg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=d,_=u;p<_;p++){let m=c.getX(p);Wh.fromBufferAttribute(f,m),kg(Wh,m,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let p=d,_=u;p<_;p++)Wh.fromBufferAttribute(f,p),kg(Wh,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function kg(n,t,e,i,s,r,o){let a=Tp.distanceSqToPoint(n);if(a<e){let l=new W;Tp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Dl=class extends _i{constructor(t=[],e=Qs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends _i{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Js=class extends _i{constructor(t,e,i=ls,s,r,o,a=gn,l=gn,c,h=Is,f=1){if(h!==Is&&h!==Us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Nl=class extends Js{constructor(t,e=ls,i=Qs,s,r,o=gn,a=gn,l,c=Is){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ul=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function p(_,m,x,M,S,y,E,b,g,v,L){let R=y/g,N=E/v,z=y/2,k=E/2,V=b/2,J=g+1,nt=v+1,A=0,C=0,B=new W;for(let H=0;H<nt;H++){let F=H*N-k;for(let q=0;q<J;q++){let Y=q*R-z;B[_]=Y*M,B[m]=F*S,B[x]=V,c.push(B.x,B.y,B.z),B[_]=0,B[m]=0,B[x]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(q/g),f.push(1-H/v),A+=1}}for(let H=0;H<v;H++)for(let F=0;F<g;F++){let q=d+F+J*H,Y=d+F+J*(H+1),Z=d+(F+1)+J*(H+1),it=d+(F+1)+J*H;l.push(q,Y,it),l.push(Y,Z,it),C+=6}a.addGroup(u,C,L),u+=C,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],p=0,_=[],m=i/2,x=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function M(){let y=new W,E=new W,b=0,g=(e-t)/i;for(let v=0;v<=r;v++){let L=[],R=v/r,N=R*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,V=k*l+a,J=Math.sin(V),nt=Math.cos(V);E.x=N*J,E.y=-R*i+m,E.z=N*nt,f.push(E.x,E.y,E.z),y.set(J,g,nt).normalize(),d.push(y.x,y.y,y.z),u.push(k,1-R),L.push(p++)}_.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let R=_[L][v],N=_[L+1][v],z=_[L+1][v+1],k=_[L][v+1];(t>0||L!==0)&&(h.push(R,N,k),b+=3),(e>0||L!==r-1)&&(h.push(N,z,k),b+=3)}c.addGroup(x,b,0),x+=b}function S(y){let E=p,b=new bt,g=new W,v=0,L=y===!0?t:e,R=y===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,m*R,0),d.push(0,R,0),u.push(.5,.5),p++;let N=p;for(let z=0;z<=s;z++){let V=z/s*l+a,J=Math.cos(V),nt=Math.sin(V);g.x=L*nt,g.y=m*R,g.z=L*J,f.push(g.x,g.y,g.z),d.push(0,R,0),b.x=J*.5+.5,b.y=nt*.5*R+.5,u.push(b.x,b.y),p++}for(let z=0;z<s;z++){let k=E+z,V=N+z;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),v+=3}c.addGroup(x,v,y===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dr=class n extends ei{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new W,y=new W,E=new W;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],y),u(e[b+2],E),l(S,y,E,M)}function l(M,S,y,E){let b=E+1,g=[];for(let v=0;v<=b;v++){g[v]=[];let L=M.clone().lerp(y,v/b),R=S.clone().lerp(y,v/b),N=b-v;for(let z=0;z<=N;z++)z===0&&v===b?g[v][z]=L:g[v][z]=L.clone().lerp(R,z/N)}for(let v=0;v<b;v++)for(let L=0;L<2*(b-v)-1;L++){let R=Math.floor(L/2);L%2===0?(d(g[v][R+1]),d(g[v+1][R]),d(g[v][R])):(d(g[v][R+1]),d(g[v+1][R+1]),d(g[v+1][R]))}}function c(M){let S=new W;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let M=new W;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let y=m(M)/2/Math.PI+.5,E=x(M)/Math.PI+.5;o.push(y,1-E)}p(),f()}function f(){for(let M=0;M<o.length;M+=6){let S=o[M+0],y=o[M+2],E=o[M+4],b=Math.max(S,y,E),g=Math.min(S,y,E);b>.9&&g<.1&&(S<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),E<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,S){let y=M*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function p(){let M=new W,S=new W,y=new W,E=new W,b=new bt,g=new bt,v=new bt;for(let L=0,R=0;L<r.length;L+=9,R+=6){M.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),b.set(o[R+0],o[R+1]),g.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),E.copy(M).add(S).add(y).divideScalar(3);let N=m(E);_(b,R+0,M,N),_(g,R+2,S,N),_(v,R+4,y,N)}}function _(M,S,y,E){E<0&&M.x===1&&(o[S]=M.x-1),y.x===0&&y.z===0&&(o[S]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},$n=class n extends Fl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Bi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new He;for(let u=0;u<=t;u++){let p=u/t;s[u]=this.getTangentAt(p,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],u*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends Bi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mu=class extends ya{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var zg=new W,Hg=new W,_p=new nm,yp=new nm,vp=new nm,va=class extends Bi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Hg.subVectors(s[0],s[1]).add(s[0]),c=Hg);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(zg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zg),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),_p.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,p,_,m),yp.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,p,_,m),vp.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(_p.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),yp.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),vp.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(_p.calc(l),yp.calc(l),vp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Gg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function _M(n,t){let e=1-n;return e*e*t}function yM(n,t){return 2*(1-n)*n*t}function vM(n,t){return n*n*t}function bl(n,t,e,i){return _M(n,t)+yM(n,e)+vM(n,i)}function MM(n,t){let e=1-n;return e*e*e*t}function bM(n,t){let e=1-n;return 3*e*e*n*t}function SM(n,t){return 3*(1-n)*n*n*t}function wM(n,t){return n*n*n*t}function Sl(n,t,e,i,s){return MM(n,t)+bM(n,e)+SM(n,i)+wM(n,s)}var Ol=class extends Bi{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sl(t,s.x,r.x,o.x,a.x),Sl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gu=class extends Bi{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Sl(t,s.x,r.x,o.x,a.x),Sl(t,s.y,r.y,o.y,a.y),Sl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bl=class extends Bi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xu=class extends Bi{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kl=class extends Bi{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(bl(t,s.x,r.x,o.x),bl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_u=class extends Bi{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(bl(t,s.x,r.x,o.x),bl(t,s.y,r.y,o.y),bl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zl=class extends Bi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Gg(a,l.x,c.x,h.x,f.x),Gg(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Ap=Object.freeze({__proto__:null,ArcCurve:mu,CatmullRomCurve3:va,CubicBezierCurve:Ol,CubicBezierCurve3:gu,EllipseCurve:ya,LineCurve:Bl,LineCurve3:xu,QuadraticBezierCurve:kl,QuadraticBezierCurve3:_u,SplineCurve:zl}),yu=class extends Bi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ap[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ap[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Hl=class extends yu{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Bl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new kl(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ol(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new zl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ya(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ci=class extends Hl{constructor(t){super(t),this.uuid=er(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Hl().fromJSON(s))}return this}};function EM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ox(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=IM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){let u=n[d],p=n[d+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>f&&(f=p)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Gl(r,o,e,a,l,c,0),o}function Ox(n,t,e,i,s){let r;if(s===HM(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Vg(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Vg(o/i|0,n[o],n[o+1],r);return r&&Ma(r,r.next)&&(Wl(r),r=r.next),r}function co(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ma(e,e.next)||mn(e.prev,e,e.next)===0)){if(Wl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Gl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&UM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?AM(n,i,s,r):TM(n)){t.push(l.i,n.i,c.i),Wl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=RM(co(n),t),Gl(n,t,e,i,s,r,2)):o===2&&CM(n,t,e,i,s,r):Gl(co(n),t,e,i,s,r,1);break}}}function TM(n){let t=n.prev,e=n,i=n.next;if(mn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=f&&p.y<=u&&yl(s,a,r,l,o,c,p.x,p.y)&&mn(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function AM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),p=Math.min(h,f,d),_=Math.max(a,l,c),m=Math.max(h,f,d),x=Rp(u,p,t,e,i),M=Rp(_,m,t,e,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=x&&y&&y.z<=M;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&yl(a,h,l,f,c,d,S.x,S.y)&&mn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&yl(a,h,l,f,c,d,y.x,y.y)&&mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=_&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&yl(a,h,l,f,c,d,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=_&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&yl(a,h,l,f,c,d,y.x,y.y)&&mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function RM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ma(i,s)&&kx(i,e,e.next,s)&&Vl(i,s)&&Vl(s,i)&&(t.push(i.i,e.i,s.i),Wl(e),Wl(e.next),e=n=s),e=e.next}while(e!==n);return co(e)}function CM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&BM(o,a)){let l=zx(o,a);o=co(o,o.next),l=co(l,l.next),Gl(o,t,e,i,s,r,0),Gl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function IM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ox(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(OM(c))}s.sort(PM);for(let r=0;r<s.length;r++)e=LM(s[r],e);return e}function PM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function LM(n,t){let e=DM(n,t);if(!e)return t;let i=zx(e,n);return co(i,i.next),co(e,e.next)}function DM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ma(n,e))return e;do{if(Ma(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Bx(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Vl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&NM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function NM(n,t){return mn(n.prev,n,t.prev)<0&&mn(t.next,n,n.next)<0}function UM(n,t,e,i){let s=n;do s.z===0&&(s.z=Rp(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,FM(s)}function FM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Rp(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function OM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Bx(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function yl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Bx(n,t,e,i,s,r,o,a)}function BM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!kM(n,t)&&(Vl(n,t)&&Vl(t,n)&&zM(n,t)&&(mn(n.prev,n,t.prev)||mn(n,t.prev,t))||Ma(n,t)&&mn(n.prev,n,n.next)>0&&mn(t.prev,t,t.next)>0)}function mn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ma(n,t){return n.x===t.x&&n.y===t.y}function kx(n,t,e,i){let s=$h(mn(n,t,e)),r=$h(mn(n,t,i)),o=$h(mn(e,i,n)),a=$h(mn(e,i,t));return!!(s!==r&&o!==a||s===0&&Xh(n,e,t)||r===0&&Xh(n,i,t)||o===0&&Xh(e,n,i)||a===0&&Xh(e,t,i))}function Xh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function $h(n){return n>0?1:n<0?-1:0}function kM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&kx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Vl(n,t){return mn(n.prev,n,n.next)<0?mn(n,t,n.next)>=0&&mn(n,n.prev,t)>=0:mn(n,t,n.prev)<0||mn(n,n.next,t)<0}function zM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function zx(n,t){let e=Cp(n.i,n.x,n.y),i=Cp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Vg(n,t,e,i){let s=Cp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Wl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Cp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function HM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ip=class{static triangulate(t,e,i=2){return EM(t,e,i)}},Cs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wg(t),Xg(i,t);let o=t.length;e.forEach(Wg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xg(i,e[l]);let a=Ip.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ks=class n extends Me{constructor(t=new Ci([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:GM,S,y=!1,E,b,g,v;if(x){S=x.getSpacedPoints(h),y=!0,d=!1;let gt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,gt),b=new W,g=new W,v=new W}d||(m=0,u=0,p=0,_=0);let L=a.extractPoints(c),R=L.shape,N=L.holes;!Cs.isClockWise(R)&&(R=R.reverse());for(let gt=0,Pt=N.length;gt<Pt;gt++){let Lt=N[gt];Cs.isClockWise(Lt)&&(N[gt]=Lt.reverse())}function k(gt){let Lt=10000000000000001e-36,Vt=gt[0];for(let Ot=1;Ot<=gt.length;Ot++){let ce=Ot%gt.length,$t=gt[ce],Qt=$t.x-Vt.x,ye=$t.y-Vt.y,Ce=Qt*Qt+ye*ye,P=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Vt.x),Math.abs(Vt.y)),vt=Lt*P*P;if(Ce<=vt){gt.splice(ce,1),Ot--;continue}Vt=$t}}k(R),N.forEach(k);let V=N.length,J=R;for(let gt=0;gt<V;gt++){let Pt=N[gt];R=R.concat(Pt)}function nt(gt,Pt,Lt){return Pt||de("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Pt,Lt)}let A=R.length;function C(gt,Pt,Lt){let Vt,Ot,ce,$t=gt.x-Pt.x,Qt=gt.y-Pt.y,ye=Lt.x-gt.x,Ce=Lt.y-gt.y,P=$t*$t+Qt*Qt,vt=$t*Ce-Qt*ye;if(Math.abs(vt)>Number.EPSILON){let ot=Math.sqrt(P),At=Math.sqrt(ye*ye+Ce*Ce),at=Pt.x-Qt/ot,Bt=Pt.y+$t/ot,xt=Lt.x-Ce/At,Ft=Lt.y+ye/At,U=((xt-at)*Ce-(Ft-Bt)*ye)/($t*Ce-Qt*ye);Vt=at+$t*U-gt.x,Ot=Bt+Qt*U-gt.y;let T=Vt*Vt+Ot*Ot;if(T<=2)return new bt(Vt,Ot);ce=Math.sqrt(T/2)}else{let ot=!1;$t>Number.EPSILON?ye>Number.EPSILON&&(ot=!0):$t<-Number.EPSILON?ye<-Number.EPSILON&&(ot=!0):Math.sign(Qt)===Math.sign(Ce)&&(ot=!0),ot?(Vt=-Qt,Ot=$t,ce=Math.sqrt(P)):(Vt=$t,Ot=Qt,ce=Math.sqrt(P/2))}return new bt(Vt/ce,Ot/ce)}let B=[];for(let gt=0,Pt=J.length,Lt=Pt-1,Vt=gt+1;gt<Pt;gt++,Lt++,Vt++)Lt===Pt&&(Lt=0),Vt===Pt&&(Vt=0),B[gt]=C(J[gt],J[Lt],J[Vt]);let H=[],F,q=B.concat();for(let gt=0,Pt=V;gt<Pt;gt++){let Lt=N[gt];F=[];for(let Vt=0,Ot=Lt.length,ce=Ot-1,$t=Vt+1;Vt<Ot;Vt++,ce++,$t++)ce===Ot&&(ce=0),$t===Ot&&($t=0),F[Vt]=C(Lt[Vt],Lt[ce],Lt[$t]);H.push(F),q=q.concat(F)}let Y;if(m===0)Y=Cs.triangulateShape(J,N);else{let gt=[],Pt=[];for(let Lt=0;Lt<m;Lt++){let Vt=Lt/m,Ot=u*Math.cos(Vt*Math.PI/2),ce=p*Math.sin(Vt*Math.PI/2)+_;for(let $t=0,Qt=J.length;$t<Qt;$t++){let ye=nt(J[$t],B[$t],ce);St(ye.x,ye.y,-Ot),Vt===0&&gt.push(ye)}for(let $t=0,Qt=V;$t<Qt;$t++){let ye=N[$t];F=H[$t];let Ce=[];for(let P=0,vt=ye.length;P<vt;P++){let ot=nt(ye[P],F[P],ce);St(ot.x,ot.y,-Ot),Vt===0&&Ce.push(ot)}Vt===0&&Pt.push(Ce)}}Y=Cs.triangulateShape(gt,Pt)}let Z=Y.length,it=p+_;for(let gt=0;gt<A;gt++){let Pt=d?nt(R[gt],q[gt],it):R[gt];y?(g.copy(E.normals[0]).multiplyScalar(Pt.x),b.copy(E.binormals[0]).multiplyScalar(Pt.y),v.copy(S[0]).add(g).add(b),St(v.x,v.y,v.z)):St(Pt.x,Pt.y,0)}for(let gt=1;gt<=h;gt++)for(let Pt=0;Pt<A;Pt++){let Lt=d?nt(R[Pt],q[Pt],it):R[Pt];y?(g.copy(E.normals[gt]).multiplyScalar(Lt.x),b.copy(E.binormals[gt]).multiplyScalar(Lt.y),v.copy(S[gt]).add(g).add(b),St(v.x,v.y,v.z)):St(Lt.x,Lt.y,f/h*gt)}for(let gt=m-1;gt>=0;gt--){let Pt=gt/m,Lt=u*Math.cos(Pt*Math.PI/2),Vt=p*Math.sin(Pt*Math.PI/2)+_;for(let Ot=0,ce=J.length;Ot<ce;Ot++){let $t=nt(J[Ot],B[Ot],Vt);St($t.x,$t.y,f+Lt)}for(let Ot=0,ce=N.length;Ot<ce;Ot++){let $t=N[Ot];F=H[Ot];for(let Qt=0,ye=$t.length;Qt<ye;Qt++){let Ce=nt($t[Qt],F[Qt],Vt);y?St(Ce.x,Ce.y+S[h-1].y,S[h-1].x+Lt):St(Ce.x,Ce.y,f+Lt)}}}ht(),wt();function ht(){let gt=s.length/3;if(d){let Pt=0,Lt=A*Pt;for(let Vt=0;Vt<Z;Vt++){let Ot=Y[Vt];Gt(Ot[2]+Lt,Ot[1]+Lt,Ot[0]+Lt)}Pt=h+m*2,Lt=A*Pt;for(let Vt=0;Vt<Z;Vt++){let Ot=Y[Vt];Gt(Ot[0]+Lt,Ot[1]+Lt,Ot[2]+Lt)}}else{for(let Pt=0;Pt<Z;Pt++){let Lt=Y[Pt];Gt(Lt[2],Lt[1],Lt[0])}for(let Pt=0;Pt<Z;Pt++){let Lt=Y[Pt];Gt(Lt[0]+A*h,Lt[1]+A*h,Lt[2]+A*h)}}i.addGroup(gt,s.length/3-gt,0)}function wt(){let gt=s.length/3,Pt=0;ut(J,Pt),Pt+=J.length;for(let Lt=0,Vt=N.length;Lt<Vt;Lt++){let Ot=N[Lt];ut(Ot,Pt),Pt+=Ot.length}i.addGroup(gt,s.length/3-gt,1)}function ut(gt,Pt){let Lt=gt.length;for(;--Lt>=0;){let Vt=Lt,Ot=Lt-1;Ot<0&&(Ot=gt.length-1);for(let ce=0,$t=h+m*2;ce<$t;ce++){let Qt=A*ce,ye=A*(ce+1),Ce=Pt+Vt+Qt,P=Pt+Ot+Qt,vt=Pt+Ot+ye,ot=Pt+Vt+ye;kt(Ce,P,vt,ot)}}}function St(gt,Pt,Lt){l.push(gt),l.push(Pt),l.push(Lt)}function Gt(gt,Pt,Lt){jt(gt),jt(Pt),jt(Lt);let Vt=s.length/3,Ot=M.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);ne(Ot[0]),ne(Ot[1]),ne(Ot[2])}function kt(gt,Pt,Lt,Vt){jt(gt),jt(Pt),jt(Vt),jt(Pt),jt(Lt),jt(Vt);let Ot=s.length/3,ce=M.generateSideWallUV(i,s,Ot-6,Ot-3,Ot-2,Ot-1);ne(ce[0]),ne(ce[1]),ne(ce[3]),ne(ce[1]),ne(ce[2]),ne(ce[3])}function jt(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function ne(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return VM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Ap[s.type]().fromJSON(s)),new n(i,t.options)}},GM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],p=t[s*3+2],_=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-f),new bt(d,1-p),new bt(_,1-x)]:[new bt(a,1-l),new bt(h,1-f),new bt(u,1-p),new bt(m,1-x)]}};function VM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Zi=class n extends Fl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Xl=class n extends Me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,d=new bt,u=new W,p=new W,_=new W,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-m,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-m,u.z=x*0,p.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(p)}for(let M=0;M<=e;M++){let S=i+M*h*s,y=Math.sin(S),E=Math.cos(S);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*E,o.push(f.x,f.y,f.z),d.x=M/e,d.y=b/(t.length-1),a.push(d.x,d.y);let g=l[3*b+0]*y,v=l[3*b+1],L=l[3*b+0]*E;c.push(g,v,L)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let y=S+M*t.length,E=y,b=y+t.length,g=y+t.length+1,v=y+1;r.push(E,b,v),r.push(g,v,b)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var qn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],p=[],_=[],m=[];for(let x=0;x<h;x++){let M=x*d-o;for(let S=0;S<c;S++){let y=S*f-r;p.push(y,-M,0),_.push(0,0,1),m.push(S/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let S=M+c*x,y=M+c*(x+1),E=M+1+c*(x+1),b=M+1+c*x;u.push(S,y,b),u.push(y,E,b)}this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},$l=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new W,p=new bt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let x=r+m/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),p.x=(u.x/e+1)/2,p.y=(u.y/e+1)/2,h.push(p.x,p.y)}f+=d}for(let _=0;_<s;_++){let m=_*(i+1);for(let x=0;x<i;x++){let M=x+m,S=M,y=M+i+1,E=M+i+2,b=M+1;a.push(S,y,b),a.push(y,E,b)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ho=class n extends Me{constructor(t=new Ci([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,p=d.holes;Cs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,x=p.length;m<x;m++){let M=p[m];Cs.isClockWise(M)===!0&&(p[m]=M.reverse())}let _=Cs.triangulateShape(u,p);for(let m=0,x=p.length;m<x;m++){let M=p[m];u=u.concat(M)}for(let m=0,x=u.length;m<x;m++){let M=u[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,x=_.length;m<x;m++){let M=_[m],S=M[0]+f,y=M[1]+f,E=M[2]+f;i.push(S,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return WM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function WM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Un=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,d=new W,u=[],p=[],_=[],m=[];for(let x=0;x<=i;x++){let M=[],S=x/i,y=o+S*a,E=t*Math.cos(y),b=Math.sqrt(t*t-E*E),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let v=0;v<=e;v++){let L=v/e,R=s+L*r;f.x=-b*Math.cos(R),f.y=E,f.z=b*Math.sin(R),p.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(L+g,1-S),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let S=h[x][M+1],y=h[x][M],E=h[x+1][M],b=h[x+1][M+1];(x!==0||o>0)&&u.push(S,y,b),(x!==i-1||l<Math.PI)&&u.push(y,E,b)}this.setIndex(u),this.setAttribute("position",new Jt(p,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new W,u=new W,p=new W;for(let _=0;_<=i;_++){let m=o+_/i*a;for(let x=0;x<=s;x++){let M=x/s*r;u.x=(t+e*Math.cos(m))*Math.cos(M),u.y=(t+e*Math.cos(m))*Math.sin(M),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),p.subVectors(u,d).normalize(),h.push(p.x,p.y,p.z),f.push(x/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let m=1;m<=s;m++){let x=(s+1)*_+m-1,M=(s+1)*(_-1)+m-1,S=(s+1)*(_-1)+m,y=(s+1)*_+m;l.push(x,M,y),l.push(M,S,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function vo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if($g(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if($g(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=vo(n[e]);for(let s in i)t[s]=i[s]}return t}function $g(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function XM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function im(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var nr={clone:vo,merge:hi},$M=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$M,this.fragmentShader=qM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vo(t.uniforms),this.uniformsGroups=XM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new He().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ii=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ql=class extends Ii{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},uo=class extends Oi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ci=class extends Oi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=nc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vu=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mu=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function qh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Nr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bu=class extends Nr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sp,endingEnd:Sp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case wp:r=t,a=2*e-i;break;case Ep:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case wp:o=t,l=2*i-e;break;case Ep:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),_=p*p,m=_*p,x=-d*m+2*d*_-d*p,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,S=(-1-u)*m+(1.5+u)*_+.5*p,y=u*m-u*_;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+M*o[c+E]+S*o[l+E]+y*o[f+E];return r}},Su=class extends Nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},wu=class extends Nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Eu=class extends Nr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let p=(i-e)/(s-e),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let d=a*2,u=t-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],x=u*d+p*2,M=f[x],S=f[x+1],y=t*d+p*2,E=h[y],b=h[y+1],g=ZM(i,e,M,E,s);r[p]=Hx(g,_,S,b,m)}return r}};function Hx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function YM(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ZM(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Hx(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=YM(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ki=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),qh(t.settings)&&(i.settings={inTangents:ra(t.settings.inTangents,Array),outTangents:ra(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Su(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Eu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wl:e=this.InterpolantFactoryMethodDiscrete;break;case au:e=this.InterpolantFactoryMethodLinear;break;case Kh:e=this.InterpolantFactoryMethodSmooth;break;case bp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return he("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wl;case this.InterpolantFactoryMethodLinear:return au;case this.InterpolantFactoryMethodSmooth:return Kh;case this.InterpolantFactoryMethodBezier:return bp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;qh(this.settings)&&(qg(this.settings.inTangents,t),qg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;qh(this.settings)&&(Yg(this.settings.inTangents,t),Yg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&F1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Kh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let p=0;p!==i;++p){let _=e[f+p];if(_!==e[d+p]||_!==e[u+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,qh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Yg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=au;var Ur=class extends ki{constructor(t,e,i){super(t,e,i)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=wl;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var Tu=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Tu.prototype.ValueTypeName="color";var Au=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Au.prototype.ValueTypeName="number";var Ru=class extends Nr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Yl=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ru(this.times,this.values,this.getValueSize(),t)}};Yl.prototype.ValueTypeName="quaternion";Yl.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends ki{constructor(t,e,i){super(t,e,i)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=wl;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cu=class extends ki{constructor(t,e,i,s){super(t,e,i,s)}};Cu.prototype.ValueTypeName="vector";var Iu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],p=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gx=new Iu,Pu=class{constructor(t){this.manager=t!==void 0?t:Gx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pu.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zl=class extends fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Mp=new He,Zg=new W,Jg=new W,Jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zg),Jg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Mp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Mp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ha||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Mp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yh=new W,Zh=new Ai,As=new W,Kl=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yh,Zh,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yh,Zh,As.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Yh,Zh,As),As.x===1&&As.y===1&&As.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yh,Zh,As.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Tr=new W,Kg=new bt,jg=new bt,ai=class extends Kl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ro*2*Math.atan(Math.tan(vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Tr.x,Tr.y).multiplyScalar(-t/Tr.z)}getViewSize(t,e){return this.getViewBounds(t,Kg,jg),e.subVectors(jg,Kg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Pp=class extends Jl{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=ro*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},jl=class extends fo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Pp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var po=class extends Kl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Lp=class extends Jl{constructor(){super(new po(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ql=class extends fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Lp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},tc=class extends fo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var oa=-90,aa=1,Sa=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(oa,aa,t,e);s.layers=this.layers,this.add(s);let r=new ai(oa,aa,t,e);r.layers=this.layers,this.add(r);let o=new ai(oa,aa,t,e);o.layers=this.layers,this.add(o);let a=new ai(oa,aa,t,e);a.layers=this.layers,this.add(a);let l=new ai(oa,aa,t,e);l.layers=this.layers,this.add(l);let c=new ai(oa,aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Lu=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ec=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=JM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function JM(){this._document.hidden===!1&&this.reset()}var sm="\\[\\]\\.:\\/",KM=new RegExp("["+sm+"]","g"),rm="[^"+sm+"]",jM="[^"+sm.replace("\\.","")+"]",QM=/((?:WC+[\/:])*)/.source.replace("WC",rm),tb=/(WCOD+)?/.source.replace("WCOD",jM),eb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rm),nb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rm),ib=new RegExp("^"+QM+tb+eb+nb+"$"),sb=["material","materials","bones","map"],Jh=["__proto__","constructor","prototype"],Dp=class{constructor(t,e,i){let s=i||un.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},un=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(KM,"")}static parseTrackName(t){let e=ib.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);sb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Jh.includes(i)||Jh.includes(e.objectIndex)||Jh.includes(s)||Jh.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Dp;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cR=new Float32Array(1);var Np=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function om(n,t,e,i){let s=rb(i);switch(e){case $p:return n*t;case Ou:return n*t/s.components*s.byteLength;case Bu:return n*t/s.components*s.byteLength;case zr:return n*t*2/s.components*s.byteLength;case ku:return n*t*2/s.components*s.byteLength;case qp:return n*t*3/s.components*s.byteLength;case cs:return n*t*4/s.components*s.byteLength;case zu:return n*t*4/s.components*s.byteLength;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Gu:case Wu:return Math.max(n,16)*Math.max(t,8)/4;case Hu:case Vu:return Math.max(n,8)*Math.max(t,8)/2;case Xu:case $u:case Yu:case Zu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case qu:case mc:case Ju:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ku:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ju:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ef:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case of:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case af:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case lf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uf:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ff:case df:case pf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case mf:case gf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case gc:case xf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function rb(n){switch(n){case Pi:case Gp:return{byteLength:1,components:1};case Ea:case Vp:case kn:return{byteLength:2,components:1};case Uu:case Fu:return{byteLength:2,components:4};case ls:case Nu:case vi:return{byteLength:4,components:1};case Wp:case Xp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function h_(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function hb(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let p=1;p<d.length;p++){let _=d[u],m=d[p];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++u,d[u]=m)}d.length=u+1;for(let p=0,_=d.length;p<_;p++){let m=d[p];n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fb=`#ifdef USE_ALPHAHASH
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
#endif`,db=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xb=`#ifdef USE_AOMAP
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
#endif`,_b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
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
#endif`,vb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Mb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Db=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Nb=`#define PI 3.141592653589793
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
} // validated`,Ub=`vec3 transformedNormal = objectNormal;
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
#endif`,Fb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Vb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,Xb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$b=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kb=`#ifdef USE_GRADIENTMAP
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
}`,jb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nS=`#ifdef USE_ANISOTROPY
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
#endif`,iS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aS=`PhysicalMaterial material;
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
#endif`,lS=`uniform sampler2D dfgLUT;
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
}`,cS=`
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
#endif`,hS=`#if defined( RE_IndirectDiffuse )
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
#endif`,uS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_S=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,vS=`#if defined( USE_POINTS_UV )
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
#endif`,MS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,SS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wS=`#if defined( USE_MORPHCOLORS )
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
#endif`,ES=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TS=`#ifdef USE_MORPHTARGETS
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
#endif`,AS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,IS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,DS=`#ifdef USE_NORMALMAP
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
#endif`,NS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,US=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,FS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,OS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,BS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,HS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,VS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,WS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,XS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$S=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ZS=`float getShadowMask() {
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
}`,JS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,KS=`#ifdef USE_SKINNING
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
#endif`,jS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QS=`#ifdef USE_SKINNING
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
#endif`,tw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ew=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sw=`#ifdef USE_TRANSMISSION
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
#endif`,rw=`#ifdef USE_TRANSMISSION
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
#endif`,ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uw=`uniform sampler2D t2D;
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
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dw=`uniform float backgroundBlurriness;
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
}`,pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gw=`#include <common>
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
}`,xw=`#if DEPTH_PACKING == 3200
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
}`,_w=`#define DISTANCE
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
}`,yw=`#define DISTANCE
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bw=`uniform float scale;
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
}`,Sw=`uniform vec3 diffuse;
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
}`,ww=`#include <common>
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
}`,Ew=`uniform vec3 diffuse;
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
}`,Tw=`#define LAMBERT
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
}`,Aw=`#define LAMBERT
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
}`,Rw=`#define MATCAP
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
}`,Cw=`#define MATCAP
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
}`,Iw=`#define NORMAL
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
}`,Pw=`#define NORMAL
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
}`,Lw=`#define PHONG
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
}`,Dw=`#define PHONG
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
}`,Nw=`#define STANDARD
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
}`,Uw=`#define STANDARD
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
}`,Fw=`#define TOON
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
}`,Ow=`#define TOON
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
}`,Bw=`uniform float size;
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
}`,kw=`uniform vec3 diffuse;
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
}`,zw=`#include <common>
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
}`,Hw=`uniform vec3 color;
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
}`,Gw=`uniform float rotation;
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
}`,Vw=`uniform vec3 diffuse;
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
}`,Ee={alphahash_fragment:ub,alphahash_pars_fragment:fb,alphamap_fragment:db,alphamap_pars_fragment:pb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:xb,aomap_pars_fragment:_b,batching_pars_vertex:yb,batching_vertex:vb,begin_vertex:Mb,beginnormal_vertex:bb,bsdfs:Sb,iridescence_fragment:wb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:Rb,clipping_planes_vertex:Cb,color_fragment:Ib,color_pars_fragment:Pb,color_pars_vertex:Lb,color_vertex:Db,common:Nb,defaultnormal_vertex:Ub,displacementmap_pars_vertex:Fb,displacementmap_vertex:Ob,emissivemap_fragment:Bb,emissivemap_pars_fragment:kb,colorspace_fragment:zb,colorspace_pars_fragment:Hb,envmap_fragment:Gb,envmap_common_pars_fragment:Vb,envmap_pars_fragment:Wb,envmap_pars_vertex:Xb,envmap_physical_pars_fragment:nS,envmap_vertex:$b,fog_vertex:qb,fog_pars_vertex:Yb,fog_fragment:Zb,fog_pars_fragment:Jb,gradientmap_pars_fragment:Kb,lightmap_pars_fragment:jb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:tS,lights_pars_begin:eS,lights_toon_fragment:iS,lights_toon_pars_fragment:sS,lights_phong_fragment:rS,lights_phong_pars_fragment:oS,lights_physical_fragment:aS,lights_physical_pars_fragment:lS,lights_fragment_begin:cS,lights_fragment_maps:hS,lights_fragment_end:uS,lightprobes_pars_fragment:fS,logdepthbuf_fragment:dS,logdepthbuf_pars_fragment:pS,logdepthbuf_pars_vertex:mS,logdepthbuf_vertex:gS,map_fragment:xS,map_pars_fragment:_S,map_particle_fragment:yS,map_particle_pars_fragment:vS,metalnessmap_fragment:MS,metalnessmap_pars_fragment:bS,morphinstance_vertex:SS,morphcolor_vertex:wS,morphnormal_vertex:ES,morphtarget_pars_vertex:TS,morphtarget_vertex:AS,normal_fragment_begin:RS,normal_fragment_maps:CS,normal_pars_fragment:IS,normal_pars_vertex:PS,normal_vertex:LS,normalmap_pars_fragment:DS,clearcoat_normal_fragment_begin:NS,clearcoat_normal_fragment_maps:US,clearcoat_pars_fragment:FS,iridescence_pars_fragment:OS,opaque_fragment:BS,packing:kS,premultiplied_alpha_fragment:zS,project_vertex:HS,dithering_fragment:GS,dithering_pars_fragment:VS,roughnessmap_fragment:WS,roughnessmap_pars_fragment:XS,shadowmap_pars_fragment:$S,shadowmap_pars_vertex:qS,shadowmap_vertex:YS,shadowmask_pars_fragment:ZS,skinbase_vertex:JS,skinning_pars_vertex:KS,skinning_vertex:jS,skinnormal_vertex:QS,specularmap_fragment:tw,specularmap_pars_fragment:ew,tonemapping_fragment:nw,tonemapping_pars_fragment:iw,transmission_fragment:sw,transmission_pars_fragment:rw,uv_pars_fragment:ow,uv_pars_vertex:aw,uv_vertex:lw,worldpos_vertex:cw,background_vert:hw,background_frag:uw,backgroundCube_vert:fw,backgroundCube_frag:dw,cube_vert:pw,cube_frag:mw,depth_vert:gw,depth_frag:xw,distance_vert:_w,distance_frag:yw,equirect_vert:vw,equirect_frag:Mw,linedashed_vert:bw,linedashed_frag:Sw,meshbasic_vert:ww,meshbasic_frag:Ew,meshlambert_vert:Tw,meshlambert_frag:Aw,meshmatcap_vert:Rw,meshmatcap_frag:Cw,meshnormal_vert:Iw,meshnormal_frag:Pw,meshphong_vert:Lw,meshphong_frag:Dw,meshphysical_vert:Nw,meshphysical_frag:Uw,meshtoon_vert:Fw,meshtoon_frag:Ow,points_vert:Bw,points_frag:kw,shadow_vert:zw,shadow_frag:Hw,sprite_vert:Gw,sprite_frag:Vw},vc=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Dl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:js});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===_o&&(e.minFilter=xi),new Sa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Mf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new ie(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Qs||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bf(n,t,e){return new vc(n,{minFilter:_o,generateMipmaps:t,type:kn,colorSpace:El,depthBuffer:e})}function Ia(n,t,e){return new Yn({name:n,uniforms:t,vertexShader:Ee.cube_vert,fragmentShader:e,side:On,blending:js,depthTest:!1,depthWrite:!1})}function Vx(n){return Ia(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wx(n){return Ia(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ww=256,Xx=256,Xw=512,cm=class{constructor(t){this._cubeMapGenerator=new Mf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(xc(6/r),16),Ww),a=Math.min(2*o,Xx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=bf(o,!1,!1),i.texture.minFilter=xi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$w());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qs||t.mapping===kr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xc(s),Xx),Xw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $w(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Os={basic:{uniforms:hi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ee.meshbasic_vert,fragmentShader:Ee.meshbasic_frag},lambert:{uniforms:hi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:Ee.meshlambert_vert,fragmentShader:Ee.meshlambert_frag},phong:{uniforms:hi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphong_vert,fragmentShader:Ee.meshphong_frag},standard:{uniforms:hi([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag},toon:{uniforms:hi([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Et(0)}}]),vertexShader:Ee.meshtoon_vert,fragmentShader:Ee.meshtoon_frag},matcap:{uniforms:hi([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ee.meshmatcap_vert,fragmentShader:Ee.meshmatcap_frag},points:{uniforms:hi([qt.points,qt.fog]),vertexShader:Ee.points_vert,fragmentShader:Ee.points_frag},dashed:{uniforms:hi([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ee.linedashed_vert,fragmentShader:Ee.linedashed_frag},depth:{uniforms:hi([qt.common,qt.displacementmap]),vertexShader:Ee.depth_vert,fragmentShader:Ee.depth_frag},normal:{uniforms:hi([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ee.meshnormal_vert,fragmentShader:Ee.meshnormal_frag},sprite:{uniforms:hi([qt.sprite,qt.fog]),vertexShader:Ee.sprite_vert,fragmentShader:Ee.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ee.background_vert,fragmentShader:Ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ee.backgroundCube_vert,fragmentShader:Ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ee.cube_vert,fragmentShader:Ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ee.equirect_vert,fragmentShader:Ee.equirect_frag},distance:{uniforms:hi([qt.common,qt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ee.distance_vert,fragmentShader:Ee.distance_frag},shadow:{uniforms:hi([qt.lights,qt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:Ee.shadow_vert,fragmentShader:Ee.shadow_frag}};Os.physical={uniforms:hi([Os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ee.meshphysical_vert,fragmentShader:Ee.meshphysical_frag};var yf={r:0,b:0,g:0},qw=new He,u_=new _e;u_.set(-1,0,0,0,1,0,0,0,1);function Yw(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,p=null;function _(E){let b=E.isScene===!0?E.background:null;if(b&&b.isTexture){let g=b.mapping;(g===Qs||g===kr||g===cc||g===hc)&&E.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(E):b=t.get(b)}return b}function m(E){let b=E.background,g=u.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(E,g));let v=E.backgroundBlurriness;if(g.texture!==b||g.version!==b.pmremVersion||g.blurriness!==v){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;p===null&&(p=new cm(n)),g.renderTarget=p.fromTexture(b,v,g.renderTarget),g.texture!==b&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),b.addEventListener("dispose",g.onTextureDispose),g.texture=b),g.version=b.pmremVersion,g.blurriness=v}return g.renderTarget.texture}function x(E){let b=!1,g=_(E);g===null?S(o,a):g&&g.isColor&&(S(g,1),b=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(E,b){let g=_(b);g&&g.isCubeTexture?(c===void 0&&(c=new ie(new En(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:vo(Os.backgroundCube.uniforms),vertexShader:Os.backgroundCube.vertexShader,fragmentShader:Os.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qw.makeRotationFromEuler(b.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(u_),c.material.toneMapped=Le.getTransfer(g.colorSpace)!==We,(h!==g||f!==g.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,f=g.version,d=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new ie(new qn(2,2),new Yn({name:"BackgroundMaterial",uniforms:vo(Os.background.uniforms),vertexShader:Os.background.vertexShader,fragmentShader:Os.background.fragmentShader,side:Or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Le.getTransfer(g.colorSpace)!==We,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||f!==g.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,f=g.version,d=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,b){E.getRGB(yf,im(n)),e.buffers.color.setClear(yf.r,yf.g,yf.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(E,b=1){o.set(E),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:x,addToRenderList:M,dispose:y}}function Zw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(N,z,k,V,J){let nt=!1,A=f(N,V,k,z);r!==A&&(r=A,c(r.object)),nt=u(N,V,k,J),nt&&p(N,V,k,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(N,z,k,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function f(N,z,k,V){let J=V.wireframe===!0,nt=i[z.id];nt===void 0&&(nt={},i[z.id]=nt);let A=N.isInstancedMesh===!0?N.id:0,C=nt[A];C===void 0&&(C={},nt[A]=C);let B=C[k.id];B===void 0&&(B={},C[k.id]=B);let H=B[J];return H===void 0&&(H=d(l()),B[J]=H),H}function d(N){let z=[],k=[],V=[];for(let J=0;J<e;J++)z[J]=0,k[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:V,object:N,attributes:{},index:null}}function u(N,z,k,V){let J=r.attributes,nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let F=J[B],q=nt[B];if(q===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(q=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(q=N.instanceColor)),F===void 0||F.attribute!==q||q&&F.data!==q.data)return!0;A++}return r.attributesNum!==A||r.index!==V}function p(N,z,k,V){let J={},nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let F=nt[B];F===void 0&&(B==="instanceMatrix"&&N.instanceMatrix&&(F=N.instanceMatrix),B==="instanceColor"&&N.instanceColor&&(F=N.instanceColor));let q={};q.attribute=F,F&&F.data&&(q.data=F.data),J[B]=q,A++}r.attributes=J,r.attributesNum=A,r.index=V}function _(){let N=r.newAttributes;for(let z=0,k=N.length;z<k;z++)N[z]=0}function m(N){x(N,0)}function x(N,z){let k=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;k[N]=1,V[N]===0&&(n.enableVertexAttribArray(N),V[N]=1),J[N]!==z&&(n.vertexAttribDivisor(N,z),J[N]=z)}function M(){let N=r.newAttributes,z=r.enabledAttributes;for(let k=0,V=z.length;k<V;k++)z[k]!==N[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function S(N,z,k,V,J,nt,A){A===!0?n.vertexAttribIPointer(N,z,k,J,nt):n.vertexAttribPointer(N,z,k,V,J,nt)}function y(N,z,k,V){_();let J=V.attributes,nt=k.getAttributes(),A=z.defaultAttributeValues;for(let C in nt){let B=nt[C];if(B.location>=0){let H=J[C];if(H===void 0&&(C==="instanceMatrix"&&N.instanceMatrix&&(H=N.instanceMatrix),C==="instanceColor"&&N.instanceColor&&(H=N.instanceColor)),H!==void 0){let F=H.normalized,q=H.itemSize,Y=t.get(H);if(Y===void 0)continue;let Z=Y.buffer,it=Y.type,ht=Y.bytesPerElement,wt=it===n.INT||it===n.UNSIGNED_INT||H.gpuType===Nu;if(H.isInterleavedBufferAttribute){let ut=H.data,St=ut.isInterleavedBuffer===!0?ut.stride:ut.itemSize,Gt=H.offset;if(ut.isInstancedInterleavedBuffer||ut.isInstancedBufferAttribute){for(let kt=0;kt<B.locationSize;kt++)x(B.location+kt,ut.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let kt=0;kt<B.locationSize;kt++)m(B.location+kt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let kt=0;kt<B.locationSize;kt++)S(B.location+kt,q/B.locationSize,it,F,St*ht,(Gt+q/B.locationSize*kt)*ht,wt)}else{if(H.isInstancedBufferAttribute){for(let ut=0;ut<B.locationSize;ut++)x(B.location+ut,H.meshPerAttribute);N.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ut=0;ut<B.locationSize;ut++)m(B.location+ut);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ut=0;ut<B.locationSize;ut++)S(B.location+ut,q/B.locationSize,it,F,q*ht,q/B.locationSize*ut*ht,wt)}}else if(A!==void 0){let F=A[C];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(B.location,F);break;case 3:n.vertexAttrib3fv(B.location,F);break;case 4:n.vertexAttrib4fv(B.location,F);break;default:n.vertexAttrib1fv(B.location,F)}}}}M()}function E(){L();for(let N in i){let z=i[N];for(let k in z){let V=z[k];for(let J in V){let nt=V[J];for(let A in nt)h(nt[A].object),delete nt[A];delete V[J]}}delete i[N]}}function b(N){if(i[N.id]===void 0)return;let z=i[N.id];for(let k in z){let V=z[k];for(let J in V){let nt=V[J];for(let A in nt)h(nt[A].object),delete nt[A];delete V[J]}}delete i[N.id]}function g(N){for(let z in i){let k=i[z];for(let V in k){let J=k[V];if(J[N.id]===void 0)continue;let nt=J[N.id];for(let A in nt)h(nt[A].object),delete nt[A];delete J[N.id]}}}function v(N){for(let z in i){let k=i[z],V=N.isInstancedMesh===!0?N.id:0,J=k[V];if(J!==void 0){for(let nt in J){let A=J[nt];for(let C in A)h(A[C].object),delete A[C];delete J[nt]}delete k[V],Object.keys(k).length===0&&delete i[z]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:g,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function Jw(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Kw(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==cs&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let v=g===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Pi&&g!==vi&&!v&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:E,samples:b}}function jw(n){let t=this,e=null,i=0,s=!1,r=!1,o=new os,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let p=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=n.get(f);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,S=M*4,y=x.clippingState||null;l.value=y,y=h(p,d,S,u);for(let E=0;E!==S;++E)y[E]=e[E];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,p){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let x=u+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let S=0,y=u;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var $x=256,Qw=3,tE=20,f_=256,d_=16,eE=3,nE=new W,iE=new Et,Ca=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=nE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(iE));let m=new Sa(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=p,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($x,xc(t))}_fromTexture(t,e){t.mapping===Qs||t.mapping===kr?this._setSize(t.image.length===0?$x:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=bf(t,!1,!1),i=Math.log2(t)-Qw;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=bf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sE(),this._integrationMaterial=rE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/d_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-eE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(f_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=oE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function sE(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${f_}u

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
	`)}function rE(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:d_}},`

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
	`)}function oE(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tE}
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
	`)}function aE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===cc||u===hc)if(t.has(d)){let p=t.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let _=new vc(p.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,p=u===cc||u===hc,_=u===Qs||u===kr;if(p||_){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Ca(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Ca(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,u){return u===cc?d.mapping=Qs:u===hc&&(d.mapping=kr),d}function l(d){let u=0,p=6;for(let _=0;_<p;_++)d[_]!==void 0&&u++;return u===p}function c(d){let u=d.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function lE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function cE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let _=r.get(p);_&&(t.remove(_),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)t.update(_[m],n.ARRAY_BUFFER)}function f(p){let _=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=_!==null?_.count:m.count-1,S=m.count>=65535?ga:ma,y=new S(Math.ceil(M/3)*6,1),E=y.array;if(_!==null){let g=_.array;x=_.version;for(let v=0,L=0;v<M;v+=3){let R=g[v+0],N=g[v+1],z=g[v+2];E[L++]=R,E[L++]=N,E[L++]=N,E[L++]=z,E[L++]=z,E[L++]=R}}else{x=m.version;for(let g=0,v=0;g<M;g+=3){let L=g+0,R=g+1,N=g+2;E[v++]=L,E[v++]=R,E[v++]=R,E[v++]=N,E[v++]=N,E[v++]=L}}y.version=x;let b=r.get(p);b&&t.remove(b),r.set(p,y)}function d(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&f(p)}else f(p);return r.get(p)}function u(){for(let p in s){let _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function hE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let m=0;m<u;m++)_+=d[m];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function uE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function fE(n,t,e){let i=new WeakMap,s=new nn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let L=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*E*4*f),g=new Cl(b,y,E,f);g.type=vi,g.needsUpdate=!0;let v=S*4;for(let R=0;R<f;R++){let N=m[R],z=x[R],k=M[R],V=y*E*4*R;for(let J=0;J<N.count;J++){let nt=J*v;u===!0&&(s.fromBufferAttribute(N,J),b[V+nt+0]=s.x,b[V+nt+1]=s.y,b[V+nt+2]=s.z,b[V+nt+3]=0),p===!0&&(s.fromBufferAttribute(z,J),b[V+nt+4]=s.x,b[V+nt+5]=s.y,b[V+nt+6]=s.z,b[V+nt+7]=0),_===!0&&(s.fromBufferAttribute(k,J),b[V+nt+8]=s.x,b[V+nt+9]=s.y,b[V+nt+10]=s.z,b[V+nt+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:g,size:new bt(y,E)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var pE={[ic]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[rc]:"CINEON_TONE_MAPPING",[xo]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[lc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function mE(n,t,e,i,s,r){let o=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(h,f),u=new po(-1,1,1,-1,0,1),p=null,_=null,m=!1,x,M=null,S=[],y=!1,E=performance.now();this.setSize=function(b,g){o.setSize(b,g),a!==null&&a.setSize(b,g),l!==null&&l.setSize(b,g);for(let v=0;v<S.length;v++){let L=S[v];L.setSize&&L.setSize(b,g)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let g=o.width,v=o.height;S.length>0&&a===null&&(a=new wn(g,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(g,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Js(g,v),r===!0&&(c.format=Us,c.type=yo)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<S.length;R++){let N=S[R];N.setSize&&N.setSize(g,v),L&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(b,g){if(m||b.toneMapping===Ns&&S.length===0)return!1;if(M=g,g!==null){let v=g.width,L=g.height;(o.width!==v||o.height!==L)&&this.setSize(v,L)}return y===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Ns,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=x,m=!0;let g=performance.now(),v=(g-E)/1e3;E=g;let L=o,R=a;for(let N=0;N<S.length;N++){let z=S[N];z.enabled!==!1&&(z.render(b,R,L,v),z.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,f.defines={},Le.getTransfer(p)===We&&(f.defines.SRGB_TRANSFER="");let N=pE[_];N&&(f.defines[N]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(d,u),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var p_=new _i,m_=new Js(1,1),g_=new Nl(1),x_=new Cl,__=new hu,y_=new Dl,qx=[],Yx=[],Zx=new Float32Array(16),Jx=new Float32Array(9),Kx=new Float32Array(4);function Pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=qx[s];if(r===void 0&&(r=new Float32Array(s),qx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function wf(n,t){let e=Yx[t];e===void 0&&(e=new Int32Array(t),Yx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function gE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2fv(this.addr,t),Hn(e,t)}}function _E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zn(e,t))return;n.uniform3fv(this.addr,t),Hn(e,t)}}function yE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4fv(this.addr,t),Hn(e,t)}}function vE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Kx.set(i),n.uniformMatrix2fv(this.addr,!1,Kx),Hn(e,i)}}function ME(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Jx.set(i),n.uniformMatrix3fv(this.addr,!1,Jx),Hn(e,i)}}function bE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Zx.set(i),n.uniformMatrix4fv(this.addr,!1,Zx),Hn(e,i)}}function SE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2iv(this.addr,t),Hn(e,t)}}function EE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3iv(this.addr,t),Hn(e,t)}}function TE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4iv(this.addr,t),Hn(e,t)}}function AE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function RE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2uiv(this.addr,t),Hn(e,t)}}function CE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3uiv(this.addr,t),Hn(e,t)}}function IE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4uiv(this.addr,t),Hn(e,t)}}function Ef(n){return n.version===0&&(n.compareFunction=Jp,n.needsUpdate=!0),n}function PE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ef(m_):r=p_,e.setTexture2D(t||r,s)}function LE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||__,s)}function DE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ef(g_):r=y_,e.setTextureCube(t||r,s)}function NE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||x_,s)}function UE(n){switch(n){case 5126:return gE;case 35664:return xE;case 35665:return _E;case 35666:return yE;case 35674:return vE;case 35675:return ME;case 35676:return bE;case 5124:case 35670:return SE;case 35667:case 35671:return wE;case 35668:case 35672:return EE;case 35669:case 35673:return TE;case 5125:return AE;case 36294:return RE;case 36295:return CE;case 36296:return IE;case 35678:case 36198:case 36298:case 36306:case 35682:return PE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return DE;case 36289:case 36303:case 36311:case 36292:return NE}}function FE(n,t){n.uniform1fv(this.addr,t)}function OE(n,t){let e=Pa(t,this.size,2);n.uniform2fv(this.addr,e)}function BE(n,t){let e=Pa(t,this.size,3);n.uniform3fv(this.addr,e)}function kE(n,t){let e=Pa(t,this.size,4);n.uniform4fv(this.addr,e)}function zE(n,t){let e=Pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function HE(n,t){let e=Pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function GE(n,t){let e=Pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function VE(n,t){n.uniform1iv(this.addr,t)}function WE(n,t){n.uniform2iv(this.addr,t)}function XE(n,t){n.uniform3iv(this.addr,t)}function $E(n,t){n.uniform4iv(this.addr,t)}function qE(n,t){n.uniform1uiv(this.addr,t)}function YE(n,t){n.uniform2uiv(this.addr,t)}function ZE(n,t){n.uniform3uiv(this.addr,t)}function JE(n,t){n.uniform4uiv(this.addr,t)}function KE(n,t,e){let i=this.cache,s=t.length,r=wf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ef(m_):o=p_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function jE(n,t,e){let i=this.cache,s=t.length,r=wf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||__,r[o])}function QE(n,t,e){let i=this.cache,s=t.length,r=wf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ef(g_):o=y_;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function tT(n,t,e){let i=this.cache,s=t.length,r=wf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||x_,r[o])}function eT(n){switch(n){case 5126:return FE;case 35664:return OE;case 35665:return BE;case 35666:return kE;case 35674:return zE;case 35675:return HE;case 35676:return GE;case 5124:case 35670:return VE;case 35667:case 35671:return WE;case 35668:case 35672:return XE;case 35669:case 35673:return $E;case 5125:return qE;case 36294:return YE;case 36295:return ZE;case 36296:return JE;case 35678:case 36198:case 36298:case 36306:case 35682:return KE;case 35679:case 36299:case 36307:return jE;case 35680:case 36300:case 36308:case 36293:return QE;case 36289:case 36303:case 36311:case 36292:return tT}}var hm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=UE(e.type)}},um=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=eT(e.type)}},fm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},am=/(\w+)(\])?(\[|\.)?/g;function jx(n,t){n.seq.push(t),n.map[t.id]=t}function nT(n,t,e){let i=n.name,s=i.length;for(am.lastIndex=0;;){let r=am.exec(i),o=am.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){jx(e,c===void 0?new hm(a,n,t):new um(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new fm(a),jx(e,f)),e=f}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);nT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Qx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var iT=37297,sT=0;function rT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var t_=new _e;function oT(n){Le._getMatrix(t_,Le.workingColorSpace,n);let t=`mat3( ${t_.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case Tl:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function e_(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+rT(n.getShaderSource(t),a)}else return r}function aT(n,t){let e=oT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var lT={[ic]:"Linear",[sc]:"Reinhard",[rc]:"Cineon",[xo]:"ACESFilmic",[ac]:"AgX",[lc]:"Neutral",[oc]:"Custom"};function cT(n,t){let e=lT[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vf=new W;function hT(){Le.getLuminanceCoefficients(vf);let n=vf.x.toFixed(4),t=vf.y.toFixed(4),e=vf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yc).join(`
`)}function fT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function dT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function yc(n){return n!==""}function n_(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function i_(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pT=/^[ \t]*#include +<([\w\d./]+)>/gm;function dm(n){return n.replace(pT,mT)}function mT(n,t){let e=Ee[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dm(e)}var gT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function s_(n){return n.replace(gT,xT)}function xT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function r_(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var _T={[mo]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function yT(n){return _T[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vT={[kr]:"ENVMAP_MODE_REFRACTION"};function MT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bT={[nc]:"ENVMAP_BLENDING_MULTIPLY",[vx]:"ENVMAP_BLENDING_MIX",[Mx]:"ENVMAP_BLENDING_ADD"};function ST(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":bT[n.combine]||"ENVMAP_BLENDING_NONE"}function wT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=yT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=MT(e),f=ST(e),d=uT(e),u=fT(r),p=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(yc).join(`
`),m.length>0&&(m+=`
`)):(_=[r_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yc).join(`
`),m=[r_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ns?"#define TONE_MAPPING":"",e.toneMapping!==Ns?Ee.tonemapping_pars_fragment:"",e.toneMapping!==Ns?cT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ee.colorspace_pars_fragment,aT("linearToOutputTexel",e.outputColorSpace),hT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yc).join(`
`)),o=dm(o),o=n_(o,e),o=i_(o,e),a=dm(a),a=n_(a,e),a=i_(a,e),o=s_(o),a=s_(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===jp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+_+o,S=x+m+a,y=Qx(s,s.VERTEX_SHADER,M),E=Qx(s,s.FRAGMENT_SHADER,S);s.attachShader(p,y),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(p)||"",z=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(E)||"",V=N.trim(),J=z.trim(),nt=k.trim(),A=!0,C=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,y,E);else{let B=e_(s,y,"vertex"),H=e_(s,E,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+B+`
`+H)}else V!==""?he("WebGLProgram: Program Info Log:",V):(J===""||nt==="")&&(C=!1);C&&(R.diagnostics={runnable:A,programLog:V,vertexShader:{log:J,prefix:_},fragmentShader:{log:nt,prefix:m}})}s.deleteShader(y),s.deleteShader(E),g=new Ra(s,p),v=dT(s,p)}let g;this.getUniforms=function(){return g===void 0&&b(this),g};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(p,iT)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=sT++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=E,this}var ET=0,pm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mm(t),e.set(t,i)),i}},mm=class{constructor(t){this.id=ET++,this.code=t,this.usedTimes=0}};function TT(n){return n===zr||n===mc||n===gc}function AT(n,t,e,i,s,r){let o=new Il,a=new pm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,v,L,R,N,z){let k=R.fog,V=N.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?R.environment:null,nt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,A=t.get(g.envMap||J,nt),C=d[g.type],B=i.precision;g.precision!==null&&(B=i.getMaxPrecision(g.precision),B!==g.precision&&he("WebGLProgram.getParameters:",g.precision,"not supported, using",B,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,F=H!==void 0?H.length:0,q=0;V.morphAttributes.position!==void 0&&(q=1),V.morphAttributes.normal!==void 0&&(q=2),V.morphAttributes.color!==void 0&&(q=3);let Y,Z,it,ht;if(C){let Tt=Os[C];Y=Tt.vertexShader,Z=Tt.fragmentShader}else{Y=g.vertexShader,Z=g.fragmentShader;let Tt=a.getVertexShaderStage(g),Wt=a.getFragmentShaderStage(g);a.update(g,Tt,Wt),it=Tt.id,ht=Wt.id}let wt=n.getRenderTarget(),ut=n.state.buffers.depth.getReversed(),St=N.isInstancedMesh===!0,Gt=N.isBatchedMesh===!0,kt=!!g.map,jt=!!g.matcap,ne=!!A,gt=ne&&A.isPMREMTexture===!0,Pt=!!g.aoMap,Lt=!!g.lightMap,Vt=!!g.bumpMap&&g.wireframe===!1,Ot=!!g.normalMap,ce=!!g.displacementMap,$t=!!g.emissiveMap,Qt=!!g.metalnessMap,ye=!!g.roughnessMap,Ce=g.anisotropy>0,P=g.clearcoat>0,vt=g.diffuseRoughness>0,ot=g.dispersion>0,At=g.retroreflectivity>0,at=g.iridescence>0,Bt=g.sheen>0,xt=g.transmission>0,Ft=Ce&&!!g.anisotropyMap,U=P&&!!g.clearcoatMap,T=P&&!!g.clearcoatNormalMap,tt=P&&!!g.clearcoatRoughnessMap,_t=vt&&!!g.diffuseRoughnessMap,ft=at&&!!g.iridescenceMap,It=at&&!!g.iridescenceThicknessMap,Dt=Bt&&!!g.sheenColorMap,dt=Bt&&!!g.sheenRoughnessMap,pt=!!g.specularMap,Nt=!!g.specularColorMap,Zt=!!g.specularIntensityMap,$=xt&&!!g.transmissionMap,mt=xt&&!!g.thicknessMap,Rt=!!g.gradientMap,O=!!g.alphaMap,G=g.alphaTest>0,X=!!g.alphaHash,et=!!g.extensions,j=Ns;g.toneMapped&&(wt===null||wt.isXRRenderTarget===!0)&&(j=n.toneMapping);let Mt=gt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,yt={shaderID:C,shaderType:g.type,shaderName:g.name,vertexShader:Y,fragmentShader:Z,defines:g.defines,customVertexShaderID:it,customFragmentShaderID:ht,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:B,batching:Gt,batchingColor:Gt&&N._colorsTexture!==null,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,outputColorSpace:wt===null?n.outputColorSpace:wt.isXRRenderTarget===!0?wt.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:jt,envMap:ne,envMapMode:ne&&A.mapping,envMapPMREM:gt,envMapMaxLod:gt?Mt.length-1:null,envMapSize:gt?Mt[0].width:null,aoMap:Pt,lightMap:Lt,bumpMap:Vt,normalMap:Ot,displacementMap:ce,emissiveMap:$t,normalMapObjectSpace:Ot&&g.normalMapType===wx,normalMapTangentSpace:Ot&&g.normalMapType===Ta,packedNormalMap:Ot&&g.normalMapType===Ta&&TT(g.normalMap.format),metalnessMap:Qt,roughnessMap:ye,anisotropy:Ce,anisotropyMap:Ft,clearcoat:P,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:vt,diffuseRoughnessMap:_t,dispersion:ot,retroreflection:At,iridescence:at,iridescenceMap:ft,iridescenceThicknessMap:It,sheen:Bt,sheenColorMap:Dt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Nt,specularIntensityMap:Zt,transmission:xt,transmissionMap:$,thicknessMap:mt,gradientMap:Rt,opaque:g.transparent===!1&&g.blending===Br&&g.alphaToCoverage===!1,alphaMap:O,alphaTest:G,alphaHash:X,combine:g.combine,mapUv:kt&&u(g.map.channel),aoMapUv:Pt&&u(g.aoMap.channel),lightMapUv:Lt&&u(g.lightMap.channel),bumpMapUv:Vt&&u(g.bumpMap.channel),normalMapUv:Ot&&u(g.normalMap.channel),displacementMapUv:ce&&u(g.displacementMap.channel),emissiveMapUv:$t&&u(g.emissiveMap.channel),metalnessMapUv:Qt&&u(g.metalnessMap.channel),roughnessMapUv:ye&&u(g.roughnessMap.channel),anisotropyMapUv:Ft&&u(g.anisotropyMap.channel),clearcoatMapUv:U&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:It&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(g.sheenRoughnessMap.channel),specularMapUv:pt&&u(g.specularMap.channel),specularColorMapUv:Nt&&u(g.specularColorMap.channel),specularIntensityMapUv:Zt&&u(g.specularIntensityMap.channel),transmissionMapUv:$&&u(g.transmissionMap.channel),thicknessMapUv:mt&&u(g.thicknessMap.channel),alphaMapUv:O&&u(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ot||Ce),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!V.attributes.uv&&(kt||O),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&Ot===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ut,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:q,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&Le.getTransfer(g.map.colorSpace)===We,decodeVideoTextureEmissive:$t&&g.emissiveMap.isVideoTexture===!0&&Le.getTransfer(g.emissiveMap.colorSpace)===We,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Xe,flipSided:g.side===On,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:et&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&g.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function _(g){let v=[];if(g.shaderID?v.push(g.shaderID):(v.push(g.customVertexShaderID),v.push(g.customFragmentShaderID)),g.defines!==void 0)for(let L in g.defines)v.push(L),v.push(g.defines[L]);return g.isRawShaderMaterial===!1&&(m(v,g),x(v,g)),v.push(g.customProgramCacheKey),v.join()}function m(g,v){g.push(v.precision),g.push(v.outputColorSpace),g.push(v.envMapMode),g.push(v.envMapPMREM),g.push(v.envMapMaxLod),g.push(v.envMapSize),g.push(v.mapUv),g.push(v.alphaMapUv),g.push(v.lightMapUv),g.push(v.aoMapUv),g.push(v.bumpMapUv),g.push(v.normalMapUv),g.push(v.displacementMapUv),g.push(v.emissiveMapUv),g.push(v.metalnessMapUv),g.push(v.roughnessMapUv),g.push(v.anisotropyMapUv),g.push(v.clearcoatMapUv),g.push(v.clearcoatNormalMapUv),g.push(v.clearcoatRoughnessMapUv),g.push(v.diffuseRoughnessMapUv),g.push(v.iridescenceMapUv),g.push(v.iridescenceThicknessMapUv),g.push(v.sheenColorMapUv),g.push(v.sheenRoughnessMapUv),g.push(v.specularMapUv),g.push(v.specularColorMapUv),g.push(v.specularIntensityMapUv),g.push(v.transmissionMapUv),g.push(v.thicknessMapUv),g.push(v.combine),g.push(v.fogExp2),g.push(v.sizeAttenuation),g.push(v.morphTargetsCount),g.push(v.numSunLights),g.push(v.numDirLights),g.push(v.numPointLights),g.push(v.numSpotLights),g.push(v.numSpotLightMaps),g.push(v.numHemiLights),g.push(v.numRectAreaLights),g.push(v.numSunLightShadows),g.push(v.numDirLightShadows),g.push(v.numPointLightShadows),g.push(v.numSpotLightShadows),g.push(v.numSpotLightShadowsWithMaps),g.push(v.numLightProbeGrids),g.push(v.shadowMapType),g.push(v.toneMapping),g.push(v.numClippingPlanes),g.push(v.numClipIntersection),g.push(v.depthPacking)}function x(g,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let v=d[g.type],L;if(v){let R=Os[v];L=nr.clone(R.uniforms)}else L=g.uniforms;return L}function S(g,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new wT(n,v,g,s),c.push(L),h.set(v,L)),L}function y(g){if(--g.usedTimes===0){let v=c.indexOf(g);c[v]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:b}}function RT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function CT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function o_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function a_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,p,_,m,x){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:p,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},n[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=p,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=x),t++,M}function l(d,u,p,_,m,x,M){M.reversedDepth===!0&&(m=-m);let S=a(d,u,p,_,m,x);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,u,p,_,m,x){let M=a(d,u,p,_,m,x);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||CT),i.length>1&&i.sort(u||o_),s.length>1&&s.sort(u||o_)}function f(){for(let d=t,u=n.length;d<u;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function IT(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new a_,n.set(i,[o])):s>=r.length?(o=new a_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function PT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Et};break;case"SpotLight":e={position:new W,direction:new W,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function LT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var DT=0;function NT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function UT(n){let t=new PT,e=LT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new He,o=new He;function a(c){let h=0,f=0,d=0,u=0,p=0,_=0,m=0,x=0,M=0,S=0,y=0,E=0,b=0,g=0,v=0,L=0;c.sort(NT);for(let N=0,z=c.length;N<z;N++){let k=c[N],V=k.color,J=k.intensity,nt=k.distance,A=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===zr?A=k.shadow.map.texture:A=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*J,f+=V.g*J,d+=V.b*J;else if(k.isSunLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[p]=H,i.sunShadowMap[p]=A;let F=B.getViewportCount();for(let q=0;q<F;q++)i.sunShadowMatrix[_+q]=B.getMatrix(q),i.sunShadowCascade[_+q]=B._cascadeData[q];_+=F,p++}i.sun[u]=C,u++}else if(k.isDirectionalLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.directionalShadow[m]=H,i.directionalShadowMap[m]=A,i.directionalShadowMatrix[m]=k.shadow.matrix,E++}i.directional[m]=C,m++}else if(k.isSpotLight){let C=t.get(k);C.position.setFromMatrixPosition(k.matrixWorld),C.color.copy(V).multiplyScalar(J),C.distance=nt,C.coneCos=Math.cos(k.angle),C.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),C.decay=k.decay,i.spot[M]=C;let B=k.shadow;if(k.map&&(i.spotLightMap[v]=k.map,v++,B.updateMatrices(k),k.castShadow&&L++),i.spotLightMatrix[M]=B.matrix,k.castShadow){let H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=A,g++}M++}else if(k.isRectAreaLight){let C=t.get(k);C.color.copy(V).multiplyScalar(J),C.halfWidth.set(k.width*.5,0,0),C.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=C,S++}else if(k.isPointLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),C.distance=k.distance,C.decay=k.decay,k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=A,i.pointShadowMatrix[x]=k.shadow.matrix,b++}i.point[x]=C,x++}else if(k.isHemisphereLight){let C=t.get(k);C.skyColor.copy(k.color).multiplyScalar(J),C.groundColor.copy(k.groundColor).multiplyScalar(J),i.hemi[y]=C,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.sunLength!==u||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==g||R.numSpotMaps!==v)&&(i.sun.length=u,i.directional.length=m,i.spot.length=M,i.rectArea.length=S,i.point.length=x,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+v-L,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=L,R.sunLength=u,R.directionalLength=m,R.pointLength=x,R.spotLength=M,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=g,R.numSpotMaps=v,i.version=DT++)}function l(c,h){let f=0,d=0,u=0,p=0,_=0,m=0,x=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let y=c[M];if(y.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(y.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(y.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function l_(n){let t=new UT(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function FT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new l_(n),t.set(s,[a])):r>=o.length?(a=new l_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var OT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,BT=`uniform sampler2D shadow_pass;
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
}`,kT=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],zT=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],c_=new He,_c=new W,lm=new W;function HT(n,t,e){let i=new Cr,s=new bt,r=new bt,o=new nn,a=new vu,l=new Mu,c={},h=e.maxTextureSize,f={[Or]:On,[On]:Or,[Xe]:Xe},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:OT,fragmentShader:BT}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let p=new Me;p.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mo;let x=this.type;this.render=function(b,g,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===ex&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=mo);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),z=n.state;z.setBlending(js),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=x!==this.type;k&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=b.length;V<J;V++){let nt=b[V],A=nt.shadow;if(A===void 0){he("WebGLShadowMap:",nt,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let C=A.getFrameExtents();s.multiply(C),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,A.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||k===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===wa){if(nt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new wn(s.x,s.y,{format:zr,type:kn,minFilter:xi,magFilter:xi,generateMipmaps:!1}),A.map.texture.name=nt.name+".shadowMap",A.map.depthTexture=new Js(s.x,s.y,vi),A.map.depthTexture.name=nt.name+".shadowMapDepth",A.map.depthTexture.format=Is,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=gn,A.map.depthTexture.magFilter=gn}else nt.isPointLight?(A.map=new vc(s.x),A.map.depthTexture=new Nl(s.x,ls)):(A.map=new wn(s.x,s.y),A.map.depthTexture=new Js(s.x,s.y,ls)),A.map.depthTexture.name=nt.name+".shadowMap",A.map.depthTexture.format=Is,this.type===mo?(A.map.depthTexture.compareFunction=B?Zp:Yp,A.map.depthTexture.minFilter=xi,A.map.depthTexture.magFilter=xi):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=gn,A.map.depthTexture.magFilter=gn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let H=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();nt.isPointLight!==!0&&A.updateMatrices(nt,v);let F=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:v.layers;for(let q=0;q<H;q++){let Y=A.getCamera(q);if(nt.isPointLight){let Z=A.camera,it=A.matrix,ht=nt.distance||Z.far;ht!==Z.far&&(Z.far=ht,Z.updateProjectionMatrix()),_c.setFromMatrixPosition(nt.matrixWorld),Z.position.copy(_c),lm.copy(Z.position),lm.add(kT[q]),Z.up.copy(zT[q]),Z.lookAt(lm),Z.updateMatrixWorld(),it.makeTranslation(-_c.x,-_c.y,-_c.z),c_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),A._frustum.setFromProjectionMatrix(c_,Z.coordinateSystem,Z.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,q),n.clear();else{q===0&&(n.setRenderTarget(A.map),n.clear());let Z=A.getViewport(q);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(o)}i=A.getFrustum(q),y(g,v,Y,nt,F,this.type)}A.isPointLightShadow!==!0&&this.type===wa&&M(A,v),A.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(L,R,N)};function M(b,g){let v=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new wn(s.x,s.y,{format:zr,type:kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(g,null,v,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(g,null,v,u,_,null)}function S(b,g,v,L){let R=null,N=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(N!==void 0)R=N;else if(R=v.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let z=R.uuid,k=g.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let J=V[k];J===void 0&&(J=R.clone(),V[k]=J,g.addEventListener("dispose",E)),R=J}if(R.visible=g.visible,R.wireframe=g.wireframe,L===wa?R.side=g.shadowSide!==null?g.shadowSide:g.side:R.side=g.shadowSide!==null?g.shadowSide:f[g.side],R.alphaMap=g.alphaMap,R.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,R.map=g.map,R.clipShadows=g.clipShadows,R.clippingPlanes=g.clippingPlanes,R.clipIntersection=g.clipIntersection,R.displacementMap=g.displacementMap,R.displacementScale=g.displacementScale,R.displacementBias=g.displacementBias,R.wireframeLinewidth=g.wireframeLinewidth,R.linewidth=g.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=v}return R}function y(b,g,v,L,R,N){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&N===wa)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let V=t.update(b),J=b.material;if(Array.isArray(J)){let nt=V.groups;for(let A=0,C=nt.length;A<C;A++){let B=nt[A],H=J[B.materialIndex];if(H&&H.visible){let F=S(b,H,L,N);b.onBeforeShadow(n,b,g,v,V,F,B),n.renderBufferDirect(v,null,V,F,b,B),b.onAfterShadow(n,b,g,v,V,F,B)}}}else if(J.visible){let nt=S(b,J,L,N);b.onBeforeShadow(n,b,g,v,V,nt,null),n.renderBufferDirect(v,null,V,nt,b,null),b.onAfterShadow(n,b,g,v,V,nt,null)}}let k=b.children;for(let V=0,J=k.length;V<J;V++)y(k[V],g,v,L,R,N)}function E(b){b.target.removeEventListener("dispose",E);for(let v in c){let L=c[v],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function GT(n,t){function e(){let $=!1,mt=new nn,Rt=null,O=new nn(0,0,0,0);return{setMask:function(G){Rt!==G&&!$&&(n.colorMask(G,G,G,G),Rt=G)},setLocked:function(G){$=G},setClear:function(G,X,et,j,Mt){Mt===!0&&(G*=j,X*=j,et*=j),mt.set(G,X,et,j),O.equals(mt)===!1&&(n.clearColor(G,X,et,j),O.copy(mt))},reset:function(){$=!1,Rt=null,O.set(-1,0,0,0)}}}function i(){let $=!1,mt=!1,Rt=null,O=null,G=null;return{setReversed:function(X){if(mt!==X){let et=t.get("EXT_clip_control");X?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),mt=X;let j=G;G=null,this.setClear(j)}},getReversed:function(){return mt},setTest:function(X){X?ut(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(X){Rt!==X&&!$&&(n.depthMask(X),Rt=X)},setFunc:function(X){if(mt&&(X=Nx[X]),O!==X){switch(X){case Qh:n.depthFunc(n.NEVER);break;case tu:n.depthFunc(n.ALWAYS);break;case eu:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case nu:n.depthFunc(n.EQUAL);break;case iu:n.depthFunc(n.GEQUAL);break;case su:n.depthFunc(n.GREATER);break;case ru:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=X}},setLocked:function(X){$=X},setClear:function(X){G!==X&&(G=X,mt&&(X=1-X),n.clearDepth(X))},reset:function(){$=!1,Rt=null,O=null,G=null,mt=!1}}}function s(){let $=!1,mt=null,Rt=null,O=null,G=null,X=null,et=null,j=null,Mt=null;return{setTest:function(yt){$||(yt?ut(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(yt){mt!==yt&&!$&&(n.stencilMask(yt),mt=yt)},setFunc:function(yt,Tt,Wt){(Rt!==yt||O!==Tt||G!==Wt)&&(n.stencilFunc(yt,Tt,Wt),Rt=yt,O=Tt,G=Wt)},setOp:function(yt,Tt,Wt){(X!==yt||et!==Tt||j!==Wt)&&(n.stencilOp(yt,Tt,Wt),X=yt,et=Tt,j=Wt)},setLocked:function(yt){$=yt},setClear:function(yt){Mt!==yt&&(n.clearStencil(yt),Mt=yt)},reset:function(){$=!1,mt=null,Rt=null,O=null,G=null,X=null,et=null,j=null,Mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,p=[],_=null,m=!1,x=null,M=null,S=null,y=null,E=null,b=null,g=null,v=new Et(0,0,0),L=0,R=!1,N=null,z=null,k=null,V=null,J=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,C=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=C>=1):B.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=C>=2);let H=null,F={},q=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),Z=new nn().fromArray(q),it=new nn().fromArray(Y);function ht($,mt,Rt,O){let G=new Uint8Array(4),X=n.createTexture();n.bindTexture($,X),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<Rt;et++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(mt+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return X}let wt={};wt[n.TEXTURE_2D]=ht(n.TEXTURE_2D,n.TEXTURE_2D,1),wt[n.TEXTURE_CUBE_MAP]=ht(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),wt[n.TEXTURE_2D_ARRAY]=ht(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),wt[n.TEXTURE_3D]=ht(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(n.DEPTH_TEST),o.setFunc(ca),Ot(!1),ce(Up),ut(n.CULL_FACE),Lt(js);function ut($){h[$]!==!0&&(n.enable($),h[$]=!0)}function St($){h[$]!==!1&&(n.disable($),h[$]=!1)}function Gt($,mt){return $===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===mt&&d[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),d[n.DRAW_FRAMEBUFFER]=mt,d[n.READ_FRAMEBUFFER]=mt,!0):d[$]===mt?!1:(n.bindFramebuffer($,mt),d[$]=mt,!0)}function kt($){return $===n.FRAMEBUFFER&&($=n.DRAW_FRAMEBUFFER),d[$]||null}function jt($,mt){let Rt=p,O=!1;if($){Rt=u.get(mt),Rt===void 0&&(Rt=[],u.set(mt,Rt));let G=$.textures;if(Rt.length!==G.length||Rt[0]!==n.COLOR_ATTACHMENT0){for(let X=0,et=G.length;X<et;X++)Rt[X]=n.COLOR_ATTACHMENT0+X;Rt.length=G.length,O=!0}}else Rt[0]!==n.BACK&&(Rt[0]=n.BACK,O=!0);O&&n.drawBuffers(Rt)}function ne($){return _!==$?(n.useProgram($),_=$,!0):!1}let gt={[go]:n.FUNC_ADD,[ix]:n.FUNC_SUBTRACT,[sx]:n.FUNC_REVERSE_SUBTRACT};gt[rx]=n.MIN,gt[ox]=n.MAX;let Pt={[ax]:n.ZERO,[lx]:n.ONE,[cx]:n.SRC_COLOR,[Bp]:n.SRC_ALPHA,[mx]:n.SRC_ALPHA_SATURATE,[dx]:n.DST_COLOR,[ux]:n.DST_ALPHA,[hx]:n.ONE_MINUS_SRC_COLOR,[kp]:n.ONE_MINUS_SRC_ALPHA,[px]:n.ONE_MINUS_DST_COLOR,[fx]:n.ONE_MINUS_DST_ALPHA,[gx]:n.CONSTANT_COLOR,[xx]:n.ONE_MINUS_CONSTANT_COLOR,[_x]:n.CONSTANT_ALPHA,[yx]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt($,mt,Rt,O,G,X,et,j,Mt,yt){if($===js){m===!0&&(St(n.BLEND),m=!1);return}if(m===!1&&(ut(n.BLEND),m=!0),$!==nx){if($!==x||yt!==R){if((M!==go||E!==go)&&(n.blendEquation(n.FUNC_ADD),M=go,E=go),yt)switch($){case Br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case Fp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Op:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",$);break}else switch($){case Br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Fp:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Op:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",$);break}S=null,y=null,b=null,g=null,v.set(0,0,0),L=0,x=$,R=yt}return}G=G||mt,X=X||Rt,et=et||O,(mt!==M||G!==E)&&(n.blendEquationSeparate(gt[mt],gt[G]),M=mt,E=G),(Rt!==S||O!==y||X!==b||et!==g)&&(n.blendFuncSeparate(Pt[Rt],Pt[O],Pt[X],Pt[et]),S=Rt,y=O,b=X,g=et),(j.equals(v)===!1||Mt!==L)&&(n.blendColor(j.r,j.g,j.b,Mt),v.copy(j),L=Mt),x=$,R=!1}function Vt($,mt){$.side===Xe?St(n.CULL_FACE):ut(n.CULL_FACE);let Rt=$.side===On;mt&&(Rt=!Rt),Ot(Rt),$.blending===Br&&$.transparent===!1?Lt(js):Lt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let O=$.stencilWrite;a.setTest(O),O&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Qt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ut(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot($){N!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),N=$)}function ce($){$!==Qg?(ut(n.CULL_FACE),$!==z&&($===Up?n.cullFace(n.BACK):$===tx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),z=$}function $t($){$!==k&&(A&&n.lineWidth($),k=$)}function Qt($,mt,Rt){$?(ut(n.POLYGON_OFFSET_FILL),(V!==mt||J!==Rt)&&(V=mt,J=Rt,o.getReversed()&&(mt=-mt,Rt=-Rt),n.polygonOffset(mt,Rt))):St(n.POLYGON_OFFSET_FILL)}function ye($){$?ut(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Ce($){$===void 0&&($=n.TEXTURE0+nt-1),H!==$&&(n.activeTexture($),H=$)}function P($,mt,Rt){Rt===void 0&&(H===null?Rt=n.TEXTURE0+nt-1:Rt=H);let O=F[Rt];O===void 0&&(O={type:void 0,texture:void 0},F[Rt]=O),(O.type!==$||O.texture!==mt)&&(H!==Rt&&(n.activeTexture(Rt),H=Rt),n.bindTexture($,mt||wt[$]),O.type=$,O.texture=mt)}function vt(){let $=F[H];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ot(){try{n.compressedTexImage2D(...arguments)}catch($){de("WebGLState:",$)}}function At(){try{n.compressedTexImage3D(...arguments)}catch($){de("WebGLState:",$)}}function at(){try{n.texSubImage2D(...arguments)}catch($){de("WebGLState:",$)}}function Bt(){try{n.texSubImage3D(...arguments)}catch($){de("WebGLState:",$)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch($){de("WebGLState:",$)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch($){de("WebGLState:",$)}}function U(){try{n.texStorage2D(...arguments)}catch($){de("WebGLState:",$)}}function T(){try{n.texStorage3D(...arguments)}catch($){de("WebGLState:",$)}}function tt(){try{n.texImage2D(...arguments)}catch($){de("WebGLState:",$)}}function _t(){try{n.texImage3D(...arguments)}catch($){de("WebGLState:",$)}}function ft($){return f[$]!==void 0?f[$]:n.getParameter($)}function It($,mt){f[$]!==mt&&(n.pixelStorei($,mt),f[$]=mt)}function Dt($){Z.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Z.copy($))}function dt($){it.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),it.copy($))}function pt($,mt){let Rt=c.get(mt);Rt===void 0&&(Rt=new WeakMap,c.set(mt,Rt));let O=Rt.get($);O===void 0&&(O=n.getUniformBlockIndex(mt,$.name),n.uniformBlockBinding(mt,O,O),Rt.set($,O))}function Nt($,mt,Rt){let G=c.get(mt).get($);l[G]!==Rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,Rt),l[G]=Rt)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,F={},d={},l={},u=new WeakMap,p=[],_=null,m=!1,x=null,M=null,S=null,y=null,E=null,b=null,g=null,v=new Et(0,0,0),L=0,R=!1,N=null,z=null,k=null,V=null,J=null,Z.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:St,bindFramebuffer:Gt,getBoundFramebuffer:kt,drawBuffers:jt,useProgram:ne,setBlending:Lt,setMaterial:Vt,setFlipSided:Ot,setCullFace:ce,setLineWidth:$t,setPolygonOffset:Qt,setScissorTest:ye,activeTexture:Ce,bindTexture:P,unbindTexture:vt,compressedTexImage2D:ot,compressedTexImage3D:At,texImage2D:tt,texImage3D:_t,pixelStorei:It,getParameter:ft,updateUBOMapping:pt,uniformBlockBinding:Nt,texStorage2D:U,texStorage3D:T,texSubImage2D:at,texSubImage3D:Bt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Ft,scissor:Dt,viewport:dt,reset:Zt}}function VT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,f=new Set,d,u=new WeakMap,p=new Set,_=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(U,T){return m?new OffscreenCanvas(U,T):Al("canvas")}function M(U,T,tt){let _t=1,ft=Ft(U);if((ft.width>tt||ft.height>tt)&&(_t=tt/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let It=Math.floor(_t*ft.width),Dt=Math.floor(_t*ft.height);d===void 0&&(d=x(It,Dt));let dt=T?x(It,Dt):d;return dt.width=It,dt.height=Dt,dt.getContext("2d").drawImage(U,0,0,It,Dt),he("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+It+"x"+Dt+")."),dt}else return"data"in U&&he("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function S(U){return U.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function y(U){n.generateMipmap(U)}function E(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(U,T,tt,_t,ft,It=!1){if(U!==null){if(n[U]!==void 0)return n[U];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Dt;_t&&(Dt=t.get("EXT_texture_norm16"),Dt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===n.RED&&(tt===n.FLOAT&&(dt=n.R32F),tt===n.HALF_FLOAT&&(dt=n.R16F),tt===n.UNSIGNED_BYTE&&(dt=n.R8),tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.R16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.R8UI),tt===n.UNSIGNED_SHORT&&(dt=n.R16UI),tt===n.UNSIGNED_INT&&(dt=n.R32UI),tt===n.BYTE&&(dt=n.R8I),tt===n.SHORT&&(dt=n.R16I),tt===n.INT&&(dt=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(dt=n.RG32F),tt===n.HALF_FLOAT&&(dt=n.RG16F),tt===n.UNSIGNED_BYTE&&(dt=n.RG8),tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RG16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RG8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RG16UI),tt===n.UNSIGNED_INT&&(dt=n.RG32UI),tt===n.BYTE&&(dt=n.RG8I),tt===n.SHORT&&(dt=n.RG16I),tt===n.INT&&(dt=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),tt===n.UNSIGNED_INT&&(dt=n.RGB32UI),tt===n.BYTE&&(dt=n.RGB8I),tt===n.SHORT&&(dt=n.RGB16I),tt===n.INT&&(dt=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),tt===n.UNSIGNED_INT&&(dt=n.RGBA32UI),tt===n.BYTE&&(dt=n.RGBA8I),tt===n.SHORT&&(dt=n.RGBA16I),tt===n.INT&&(dt=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGB16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),T===n.RGBA){let pt=It?Tl:Le.getTransfer(ft);tt===n.FLOAT&&(dt=n.RGBA32F),tt===n.HALF_FLOAT&&(dt=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(dt=pt===We?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGBA16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function g(U,T){let tt;return U?T===null||T===ls||T===yo?tt=n.DEPTH24_STENCIL8:T===vi?tt=n.DEPTH32F_STENCIL8:T===Ea&&(tt=n.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ls||T===yo?tt=n.DEPTH_COMPONENT24:T===vi?tt=n.DEPTH_COMPONENT32F:T===Ea&&(tt=n.DEPTH_COMPONENT16),tt}function v(U,T){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==gn&&U.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function L(U){let T=new WeakRef(U);i.get(U).__ref=T,p.add(T),_.register(U,T,T)}function R(U){let T=i.get(U).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function N(U){k(U.target)}function z(U){V(U.target)}function k(U){U.removeEventListener("dispose",N),R(U),nt(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function V(U){U.removeEventListener("dispose",z),R(U),C(U)}function J(){for(let U of p){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):k(T))}p.clear(),f.clear()}function nt(U){let T=i.get(U);if(T.__webglInit===void 0)return;let tt=U.source,_t=u.get(tt);if(_t){let ft=_t[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(U),Object.keys(_t).length===0&&u.delete(tt)}i.remove(U)}function A(U){let T=i.get(U);n.deleteTexture(T.__webglTexture);let tt=U.source,_t=u.get(tt);delete _t[T.__cacheKey],o.memory.textures--}function C(U){let T=i.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=U.depthTexture;if(tt&&tt.renderTarget===U&&k(tt),U.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let It=0;It<T.__webglFramebuffer[ft].length;It++)n.deleteFramebuffer(T.__webglFramebuffer[ft][It]);else n.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[ft]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=U.textures;for(let ft=0,It=_t.length;ft<It;ft++){let Dt=i.get(_t[ft]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),o.memory.textures--),i.remove(_t[ft])}i.remove(U)}let B=0;function H(){B=0}function F(){return B}function q(U){B=U}function Y(){let U=B;return U>=s.maxTextures&&he("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,U}function Z(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function it(U,T){let tt=i.get(U);if(U.isVideoTexture&&Bt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&tt.__version!==U.version){let _t=U.image;if(_t===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(tt,U,T);return}}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function ht(U,T){let tt=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){Lt(tt,U,T);return}else U.isExternalTexture&&(tt.__webglTexture=U.sourceTexture?U.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function wt(U,T){let tt=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&tt.__version!==U.version){Lt(tt,U,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function ut(U,T){let tt=i.get(U);if(U.version>0&&tt.__version!==U.version){Vt(tt,U,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}let St={[Ar]:n.REPEAT,[Rs]:n.CLAMP_TO_EDGE,[ou]:n.MIRRORED_REPEAT},Gt={[gn]:n.NEAREST,[Du]:n.NEAREST_MIPMAP_NEAREST,[Hp]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[bx]:n.LINEAR_MIPMAP_NEAREST,[_o]:n.LINEAR_MIPMAP_LINEAR},kt={[Tx]:n.NEVER,[Jp]:n.ALWAYS,[Ax]:n.LESS,[Yp]:n.LEQUAL,[Rx]:n.EQUAL,[Zp]:n.GEQUAL,[Cx]:n.GREATER,[Ix]:n.NOTEQUAL};function jt(U,T){let tt=T.magFilter,_t=T.minFilter;if(T.type===vi&&T.format!==Is&&T.format!==Us&&t.has("OES_texture_float_linear")===!1&&((tt!==gn||_t!==gn&&_t!==Du)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=gn,_t=_t!==gn&&_t!==xi&&T.mipmaps.length>0?Du:gn),n.texParameteri(U,n.TEXTURE_WRAP_S,St[T.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,St[T.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,St[T.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,Gt[tt]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,Gt[_t]),T.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Hp&&T.minFilter!==_o||T.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(U,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ne(U,T){let tt=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",N),L(T));let _t=T.source,ft=u.get(_t);ft===void 0&&(ft={},u.set(_t,ft));let It=Z(T);if(It!==U.__cacheKey){ft[It]===void 0&&(ft[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ft[It].usedTimes++;let Dt=ft[U.__cacheKey];Dt!==void 0&&(ft[U.__cacheKey].usedTimes--,Dt.usedTimes===0&&A(T)),U.__cacheKey=It,U.__webglTexture=ft[It].texture}return tt}function gt(U,T,tt){return Math.floor(Math.floor(U/tt)/T)}function Pt(U,T,tt,_t){let It=U.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,_t,T.data);else{It.sort((Zt,$)=>Zt.start-$.start);let Dt=0;for(let Zt=1;Zt<It.length;Zt++){let $=It[Dt],mt=It[Zt],Rt=$.start+$.count,O=gt(mt.start,T.width,4),G=gt($.start,T.width,4);mt.start<=Rt+1&&O===G&&gt(mt.start+mt.count-1,T.width,4)===O?$.count=Math.max($.count,mt.start+mt.count-$.start):(++Dt,It[Dt]=mt)}It.length=Dt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Zt=0,$=It.length;Zt<$;Zt++){let mt=It[Zt],Rt=Math.floor(mt.start/4),O=Math.ceil(mt.count/4),G=Rt%T.width,X=Math.floor(Rt/T.width),et=O,j=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,G),e.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,G,X,et,j,tt,_t,T.data)}U.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Lt(U,T,tt){let _t=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=n.TEXTURE_3D);let ft=ne(U,T),It=T.source;e.bindTexture(_t,U.__webglTexture,n.TEXTURE0+tt);let Dt=i.get(It);if(It.version!==Dt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let j=Le.getPrimaries(Le.workingColorSpace),Mt=T.colorSpace===tr?null:Le.getPrimaries(T.colorSpace),yt=T.colorSpace===tr||j===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=M(T.image,!1,s.maxTextureSize);pt=xt(T,pt);let Nt=r.convert(T.format,T.colorSpace),Zt=r.convert(T.type),$=b(T.internalFormat,Nt,Zt,T.normalized,T.colorSpace,T.isVideoTexture);jt(_t,T);let mt,Rt=T.mipmaps,O=T.isVideoTexture!==!0,G=Dt.__version===void 0||ft===!0,X=It.dataReady,et=v(T,pt);if(T.isDepthTexture)$=g(T.format===Us,T.type),G&&(O?e.texStorage2D(n.TEXTURE_2D,1,$,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,$,pt.width,pt.height,0,Nt,Zt,null));else if(T.isDataTexture)if(Rt.length>0){O&&G&&e.texStorage2D(n.TEXTURE_2D,et,$,Rt[0].width,Rt[0].height);for(let j=0,Mt=Rt.length;j<Mt;j++)mt=Rt[j],O?X&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,Zt,mt.data):e.texImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,Nt,Zt,mt.data);T.generateMipmaps=!1}else O?(G&&e.texStorage2D(n.TEXTURE_2D,et,$,pt.width,pt.height),X&&Pt(T,pt,Nt,Zt)):e.texImage2D(n.TEXTURE_2D,0,$,pt.width,pt.height,0,Nt,Zt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,$,Rt[0].width,Rt[0].height,pt.depth);for(let j=0,Mt=Rt.length;j<Mt;j++)if(mt=Rt[j],T.format!==cs)if(Nt!==null)if(O){if(X)if(T.layerUpdates.size>0){let yt=om(mt.width,mt.height,T.format,T.type);for(let Tt of T.layerUpdates){let Wt=mt.data.subarray(Tt*yt/mt.data.BYTES_PER_ELEMENT,(Tt+1)*yt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Tt,mt.width,mt.height,1,Nt,Wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Nt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,$,mt.width,mt.height,pt.depth,0,mt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Nt,Zt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,$,mt.width,mt.height,pt.depth,0,Nt,Zt,mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&G&&e.texStorage2D(n.TEXTURE_2D,et,$,Rt[0].width,Rt[0].height);for(let j=0,Mt=Rt.length;j<Mt;j++)mt=Rt[j],T.format!==cs?Nt!==null?O?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,mt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?X&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,Zt,mt.data):e.texImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,Nt,Zt,mt.data)}else if(T.isDataArrayTexture)if(O){if(G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,$,pt.width,pt.height,pt.depth),X)if(T.layerUpdates.size>0){let j=om(pt.width,pt.height,T.format,T.type);for(let Mt of T.layerUpdates){let yt=pt.data.subarray(Mt*j/pt.data.BYTES_PER_ELEMENT,(Mt+1)*j/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,pt.width,pt.height,1,Nt,Zt,yt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Zt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$,pt.width,pt.height,pt.depth,0,Nt,Zt,pt.data);else if(T.isData3DTexture)O?(G&&e.texStorage3D(n.TEXTURE_3D,et,$,pt.width,pt.height,pt.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Zt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,$,pt.width,pt.height,pt.depth,0,Nt,Zt,pt.data);else if(T.isFramebufferTexture){if(G)if(O)e.texStorage2D(n.TEXTURE_2D,et,$,pt.width,pt.height);else{let j=pt.width,Mt=pt.height;for(let yt=0;yt<et;yt++)e.texImage2D(n.TEXTURE_2D,yt,$,j,Mt,0,Nt,Zt,null),j>>=1,Mt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==j){j.appendChild(pt),f.add(T),j.onpaint=Wt=>{let Ie=Wt.changedElements;for(let Sn of f)Ie.includes(Sn.image)&&(Sn.needsUpdate=!0)},j.requestPaint();return}let Mt;try{Mt=j.getElementImageDefaultSize(pt)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;j.requestPaint();return}let yt=Math.ceil(Mt.width),Tt=Math.ceil(Mt.height);if(yt===0||Tt===0)return;(G||U.__width!==yt||U.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,yt,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),U.__width=yt,U.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,pt,{width:yt,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(O&&G){let j=Ft(Rt[0]);e.texStorage2D(n.TEXTURE_2D,et,$,j.width,j.height)}for(let j=0,Mt=Rt.length;j<Mt;j++)mt=Rt[j],O?X&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Nt,Zt,mt):e.texImage2D(n.TEXTURE_2D,j,$,Nt,Zt,mt);T.generateMipmaps=!1}else if(O){if(G){let j=Ft(pt);e.texStorage2D(n.TEXTURE_2D,et,$,j.width,j.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Zt,pt)}else e.texImage2D(n.TEXTURE_2D,0,$,Nt,Zt,pt);S(T)&&T.mipmapsAutoUpdate===!0&&y(_t),Dt.__version=It.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Vt(U,T,tt){if(T.image.length!==6)return;let _t=ne(U,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+tt);let It=i.get(ft);if(ft.version!==It.__version||_t===!0){e.activeTexture(n.TEXTURE0+tt);let Dt=Le.getPrimaries(Le.workingColorSpace),dt=T.colorSpace===tr?null:Le.getPrimaries(T.colorSpace),pt=T.colorSpace===tr||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Zt=T.image[0]&&T.image[0].isDataTexture,$=[];for(let Tt=0;Tt<6;Tt++)!Nt&&!Zt?$[Tt]=M(T.image[Tt],!0,s.maxCubemapSize):$[Tt]=Zt?T.image[Tt].image:T.image[Tt],$[Tt]=xt(T,$[Tt]);let mt=$[0],Rt=r.convert(T.format,T.colorSpace),O=r.convert(T.type),G=b(T.internalFormat,Rt,O,T.normalized,T.colorSpace),X=T.isVideoTexture!==!0,et=It.__version===void 0||_t===!0,j=ft.dataReady,Mt=v(T,mt);jt(n.TEXTURE_CUBE_MAP,T);let yt;if(T.isDepthTexture){if(G=g(T.format===Us,T.type),et)if(X)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,mt.width,mt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,mt.width,mt.height,0,Rt,O,null)}else if(Nt){X&&et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,G,mt.width,mt.height);for(let Tt=0;Tt<6;Tt++){yt=$[Tt].mipmaps;for(let Wt=0;Wt<yt.length;Wt++){let Ie=yt[Wt];T.format!==cs?Rt!==null?X?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,0,0,Ie.width,Ie.height,Rt,Ie.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,G,Ie.width,Ie.height,0,Ie.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,0,0,Ie.width,Ie.height,Rt,O,Ie.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,G,Ie.width,Ie.height,0,Rt,O,Ie.data)}}}else{if(yt=T.mipmaps,X&&et){yt.length>0&&Mt++;let Tt=Ft($[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,G,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Zt){X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,$[Tt].width,$[Tt].height,Rt,O,$[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,$[Tt].width,$[Tt].height,0,Rt,O,$[Tt].data);for(let Wt=0;Wt<yt.length;Wt++){let Sn=yt[Wt].image[Tt].image;X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,0,0,Sn.width,Sn.height,Rt,O,Sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,G,Sn.width,Sn.height,0,Rt,O,Sn.data)}}else{X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Rt,O,$[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,Rt,O,$[Tt]);for(let Wt=0;Wt<yt.length;Wt++){let Ie=yt[Wt];X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,0,0,Rt,O,Ie.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,G,Rt,O,Ie.image[Tt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),It.__version=ft.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Ot(U,T,tt,_t,ft,It){let Dt=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),pt=b(tt.internalFormat,Dt,dt,tt.normalized,tt.colorSpace),Nt=i.get(T),Zt=i.get(tt);if(Zt.__renderTarget=T,!Nt.__hasExternalTextures){let $=Math.max(1,T.width>>It),mt=Math.max(1,T.height>>It);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,It,pt,$,mt,T.depth,0,Dt,dt,null):e.texImage2D(ft,It,pt,$,mt,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,U),at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ft,Zt.__webglTexture,0,At(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ft,Zt.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(U,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,U),T.depthBuffer){let _t=T.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,It=g(T.stencilBuffer,ft),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),It,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,U)}else{let _t=T.textures;for(let ft=0;ft<_t.length;ft++){let It=_t[ft],Dt=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),pt=b(It.internalFormat,Dt,dt,It.normalized,It.colorSpace);at(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),pt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(U,T,tt){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(T.depthTexture);ft.__renderTarget=T;let It=_t?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||It.width!==T.width||It.height!==T.height)&&(It.width=T.width,It.height=T.height,T.depthTexture.needsUpdate=!0),_t?ut(T.depthTexture,0):it(T.depthTexture,0);let Dt=ft.__webglTexture,dt=At(T),pt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Nt=T.depthTexture.format===Us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Is)at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else if(T.depthTexture.format===Us)at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(U){let T=i.get(U),tt=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let _t=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=_t}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let _t=0;_t<6;_t++)$t(T.__webglFramebuffer[_t],U,_t);else U.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],U,0):$t(T.__webglFramebuffer,U,0);else if(tt){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=n.createRenderbuffer(),ce(T.__webglDepthbuffer[_t],U,!1);else{let ft=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,It)}}else if(U.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ce(T.__webglDepthbuffer,U,!1);else{let ft=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(U,T,tt){let _t=i.get(U);T!==void 0&&Ot(_t.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Qt(U)}function Ce(U){let T=U.texture,tt=i.get(U),_t=i.get(T);U.addEventListener("dispose",z),L(U);let ft=U.textures,It=U.isWebGLCubeRenderTarget===!0,Dt=ft.length>1;if(Dt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=T.version,o.memory.textures++),It){tt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){tt.__webglFramebuffer[dt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)tt.__webglFramebuffer[dt][pt]=n.createFramebuffer()}else tt.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)tt.__webglFramebuffer[dt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,pt=ft.length;dt<pt;dt++){let Nt=i.get(ft[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&at(U)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let pt=ft[dt];tt.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[dt]);let Nt=r.convert(pt.format,pt.colorSpace),Zt=r.convert(pt.type),$=b(pt.internalFormat,Nt,Zt,pt.normalized,pt.colorSpace,U.isXRRenderTarget===!0),mt=At(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,$,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(tt.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),jt(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(tt.__webglFramebuffer[dt][pt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Ot(tt.__webglFramebuffer[dt],U,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let dt=0,pt=ft.length;dt<pt;dt++){let Nt=ft[dt],Zt=i.get(Nt),$=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&($=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,Zt.__webglTexture),jt($,Nt),Ot(tt.__webglFramebuffer,U,Nt,n.COLOR_ATTACHMENT0+dt,$,0),S(Nt)&&y($)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(dt=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,_t.__webglTexture),jt(dt,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(tt.__webglFramebuffer[pt],U,T,n.COLOR_ATTACHMENT0,dt,pt);else Ot(tt.__webglFramebuffer,U,T,n.COLOR_ATTACHMENT0,dt,0);S(T)?y(dt):T.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}U.depthBuffer&&Qt(U)}function P(U){let T=U.textures;for(let tt=0,_t=T.length;tt<_t;tt++){let ft=T[tt];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let It=E(U),Dt=i.get(ft).__webglTexture;e.bindTexture(It,Dt),y(It),e.unbindTexture()}}}let vt=[];function ot(U){if(U.samples>0){if(at(U)===!1){let T=U.textures,tt=U.width,_t=U.height,ft=n.COLOR_BUFFER_BIT,It=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(U),dt=T.length>1;if(dt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let Zt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,tt,_t,0,0,tt,_t,ft,n.NEAREST),l===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+Nt),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&vt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let Zt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let T=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function At(U){return Math.min(s.maxSamples,U.samples)}function at(U){let T=i.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function xt(U,T){let tt=U.colorSpace,_t=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||tt!==El&&tt!==tr&&(Le.getTransfer(tt)===We?(_t!==cs||ft!==Pi)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",tt)),T}function Ft(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.getTextureUnits=F,this.setTextureUnits=q,this.setTexture2D=it,this.setTexture2DArray=ht,this.setTexture3D=wt,this.setTextureCube=ut,this.rebindTextures=ye,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=at,this.dispose=J}function WT(n,t){function e(i,s=tr){let r,o=Le.getTransfer(s);if(i===Pi)return n.UNSIGNED_BYTE;if(i===Uu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Gp)return n.BYTE;if(i===Vp)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===Nu)return n.INT;if(i===ls)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===$p)return n.ALPHA;if(i===qp)return n.RGB;if(i===cs)return n.RGBA;if(i===Is)return n.DEPTH_COMPONENT;if(i===Us)return n.DEPTH_STENCIL;if(i===Ou)return n.RED;if(i===Bu)return n.RED_INTEGER;if(i===zr)return n.RG;if(i===ku)return n.RG_INTEGER;if(i===zu)return n.RGBA_INTEGER;if(i===uc||i===fc||i===dc||i===pc)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===dc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hu||i===Gu||i===Vu||i===Wu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Hu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Gu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xu||i===$u||i===qu||i===Yu||i===Zu||i===mc||i===Ju)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xu||i===$u)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===qu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Yu)return r.COMPRESSED_R11_EAC;if(i===Zu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===mc)return r.COMPRESSED_RG11_EAC;if(i===Ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ku||i===ju||i===Qu||i===tf||i===ef||i===nf||i===sf||i===rf||i===of||i===af||i===lf||i===cf||i===hf||i===uf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ku)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ju)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ef)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===of)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===af)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===lf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ff||i===df||i===pf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ff)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===df)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===mf||i===gf||i===gc||i===xf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===mf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===gf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var XT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$T=`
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

}`,gm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ul(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yn({vertexShader:XT,fragmentShader:$T,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xm=class extends Ps{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new gm,x={},M=e.getContextAttributes(),S=null,y=null,E=[],b=[],g=new bt,v=null,L=null,R=new ai;R.viewport=new nn;let N=new ai;N.viewport=new nn;let z=[R,N],k=new Lu,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=E[Z];return it===void 0&&(it=new da,E[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=E[Z];return it===void 0&&(it=new da,E[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=E[Z];return it===void 0&&(it=new da,E[Z]=it),it.getHandSpace()};function nt(Z){let it=b.indexOf(Z.inputSource);if(it===-1)return;let ht=E[it];ht!==void 0&&(ht.update(Z.inputSource,Z.frame,c||o),ht.dispatchEvent({type:Z.type,data:Z.inputSource}))}function A(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",C);for(let Z=0;Z<E.length;Z++){let it=b[Z];it!==null&&(b[Z]=null,E[Z].disconnect(it))}V=null,J=null,m.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(g.width,g.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",A),s.addEventListener("inputsourceschange",C),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(g),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ht=null,wt=null,ut=null;M.depth&&(ut=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ht=M.stencil?Us:Is,wt=M.stencil?yo:ls);let St={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new wn(d.textureWidth,d.textureHeight,{format:cs,type:Pi,depthTexture:new Js(d.textureWidth,d.textureHeight,wt,void 0,void 0,void 0,void 0,void 0,void 0,ht),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ht={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ht),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new wn(u.framebufferWidth,u.framebufferHeight,{format:cs,type:Pi,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function C(Z){for(let it=0;it<Z.removed.length;it++){let ht=Z.removed[it],wt=b.indexOf(ht);wt>=0&&(b[wt]=null,E[wt].disconnect(ht))}for(let it=0;it<Z.added.length;it++){let ht=Z.added[it],wt=b.indexOf(ht);if(wt===-1){for(let St=0;St<E.length;St++)if(St>=b.length){b.push(ht),wt=St;break}else if(b[St]===null){b[St]=ht,wt=St;break}if(wt===-1)break}let ut=E[wt];ut&&ut.connect(ht)}}function B(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,ht=Z.far;m.texture!==null&&(m.depthNear>0&&(it=m.depthNear),m.depthFar>0&&(ht=m.depthFar)),k.near=N.near=R.near=it,k.far=N.far=R.far=ht,(V!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,J=k.far),k.layers.mask=Z.layers.mask|6,R.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let wt=Z.parent,ut=k.cameras;B(k,wt);for(let St=0;St<ut.length;St++)B(ut[St],wt);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,k,wt)};function H(Z,it,ht){ht===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(ht.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ro*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return x[Z]};let F=null;function q(Z,it){if(h=it.getViewerPose(c||o),p=it,h!==null){let ht=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let wt=!1;ht.length!==k.cameras.length&&(k.cameras.length=0,wt=!0);for(let kt=0;kt<ht.length;kt++){let jt=ht[kt],ne=null;if(u!==null)ne=u.getViewport(jt);else{let Pt=f.getViewSubImage(d,jt);ne=Pt.viewport,kt===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(y))}let gt=z[kt];gt===void 0&&(gt=new ai,gt.layers.enable(kt),gt.viewport=new nn,z[kt]=gt),gt.matrix.fromArray(jt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(jt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ne.x,ne.y,ne.width,ne.height),kt===0&&(k.matrix.copy(gt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),wt===!0&&k.cameras.push(gt)}let ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let kt=f.getDepthInformation(ht[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(ut&&ut.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let kt=0;kt<ht.length;kt++){let jt=ht[kt].camera;if(jt){let ne=x[jt];ne||(ne=new Ul,x[jt]=ne);let gt=f.getCameraImage(jt);ne.sourceTexture=gt}}}}for(let ht=0;ht<E.length;ht++){let wt=b[ht],ut=E[ht];wt!==null&&ut!==void 0&&ut.update(wt,it,c||o)}F&&F(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),p=null}let Y=new h_;Y.setAnimationLoop(q),this.setAnimationLoop=function(Z){F=Z},this.dispose=function(){}}},qT=new He,v_=new _e;v_.set(-1,0,0,0,1,0,0,0,1);function YT(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,im(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,S,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&u(m,x,y)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,S):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===On&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===On&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),S=M.envMap,y=M.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(qT.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(v_),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,S){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=S*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ZT(n,t,e,i){let s={},r={};function o(M,S){let y=S.program;i.uniformBlockBinding(M,y,s[M.id])}function a(M,S){let y=s[M.id];y===void 0&&(p(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",m));let E=S.program;i.updateUBOMapping(M,E);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let S=n.createBuffer(),y=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],y=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,g=y.length;b<g;b++){let v=y[b];if(Array.isArray(v))for(let L=0,R=v.length;L<R;L++)h(v[L],b,L,E);else h(v,b,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,S,y,E){if(d(M,S,y,E)===!0){let b=M.__offset,g=M.value;if(Array.isArray(g)){let v=0;for(let L=0;L<g.length;L++){let R=g[L],N=_(R,!0);f(R,M.__data,v),v+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else f(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function f(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function d(M,S,y,E){let b=M.value,g=S+"_"+y;if(Array.isArray(b)){E[g]===void 0&&(E[g]=[]);let v=E[g],L=!1;for(let R=0;R<b.length;R++)u(b[R],v,R)===!0&&(L=!0);return L}return u(b,E,g)}function u(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),!0;{let E=S[y];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return S[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){let S=M.uniforms,y=0,E=16;for(let g=0,v=S.length;g<v;g++){let L=Array.isArray(S[g])?S[g]:[S[g]];for(let R=0,N=L.length;R<N;R++){let z=L[R],k=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(S[g])||Array.isArray(z.value),J=y;for(let A=0,C=k.length;A<C;A++){let B=k[A],H=_(B,V),F=y%E,q=F%H.boundary,Y=F+q;y+=q,Y!==0&&E-Y<H.storage&&(y+=E-Y),A===0&&(J=y),y+=H.storage}let nt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new nt((y-J)/Float32Array.BYTES_PER_ELEMENT),z.__offset=J}}let b=y%E;return b>0&&(y+=E-b),M.__size=y,M.__cache={},this}function _(M,S){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):he("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(M){let S=M.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var JT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Fs=null;function KT(){return Fs===null&&(Fs=new Ll(JT,16,16,zr,kn),Fs.name="DFG_LUT",Fs.minFilter=xi,Fs.magFilter=xi,Fs.wrapS=Rs,Fs.wrapT=Rs,Fs.generateMipmaps=!1,Fs.needsUpdate=!0),Fs}var Sf=class{constructor(t={}){let{canvas:e=Px(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=u,m=new Set([zu,ku,Bu]),x=new Set([Pi,ls,Ea,yo,Uu,Fu]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,b=null,g=[],v=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,z=null,k=null,V=null,J=null;this._outputColorSpace=Cn;let nt=0,A=0,C=null,B=-1,H=null,F=new nn,q=new nn,Y=null,Z=new Et(0),it=0,ht=e.width,wt=e.height,ut=1,St=null,Gt=null,kt=new nn(0,0,ht,wt),jt=new nn(0,0,ht,wt),ne=!1,gt=new Cr,Pt=new uu,Lt=!1,Vt=!1,Ot=new He,ce=new W,$t=new nn,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Ce(){return C===null?ut:1}let P=i;function vt(I,Q){return e.getContext(I,Q)}let ot,At,at,Bt,xt,Ft,U,T,tt,_t,ft,It,Dt,dt,pt,Nt,Zt,$,mt,Rt,O,G,X;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){let Q="webgl2";if(P=vt(Q,I),P===null)throw vt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(I){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),de("WebGLRenderer: "+I.message),I}function et(){ot=new lE(P),ot.init(),O=new WT(P,ot),At=new Kw(P,ot,t,O),at=new GT(P,ot),At.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),k=P.createFramebuffer(),V=P.createFramebuffer(),J=P.createFramebuffer(),Bt=new uE(P),xt=new RT,Ft=new VT(P,ot,at,xt,At,O,Bt),U=new aE(R),T=new hb(P),G=new Zw(P,T),tt=new cE(P,T,Bt,G),_t=new dE(P,tt,T,G,Bt),$=new fE(P,At,Ft),pt=new jw(xt),ft=new AT(R,U,ot,At,G,pt),It=new YT(R,xt),Dt=new IT,dt=new FT(ot),Zt=new Yw(R,U,at,_t,p,l),Nt=new HT(R,_t,At),X=new ZT(P,Bt,At,at),mt=new Jw(P,ot,Bt),Rt=new hE(P,ot,Bt),Bt.programs=ft.programs,R.capabilities=At,R.extensions=ot,R.properties=xt,R.renderLists=Dt,R.shadowMap=Nt,R.state=at,R.info=Bt}_!==Pi&&(L=new mE(_,e.width,e.height,a,s,r));let j=new xm(R,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ut},this.setPixelRatio=function(I){I===void 0||I===ut||(ut=I,this.setSize(ht,wt,!1))},this.getSize=function(I){return I.set(ht,wt)},this.setSize=function(I,Q,lt=!0){if(j.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}ht=I,wt=Q,e.width=Math.floor(I*ut),e.height=Math.floor(Q*ut),lt===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(ht*ut,wt*ut).floor()},this.setDrawingBufferSize=function(I,Q,lt){ht=I,wt=Q,ut=lt,e.width=Math.floor(I*lt),e.height=Math.floor(Q*lt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.setEffects=function(I){if(_===Pi){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Q=0;Q<I.length;Q++)if(I[Q].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,Q,lt,st){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,Q,lt,st),at.viewport(F.copy(kt).multiplyScalar(Ce()).round())},this.getScissor=function(I){return I.copy(jt)},this.setScissor=function(I,Q,lt,st){I.isVector4?jt.set(I.x,I.y,I.z,I.w):jt.set(I,Q,lt,st),at.scissor(q.copy(jt).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(I){at.setScissorTest(ne=I)},this.setOpaqueSort=function(I){St=I},this.setTransparentSort=function(I){Gt=I},this.getClearColor=function(I){return I.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,lt=!0){let st=0;if(I){let rt=!1;if(C!==null){let zt=C.texture.format;rt=m.has(zt)}if(rt){let zt=C.texture.type,te=x.has(zt),Ht=Zt.getClearColor(),Yt=Zt.getClearAlpha(),le=Ht.r,xe=Ht.g,Fe=Ht.b;te?(M[0]=le,M[1]=xe,M[2]=Fe,M[3]=Yt,P.clearBufferuiv(P.COLOR,0,M)):(S[0]=le,S[1]=xe,S[2]=Fe,S[3]=Yt,P.clearBufferiv(P.COLOR,0,S))}else st|=P.COLOR_BUFFER_BIT}Q&&(st|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),z=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),Zt.dispose(),Dt.dispose(),dt.dispose(),Ft.dispose(),xt.dispose(),U.dispose(),_t.dispose(),tt.dispose(),G.dispose(),X.dispose(),ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",Mr),j.removeEventListener("sessionend",ts),fe.stop()};function Mt(I){I.preventDefault(),Rl("WebGLRenderer: Context Lost."),N=!0}function yt(){Rl("WebGLRenderer: Context Restored."),N=!1;let I=Bt.autoReset,Q=Nt.enabled,lt=Nt.autoUpdate,st=Nt.needsUpdate,rt=Nt.type;et(),Bt.autoReset=I,Nt.enabled=Q,Nt.autoUpdate=lt,Nt.needsUpdate=st,Nt.type=rt}function Tt(I){de("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Wt(I){let Q=I.target;Q.removeEventListener("dispose",Wt),Ie(Q)}function Ie(I){Sn(I),xt.remove(I)}function Sn(I){let Q=xt.get(I).programs;Q!==void 0&&(Q.forEach(function(lt){ft.releaseProgram(lt)}),(I.isShaderMaterial||I.isNodeMaterial)&&ft.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,lt,st,rt,zt){Q===null&&(Q=Qt);let te=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ht=Yd(I,Q,lt,st,rt);at.setMaterial(st,te);let Yt=lt.index,le=1;if(st.wireframe===!0){if(Yt=tt.getWireframeAttribute(lt),Yt===void 0)return;le=2}let xe=lt.drawRange,Fe=lt.attributes.position,re=xe.start*le,Pe=(xe.start+xe.count)*le;zt!==null&&(re=Math.max(re,zt.start*le),Pe=Math.min(Pe,(zt.start+zt.count)*le)),Yt!==null?(re=Math.max(re,0),Pe=Math.min(Pe,Yt.count)):Fe!=null&&(re=Math.max(re,0),Pe=Math.min(Pe,Fe.count));let Mn=Pe-re;if(Mn<0||Mn===1/0)return;G.setup(rt,st,Ht,lt,Yt);let ln,en=mt;if(Yt!==null&&(ln=T.get(Yt),en=Rt,en.setIndex(ln)),rt.isMesh)st.wireframe===!0?(at.setLineWidth(st.wireframeLinewidth*Ce()),en.setMode(P.LINES)):en.setMode(P.TRIANGLES);else if(rt.isLine){let ii=st.linewidth;ii===void 0&&(ii=1),at.setLineWidth(ii*Ce()),rt.isLineSegments?en.setMode(P.LINES):rt.isLineLoop?en.setMode(P.LINE_LOOP):en.setMode(P.LINE_STRIP)}else rt.isPoints?en.setMode(P.POINTS):rt.isSprite&&en.setMode(P.TRIANGLES);if(rt.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))en.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let ii=rt._multiDrawStarts,ee=rt._multiDrawCounts,mi=rt._multiDrawCount,qe=Yt?T.get(Yt).bytesPerElement:1,jr=xt.get(st).currentProgram.getUniforms();for(let si=0;si<mi;si++)jr.setValue(P,"_gl_DrawID",si),en.render(ii[si]/qe,ee[si])}else if(rt.isInstancedMesh)en.renderInstances(re,Mn,rt.count);else if(lt.isInstancedBufferGeometry){let ii=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,ee=Math.min(lt.instanceCount,ii);en.renderInstances(re,Mn,ee)}else en.render(re,Mn)};function bs(I,Q,lt,st){z!==null&&I.isNodeMaterial&&z.setObject(st,I),Lt===!0&&pt.setState(I,lt,!1),I.transparent===!0&&I.side===Xe&&I.forceSinglePass===!1?(I.side=On,I.needsUpdate=!0,Ti(I,Q,st),I.side=Or,I.needsUpdate=!0,Ti(I,Q,st),I.side=Xe):Ti(I,Q,st)}this.compile=function(I,Q,lt=null){lt===null&&(lt=I),z!==null&&z.renderStart(I,Q,lt),b=dt.get(lt),b.init(Q),v.push(b),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),I!==lt&&I.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Lt=pt.init(this.clippingPlanes,Vt),Lt===!0&&pt.setGlobalState(this.clippingPlanes,Q),z!==null&&Nt.render(b.state.shadowsArray,lt,Q);let st=new Set;return I.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let zt=rt.material;if(zt)if(Array.isArray(zt))for(let te=0;te<zt.length;te++){let Ht=zt[te];bs(Ht,lt,Q,rt),st.add(Ht)}else bs(zt,lt,Q,rt),st.add(zt)}),b=v.pop(),z!==null&&z.renderEnd(),st},this.compileAsync=function(I,Q,lt=null){let st=this.compile(I,Q,lt);return new Promise(rt=>{function zt(){if(st.forEach(function(te){let Yt=xt.get(te).currentProgram;(Yt===void 0||Yt.isReady())&&st.delete(te)}),st.size===0){rt(I);return}setTimeout(zt,10)}ot.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Gs=null;function Ss(I){Gs&&Gs(I)}function Mr(){fe.stop()}function ts(){fe.start()}let fe=new h_;fe.setAnimationLoop(Ss),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(I){Gs=I,j.setAnimationLoop(I),I===null?fe.stop():fe.start()},j.addEventListener("sessionstart",Mr),j.addEventListener("sessionend",ts),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;z!==null&&z.renderStart(I,Q);let lt=j.enabled===!0&&j.isPresenting===!0,st=L!==null&&(C===null||lt)&&L.begin(R,C);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(Q),Q=j.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,Q,C),b=dt.get(I,v.length),b.init(Q),b.state.textureUnits=Ft.getTextureUnits(),v.push(b),Ot.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Pt.setFromArrayCamera(Q):gt.setFromProjectionMatrix(Ot,qi,Q.reversedDepth),Vt=this.localClippingEnabled,Lt=pt.init(this.clippingPlanes,Vt),E=Dt.get(I,g.length),E.init(),g.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let te=R.xr.getDepthSensingMesh();te!==null&&ge(te,Q,-1/0,R.sortObjects)}ge(I,Q,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&E.sort(St,Gt),ye=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ye&&Zt.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&pt.beginShadows();let rt=b.state.shadowsArray;if(Nt.render(rt,I,Q),Lt===!0&&pt.endShadows(),(st&&L.hasRenderPass())===!1){let te=E.opaque,Ht=E.transmissive;if(b.setupLights(),Q.isArrayCamera){let Yt=Q.cameras;if(Ht.length>0)for(let le=0,xe=Yt.length;le<xe;le++){let Fe=Yt[le];an(te,Ht,I,Fe)}ye&&Zt.render(I);for(let le=0,xe=Yt.length;le<xe;le++){let Fe=Yt[le];on(E,I,Fe,Fe.viewport)}}else Ht.length>0&&an(te,Ht,I,Q),ye&&Zt.render(I),on(E,I,Q)}C!==null&&A===0&&(Ft.updateMultisampleRenderTarget(C),Ft.updateRenderTargetMipmap(C)),st&&L.end(R),I.isScene===!0&&I.onAfterRender(R,I,Q),G.resetDefaultState(),B=-1,H=null,v.pop(),v.length>0?(b=v[v.length-1],Ft.setTextureUnits(b.state.textureUnits),Lt===!0&&pt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,z!==null&&z.renderEnd()};function ge(I,Q,lt,st){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let te=Q.isArrayCamera?Pt:gt;if(!I.frustumCulled||I.intersectsFrustum(te)){st&&$t.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let Ht=_t.update(I),Yt=I.material;Yt.visible&&E.push(I,Ht,Yt,lt,$t.z,null,Q)}}else if(I.isMesh||I.isLine||I.isPoints){let te=Q.isArrayCamera?Pt:gt;if(!I.frustumCulled||I.intersectsFrustum(te)){let Ht=_t.update(I),Yt=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$t.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),$t.copy(Ht.boundingSphere.center)),$t.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(Yt)){let le=Ht.groups;for(let xe=0,Fe=le.length;xe<Fe;xe++){let re=le[xe],Pe=Yt[re.materialIndex];Pe&&Pe.visible&&E.push(I,Ht,Pe,lt,$t.z,re,Q)}}else Yt.visible&&E.push(I,Ht,Yt,lt,$t.z,null,Q)}}}let zt=I.children;for(let te=0,Ht=zt.length;te<Ht;te++)ge(zt[te],Q,lt,st)}function on(I,Q,lt,st){let{opaque:rt,transmissive:zt,transparent:te}=I;b.setupLightsView(lt),Lt===!0&&pt.setGlobalState(R.clippingPlanes,lt),st&&at.viewport(F.copy(st)),rt.length>0&&pn(rt,Q,lt),zt.length>0&&pn(zt,Q,lt),te.length>0&&pn(te,Q,lt),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function an(I,Q,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[st.id]===void 0){let re=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[st.id]=new wn(1,1,{generateMipmaps:!0,type:re?kn:Pi,minFilter:_o,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let zt=b.state.transmissionRenderTarget[st.id],te=st.viewport||F;zt.setSize(te.z*R.transmissionResolutionScale,te.w*R.transmissionResolutionScale);let Ht=R.getRenderTarget(),Yt=R.getActiveCubeFace(),le=R.getActiveMipmapLevel();R.setRenderTarget(zt),R.getClearColor(Z),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),ye&&Zt.render(lt);let xe=R.toneMapping;R.toneMapping=Ns;let Fe=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),b.setupLightsView(st),Lt===!0&&pt.setGlobalState(R.clippingPlanes,st),pn(I,lt,st),Ft.updateMultisampleRenderTarget(zt),Ft.updateRenderTargetMipmap(zt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Pe=0,Mn=Q.length;Pe<Mn;Pe++){let ln=Q[Pe],{object:en,geometry:ii,material:ee,group:mi}=ln;if(ee.side===Xe&&en.layers.test(st.layers)){let qe=ee.side;ee.side=On,ee.needsUpdate=!0,vn(en,lt,st,ii,ee,mi),ee.side=qe,ee.needsUpdate=!0,re=!0}}re===!0&&(Ft.updateMultisampleRenderTarget(zt),Ft.updateRenderTargetMipmap(zt))}R.setRenderTarget(Ht,Yt,le),R.setClearColor(Z,it),Fe!==void 0&&(st.viewport=Fe),R.toneMapping=xe}function pn(I,Q,lt){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let rt=0,zt=I.length;rt<zt;rt++){let te=I[rt],{object:Ht,geometry:Yt,group:le}=te,xe=te.material;xe.allowOverride===!0&&st!==null&&(xe=st),Ht.layers.test(lt.layers)&&vn(Ht,Q,lt,Yt,xe,le)}}function vn(I,Q,lt,st,rt,zt){z!==null&&rt.isNodeMaterial&&z.setObject(I,rt),I.onBeforeRender(R,Q,lt,st,rt,zt),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),rt.onBeforeRender(R,Q,lt,st,I,zt),rt.transparent===!0&&rt.side===Xe&&rt.forceSinglePass===!1?(rt.side=On,rt.needsUpdate=!0,R.renderBufferDirect(lt,Q,st,rt,I,zt),rt.side=Or,rt.needsUpdate=!0,R.renderBufferDirect(lt,Q,st,rt,I,zt),rt.side=Xe):R.renderBufferDirect(lt,Q,st,rt,I,zt),I.onAfterRender(R,Q,lt,st,rt,zt)}function Dn(I){let Q=0;for(let lt of I)lt.texture!==null&&Q++;return Q}function Ti(I,Q,lt){Q.isScene!==!0&&(Q=Qt);let st=xt.get(I),rt=b.state.lights,zt=b.state.shadowsArray,te=rt.state.version,Ht=ft.getParameters(I,rt.state,zt,Q,lt,b.state.lightProbeGridArray),Yt=ft.getProgramCacheKey(Ht),le=st.programs;st.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Q.environment:null,st.fog=Q.fog;let xe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;st.envMap=U.get(I.envMap||st.environment,xe),st.envMapRotation=st.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,le===void 0&&(I.addEventListener("dispose",Wt),le=new Map,st.programs=le,st.programVariants=new Map);let Fe=le.get(Yt);if(Fe!==void 0){if(st.currentProgram===Fe&&st.lightsStateVersion===te)return Vo(I,Ht),Fe}else Ht.uniforms=ft.getUniforms(I),z!==null&&I.isNodeMaterial&&z.build(I,lt,Ht),I.onBeforeCompile(Ht,R),Fe=ft.acquireProgram(Ht,Yt),le.set(Yt,Fe),st.uniforms=Ht.uniforms;let re=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(re.clippingPlanes=pt.uniform),Vo(I,Ht),st.needsLights=D1(I),st.lightsStateVersion=te,st.needsLights&&(re.ambientLightColor.value=rt.state.ambient,re.sunLights.value=rt.state.sun,re.sunLightShadows.value=rt.state.sunShadow,re.directionalLights.value=rt.state.directional,re.directionalLightShadows.value=rt.state.directionalShadow,re.spotLights.value=rt.state.spot,re.spotLightShadows.value=rt.state.spotShadow,re.rectAreaLights.value=rt.state.rectArea,re.ltc_1.value=rt.state.rectAreaLTC1,re.ltc_2.value=rt.state.rectAreaLTC2,re.pointLights.value=rt.state.point,re.pointLightShadows.value=rt.state.pointShadow,re.hemisphereLights.value=rt.state.hemi,re.sunShadowMatrix.value=rt.state.sunShadowMatrix,re.sunShadowCascade.value=rt.state.sunShadowCascade,re.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,re.spotLightMatrix.value=rt.state.spotLightMatrix,re.spotLightMap.value=rt.state.spotLightMap,re.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Dn(b.state.lightProbeGridArray),st.currentProgram=Fe,st.uniformsList=null,Fe}function ti(I,Q,lt,st,rt){let zt=xt.get(I),te=zt.currentProgram.id+","+st+","+rt,Ht=zt.programVariants.get(te);return Ht===void 0?(Ht=Ti(I,Q,lt),zt.programVariants.set(te,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=st,zt.toneMapping=rt),Ht}function ws(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=Ra.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Vo(I,Q){let lt=xt.get(I);lt.outputColorSpace=Q.outputColorSpace,lt.batching=Q.batching,lt.batchingColor=Q.batchingColor,lt.instancing=Q.instancing,lt.instancingColor=Q.instancingColor,lt.instancingMorph=Q.instancingMorph,lt.skinning=Q.skinning,lt.morphTargets=Q.morphTargets,lt.morphNormals=Q.morphNormals,lt.morphColors=Q.morphColors,lt.morphTargetsCount=Q.morphTargetsCount,lt.numClippingPlanes=Q.numClippingPlanes,lt.numIntersection=Q.numClipIntersection,lt.vertexAlphas=Q.vertexAlphas,lt.vertexTangents=Q.vertexTangents,lt.toneMapping=Q.toneMapping}function Yd(I,Q,lt,st,rt){Q.isScene!==!0&&(Q=Qt),Ft.resetTextureUnits();let zt=Q.fog,te=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Q.environment:null,Ht=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Le.workingColorSpace,Yt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,le=U.get(st.envMap||te,Yt),xe=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Fe=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),re=!!lt.morphAttributes.position,Pe=!!lt.morphAttributes.normal,Mn=!!lt.morphAttributes.color,ln=Ns;st.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ln=R.toneMapping);let en=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ii=en!==void 0?en.length:0,ee=xt.get(st),mi=b.state.lights;if(Lt===!0&&(Vt===!0||I!==H)){let hn=I===H&&st.id===B;pt.setState(st,I,hn)}let qe=!1,jr=!1;st.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==mi.state.version||rt.isBatchedMesh&&ee.batching===!1||!rt.isBatchedMesh&&ee.batching===!0||rt.isBatchedMesh&&ee.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&ee.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&ee.instancing===!1||!rt.isInstancedMesh&&ee.instancing===!0||rt.isSkinnedMesh&&ee.skinning===!1||!rt.isSkinnedMesh&&ee.skinning===!0||rt.isInstancedMesh&&ee.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ee.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ee.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ee.instancingMorph===!1&&rt.morphTexture!==null||ee.envMap!==le||st.fog===!0&&ee.fog!==zt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==pt.numPlanes||ee.numIntersection!==pt.numIntersection)||ee.vertexAlphas!==xe||ee.vertexTangents!==Fe||ee.morphTargets!==re||ee.morphNormals!==Pe||ee.morphColors!==Mn||ee.morphTargetsCount!==ii||ee.numLightProbeGrids!==Dn(b.state.lightProbeGridArray)?qe=!0:(ee.outputColorSpace!==Ht||ee.toneMapping!==ln)&&(jr=!0):(qe=!0,ee.__version=st.version);let si=ee.currentProgram;(qe===!0||jr===!0)&&(si=jr===!0?ti(st,Q,rt,Ht,ln):Ti(st,Q,rt),z&&st.isNodeMaterial&&z.onUpdateProgram(st,si,ee));let mh=!1,br=!1,Qr=!1,ze=si.getUniforms(),Xn=ee.uniforms;if(at.useProgram(si.program)&&(mh=!0,br=!0,Qr=!0),st.id!==B&&(B=st.id,br=!0),mh||H!==I){at.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ze.setValue(P,"projectionMatrix",I.projectionMatrix),ze.setValue(P,"viewMatrix",I.matrixWorldInverse);let Nn=ze.map.cameraPosition;Nn!==void 0&&Nn.setValue(P,ce.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&ze.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,br=!0,Qr=!0)}if(ee.needsLights&&(mi.state.sunShadowMap.length>0&&ze.setValue(P,"sunShadowMap",mi.state.sunShadowMap,Ft),mi.state.directionalShadowMap.length>0&&ze.setValue(P,"directionalShadowMap",mi.state.directionalShadowMap,Ft),mi.state.spotShadowMap.length>0&&ze.setValue(P,"spotShadowMap",mi.state.spotShadowMap,Ft),mi.state.pointShadowMap.length>0&&ze.setValue(P,"pointShadowMap",mi.state.pointShadowMap,Ft)),rt.isSkinnedMesh){ze.setOptional(P,rt,"bindMatrix"),ze.setOptional(P,rt,"bindMatrixInverse");let hn=rt.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),ze.setValue(P,"boneTexture",hn.boneTexture,Ft))}rt.isBatchedMesh&&(ze.setOptional(P,rt,"batchingTexture"),ze.setValue(P,"batchingTexture",rt._matricesTexture,Ft),ze.setOptional(P,rt,"batchingIdTexture"),ze.setValue(P,"batchingIdTexture",rt._indirectTexture,Ft),ze.setOptional(P,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ze.setValue(P,"batchingColorTexture",rt._colorsTexture,Ft));let es=lt.morphAttributes;if((es.position!==void 0||es.normal!==void 0||es.color!==void 0)&&$.update(rt,lt,si),(br||ee.receiveShadow!==rt.receiveShadow)&&(ee.receiveShadow=rt.receiveShadow,ze.setValue(P,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Q.environment!==null&&(Xn.envMapIntensity.value=Q.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=KT()),br){if(ze.setValue(P,"toneMappingExposure",R.toneMappingExposure),ee.needsLights&&L1(Xn,Qr),zt&&st.fog===!0&&It.refreshFogUniforms(Xn,zt),It.refreshMaterialUniforms(Xn,st,ut,wt,b.state.transmissionRenderTarget[I.id]),ee.needsLights&&ee.numLightProbeGrids>0){let hn=y,Nn=0;for(let Es of b.state.lightProbeGridArray)Es.texture!==null&&(hn.textures[Nn]=Es.texture,hn.min[Nn]=Es.boundingBox.min,hn.max[Nn]=Es.boundingBox.max,hn.resolution[Nn]=Es.resolution,hn.intensity[Nn]=Es.intensity,Nn++);for(let Es in hn)hn[Es].length=Nn;Xn.probesSH.value=hn.textures,Xn.probesMin.value=hn.min,Xn.probesMax.value=hn.max,Xn.probesResolution.value=hn.resolution,Xn.probesIntensity.value=hn.intensity}Ra.upload(P,ws(ee),Xn,Ft)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ra.upload(P,ws(ee),Xn,Ft),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(P,"center",rt.center),ze.setValue(P,"modelViewMatrix",rt.modelViewMatrix),ze.setValue(P,"normalMatrix",rt.normalMatrix),ze.setValue(P,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let hn=st.uniformsGroups;for(let Nn=0,Es=hn.length;Nn<Es;Nn++){let lg=hn[Nn];X.update(lg,si),X.bind(lg,si)}}return si}function L1(I,Q){I.ambientLightColor.needsUpdate=Q,I.sunLights.needsUpdate=Q,I.sunLightShadows.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function D1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Q,lt){let st=xt.get(I);st.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),xt.get(I.texture).__webglTexture=Q,xt.get(I.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let lt=xt.get(I);lt.__webglFramebuffer=Q,lt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,lt=0){C=I,nt=Q,A=lt;let st=null,rt=!1,zt=!1;if(I){let Ht=xt.get(I);if(Ht.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,Ht.__webglFramebuffer),F.copy(I.viewport),q.copy(I.scissor),Y=I.scissorTest,at.viewport(F),at.scissor(q),at.setScissorTest(Y),B=-1;return}else if(Ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(I);else if(Ht.__hasExternalTextures)Ft.rebindTextures(I,xt.get(I.texture).__webglTexture,xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let xe=I.depthTexture;if(Ht.__boundDepthTexture!==xe){if(xe!==null&&xt.has(xe)&&(I.width!==xe.image.width||I.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(zt=!0);let le=xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(le[Q])?st=le[Q][lt]:st=le[Q],rt=!0):I.samples>0&&Ft.useMultisampledRTT(I)===!1?st=xt.get(I).__webglMultisampledFramebuffer:Array.isArray(le)?st=le[lt]:st=le,F.copy(I.viewport),q.copy(I.scissor),Y=I.scissorTest}else F.copy(kt).multiplyScalar(ut).round(),q.copy(jt).multiplyScalar(ut).round(),Y=ne;if(lt!==0&&(st=k),at.bindFramebuffer(P.FRAMEBUFFER,st)&&at.drawBuffers(I,st),at.viewport(F),at.scissor(q),at.setScissorTest(Y),rt){let Ht=xt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ht.__webglTexture,lt)}else if(zt){let Ht=Q;for(let Yt=0;Yt<I.textures.length;Yt++){let le=xt.get(I.textures[Yt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Yt,le.__webglTexture,lt,Ht)}}else if(I!==null&&lt!==0){let Ht=xt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ht.__webglTexture,lt)}B=-1};function ag(I){let Q=xt.get(I);return(Q.__readFormat!==I.format||Q.__readType!==I.type)&&(Q.__readFormat=I.format,Q.__readType=I.type,Q.__formatReadable=At.textureFormatReadable(I.format),Q.__typeReadable=At.textureTypeReadable(I.type)),Q}this.readRenderTargetPixels=function(I,Q,lt,st,rt,zt,te,Ht=0){if(!(I&&I.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&te!==void 0&&(Yt=Yt[te]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let le=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Yt);try{let xe=I.textures[Ht],Fe=xe.format,re=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ht);let Pe=ag(xe);if(Pe.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-st&&lt>=0&&lt<=I.height-rt&&P.readPixels(Q,lt,st,rt,O.convert(Fe),O.convert(re),zt)}finally{at.bindFramebuffer(P.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(I,Q,lt,st,rt,zt,te,Ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&te!==void 0&&(Yt=Yt[te]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(Q>=0&&Q<=I.width-st&&lt>=0&&lt<=I.height-rt){let le=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Yt);let xe=I.textures[Ht],Fe=xe.format,re=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ht);let Pe=ag(xe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Mn),P.bufferData(P.PIXEL_PACK_BUFFER,zt.byteLength,P.STREAM_READ),P.readPixels(Q,lt,st,rt,O.convert(Fe),O.convert(re),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(P.READ_FRAMEBUFFER,le);let ln=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Dx(P,ln,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Mn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,zt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Mn),P.deleteSync(ln),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,lt=0){let st=Math.pow(2,-lt),rt=Math.floor(I.image.width*st),zt=Math.floor(I.image.height*st),te=Q!==null?Q.x:0,Ht=Q!==null?Q.y:0;Ft.setTexture2D(I,0),at.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,lt,0,0,te,Ht,rt,zt),at.unbindTexture()},this.copyTextureToTexture=function(I,Q,lt=null,st=null,rt=0,zt=0){let te,Ht,Yt,le,xe,Fe,re,Pe,Mn,ln=I.isCompressedTexture?I.mipmaps[zt]:I.image;if(lt!==null)te=lt.max.x-lt.min.x,Ht=lt.max.y-lt.min.y,Yt=lt.isBox3?lt.max.z-lt.min.z:1,le=lt.min.x,xe=lt.min.y,Fe=lt.isBox3?lt.min.z:0;else{let ze=Math.pow(2,-rt);te=Math.floor(I.width*ze),Ht=Math.floor(I.height*ze),I.isDataArrayTexture?Yt=ln.depth:I.isData3DTexture?Yt=Math.floor(ln.depth*ze):Yt=1,le=0,xe=0,Fe=0}st!==null?(re=st.x,Pe=st.y,Mn=st.z):(re=0,Pe=0,Mn=0);let en=O.convert(Q.format),ii=O.convert(Q.type),ee;Q.isData3DTexture?(Ft.setTexture3D(Q,0),ee=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ft.setTexture2DArray(Q,0),ee=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(Q,0),ee=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);let mi=at.getParameter(P.UNPACK_ROW_LENGTH),qe=at.getParameter(P.UNPACK_IMAGE_HEIGHT),jr=at.getParameter(P.UNPACK_SKIP_PIXELS),si=at.getParameter(P.UNPACK_SKIP_ROWS),mh=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,ln.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ln.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,le),at.pixelStorei(P.UNPACK_SKIP_ROWS,xe),at.pixelStorei(P.UNPACK_SKIP_IMAGES,Fe);let br=I.isDataArrayTexture||I.isData3DTexture,Qr=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let ze=xt.get(I),Xn=xt.get(Q),es=xt.get(ze.__renderTarget),hn=xt.get(Xn.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,es.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Nn=0;Nn<Yt;Nn++)br&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,rt,Fe+Nn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(Q).__webglTexture,zt,Mn+Nn)),P.blitFramebuffer(le,xe,le+te,xe+Ht,re,Pe,re+te,Pe+Ht,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(rt!==0||I.isRenderTargetTexture||xt.has(I)){let ze=xt.get(I),Xn=xt.get(Q);at.bindFramebuffer(P.READ_FRAMEBUFFER,V),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,J);for(let es=0;es<Yt;es++)br?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,rt,Fe+es):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ze.__webglTexture,rt),Qr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xn.__webglTexture,zt,Mn+es):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xn.__webglTexture,zt),rt!==0?P.blitFramebuffer(le,xe,le+te,xe+Ht,re,Pe,re+te,Pe+Ht,P.COLOR_BUFFER_BIT,P.NEAREST):Qr?P.copyTexSubImage3D(ee,zt,re,Pe,Mn+es,le,xe,te,Ht):P.copyTexSubImage2D(ee,zt,re,Pe,le,xe,te,Ht);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Qr?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(ee,zt,re,Pe,Mn,te,Ht,Yt,en,ii,ln.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(ee,zt,re,Pe,Mn,ln.width,ln.height,Yt,en,ln.data):P.texSubImage3D(ee,zt,re,Pe,Mn,te,Ht,Yt,en,ii,ln):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,zt,re,Pe,te,Ht,en,ii,ln.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,zt,re,Pe,ln.width,ln.height,en,ln.data):P.texSubImage2D(P.TEXTURE_2D,zt,re,Pe,te,Ht,en,ii,ln);at.pixelStorei(P.UNPACK_ROW_LENGTH,mi),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe),at.pixelStorei(P.UNPACK_SKIP_PIXELS,jr),at.pixelStorei(P.UNPACK_SKIP_ROWS,si),at.pixelStorei(P.UNPACK_SKIP_IMAGES,mh),zt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&P.generateMipmap(ee),at.unbindTexture()},this.initRenderTarget=function(I){xt.get(I).__webglFramebuffer===void 0&&Ft.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ft.setTextureCube(I,0):I.isData3DTexture?Ft.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ft.setTexture2DArray(I,0):Ft.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){nt=0,A=0,C=null,at.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var zi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var D=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),Ne=(n,t,e)=>n+(t-n)*e,Be=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),ct={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},_m=new Map;function Tf(n,t){let e=n+JSON.stringify(t||{});return _m.has(e)||_m.set(e,new ci({color:n,flatShading:!0,...t})),_m.get(e)}function fi(n,t,e,i,s=0,r=0,o=0,a){let l=new ie(new En(n,t,e),Tf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function M_(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var b_=n=>{let t=new as(n);return t.colorSpace=Cn,new be({map:t})},S_="#10141c",w_="#ffffff";function La(n,t,e,i=S_,s=w_){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),M_(r.getContext("2d"),0,0,r.height,n,i,s),new ie(new qn(t,e),b_(r))}function Af(n){let t=new ie(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function E_(){let n=new Map,t=[];return{sign(e,i,s,r=S_,o=w_){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ie(new qn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())M_(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=b_(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function cn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function bn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var ym=null;function Ji(){if(ym)return ym;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ym=new as(n)}function Hr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let p=0;p<u.count;++p)f.push(u.getX(p)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=T_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let p=T_(u);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function T_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?vi:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let p=0;p<e;p++){let _=h.getComponent(d,p);a.setComponent(d+f,p,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var jT=new Float64Array(1),eI=new Int32Array(jT.buffer);var Ki={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},R_=6,vm=20,A_=1.31,QT=-20,t2=36;function e2(n){let t=0,e=0;for(let i of n){for(let s of Ki[i].turn||[])t+=s;for(let s of Ki[i].climb||[])e+=s}return{h:t,y:e}}function Da(n,t){if(n.length>=vm)return"The track is as long as it can be.";let{h:e,y:i}=e2([...n,t]);return e>A_?"The road points as far left as it can. Turn right first.":e<-A_?"The road points as far right as it can. Turn left first.":i>t2?"That is as high as the road goes. Add a drop first.":i<QT?"That is as low as the road goes. Add a climb first.":""}function hs(n){let t=/^made-([0-8])(s?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(Da(e,i))return null;e.push(i)}return{place:+t[1],storm:!!t[2],pieces:t[3]}}var Mc=(n,t,e)=>`made-${n}${t?"s":""}${e.join("")}`;function Rf(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=Ki[o].turn?.[a]||0,i+=Ki[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Cf(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&Ki[r].has||Da(t,r)||t.push(r)}return t}var De={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},I_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},n2={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},i2={ramps:0,tunnels:0},bm=n=>n==="lesson"?n2:n==="made"?i2:I_[n],Gn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],s2={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},r2={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function Gr(n){let t=r2[n]||"rain",e=De[n],i=s2[t],s=e.dim?.6:1,r=(o,a)=>new Et(o).lerp(new Et(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Et(o).lerp(new Et(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Et(e.ground).lerp(new Et(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var P_="2027-01-08",Mm=9;function o2(n){let t=Math.round((Date.parse(n)-Date.parse(P_))/864e5),e=Math.floor(t/Mm),i=r=>{let o=cn(bn("places "+r)),a=Object.keys(De).slice(0,Mm),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%Mm]}function us(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=Gn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=hs(n);if(i){let x=cn(bn(n+"name")),M=Object.keys(De)[i.place],[S,y]=De[M].names,E=b=>b[Math.floor(x()*b.length)];return{name:`${E(S)} ${E(y)}`,place:M,layout:"made",old:!1,mirror:!1,storm:i.storm,base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=P_&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=cn(bn(n))(),l=Object.keys(De).slice(0,s?3:o?9:7),c=r?o2(n):l[Math.floor(a*l.length)],h=cn(bn(n+"name")),[f,d]=De[c].names,u=x=>x[Math.floor(h()*x.length)],p=`${u(f)} ${u(d)}`,_=Object.keys(I_),m=s?"classic":_[Math.floor(h()*_.length)];return{name:p,place:c,layout:m,old:s,mirror:!1,storm:!s&&h()<.2,base:n}}function oe(n){return Hr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new Qe(h,3)),a}))}var Kt=(n,t,e,i=7)=>new ei(n,t,e,i),Ge=(n,t,e=8)=>new Dr(n,t,e),Ut=(n,t,e)=>new En(n,t,e),Li=(n,t=0)=>new Zi(n,t),ir=(n,t)=>{let e=new Un(n,10,5);return e.scale(1,t/n*2,1),e},C_=(n,t,e,i)=>{let s=new Dr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},a2=(n,t,e)=>{let i=new Ci([new bt(-n/2,0),new bt(n/2,0),new bt(0,t)]),s=new Ks(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},l2=()=>{let n=new Ci([new bt(-2.1,0),new bt(.2,0),new bt(.2,5.6)]),t=new Ks(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Bs=new be({vertexColors:!0}),ji=n=>{let t=oe(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},If={woods:()=>[oe([[Kt(.3,.45,2),7030572,0,1],[Ge(2.7,3.6),2256956,0,3.3],[Ge(2.1,3.2),2918471,0,4.9],[Ge(1.4,2.6),4629589,0,6.4]]),oe([[Kt(.28,.4,2.6),7030572,0,1.3],[new Zi(2.1,0),6989882,0,3.9],[new Zi(1.5,0),9223234,1.1,4.8],[new Zi(1.3,0),5216828,-1.2,3.4]]),oe([[new $n(1.5),9147012,0,.6]])],desert:()=>[oe([[Kt(.55,.65,5,8),4160850,0,2.5],[new Un(.55,8,4),4160850,0,5],[Kt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Kt(.36,.36,1.8),4951388,1.6,3.2],[new Un(.36,7,4),4951388,1.6,4.1],[Kt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Kt(.33,.33,1.3),4951388,-1.35,3.8]]),oe([[Kt(1.9,2.4,3.2,7),11558975,0,1.6],[Kt(1.4,1.75,2.2,7),12875082,.2,4.2],[Kt(1.1,1.3,.7,7),9324084,.2,5.6]]),oe([[new $n(1.6),11888703,0,.5],[new $n(.8),13206614,1.7,.2]])],highlands:()=>[oe([[Kt(.25,.35,1.4),5917252,0,.7],[Ge(2.2,4.2,7),3036240,0,3],[Ge(1.6,3.2,7),3893344,0,4.9],[Ge(.95,2,7),15922943,0,6.2]]),oe([[Ge(2.6,4.6,5),7831708,0,2.3],[Ge(1.15,2,5),16054271,0,3.75]]),oe([[new $n(1.7),9410476,0,.6],[new $n(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Kt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([C_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[oe([...n,...t,[Li(.26),7031340,e(6)-.3,7.45,.2],[Li(.26),7031340,e(6)+.15,7.4,-.25]]),oe([[Li(1.3,1),5085768,0,.7],[Li(1,1),7189070,1.1,.5],[Li(.3),16740241,.3,1.9,.5],[Li(.26),16765788,1.3,1.4,.3],[Li(.26),16740241,-.6,1.5,-.6]]),oe([[new $n(1.4),13218956,0,.4],[new $n(.8),14469538,1.4,.1]])]},city:()=>[oe([[Ut(1.8,.8,1.8),5857656,0,.4],[Kt(.16,.2,2.4,6),5522236,0,1.9],[Li(1.35,1),4164188,0,3.8],[Li(.9,1),5217644,.8,4.5]]),oe([[Kt(.12,.16,6,6),3817560,0,3],[Ut(.5,3.2,1.5),1448492,0,5.2]]),oe([[Ut(3.2,1.1,1.3),5660280,0,.5],[Ut(3.4,.2,1.5),8094882,0,1.1]]),ji([[Ut(.6,2.7,.12),16727972,0,5.2,.55],[Ut(.6,2.7,.12),3135743,0,5.2,-.55],[Ut(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[oe([[Kt(.26,.42,2.8,6),5980216,0,1.4],[Li(1.9,1),15967936,0,3.9],[Li(1.4,1),16368597,1.4,4.3,.4],[Li(1.35,1),15239854,-1.4,3.6,-.3],[Li(1.1,1),16504803,.1,5.2,-.5]]),oe([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Kt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Ge(.55,1.5,4),9420894,t*1.2,i,e],[Ge(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),oe([[Ut(1,.3,1),10133664,0,.15],[Kt(.2,.26,1.1,6),9080976,0,.8],[Ut(.8,.16,.8),10133664,0,1.4],[Ut(.14,.5,.14),9080976,.27,1.7,.27],[Ut(.14,.5,.14),9080976,-.27,1.7,.27],[Ut(.14,.5,.14),9080976,.27,1.7,-.27],[Ut(.14,.5,.14),9080976,-.27,1.7,-.27],[Ge(.85,.5,4),8225924,0,2.2]]),null,ji([[Ut(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[oe([[Kt(.16,.4,4.6,6),2826790,0,2.3],[Kt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Kt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Kt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),oe([[Kt(.85,.95,4.6,6),4866896,0,2.3],[Kt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Kt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Kt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),oe([[new $n(1.5),3813432,0,.5],[new $n(.75),4865092,1.6,.2]]),null,ji([[ir(2.5,.14),16734740,.3,.02],[ir(1.5,.2),16752688,.5,.03]])],moon:()=>[oe([[new $n(1.7),9277854,0,.7],[new $n(1.05),10725299,1.9,.35,.5],[new $n(.7),7633030,-1.5,.25,.9]]),oe([[Ge(.7,3.4,5),5925532,0,1.6],[Ge(.5,2.3,5),7044272,.8,1,.3,-.35],[Ge(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new $n(.9),7633030,0,.1,.6]]),oe([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Ge(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[ir(2.6,.1),5001310,0,.12]]),ji([[Ge(.3,1.45,5),8381439,0,2.62],[Ge(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Ge(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[oe([[Kt(.34,.75,6.4,7),6967094,0,3.2],[Ge(1,1.3,5),5915184,.4,.5,.3],[ir(3.4,1),2323514,0,6.6],[ir(2.6,.9),3117128,.7,7.6,.4],[ir(1.7,.8),5615694,-.4,8.5,-.3],[Kt(.05,.05,3,4),5216828,2.2,5,.6],[Kt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Kt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),oe([[Kt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[C_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Ge(.24,.9,5),16734794,0,2.7]]),oe([[Ut(1.5,1.1,1.5),10132614,0,.5],[Kt(.55,.62,2.6,8),11184527,.1,2.2],[Ut(1.4,.4,1.4),9145976,.1,3.6],[Ut(1.1,.8,.9),9145976,1.8,.3,.5,.3],[ir(.95,.2),6266954,.1,3.82],[ir(.8,.16),6266954,1.8,.72,.5]])]},Pf={woods:()=>({solid:oe([[Kt(2.1,3.3,13,8),15327954,0,6.5],[Kt(2.5,2.5,.5,8),8016440,0,12.8],[Ge(2.6,3,8),10829871,0,14.6],[Ut(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ut(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ut(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:oe([[Kt(3.4,5,10,8),11031866,0,5],[Kt(2.2,3,6,8),12875082,0,13],[new $n(4.2),11558975,.4,19],[Kt(4.6,6,8,9),12083778,11,4,-3],[Kt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:oe([[Ut(9,4,7),8015412,0,2],[Ut(9.2,.5,7.2),6109734,0,4.1],[a2(10.4,3.6,8.6),15922943,0,4.3],[Ut(1.1,3.4,1.1),7171964,2.8,7,-1],[Ut(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:ji([[Ut(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ut(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:oe([[Kt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Kt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Kt(2.3,2.3,.4,12),3095116,0,18.4],[Ge(1.7,1.7,12),13184820,0,21.4]]),glow:ji([[Kt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:oe([[new Fn(13,.35,6,40),8423592,0,17],[Ut(1,19,1),5857656,-4,8.6,1.6,-.42],[Ut(1,19,1),5857656,4,8.6,1.6,.42],[Ut(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ut(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:ji([[new Fn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ut(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:oe([[Ut(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ut(t,2.4,t),n%2?15852752:15325376,0,e],[Ge(t*1.06,1.3,4),4020840,0,e+1.75],[Ut(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Kt(.1,.16,3,5),14066748,0,18]]),glow:ji([0,1,2,3].map(n=>[Ut(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:oe([[Ge(4.6,22,6),3090224,0,10.5],[Ge(3.4,14,6),3879484,5.6,6.6,1.5],[Ge(2.8,10,6),2761258,-4.6,4.6,2]]),glow:ji([[ir(7.4,.3),16734740,.6,.1,.6],[Ut(.34,7,.3),16742946,.7,5,3.05,.12],[Ut(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:oe([[new Un(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Kt(6.3,6.6,1.2,14),9146790,0,.4],[new Un(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Kt(3.8,4,1,12),9146790,9.4,.3,1.5],[Kt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Un(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Kt(3,3.2,.9,12),9146790,-8.6,.3,2],[Kt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Kt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ut(2.6,.16,.16),10133942,-3,11.5,-6.5],[Kt(.25,.35,5,6),10133942,12.6,2.5,-5],[Kt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:ji([...[-2,-1,0,1,2].map(n=>[Ut(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ut(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ut(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Li(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:oe([...[0,1,2,3,4].map(n=>[Ut(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ut(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ut(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ut(4.6,3.4,4.2),10132614,0,16.6],[Ut(5.4,.7,5),11907993,0,18.6],[Ut(1.6,2.4,.3),3095092,0,16.2,2.1],[Kt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Kt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:ji([[Ge(.5,1.3,6),16752688,-4.6,2.3,12],[Ge(.5,1.3,6),16752688,4.6,2.3,12],[Ut(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},L_=()=>oe([[Ut(1.6,.7,4.6),16250094,0,.3],[Ut(1.7,.2,4.7),3108804,0,.62],[Kt(.07,.09,6.4,5),9071176,0,3.8,.3],[l2(),16777215,0,1]]);function D_(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=cn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new as(n);r.wrapS=r.wrapT=Ar,r.colorSpace=Cn;let o=Object.assign(new ci({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new En(l,c+24,h),d=f.attributes.uv,u=f.attributes.normal;for(let _=0;_<d.count;_++)d.setXY(_,u.getY(_)?.01:d.getX(_)*l/16,u.getY(_)?.01:d.getY(_)*(c+24)/32);f.translate(0,c/2-12,0);let p=_=>ji([[Ut(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Ut(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Ut(.3,.35,h+.5),_,l/2+.1,c-.6],[Ut(.3,.35,h+.5),_,-l/2-.1,c-.6],[Ut(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(p)}})}var me=8,fn=2,Mo=W,Sm=200,Zn=(n,t)=>n.bank*Ct(t,-me-1,me+1),N_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function c2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=cn(7),s=o=>(o+me)/(me*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new as(t);return r.wrapS=r.wrapT=Ar,r.colorSpace=Cn,r}var sr=c2(),bo=new Ii({color:14673132,metalness:.8,roughness:.38,side:Xe}),Tn=new ci({vertexColors:!0,flatShading:!0}),wm=new be({color:new Et(16767392).multiplyScalar(2.4)});function Em(n,t){let e=new Oe,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Un(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(_=>new Et(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let m=h.getY(_);m<110?o.lerpColors(c,l,Ct(m/110,0,1)):o.lerpColors(l,a,Ct((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Jt(r,3)),e.add(new ie(s,i(new be({vertexColors:!0,side:On,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new Mo(190,115,600),d=new Ri(i(new yi({map:Ji(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Bn,depthWrite:!1})));d.position.copy(f),d.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(d);let u=new ie(new Lr(30,32),i(new be({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let _=0;_<(n.clear?0:12);_++){let m=_/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,S=new Ri(i(new yi({map:Ji(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(m)*x,M,Math.cos(m)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let _=[];for(let M=0;M<260;M++){let S=t()*Math.PI*2,y=.25+t()*1.2,E=740;_.push(Math.sin(S)*Math.cos(y)*E,Math.sin(y)*E,Math.cos(S)*Math.cos(y)*E)}let m=new Me;m.setAttribute("position",new Jt(_,3));let x=new Pr(m,i(new Zs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let m=_.getContext("2d"),x=cn(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let E=0;E<9;E++){m.fillStyle=E%3?"#4fa564":"#c2a765",m.beginPath();let b=x()*256,g=x()*256;for(let v=0;v<9;v++){let L=v/9*6.283,R=14+x()*32;m.lineTo(b+Math.cos(L)*R*1.3,g+Math.sin(L)*R)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let E=0;E<16;E++){m.lineWidth=3+x()*8;let b=x()*256,g=x()*256;m.beginPath(),m.moveTo(b,g),m.quadraticCurveTo(b+24,g-10,b+30+x()*44,g+4),m.stroke()}let M=m.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=M,m.fillRect(0,0,256,256);let S=new as(_);S.colorSpace=Cn;let y=new Ri(Object.assign(new yi({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));y.position.set(-190,205,610),y.scale.setScalar(150),e.add(y)}if(n.peak){let{x:_,r:m,h:x,color:M,top:S,glow:y}=n.peak,E=.72,b=R=>new Et(R).lerp(c,y?.14:.32),g=(R,N,z,k,V,J=1)=>{let nt=new ie(new ei(N,R,k-z,18,1,!0),i(new be({color:y&&J>1?new Et(V).multiplyScalar(J):b(V),fog:!1})));nt.position.set(_,(z+k)/2-45,590),e.add(nt)},v=y?26:8,L=R=>m+(v-m)*(1-(1-R)**1.7);for(let R=0;R<6;R++)g(L(R/6),L((R+1)/6),x*R/6,x*(R+1)/6,!y&&(R+1)/6>E?S:M);if(y){g(v-1,v-5,x-1,x+3,S,2.4);let R=new Ri(i(new yi({map:Ji(),color:S,fog:!1,transparent:!0,opacity:.55,blending:Bn,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function p(_,m,x,M){let S=[],y=[],E=[],b=[],v=(k,V,J,nt)=>{S.push(Math.sin(k)*J,V,Math.cos(k)*J),y.push(nt.r,nt.g,nt.b)};for(let k=0;k<84;k++){let V=k/84*Math.PI*2,J=V+Math.PI*2/84*(.7+t()*.3),nt=m*(.3+t()**2*.7)-25;v(V,-70,_,M),v(J,-70,_,M),v(J,nt,_,x),v(V,-70,_,M),v(J,nt,_,x),v(V,nt,_,x);for(let A=0;A<9;A++){let C=V+(J-V)*(.12+t()*.76),B=-20+t()*(nt+14);if(B>nt-5)continue;E.push(Math.sin(C)*(_-3),B,Math.cos(C)*(_-3));let H=new Et(t()<.7?16765066:t()<.5?8378623:16748496);b.push(H.r,H.g,H.b)}}let L=new Me;L.setAttribute("position",new Jt(S,3)),L.setAttribute("color",new Jt(y,3));let R=new ie(L,i(new be({vertexColors:!0,fog:!1,side:Xe})));R.frustumCulled=!1,e.add(R);let N=new Me;N.setAttribute("position",new Jt(E,3)),N.setAttribute("color",new Jt(b,3));let z=new Pr(N,i(new Zs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));z.frustumCulled=!1,e.add(z)}return n.hills.forEach((_,m)=>{let x=660-m*55,M=96,S=[],y=[],E=new Et(_).lerp(c,[.5,.28,.08][m]),b=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][m]):null,g=(n.tall||[150,100,55])[m],v=[];if(n.skyline)return p(x,g,E,E.clone().lerp(c,.3));for(let N=0;N<M;N++)v.push((N%2?.35+t()*.3:.65+t()*.35)*g*(.75+.25*Math.sin(N*.37+m*2)));for(let N=0;N<M;N++){let z=N/M*Math.PI*2,k=(N+1)/M*Math.PI*2,V=v[N],J=v[(N+1)%M],nt=(F,q)=>[Math.sin(F)*x,q,Math.cos(F)*x],A=(F,q)=>F.forEach((Y,Z)=>{S.push(...Y),y.push(q[Z].r,q[Z].g,q[Z].b)}),C=E.clone().lerp(c,.35);A([nt(z,-70),nt(k,-70),nt(k,J-25)],[C,C,E]),A([nt(z,-70),nt(k,J-25),nt(z,V-25)],[C,E,E]);let B=v[(N+M-1)%M],H=k-z;if(b&&V>g*.62&&V>=B&&V>=J){let F=(q,Y)=>[Math.sin(q)*(x-2),Y,Math.cos(q)*(x-2)];A([F(z,V-25),F(z-H*.55,V+(B-V)*.55-25),F(z+H*.55,V+(J-V)*.55-25)],[b,b,b])}}let L=new Me;L.setAttribute("position",new Jt(S,3)),L.setAttribute("color",new Jt(y,3));let R=new ie(L,i(new be({vertexColors:!0,fog:!1,side:Xe})));R.frustumCulled=!1,e.add(R)}),e}function h2(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([wm,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new W;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let d=h.material.color,u=f.attributes.position.count,p=new Float32Array(u*3);for(let m=0;m<u;m++)p.set([d.r,d.g,d.b],m*3);f.setAttribute("color",new Qe(p,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let d=new ie(Hr(f),Tn);d.castShadow=!0,h.add(d),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),d=f.id+"|"+h.material.id;c.has(d)||c.set(d,{into:f,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:d}of c.values())h.add(new ie(Hr(d),f)),d.forEach(u=>u.dispose())}function Tm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==sr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function U_(n,t){let e=[new Mo(0,0,-60),new Mo(0,0,0),new Mo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function F_(n){let{out:t,h:e}=Rf(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Mo(...r))}var O_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},B_=391;function k_(n){let{base:t,layout:e,mirror:i,pieces:s}=us(n);if(s)return F_(s);let r=cn(bn(t));for(let o=0;o<B_;o++)r();return O_(U_(r,bm(e)),i)}function z_(n,t,e){Tm(n,e);let i=new Oe,s=new Oe;i.add(s),n.add(i);let r=new Map,o=(O,G=i)=>{let X=(G===s?"x":"w")+Math.floor(O/Sm);if(!r.has(X)){let et=new Oe;et.userData.z=(Math.floor(O/Sm)+.5)*Sm,G.add(et),r.set(X,et)}return r.get(X)},{name:a,place:l,layout:c,old:h,mirror:f,storm:d,base:u,pieces:p}=us(t),_=d?Gr(l):De[l],m=bm(c),x=cn(bn(u)),M=cn(bn(u+"scenery")),S=cn(bn(u+"features"));for(let O=0;O<B_;O++)x();let y=Em(_,M);n.add(y),n.fog=new oo(_.fog,_.haze||.0023);let E=p?F_(p):O_(U_(x,m),f),b=new va(E,!1,"centripetal"),g=Math.floor(b.getLength()/fn),v=[];for(let O=0;O<=g;O++){let G=O/g,X=b.getPointAt(G),et=b.getTangentAt(G).setY(0).normalize();v.push({pos:X,t:et,r:new Mo(et.z,0,-et.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<g-3;O++)v[O].curve=Be(Math.atan2(v[O-3].t.x,v[O-3].t.z),Math.atan2(v[O+3].t.x,v[O+3].t.z))/(6*fn);let L=24,R=g-40,N=R-L,z=O=>Math.floor(L+N*O);for(let O=0;O<6&&!m.plain&&!p;O++){let G=z(.08+O*.15+x()*.05);for(let X=G;X<G+30;X++)v[X]&&(v[X].patch=!0)}for(let O=0;O<m.ramps;O++){let G=z(.14+O*.9/m.ramps+x()*.03);for(let X=0;X<8;X++)v[G+X].lift=2.6*(X+1)/8}let k=[],V=O=>{let G=0,X=1/0;return v.forEach((et,j)=>{let Mt=(et.pos.x-O.x)**2+(et.pos.z-O.z)**2;Mt<X&&(X=Mt,G=j)}),G};[...p||""].forEach((O,G)=>{let X=Ki[O].has,et=X&&V(E[2+G*3]),j=X&&V(E[5+G*3]),Mt=Math.round((et+j)/2);if(X==="ramp")for(let yt=0;yt<8;yt++)v[Mt+yt].lift=2.6*(yt+1)/8;if(X==="patch")for(let yt=et+12;yt<j-12;yt++)v[yt].patch=!0;if(X==="tunnel"){k.push({a:et+14,b:j-12});for(let yt=et+14;yt<=j-12;yt++)v[yt].tunnel=!0}}),v.forEach(O=>O.y=O.pos.y+O.lift);let J=O=>v.slice(O-12,O+12).every(G=>!G.lift&&!G.tunnel),nt=[1,2,3,4].map(O=>{let G=z(O/5)+10;for(let X=0;p&&X<90;X++){if(J(G+X))return G+X;if(J(G-X))return G-X}return G});for(let O=0;O<60&&!h&&k.length<m.tunnels;O++){let G=z(.07+S()*.8),X=G+34+Math.floor(S()*26);if(!(X>R-40||nt.some(et=>et>G-10&&et<X+10)||k.some(et=>G<et.b+70&&X>et.a-70))&&!v.slice(G-14,X+20).some(et=>et.lift||Math.abs(et.curve)>.02)){k.push({a:G,b:X});for(let et=G;et<=X;et++)v[et].tunnel=!0}}let A=(O,G=0)=>k.some(X=>O>X.a-G&&O<X.b+G),C=[];if(_.river)for(let O=0;O<4;O++){let G=z(.03+O*.24+S()*.05);C.push({from:G,to:Math.min(g-4,G+70+Math.floor(S()*70)),side:S()<.5?1:-1})}let B=(O,G,X)=>X>12&&X<24&&C.some(et=>et.side===G&&O>et.from-3&&O<et.to+3),H=(O,G)=>O.map((X,et)=>{let j=0,Mt=0;for(let yt=Math.max(0,et-G);yt<=Math.min(g,et+G);yt++)j+=O[yt],Mt++;return j/Mt}),F=H(v.map(O=>O.curve),8).map((O,G)=>v.slice(Math.max(0,G-6),G+12).some(X=>X.lift)||G<L+10?0:Ct(-O*6.5,-.12,.12));H(F,5).forEach((O,G)=>v[G].bank=O);let q=(O,G,X,et,j,Mt,yt,Tt=!0,Wt=0,Ie=g)=>{let Sn=[],bs=[],Gs=[],Ss=new Et,Mr=yt===sr;for(let ge=Wt;ge<Ie;ge++){let on=v[ge],an=v[ge+1],pn=(ti,ws,Vo)=>[ti.pos.x+ti.r.x*ws,(Mt&&!(an.lift<on.lift)?ti.y:ti.pos.y)+Zn(ti,ws)+Vo,ti.pos.z+ti.r.z*ws],vn=[pn(on,O,X),pn(on,G,et),pn(an,G,et),pn(on,O,X),pn(an,G,et),pn(an,O,X)];Ss.set(j(ge));for(let ti of vn)Sn.push(...ti),bs.push(Ss.r,Ss.g,Ss.b);let Dn=ge*fn/(me*2),Ti=(ge+1)*fn/(me*2);Gs.push(0,Dn,1,Dn,1,Ti,0,Dn,1,Ti,0,Ti)}let ts=new Me;ts.setAttribute("position",new Jt(Sn,3)),ts.setAttribute("color",new Jt(bs,3)),ts.setAttribute("uv",new Jt(Gs,2)),ts.computeVertexNormals();let fe=new ie(ts,yt?.isMaterial?yt:Object.assign(new ci({vertexColors:!0,side:Xe,map:Mr?sr:null}),{userData:{own:!Mr}}));Mr&&(fe.material.userData.own=!0),fe.receiveShadow=Tt,fe.frustumCulled=!1,i.add(fe)},Y=_.storm==="rain"?Object.assign(new Ii({vertexColors:!0,side:Xe,map:sr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,Z=O=>Y?new Et(O).multiplyScalar(.62):O;q(me,-me,0,0,O=>Z(v[O].lift?4033535:v[O].patch?_.patch:_.road),!0,Y||sr),q(.16,-.16,.03,.03,O=>O%6<3&&!v[O].patch&&!v[O].lift?16774872:v[O].patch?_.patch:_.road,!0);for(let O of[-1,1]){let G=(et,j,Mt,yt,Tt,Wt=!0)=>O>0?q(j,et,yt,Mt,Tt,Wt):q(-et,-j,Mt,yt,Tt,Wt);G(me-.5,me-.2,.035,.035,et=>v[et].patch?_.patch:15922423);let X=et=>et%2?16250094:14689836;G(me-.05,me+.2,.02,.18,X),G(me+.2,me+.62,.18,.18,X),G(me+.62,me+.82,.18,0,X),G(me+.82,me+1.3,-.02,-.02,()=>3948359),G(me+1.3,26,-.05,-3,()=>_.ground,!1),G(26,80,-3,-28,()=>_.ground,!1),G(80,130,-28,-52,()=>_.ground,!1);for(let[et,j]of[[.42,.62],[.74,.94]])q(O*(me+.98),O*(me+.98),et,j,()=>16777215,!0,bo,!1)}let it=_.sea&&Object.assign(new uo({color:_.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),ht=new ie(new qn(6e3,6e3),it||Tf(_.ground));ht.rotation.x=-Math.PI/2,ht.position.set(0,_.sea?_.sea.y:-58,1200),ht.userData.keep=!0,i.add(ht);let wt=O=>Object.assign(new be({color:new Et(_.river.color).multiplyScalar(_.river.glow*O),side:Xe}),{userData:{own:!0}});for(let{from:O,to:G,side:X}of C){let et=j=>-.05-(j-me-1.3)/16.7*2.95;q(X*14.5,X*21.5,et(14.5)+.06,et(21.5)+.06,()=>16777215,!1,wt(.55),!1,O,G),q(X*16,X*20,et(16)+.1,et(20)+.1,()=>16777215,!1,wt(1),!1,O,G)}for(let{a:O,b:G}of k){for(let fe of[-1,1])q(fe*(me+.8),fe*10.6,.01,.01,()=>4870504,!1,null,!0,O,G);let X=12,et=[],j=[],Mt=new Et,yt=(fe,ge,on,an,pn,vn=0)=>{let Dn=v[fe],Ti=ge/X*Math.PI,ti=Math.cos(Ti)*(on+vn),ws=Dn.pos.y+pn+Math.sin(Ti)*(an+vn);return[Dn.pos.x+Dn.r.x*ti,ws,Dn.pos.z+Dn.r.z*ti]},Tt=(fe,ge,on,an,pn)=>{et.push(...fe,...ge,...on,...fe,...on,...an),Mt.set(pn);for(let vn=0;vn<6;vn++)j.push(Mt.r,Mt.g,Mt.b)},Wt=Array.from({length:G-O+3},()=>Array.from({length:X+1},()=>S()*2.6)),Ie=new Et(_.ground).multiplyScalar(_.dim?1.25:.82),Sn=Ie.clone().multiplyScalar(.86);for(let fe=O;fe<G;fe+=2)for(let ge=0;ge<X;ge++){let on=Math.min(G,fe+2),an=fe-O,pn=on-O;Tt(yt(fe,ge,10.4,9.5,-1.2),yt(fe,ge+1,10.4,9.5,-1.2),yt(on,ge+1,10.4,9.5,-1.2),yt(on,ge,10.4,9.5,-1.2),an/2%6<1?9147832:5857919),Tt(yt(fe,ge,16,14.5,-4,Wt[an][ge]),yt(fe,ge+1,16,14.5,-4,Wt[an][ge+1]),yt(on,ge+1,16,14.5,-4,Wt[pn][ge+1]),yt(on,ge,16,14.5,-4,Wt[pn][ge]),(an/2+ge)%2?Ie:Sn)}for(let fe of[O,G])for(let ge=0;ge<X;ge++)Tt(yt(fe,ge,10.4,9.5,-1.2),yt(fe,ge+1,10.4,9.5,-1.2),yt(fe,ge+1,16,14.5,-4,Wt[fe-O][ge+1]),yt(fe,ge,16,14.5,-4,Wt[fe-O][ge]),4870248);let bs=new Me;bs.setAttribute("position",new Jt(et,3)),bs.setAttribute("color",new Jt(j,3)),bs.computeVertexNormals();let Gs=new ie(bs,Object.assign(new ci({vertexColors:!0,side:Xe}),{userData:{own:!0}}));Gs.castShadow=!0,i.add(Gs);let Ss=[],Mr=(fe,ge,on,an,pn)=>{let vn=(Vo,Yd)=>yt(Vo,Yd,pn,pn-.9,-1.2),Dn=vn(fe,ge),Ti=vn(fe,an),ti=vn(on,an),ws=vn(on,ge);Ss.push(...Dn,...Ti,...ti,...Dn,...ti,...ws)};for(let fe=O;fe<G;fe+=2)for(let[ge,on]of[[2.6,2.7],[X-2.7,X-2.6]])Mr(fe,ge,Math.min(G,fe+2),on,10.25);for(let fe of[O,G]){let ge=v[fe],on=fe===O?-.08:.08;for(let an=0;an<X;an++){let pn=Dn=>(Dn[0]+=ge.t.x*on,Dn[2]+=ge.t.z*on,Dn),vn=[yt(fe,an,10.4,9.5,-1.2),yt(fe,an+1,10.4,9.5,-1.2),yt(fe,an+1,10.8,9.9,-1.2),yt(fe,an,10.8,9.9,-1.2)].map(pn);Ss.push(...vn[0],...vn[1],...vn[2],...vn[0],...vn[2],...vn[3])}}let ts=new Me;ts.setAttribute("position",new Jt(Ss,3)),i.add(new ie(ts,Object.assign(new be({color:new Et(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Xe}),{userData:{own:!0}})))}let ut=new Ye,St=(O,G,X,{parent:et=i,shadow:j=!1}={})=>{let Mt=new Map;for(let yt of X){let Tt=o(yt.v.z,et);Mt.has(Tt)||Mt.set(Tt,[]),Mt.get(Tt).push(yt)}for(let[yt,Tt]of Mt){let Wt=new li(O,G,Tt.length);Tt.forEach((Ie,Sn)=>{ut.position.copy(Ie.v),ut.rotation.set(0,Ie.rot||0,0),ut.scale.setScalar(Ie.sc||1),ut.updateMatrix(),Wt.setMatrixAt(Sn,ut.matrix)}),Wt.castShadow=j,Wt.computeBoundingSphere(),yt.add(Wt)}},Gt=(O,G,X)=>O.pos.y+Zn(O,X*Math.min(G,me+1))-(G<26?.05+(G-me-1.3)/16.7*2.95:G<80?3+(G-26)/54*25:28+(G-80)/50*24),kt=(O,G=me+5)=>v.every((X,et)=>et%4||(X.pos.x-O.x)**2+(X.pos.z-O.z)**2>(X.tunnel?Math.max(G,21):G)**2),jt=O=>!_.sea||O.y>_.sea.y+1.5,ne=[];for(let O=0;O<g;O+=3)for(let G of[-1,1]){if(x()<.25)continue;let X=13+x()*40,et=v[O],j=et.pos.clone().addScaledVector(et.r,G*X);if(!kt(j))continue;j.y=Gt(et,X,G);let Mt={v:j,sc:.7+x()*.8,rot:x()*7};jt(j)&&!B(O,G,X)&&ne.push(Mt)}let[gt,Pt,Lt,Vt,Ot]=If[l](),ce=ne.filter((O,G)=>G%5);St(gt,Tn,ce.filter((O,G)=>G%3),{shadow:!0}),St(Pt,Tn,ce.filter((O,G)=>!(G%3)),{shadow:!0}),St(Lt,Tn,ne.filter((O,G)=>!(G%5))),Vt&&St(Vt,Bs,ce.filter((O,G)=>!(G%3))),Ot&&St(Ot,Bs,ne.filter((O,G)=>!(G%5)));let $t=[];for(let O=0;O<g;O+=2)for(let G of[-1,1]){let X=34+M()*60,et=v[O],j=et.pos.clone().addScaledVector(et.r,G*X).addScaledVector(et.t,M()*4);if(!kt(j))continue;j.y=Gt(et,X,G);let Mt={v:j,sc:.9+M()*1.1,rot:M()*7};jt(j)&&!_.towers&&$t.push(Mt)}if(St(gt,Tn,$t.filter((O,G)=>G%3),{parent:s}),St(Pt,Tn,$t.filter((O,G)=>!(G%3)),{parent:s}),Vt&&St(Vt,Bs,$t.filter((O,G)=>!(G%3)),{parent:s}),_.towers){let O=[[],[],[]],G=et=>Math.min(...v.map((j,Mt)=>Mt%3?1/0:Math.hypot(j.pos.x-et.x,j.pos.z-et.z))),X=[];for(let et=4;et<g;et+=9)for(let j of[-1,1])for(let Mt of[25,48,72]){let yt=v[et],Tt=Mt+S()*9,Wt=yt.pos.clone().addScaledVector(yt.r,j*Tt);if(S()<.12||G(Wt)<21||X.some(Sn=>(Sn.x-Wt.x)**2+(Sn.z-Wt.z)**2<400))continue;Wt.y=Gt(yt,Tt,j),X.push(Wt);let Ie=Mt===25?S()<.75?0:1:Math.floor(S()*3);O[Ie].push({v:Wt,rot:Math.atan2(yt.t.x,yt.t.z),tone:Math.floor(S()*3),far:Mt>60})}D_().forEach(({geo:et,material:j,frames:Mt},yt)=>{St(et,j,O[yt].filter(Tt=>!Tt.far)),St(et,j,O[yt].filter(Tt=>Tt.far),{parent:s}),Mt.forEach((Tt,Wt)=>St(Tt,Bs,O[yt].filter(Ie=>Ie.tone===Wt)))})}let Qt=Pf[l](),ye=[];for(let O=0;O<24&&ye.length<3;O++){let G=z(.06+O%3*.3+S()*.24),X=S()<.5?1:-1,et=v[G],j=Qt.off+S()*6,Mt=et.pos.clone().addScaledVector(et.r,X*j);Mt.y=Gt(et,j,X)-.6,!(!kt(Mt,Qt.off-12)||!jt(Mt)||ye.some(yt=>yt.v.distanceTo(Mt)<250))&&ye.push({v:Mt,rot:Math.atan2(-et.r.x*X,-et.r.z*X),sc:Qt.grow||1})}if(St(Qt.solid,Tn,ye,{shadow:!0}),Qt.glow&&St(Qt.glow,Bs,ye),_.sea){let O=[];for(let G=10;G<g;G+=26)for(let X of[-1,1]){let et=v[G],j=et.pos.clone().addScaledVector(et.r,X*(105+S()*90));j.y=_.sea.y;let Mt={v:j,rot:S()*7,sc:1.2+S()*1.4};kt(j,95)&&O.push(Mt)}St(L_(),Tn,O)}let Ce=[];for(let O=0;O<g;O+=2)for(let G of[-1,1]){let X=me+2.4+M()*5,et=v[O],j=et.pos.clone().addScaledVector(et.r,G*X).addScaledVector(et.t,M()*4);j.y=Gt(et,X,G);let Mt={v:j,sc:.22+M()*.3,rot:M()*7};!A(O,3)&&!B(O,G,X)&&Ce.push(Mt)}St(oe([[Ge(.9,1.6,5),_.tuft[0],0,.7],[Ge(.7,1.1,5),_.tuft[1],.7,.5]]),Tn,Ce,{parent:s});let P=[],vt=[],ot=[];for(let O=8;O<g-4;O+=15){if(A(O,2))continue;let G=v[O],X=O/15%2<1?1:-1,et=Math.atan2(G.t.x,G.t.z)+(X>0?0:Math.PI),j=G.pos.clone().addScaledVector(G.r,X*(me+2.1));j.y=G.y-G.lift+Zn(G,X*(me+1))-.1,P.push([O,X,3]),vt.push({v:j,rot:et}),ot.push({v:j.clone().addScaledVector(G.r,-X*1.7).add(new Mo(0,6.35,0)),rot:et})}St(oe([[Kt(.1,.16,6.5,6),4870236,0,3.25],[Ut(1.9,.1,.1),4870236,-.9,6.5],[Ut(.66,.12,.36),2895928,-1.7,6.46]]),Tn,vt),St(Ut(.5,.07,.26),wm,ot);let At=[];for(let O=0;O<=g;O+=2)for(let G of[-1,1]){let X=v[O],et=X.pos.clone().addScaledVector(X.r,G*(me+1.04));et.y=(O&&v[O-1].lift>X.lift?X.pos.y:X.y)+Zn(X,G*(me+1))+.42,At.push({v:et,rot:Math.atan2(X.t.x,X.t.z)})}St(Ut(.12,1.06,.16),Tf(5660009),At);let at=E_(),Bt=(O,G,X,et=7.6)=>{let j=v[O],Mt=new Oe,yt=me+1.7;P.push([O,1,3],[O,-1,3]);for(let Wt of[-yt,yt])fi(.55,et+3,.55,5857648,Wt,(et-3)/2,0,Mt),fi(1.2,.5,1.2,2764600,Wt,.1,0,Mt);for(let Wt of[et-.2,et+2.1])fi(yt*2+.55,.22,.3,5857648,0,Wt,.12,Mt);for(let Wt=-yt+1.2;Wt<yt-1;Wt+=2.4){let Ie=fi(.12,2.6,.12,7634317,Wt,et+.95,.2,Mt);Ie.rotation.z=Math.round(Wt/2.4)%2?.75:-.75}let Tt=at.sign(G,me*2-1,2.1,"#11141d","#ffffff");Tt.position.set(0,et+.95,-.14),Tt.rotation.y=Math.PI,Mt.add(Tt),fi(me*2-.7,.22,.12,X,0,et+2,-.14,Mt),fi(me*2-.7,.22,.12,X,0,et-.1,-.14,Mt);for(let Wt of[-6,-2,2,6]){let Ie=new ie(new En(.5,.14,.2),wm);Ie.position.set(Wt,et-.38,-.1),Mt.add(Ie)}Mt.position.set(j.pos.x,j.y,j.pos.z),Mt.lookAt(Mt.position.clone().add(j.t)),i.add(Mt)};for(let O=150,G=0;O<g-60;O+=190,G++){if(v[O].lift||A(O,8)||nt.some(j=>Math.abs(j-O)<30))continue;let[X,et]=N_[G%N_.length];Bt(O,X,et)}let xt=[],Ft=[L+6,L+20,R-20,R-6];for(let O of Ft)for(let G of[-1,1]){let X=v[O],et=new Oe;P.push([O,G,8]);for(let Mt=0;Mt<5;Mt++)fi(1.7,1+Mt*.8,14,Mt%2?10134453:8555680,G*Mt*1.7,(1+Mt*.8)/2,0,et);for(let Mt of[-7,0,7])fi(.22,9,.22,5857648,G*8.2,4.5,Mt,et);let j=fi(7.6,.24,15,O<L+14?4033535:15025467,G*5,9,0,et);j.rotation.z=G*.12,et.position.copy(X.pos).addScaledVector(X.r,G*(me+3.6)),et.position.y-=1,et.rotation.y=Math.atan2(X.t.x,X.t.z),i.add(et);for(let Mt=0;Mt<3;Mt++)for(let yt=-6;yt<=6;yt+=1.5){let Tt=X.pos.clone().addScaledVector(X.r,G*(me+3.6+Mt*2)).addScaledVector(X.t,yt+x()*.5);Tt.y=X.pos.y+1+Mt,xt.push({v:Tt,sc:1,rot:x()*7,row:Mt})}}let U=[15025467,4033535,15906852,15922423].map(O=>oe([[Ut(.36,.48,.24),O,0,.24],[new Zi(.15,0),13209446,0,.64]])),T=[];for(let O of Ft)for(let G of[-1,1])for(let X=0;X<5;X++)for(let et=-6.6;et<=6.6;et+=.8){if(M()<.25)continue;let j=v[O],Mt=j.pos.clone().addScaledVector(j.r,G*(me+3.6+X*1.7)).addScaledVector(j.t,et);Mt.y=j.pos.y+X*.8,T.push({v:Mt,rot:Math.atan2(j.t.x,j.t.z),shirt:Math.floor(M()*4)})}U.forEach((O,G)=>St(O,Tn,T.filter(X=>X.shirt===G),{parent:G<2?i:s}));let tt=[],_t=[];for(let O=30;O<g-30;O+=4){let G=v[O];if(Math.abs(G.curve)<.014||A(O,4))continue;let X=G.curve>0?-1:1,et=G.pos.clone().addScaledVector(G.r,X*(me+2.4));et.y=G.y+Zn(G,X*(me+1))-.2,tt.push({v:et}),P.push([O,X,3]),O%12<4&&_t.push({i:O,outside:X})}let ft=()=>{let O=new Fn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};St(oe([[ft(),1513759,0,.25],[ft(),15264752,0,.72],[ft(),1513759,0,1.19]]),Tn,tt,{shadow:!0});for(let{i:O,outside:G}of _t){let X=v[O],et=at.sign(X.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");et.position.copy(X.pos).addScaledVector(X.r,G*(me+3.3)),et.position.y+=2.2+Zn(X,G*(me+1)),et.rotation.y=Math.atan2(X.t.x,X.t.z)+Math.PI,i.add(et)}let It=[zi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,G=0;O<R-10;O+=85,G++){if(A(O,6))continue;let X=v[O],et=G%2?1:-1,j=new Oe;fi(.3,4,.3,2764600,-4,2,0,j),fi(.3,4,.3,2764600,4,2,0,j);let Mt=at.sign(It[G%It.length],10,2.8);Mt.position.set(0,5.2,-.02),Mt.rotation.y=Math.PI,j.add(Mt),fi(10.2,3,.1,2764600,0,5.2,.07,j),j.position.copy(X.pos).addScaledVector(X.r,et*(me+7)),j.position.y-=1.2,j.lookAt(j.position.clone().add(X.t)),i.add(j),P.push([O,et,5])}Bt(L,zi.gameName.toUpperCase(),"#3d8bff"),nt.forEach((O,G)=>Bt(O,"CHECKPOINT "+(G+1),"#ff7a1a")),Bt(R,"FINISH","#3d8bff");let Dt=(O,G,X,et)=>{let j=v[G];O.position.copy(j.pos).addScaledVector(j.r,X),O.position.y=Math.max(j.y,v[G+2].y)+Zn(j,X)+et,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(j.t.x,j.t.z),Math.atan(j.bank)),i.add(O)},dt=new Ci([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new bt(...O))),pt=[],Nt=Object.assign(new be({color:new Et(3528447).multiplyScalar(2.4),side:Xe}),{userData:{own:!0}});for(let O=0;O<9;O++){let G=z(.05+O*.105+x()*.03),X=v[G];if(X.lift||v[G+6].lift)continue;let et=Ct(X.curve*260,-4,4),j=new Oe;for(let Mt=0;Mt<3;Mt++){let yt=new ie(new ho(dt),Nt);yt.rotation.x=Math.PI/2,yt.position.z=Mt*2-2,j.add(yt)}Dt(j,G,et,.12),pt.push({i:G,x:j.position.x,z:j.position.z})}let Zt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(G=>[Ut(.4,.42,.2),G%2?16250094:14689836,-1+G*.4,O,0])),$=[-1,1].flatMap(O=>[[Ut(.14,1.55,.14),2764600,O,.78,.14],[Ut(.3,.1,.8),2764600,O,.05,.14],[Ut(.22,.22,.22),16757279,O,1.66,.14]]),mt=[],Rt=oe([...Zt,...$]);for(let O=0;O<10&&!m.plain;O++){let G=z(.1+O*.088+x()*.02),X=v[G];if(v.slice(G-25,G+8).some(Mt=>Mt.lift||Mt.tunnel)||nt.some(Mt=>Math.abs(Mt-G)<8))continue;let et=(X.curve>0?-1:X.curve<0||x()<.5?1:-1)*(2.5+x()*3),j=new ie(Rt,Tn);j.castShadow=!0,j.position.copy(X.pos).addScaledVector(X.r,et),j.position.y=X.y+Zn(X,et),j.rotation.y=Math.atan2(X.t.x,X.t.z),j.userData.moving=!0,i.add(j),mt.push({i:G,x:j.position.x,z:j.position.z,y:j.position.y,off:et,mesh:j})}return at.paint(),h2(i,o,[Nt,at.surface]),{id:t,name:a,layout:c,S:v,n:g,start:L,finish:R,cps:nt,pads:pt,hazards:mt,tunnels:k,biome:_,biomeName:l,mirror:f,wet:Y,beside:P,world:i,sky:y,extra:s,slices:[...r.values()]}}var Lf=[0,45,85,125,165,205],H_=Math.PI*.75,u2=Math.PI*2.25;function Df(n){let t=1;for(;t<Lf.length&&n>=Lf[t];)t++;let e=Lf[t-1],i=Lf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function G_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Df(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,d=s/2,u=Math.min(i,s)/2-9,p=m=>H_+(u2-H_)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,d,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,M=x<r;t.beginPath(),t.arc(f,d,u,p(x),p(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=p(r);return t.beginPath(),t.moveTo(f+Math.cos(_)*u*.68,d+Math.sin(_)*u*.68),t.lineTo(f+Math.cos(_)*(u+5),d+Math.sin(_)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Am=.621371,f2=3.28084,d2=()=>/-(US|GB|LR)$/i.test(navigator.language||""),rr=ct.get("miles")??d2(),V_=()=>rr;function W_(n){rr=n,ct.set("miles",n)}var Rm=()=>rr?"mph":"km/h",Cm=n=>n*(rr?Am:1),or=n=>`${Math.round(Cm(n))} ${Rm()}`,Qi=(n,t=1)=>`${(n*(rr?Am:1)).toFixed(t)} ${rr?"miles":"km"}`,So=n=>rr?`${+(n*Am).toFixed(n<50?1:0)} miles`:`${n} km`,Vr=(n,t=1)=>`${Math.round(n*(rr?f2:1)/t)*t} ${rr?"ft":"m"}`;var Im=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,bc=["","Bronze","Silver","Gold"],p2=["","\u{1F949}","\u{1F948}","\u{1F947}"],Nf=3528447,m2=11889663,g2=16761375,Pm={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Im},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:or},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Vr(n)}},Sc=(n,t)=>t==null||!t?0:n.medals.filter(e=>Pm[n.kind].low?t<=e:t>=e).length;function X_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(F,q)=>[Math.sin(F)*q,Math.cos(F)*q],h=(F,q,Y,Z)=>Array.from({length:Z},(it,ht)=>c(q+(Y-q)*(ht+1)/Z,F)),f=(F,q,Y,Z)=>Array.from({length:Z},(it,ht)=>c(s[F],q+(Y-q)*(ht+1)/Z));function d(F,q,Y){let Z=[],it=F;for(let ht=0;ht<Y;ht++){it+=.2;let wt=c(it,q);for(let ut=0;ut<40;ut++){let[St,Gt]=c(it+t.random()*.06,q+(ht%2?1:-1)*(12+t.random()*34));if(r(St,Gt,9)){wt=[St,Gt];break}}Z.push(wt)}return Z}let u=t.trials({arc:h,spoke:f,wild:d,ring:e,S:s,TURN:l}).map((F,q)=>({id:`trial${q}`,kind:"trial",...F}));for(let F of u){let[q,Y]=F.route[0],[Z,it]=F.from,ht=Math.atan2(q-Z,Y-it),wt=[Z,it];t:for(let ut=0;ut<60;ut+=4)for(let St of F.open?[0,6,-6]:[i+4.5,-i-4.5]){let Gt=Z-Math.sin(ht)*ut+Math.cos(ht)*St,kt=it-Math.cos(ht)*ut-Math.sin(ht)*St;if(r(Gt,kt,5)){wt=[Gt,kt];break t}}[F.px,F.pz]=wt,F.h=Math.atan2(q-F.px,Y-F.pz),F.x=F.px-Math.sin(F.h)*14,F.z=F.pz-Math.cos(F.h)*14}t.zones.forEach(([F,q,Y=e],Z)=>{let[it,ht]=c(F-34/Y,Y);u.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:F,to:q,r:Y,x:it,z:ht,h:F-34/Y+Math.PI/2});for(let wt of[-i+.5,i-.5])o(Array.from({length:21},(ut,St)=>c(F+(q-F)*St/20,Y+wt)),.4,.07,m2);for(let wt of[F,q])m("DRIFT ZONE",...c(wt,Y),wt+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((F,q)=>{let[Y,Z]=c(F.a,40);u.push({id:`trap${q}`,kind:"trap",name:t.trapNames[q],medals:[190,225,245],x:Y,z:Z,h:F.a})});{let F=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:F.x-Math.sin(F.dir)*70,z:F.z-Math.cos(F.dir)*70,h:F.dir})}let p=F=>Object.assign(F,{userData:{own:!0}}),_=(F,q=1)=>p(new be({color:new Et(F).multiplyScalar(1.6),transparent:q<1,opacity:q,depthWrite:q>=1,side:Xe}));function m(F,q,Y,Z,it,ht,wt,ut){let St=new Oe,Gt=t.steel,kt=it/2-.3;for(let ne of[-kt,kt]){let gt=new ie(new En(ut?.5:.16,ht,ut?.5:.16),Gt);gt.position.set(ne,ht/2,0),St.add(gt)}let jt=La(F,it,ut?2:1.1,"#11141d",wt);jt.position.y=ht,St.add(Af(jt)),St.position.set(q,0,Y),St.rotation.y=Z+Math.PI,n.add(St)}let x=new $l(3.1,4,36),M=new ei(.5,.5,26,8,1,!0),S=_(Nf),y=_(Nf,.2);for(let F of u)if(F.kind==="trial"){let q=new ie(x,S),Y=new ie(M,y);q.rotation.x=-Math.PI/2,q.position.set(F.px,.08,F.pz),Y.position.set(F.px,13,F.pz),n.add(q,Y),m("TIME TRIAL",F.px+Math.sin(F.h)*5,F.pz+Math.cos(F.h)*5,F.h,4.4,3.4,"#35d6ff")}let E=new Fn(i-.6,.26,8,40),b=new ei(.6,.6,60,8,1,!0),g=[1,.3].map((F,q)=>{let Y=new Oe,Z=_(Nf,F);return Y.add(new ie(E,Z)),q||Y.add(new ie(b,y)),Y.children[0].position.y=1.6,Y.visible=!1,Y.userData.skin=Z,n.add(Y),Y});function v(){g.forEach((F,q)=>{let Y=N&&N.route[z+q];if(F.visible=!!Y,!Y)return;let Z=N.route[z+q-1]||[N.px,N.pz];F.position.set(Y[0],0,Y[1]),F.rotation.y=Math.atan2(Y[0]-Z[0],Y[1]-Z[1]),F.userData.skin.color.set(z+q===N.route.length-1?g2:Nf).multiplyScalar(1.6)})}let L=()=>{let F=ct.get("events"+a);return F&&typeof F=="object"?F:{}},R=F=>F.kind==="trap"?ct.get(`trap${a}${F.id.slice(4)}`):F.kind==="jump"?ct.get("jump"+a):L()[F.id],N=null,z=0,k=0,V=null,J=0,nt=null,A={};function C(){let F=ct.get("eventWins")||{},q=Object.fromEntries(u.map(Y=>[t.id+"/"+Y.id,Sc(Y,A[Y.id])]).filter(([Y,Z])=>Z>(F[Y]||0)));Object.keys(q).length&&ct.set("eventWins",{...F,...q})}A=Object.fromEntries(u.map(F=>[F.id,R(F)])),C();function B(F,q){let Y=A[F.id],Z=Pm[F.kind],it=!Y||(Z.low?q<Y:q>Y),ht=Sc(F,q),wt=Sc(F,Y);it&&((F.kind==="trial"||F.kind==="drift")&&ct.set("events"+a,{...L(),[F.id]:+q.toFixed(2)}),A[F.id]=q,C());let ut=ht<3?`${bc[ht+1]} is ${Z.show(F.medals[ht])}`:"";return{text:`${p2[ht]} ${Z.show(q)}${it&&Y?"  NEW BEST":""}`.trim(),more:`${F.name}. ${ht?`${bc[ht]} medal. `:""}${ut}`,secs:2.4,tone:ht?1040:520,medal:ht,fresh:ht>wt}}let H=()=>{N=null,V=null,v()};return{events:u,stop:H,get target(){return N?{x:N.route[z][0],z:N.route[z][1],name:z===N.route.length-1?"Finish":`Gate ${z+1}`}:null},get line(){if(N){let F=[...N.medals].reverse().find(q=>k<=q);return`\u23F1\uFE0F ${Im(k)}   Gate ${z+1} of ${N.route.length}${F?`   ${bc[N.medals.indexOf(F)+1]} ${Im(F)}`:""}`}if(V){let F=V.medals.find(q=>J<q);return`\u{1F300} ${Math.round(J)} points${F?`   ${bc[V.medals.indexOf(F)+1]} ${F}`:"   Gold!"}`}return""},table:()=>u.map(F=>{let q=A[F.id],Y=Sc(F,q),Z=Pm[F.kind];return{...F,icon:Z.icon,word:Z.word,medal:Y,best:q?Z.show(q):"",want:Y<3?`${bc[Y+1]}: ${Z.show(F.medals[Y])}`:"Gold won"}}),won:()=>u.filter(F=>Sc(F,A[F.id])).length,record(F,q){let Y=u.find(it=>it.id===F);return B(Y,q)},update(F,q,Y){if(Y)return null;let Z=u.find(St=>St.kind==="trial"&&Math.hypot(F.x-St.px,F.z-St.pz)<4.2)||null,it=Z&&Z!==nt;if(nt=Z,it)return N=Z,z=0,k=0,V=null,v(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){k+=q;let[St,Gt]=N.route[z];if(Math.hypot(F.x-St,F.z-Gt)<i+1){if(z++,z<N.route.length)return v(),{tone:700+z*20};let kt=N,jt=k;return H(),B(kt,jt)}return k>N.medals[0]*1.6+8?(H(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let ht=Math.hypot(F.x,F.z),wt=(Math.atan2(F.x,F.z)+l*2)%l,ut=u.find(St=>St.kind==="drift"&&Math.abs(ht-St.r)<i+6&&((wt-St.from)%l+l)%l<St.to-St.from)||null;if(ut&&!V)return V=ut,J=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(V&&ut===V)F.drifting&&!F.air&&(J+=Math.abs(Math.sin(Ct(F.lead,-1.2,1.2)))*Math.hypot(F.vx,F.vz)*q*10);else if(V){let St=V,Gt=J;if(V=null,Gt>20)return B(St,Gt)}return null}}}var $_=52,x2=2.4,_2=1.25,y2=130,Dm=n=>Object.assign(n,{userData:{own:!0}}),Lm=n=>new Et(n).lerp(new Et(791860),.78).getHex(),q_=n=>({...n,hills:n.hills.map(Lm),peak:n.peak&&{...n.peak,color:Lm(n.peak.color),top:n.peak.glow?n.peak.top:Lm(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),v2=new Et(1318204),Y_=n=>n.lerp(v2,.86),Nm=(n,t)=>Dm(new be({map:Ji(),color:n,transparent:!0,opacity:t,blending:Bn,depthWrite:!1,fog:!1}));function Z_(n,t){let e=[],i=t.spokes,s=t.half+x2,r=(S,y,E,b)=>{t.clear(S,y)&&e.push({x:S,z:y,face:Math.atan2(-b,E),lean:0,spin:0,way:0,down:!1})};for(let S of t.rings)for(let y=0,E=Math.round(Math.PI*2*S/$_/2)*2;y<E;y++){let b=(y+.5)/E*Math.PI*2,g=y%2?1:-1,v=Math.sin(b),L=Math.cos(b);i.every(R=>Math.abs(Math.atan2(Math.sin(b-R),Math.cos(b-R)))*S>20)&&r(v*(S+s*g),L*(S+s*g),v*g,L*g)}for(let S of i)for(let y=44,E=0;y<t.ring-20;y+=$_,E++){if(t.rings.some(L=>Math.abs(L-y)<20))continue;let b=E%2?1:-1,g=Math.cos(S)*b,v=-Math.sin(S)*b;r(Math.sin(S)*y+g*s,Math.cos(S)*y+v*s,g,v)}let o=(S,y)=>{let E=new li(S,y,e.length);return E.frustumCulled=!1,n.add(E),E},a=o(oe([[Kt(.09,.15,6.4,8),5857914,0,3.2],[Ut(2.3,.12,.12),5857914,-1.1,6.3],[Ut(1,.16,.4),3949398,-2.1,6.27]]),Tn);a.castShadow=!0;let l=o(oe([[Ut(.84,.06,.3),16777215,-2.1,6.17]]),Dm(new be({color:t.night?new Et(16765066).multiplyScalar(3):15986658}))),c=new qn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,Nm(16762490,.55)):null,f=new Ye,d=new W,u=new W(0,1,0),p=new Ai;function _(S,y){f.position.set(S.x,0,S.z),f.scale.setScalar(1),p.setFromAxisAngle(u,S.face),f.quaternion.setFromAxisAngle(d.set(Math.cos(S.way),0,-Math.sin(S.way)),S.lean).multiply(p),f.updateMatrix(),a.setMatrixAt(y,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(S.down?0:1),f.updateMatrix(),l.setMatrixAt(y,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(y,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(_);let m=null,x=[];t.night&&(m=new jl(16773590,62,130,.52,.8,.6),n.add(m,m.target),x=[-.62,.62].map(S=>{let y=new Ri(Dm(new yi({map:Ji(),color:16773590,transparent:!0,blending:Bn,depthWrite:!1})));return y.scale.setScalar(.9),y.userData.side=S,n.add(y),y}));let M=0;return{posts:e,beam:m,count(){let S=M;return M=0,S},update(S,y){let E=Math.hypot(S.vx,S.vz),b=Math.sin(S.h),g=Math.cos(S.h);e.forEach((v,L)=>{let R=v.x-S.x,N=v.z-S.z,z=Math.abs(R)+Math.abs(N);if(v.down&&v.spin&&(v.spin+=Math.sin(Math.max(.2,v.lean))*9*y,v.lean+=v.spin*y,v.lean>1.53&&(v.lean=1.53,v.spin=v.spin>1.2?-v.spin*.22:0),v.moved=!0),v.down){z>y2*1.4&&(v.down=!1,v.lean=v.spin=0,v.moved=!0);return}if(z>4||E<2||S.y>5)return;let k=Math.max(-1.2,Math.min(1.2,R*b+N*g));Math.hypot(R-b*k,N-g*k)>_2||(Object.assign(v,{down:!0,moved:!0,way:Math.atan2(S.vx,S.vz),spin:1.6+E*.07}),M++,S.vx*=.985,S.vz*=.985)})},frame(S){if(e.forEach((b,g)=>{b.moved&&(_(b,g),b.moved=!1)}),!m)return;let y=Math.sin(S.h),E=Math.cos(S.h);m.position.set(S.x+y*2.4,S.y+5,S.z+E*2.4),m.target.position.set(S.x+y*24,S.y-.5,S.z+E*24);for(let b of x)b.position.set(S.x+y*2.12+E*b.userData.side,S.y+.62,S.z+E*2.12-y*b.userData.side)}}}var J_=3.4,M2=26,K_=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],fs={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},b2={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Um=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Kt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Uf=(n,t,e)=>[[Ut(1.5,.18,.06),16774088,0,e,n],[Ut(1.5,.18,.06),16726576,0,e,-t]],S2=[()=>oe([[Ut(1.8,.62,4),16777215,0,.72],[Ut(1.6,.58,2.2),1778224,0,1.3,-.35],[Ut(1.5,.12,1.8),16777215,0,1.62,-.4],...Uf(2.02,2.02,.78),...Um(.82,1.25)]),()=>oe([[Ut(1.95,1.75,4.6),16777215,0,1.4],[Ut(1.75,.62,.1),1778224,0,1.75,2.3],[Ut(1.99,.5,1),1778224,0,1.75,1.35],...Uf(2.33,2.33,.8),...Um(.86,1.5)]),()=>oe([[Ut(1.9,.6,4.9),16777215,0,.85],[Ut(1.7,.75,1.6),1778224,0,1.45,.45],[Ut(1.6,.12,1.4),16777215,0,1.86,.4],[Ut(1.5,.1,1.9),2764602,0,1.17,-1.4],...Uf(2.47,2.47,.9),...Um(.86,1.55)])];function j_(n,t,e){let i=Math.PI*2,s=(A,C)=>[Math.sin(A)*C,Math.cos(A)*C],r=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)*A/3);return Array.from({length:H},(F,q)=>s(C+(B-C)*q/H,A))},o=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)/3);return Array.from({length:H},(F,q)=>s(A,C+(B-C)*q/H))};function a(A){let C=A.length,B=Z=>A[(Z+C)%C],H=A.map((Z,it)=>{let[ht,wt]=B(it-1),[ut,St]=B(it+1),Gt=Math.hypot(ut-ht,St-wt)||1;return[Z[0]-(St-wt)/Gt*J_,Z[1]+(ut-ht)/Gt*J_]});for(let Z=0;Z<3;Z++)H=H.map((it,ht)=>{let wt=[0,0];for(let ut=-3;ut<=3;ut++){let St=H[(ht+ut+C)%C];wt[0]+=St[0]/7,wt[1]+=St[1]/7}return wt});let F=H.map((Z,it)=>Math.hypot(H[(it+1)%C][0]-Z[0],H[(it+1)%C][1]-Z[1])||.01),q=H.map((Z,it)=>Math.atan2(H[(it+1)%C][0]-Z[0],H[(it+1)%C][1]-Z[1])),Y=q.map((Z,it)=>Math.abs(Be(q[(it+C-2)%C],q[(it+2)%C]))/(F[it]*4));return{pts:H,len:F,h:q,bend:Y,N:C}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,C)=>{let B=l[C+1]??l[0]+i,H=[...o(A,0,t.ring),...r(t.ring,A,B),...o(B,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,f=new Ye,d=21,u=S2.map(A=>{let C=new li(A(),Tn,d/3);return C.castShadow=!0,C.frustumCulled=!1,n.add(C),C}),p=A=>new qn(6,17).rotateX(-Math.PI/2).translate(0,.085,A+8),_=t.night&&Nm(16773324,.3),m=(A,C,B,H)=>{let F=new li(A,C,H);return F.instanceMatrix=B,F.frustumCulled=!1,n.add(F),F},x=new Rr(new Float32Array(48),16);if(t.night){let A=Object.assign(new be({vertexColors:!0,color:new Et(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([C,B],H)=>{m(oe(Uf(C,C,B)),A,u[H].instanceMatrix,d/3),m(p(C),_,u[H].instanceMatrix,d/3)}),m(p(2),_,x,3)}let M=Array.from({length:d},(A,C)=>{let B=C%3,H=Math.floor(C/3),F=c[C%c.length];return u[B].setColorAt(H,new Et(K_[Math.floor(h()*K_.length)])),{kind:B,slot:H,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((A,C)=>({rival:A,road:c[C*2%c.length],at:(C+.5)/3*c[C*2%c.length].N,v:0,top:24+C*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),y=[...M,...S],E=(A,C)=>{for(;C>0;){let B=Math.floor(A.at)%A.road.N,H=(1-A.at%1)*A.road.len[B];if(C<H){A.at+=C/A.road.len[B];break}C-=H,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function b(A){let{pts:C,h:B,N:H}=A.road,F=Math.floor(A.at)%H,q=A.at%1,Y=C[F],Z=C[(F+1)%H];A.x=Ne(Y[0],Z[0],q)+A.knock[0],A.z=Ne(Y[1],Z[1],q)+A.knock[1],A.h=B[F]+Be(B[F],B[(F+1)%H])*q}for(let A of y)b(A);let g=(A,C)=>{let B=Math.floor(A.at),H=99;for(let F=0;F<14;F++)H=Math.min(H,Math.sqrt(C/Math.max(1e-4,A.road.bend[(B+F)%A.road.N])+F*3*14));return H},v=null,L=null,R=4,N=new Oe;{let A=(H,F)=>Object.assign(new be({color:new Et(16761375).multiplyScalar(F),transparent:H<1,opacity:H,depthWrite:H>=1,side:Xe}),{userData:{own:!0}}),C=new ie(new Fn(6.4,.26,8,40),A(1,1.6)),B=new ie(new ei(.7,.7,70,8,1,!0),A(.22,1.4));C.position.y=1.6,B.position.y=35,N.add(C,B),N.visible=!1,n.add(N)}function z(A){let{road:C}=A,B=[],H=Math.floor(A.at),F=0;for(;B.length<fs.rings;)F+=C.len[H%C.N],H++,F>=fs.length*(B.length+1)/fs.rings&&B.push({x:C.pts[H%C.N][0],z:C.pts[H%C.N][1],h:C.h[H%C.N],after:F});for(let q of B)q.after=F-q.after;v={c:A,count:3,clock:0,route:B,next:0,left:F,mine:F},k(),L={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let k=()=>{let A=v.route[v.next];N.position.set(A.x,0,A.z),N.rotation.y=A.h,N.visible=!0};function V(A){v=null,N.visible=!1,R=fs.rest,L=A||L}function J(A,C,B){let H=v?.c===A&&v.count<=0,F=Math.sin(A.h),q=Math.cos(A.h);if(H)return Math.min(g(A,52),b2[A.rival.name]*(1-Ct((v.mine-v.left)/1400,-.05,.07)));let Y=Math.min(A.top,g(A,9));if(v?.c===A)return Math.min(g(A,30),Math.max(Y,Math.min(38,B)));let Z=!1;for(let it of[...y,{x:C.x,z:C.z,v:B,h:C.h,me:!0}]){if(it===A||it.size<.5)continue;let ht=it.x-A.x,wt=it.z-A.z,ut=ht*F+wt*q;if(ut<0||ut>M2||Math.abs(ht*q-wt*F)>2.3)continue;let St=Math.cos(Be(A.h,it.h));!it.me&&St<.4||(Y=Math.min(Y,Math.max(0,it.v*St)+Math.max(0,ut-8)*.9),it.me&&ut<12&&B<3&&(Z=!0))}return A.blocked=Z,nt(A,C,B)?0:Y}function nt(A,C,B){if(B<8||A.v<.1&&A.calm||Math.abs(A.x-C.x)>160||Math.abs(A.z-C.z)>160||Math.abs(Math.cos(Be(A.h,Math.atan2(C.vx,C.vz))))>.75)return!1;let H=A.x-C.x,F=A.z-C.z;if(Math.abs(H*C.vz-F*C.vx)/B<4.2)return!1;let Y=Math.max(A.v,7),Z=Math.sin(A.h)*Y,it=Math.cos(A.h)*Y;for(let ht=.1;ht<2.1;ht+=.1)if(Math.hypot(H+(Z-C.vx)*ht,F+(it-C.vz)*ht)<6.5)return!0;return!1}return{solids:(A,C)=>y.filter(B=>B.size>.9&&Math.abs(B.x-A)<14&&Math.abs(B.z-C)<14).map(B=>({x:B.x,z:B.z,r:1.15,car:B})),bump(A,C,B){A.shove[0]=Ct(A.shove[0]-C*.9,-2,2),A.shove[1]=Ct(A.shove[1]-B*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!v)return null;let{x:A,z:C}=v.route[v.next];return{x:A,z:C,name:v.next===fs.rings-1?"Finish":`Ring ${v.next+1}`}},get line(){if(!v)return"";if(v.count>0)return`\u{1F3C1} Duel with ${v.c.rival.name}`;let A=Math.round(v.left-v.mine);return`\u{1F3C1} ${Vr(v.mine,5)} to go, ${A<0?"behind":"ahead"} by ${Vr(Math.abs(A))}`},get busy(){return!!v||R>fs.rest-3},get duel(){return v},cars:M,cruisers:S,get dots(){return e[0].car.visible?S.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return y.filter(A=>A.size>.5)},stop:()=>{v&&V({text:"",more:"Duel called off",tone:300})},summon(A,C){let B=S[A],H=0,F=1e9;return B.road.pts.forEach((q,Y)=>{let Z=(q[0]-C.x)**2+(q[1]-C.z)**2;Z<F&&(F=Z,H=Y)}),B.at=H,b(B),R=0,B},update(A,C,B){let H=Math.hypot(A.vx,A.vz),F=Math.sin(A.h),q=Math.cos(A.h),Y=!1;for(let it of y){let ht=it.x-A.x,wt=it.z-A.z;if(Math.abs(ht)>20||Math.abs(wt)>20||it.size<.9){it.side=9;continue}let ut=ht*F+wt*q,St=Math.abs(ht*q-wt*F);it.side>0&&it.side<9&&ut<=0&&St<3.5&&St>1.9&&!it.calm&&H>27&&H-it.v*Math.cos(Be(A.h,it.h))>14&&(Y=!0),it.side=ut>0?Math.min(8,ut):0,ut<0&&(it.side=-1)}if(v){let it=v,ht=Math.ceil(it.count);if(gate=it.route[it.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),it.mine=off+gate.after,it.count>0)it.count-=C,it.count<=0?L={text:"GO",secs:.8,tone:990}:Math.ceil(it.count)<ht&&(L={text:String(Math.ceil(it.count)),secs:.8,tone:440});else{it.clock+=C;let wt=it.c.rival.name;off<fs.reach&&it.next<fs.rings-1?(it.next++,k(),L={tone:700+it.next*60}):off<fs.reach?V({text:"YOU WIN!",more:`You beat ${wt} by ${Vr(Math.max(1,it.left))}`,secs:2.2,tone:1040,won:!0}):it.left<=0?V({text:`${wt.toUpperCase()} WINS`,more:`You were ${Math.round(it.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||it.clock>90)&&V({text:"",more:`${wt} drove off`,tone:300})}}else if(B){R=Math.max(0,R-C);for(let it of S){let ht=Math.hypot(it.x-A.x,it.z-A.z);if(it.near=!R&&it.size>.9&&ht<fs.near&&H>9&&Math.abs(Be(it.h,A.h))<1?it.near+C:0,it.near>fs.wait){it.near=0,z(it);break}}}let Z=L;return L=null,Z||(Y?{near:!0}:null)},frame(A,C,B,H,F){let q=Math.hypot(A.vx,A.vz);for(let Y of y){let Z=B(Y)&&!(H&&Y.slot>3),it=Math.hypot(Y.x-A.x,Y.z-A.z);Z&&Y.size<.05&&it<60&&C||(Y.size=Ct(Y.size+(Z?1:-1)*C*3,0,1));let ht=J(Y,A,q),wt=v?.c===Y&&v.count<=0;Y.calm=Math.max(0,(Y.calm||0)-C);let ut=Y.calm&&!wt?Math.min(ht,3):ht;Y.push=Ct((ut-Y.v)*3,-24,wt?19:6),Y.v=Math.max(0,Y.v+Y.push*C),E(Y,Y.v*C),wt&&(v.left-=Y.v*C);for(let ne of[0,1])Y.shove[ne]*=Math.exp(-C*.9),Y.knock[ne]+=(Y.shove[ne]-Y.knock[ne])*Math.min(1,C*16);let St=Y.h;if(b(Y),Y.turn=C?Be(St,Y.h)/C:0,Y.blocked&&it<14?(Y.stuck+=C,Y.stuck>1.6&&(Y.stuck=-5,F())):Y.stuck>0?Y.stuck=0:Y.stuck=Math.min(0,Y.stuck+C),!Y.rival){f.position.set(Y.x,0,Y.z),f.rotation.set(0,Y.h,0),f.scale.setScalar(Math.max(.001,Y.size)),f.updateMatrix(),u[Y.kind].setMatrixAt(Y.slot,f.matrix);continue}t.night&&(f.position.set(Y.x,0,Y.z),f.rotation.set(0,Y.h,0),f.scale.setScalar(Math.max(.001,Y.size)),f.updateMatrix(),f.matrix.toArray(x.array,S.indexOf(Y)*16),x.needsUpdate=!0);let{car:Gt}=Y.rival,kt=Gt.userData;Gt.visible=Y.size>.02,Gt.position.set(Y.x,0,Y.z),Gt.scale.setScalar(Math.max(.02,Y.size)),Gt.rotation.set(0,Y.h,0),Y.rival.v=Y.v,kt.body.rotation.z=Ct(Y.v*Y.turn/42,-1,1)*.085,kt.body.rotation.x=-Ct(Y.push/36,-1,1)*.065;let jt=Y.push<-7;kt.halo.visible=jt,kt.brake.emissiveIntensity=jt?3.4:2;for(let ne of kt.wheels)ne.spin.rotation.x+=Y.v*C/.52,ne.front&&(ne.hub.rotation.y=Ct(Y.turn*.5,-.4,.4));for(let ne of kt.flames)ne.visible=wt&&Y.push>5,ne.visible&&ne.scale.set(1,1,.7+Math.random()*.5)}for(let Y of u)Y.instanceMatrix.needsUpdate=!0;N.children[0].rotation.y+=C*.8}}}var wc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>oe([[Kt(.3,.22,.5,10),16251131,0,-.95],[Kt(.42,.3,.5,10),16251131,0,-.45],[Kt(.2,.42,.8,10),16251131,0,.2],[Kt(.22,.2,.22,10),14689836,0,.64],[new Un(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>oe([[Ut(1.24,1.24,1.24),13208906],[Ut(1.3,.16,1.3),10118448,0,.57],[Ut(1.3,.16,1.3),10118448,0,-.57],[Ut(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>oe([[Kt(.5,.5,1.3,12),3112182],[Kt(.53,.53,.1,12),16054011,0,.3],[Kt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>oe([[Ge(.36,1.1,10),16738842],[Kt(.17,.24,.2,10),16777215,0,.1],[Ut(.85,.08,.85),16738842,0,-.51]])}},Fm=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),w2={pins:Fm([1,2,3,4],1.7,0,1.5),crates:Fm([4,3,2],1.36,1.3,0),barrels:Fm([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},E2=["pins","crates","barrels","pins","cones","crates"],T2=26,A2=130;function Q_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(d=>E2.forEach(u=>{for(let p=0;p<400;p++){let _=d+(e()-.5)*2,m=60+e()*300,x=Math.sin(_)*m,M=Math.cos(_)*m,S=t.near(x,M);if(S.d<24||S.d>46||!t.clear(x,M)||i.some(R=>Math.hypot(R.x-x,R.z-M)<48))continue;let y=Math.atan2(x-S.x,M-S.z),E=Math.sin(y),b=Math.cos(y),g=u==="cones"?24:5,v=t.free(x,M,6);for(let R=-S.d+9;v&&R<=g;R+=5)v=t.free(x+E*R,M+b*R,3.4);if(!v)continue;let L={kind:u,x,z:M,h:y,items:[],awake:!1,down:0,clock:0};i.push(L);for(let[R,N,z]of w2[u]){let V={home:{x:x+b*R+E*N,y:z+wc[u].h/2,z:M-E*R+b*N,face:y},n:s[u].length};s[u].push(V),L.items.push(V),r(V)}return}}));function r(d){Object.assign(d,{...d.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new Ye;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(wc).map(([d,u])=>{let p=new li(u.make(),Tn,Math.max(1,s[d].length));return p.castShadow=!0,p.frustumCulled=!1,n.add(p),s[d].forEach(_=>l(p,_)),[d,p]}));function l(d,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),d.setMatrixAt(u.n,o.matrix),d.instanceMatrix.needsUpdate=!0}let c=0;function h(d,u,p,_,m){u.hit||(u.hit=!0,d.down++,c++),Object.assign(u,{vx:p,vz:_,vy:Math.max(u.vy,m),moving:!0,tip:!1});let x=Math.hypot(p,_);x>.5&&(u.face=Math.atan2(p,_),u.spin=Math.min(14,1.5+x/wc[d.kind].h*.8)),d.awake=!0}function f(d,u,p){let _=wc[d.kind],m=()=>_.h/2+(_.flat-_.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,y=d.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(y-u.roll)*Math.min(1,p*9),Math.abs(y-u.roll)<.02&&(u.roll=y,u.moving=!1),u.y=m();return}if(u.vy-=T2*p,u.x+=u.vx*p,u.y+=u.vy*p,u.z+=u.vz*p,u.roll+=u.spin*p,u.y<1.6){let S=Math.exp(-p*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=m();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*_.spring:0;let M=Math.exp(-p*2.2);u.vx*=M,u.vz*=M,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/_.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let d=c;return c=0,d},update(d,u){let p=null,_=Math.sin(d.h),m=Math.cos(d.h),x=Math.hypot(d.vx,d.vz);for(let M of i){let S=Math.hypot(d.x-M.x,d.z-M.z);if(S>A2){if(M.down&&!M.awake){for(let E of M.items)r(E),l(a[M.kind],E);M.down=0}}else if(S<60&&x>1.5&&d.y<1.6){let{r:E}=wc[M.kind],b=!M.down;for(let g of M.items){if(g.y-d.y>2.1||g.moving&&g.hit&&g.vy>0)continue;let v=g.x-d.x,L=g.z-d.z,R=Ct(v*_+L*m,-1.2,1.2),N=v-_*R,z=L-m*R,k=Math.hypot(N,z);if(k>E+.95)continue;let V=.8+Math.random()*.35,J=(1+x*.07)/Math.max(.3,k);h(M,g,d.vx*V+N*J,d.vz*V+z*J,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),d.vx*=.994,d.vz*=.994}if(b&&M.down){if(M.clock=0,M.kind==="crates"||M.kind==="barrels"){for(let g of M.items)if(!g.hit){let v=.25+Math.random()*.45;h(M,g,d.vx*v+Math.random()*4-2,d.vz*v+Math.random()*4-2,Math.random()*3)}}M.kind!=="pins"&&(p={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!M.awake)continue;M.awake=!1;for(let E of M.items)if(E.moving&&(f(M,E,u),M.awake=M.awake||E.moving,E.moved=!0,M.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let b of M.items)if(!b.hit&&Math.hypot(b.x-E.x,b.z-E.z)<1.05){let g=Math.hypot(b.x-E.x,b.z-E.z)||1;h(M,b,E.vx*.55+(b.x-E.x)/g*1.6,E.vz*.55+(b.z-E.z)/g*1.6,1)}}let y=M.clock;M.clock+=u,M.kind==="pins"&&y<1.5&&M.clock>=1.5&&(p=M.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${M.down} PIN${M.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:M.down*.06}),M.kind==="pins"&&M.clock<1.5&&(M.awake=!0)}return p},frame(d){for(let u of i)for(let p of u.items)p.moved&&(l(a[u.kind],p),p.moved=!1);for(let u in a)a[u].visible=i.some(p=>p.kind===u&&Math.hypot(p.x-d.x,p.z-d.z)<260)}}}var ds=520,di=300,ar=7,Ec=160,ps=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Na={roam:{names:["woods","desert","highlands"],sky:()=>De.desert,seed:"free-roam",save:"",rings:[di],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...De.coast,peak:De.volcano.peak}),seed:"isles",save:"-isles",rings:[di,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:De.coast.sea.color}},Ff=16761375,Of=Math.PI*2/3,ty={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Of+.38,n*Of+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Of+.38,n*Of+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},ey=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Tc=(n,t)=>Math.floor(ey(n,t)/(Math.PI*2/3))%3;function R2(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of ps){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,di),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var C2=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=ps[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Jn={len:16,width:10,high:3,soft:2.5};function I2(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Jn.len+Jn.soft||a>Jn.width/2+Jn.soft)continue;let l=o<=Jn.len?o/Jn.len:1-(o-Jn.len)/Jn.soft;return Jn.high*l*Ct((Jn.width/2+Jn.soft-a)/Jn.soft,0,1)}return 0}function ny(n,t,e="roam",i=()=>{},s=[],r=!1){Tm(n,t);let o=Na[e]||Na.roam,a=o.names,l=C2(o),c=o.save,h=(P,vt)=>R2(o.rings,P,vt),f=(P,vt)=>I2(l,P,vt),d=ps[o.lake.region]+o.lake.turn,u={x:Math.sin(d)*o.lake.far,z:Math.cos(d)*o.lake.far,r:o.lake.r},p=new Oe,_=new Oe;p.add(_),n.add(p);let m=cn(bn(o.seed)),x=r?q_(o.sky()):o.sky(),M=(P,vt)=>(P.set(De[a[vt]].fog),r?Y_(P):P),S=Em(x,cn(5));n.add(S),n.fog=new oo(x.fog,.0023);let y=P=>Object.assign(P,{userData:{own:!0}}),E=(P,vt,ot=!1)=>{let At=new ie(P,vt);return At.receiveShadow=ot,p.add(At),At},b=(P,vt,ot,At)=>{let at=new Me;return at.setAttribute("position",new Jt(P,3)),at.setAttribute("color",new Jt(vt,3)),ot&&at.setAttribute("uv",new Jt(ot,2)),at.computeVertexNormals(),E(at,y(new ci({vertexColors:!0,side:Xe,map:At||null})),!0)};{let P=[],vt=[],ot=a.map(U=>new Et(De[U].ground)),At=new Et,at=180,Bt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],xt=U=>{let T=(U/(Math.PI*2/3)%3+3)%3,tt=Math.floor(T),_t=T-tt;return At.copy(ot[tt]),_t<.06?At.lerp(ot[(tt+2)%3],.5-_t/.12):_t>.94&&At.lerp(ot[(tt+1)%3],.5-(1-_t)/.12),[At.r,At.g,At.b]},Ft=(U,T)=>[Math.sin(U)*T,-.02,Math.cos(U)*T];for(let U=0;U<at;U++){let T=U/at*Math.PI*2,tt=(U+1)/at*Math.PI*2;for(let _t=0;_t<Bt.length-1;_t++)for(let[ft,It]of[[T,Bt[_t]],[tt,Bt[_t+1]],[tt,Bt[_t]],[T,Bt[_t]],[T,Bt[_t+1]],[tt,Bt[_t+1]]])P.push(...Ft(ft,It)),vt.push(...xt(ft))}if(b(P,vt),o.sea){let U=E(new Lr(3e3,40),y(new uo({color:o.sea,specular:16771520,shininess:38})));U.rotation.x=-Math.PI/2,U.position.y=-1.2}}let g=(P,vt,ot,At,at)=>{let Bt=[],xt=[],Ft=[],U=new Et(At),T=0;for(let tt=0;tt<P.length-1;tt++){let[_t,ft]=P[tt],[It,Dt]=P[tt+1],dt=Math.hypot(It-_t,Dt-ft),pt=(Dt-ft)/dt*vt,Nt=-(It-_t)/dt*vt;for(let[Zt,$,mt,Rt]of[[_t+pt,ft+Nt,0,T],[_t-pt,ft-Nt,1,T],[It-pt,Dt-Nt,1,T+dt],[_t+pt,ft+Nt,0,T],[It-pt,Dt-Nt,1,T+dt],[It+pt,Dt+Nt,0,T+dt]])Bt.push(Zt,ot,$),xt.push(U.r,U.g,U.b),Ft.push(mt,Rt/16);T+=dt}b(Bt,xt,Ft,at)},v=o.rings.map(P=>Array.from({length:145},(vt,ot)=>[Math.sin(ot/144*Math.PI*2)*P,Math.cos(ot/144*Math.PI*2)*P])),L=[...v,...ps.map(P=>[[0,0],[Math.sin(P)*di,Math.cos(P)*di]])];L.forEach((P,vt)=>{if(g(P,ar,.02+vt*.002,5858432,sr),vt>=v.length)for(let ot=14;ot<di-14;ot+=9){let[At,at]=P[1],Bt=ot/di,xt=(ot+4)/di;g([[At*Bt,at*Bt],[At*xt,at*xt]],.16,.05,16774872)}});for(let P of v)g(P,.16,.05,16774872);let R=E(new Lr(u.r,48),y(new Ii({color:o.lake.color||De[o.lake.place].patch,roughness:.15,metalness:.4})),!0);R.rotation.x=-Math.PI/2,R.position.set(u.x,.04,u.z);let N=new Map,z=new Map,k=new Ye,V=(P,vt,ot)=>Math.floor(P/ot)+","+Math.floor(vt/ot),J=(P,vt,ot)=>{let At=(ot===_?"x":"w")+V(P,vt,Ec);if(!N.has(At)){let at=new Oe;at.userData={x:(Math.floor(P/Ec)+.5)*Ec,z:(Math.floor(vt/Ec)+.5)*Ec},ot.add(at),N.set(At,at)}return N.get(At)},nt=(P,vt,{parent:ot=p,shadow:At=!1,material:at=Tn}={})=>{let Bt=new Map;for(let xt of vt){let Ft=J(xt.x,xt.z,ot);Bt.has(Ft)||Bt.set(Ft,[]),Bt.get(Ft).push(xt)}for(let[xt,Ft]of Bt){let U=new li(P,at,Ft.length);Ft.forEach((T,tt)=>{k.position.set(T.x,0,T.z),k.rotation.set(0,T.rot||0,0),k.scale.setScalar(T.sc||1),k.updateMatrix(),U.setMatrixAt(tt,k.matrix)}),U.castShadow=At,U.computeBoundingSphere(),xt.add(U)}},A=a.map(()=>[[],[],[],[]]),C=a.map(P=>De[P].thick),B=(P,vt)=>l.some(ot=>Math.hypot(P-ot.x-Math.sin(ot.dir)*24,vt-ot.z-Math.cos(ot.dir)*24)<52);for(let P=-ds;P<ds;P+=21)for(let vt=-ds;vt<ds;vt+=21){let ot=P+m()*17,At=vt+m()*17,at=Math.hypot(ot,At),Bt=m(),xt=.7+m()*.7,Ft=m()*7;if(at>ds-8||at<36||h(ot,At).d<ar+7||Math.hypot(ot-u.x,At-u.z)<u.r+5||B(ot,At)||Bt<.3)continue;let U=Tc(ot,At),T=Bt<.55?3:Bt<.72?0:Bt<.88?1:2;if(A[U][T].push({x:ot,z:At,sc:xt,rot:Ft}),T===3)continue;let tt=V(ot,At,20);z.has(tt)||z.set(tt,[]),z.get(tt).push({x:ot,z:At,r:C[U][T]*xt})}a.forEach((P,vt)=>{let[ot,At,at,Bt,xt]=If[P](),Ft=A[vt][3].filter(T=>Math.hypot(T.x,T.z)<di),U=A[vt][3].filter(T=>Math.hypot(T.x,T.z)>=di);for(let T of Ft){let tt=V(T.x,T.z,20);z.has(tt)||z.set(tt,[]),z.get(tt).push({x:T.x,z:T.z,r:C[vt][0]*T.sc})}nt(ot,[...A[vt][0],...Ft],{shadow:!0}),nt(ot,U,{parent:_}),nt(At,A[vt][1],{shadow:!0}),nt(at,A[vt][2]),Bt&&nt(Bt,A[vt][1],{material:Bs}),xt&&nt(xt,A[vt][2],{material:Bs})});let H=Array.from({length:360},(P,vt)=>({x:Math.sin(vt/360*Math.PI*2)*(ds+2),z:Math.cos(vt/360*Math.PI*2)*(ds+2),rot:vt/360*Math.PI*2}));nt(oe([[Ut(.4,1.4,.4),14689836,0,.7],[Ut(9,.2,.1),16250094,0,1]]),H);for(let P of l){let vt=Jn.width+Jn.soft*2,ot=Jn.len+Jn.soft,At=new qn(vt,ot,Math.round(vt/1.25),Math.round(ot/1.25)).toNonIndexed(),at=At.attributes.position,Bt=[];for(let xt=0;xt<at.count;xt++){let Ft=at.getX(xt),U=at.getY(xt)+ot/2,T=P.x+Math.sin(P.dir)*U+Math.cos(P.dir)*Ft,tt=P.z+Math.cos(P.dir)*U-Math.sin(P.dir)*Ft;at.setXYZ(xt,T,f(T,tt)+.06,tt);let _t=new Et(Math.abs(Ft)>Jn.width/2||U>Jn.len?16742938:4033535);Bt.push(_t.r,_t.g,_t.b)}At.setAttribute("color",new Jt(Bt,3)),At.computeVertexNormals(),E(At,y(new ci({vertexColors:!0,side:Xe})),!0)}let F=ps.map((P,vt)=>{let ot=new Oe,At=185;for(let Bt of[-ar-1.2,ar+1.2]){let xt=new ie(new En(.6,8,.6),bo);xt.position.set(Bt,4,0),ot.add(xt)}let at=La("SPEED TRAP",ar*2+3,2.2,"#11141d","#ffd21f");return at.position.y=8,ot.add(Af(at)),ot.position.set(Math.sin(P)*At,0,Math.cos(P)*At),ot.rotation.y=P+Math.PI,p.add(ot),{k:vt,a:P,far:At}}),q=new Set((ct.get("wheels"+c)||[]).filter(P=>Number.isInteger(P))),Y=[];for(let[P,vt]of ps.entries()){Y.push([Math.sin(vt)*80,Math.cos(vt)*80,1.3],[Math.sin(vt)*265,Math.cos(vt)*265,1.3]);let ot=vt+Math.PI/3;Y.push([Math.sin(ot)*di,Math.cos(ot)*di,1.3]);let At=l[P*o.ramps.length];Y.push([At.x+Math.sin(At.dir)*30,At.z+Math.cos(At.dir)*30,3.6])}for(Y.push([u.x,u.z,1.3]);Y.length<24;){let P=m()*Math.PI*2,vt=90+m()*(ds-140),ot=Math.sin(P)*vt,At=Math.cos(P)*vt;h(ot,At).d>25&&!B(ot,At)&&!(z.get(V(ot,At,20))||[]).some(at=>Math.hypot(at.x-ot,at.z-At)<at.r+4)&&Y.push([ot,At,1.3])}a.forEach((P,vt)=>{let ot=Pf[P]();for(let At=0;At<200;At++){let at=ps[vt]+(m()-.5)*1.7,Bt=70+m()*190,xt=Math.sin(at)*Bt,Ft=Math.cos(at)*Bt,U=h(xt,Ft),T=U.d>24&&!B(xt,Ft)&&Math.hypot(xt-u.x,Ft-u.z)>u.r+14&&!Y.some(([ft,It])=>Math.hypot(ft-xt,It-Ft)<18);for(let ft=-1;ft<=1&&T;ft++)for(let It=-1;It<=1;It++)(z.get(V(xt+ft*20,Ft+It*20,20))||[]).some(Dt=>Math.hypot(Dt.x-xt,Dt.z-Ft)<9+Dt.r)&&(T=!1);if(!T&&At<199)continue;let tt=[{x:xt,z:Ft,rot:Math.atan2(U.x-xt,U.z-Ft)}];nt(ot.solid,tt,{shadow:!0}),ot.glow&&nt(ot.glow,tt,{material:Bs});let _t=V(xt,Ft,20);z.has(_t)||z.set(_t,[]),z.get(_t).push({x:xt,z:Ft,r:5});break}});let Z=new ei(.35,.35,30,8,1,!0),it=oe([[new Fn(.8,.22,8,20),Ff],[new Un(.22,8,6),Ff],...[0,1,2,3,4].map(P=>{let vt=P/5*Math.PI*2,ot=Ut(.14,.75,.14);return ot.rotateZ(vt),[ot,Ff,-Math.sin(vt)*.38,Math.cos(vt)*.38]})]),ht=y(new be({color:new Et(1.8,1.8,1.8),vertexColors:!0})),wt=y(new be({color:Ff,transparent:!0,opacity:.22,depthWrite:!1,blending:Bn,side:Xe})),ut=Y.map(([P,vt,ot],At)=>{let at=new Oe,Bt=new ie(it.clone(),ht),xt=new ie(Z,wt);return Bt.position.y=ot,xt.position.y=ot+17,at.add(Bt,xt),at.position.set(P,0,vt),at.visible=!q.has(At),p.add(at),{n:At,x:P,y:ot,z:vt,group:at,spinner:Bt}});it.dispose();let St=(P,vt,ot)=>{if(Math.hypot(P,vt)>ds-12||B(P,vt))return!1;for(let At=-1;At<=1;At++)for(let at=-1;at<=1;at++)if((z.get(V(P+At*20,vt+at*20,20))||[]).some(Bt=>Math.hypot(Bt.x-P,Bt.z-vt)<Bt.r+ot))return!1;return!0},Gt=X_(p,{...ty[Na[e]?e:"roam"],id:Na[e]?e:"roam",ring:di,half:ar,spokes:ps,free:St,pave:g,steel:bo,save:c,random:cn(bn(o.seed+" events")),traps:F,ramp:l[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),kt=Q_(p,{spokes:ps,near:h,free:St,random:cn(bn(o.seed+" smash")),clear:(P,vt)=>Math.hypot(P,vt)<ds-40&&Math.hypot(P-u.x,vt-u.z)>u.r+12&&!Y.some(([ot,At])=>Math.hypot(ot-P,At-vt)<16)&&!Gt.events.some(ot=>Math.hypot(ot.x-P,ot.z-vt)<22||ot.px!==void 0&&Math.hypot(ot.px-P,ot.pz-vt)<22)}),jt=j_(p,{rings:o.rings,ring:di,spokes:ps,random:cn(bn(o.seed+" traffic")),night:r},s),ne=ty[Na[e]?e:"roam"].zones,gt=(P,vt)=>Math.abs(Math.hypot(P,vt)-di)<20&&ne.some(([ot,At])=>{let at=ey(P,vt);return at>ot-.06&&at<At+.06}),Pt=Z_(p,{rings:o.rings,ring:di,spokes:ps,half:ar,night:r,clear:(P,vt)=>!B(P,vt)&&!gt(P,vt)&&Math.hypot(P-u.x,vt-u.z)>u.r+4&&!F.some(ot=>Math.hypot(Math.sin(ot.a)*ot.far-P,Math.cos(ot.a)*ot.far-vt)<18)}),Lt={pos:new W,t:new W(0,0,1),r:new W(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Vt={...x},Ot=new Et,ce=0,$t=null,Qt=null,ye=0,Ce=null;return{id:Na[e]?e:"roam",roam:!0,S:[Lt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Vt,biomeName:a[0],placeAt:P=>a[Tc(P.x,P.z)],world:p,sky:S,extra:_,wheels:ut,found:q,roads:L,lake:u,edge:ds,heightAt:f,events:Gt,traffic:jt,smash:kt,lamps:Pt,night:r,fallen:()=>kt.count()+Pt.count(),count:()=>`${q.size}/${ut.length} wheels, ${Gt.won()}/${Gt.events.length} events`,surface(P){ce=Tc(P.x,P.z);let vt=Math.hypot(P.x-u.x,P.z-u.z)<u.r,ot=De[a[ce]];Lt.patch=vt||h(P.x,P.z).d>ar+.5&&Math.hypot(P.x,P.z)>18,Vt.grip=vt?o.lake.grip:ot.patchName==="ice"?4.2:ot.grip,Vt.patchName=vt?o.lake.word:ot.patchName==="ice"?"snow":ot.patchName,Vt.dust=ot.dust},near(P,vt){let ot=[],At=Math.floor(P/20),at=Math.floor(vt/20);for(let Bt=-1;Bt<=1;Bt++)for(let xt=-1;xt<=1;xt++){let Ft=z.get(`${At+Bt},${at+xt}`);Ft&&ot.push(...Ft)}return ot.push(...jt.solids(P,vt)),ot},nearestRoad:(P,vt)=>h(P,vt),update(P,vt){let ot=Gt.update(P,vt,jt.busy),At=jt.update(P,vt,!Gt.line);ot=ot||At,Pt.update(P,vt);let at=kt.update(P,vt);at&&!ot&&(ot=Gt.line?{nitro:at.nitro,strike:at.strike}:at);for(let xt of ut)!q.has(xt.n)&&Math.hypot(xt.x-P.x,xt.z-P.z)<3.2&&Math.abs(P.y+1-xt.y)<3&&(q.add(xt.n),ct.set("wheels"+c,[...q]),xt.group.visible=!1,ot={text:q.size===ut.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${q.size}/${ut.length}`,secs:2,tone:880});let Bt=Math.round(Math.hypot(P.vx,P.vz)*3.6);for(let xt of F){let Ft=P.x*Math.sin(xt.a)+P.z*Math.cos(xt.a),U=Math.abs(P.x*Math.cos(xt.a)-P.z*Math.sin(xt.a));if($t&&U<ar+1&&($t[xt.k]-xt.far)*(Ft-xt.far)<0&&Bt>40){let T=ct.get("trap"+c+xt.k)||0;Bt>T&&ct.set("trap"+c+xt.k,Bt),ot=Gt.record("trap"+xt.k,Bt)}}if($t=F.map(xt=>P.x*Math.sin(xt.a)+P.z*Math.cos(xt.a)),P.air&&!Qt&&(Qt={x:P.x,z:P.z,t:0}),Qt&&P.air&&(Qt.t+=vt),Qt&&!P.air){let xt=Math.round(Math.hypot(P.x-Qt.x,P.z-Qt.z));if(Qt.t>.45&&xt>=5){let Ft=ct.get("jump"+c)||0;xt>Ft&&ct.set("jump"+c,xt),ot=Gt.record("jump",xt)}Qt=null}return ot},moved(){$t=null,Qt=null,Gt.stop(),jt.stop()},frame(P,vt,ot,At,at){jt.frame(P,vt,()=>!ot&&!Gt.target,At,at),kt.frame(P),Pt.frame(P),ye+=vt;let Bt=De[a[Tc(P.x,P.z)]].air;Bt!==Ce&&(Ce=Bt,i(Bt));for(let xt of ut)xt.spinner.rotation.y=ye*2+xt.n;for(let xt of N.values())xt.visible=Math.hypot(xt.userData.x-P.x,xt.userData.z-P.z)<430;n.fog.color.lerp(M(Ot,Tc(P.x,P.z)),Math.min(1,vt*1.5))}}}var P2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",iy=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>P2[n%32]).join(""),Om=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Bm=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Ac="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}|made-[0-8]s?[b-df-hj-np]{6,20}",WI=new RegExp(`^(?:roam|roam-isles|${Ac})$`);var wo=40,L2=.045;function sy(n,t,e){let i=new Map,s=new W;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let d=new Float32Array(wo*12),u=new Float32Array(wo*16),p=[];for(let M=0;M<wo-1;M++)for(let S of[0,2]){let y=M*4+S;p.push(y,y+1,y+5,y,y+5,y+4)}let _=new Me;_.setIndex(p),_.setAttribute("position",new Qe(d,3)),_.setAttribute("color",new Qe(u,4));let m=new ie(_,new be({vertexColors:!0,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:f,ribbon:m,geo:_,pos:d,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=L2,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>wo-1&&l.trail.shift());let d=[...l.trail,c],u=new Et(c.colour);for(let p=0;p<wo;p++){let _=d[Math.max(0,p-(wo-d.length))],m=Ct((p-(wo-d.length))/d.length,0,1),x=2.2,M=_.x-Math.sin(_.h)*x,S=_.z-Math.cos(_.h)*x,y=.3+m*.55,E=Math.cos(_.h)*y,b=-Math.sin(_.h)*y;l.pos.set([M-E,_.y+.75,S-b,M+E,_.y+.75,S+b,M,_.y+.45,S,M,_.y+1.15,S],p*12);for(let g=0;g<4;g++)l.col.set([u.r,u.g,u.b,m*.8],(p*4+g)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let d of i.keys())l.some(u=>u.id===d)||o(d);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360);for(let d of l){let u=i.get(d.id)||r(d.id);a(u,d,h),s.set(d.x,d.y+2.7,d.z).applyMatrix4(t.matrixWorldInverse);let p=s.z>-1,_=Math.max(1,Math.abs(s.z)),m=s.x/(_*f*t.aspect),x=p?-1:s.y/(_*f),M=p?"\u25BC ":m<-.92?"\u25C0 ":m>.92?"\u25B6 ":"";m=Ct(m,-.86,.86),x=Ct(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((m+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let S=Math.hypot(d.x-c.x,d.z-c.z),y=`${M}${d.name} ${Vr(S,S<100?1:10)}`;y!==u.said&&(u.said=y,u.text.textContent=y),u.dot.style.background=d.colour,u.tag.style.opacity=S<9&&!M?.35:1}}}}var ry="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",oy=280,lr={go:.15,side:.25,turn:.06,high:.3};function km(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(oy,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,p=Ne(f[0],d[0],u),_=Ne(f[1],d[1],u),m=Ne(f[2],d[2],u),x=f[3]+Be(f[3],d[3])*u,M=1/0,S=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let z=(i[N].pos.x-p)**2+(i[N].pos.z-m)**2;z<M&&(M=z,S=N)}o=S;let y=i[o],E=p-y.pos.x,b=m-y.pos.z,g=E*y.r.x+b*y.r.z,v=Ct(Math.round(((o-s)*fn+E*y.t.x+b*y.t.z-a)/lr.go),0,255);a+=v*lr.go;let L=_-y.pos.y-Zn(y,g)-(E*y.t.x+b*y.t.z)*D2(i,o),R=v*65536+Ct(Math.round(g/lr.side)+32,0,63)*1024+Ct(Math.round(Be(Math.atan2(y.t.x,y.t.z),x)/lr.turn)+16,0,31)*32+Ct(Math.round(L/lr.high),0,31);for(let N of[262144,4096,64,1])l+=ry[Math.floor(R/N)%64]}return l}var D2=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/fn:0;function zm(n,t,e){if(n.length%4||n.length<40||n.length>oy*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+ry.indexOf(f),0);o+=Math.floor(c/65536)*lr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*lr.side,turn:(Math.floor(c/32)%32-16)*lr.turn,high:c%32*lr.high})}let a=(l,c,h)=>{let[f,d,u,p]=[c-1,c,c+1,c+2].map(_=>r[Ct(_,0,r.length-1)][l]);return d+.5*h*(u-f+h*(2*f-5*d+4*u-p+h*(3*(d-u)+p-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),d=h-f,u=Ct(s+a("gone",f,d)/fn,0,i.length-1.001),p=Math.floor(u),_=u-p,m=i[p],x=i[p+1],M=Ct(a("side",f,d),-8,8),S=Math.atan2(m.t.x,m.t.z),y=E=>Ne(m.pos[E]+m.r[E]*M,x.pos[E]+x.r[E]*M,_);return[y("x"),Ne(m.pos.y,x.pos.y,_)+Zn(m,M)+Math.max(0,Ne(r[f].high,r[f+1].high,d)),y("z"),S+Be(S,Math.atan2(x.t.x,x.t.z))*_+Ne(r[f].turn,r[f+1].turn,d)]})}var Wr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>Aa.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},Hm=Object.keys(Wr),N2=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${Hm.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Wr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Bf="1.5",ay=n=>n.setRGB(n.r**Bf,n.g**Bf,n.b**Bf);function ly(n){let t={uPattern:{value:0},uSecond:{value:new Et(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+N2).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Bf+" ) );")},t}var cy=(n,t,e)=>{n.uPattern.value=Math.max(0,Hm.indexOf(t)),n.uSecond.value.set(e)},hy=(n,t,e,i)=>Wr[Hm[n.uPattern.value]].look(t,e,i);var U2=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Hf=n=>Object.assign(new ql(n),{onBeforeCompile:U2}),F2=(n,t)=>new be({color:new Et(n).multiplyScalar(t)}),uy=Hf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),kf=Hf({color:14278374,metalness:1,roughness:.18}),O2=new Ii({color:1316379,metalness:.2,roughness:.6}),fy=new Ii({color:1052948,roughness:.85}),B2=F2(16773583,2.3),k2=new Ii({color:14100014,roughness:.4});function zf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=Aa.clamp((t-r)/(a-r),0,1),d=a-r,u=(l-s)/Math.max(.001,a-i)*d,p=(h-o)/Math.max(.001,c-r)*d,_=f*f,m=_*f;return(2*m-3*_+1)*o+(m-2*_+f)*u+(-2*m+3*_)*l+(m-_)*p}}var we=-2.16,je=2.3,gy={Comet:{width:[[we,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[je,.8]],shoulder:[[we,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[je,.47]],deck:[[we,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[je,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[we,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[je,.96]],shoulder:[[we,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[je,.72]],deck:[[we,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[je,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[we,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[je,.6]],shoulder:[[we,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[je,.4]],deck:[[we,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[je,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[we,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[je,1]],shoulder:[[we,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[je,.8]],deck:[[we,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[je,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[we,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[je,.72]],shoulder:[[we,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[je,.52]],deck:[[we,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[je,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[we,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[je,.74]],shoulder:[[we,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[je,.74]],deck:[[we,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[je,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[we,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[je,1]],shoulder:[[we,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[je,.9]],deck:[[we,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[je,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},z2=n=>({width:zf(n.width),shoulder:zf(n.shoulder),deck:zf(n.deck)}),cr=.46,Fa=[[1.36,.99],[-1.32,1.05]];function H2(n){let t=.32;for(let[e]of Fa){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,cr+Math.sqrt(s*s-i*i)))}return t}function G2({width:n,shoulder:t,deck:e},i){let s=n(i),r=H2(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Ua(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,d)=>{for(let u=e;u<=i;u++)r.push(n[d][u][0]*c,n[d][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let d=0;d<a-1;d++){let u=h+f*a+d,p=u+1,_=u+a,m=_+1;c>0?o.push(u,p,_,p,m,_):o.push(u,_,p,p,_,m)}}let l=new Me;return l.setAttribute("position",new Jt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function dy(n,t,e){let i=new Ci([...n.map(([r,o])=>new bt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new bt(-r,o))]),s=new ho(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function py(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new He().compose(new W(i,s,r),new Ai().setFromEuler(new Fi(o,a,l)),new W(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Hr(e)]))}}}var pe=(n,t,e)=>new En(n,t,e),An=(n,t,e=16,i=n)=>new ei(n,i,t,e),V2={};function W2(n){let t=gy[n],e=z2(t),{width:i,deck:s}=e,r=py(),o=[];for(let b=0;b<=72;b++)o.push(we+(je-we)*b/72);let a=o.map(b=>G2(e,b));r.add("trim",Ua(a,o,0,3)),r.add("paint",Ua(a,o,3,9)),r.add("paint",dy(a[0],we,!1)),r.add("paint",dy(a.at(-1),je,!0));let l=zf(t.roof),c=[];for(let b=0;b<=40;b++)c.push(t.from+(t.front-t.from)*b/40);let h=c.map(b=>{let g=l(b),v=s(b)-.02,L=Math.max(0,g-v),R=Math.min(1,L/.5);return[[.86-.06*R,v],[.84-.26*R,v+L*.9],[(.84-.26*R)*.86,v+L*.975],[0,v+L]]});r.add("glass",Ua(h,c,0,1)),r.add("paint",Ua(h,c,1,2));let f=t.front-.72;r.add("paint",Ua(h,c,2,3,b=>b>t.glassTail&&b<f)),r.add("glass",Ua(h,c,2,3,b=>b<=t.glassTail||b>=f));for(let b of[-1,1]){let g=Math.max(t.glassTail+.1,-.62),v=s(g);r.add("paint",pe(.05,l(g)-v,.11),b*.71,(l(g)+v)/2-.02,g,0,0,b*.42);for(let L of[-.62,.62])r.add("trim",pe(.012,.42,.018),b*(i(L)+.003),.66,L,0,0,b*-.04);r.add("chrome",pe(.03,.03,.16),b*(i(-.42)+.005),.78,-.42)}let d=i(2.2),u=s(je)-.43;if(r.add("trim",pe(d*1.85,.05,.24),0,.29,2.2),r.add("trim",pe(d*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let b of[-1,1])r.add("chrome",An(.2,.1,20),b*.56,.82,2.14,Math.PI/2-.12),r.add("head",An(.155,.1,20),b*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",pe(.5,.03,.03),0,.62,2.32),r.add("chrome",pe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",pe(d*1.8,.2,.04),0,s(je)-.13,2.3);for(let b of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",An(.115,.05,18),b,s(je)-.13,2.32,Math.PI/2),r.add("head",An(.09,.05,18),b,s(je)-.13,2.335,Math.PI/2);for(let b of[-.2,-.13,-.06])r.add("chrome",pe(.74,.014,.03),0,s(je)+b,2.325)}else if(n==="Wisp")r.add("head",pe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let b of[-.54,.54])r.add("trim",pe(.56,.04,.24),b*d/.85,s(2.04)+.012,2.04,.36,b>0?.14:-.14),r.add("head",pe(.46,.045,.085),b*d/.85,s(2.07)+.032,2.07,.36,b>0?.14:-.14);for(let b of[-1,1]){if(r.add("trim",pe(.12,.1,1.5),b*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",pe(.05,.035,.5),b*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let g=s(t.front-.28)+.1,v=i(t.front-.28);r.add("trim",pe(.2,.035,.05),b*(v-.14),g-.03,t.front-.28),r.add("paint",pe(.14,.085,.1),b*v,g,t.front-.28,0,b*.2)}let p=i(we),_=s(we)-.16;if(r.add("trim",pe(p*1.8,.26,.05),0,_-.02,we-.015),n==="Badger"||n==="Pebble")for(let b of[-1,1])for(let g of[0,.15])r.add("brake",An(.075,.05,16),b*(p-.2),_-.08+g,we-.04,Math.PI/2);else if(n==="Thumper")for(let b of[-1,1])for(let g=0;g<3;g++)r.add("brake",pe(.15,.16,.04),b*(p-.2-g*.2),_,we-.045);else{if(r.add("brake",pe(p*1.67,.085,.04),0,_+.02,we-.045),n==="Comet")for(let b of[-.72,.72])r.add("brake",pe(.3,.05,.04),b,_-.08,we-.045);if(n==="Arrow")for(let b of[-1,1])r.add("brake",An(.07,.05,16),b*.62,_-.1,we-.04,Math.PI/2)}r.add("chrome",pe(.44,.12,.02),0,_-.085,we-.05),r.add("trim",pe(.34,.05,.02),0,_-.085,we-.055),r.add("trim",pe(1.7,.14,.3),0,.36,we+.08,-.25);for(let b of[-.24,0,.24])r.add("trim",pe(.035,.13,.36),b,.31,we);for(let b of[-.55,.55])r.add("chrome",An(.095,.2),b,.47,we-.04,Math.PI/2),r.add("trim",An(.068,.02),b,.47,we-.145,Math.PI/2);for(let[b,g]of Fa)for(let v of[-1,1])r.add("trim",An(.25,.04,20),v*(g+.08),cr,b,0,0,Math.PI/2),r.add("caliper",pe(.07,.14,.2),v*(g+.125),cr+.15,b);if(n==="Comet"){let b=new Ci;b.moveTo(-.22,0),b.quadraticCurveTo(.02,.09,.22,.02),b.quadraticCurveTo(0,-.02,-.22,0);let g=new Ks(b,{depth:2.08,bevelEnabled:!1,curveSegments:6});g.translate(0,0,-1.04),g.rotateY(-Math.PI/2),r.add("paint",g,0,1.27,-1.93,-.08);for(let v of[-1,1])r.add("trim",pe(.05,.2,.46),v*1.05,1.3,-1.93),r.add("trim",pe(.07,.3,.16),v*.66,1.11,-1.89,-.2);for(let v=0;v<5;v++)r.add("trim",pe(.9,.03,.06),0,s(-1.34-v*.12)+.03,-1.34-v*.12)}else if(n==="Badger"){r.add("paint",pe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",pe(1,.05,.09),0,1.57,.02);for(let g of[-.36,-.12,.12,.36])r.add("trim",pe(.19,.14,.09),g,1.65,.02),r.add("head",pe(.14,.09,.02),g,1.65,.07);for(let g of[-1,1])r.add("trim",pe(.36,.32,.04),g*1.02,.3,-1.92);let b=new Fn(.62,.055,6,16,Math.PI);b.rotateY(Math.PI/2);for(let[g]of Fa)for(let v of[-1,1])r.add("trim",b,v*(i(g)-.01),cr-.02,g)}else if(n==="Thumper"){let b=(g,v,L)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let z=g+(v-g)*N/16,k=g+(v-g)*(N+1)/16,V=L(z),J=L(k);r.add("trim",pe(.2,.012,Math.hypot(k-z,J-V)+.012),R*.2,(V+J)/2+.034,(z+k)/2,-Math.atan2(J-V,k-z))}};b(t.front,je-.06,s),b(t.glassTail,f,g=>l(g)-.03),r.add("paint",pe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",pe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",pe(2,.07,.26),0,s(we)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",pe(1.7,.045,.3),0,1.16,-2,-.1);for(let b of[-1,1])r.add("paint",pe(.045,.32,.3),b*.84,1.02,-1.98,-.15),r.add("trim",pe(.03,.1,1.1),b*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let b of[-1,1])r.add("chrome",pe(.04,.04,.9),b*.42,1.98,-.3);for(let b of[-.62,0])r.add("chrome",pe(.88,.03,.04),0,2,b);r.add("caliper",pe(.66,.22,.44),0,2.12,-.32);for(let b of[-1,1])r.add("trim",pe(.05,.235,.455),b*.2,2.12,-.32);r.add("trim",An(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Zi(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let g of[-1,1])r.add("paint",pe(.1,.34,1.5),g*1.03,1.05,-1.38),r.add("trim",pe(.13,.04,1.52),g*1.03,1.235,-1.38);r.add("paint",pe(2,.34,.09),0,1.05,-2.1),r.add("trim",pe(1.94,.03,1.42),0,.925,-1.38);for(let g of[-1,1])r.add("trim",An(.05,.72,10),g*.82,1.52,-.86),r.add("trim",An(.045,.95,10),g*.82,1.45,-1.18,.72);r.add("trim",An(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let g of[-.54,-.18,.18,.54])r.add("trim",An(.12,.1,14),g,1.98,-.86,Math.PI/2),r.add("head",An(.095,.1,14),g,1.98,-.84,Math.PI/2);for(let g of[-.42,.42])r.add("chrome",An(.04,.62,10),g,.62,2.44);for(let g of[.4,.66,.92])r.add("chrome",An(.04,g>.9?.9:1.5,10),0,g,2.45,0,0,Math.PI/2);r.add("trim",An(.05,.95,10),1,1.42,.78),r.add("trim",pe(.13,.13,.16),1,1.9,.82);let b=new Fn(.64,.07,6,16,Math.PI);b.rotateY(Math.PI/2);for(let[g]of Fa)for(let v of[-1,1])r.add("trim",b,v*(i(g)-.01),cr-.02,g);r.add("caliper",An(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Fn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let b=new Ci;b.moveTo(-.5,0),b.lineTo(.45,0),b.lineTo(-.4,.42),b.lineTo(-.55,.4);let g=new Ks(b,{depth:.05,bevelEnabled:!1});g.translate(0,0,-.025),g.rotateY(-Math.PI/2);for(let v of[-1,1])r.add("paint",g,v*.9,.96,-1.65),r.add("paint",An(.04,.75,12,.2),v*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[cr,-.08],[cr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([b,g])=>new bt(b,g)),x=new Xl(m,24);x.rotateZ(Math.PI/2);let M=py(),S=t.spokes,y=new Fn(.29,.035,8,24);y.rotateY(Math.PI/2);for(let b of[-1,1]){M.add("rim",y,b*.19);for(let g=0;g<S*2;g++){let v=(Math.floor(g/2)/S+(g%2?.2:-.2)/S)*Math.PI*2;M.add("rim",pe(.035,.27,.15/S+.006),b*.19,Math.cos(v)*.15,Math.sin(v)*.15,v)}M.add("rim",An(.085,.05,12),b*.2,0,0,0,0,Math.PI/2)}let E=(b,g)=>{let v=new Dr(b,g,12,1,!0);return v.translate(0,g/2,0),v.rotateX(-Math.PI/2),v};return{lamp:_,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var xy=(n,t)=>new be({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Bn,depthWrite:!1,side:Xe}),X2=xy(16738836,1.15),$2=xy(3120383,1.25),q2=new yi({map:Ji(),color:16722462,transparent:!0,opacity:0,blending:Bn,depthWrite:!1});function Gm(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Hf({color:t,metalness:.75,roughness:.24,envMap:kf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var my=85,Y2=new ci({vertexColors:!0});function Z2(n,t,e,i){let s=i.uSecond.value,r=new Et,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new Et,c=(f,d,u=0,p=0,_=0,m=1)=>{let x=f.index?f.toNonIndexed():f.clone(),M=x.attributes.position.count,S=new Float32Array(M*3);l.set(d);for(let y=0;y<M;y++)l.toArray(S,y*3);if(d===e)for(let y=0,E=x.attributes.position;y<M;y++)ay(r.copy(l).lerp(s,hy(i,E.getX(y),E.getY(y),E.getZ(y)))).toArray(S,y*3);x.deleteAttribute("uv"),x.scale(m,m,m),x.translate(u,p,_),x.setAttribute("color",new Qe(S,3)),a.push(x)};for(let[f,d]of Object.entries(n.body))o[f]!==void 0&&c(d,o[f],0,t.lift,0);for(let[f,d]of Fa)for(let u of[-1,1]){let p=[u*d,cr*t.wheel,f,t.wheel];c(n.tyre,1052948,...p),c(n.rim,13225430,...p)}let h=new ie(Hr(a).scale(t.size||1,t.size||1,t.size||1),Y2);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function Vm(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?my-10:my);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function Rc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),cy(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function ks(n=15659509,t=!1,e="Comet"){let i=gy[e],s=V2[e]||=W2(e),r=new Oe,o=new Oe,a=i.size||1;r.add(o);let l=new Oe;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Hf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=ly(c),f=new Ii({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),d={paint:c,trim:O2,glass:uy,chrome:kf,head:B2,brake:f,caliper:k2,rubber:fy};for(let[x,M]of Object.entries(s.body)){let S=new ie(M,d[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],p=[];for(let[x,M]of Fa)for(let S of[-1,1]){let y=new Oe,E=new Oe;y.position.set(S*M*a,cr*i.wheel*a,x*a),y.scale.setScalar(i.wheel*a),y.add(E);let b=new ie(s.tyre,fy);b.castShadow=!0;let g=new ie(s.rim,kf);p.push(g),E.add(b,g),r.add(y),u.push({hub:y,spin:E,front:x>0})}let _=[];for(let x of[-.55,.55]){let M=new Oe;M.position.set(x,.47,we-.14),M.visible=!1,M.add(new ie(s.flameOuter,X2),new ie(s.flameInner,$2)),l.add(M),_.push(M)}let m=new Ri(q2.clone());if(m.position.set(0,s.lamp,we-.12),m.scale.set(2.6,.7,1),m.visible=!1,l.add(m),t){let x=new be({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(M=>{M.isMesh&&(M.material=x,M.castShadow=M.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>Z2(s,i,c.color,h),body:o,wheels:u,rims:p,flames:_,halo:m,skin:c,brake:f,shiny:[c,uy,kf]},r}var ms={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},Eo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Wm={Bronze:1,Silver:2,Gold:3},To=()=>{let n=ct.get("tour");return n&&typeof n=="object"?n:{}},_y=(n,t)=>{let e=Wm[n]||0;e>(ct.get("rank")||0)&&ct.set("rank",e);let i=To();t.startsWith("tour-")&&e>(i[t]||0)&&ct.set("tour",{...i,[t]:e})},Xm=n=>Object.keys(Wm).find(t=>Wm[t]===n)||"",J2=()=>(ct.get("wheels")?.length||0)+(ct.get("wheels-isles")?.length||0),$m=n=>{let t=ms[n].need;if(!t)return!0;let e=Object.values(To());return J2()>=t.wheels||t.medal&&(ct.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},yy=n=>{let t=ms[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var qm=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function vy(n){return qm.map(t=>{let e=ks(t.paint,!1,t.body);return Rc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function K2({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*fn/(53.5+17*i)}function My(n,t){let{S:e,start:i,finish:s}=t,r=K2(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*fn));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*fn));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+fn/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],Q2(o,t,h,a/c/c)}}var j2={Gold:.955,Silver:.985,Bronze:1.035};function by(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*j2[r.medal]))}var Gf=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function Q2(n,t,e,i){let{S:s}=t,r=s.length,o=Gf(s.map((u,p)=>Ct(n.lane*(1-Math.min(1,n.times[p]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let p=o[u.i]>=u.off?1:-1,_=3.2;if(Math.abs(o[u.i]-u.off)>_)continue;let m=Math.abs(u.off+p*_)<6?u.off+p*_:u.off-p*_;for(let x=-30;x<=22;x++){let M=u.i+x;if(M<0||M>=r)continue;let S=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Ne(o[M],m,S*S*(3-2*S))}}let a=s.map((u,p)=>[u.pos.x+u.r.x*o[p],u.pos.z+u.r.z*o[p]]),l=a.map((u,p)=>{let _=a[Math.min(p,r-2)],m=a[Math.min(p,r-2)+1];return Math.atan2(m[0]-_[0],m[1]-_[1])}),c=Gf(l.map((u,p)=>p?Be(l[p-1],u)/fn:0),3),h=Gf(c.map((u,p)=>Math.sign(u)*.34*Ct((e[p]*e[p]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=Gf(e.map((u,p)=>p<r-1?(e[p+1]**2-u*u)/(2*fn):0),2),d=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&d.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/fn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:d,pull:t.biome.gravity||30}}function Vf(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*fn,d=Math.sign(f)*Ct((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-d*a)*(h.form||1),h.chasing=d*a<-.02;let u=0,p=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let m=_===c?_.side:_.plan.line[_.i]+_.dodge,x=p+h.dodge-m;_!==h&&Math.abs(h.i-_.i)*fn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-p,6-p)}Cc(h,t)}}function Cc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Ne(m[s],m[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Ne(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Ne(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let d=Ne(r.y,o.lift<r.lift-1?r.y:o.y,c)+Zn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/fn;n.air=!1;for(let m of a.jumps){let x=i-m.at,M=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&M>d&&(d=M,u=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,d,n.z);let p=a.h[s]+Be(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(u),p+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Ct(n.v*n.v*_/42,-1,1)*.085,f.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let m of f.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=Ct(_*9-n.slip*1.1,-.5,.5))}var xs=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],gs="week",Pc=2;function Ic(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var Ym=null;function Xf(n=Ic()){if(Ym?.week===n)return Ym;let t=cn(bn("week "+n)),e=[0,1,2,3,4,5,6,7,8],i=[];for(;i.length<3;)i.push(Mc(e.splice(Math.floor(t()*e.length),1)[0],t()<.25,Cf(t)));return Ym={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:i}}var Ao=n=>n.k===gs?Xf(n.week):xs[n.k],Lc={Relaxed:.93,Normal:1,Expert:1.05},Sy=[10,7,5,3],Ro="You",Zm=(n,t)=>({k:n,...n===gs&&{week:Ic()},level:t,race:0,points:Object.fromEntries([Ro,...qm.map(e=>e.name)].map(e=>[e,0])),last:[]}),$f=n=>n.k===gs?Ao(n).tracks[n.race]:`tour-${xs[n.k].tracks[n.race]}${xs[n.k].how||""}`,Oa=n=>n.race>=Ao(n).tracks.length,tA={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function wy(n,t){let[e,i]=tA[t.medal],s=cn(bn(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Lc[n.level]}function Ey(n,t){t.forEach((e,i)=>{n.points[e]+=Sy[i]}),n.last=t,n.race++,ct.set("cupNow",Oa(n)?null:n)}var Jm=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Sy[n.last.indexOf(t)]||0})),Co=()=>{let n=ct.get("cups");return n&&typeof n=="object"?n:{}};function Ty(n,t){if(n.k===gs){let s=Ay(),r=t===1&&s.place!==1;return n.week<s.week?!1:(ct.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=Co(),i=xs[n.k].name;t<(e[i]||9)&&ct.set("cups",{...e,[i]:t})}function Ay(){let n=ct.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===Ic()?{week:n.week,place:n.place,won:t}:{week:Ic(),place:0,won:t}}function qf(){let n=ct.get("cupNow"),t=n&&(xs[n.k]||n.k===gs&&n.week===Ic())&&Lc[n.level]&&Zm(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Oa(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Wf={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Ry(n){let t=Co(),e=qf(),i=Ay(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[gs,Xf()],...xs.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===gs?o.tracks.map(p=>{let _=us(p);return`${(_.storm?Gr(_.place):De[_.place]).emoji} ${_.name}`}).join(", "):o.tracks.map(p=>`${(o.how==="s"?Gr(Gn[p-1][1]):De[Gn[p-1][1]]).emoji} ${Gn[p-1][0]}`).join(", ");let f=t[o.name],d=f?`${Wf[f]||""} Best: ${s(f)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${Wf[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${Pc} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===gs?u:d,a.type="button",a.className="cuppick"+(r===gs?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var Cy=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],eA=[14723374,12174550,12154431];function Iy(n){let t=null,e=0,i=new W;function s(){t=new Oe,Cy.slice(0,3).forEach(({x:o,h:a},l)=>{fi(3.7,a,5.6,1778227,o,a/2,0,t),fi(3.8,.12,5.7,eA[l],o,a-.04,0,t);let c=La(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:d},u)=>{let{x:p,h:_,z:m=0}=Cy[u],x=new W(p,_+.02,m).applyAxisAngle(new W(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Dc=20,Yf=["TV","Chase","Low","Above","Free"],Py=["roadside","low","roadside","above","front","roadside","chase","circle"],Ny=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Ly=10,Dy=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Uy(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,d=0,u=0,p=new W,_=new W;function m(y,E,b){let g=Math.max(0,E),v=1/0;for(let L=g;L<=Math.min(t.n,b);L++){let R=t.S[L].pos,N=(R.x-y[0])**2+(R.z-y[2])**2;N<v&&(v=N,g=L)}return g}let x=(y,E=y.i)=>{let b=t.S[E];return(y.x-b.pos.x)*b.r.x+(y.z-b.pos.z)*b.r.z};function M(y){let E=n.position,b=m([E.x,0,E.z],y.i-10,y.i+10),g=t.S[b],v=x(E,b),L=v-Ct(v,-me-.3,me+.3);E.x-=g.r.x*L,E.z-=g.r.z*L,E.y=Math.max(E.y,g.y+Zn(g,v)+.5)}function S(y,E,b){h-=b;let g=c==="roadside"&&y.i>u&&Math.hypot(p.x-y.x,p.z-y.z)>46;if(h>0&&!g)return c;let v=L=>t.S.slice(y.i,y.i+L).some(R=>R.tunnel);if(c=Py[l++%Py.length],h=4.2+l*7%5*.4,f=y.h,c==="roadside"){let L=y.i+Math.round(Ct(E*1.5,24,88)/fn),R=l%4<2?1:-1,N=0,z=0;for(let k=0;k<24&&!z;k++){let V=L+(k>>1)*2,J=k%2?-R:R;!t.beside.some(([nt,A,C])=>A===J&&Math.abs(nt-V)<=C)&&!t.S.slice(Math.max(0,V-30),V+4).some(nt=>nt.lift)&&(N=V,z=J)}if(!z||N>t.n-3||v(N-y.i+14))c="low";else{let k=t.S[N],V=z*(me+2.6);p.set(k.pos.x+k.r.x*V,k.pos.y+Zn(k,V)+1.8+l%3*.9,k.pos.z+k.r.z*V),u=N,h=7}}else(c==="above"||c==="circle")&&v(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Dc)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=Ct(y,0,this.length),a=0,h=0;let E=Math.floor(r*Dc);o=i?i[E][0]:m(e[E],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,E){let b=Math.min(e.length-2,Math.floor(r*Dc)),g=Ct(r*Dc-b,0,1),v=C=>e[Ct(C,0,e.length-1)],[L,R,N,z]=[b-1,b,b+1,b+2].map(v),k=Math.hypot(N[0]-R[0],N[2]-R[2])>12;y.x=k?R[0]:Dy(L[0],R[0],N[0],z[0],g),y.z=k?R[2]:Dy(L[2],R[2],N[2],z[2],g),y.y=k?R[1]:Ne(R[1],N[1],g),y.h=R[3]+Be(R[3],N[3])*g;let V=r>=this.length||k?0:Dc;if(y.vx=(N[0]-R[0])*V,y.vz=(N[2]-R[2])*V,y.vy=(N[1]-R[1])*V,!i)return y.i=o=m(R,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let J=i[b],nt=i[b+1]||J,A=C=>Ne(J[C],nt[C],g);return y.i=J[0],y.drifting=!!J[1],y.boost=J[2],y.air=!!J[3],y.steer=A(4),y.charge=J[5],y.lead=A(6),E.roll=A(7),E.pitch=A(8),E.y=A(9),y.drifting&&(y.h-=y.steer*.2),J.slice(Ly).map((C,B)=>A(Ly+B))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,E){let b=Math.hypot(y.vx,y.vz),g=n.aspect<1?1.35:1;f+=Be(f,y.h)*(1-Math.exp(-7*E)),d+=E*.3;let v=(N,z,k)=>n.position.set(y.x+Math.sin(N)*z*g,y.y+k,y.z+Math.cos(N)*z*g),L=50;_.set(y.x,y.y+.8,y.z);let R=this.shot==="TV"?S(y,b,E):this.shot.toLowerCase();if(R==="roadside")n.position.copy(p),L=Ct(Math.atan(5.5*g/Math.max(4,p.distanceTo(_)))*115,12,62);else if(R==="chase")v(f+Math.PI,7.4,2.7),_.y+=.5,L=62;else if(R==="low")v(f+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,L=66;else if(R==="front")v(f+.35,6.4,1.3),L=56;else if(R==="above")v(f+Math.PI*.85,19,15),L=44;else if(R==="circle")v(d,9.5,2.6),L=52;else{let{yaw:N,up:z,far:k}=this.free,V=Math.cos(z)*k;n.position.set(y.x+Math.sin(N)*V,y.y+.7+Math.sin(z)*k,y.z+Math.cos(N)*V)}["chase","low","front","circle"].includes(R)&&M(y),n.lookAt(_),n.fov=L,n.updateProjectionMatrix()}}}async function Fy(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var Ba={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Oy=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,By=()=>Object.fromEntries(Object.entries(Ba).map(([n,[,t]])=>[n,[...t]])),Hi=By();{let n=ct.get("keys");n&&Object.keys(Ba).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Oy.test(e)))&&(Hi=Object.fromEntries(Object.keys(Ba).map(t=>[t,n[t].slice(0,2)])))}var Zf=n=>Object.keys(Hi).find(t=>Hi[t].includes(n));function ky(n,t){if(!Oy.test(t))return!1;let e=Hi[n][0],i=Zf(t);return i===n?Hi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Hi[i]=Hi[i].filter(s=>s!==t),Hi[i].length||(Hi[i]=[e])),Hi[n][0]=t),ct.set("keys",Hi),!0}function zy(){Hi=By(),ct.drop(n=>n==="keys")}var Hy=null,Gy=async()=>{try{Hy=await navigator.keyboard?.getLayoutMap?.()}catch{}},Km={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},nA=n=>(!Km[n]||Km[n].length===1&&!n.startsWith("Arrow"))&&Hy?.get(n)?.toUpperCase()||Km[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Kn=n=>[...new Set(Hi[n].map(nA))];var Wy="BOOTSPRINT1.",hr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Kf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},ka=(n,t,e=()=>!1)=>{let i={...Kf(n)};for(let[s,r]of Object.entries(Kf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&hr(r)&&(i[s]=hr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Jf=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),jf={tour:ka,stats:ka,eventWins:ka,cups:(n,t)=>ka(n,t,()=>!0),events:(n,t)=>ka(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>ka(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Jf(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Jf(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!hr(t.won)||!hr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>Jf(n,t,e=>typeof e=="string"&&!!hs(e)).slice(0,8),badges:(n,t)=>Jf(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!hr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])jf[n]=(t,e)=>hr(e)?hr(t)?Math.max(t,e):e:t;var iA=new RegExp(`^(?:${Ac})$`);async function Xy(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var Vy=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},sA=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function $y(){let n={best:{}};for(let e in jf){let i=ct.get(e);i!==null&&(n[e]=i)}for(let e of ct.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=ct.get(e);hr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Wy+(typeof CompressionStream=="function"?"z"+Vy(await Xy(t,new CompressionStream("deflate-raw"))):"p"+Vy(t))}async function qy(n){let t=new RegExp(`${Wy.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=sA(t[2]);if(t[1]==="z"&&(s=await Xy(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Kf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in jf)if(e[s]!==void 0&&e[s]!==null){let r=jf[s](ct.get(s),e[s]);r!=null&&ct.set(s,r)}let i=0;for(let[s,r]of Object.entries(Kf(e.best)).slice(0,1e3)){if(!iA.test(s)||!Array.isArray(r)||!r.every(hr)||r[0]<12||r.length>8)continue;let o=ct.get("best4."+s);o&&o.time<=r[0]||(ct.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Vn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Zy=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ni=()=>Zy(new Date),rA=()=>{let n=new Date;return n.setDate(n.getDate()-1),Zy(n)};function jm(){let n=ct.get("streak");return n&&(n.day===ni()||n.day===rA())?n.n|0:0}function Jy(){let n=ct.get("streak");if(n?.day===ni())return n.n|0;let t=jm()+1;return ct.set("streak",{day:ni(),n:t}),t}function Ky(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function Qm(n){let t=new RegExp(`^#race=(${Ac}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!hs(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Qf(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function jy(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var za={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},Yy=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function Qy({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${Yy(l,"drift boost")}`,c?`\u{1F4A5} ${Yy(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${za[r||""]} ${Vn(s)}, ${o} place`,a.map(p=>za[p]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var iv=n=>{let t=ct.get(n);return t&&typeof t=="object"?t:{}},Ha=iv("stats"),ed=iv("goals"),Ga=!1;function nd(){let n=ni();return ed.day!==n&&(ed={day:n,n:{},done:[]}),ed}var t0=!1,e0=n=>{t0=n};function sn(n,t=1){if(t0)return;let e=nd();Ha[n]=(Ha[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Ga=!0}function Io(n,t){if(t0)return;let e=nd();t>(Ha[n]||0)&&(Ha[n]=t,Ga=!0),t>(e.n[n]||0)&&(e.n[n]=t,Ga=!0)}function fr(){!Ga||fr.off||(Ga=!1,ct.set("stats",Ha),ct.set("goals",ed))}function n0(){Ga=!1,fr.off=!0}var Ue=n=>Ha[n]||0,ur=n=>n===1?"":"s",tv=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${ur(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${ur(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${ur(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${ur(n)}`,[1,2]],["km",n=>`Drive ${So(n)}`,[6,9,15]],["roamKm",n=>`Drive ${So(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${ur(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${ur(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${ur(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${ur(n)} in free roam`,[1,2]],...Object.entries(De).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${ur(e)} in ${t.label}`,[1,2]])];function id(){let n=nd(),t=cn(bn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=tv[Math.floor(t()*tv.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${Qi(o).split(" ")[0]} of ${So(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function i0(){let n=id().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)nd().done.push(t.i),sn("stars");return n.length&&fr(),n}var Po=()=>Math.floor(Ue("stars")),oA=()=>(ct.get("wheels")?.length||0)+(ct.get("wheels-isles")?.length||0),td=(n,t=1)=>Object.entries(To()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,ev=()=>Object.values(Co()).filter(n=>n===1).length,nv=n=>So(Math.floor(n)),aA=[["\u{1F3C1}","First Finish","Finish a race",()=>Ue("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ue("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ue("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ue("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ue("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ue("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ue("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ue("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${or(285)}`,()=>Ue("top"),285,or],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ue("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${So(500)}`,()=>Ue("km"),500,nv],["\u{1F949}","Medal Wall",`Win a medal on all ${Gn.length} tracks`,()=>td(""),Gn.length],["\u{1F947}","Golden",`Win gold on all ${Gn.length} tracks`,()=>td("",3),Gn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>td("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>td("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",ev,1],["\u{1F451}","Clean Sweep",`Win all ${xs.length} cups`,ev,xs.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",oA,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(ct.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ue("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ue("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ue("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ue("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ue("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${So(15)} in one marathon`,()=>Ue("marathonKm"),15,nv],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ue("built"),1]],Nc=()=>aA.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function s0(){let n=ct.get("badges")||[],t=Nc().filter(e=>e.won&&!n.includes(e.name));return t.length&&ct.set("badges",[...n,...t.map(e=>e.name)]),t}function sv(){let n=[...ct.get("made")||[],...Xf().tracks];ct.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of ct.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=ct.get(i);s?.path&&ct.set(i,{time:s.time,splits:s.splits})}}var lA={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Uc=[56,20,56],rv={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},cA=rv.rain.drops,hA=120,r0=30,o0=1400;function ov(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(B,H)=>{let F=Math.random()*Math.PI*2,q=4+Math.random()*7;i.set([Math.cos(F)*q,Math.sin(F)*q*.65,H],B*3)};for(let B=0;B<70;B++)r(B,-5-Math.random()*40);let o=new Me;o.setAttribute("position",new Qe(s,3));let a=new Ir({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new lo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:hA},()=>{let B=new Ri(new yi({map:Ji(),transparent:!0,depthWrite:!1}));return B.visible=!1,n.add(B),{m:B,life:0,max:1,v:new W,grow:0,alpha:1}}),h=new qn(.38,1);h.rotateX(-Math.PI/2);let f=new li(h,new be({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),o0);f.frustumCulled=!1,f.count=0,n.add(f);let d=[null,null],u=new Ye,p=new W,_=new Float32Array(r0*6),m=new Me;m.setAttribute("position",new Qe(_,3));let x=new lo(m,new Ir({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Bn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:r0},()=>({p:new W,v:new W,life:0})),S=0,y=0,E=0,b=420,g=Float32Array.from({length:b*4},()=>Math.random()),v=new Float32Array(b*3),L=new Me;L.setAttribute("position",new Qe(v,3));let R=new Zs({map:Ji(),transparent:!0,depthWrite:!1,opacity:.85}),N=new Pr(L,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let z=null,k=0,V=new Float32Array(cA*6),J=new Me;J.setAttribute("position",new Qe(V,3));let nt=new lo(J,new Ir({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));nt.frustumCulled=!1,nt.visible=!1,n.add(nt);let A=null,C=(B,H)=>(B%H+H)%H;return{air(B){if(A=rv[B]||null,A&&nt.material.color.set(A.color).multiplyScalar(A.bright),z=lA[B]||null,!z)return;let[H,F,,,q,Y]=z;R.color.set(H).multiplyScalar(Y?2:1),R.size=F*2,R.blending=Y?Bn:Br,R.needsUpdate=!0,L.setDrawRange(0,q)},drift(B,H,F,q){if(nt.visible=!!A&&F,k+=B,nt.visible){let{box:ut,up:St,speed:Gt,drift:kt,tail:jt}=A,ne=Math.floor(A.drops*(q?.4:1)),gt=[H.x,H.y+St,H.z];J.setDrawRange(0,ne*2);for(let Pt=0;Pt<ne;Pt++){let Lt=g[Pt*2%g.length],Vt=g[(Pt*2+1)%g.length],Ot=g[Pt*3%g.length],ce=Gt*(1+Lt*.32),$t=[Lt*97*ut[0]/44+k*kt[0],Vt*61*ut[1]/22-k*ce,Ot*83*ut[2]/44+k*kt[1]];for(let Qt=0;Qt<3;Qt++)$t[Qt]=gt[Qt]+C($t[Qt]-gt[Qt],ut[Qt])-ut[Qt]/2;V.set([$t[0],$t[1],$t[2],$t[0]+jt[0],$t[1]+jt[1],$t[2]+jt[2]],Pt*6)}J.attributes.position.needsUpdate=!0}if(N.visible=!!z&&F,!N.visible)return;let[,,Y,Z,it,,ht=0]=z,wt=[H.x,H.y+2,H.z];for(let ut=0;ut<it;ut++){let St=g[ut*4],Gt=g[ut*4+1],kt=g[ut*4+2],jt=.7+g[ut*4+3]*.6,ne=[St*Uc[0]+k*ht*jt+Math.sin(k*jt+St*40)*Z,Gt*Uc[1]-k*Y*jt,kt*Uc[2]+Math.cos(k*jt*.8+kt*40)*Z];for(let gt=0;gt<3;gt++)v[ut*3+gt]=wt[gt]+C(ne[gt]-wt[gt],Uc[gt])-Uc[gt]/2}L.attributes.position.needsUpdate=!0},puff(B,H,F,q,Y=0,Z=1,it=0,ht=.7,wt=2,ut=.6,St=.65){let Gt=c[S++%c.length];Gt.m.position.set(B,H,F),Gt.m.scale.setScalar(ut),Gt.m.material.color.set(q),Gt.m.visible=!0,Gt.v.set(Y,Z,it),Gt.life=Gt.max=ht,Gt.grow=wt,Gt.alpha=St},mark(B,H,F,q){p.set(H,F+.06,q);let Y=d[B];if(!Y||Y.distanceTo(p)>6){d[B]=p.clone();return}let Z=Y.distanceTo(p);Z<.7||(u.position.copy(Y).lerp(p,.5),u.lookAt(p),u.scale.set(1,1,Z*1.05),u.updateMatrix(),f.setMatrixAt(y++%o0,u.matrix),f.count=Math.min(y,o0),f.instanceMatrix.needsUpdate=!0,Y.copy(p))},lift(){d[0]=d[1]=null},spark(B,H,F,q,Y){let Z=M[E++%r0];Z.p.set(B,H,F),Z.v.set(q+(Math.random()-.5)*9,2+Math.random()*5,Y+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(B=>{B.life=0,B.m.visible=!1}),M.forEach(B=>B.life=0),y=f.count=0,this.lift()},streak(B,H,F){if(a.opacity=F,l.visible=F>.01,!!l.visible){for(let q=0;q<70;q++){i[q*3+2]+=H*B*1.4,i[q*3+2]>-3&&r(q,-35-Math.random()*10);let Y=i[q*3],Z=i[q*3+1],it=i[q*3+2];s.set([Y,Z,it,Y,Z,it-H*.06],q*6)}o.attributes.position.needsUpdate=!0}},update(B){for(let H of c)H.life<=0||(H.life-=B,H.m.position.addScaledVector(H.v,B),H.m.scale.addScalar(H.grow*B),H.m.material.opacity=Math.max(0,H.life/H.max)*H.alpha,H.m.visible=H.life>0);M.forEach((H,F)=>{H.life>0&&(H.life-=B,H.v.y-=22*B,H.p.addScaledVector(H.v,B));let q=H.life>0?.025:0;_.set([H.p.x,H.p.y,H.p.z,H.p.x-H.v.x*q,H.p.y-H.v.y*q,H.p.z-H.v.z*q],F*6)}),m.attributes.position.needsUpdate=!0}}}function av(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,p,_,m)=>{t.save(),t.translate(u,p),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(u,p,_){let m=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=y;for(let E of c.roads)t.beginPath(),E.forEach(([b,g],v)=>v?t.lineTo(m(b),x(g)):t.moveTo(m(b),x(g))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let y=m(S.px??S.x),E=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&y>-5&&y<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,E,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let b=0;b<=8;b++){let g=S.from+(S.to-S.from)*b/8;t.lineTo(m(Math.sin(g)*S.r),x(Math.cos(g)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let y=m(S.x),E=x(S.z);y>0&&y<i&&E>0&&E<s&&t.fillRect(y-2,E-2,4,4)}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(m(M.x),7,i-7),Ct(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let y=Ct(m(S.x),5,i-5),E=Ct(x(S.z),5,s-5),b=y===m(S.x)&&E===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,E,b?3.6:2,0,Math.PI*2),t.fill()}for(let S of _)t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(m(S.x),7,i-7),Ct(x(S.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();f(i/2,s/2,u.h,p)}return{load(u){if(c=u.roam?u:null,c)return;let p=u.S.slice(u.start,u.finish).map(v=>v.pos),_=p.map(v=>v.x),m=p.map(v=>v.z),x=Math.min(..._),M=Math.max(..._),S=Math.min(...m),y=Math.max(...m),E=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,y-S));a=v=>i/2-(v.x-(x+M)/2)*E,l=v=>s/2-(v.z-(S+y)/2)*E;let b=e.getContext("2d");b.setTransform(o,0,0,o,0,0),b.clearRect(0,0,i,s),b.lineJoin=b.lineCap="round";for(let[v,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])b.lineWidth=v,b.strokeStyle=L,b.beginPath(),p.forEach((R,N)=>N?b.lineTo(a(R),l(R)):b.moveTo(a(R),l(R))),b.stroke();let g=p.at(-1);b.fillStyle="#ffd21f",b.fillRect(a(g)-5,l(g)-3,10,6)},draw(u,p,_){if(c)return d(u,_,p);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of p)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,_)}}}var ke,Di,Va,Oc,Bc,kc,a0,l0,c0,zc,h0,u0,f0,d0,p0,Hc,Gc,sd,Mi={muted:!!ct.get("muted"),volume:Ct(ct.get("volume")??.7,0,1)};function rd(n){Object.assign(Mi,n),ct.set("muted",Mi.muted),ct.set("volume",Mi.volume),Di&&(Di.gain.value=Mi.muted?0:Mi.volume*1.4)}var In=(n,t,...e)=>{let i=n==="gain"?ke.createGain():ke.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Fc=()=>{let n=ke.createBufferSource();return n.buffer=Va,n.loop=!0,n.start(),n};function m0(){if(ke)return void(ke.state==="suspended"&&ke.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ke=new n,Di=In("gain",{}),Di.connect(ke.destination),rd({}),kc=In("lowpass",{frequency:600}),a0=In("gain",{gain:0}),kc.connect(a0).connect(Di),Oc=ke.createOscillator(),Oc.type="sawtooth",Oc.connect(kc),Oc.start(),Bc=ke.createOscillator(),Bc.type="square";let t=In("gain",{gain:.35});Bc.connect(t).connect(kc),Bc.start(),Hc=ke.createOscillator(),Hc.type="sawtooth",Gc=In("gain",{gain:0}),sd=ke.createStereoPanner?.(),Hc.connect(In("lowpass",{frequency:900})).connect(Gc),(sd?Gc.connect(sd):Gc).connect(Di),Hc.start(),Va=ke.createBuffer(1,ke.sampleRate,ke.sampleRate);let e=Va.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;l0=In("bandpass",{frequency:1250,Q:14}),c0=In("bandpass",{frequency:2100,Q:18}),zc=In("gain",{gain:0}),Fc().connect(l0).connect(zc),Fc().connect(c0).connect(zc),zc.connect(Di),h0=In("gain",{gain:0}),Fc().connect(In("highpass",{frequency:2600})).connect(h0).connect(Di),f0=In("bandpass",{frequency:500,Q:.7}),u0=In("gain",{gain:0}),Fc().connect(f0).connect(u0).connect(Di),p0=In("bandpass",{frequency:2400,Q:.4}),d0=In("gain",{gain:0}),Fc().connect(p0).connect(d0).connect(Di)}var lv=()=>({ac:ke,master:Di,noise:Va,silent:Mi.muted||!Mi.volume});function Ve(n,t=.15,e=.08){if(!ke||Mi.muted)return;let i=ke.createOscillator(),s=In("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,ke.currentTime),s.gain.exponentialRampToValueAtTime(.001,ke.currentTime+t),i.connect(s).connect(Di),i.start(),i.stop(ke.currentTime+t)}function cv(){if(!ke||Mi.muted)return;let n=ke.currentTime,t=ke.createBufferSource(),e=In("bandpass",{Q:1.3}),i=In("gain",{gain:0});t.buffer=Va,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Di),t.start(n),t.stop(n+.95)}function hv(n=1){if(!ke||Mi.muted)return;let t=ke.currentTime,e=ke.createBufferSource(),i=In("lowpass",{frequency:700+Math.random()*900}),s=In("gain",{gain:0});e.buffer=Va,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Di),e.start(t,Math.random()*.5),e.stop(t+.25)}function od(n,t=99,e=0,i=0,s=0){if(!ke)return;let r=ke.currentTime,{gear:o,rpm:a}=Df(i*3.6);Hc.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),Gc.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),sd?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function uv(n,t){ke&&(p0.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,ke.currentTime,.1),d0.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,ke.currentTime,.15))}function ad(n,t=0,e=0,i=!1,s=!1){if(!ke)return;n||od(!1);let r=ke.currentTime,o=(h,f,d=.04)=>h.setTargetAtTime(f,r,d),{gear:a,rpm:l}=Df(t*3.6),c=42+l*118+a*6+(i?22:0);o(Oc.frequency,c),o(Bc.frequency,c*.5),o(kc.frequency,380+l*900),o(a0.gain,n?.04+l*.02:0),o(l0.frequency,1150+e*250+Math.random()*120),o(c0.frequency,2e3+Math.random()*220),o(zc.gain,n?e*.5:0,.05),o(h0.gain,n&&s?.07:0,.02),o(f0.frequency,400+t*10),o(u0.gain,n?i?.09:t*6e-4:0,.08)}var Vc=[0,2,3,5,7,8,10],fv=[0,2,4,5,7,9,11],dv=[0,2,3,5,7,9,10],ld={woods:{bpm:124,key:45,scale:Vc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:dv,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Vc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:fv,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Vc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:fv,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Vc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:dv,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Vc,chords:[0,6,3,4],warm:1,swing:.12}},uA=n=>440*2**((n-69)/12);function _0(n,t,e){let i=(m,x)=>{let M=n.createGain();return M.gain.value=m,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,M,S,y,E,b,g=0,v=0,L=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),z=i(0);if(R.type=m,R.frequency.value=x,R.detune.value=v,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(E,M),N.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),M+S),z.gain.setValueAtTime(1e-4,M),z.gain.linearRampToValueAtTime(y,M+L),z.gain.setValueAtTime(y,M+Math.max(L,S*.55)),z.gain.exponentialRampToValueAtTime(1e-4,M+S),R.connect(N).connect(z).connect(b),g){let k=i(g,a);z.connect(k)}R.start(M),R.stop(M+S+.02)},f=(m,x,M,S,y)=>{let E=n.createBufferSource(),b=n.createBiquadFilter(),g=i(0);E.buffer=e,b.type=S,b.frequency.value=y,g.gain.setValueAtTime(M,m),g.gain.exponentialRampToValueAtTime(1e-4,m+x),E.connect(b).connect(g).connect(o),E.start(m,m*7.3%.5),E.stop(m+x+.02)},d=(m,x)=>{let M=n.createOscillator(),S=i(0);M.frequency.setValueAtTime(150,m),M.frequency.exponentialRampToValueAtTime(46,m+.11),S.gain.setValueAtTime(x,m),S.gain.exponentialRampToValueAtTime(1e-4,m+.24),M.connect(S).connect(o),M.start(m),M.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},u=null,p="";function _(m){let x=cn(bn("tune "+m)),M=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(b,g)=>x()>(g%4===0?.85:g%2===0?.5:.14)?null:(E=Ct(E+Math.floor(x()*5)-2,0,9),E))},[S,y]=[M(),M()];u=[S,S,y,S],p=m,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,M,S,y){S!==p&&_(S);let E=ld[M]||ld.woods,b=60/E.bpm,g=m%16,v=Math.floor(m/16),L=E.chords[v%4];a.delayTime.setValueAtTime(b*.75,x),g%2&&(x+=E.swing*b/4);let R=(k,V=0)=>uA(E.key+12*V+E.scale[(k%7+7)%7]+12*Math.floor(k/7)),N=[0,2,4,5,7,9,11];if(g===0)for(let k of[0,2,4])for(let V of[-7,7])h("sawtooth",R(L+k,1),x,b*3.95,.022,620*E.warm+y*700,r,0,V,.12);(y>.1||g%2===0)&&h("square",R(L+[0,2,4,7][u.picks[g]],2),x,b*.3,y>.1?.024:.016,(900+y*1500)*E.warm,r,.5),y>.1&&(g%2===0&&h("sawtooth",R(L,g%8===6?1:0),x,b*.42,.1,340+y*260,r),f(x,g%4===2?.09:.03,g%4===2?.05:.022,"highpass",8200)),y>.3&&(g%4===0&&d(x,.42),g%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),v%4===3&&g>12&&f(x,.08,.04+(g-12)*.02,"bandpass",1500));let z=u[v%4][g];if(y>.6&&z!==null&&v%8<4+(y>.85?4:0)){let k=R(L+N[z%7]%7+(z>6?7:0),2);h("triangle",k,x,b*.85,.06,2600,s,.45),h("sawtooth",k,x,b*.7,.014,1900*E.warm,s,.3,6)}},beat:m=>60/(ld[m]||ld.woods).bpm/4}}var Lo={volume:Ct(ct.get("music")??.5,0,1)},cd=null,hd=null,Wa=null,g0=0,Xa=0,x0={place:"woods",seed:"",heat:0,muffled:!1};function y0(n){Lo.volume=Ct(n,0,1),ct.set("music",Lo.volume),hd&&(hd.gain.value=Lo.volume*1.1)}function pv(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=lv();if(s){if(cd||(Wa=s.createBiquadFilter(),Wa.type="lowpass",Wa.frequency.value=12e3,hd=s.createGain(),Wa.connect(hd).connect(r),cd=_0(s,Wa,o),y0(Lo.volume)),x0.muffled!==i&&Wa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),x0.place!==n&&(g0=Math.ceil(g0/16)*16),x0={place:n,seed:t,heat:e,muffled:i},a||!Lo.volume||document.hidden||s.state!=="running"){Xa=0;return}for(Xa<s.currentTime&&(Xa=s.currentTime+.05);Xa<s.currentTime+.2;)cd.step(g0++,Xa,n,t,e),Xa+=cd.beat(n)}}function mv(n){let t=ct.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Kn("gas").join(" or ")} just before GO`,drift:`Tap ${Kn("drift")[0]}${l?` or ${Kn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Kn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,D("#tip").textContent=o?i[o]:"",D("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,ct.set("learned2",t))},hide:()=>r("")}}var Do=[{title:"Speed up",keys:()=>`Hold ${Kn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Kn("left").join(" or ")} and right with ${Kn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Kn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${or(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Kn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Kn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],fA=14,dA=1.3;function gv({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Do[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Do[e]?.begin?.(l)};return{get at(){return e},steps:Do.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Do.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Do.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let d=Do[e],u=d.need(c,i)&&i.secs>1.2,p=u?"Nice!":o(f)+(d.help&&i.secs>fA?" "+(d.help.call?d.help():d.help):"");p!==r&&(r=p,D("#lesson").className=u?"good":"",D("#lessonStep").textContent=`${e+1} of ${Do.length}: ${d.title}`,D("#lessonText").textContent=p),u&&(s=dA,n(e))}}}var pA=8,xv=Object.keys(De).slice(0,9),mA={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function v0(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...Rf(t).out],c=l.map(y=>y.x),h=l.map(y=>y.z),f=Math.min(...c),d=Math.max(...c),u=Math.min(...h),p=Math.max(...h),_=Math.min((o-s*2)/Math.max(d-f,1),(a-s*2)/Math.max(p-u,1),i?.5:.2),m=y=>o/2-(y.x-(f+d)/2)*_,x=y=>a/2-(y.z-(u+p)/2)*_,M=(y,E,b,g)=>{r.lineWidth=b,r.strokeStyle=g,r.beginPath(),r.moveTo(m(l[y]),x(l[y]));for(let v=y;v<E;v++){let[L,R,N,z]=[l[Math.max(0,v-1)],l[v],l[v+1],l[Math.min(l.length-1,v+2)]];r.bezierCurveTo(m(R)+(m(N)-m(L))/6,x(R)+(x(N)-x(L))/6,m(N)-(m(z)-m(R))/6,x(N)-(x(z)-x(R))/6,m(N),x(N))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;M(0,S,e+6,"rgba(8,11,20,.8)"),M(0,S,e,"#ffffff"),i&&([...t].forEach((y,E)=>{let b=mA[Ki[y].has];b&&M(1+E*3,4+E*3,e,b)}),t.length&&M(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(m(l[0]),x(l[0]),e+1,0,7),r.fill())}function _v({race:n,best:t}){let e=String(ct.get("draft")||"").split("."),i=[...e[2]||""].filter((h,f,d)=>Ki[h]&&!Da(d.slice(0,f),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=e[1]==="s",o=()=>(ct.get("made")||[]).filter(h=>typeof h=="string"&&hs(h)),a=Object.entries(Ki).map(([h,f])=>{let d=document.createElement("button"),u=document.createElement("span"),p;return f.icon?(p=document.createElement("i"),p.textContent=f.icon):(p=document.createElement("canvas"),p.width=p.height=64,v0(p,h,{wide:7,extras:!1,room:9})),p.ariaHidden="true",u.textContent=f.name,d.type="button",d.append(p,u),d.onclick=()=>{let _=Da(i,h);if(_){D("#buildInfo").textContent=_;return}i.push(h),l()},[h,d]});D("#pieceList").replaceChildren(...a.map(([,h])=>h)),D("#buildPlace").append(...xv.map((h,f)=>new Option(`${De[h].emoji} ${De[h].label}`,f)));function l(){ct.set("draft",`${s}.${r?"s":""}.${i.join("")}`),D("#buildPlace").value=s,D("#buildStorm").ariaPressed=String(r),v0(D("#buildMap"),i.join(""));let h=R_-i.length,f=(i.length*186+230)/1e3;D("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>Ki[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",D("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${us(Mc(s,r,i)).name}: ${Qi(f)}, ${i.length} of ${vm} pieces.`;for(let[u,p]of a)p.ariaDisabled=String(!!Da(i,u));D("#buildGo").disabled=h>0,D("#buildUndo").disabled=D("#buildClear").disabled=!i.length;let d=o();D("#madeHead").hidden=D("#madeNote").hidden=!d.length,D("#madeList").replaceChildren(...d.map(u=>{let{pieces:p}=hs(u),_=us(u),m=document.createElement("button"),x=document.createElement("canvas"),M=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",v0(x,p,{wide:4,room:10}),M.textContent=`${De[_.place].emoji} ${_.name}`,S.textContent=t(u)||"Not finished yet",m.type="button",m.className="trackpick",m.append(x,M," ",S),m.onclick=()=>{c(u),D("#buildGo").focus()},m}))}function c(h){let f=hs(h);f&&(s=f.place,r=f.storm,i=[...f.pieces],l())}return D("#buildPlace").onchange=h=>{s=+h.target.value,l()},D("#buildStorm").onclick=()=>{r=!r,l()},D("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},D("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},D("#buildLuck").onclick=()=>{i=Cf(),s=Math.floor(Math.random()*xv.length),l()},D("#buildGo").onclick=()=>n(Mc(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let f=o();if(!f.length)return;let d=document.createElement("optgroup");d.label="Built tracks",h.append(d),d.append(...f.map(u=>{let p=us(u);return new Option(`${De[p.place].emoji} ${p.name}${p.storm?", storm":""}`,u)}))},remember(h){hs(h)&&ct.set("made",[h,...o().filter(f=>f!==h)].slice(0,pA))}}}var gA=2,M0=2,xA=32,_A=4,yA=n=>1.62*.885**(n-1);function yv(){let n={stage:0,left:_A,metres:0,out:0,id:"",bag:[]};return b0(n),n}function b0(n){n.bag.length||(n.bag=Gn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":""}`}function S0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*yA(n.stage)}function ud(n,t){n.left=Math.min(xA,Math.max(0,n.left)+t),n.out=0}var fd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*gA)/1e3,vv=[330,190,75],Mv=.8;var vA=["Red","Blue","White","Lime"],MA=[5,3,2,1];function bv(n,t){let e=vA.slice(0,n),i=Gn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var Wc=n=>n.tracks[n.race],qa=n=>n.order[n.turn],$a=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Xc=n=>$a(n).find(t=>t.time!==null)||null;function Sv(n,t){return n.runs.push({seat:qa(n),...t}),n.turn++,n.turn<n.order.length?!1:($a(n).forEach((e,i)=>{e.got=e.time===null?0:MA[i],n.points[e.seat]+=e.got}),!0)}var w0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function wv(n){n.order=dd(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var dd=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||$a(n).findIndex(i=>i.seat===t.seat)-$a(n).findIndex(i=>i.seat===e.seat));var Ev=null;function Tv(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=Ev=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=_=>(a.buttons[_]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let _ in h)h[_]!==!!e[_]&&(n[_]=h[_],e[_]=h[_]);for(let[_,m]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(m)&&!e[m]&&t(_),e[m]=l(m);let f=a.axes[0]||0,d=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(d))>.6,p=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(d)>=Math.abs(f)?d<0?"up":"down":f<0?"left":"right":"";return p&&(p!==i||o>s)&&(s=o+(p===i?130:380),t(p)),i=p,!0}}function Av(n,t){let e=Math.min(1,n);try{Ev?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var bA="button, a[href], select, input, textarea";function E0(n,t){let e=[...n.querySelectorAll(bA)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),d=f.left+f.width/2-a,u=f.top+f.height/2-l,p=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(p<-4)continue;let _=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(d)*.2;p+_<c&&(c=p+_,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Ya={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},SA=new po(-1,1,1,-1,0,1),T0=class extends Me{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},wA=new T0,Xr=class{constructor(t){this._mesh=new ie(wA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,SA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var pd=class extends Gi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Yn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=nr.clone(t.uniforms),this.material=new Yn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Xr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var $c=class extends Gi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},md=class extends Gi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var gd=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new bt);this._width=i.width,this._height=i.height,e=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pd(Ya),this.copyPass.material.blending=js,this.timer=new ec}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}$c!==void 0&&(o instanceof $c?i=!0:o instanceof md&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var xd=class extends Gi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Rv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Za=class n extends Gi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new wn(r,o,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new wn(r,o,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Rv;this.highPassUniforms=nr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=nr.clone(Ya.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,premultipliedAlpha:!0,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new be,this._fsQuad=new Xr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};Za.BlurDirectionX=new bt(1,0);Za.BlurDirectionY=new bt(0,1);var qc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var _d=class extends Gi{constructor(){super(),this.isOutputPass=!0,this.uniforms=nr.clone(qc.uniforms),this.material=new ba({name:qc.name,uniforms:this.uniforms,vertexShader:qc.vertexShader,fragmentShader:qc.fragmentShader}),this._fsQuad=new Xr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===xo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===oc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var A0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],Cv=n=>A0.filter(([t,e],i)=>!i||A0[i-1][0]!==t||Math.min(n,A0[i-1][1])!==Math.min(n,e));function Iv(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var yd={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},No=["shadows","glow","shake","particles"];function Pv(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Lv({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=y=>({level:y,...yd[y],shake:s}),o=ct.get("gfx"),a=o&&yd[o.level]&&No.every(y=>typeof o[y]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(No.map(y=>[y,o[y]]))}:r(Pv()),h=null,f=()=>Math.floor(Date.now()/864e5),d=7,u=null;function p(){let y=Cv(devicePixelRatio||1),E=ct.get("autogfx"),b=E&&f()-E.day<d?y.findIndex(([L,R])=>L===E.level&&R===E.sharp):-1,g=b>=0?b:y.findIndex(L=>L[0]===Pv()),v=([L,R])=>Object.assign(c,r(L),{sharp:R});v(y[g]),u=b>=0&&E.settled?null:Iv(y,g,(L,R)=>{v(L),ct.set("autogfx",{level:L[0],sharp:L[1],settled:R,day:f()}),M()})}a||p();let _=null,m=null;function x(){_=new gd(n,new wn(1,1,{type:kn,samples:4}));let y=new Za(new bt(256,256),.55,.4,1.75),E=y.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new xd(t,e)),_.addPass(y),_.addPass(new _d)}function M(){let y=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(y),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(y),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",M),M();let S=()=>{l=!0,ct.set("gfx",Object.fromEntries(["level",...No].map(y=>[y,c[y]])))};return{settings:c,watch(y){h=y,y(c)},get chosen(){return l},get match(){return No.every(y=>y==="shake"||c[y]===yd[c.level][y])?c.level:""},pick(y){Object.assign(c,yd[y],{level:y}),S(),M()},toggle(y,E){c[y]=E,S(),M()},automatic(){l=!1,ct.set("gfx",null),ct.set("autogfx",null),p(),M()},report(y){return!l&&!!u?.report(y)},reflections(y){let E=new ao,[b,g,v]=y.sky.map(C=>new Et(C)),L=new Et(y.ground),R=new Et,N=new Un(20,32,24),z=N.attributes.position,k=[];for(let C=0;C<z.count;C++){let B=z.getY(C)/20;B<0?R.copy(L).multiplyScalar(.45):B<.25?R.lerpColors(v,g,B*4):R.lerpColors(g,b,Math.min(1,(B-.25)*2)),k.push(R.r,R.g,R.b)}N.setAttribute("color",new Jt(k,3)),E.add(new ie(N,new be({vertexColors:!0,side:On})));let V=(C,B)=>new be({color:new Et(C).multiplyScalar(B)}),J=new ie(new Un(2.6,12,8),V(y.sun,6));J.position.set(8,6,16),E.add(J);for(let C of[-12,12]){let B=new ie(new En(.5,1.6,22),V(16777215,2));B.position.set(C,9,0),E.add(B)}let nt=new Ca(n),A=nt.fromScene(E,.02);return nt.dispose(),E.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()}),m?.dispose(),m=A,m.texture},render(){c.glow?_.render():n.render(t,e)}}}var tn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},R0={roll:[95,11],pitch:[120,13],heave:[190,13]},vr;try{vr=new Sf({canvas:D("#game"),antialias:!0})}catch(n){throw D("#nogl").hidden=!1,n}vr.shadowMap.enabled=!0;vr.shadowMap.type=mo;vr.toneMapping=xo;vr.toneMappingExposure=1;sr.anisotropy=vr.capabilities.getMaxAnisotropy();var _n=new ao,Ae=new ai(62,1,.5,1600),U0=new Zl(14478591,5591103,2.3);_n.add(U0);_n.add(new tc(16765600,.35));var Ms=new Ql(16763024,3.3);Object.assign(Ms.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Ms.shadow.bias=-4e-4;Ms.shadow.normalBias=.03;Ms.shadow.radius=1.5;_n.add(Ms,Ms.target);var dn=Lv({renderer:vr,scene:_n,camera:Ae,sun:Ms}),Wn=matchMedia("(prefers-reduced-motion: reduce)").matches,$v=av(D("#map")),TA=G_(D("#tach")),Ei=ms[ct.get("car")]&&$m(ct.get("car"))?ct.get("car"):"Comet",Qn=ks(16777215,!1,Ei);Qn.rotation.order="YXZ";var qv=ks(16777215,!0);_n.add(Qn,qv);var ve=vy(_n),Ke=ov(_n,Ae),Ln={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},Qc={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},F0=n=>xs.find(t=>t.prize===n),Fd=n=>!F0(n)||Co()[F0(n).name]===1,Hs=Ln[ct.get("paint")]&&Fd(ct.get("paint"))?ct.get("paint"):"White",Yv=()=>Nc().filter(n=>n.won).length,AA=n=>Yv()>=Wr[n].need,tl=Wr[ct.get("pattern")]&&AA(ct.get("pattern"))?ct.get("pattern"):"Plain",th=Ln[ct.get("second")]&&Fd(ct.get("second"))?ct.get("second"):"Blue",_r=(n=Ln[Hs],t=tl,e=Ln[th])=>Rc(Qn,n,t,e);_r();var rn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},O0=1/3,pi=matchMedia("(pointer: coarse)").matches,Zr=mv(pi),RA=n=>{pi&&!Wn&&navigator.vibrate?.(n)},ys=ct.get("auto")??pi,Ad=!!ct.get("night"),Rd=ct.get("matched")??!0,Cd=ct.get("help")??!0,gr=ct.get("brakeDrift")??!0,Wi=Qm(location.hash),K=null,Xt="menu",sh={boosts:0,crashes:0},w,yr,Yr,Vi,Re=0,Ze=0,bi=0,Uo=0,B0=0,Si=0,Ja=null,Id=new W,Pn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},Ka=0,Jc=0,Kc=0,wd=0,C0=0,Dv=0,pr=0,jc=0,el=0,eh=0,Nv=0,Pd=!1,Uv=0,se=null,Bo=null,$r=new Map,CA=sy(_n,Ae,D("#tags")),vs=null,ae=null,xr=new Map,ue=null,Zv=()=>!!(se||vs||ae),nh=()=>Zv()?[]:ve,ol=()=>se?[...se.peers.values()].filter(n=>n.p&&n.k===K.id):[],k0=0,jn=(n,t=1.4)=>{D("#msg").textContent=n,B0=t},ko=n=>"best4."+n;ct.drop(n=>/^best[23]?\./.test(n));var Jv=[-1.05,1.05];function Od(n){let t=n.startsWith("roam")&&Ad;if(K?.id===n&&!!K.night===t)return;K=n.startsWith("roam")?ny(_n,K,n,i=>Ke.air(i),ve,t):z_(_n,n,K),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[K.biome.storm]||K.biome.air),K.roam||My(ve,K);for(let i of ve)i.car.visible=!K.roam&&!se&&!ae,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!K.roam),$v.load(K),Ms.color.set(K.biome.light),U0.color.set(K.biome.fill[0]),U0.groundColor.set(K.biome.fill[1]),Ms.intensity=3.3*(K.biome.dim||1);let e=Bo=dn.reflections(K.biome);for(let i of $r.values())Vd(i,e);for(let i of[Qn,...ve.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;bo.envMap=e,bo.needsUpdate=!0,K.wet&&(K.wet.envMap=e,K.wet.envMapIntensity=.8),Kv(dn.settings)}function Kv({detail:n}){K&&(K.extra.visible=n);for(let t of[Qn,...ve.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}dn.watch(Kv);function Jr(n){let t=K.S[n];w={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Pn)Pn[e]=0;eh=0,Id.set(w.x-t.t.x*9,w.y+4.2,w.z-t.t.z*9),pr=w.h,jc=0,Ka=w.y,Jc=Kc=wd=0}var Te=null,ch=Iy(_n),wi=null;function IA(){let n=Wi?.id===K.id?Wi.ghost:null,t=Object.keys(ms)[n?.car],e=Object.keys(Ln)[n?.paint];wi&&(_n.remove(wi.car),wi=null);let i=t&&e&&zm(n.run,Wi.time,K);i&&(wi={path:i,colour:e,car:ks(Ln[e],!0,t)},_n.add(wi.car))}function yn(n){m0(),Od(n),Te&&n!==$f(Te)&&(Te=null),n.startsWith("made-")&&!Te&&$d.remember(n),ae&&n!==Wc(ae)&&J0(),ue&&n!==ue.id&&(ue=null);for(let t of ve)t.form=Te?wy(Te,t):1;!Te&&!ue&&!K.roam&&Rd&&by(ve,ct.get("pace")??1.2,ct.get(ko(n))?.time),ch.hide(),IA(),dh(),G0++,jv(n==="lesson"),Vi=K.roam||ue?null:ae?Xc(ae):ct.get(ko(n)),sh={boosts:0,crashes:0},D("#split").textContent="",yr=[],zd=[],q0=[],Yr=[],Re=0,Ze=K.roam||vs||ue?.stage>1?0:3,bi=0,Uo=K.start,Ja=null,Si=0,Jr(K.roam?0:K.start-3),Ke.clear(),K.roam||Vf(ve,K,0),uh(),Xi=0;for(let t of ve)K.roam||(t.car.visible=!Zv()),t.ahead=!1;Xt="race",Je(null),D("#where").textContent=K.roam?"":(Te?`Race ${Te.race+1} of ${Ao(Te).tracks.length}: `:ae?`${qa(ae)}'s turn: `:"")+K.name+kd(K),K.roam?(K.moved(),jn("Find the gold wheels",2.2)):ue?.stage>1?jn(`Stage ${ue.stage}`,1.6):vs||jn("3",1),ue&&zA(),Ve(440)}function jv(n){document.body.classList.toggle("lesson",n),vs=n?gv({done:()=>{Ve(660,.12),Ve(880,.25)},over:()=>{ct.set("lesson",!0),Kr(),Je("taught")}}):null}function PA(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;Jr(K.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),bi=0,Uo=K.start,yr=[],zd=[],Re=0,jn("Round again",1)}function Qv(n,t,e){let{nitro:i}=w;Jr(0),Object.assign(w,{x:n,z:t,h:e,nitro:i}),pr=e,Id.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),K.moved(),Ke.clear()}function Bd(){let{nitro:n,x:t,z:e}=w;if(K.roam){let i=K.nearestRoad(t,e);Qv(i.x,i.z,i.h)}else Jr(Uo);w.nitro=n,vs?.did("reset"),Ve(220),jn(K.roam?"Back on the road":"Back to checkpoint")}var _s=(n,t="")=>{w.boost=Math.max(w.boost,n),w.punch=1,t&&jn(t,.9),Fv[t]&&sn(Fv[t]),cv()},Fv={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function hh(){if(!(Xt!=="race"||Ze>0)){if(w.nitro<O0-.001){jn("DRIFT TO FILL NITRO",.7),Ve(150,.08);return}w.nitro=Math.max(0,w.nitro-O0),Zr.learn("nitro"),vs?.did("nitro"),_s(Math.min(2.6,Math.max(0,w.boost)+1.3),"NITRO")}}function vd(n){let t=w.charge;w.drifting=!1,w.charge=0,w.latch=0,!(!n||t<tn.longDrift)&&(Zr.learn("drift"),vs?.did("boost"),sh.boosts++,t>2.4?_s(1.7,"MEGA BOOST"):t>1.7?_s(1.2,"SUPER BOOST"):_s(.8,"BOOST"))}function uh(){for(let n of K.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(K.S[n.i].t.x,K.S[n.i].t.z),0)}var Xi=0,t1=()=>1+(ae?ae.runs.filter(n=>bi&&n.splits?.[bi-1]<Yr[bi-1]).length:se?ol().filter(n=>n.p[6]>w.i).length:ve.filter(n=>n.i>w.i).length),nl=n=>n+(["th","st","nd","rd"][n]||"th");function LA(){if(se)return"";if(ue)return Qi(fd(ue,K,w.i));if(ae){let i=Xc(ae);return i?`${i.seat}: ${Vn(i.time)}`:""}let n=ve.filter(i=>i.i>w.i).sort((i,s)=>i.i-s.i)[0],t=n||[...ve].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[w.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function I0(n,t,e,[i,s],r){Pn[t]+=((e-Pn[n])*i-Pn[t]*(Wn?2*Math.sqrt(i):s))*r,Pn[n]+=Pn[t]*r}function e1(n,t,e){if(K.roam&&w.vy>2&&w.y+w.vy*n>t+.008||w.y>t+.25||w.air&&w.y+w.vy*n>t){w.air=!0,w.airTime+=n,w.vy-=(K.biome.gravity||30)*n,w.y=Math.max(t,w.y+w.vy*n);return}if(w.air&&w.airTime>.25){if(dn.settings.particles)for(let s=0;s<10;s++)Ke.spark(w.x,w.y+.2,w.z,w.vx*.6,w.vz*.6);Ve(90,.2),Si=.35,Pn.yV-=Math.min(3.4,-w.vy*.22),Pn.pitchV+=Math.min(.7,-w.vy*.05),Math.abs(Be(w.h,e))<.25&&w.airTime>.45&&_s(.6,"CLEAN LANDING")}w.air=!1,w.airTime=0,w.vy=Ct((t-w.y)/n,-20,15),w.y=t}function n1(n){I0("roll","rollV",Ct(w.latG/42,-1,1)*.085,R0.roll,n),I0("pitch","pitchV",-Ct(w.longG/36,-1,1)*.065,R0.pitch,n),I0("y","yV",w.air?.06:-Math.min(.05,Math.abs(w.longG)*.0012),R0.heave,n)}function DA(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=w.vx-r,l=w.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,d=e;if(h>.7){let u=a*e-l*t>0?1:-1,p=a/c,_=l/c;f=_*u*2.2,d=-p*u*2.2,t=-p*.7+_*u*.714,e=-_*.7-p*u*.714}w.vx=a,w.vz=l,s(t,e,i),w.vx+=r,w.vz+=o,K.traffic.bump(n,f,d)}function NA(n,t){let e=(o,a,l)=>{w.x+=o*l,w.z+=a*l;let c=w.vx*o+w.vz*a;if(c>=0)return;let h=Math.hypot(w.vx,w.vz);w.vx-=o*c,w.vz-=a*c;let f=Math.hypot(w.vx,w.vz),d=h*(1-Ct((-c-4)/80,0,.35));f>1&&f<d&&(w.vx*=d/f,w.vz*=d/f),(t||h>8)&&(w.h+=Math.sign(Be(w.h,Math.atan2(f>1?w.vx:a,f>1?w.vz:-o)))*3*n),-c>9&&w.scrape<=0&&(Ve(110,.12),Si=Math.min(.5,-c/40),w.scrape=.25)};for(let o of K.near(w.x,w.z)){let a=w.x-o.x,l=w.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&w.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}DA(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(w.x,w.z);i>K.edge&&e(-w.x/i,-w.z/i,i-K.edge),e1(n,K.heightAt(w.x,w.z),Math.atan2(w.vx,w.vz)),n1(n);let s=K.update(w,n),r=K.fallen();if(r&&(sn("smash",r),hv(r),Si=Math.max(Si,.12),dn.settings.particles))for(let o=0;o<4;o++)Ke.spark(w.x+Math.sin(w.h)*2,w.y+.8,w.z+Math.cos(w.h)*2,w.vx*.7,w.vz*.7);s?.nitro&&(w.nitro=Math.min(1,w.nitro+s.nitro)),s?.strike&&(sn("strike"),Xi=1.2),s?.near?_s(.45,"NEAR MISS"):s&&(s.text&&jn(s.text,s.secs),s.more&&il(s.more),s.tone&&Ve(s.tone,.2),s.medal&&sn("events"),s.won&&(sn("duels"),Xi=1.2,_s(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ve(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Xi=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ve(o,.18),120+a*110)))),w.wrong=0}function i1(n){if(Ze>0){let C=rn.gas||ys&&pi&&rn.drift;C&&Ja===null&&(Ja=Ze),C||(Ja=null);let B=Math.ceil(Ze);Ze-=n,Math.ceil(Ze)<B&&(jn(Ze>0?String(Math.ceil(Ze)):"GO",.8),Ve(Ze>0?440:880,.25),Ze<=0&&Ja!==null&&Ja<.7&&(_s(1.1,"PERFECT START"),Zr.learn("start")));return}if(Re+=n,w.hurt-=n,w.boost-=n,w.scrape-=n,w.tap-=n,w.punch=Math.max(0,w.punch-n*2.5),ue&&(ue.left-=n)<=0){if(ue.out||(jn("TIME'S UP",2),Ve(196,.5,.1),w.boost=0),ue.out+=n,ue.out>7||ue.out>1&&Math.hypot(w.vx,w.vz)<4)return GA()}else ue&&ue.left<5&&Math.ceil(ue.left)!==Math.ceil(ue.left+n)&&Ve(620,.08);let t=!(ue?.left<=0)&&(rn.gas||ys&&!rn.brake);K.roam&&K.surface(w);let{S:e,biome:i,roam:s}=K,r=e[w.i],o=Math.sin(w.h),a=Math.cos(w.h),l=w.vx*o+w.vz*a,c=w.vx*a-w.vz*o,h=Math.hypot(w.vx,w.vz),f=Math.atan2(w.vx,w.vz),d=w.boost>0,u=w.draft>.3,p=ms[Ei],_=tn.top+p.top+(d?tn.boostExtra:0)+(u?6:0),m=Ct((rn.left?1:0)-(rn.right?1:0)+(rn.axis||0),-1,1),x=Math.abs(m)>.2?Math.sign(m):0;if(w.steer+=(m-w.steer)*Math.min(1,n*10),w.air)w.yaw=w.steer*.7,w.lead=0,w.h+=w.yaw*n;else{if(!w.drifting&&(rn.drift||rn.brake&&gr||w.tap>0)&&x!==0&&l>tn.driftFrom&&(w.drifting=!0,w.latch=x,w.kick=.16,w.loose=0,w.charge=0),w.drifting&&(rn.drift&&x!==0&&(w.latch=x),w.loose=x===w.latch||rn.drift?0:w.loose+n,l<14?vd(!1):w.loose>(x===-w.latch?.12:.25)&&vd(!0)),w.drifting&&Math.abs(w.steer)>.3){let ht=n*(.6+.4*Math.abs(w.steer)),wt=w.charge;w.charge+=ht,w.nitro=Math.min(1,w.nitro+ht*tn.fill*(p.fill||1)),wt<tn.longDrift&&w.charge>=tn.longDrift&&Ve(990,.09,.05)}let C=w.drifting;t&&(l<-.5?l+=tn.brake*n:l+=(tn.accel*p.accel*(1-Ct(l/_,0,1)**2.2)+1)*n),d&&l<_&&(l=Math.min(_,l+30*n)),u&&t&&(l+=7*n),rn.brake&&(l-=(l>1?C?9:tn.brake:l>-12?14:0)*n),!t&&!rn.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!d&&(l-=l*.22*n),s||(l-=(e[Math.min(K.n,w.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[w.i].t.x*o+e[w.i].t.z*a));let B=r.patch?i.grip*p.loose:tn.grip*p.grip*(i.slick||1);C&&(B=Math.min(B,tn.driftGrip));let H=c*(1-Math.exp(-B*n));if(c-=H,C){let ht=Math.max(0,l)*Math.tan(tn.slip),wt=Math.abs(c)-ht;wt>0&&(c=Math.sign(c)*ht,H+=Math.sign(H)*wt),l+=Math.abs(H)*.55}let F=Ct(l/12,-1,1);t&&l>=-.5&&F<.4&&(F=.4);let q=w.steer*(C?tn.driftTurn:tn.turn)*F/(1+Math.max(0,l-24)*.013);if(w.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,C&&(s||(q+=(e[Math.min(K.n,w.i+6)].curve*Math.max(0,l)-q)*tn.assist),q-=Math.sign(w.lead)*Math.max(0,Math.abs(w.lead)-.3)*tn.steady),Cd&&!s&&!C){let ht=e[Math.min(K.n,w.i+5)].t,wt=Be(Math.atan2(ht.x,ht.z),w.h);Math.sign(wt)===Math.sign(q)&&Math.abs(wt)<1.5&&(q*=Ct(1-(Math.abs(wt)-.22)/.3,0,1))}let Y=Ne(tn.turnInSlow,tn.turnInFast,Ct(Math.abs(l)/tn.top,0,1));w.yaw+=(q-w.yaw)*(1-Math.exp(-Y*n));let Z=w.yaw;C&&w.kick>0&&(Z+=w.latch*tn.kick,w.kick-=n);let it=Be(Math.atan2(r.t.x,r.t.z),w.h);!s&&C&&Math.abs(it)>1.05&&Math.sign(Z)===Math.sign(it)&&(Z=w.yaw=0),w.h+=Z*n}w.vx=o*l+a*c,w.vz=a*l-o*c,w.x+=w.vx*n,w.z+=w.vz*n;let M=Math.hypot(w.vx,w.vz),S=w.air||Ze>0?0:Ct((M-h)/n,-45,45),y=w.air||h<3?0:Ct(M*Be(f,Math.atan2(w.vx,w.vz))/n,-45,45);if(w.longG+=(S-w.longG)*Math.min(1,n*14),w.latG+=(y-w.latG)*Math.min(1,n*14),s)return NA(n,t);let E=w.i,b=1/0;for(let C=Math.max(0,w.i-8);C<=Math.min(K.n,w.i+12);C++){let B=(e[C].pos.x-w.x)**2+(e[C].pos.z-w.z)**2;B<b&&(b=B,E=C)}w.i=E;let g=e[E],v=Math.atan2(g.t.x,g.t.z),L=(w.x-g.pos.x)*g.r.x+(w.z-g.pos.z)*g.r.z,R=(w.x-g.pos.x)*g.t.x+(w.z-g.pos.z)*g.t.z,N=me-.55;if(w.rub=Math.max(0,w.rub-n*.8),Math.abs(L)>N){let C=Math.sign(L),B=L-C*N;w.x-=g.r.x*B,w.z-=g.r.z*B;let H=w.vx*g.r.x+w.vz*g.r.z;if(H*C>0){let F=Math.hypot(w.vx,w.vz),q=Math.abs(H),Y=w.vx*g.t.x+w.vz*g.t.z,Z=Math.sign(Y)||(Math.cos(Be(w.h,v))<0?-1:1);Y=Z*Math.max(Math.abs(Y),F*(1-Ct((q-4)/80,0,tn.railHit))),w.rub=Math.min(1,w.rub+n*2.6),Y-=Z*Math.max(0,Math.abs(Y)-tn.railSpeed)*w.rub**1.5*tn.railDrag*n,w.vx=g.t.x*Y,w.vz=g.t.z*Y;let it=v+(Z<0&&F>12?Math.PI:0),ht=Be(w.h,it),wt=C*(Math.sin(w.h)*g.r.x+Math.cos(w.h)*g.r.z)>.05;q>7&&wt?w.h+=ht*.7:(wt||F<8)&&(t||F>8)&&(w.h+=Math.sign(ht)*Math.min(Math.abs(ht),2.8*n)),q>9&&w.scrape<=0&&(Ve(110,.12),Si=Math.min(.5,q/40)),q>22&&w.drifting&&vd(!1)}Math.hypot(w.vx,w.vz)>8&&(w.scrape=.12,dn.settings.particles&&Math.random()<n*90&&Ke.spark(w.x+g.r.x*C*.9,w.y+.5,w.z+g.r.z*C*.9,w.vx*.5,w.vz*.5)),L=C*N}if(E===0&&R<0){w.x-=g.t.x*R,w.z-=g.t.z*R,w.vx=w.vz=0;let C=Be(w.h,v);t&&(w.h+=Math.sign(C)*Math.min(Math.abs(C),2.8*n))}let z=e[Ct(E+(R>=0?1:-1),0,K.n)],k=Ct(Math.abs(R)/fn,0,1),V=(Math.abs(z.lift-g.lift)>1?g.y:g.y+(z.y-g.y)*k)+Zn({bank:g.bank+(z.bank-g.bank)*k},L);e1(n,V,v),n1(n);for(let C of K.pads)!w.air&&Math.hypot(C.x-w.x,C.z-w.z)<3&&w.boost<.9&&_s(1.1,"BOOST PAD");for(let C of K.hazards){let B=Math.hypot(C.x-w.x,C.z-w.z),H=w.y-C.y<1.6;if(!C.hit&&H&&B<2.3){C.hit=!0,C.fly={x:w.vx*.7,y:9,z:w.vz*.7},q0.push({at:Re,hz:C,fly:{...C.fly}});let F=ms[Ei].tough?.85:.55;w.vx*=F,w.vz*=F,w.hurt=1,w.boost=0,vd(!1),Si=.6,sh.crashes++,jn("CRASH!"),Ve(70,.35,.14),RA(60)}else if(!C.hit&&!C.passed&&w.i>C.i&&(C.passed=!0,H&&B<4.2&&Math.hypot(w.vx,w.vz)>30&&(_s(.45,"NEAR MISS"),dn.settings.particles)))for(let F=0;F<9;F++)Ke.spark((w.x+C.x)/2,w.y+.5+Math.random(),(w.z+C.z)/2,w.vx*.7,w.vz*.7)}Vf(ve,K,n,w.i,se?null:w);for(let C of nh())C.i>w.i+2?C.ahead=!0:C.ahead&&w.i>C.i+2&&(C.ahead=!1,sn("passed"),ue&&ud(ue,M0),jn(ue?`Passed ${C.name}  +${M0} s`:`Passed ${C.name}!`,.9),Ve(600,.12));let J=!1;for(let C of nh()){let B=(C.x-w.x)*o+(C.z-w.z)*a,H=Math.abs((C.x-w.x)*a-(C.z-w.z)*o);B>3&&B<18&&H<2.2&&l>30&&(J=!0)}let nt=w.draft;w.draft=J?w.draft+n:Math.max(0,w.draft-n*2),nt<=.3&&w.draft>.3&&jn("SLIPSTREAM",.8),w.draft>1.6&&(_s(.9,"SLINGSHOT"),w.draft=0);for(let C of nh()){let B=w.x-C.x,H=w.z-C.z,F=Math.hypot(B,H);if(F<2.5&&F>.01&&Math.abs(w.y-C.car.position.y)<2){let q=(2.5-F)*.5;w.x+=B/F*q,w.z+=H/F*q,Si=Math.max(Si,.12)}}if(vs){if(E>=K.cps[bi]&&(Uo=K.cps[bi++]),vs.update(n,{speed:Math.hypot(w.vx,w.vz),steer:w.steer,drifting:w.drifting},w,{touch:pi,auto:ys,pad:Pd}),Xt!=="race")return}else if(bi<K.cps.length&&E>=K.cps[bi]){if(ue){Uo=K.cps[bi++],Yr.push(Re);let F=S0(ue,K,ve[0],bi);ud(ue,F),jn(`Checkpoint  +${F.toFixed(0)} s`),Ve(780);return}Uo=K.cps[bi];let C=Vi?.splits?.[bi];Yr.push(Re),bi++,jn(`Checkpoint ${bi} \xB7 ${nl(t1())}`);let B=Re-(C||ve[0].times[Uo]),H=B<0;if(D("#split").textContent=`${H?"\u2212":"+"}${Math.abs(B).toFixed(2)}`,!C){let F=document.createElement("span");F.textContent=" to gold",D("#split").append(F)}D("#split").className=H?"gain":"loss",k0=3,Ve(H?780:560)}w.wrong=Math.abs(Be(w.h,v))>2&&Math.hypot(w.vx,w.vz)>3?w.wrong+n:0,w.wrong>1&&jn(pi?"WRONG WAY":`WRONG WAY  (${Kn("reset")[0]} to reset)`,.3);let A=Math.floor(Re*20);for(;yr.length<=A;)yr.push([+w.x.toFixed(2),+w.y.toFixed(2),+w.z.toFixed(2),+Q0().toFixed(3)]),zd.push(Ny(w,Pn,ve));E>=K.finish&&(vs?PA():UA())}var kd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),fh="",Ld="";function UA(){if(ae)return f1(Re);if(ue)return HA();Xt="done",Hd=1.5;let n=!Vi||Re<Vi.time,t=1+(se?ol().filter(p=>p.time&&p.timeOn===K.id&&p.time<Re).length:ve.filter(p=>p.i>=K.finish).length);n&&ct.set(ko(K.id),{time:Re,splits:Yr,path:yr});let e=ve.find(p=>Re<=p.finishTime)?.medal,i=Ct(Re/ve[2].finishTime,.6,1.6),s=ct.get("pace");ct.set("pace",+(s?Ne(s,i,.4):i).toFixed(3)),_y(e,K.id),sn("races"),sn("in-"+K.biomeName),t===1&&sn("wins"),e&&sn("medals"),e==="Gold"&&sn("golds"),sh.crashes||sn("clean"),K.biome.storm&&sn("storm"),K.mirror&&sn("mirror"),K.id===ni()&&(sn("daily"),ct.get("streak")?.day!==ni()&&sn("days"));let r=[...ve].reverse().find(p=>p.finishTime<Re);Xi=1.6,D("#resTitle").textContent=e&&!Te?`${e} medal, ${nl(t)} place`:`${nl(t)} place`,D("#resTime").textContent=Vn(Re);let o=Vi&&Math.abs(Re-Vi.time)<.005;D("#resNote").textContent=o?`Exactly your best (${Vn(Vi.time)})`:n?Vi?`New best, ${(Vi.time-Re).toFixed(2)} s faster`:"First finish on this track":`+${(Re-Vi.time).toFixed(2)} s off your best (${Vn(Vi.time)})`,D("#resGoal").textContent=r?`Only ${(Re-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",D("#resMedals").replaceChildren(...ve.map(p=>d1(p,Re<=p.finishTime,`${p.medal}
${Vn(p.finishTime)}`)));let a=jy(Yr,Re,ve,[...K.cps,K.finish]);D("#resPace").textContent=a.map(p=>za[p]).join(" "),D("#resPace").ariaLabel="Pace, part by part: "+a.map(p=>p.toLowerCase()||"slower than bronze").join(", "),D("#resWhere").textContent=`${De[K.biomeName].emoji} ${K.name}${kd(K)}`,Te&&Ey(Te,[{name:Ro,at:Re},...ve.map(p=>({name:p.name,at:Re+(p.finishTime-p.clock)/p.form}))].sort((p,_)=>p.at-_.at).map(p=>p.name)),BA(),r1();let l=Ky(Yr,Re,Vi);D("#resSplits").replaceChildren(...l.map((p,_)=>{let m=document.createElement("li"),x=Math.abs(p)<.005;return m.className=x?"":p<0?"gain":"loss",m.textContent=`Part ${_+1}
${x?"even":(p<0?"\u2212":"+")+Math.abs(p).toFixed(2)}`,m})),D("#resSplits").hidden=!l.length;let c=K.id.startsWith("made-")&&!Te;D("#rebuild").hidden=!c,c&&sn("built");let h=K.id===ni()?Jy():0;D("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let f=Wi?.id===K.id?Re-Wi.time:null;D("#resChallenge").textContent=f===null?"":f<0?`You beat their time by ${(-f).toFixed(2)} s. Send it back!`:`${f.toFixed(2)} s behind the time you were sent`;let d=Qf(K.id,Re);fh=Qy({game:zi.gameName,id:K.id,name:K.name,emoji:K.biome.emoji,time:Re,medal:e,place:nl(t),pace:a,...sh,days:h,link:d});let u=(p,_)=>Object.keys(p).indexOf(_).toString(36);Ld=K.id&&Qf(K.id,Re,`${u(ms,Ei)}${u(Ln,Hs)}${km(yr,Re,K)}`),D("#shareGhost").textContent="Send my ghost",D("#shareGhost").hidden=!Ld,D("#share").textContent="Share result",se&&se.done(K.id,+Re.toFixed(2)),V0(),Je("results"),[523,659,784].forEach((p,_)=>setTimeout(()=>Ve(p,.2),_*130))}var P0=0,Md=0,Ov=0;function s1(n){if(Xt!=="race"||Ze>0)return;let t=Math.hypot(w.vx,w.vz),e=t*n/1e3;if(sn("km",e),sn("secs",n),K.roam&&sn("roamKm",e),Io("top",t*3.6),w.drifting&&!w.air?(P0+=n,sn("drift",n),Io("longDrift",P0)):w.drifting||(P0=0),w.air?(Md+=n,Md>.25&&sn("air",n),Io("longAir",Md)):Md=0,(Ov-=n)<0){Ov=1;for(let i of i0())il(`\u2B50 Goal done: ${i.text}`,!0)}}var z0=0,il=(n,t=!1)=>{D("#toast").textContent=n,z0=4,t&&Ve(1040,.18,.05)};function r1(n="#resNews"){let t=[...i0().map(e=>`\u2B50 Goal done: ${e.text}`),...s0().map(e=>`${e.icon} New badge: ${e.name}`)];D(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),D(n).hidden=!t.length,fr()}var xn="",zd=[],q0=[],qr=null,Hd=0,$e=Uy(Ae);Wn&&($e.shot="Chase");var o1=0;function a1(n,t={path:yr,tape:zd,hits:q0,time:Re}){if(n!=="photo"&&!qr){if(t.path.length<40)return;o1=t.time,qr={car:{...w},clocks:ve.map(e=>e.clock),aside:ve.map(e=>e.dodge)},$e.load({track:K,...t}),Ke.clear(),uh(),Xi=0}xn=n}function dh(){qr&&(Object.assign(w,qr.car),ve.forEach((n,t)=>{n.clock=qr.clocks[t],n.dodge=qr.aside[t],K.roam||Cc(n,K)}),Ke.clear()),xn="",qr=null,$e.paused=!1}function FA(n){$e.play(n)&&(Ke.clear(),uh());let t=$e.pose(w,Pn);ve.forEach((e,i)=>{e.clock=t?t[i]:$e.time,e.dodge=t?t[i+ve.length]:0,Cc(e,K)});for(let{hz:e,fly:i}of $e.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});xn==="watch"&&document.activeElement!==D("#filmAt")&&(D("#filmAt").value=$e.time),D("#filmTime").textContent=Vn($e.time)}function Y0(n,t){a1(n,t),xn===n&&(D("#film").dataset.how=n,D("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",D("#filmAt").max=$e.length,D("#filmNote").textContent="Drag the picture to look around",ph(),Je("film"))}function Z0(){if(xn==="photo")return xn="",Je("pause");if(Xt==="menu")return Kr(),w1(),Je("records");Wn||se||ae?dh():xn="back",Je("results")}function ph(){D("#filmPlay").textContent=$e.paused?"Play":"Pause",D("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[$e.speed]}`,D("#filmShot").textContent=`Camera: ${$e.shot}`}var OA=()=>{xn==="watch"&&$e.shot!=="Free"&&($e.shot="Free",$e.free.yaw=Math.atan2(Ae.position.x-w.x,Ae.position.z-w.z),ph())},Ed=(n,t,e=1)=>{OA();let i=$e.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function BA(){D("#resCup").hidden=!Te,D("#again").textContent=Te?Oa(Te)?"To the podium":"Next race":"Race again",Te&&(D("#resCupName").textContent=`${Ao(Te).name}, ${Oa(Te)?"final points":`after race ${Te.race} of ${Ao(Te).tracks.length}`}`,D("#resCupList").replaceChildren(...Jm(Te).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Ro&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function l1(n){let t=qf();if(se){D("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Te=t?.k===n?t:Zm(n,D("#cupLevel").value),yn($f(Te))}function kA(){let n=Jm(Te),t=1+n.findIndex(l=>l.name===Ro),{name:e,prize:i}=Ao(Te),s=Co()[e]===1,r=Te.k===gs;dh();let o=Ty(Te,t);o&&sn("stars",Pc),ct.set("cupLevel",Te.level),Xt="podium";let a=ch.show(K,n.map(l=>l.name===Ro?{me:!0}:{car:ve.find(c=>c.name===l.name).car}));Object.assign(w,{x:a.x,y:a.y,z:a.z,h:a.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),el=0;for(let l in Pn)Pn[l]=0;Ke.clear(),Xi=t<4?6:0,D("#podTitle").textContent=`${Wf[t]||"\u{1F3C1}"} ${nl(t)} in the ${e}`,D("#podText").textContent=r?o?`You won this week's cup and earned ${Pc} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Te.level}.`:`Win it to earn ${Pc} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Te.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,D("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Ro&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),D("#podAgain").onclick=(l=>()=>l1(l))(Te.k),Te=null,_1(),Je("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>Ve(l,.3),c*170))}function c1(){D("#cupList").replaceChildren(...Ry(l1)),D("#cupLevel").value=Lc[ct.get("cupLevel")]?ct.get("cupLevel"):"Normal",D("#cupNote").textContent=qf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Gd(){se&&tg(),ue=yv(),yn(ue.id)}function zA(){ve.forEach((n,t)=>{n.form=Mv,n.clock=n.times[Math.min(K.finish,K.start+vv[t])],Cc(n,K),n.ahead=!0}),ud(ue,S0(ue,K,ve[0],0))}function HA(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;ue.metres=fd(ue,K,K.finish)*1e3,b0(ue),yn(ue.id),Jr(K.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),sn("races"),Ve(660,.12),setTimeout(()=>Ve(880,.2),120)}function GA(){let n=fd(ue,K,w.i),t=Ue("marathonKm"),e=n>t;Io("marathonKm",n),Io("marathonStage",ue.stage),Xt="done",Hd=1e9,e&&(Xi=1.6),D("#overKm").textContent=Qi(n,2),D("#overStage").textContent=`You reached stage ${ue.stage}, ${K.name}.`,D("#overBest").textContent=e?t?`New best, ${Qi(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${Qi(t,2)}, on stage ${Ue("marathonStage")}.`,fh=`${zi.gameName} marathon: ${Qi(n,2)}, stage ${ue.stage}
How far can you get?
${Qf("",0).split("#")[0]}`,D("#overShare").textContent="Share result",r1("#overNews"),Je("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>Ve(i,.25),s*150))}function h1(n,t){J0(),Kr(),ae=bv(n,t),e0(!0);for(let e of ae.seats){let i=ks(Ln[e],!0,Ei);i.visible=!1,_n.add(i),xr.set(e,i)}D("#restart").textContent="Skip this turn",K0("Get ready")}function J0(){if(ae){ae=null,e0(!1);for(let n of xr.values())_n.remove(n);xr.clear(),D("#restart").textContent="Restart",D("#podDone").hidden=!1,_r()}}function K0(n){let t=qa(ae);if(_r(Ln[t],"Plain"),K.id!==Wc(ae)){Od(Wc(ae)),Jr(K.start-3),Re=0,Ke.clear(),Xt="menu";for(let e of ve)e.car.visible=!1}D("#turnTitle").textContent=`${t}, it's your turn`,D("#turnNews").textContent=n,D("#turnTrack").textContent=`${K.biome.emoji||De[K.biomeName].emoji} ${K.name}, track ${ae.race+1} of ${ae.tracks.length}`,u1(),D("#turnGo").textContent=`Start ${t}'s turn`,Je("turns")}function u1(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};D("#turnTimes").replaceChildren(...$a(ae).map(e=>n(e.seat,e.time===null?"skipped":Vn(e.time),e.got===void 0?"":` (+${e.got})`))),D("#turnTimes").hidden=!ae.runs.length;let t=ae.tracks.length>1&&(ae.race>0||ae.turn>=ae.order.length);D("#turnPoints").hidden=D("#turnPointsName").hidden=!t,D("#turnPoints").replaceChildren(...dd(ae).map(e=>n(e.seat,e.points)))}function f1(n){let t=qa(ae),e=Xc(ae),i=Sv(ae,n===null?{time:n}:{time:n,splits:Yr,path:yr});Xt="done",Hd=1e9;let s=Xc(ae);n!==null&&(Xi=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>Ve(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Vn(n)}.`;if(!i)return K0(r);D("#turnTitle").textContent=s?`${s.seat} wins ${K.name}`:"Nobody finished",D("#turnNews").textContent=r,D("#turnTrack").textContent=`Track ${ae.race+1} of ${ae.tracks.length} is done.`,u1(),D("#turnGo").textContent=w0(ae)?"To the podium":"Next track",Je("turns")}function j0(){if(Xt==="podium")return;if(ae.turn<ae.order.length)return yn(Wc(ae));if(!w0(ae))return wv(ae),K0("The player in front drives first.");let n=dd(ae),t=n[0];_r(Ln[t.seat],"Plain");for(let[i,s]of xr){_n.remove(s);let r=ks(Ln[i],!1,Ei);_n.add(r),Bo&&Vd(r,Bo),r.visible=!1,xr.set(i,r)}dh(),Xt="podium";let e=ch.show(K,n.map((i,s)=>s?{car:xr.get(i.seat)}:{me:!0}));Object.assign(w,{x:e.x,y:e.y,z:e.z,h:e.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),el=0;for(let i in Pn)Pn[i]=0;Ke.clear(),Xi=6,D("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",D("#podText").textContent="",D("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),D("#podDone").hidden=!0,D("#podAgain").onclick=((i,s)=>()=>h1(i,s))(ae.seats.length,ae.tracks.length),Je("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>Ve(i,.3),s*170))}function d1(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Q0=(n=w)=>n.h+(n.drifting?n.steer*.2:0);function Vd(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=dn.settings.detail?1:0}function VA(n,t){let e=new Set;for(let a of xn&&xn!=="photo"?[]:ol()){let l=$r.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(_n.remove(l),l=null),l||(l=ks(Ln[a.paint],!1,a.car),l.userData.kind=a.car,_n.add(l),$r.set(a.id,l),Bo&&Vd(l,Bo),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,Rc(l,Ln[a.paint],a.pattern,Ln[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&Gm(l,Eo[a.rims][0]));let[h,f,d,u,p,_]=a.p,m=Math.min(.4,(t-a.seen)/1e3),x=h+p*m,M=d+_*m,S=Math.hypot(x-l.position.x,M-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Ne(l.position.x,x,S),Ne(l.position.y,f,S),Ne(l.position.z,M,S)),l.rotation.y+=Be(l.rotation.y,u)*S;for(let y of l.userData.wheels)y.spin.rotation.x+=Math.hypot(p,_)*n/.52;e.add(a.id)}let i=Xt==="race"||Xt==="paused"||Xt==="done",s=wi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Qc[wi.colour],x:wi.car.position.x,y:wi.car.position.y,z:wi.car.position.z,h:wi.car.rotation.y}]:[];if(ae)for(let[a,l]of xr)l.visible&&s.push({id:a,name:a,colour:Qc[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=K.roam&&Xt==="race"&&(K.events.target||K.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];CA.update(i&&(!xn||xn==="photo")?ol().map(a=>{let l=$r.get(a.id);return{id:a.id,name:al(a),colour:Qc[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],w,n);for(let[a,l]of $r)l.visible=e.has(a)&&Xt!=="menu",(se&&!se.peers.has(a)||!se)&&(_n.remove(l),$r.delete(a))}function al(n){let t=i=>`${i.paint} ${i.car}`,e=se?[{id:se.id,paint:Hs,car:Ei},...se.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function p1(){let n=document.createElement("li");n.textContent=`You: ${al({id:se?.id,paint:Hs,car:Ei})}`;let t=se&&[...se.peers.values()].find(e=>e.k);D("#mpFollow").hidden=!t,D("#mpWins").textContent=m1(),t&&(D("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),D("#mpList").replaceChildren(n,...se?[...se.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${al(e)}`,i}):[])}var sl={},H0=0,G0=0,m1=()=>se&&Object.keys(sl).length?`Wins so far: you: ${sl.me||0}${[...se.peers.values()].map(n=>`, ${al(n)}: ${sl[n.id]||0}`).join("")}`:"";function V0(){let n=se&&!K.roam?[...se.peers.values()].filter(e=>e.time&&e.timeOn===K.id):[];if(D("#resFriends").hidden=!n.length,!(se&&!K.roam&&Xt==="done"?ol().some(e=>!(e.time&&e.timeOn===K.id)):!0)&&n.length&&H0!==G0&&!n.some(e=>e.counted)){H0=G0;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Re.toFixed(2)?e.id:"me";sl[i]=(sl[i]||0)+1}D("#resWins").textContent=m1();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!se;D("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${al(e)}: ${Vn(e.time)}`,i}))}var WA=(n=qr?.car||w)=>({k:Xt==="menu"||!n?"":K.id,p:n?[n.x,n.y,n.z,Q0(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function zs(n){let t=!!(zi.multiplayer.url&&zi.multiplayer.key),e=ct.get("mpAge");D("#mpWho").hidden=!t,D("#mpAge").hidden=!t||e!==null,D("#mpOut").hidden=!t||!!se||e!==!0,D("#mpIn").hidden=!se,D("#mpHere").hidden=!!se,D("#mpRoom").textContent=se?se.code:"",n!==void 0?D("#mpNote").textContent=n:t?e===!1&&(D("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):D("#mpNote").textContent="Playing with friends isn't switched on yet.",p1()}var Bv=null,W0=0,ja=null,XA=()=>Bv||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Bv=null,e.remove(),t()},document.head.append(e)});async function g1(n){if(ct.get("mpAge")!==!0)return;tg(),zs("Joining\u2026");let t=++W0,e;try{e=await XA()}catch{return zs("Can't load the friends part of the game. Check your connection and try again.")}t!==W0||se||(se=e.joinRoom(zi.multiplayer,n,{paint:Hs,car:Ei,pattern:tl,second:th,rims:Oo},{paint:Object.keys(Ln),car:Object.keys(ms),pattern:Object.keys(Wr),second:Object.keys(Ln),rims:Object.keys(Eo)},WA,{players(){p1()},go(i){Xt==="race"&&K.id===i&&!K.roam||yn(i)},done(){Xt==="done"&&V0()},news(i,s){il(`${al(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Bm[s]}`}`),Ve(s==="out"?330:740,.1,.05),Xt==="done"&&V0()},status(i){i==="full"?(se=null,zs(`That room is full (${4} players).`)):zs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&ja?il("Connection to your friends lost. Trying again\u2026"):i==="in"&&ja===!1&&il("Back with your friends"),i==="in"?ja=!0:ja&&(ja=!1)}}),zs("Joining\u2026"))}function tg(){W0++,ja=null,sl={},H0=0;let n=se;se=null,n?.leave(),zs("")}function L0(n,t){let e=Math.max(0,Re-Ud)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Xt==="race"||Xt==="paused")&&Ze<=0&&!!r,n.visible&&(n.position.set(Ne(s[0],r[0],o),Ne(s[1],r[1],o),Ne(s[2],r[2],o)),n.rotation.y=s[3]+Be(s[3],r[3])*o)}function $A(n,t,e,i){if(K.roam)return Math.atan((K.heightAt(n+e*1.4,t+i*1.4)-K.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=K.S[Math.max(0,w.i-1)],r=K.S[Math.min(K.n,w.i+1)];return s.lift>r.lift+1?eh:Math.atan((r.y-s.y)/(2*fn))*(s.t.x*e+s.t.z*i)}function qA(n,t){if(!K.roam)for(let e of nh()){let i=Math.abs(e.i-w.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Xt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!dn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of Jv)Math.random()<n*26&&Ke.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,K.S[e.i].patch?K.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function rh(n,t){let e=Math.hypot(w.vx,w.vz),i=Xt==="race"||!!xn,s=w.boost>0&&i,r=Math.sin(w.h),o=Math.cos(w.h),a=Qn.userData;Qn.position.set(w.x,w.y,w.z),Qn.rotation.y=Q0();let l=Wn?.5:1;a.body.rotation.z=Ct(Pn.roll,-.12,.12)*l,a.body.rotation.x=Ct(Pn.pitch+(w.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(Pn.y,-.22,.1)*l;for(let A of K.hazards)A.fly&&A.hit&&Xt!=="paused"&&(A.mesh.position.x+=A.fly.x*n,A.mesh.position.y+=A.fly.y*n,A.mesh.position.z+=A.fly.z*n,A.fly.y-=24*n,A.mesh.rotation.x+=9*n,A.mesh.position.y<-60&&(A.fly=null));let c=rn.brake&&Xt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,el=Ne(el,w.air?0:Math.atan(K.S[w.i].bank),Math.min(1,n*10)),Qn.rotation.z=el,eh=Ne(eh,w.air?Math.atan(w.vy/Math.max(20,e))*.6:$A(w.x,w.z,r,o),Math.min(1,n*14)),Qn.rotation.x=-eh;for(let A of a.flames)A.visible=s,s&&A.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?1:.75+Math.random()*.6);let{particles:h,shake:f}=dn.settings,d=!!K.biome.storm,u=!K.roam&&!!K.S[w.i].tunnel;for(let A of a.wheels)A.spin.rotation.x+=e*n/.52,A.front&&(A.hub.rotation.y=Ct(w.steer*.42-(w.drifting?w.lead*.9:0),-.5,.5));if(i&&!w.air&&Ze<=0){let A=!w.drifting&&Math.abs(w.steer)>.8&&e>32;if(Jv.forEach((C,B)=>{let H=w.x-r*1.32+o*C,F=w.z-o*1.32-r*C,q=w.y+Math.sin(el)*C;w.drifting&&Ke.mark(B,H,q,F),h&&(w.drifting?(Math.random()<n*40&&Ke.puff(H,q+.35,F,w.charge>2.4?16743092:w.charge>1.7?16755797:w.charge>=tn.longDrift?8837375:16053752,-w.vx*.1,1.4,-w.vz*.1,.7,2.5,.7,.42),w.charge>=tn.longDrift&&Math.random()<n*14&&Ke.spark(H,q+.1,F,w.vx*.55,w.vz*.55)):d&&e>16&&!K.S[w.i].tunnel?Math.random()<n*e*.5&&Ke.puff(H,q+.25,F,K.biome.dust,w.vx*.35,1.6,w.vz*.35,.5,3,.4,.3):K.S[w.i].patch&&e>10?Math.random()<n*25&&Ke.puff(H,q+.3,F,K.biome.dust,-w.vx*.08,1,-w.vz*.08):A&&Math.random()<n*40&&Ke.puff(H,q+.25,F,14672874,w.vx*.6,.7,w.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(rn.gas||ys)&&!rn.brake)for(let C of[-.55,.55])Math.random()<n*10&&Ke.puff(w.x-r*2.45+o*C,w.y+.47,w.z-o*2.45-r*C,11449792,w.vx*.86,.4,w.vz*.86,.24,1.2,.2,.3)}if((!w.drifting||w.air||!i)&&Ke.lift(),Ke.streak(n,e,Wn||Xt!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,w.draft>.1?.8:0)),Xi>0&&!Wn&&h){Xi-=n;for(let A=0;A<3;A++)Ke.puff(w.x+r*12+(Math.random()-.5)*14,w.y+6+Math.random()*3,w.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Ae.position,!u&&!Wn&&(h||!!K.biome.storm),!h);let p=Xt==="race"||xn==="watch"&&!$e.paused;if(uv(p||Xt==="menu"?K.biome.storm:"",u),d&&h&&i&&Ze<=0){for(let A of nh())if(Math.abs(A.i-w.i)<45&&Math.random()<n*14){let C=K.S[A.i].t;Ke.puff(A.x-C.x*1.6,A.car.position.y+.4,A.z-C.z*1.6,K.biome.dust,C.x*14,1.8,C.z*14,.55,3.4,.5,.3)}}if(Xt!=="paused"&&qA(n,i&&Ze<=0),L0(qv,ae?null:Vi?.path),wi&&L0(wi.car,wi.path),ae)for(let[A,C]of xr)Xt!=="podium"&&L0(C,ae.runs.find(B=>B.seat===A)?.path);let _=Ae.aspect<1?1.3:1,m=Fo==="Far"?1.6:1,x=(8.4+(s&&!Wn?1.2:0))*_*m,M=w.drifting?w.h+Be(w.h,Math.atan2(w.vx,w.vz))*.5:w.h;if(Wn||Xt!=="race")pr=M,jc=0;else for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);jc+=(Be(pr,M)*200-jc*24)*C,pr+=jc*C}let S=new W(w.x-Math.sin(pr)*x,w.y+3.35*_*m,w.z-Math.cos(pr)*x);Id.lerp(S,1-Math.exp(-11*n)),Ae.position.copy(Id);let y=w.vx*o-w.vz*r,E=!Wn&&Xt==="race";for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);wd+=(((E?Ct(-y*.09,-1.7,1.7):0)-Kc)*55-wd*11)*C,Kc+=wd*C,Jc+=((w.y+(E?Pn.y*2.2:0)-Ka)*110-Jc*15)*C,Ka+=Jc*C}E||(Ka=w.y,Jc=0),Ae.position.x+=Math.cos(pr)*Kc,Ae.position.z-=Math.sin(pr)*Kc,Ae.position.y=Ka+3.35*_*m,Pd&&f&&Si>Uv+.04&&Av(Si*1.5,90+Si*350),Uv=Si=Math.max(0,Si-n*1.6);let b=f?Si+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(Ae.position.x+=(Math.random()-.5)*b,Ae.position.y+=(Math.random()-.5)*b,Ae.lookAt(w.x+r*6,Ne(w.y,Ka,.5)+1.5,w.z+o*6),Fo==="Bonnet"&&Xt!=="menu"){let A=Math.sin(M),C=Math.cos(M);Ae.position.set(w.x+A*.8,w.y+1.62,w.z+C*.8),Ae.position.x+=(Math.random()-.5)*b*.4,Ae.position.y+=(Math.random()-.5)*b*.4,Ae.lookAt(w.x+A*14,w.y+1.1,w.z+C*14)}if(Xt==="podium")ch.film(Ae,n);else if(eg){Qa+=Wn?0:n*.35;let A=Ae.aspect<1?9.5:7.4;Ae.position.set(w.x+Math.sin(w.h+Qa)*A,w.y+2.3,w.z+Math.cos(w.h+Qa)*A),Ae.lookAt(w.x,w.y+.75,w.z)}else if(Xt==="menu"){Qa+=Wn?0:n*.13;let A=w.h+Math.sin(Qa)*.55-.35,C=Ae.aspect<1?17:13;Ae.position.set(w.x+r*3+Math.sin(A)*C,w.y+2.6,w.z+o*3+Math.cos(A)*C),Ae.lookAt(w.x+r*3,w.y+1.1,w.z+o*3)}v1(xn!=="watch"&&["podium","menu","done"].includes(Xt)),C0=Ne(C0,Wn||Xt!=="race"?0:Ct(Pn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ae.rotateZ(-C0);let g=Wn?64:62+Ct(e/tn.top,0,1.2)**1.5*17+(s?7+w.punch*9:0);Ae.fov=Ne(Ae.fov,g,Math.min(1,n*(s&&w.punch>.5?10:5))),Ae.updateProjectionMatrix(),xn&&$e.film(w,n),VA(n,performance.now()),K.sky.position.set(Ae.position.x,0,Ae.position.z),K.roam&&K.frame(w,Xt==="paused"?0:n,!!se,dn.settings.level==="low",()=>{Ve(392,.35,.05),Ve(494,.35,.05)});for(let A of ve)A.car.visible&&Vm(A.car,Ae);for(let A of $r.values())A.visible&&Vm(A,Ae);for(let A of K.slices)A.visible=A.userData.z-w.z>-350&&A.userData.z-w.z<750;Ms.position.set(w.x-38,w.y+44,w.z-28),Ms.target.position.set(w.x,w.y,w.z),D("#time").textContent=ue?Math.max(0,ue.left).toFixed(1):Vn(Re),D("#clockChip").classList.toggle("hurry",!!ue&&ue.left<6);let v=K.roam?K.events.line||K.traffic.line:"";D("#event").textContent!==v&&(D("#event").textContent=v),k0>0&&(k0-=n)<=0&&(D("#split").textContent="");let L=D("#lights"),R=Xt==="race"&&!K.roam&&!(ue?.stage>1)&&Re<.8?Ze>0?String(3-Math.ceil(Ze)+1):"go":"";L.dataset.n!==R&&(L.dataset.n=R),L.classList.toggle("now",Ze>0&&Ze<.7);let N=Math.round(e*3.6);D("#speed").textContent=Math.round(Cm(e*3.6)),D("#gear").textContent=TA.draw(N,s,n),D("#place").textContent=K.roam?K.count():ue?`Stage ${ue.stage}`:nl(t1()),(Dv-=n)<=0&&(Dv=.2,D("#gap").textContent=Xt==="race"&&Ze<=0&&!K.roam?LA():""),D("#progress").style.width=Ct((w.i-K.start)/(K.finish-K.start),0,1)*100+"%";let z=w.nitro>=O0-.001&&Xt==="race"&&Ze<=0;D("#charge").style.width=w.nitro*100+"%",D("#meter").classList.toggle("ready",z),D("#tNitro").classList.toggle("ready",z);let k=z?pi?"NITRO READY":Pd?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Kn("nitro")[0].toUpperCase()}`:"NITRO";D("#meterName").textContent!==k&&(D("#meterName").textContent=k),D("#rush").classList.toggle("on",s&&!Wn);let V=0,J=Ct(Math.round(e*1.8/fn),25,70);for(let A=w.i+8;A<Math.min(K.n,w.i+J);A++)if(Math.abs(K.S[A].curve)>.016){V=Math.sign(K.S[A].curve);break}(Xt!=="race"||Ze>0)&&(V=0),V!==Nv&&(Nv=V,D("#turn").textContent=V?V>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",V&&Ve(V>0?700:760,.07,.045)),Xt==="race"&&!vs?Zr.update({counting:Ze>0,bend:V,speed:e,drifting:w.drifting,ready:w.charge>=tn.longDrift,nitro:z}):Zr.hide(),$v.draw(w,se?ol().map(A=>({x:A.p[0],z:A.p[2],paint:parseInt(Qc[A.paint].slice(1),16)})):ae?[...xr].filter(([,A])=>A.visible).map(([A,C])=>({x:C.position.x,z:C.position.z,paint:parseInt(Qc[A].slice(1),16)})):K.roam?K.traffic.dots:ve,Ln[ae&&qa(ae)||Hs]);let nt=w.drifting&&!w.air?Ct(.35+Math.abs(Be(w.h,Math.atan2(w.vx,w.vz)))*1.2,0,1):0;ad(p,e,nt,s,Xt==="race"&&w.scrape>0),YA(p&&Ze<=0,n,r,o),x1()}var Yc=0;function YA(n,t,e,i){let s=99,r=null,o=se?[...$r.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(w.vx,w.vz)})):K.roam?K.traffic.heard:ve.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-w.x,c.z-w.z);h<s&&(s=h,r=c)}if(!r||!n){od(!1),Yc=0;return}let a=r.x-w.x,l=r.z-w.z;od(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Yc&&t>0&&Math.abs(Yc-s)<6?(Yc-s)/t:0),Yc=s}var Zc=0;function x1(){let n=K.roam?.3:Ct((w.i-K.start)/(K.finish-K.start),0,1),t=Xt==="podium"?.9:Xt==="paused"?Zc:Xt!=="race"?0:Ze>0?.2:w.boost>0||w.charge>1?1:n>.8?.9:.4+n*.4;Zc+=(t-Zc)*(t>Zc?.05:.01),pv(K.roam?K.placeAt(w):K.biomeName,K.id,Zc,Xt==="paused")}function Je(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&D(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==eg&&jA(n==="garage"),n==="title"&&K&&ZA()}function ZA(){let n=ct.get(ko(K.id)),t=Wi?.id===K.id,e=n&&ve.find(r=>n.time<=r.finishTime)?.medal,i=De[K.biomeName];D("#trackName").textContent=`${i.emoji} ${K.id===ni()?"Today: ":""}${K.name}, ${i.label}${kd(K)}`,D("#bestLine").textContent=n?`Your best on this track: ${Vn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",D("#titleMedals").replaceChildren(...ve.map(r=>d1(r,n&&n.time<=r.finishTime,`${r.medal}
${Vn(r.finishTime)}`)));let s=jm();D("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",D("#challenge").hidden=!t,t&&(D("#challenge").textContent=`You've been challenged: beat ${Vn(Wi.time)} on this track.${Wi.ghost?" Their ghost will race you.":""}`),D("#daily").textContent=t?"Race the challenge":"Race today's track",D("#lessonOpen").hidden=t||Ue("races")>0||!!ct.get("lesson"),D("#toToday").hidden=!t||K.id===ni()}function Kr(){dh(),fr(),Xt="menu",Te=null,ue=null,J0(),jv(!1),ch.hide(),Od(Wi?.id||ni()),Jr(K.start-3),Re=0,Ke.clear(),Vf(ve,K,0),uh(),Xi=0,Je("title")}var Wd=()=>{if(Xt==="race"){fr(),Xt="paused";for(let n in rn)rn[n]=!1;Je("pause")}},oh=()=>{Xt==="paused"&&(Xt="race",Je(null))};document.title=`${zi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=zi.gameName);var _1=()=>D("#paints").replaceChildren(...Object.entries(Ln).map(([n,t])=>{let e=document.createElement("button"),i=Fd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Hs),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(_r(t),D("#paintNote").textContent=i?"":`Win the ${F0(n).name} to unlock ${n} paint.`,!!i){Hs=n,ct.set("paint",n),se?.change({paint:n});for(let s of D("#paints").children)s.ariaPressed=String(s===e)}},e}));_1();var JA=()=>{let n=Yv();D("#patterns").replaceChildren(...Object.entries(Wr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===tl),i.onclick=()=>{if(_r(void 0,t),D("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){tl=t,ct.set("pattern",t),se?.change({pattern:tl}),D("#seconds").hidden=t==="Plain";for(let r of D("#patterns").children)r.ariaPressed=String(r===i)}},i})),D("#seconds").hidden=tl==="Plain",D("#seconds").replaceChildren(...Object.entries(Ln).filter(([t])=>Fd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===th),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{th=t,ct.set("second",t),_r(),se?.change({second:th});for(let s of D("#seconds").children)s.ariaPressed=String(s===i)},i}))},Oo=Eo[ct.get("rims")]&&Po()>=Eo[ct.get("rims")][1]?ct.get("rims"):"Chrome",Xd=n=>{(n!=="Chrome"||Qn.userData.rimSkin)&&Gm(Qn,Eo[n][0])},KA=()=>D("#rims").replaceChildren(...Object.entries(Eo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Po()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Oo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Xd(n),D("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Po()}. Daily goals and the Cup of the Week earn them.`,!!s){Oo=n,ct.set("rims",n),se?.change({rims:Oo});for(let r of D("#rims").children)r.ariaPressed=String(r===i)}},i}));Xd(Oo);function y1(){D("#cars").replaceChildren(...Object.entries(ms).map(([n,t])=>{let e=document.createElement("button"),i=$m(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Ei),e.onclick=()=>{if(!i){ng(n),kv(n),D("#carNote").textContent=yy(n);return}QA(n),y1(),D("#cars [aria-pressed=true]").focus()},e})),kv(Ei)}function kv(n){let t=ms[n];D("#carNote").textContent=t.about,D("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var eg=!1,Qa=0;function jA(n){eg=n,Qa=.6;for(let t of ve)t.car.visible=!n&&!K?.roam&&!se&&!ae;n?(y1(),KA(),JA(),D("#paintNote").textContent=D("#rimNote").textContent=D("#patternNote").textContent=""):(ng(Ei),_r(),Xd(Oo))}function v1(n){if(!n){Ae.view?.enabled&&Ae.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=D(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return v1(!1);t>e?Ae.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ae.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function QA(n){ng(n),n!==Ei&&(Ei=n,ct.set("car",n),se?.change({car:n}))}var zv=Ei;function ng(n){if(n===zv)return;zv=n;let t=Qn;Qn=ks(Ln[Hs],!1,n),Qn.position.copy(t.position),Qn.rotation.copy(t.rotation),_r(),Xd(Oo),_n.remove(t),_n.add(Qn),Bo&&Vd(Qn,Bo),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Td=["Chase","Far","Bonnet"],Fo=Td.includes(ct.get("view"))?ct.get("view"):"Chase",M1=()=>{D("#view").textContent=`Camera: ${Fo}`};function b1(){Fo=Td[(Td.indexOf(Fo)+1)%Td.length],ct.set("view",Fo),M1(),Xt==="race"&&jn(`${Fo} camera`,.8)}D("#view").onclick=b1;M1();D("#daily").onclick=()=>yn(Wi?.id||ni());var S1=()=>{D("#byDay").ariaPressed=String(!Ad),D("#byNight").ariaPressed=String(Ad)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])D(n).onclick=()=>{Ad=t,ct.set("night",t),S1()};S1();D("#roam").onclick=()=>yn("roam");D("#isles").onclick=()=>yn("roam-isles");D("#tourOpen").onclick=()=>{ig(),Je("tour")};D("#podDone").onclick=()=>{Kr(),c1(),Je("cups")};D("#garageOpen").onclick=()=>Je("garage");D("#cupsOpen").onclick=()=>{c1(),Je("cups")};D("#cupLevel").append(...Object.keys(Lc).map(n=>new Option(n,n)));D("#cupLevel").onchange=n=>ct.set("cupLevel",n.target.value);D("#recordsOpen").onclick=()=>{w1(),Je("records")};function w1(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};D("#starCount").textContent=`You have ${Po()} star${Po()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,D("#goalList").replaceChildren(...id().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;D("#totals").replaceChildren(...[["Races",Ue("races")],["First places",Ue("wins")],["Distance",Qi(Ue("km"),Ue("km")<10?1:0)],["Time driving",e(Ue("secs"))],["Top speed",or(Ue("top"))],["Longest drift",`${Ue("longDrift").toFixed(1)} s`],["Longest jump",`${Ue("longAir").toFixed(1)} s`],["Near misses",Ue("near")],["Rivals passed",Ue("passed")],["Things knocked over",Ue("smash")],["Strikes",Ue("strike")],["Longest marathon",Qi(Ue("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Nc();D("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,D("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=ct.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=To(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];D("#bestNone").hidden=!!o.length,D("#bestRuns").replaceChildren(...o.map(a=>{let l=ct.get(ko(a)),c=us(a),h=n("li",""),f=`${c.name}${kd({mirror:c.mirror,biome:c.storm?Gr(c.place):{}})}`;h.append(n("span",`${De[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?za[Xm(r[a])]+" ":""}${Vn(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${f}`,d.onclick=()=>yn(a),h.append(d),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{Od(a),Jr(K.start),Y0("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Dd=!1,ah=!1,Hv=()=>(Dd?"m":"")+(ah?"s":"");D("#tourMirror").onclick=()=>{Dd=!Dd,ig()};D("#tourStorm").onclick=()=>{ah=!ah,ig()};function ig(){let n=To(),t=Object.fromEntries(Gn.map((e,i)=>`tour-${i+1}${Hv()}`).filter(e=>n[e]).map(e=>[e,n[e]]));D("#tourMirror").ariaPressed=String(Dd),D("#tourStorm").ariaPressed=String(ah),D("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${Gn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,D("#tourList").replaceChildren(...Gn.map(([e,i],s)=>{let r=`tour-${s+1}${Hv()}`,o=document.createElement("button"),a=ct.get(ko(r)),l=Xm(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",tR(c,r),h.textContent=`${(ah?Gr(i):De[i]).emoji} ${e}`,f.textContent=a?`${l?za[l]+" ":""}${Vn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${De[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{se?.go(r),yn(r)},o}))}function tR(n,t){let e=k_(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,f-h),u=_=>o/2-(_.x-(l+c)/2)*d,p=_=>o/2-(_.z-(h+f)/2)*d;i.lineJoin=i.lineCap="round";for(let[_,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=m,i.beginPath(),i.moveTo(u(e[0]),p(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),p(e[x]),(u(e[x])+u(e[x+1]))/2,(p(e[x])+p(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,p(e.at(-1))-5,10,10)}var $d=_v({race:n=>{se?.go(n),yn(n)},best:n=>{let t=ct.get(ko(n));return t?Vn(t.time):""}});D("#buildOpen").onclick=()=>{$d.refresh(),Je("build")};D("#rebuild").onclick=()=>{let{id:n}=K;Kr(),$d.edit(n),Je("build")};D("#mpOpen").onclick=()=>{let n=D("#mpTrack").value;$d.offer(D("#mpTrack")),D("#mpTrack").value=n,D("#mpTrack").selectedIndex<0&&(D("#mpTrack").value=""),Je("mp"),zs(""),zs()};D("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));D("#ageGo").onclick=()=>{let n=+D("#ageMonth").value,t=+D("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){D("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);ct.set("mpAge",i>=13),D("#ageYear").value="",D("#ageMonth").value="",D("#mpNote").textContent="",zs(),D("#mp h2").focus()};D("#mpCreate").onclick=()=>g1(iy());var E1=()=>{let n=Om(D("#mpCode").value);n?g1(n):D("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};D("#mpJoin").onclick=E1;D("#mpCode").onkeydown=n=>{n.key==="Enter"&&E1()};D("#mpLeave").onclick=tg;D("#mpFollow").onclick=()=>{let n=se&&[...se.peers.values()].find(t=>t.k);n&&yn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Bm.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(se){se.say(e),il(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));D("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${se.code}`:se.code;try{await navigator.clipboard.writeText(t),D("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{D("#mpNote").textContent=t}};D("#mpTrack").append(new Option("Today's track",""),...Gn.map(([n,t],e)=>new Option(`${De[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>D("#mpTrack").value.startsWith("made-")?D("#mpTrack").value:D("#mpTrack").value?D("#mpTrack").value+(D("#mpMirror").checked?"m":"")+(D("#mpStorm").checked?"s":""):ni()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])D(n).onclick=()=>{let e=t();se?.go(e),yn(e)};addEventListener("pagehide",()=>{fr(),se?.leave()});D("#toToday").onclick=()=>{Wi=null,Kr()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>yn("lesson");D("#taughtRace").onclick=()=>yn(ni());D("#random").onclick=()=>yn("practice-"+Math.random().toString(36).slice(2,8));var sg=()=>ue?Gd():ae?j0():Te?Oa(Te)?kA():yn($f(Te)):(se?.go(K.id),yn(K.id));D("#again").onclick=sg;D("#marathonGo").onclick=D("#overAgain").onclick=()=>Gd();D("#overShare").onclick=n=>rg(n.currentTarget,fh);D("#turnGo").onclick=()=>j0();D("#partyGo").onclick=()=>h1(+D("#partySize").value,+D("#partyRaces").value);D("#restart").onclick=()=>ae?f1(null):ue?Gd():yn(K.id);D("#resume").onclick=oh;async function rg(n,t){if(pi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{D("#resNote").textContent=t}}D("#watch").onclick=()=>{$e.paused=!1,Y0("watch")};D("#events").onclick=()=>{eR(),Je("eventList")};D("#eventsBack").onclick=()=>Je("pause");function eR(){D("#eventRows").replaceChildren(...K.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{Qv(n.x,n.z,n.h),oh(),jn(n.name,1.6)},t.append(e,i,r),t}))}D("#photo").onclick=()=>{$e.shot="Free",$e.free.yaw=w.h+2.6,Y0("photo")};D("#filmBack").onclick=Z0;D("#filmPlay").onclick=()=>{$e.paused=!$e.paused,ph()};D("#filmSpeed").onclick=()=>{$e.speed={1:.5,.5:.25,.25:1}[$e.speed],ph()};D("#filmShot").onclick=()=>{$e.shot=Yf[(Yf.indexOf($e.shot)+1)%Yf.length],ph()};D("#filmAt").oninput=n=>{$e.seek(+n.target.value),Ke.clear(),uh()};D("#filmSnap").onclick=async()=>{dn.render();let n=[zi.gameName,K.name+(K.mirror?" (mirrored)":""),xn==="watch"&&Vn(o1)].filter(Boolean).join(", ");D("#filmNote").textContent=await Fy(vr.domElement,n,`boot-sprint-${K.id}.png`,pi)};{let n=new Map,t=D("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Ed(-r*.008,o*.006):n.size===2&&Ed(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Ed(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}D("#share").onclick=n=>rg(n.currentTarget,fh);D("#shareGhost").onclick=n=>rg(n.currentTarget,Ld);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Kr():Je(n.dataset.go));D("#mute").textContent=Mi.muted?"Sound off":"Sound on";D("#mute").onclick=n=>{rd({muted:!Mi.muted}),n.currentTarget.textContent=Mi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var Gv=document.querySelectorAll("input.vol");for(let n of Gv)n.value=Math.round(Mi.volume*100),n.oninput=()=>{rd({volume:n.value/100});for(let t of Gv)t.value=n.value},n.onchange=()=>Ve(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Lo.volume*100),n.oninput=()=>{y0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,m0,{capture:!0});D("#auto").checked=ys;D("#matched").checked=Rd;D("#miles").checked=V_();D("#steerHelp").checked=Cd;D("#brakeDrift").checked=gr;D("#auto").onchange=n=>{og(n.target.checked),ct.set("auto",ys)};var T1=()=>{D("#unit").textContent=Rm()};D("#miles").onchange=n=>{W_(n.target.checked),T1()};T1();D("#matched").onchange=n=>{Rd=n.target.checked,ct.set("matched",Rd)};D("#steerHelp").onchange=n=>{Cd=n.target.checked,ct.set("help",Cd)};D("#brakeDrift").onchange=n=>{gr=n.target.checked,ct.set("brakeDrift",gr),Zr.words(pi,ys,gr)};function og(n){ys=n,D("#auto").checked=n,document.body.classList.toggle("auto",n),Zr.words(pi,ys,gr)}og(ys);D("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Wd()};function qd(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===dn.match);for(let n of No)D("#gfx-"+n).checked=dn.settings[n];D("#gfxAuto").hidden=!dn.chosen,D("#gfxNote").textContent=dn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${dn.settings.level[0].toUpperCase()+dn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var A1=()=>{qd(),Je("gfx")},Nd=()=>Je(Xt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=A1;D("#gfxBack").onclick=Nd;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{dn.pick(n.dataset.preset),qd()};for(let n of No)D("#gfx-"+n).onchange=t=>{dn.toggle(n,t.target.checked),qd()};D("#gfxAuto").onclick=()=>{dn.automatic(),qd(),D("#gfxBack").focus()};var zo=null;function Ho(n=""){D("#keyRows").replaceChildren(...Object.entries(Ba).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Kn(t).join(" or "),o.textContent=zo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{zo=t,Ho(`Press the new key for "${e}". Esc cancels.`),D(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),D("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Kn(t.dataset.key).join(" or ");Zr.words(pi,ys,gr)}function nR(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=zo,e=Ba[t][0];zo=null,n.code==="Escape"?Ho("Nothing changed."):Ho(ky(t,n.code)?`"${e}" is now ${Kn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),D(`#keyRows [data-action=${t}]`).focus()}D("#keysOpen").onclick=()=>{Ho(),Je("keys")};D("#keysReset").onclick=()=>{zo=null,zy(),Ho("The keys are back to how they started.")};D("#keysBack").onclick=D("#savesBack").onclick=()=>{zo=null,A1()};Ho();Gy().then(()=>Ho());var X0=!1;D("#savesOpen").onclick=()=>{X0=!1,D("#wipe").textContent="Delete everything saved",D("#saveNote").textContent="",D("#saveText").value="",Je("saves")};D("#saveCopy").onclick=async()=>{fr();let n=await $y();D("#saveText").value=n;try{await navigator.clipboard.writeText(n),D("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{D("#saveText").select(),D("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};D("#saveLoad").onclick=async()=>{let n=await qy(D("#saveText").value);if(n<0)return void(D("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");D("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,n0(),setTimeout(()=>location.reload(),1400)};D("#wipe").onclick=()=>{if(!X0){X0=!0,D("#wipe").textContent="Press again to delete it all",D("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}n0(),ct.drop(()=>!0),location.reload()};var R1=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(D("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Z0():e&&n.target!==D("#filmAt")?(n.preventDefault(),Ed(...e)):n.code==="Space"&&xn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),D("#filmPlay").click());return}if(zo)return void nR(n);if(n.code==="Escape")return D("#gfx").classList.contains("on")?Nd():void(Xt==="paused"?oh():Wd());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Xt==="done")return sg();if(Xt==="menu"&&D("#title").classList.contains("on"))return yn(Wi?.id||ni());if(D("#turns").classList.contains("on"))return j0()}if(Xt!=="race"&&Xt!=="done")return;let t=Zf(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ae&&!(Te&&Xt==="done"))return ue?Gd():yn(K.id);if(Xt==="race"){if(t==="camera")return b1();if(t==="reset"&&Ze<=0)return Bd();if(t==="nitro"){n.preventDefault(),n.repeat||hh();return}R1.includes(t)&&(rn[t]=!0,n.preventDefault(),pi&&C1(!1),!n.repeat&&(t==="drift"||t==="brake"&&gr)&&(w.tap=.2))}}});addEventListener("keyup",n=>{let t=Zf(n.code);R1.includes(t)&&(rn[t]=!1)});addEventListener("blur",Wd);addEventListener("contextmenu",n=>{Xt==="race"&&n.preventDefault()});function C1(n){n===pi&&document.body.classList.contains("touch")===n||(pi=n,document.body.classList.toggle("touch",n),og(ct.get("auto")??n))}pi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&C1(!0)},{capture:!0});var iR=Tv(rn,n=>{if(D("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Z0();return}n==="pause"?D("#gfx").classList.contains("on")?Nd():Xt==="paused"?oh():Wd():n==="reset"&&Xt==="race"&&Ze<=0?Bd():n==="nitro"&&hh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return E0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Xt==="done"?sg():t.id==="title"?yn(Wi?.id||ni()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?oh():t.id==="gfx"?Nd():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),rn[n.dataset.k]=e,e&&w&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&gr)&&(w.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Go=D("#steer"),$0=Go.querySelectorAll("b"),lh=null,I1=n=>{let t=Go.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);rn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),$0[0].classList.toggle("on",rn.axis>0),$0[1].classList.toggle("on",rn.axis<0)},sR=n=>{if(n.pointerId===lh){lh=null,rn.axis=0;for(let t of $0)t.classList.remove("on")}};Go.addEventListener("pointerdown",n=>{n.preventDefault(),lh=n.pointerId,Go.setPointerCapture?.(lh),I1(n)});Go.addEventListener("pointermove",n=>{n.pointerId===lh&&I1(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Go.addEventListener(n,sR);Go.addEventListener("contextmenu",n=>n.preventDefault());D("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),hh()});D("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());D("#tNitro").onclick=n=>{n.detail===0&&hh()};D("#tReset").onclick=()=>{Xt==="race"&&Ze<=0&&Bd()};var bd=0,Sd=0;function rR(n){Xt==="race"&&(++bd<=0||(Sd+=Math.min(1,n),!(bd<120&&Sd<3)&&(bd=dn.report(bd/Sd)?-30:0,Sd=0)))}var rl=!!ct.get("fps"),D0=0,N0=performance.now();D("#fps").hidden=!rl;D("#gfx-fps").checked=rl;D("#gfx-fps").onchange=n=>{rl=n.target.checked,ct.set("fps",rl),D("#fps").hidden=!rl};function oR(n){D0++,!(n-N0<500)&&(rl&&(D("#fps").textContent=`${Math.round(D0*1e3/(n-N0))} fps`),D0=0,N0=n)}var ll=1/120,Vv=performance.now(),ih=0,Ud=0,Wv=0,dr=null,mr=ve.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function aR(){dr={P:w,x:w.x,y:w.y,z:w.z,h:w.h},ve.forEach((n,t)=>mr[t].from.copy(mr[t].to)),i1(ll),s1(ll),ve.forEach((n,t)=>{mr[t].to.copy(n.car.position),mr[t].from.distanceToSquared(mr[t].to)>16&&mr[t].from.copy(mr[t].to)})}function lR(n,t){if(Xt!=="race"||dr?.P!==w||Math.hypot(w.x-dr.x,w.z-dr.z)>4)return Ud=0,rh(n,t);let e=ih/ll,{x:i,y:s,z:r,h:o}=w;Ud=ll-ih,w.x=Ne(dr.x,i,e),w.y=Ne(dr.y,s,e),w.z=Ne(dr.z,r,e),w.h=dr.h+Be(dr.h,o)*e,K.roam||ve.forEach((a,l)=>a.car.position.lerpVectors(mr[l].from,mr[l].to,e)),rh(n,t),Object.assign(w,{x:i,y:s,z:r,h:o})}function P1(n){let t=(n-Vv)/1e3,e=Math.min(.1,t);for(Vv=n,ih+=e,Pd=iR(),rR(t),oR(n);ih>=ll;)Xt==="race"&&aR(),ih-=ll;Xt==="done"&&!xn&&!se&&!Wn&&(Hd-=e)<0&&a1("back"),xn==="photo"?(rh(0,n),ad(!1,0)):xn?(FA(e),rh($e.paused?0:e*$e.speed,n)):Xt!=="paused"?lR(e,n):(ad(!1,0),x1()),B0>0&&(B0-=e)<=0&&(D("#msg").textContent=""),z0>0&&(z0-=e)<=0&&(D("#toast").textContent=""),(Xt!=="paused"||xn||(Wv-=e)<=0)&&(dn.render(),Wv=1/6),requestAnimationFrame(P1)}sv();s0();Kr();addEventListener("hashchange",()=>{(Qm(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var Xv=location.hash.startsWith("#room=")&&Om(location.hash);Xv&&(D("#mpCode").value=Xv,Je("mp"),zs(zi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(P1);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:rn,step:n=>{i1(n),s1(n)},start:yn,rivals:ve,nitro:hh,get P(){return w},get track(){return K},get state(){return Xt},get clock(){return Re},gfx:dn,skip:()=>{Ze=0},respawn:Bd,get share(){return fh},get ghostLink(){return Ld},get guest(){return wi},get rec(){return yr},packGhost:km,unpackGhost:zm,makeBand:_0,get cup(){return Te},add:sn,most:Io,goals:id,badges:Nc,total:Ue,stars:Po,reel:$e,get film(){return xn},get late(){return Ud},camera:Ae,renderer:vr,scene:_n,draw:rh,moveFocus:E0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
