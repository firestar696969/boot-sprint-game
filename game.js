(()=>{var $g=0,Tp=1,qg=2;var uo=1,Yg=2,ba=3,Nr=0,On=1,Xe=2,Js=0,Ur=1,Bn=2,Ap=3,Rp=4,Zg=5;var fo=100,Jg=101,Kg=102,jg=103,Qg=104,tx=200,ex=201,nx=202,ix=203,Cp=204,Ip=205,sx=206,rx=207,ox=208,ax=209,lx=210,cx=211,hx=212,ux=213,fx=214,Yh=0,Zh=1,Jh=2,aa=3,Kh=4,jh=5,Qh=6,tu=7,tc=0,dx=1,px=2,Ls=0,ec=1,nc=2,ic=3,po=4,sc=5,rc=6,oc=7;var Pp=300,Ks=301,Fr=302,ac=303,lc=304,Er=1e3,Ts=1001,eu=1002,gn=1003,Ru=1004;var Lp=1005;var xi=1006,mx=1007;var mo=1008;var Li=1009,Dp=1010,Np=1011,Sa=1012,Cu=1013,cs=1014,vi=1015,kn=1016,Iu=1017,Pu=1018,go=1020,Up=35902,Fp=35899,Op=1021,Bp=1022,hs=1023,Rs=1026,Ds=1027,Lu=1028,Du=1029,Or=1030,Nu=1031;var Uu=1033,cc=33776,hc=33777,uc=33778,fc=33779,Fu=35840,Ou=35841,Bu=35842,ku=35843,zu=36196,Hu=37492,Gu=37496,Vu=37488,Wu=37489,dc=37490,Xu=37491,$u=37808,qu=37809,Yu=37810,Zu=37811,Ju=37812,Ku=37813,ju=37814,Qu=37815,tf=37816,ef=37817,nf=37818,sf=37819,rf=37820,of=37821,af=36492,lf=36494,cf=36495,hf=36283,uf=36284,pc=36285,ff=36286;var bl=2300,nu=2301,$h=2302,dp=2303,pp=2400,mp=2401,gp=2402;var gx=3200;var Ea=0,xx=1,js="",Cn="srgb",Sl="srgb-linear",El="linear",We="srgb";var qh=7680;var _x=519,yx=512,vx=513,Mx=514,kp=515,bx=516,Sx=517,zp=518,Hp=519,Gp=35044;var Vp="300 es",Yi=2e3,la=2001;function A1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var R1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(R1.Float16Array=Float16Array);function C1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ex(){let n=wl("canvas");return n.style.display="block",n}var ng={},ca=null;function Tl(...n){let t="THREE."+n.shift();ca?ca("log",t,...n):console.log(t,...n)}function wx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function he(...n){n=wx(n);let t="THREE."+n.shift();if(ca)ca("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=wx(n);let t="THREE."+n.shift();if(ca)ca("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Zi(...n){let t=n.join(" ");t in ng||(ng[t]=!0,he(...n))}function Tx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Ax={[Yh]:Yh,[Jh]:Qh,[Kh]:Kh,[aa]:jh,[Zh]:Zh,[Qh]:Jh,[tu]:tu,[jh]:aa},Cs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ri=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ig=1234567,_l=Math.PI/180,no=180/Math.PI;function Qs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ri[n&255]+ri[n>>8&255]+ri[n>>16&255]+ri[n>>24&255]+"-"+ri[t&255]+ri[t>>8&255]+"-"+ri[t>>16&15|64]+ri[t>>24&255]+"-"+ri[e&63|128]+ri[e>>8&255]+"-"+ri[e>>16&255]+ri[e>>24&255]+ri[i&255]+ri[i>>8&255]+ri[i>>16&255]+ri[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Wp(n,t){return(n%t+t)%t}function I1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function P1(n,t,e){return n!==t?(e-n)/(t-n):0}function yl(n,t,e){return(1-e)*n+e*t}function L1(n,t,e,i){return yl(n,t,1-Math.exp(-e*i))}function D1(n,t=1){return t-Math.abs(Wp(n,t*2)-t)}function N1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function U1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function F1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function O1(n,t){return n+Math.random()*(t-n)}function B1(n){return n*(.5-Math.random())}function k1(n){n!==void 0&&(ig=n);let t=ig+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function z1(n){return n*_l}function H1(n){return n*no}function G1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function V1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function mc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function W1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),d=o((t-i)/2),u=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*u,a*h,a*c);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function df(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $p(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=df(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var wa={DEG2RAD:_l,RAD2DEG:no,generateUUID:Qs,clamp:Se,euclideanModulo:Wp,mapLinear:I1,inverseLerp:P1,lerp:yl,damp:L1,pingpong:D1,smoothstep:N1,smootherstep:U1,randInt:F1,randFloat:O1,randFloatSpread:B1,seededRandom:k1,degToRad:z1,radToDeg:H1,isPowerOfTwo:G1,ceilPowerOfTwo:V1,floorPowerOfTwo:mc,setQuaternionFromProperEuler:W1,normalize:$p,denormalize:Xp},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ri=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],d=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||l!==d||c!==u||h!==g){let p=l*d+c*u+h*g+f*_;p<0&&(d=-d,u=-u,g=-g,_=-_,p=-p);let x=1-a;if(p<.9995){let M=Math.acos(p),S=Math.sin(M);x=Math.sin(x*M)/S,a=Math.sin(a*M)/S,l=l*x+d*a,c=c*x+u*a,h=h*x+g*a,f=f*x+_*a}else{l=l*x+d*a,c=c*x+u*a,h=h*x+g*a,f=f*x+_*a;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],d=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-a*u,t[e+2]=c*g+h*u+a*d-l*f,t[e+3]=h*g-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),d=l(i/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=i+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(sg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(sg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return zd.copy(this).projectOnVector(t),this.sub(zd)}reflect(t){return this.sub(zd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zd=new W,sg=new Ri,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],u=i[5],g=i[8],_=s[0],p=s[3],x=s[6],M=s[1],S=s[4],y=s[7],w=s[2],b=s[5],m=s[8];return r[0]=o*_+a*M+l*w,r[3]=o*p+a*S+l*b,r[6]=o*x+a*y+l*m,r[1]=c*_+h*M+f*w,r[4]=c*p+h*S+f*b,r[7]=c*x+h*y+f*m,r[2]=d*_+u*M+g*w,r[5]=d*p+u*S+g*b,r[8]=d*x+u*y+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,g=e*f+i*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hd.makeScale(t,e)),this}rotate(t){return Zi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hd.makeRotation(-t)),this}translate(t,e){return Zi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Hd=new _e,rg=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),og=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function X1(){let n={enabled:!0,workingColorSpace:Sl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===We&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===We&&(s.r=oa(s.r),s.g=oa(s.g),s.b=oa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===js?El:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Sl]:{primaries:t,whitePoint:i,transfer:El,toXYZ:rg,fromXYZ:og,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:We,toXYZ:rg,fromXYZ:og,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var Pe=X1();function $s(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function oa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Go,iu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Go===void 0&&(Go=wl("canvas")),Go.width=t.width,Go.height=t.height;let s=Go.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Go}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$s(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($s(e[i]/255)*255):e[i]=$s(e[i]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},$1=0,ha=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Qs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Gd(s[o].image)):r.push(Gd(s[o]))}else r=Gd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Gd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?iu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var q1=0,Vd=new W,_i=class n extends Cs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ts,s=Ts,r=xi,o=mo,a=hs,l=Li,c=n.DEFAULT_ANISOTROPY,h=js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=Qs(),this.name="",this.source=new ha(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Vd).x}get height(){return this.source.getSize(Vd).y}get depth(){return this.source.getSize(Vd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Er:t.x=t.x-Math.floor(t.x);break;case Ts:t.x=t.x<0?0:1;break;case eu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Er:t.y=t.y-Math.floor(t.y);break;case Ts:t.y=t.y<0?0:1;break;case eu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=Pp;_i.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],_=l[2],p=l[6],x=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(u+1)/2,w=(x+1)/2,b=(h+d)/4,m=(f+_)/4,v=(g+p)/4;return S>y&&S>w?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=b/i,r=m/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=b/s,r=v/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=m/r,s=v/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},su=class extends Cs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ha(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sn=class extends su{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Al=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ru=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,d,u,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,_,p)}set(t,e,i,s,r,o,a,l,c,h,f,d,u,g,_,p){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=d,x[3]=u,x[7]=g,x[11]=_,x[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Vo.setFromMatrixColumn(t,0).length(),r=1/Vo.setFromMatrixColumn(t,1).length(),o=1/Vo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,_=c*f;e[0]=d+_*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-g,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,g=a*h,_=a*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=g*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y1,t,Z1)}lookAt(t,e,i){let s=this.elements;return Ui.subVectors(t,e),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),vr.crossVectors(i,Ui),vr.lengthSq()===0&&(Math.abs(i.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),vr.crossVectors(i,Ui)),vr.normalize(),uh.crossVectors(Ui,vr),s[0]=vr.x,s[4]=uh.x,s[8]=Ui.x,s[1]=vr.y,s[5]=uh.y,s[9]=Ui.y,s[2]=vr.z,s[6]=uh.z,s[10]=Ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],u=i[13],g=i[2],_=i[6],p=i[10],x=i[14],M=i[3],S=i[7],y=i[11],w=i[15],b=s[0],m=s[4],v=s[8],L=s[12],R=s[1],D=s[5],z=s[9],k=s[13],V=s[2],J=s[6],nt=s[10],A=s[14],C=s[3],B=s[7],H=s[11],F=s[15];return r[0]=o*b+a*R+l*V+c*C,r[4]=o*m+a*D+l*J+c*B,r[8]=o*v+a*z+l*nt+c*H,r[12]=o*L+a*k+l*A+c*F,r[1]=h*b+f*R+d*V+u*C,r[5]=h*m+f*D+d*J+u*B,r[9]=h*v+f*z+d*nt+u*H,r[13]=h*L+f*k+d*A+u*F,r[2]=g*b+_*R+p*V+x*C,r[6]=g*m+_*D+p*J+x*B,r[10]=g*v+_*z+p*nt+x*H,r[14]=g*L+_*k+p*A+x*F,r[3]=M*b+S*R+y*V+w*C,r[7]=M*m+S*D+y*J+w*B,r[11]=M*v+S*z+y*nt+w*H,r[15]=M*L+S*k+y*A+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],_=t[7],p=t[11],x=t[15],M=l*u-c*d,S=a*u-c*f,y=a*d-l*f,w=o*u-c*h,b=o*d-l*h,m=o*f-a*h;return e*(_*M-p*S+x*y)-i*(g*M-p*w+x*b)+s*(g*S-_*w+x*m)-r*(g*y-_*b+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],_=t[13],p=t[14],x=t[15],M=e*a-i*o,S=e*l-s*o,y=e*c-r*o,w=i*l-s*a,b=i*c-r*a,m=s*c-r*l,v=h*_-f*g,L=h*p-d*g,R=h*x-u*g,D=f*p-d*_,z=f*x-u*_,k=d*x-u*p,V=M*k-S*z+y*D+w*R-b*L+m*v;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(a*k-l*z+c*D)*J,t[1]=(s*z-i*k-r*D)*J,t[2]=(_*m-p*b+x*w)*J,t[3]=(d*b-f*m-u*w)*J,t[4]=(l*R-o*k-c*L)*J,t[5]=(e*k-s*R+r*L)*J,t[6]=(p*y-g*m-x*S)*J,t[7]=(h*m-d*y+u*S)*J,t[8]=(o*z-a*R+c*v)*J,t[9]=(i*R-e*z-r*v)*J,t[10]=(g*b-_*y+x*M)*J,t[11]=(f*y-h*b-u*M)*J,t[12]=(a*L-o*D-l*v)*J,t[13]=(e*D-i*L+s*v)*J,t[14]=(_*S-g*w-p*M)*J,t[15]=(h*w-f*S+d*M)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,g=r*f,_=o*h,p=o*f,x=a*f,M=l*c,S=l*h,y=l*f,w=i.x,b=i.y,m=i.z;return s[0]=(1-(_+x))*w,s[1]=(u+y)*w,s[2]=(g-S)*w,s[3]=0,s[4]=(u-y)*b,s[5]=(1-(d+x))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+S)*m,s[9]=(p-M)*m,s[10]=(1-(d+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Vo.set(s[0],s[1],s[2]).length(),a=Vo.set(s[4],s[5],s[6]).length(),l=Vo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),is.copy(this);let c=1/o,h=1/a,f=1/l;return is.elements[0]*=c,is.elements[1]*=c,is.elements[2]*=c,is.elements[4]*=h,is.elements[5]*=h,is.elements[6]*=h,is.elements[8]*=f,is.elements[9]*=f,is.elements[10]*=f,e.setFromRotationMatrix(is),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Yi,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),g,_;if(l)g=r/(o-r),_=o*r/(o-r);else if(a===Yi)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===la)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Yi,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),d=-(e+t)/(e-t),u=-(i+s)/(i-s),g,_;if(l)g=1/(o-r),_=o/(o-r);else if(a===Yi)g=-2/(o-r),_=-(o+r)/(o-r);else if(a===la)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Vo=new W,is=new He,Y1=new W(0,0,0),Z1=new W(1,1,1),vr=new W,uh=new W,Ui=new W,ag=new He,lg=new Ri,Oi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ag.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ag,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lg.setFromEuler(this),this.setFromQuaternion(lg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var Rl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},J1=0,cg=new W,Wo=new Ri,Hs=new He,fh=new W,al=new W,K1=new W,j1=new Ri,hg=new W(1,0,0),ug=new W(0,1,0),fg=new W(0,0,1),dg={type:"added"},Q1={type:"removed"},Xo={type:"childadded",child:null},Wd={type:"childremoved",child:null},Xd=!0,$d=!0,Ye=class n extends Cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Qs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new W,e=new Oi,i=new Ri,s=new W(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new _e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=Xd,this.matrixWorldAutoUpdate=$d,this.matrixWorldNeedsUpdate=!1,this.layers=new Rl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wo.setFromAxisAngle(t,e),this.quaternion.multiply(Wo),this}rotateOnWorldAxis(t,e){return Wo.setFromAxisAngle(t,e),this.quaternion.premultiply(Wo),this}rotateX(t){return this.rotateOnAxis(hg,t)}rotateY(t){return this.rotateOnAxis(ug,t)}rotateZ(t){return this.rotateOnAxis(fg,t)}translateOnAxis(t,e){return cg.copy(t).applyQuaternion(this.quaternion),this.position.add(cg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hg,t)}translateY(t){return this.translateOnAxis(ug,t)}translateZ(t){return this.translateOnAxis(fg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Hs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fh.copy(t):fh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),al.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hs.lookAt(al,fh,this.up):Hs.lookAt(fh,al,this.up),this.quaternion.setFromRotationMatrix(Hs),s&&(Hs.extractRotation(s.matrixWorld),Wo.setFromRotationMatrix(Hs),this.quaternion.premultiply(Wo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dg),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Q1),Wd.child=t,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Hs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Hs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Hs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dg),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,t,K1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(al,j1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Xd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$d}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Zi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),$d=t}};Ye.DEFAULT_UP=new W(0,1,0);var Ue=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},tM={type:"move"},ua=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),x=this._getHandJoint(c,_);p!==null&&(x.matrix.fromArray(p.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=p.radius),x.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(tM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ue;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ss={h:0,s:0,l:0},Kr={h:0,s:0,l:0};function qd(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,Pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Pe.workingColorSpace){if(t=Wp(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=qd(o,r,t+1/3),this.g=qd(o,r,t),this.b=qd(o,r,t-1/3)}return Pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let i=Rx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=oa(t.r),this.g=oa(t.g),this.b=oa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Pe.workingToColorSpace(oi.copy(this),t),Math.round(Se(oi.r*255,0,255))*65536+Math.round(Se(oi.g*255,0,255))*256+Math.round(Se(oi.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Pe.workingColorSpace){Pe.workingToColorSpace(oi.copy(this),e);let i=oi.r,s=oi.g,r=oi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Pe.workingColorSpace){return Pe.workingToColorSpace(oi.copy(this),e),t.r=oi.r,t.g=oi.g,t.b=oi.b,t}getStyle(t=Cn){Pe.workingToColorSpace(oi.copy(this),t);let e=oi.r,i=oi.g,s=oi.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ss),this.setHSL(ss.h+t,ss.s+e,ss.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ss),t.getHSL(Kr),ss.s===0&&(ss.h=Kr.h),Kr.s===0&&(Kr.h=ss.h);let i=yl(ss.h,Kr.h,e),s=yl(ss.s,Kr.s,e),r=yl(ss.l,Kr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},oi=new wt;wt.NAMES=Rx;var io=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var so=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},rs=new W,Gs=new W,Yd=new W,Vs=new W,$o=new W,qo=new W,pg=new W,Zd=new W,Jd=new W,Kd=new W,jd=new nn,Qd=new nn,tp=new nn,fa=class n{constructor(t=new W,e=new W,i=new W){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),rs.subVectors(t,e),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){rs.subVectors(s,e),Gs.subVectors(i,e),Yd.subVectors(t,e);let o=rs.dot(rs),a=rs.dot(Gs),l=rs.dot(Yd),c=Gs.dot(Gs),h=Gs.dot(Yd),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Vs)===null?!1:Vs.x>=0&&Vs.y>=0&&Vs.x+Vs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vs.x),l.addScaledVector(o,Vs.y),l.addScaledVector(a,Vs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return jd.setScalar(0),Qd.setScalar(0),tp.setScalar(0),jd.fromBufferAttribute(t,e),Qd.fromBufferAttribute(t,i),tp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(jd,r.x),o.addScaledVector(Qd,r.y),o.addScaledVector(tp,r.z),o}static isFrontFacing(t,e,i,s){return rs.subVectors(i,e),Gs.subVectors(t,e),rs.cross(Gs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rs.subVectors(this.c,this.b),Gs.subVectors(this.a,this.b),rs.cross(Gs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;$o.subVectors(s,i),qo.subVectors(r,i),Zd.subVectors(t,i);let l=$o.dot(Zd),c=qo.dot(Zd);if(l<=0&&c<=0)return e.copy(i);Jd.subVectors(t,s);let h=$o.dot(Jd),f=qo.dot(Jd);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector($o,o);Kd.subVectors(t,r);let u=$o.dot(Kd),g=qo.dot(Kd);if(g>=0&&u<=g)return e.copy(r);let _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(qo,a);let p=h*g-u*f;if(p<=0&&f-h>=0&&u-g>=0)return pg.subVectors(r,s),a=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(pg,a);let x=1/(p+_+d);return o=_*x,a=d*x,e.copy(i).addScaledVector($o,o).addScaledVector(qo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Is=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(os.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(os.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=os.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,os):os.fromBufferAttribute(r,o),os.applyMatrix4(t.matrixWorld),this.expandByPoint(os);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dh.copy(i.boundingBox)),dh.applyMatrix4(t.matrixWorld),this.union(dh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,os),os.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ll),ph.subVectors(this.max,ll),Yo.subVectors(t.a,ll),Zo.subVectors(t.b,ll),Jo.subVectors(t.c,ll),!ep(eM,Yo,Zo,Jo,ph)))return!1;Mr.subVectors(Zo,Yo),br.subVectors(Jo,Zo),jr.subVectors(Yo,Jo);let e=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-jr.z,jr.y,Mr.z,0,-Mr.x,br.z,0,-br.x,jr.z,0,-jr.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-jr.y,jr.x,0];return ep(e,Yo,Zo,Jo,ph)?(mh.crossVectors(Mr,br),e=[mh.x,mh.y,mh.z],ep(e,Yo,Zo,Jo,ph)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,os).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(os).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ws[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ws[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ws[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ws[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ws[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ws[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ws[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ws[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ws),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ws=[new W,new W,new W,new W,new W,new W,new W,new W],os=new W,dh=new Is,Yo=new W,Zo=new W,Jo=new W,Mr=new W,br=new W,jr=new W,ll=new W,ph=new W,mh=new W,Qr=new W,eM=[1,0,0,0,1,0,0,0,1];function ep(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Qr.fromArray(n,r);let a=s.x*Math.abs(Qr.x)+s.y*Math.abs(Qr.y)+s.z*Math.abs(Qr.z),l=t.dot(Qr),c=e.dot(Qr),h=i.dot(Qr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rn=new W,gh=new bt,nM=0,Qe=class extends Cs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:nM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Gp,this.updateRanges=[],this.gpuType=vi,this.version=0,this._normalizationScale=t!==void 0?df(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)gh.fromBufferAttribute(this,e),gh.applyMatrix3(t),this.setXY(e,gh.x,gh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}};var da=class extends Qe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var pa=class extends Qe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Jt=class extends Qe{constructor(t,e,i){super(new Float32Array(t),e,i)}},iM=new Is,cl=new W,np=new W,Ps=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):iM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;cl.subVectors(t,this.center);let e=cl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(cl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(np.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(cl.copy(t.center).add(np)),this.expandByPoint(cl.copy(t.center).sub(np))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sM=0,qi=new He,ip=new Ye,Ko=new W,Fi=new Is,hl=new Is,Es=new W,xh=new W,_h=new W,Me=class n extends Cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=Qs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(A1(t)?pa:da)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return qi.makeRotationFromQuaternion(t),this.applyMatrix4(qi),this}rotateX(t){return qi.makeRotationX(t),this.applyMatrix4(qi),this}rotateY(t){return qi.makeRotationY(t),this.applyMatrix4(qi),this}rotateZ(t){return qi.makeRotationZ(t),this.applyMatrix4(qi),this}translate(t,e,i){return qi.makeTranslation(t,e,i),this.applyMatrix4(qi),this}scale(t,e,i){return qi.makeScale(t,e,i),this.applyMatrix4(qi),this}lookAt(t){return ip.lookAt(t),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ko).negate(),this.translate(Ko.x,Ko.y,Ko.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Jt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fi.setFromBufferAttribute(r),this.morphTargetsRelative?(xh.addVectors(this.boundingBox.min,Fi.min),_h.addVectors(this.boundingBox.max,Fi.max),this.boundingBox.expandByPoint(xh),this.boundingBox.expandByPoint(_h)):(this.boundingBox.expandByPoint(Fi.min),this.boundingBox.expandByPoint(Fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ps);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let i=this.boundingSphere.center;if(Fi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];hl.setFromBufferAttribute(a),this.morphTargetsRelative?(xh.addVectors(Fi.min,hl.min),_h.addVectors(Fi.max,hl.max),Fi.expandByPoint(xh),Fi.expandByPoint(_h)):(Fi.expandByPoint(hl.min),Fi.expandByPoint(hl.max))}Fi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Es.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Es));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Es.fromBufferAttribute(a,c),l&&(Ko.fromBufferAttribute(t,c),Es.add(Ko)),s=Math.max(s,i.distanceToSquared(Es))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Qe(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new W,l[L]=new W;let h=new W,f=new W,d=new W,u=new bt,g=new bt,_=new bt,p=new W,x=new W;function M(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),d.fromBufferAttribute(i,D),u.fromBufferAttribute(r,L),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(h),d.sub(h),g.sub(u),_.sub(u);let z=1/(g.x*_.y-_.x*g.y);isFinite(z)&&(p.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(z),x.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(z),a[L].add(p),a[R].add(p),a[D].add(p),l[L].add(x),l[R].add(x),l[D].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,R=S.length;L<R;++L){let D=S[L],z=D.start,k=D.count;for(let V=z,J=Math.min(t.count,z+k);V<J;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let y=new W,w=new W,b=new W,m=new W;function v(L){b.fromBufferAttribute(s,L),m.copy(b);let R=a[L];y.copy(R),y.sub(b.multiplyScalar(b.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(m.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(m,y).normalize()),w.crossVectors(m,R);let z=w.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,z)}for(let L=0,R=i.count;L<R;++L)c[L]&&v(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Qe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,u=i.count;d<u;d++)i.setXYZ(d,0,0,0);let s=new W,r=new W,o=new W,a=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Es.fromBufferAttribute(t,e),Es.normalize(),t.setXYZ(e,Es.x,Es.y,Es.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let _=0,p=l.length;_<p;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let x=0;x<h;x++)d[g++]=c[u++]}return new Qe(d,h,f)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gp,this.updateRanges=[],this.version=0,this.uuid=Qs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function mg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Qs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var gi=new W,ma=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?df(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyMatrix4(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.applyNormalMatrix(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gi.fromBufferAttribute(this,e),gi.transformDirection(t),this.setXYZ(e,gi.x,gi.y,gi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Tl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Tl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.data.array)}},sp=new W,rM=new W,oM=new _e,as=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=sp.subVectors(i,e).cross(rM.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(sp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||oM.getNormalMatrix(t),s=this.coplanarPoint(sp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},aM=0,Bi=class extends Cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=Qs(),this.name="",this.type="Material",this.blending=Ur,this.side=Nr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cp,this.blendDst=Ip,this.blendEquation=fo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_x,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qh,this.stencilZFail=qh,this.stencilZPass=qh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new as().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},yi=class extends Bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jo,ul=new W,Qo=new W,ta=new W,ea=new bt,fl=new bt,Cx=new He,yh=new W,dl=new W,vh=new W,gg=new bt,rp=new bt,xg=new bt,Ci=class extends Ye{constructor(t=new yi){if(super(),this.isSprite=!0,this.type="Sprite",jo===void 0){jo=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Cl(e,5);jo.setIndex([0,1,2,0,2,3]),jo.setAttribute("position",new ma(i,3,0,!1)),jo.setAttribute("uv",new ma(i,2,3,!1))}this.geometry=jo,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qo.setFromMatrixScale(this.matrixWorld),Cx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ta.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qo.multiplyScalar(-ta.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Mh(yh.set(-.5,-.5,0),ta,o,Qo,s,r),Mh(dl.set(.5,-.5,0),ta,o,Qo,s,r),Mh(vh.set(.5,.5,0),ta,o,Qo,s,r),gg.set(0,0),rp.set(1,0),xg.set(1,1);let a=t.ray.intersectTriangle(yh,dl,vh,!1,ul);if(a===null&&(Mh(dl.set(-.5,.5,0),ta,o,Qo,s,r),rp.set(0,1),a=t.ray.intersectTriangle(yh,vh,dl,!1,ul),a===null))return;let l=t.ray.origin.distanceTo(ul);l<t.near||l>t.far||e.push({distance:l,point:ul.clone(),uv:fa.getInterpolation(ul,yh,dl,vh,gg,rp,xg,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Mh(n,t,e,i,s,r){ea.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(fl.x=r*ea.x-s*ea.y,fl.y=s*ea.x+r*ea.y):fl.copy(ea),n.copy(t),n.x+=fl.x,n.y+=fl.y,n.applyMatrix4(Cx)}var Xs=new W,op=new W,bh=new W,Sh=new W,ga=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xs.copy(this.origin).addScaledVector(this.direction,e),Xs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){op.copy(t).add(e).multiplyScalar(.5),bh.copy(e).sub(t).normalize(),Sh.copy(this.origin).sub(op);let r=t.distanceTo(e)*.5,o=-this.direction.dot(bh),a=Sh.dot(this.direction),l=-Sh.dot(bh),c=Sh.lengthSq(),h=Math.abs(1-o*o),f,d,u,g;if(h>0)if(f=o*l-a,d=o*a-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(op).addScaledVector(bh,d),u}intersectSphere(t,e){if(t.radius<0)return null;Xs.subVectors(t.center,this.origin);let i=Xs.dot(this.direction),s=Xs.dot(Xs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,d=t.y-o.y,u=t.z-o.z,g=e.x-o.x,_=e.y-o.y,p=e.z-o.z,x=i.x-o.x,M=i.y-o.y,S=i.z-o.z,y=Math.abs(l),w=Math.abs(c),b=Math.abs(h),m,v,L,R,D,z,k,V,J,nt,A,C;if(y>=w&&y>=b?(L=l,z=f,J=g,C=x,l>=0?(m=c,v=h,R=d,D=u,k=_,V=p,nt=M,A=S):(m=h,v=c,R=u,D=d,k=p,V=_,nt=S,A=M)):w>=b?(L=c,z=d,J=_,C=M,c>=0?(m=h,v=l,R=u,D=f,k=p,V=g,nt=S,A=x):(m=l,v=h,R=f,D=u,k=g,V=p,nt=x,A=S)):(L=h,z=u,J=p,C=S,h>=0?(m=l,v=c,R=f,D=d,k=g,V=_,nt=x,A=M):(m=c,v=l,R=d,D=f,k=_,V=g,nt=M,A=x)),L===0)return null;let B=m/L,H=v/L,F=1/L,q=R-B*z,Y=D-H*z,Z=k-B*J,it=V-H*J,ct=nt-B*C,Et=A-H*C,ht=ct*it-Et*Z,St=q*Et-Y*ct,Gt=Z*Y-it*q;if(s){if(ht<0||St<0||Gt<0)return null}else if((ht<0||St<0||Gt<0)&&(ht>0||St>0||Gt>0))return null;let kt=ht+St+Gt;if(kt===0)return null;let jt=F*(ht*z+St*J+Gt*C);return(kt>0?jt<0:jt>0)?null:this.at(jt/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},be=class extends Bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_g=new He,to=new ga,Eh=new Ps,yg=new W,wh=new W,Th=new W,Ah=new W,vg=new W,Mg=new W,bg=new W,Rh=new bt,Ch=new bt,Ih=new bt,ap=new nn,Ph=new nn,Sg=new W,Lh=new W,ie=class extends Ye{constructor(t=new Me,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Ph.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(ap.fromBufferAttribute(o[c],e),a?Ph.addScaledVector(ap,f):Ph.addScaledVector(ap.sub(i),f))}i.add(Ph)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Eh.copy(i.boundingSphere),Eh.applyMatrix4(r),to.copy(t.ray).recast(t.near),!(Eh.containsPoint(to.origin)===!1&&(to.intersectSphere(Eh,yg)===null||to.origin.distanceToSquared(yg)>(t.far-t.near)**2))&&(_g.copy(r).invert(),to.copy(t.ray).applyMatrix4(_g),!(i.boundingBox!==null&&to.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,to)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],x=o[p.materialIndex],M=Math.max(p.start,u.start),S=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let y=M,w=S;y<w;y+=3){let b=a.getX(y),m=a.getX(y+1),v=a.getX(y+2);s=Dh(this,x,t,i,c,h,f,b,m,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let p=g,x=_;p<x;p+=3){let M=a.getX(p),S=a.getX(p+1),y=a.getX(p+2);s=Dh(this,o,t,i,c,h,f,M,S,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let p=d[g],x=o[p.materialIndex],M=Math.max(p.start,u.start),S=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let y=M,w=S;y<w;y+=3){let b=y,m=y+1,v=y+2;s=Dh(this,x,t,i,c,h,f,b,m,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let p=g,x=_;p<x;p+=3){let M=p,S=p+1,y=p+2;s=Dh(this,o,t,i,c,h,f,M,S,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function lM(n,t,e,i,s,r,o,a){let l;if(t.side===On?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Nr,a),l===null)return null;Lh.copy(a),Lh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Lh);return c<e.near||c>e.far?null:{distance:c,point:Lh.clone(),object:n}}function Dh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,wh),n.getVertexAttribute("position",l,Th),n.getVertexAttribute("position",c,Ah);let h=lM(n,t,e,i,wh,Th,Ah,Sg);if(h){let f=new W;fa.getBarycoord(Sg,wh,Th,Ah,f),s&&(n.getVertexAttribute("uv",a,Rh),n.getVertexAttribute("uv",l,Ch),n.getVertexAttribute("uv",c,Ih),h.uv=new bt().addScaledVector(Rh,f.x).addScaledVector(Ch,f.y).addScaledVector(Ih,f.z)),r&&(n.getVertexAttribute("uv1",a,Rh),n.getVertexAttribute("uv1",l,Ch),n.getVertexAttribute("uv1",c,Ih),h.uv1=new bt().addScaledVector(Rh,f.x).addScaledVector(Ch,f.y).addScaledVector(Ih,f.z)),o&&(n.getVertexAttribute("normal",a,vg),n.getVertexAttribute("normal",l,Mg),n.getVertexAttribute("normal",c,bg),h.normal=new W().addScaledVector(vg,f.x).addScaledVector(Mg,f.y).addScaledVector(bg,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};fa.getNormal(wh,Th,Ah,d.normal),h.face=d,h.barycoord=f}return h}var Il=class extends _i{constructor(t=null,e=1,i=1,s,r,o,a,l,c=gn,h=gn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wr=class extends Qe{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},na=new He,Eg=new He,Nh=[],wg=new Is,cM=new He,pl=new ie,ml=new Ps,li=class extends ie{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,cM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,na),wg.copy(t.boundingBox).applyMatrix4(na),this.boundingBox.union(wg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ps),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,na),ml.copy(t.boundingSphere).applyMatrix4(na),this.boundingSphere.union(ml)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(pl.geometry=this.geometry,pl.material=this.material,pl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ml.copy(this.boundingSphere),ml.applyMatrix4(i),t.ray.intersectsSphere(ml)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,na),Eg.multiplyMatrices(i,na),pl.matrixWorld=Eg,pl.raycast(t,Nh);for(let o=0,a=Nh.length;o<a;o++){let l=Nh[o];l.instanceId=r,l.object=this,e.push(l)}Nh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Il(new Float32Array(s*this.count),s,this.count,Lu,vi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},eo=new Ps,hM=new bt(.5,.5),Uh=new W,Tr=class{constructor(t=new as,e=new as,i=new as,s=new as,r=new as,o=new as){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Yi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],_=r[9],p=r[10],x=r[11],M=r[12],S=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,u-h,x-g,w-M).normalize(),s[1].setComponents(c+o,u+h,x+g,w+M).normalize(),s[2].setComponents(c+a,u+f,x+_,w+S).normalize(),s[3].setComponents(c-a,u-f,x-_,w-S).normalize(),i)s[4].setComponents(l,d,p,y).normalize(),s[5].setComponents(c-l,u-d,x-p,w-y).normalize();else if(s[4].setComponents(c-l,u-d,x-p,w-y).normalize(),e===Yi)s[5].setComponents(c+l,u+d,x+p,w+y).normalize();else if(e===la)s[5].setComponents(l,d,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),eo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),eo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(eo)}intersectsSprite(t){eo.center.set(0,0,0);let e=hM.distanceTo(t.center);return eo.radius=.7071067811865476+e,eo.applyMatrix4(t.matrixWorld),this.intersectsSphere(eo)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Uh.x=s.normal.x>0?t.max.x:t.min.x,Uh.y=s.normal.y>0?t.max.y:t.min.y,Uh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Uh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tg=new He,ou=class n{constructor(){this.coordinateSystem=Yi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Tg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Tr),i[s].setFromProjectionMatrix(Tg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Tr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ar=class extends Bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},au=new W,lu=new W,Ag=new He,gl=new ga,Fh=new Ps,lp=new W,Rg=new W,cu=class extends Ye{constructor(t=new Me,e=new Ar){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)au.fromBufferAttribute(e,s-1),lu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=au.distanceTo(lu);t.setAttribute("lineDistance",new Jt(i,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Fh.copy(i.boundingSphere),Fh.applyMatrix4(s),Fh.radius+=r,t.ray.intersectsSphere(Fh)===!1)return;Ag.copy(s).invert(),gl.copy(t.ray).applyMatrix4(Ag);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=c){let x=h.getX(_),M=h.getX(_+1),S=Oh(this,t,gl,l,x,M,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(g-1),p=h.getX(u),x=Oh(this,t,gl,l,_,p,g-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let _=u,p=g-1;_<p;_+=c){let x=Oh(this,t,gl,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Oh(this,t,gl,l,g-1,u,g-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Oh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(au.fromBufferAttribute(a,s),lu.fromBufferAttribute(a,r),e.distanceSqToSegment(au,lu,lp,Rg)>i)return;lp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(lp);if(!(c<t.near||c>t.far))return{distance:c,point:Rg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Cg=new W,Ig=new W,ro=class extends cu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Cg.fromBufferAttribute(e,s),Ig.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Cg.distanceTo(Ig);t.setAttribute("lineDistance",new Jt(i,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var qs=class extends Bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pg=new He,xp=new ga,Bh=new Ps,kh=new W,Rr=class extends Ye{constructor(t=new Me,e=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bh.copy(i.boundingSphere),Bh.applyMatrix4(s),Bh.radius+=r,t.ray.intersectsSphere(Bh)===!1)return;Pg.copy(s).invert(),xp.copy(t.ray).applyMatrix4(Pg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=d,_=u;g<_;g++){let p=c.getX(g);kh.fromBufferAttribute(f,p),Lg(kh,p,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=d,_=u;g<_;g++)kh.fromBufferAttribute(f,g),Lg(kh,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lg(n,t,e,i,s,r,o){let a=xp.distanceSqToPoint(n);if(a<e){let l=new W;xp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Pl=class extends _i{constructor(t=[],e=Ks,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ls=class extends _i{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ys=class extends _i{constructor(t,e,i=cs,s,r,o,a=gn,l=gn,c,h=Rs,f=1){if(h!==Rs&&h!==Ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ha(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ll=class extends Ys{constructor(t,e=cs,i=Ks,s,r,o=gn,a=gn,l,c=Rs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Dl=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2));function g(_,p,x,M,S,y,w,b,m,v,L){let R=y/m,D=w/v,z=y/2,k=w/2,V=b/2,J=m+1,nt=v+1,A=0,C=0,B=new W;for(let H=0;H<nt;H++){let F=H*D-k;for(let q=0;q<J;q++){let Y=q*R-z;B[_]=Y*M,B[p]=F*S,B[x]=V,c.push(B.x,B.y,B.z),B[_]=0,B[p]=0,B[x]=b>0?1:-1,h.push(B.x,B.y,B.z),f.push(q/m),f.push(1-H/v),A+=1}}for(let H=0;H<v;H++)for(let F=0;F<m;F++){let q=d+F+J*H,Y=d+F+J*(H+1),Z=d+(F+1)+J*(H+1),it=d+(F+1)+J*H;l.push(q,Y,it),l.push(Y,Z,it),C+=6}a.addGroup(u,C,L),u+=C,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Cr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new W,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(a,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ei=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,_=[],p=i/2,x=0;M(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Jt(f,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(u,2));function M(){let y=new W,w=new W,b=0,m=(e-t)/i;for(let v=0;v<=r;v++){let L=[],R=v/r,D=R*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,V=k*l+a,J=Math.sin(V),nt=Math.cos(V);w.x=D*J,w.y=-R*i+p,w.z=D*nt,f.push(w.x,w.y,w.z),y.set(J,m,nt).normalize(),d.push(y.x,y.y,y.z),u.push(k,1-R),L.push(g++)}_.push(L)}for(let v=0;v<s;v++)for(let L=0;L<r;L++){let R=_[L][v],D=_[L+1][v],z=_[L+1][v+1],k=_[L][v+1];(t>0||L!==0)&&(h.push(R,D,k),b+=3),(e>0||L!==r-1)&&(h.push(D,z,k),b+=3)}c.addGroup(x,b,0),x+=b}function S(y){let w=g,b=new bt,m=new W,v=0,L=y===!0?t:e,R=y===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,p*R,0),d.push(0,R,0),u.push(.5,.5),g++;let D=g;for(let z=0;z<=s;z++){let V=z/s*l+a,J=Math.cos(V),nt=Math.sin(V);m.x=L*nt,m.y=p*R,m.z=L*J,f.push(m.x,m.y,m.z),d.push(0,R,0),b.x=J*.5+.5,b.y=nt*.5*R+.5,u.push(b.x,b.y),g++}for(let z=0;z<s;z++){let k=w+z,V=D+z;y===!0?h.push(V,V+1,k):h.push(V+1,V,k),v+=3}c.addGroup(x,v,y===!0?1:2),x+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ir=class n extends ei{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(r.slice(),3)),this.setAttribute("uv",new Jt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let S=new W,y=new W,w=new W;for(let b=0;b<e.length;b+=3)u(e[b+0],S),u(e[b+1],y),u(e[b+2],w),l(S,y,w,M)}function l(M,S,y,w){let b=w+1,m=[];for(let v=0;v<=b;v++){m[v]=[];let L=M.clone().lerp(y,v/b),R=S.clone().lerp(y,v/b),D=b-v;for(let z=0;z<=D;z++)z===0&&v===b?m[v][z]=L:m[v][z]=L.clone().lerp(R,z/D)}for(let v=0;v<b;v++)for(let L=0;L<2*(b-v)-1;L++){let R=Math.floor(L/2);L%2===0?(d(m[v][R+1]),d(m[v+1][R]),d(m[v][R])):(d(m[v][R+1]),d(m[v+1][R+1]),d(m[v+1][R]))}}function c(M){let S=new W;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(M),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let M=new W;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let y=p(M)/2/Math.PI+.5,w=x(M)/Math.PI+.5;o.push(y,1-w)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){let S=o[M+0],y=o[M+2],w=o[M+4],b=Math.max(S,y,w),m=Math.min(S,y,w);b>.9&&m<.1&&(S<.2&&(o[M+0]+=1),y<.2&&(o[M+2]+=1),w<.2&&(o[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function u(M,S){let y=M*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function g(){let M=new W,S=new W,y=new W,w=new W,b=new bt,m=new bt,v=new bt;for(let L=0,R=0;L<r.length;L+=9,R+=6){M.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),b.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),v.set(o[R+4],o[R+5]),w.copy(M).add(S).add(y).divideScalar(3);let D=p(w);_(b,R+0,M,D),_(m,R+2,S,D),_(v,R+4,y,D)}}function _(M,S,y,w){w<0&&M.x===1&&(o[S]=M.x-1),y.x===0&&y.z===0&&(o[S]=w/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},$n=class n extends Nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],d=i[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new W,s=[],r=[],o=[],a=new W,l=new He;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new W)}r[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},xa=class extends ki{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hu=class extends xa{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qp(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Dg=new W,Ng=new W,cp=new qp,hp=new qp,up=new qp,_a=class extends ki{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new W){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Ng.subVectors(s[0],s[1]).add(s[0]),c=Ng);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Dg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Dg),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),cp.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,_,p),hp.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,_,p),up.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(cp.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),hp.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),up.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return i.set(cp.calc(l),hp.calc(l),up.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ug(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function uM(n,t){let e=1-n;return e*e*t}function fM(n,t){return 2*(1-n)*n*t}function dM(n,t){return n*n*t}function vl(n,t,e,i){return uM(n,t)+fM(n,e)+dM(n,i)}function pM(n,t){let e=1-n;return e*e*e*t}function mM(n,t){let e=1-n;return 3*e*e*n*t}function gM(n,t){return 3*(1-n)*n*n*t}function xM(n,t){return n*n*n*t}function Ml(n,t,e,i,s){return pM(n,t)+mM(n,e)+gM(n,i)+xM(n,s)}var Ul=class extends ki{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ml(t,s.x,r.x,o.x,a.x),Ml(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uu=class extends ki{constructor(t=new W,e=new W,i=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ml(t,s.x,r.x,o.x,a.x),Ml(t,s.y,r.y,o.y,a.y),Ml(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fl=class extends ki{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fu=class extends ki{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ol=class extends ki{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vl(t,s.x,r.x,o.x),vl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},du=class extends ki{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(vl(t,s.x,r.x,o.x),vl(t,s.y,r.y,o.y),vl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Bl=class extends ki{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Ug(a,l.x,c.x,h.x,f.x),Ug(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},_p=Object.freeze({__proto__:null,ArcCurve:hu,CatmullRomCurve3:_a,CubicBezierCurve:Ul,CubicBezierCurve3:uu,EllipseCurve:xa,LineCurve:Fl,LineCurve3:fu,QuadraticBezierCurve:Ol,QuadraticBezierCurve3:du,SplineCurve:Bl}),pu=class extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _p[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new _p[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},kl=class extends pu{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Fl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Ol(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Ul(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Bl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new xa(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ii=class extends kl{constructor(t){super(t),this.uuid=Qs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new kl().fromJSON(s))}return this}};function _M(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Ix(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=SM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let d=e;d<s;d+=e){let u=n[d],g=n[d+1];u<a&&(a=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return zl(r,o,e,a,l,c,0),o}function Ix(n,t,e,i,s){let r;if(s===NM(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Fg(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Fg(o/i|0,n[o],n[o+1],r);return r&&ya(r,r.next)&&(Gl(r),r=r.next),r}function oo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ya(e,e.next)||mn(e.prev,e,e.next)===0)){if(Gl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&RM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?vM(n,i,s,r):yM(n)){t.push(l.i,n.i,c.i),Gl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=MM(oo(n),t),zl(n,t,e,i,s,r,2)):o===2&&bM(n,t,e,i,s,r):zl(oo(n),t,e,i,s,r,1);break}}}function yM(n){let t=n.prev,e=n,i=n.next;if(mn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&xl(s,a,r,l,o,c,g.x,g.y)&&mn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(mn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),g=Math.min(h,f,d),_=Math.max(a,l,c),p=Math.max(h,f,d),x=yp(u,g,t,e,i),M=yp(_,p,t,e,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=x&&y&&y.z<=M;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&xl(a,h,l,f,c,d,S.x,S.y)&&mn(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&xl(a,h,l,f,c,d,y.x,y.y)&&mn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==o&&xl(a,h,l,f,c,d,S.x,S.y)&&mn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=M;){if(y.x>=u&&y.x<=_&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&xl(a,h,l,f,c,d,y.x,y.y)&&mn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function MM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ya(i,s)&&Lx(i,e,e.next,s)&&Hl(i,s)&&Hl(s,i)&&(t.push(i.i,e.i,s.i),Gl(e),Gl(e.next),e=n=s),e=e.next}while(e!==n);return oo(e)}function bM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&PM(o,a)){let l=Dx(o,a);o=oo(o,o.next),l=oo(l,l.next),zl(o,t,e,i,s,r,0),zl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function SM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Ix(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(IM(c))}s.sort(EM);for(let r=0;r<s.length;r++)e=wM(s[r],e);return e}function EM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function wM(n,t){let e=TM(n,t);if(!e)return t;let i=Dx(e,n);return oo(i,i.next),oo(e,e.next)}function TM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ya(n,e))return e;do{if(ya(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Px(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Hl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&AM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function AM(n,t){return mn(n.prev,n,t.prev)<0&&mn(t.next,n,n.next)<0}function RM(n,t,e,i){let s=n;do s.z===0&&(s.z=yp(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,CM(s)}function CM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function yp(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function IM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Px(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function xl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Px(n,t,e,i,s,r,o,a)}function PM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!LM(n,t)&&(Hl(n,t)&&Hl(t,n)&&DM(n,t)&&(mn(n.prev,n,t.prev)||mn(n,t.prev,t))||ya(n,t)&&mn(n.prev,n,n.next)>0&&mn(t.prev,t,t.next)>0)}function mn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ya(n,t){return n.x===t.x&&n.y===t.y}function Lx(n,t,e,i){let s=Hh(mn(n,t,e)),r=Hh(mn(n,t,i)),o=Hh(mn(e,i,n)),a=Hh(mn(e,i,t));return!!(s!==r&&o!==a||s===0&&zh(n,e,t)||r===0&&zh(n,i,t)||o===0&&zh(e,n,i)||a===0&&zh(e,t,i))}function zh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Hh(n){return n>0?1:n<0?-1:0}function LM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Lx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Hl(n,t){return mn(n.prev,n,n.next)<0?mn(n,t,n.next)>=0&&mn(n,n.prev,t)>=0:mn(n,t,n.prev)<0||mn(n,n.next,t)<0}function DM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Dx(n,t){let e=vp(n.i,n.x,n.y),i=vp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Fg(n,t,e,i){let s=vp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Gl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function NM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Mp=class{static triangulate(t,e,i=2){return _M(t,e,i)}},As=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Og(t),Bg(i,t);let o=t.length;e.forEach(Og);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Bg(i,e[l]);let a=Mp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Og(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Bg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Zs=class n extends Me{constructor(t=new Ii([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Jt(s,3)),this.setAttribute("uv",new Jt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:UM,S,y=!1,w,b,m,v;if(x){S=x.getSpacedPoints(h),y=!0,d=!1;let gt=x.isCatmullRomCurve3?x.closed:!1;w=x.computeFrenetFrames(h,gt),b=new W,m=new W,v=new W}d||(p=0,u=0,g=0,_=0);let L=a.extractPoints(c),R=L.shape,D=L.holes;!As.isClockWise(R)&&(R=R.reverse());for(let gt=0,Pt=D.length;gt<Pt;gt++){let Lt=D[gt];As.isClockWise(Lt)&&(D[gt]=Lt.reverse())}function k(gt){let Lt=10000000000000001e-36,Vt=gt[0];for(let Ot=1;Ot<=gt.length;Ot++){let ce=Ot%gt.length,$t=gt[ce],Qt=$t.x-Vt.x,ye=$t.y-Vt.y,Re=Qt*Qt+ye*ye,P=Math.max(Math.abs($t.x),Math.abs($t.y),Math.abs(Vt.x),Math.abs(Vt.y)),vt=Lt*P*P;if(Re<=vt){gt.splice(ce,1),Ot--;continue}Vt=$t}}k(R),D.forEach(k);let V=D.length,J=R;for(let gt=0;gt<V;gt++){let Pt=D[gt];R=R.concat(Pt)}function nt(gt,Pt,Lt){return Pt||de("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(Pt,Lt)}let A=R.length;function C(gt,Pt,Lt){let Vt,Ot,ce,$t=gt.x-Pt.x,Qt=gt.y-Pt.y,ye=Lt.x-gt.x,Re=Lt.y-gt.y,P=$t*$t+Qt*Qt,vt=$t*Re-Qt*ye;if(Math.abs(vt)>Number.EPSILON){let ot=Math.sqrt(P),At=Math.sqrt(ye*ye+Re*Re),at=Pt.x-Qt/ot,Bt=Pt.y+$t/ot,xt=Lt.x-Re/At,Ft=Lt.y+ye/At,N=((xt-at)*Re-(Ft-Bt)*ye)/($t*Re-Qt*ye);Vt=at+$t*N-gt.x,Ot=Bt+Qt*N-gt.y;let T=Vt*Vt+Ot*Ot;if(T<=2)return new bt(Vt,Ot);ce=Math.sqrt(T/2)}else{let ot=!1;$t>Number.EPSILON?ye>Number.EPSILON&&(ot=!0):$t<-Number.EPSILON?ye<-Number.EPSILON&&(ot=!0):Math.sign(Qt)===Math.sign(Re)&&(ot=!0),ot?(Vt=-Qt,Ot=$t,ce=Math.sqrt(P)):(Vt=$t,Ot=Qt,ce=Math.sqrt(P/2))}return new bt(Vt/ce,Ot/ce)}let B=[];for(let gt=0,Pt=J.length,Lt=Pt-1,Vt=gt+1;gt<Pt;gt++,Lt++,Vt++)Lt===Pt&&(Lt=0),Vt===Pt&&(Vt=0),B[gt]=C(J[gt],J[Lt],J[Vt]);let H=[],F,q=B.concat();for(let gt=0,Pt=V;gt<Pt;gt++){let Lt=D[gt];F=[];for(let Vt=0,Ot=Lt.length,ce=Ot-1,$t=Vt+1;Vt<Ot;Vt++,ce++,$t++)ce===Ot&&(ce=0),$t===Ot&&($t=0),F[Vt]=C(Lt[Vt],Lt[ce],Lt[$t]);H.push(F),q=q.concat(F)}let Y;if(p===0)Y=As.triangulateShape(J,D);else{let gt=[],Pt=[];for(let Lt=0;Lt<p;Lt++){let Vt=Lt/p,Ot=u*Math.cos(Vt*Math.PI/2),ce=g*Math.sin(Vt*Math.PI/2)+_;for(let $t=0,Qt=J.length;$t<Qt;$t++){let ye=nt(J[$t],B[$t],ce);St(ye.x,ye.y,-Ot),Vt===0&&gt.push(ye)}for(let $t=0,Qt=V;$t<Qt;$t++){let ye=D[$t];F=H[$t];let Re=[];for(let P=0,vt=ye.length;P<vt;P++){let ot=nt(ye[P],F[P],ce);St(ot.x,ot.y,-Ot),Vt===0&&Re.push(ot)}Vt===0&&Pt.push(Re)}}Y=As.triangulateShape(gt,Pt)}let Z=Y.length,it=g+_;for(let gt=0;gt<A;gt++){let Pt=d?nt(R[gt],q[gt],it):R[gt];y?(m.copy(w.normals[0]).multiplyScalar(Pt.x),b.copy(w.binormals[0]).multiplyScalar(Pt.y),v.copy(S[0]).add(m).add(b),St(v.x,v.y,v.z)):St(Pt.x,Pt.y,0)}for(let gt=1;gt<=h;gt++)for(let Pt=0;Pt<A;Pt++){let Lt=d?nt(R[Pt],q[Pt],it):R[Pt];y?(m.copy(w.normals[gt]).multiplyScalar(Lt.x),b.copy(w.binormals[gt]).multiplyScalar(Lt.y),v.copy(S[gt]).add(m).add(b),St(v.x,v.y,v.z)):St(Lt.x,Lt.y,f/h*gt)}for(let gt=p-1;gt>=0;gt--){let Pt=gt/p,Lt=u*Math.cos(Pt*Math.PI/2),Vt=g*Math.sin(Pt*Math.PI/2)+_;for(let Ot=0,ce=J.length;Ot<ce;Ot++){let $t=nt(J[Ot],B[Ot],Vt);St($t.x,$t.y,f+Lt)}for(let Ot=0,ce=D.length;Ot<ce;Ot++){let $t=D[Ot];F=H[Ot];for(let Qt=0,ye=$t.length;Qt<ye;Qt++){let Re=nt($t[Qt],F[Qt],Vt);y?St(Re.x,Re.y+S[h-1].y,S[h-1].x+Lt):St(Re.x,Re.y,f+Lt)}}}ct(),Et();function ct(){let gt=s.length/3;if(d){let Pt=0,Lt=A*Pt;for(let Vt=0;Vt<Z;Vt++){let Ot=Y[Vt];Gt(Ot[2]+Lt,Ot[1]+Lt,Ot[0]+Lt)}Pt=h+p*2,Lt=A*Pt;for(let Vt=0;Vt<Z;Vt++){let Ot=Y[Vt];Gt(Ot[0]+Lt,Ot[1]+Lt,Ot[2]+Lt)}}else{for(let Pt=0;Pt<Z;Pt++){let Lt=Y[Pt];Gt(Lt[2],Lt[1],Lt[0])}for(let Pt=0;Pt<Z;Pt++){let Lt=Y[Pt];Gt(Lt[0]+A*h,Lt[1]+A*h,Lt[2]+A*h)}}i.addGroup(gt,s.length/3-gt,0)}function Et(){let gt=s.length/3,Pt=0;ht(J,Pt),Pt+=J.length;for(let Lt=0,Vt=D.length;Lt<Vt;Lt++){let Ot=D[Lt];ht(Ot,Pt),Pt+=Ot.length}i.addGroup(gt,s.length/3-gt,1)}function ht(gt,Pt){let Lt=gt.length;for(;--Lt>=0;){let Vt=Lt,Ot=Lt-1;Ot<0&&(Ot=gt.length-1);for(let ce=0,$t=h+p*2;ce<$t;ce++){let Qt=A*ce,ye=A*(ce+1),Re=Pt+Vt+Qt,P=Pt+Ot+Qt,vt=Pt+Ot+ye,ot=Pt+Vt+ye;kt(Re,P,vt,ot)}}}function St(gt,Pt,Lt){l.push(gt),l.push(Pt),l.push(Lt)}function Gt(gt,Pt,Lt){jt(gt),jt(Pt),jt(Lt);let Vt=s.length/3,Ot=M.generateTopUV(i,s,Vt-3,Vt-2,Vt-1);ne(Ot[0]),ne(Ot[1]),ne(Ot[2])}function kt(gt,Pt,Lt,Vt){jt(gt),jt(Pt),jt(Vt),jt(Pt),jt(Lt),jt(Vt);let Ot=s.length/3,ce=M.generateSideWallUV(i,s,Ot-6,Ot-3,Ot-2,Ot-1);ne(ce[0]),ne(ce[1]),ne(ce[3]),ne(ce[1]),ne(ce[2]),ne(ce[3])}function jt(gt){s.push(l[gt*3+0]),s.push(l[gt*3+1]),s.push(l[gt*3+2])}function ne(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return FM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _p[s.type]().fromJSON(s)),new n(i,t.options)}},UM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-f),new bt(d,1-g),new bt(_,1-x)]:[new bt(a,1-l),new bt(h,1-f),new bt(u,1-g),new bt(p,1-x)]}};function FM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ji=class n extends Nl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Vl=class n extends Me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new W,d=new bt,u=new W,g=new W,_=new W,p=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-p,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,u.x=x*1,u.y=-p,u.z=x*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let M=0;M<=e;M++){let S=i+M*h*s,y=Math.sin(S),w=Math.cos(S);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*y,f.y=t[b].y,f.z=t[b].x*w,o.push(f.x,f.y,f.z),d.x=M/e,d.y=b/(t.length-1),a.push(d.x,d.y);let m=l[3*b+0]*y,v=l[3*b+1],L=l[3*b+0]*w;c.push(m,v,L)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){let y=S+M*t.length,w=y,b=y+t.length,m=y+t.length+1,v=y+1;r.push(w,b,v),r.push(m,v,b)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("uv",new Jt(a,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var qn=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],g=[],_=[],p=[];for(let x=0;x<h;x++){let M=x*d-o;for(let S=0;S<c;S++){let y=S*f-r;g.push(y,-M,0),_.push(0,0,1),p.push(S/a),p.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let S=M+c*x,y=M+c*(x+1),w=M+1+c*(x+1),b=M+1+c*x;u.push(S,y,b),u.push(y,w,b)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Wl=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new W,g=new bt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let x=r+p/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let _=0;_<s;_++){let p=_*(i+1);for(let x=0;x<i;x++){let M=x+p,S=M,y=M+i+1,w=M+i+2,b=M+1;a.push(S,y,b),a.push(y,w,b)}}this.setIndex(a),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},ao=class n extends Me{constructor(t=new Ii([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Jt(s,3)),this.setAttribute("normal",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,g=d.holes;As.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,x=g.length;p<x;p++){let M=g[p];As.isClockWise(M)===!0&&(g[p]=M.reverse())}let _=As.triangulateShape(u,g);for(let p=0,x=g.length;p<x;p++){let M=g[p];u=u.concat(M)}for(let p=0,x=u.length;p<x;p++){let M=u[p];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let p=0,x=_.length;p<x;p++){let M=_[p],S=M[0]+f,y=M[1]+f,w=M[2]+f;i.push(S,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return OM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function OM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Un=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new W,d=new W,u=[],g=[],_=[],p=[];for(let x=0;x<=i;x++){let M=[],S=x/i,y=o+S*a,w=t*Math.cos(y),b=Math.sqrt(t*t-w*w),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let v=0;v<=e;v++){let L=v/e,R=s+L*r;f.x=-b*Math.cos(R),f.y=w,f.z=b*Math.sin(R),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),p.push(L+m,1-S),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let S=h[x][M+1],y=h[x][M],w=h[x+1][M],b=h[x+1][M+1];(x!==0||o>0)&&u.push(S,y,b),(x!==i-1||l<Math.PI)&&u.push(y,w,b)}this.setIndex(u),this.setAttribute("position",new Jt(g,3)),this.setAttribute("normal",new Jt(_,3)),this.setAttribute("uv",new Jt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new W,u=new W,g=new W;for(let _=0;_<=i;_++){let p=o+_/i*a;for(let x=0;x<=s;x++){let M=x/s*r;u.x=(t+e*Math.cos(p))*Math.cos(M),u.y=(t+e*Math.cos(p))*Math.sin(M),u.z=e*Math.sin(p),c.push(u.x,u.y,u.z),d.x=t*Math.cos(M),d.y=t*Math.sin(M),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(x/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let x=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,y=(s+1)*_+p;l.push(x,M,y),l.push(M,S,y)}this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(h,3)),this.setAttribute("uv",new Jt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(kg(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(kg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function hi(n){let t={};for(let e=0;e<n.length;e++){let i=xo(n[e]);for(let s in i)t[s]=i[s]}return t}function kg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function BM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yp(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pe.workingColorSpace}var tr={clone:xo,merge:hi},kM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yn=class extends Bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kM,this.fragmentShader=zM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xo(t.uniforms),this.uniformsGroups=BM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new W().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new He().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},va=class extends Yn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pi=class extends Bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xl=class extends Pi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Zi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},lo=class extends Bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ci=class extends Bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ea,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=tc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mu=class extends Bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=gx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gu=class extends Bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ia(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xu=class extends Pr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pp,endingEnd:pp}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mp:r=t,a=2*e-i;break;case gp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mp:o=t,l=2*i-e;break;case gp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,x=-d*p+2*d*_-d*g,M=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,S=(-1-u)*p+(1.5+u)*_+.5*g,y=u*p-u*_;for(let w=0;w!==a;++w)r[w]=x*o[h+w]+M*o[c+w]+S*o[l+w]+y*o[f+w];return r}},_u=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},yu=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vu=class extends Pr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*_+o[l+p]*g;return r}let d=a*2,u=t-1;for(let g=0;g!==a;++g){let _=o[c+g],p=o[l+g],x=u*d+g*2,M=f[x],S=f[x+1],y=t*d+g*2,w=h[y],b=h[y+1],m=GM(i,e,M,w,s);r[g]=Nx(m,_,S,b,p)}return r}};function Nx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function HM(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function GM(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Nx(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=HM(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ia(e,this.TimeBufferType),this.values=ia(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ia(t.times,Array),values:ia(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Gh(t.settings)&&(i.settings={inTangents:ia(t.settings.inTangents,Array),outTangents:ia(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _u(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case bl:e=this.InterpolantFactoryMethodDiscrete;break;case nu:e=this.InterpolantFactoryMethodLinear;break;case $h:e=this.InterpolantFactoryMethodSmooth;break;case dp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return he("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bl;case this.InterpolantFactoryMethodLinear:return nu;case this.InterpolantFactoryMethodSmooth:return $h;case this.InterpolantFactoryMethodBezier:return dp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Gh(this.settings)&&(zg(this.settings.inTangents,t),zg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Gh(this.settings)&&(Hg(this.settings.inTangents,t),Hg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&C1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===$h,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,d=f-i,u=f+i;for(let g=0;g!==i;++g){let _=e[f+g];if(_!==e[d+g]||_!==e[u+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,d=o*i;for(let u=0;u!==i;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Hg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}zi.prototype.ValueTypeName="";zi.prototype.TimeBufferType=Float32Array;zi.prototype.ValueBufferType=Float32Array;zi.prototype.DefaultInterpolation=nu;var Lr=class extends zi{constructor(t,e,i){super(t,e,i)}};Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=bl;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mu=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};Mu.prototype.ValueTypeName="color";var bu=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};bu.prototype.ValueTypeName="number";var Su=class extends Pr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Ri.slerpFlat(r,0,o,c-a,o,c,l);return r}},$l=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Su(this.times,this.values,this.getValueSize(),t)}};$l.prototype.ValueTypeName="quaternion";$l.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends zi{constructor(t,e,i){super(t,e,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=bl;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Eu=class extends zi{constructor(t,e,i,s){super(t,e,i,s)}};Eu.prototype.ValueTypeName="vector";var wu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ux=new wu,Tu=class{constructor(t){this.manager=t!==void 0?t:Ux,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tu.DEFAULT_MATERIAL_NAME="__DEFAULT";var co=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},ql=class extends co{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fp=new He,Gg=new W,Vg=new W,Yl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Li,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Tr,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new nn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Gg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Gg),Vg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===la||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Vh=new W,Wh=new Ri,ws=new W,Zl=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vh,Wh,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vh,Wh,ws.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Vh,Wh,ws),ws.x===1&&ws.y===1&&ws.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vh,Wh,ws.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Sr=new W,Wg=new bt,Xg=new bt,ai=class extends Zl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Sr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z),Sr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Sr.x,Sr.y).multiplyScalar(-t/Sr.z)}getViewSize(t,e){return this.getViewBounds(t,Wg,Xg),e.subVectors(Xg,Wg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_l*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},bp=class extends Yl{constructor(){super(new ai(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=no*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Jl=class extends co{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new bp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var ho=class extends Zl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sp=class extends Yl{constructor(){super(new ho(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kl=class extends co{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Sp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},jl=class extends co{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var sa=-90,ra=1,Ma=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ai(sa,ra,t,e);s.layers=this.layers,this.add(s);let r=new ai(sa,ra,t,e);r.layers=this.layers,this.add(r);let o=new ai(sa,ra,t,e);o.layers=this.layers,this.add(o);let a=new ai(sa,ra,t,e);a.layers=this.layers,this.add(a);let l=new ai(sa,ra,t,e);l.layers=this.layers,this.add(l);let c=new ai(sa,ra,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===la)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Au=class extends ai{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Ql=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=VM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function VM(){this._document.hidden===!1&&this.reset()}var Zp="\\[\\]\\.:\\/",WM=new RegExp("["+Zp+"]","g"),Jp="[^"+Zp+"]",XM="[^"+Zp.replace("\\.","")+"]",$M=/((?:WC+[\/:])*)/.source.replace("WC",Jp),qM=/(WCOD+)?/.source.replace("WCOD",XM),YM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jp),ZM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jp),JM=new RegExp("^"+$M+qM+YM+ZM+"$"),KM=["material","materials","bones","map"],Xh=["__proto__","constructor","prototype"],Ep=class{constructor(t,e,i){let s=i||hn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},hn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(WM,"")}static parseTrackName(t){let e=JM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);KM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Xh.includes(i)||Xh.includes(e.objectIndex)||Xh.includes(s)||Xh.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};hn.Composite=Ep;hn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};hn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};hn.prototype.GetterByBindingType=[hn.prototype._getValue_direct,hn.prototype._getValue_array,hn.prototype._getValue_arrayElement,hn.prototype._getValue_toArray];hn.prototype.SetterByBindingTypeAndVersioning=[[hn.prototype._setValue_direct,hn.prototype._setValue_direct_setNeedsUpdate,hn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_array,hn.prototype._setValue_array_setNeedsUpdate,hn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_arrayElement,hn.prototype._setValue_arrayElement_setNeedsUpdate,hn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[hn.prototype._setValue_fromArray,hn.prototype._setValue_fromArray_setNeedsUpdate,hn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nR=new Float32Array(1);var wp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Kp(n,t,e,i){let s=jM(i);switch(e){case Op:return n*t;case Lu:return n*t/s.components*s.byteLength;case Du:return n*t/s.components*s.byteLength;case Or:return n*t*2/s.components*s.byteLength;case Nu:return n*t*2/s.components*s.byteLength;case Bp:return n*t*3/s.components*s.byteLength;case hs:return n*t*4/s.components*s.byteLength;case Uu:return n*t*4/s.components*s.byteLength;case cc:case hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case uc:case fc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ou:case ku:return Math.max(n,16)*Math.max(t,8)/4;case Fu:case Bu:return Math.max(n,8)*Math.max(t,8)/2;case zu:case Hu:case Vu:case Wu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Gu:case dc:case Xu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $u:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ju:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ku:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ju:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case tf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ef:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case nf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case sf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case rf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case of:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case af:case lf:case cf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case hf:case uf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pc:case ff:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jM(n){switch(n){case Li:case Dp:return{byteLength:1,components:1};case Sa:case Np:case kn:return{byteLength:2,components:1};case Iu:case Pu:return{byteLength:2,components:4};case cs:case Cu:case vi:return{byteLength:4,components:1};case Up:case Fp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function i_(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ib(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,d=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let f=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,f);else{d.sort(s);let u=0;for(let g=1;g<d.length;g++){let _=d[u],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++u,d[u]=p)}d.length=u+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];n.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var sb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rb=`#ifdef USE_ALPHAHASH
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
#endif`,ob=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ab=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hb=`#ifdef USE_AOMAP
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
#endif`,ub=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fb=`#ifdef USE_BATCHING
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
#endif`,db=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,pb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xb=`#ifdef USE_IRIDESCENCE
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
#endif`,_b=`#ifdef USE_BUMPMAP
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
#endif`,yb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Mb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Eb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ab=`#define PI 3.141592653589793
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
} // validated`,Rb=`vec3 transformedNormal = objectNormal;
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
#endif`,Cb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ib=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Db="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ub=`#ifdef USE_ENVMAP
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
#endif`,Fb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ob=`#ifdef USE_ENVMAP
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
#endif`,Bb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kb=`#ifdef USE_ENVMAP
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
#endif`,zb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wb=`#ifdef USE_GRADIENTMAP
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
}`,Xb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$b=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Yb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zb=`#ifdef USE_ANISOTROPY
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
#endif`,Jb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tS=`PhysicalMaterial material;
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
#endif`,eS=`uniform sampler2D dfgLUT;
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
}`,nS=`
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
#endif`,iS=`#if defined( RE_IndirectDiffuse )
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
#endif`,sS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,oS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,aS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,hS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dS=`#if defined( USE_POINTS_UV )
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
#endif`,pS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xS=`#if defined( USE_MORPHCOLORS )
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
#endif`,_S=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,yS=`#ifdef USE_MORPHTARGETS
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
#endif`,vS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,MS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,SS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ES=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,TS=`#ifdef USE_NORMALMAP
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
#endif`,AS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,RS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,CS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,IS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,PS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,LS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,DS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,NS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,US=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,FS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,OS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,BS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,kS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,HS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,GS=`float getShadowMask() {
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
}`,VS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,WS=`#ifdef USE_SKINNING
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
#endif`,XS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$S=`#ifdef USE_SKINNING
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
#endif`,qS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,YS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ZS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,JS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,KS=`#ifdef USE_TRANSMISSION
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
#endif`,jS=`#ifdef USE_TRANSMISSION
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
#endif`,QS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,eE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sE=`uniform sampler2D t2D;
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
}`,rE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oE=`uniform float backgroundBlurriness;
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
}`,aE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cE=`#include <common>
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
}`,hE=`#if DEPTH_PACKING == 3200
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
}`,uE=`#define DISTANCE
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
}`,fE=`#define DISTANCE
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
}`,dE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,pE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mE=`uniform float scale;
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
}`,gE=`uniform vec3 diffuse;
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
}`,xE=`#include <common>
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
}`,_E=`uniform vec3 diffuse;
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
}`,yE=`#define LAMBERT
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
}`,vE=`#define LAMBERT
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
}`,ME=`#define MATCAP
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
}`,bE=`#define MATCAP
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
}`,SE=`#define NORMAL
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
}`,EE=`#define NORMAL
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
}`,wE=`#define PHONG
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
}`,TE=`#define PHONG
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
}`,AE=`#define STANDARD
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
}`,RE=`#define STANDARD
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
}`,CE=`#define TOON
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
}`,IE=`#define TOON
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
}`,PE=`uniform float size;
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
}`,LE=`uniform vec3 diffuse;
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
}`,DE=`#include <common>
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
}`,NE=`uniform vec3 color;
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
}`,UE=`uniform float rotation;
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
}`,FE=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:sb,alphahash_pars_fragment:rb,alphamap_fragment:ob,alphamap_pars_fragment:ab,alphatest_fragment:lb,alphatest_pars_fragment:cb,aomap_fragment:hb,aomap_pars_fragment:ub,batching_pars_vertex:fb,batching_vertex:db,begin_vertex:pb,beginnormal_vertex:mb,bsdfs:gb,iridescence_fragment:xb,bumpmap_pars_fragment:_b,clipping_planes_fragment:yb,clipping_planes_pars_fragment:vb,clipping_planes_pars_vertex:Mb,clipping_planes_vertex:bb,color_fragment:Sb,color_pars_fragment:Eb,color_pars_vertex:wb,color_vertex:Tb,common:Ab,defaultnormal_vertex:Rb,displacementmap_pars_vertex:Cb,displacementmap_vertex:Ib,emissivemap_fragment:Pb,emissivemap_pars_fragment:Lb,colorspace_fragment:Db,colorspace_pars_fragment:Nb,envmap_fragment:Ub,envmap_common_pars_fragment:Fb,envmap_pars_fragment:Ob,envmap_pars_vertex:Bb,envmap_physical_pars_fragment:Zb,envmap_vertex:kb,fog_vertex:zb,fog_pars_vertex:Hb,fog_fragment:Gb,fog_pars_fragment:Vb,gradientmap_pars_fragment:Wb,lightmap_pars_fragment:Xb,lights_lambert_fragment:$b,lights_lambert_pars_fragment:qb,lights_pars_begin:Yb,lights_toon_fragment:Jb,lights_toon_pars_fragment:Kb,lights_phong_fragment:jb,lights_phong_pars_fragment:Qb,lights_physical_fragment:tS,lights_physical_pars_fragment:eS,lights_fragment_begin:nS,lights_fragment_maps:iS,lights_fragment_end:sS,lightprobes_pars_fragment:rS,logdepthbuf_fragment:oS,logdepthbuf_pars_fragment:aS,logdepthbuf_pars_vertex:lS,logdepthbuf_vertex:cS,map_fragment:hS,map_pars_fragment:uS,map_particle_fragment:fS,map_particle_pars_fragment:dS,metalnessmap_fragment:pS,metalnessmap_pars_fragment:mS,morphinstance_vertex:gS,morphcolor_vertex:xS,morphnormal_vertex:_S,morphtarget_pars_vertex:yS,morphtarget_vertex:vS,normal_fragment_begin:MS,normal_fragment_maps:bS,normal_pars_fragment:SS,normal_pars_vertex:ES,normal_vertex:wS,normalmap_pars_fragment:TS,clearcoat_normal_fragment_begin:AS,clearcoat_normal_fragment_maps:RS,clearcoat_pars_fragment:CS,iridescence_pars_fragment:IS,opaque_fragment:PS,packing:LS,premultiplied_alpha_fragment:DS,project_vertex:NS,dithering_fragment:US,dithering_pars_fragment:FS,roughnessmap_fragment:OS,roughnessmap_pars_fragment:BS,shadowmap_pars_fragment:kS,shadowmap_pars_vertex:zS,shadowmap_vertex:HS,shadowmask_pars_fragment:GS,skinbase_vertex:VS,skinning_pars_vertex:WS,skinning_vertex:XS,skinnormal_vertex:$S,specularmap_fragment:qS,specularmap_pars_fragment:YS,tonemapping_fragment:ZS,tonemapping_pars_fragment:JS,transmission_fragment:KS,transmission_pars_fragment:jS,uv_pars_fragment:QS,uv_pars_vertex:tE,uv_vertex:eE,worldpos_vertex:nE,background_vert:iE,background_frag:sE,backgroundCube_vert:rE,backgroundCube_frag:oE,cube_vert:aE,cube_frag:lE,depth_vert:cE,depth_frag:hE,distance_vert:uE,distance_frag:fE,equirect_vert:dE,equirect_frag:pE,linedashed_vert:mE,linedashed_frag:gE,meshbasic_vert:xE,meshbasic_frag:_E,meshlambert_vert:yE,meshlambert_frag:vE,meshmatcap_vert:ME,meshmatcap_frag:bE,meshnormal_vert:SE,meshnormal_frag:EE,meshphong_vert:wE,meshphong_frag:TE,meshphysical_vert:AE,meshphysical_frag:RE,meshtoon_vert:CE,meshtoon_frag:IE,points_vert:PE,points_frag:LE,shadow_vert:DE,shadow_frag:NE,sprite_vert:UE,sprite_frag:FE},_c=class extends Sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Pl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Yn({name:"CubemapFromEquirect",uniforms:xo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:Js});r.uniforms.tEquirect.value=e;let o=new ie(s,r),a=e.minFilter;return e.minFilter===mo&&(e.minFilter=xi),new Ma(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},gf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ma(1,10,null),this._boxMesh=new ie(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ks||t.mapping===Fr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ox(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function xf(n,t,e){return new _c(n,{minFilter:mo,generateMipmaps:t,type:kn,colorSpace:Sl,depthBuffer:e})}function Ra(n,t,e){return new Yn({name:n,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:On,blending:Js,depthTest:!1,depthWrite:!1})}function Fx(n){return Ra(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ox(n){return Ra(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var OE=256,Bx=256,BE=512,tm=class{constructor(t){this._cubeMapGenerator=new gf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(mc(6/r),16),OE),a=Math.min(2*o,Bx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=xf(o,!1,!1),i.texture.minFilter=xi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=kE());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ks||t.mapping===Fr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(mc(s),Bx),BE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=xf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function kE(){return Ra("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Us={basic:{uniforms:hi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:hi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:hi([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:hi([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:hi([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new wt(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:hi([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:hi([qt.points,qt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:hi([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:hi([qt.common,qt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:hi([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:hi([qt.sprite,qt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:hi([qt.common,qt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:hi([qt.lights,qt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Us.physical={uniforms:hi([Us.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var pf={r:0,b:0,g:0},zE=new He,s_=new _e;s_.set(-1,0,0,0,1,0,0,0,1);function HE(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,f=0,d=null,u=new WeakMap,g=null;function _(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let m=b.mapping;(m===Ks||m===Fr||m===ac||m===lc)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(w):b=t.get(b)}return b}function p(w){let b=w.background,m=u.get(w);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(w,m));let v=w.backgroundBlurriness;if(m.texture!==b||m.version!==b.pmremVersion||m.blurriness!==v){let L=b.image;if(!(L&&(b.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;g===null&&(g=new tm(n)),m.renderTarget=g.fromTexture(b,v,m.renderTarget),m.texture!==b&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),b.addEventListener("dispose",m.onTextureDispose),m.texture=b),m.version=b.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function x(w){let b=!1,m=_(w);m===null?S(o,a):m&&m.isColor&&(S(m,1),b=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(w,b){let m=_(b);m&&m.isCubeTexture?(c===void 0&&(c=new ie(new En(1,1,1),new Yn({name:"BackgroundCubeMaterial",uniforms:xo(Us.backgroundCube.uniforms),vertexShader:Us.backgroundCube.vertexShader,fragmentShader:Us.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zE.makeRotationFromEuler(b.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(s_),c.material.toneMapped=Pe.getTransfer(m.colorSpace)!==We,(h!==m||f!==m.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,d=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new ie(new qn(2,2),new Yn({name:"BackgroundMaterial",uniforms:xo(Us.background.uniforms),vertexShader:Us.background.vertexShader,fragmentShader:Us.background.fragmentShader,side:Nr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Pe.getTransfer(m.colorSpace)!==We,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(pf,Yp(n)),e.buffers.color.setClear(pf.r,pf.g,pf.b,b,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:x,addToRenderList:M,dispose:y}}function GE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,o=!1;function a(D,z,k,V,J){let nt=!1,A=f(D,V,k,z);r!==A&&(r=A,c(r.object)),nt=u(D,V,k,J),nt&&g(D,V,k,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,y(D,z,k,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,z,k,V){let J=V.wireframe===!0,nt=i[z.id];nt===void 0&&(nt={},i[z.id]=nt);let A=D.isInstancedMesh===!0?D.id:0,C=nt[A];C===void 0&&(C={},nt[A]=C);let B=C[k.id];B===void 0&&(B={},C[k.id]=B);let H=B[J];return H===void 0&&(H=d(l()),B[J]=H),H}function d(D){let z=[],k=[],V=[];for(let J=0;J<e;J++)z[J]=0,k[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:V,object:D,attributes:{},index:null}}function u(D,z,k,V){let J=r.attributes,nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let F=J[B],q=nt[B];if(q===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(q=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(q=D.instanceColor)),F===void 0||F.attribute!==q||q&&F.data!==q.data)return!0;A++}return r.attributesNum!==A||r.index!==V}function g(D,z,k,V){let J={},nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let F=nt[B];F===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(F=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(F=D.instanceColor));let q={};q.attribute=F,F&&F.data&&(q.data=F.data),J[B]=q,A++}r.attributes=J,r.attributesNum=A,r.index=V}function _(){let D=r.newAttributes;for(let z=0,k=D.length;z<k;z++)D[z]=0}function p(D){x(D,0)}function x(D,z){let k=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;k[D]=1,V[D]===0&&(n.enableVertexAttribArray(D),V[D]=1),J[D]!==z&&(n.vertexAttribDivisor(D,z),J[D]=z)}function M(){let D=r.newAttributes,z=r.enabledAttributes;for(let k=0,V=z.length;k<V;k++)z[k]!==D[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function S(D,z,k,V,J,nt,A){A===!0?n.vertexAttribIPointer(D,z,k,J,nt):n.vertexAttribPointer(D,z,k,V,J,nt)}function y(D,z,k,V){_();let J=V.attributes,nt=k.getAttributes(),A=z.defaultAttributeValues;for(let C in nt){let B=nt[C];if(B.location>=0){let H=J[C];if(H===void 0&&(C==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),C==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),H!==void 0){let F=H.normalized,q=H.itemSize,Y=t.get(H);if(Y===void 0)continue;let Z=Y.buffer,it=Y.type,ct=Y.bytesPerElement,Et=it===n.INT||it===n.UNSIGNED_INT||H.gpuType===Cu;if(H.isInterleavedBufferAttribute){let ht=H.data,St=ht.isInterleavedBuffer===!0?ht.stride:ht.itemSize,Gt=H.offset;if(ht.isInstancedInterleavedBuffer||ht.isInstancedBufferAttribute){for(let kt=0;kt<B.locationSize;kt++)x(B.location+kt,ht.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let kt=0;kt<B.locationSize;kt++)p(B.location+kt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let kt=0;kt<B.locationSize;kt++)S(B.location+kt,q/B.locationSize,it,F,St*ct,(Gt+q/B.locationSize*kt)*ct,Et)}else{if(H.isInstancedBufferAttribute){for(let ht=0;ht<B.locationSize;ht++)x(B.location+ht,H.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ht=0;ht<B.locationSize;ht++)p(B.location+ht);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let ht=0;ht<B.locationSize;ht++)S(B.location+ht,q/B.locationSize,it,F,q*ct,q/B.locationSize*ht*ct,Et)}}else if(A!==void 0){let F=A[C];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(B.location,F);break;case 3:n.vertexAttrib3fv(B.location,F);break;case 4:n.vertexAttrib4fv(B.location,F);break;default:n.vertexAttrib1fv(B.location,F)}}}}M()}function w(){L();for(let D in i){let z=i[D];for(let k in z){let V=z[k];for(let J in V){let nt=V[J];for(let A in nt)h(nt[A].object),delete nt[A];delete V[J]}}delete i[D]}}function b(D){if(i[D.id]===void 0)return;let z=i[D.id];for(let k in z){let V=z[k];for(let J in V){let nt=V[J];for(let A in nt)h(nt[A].object),delete nt[A];delete V[J]}}delete i[D.id]}function m(D){for(let z in i){let k=i[z];for(let V in k){let J=k[V];if(J[D.id]===void 0)continue;let nt=J[D.id];for(let A in nt)h(nt[A].object),delete nt[A];delete J[D.id]}}}function v(D){for(let z in i){let k=i[z],V=D.isInstancedMesh===!0?D.id:0,J=k[V];if(J!==void 0){for(let nt in J){let A=J[nt];for(let C in A)h(A[C].object),delete A[C];delete J[nt]}delete k[V],Object.keys(k).length===0&&delete i[z]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function VE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function WE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==hs&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===kn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Li&&m!==vi&&!v&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:x,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:y,maxSamples:w,samples:b}}function XE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new as,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||i!==0||s;return s=d,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,_=f.clipIntersection,p=f.clipShadows,x=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:i,S=M*4,y=x.clippingState||null;l.value=y,y=h(g,d,S,u);for(let w=0;w!==S;++w)y[w]=e[w];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,d,u,g){let _=f!==null?f.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let x=u+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<x)&&(p=new Float32Array(x));for(let S=0,y=u;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(M,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var kx=256,$E=3,qE=20,r_=256,o_=16,YE=3,ZE=new W,JE=new wt,Aa=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new gf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=ZE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(JE));let p=new Ma(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(kx,mc(t))}_fromTexture(t,e){t.mapping===Ks||t.mapping===Fr?this._setSize(t.image.length===0?kx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=xf(t,!1,!1),i=Math.log2(t)-$E;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=xf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=KE(),this._integrationMaterial=jE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/o_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-YE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(r_*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=QE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function KE(){return Ra("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${r_}u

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
	`)}function jE(){return Ra("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:o_}},`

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
	`)}function QE(){return Ra("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qE}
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
	`)}function tw(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===ac||u===lc)if(t.has(d)){let g=t.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new _c(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),a(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===ac||u===lc,_=u===Ks||u===Fr;if(g||_){let p=e.get(d),x=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return i===null&&(i=new Aa(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let M=d.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Aa(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,u){return u===ac?d.mapping=Ks:u===lc&&(d.mapping=Fr),d}function l(d){let u=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function ew(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zi("WebGLRenderer: "+i+" extension not supported."),s}}}function nw(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function f(g){let _=g.index,p=g.attributes.position,x=0;if(p===void 0)return;let M=_!==null?_.count:p.count-1,S=p.count>=65535?pa:da,y=new S(Math.ceil(M/3)*6,1),w=y.array;if(_!==null){let m=_.array;x=_.version;for(let v=0,L=0;v<M;v+=3){let R=m[v+0],D=m[v+1],z=m[v+2];w[L++]=R,w[L++]=D,w[L++]=D,w[L++]=z,w[L++]=z,w[L++]=R}}else{x=p.version;for(let m=0,v=0;m<M;m+=3){let L=m+0,R=m+1,D=m+2;w[v++]=L,w[v++]=R,w[v++]=R,w[v++]=D,w[v++]=D,w[v++]=L}}y.version=x;let b=r.get(g);b&&t.remove(b),r.set(g,y)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function iw(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*o),e.update(d,i,1)}function c(f,d,u){u!==0&&(n.drawElementsInstanced(i,d,r,f*o,u),e.update(d,i,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,u);let _=0;for(let p=0;p<u;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function sw(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function rw(n,t,e){let i=new WeakMap,s=new nn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==f){let L=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],S=0;u===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*w*4*f),m=new Al(b,y,w,f);m.type=vi,m.needsUpdate=!0;let v=S*4;for(let R=0;R<f;R++){let D=p[R],z=x[R],k=M[R],V=y*w*4*R;for(let J=0;J<D.count;J++){let nt=J*v;u===!0&&(s.fromBufferAttribute(D,J),b[V+nt+0]=s.x,b[V+nt+1]=s.y,b[V+nt+2]=s.z,b[V+nt+3]=0),g===!0&&(s.fromBufferAttribute(z,J),b[V+nt+4]=s.x,b[V+nt+5]=s.y,b[V+nt+6]=s.z,b[V+nt+7]=0),_===!0&&(s.fromBufferAttribute(k,J),b[V+nt+8]=s.x,b[V+nt+9]=s.y,b[V+nt+10]=s.z,b[V+nt+11]=k.itemSize===4?s.w:1)}}d={count:f,texture:m,size:new bt(y,w)},i.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let g=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ow(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var aw={[ec]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[po]:"ACES_FILMIC_TONE_MAPPING",[rc]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function lw(n,t,e,i,s,r){let o=new Sn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Jt([0,2,0,0,2,0],2));let f=new va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ie(h,f),u=new ho(-1,1,1,-1,0,1),g=null,_=null,p=!1,x,M=null,S=[],y=!1,w=performance.now();this.setSize=function(b,m){o.setSize(b,m),a!==null&&a.setSize(b,m),l!==null&&l.setSize(b,m);for(let v=0;v<S.length;v++){let L=S[v];L.setSize&&L.setSize(b,m)}},this.setEffects=function(b){S=b,y=S.length>0&&S[0].isRenderPass===!0;let m=o.width,v=o.height;S.length>0&&a===null&&(a=new Sn(m,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}),l=new Sn(m,v,{type:kn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ys(m,v),r===!0&&(c.format=Ds,c.type=go)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<S.length;R++){let D=S[R];D.setSize&&D.setSize(m,v),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(b,m){if(p||b.toneMapping===Ls&&S.length===0)return!1;if(M=m,m!==null){let v=m.width,L=m.height;(o.width!==v||o.height!==L)&&this.setSize(v,L)}return y===!1&&b.setRenderTarget(o),x=b.toneMapping,b.toneMapping=Ls,!0},this.hasRenderPass=function(){return y},this.end=function(b){b.toneMapping=x,p=!0;let m=performance.now(),v=(m-w)/1e3;w=m;let L=o,R=a;for(let D=0;D<S.length;D++){let z=S[D];z.enabled!==!1&&(z.render(b,R,L,v),z.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,f.defines={},Pe.getTransfer(g)===We&&(f.defines.SRGB_TRANSFER="");let D=aw[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,b.setRenderTarget(M),b.render(d,u),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var a_=new _i,l_=new Ys(1,1),c_=new Ll(1),h_=new Al,u_=new ru,f_=new Pl,zx=[],Hx=[],Gx=new Float32Array(16),Vx=new Float32Array(9),Wx=new Float32Array(4);function Ca(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zx[s];if(r===void 0&&(r=new Float32Array(s),zx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function zn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function yf(n,t){let e=Hx[t];e===void 0&&(e=new Int32Array(t),Hx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function cw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function hw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2fv(this.addr,t),Hn(e,t)}}function uw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(zn(e,t))return;n.uniform3fv(this.addr,t),Hn(e,t)}}function fw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4fv(this.addr,t),Hn(e,t)}}function dw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Wx.set(i),n.uniformMatrix2fv(this.addr,!1,Wx),Hn(e,i)}}function pw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Vx.set(i),n.uniformMatrix3fv(this.addr,!1,Vx),Hn(e,i)}}function mw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(zn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Hn(e,t)}else{if(zn(e,i))return;Gx.set(i),n.uniformMatrix4fv(this.addr,!1,Gx),Hn(e,i)}}function gw(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function xw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2iv(this.addr,t),Hn(e,t)}}function _w(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3iv(this.addr,t),Hn(e,t)}}function yw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4iv(this.addr,t),Hn(e,t)}}function vw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Mw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(zn(e,t))return;n.uniform2uiv(this.addr,t),Hn(e,t)}}function bw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(zn(e,t))return;n.uniform3uiv(this.addr,t),Hn(e,t)}}function Sw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(zn(e,t))return;n.uniform4uiv(this.addr,t),Hn(e,t)}}function vf(n){return n.version===0&&(n.compareFunction=Hp,n.needsUpdate=!0),n}function Ew(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=vf(l_):r=a_,e.setTexture2D(t||r,s)}function ww(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||u_,s)}function Tw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=vf(c_):r=f_,e.setTextureCube(t||r,s)}function Aw(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||h_,s)}function Rw(n){switch(n){case 5126:return cw;case 35664:return hw;case 35665:return uw;case 35666:return fw;case 35674:return dw;case 35675:return pw;case 35676:return mw;case 5124:case 35670:return gw;case 35667:case 35671:return xw;case 35668:case 35672:return _w;case 35669:case 35673:return yw;case 5125:return vw;case 36294:return Mw;case 36295:return bw;case 36296:return Sw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ew;case 35679:case 36299:case 36307:return ww;case 35680:case 36300:case 36308:case 36293:return Tw;case 36289:case 36303:case 36311:case 36292:return Aw}}function Cw(n,t){n.uniform1fv(this.addr,t)}function Iw(n,t){let e=Ca(t,this.size,2);n.uniform2fv(this.addr,e)}function Pw(n,t){let e=Ca(t,this.size,3);n.uniform3fv(this.addr,e)}function Lw(n,t){let e=Ca(t,this.size,4);n.uniform4fv(this.addr,e)}function Dw(n,t){let e=Ca(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Nw(n,t){let e=Ca(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Uw(n,t){let e=Ca(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Fw(n,t){n.uniform1iv(this.addr,t)}function Ow(n,t){n.uniform2iv(this.addr,t)}function Bw(n,t){n.uniform3iv(this.addr,t)}function kw(n,t){n.uniform4iv(this.addr,t)}function zw(n,t){n.uniform1uiv(this.addr,t)}function Hw(n,t){n.uniform2uiv(this.addr,t)}function Gw(n,t){n.uniform3uiv(this.addr,t)}function Vw(n,t){n.uniform4uiv(this.addr,t)}function Ww(n,t,e){let i=this.cache,s=t.length,r=yf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=vf(l_):o=a_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Xw(n,t,e){let i=this.cache,s=t.length,r=yf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||u_,r[o])}function $w(n,t,e){let i=this.cache,s=t.length,r=yf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=vf(c_):o=f_;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function qw(n,t,e){let i=this.cache,s=t.length,r=yf(e,s);zn(i,r)||(n.uniform1iv(this.addr,r),Hn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||h_,r[o])}function Yw(n){switch(n){case 5126:return Cw;case 35664:return Iw;case 35665:return Pw;case 35666:return Lw;case 35674:return Dw;case 35675:return Nw;case 35676:return Uw;case 5124:case 35670:return Fw;case 35667:case 35671:return Ow;case 35668:case 35672:return Bw;case 35669:case 35673:return kw;case 5125:return zw;case 36294:return Hw;case 36295:return Gw;case 36296:return Vw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ww;case 35679:case 36299:case 36307:return Xw;case 35680:case 36300:case 36308:case 36293:return $w;case 36289:case 36303:case 36311:case 36292:return qw}}var em=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Rw(e.type)}},nm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yw(e.type)}},im=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},jp=/(\w+)(\])?(\[|\.)?/g;function Xx(n,t){n.seq.push(t),n.map[t.id]=t}function Zw(n,t,e){let i=n.name,s=i.length;for(jp.lastIndex=0;;){let r=jp.exec(i),o=jp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xx(e,c===void 0?new em(a,n,t):new nm(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new im(a),Xx(e,f)),e=f}}}var Ta=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Zw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function $x(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Jw=37297,Kw=0;function jw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var qx=new _e;function Qw(n){Pe._getMatrix(qx,Pe.workingColorSpace,n);let t=`mat3( ${qx.elements.map(e=>e.toFixed(4))} )`;switch(Pe.getTransfer(n)){case El:return[t,"LinearTransferOETF"];case We:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Yx(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+jw(n.getShaderSource(t),a)}else return r}function tT(n,t){let e=Qw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eT={[ec]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[po]:"ACESFilmic",[rc]:"AgX",[oc]:"Neutral",[sc]:"Custom"};function nT(n,t){let e=eT[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var mf=new W;function iT(){Pe.getLuminanceCoefficients(mf);let n=mf.x.toFixed(4),t=mf.y.toFixed(4),e=mf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xc).join(`
`)}function rT(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function oT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function xc(n){return n!==""}function Zx(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Jx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var aT=/^[ \t]*#include +<([\w\d./]+)>/gm;function sm(n){return n.replace(aT,lT)}function lT(n,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return sm(e)}var cT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kx(n){return n.replace(cT,hT)}function hT(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function jx(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var uT={[uo]:"SHADOWMAP_TYPE_PCF",[ba]:"SHADOWMAP_TYPE_VSM"};function fT(n){return uT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dT={[Fr]:"ENVMAP_MODE_REFRACTION"};function pT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":dT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mT={[tc]:"ENVMAP_BLENDING_MULTIPLY",[dx]:"ENVMAP_BLENDING_MIX",[px]:"ENVMAP_BLENDING_ADD"};function gT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":mT[n.combine]||"ENVMAP_BLENDING_NONE"}function xT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=fT(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pT(e),f=gT(e),d=sT(e),u=rT(r),g=s.createProgram(),_,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xc).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xc).join(`
`),p.length>0&&(p+=`
`)):(_=[jx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xc).join(`
`),p=[jx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ls?"#define TONE_MAPPING":"",e.toneMapping!==Ls?we.tonemapping_pars_fragment:"",e.toneMapping!==Ls?nT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,tT("linearToOutputTexel",e.outputColorSpace),iT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xc).join(`
`)),o=sm(o),o=Zx(o,e),o=Jx(o,e),a=sm(a),a=Zx(a,e),a=Jx(a,e),o=Kx(o),a=Kx(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Vp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=x+_+o,S=x+p+a,y=$x(s,s.VERTEX_SHADER,M),w=$x(s,s.FRAGMENT_SHADER,S);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(y)||"",k=s.getShaderInfoLog(w)||"",V=D.trim(),J=z.trim(),nt=k.trim(),A=!0,C=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{let B=Yx(s,y,"vertex"),H=Yx(s,w,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+B+`
`+H)}else V!==""?he("WebGLProgram: Program Info Log:",V):(J===""||nt==="")&&(C=!1);C&&(R.diagnostics={runnable:A,programLog:V,vertexShader:{log:J,prefix:_},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(y),s.deleteShader(w),m=new Ta(s,g),v=oT(s,g)}let m;this.getUniforms=function(){return m===void 0&&b(this),m};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(g,Jw)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kw++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var _T=0,rm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new om(t),e.set(t,i)),i}},om=class{constructor(t){this.id=_T++,this.code=t,this.usedTimes=0}};function yT(n){return n===Or||n===dc||n===pc}function vT(n,t,e,i,s,r){let o=new Rl,a=new rm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,v,L,R,D,z){let k=R.fog,V=D.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,nt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,A=t.get(m.envMap||J,nt),C=d[m.type],B=i.precision;m.precision!==null&&(B=i.getMaxPrecision(m.precision),B!==m.precision&&he("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,F=H!==void 0?H.length:0,q=0;V.morphAttributes.position!==void 0&&(q=1),V.morphAttributes.normal!==void 0&&(q=2),V.morphAttributes.color!==void 0&&(q=3);let Y,Z,it,ct;if(C){let Tt=Us[C];Y=Tt.vertexShader,Z=Tt.fragmentShader}else{Y=m.vertexShader,Z=m.fragmentShader;let Tt=a.getVertexShaderStage(m),Wt=a.getFragmentShaderStage(m);a.update(m,Tt,Wt),it=Tt.id,ct=Wt.id}let Et=n.getRenderTarget(),ht=n.state.buffers.depth.getReversed(),St=D.isInstancedMesh===!0,Gt=D.isBatchedMesh===!0,kt=!!m.map,jt=!!m.matcap,ne=!!A,gt=ne&&A.isPMREMTexture===!0,Pt=!!m.aoMap,Lt=!!m.lightMap,Vt=!!m.bumpMap&&m.wireframe===!1,Ot=!!m.normalMap,ce=!!m.displacementMap,$t=!!m.emissiveMap,Qt=!!m.metalnessMap,ye=!!m.roughnessMap,Re=m.anisotropy>0,P=m.clearcoat>0,vt=m.diffuseRoughness>0,ot=m.dispersion>0,At=m.retroreflectivity>0,at=m.iridescence>0,Bt=m.sheen>0,xt=m.transmission>0,Ft=Re&&!!m.anisotropyMap,N=P&&!!m.clearcoatMap,T=P&&!!m.clearcoatNormalMap,tt=P&&!!m.clearcoatRoughnessMap,_t=vt&&!!m.diffuseRoughnessMap,ft=at&&!!m.iridescenceMap,It=at&&!!m.iridescenceThicknessMap,Dt=Bt&&!!m.sheenColorMap,dt=Bt&&!!m.sheenRoughnessMap,pt=!!m.specularMap,Nt=!!m.specularColorMap,Zt=!!m.specularIntensityMap,$=xt&&!!m.transmissionMap,mt=xt&&!!m.thicknessMap,Rt=!!m.gradientMap,O=!!m.alphaMap,G=m.alphaTest>0,X=!!m.alphaHash,et=!!m.extensions,j=Ls;m.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(j=n.toneMapping);let Mt=gt?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,yt={shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:Y,fragmentShader:Z,defines:m.defines,customVertexShaderID:it,customFragmentShaderID:ct,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:Gt,batchingColor:Gt&&D._colorsTexture!==null,instancing:St,instancingColor:St&&D.instanceColor!==null,instancingMorph:St&&D.morphTexture!==null,outputColorSpace:Et===null?n.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Pe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:kt,matcap:jt,envMap:ne,envMapMode:ne&&A.mapping,envMapPMREM:gt,envMapMaxLod:gt?Mt.length-1:null,envMapSize:gt?Mt[0].width:null,aoMap:Pt,lightMap:Lt,bumpMap:Vt,normalMap:Ot,displacementMap:ce,emissiveMap:$t,normalMapObjectSpace:Ot&&m.normalMapType===xx,normalMapTangentSpace:Ot&&m.normalMapType===Ea,packedNormalMap:Ot&&m.normalMapType===Ea&&yT(m.normalMap.format),metalnessMap:Qt,roughnessMap:ye,anisotropy:Re,anisotropyMap:Ft,clearcoat:P,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:vt,diffuseRoughnessMap:_t,dispersion:ot,retroreflection:At,iridescence:at,iridescenceMap:ft,iridescenceThicknessMap:It,sheen:Bt,sheenColorMap:Dt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Nt,specularIntensityMap:Zt,transmission:xt,transmissionMap:$,thicknessMap:mt,gradientMap:Rt,opaque:m.transparent===!1&&m.blending===Ur&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:G,alphaHash:X,combine:m.combine,mapUv:kt&&u(m.map.channel),aoMapUv:Pt&&u(m.aoMap.channel),lightMapUv:Lt&&u(m.lightMap.channel),bumpMapUv:Vt&&u(m.bumpMap.channel),normalMapUv:Ot&&u(m.normalMap.channel),displacementMapUv:ce&&u(m.displacementMap.channel),emissiveMapUv:$t&&u(m.emissiveMap.channel),metalnessMapUv:Qt&&u(m.metalnessMap.channel),roughnessMapUv:ye&&u(m.roughnessMap.channel),anisotropyMapUv:Ft&&u(m.anisotropyMap.channel),clearcoatMapUv:N&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:_t&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:It&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(m.sheenRoughnessMap.channel),specularMapUv:pt&&u(m.specularMap.channel),specularColorMapUv:Nt&&u(m.specularColorMap.channel),specularIntensityMapUv:Zt&&u(m.specularIntensityMap.channel),transmissionMapUv:$&&u(m.transmissionMap.channel),thicknessMapUv:mt&&u(m.thicknessMap.channel),alphaMapUv:O&&u(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ot||Re),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(kt||O),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&Ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:q,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:kt&&m.map.isVideoTexture===!0&&Pe.getTransfer(m.map.colorSpace)===We,decodeVideoTextureEmissive:$t&&m.emissiveMap.isVideoTexture===!0&&Pe.getTransfer(m.emissiveMap.colorSpace)===We,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Xe,flipSided:m.side===On,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:et&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&m.extensions.multiDraw===!0||Gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function _(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)v.push(L),v.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(p(v,m),x(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function x(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function M(m){let v=d[m.type],L;if(v){let R=Us[v];L=tr.clone(R.uniforms)}else L=m.uniforms;return L}function S(m,v){let L=h.get(v);return L!==void 0?++L.usedTimes:(L=new xT(n,v,m,s),c.push(L),h.set(v,L)),L}function y(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function w(m){a.remove(m)}function b(){a.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:b}}function MT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function bT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Qx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function t_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,g,_,p,x){let M=n[t];return M===void 0?(M={id:d.id,object:d,geometry:u,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:x},n[t]=M):(M.id=d.id,M.object=d,M.geometry=u,M.material=g,M.materialVariant=o(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=p,M.group=x),t++,M}function l(d,u,g,_,p,x,M){M.reversedDepth===!0&&(p=-p);let S=a(d,u,g,_,p,x);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(d,u,g,_,p,x){let M=a(d,u,g,_,p,x);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(d,u){e.length>1&&e.sort(d||bT),i.length>1&&i.sort(u||Qx),s.length>1&&s.sort(u||Qx)}function f(){for(let d=t,u=n.length;d<u;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ST(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new t_,n.set(i,[o])):s>=r.length?(o=new t_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function ET(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new wt};break;case"SpotLight":e={position:new W,direction:new W,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new W,halfWidth:new W,halfHeight:new W};break}return n[t.id]=e,e}}}function wT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var TT=0;function AT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function RT(n){let t=new ET,e=wT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new He,o=new He;function a(c){let h=0,f=0,d=0,u=0,g=0,_=0,p=0,x=0,M=0,S=0,y=0,w=0,b=0,m=0,v=0,L=0;c.sort(AT);for(let D=0,z=c.length;D<z;D++){let k=c[D],V=k.color,J=k.intensity,nt=k.distance,A=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Or?A=k.shadow.map.texture:A=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*J,f+=V.g*J,d+=V.b*J;else if(k.isSunLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[g]=H,i.sunShadowMap[g]=A;let F=B.getViewportCount();for(let q=0;q<F;q++)i.sunShadowMatrix[_+q]=B.getMatrix(q),i.sunShadowCascade[_+q]=B._cascadeData[q];_+=F,g++}i.sun[u]=C,u++}else if(k.isDirectionalLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.directionalShadow[p]=H,i.directionalShadowMap[p]=A,i.directionalShadowMatrix[p]=k.shadow.matrix,w++}i.directional[p]=C,p++}else if(k.isSpotLight){let C=t.get(k);C.position.setFromMatrixPosition(k.matrixWorld),C.color.copy(V).multiplyScalar(J),C.distance=nt,C.coneCos=Math.cos(k.angle),C.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),C.decay=k.decay,i.spot[M]=C;let B=k.shadow;if(k.map&&(i.spotLightMap[v]=k.map,v++,B.updateMatrices(k),k.castShadow&&L++),i.spotLightMatrix[M]=B.matrix,k.castShadow){let H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.spotShadow[M]=H,i.spotShadowMap[M]=A,m++}M++}else if(k.isRectAreaLight){let C=t.get(k);C.color.copy(V).multiplyScalar(J),C.halfWidth.set(k.width*.5,0,0),C.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=C,S++}else if(k.isPointLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),C.distance=k.distance,C.decay=k.decay,k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=A,i.pointShadowMatrix[x]=k.shadow.matrix,b++}i.point[x]=C,x++}else if(k.isHemisphereLight){let C=t.get(k);C.skyColor.copy(k.color).multiplyScalar(J),C.groundColor.copy(k.groundColor).multiplyScalar(J),i.hemi[y]=C,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;let R=i.hash;(R.sunLength!==u||R.directionalLength!==p||R.pointLength!==x||R.spotLength!==M||R.rectAreaLength!==S||R.hemiLength!==y||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==b||R.numSpotShadows!==m||R.numSpotMaps!==v)&&(i.sun.length=u,i.directional.length=p,i.spot.length=M,i.rectArea.length=S,i.point.length=x,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+v-L,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=L,R.sunLength=u,R.directionalLength=p,R.pointLength=x,R.spotLength=M,R.rectAreaLength=S,R.hemiLength=y,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=b,R.numSpotShadows=m,R.numSpotMaps=v,i.version=TT++)}function l(c,h){let f=0,d=0,u=0,g=0,_=0,p=0,x=h.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let y=c[M];if(y.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),f++}else if(y.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(y.isRectAreaLight){let w=i.rectArea[_];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let w=i.point[u];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(x),p++}}}return{setup:a,setupView:l,state:i}}function e_(n){let t=new RT(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function CT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new e_(n),t.set(s,[a])):r>=o.length?(a=new e_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var IT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PT=`uniform sampler2D shadow_pass;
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
}`,LT=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],DT=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],n_=new He,gc=new W,Qp=new W;function NT(n,t,e){let i=new Tr,s=new bt,r=new bt,o=new nn,a=new mu,l=new gu,c={},h=e.maxTextureSize,f={[Nr]:On,[On]:Nr,[Xe]:Xe},d=new Yn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:IT,fragmentShader:PT}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uo;let x=this.type;this.render=function(b,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Yg&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=uo);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Js),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=x!==this.type;k&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=b.length;V<J;V++){let nt=b[V],A=nt.shadow;if(A===void 0){he("WebGLShadowMap:",nt,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let C=A.getFrameExtents();s.multiply(C),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,A.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||k===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===ba){if(nt.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new Sn(s.x,s.y,{format:Or,type:kn,minFilter:xi,magFilter:xi,generateMipmaps:!1}),A.map.texture.name=nt.name+".shadowMap",A.map.depthTexture=new Ys(s.x,s.y,vi),A.map.depthTexture.name=nt.name+".shadowMapDepth",A.map.depthTexture.format=Rs,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=gn,A.map.depthTexture.magFilter=gn}else nt.isPointLight?(A.map=new _c(s.x),A.map.depthTexture=new Ll(s.x,cs)):(A.map=new Sn(s.x,s.y),A.map.depthTexture=new Ys(s.x,s.y,cs)),A.map.depthTexture.name=nt.name+".shadowMap",A.map.depthTexture.format=Rs,this.type===uo?(A.map.depthTexture.compareFunction=B?zp:kp,A.map.depthTexture.minFilter=xi,A.map.depthTexture.magFilter=xi):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=gn,A.map.depthTexture.magFilter=gn);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let H=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();nt.isPointLight!==!0&&A.updateMatrices(nt,v);let F=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:v.layers;for(let q=0;q<H;q++){let Y=A.getCamera(q);if(nt.isPointLight){let Z=A.camera,it=A.matrix,ct=nt.distance||Z.far;ct!==Z.far&&(Z.far=ct,Z.updateProjectionMatrix()),gc.setFromMatrixPosition(nt.matrixWorld),Z.position.copy(gc),Qp.copy(Z.position),Qp.add(LT[q]),Z.up.copy(DT[q]),Z.lookAt(Qp),Z.updateMatrixWorld(),it.makeTranslation(-gc.x,-gc.y,-gc.z),n_.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),A._frustum.setFromProjectionMatrix(n_,Z.coordinateSystem,Z.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,q),n.clear();else{q===0&&(n.setRenderTarget(A.map),n.clear());let Z=A.getViewport(q);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),z.viewport(o)}i=A.getFrustum(q),y(m,v,Y,nt,F,this.type)}A.isPointLightShadow!==!0&&this.type===ba&&M(A,v),A.needsUpdate=!1}x=this.type,p.needsUpdate=!1,n.setRenderTarget(L,R,D)};function M(b,m){let v=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,u.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),b.mapPass===null?b.mapPass=new Sn(s.x,s.y,{format:Or,type:kn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(m,null,v,d,_,null),u.uniforms.shadow_pass.value=b.mapPass.texture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(m,null,v,u,_,null)}function S(b,m,v,L){let R=null,D=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(D!==void 0)R=D;else if(R=v.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=R.uuid,k=m.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let J=V[k];J===void 0&&(J=R.clone(),V[k]=J,m.addEventListener("dispose",w)),R=J}if(R.visible=m.visible,R.wireframe=m.wireframe,L===ba?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,v.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=v}return R}function y(b,m,v,L,R,D){if(b.visible===!1)return;if(b.layers.test(R)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&D===ba)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let V=t.update(b),J=b.material;if(Array.isArray(J)){let nt=V.groups;for(let A=0,C=nt.length;A<C;A++){let B=nt[A],H=J[B.materialIndex];if(H&&H.visible){let F=S(b,H,L,D);b.onBeforeShadow(n,b,m,v,V,F,B),n.renderBufferDirect(v,null,V,F,b,B),b.onAfterShadow(n,b,m,v,V,F,B)}}}else if(J.visible){let nt=S(b,J,L,D);b.onBeforeShadow(n,b,m,v,V,nt,null),n.renderBufferDirect(v,null,V,nt,b,null),b.onAfterShadow(n,b,m,v,V,nt,null)}}let k=b.children;for(let V=0,J=k.length;V<J;V++)y(k[V],m,v,L,R,D)}function w(b){b.target.removeEventListener("dispose",w);for(let v in c){let L=c[v],R=b.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function UT(n,t){function e(){let $=!1,mt=new nn,Rt=null,O=new nn(0,0,0,0);return{setMask:function(G){Rt!==G&&!$&&(n.colorMask(G,G,G,G),Rt=G)},setLocked:function(G){$=G},setClear:function(G,X,et,j,Mt){Mt===!0&&(G*=j,X*=j,et*=j),mt.set(G,X,et,j),O.equals(mt)===!1&&(n.clearColor(G,X,et,j),O.copy(mt))},reset:function(){$=!1,Rt=null,O.set(-1,0,0,0)}}}function i(){let $=!1,mt=!1,Rt=null,O=null,G=null;return{setReversed:function(X){if(mt!==X){let et=t.get("EXT_clip_control");X?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),mt=X;let j=G;G=null,this.setClear(j)}},getReversed:function(){return mt},setTest:function(X){X?ht(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(X){Rt!==X&&!$&&(n.depthMask(X),Rt=X)},setFunc:function(X){if(mt&&(X=Ax[X]),O!==X){switch(X){case Yh:n.depthFunc(n.NEVER);break;case Zh:n.depthFunc(n.ALWAYS);break;case Jh:n.depthFunc(n.LESS);break;case aa:n.depthFunc(n.LEQUAL);break;case Kh:n.depthFunc(n.EQUAL);break;case jh:n.depthFunc(n.GEQUAL);break;case Qh:n.depthFunc(n.GREATER);break;case tu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=X}},setLocked:function(X){$=X},setClear:function(X){G!==X&&(G=X,mt&&(X=1-X),n.clearDepth(X))},reset:function(){$=!1,Rt=null,O=null,G=null,mt=!1}}}function s(){let $=!1,mt=null,Rt=null,O=null,G=null,X=null,et=null,j=null,Mt=null;return{setTest:function(yt){$||(yt?ht(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(yt){mt!==yt&&!$&&(n.stencilMask(yt),mt=yt)},setFunc:function(yt,Tt,Wt){(Rt!==yt||O!==Tt||G!==Wt)&&(n.stencilFunc(yt,Tt,Wt),Rt=yt,O=Tt,G=Wt)},setOp:function(yt,Tt,Wt){(X!==yt||et!==Tt||j!==Wt)&&(n.stencilOp(yt,Tt,Wt),X=yt,et=Tt,j=Wt)},setLocked:function(yt){$=yt},setClear:function(yt){Mt!==yt&&(n.clearStencil(yt),Mt=yt)},reset:function(){$=!1,mt=null,Rt=null,O=null,G=null,X=null,et=null,j=null,Mt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],_=null,p=!1,x=null,M=null,S=null,y=null,w=null,b=null,m=null,v=new wt(0,0,0),L=0,R=!1,D=null,z=null,k=null,V=null,J=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,C=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=C>=1):B.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=C>=2);let H=null,F={},q=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),Z=new nn().fromArray(q),it=new nn().fromArray(Y);function ct($,mt,Rt,O){let G=new Uint8Array(4),X=n.createTexture();n.bindTexture($,X),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<Rt;et++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(mt+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return X}let Et={};Et[n.TEXTURE_2D]=ct(n.TEXTURE_2D,n.TEXTURE_2D,1),Et[n.TEXTURE_CUBE_MAP]=ct(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[n.TEXTURE_2D_ARRAY]=ct(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Et[n.TEXTURE_3D]=ct(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(n.DEPTH_TEST),o.setFunc(aa),Ot(!1),ce(Tp),ht(n.CULL_FACE),Lt(Js);function ht($){h[$]!==!0&&(n.enable($),h[$]=!0)}function St($){h[$]!==!1&&(n.disable($),h[$]=!1)}function Gt($,mt){return $===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===mt&&d[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),d[n.DRAW_FRAMEBUFFER]=mt,d[n.READ_FRAMEBUFFER]=mt,!0):d[$]===mt?!1:(n.bindFramebuffer($,mt),d[$]=mt,!0)}function kt($){return $===n.FRAMEBUFFER&&($=n.DRAW_FRAMEBUFFER),d[$]||null}function jt($,mt){let Rt=g,O=!1;if($){Rt=u.get(mt),Rt===void 0&&(Rt=[],u.set(mt,Rt));let G=$.textures;if(Rt.length!==G.length||Rt[0]!==n.COLOR_ATTACHMENT0){for(let X=0,et=G.length;X<et;X++)Rt[X]=n.COLOR_ATTACHMENT0+X;Rt.length=G.length,O=!0}}else Rt[0]!==n.BACK&&(Rt[0]=n.BACK,O=!0);O&&n.drawBuffers(Rt)}function ne($){return _!==$?(n.useProgram($),_=$,!0):!1}let gt={[fo]:n.FUNC_ADD,[Jg]:n.FUNC_SUBTRACT,[Kg]:n.FUNC_REVERSE_SUBTRACT};gt[jg]=n.MIN,gt[Qg]=n.MAX;let Pt={[tx]:n.ZERO,[ex]:n.ONE,[nx]:n.SRC_COLOR,[Cp]:n.SRC_ALPHA,[lx]:n.SRC_ALPHA_SATURATE,[ox]:n.DST_COLOR,[sx]:n.DST_ALPHA,[ix]:n.ONE_MINUS_SRC_COLOR,[Ip]:n.ONE_MINUS_SRC_ALPHA,[ax]:n.ONE_MINUS_DST_COLOR,[rx]:n.ONE_MINUS_DST_ALPHA,[cx]:n.CONSTANT_COLOR,[hx]:n.ONE_MINUS_CONSTANT_COLOR,[ux]:n.CONSTANT_ALPHA,[fx]:n.ONE_MINUS_CONSTANT_ALPHA};function Lt($,mt,Rt,O,G,X,et,j,Mt,yt){if($===Js){p===!0&&(St(n.BLEND),p=!1);return}if(p===!1&&(ht(n.BLEND),p=!0),$!==Zg){if($!==x||yt!==R){if((M!==fo||w!==fo)&&(n.blendEquation(n.FUNC_ADD),M=fo,w=fo),yt)switch($){case Ur:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFunc(n.ONE,n.ONE);break;case Ap:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",$);break}else switch($){case Ur:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ap:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rp:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",$);break}S=null,y=null,b=null,m=null,v.set(0,0,0),L=0,x=$,R=yt}return}G=G||mt,X=X||Rt,et=et||O,(mt!==M||G!==w)&&(n.blendEquationSeparate(gt[mt],gt[G]),M=mt,w=G),(Rt!==S||O!==y||X!==b||et!==m)&&(n.blendFuncSeparate(Pt[Rt],Pt[O],Pt[X],Pt[et]),S=Rt,y=O,b=X,m=et),(j.equals(v)===!1||Mt!==L)&&(n.blendColor(j.r,j.g,j.b,Mt),v.copy(j),L=Mt),x=$,R=!1}function Vt($,mt){$.side===Xe?St(n.CULL_FACE):ht(n.CULL_FACE);let Rt=$.side===On;mt&&(Rt=!Rt),Ot(Rt),$.blending===Ur&&$.transparent===!1?Lt(Js):Lt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let O=$.stencilWrite;a.setTest(O),O&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Qt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ht(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot($){D!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),D=$)}function ce($){$!==$g?(ht(n.CULL_FACE),$!==z&&($===Tp?n.cullFace(n.BACK):$===qg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),z=$}function $t($){$!==k&&(A&&n.lineWidth($),k=$)}function Qt($,mt,Rt){$?(ht(n.POLYGON_OFFSET_FILL),(V!==mt||J!==Rt)&&(V=mt,J=Rt,o.getReversed()&&(mt=-mt,Rt=-Rt),n.polygonOffset(mt,Rt))):St(n.POLYGON_OFFSET_FILL)}function ye($){$?ht(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function Re($){$===void 0&&($=n.TEXTURE0+nt-1),H!==$&&(n.activeTexture($),H=$)}function P($,mt,Rt){Rt===void 0&&(H===null?Rt=n.TEXTURE0+nt-1:Rt=H);let O=F[Rt];O===void 0&&(O={type:void 0,texture:void 0},F[Rt]=O),(O.type!==$||O.texture!==mt)&&(H!==Rt&&(n.activeTexture(Rt),H=Rt),n.bindTexture($,mt||Et[$]),O.type=$,O.texture=mt)}function vt(){let $=F[H];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ot(){try{n.compressedTexImage2D(...arguments)}catch($){de("WebGLState:",$)}}function At(){try{n.compressedTexImage3D(...arguments)}catch($){de("WebGLState:",$)}}function at(){try{n.texSubImage2D(...arguments)}catch($){de("WebGLState:",$)}}function Bt(){try{n.texSubImage3D(...arguments)}catch($){de("WebGLState:",$)}}function xt(){try{n.compressedTexSubImage2D(...arguments)}catch($){de("WebGLState:",$)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch($){de("WebGLState:",$)}}function N(){try{n.texStorage2D(...arguments)}catch($){de("WebGLState:",$)}}function T(){try{n.texStorage3D(...arguments)}catch($){de("WebGLState:",$)}}function tt(){try{n.texImage2D(...arguments)}catch($){de("WebGLState:",$)}}function _t(){try{n.texImage3D(...arguments)}catch($){de("WebGLState:",$)}}function ft($){return f[$]!==void 0?f[$]:n.getParameter($)}function It($,mt){f[$]!==mt&&(n.pixelStorei($,mt),f[$]=mt)}function Dt($){Z.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Z.copy($))}function dt($){it.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),it.copy($))}function pt($,mt){let Rt=c.get(mt);Rt===void 0&&(Rt=new WeakMap,c.set(mt,Rt));let O=Rt.get($);O===void 0&&(O=n.getUniformBlockIndex(mt,$.name),n.uniformBlockBinding(mt,O,O),Rt.set($,O))}function Nt($,mt,Rt){let G=c.get(mt).get($);l[G]!==Rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,Rt),l[G]=Rt)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,F={},d={},l={},u=new WeakMap,g=[],_=null,p=!1,x=null,M=null,S=null,y=null,w=null,b=null,m=null,v=new wt(0,0,0),L=0,R=!1,D=null,z=null,k=null,V=null,J=null,Z.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:St,bindFramebuffer:Gt,getBoundFramebuffer:kt,drawBuffers:jt,useProgram:ne,setBlending:Lt,setMaterial:Vt,setFlipSided:Ot,setCullFace:ce,setLineWidth:$t,setPolygonOffset:Qt,setScissorTest:ye,activeTexture:Re,bindTexture:P,unbindTexture:vt,compressedTexImage2D:ot,compressedTexImage3D:At,texImage2D:tt,texImage3D:_t,pixelStorei:It,getParameter:ft,updateUBOMapping:pt,uniformBlockBinding:Nt,texStorage2D:N,texStorage3D:T,texSubImage2D:at,texSubImage3D:Bt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Ft,scissor:Dt,viewport:dt,reset:Zt}}function FT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,_=new FinalizationRegistry(N=>g.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return p?new OffscreenCanvas(N,T):wl("canvas")}function M(N,T,tt){let _t=1,ft=Ft(N);if((ft.width>tt||ft.height>tt)&&(_t=tt/Math.max(ft.width,ft.height)),_t<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let It=Math.floor(_t*ft.width),Dt=Math.floor(_t*ft.height);d===void 0&&(d=x(It,Dt));let dt=T?x(It,Dt):d;return dt.width=It,dt.height=Dt,dt.getContext("2d").drawImage(N,0,0,It,Dt),he("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+It+"x"+Dt+")."),dt}else return"data"in N&&he("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),N;return N}function S(N){return N.type===vi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function y(N){n.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,T,tt,_t,ft,It=!1){if(N!==null){if(n[N]!==void 0)return n[N];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Dt;_t&&(Dt=t.get("EXT_texture_norm16"),Dt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===n.RED&&(tt===n.FLOAT&&(dt=n.R32F),tt===n.HALF_FLOAT&&(dt=n.R16F),tt===n.UNSIGNED_BYTE&&(dt=n.R8),tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.R16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.R8UI),tt===n.UNSIGNED_SHORT&&(dt=n.R16UI),tt===n.UNSIGNED_INT&&(dt=n.R32UI),tt===n.BYTE&&(dt=n.R8I),tt===n.SHORT&&(dt=n.R16I),tt===n.INT&&(dt=n.R32I)),T===n.RG&&(tt===n.FLOAT&&(dt=n.RG32F),tt===n.HALF_FLOAT&&(dt=n.RG16F),tt===n.UNSIGNED_BYTE&&(dt=n.RG8),tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RG16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RG8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RG16UI),tt===n.UNSIGNED_INT&&(dt=n.RG32UI),tt===n.BYTE&&(dt=n.RG8I),tt===n.SHORT&&(dt=n.RG16I),tt===n.INT&&(dt=n.RG32I)),T===n.RGB_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),tt===n.UNSIGNED_INT&&(dt=n.RGB32UI),tt===n.BYTE&&(dt=n.RGB8I),tt===n.SHORT&&(dt=n.RGB16I),tt===n.INT&&(dt=n.RGB32I)),T===n.RGBA_INTEGER&&(tt===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),tt===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),tt===n.UNSIGNED_INT&&(dt=n.RGBA32UI),tt===n.BYTE&&(dt=n.RGBA8I),tt===n.SHORT&&(dt=n.RGBA16I),tt===n.INT&&(dt=n.RGBA32I)),T===n.RGB&&(tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGB16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.RGB16_SNORM_EXT),tt===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),tt===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),T===n.RGBA){let pt=It?El:Pe.getTransfer(ft);tt===n.FLOAT&&(dt=n.RGBA32F),tt===n.HALF_FLOAT&&(dt=n.RGBA16F),tt===n.UNSIGNED_BYTE&&(dt=pt===We?n.SRGB8_ALPHA8:n.RGBA8),tt===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGBA16_EXT),tt===n.SHORT&&Dt&&(dt=Dt.RGBA16_SNORM_EXT),tt===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),tt===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function m(N,T){let tt;return N?T===null||T===cs||T===go?tt=n.DEPTH24_STENCIL8:T===vi?tt=n.DEPTH32F_STENCIL8:T===Sa&&(tt=n.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===cs||T===go?tt=n.DEPTH_COMPONENT24:T===vi?tt=n.DEPTH_COMPONENT32F:T===Sa&&(tt=n.DEPTH_COMPONENT16),tt}function v(N,T){return S(N)===!0||N.isFramebufferTexture&&N.minFilter!==gn&&N.minFilter!==xi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){let T=new WeakRef(N);i.get(N).__ref=T,g.add(T),_.register(N,T,T)}function R(N){let T=i.get(N).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function D(N){k(N.target)}function z(N){V(N.target)}function k(N){N.removeEventListener("dispose",D),R(N),nt(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function V(N){N.removeEventListener("dispose",z),R(N),C(N)}function J(){for(let N of g){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):k(T))}g.clear(),f.clear()}function nt(N){let T=i.get(N);if(T.__webglInit===void 0)return;let tt=N.source,_t=u.get(tt);if(_t){let ft=_t[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(N),Object.keys(_t).length===0&&u.delete(tt)}i.remove(N)}function A(N){let T=i.get(N);n.deleteTexture(T.__webglTexture);let tt=N.source,_t=u.get(tt);delete _t[T.__cacheKey],o.memory.textures--}function C(N){let T=i.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let tt=N.depthTexture;if(tt&&tt.renderTarget===N&&k(tt),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let It=0;It<T.__webglFramebuffer[ft].length;It++)n.deleteFramebuffer(T.__webglFramebuffer[ft][It]);else n.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[ft]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let _t=N.textures;for(let ft=0,It=_t.length;ft<It;ft++){let Dt=i.get(_t[ft]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),o.memory.textures--),i.remove(_t[ft])}i.remove(N)}let B=0;function H(){B=0}function F(){return B}function q(N){B=N}function Y(){let N=B;return N>=s.maxTextures&&he("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,N}function Z(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function it(N,T){let tt=i.get(N);if(N.isVideoTexture&&Bt(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&tt.__version!==N.version){let _t=N.image;if(_t===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(_t.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(tt,N,T);return}}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture,n.TEXTURE0+T)}function ct(N,T){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){Lt(tt,N,T);return}else N.isExternalTexture&&(tt.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,tt.__webglTexture,n.TEXTURE0+T)}function Et(N,T){let tt=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){Lt(tt,N,T);return}e.bindTexture(n.TEXTURE_3D,tt.__webglTexture,n.TEXTURE0+T)}function ht(N,T){let tt=i.get(N);if(N.version>0&&tt.__version!==N.version){Vt(tt,N,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,tt.__webglTexture,n.TEXTURE0+T)}let St={[Er]:n.REPEAT,[Ts]:n.CLAMP_TO_EDGE,[eu]:n.MIRRORED_REPEAT},Gt={[gn]:n.NEAREST,[Ru]:n.NEAREST_MIPMAP_NEAREST,[Lp]:n.NEAREST_MIPMAP_LINEAR,[xi]:n.LINEAR,[mx]:n.LINEAR_MIPMAP_NEAREST,[mo]:n.LINEAR_MIPMAP_LINEAR},kt={[yx]:n.NEVER,[Hp]:n.ALWAYS,[vx]:n.LESS,[kp]:n.LEQUAL,[Mx]:n.EQUAL,[zp]:n.GEQUAL,[bx]:n.GREATER,[Sx]:n.NOTEQUAL};function jt(N,T){let tt=T.magFilter,_t=T.minFilter;if(T.type===vi&&T.format!==Rs&&T.format!==Ds&&t.has("OES_texture_float_linear")===!1&&((tt!==gn||_t!==gn&&_t!==Ru)&&Zi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),tt=gn,_t=_t!==gn&&_t!==xi&&T.mipmaps.length>0?Ru:gn),n.texParameteri(N,n.TEXTURE_WRAP_S,St[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,St[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,St[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Gt[tt]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Gt[_t]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,kt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===gn||T.minFilter!==Lp&&T.minFilter!==mo||T.type===vi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function ne(N,T){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",D),L(T));let _t=T.source,ft=u.get(_t);ft===void 0&&(ft={},u.set(_t,ft));let It=Z(T);if(It!==N.__cacheKey){ft[It]===void 0&&(ft[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,tt=!0),ft[It].usedTimes++;let Dt=ft[N.__cacheKey];Dt!==void 0&&(ft[N.__cacheKey].usedTimes--,Dt.usedTimes===0&&A(T)),N.__cacheKey=It,N.__webglTexture=ft[It].texture}return tt}function gt(N,T,tt){return Math.floor(Math.floor(N/tt)/T)}function Pt(N,T,tt,_t){let It=N.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,tt,_t,T.data);else{It.sort((Zt,$)=>Zt.start-$.start);let Dt=0;for(let Zt=1;Zt<It.length;Zt++){let $=It[Dt],mt=It[Zt],Rt=$.start+$.count,O=gt(mt.start,T.width,4),G=gt($.start,T.width,4);mt.start<=Rt+1&&O===G&&gt(mt.start+mt.count-1,T.width,4)===O?$.count=Math.max($.count,mt.start+mt.count-$.start):(++Dt,It[Dt]=mt)}It.length=Dt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Zt=0,$=It.length;Zt<$;Zt++){let mt=It[Zt],Rt=Math.floor(mt.start/4),O=Math.ceil(mt.count/4),G=Rt%T.width,X=Math.floor(Rt/T.width),et=O,j=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,G),e.pixelStorei(n.UNPACK_SKIP_ROWS,X),e.texSubImage2D(n.TEXTURE_2D,0,G,X,et,j,tt,_t,T.data)}N.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Lt(N,T,tt){let _t=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(_t=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(_t=n.TEXTURE_3D);let ft=ne(N,T),It=T.source;e.bindTexture(_t,N.__webglTexture,n.TEXTURE0+tt);let Dt=i.get(It);if(It.version!==Dt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let j=Pe.getPrimaries(Pe.workingColorSpace),Mt=T.colorSpace===js?null:Pe.getPrimaries(T.colorSpace),yt=T.colorSpace===js||j===Mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=M(T.image,!1,s.maxTextureSize);pt=xt(T,pt);let Nt=r.convert(T.format,T.colorSpace),Zt=r.convert(T.type),$=b(T.internalFormat,Nt,Zt,T.normalized,T.colorSpace,T.isVideoTexture);jt(_t,T);let mt,Rt=T.mipmaps,O=T.isVideoTexture!==!0,G=Dt.__version===void 0||ft===!0,X=It.dataReady,et=v(T,pt);if(T.isDepthTexture)$=m(T.format===Ds,T.type),G&&(O?e.texStorage2D(n.TEXTURE_2D,1,$,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,$,pt.width,pt.height,0,Nt,Zt,null));else if(T.isDataTexture)if(Rt.length>0){O&&G&&e.texStorage2D(n.TEXTURE_2D,et,$,Rt[0].width,Rt[0].height);for(let j=0,Mt=Rt.length;j<Mt;j++)mt=Rt[j],O?X&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,Zt,mt.data):e.texImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,Nt,Zt,mt.data);T.generateMipmaps=!1}else O?(G&&e.texStorage2D(n.TEXTURE_2D,et,$,pt.width,pt.height),X&&Pt(T,pt,Nt,Zt)):e.texImage2D(n.TEXTURE_2D,0,$,pt.width,pt.height,0,Nt,Zt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,$,Rt[0].width,Rt[0].height,pt.depth);for(let j=0,Mt=Rt.length;j<Mt;j++)if(mt=Rt[j],T.format!==hs)if(Nt!==null)if(O){if(X)if(T.layerUpdates.size>0){let yt=Kp(mt.width,mt.height,T.format,T.type);for(let Tt of T.layerUpdates){let Wt=mt.data.subarray(Tt*yt/mt.data.BYTES_PER_ELEMENT,(Tt+1)*yt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Tt,mt.width,mt.height,1,Nt,Wt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Nt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,$,mt.width,mt.height,pt.depth,0,mt.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?X&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Nt,Zt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,$,mt.width,mt.height,pt.depth,0,Nt,Zt,mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&G&&e.texStorage2D(n.TEXTURE_2D,et,$,Rt[0].width,Rt[0].height);for(let j=0,Mt=Rt.length;j<Mt;j++)mt=Rt[j],T.format!==hs?Nt!==null?O?X&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,mt.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?X&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,Zt,mt.data):e.texImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,Nt,Zt,mt.data)}else if(T.isDataArrayTexture)if(O){if(G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,$,pt.width,pt.height,pt.depth),X)if(T.layerUpdates.size>0){let j=Kp(pt.width,pt.height,T.format,T.type);for(let Mt of T.layerUpdates){let yt=pt.data.subarray(Mt*j/pt.data.BYTES_PER_ELEMENT,(Mt+1)*j/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Mt,pt.width,pt.height,1,Nt,Zt,yt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Zt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$,pt.width,pt.height,pt.depth,0,Nt,Zt,pt.data);else if(T.isData3DTexture)O?(G&&e.texStorage3D(n.TEXTURE_3D,et,$,pt.width,pt.height,pt.depth),X&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Zt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,$,pt.width,pt.height,pt.depth,0,Nt,Zt,pt.data);else if(T.isFramebufferTexture){if(G)if(O)e.texStorage2D(n.TEXTURE_2D,et,$,pt.width,pt.height);else{let j=pt.width,Mt=pt.height;for(let yt=0;yt<et;yt++)e.texImage2D(n.TEXTURE_2D,yt,$,j,Mt,0,Nt,Zt,null),j>>=1,Mt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==j){j.appendChild(pt),f.add(T),j.onpaint=Wt=>{let Ce=Wt.changedElements;for(let bn of f)Ce.includes(bn.image)&&(bn.needsUpdate=!0)},j.requestPaint();return}let Mt;try{Mt=j.getElementImageDefaultSize(pt)}catch(Wt){if(Wt.name!=="InvalidStateError")throw Wt;j.requestPaint();return}let yt=Math.ceil(Mt.width),Tt=Math.ceil(Mt.height);if(yt===0||Tt===0)return;(G||N.__width!==yt||N.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,yt,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),N.__width=yt,N.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,pt,{width:yt,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(O&&G){let j=Ft(Rt[0]);e.texStorage2D(n.TEXTURE_2D,et,$,j.width,j.height)}for(let j=0,Mt=Rt.length;j<Mt;j++)mt=Rt[j],O?X&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Nt,Zt,mt):e.texImage2D(n.TEXTURE_2D,j,$,Nt,Zt,mt);T.generateMipmaps=!1}else if(O){if(G){let j=Ft(pt);e.texStorage2D(n.TEXTURE_2D,et,$,j.width,j.height)}X&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Zt,pt)}else e.texImage2D(n.TEXTURE_2D,0,$,Nt,Zt,pt);S(T)&&T.mipmapsAutoUpdate===!0&&y(_t),Dt.__version=It.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Vt(N,T,tt){if(T.image.length!==6)return;let _t=ne(N,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+tt);let It=i.get(ft);if(ft.version!==It.__version||_t===!0){e.activeTexture(n.TEXTURE0+tt);let Dt=Pe.getPrimaries(Pe.workingColorSpace),dt=T.colorSpace===js?null:Pe.getPrimaries(T.colorSpace),pt=T.colorSpace===js||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Zt=T.image[0]&&T.image[0].isDataTexture,$=[];for(let Tt=0;Tt<6;Tt++)!Nt&&!Zt?$[Tt]=M(T.image[Tt],!0,s.maxCubemapSize):$[Tt]=Zt?T.image[Tt].image:T.image[Tt],$[Tt]=xt(T,$[Tt]);let mt=$[0],Rt=r.convert(T.format,T.colorSpace),O=r.convert(T.type),G=b(T.internalFormat,Rt,O,T.normalized,T.colorSpace),X=T.isVideoTexture!==!0,et=It.__version===void 0||_t===!0,j=ft.dataReady,Mt=v(T,mt);jt(n.TEXTURE_CUBE_MAP,T);let yt;if(T.isDepthTexture){if(G=m(T.format===Ds,T.type),et)if(X)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,mt.width,mt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,mt.width,mt.height,0,Rt,O,null)}else if(Nt){X&&et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,G,mt.width,mt.height);for(let Tt=0;Tt<6;Tt++){yt=$[Tt].mipmaps;for(let Wt=0;Wt<yt.length;Wt++){let Ce=yt[Wt];T.format!==hs?Rt!==null?X?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,0,0,Ce.width,Ce.height,Rt,Ce.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,G,Ce.width,Ce.height,0,Ce.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,0,0,Ce.width,Ce.height,Rt,O,Ce.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt,G,Ce.width,Ce.height,0,Rt,O,Ce.data)}}}else{if(yt=T.mipmaps,X&&et){yt.length>0&&Mt++;let Tt=Ft($[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Mt,G,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Zt){X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,$[Tt].width,$[Tt].height,Rt,O,$[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,$[Tt].width,$[Tt].height,0,Rt,O,$[Tt].data);for(let Wt=0;Wt<yt.length;Wt++){let bn=yt[Wt].image[Tt].image;X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,0,0,bn.width,bn.height,Rt,O,bn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,G,bn.width,bn.height,0,Rt,O,bn.data)}}else{X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Rt,O,$[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,Rt,O,$[Tt]);for(let Wt=0;Wt<yt.length;Wt++){let Ce=yt[Wt];X?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,0,0,Rt,O,Ce.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Wt+1,G,Rt,O,Ce.image[Tt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),It.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Ot(N,T,tt,_t,ft,It){let Dt=r.convert(tt.format,tt.colorSpace),dt=r.convert(tt.type),pt=b(tt.internalFormat,Dt,dt,tt.normalized,tt.colorSpace),Nt=i.get(T),Zt=i.get(tt);if(Zt.__renderTarget=T,!Nt.__hasExternalTextures){let $=Math.max(1,T.width>>It),mt=Math.max(1,T.height>>It);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,It,pt,$,mt,T.depth,0,Dt,dt,null):e.texImage2D(ft,It,pt,$,mt,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,ft,Zt.__webglTexture,0,At(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,_t,ft,Zt.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(N,T,tt){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){let _t=T.depthTexture,ft=_t&&_t.isDepthTexture?_t.type:null,It=m(T.stencilBuffer,ft),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;at(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),It,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,N)}else{let _t=T.textures;for(let ft=0;ft<_t.length;ft++){let It=_t[ft],Dt=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),pt=b(It.internalFormat,Dt,dt,It.normalized,It.colorSpace);at(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),pt,T.width,T.height):tt?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function $t(N,T,tt){let _t=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(T.depthTexture);ft.__renderTarget=T;let It=_t?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||It.width!==T.width||It.height!==T.height)&&(It.width=T.width,It.height=T.height,T.depthTexture.needsUpdate=!0),_t?ht(T.depthTexture,0):it(T.depthTexture,0);let Dt=ft.__webglTexture,dt=At(T),pt=_t?n.TEXTURE_CUBE_MAP_POSITIVE_X+tt:n.TEXTURE_2D,Nt=T.depthTexture.format===Ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Rs)at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else if(T.depthTexture.format===Ds)at(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(N){let T=i.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let _t=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),_t){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,_t.removeEventListener("dispose",ft)};_t.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=_t}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let _t=0;_t<6;_t++)$t(T.__webglFramebuffer[_t],N,_t);else N.texture.mipmaps.length>0?$t(T.__webglFramebuffer[0],N,0):$t(T.__webglFramebuffer,N,0);else if(tt){T.__webglDepthbuffer=[];for(let _t=0;_t<6;_t++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[_t]),T.__webglDepthbuffer[_t]===void 0)T.__webglDepthbuffer[_t]=n.createRenderbuffer(),ce(T.__webglDepthbuffer[_t],N,!1);else{let ft=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer[_t];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,It)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ce(T.__webglDepthbuffer,N,!1);else{let ft=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(N,T,tt){let _t=i.get(N);T!==void 0&&Ot(_t.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),tt!==void 0&&Qt(N)}function Re(N){let T=N.texture,tt=i.get(N),_t=i.get(T);N.addEventListener("dispose",z),L(N);let ft=N.textures,It=N.isWebGLCubeRenderTarget===!0,Dt=ft.length>1;if(Dt||(_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture()),_t.__version=T.version,o.memory.textures++),It){tt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){tt.__webglFramebuffer[dt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)tt.__webglFramebuffer[dt][pt]=n.createFramebuffer()}else tt.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)tt.__webglFramebuffer[dt]=n.createFramebuffer()}else tt.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,pt=ft.length;dt<pt;dt++){let Nt=i.get(ft[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&at(N)===!1){tt.__webglMultisampledFramebuffer=n.createFramebuffer(),tt.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let pt=ft[dt];tt.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,tt.__webglColorRenderbuffer[dt]);let Nt=r.convert(pt.format,pt.colorSpace),Zt=r.convert(pt.type),$=b(pt.internalFormat,Nt,Zt,pt.normalized,pt.colorSpace,N.isXRRenderTarget===!0),mt=At(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,$,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,tt.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(tt.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,_t.__webglTexture),jt(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(tt.__webglFramebuffer[dt][pt],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Ot(tt.__webglFramebuffer[dt],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);S(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let dt=0,pt=ft.length;dt<pt;dt++){let Nt=ft[dt],Zt=i.get(Nt),$=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&($=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,Zt.__webglTexture),jt($,Nt),Ot(tt.__webglFramebuffer,N,Nt,n.COLOR_ATTACHMENT0+dt,$,0),S(Nt)&&y($)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(dt=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,_t.__webglTexture),jt(dt,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(tt.__webglFramebuffer[pt],N,T,n.COLOR_ATTACHMENT0,dt,pt);else Ot(tt.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,dt,0);S(T)?y(dt):T.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Qt(N)}function P(N){let T=N.textures;for(let tt=0,_t=T.length;tt<_t;tt++){let ft=T[tt];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let It=w(N),Dt=i.get(ft).__webglTexture;e.bindTexture(It,Dt),y(It),e.unbindTexture()}}}let vt=[];function ot(N){if(N.samples>0){if(at(N)===!1){let T=N.textures,tt=N.width,_t=N.height,ft=n.COLOR_BUFFER_BIT,It=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(N),dt=T.length>1;if(dt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let Zt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,tt,_t,0,0,tt,_t,ft,n.NEAREST),l===!0&&(vt.length=0,vt.push(n.COLOR_ATTACHMENT0+Nt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&vt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,vt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let Zt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function At(N){return Math.min(s.maxSamples,N.samples)}function at(N){let T=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Bt(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function xt(N,T){let tt=N.colorSpace,_t=N.format,ft=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==Sl&&tt!==js&&(Pe.getTransfer(tt)===We?(_t!==hs||ft!==Li)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",tt)),T}function Ft(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=H,this.getTextureUnits=F,this.setTextureUnits=q,this.setTexture2D=it,this.setTexture2DArray=ct,this.setTexture3D=Et,this.setTextureCube=ht,this.rebindTextures=ye,this.setupRenderTarget=Re,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=at,this.dispose=J}function OT(n,t){function e(i,s=js){let r,o=Pe.getTransfer(s);if(i===Li)return n.UNSIGNED_BYTE;if(i===Iu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Pu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Up)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dp)return n.BYTE;if(i===Np)return n.SHORT;if(i===Sa)return n.UNSIGNED_SHORT;if(i===Cu)return n.INT;if(i===cs)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===kn)return n.HALF_FLOAT;if(i===Op)return n.ALPHA;if(i===Bp)return n.RGB;if(i===hs)return n.RGBA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Lu)return n.RED;if(i===Du)return n.RED_INTEGER;if(i===Or)return n.RG;if(i===Nu)return n.RG_INTEGER;if(i===Uu)return n.RGBA_INTEGER;if(i===cc||i===hc||i===uc||i===fc)if(o===We)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===cc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===cc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===hc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===uc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===fc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fu||i===Ou||i===Bu||i===ku)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ou)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ku)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zu||i===Hu||i===Gu||i===Vu||i===Wu||i===dc||i===Xu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===zu||i===Hu)return o===We?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Gu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vu)return r.COMPRESSED_R11_EAC;if(i===Wu)return r.COMPRESSED_SIGNED_R11_EAC;if(i===dc)return r.COMPRESSED_RG11_EAC;if(i===Xu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$u||i===qu||i===Yu||i===Zu||i===Ju||i===Ku||i===ju||i===Qu||i===tf||i===ef||i===nf||i===sf||i===rf||i===of)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===$u)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===qu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Yu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ju)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ku)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ju)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qu)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===tf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ef)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===sf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rf)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===of)return o===We?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===af||i===lf||i===cf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===af)return o===We?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===lf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===cf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===hf||i===uf||i===pc||i===ff)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===hf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===uf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ff)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var BT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kT=`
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

}`,am=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Dl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Yn({vertexShader:BT,fragmentShader:kT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lm=class extends Cs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,_=typeof XRWebGLBinding<"u",p=new am,x={},M=e.getContextAttributes(),S=null,y=null,w=[],b=[],m=new bt,v=null,L=null,R=new ai;R.viewport=new nn;let D=new ai;D.viewport=new nn;let z=[R,D],k=new Au,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=w[Z];return it===void 0&&(it=new ua,w[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=w[Z];return it===void 0&&(it=new ua,w[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=w[Z];return it===void 0&&(it=new ua,w[Z]=it),it.getHandSpace()};function nt(Z){let it=b.indexOf(Z.inputSource);if(it===-1)return;let ct=w[it];ct!==void 0&&(ct.update(Z.inputSource,Z.frame,c||o),ct.dispatchEvent({type:Z.type,data:Z.inputSource}))}function A(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",C);for(let Z=0;Z<w.length;Z++){let it=b[Z];it!==null&&(b[Z]=null,w[Z].disconnect(it))}V=null,J=null,p.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,Y.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(m.width,m.height,!1),L!==null){let Z=L.camera;Z.fov=L.fov,Z.zoom=L.zoom,Z.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",A),s.addEventListener("inputsourceschange",C),M.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,Et=null,ht=null;M.depth&&(ht=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=M.stencil?Ds:Rs,Et=M.stencil?go:cs);let St={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Sn(d.textureWidth,d.textureHeight,{format:hs,type:Li,depthTexture:new Ys(d.textureWidth,d.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ct={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Sn(u.framebufferWidth,u.framebufferHeight,{format:hs,type:Li,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Y.setContext(s),Y.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function C(Z){for(let it=0;it<Z.removed.length;it++){let ct=Z.removed[it],Et=b.indexOf(ct);Et>=0&&(b[Et]=null,w[Et].disconnect(ct))}for(let it=0;it<Z.added.length;it++){let ct=Z.added[it],Et=b.indexOf(ct);if(Et===-1){for(let St=0;St<w.length;St++)if(St>=b.length){b.push(ct),Et=St;break}else if(b[St]===null){b[St]=ct,Et=St;break}if(Et===-1)break}let ht=w[Et];ht&&ht.connect(ct)}}function B(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,ct=Z.far;p.texture!==null&&(p.depthNear>0&&(it=p.depthNear),p.depthFar>0&&(ct=p.depthFar)),k.near=D.near=R.near=it,k.far=D.far=R.far=ct,(V!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,J=k.far),k.layers.mask=Z.layers.mask|6,R.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Et=Z.parent,ht=k.cameras;B(k,Et);for(let St=0;St<ht.length;St++)B(ht[St],Et);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&Z.isPerspectiveCamera&&(L={camera:Z,fov:Z.fov,zoom:Z.zoom}),H(Z,k,Et)};function H(Z,it,ct){ct===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(ct.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=no*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(Z){return x[Z]};let F=null;function q(Z,it){if(h=it.getViewerPose(c||o),g=it,h!==null){let ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Et=!1;ct.length!==k.cameras.length&&(k.cameras.length=0,Et=!0);for(let kt=0;kt<ct.length;kt++){let jt=ct[kt],ne=null;if(u!==null)ne=u.getViewport(jt);else{let Pt=f.getViewSubImage(d,jt);ne=Pt.viewport,kt===0&&(t.setRenderTargetTextures(y,Pt.colorTexture,Pt.depthStencilTexture),t.setRenderTarget(y))}let gt=z[kt];gt===void 0&&(gt=new ai,gt.layers.enable(kt),gt.viewport=new nn,z[kt]=gt),gt.matrix.fromArray(jt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(jt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(ne.x,ne.y,ne.width,ne.height),kt===0&&(k.matrix.copy(gt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Et===!0&&k.cameras.push(gt)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let kt=f.getDepthInformation(ct[0]);kt&&kt.isValid&&kt.texture&&p.init(kt,s.renderState)}if(ht&&ht.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let kt=0;kt<ct.length;kt++){let jt=ct[kt].camera;if(jt){let ne=x[jt];ne||(ne=new Dl,x[jt]=ne);let gt=f.getCameraImage(jt);ne.sourceTexture=gt}}}}for(let ct=0;ct<w.length;ct++){let Et=b[ct],ht=w[ct];Et!==null&&ht!==void 0&&ht.update(Et,it,c||o)}F&&F(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}let Y=new i_;Y.setAnimationLoop(q),this.setAnimationLoop=function(Z){F=Z},this.dispose=function(){}}},zT=new He,d_=new _e;d_.set(-1,0,0,0,1,0,0,0,1);function HT(n,t){function e(p,x){p.matrixAutoUpdate===!0&&p.updateMatrix(),x.value.copy(p.matrix)}function i(p,x){x.color.getRGB(p.fogColor.value,Yp(n)),x.isFog?(p.fogNear.value=x.near,p.fogFar.value=x.far):x.isFogExp2&&(p.fogDensity.value=x.density)}function s(p,x,M,S,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(p,x):x.isMeshLambertMaterial?(r(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(p,x),f(p,x)):x.isMeshPhongMaterial?(r(p,x),h(p,x),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(p,x),d(p,x),x.isMeshPhysicalMaterial&&u(p,x,y)):x.isMeshMatcapMaterial?(r(p,x),g(p,x)):x.isMeshDepthMaterial?r(p,x):x.isMeshDistanceMaterial?(r(p,x),_(p,x)):x.isMeshNormalMaterial?r(p,x):x.isLineBasicMaterial?(o(p,x),x.isLineDashedMaterial&&a(p,x)):x.isPointsMaterial?l(p,x,M,S):x.isSpriteMaterial?c(p,x):x.isShadowMaterial?(p.color.value.copy(x.color),p.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(p,x){p.opacity.value=x.opacity,x.color&&p.diffuse.value.copy(x.color),x.emissive&&p.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.bumpMap&&(p.bumpMap.value=x.bumpMap,e(x.bumpMap,p.bumpMapTransform),p.bumpScale.value=x.bumpScale,x.side===On&&(p.bumpScale.value*=-1)),x.normalMap&&(p.normalMap.value=x.normalMap,e(x.normalMap,p.normalMapTransform),p.normalScale.value.copy(x.normalScale),x.side===On&&p.normalScale.value.negate()),x.displacementMap&&(p.displacementMap.value=x.displacementMap,e(x.displacementMap,p.displacementMapTransform),p.displacementScale.value=x.displacementScale,p.displacementBias.value=x.displacementBias),x.emissiveMap&&(p.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,p.emissiveMapTransform)),x.specularMap&&(p.specularMap.value=x.specularMap,e(x.specularMap,p.specularMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest);let M=t.get(x),S=M.envMap,y=M.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(zT.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(d_),p.reflectivity.value=x.reflectivity,p.ior.value=x.ior,p.refractionRatio.value=x.refractionRatio),x.lightMap&&(p.lightMap.value=x.lightMap,p.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,p.lightMapTransform)),x.aoMap&&(p.aoMap.value=x.aoMap,p.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,p.aoMapTransform))}function o(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform))}function a(p,x){p.dashSize.value=x.dashSize,p.totalSize.value=x.dashSize+x.gapSize,p.scale.value=x.scale}function l(p,x,M,S){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.size.value=x.size*M,p.scale.value=S*.5,x.map&&(p.map.value=x.map,e(x.map,p.uvTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function c(p,x){p.diffuse.value.copy(x.color),p.opacity.value=x.opacity,p.rotation.value=x.rotation,x.map&&(p.map.value=x.map,e(x.map,p.mapTransform)),x.alphaMap&&(p.alphaMap.value=x.alphaMap,e(x.alphaMap,p.alphaMapTransform)),x.alphaTest>0&&(p.alphaTest.value=x.alphaTest)}function h(p,x){p.specular.value.copy(x.specular),p.shininess.value=Math.max(x.shininess,1e-4)}function f(p,x){x.gradientMap&&(p.gradientMap.value=x.gradientMap)}function d(p,x){p.metalness.value=x.metalness,x.metalnessMap&&(p.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,p.metalnessMapTransform)),p.roughness.value=x.roughness,x.roughnessMap&&(p.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,p.roughnessMapTransform)),x.envMap&&(p.envMapIntensity.value=x.envMapIntensity)}function u(p,x,M){p.ior.value=x.ior,x.diffuseRoughness>0&&(p.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),x.sheen>0&&(p.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),p.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(p.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,p.sheenColorMapTransform)),x.sheenRoughnessMap&&(p.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,p.sheenRoughnessMapTransform))),x.clearcoat>0&&(p.clearcoat.value=x.clearcoat,p.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(p.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,p.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(p.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===On&&p.clearcoatNormalScale.value.negate())),x.dispersion>0&&(p.dispersion.value=x.dispersion),x.retroreflectivity>0&&(p.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(p.iridescence.value=x.iridescence,p.iridescenceIOR.value=x.iridescenceIOR,p.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(p.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,p.iridescenceMapTransform)),x.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),x.transmission>0&&(p.transmission.value=x.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(p.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,p.transmissionMapTransform)),p.thickness.value=x.thickness,x.thicknessMap&&(p.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=x.attenuationDistance,p.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(p.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(p.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=x.specularIntensity,p.specularColor.value.copy(x.specularColor),x.specularColorMap&&(p.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,p.specularColorMapTransform)),x.specularIntensityMap&&(p.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,x){x.matcap&&(p.matcap.value=x.matcap)}function _(p,x){let M=t.get(x).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function GT(n,t,e,i){let s={},r={};function o(M,S){let y=S.program;i.uniformBlockBinding(M,y,s[M.id])}function a(M,S){let y=s[M.id];y===void 0&&(g(M),y=l(M),s[M.id]=y,M.addEventListener("dispose",p));let w=S.program;i.updateUBOMapping(M,w);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let S=n.createBuffer(),y=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],y=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,m=y.length;b<m;b++){let v=y[b];if(Array.isArray(v))for(let L=0,R=v.length;L<R;L++)h(v[L],b,L,w);else h(v,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,S,y,w){if(d(M,S,y,w)===!0){let b=M.__offset,m=M.value;if(Array.isArray(m)){let v=0;for(let L=0;L<m.length;L++){let R=m[L],D=_(R,!0);f(R,M.__data,v),v+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,M.__data)}}function f(M,S,y){typeof M=="number"||typeof M=="boolean"?S[y]=M:M.isMatrix3?(S[y]=M.elements[0],S[y+1]=M.elements[1],S[y+2]=M.elements[2],S[y+3]=0,S[y+4]=M.elements[3],S[y+5]=M.elements[4],S[y+6]=M.elements[5],S[y+7]=0,S[y+8]=M.elements[6],S[y+9]=M.elements[7],S[y+10]=M.elements[8],S[y+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-y),y):M.toArray(S,y)}function d(M,S,y,w){let b=M.value,m=S+"_"+y;if(Array.isArray(b)){w[m]===void 0&&(w[m]=[]);let v=w[m],L=!1;for(let R=0;R<b.length;R++)u(b[R],v,R)===!0&&(L=!0);return L}return u(b,w,m)}function u(M,S,y){if(S[y]===void 0)return typeof M=="number"||typeof M=="boolean"?S[y]=M:ArrayBuffer.isView(M)?S[y]=M.slice():S[y]=M.clone(),!0;{let w=S[y];if(typeof M=="number"||typeof M=="boolean"){if(w!==M)return S[y]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(w.equals(M)===!1)return w.copy(M),!0}}return!1}function g(M){let S=M.uniforms,y=0,w=16;for(let m=0,v=S.length;m<v;m++){let L=Array.isArray(S[m])?S[m]:[S[m]];for(let R=0,D=L.length;R<D;R++){let z=L[R],k=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(S[m])||Array.isArray(z.value),J=y;for(let A=0,C=k.length;A<C;A++){let B=k[A],H=_(B,V),F=y%w,q=F%H.boundary,Y=F+q;y+=q,Y!==0&&w-Y<H.storage&&(y+=w-Y),A===0&&(J=y),y+=H.storage}let nt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new nt((y-J)/Float32Array.BYTES_PER_ELEMENT),z.__offset=J}}let b=y%w;return b>0&&(y+=w-b),M.__size=y,M.__cache={},this}function _(M,S){let y={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(y.boundary=4,y.storage=4):M.isVector2?(y.boundary=8,y.storage=8):M.isVector3||M.isColor?(y.boundary=16,y.storage=12):M.isVector4?(y.boundary=16,y.storage=16):M.isMatrix3?(y.boundary=16,y.storage=48):M.isMatrix4?(y.boundary=16,y.storage=64):M.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(y.boundary=16,y.storage=M.byteLength):he("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(M){let S=M.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var VT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ns=null;function WT(){return Ns===null&&(Ns=new Il(VT,16,16,Or,kn),Ns.name="DFG_LUT",Ns.minFilter=xi,Ns.magFilter=xi,Ns.wrapS=Ts,Ns.wrapT=Ts,Ns.generateMipmaps=!1,Ns.needsUpdate=!0),Ns}var _f=class{constructor(t={}){let{canvas:e=Ex(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Li}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let _=u,p=new Set([Uu,Nu,Du]),x=new Set([Li,cs,Sa,go,Iu,Pu]),M=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,m=[],v=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ls,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,z=null,k=null,V=null,J=null;this._outputColorSpace=Cn;let nt=0,A=0,C=null,B=-1,H=null,F=new nn,q=new nn,Y=null,Z=new wt(0),it=0,ct=e.width,Et=e.height,ht=1,St=null,Gt=null,kt=new nn(0,0,ct,Et),jt=new nn(0,0,ct,Et),ne=!1,gt=new Tr,Pt=new ou,Lt=!1,Vt=!1,Ot=new He,ce=new W,$t=new nn,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ye=!1;function Re(){return C===null?ht:1}let P=i;function vt(I,Q){return e.getContext(I,Q)}let ot,At,at,Bt,xt,Ft,N,T,tt,_t,ft,It,Dt,dt,pt,Nt,Zt,$,mt,Rt,O,G,X;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Mt,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){let Q="webgl2";if(P=vt(Q,I),P===null)throw vt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(I){throw e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),de("WebGLRenderer: "+I.message),I}function et(){ot=new ew(P),ot.init(),O=new OT(P,ot),At=new WE(P,ot,t,O),at=new UT(P,ot),At.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),k=P.createFramebuffer(),V=P.createFramebuffer(),J=P.createFramebuffer(),Bt=new sw(P),xt=new MT,Ft=new FT(P,ot,at,xt,At,O,Bt),N=new tw(R),T=new ib(P),G=new GE(P,T),tt=new nw(P,T,Bt,G),_t=new ow(P,tt,T,G,Bt),$=new rw(P,At,Ft),pt=new XE(xt),ft=new vT(R,N,ot,At,G,pt),It=new HT(R,xt),Dt=new ST,dt=new CT(ot),Zt=new HE(R,N,at,_t,g,l),Nt=new NT(R,_t,At),X=new GT(P,Bt,At,at),mt=new VE(P,ot,Bt),Rt=new iw(P,ot,Bt),Bt.programs=ft.programs,R.capabilities=At,R.extensions=ot,R.properties=xt,R.renderLists=Dt,R.shadowMap=Nt,R.state=at,R.info=Bt}_!==Li&&(L=new lw(_,e.width,e.height,a,s,r));let j=new lm(R,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ht},this.setPixelRatio=function(I){I===void 0||I===ht||(ht=I,this.setSize(ct,Et,!1))},this.getSize=function(I){return I.set(ct,Et)},this.setSize=function(I,Q,lt=!0){if(j.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}ct=I,Et=Q,e.width=Math.floor(I*ht),e.height=Math.floor(Q*ht),lt===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(ct*ht,Et*ht).floor()},this.setDrawingBufferSize=function(I,Q,lt){ct=I,Et=Q,ht=lt,e.width=Math.floor(I*lt),e.height=Math.floor(Q*lt),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.setEffects=function(I){if(_===Li){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Q=0;Q<I.length;Q++)if(I[Q].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(F)},this.getViewport=function(I){return I.copy(kt)},this.setViewport=function(I,Q,lt,st){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,Q,lt,st),at.viewport(F.copy(kt).multiplyScalar(Re()).round())},this.getScissor=function(I){return I.copy(jt)},this.setScissor=function(I,Q,lt,st){I.isVector4?jt.set(I.x,I.y,I.z,I.w):jt.set(I,Q,lt,st),at.scissor(q.copy(jt).multiplyScalar(Re()).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(I){at.setScissorTest(ne=I)},this.setOpaqueSort=function(I){St=I},this.setTransparentSort=function(I){Gt=I},this.getClearColor=function(I){return I.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,lt=!0){let st=0;if(I){let rt=!1;if(C!==null){let zt=C.texture.format;rt=p.has(zt)}if(rt){let zt=C.texture.type,te=x.has(zt),Ht=Zt.getClearColor(),Yt=Zt.getClearAlpha(),le=Ht.r,xe=Ht.g,Ne=Ht.b;te?(M[0]=le,M[1]=xe,M[2]=Ne,M[3]=Yt,P.clearBufferuiv(P.COLOR,0,M)):(S[0]=le,S[1]=xe,S[2]=Ne,S[3]=Yt,P.clearBufferiv(P.COLOR,0,S))}else st|=P.COLOR_BUFFER_BIT}Q&&(st|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),lt&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),z=I},this.dispose=function(){e.removeEventListener("webglcontextlost",Mt,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),Zt.dispose(),Dt.dispose(),dt.dispose(),Ft.dispose(),xt.dispose(),N.dispose(),_t.dispose(),tt.dispose(),G.dispose(),X.dispose(),ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",_r),j.removeEventListener("sessionend",es),fe.stop()};function Mt(I){I.preventDefault(),Tl("WebGLRenderer: Context Lost."),D=!0}function yt(){Tl("WebGLRenderer: Context Restored."),D=!1;let I=Bt.autoReset,Q=Nt.enabled,lt=Nt.autoUpdate,st=Nt.needsUpdate,rt=Nt.type;et(),Bt.autoReset=I,Nt.enabled=Q,Nt.autoUpdate=lt,Nt.needsUpdate=st,Nt.type=rt}function Tt(I){de("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Wt(I){let Q=I.target;Q.removeEventListener("dispose",Wt),Ce(Q)}function Ce(I){bn(I),xt.remove(I)}function bn(I){let Q=xt.get(I).programs;Q!==void 0&&(Q.forEach(function(lt){ft.releaseProgram(lt)}),(I.isShaderMaterial||I.isNodeMaterial)&&ft.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,lt,st,rt,zt){Q===null&&(Q=Qt);let te=rt.isMesh&&rt.matrixWorld.determinantAffine()<0,Ht=kd(I,Q,lt,st,rt);at.setMaterial(st,te);let Yt=lt.index,le=1;if(st.wireframe===!0){if(Yt=tt.getWireframeAttribute(lt),Yt===void 0)return;le=2}let xe=lt.drawRange,Ne=lt.attributes.position,re=xe.start*le,Ie=(xe.start+xe.count)*le;zt!==null&&(re=Math.max(re,zt.start*le),Ie=Math.min(Ie,(zt.start+zt.count)*le)),Yt!==null?(re=Math.max(re,0),Ie=Math.min(Ie,Yt.count)):Ne!=null&&(re=Math.max(re,0),Ie=Math.min(Ie,Ne.count));let Mn=Ie-re;if(Mn<0||Mn===1/0)return;G.setup(rt,st,Ht,lt,Yt);let an,en=mt;if(Yt!==null&&(an=T.get(Yt),en=Rt,en.setIndex(an)),rt.isMesh)st.wireframe===!0?(at.setLineWidth(st.wireframeLinewidth*Re()),en.setMode(P.LINES)):en.setMode(P.TRIANGLES);else if(rt.isLine){let ii=st.linewidth;ii===void 0&&(ii=1),at.setLineWidth(ii*Re()),rt.isLineSegments?en.setMode(P.LINES):rt.isLineLoop?en.setMode(P.LINE_LOOP):en.setMode(P.LINE_STRIP)}else rt.isPoints?en.setMode(P.POINTS):rt.isSprite&&en.setMode(P.TRIANGLES);if(rt.isBatchedMesh)if(ot.get("WEBGL_multi_draw"))en.renderMultiDraw(rt._multiDrawStarts,rt._multiDrawCounts,rt._multiDrawCount);else{let ii=rt._multiDrawStarts,ee=rt._multiDrawCounts,mi=rt._multiDrawCount,qe=Yt?T.get(Yt).bytesPerElement:1,Zr=xt.get(st).currentProgram.getUniforms();for(let si=0;si<mi;si++)Zr.setValue(P,"_gl_DrawID",si),en.render(ii[si]/qe,ee[si])}else if(rt.isInstancedMesh)en.renderInstances(re,Mn,rt.count);else if(lt.isInstancedBufferGeometry){let ii=lt._maxInstanceCount!==void 0?lt._maxInstanceCount:1/0,ee=Math.min(lt.instanceCount,ii);en.renderInstances(re,Mn,ee)}else en.render(re,Mn)};function vs(I,Q,lt,st){z!==null&&I.isNodeMaterial&&z.setObject(st,I),Lt===!0&&pt.setState(I,lt,!1),I.transparent===!0&&I.side===Xe&&I.forceSinglePass===!1?(I.side=On,I.needsUpdate=!0,Ai(I,Q,st),I.side=Nr,I.needsUpdate=!0,Ai(I,Q,st),I.side=Xe):Ai(I,Q,st)}this.compile=function(I,Q,lt=null){lt===null&&(lt=I),z!==null&&z.renderStart(I,Q,lt),b=dt.get(lt),b.init(Q),v.push(b),lt.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),I!==lt&&I.traverseVisible(function(rt){rt.isLight&&rt.layers.test(Q.layers)&&(b.pushLight(rt),rt.castShadow&&b.pushShadow(rt))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Lt=pt.init(this.clippingPlanes,Vt),Lt===!0&&pt.setGlobalState(this.clippingPlanes,Q),z!==null&&Nt.render(b.state.shadowsArray,lt,Q);let st=new Set;return I.traverse(function(rt){if(!(rt.isMesh||rt.isPoints||rt.isLine||rt.isSprite))return;let zt=rt.material;if(zt)if(Array.isArray(zt))for(let te=0;te<zt.length;te++){let Ht=zt[te];vs(Ht,lt,Q,rt),st.add(Ht)}else vs(zt,lt,Q,rt),st.add(zt)}),b=v.pop(),z!==null&&z.renderEnd(),st},this.compileAsync=function(I,Q,lt=null){let st=this.compile(I,Q,lt);return new Promise(rt=>{function zt(){if(st.forEach(function(te){let Yt=xt.get(te).currentProgram;(Yt===void 0||Yt.isReady())&&st.delete(te)}),st.size===0){rt(I);return}setTimeout(zt,10)}ot.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let zs=null;function Ms(I){zs&&zs(I)}function _r(){fe.stop()}function es(){fe.start()}let fe=new i_;fe.setAnimationLoop(Ms),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(I){zs=I,j.setAnimationLoop(I),I===null?fe.stop():fe.start()},j.addEventListener("sessionstart",_r),j.addEventListener("sessionend",es),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(I,Q);let lt=j.enabled===!0&&j.isPresenting===!0,st=L!==null&&(C===null||lt)&&L.begin(R,C);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(Q),Q=j.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,Q,C),b=dt.get(I,v.length),b.init(Q),b.state.textureUnits=Ft.getTextureUnits(),v.push(b),Ot.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Pt.setFromArrayCamera(Q):gt.setFromProjectionMatrix(Ot,Yi,Q.reversedDepth),Vt=this.localClippingEnabled,Lt=pt.init(this.clippingPlanes,Vt),w=Dt.get(I,m.length),w.init(),m.push(w),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let te=R.xr.getDepthSensingMesh();te!==null&&ge(te,Q,-1/0,R.sortObjects)}ge(I,Q,0,R.sortObjects),w.finish(),z!==null&&z.updateLights(b.state.lightsArray),R.sortObjects===!0&&w.sort(St,Gt),ye=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,ye&&Zt.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&pt.beginShadows();let rt=b.state.shadowsArray;if(Nt.render(rt,I,Q),Lt===!0&&pt.endShadows(),(st&&L.hasRenderPass())===!1){let te=w.opaque,Ht=w.transmissive;if(b.setupLights(),Q.isArrayCamera){let Yt=Q.cameras;if(Ht.length>0)for(let le=0,xe=Yt.length;le<xe;le++){let Ne=Yt[le];on(te,Ht,I,Ne)}ye&&Zt.render(I);for(let le=0,xe=Yt.length;le<xe;le++){let Ne=Yt[le];rn(w,I,Ne,Ne.viewport)}}else Ht.length>0&&on(te,Ht,I,Q),ye&&Zt.render(I),rn(w,I,Q)}C!==null&&A===0&&(Ft.updateMultisampleRenderTarget(C),Ft.updateRenderTargetMipmap(C)),st&&L.end(R),I.isScene===!0&&I.onAfterRender(R,I,Q),G.resetDefaultState(),B=-1,H=null,v.pop(),v.length>0?(b=v[v.length-1],Ft.setTextureUnits(b.state.textureUnits),Lt===!0&&pt.setGlobalState(R.clippingPlanes,b.state.camera)):b=null,m.pop(),m.length>0?w=m[m.length-1]:w=null,z!==null&&z.renderEnd()};function ge(I,Q,lt,st){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)lt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)b.pushLight(I),I.castShadow&&b.pushShadow(I);else if(I.isSprite){let te=Q.isArrayCamera?Pt:gt;if(!I.frustumCulled||I.intersectsFrustum(te)){st&&$t.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let Ht=_t.update(I),Yt=I.material;Yt.visible&&w.push(I,Ht,Yt,lt,$t.z,null,Q)}}else if(I.isMesh||I.isLine||I.isPoints){let te=Q.isArrayCamera?Pt:gt;if(!I.frustumCulled||I.intersectsFrustum(te)){let Ht=_t.update(I),Yt=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),$t.copy(I.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),$t.copy(Ht.boundingSphere.center)),$t.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(Yt)){let le=Ht.groups;for(let xe=0,Ne=le.length;xe<Ne;xe++){let re=le[xe],Ie=Yt[re.materialIndex];Ie&&Ie.visible&&w.push(I,Ht,Ie,lt,$t.z,re,Q)}}else Yt.visible&&w.push(I,Ht,Yt,lt,$t.z,null,Q)}}}let zt=I.children;for(let te=0,Ht=zt.length;te<Ht;te++)ge(zt[te],Q,lt,st)}function rn(I,Q,lt,st){let{opaque:rt,transmissive:zt,transparent:te}=I;b.setupLightsView(lt),Lt===!0&&pt.setGlobalState(R.clippingPlanes,lt),st&&at.viewport(F.copy(st)),rt.length>0&&pn(rt,Q,lt),zt.length>0&&pn(zt,Q,lt),te.length>0&&pn(te,Q,lt),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function on(I,Q,lt,st){if((lt.isScene===!0?lt.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[st.id]===void 0){let re=ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[st.id]=new Sn(1,1,{generateMipmaps:!0,type:re?kn:Li,minFilter:mo,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pe.workingColorSpace})}let zt=b.state.transmissionRenderTarget[st.id],te=st.viewport||F;zt.setSize(te.z*R.transmissionResolutionScale,te.w*R.transmissionResolutionScale);let Ht=R.getRenderTarget(),Yt=R.getActiveCubeFace(),le=R.getActiveMipmapLevel();R.setRenderTarget(zt),R.getClearColor(Z),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),ye&&Zt.render(lt);let xe=R.toneMapping;R.toneMapping=Ls;let Ne=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),b.setupLightsView(st),Lt===!0&&pt.setGlobalState(R.clippingPlanes,st),pn(I,lt,st),Ft.updateMultisampleRenderTarget(zt),Ft.updateRenderTargetMipmap(zt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let Ie=0,Mn=Q.length;Ie<Mn;Ie++){let an=Q[Ie],{object:en,geometry:ii,material:ee,group:mi}=an;if(ee.side===Xe&&en.layers.test(st.layers)){let qe=ee.side;ee.side=On,ee.needsUpdate=!0,vn(en,lt,st,ii,ee,mi),ee.side=qe,ee.needsUpdate=!0,re=!0}}re===!0&&(Ft.updateMultisampleRenderTarget(zt),Ft.updateRenderTargetMipmap(zt))}R.setRenderTarget(Ht,Yt,le),R.setClearColor(Z,it),Ne!==void 0&&(st.viewport=Ne),R.toneMapping=xe}function pn(I,Q,lt){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let rt=0,zt=I.length;rt<zt;rt++){let te=I[rt],{object:Ht,geometry:Yt,group:le}=te,xe=te.material;xe.allowOverride===!0&&st!==null&&(xe=st),Ht.layers.test(lt.layers)&&vn(Ht,Q,lt,Yt,xe,le)}}function vn(I,Q,lt,st,rt,zt){z!==null&&rt.isNodeMaterial&&z.setObject(I,rt),I.onBeforeRender(R,Q,lt,st,rt,zt),I.modelViewMatrix.multiplyMatrices(lt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),rt.onBeforeRender(R,Q,lt,st,I,zt),rt.transparent===!0&&rt.side===Xe&&rt.forceSinglePass===!1?(rt.side=On,rt.needsUpdate=!0,R.renderBufferDirect(lt,Q,st,rt,I,zt),rt.side=Nr,rt.needsUpdate=!0,R.renderBufferDirect(lt,Q,st,rt,I,zt),rt.side=Xe):R.renderBufferDirect(lt,Q,st,rt,I,zt),I.onAfterRender(R,Q,lt,st,rt,zt)}function Dn(I){let Q=0;for(let lt of I)lt.texture!==null&&Q++;return Q}function Ai(I,Q,lt){Q.isScene!==!0&&(Q=Qt);let st=xt.get(I),rt=b.state.lights,zt=b.state.shadowsArray,te=rt.state.version,Ht=ft.getParameters(I,rt.state,zt,Q,lt,b.state.lightProbeGridArray),Yt=ft.getProgramCacheKey(Ht),le=st.programs;st.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Q.environment:null,st.fog=Q.fog;let xe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;st.envMap=N.get(I.envMap||st.environment,xe),st.envMapRotation=st.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,le===void 0&&(I.addEventListener("dispose",Wt),le=new Map,st.programs=le,st.programVariants=new Map);let Ne=le.get(Yt);if(Ne!==void 0){if(st.currentProgram===Ne&&st.lightsStateVersion===te)return Ho(I,Ht),Ne}else Ht.uniforms=ft.getUniforms(I),z!==null&&I.isNodeMaterial&&z.build(I,lt,Ht),I.onBeforeCompile(Ht,R),Ne=ft.acquireProgram(Ht,Yt),le.set(Yt,Ne),st.uniforms=Ht.uniforms;let re=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(re.clippingPlanes=pt.uniform),Ho(I,Ht),st.needsLights=T1(I),st.lightsStateVersion=te,st.needsLights&&(re.ambientLightColor.value=rt.state.ambient,re.sunLights.value=rt.state.sun,re.sunLightShadows.value=rt.state.sunShadow,re.directionalLights.value=rt.state.directional,re.directionalLightShadows.value=rt.state.directionalShadow,re.spotLights.value=rt.state.spot,re.spotLightShadows.value=rt.state.spotShadow,re.rectAreaLights.value=rt.state.rectArea,re.ltc_1.value=rt.state.rectAreaLTC1,re.ltc_2.value=rt.state.rectAreaLTC2,re.pointLights.value=rt.state.point,re.pointLightShadows.value=rt.state.pointShadow,re.hemisphereLights.value=rt.state.hemi,re.sunShadowMatrix.value=rt.state.sunShadowMatrix,re.sunShadowCascade.value=rt.state.sunShadowCascade,re.directionalShadowMatrix.value=rt.state.directionalShadowMatrix,re.spotLightMatrix.value=rt.state.spotLightMatrix,re.spotLightMap.value=rt.state.spotLightMap,re.pointShadowMatrix.value=rt.state.pointShadowMatrix),st.numLightProbeGrids=Dn(b.state.lightProbeGridArray),st.currentProgram=Ne,st.uniformsList=null,Ne}function ti(I,Q,lt,st,rt){let zt=xt.get(I),te=zt.currentProgram.id+","+st+","+rt,Ht=zt.programVariants.get(te);return Ht===void 0?(Ht=Ai(I,Q,lt),zt.programVariants.set(te,Ht)):(zt.currentProgram=Ht,zt.uniformsList=null,zt.outputColorSpace=st,zt.toneMapping=rt),Ht}function bs(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=Ta.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Ho(I,Q){let lt=xt.get(I);lt.outputColorSpace=Q.outputColorSpace,lt.batching=Q.batching,lt.batchingColor=Q.batchingColor,lt.instancing=Q.instancing,lt.instancingColor=Q.instancingColor,lt.instancingMorph=Q.instancingMorph,lt.skinning=Q.skinning,lt.morphTargets=Q.morphTargets,lt.morphNormals=Q.morphNormals,lt.morphColors=Q.morphColors,lt.morphTargetsCount=Q.morphTargetsCount,lt.numClippingPlanes=Q.numClippingPlanes,lt.numIntersection=Q.numClipIntersection,lt.vertexAlphas=Q.vertexAlphas,lt.vertexTangents=Q.vertexTangents,lt.toneMapping=Q.toneMapping}function kd(I,Q,lt,st,rt){Q.isScene!==!0&&(Q=Qt),Ft.resetTextureUnits();let zt=Q.fog,te=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Q.environment:null,Ht=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Pe.workingColorSpace,Yt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,le=N.get(st.envMap||te,Yt),xe=st.vertexColors===!0&&!!lt.attributes.color&&lt.attributes.color.itemSize===4,Ne=!!lt.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),re=!!lt.morphAttributes.position,Ie=!!lt.morphAttributes.normal,Mn=!!lt.morphAttributes.color,an=Ls;st.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(an=R.toneMapping);let en=lt.morphAttributes.position||lt.morphAttributes.normal||lt.morphAttributes.color,ii=en!==void 0?en.length:0,ee=xt.get(st),mi=b.state.lights;if(Lt===!0&&(Vt===!0||I!==H)){let cn=I===H&&st.id===B;pt.setState(st,I,cn)}let qe=!1,Zr=!1;st.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==mi.state.version||rt.isBatchedMesh&&ee.batching===!1||!rt.isBatchedMesh&&ee.batching===!0||rt.isBatchedMesh&&ee.batchingColor===!0&&rt._colorsTexture===null||rt.isBatchedMesh&&ee.batchingColor===!1&&rt._colorsTexture!==null||rt.isInstancedMesh&&ee.instancing===!1||!rt.isInstancedMesh&&ee.instancing===!0||rt.isSkinnedMesh&&ee.skinning===!1||!rt.isSkinnedMesh&&ee.skinning===!0||rt.isInstancedMesh&&ee.instancingColor===!0&&rt.instanceColor===null||rt.isInstancedMesh&&ee.instancingColor===!1&&rt.instanceColor!==null||rt.isInstancedMesh&&ee.instancingMorph===!0&&rt.morphTexture===null||rt.isInstancedMesh&&ee.instancingMorph===!1&&rt.morphTexture!==null||ee.envMap!==le||st.fog===!0&&ee.fog!==zt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==pt.numPlanes||ee.numIntersection!==pt.numIntersection)||ee.vertexAlphas!==xe||ee.vertexTangents!==Ne||ee.morphTargets!==re||ee.morphNormals!==Ie||ee.morphColors!==Mn||ee.morphTargetsCount!==ii||ee.numLightProbeGrids!==Dn(b.state.lightProbeGridArray)?qe=!0:(ee.outputColorSpace!==Ht||ee.toneMapping!==an)&&(Zr=!0):(qe=!0,ee.__version=st.version);let si=ee.currentProgram;(qe===!0||Zr===!0)&&(si=Zr===!0?ti(st,Q,rt,Ht,an):Ai(st,Q,rt),z&&st.isNodeMaterial&&z.onUpdateProgram(st,si,ee));let hh=!1,yr=!1,Jr=!1,ze=si.getUniforms(),Xn=ee.uniforms;if(at.useProgram(si.program)&&(hh=!0,yr=!0,Jr=!0),st.id!==B&&(B=st.id,yr=!0),hh||H!==I){at.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ze.setValue(P,"projectionMatrix",I.projectionMatrix),ze.setValue(P,"viewMatrix",I.matrixWorldInverse);let Nn=ze.map.cameraPosition;Nn!==void 0&&Nn.setValue(P,ce.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&ze.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,yr=!0,Jr=!0)}if(ee.needsLights&&(mi.state.sunShadowMap.length>0&&ze.setValue(P,"sunShadowMap",mi.state.sunShadowMap,Ft),mi.state.directionalShadowMap.length>0&&ze.setValue(P,"directionalShadowMap",mi.state.directionalShadowMap,Ft),mi.state.spotShadowMap.length>0&&ze.setValue(P,"spotShadowMap",mi.state.spotShadowMap,Ft),mi.state.pointShadowMap.length>0&&ze.setValue(P,"pointShadowMap",mi.state.pointShadowMap,Ft)),rt.isSkinnedMesh){ze.setOptional(P,rt,"bindMatrix"),ze.setOptional(P,rt,"bindMatrixInverse");let cn=rt.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),ze.setValue(P,"boneTexture",cn.boneTexture,Ft))}rt.isBatchedMesh&&(ze.setOptional(P,rt,"batchingTexture"),ze.setValue(P,"batchingTexture",rt._matricesTexture,Ft),ze.setOptional(P,rt,"batchingIdTexture"),ze.setValue(P,"batchingIdTexture",rt._indirectTexture,Ft),ze.setOptional(P,rt,"batchingColorTexture"),rt._colorsTexture!==null&&ze.setValue(P,"batchingColorTexture",rt._colorsTexture,Ft));let ns=lt.morphAttributes;if((ns.position!==void 0||ns.normal!==void 0||ns.color!==void 0)&&$.update(rt,lt,si),(yr||ee.receiveShadow!==rt.receiveShadow)&&(ee.receiveShadow=rt.receiveShadow,ze.setValue(P,"receiveShadow",rt.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Q.environment!==null&&(Xn.envMapIntensity.value=Q.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=WT()),yr){if(ze.setValue(P,"toneMappingExposure",R.toneMappingExposure),ee.needsLights&&w1(Xn,Jr),zt&&st.fog===!0&&It.refreshFogUniforms(Xn,zt),It.refreshMaterialUniforms(Xn,st,ht,Et,b.state.transmissionRenderTarget[I.id]),ee.needsLights&&ee.numLightProbeGrids>0){let cn=y,Nn=0;for(let Ss of b.state.lightProbeGridArray)Ss.texture!==null&&(cn.textures[Nn]=Ss.texture,cn.min[Nn]=Ss.boundingBox.min,cn.max[Nn]=Ss.boundingBox.max,cn.resolution[Nn]=Ss.resolution,cn.intensity[Nn]=Ss.intensity,Nn++);for(let Ss in cn)cn[Ss].length=Nn;Xn.probesSH.value=cn.textures,Xn.probesMin.value=cn.min,Xn.probesMax.value=cn.max,Xn.probesResolution.value=cn.resolution,Xn.probesIntensity.value=cn.intensity}Ta.upload(P,bs(ee),Xn,Ft)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ta.upload(P,bs(ee),Xn,Ft),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(P,"center",rt.center),ze.setValue(P,"modelViewMatrix",rt.modelViewMatrix),ze.setValue(P,"normalMatrix",rt.normalMatrix),ze.setValue(P,"modelMatrix",rt.matrixWorld),st.uniformsGroups!==void 0){let cn=st.uniformsGroups;for(let Nn=0,Ss=cn.length;Nn<Ss;Nn++){let eg=cn[Nn];X.update(eg,si),X.bind(eg,si)}}return si}function w1(I,Q){I.ambientLightColor.needsUpdate=Q,I.sunLights.needsUpdate=Q,I.sunLightShadows.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function T1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Q,lt){let st=xt.get(I);st.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),xt.get(I.texture).__webglTexture=Q,xt.get(I.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:lt,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let lt=xt.get(I);lt.__webglFramebuffer=Q,lt.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,lt=0){C=I,nt=Q,A=lt;let st=null,rt=!1,zt=!1;if(I){let Ht=xt.get(I);if(Ht.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(P.FRAMEBUFFER,Ht.__webglFramebuffer),F.copy(I.viewport),q.copy(I.scissor),Y=I.scissorTest,at.viewport(F),at.scissor(q),at.setScissorTest(Y),B=-1;return}else if(Ht.__webglFramebuffer===void 0)Ft.setupRenderTarget(I);else if(Ht.__hasExternalTextures)Ft.rebindTextures(I,xt.get(I.texture).__webglTexture,xt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let xe=I.depthTexture;if(Ht.__boundDepthTexture!==xe){if(xe!==null&&xt.has(xe)&&(I.width!==xe.image.width||I.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(zt=!0);let le=xt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(le[Q])?st=le[Q][lt]:st=le[Q],rt=!0):I.samples>0&&Ft.useMultisampledRTT(I)===!1?st=xt.get(I).__webglMultisampledFramebuffer:Array.isArray(le)?st=le[lt]:st=le,F.copy(I.viewport),q.copy(I.scissor),Y=I.scissorTest}else F.copy(kt).multiplyScalar(ht).round(),q.copy(jt).multiplyScalar(ht).round(),Y=ne;if(lt!==0&&(st=k),at.bindFramebuffer(P.FRAMEBUFFER,st)&&at.drawBuffers(I,st),at.viewport(F),at.scissor(q),at.setScissorTest(Y),rt){let Ht=xt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ht.__webglTexture,lt)}else if(zt){let Ht=Q;for(let Yt=0;Yt<I.textures.length;Yt++){let le=xt.get(I.textures[Yt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Yt,le.__webglTexture,lt,Ht)}}else if(I!==null&&lt!==0){let Ht=xt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ht.__webglTexture,lt)}B=-1};function tg(I){let Q=xt.get(I);return(Q.__readFormat!==I.format||Q.__readType!==I.type)&&(Q.__readFormat=I.format,Q.__readType=I.type,Q.__formatReadable=At.textureFormatReadable(I.format),Q.__typeReadable=At.textureTypeReadable(I.type)),Q}this.readRenderTargetPixels=function(I,Q,lt,st,rt,zt,te,Ht=0){if(!(I&&I.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&te!==void 0&&(Yt=Yt[te]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let le=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Yt);try{let xe=I.textures[Ht],Ne=xe.format,re=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ht);let Ie=tg(xe);if(Ie.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-st&&lt>=0&&lt<=I.height-rt&&P.readPixels(Q,lt,st,rt,O.convert(Ne),O.convert(re),zt)}finally{at.bindFramebuffer(P.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(I,Q,lt,st,rt,zt,te,Ht=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=xt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&te!==void 0&&(Yt=Yt[te]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(Q>=0&&Q<=I.width-st&&lt>=0&&lt<=I.height-rt){let le=at.getBoundFramebuffer(P.READ_FRAMEBUFFER);at.bindFramebuffer(P.READ_FRAMEBUFFER,Yt);let xe=I.textures[Ht],Ne=xe.format,re=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ht);let Ie=tg(xe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Mn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Mn),P.bufferData(P.PIXEL_PACK_BUFFER,zt.byteLength,P.STREAM_READ),P.readPixels(Q,lt,st,rt,O.convert(Ne),O.convert(re),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),at.bindFramebuffer(P.READ_FRAMEBUFFER,le);let an=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Tx(P,an,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Mn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,zt),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Mn),P.deleteSync(an),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,lt=0){let st=Math.pow(2,-lt),rt=Math.floor(I.image.width*st),zt=Math.floor(I.image.height*st),te=Q!==null?Q.x:0,Ht=Q!==null?Q.y:0;Ft.setTexture2D(I,0),at.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,lt,0,0,te,Ht,rt,zt),at.unbindTexture()},this.copyTextureToTexture=function(I,Q,lt=null,st=null,rt=0,zt=0){let te,Ht,Yt,le,xe,Ne,re,Ie,Mn,an=I.isCompressedTexture?I.mipmaps[zt]:I.image;if(lt!==null)te=lt.max.x-lt.min.x,Ht=lt.max.y-lt.min.y,Yt=lt.isBox3?lt.max.z-lt.min.z:1,le=lt.min.x,xe=lt.min.y,Ne=lt.isBox3?lt.min.z:0;else{let ze=Math.pow(2,-rt);te=Math.floor(I.width*ze),Ht=Math.floor(I.height*ze),I.isDataArrayTexture?Yt=an.depth:I.isData3DTexture?Yt=Math.floor(an.depth*ze):Yt=1,le=0,xe=0,Ne=0}st!==null?(re=st.x,Ie=st.y,Mn=st.z):(re=0,Ie=0,Mn=0);let en=O.convert(Q.format),ii=O.convert(Q.type),ee;Q.isData3DTexture?(Ft.setTexture3D(Q,0),ee=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ft.setTexture2DArray(Q,0),ee=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(Q,0),ee=P.TEXTURE_2D),at.activeTexture(P.TEXTURE0),at.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),at.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),at.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);let mi=at.getParameter(P.UNPACK_ROW_LENGTH),qe=at.getParameter(P.UNPACK_IMAGE_HEIGHT),Zr=at.getParameter(P.UNPACK_SKIP_PIXELS),si=at.getParameter(P.UNPACK_SKIP_ROWS),hh=at.getParameter(P.UNPACK_SKIP_IMAGES);at.pixelStorei(P.UNPACK_ROW_LENGTH,an.width),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,an.height),at.pixelStorei(P.UNPACK_SKIP_PIXELS,le),at.pixelStorei(P.UNPACK_SKIP_ROWS,xe),at.pixelStorei(P.UNPACK_SKIP_IMAGES,Ne);let yr=I.isDataArrayTexture||I.isData3DTexture,Jr=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let ze=xt.get(I),Xn=xt.get(Q),ns=xt.get(ze.__renderTarget),cn=xt.get(Xn.__renderTarget);at.bindFramebuffer(P.READ_FRAMEBUFFER,ns.__webglFramebuffer),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let Nn=0;Nn<Yt;Nn++)yr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(I).__webglTexture,rt,Ne+Nn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,xt.get(Q).__webglTexture,zt,Mn+Nn)),P.blitFramebuffer(le,xe,le+te,xe+Ht,re,Ie,re+te,Ie+Ht,P.DEPTH_BUFFER_BIT,P.NEAREST);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(rt!==0||I.isRenderTargetTexture||xt.has(I)){let ze=xt.get(I),Xn=xt.get(Q);at.bindFramebuffer(P.READ_FRAMEBUFFER,V),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,J);for(let ns=0;ns<Yt;ns++)yr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,rt,Ne+ns):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ze.__webglTexture,rt),Jr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Xn.__webglTexture,zt,Mn+ns):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Xn.__webglTexture,zt),rt!==0?P.blitFramebuffer(le,xe,le+te,xe+Ht,re,Ie,re+te,Ie+Ht,P.COLOR_BUFFER_BIT,P.NEAREST):Jr?P.copyTexSubImage3D(ee,zt,re,Ie,Mn+ns,le,xe,te,Ht):P.copyTexSubImage2D(ee,zt,re,Ie,le,xe,te,Ht);at.bindFramebuffer(P.READ_FRAMEBUFFER,null),at.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Jr?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(ee,zt,re,Ie,Mn,te,Ht,Yt,en,ii,an.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(ee,zt,re,Ie,Mn,an.width,an.height,Yt,en,an.data):P.texSubImage3D(ee,zt,re,Ie,Mn,te,Ht,Yt,en,ii,an):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,zt,re,Ie,te,Ht,en,ii,an.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,zt,re,Ie,an.width,an.height,en,an.data):P.texSubImage2D(P.TEXTURE_2D,zt,re,Ie,te,Ht,en,ii,an);at.pixelStorei(P.UNPACK_ROW_LENGTH,mi),at.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe),at.pixelStorei(P.UNPACK_SKIP_PIXELS,Zr),at.pixelStorei(P.UNPACK_SKIP_ROWS,si),at.pixelStorei(P.UNPACK_SKIP_IMAGES,hh),zt===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&P.generateMipmap(ee),at.unbindTexture()},this.initRenderTarget=function(I){xt.get(I).__webglFramebuffer===void 0&&Ft.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ft.setTextureCube(I,0):I.isData3DTexture?Ft.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ft.setTexture2DArray(I,0):Ft.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){nt=0,A=0,C=null,at.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Pe._getUnpackColorSpace()}};var Hi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var U=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),Le=(n,t,e)=>n+(t-n)*e,Fe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),ut={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},cm=new Map;function Mf(n,t){let e=n+JSON.stringify(t||{});return cm.has(e)||cm.set(e,new ci({color:n,flatShading:!0,...t})),cm.get(e)}function fi(n,t,e,i,s=0,r=0,o=0,a){let l=new ie(new En(n,t,e),Mf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function p_(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var m_=n=>{let t=new ls(n);return t.colorSpace=Cn,new be({map:t})},g_="#10141c",x_="#ffffff";function Ia(n,t,e,i=g_,s=x_){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),p_(r.getContext("2d"),0,0,r.height,n,i,s),new ie(new qn(t,e),m_(r))}function bf(n){let t=new ie(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function __(){let n=new Map,t=[];return{sign(e,i,s,r=g_,o=x_){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new ie(new qn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())p_(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=m_(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function un(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function wn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var hm=null;function Ki(){if(hm)return hm;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),hm=new ls(n)}function Br(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let d=0;d<n.length;++d){let u=n[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=y_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let g=y_(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function y_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?vi:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Qe(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);a.setComponent(d+f,g,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var XT=new Float64Array(1),YC=new Int32Array(XT.buffer);var ji={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},M_=6,um=20,v_=1.31,$T=-20,qT=36;function YT(n){let t=0,e=0;for(let i of n){for(let s of ji[i].turn||[])t+=s;for(let s of ji[i].climb||[])e+=s}return{h:t,y:e}}function Pa(n,t){if(n.length>=um)return"The track is as long as it can be.";let{h:e,y:i}=YT([...n,t]);return e>v_?"The road points as far left as it can. Turn right first.":e<-v_?"The road points as far right as it can. Turn left first.":i>qT?"That is as high as the road goes. Add a drop first.":i<$T?"That is as low as the road goes. Add a climb first.":""}function us(n){let t=/^made-([0-8])(s?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(Pa(e,i))return null;e.push(i)}return{place:+t[1],storm:!!t[2],pieces:t[3]}}var fm=(n,t,e)=>`made-${n}${t?"s":""}${e.join("")}`;function Sf(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=ji[o].turn?.[a]||0,i+=ji[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function b_(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&ji[r].has||Pa(t,r)||t.push(r)}return t}var Oe={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},E_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},ZT={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},JT={ramps:0,tunnels:0},pm=n=>n==="lesson"?ZT:n==="made"?JT:E_[n],Gn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],KT={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},jT={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function _o(n){let t=jT[n]||"rain",e=Oe[n],i=KT[t],s=e.dim?.6:1,r=(o,a)=>new wt(o).lerp(new wt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new wt(o).lerp(new wt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new wt(e.ground).lerp(new wt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var w_="2027-01-08",dm=9;function QT(n){let t=Math.round((Date.parse(n)-Date.parse(w_))/864e5),e=Math.floor(t/dm),i=r=>{let o=un(wn("places "+r)),a=Object.keys(Oe).slice(0,dm),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%dm]}function kr(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=Gn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=us(n);if(i){let x=un(wn(n+"name")),M=Object.keys(Oe)[i.place],[S,y]=Oe[M].names,w=b=>b[Math.floor(x()*b.length)];return{name:`${w(S)} ${w(y)}`,place:M,layout:"made",old:!1,mirror:!1,storm:i.storm,base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=w_&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=un(wn(n))(),l=Object.keys(Oe).slice(0,s?3:o?9:7),c=r?QT(n):l[Math.floor(a*l.length)],h=un(wn(n+"name")),[f,d]=Oe[c].names,u=x=>x[Math.floor(h()*x.length)],g=`${u(f)} ${u(d)}`,_=Object.keys(E_),p=s?"classic":_[Math.floor(h()*_.length)];return{name:g,place:c,layout:p,old:s,mirror:!1,storm:!s&&h()<.2,base:n}}function oe(n){return Br(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new wt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new Qe(h,3)),a}))}var Kt=(n,t,e,i=7)=>new ei(n,t,e,i),Ge=(n,t,e=8)=>new Ir(n,t,e),Ut=(n,t,e)=>new En(n,t,e),Di=(n,t=0)=>new Ji(n,t),er=(n,t)=>{let e=new Un(n,10,5);return e.scale(1,t/n*2,1),e},S_=(n,t,e,i)=>{let s=new Ir(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},t2=(n,t,e)=>{let i=new Ii([new bt(-n/2,0),new bt(n/2,0),new bt(0,t)]),s=new Zs(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},e2=()=>{let n=new Ii([new bt(-2.1,0),new bt(.2,0),new bt(.2,5.6)]),t=new Zs(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Fs=new be({vertexColors:!0}),Qi=n=>{let t=oe(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Ef={woods:()=>[oe([[Kt(.3,.45,2),7030572,0,1],[Ge(2.7,3.6),2256956,0,3.3],[Ge(2.1,3.2),2918471,0,4.9],[Ge(1.4,2.6),4629589,0,6.4]]),oe([[Kt(.28,.4,2.6),7030572,0,1.3],[new Ji(2.1,0),6989882,0,3.9],[new Ji(1.5,0),9223234,1.1,4.8],[new Ji(1.3,0),5216828,-1.2,3.4]]),oe([[new $n(1.5),9147012,0,.6]])],desert:()=>[oe([[Kt(.55,.65,5,8),4160850,0,2.5],[new Un(.55,8,4),4160850,0,5],[Kt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Kt(.36,.36,1.8),4951388,1.6,3.2],[new Un(.36,7,4),4951388,1.6,4.1],[Kt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Kt(.33,.33,1.3),4951388,-1.35,3.8]]),oe([[Kt(1.9,2.4,3.2,7),11558975,0,1.6],[Kt(1.4,1.75,2.2,7),12875082,.2,4.2],[Kt(1.1,1.3,.7,7),9324084,.2,5.6]]),oe([[new $n(1.6),11888703,0,.5],[new $n(.8),13206614,1.7,.2]])],highlands:()=>[oe([[Kt(.25,.35,1.4),5917252,0,.7],[Ge(2.2,4.2,7),3036240,0,3],[Ge(1.6,3.2,7),3893344,0,4.9],[Ge(.95,2,7),15922943,0,6.2]]),oe([[Ge(2.6,4.6,5),7831708,0,2.3],[Ge(1.15,2,5),16054271,0,3.75]]),oe([[new $n(1.7),9410476,0,.6],[new $n(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Kt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([S_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[oe([...n,...t,[Di(.26),7031340,e(6)-.3,7.45,.2],[Di(.26),7031340,e(6)+.15,7.4,-.25]]),oe([[Di(1.3,1),5085768,0,.7],[Di(1,1),7189070,1.1,.5],[Di(.3),16740241,.3,1.9,.5],[Di(.26),16765788,1.3,1.4,.3],[Di(.26),16740241,-.6,1.5,-.6]]),oe([[new $n(1.4),13218956,0,.4],[new $n(.8),14469538,1.4,.1]])]},city:()=>[oe([[Ut(1.8,.8,1.8),5857656,0,.4],[Kt(.16,.2,2.4,6),5522236,0,1.9],[Di(1.35,1),4164188,0,3.8],[Di(.9,1),5217644,.8,4.5]]),oe([[Kt(.12,.16,6,6),3817560,0,3],[Ut(.5,3.2,1.5),1448492,0,5.2]]),oe([[Ut(3.2,1.1,1.3),5660280,0,.5],[Ut(3.4,.2,1.5),8094882,0,1.1]]),Qi([[Ut(.6,2.7,.12),16727972,0,5.2,.55],[Ut(.6,2.7,.12),3135743,0,5.2,-.55],[Ut(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[oe([[Kt(.26,.42,2.8,6),5980216,0,1.4],[Di(1.9,1),15967936,0,3.9],[Di(1.4,1),16368597,1.4,4.3,.4],[Di(1.35,1),15239854,-1.4,3.6,-.3],[Di(1.1,1),16504803,.1,5.2,-.5]]),oe([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Kt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Ge(.55,1.5,4),9420894,t*1.2,i,e],[Ge(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),oe([[Ut(1,.3,1),10133664,0,.15],[Kt(.2,.26,1.1,6),9080976,0,.8],[Ut(.8,.16,.8),10133664,0,1.4],[Ut(.14,.5,.14),9080976,.27,1.7,.27],[Ut(.14,.5,.14),9080976,-.27,1.7,.27],[Ut(.14,.5,.14),9080976,.27,1.7,-.27],[Ut(.14,.5,.14),9080976,-.27,1.7,-.27],[Ge(.85,.5,4),8225924,0,2.2]]),null,Qi([[Ut(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[oe([[Kt(.16,.4,4.6,6),2826790,0,2.3],[Kt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Kt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Kt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),oe([[Kt(.85,.95,4.6,6),4866896,0,2.3],[Kt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Kt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Kt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),oe([[new $n(1.5),3813432,0,.5],[new $n(.75),4865092,1.6,.2]]),null,Qi([[er(2.5,.14),16734740,.3,.02],[er(1.5,.2),16752688,.5,.03]])],moon:()=>[oe([[new $n(1.7),9277854,0,.7],[new $n(1.05),10725299,1.9,.35,.5],[new $n(.7),7633030,-1.5,.25,.9]]),oe([[Ge(.7,3.4,5),5925532,0,1.6],[Ge(.5,2.3,5),7044272,.8,1,.3,-.35],[Ge(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new $n(.9),7633030,0,.1,.6]]),oe([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Ge(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[er(2.6,.1),5001310,0,.12]]),Qi([[Ge(.3,1.45,5),8381439,0,2.62],[Ge(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Ge(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[oe([[Kt(.34,.75,6.4,7),6967094,0,3.2],[Ge(1,1.3,5),5915184,.4,.5,.3],[er(3.4,1),2323514,0,6.6],[er(2.6,.9),3117128,.7,7.6,.4],[er(1.7,.8),5615694,-.4,8.5,-.3],[Kt(.05,.05,3,4),5216828,2.2,5,.6],[Kt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Kt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),oe([[Kt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[S_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Ge(.24,.9,5),16734794,0,2.7]]),oe([[Ut(1.5,1.1,1.5),10132614,0,.5],[Kt(.55,.62,2.6,8),11184527,.1,2.2],[Ut(1.4,.4,1.4),9145976,.1,3.6],[Ut(1.1,.8,.9),9145976,1.8,.3,.5,.3],[er(.95,.2),6266954,.1,3.82],[er(.8,.16),6266954,1.8,.72,.5]])]},wf={woods:()=>({solid:oe([[Kt(2.1,3.3,13,8),15327954,0,6.5],[Kt(2.5,2.5,.5,8),8016440,0,12.8],[Ge(2.6,3,8),10829871,0,14.6],[Ut(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ut(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ut(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:oe([[Kt(3.4,5,10,8),11031866,0,5],[Kt(2.2,3,6,8),12875082,0,13],[new $n(4.2),11558975,.4,19],[Kt(4.6,6,8,9),12083778,11,4,-3],[Kt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:oe([[Ut(9,4,7),8015412,0,2],[Ut(9.2,.5,7.2),6109734,0,4.1],[t2(10.4,3.6,8.6),15922943,0,4.3],[Ut(1.1,3.4,1.1),7171964,2.8,7,-1],[Ut(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:Qi([[Ut(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ut(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:oe([[Kt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Kt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Kt(2.3,2.3,.4,12),3095116,0,18.4],[Ge(1.7,1.7,12),13184820,0,21.4]]),glow:Qi([[Kt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:oe([[new Fn(13,.35,6,40),8423592,0,17],[Ut(1,19,1),5857656,-4,8.6,1.6,-.42],[Ut(1,19,1),5857656,4,8.6,1.6,.42],[Ut(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ut(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:Qi([[new Fn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ut(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:oe([[Ut(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ut(t,2.4,t),n%2?15852752:15325376,0,e],[Ge(t*1.06,1.3,4),4020840,0,e+1.75],[Ut(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Kt(.1,.16,3,5),14066748,0,18]]),glow:Qi([0,1,2,3].map(n=>[Ut(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:oe([[Ge(4.6,22,6),3090224,0,10.5],[Ge(3.4,14,6),3879484,5.6,6.6,1.5],[Ge(2.8,10,6),2761258,-4.6,4.6,2]]),glow:Qi([[er(7.4,.3),16734740,.6,.1,.6],[Ut(.34,7,.3),16742946,.7,5,3.05,.12],[Ut(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:oe([[new Un(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Kt(6.3,6.6,1.2,14),9146790,0,.4],[new Un(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Kt(3.8,4,1,12),9146790,9.4,.3,1.5],[Kt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Un(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Kt(3,3.2,.9,12),9146790,-8.6,.3,2],[Kt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Kt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ut(2.6,.16,.16),10133942,-3,11.5,-6.5],[Kt(.25,.35,5,6),10133942,12.6,2.5,-5],[Kt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:Qi([...[-2,-1,0,1,2].map(n=>[Ut(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ut(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ut(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Di(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:oe([...[0,1,2,3,4].map(n=>[Ut(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ut(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ut(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ut(4.6,3.4,4.2),10132614,0,16.6],[Ut(5.4,.7,5),11907993,0,18.6],[Ut(1.6,2.4,.3),3095092,0,16.2,2.1],[Kt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Kt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:Qi([[Ge(.5,1.3,6),16752688,-4.6,2.3,12],[Ge(.5,1.3,6),16752688,4.6,2.3,12],[Ut(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},T_=()=>oe([[Ut(1.6,.7,4.6),16250094,0,.3],[Ut(1.7,.2,4.7),3108804,0,.62],[Kt(.07,.09,6.4,5),9071176,0,3.8,.3],[e2(),16777215,0,1]]);function A_(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=un(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new ls(n);r.wrapS=r.wrapT=Er,r.colorSpace=Cn;let o=Object.assign(new ci({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new En(l,c+24,h),d=f.attributes.uv,u=f.attributes.normal;for(let _=0;_<d.count;_++)d.setXY(_,u.getY(_)?.01:d.getX(_)*l/16,u.getY(_)?.01:d.getY(_)*(c+24)/32);f.translate(0,c/2-12,0);let g=_=>Qi([[Ut(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Ut(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Ut(.3,.35,h+.5),_,l/2+.1,c-.6],[Ut(.3,.35,h+.5),_,-l/2-.1,c-.6],[Ut(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(g)}})}var me=8,fn=2,yo=W,mm=200,Zn=(n,t)=>n.bank*Ct(t,-me-1,me+1),R_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function n2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=un(7),s=o=>(o+me)/(me*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new ls(t);return r.wrapS=r.wrapT=Er,r.colorSpace=Cn,r}var nr=n2(),vo=new Pi({color:14673132,metalness:.8,roughness:.38,side:Xe}),Tn=new ci({vertexColors:!0,flatShading:!0}),gm=new be({color:new wt(16767392).multiplyScalar(2.4)});function xm(n,t){let e=new Ue,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Un(760,32,40),r=[],o=new wt,[a,l,c]=n.sky.map(_=>new wt(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let p=h.getY(_);p<110?o.lerpColors(c,l,Ct(p/110,0,1)):o.lerpColors(l,a,Ct((p-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Jt(r,3)),e.add(new ie(s,i(new be({vertexColors:!0,side:On,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new yo(190,115,600),d=new Ci(i(new yi({map:Ki(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Bn,depthWrite:!1})));d.position.copy(f),d.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(d);let u=new ie(new Cr(30,32),i(new be({color:new wt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let _=0;_<(n.clear?0:12);_++){let p=_/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,S=new Ci(i(new yi({map:Ki(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(p)*x,M,Math.cos(p)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let _=[];for(let M=0;M<260;M++){let S=t()*Math.PI*2,y=.25+t()*1.2,w=740;_.push(Math.sin(S)*Math.cos(y)*w,Math.sin(y)*w,Math.cos(S)*Math.cos(y)*w)}let p=new Me;p.setAttribute("position",new Jt(_,3));let x=new Rr(p,i(new qs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let p=_.getContext("2d"),x=un(5);p.beginPath(),p.arc(128,128,120,0,7),p.clip(),p.fillStyle="#2a6fd0",p.fillRect(0,0,256,256);for(let w=0;w<9;w++){p.fillStyle=w%3?"#4fa564":"#c2a765",p.beginPath();let b=x()*256,m=x()*256;for(let v=0;v<9;v++){let L=v/9*6.283,R=14+x()*32;p.lineTo(b+Math.cos(L)*R*1.3,m+Math.sin(L)*R)}p.fill()}p.strokeStyle="rgba(255,255,255,.75)",p.lineCap="round";for(let w=0;w<16;w++){p.lineWidth=3+x()*8;let b=x()*256,m=x()*256;p.beginPath(),p.moveTo(b,m),p.quadraticCurveTo(b+24,m-10,b+30+x()*44,m+4),p.stroke()}let M=p.createRadialGradient(168,96,30,128,128,128);M.addColorStop(0,"rgba(4,6,16,0)"),M.addColorStop(.62,"rgba(4,6,16,.18)"),M.addColorStop(1,"rgba(4,6,16,.94)"),p.fillStyle=M,p.fillRect(0,0,256,256);let S=new ls(_);S.colorSpace=Cn;let y=new Ci(Object.assign(new yi({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));y.position.set(-190,205,610),y.scale.setScalar(150),e.add(y)}if(n.peak){let{x:_,r:p,h:x,color:M,top:S,glow:y}=n.peak,w=.72,b=R=>new wt(R).lerp(c,y?.14:.32),m=(R,D,z,k,V,J=1)=>{let nt=new ie(new ei(D,R,k-z,18,1,!0),i(new be({color:y&&J>1?new wt(V).multiplyScalar(J):b(V),fog:!1})));nt.position.set(_,(z+k)/2-45,590),e.add(nt)},v=y?26:8,L=R=>p+(v-p)*(1-(1-R)**1.7);for(let R=0;R<6;R++)m(L(R/6),L((R+1)/6),x*R/6,x*(R+1)/6,!y&&(R+1)/6>w?S:M);if(y){m(v-1,v-5,x-1,x+3,S,2.4);let R=new Ci(i(new yi({map:Ki(),color:S,fog:!1,transparent:!0,opacity:.55,blending:Bn,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function g(_,p,x,M){let S=[],y=[],w=[],b=[],v=(k,V,J,nt)=>{S.push(Math.sin(k)*J,V,Math.cos(k)*J),y.push(nt.r,nt.g,nt.b)};for(let k=0;k<84;k++){let V=k/84*Math.PI*2,J=V+Math.PI*2/84*(.7+t()*.3),nt=p*(.3+t()**2*.7)-25;v(V,-70,_,M),v(J,-70,_,M),v(J,nt,_,x),v(V,-70,_,M),v(J,nt,_,x),v(V,nt,_,x);for(let A=0;A<9;A++){let C=V+(J-V)*(.12+t()*.76),B=-20+t()*(nt+14);if(B>nt-5)continue;w.push(Math.sin(C)*(_-3),B,Math.cos(C)*(_-3));let H=new wt(t()<.7?16765066:t()<.5?8378623:16748496);b.push(H.r,H.g,H.b)}}let L=new Me;L.setAttribute("position",new Jt(S,3)),L.setAttribute("color",new Jt(y,3));let R=new ie(L,i(new be({vertexColors:!0,fog:!1,side:Xe})));R.frustumCulled=!1,e.add(R);let D=new Me;D.setAttribute("position",new Jt(w,3)),D.setAttribute("color",new Jt(b,3));let z=new Rr(D,i(new qs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));z.frustumCulled=!1,e.add(z)}return n.hills.forEach((_,p)=>{let x=660-p*55,M=96,S=[],y=[],w=new wt(_).lerp(c,[.5,.28,.08][p]),b=n.patchName==="ice"?new wt(16180978).lerp(c,[.35,.2,.05][p]):null,m=(n.tall||[150,100,55])[p],v=[];if(n.skyline)return g(x,m,w,w.clone().lerp(c,.3));for(let D=0;D<M;D++)v.push((D%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(D*.37+p*2)));for(let D=0;D<M;D++){let z=D/M*Math.PI*2,k=(D+1)/M*Math.PI*2,V=v[D],J=v[(D+1)%M],nt=(F,q)=>[Math.sin(F)*x,q,Math.cos(F)*x],A=(F,q)=>F.forEach((Y,Z)=>{S.push(...Y),y.push(q[Z].r,q[Z].g,q[Z].b)}),C=w.clone().lerp(c,.35);A([nt(z,-70),nt(k,-70),nt(k,J-25)],[C,C,w]),A([nt(z,-70),nt(k,J-25),nt(z,V-25)],[C,w,w]);let B=v[(D+M-1)%M],H=k-z;if(b&&V>m*.62&&V>=B&&V>=J){let F=(q,Y)=>[Math.sin(q)*(x-2),Y,Math.cos(q)*(x-2)];A([F(z,V-25),F(z-H*.55,V+(B-V)*.55-25),F(z+H*.55,V+(J-V)*.55-25)],[b,b,b])}}let L=new Me;L.setAttribute("position",new Jt(S,3)),L.setAttribute("color",new Jt(y,3));let R=new ie(L,i(new be({vertexColors:!0,fog:!1,side:Xe})));R.frustumCulled=!1,e.add(R)}),e}function i2(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([gm,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new W;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let d=h.material.color,u=f.attributes.position.count,g=new Float32Array(u*3);for(let p=0;p<u;p++)g.set([d.r,d.g,d.b],p*3);f.setAttribute("color",new Qe(g,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let d=new ie(Br(f),Tn);d.castShadow=!0,h.add(d),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),d=f.id+"|"+h.material.id;c.has(d)||c.set(d,{into:f,material:h.material,list:[]}),c.get(d).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:d}of c.values())h.add(new ie(Br(d),f)),d.forEach(u=>u.dispose())}function _m(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==nr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function C_(n,t){let e=[new yo(0,0,-60),new yo(0,0,0),new yo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function I_(n){let{out:t,h:e}=Sf(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new yo(...r))}var P_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},L_=391;function D_(n){let{base:t,layout:e,mirror:i,pieces:s}=kr(n);if(s)return I_(s);let r=un(wn(t));for(let o=0;o<L_;o++)r();return P_(C_(r,pm(e)),i)}function N_(n,t,e){_m(n,e);let i=new Ue,s=new Ue;i.add(s),n.add(i);let r=new Map,o=(O,G=i)=>{let X=(G===s?"x":"w")+Math.floor(O/mm);if(!r.has(X)){let et=new Ue;et.userData.z=(Math.floor(O/mm)+.5)*mm,G.add(et),r.set(X,et)}return r.get(X)},{name:a,place:l,layout:c,old:h,mirror:f,storm:d,base:u,pieces:g}=kr(t),_=d?_o(l):Oe[l],p=pm(c),x=un(wn(u)),M=un(wn(u+"scenery")),S=un(wn(u+"features"));for(let O=0;O<L_;O++)x();let y=xm(_,M);n.add(y),n.fog=new io(_.fog,_.haze||.0023);let w=g?I_(g):P_(C_(x,p),f),b=new _a(w,!1,"centripetal"),m=Math.floor(b.getLength()/fn),v=[];for(let O=0;O<=m;O++){let G=O/m,X=b.getPointAt(G),et=b.getTangentAt(G).setY(0).normalize();v.push({pos:X,t:et,r:new yo(et.z,0,-et.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<m-3;O++)v[O].curve=Fe(Math.atan2(v[O-3].t.x,v[O-3].t.z),Math.atan2(v[O+3].t.x,v[O+3].t.z))/(6*fn);let L=24,R=m-40,D=R-L,z=O=>Math.floor(L+D*O);for(let O=0;O<6&&!p.plain&&!g;O++){let G=z(.08+O*.15+x()*.05);for(let X=G;X<G+30;X++)v[X]&&(v[X].patch=!0)}for(let O=0;O<p.ramps;O++){let G=z(.14+O*.9/p.ramps+x()*.03);for(let X=0;X<8;X++)v[G+X].lift=2.6*(X+1)/8}let k=[],V=O=>{let G=0,X=1/0;return v.forEach((et,j)=>{let Mt=(et.pos.x-O.x)**2+(et.pos.z-O.z)**2;Mt<X&&(X=Mt,G=j)}),G};[...g||""].forEach((O,G)=>{let X=ji[O].has,et=X&&V(w[2+G*3]),j=X&&V(w[5+G*3]),Mt=Math.round((et+j)/2);if(X==="ramp")for(let yt=0;yt<8;yt++)v[Mt+yt].lift=2.6*(yt+1)/8;if(X==="patch")for(let yt=et+12;yt<j-12;yt++)v[yt].patch=!0;if(X==="tunnel"){k.push({a:et+14,b:j-12});for(let yt=et+14;yt<=j-12;yt++)v[yt].tunnel=!0}}),v.forEach(O=>O.y=O.pos.y+O.lift);let J=O=>v.slice(O-12,O+12).every(G=>!G.lift&&!G.tunnel),nt=[1,2,3,4].map(O=>{let G=z(O/5)+10;for(let X=0;g&&X<90;X++){if(J(G+X))return G+X;if(J(G-X))return G-X}return G});for(let O=0;O<60&&!h&&k.length<p.tunnels;O++){let G=z(.07+S()*.8),X=G+34+Math.floor(S()*26);if(!(X>R-40||nt.some(et=>et>G-10&&et<X+10)||k.some(et=>G<et.b+70&&X>et.a-70))&&!v.slice(G-14,X+20).some(et=>et.lift||Math.abs(et.curve)>.02)){k.push({a:G,b:X});for(let et=G;et<=X;et++)v[et].tunnel=!0}}let A=(O,G=0)=>k.some(X=>O>X.a-G&&O<X.b+G),C=[];if(_.river)for(let O=0;O<4;O++){let G=z(.03+O*.24+S()*.05);C.push({from:G,to:Math.min(m-4,G+70+Math.floor(S()*70)),side:S()<.5?1:-1})}let B=(O,G,X)=>X>12&&X<24&&C.some(et=>et.side===G&&O>et.from-3&&O<et.to+3),H=(O,G)=>O.map((X,et)=>{let j=0,Mt=0;for(let yt=Math.max(0,et-G);yt<=Math.min(m,et+G);yt++)j+=O[yt],Mt++;return j/Mt}),F=H(v.map(O=>O.curve),8).map((O,G)=>v.slice(Math.max(0,G-6),G+12).some(X=>X.lift)||G<L+10?0:Ct(-O*6.5,-.12,.12));H(F,5).forEach((O,G)=>v[G].bank=O);let q=(O,G,X,et,j,Mt,yt,Tt=!0,Wt=0,Ce=m)=>{let bn=[],vs=[],zs=[],Ms=new wt,_r=yt===nr;for(let ge=Wt;ge<Ce;ge++){let rn=v[ge],on=v[ge+1],pn=(ti,bs,Ho)=>[ti.pos.x+ti.r.x*bs,(Mt&&!(on.lift<rn.lift)?ti.y:ti.pos.y)+Zn(ti,bs)+Ho,ti.pos.z+ti.r.z*bs],vn=[pn(rn,O,X),pn(rn,G,et),pn(on,G,et),pn(rn,O,X),pn(on,G,et),pn(on,O,X)];Ms.set(j(ge));for(let ti of vn)bn.push(...ti),vs.push(Ms.r,Ms.g,Ms.b);let Dn=ge*fn/(me*2),Ai=(ge+1)*fn/(me*2);zs.push(0,Dn,1,Dn,1,Ai,0,Dn,1,Ai,0,Ai)}let es=new Me;es.setAttribute("position",new Jt(bn,3)),es.setAttribute("color",new Jt(vs,3)),es.setAttribute("uv",new Jt(zs,2)),es.computeVertexNormals();let fe=new ie(es,yt?.isMaterial?yt:Object.assign(new ci({vertexColors:!0,side:Xe,map:_r?nr:null}),{userData:{own:!_r}}));_r&&(fe.material.userData.own=!0),fe.receiveShadow=Tt,fe.frustumCulled=!1,i.add(fe)},Y=_.storm==="rain"?Object.assign(new Pi({vertexColors:!0,side:Xe,map:nr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,Z=O=>Y?new wt(O).multiplyScalar(.62):O;q(me,-me,0,0,O=>Z(v[O].lift?4033535:v[O].patch?_.patch:_.road),!0,Y||nr),q(.16,-.16,.03,.03,O=>O%6<3&&!v[O].patch&&!v[O].lift?16774872:v[O].patch?_.patch:_.road,!0);for(let O of[-1,1]){let G=(et,j,Mt,yt,Tt,Wt=!0)=>O>0?q(j,et,yt,Mt,Tt,Wt):q(-et,-j,Mt,yt,Tt,Wt);G(me-.5,me-.2,.035,.035,et=>v[et].patch?_.patch:15922423);let X=et=>et%2?16250094:14689836;G(me-.05,me+.2,.02,.18,X),G(me+.2,me+.62,.18,.18,X),G(me+.62,me+.82,.18,0,X),G(me+.82,me+1.3,-.02,-.02,()=>3948359),G(me+1.3,26,-.05,-3,()=>_.ground,!1),G(26,80,-3,-28,()=>_.ground,!1),G(80,130,-28,-52,()=>_.ground,!1);for(let[et,j]of[[.42,.62],[.74,.94]])q(O*(me+.98),O*(me+.98),et,j,()=>16777215,!0,vo,!1)}let it=_.sea&&Object.assign(new lo({color:_.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),ct=new ie(new qn(6e3,6e3),it||Mf(_.ground));ct.rotation.x=-Math.PI/2,ct.position.set(0,_.sea?_.sea.y:-58,1200),ct.userData.keep=!0,i.add(ct);let Et=O=>Object.assign(new be({color:new wt(_.river.color).multiplyScalar(_.river.glow*O),side:Xe}),{userData:{own:!0}});for(let{from:O,to:G,side:X}of C){let et=j=>-.05-(j-me-1.3)/16.7*2.95;q(X*14.5,X*21.5,et(14.5)+.06,et(21.5)+.06,()=>16777215,!1,Et(.55),!1,O,G),q(X*16,X*20,et(16)+.1,et(20)+.1,()=>16777215,!1,Et(1),!1,O,G)}for(let{a:O,b:G}of k){for(let fe of[-1,1])q(fe*(me+.8),fe*10.6,.01,.01,()=>4870504,!1,null,!0,O,G);let X=12,et=[],j=[],Mt=new wt,yt=(fe,ge,rn,on,pn,vn=0)=>{let Dn=v[fe],Ai=ge/X*Math.PI,ti=Math.cos(Ai)*(rn+vn),bs=Dn.pos.y+pn+Math.sin(Ai)*(on+vn);return[Dn.pos.x+Dn.r.x*ti,bs,Dn.pos.z+Dn.r.z*ti]},Tt=(fe,ge,rn,on,pn)=>{et.push(...fe,...ge,...rn,...fe,...rn,...on),Mt.set(pn);for(let vn=0;vn<6;vn++)j.push(Mt.r,Mt.g,Mt.b)},Wt=Array.from({length:G-O+3},()=>Array.from({length:X+1},()=>S()*2.6)),Ce=new wt(_.ground).multiplyScalar(_.dim?1.25:.82),bn=Ce.clone().multiplyScalar(.86);for(let fe=O;fe<G;fe+=2)for(let ge=0;ge<X;ge++){let rn=Math.min(G,fe+2),on=fe-O,pn=rn-O;Tt(yt(fe,ge,10.4,9.5,-1.2),yt(fe,ge+1,10.4,9.5,-1.2),yt(rn,ge+1,10.4,9.5,-1.2),yt(rn,ge,10.4,9.5,-1.2),on/2%6<1?9147832:5857919),Tt(yt(fe,ge,16,14.5,-4,Wt[on][ge]),yt(fe,ge+1,16,14.5,-4,Wt[on][ge+1]),yt(rn,ge+1,16,14.5,-4,Wt[pn][ge+1]),yt(rn,ge,16,14.5,-4,Wt[pn][ge]),(on/2+ge)%2?Ce:bn)}for(let fe of[O,G])for(let ge=0;ge<X;ge++)Tt(yt(fe,ge,10.4,9.5,-1.2),yt(fe,ge+1,10.4,9.5,-1.2),yt(fe,ge+1,16,14.5,-4,Wt[fe-O][ge+1]),yt(fe,ge,16,14.5,-4,Wt[fe-O][ge]),4870248);let vs=new Me;vs.setAttribute("position",new Jt(et,3)),vs.setAttribute("color",new Jt(j,3)),vs.computeVertexNormals();let zs=new ie(vs,Object.assign(new ci({vertexColors:!0,side:Xe}),{userData:{own:!0}}));zs.castShadow=!0,i.add(zs);let Ms=[],_r=(fe,ge,rn,on,pn)=>{let vn=(Ho,kd)=>yt(Ho,kd,pn,pn-.9,-1.2),Dn=vn(fe,ge),Ai=vn(fe,on),ti=vn(rn,on),bs=vn(rn,ge);Ms.push(...Dn,...Ai,...ti,...Dn,...ti,...bs)};for(let fe=O;fe<G;fe+=2)for(let[ge,rn]of[[2.6,2.7],[X-2.7,X-2.6]])_r(fe,ge,Math.min(G,fe+2),rn,10.25);for(let fe of[O,G]){let ge=v[fe],rn=fe===O?-.08:.08;for(let on=0;on<X;on++){let pn=Dn=>(Dn[0]+=ge.t.x*rn,Dn[2]+=ge.t.z*rn,Dn),vn=[yt(fe,on,10.4,9.5,-1.2),yt(fe,on+1,10.4,9.5,-1.2),yt(fe,on+1,10.8,9.9,-1.2),yt(fe,on,10.8,9.9,-1.2)].map(pn);Ms.push(...vn[0],...vn[1],...vn[2],...vn[0],...vn[2],...vn[3])}}let es=new Me;es.setAttribute("position",new Jt(Ms,3)),i.add(new ie(es,Object.assign(new be({color:new wt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Xe}),{userData:{own:!0}})))}let ht=new Ye,St=(O,G,X,{parent:et=i,shadow:j=!1}={})=>{let Mt=new Map;for(let yt of X){let Tt=o(yt.v.z,et);Mt.has(Tt)||Mt.set(Tt,[]),Mt.get(Tt).push(yt)}for(let[yt,Tt]of Mt){let Wt=new li(O,G,Tt.length);Tt.forEach((Ce,bn)=>{ht.position.copy(Ce.v),ht.rotation.set(0,Ce.rot||0,0),ht.scale.setScalar(Ce.sc||1),ht.updateMatrix(),Wt.setMatrixAt(bn,ht.matrix)}),Wt.castShadow=j,Wt.computeBoundingSphere(),yt.add(Wt)}},Gt=(O,G,X)=>O.pos.y+Zn(O,X*Math.min(G,me+1))-(G<26?.05+(G-me-1.3)/16.7*2.95:G<80?3+(G-26)/54*25:28+(G-80)/50*24),kt=(O,G=me+5)=>v.every((X,et)=>et%4||(X.pos.x-O.x)**2+(X.pos.z-O.z)**2>(X.tunnel?Math.max(G,21):G)**2),jt=O=>!_.sea||O.y>_.sea.y+1.5,ne=[];for(let O=0;O<m;O+=3)for(let G of[-1,1]){if(x()<.25)continue;let X=13+x()*40,et=v[O],j=et.pos.clone().addScaledVector(et.r,G*X);if(!kt(j))continue;j.y=Gt(et,X,G);let Mt={v:j,sc:.7+x()*.8,rot:x()*7};jt(j)&&!B(O,G,X)&&ne.push(Mt)}let[gt,Pt,Lt,Vt,Ot]=Ef[l](),ce=ne.filter((O,G)=>G%5);St(gt,Tn,ce.filter((O,G)=>G%3),{shadow:!0}),St(Pt,Tn,ce.filter((O,G)=>!(G%3)),{shadow:!0}),St(Lt,Tn,ne.filter((O,G)=>!(G%5))),Vt&&St(Vt,Fs,ce.filter((O,G)=>!(G%3))),Ot&&St(Ot,Fs,ne.filter((O,G)=>!(G%5)));let $t=[];for(let O=0;O<m;O+=2)for(let G of[-1,1]){let X=34+M()*60,et=v[O],j=et.pos.clone().addScaledVector(et.r,G*X).addScaledVector(et.t,M()*4);if(!kt(j))continue;j.y=Gt(et,X,G);let Mt={v:j,sc:.9+M()*1.1,rot:M()*7};jt(j)&&!_.towers&&$t.push(Mt)}if(St(gt,Tn,$t.filter((O,G)=>G%3),{parent:s}),St(Pt,Tn,$t.filter((O,G)=>!(G%3)),{parent:s}),Vt&&St(Vt,Fs,$t.filter((O,G)=>!(G%3)),{parent:s}),_.towers){let O=[[],[],[]],G=et=>Math.min(...v.map((j,Mt)=>Mt%3?1/0:Math.hypot(j.pos.x-et.x,j.pos.z-et.z))),X=[];for(let et=4;et<m;et+=9)for(let j of[-1,1])for(let Mt of[25,48,72]){let yt=v[et],Tt=Mt+S()*9,Wt=yt.pos.clone().addScaledVector(yt.r,j*Tt);if(S()<.12||G(Wt)<21||X.some(bn=>(bn.x-Wt.x)**2+(bn.z-Wt.z)**2<400))continue;Wt.y=Gt(yt,Tt,j),X.push(Wt);let Ce=Mt===25?S()<.75?0:1:Math.floor(S()*3);O[Ce].push({v:Wt,rot:Math.atan2(yt.t.x,yt.t.z),tone:Math.floor(S()*3),far:Mt>60})}A_().forEach(({geo:et,material:j,frames:Mt},yt)=>{St(et,j,O[yt].filter(Tt=>!Tt.far)),St(et,j,O[yt].filter(Tt=>Tt.far),{parent:s}),Mt.forEach((Tt,Wt)=>St(Tt,Fs,O[yt].filter(Ce=>Ce.tone===Wt)))})}let Qt=wf[l](),ye=[];for(let O=0;O<24&&ye.length<3;O++){let G=z(.06+O%3*.3+S()*.24),X=S()<.5?1:-1,et=v[G],j=Qt.off+S()*6,Mt=et.pos.clone().addScaledVector(et.r,X*j);Mt.y=Gt(et,j,X)-.6,!(!kt(Mt,Qt.off-12)||!jt(Mt)||ye.some(yt=>yt.v.distanceTo(Mt)<250))&&ye.push({v:Mt,rot:Math.atan2(-et.r.x*X,-et.r.z*X),sc:Qt.grow||1})}if(St(Qt.solid,Tn,ye,{shadow:!0}),Qt.glow&&St(Qt.glow,Fs,ye),_.sea){let O=[];for(let G=10;G<m;G+=26)for(let X of[-1,1]){let et=v[G],j=et.pos.clone().addScaledVector(et.r,X*(105+S()*90));j.y=_.sea.y;let Mt={v:j,rot:S()*7,sc:1.2+S()*1.4};kt(j,95)&&O.push(Mt)}St(T_(),Tn,O)}let Re=[];for(let O=0;O<m;O+=2)for(let G of[-1,1]){let X=me+2.4+M()*5,et=v[O],j=et.pos.clone().addScaledVector(et.r,G*X).addScaledVector(et.t,M()*4);j.y=Gt(et,X,G);let Mt={v:j,sc:.22+M()*.3,rot:M()*7};!A(O,3)&&!B(O,G,X)&&Re.push(Mt)}St(oe([[Ge(.9,1.6,5),_.tuft[0],0,.7],[Ge(.7,1.1,5),_.tuft[1],.7,.5]]),Tn,Re,{parent:s});let P=[],vt=[],ot=[];for(let O=8;O<m-4;O+=15){if(A(O,2))continue;let G=v[O],X=O/15%2<1?1:-1,et=Math.atan2(G.t.x,G.t.z)+(X>0?0:Math.PI),j=G.pos.clone().addScaledVector(G.r,X*(me+2.1));j.y=G.y-G.lift+Zn(G,X*(me+1))-.1,P.push([O,X,3]),vt.push({v:j,rot:et}),ot.push({v:j.clone().addScaledVector(G.r,-X*1.7).add(new yo(0,6.35,0)),rot:et})}St(oe([[Kt(.1,.16,6.5,6),4870236,0,3.25],[Ut(1.9,.1,.1),4870236,-.9,6.5],[Ut(.66,.12,.36),2895928,-1.7,6.46]]),Tn,vt),St(Ut(.5,.07,.26),gm,ot);let At=[];for(let O=0;O<=m;O+=2)for(let G of[-1,1]){let X=v[O],et=X.pos.clone().addScaledVector(X.r,G*(me+1.04));et.y=(O&&v[O-1].lift>X.lift?X.pos.y:X.y)+Zn(X,G*(me+1))+.42,At.push({v:et,rot:Math.atan2(X.t.x,X.t.z)})}St(Ut(.12,1.06,.16),Mf(5660009),At);let at=__(),Bt=(O,G,X,et=7.6)=>{let j=v[O],Mt=new Ue,yt=me+1.7;P.push([O,1,3],[O,-1,3]);for(let Wt of[-yt,yt])fi(.55,et+3,.55,5857648,Wt,(et-3)/2,0,Mt),fi(1.2,.5,1.2,2764600,Wt,.1,0,Mt);for(let Wt of[et-.2,et+2.1])fi(yt*2+.55,.22,.3,5857648,0,Wt,.12,Mt);for(let Wt=-yt+1.2;Wt<yt-1;Wt+=2.4){let Ce=fi(.12,2.6,.12,7634317,Wt,et+.95,.2,Mt);Ce.rotation.z=Math.round(Wt/2.4)%2?.75:-.75}let Tt=at.sign(G,me*2-1,2.1,"#11141d","#ffffff");Tt.position.set(0,et+.95,-.14),Tt.rotation.y=Math.PI,Mt.add(Tt),fi(me*2-.7,.22,.12,X,0,et+2,-.14,Mt),fi(me*2-.7,.22,.12,X,0,et-.1,-.14,Mt);for(let Wt of[-6,-2,2,6]){let Ce=new ie(new En(.5,.14,.2),gm);Ce.position.set(Wt,et-.38,-.1),Mt.add(Ce)}Mt.position.set(j.pos.x,j.y,j.pos.z),Mt.lookAt(Mt.position.clone().add(j.t)),i.add(Mt)};for(let O=150,G=0;O<m-60;O+=190,G++){if(v[O].lift||A(O,8)||nt.some(j=>Math.abs(j-O)<30))continue;let[X,et]=R_[G%R_.length];Bt(O,X,et)}let xt=[],Ft=[L+6,L+20,R-20,R-6];for(let O of Ft)for(let G of[-1,1]){let X=v[O],et=new Ue;P.push([O,G,8]);for(let Mt=0;Mt<5;Mt++)fi(1.7,1+Mt*.8,14,Mt%2?10134453:8555680,G*Mt*1.7,(1+Mt*.8)/2,0,et);for(let Mt of[-7,0,7])fi(.22,9,.22,5857648,G*8.2,4.5,Mt,et);let j=fi(7.6,.24,15,O<L+14?4033535:15025467,G*5,9,0,et);j.rotation.z=G*.12,et.position.copy(X.pos).addScaledVector(X.r,G*(me+3.6)),et.position.y-=1,et.rotation.y=Math.atan2(X.t.x,X.t.z),i.add(et);for(let Mt=0;Mt<3;Mt++)for(let yt=-6;yt<=6;yt+=1.5){let Tt=X.pos.clone().addScaledVector(X.r,G*(me+3.6+Mt*2)).addScaledVector(X.t,yt+x()*.5);Tt.y=X.pos.y+1+Mt,xt.push({v:Tt,sc:1,rot:x()*7,row:Mt})}}let N=[15025467,4033535,15906852,15922423].map(O=>oe([[Ut(.36,.48,.24),O,0,.24],[new Ji(.15,0),13209446,0,.64]])),T=[];for(let O of Ft)for(let G of[-1,1])for(let X=0;X<5;X++)for(let et=-6.6;et<=6.6;et+=.8){if(M()<.25)continue;let j=v[O],Mt=j.pos.clone().addScaledVector(j.r,G*(me+3.6+X*1.7)).addScaledVector(j.t,et);Mt.y=j.pos.y+X*.8,T.push({v:Mt,rot:Math.atan2(j.t.x,j.t.z),shirt:Math.floor(M()*4)})}N.forEach((O,G)=>St(O,Tn,T.filter(X=>X.shirt===G),{parent:G<2?i:s}));let tt=[],_t=[];for(let O=30;O<m-30;O+=4){let G=v[O];if(Math.abs(G.curve)<.014||A(O,4))continue;let X=G.curve>0?-1:1,et=G.pos.clone().addScaledVector(G.r,X*(me+2.4));et.y=G.y+Zn(G,X*(me+1))-.2,tt.push({v:et}),P.push([O,X,3]),O%12<4&&_t.push({i:O,outside:X})}let ft=()=>{let O=new Fn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};St(oe([[ft(),1513759,0,.25],[ft(),15264752,0,.72],[ft(),1513759,0,1.19]]),Tn,tt,{shadow:!0});for(let{i:O,outside:G}of _t){let X=v[O],et=at.sign(X.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");et.position.copy(X.pos).addScaledVector(X.r,G*(me+3.3)),et.position.y+=2.2+Zn(X,G*(me+1)),et.rotation.y=Math.atan2(X.t.x,X.t.z)+Math.PI,i.add(et)}let It=[Hi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,G=0;O<R-10;O+=85,G++){if(A(O,6))continue;let X=v[O],et=G%2?1:-1,j=new Ue;fi(.3,4,.3,2764600,-4,2,0,j),fi(.3,4,.3,2764600,4,2,0,j);let Mt=at.sign(It[G%It.length],10,2.8);Mt.position.set(0,5.2,-.02),Mt.rotation.y=Math.PI,j.add(Mt),fi(10.2,3,.1,2764600,0,5.2,.07,j),j.position.copy(X.pos).addScaledVector(X.r,et*(me+7)),j.position.y-=1.2,j.lookAt(j.position.clone().add(X.t)),i.add(j),P.push([O,et,5])}Bt(L,Hi.gameName.toUpperCase(),"#3d8bff"),nt.forEach((O,G)=>Bt(O,"CHECKPOINT "+(G+1),"#ff7a1a")),Bt(R,"FINISH","#3d8bff");let Dt=(O,G,X,et)=>{let j=v[G];O.position.copy(j.pos).addScaledVector(j.r,X),O.position.y=Math.max(j.y,v[G+2].y)+Zn(j,X)+et,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(j.t.x,j.t.z),Math.atan(j.bank)),i.add(O)},dt=new Ii([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new bt(...O))),pt=[],Nt=Object.assign(new be({color:new wt(3528447).multiplyScalar(2.4),side:Xe}),{userData:{own:!0}});for(let O=0;O<9;O++){let G=z(.05+O*.105+x()*.03),X=v[G];if(X.lift||v[G+6].lift)continue;let et=Ct(X.curve*260,-4,4),j=new Ue;for(let Mt=0;Mt<3;Mt++){let yt=new ie(new ao(dt),Nt);yt.rotation.x=Math.PI/2,yt.position.z=Mt*2-2,j.add(yt)}Dt(j,G,et,.12),pt.push({i:G,x:j.position.x,z:j.position.z})}let Zt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(G=>[Ut(.4,.42,.2),G%2?16250094:14689836,-1+G*.4,O,0])),$=[-1,1].flatMap(O=>[[Ut(.14,1.55,.14),2764600,O,.78,.14],[Ut(.3,.1,.8),2764600,O,.05,.14],[Ut(.22,.22,.22),16757279,O,1.66,.14]]),mt=[],Rt=oe([...Zt,...$]);for(let O=0;O<10&&!p.plain;O++){let G=z(.1+O*.088+x()*.02),X=v[G];if(v.slice(G-25,G+8).some(Mt=>Mt.lift||Mt.tunnel)||nt.some(Mt=>Math.abs(Mt-G)<8))continue;let et=(X.curve>0?-1:X.curve<0||x()<.5?1:-1)*(2.5+x()*3),j=new ie(Rt,Tn);j.castShadow=!0,j.position.copy(X.pos).addScaledVector(X.r,et),j.position.y=X.y+Zn(X,et),j.rotation.y=Math.atan2(X.t.x,X.t.z),j.userData.moving=!0,i.add(j),mt.push({i:G,x:j.position.x,z:j.position.z,y:j.position.y,off:et,mesh:j})}return at.paint(),i2(i,o,[Nt,at.surface]),{id:t,name:a,layout:c,S:v,n:m,start:L,finish:R,cps:nt,pads:pt,hazards:mt,tunnels:k,biome:_,biomeName:l,mirror:f,wet:Y,beside:P,world:i,sky:y,extra:s,slices:[...r.values()]}}var Tf=[0,45,85,125,165,205],U_=Math.PI*.75,s2=Math.PI*2.25;function Af(n){let t=1;for(;t<Tf.length&&n>=Tf[t];)t++;let e=Tf[t-1],i=Tf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function F_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Af(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,d=s/2,u=Math.min(i,s)/2-9,g=p=>U_+(s2-U_)*p;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,d,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let p=0;p<30;p++){let x=p/30,M=x<r;t.beginPath(),t.arc(f,d,u,g(x),g(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=g(r);return t.beginPath(),t.moveTo(f+Math.cos(_)*u*.68,d+Math.sin(_)*u*.68),t.lineTo(f+Math.cos(_)*(u+5),d+Math.sin(_)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var ym=.621371,r2=3.28084,o2=()=>/-(US|GB|LR)$/i.test(navigator.language||""),ir=ut.get("miles")??o2(),O_=()=>ir;function B_(n){ir=n,ut.set("miles",n)}var vm=()=>ir?"mph":"km/h",Mm=n=>n*(ir?ym:1),sr=n=>`${Math.round(Mm(n))} ${vm()}`,ts=(n,t=1)=>`${(n*(ir?ym:1)).toFixed(t)} ${ir?"miles":"km"}`,Mo=n=>ir?`${+(n*ym).toFixed(n<50?1:0)} miles`:`${n} km`,zr=(n,t=1)=>`${Math.round(n*(ir?r2:1)/t)*t} ${ir?"ft":"m"}`;var bm=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,yc=["","Bronze","Silver","Gold"],a2=["","\u{1F949}","\u{1F948}","\u{1F947}"],Rf=3528447,l2=11889663,c2=16761375,Sm={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:bm},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:sr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>zr(n)}},vc=(n,t)=>t==null||!t?0:n.medals.filter(e=>Sm[n.kind].low?t<=e:t>=e).length;function k_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(F,q)=>[Math.sin(F)*q,Math.cos(F)*q],h=(F,q,Y,Z)=>Array.from({length:Z},(it,ct)=>c(q+(Y-q)*(ct+1)/Z,F)),f=(F,q,Y,Z)=>Array.from({length:Z},(it,ct)=>c(s[F],q+(Y-q)*(ct+1)/Z));function d(F,q,Y){let Z=[],it=F;for(let ct=0;ct<Y;ct++){it+=.2;let Et=c(it,q);for(let ht=0;ht<40;ht++){let[St,Gt]=c(it+t.random()*.06,q+(ct%2?1:-1)*(12+t.random()*34));if(r(St,Gt,9)){Et=[St,Gt];break}}Z.push(Et)}return Z}let u=t.trials({arc:h,spoke:f,wild:d,ring:e,S:s,TURN:l}).map((F,q)=>({id:`trial${q}`,kind:"trial",...F}));for(let F of u){let[q,Y]=F.route[0],[Z,it]=F.from,ct=Math.atan2(q-Z,Y-it),Et=[Z,it];t:for(let ht=0;ht<60;ht+=4)for(let St of F.open?[0,6,-6]:[i+4.5,-i-4.5]){let Gt=Z-Math.sin(ct)*ht+Math.cos(ct)*St,kt=it-Math.cos(ct)*ht-Math.sin(ct)*St;if(r(Gt,kt,5)){Et=[Gt,kt];break t}}[F.px,F.pz]=Et,F.h=Math.atan2(q-F.px,Y-F.pz),F.x=F.px-Math.sin(F.h)*14,F.z=F.pz-Math.cos(F.h)*14}t.zones.forEach(([F,q,Y=e],Z)=>{let[it,ct]=c(F-34/Y,Y);u.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:F,to:q,r:Y,x:it,z:ct,h:F-34/Y+Math.PI/2});for(let Et of[-i+.5,i-.5])o(Array.from({length:21},(ht,St)=>c(F+(q-F)*St/20,Y+Et)),.4,.07,l2);for(let Et of[F,q])p("DRIFT ZONE",...c(Et,Y),Et+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((F,q)=>{let[Y,Z]=c(F.a,40);u.push({id:`trap${q}`,kind:"trap",name:t.trapNames[q],medals:[190,225,245],x:Y,z:Z,h:F.a})});{let F=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:F.x-Math.sin(F.dir)*70,z:F.z-Math.cos(F.dir)*70,h:F.dir})}let g=F=>Object.assign(F,{userData:{own:!0}}),_=(F,q=1)=>g(new be({color:new wt(F).multiplyScalar(1.6),transparent:q<1,opacity:q,depthWrite:q>=1,side:Xe}));function p(F,q,Y,Z,it,ct,Et,ht){let St=new Ue,Gt=t.steel,kt=it/2-.3;for(let ne of[-kt,kt]){let gt=new ie(new En(ht?.5:.16,ct,ht?.5:.16),Gt);gt.position.set(ne,ct/2,0),St.add(gt)}let jt=Ia(F,it,ht?2:1.1,"#11141d",Et);jt.position.y=ct,St.add(bf(jt)),St.position.set(q,0,Y),St.rotation.y=Z+Math.PI,n.add(St)}let x=new Wl(3.1,4,36),M=new ei(.5,.5,26,8,1,!0),S=_(Rf),y=_(Rf,.2);for(let F of u)if(F.kind==="trial"){let q=new ie(x,S),Y=new ie(M,y);q.rotation.x=-Math.PI/2,q.position.set(F.px,.08,F.pz),Y.position.set(F.px,13,F.pz),n.add(q,Y),p("TIME TRIAL",F.px+Math.sin(F.h)*5,F.pz+Math.cos(F.h)*5,F.h,4.4,3.4,"#35d6ff")}let w=new Fn(i-.6,.26,8,40),b=new ei(.6,.6,60,8,1,!0),m=[1,.3].map((F,q)=>{let Y=new Ue,Z=_(Rf,F);return Y.add(new ie(w,Z)),q||Y.add(new ie(b,y)),Y.children[0].position.y=1.6,Y.visible=!1,Y.userData.skin=Z,n.add(Y),Y});function v(){m.forEach((F,q)=>{let Y=D&&D.route[z+q];if(F.visible=!!Y,!Y)return;let Z=D.route[z+q-1]||[D.px,D.pz];F.position.set(Y[0],0,Y[1]),F.rotation.y=Math.atan2(Y[0]-Z[0],Y[1]-Z[1]),F.userData.skin.color.set(z+q===D.route.length-1?c2:Rf).multiplyScalar(1.6)})}let L=()=>{let F=ut.get("events"+a);return F&&typeof F=="object"?F:{}},R=F=>F.kind==="trap"?ut.get(`trap${a}${F.id.slice(4)}`):F.kind==="jump"?ut.get("jump"+a):L()[F.id],D=null,z=0,k=0,V=null,J=0,nt=null,A={};function C(){let F=ut.get("eventWins")||{},q=Object.fromEntries(u.map(Y=>[t.id+"/"+Y.id,vc(Y,A[Y.id])]).filter(([Y,Z])=>Z>(F[Y]||0)));Object.keys(q).length&&ut.set("eventWins",{...F,...q})}A=Object.fromEntries(u.map(F=>[F.id,R(F)])),C();function B(F,q){let Y=A[F.id],Z=Sm[F.kind],it=!Y||(Z.low?q<Y:q>Y),ct=vc(F,q),Et=vc(F,Y);it&&((F.kind==="trial"||F.kind==="drift")&&ut.set("events"+a,{...L(),[F.id]:+q.toFixed(2)}),A[F.id]=q,C());let ht=ct<3?`${yc[ct+1]} is ${Z.show(F.medals[ct])}`:"";return{text:`${a2[ct]} ${Z.show(q)}${it&&Y?"  NEW BEST":""}`.trim(),more:`${F.name}. ${ct?`${yc[ct]} medal. `:""}${ht}`,secs:2.4,tone:ct?1040:520,medal:ct,fresh:ct>Et}}let H=()=>{D=null,V=null,v()};return{events:u,stop:H,get target(){return D?{x:D.route[z][0],z:D.route[z][1],name:z===D.route.length-1?"Finish":`Gate ${z+1}`}:null},get line(){if(D){let F=[...D.medals].reverse().find(q=>k<=q);return`\u23F1\uFE0F ${bm(k)}   Gate ${z+1} of ${D.route.length}${F?`   ${yc[D.medals.indexOf(F)+1]} ${bm(F)}`:""}`}if(V){let F=V.medals.find(q=>J<q);return`\u{1F300} ${Math.round(J)} points${F?`   ${yc[V.medals.indexOf(F)+1]} ${F}`:"   Gold!"}`}return""},table:()=>u.map(F=>{let q=A[F.id],Y=vc(F,q),Z=Sm[F.kind];return{...F,icon:Z.icon,word:Z.word,medal:Y,best:q?Z.show(q):"",want:Y<3?`${yc[Y+1]}: ${Z.show(F.medals[Y])}`:"Gold won"}}),won:()=>u.filter(F=>vc(F,A[F.id])).length,record(F,q){let Y=u.find(it=>it.id===F);return B(Y,q)},update(F,q,Y){if(Y)return null;let Z=u.find(St=>St.kind==="trial"&&Math.hypot(F.x-St.px,F.z-St.pz)<4.2)||null,it=Z&&Z!==nt;if(nt=Z,it)return D=Z,z=0,k=0,V=null,v(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(D){k+=q;let[St,Gt]=D.route[z];if(Math.hypot(F.x-St,F.z-Gt)<i+1){if(z++,z<D.route.length)return v(),{tone:700+z*20};let kt=D,jt=k;return H(),B(kt,jt)}return k>D.medals[0]*1.6+8?(H(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let ct=Math.hypot(F.x,F.z),Et=(Math.atan2(F.x,F.z)+l*2)%l,ht=u.find(St=>St.kind==="drift"&&Math.abs(ct-St.r)<i+6&&((Et-St.from)%l+l)%l<St.to-St.from)||null;if(ht&&!V)return V=ht,J=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(V&&ht===V)F.drifting&&!F.air&&(J+=Math.abs(Math.sin(Ct(F.lead,-1.2,1.2)))*Math.hypot(F.vx,F.vz)*q*10);else if(V){let St=V,Gt=J;if(V=null,Gt>20)return B(St,Gt)}return null}}}var z_=52,h2=2.4,u2=1.25,f2=130,wm=n=>Object.assign(n,{userData:{own:!0}}),Em=n=>new wt(n).lerp(new wt(791860),.78).getHex(),H_=n=>({...n,hills:n.hills.map(Em),peak:n.peak&&{...n.peak,color:Em(n.peak.color),top:n.peak.glow?n.peak.top:Em(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),d2=new wt(1318204),G_=n=>n.lerp(d2,.86),Tm=(n,t)=>wm(new be({map:Ki(),color:n,transparent:!0,opacity:t,blending:Bn,depthWrite:!1,fog:!1}));function V_(n,t){let e=[],i=t.spokes,s=t.half+h2,r=(S,y,w,b)=>{t.clear(S,y)&&e.push({x:S,z:y,face:Math.atan2(-b,w),lean:0,spin:0,way:0,down:!1})};for(let S of t.rings)for(let y=0,w=Math.round(Math.PI*2*S/z_/2)*2;y<w;y++){let b=(y+.5)/w*Math.PI*2,m=y%2?1:-1,v=Math.sin(b),L=Math.cos(b);i.every(R=>Math.abs(Math.atan2(Math.sin(b-R),Math.cos(b-R)))*S>20)&&r(v*(S+s*m),L*(S+s*m),v*m,L*m)}for(let S of i)for(let y=44,w=0;y<t.ring-20;y+=z_,w++){if(t.rings.some(L=>Math.abs(L-y)<20))continue;let b=w%2?1:-1,m=Math.cos(S)*b,v=-Math.sin(S)*b;r(Math.sin(S)*y+m*s,Math.cos(S)*y+v*s,m,v)}let o=(S,y)=>{let w=new li(S,y,e.length);return w.frustumCulled=!1,n.add(w),w},a=o(oe([[Kt(.09,.15,6.4,8),5857914,0,3.2],[Ut(2.3,.12,.12),5857914,-1.1,6.3],[Ut(1,.16,.4),3949398,-2.1,6.27]]),Tn);a.castShadow=!0;let l=o(oe([[Ut(.84,.06,.3),16777215,-2.1,6.17]]),wm(new be({color:t.night?new wt(16765066).multiplyScalar(3):15986658}))),c=new qn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,Tm(16762490,.55)):null,f=new Ye,d=new W,u=new W(0,1,0),g=new Ri;function _(S,y){f.position.set(S.x,0,S.z),f.scale.setScalar(1),g.setFromAxisAngle(u,S.face),f.quaternion.setFromAxisAngle(d.set(Math.cos(S.way),0,-Math.sin(S.way)),S.lean).multiply(g),f.updateMatrix(),a.setMatrixAt(y,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(S.down?0:1),f.updateMatrix(),l.setMatrixAt(y,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(y,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(_);let p=null,x=[];t.night&&(p=new Jl(16773590,62,130,.52,.8,.6),n.add(p,p.target),x=[-.62,.62].map(S=>{let y=new Ci(wm(new yi({map:Ki(),color:16773590,transparent:!0,blending:Bn,depthWrite:!1})));return y.scale.setScalar(.9),y.userData.side=S,n.add(y),y}));let M=0;return{posts:e,beam:p,count(){let S=M;return M=0,S},update(S,y){let w=Math.hypot(S.vx,S.vz),b=Math.sin(S.h),m=Math.cos(S.h);e.forEach((v,L)=>{let R=v.x-S.x,D=v.z-S.z,z=Math.abs(R)+Math.abs(D);if(v.down&&v.spin&&(v.spin+=Math.sin(Math.max(.2,v.lean))*9*y,v.lean+=v.spin*y,v.lean>1.53&&(v.lean=1.53,v.spin=v.spin>1.2?-v.spin*.22:0),v.moved=!0),v.down){z>f2*1.4&&(v.down=!1,v.lean=v.spin=0,v.moved=!0);return}if(z>4||w<2||S.y>5)return;let k=Math.max(-1.2,Math.min(1.2,R*b+D*m));Math.hypot(R-b*k,D-m*k)>u2||(Object.assign(v,{down:!0,moved:!0,way:Math.atan2(S.vx,S.vz),spin:1.6+w*.07}),M++,S.vx*=.985,S.vz*=.985)})},frame(S){if(e.forEach((b,m)=>{b.moved&&(_(b,m),b.moved=!1)}),!p)return;let y=Math.sin(S.h),w=Math.cos(S.h);p.position.set(S.x+y*2.4,S.y+5,S.z+w*2.4),p.target.position.set(S.x+y*24,S.y-.5,S.z+w*24);for(let b of x)b.position.set(S.x+y*2.12+w*b.userData.side,S.y+.62,S.z+w*2.12-y*b.userData.side)}}}var W_=3.4,p2=26,X_=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],fs={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},m2={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},Am=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Kt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Cf=(n,t,e)=>[[Ut(1.5,.18,.06),16774088,0,e,n],[Ut(1.5,.18,.06),16726576,0,e,-t]],g2=[()=>oe([[Ut(1.8,.62,4),16777215,0,.72],[Ut(1.6,.58,2.2),1778224,0,1.3,-.35],[Ut(1.5,.12,1.8),16777215,0,1.62,-.4],...Cf(2.02,2.02,.78),...Am(.82,1.25)]),()=>oe([[Ut(1.95,1.75,4.6),16777215,0,1.4],[Ut(1.75,.62,.1),1778224,0,1.75,2.3],[Ut(1.99,.5,1),1778224,0,1.75,1.35],...Cf(2.33,2.33,.8),...Am(.86,1.5)]),()=>oe([[Ut(1.9,.6,4.9),16777215,0,.85],[Ut(1.7,.75,1.6),1778224,0,1.45,.45],[Ut(1.6,.12,1.4),16777215,0,1.86,.4],[Ut(1.5,.1,1.9),2764602,0,1.17,-1.4],...Cf(2.47,2.47,.9),...Am(.86,1.55)])];function $_(n,t,e){let i=Math.PI*2,s=(A,C)=>[Math.sin(A)*C,Math.cos(A)*C],r=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)*A/3);return Array.from({length:H},(F,q)=>s(C+(B-C)*q/H,A))},o=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)/3);return Array.from({length:H},(F,q)=>s(A,C+(B-C)*q/H))};function a(A){let C=A.length,B=Z=>A[(Z+C)%C],H=A.map((Z,it)=>{let[ct,Et]=B(it-1),[ht,St]=B(it+1),Gt=Math.hypot(ht-ct,St-Et)||1;return[Z[0]-(St-Et)/Gt*W_,Z[1]+(ht-ct)/Gt*W_]});for(let Z=0;Z<3;Z++)H=H.map((it,ct)=>{let Et=[0,0];for(let ht=-3;ht<=3;ht++){let St=H[(ct+ht+C)%C];Et[0]+=St[0]/7,Et[1]+=St[1]/7}return Et});let F=H.map((Z,it)=>Math.hypot(H[(it+1)%C][0]-Z[0],H[(it+1)%C][1]-Z[1])||.01),q=H.map((Z,it)=>Math.atan2(H[(it+1)%C][0]-Z[0],H[(it+1)%C][1]-Z[1])),Y=q.map((Z,it)=>Math.abs(Fe(q[(it+C-2)%C],q[(it+2)%C]))/(F[it]*4));return{pts:H,len:F,h:q,bend:Y,N:C}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,C)=>{let B=l[C+1]??l[0]+i,H=[...o(A,0,t.ring),...r(t.ring,A,B),...o(B,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,f=new Ye,d=21,u=g2.map(A=>{let C=new li(A(),Tn,d/3);return C.castShadow=!0,C.frustumCulled=!1,n.add(C),C}),g=A=>new qn(6,17).rotateX(-Math.PI/2).translate(0,.085,A+8),_=t.night&&Tm(16773324,.3),p=(A,C,B,H)=>{let F=new li(A,C,H);return F.instanceMatrix=B,F.frustumCulled=!1,n.add(F),F},x=new wr(new Float32Array(48),16);if(t.night){let A=Object.assign(new be({vertexColors:!0,color:new wt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([C,B],H)=>{p(oe(Cf(C,C,B)),A,u[H].instanceMatrix,d/3),p(g(C),_,u[H].instanceMatrix,d/3)}),p(g(2),_,x,3)}let M=Array.from({length:d},(A,C)=>{let B=C%3,H=Math.floor(C/3),F=c[C%c.length];return u[B].setColorAt(H,new wt(X_[Math.floor(h()*X_.length)])),{kind:B,slot:H,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((A,C)=>({rival:A,road:c[C*2%c.length],at:(C+.5)/3*c[C*2%c.length].N,v:0,top:24+C*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),y=[...M,...S],w=(A,C)=>{for(;C>0;){let B=Math.floor(A.at)%A.road.N,H=(1-A.at%1)*A.road.len[B];if(C<H){A.at+=C/A.road.len[B];break}C-=H,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function b(A){let{pts:C,h:B,N:H}=A.road,F=Math.floor(A.at)%H,q=A.at%1,Y=C[F],Z=C[(F+1)%H];A.x=Le(Y[0],Z[0],q)+A.knock[0],A.z=Le(Y[1],Z[1],q)+A.knock[1],A.h=B[F]+Fe(B[F],B[(F+1)%H])*q}for(let A of y)b(A);let m=(A,C)=>{let B=Math.floor(A.at),H=99;for(let F=0;F<14;F++)H=Math.min(H,Math.sqrt(C/Math.max(1e-4,A.road.bend[(B+F)%A.road.N])+F*3*14));return H},v=null,L=null,R=4,D=new Ue;{let A=(H,F)=>Object.assign(new be({color:new wt(16761375).multiplyScalar(F),transparent:H<1,opacity:H,depthWrite:H>=1,side:Xe}),{userData:{own:!0}}),C=new ie(new Fn(6.4,.26,8,40),A(1,1.6)),B=new ie(new ei(.7,.7,70,8,1,!0),A(.22,1.4));C.position.y=1.6,B.position.y=35,D.add(C,B),D.visible=!1,n.add(D)}function z(A){let{road:C}=A,B=[],H=Math.floor(A.at),F=0;for(;B.length<fs.rings;)F+=C.len[H%C.N],H++,F>=fs.length*(B.length+1)/fs.rings&&B.push({x:C.pts[H%C.N][0],z:C.pts[H%C.N][1],h:C.h[H%C.N],after:F});for(let q of B)q.after=F-q.after;v={c:A,count:3,clock:0,route:B,next:0,left:F,mine:F},k(),L={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let k=()=>{let A=v.route[v.next];D.position.set(A.x,0,A.z),D.rotation.y=A.h,D.visible=!0};function V(A){v=null,D.visible=!1,R=fs.rest,L=A||L}function J(A,C,B){let H=v?.c===A&&v.count<=0,F=Math.sin(A.h),q=Math.cos(A.h);if(H)return Math.min(m(A,52),m2[A.rival.name]*(1-Ct((v.mine-v.left)/1400,-.05,.07)));let Y=Math.min(A.top,m(A,9));if(v?.c===A)return Math.min(m(A,30),Math.max(Y,Math.min(38,B)));let Z=!1;for(let it of[...y,{x:C.x,z:C.z,v:B,h:C.h,me:!0}]){if(it===A||it.size<.5)continue;let ct=it.x-A.x,Et=it.z-A.z,ht=ct*F+Et*q;if(ht<0||ht>p2||Math.abs(ct*q-Et*F)>2.3)continue;let St=Math.cos(Fe(A.h,it.h));!it.me&&St<.4||(Y=Math.min(Y,Math.max(0,it.v*St)+Math.max(0,ht-8)*.9),it.me&&ht<12&&B<3&&(Z=!0))}return A.blocked=Z,nt(A,C,B)?0:Y}function nt(A,C,B){if(B<8||A.v<.1&&A.calm||Math.abs(A.x-C.x)>160||Math.abs(A.z-C.z)>160||Math.abs(Math.cos(Fe(A.h,Math.atan2(C.vx,C.vz))))>.75)return!1;let H=A.x-C.x,F=A.z-C.z;if(Math.abs(H*C.vz-F*C.vx)/B<4.2)return!1;let Y=Math.max(A.v,7),Z=Math.sin(A.h)*Y,it=Math.cos(A.h)*Y;for(let ct=.1;ct<2.1;ct+=.1)if(Math.hypot(H+(Z-C.vx)*ct,F+(it-C.vz)*ct)<6.5)return!0;return!1}return{solids:(A,C)=>y.filter(B=>B.size>.9&&Math.abs(B.x-A)<14&&Math.abs(B.z-C)<14).map(B=>({x:B.x,z:B.z,r:1.15,car:B})),bump(A,C,B){A.shove[0]=Ct(A.shove[0]-C*.9,-2,2),A.shove[1]=Ct(A.shove[1]-B*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!v)return null;let{x:A,z:C}=v.route[v.next];return{x:A,z:C,name:v.next===fs.rings-1?"Finish":`Ring ${v.next+1}`}},get line(){if(!v)return"";if(v.count>0)return`\u{1F3C1} Duel with ${v.c.rival.name}`;let A=Math.round(v.left-v.mine);return`\u{1F3C1} ${zr(v.mine,5)} to go, ${A<0?"behind":"ahead"} by ${zr(Math.abs(A))}`},get busy(){return!!v||R>fs.rest-3},get duel(){return v},cars:M,cruisers:S,get dots(){return e[0].car.visible?S.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return y.filter(A=>A.size>.5)},stop:()=>{v&&V({text:"",more:"Duel called off",tone:300})},summon(A,C){let B=S[A],H=0,F=1e9;return B.road.pts.forEach((q,Y)=>{let Z=(q[0]-C.x)**2+(q[1]-C.z)**2;Z<F&&(F=Z,H=Y)}),B.at=H,b(B),R=0,B},update(A,C,B){let H=Math.hypot(A.vx,A.vz),F=Math.sin(A.h),q=Math.cos(A.h),Y=!1;for(let it of y){let ct=it.x-A.x,Et=it.z-A.z;if(Math.abs(ct)>20||Math.abs(Et)>20||it.size<.9){it.side=9;continue}let ht=ct*F+Et*q,St=Math.abs(ct*q-Et*F);it.side>0&&it.side<9&&ht<=0&&St<3.5&&St>1.9&&!it.calm&&H>27&&H-it.v*Math.cos(Fe(A.h,it.h))>14&&(Y=!0),it.side=ht>0?Math.min(8,ht):0,ht<0&&(it.side=-1)}if(v){let it=v,ct=Math.ceil(it.count);if(gate=it.route[it.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),it.mine=off+gate.after,it.count>0)it.count-=C,it.count<=0?L={text:"GO",secs:.8,tone:990}:Math.ceil(it.count)<ct&&(L={text:String(Math.ceil(it.count)),secs:.8,tone:440});else{it.clock+=C;let Et=it.c.rival.name;off<fs.reach&&it.next<fs.rings-1?(it.next++,k(),L={tone:700+it.next*60}):off<fs.reach?V({text:"YOU WIN!",more:`You beat ${Et} by ${zr(Math.max(1,it.left))}`,secs:2.2,tone:1040,won:!0}):it.left<=0?V({text:`${Et.toUpperCase()} WINS`,more:`You were ${Math.round(it.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||it.clock>90)&&V({text:"",more:`${Et} drove off`,tone:300})}}else if(B){R=Math.max(0,R-C);for(let it of S){let ct=Math.hypot(it.x-A.x,it.z-A.z);if(it.near=!R&&it.size>.9&&ct<fs.near&&H>9&&Math.abs(Fe(it.h,A.h))<1?it.near+C:0,it.near>fs.wait){it.near=0,z(it);break}}}let Z=L;return L=null,Z||(Y?{near:!0}:null)},frame(A,C,B,H,F){let q=Math.hypot(A.vx,A.vz);for(let Y of y){let Z=B(Y)&&!(H&&Y.slot>3),it=Math.hypot(Y.x-A.x,Y.z-A.z);Z&&Y.size<.05&&it<60&&C||(Y.size=Ct(Y.size+(Z?1:-1)*C*3,0,1));let ct=J(Y,A,q),Et=v?.c===Y&&v.count<=0;Y.calm=Math.max(0,(Y.calm||0)-C);let ht=Y.calm&&!Et?Math.min(ct,3):ct;Y.push=Ct((ht-Y.v)*3,-24,Et?19:6),Y.v=Math.max(0,Y.v+Y.push*C),w(Y,Y.v*C),Et&&(v.left-=Y.v*C);for(let ne of[0,1])Y.shove[ne]*=Math.exp(-C*.9),Y.knock[ne]+=(Y.shove[ne]-Y.knock[ne])*Math.min(1,C*16);let St=Y.h;if(b(Y),Y.turn=C?Fe(St,Y.h)/C:0,Y.blocked&&it<14?(Y.stuck+=C,Y.stuck>1.6&&(Y.stuck=-5,F())):Y.stuck>0?Y.stuck=0:Y.stuck=Math.min(0,Y.stuck+C),!Y.rival){f.position.set(Y.x,0,Y.z),f.rotation.set(0,Y.h,0),f.scale.setScalar(Math.max(.001,Y.size)),f.updateMatrix(),u[Y.kind].setMatrixAt(Y.slot,f.matrix);continue}t.night&&(f.position.set(Y.x,0,Y.z),f.rotation.set(0,Y.h,0),f.scale.setScalar(Math.max(.001,Y.size)),f.updateMatrix(),f.matrix.toArray(x.array,S.indexOf(Y)*16),x.needsUpdate=!0);let{car:Gt}=Y.rival,kt=Gt.userData;Gt.visible=Y.size>.02,Gt.position.set(Y.x,0,Y.z),Gt.scale.setScalar(Math.max(.02,Y.size)),Gt.rotation.set(0,Y.h,0),Y.rival.v=Y.v,kt.body.rotation.z=Ct(Y.v*Y.turn/42,-1,1)*.085,kt.body.rotation.x=-Ct(Y.push/36,-1,1)*.065;let jt=Y.push<-7;kt.halo.visible=jt,kt.brake.emissiveIntensity=jt?3.4:2;for(let ne of kt.wheels)ne.spin.rotation.x+=Y.v*C/.52,ne.front&&(ne.hub.rotation.y=Ct(Y.turn*.5,-.4,.4));for(let ne of kt.flames)ne.visible=Et&&Y.push>5,ne.visible&&ne.scale.set(1,1,.7+Math.random()*.5)}for(let Y of u)Y.instanceMatrix.needsUpdate=!0;D.children[0].rotation.y+=C*.8}}}var Mc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>oe([[Kt(.3,.22,.5,10),16251131,0,-.95],[Kt(.42,.3,.5,10),16251131,0,-.45],[Kt(.2,.42,.8,10),16251131,0,.2],[Kt(.22,.2,.22,10),14689836,0,.64],[new Un(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>oe([[Ut(1.24,1.24,1.24),13208906],[Ut(1.3,.16,1.3),10118448,0,.57],[Ut(1.3,.16,1.3),10118448,0,-.57],[Ut(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>oe([[Kt(.5,.5,1.3,12),3112182],[Kt(.53,.53,.1,12),16054011,0,.3],[Kt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>oe([[Ge(.36,1.1,10),16738842],[Kt(.17,.24,.2,10),16777215,0,.1],[Ut(.85,.08,.85),16738842,0,-.51]])}},Rm=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),x2={pins:Rm([1,2,3,4],1.7,0,1.5),crates:Rm([4,3,2],1.36,1.3,0),barrels:Rm([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},_2=["pins","crates","barrels","pins","cones","crates"],y2=26,v2=130;function q_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(d=>_2.forEach(u=>{for(let g=0;g<400;g++){let _=d+(e()-.5)*2,p=60+e()*300,x=Math.sin(_)*p,M=Math.cos(_)*p,S=t.near(x,M);if(S.d<24||S.d>46||!t.clear(x,M)||i.some(R=>Math.hypot(R.x-x,R.z-M)<48))continue;let y=Math.atan2(x-S.x,M-S.z),w=Math.sin(y),b=Math.cos(y),m=u==="cones"?24:5,v=t.free(x,M,6);for(let R=-S.d+9;v&&R<=m;R+=5)v=t.free(x+w*R,M+b*R,3.4);if(!v)continue;let L={kind:u,x,z:M,h:y,items:[],awake:!1,down:0,clock:0};i.push(L);for(let[R,D,z]of x2[u]){let V={home:{x:x+b*R+w*D,y:z+Mc[u].h/2,z:M-w*R+b*D,face:y},n:s[u].length};s[u].push(V),L.items.push(V),r(V)}return}}));function r(d){Object.assign(d,{...d.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new Ye;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Mc).map(([d,u])=>{let g=new li(u.make(),Tn,Math.max(1,s[d].length));return g.castShadow=!0,g.frustumCulled=!1,n.add(g),s[d].forEach(_=>l(g,_)),[d,g]}));function l(d,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),d.setMatrixAt(u.n,o.matrix),d.instanceMatrix.needsUpdate=!0}let c=0;function h(d,u,g,_,p){u.hit||(u.hit=!0,d.down++,c++),Object.assign(u,{vx:g,vz:_,vy:Math.max(u.vy,p),moving:!0,tip:!1});let x=Math.hypot(g,_);x>.5&&(u.face=Math.atan2(g,_),u.spin=Math.min(14,1.5+x/Mc[d.kind].h*.8)),d.awake=!0}function f(d,u,g){let _=Mc[d.kind],p=()=>_.h/2+(_.flat-_.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,y=d.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(y-u.roll)*Math.min(1,g*9),Math.abs(y-u.roll)<.02&&(u.roll=y,u.moving=!1),u.y=p();return}if(u.vy-=y2*g,u.x+=u.vx*g,u.y+=u.vy*g,u.z+=u.vz*g,u.roll+=u.spin*g,u.y<1.6){let S=Math.exp(-g*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=p();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*_.spring:0;let M=Math.exp(-g*2.2);u.vx*=M,u.vz*=M,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/_.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let d=c;return c=0,d},update(d,u){let g=null,_=Math.sin(d.h),p=Math.cos(d.h),x=Math.hypot(d.vx,d.vz);for(let M of i){let S=Math.hypot(d.x-M.x,d.z-M.z);if(S>v2){if(M.down&&!M.awake){for(let w of M.items)r(w),l(a[M.kind],w);M.down=0}}else if(S<60&&x>1.5&&d.y<1.6){let{r:w}=Mc[M.kind],b=!M.down;for(let m of M.items){if(m.y-d.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let v=m.x-d.x,L=m.z-d.z,R=Ct(v*_+L*p,-1.2,1.2),D=v-_*R,z=L-p*R,k=Math.hypot(D,z);if(k>w+.95)continue;let V=.8+Math.random()*.35,J=(1+x*.07)/Math.max(.3,k);h(M,m,d.vx*V+D*J,d.vz*V+z*J,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),d.vx*=.994,d.vz*=.994}if(b&&M.down){if(M.clock=0,M.kind==="crates"||M.kind==="barrels"){for(let m of M.items)if(!m.hit){let v=.25+Math.random()*.45;h(M,m,d.vx*v+Math.random()*4-2,d.vz*v+Math.random()*4-2,Math.random()*3)}}M.kind!=="pins"&&(g={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!M.awake)continue;M.awake=!1;for(let w of M.items)if(w.moving&&(f(M,w,u),M.awake=M.awake||w.moving,w.moved=!0,M.kind==="pins"&&Math.hypot(w.vx,w.vz)>1.2&&w.y<2.4)){for(let b of M.items)if(!b.hit&&Math.hypot(b.x-w.x,b.z-w.z)<1.05){let m=Math.hypot(b.x-w.x,b.z-w.z)||1;h(M,b,w.vx*.55+(b.x-w.x)/m*1.6,w.vz*.55+(b.z-w.z)/m*1.6,1)}}let y=M.clock;M.clock+=u,M.kind==="pins"&&y<1.5&&M.clock>=1.5&&(g=M.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${M.down} PIN${M.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:M.down*.06}),M.kind==="pins"&&M.clock<1.5&&(M.awake=!0)}return g},frame(d){for(let u of i)for(let g of u.items)g.moved&&(l(a[u.kind],g),g.moved=!1);for(let u in a)a[u].visible=i.some(g=>g.kind===u&&Math.hypot(g.x-d.x,g.z-d.z)<260)}}}var ds=520,di=300,rr=7,bc=160,ps=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),La={roam:{names:["woods","desert","highlands"],sky:()=>Oe.desert,seed:"free-roam",save:"",rings:[di],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Oe.coast,peak:Oe.volcano.peak}),seed:"isles",save:"-isles",rings:[di,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Oe.coast.sea.color}},If=16761375,Pf=Math.PI*2/3,Y_={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Pf+.38,n*Pf+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Pf+.38,n*Pf+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},Z_=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Sc=(n,t)=>Math.floor(Z_(n,t)/(Math.PI*2/3))%3;function M2(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of ps){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,di),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var b2=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=ps[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Jn={len:16,width:10,high:3,soft:2.5};function S2(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Jn.len+Jn.soft||a>Jn.width/2+Jn.soft)continue;let l=o<=Jn.len?o/Jn.len:1-(o-Jn.len)/Jn.soft;return Jn.high*l*Ct((Jn.width/2+Jn.soft-a)/Jn.soft,0,1)}return 0}function J_(n,t,e="roam",i=()=>{},s=[],r=!1){_m(n,t);let o=La[e]||La.roam,a=o.names,l=b2(o),c=o.save,h=(P,vt)=>M2(o.rings,P,vt),f=(P,vt)=>S2(l,P,vt),d=ps[o.lake.region]+o.lake.turn,u={x:Math.sin(d)*o.lake.far,z:Math.cos(d)*o.lake.far,r:o.lake.r},g=new Ue,_=new Ue;g.add(_),n.add(g);let p=un(wn(o.seed)),x=r?H_(o.sky()):o.sky(),M=(P,vt)=>(P.set(Oe[a[vt]].fog),r?G_(P):P),S=xm(x,un(5));n.add(S),n.fog=new io(x.fog,.0023);let y=P=>Object.assign(P,{userData:{own:!0}}),w=(P,vt,ot=!1)=>{let At=new ie(P,vt);return At.receiveShadow=ot,g.add(At),At},b=(P,vt,ot,At)=>{let at=new Me;return at.setAttribute("position",new Jt(P,3)),at.setAttribute("color",new Jt(vt,3)),ot&&at.setAttribute("uv",new Jt(ot,2)),at.computeVertexNormals(),w(at,y(new ci({vertexColors:!0,side:Xe,map:At||null})),!0)};{let P=[],vt=[],ot=a.map(N=>new wt(Oe[N].ground)),At=new wt,at=180,Bt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],xt=N=>{let T=(N/(Math.PI*2/3)%3+3)%3,tt=Math.floor(T),_t=T-tt;return At.copy(ot[tt]),_t<.06?At.lerp(ot[(tt+2)%3],.5-_t/.12):_t>.94&&At.lerp(ot[(tt+1)%3],.5-(1-_t)/.12),[At.r,At.g,At.b]},Ft=(N,T)=>[Math.sin(N)*T,-.02,Math.cos(N)*T];for(let N=0;N<at;N++){let T=N/at*Math.PI*2,tt=(N+1)/at*Math.PI*2;for(let _t=0;_t<Bt.length-1;_t++)for(let[ft,It]of[[T,Bt[_t]],[tt,Bt[_t+1]],[tt,Bt[_t]],[T,Bt[_t]],[T,Bt[_t+1]],[tt,Bt[_t+1]]])P.push(...Ft(ft,It)),vt.push(...xt(ft))}if(b(P,vt),o.sea){let N=w(new Cr(3e3,40),y(new lo({color:o.sea,specular:16771520,shininess:38})));N.rotation.x=-Math.PI/2,N.position.y=-1.2}}let m=(P,vt,ot,At,at)=>{let Bt=[],xt=[],Ft=[],N=new wt(At),T=0;for(let tt=0;tt<P.length-1;tt++){let[_t,ft]=P[tt],[It,Dt]=P[tt+1],dt=Math.hypot(It-_t,Dt-ft),pt=(Dt-ft)/dt*vt,Nt=-(It-_t)/dt*vt;for(let[Zt,$,mt,Rt]of[[_t+pt,ft+Nt,0,T],[_t-pt,ft-Nt,1,T],[It-pt,Dt-Nt,1,T+dt],[_t+pt,ft+Nt,0,T],[It-pt,Dt-Nt,1,T+dt],[It+pt,Dt+Nt,0,T+dt]])Bt.push(Zt,ot,$),xt.push(N.r,N.g,N.b),Ft.push(mt,Rt/16);T+=dt}b(Bt,xt,Ft,at)},v=o.rings.map(P=>Array.from({length:145},(vt,ot)=>[Math.sin(ot/144*Math.PI*2)*P,Math.cos(ot/144*Math.PI*2)*P])),L=[...v,...ps.map(P=>[[0,0],[Math.sin(P)*di,Math.cos(P)*di]])];L.forEach((P,vt)=>{if(m(P,rr,.02+vt*.002,5858432,nr),vt>=v.length)for(let ot=14;ot<di-14;ot+=9){let[At,at]=P[1],Bt=ot/di,xt=(ot+4)/di;m([[At*Bt,at*Bt],[At*xt,at*xt]],.16,.05,16774872)}});for(let P of v)m(P,.16,.05,16774872);let R=w(new Cr(u.r,48),y(new Pi({color:o.lake.color||Oe[o.lake.place].patch,roughness:.15,metalness:.4})),!0);R.rotation.x=-Math.PI/2,R.position.set(u.x,.04,u.z);let D=new Map,z=new Map,k=new Ye,V=(P,vt,ot)=>Math.floor(P/ot)+","+Math.floor(vt/ot),J=(P,vt,ot)=>{let At=(ot===_?"x":"w")+V(P,vt,bc);if(!D.has(At)){let at=new Ue;at.userData={x:(Math.floor(P/bc)+.5)*bc,z:(Math.floor(vt/bc)+.5)*bc},ot.add(at),D.set(At,at)}return D.get(At)},nt=(P,vt,{parent:ot=g,shadow:At=!1,material:at=Tn}={})=>{let Bt=new Map;for(let xt of vt){let Ft=J(xt.x,xt.z,ot);Bt.has(Ft)||Bt.set(Ft,[]),Bt.get(Ft).push(xt)}for(let[xt,Ft]of Bt){let N=new li(P,at,Ft.length);Ft.forEach((T,tt)=>{k.position.set(T.x,0,T.z),k.rotation.set(0,T.rot||0,0),k.scale.setScalar(T.sc||1),k.updateMatrix(),N.setMatrixAt(tt,k.matrix)}),N.castShadow=At,N.computeBoundingSphere(),xt.add(N)}},A=a.map(()=>[[],[],[],[]]),C=a.map(P=>Oe[P].thick),B=(P,vt)=>l.some(ot=>Math.hypot(P-ot.x-Math.sin(ot.dir)*24,vt-ot.z-Math.cos(ot.dir)*24)<52);for(let P=-ds;P<ds;P+=21)for(let vt=-ds;vt<ds;vt+=21){let ot=P+p()*17,At=vt+p()*17,at=Math.hypot(ot,At),Bt=p(),xt=.7+p()*.7,Ft=p()*7;if(at>ds-8||at<36||h(ot,At).d<rr+7||Math.hypot(ot-u.x,At-u.z)<u.r+5||B(ot,At)||Bt<.3)continue;let N=Sc(ot,At),T=Bt<.55?3:Bt<.72?0:Bt<.88?1:2;if(A[N][T].push({x:ot,z:At,sc:xt,rot:Ft}),T===3)continue;let tt=V(ot,At,20);z.has(tt)||z.set(tt,[]),z.get(tt).push({x:ot,z:At,r:C[N][T]*xt})}a.forEach((P,vt)=>{let[ot,At,at,Bt,xt]=Ef[P](),Ft=A[vt][3].filter(T=>Math.hypot(T.x,T.z)<di),N=A[vt][3].filter(T=>Math.hypot(T.x,T.z)>=di);for(let T of Ft){let tt=V(T.x,T.z,20);z.has(tt)||z.set(tt,[]),z.get(tt).push({x:T.x,z:T.z,r:C[vt][0]*T.sc})}nt(ot,[...A[vt][0],...Ft],{shadow:!0}),nt(ot,N,{parent:_}),nt(At,A[vt][1],{shadow:!0}),nt(at,A[vt][2]),Bt&&nt(Bt,A[vt][1],{material:Fs}),xt&&nt(xt,A[vt][2],{material:Fs})});let H=Array.from({length:360},(P,vt)=>({x:Math.sin(vt/360*Math.PI*2)*(ds+2),z:Math.cos(vt/360*Math.PI*2)*(ds+2),rot:vt/360*Math.PI*2}));nt(oe([[Ut(.4,1.4,.4),14689836,0,.7],[Ut(9,.2,.1),16250094,0,1]]),H);for(let P of l){let vt=Jn.width+Jn.soft*2,ot=Jn.len+Jn.soft,At=new qn(vt,ot,Math.round(vt/1.25),Math.round(ot/1.25)).toNonIndexed(),at=At.attributes.position,Bt=[];for(let xt=0;xt<at.count;xt++){let Ft=at.getX(xt),N=at.getY(xt)+ot/2,T=P.x+Math.sin(P.dir)*N+Math.cos(P.dir)*Ft,tt=P.z+Math.cos(P.dir)*N-Math.sin(P.dir)*Ft;at.setXYZ(xt,T,f(T,tt)+.06,tt);let _t=new wt(Math.abs(Ft)>Jn.width/2||N>Jn.len?16742938:4033535);Bt.push(_t.r,_t.g,_t.b)}At.setAttribute("color",new Jt(Bt,3)),At.computeVertexNormals(),w(At,y(new ci({vertexColors:!0,side:Xe})),!0)}let F=ps.map((P,vt)=>{let ot=new Ue,At=185;for(let Bt of[-rr-1.2,rr+1.2]){let xt=new ie(new En(.6,8,.6),vo);xt.position.set(Bt,4,0),ot.add(xt)}let at=Ia("SPEED TRAP",rr*2+3,2.2,"#11141d","#ffd21f");return at.position.y=8,ot.add(bf(at)),ot.position.set(Math.sin(P)*At,0,Math.cos(P)*At),ot.rotation.y=P+Math.PI,g.add(ot),{k:vt,a:P,far:At}}),q=new Set((ut.get("wheels"+c)||[]).filter(P=>Number.isInteger(P))),Y=[];for(let[P,vt]of ps.entries()){Y.push([Math.sin(vt)*80,Math.cos(vt)*80,1.3],[Math.sin(vt)*265,Math.cos(vt)*265,1.3]);let ot=vt+Math.PI/3;Y.push([Math.sin(ot)*di,Math.cos(ot)*di,1.3]);let At=l[P*o.ramps.length];Y.push([At.x+Math.sin(At.dir)*30,At.z+Math.cos(At.dir)*30,3.6])}for(Y.push([u.x,u.z,1.3]);Y.length<24;){let P=p()*Math.PI*2,vt=90+p()*(ds-140),ot=Math.sin(P)*vt,At=Math.cos(P)*vt;h(ot,At).d>25&&!B(ot,At)&&!(z.get(V(ot,At,20))||[]).some(at=>Math.hypot(at.x-ot,at.z-At)<at.r+4)&&Y.push([ot,At,1.3])}a.forEach((P,vt)=>{let ot=wf[P]();for(let At=0;At<200;At++){let at=ps[vt]+(p()-.5)*1.7,Bt=70+p()*190,xt=Math.sin(at)*Bt,Ft=Math.cos(at)*Bt,N=h(xt,Ft),T=N.d>24&&!B(xt,Ft)&&Math.hypot(xt-u.x,Ft-u.z)>u.r+14&&!Y.some(([ft,It])=>Math.hypot(ft-xt,It-Ft)<18);for(let ft=-1;ft<=1&&T;ft++)for(let It=-1;It<=1;It++)(z.get(V(xt+ft*20,Ft+It*20,20))||[]).some(Dt=>Math.hypot(Dt.x-xt,Dt.z-Ft)<9+Dt.r)&&(T=!1);if(!T&&At<199)continue;let tt=[{x:xt,z:Ft,rot:Math.atan2(N.x-xt,N.z-Ft)}];nt(ot.solid,tt,{shadow:!0}),ot.glow&&nt(ot.glow,tt,{material:Fs});let _t=V(xt,Ft,20);z.has(_t)||z.set(_t,[]),z.get(_t).push({x:xt,z:Ft,r:5});break}});let Z=new ei(.35,.35,30,8,1,!0),it=oe([[new Fn(.8,.22,8,20),If],[new Un(.22,8,6),If],...[0,1,2,3,4].map(P=>{let vt=P/5*Math.PI*2,ot=Ut(.14,.75,.14);return ot.rotateZ(vt),[ot,If,-Math.sin(vt)*.38,Math.cos(vt)*.38]})]),ct=y(new be({color:new wt(1.8,1.8,1.8),vertexColors:!0})),Et=y(new be({color:If,transparent:!0,opacity:.22,depthWrite:!1,blending:Bn,side:Xe})),ht=Y.map(([P,vt,ot],At)=>{let at=new Ue,Bt=new ie(it.clone(),ct),xt=new ie(Z,Et);return Bt.position.y=ot,xt.position.y=ot+17,at.add(Bt,xt),at.position.set(P,0,vt),at.visible=!q.has(At),g.add(at),{n:At,x:P,y:ot,z:vt,group:at,spinner:Bt}});it.dispose();let St=(P,vt,ot)=>{if(Math.hypot(P,vt)>ds-12||B(P,vt))return!1;for(let At=-1;At<=1;At++)for(let at=-1;at<=1;at++)if((z.get(V(P+At*20,vt+at*20,20))||[]).some(Bt=>Math.hypot(Bt.x-P,Bt.z-vt)<Bt.r+ot))return!1;return!0},Gt=k_(g,{...Y_[La[e]?e:"roam"],id:La[e]?e:"roam",ring:di,half:rr,spokes:ps,free:St,pave:m,steel:vo,save:c,random:un(wn(o.seed+" events")),traps:F,ramp:l[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),kt=q_(g,{spokes:ps,near:h,free:St,random:un(wn(o.seed+" smash")),clear:(P,vt)=>Math.hypot(P,vt)<ds-40&&Math.hypot(P-u.x,vt-u.z)>u.r+12&&!Y.some(([ot,At])=>Math.hypot(ot-P,At-vt)<16)&&!Gt.events.some(ot=>Math.hypot(ot.x-P,ot.z-vt)<22||ot.px!==void 0&&Math.hypot(ot.px-P,ot.pz-vt)<22)}),jt=$_(g,{rings:o.rings,ring:di,spokes:ps,random:un(wn(o.seed+" traffic")),night:r},s),ne=Y_[La[e]?e:"roam"].zones,gt=(P,vt)=>Math.abs(Math.hypot(P,vt)-di)<20&&ne.some(([ot,At])=>{let at=Z_(P,vt);return at>ot-.06&&at<At+.06}),Pt=V_(g,{rings:o.rings,ring:di,spokes:ps,half:rr,night:r,clear:(P,vt)=>!B(P,vt)&&!gt(P,vt)&&Math.hypot(P-u.x,vt-u.z)>u.r+4&&!F.some(ot=>Math.hypot(Math.sin(ot.a)*ot.far-P,Math.cos(ot.a)*ot.far-vt)<18)}),Lt={pos:new W,t:new W(0,0,1),r:new W(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Vt={...x},Ot=new wt,ce=0,$t=null,Qt=null,ye=0,Re=null;return{id:La[e]?e:"roam",roam:!0,S:[Lt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Vt,biomeName:a[0],placeAt:P=>a[Sc(P.x,P.z)],world:g,sky:S,extra:_,wheels:ht,found:q,roads:L,lake:u,edge:ds,heightAt:f,events:Gt,traffic:jt,smash:kt,lamps:Pt,night:r,fallen:()=>kt.count()+Pt.count(),count:()=>`${q.size}/${ht.length} wheels, ${Gt.won()}/${Gt.events.length} events`,surface(P){ce=Sc(P.x,P.z);let vt=Math.hypot(P.x-u.x,P.z-u.z)<u.r,ot=Oe[a[ce]];Lt.patch=vt||h(P.x,P.z).d>rr+.5&&Math.hypot(P.x,P.z)>18,Vt.grip=vt?o.lake.grip:ot.patchName==="ice"?4.2:ot.grip,Vt.patchName=vt?o.lake.word:ot.patchName==="ice"?"snow":ot.patchName,Vt.dust=ot.dust},near(P,vt){let ot=[],At=Math.floor(P/20),at=Math.floor(vt/20);for(let Bt=-1;Bt<=1;Bt++)for(let xt=-1;xt<=1;xt++){let Ft=z.get(`${At+Bt},${at+xt}`);Ft&&ot.push(...Ft)}return ot.push(...jt.solids(P,vt)),ot},nearestRoad:(P,vt)=>h(P,vt),update(P,vt){let ot=Gt.update(P,vt,jt.busy),At=jt.update(P,vt,!Gt.line);ot=ot||At,Pt.update(P,vt);let at=kt.update(P,vt);at&&!ot&&(ot=Gt.line?{nitro:at.nitro,strike:at.strike}:at);for(let xt of ht)!q.has(xt.n)&&Math.hypot(xt.x-P.x,xt.z-P.z)<3.2&&Math.abs(P.y+1-xt.y)<3&&(q.add(xt.n),ut.set("wheels"+c,[...q]),xt.group.visible=!1,ot={text:q.size===ht.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${q.size}/${ht.length}`,secs:2,tone:880});let Bt=Math.round(Math.hypot(P.vx,P.vz)*3.6);for(let xt of F){let Ft=P.x*Math.sin(xt.a)+P.z*Math.cos(xt.a),N=Math.abs(P.x*Math.cos(xt.a)-P.z*Math.sin(xt.a));if($t&&N<rr+1&&($t[xt.k]-xt.far)*(Ft-xt.far)<0&&Bt>40){let T=ut.get("trap"+c+xt.k)||0;Bt>T&&ut.set("trap"+c+xt.k,Bt),ot=Gt.record("trap"+xt.k,Bt)}}if($t=F.map(xt=>P.x*Math.sin(xt.a)+P.z*Math.cos(xt.a)),P.air&&!Qt&&(Qt={x:P.x,z:P.z,t:0}),Qt&&P.air&&(Qt.t+=vt),Qt&&!P.air){let xt=Math.round(Math.hypot(P.x-Qt.x,P.z-Qt.z));if(Qt.t>.45&&xt>=5){let Ft=ut.get("jump"+c)||0;xt>Ft&&ut.set("jump"+c,xt),ot=Gt.record("jump",xt)}Qt=null}return ot},moved(){$t=null,Qt=null,Gt.stop(),jt.stop()},frame(P,vt,ot,At,at){jt.frame(P,vt,()=>!ot&&!Gt.target,At,at),kt.frame(P),Pt.frame(P),ye+=vt;let Bt=Oe[a[Sc(P.x,P.z)]].air;Bt!==Re&&(Re=Bt,i(Bt));for(let xt of ht)xt.spinner.rotation.y=ye*2+xt.n;for(let xt of D.values())xt.visible=Math.hypot(xt.userData.x-P.x,xt.userData.z-P.z)<430;n.fog.color.lerp(M(Ot,Sc(P.x,P.z)),Math.min(1,vt*1.5))}}}var E2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",K_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>E2[n%32]).join(""),Cm=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Im=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Ec="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}|made-[0-8]s?[b-df-hj-np]{6,20}",OI=new RegExp(`^(?:roam|roam-isles|${Ec})$`);var bo=40,w2=.045;function j_(n,t,e){let i=new Map,s=new W;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let d=new Float32Array(bo*12),u=new Float32Array(bo*16),g=[];for(let M=0;M<bo-1;M++)for(let S of[0,2]){let y=M*4+S;g.push(y,y+1,y+5,y,y+5,y+4)}let _=new Me;_.setIndex(g),_.setAttribute("position",new Qe(d,3)),_.setAttribute("color",new Qe(u,4));let p=new ie(_,new be({vertexColors:!0,transparent:!0,depthWrite:!1,side:Xe,fog:!1}));p.frustumCulled=!1,n.add(p);let x={tag:c,dot:h,text:f,ribbon:p,geo:_,pos:d,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=w2,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>bo-1&&l.trail.shift());let d=[...l.trail,c],u=new wt(c.colour);for(let g=0;g<bo;g++){let _=d[Math.max(0,g-(bo-d.length))],p=Ct((g-(bo-d.length))/d.length,0,1),x=2.2,M=_.x-Math.sin(_.h)*x,S=_.z-Math.cos(_.h)*x,y=.3+p*.55,w=Math.cos(_.h)*y,b=-Math.sin(_.h)*y;l.pos.set([M-w,_.y+.75,S-b,M+w,_.y+.75,S+b,M,_.y+.45,S,M,_.y+1.15,S],g*12);for(let m=0;m<4;m++)l.col.set([u.r,u.g,u.b,p*.8],(g*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let d of i.keys())l.some(u=>u.id===d)||o(d);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360);for(let d of l){let u=i.get(d.id)||r(d.id);a(u,d,h),s.set(d.x,d.y+2.7,d.z).applyMatrix4(t.matrixWorldInverse);let g=s.z>-1,_=Math.max(1,Math.abs(s.z)),p=s.x/(_*f*t.aspect),x=g?-1:s.y/(_*f),M=g?"\u25BC ":p<-.92?"\u25C0 ":p>.92?"\u25B6 ":"";p=Ct(p,-.86,.86),x=Ct(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((p+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let S=Math.hypot(d.x-c.x,d.z-c.z),y=`${M}${d.name} ${zr(S,S<100?1:10)}`;y!==u.said&&(u.said=y,u.text.textContent=y),u.dot.style.background=d.colour,u.tag.style.opacity=S<9&&!M?.35:1}}}}var Q_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",ty=280,or={go:.15,side:.25,turn:.06,high:.3};function Pm(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(ty,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],d=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,g=Le(f[0],d[0],u),_=Le(f[1],d[1],u),p=Le(f[2],d[2],u),x=f[3]+Fe(f[3],d[3])*u,M=1/0,S=o;for(let D=Math.max(0,o-10);D<=Math.min(i.length-1,o+45);D++){let z=(i[D].pos.x-g)**2+(i[D].pos.z-p)**2;z<M&&(M=z,S=D)}o=S;let y=i[o],w=g-y.pos.x,b=p-y.pos.z,m=w*y.r.x+b*y.r.z,v=Ct(Math.round(((o-s)*fn+w*y.t.x+b*y.t.z-a)/or.go),0,255);a+=v*or.go;let L=_-y.pos.y-Zn(y,m)-(w*y.t.x+b*y.t.z)*T2(i,o),R=v*65536+Ct(Math.round(m/or.side)+32,0,63)*1024+Ct(Math.round(Fe(Math.atan2(y.t.x,y.t.z),x)/or.turn)+16,0,31)*32+Ct(Math.round(L/or.high),0,31);for(let D of[262144,4096,64,1])l+=Q_[Math.floor(R/D)%64]}return l}var T2=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/fn:0;function Lm(n,t,e){if(n.length%4||n.length<40||n.length>ty*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+Q_.indexOf(f),0);o+=Math.floor(c/65536)*or.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*or.side,turn:(Math.floor(c/32)%32-16)*or.turn,high:c%32*or.high})}let a=(l,c,h)=>{let[f,d,u,g]=[c-1,c,c+1,c+2].map(_=>r[Ct(_,0,r.length-1)][l]);return d+.5*h*(u-f+h*(2*f-5*d+4*u-g+h*(3*(d-u)+g-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),d=h-f,u=Ct(s+a("gone",f,d)/fn,0,i.length-1.001),g=Math.floor(u),_=u-g,p=i[g],x=i[g+1],M=Ct(a("side",f,d),-8,8),S=Math.atan2(p.t.x,p.t.z),y=w=>Le(p.pos[w]+p.r[w]*M,x.pos[w]+x.r[w]*M,_);return[y("x"),Le(p.pos.y,x.pos.y,_)+Zn(p,M)+Math.max(0,Le(r[f].high,r[f+1].high,d)),y("z"),S+Fe(S,Math.atan2(x.t.x,x.t.z))*_+Le(r[f].turn,r[f+1].turn,d)]})}var Hr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>wa.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},Dm=Object.keys(Hr),A2=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${Dm.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Hr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Lf="1.5",ey=n=>n.setRGB(n.r**Lf,n.g**Lf,n.b**Lf);function ny(n){let t={uPattern:{value:0},uSecond:{value:new wt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+A2).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Lf+" ) );")},t}var iy=(n,t,e)=>{n.uPattern.value=Math.max(0,Dm.indexOf(t)),n.uSecond.value.set(e)},sy=(n,t,e,i)=>Hr[Dm[n.uPattern.value]].look(t,e,i);var R2=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Uf=n=>Object.assign(new Xl(n),{onBeforeCompile:R2}),C2=(n,t)=>new be({color:new wt(n).multiplyScalar(t)}),ry=Uf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Df=Uf({color:14278374,metalness:1,roughness:.18}),I2=new Pi({color:1316379,metalness:.2,roughness:.6}),oy=new Pi({color:1052948,roughness:.85}),P2=C2(16773583,2.3),L2=new Pi({color:14100014,roughness:.4});function Nf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=wa.clamp((t-r)/(a-r),0,1),d=a-r,u=(l-s)/Math.max(.001,a-i)*d,g=(h-o)/Math.max(.001,c-r)*d,_=f*f,p=_*f;return(2*p-3*_+1)*o+(p-2*_+f)*u+(-2*p+3*_)*l+(p-_)*g}}var Ee=-2.16,je=2.3,hy={Comet:{width:[[Ee,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[je,.8]],shoulder:[[Ee,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[je,.47]],deck:[[Ee,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[je,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Ee,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[je,.96]],shoulder:[[Ee,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[je,.72]],deck:[[Ee,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[je,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Ee,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[je,.6]],shoulder:[[Ee,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[je,.4]],deck:[[Ee,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[je,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Ee,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[je,1]],shoulder:[[Ee,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[je,.8]],deck:[[Ee,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[je,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Ee,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[je,.72]],shoulder:[[Ee,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[je,.52]],deck:[[Ee,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[je,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Ee,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[je,.74]],shoulder:[[Ee,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[je,.74]],deck:[[Ee,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[je,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Ee,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[je,1]],shoulder:[[Ee,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[je,.9]],deck:[[Ee,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[je,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},D2=n=>({width:Nf(n.width),shoulder:Nf(n.shoulder),deck:Nf(n.deck)}),ar=.46,Na=[[1.36,.99],[-1.32,1.05]];function N2(n){let t=.32;for(let[e]of Na){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,ar+Math.sqrt(s*s-i*i)))}return t}function U2({width:n,shoulder:t,deck:e},i){let s=n(i),r=N2(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Da(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,d)=>{for(let u=e;u<=i;u++)r.push(n[d][u][0]*c,n[d][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let d=0;d<a-1;d++){let u=h+f*a+d,g=u+1,_=u+a,p=_+1;c>0?o.push(u,g,_,g,p,_):o.push(u,_,g,g,_,p)}}let l=new Me;return l.setAttribute("position",new Jt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function ay(n,t,e){let i=new Ii([...n.map(([r,o])=>new bt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new bt(-r,o))]),s=new ao(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function ly(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new He().compose(new W(i,s,r),new Ri().setFromEuler(new Oi(o,a,l)),new W(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Br(e)]))}}}var pe=(n,t,e)=>new En(n,t,e),An=(n,t,e=16,i=n)=>new ei(n,i,t,e),F2={};function O2(n){let t=hy[n],e=D2(t),{width:i,deck:s}=e,r=ly(),o=[];for(let b=0;b<=72;b++)o.push(Ee+(je-Ee)*b/72);let a=o.map(b=>U2(e,b));r.add("trim",Da(a,o,0,3)),r.add("paint",Da(a,o,3,9)),r.add("paint",ay(a[0],Ee,!1)),r.add("paint",ay(a.at(-1),je,!0));let l=Nf(t.roof),c=[];for(let b=0;b<=40;b++)c.push(t.from+(t.front-t.from)*b/40);let h=c.map(b=>{let m=l(b),v=s(b)-.02,L=Math.max(0,m-v),R=Math.min(1,L/.5);return[[.86-.06*R,v],[.84-.26*R,v+L*.9],[(.84-.26*R)*.86,v+L*.975],[0,v+L]]});r.add("glass",Da(h,c,0,1)),r.add("paint",Da(h,c,1,2));let f=t.front-.72;r.add("paint",Da(h,c,2,3,b=>b>t.glassTail&&b<f)),r.add("glass",Da(h,c,2,3,b=>b<=t.glassTail||b>=f));for(let b of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),v=s(m);r.add("paint",pe(.05,l(m)-v,.11),b*.71,(l(m)+v)/2-.02,m,0,0,b*.42);for(let L of[-.62,.62])r.add("trim",pe(.012,.42,.018),b*(i(L)+.003),.66,L,0,0,b*-.04);r.add("chrome",pe(.03,.03,.16),b*(i(-.42)+.005),.78,-.42)}let d=i(2.2),u=s(je)-.43;if(r.add("trim",pe(d*1.85,.05,.24),0,.29,2.2),r.add("trim",pe(d*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let b of[-1,1])r.add("chrome",An(.2,.1,20),b*.56,.82,2.14,Math.PI/2-.12),r.add("head",An(.155,.1,20),b*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",pe(.5,.03,.03),0,.62,2.32),r.add("chrome",pe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",pe(d*1.8,.2,.04),0,s(je)-.13,2.3);for(let b of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",An(.115,.05,18),b,s(je)-.13,2.32,Math.PI/2),r.add("head",An(.09,.05,18),b,s(je)-.13,2.335,Math.PI/2);for(let b of[-.2,-.13,-.06])r.add("chrome",pe(.74,.014,.03),0,s(je)+b,2.325)}else if(n==="Wisp")r.add("head",pe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let b of[-.54,.54])r.add("trim",pe(.56,.04,.24),b*d/.85,s(2.04)+.012,2.04,.36,b>0?.14:-.14),r.add("head",pe(.46,.045,.085),b*d/.85,s(2.07)+.032,2.07,.36,b>0?.14:-.14);for(let b of[-1,1]){if(r.add("trim",pe(.12,.1,1.5),b*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",pe(.05,.035,.5),b*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let m=s(t.front-.28)+.1,v=i(t.front-.28);r.add("trim",pe(.2,.035,.05),b*(v-.14),m-.03,t.front-.28),r.add("paint",pe(.14,.085,.1),b*v,m,t.front-.28,0,b*.2)}let g=i(Ee),_=s(Ee)-.16;if(r.add("trim",pe(g*1.8,.26,.05),0,_-.02,Ee-.015),n==="Badger"||n==="Pebble")for(let b of[-1,1])for(let m of[0,.15])r.add("brake",An(.075,.05,16),b*(g-.2),_-.08+m,Ee-.04,Math.PI/2);else if(n==="Thumper")for(let b of[-1,1])for(let m=0;m<3;m++)r.add("brake",pe(.15,.16,.04),b*(g-.2-m*.2),_,Ee-.045);else{if(r.add("brake",pe(g*1.67,.085,.04),0,_+.02,Ee-.045),n==="Comet")for(let b of[-.72,.72])r.add("brake",pe(.3,.05,.04),b,_-.08,Ee-.045);if(n==="Arrow")for(let b of[-1,1])r.add("brake",An(.07,.05,16),b*.62,_-.1,Ee-.04,Math.PI/2)}r.add("chrome",pe(.44,.12,.02),0,_-.085,Ee-.05),r.add("trim",pe(.34,.05,.02),0,_-.085,Ee-.055),r.add("trim",pe(1.7,.14,.3),0,.36,Ee+.08,-.25);for(let b of[-.24,0,.24])r.add("trim",pe(.035,.13,.36),b,.31,Ee);for(let b of[-.55,.55])r.add("chrome",An(.095,.2),b,.47,Ee-.04,Math.PI/2),r.add("trim",An(.068,.02),b,.47,Ee-.145,Math.PI/2);for(let[b,m]of Na)for(let v of[-1,1])r.add("trim",An(.25,.04,20),v*(m+.08),ar,b,0,0,Math.PI/2),r.add("caliper",pe(.07,.14,.2),v*(m+.125),ar+.15,b);if(n==="Comet"){let b=new Ii;b.moveTo(-.22,0),b.quadraticCurveTo(.02,.09,.22,.02),b.quadraticCurveTo(0,-.02,-.22,0);let m=new Zs(b,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let v of[-1,1])r.add("trim",pe(.05,.2,.46),v*1.05,1.3,-1.93),r.add("trim",pe(.07,.3,.16),v*.66,1.11,-1.89,-.2);for(let v=0;v<5;v++)r.add("trim",pe(.9,.03,.06),0,s(-1.34-v*.12)+.03,-1.34-v*.12)}else if(n==="Badger"){r.add("paint",pe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",pe(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",pe(.19,.14,.09),m,1.65,.02),r.add("head",pe(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",pe(.36,.32,.04),m*1.02,.3,-1.92);let b=new Fn(.62,.055,6,16,Math.PI);b.rotateY(Math.PI/2);for(let[m]of Na)for(let v of[-1,1])r.add("trim",b,v*(i(m)-.01),ar-.02,m)}else if(n==="Thumper"){let b=(m,v,L)=>{for(let R of[-1,1])for(let D=0;D<16;D++){let z=m+(v-m)*D/16,k=m+(v-m)*(D+1)/16,V=L(z),J=L(k);r.add("trim",pe(.2,.012,Math.hypot(k-z,J-V)+.012),R*.2,(V+J)/2+.034,(z+k)/2,-Math.atan2(J-V,k-z))}};b(t.front,je-.06,s),b(t.glassTail,f,m=>l(m)-.03),r.add("paint",pe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",pe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",pe(2,.07,.26),0,s(Ee)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",pe(1.7,.045,.3),0,1.16,-2,-.1);for(let b of[-1,1])r.add("paint",pe(.045,.32,.3),b*.84,1.02,-1.98,-.15),r.add("trim",pe(.03,.1,1.1),b*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let b of[-1,1])r.add("chrome",pe(.04,.04,.9),b*.42,1.98,-.3);for(let b of[-.62,0])r.add("chrome",pe(.88,.03,.04),0,2,b);r.add("caliper",pe(.66,.22,.44),0,2.12,-.32);for(let b of[-1,1])r.add("trim",pe(.05,.235,.455),b*.2,2.12,-.32);r.add("trim",An(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Ji(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",pe(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",pe(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",pe(2,.34,.09),0,1.05,-2.1),r.add("trim",pe(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",An(.05,.72,10),m*.82,1.52,-.86),r.add("trim",An(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",An(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",An(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",An(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",An(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",An(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",An(.05,.95,10),1,1.42,.78),r.add("trim",pe(.13,.13,.16),1,1.9,.82);let b=new Fn(.64,.07,6,16,Math.PI);b.rotateY(Math.PI/2);for(let[m]of Na)for(let v of[-1,1])r.add("trim",b,v*(i(m)-.01),ar-.02,m);r.add("caliper",An(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Fn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let b=new Ii;b.moveTo(-.5,0),b.lineTo(.45,0),b.lineTo(-.4,.42),b.lineTo(-.55,.4);let m=new Zs(b,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let v of[-1,1])r.add("paint",m,v*.9,.96,-1.65),r.add("paint",An(.04,.75,12,.2),v*.42,1.02,-1.45,-Math.PI/2+.2)}let p=[[.27,-.2],[.4,-.22],[.455,-.17],[ar,-.08],[ar,.08],[.455,.17],[.4,.22],[.27,.2]].map(([b,m])=>new bt(b,m)),x=new Vl(p,24);x.rotateZ(Math.PI/2);let M=ly(),S=t.spokes,y=new Fn(.29,.035,8,24);y.rotateY(Math.PI/2);for(let b of[-1,1]){M.add("rim",y,b*.19);for(let m=0;m<S*2;m++){let v=(Math.floor(m/2)/S+(m%2?.2:-.2)/S)*Math.PI*2;M.add("rim",pe(.035,.27,.15/S+.006),b*.19,Math.cos(v)*.15,Math.sin(v)*.15,v)}M.add("rim",An(.085,.05,12),b*.2,0,0,0,0,Math.PI/2)}let w=(b,m)=>{let v=new Ir(b,m,12,1,!0);return v.translate(0,m/2,0),v.rotateX(-Math.PI/2),v};return{lamp:_,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:w(.2,2),flameInner:w(.11,1.1)}}var uy=(n,t)=>new be({color:new wt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Bn,depthWrite:!1,side:Xe}),B2=uy(16738836,1.15),k2=uy(3120383,1.25),z2=new yi({map:Ki(),color:16722462,transparent:!0,opacity:0,blending:Bn,depthWrite:!1});function Nm(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Uf({color:t,metalness:.75,roughness:.24,envMap:Df.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var cy=85,H2=new ci({vertexColors:!0});function G2(n,t,e,i){let s=i.uSecond.value,r=new wt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new wt,c=(f,d,u=0,g=0,_=0,p=1)=>{let x=f.index?f.toNonIndexed():f.clone(),M=x.attributes.position.count,S=new Float32Array(M*3);l.set(d);for(let y=0;y<M;y++)l.toArray(S,y*3);if(d===e)for(let y=0,w=x.attributes.position;y<M;y++)ey(r.copy(l).lerp(s,sy(i,w.getX(y),w.getY(y),w.getZ(y)))).toArray(S,y*3);x.deleteAttribute("uv"),x.scale(p,p,p),x.translate(u,g,_),x.setAttribute("color",new Qe(S,3)),a.push(x)};for(let[f,d]of Object.entries(n.body))o[f]!==void 0&&c(d,o[f],0,t.lift,0);for(let[f,d]of Na)for(let u of[-1,1]){let g=[u*d,ar*t.wheel,f,t.wheel];c(n.tyre,1052948,...g),c(n.rim,13225430,...g)}let h=new ie(Br(a).scale(t.size||1,t.size||1,t.size||1),H2);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function Um(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?cy-10:cy);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function wc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),iy(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Os(n=15659509,t=!1,e="Comet"){let i=hy[e],s=F2[e]||=O2(e),r=new Ue,o=new Ue,a=i.size||1;r.add(o);let l=new Ue;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Uf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=ny(c),f=new Pi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),d={paint:c,trim:I2,glass:ry,chrome:Df,head:P2,brake:f,caliper:L2,rubber:oy};for(let[x,M]of Object.entries(s.body)){let S=new ie(M,d[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],g=[];for(let[x,M]of Na)for(let S of[-1,1]){let y=new Ue,w=new Ue;y.position.set(S*M*a,ar*i.wheel*a,x*a),y.scale.setScalar(i.wheel*a),y.add(w);let b=new ie(s.tyre,oy);b.castShadow=!0;let m=new ie(s.rim,Df);g.push(m),w.add(b,m),r.add(y),u.push({hub:y,spin:w,front:x>0})}let _=[];for(let x of[-.55,.55]){let M=new Ue;M.position.set(x,.47,Ee-.14),M.visible=!1,M.add(new ie(s.flameOuter,B2),new ie(s.flameInner,k2)),l.add(M),_.push(M)}let p=new Ci(z2.clone());if(p.position.set(0,s.lamp,Ee-.12),p.scale.set(2.6,.7,1),p.visible=!1,l.add(p),t){let x=new be({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(M=>{M.isMesh&&(M.material=x,M.castShadow=M.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>G2(s,i,c.color,h),body:o,wheels:u,rims:g,flames:_,halo:p,skin:c,brake:f,shiny:[c,ry,Df]},r}var ms={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},So={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Fm={Bronze:1,Silver:2,Gold:3},Eo=()=>{let n=ut.get("tour");return n&&typeof n=="object"?n:{}},fy=(n,t)=>{let e=Fm[n]||0;e>(ut.get("rank")||0)&&ut.set("rank",e);let i=Eo();t.startsWith("tour-")&&e>(i[t]||0)&&ut.set("tour",{...i,[t]:e})},Om=n=>Object.keys(Fm).find(t=>Fm[t]===n)||"",V2=()=>(ut.get("wheels")?.length||0)+(ut.get("wheels-isles")?.length||0),Bm=n=>{let t=ms[n].need;if(!t)return!0;let e=Object.values(Eo());return V2()>=t.wheels||t.medal&&(ut.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},dy=n=>{let t=ms[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var km=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function py(n){return km.map(t=>{let e=Os(t.paint,!1,t.body);return wc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function W2({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*fn/(53.5+17*i)}function my(n,t){let{S:e,start:i,finish:s}=t,r=W2(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*fn));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*fn));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+fn/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],$2(o,t,h,a/c/c)}}var X2={Gold:.955,Silver:.985,Bronze:1.035};function gy(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*X2[r.medal]))}var Ff=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function $2(n,t,e,i){let{S:s}=t,r=s.length,o=Ff(s.map((u,g)=>Ct(n.lane*(1-Math.min(1,n.times[g]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let g=o[u.i]>=u.off?1:-1,_=3.2;if(Math.abs(o[u.i]-u.off)>_)continue;let p=Math.abs(u.off+g*_)<6?u.off+g*_:u.off-g*_;for(let x=-30;x<=22;x++){let M=u.i+x;if(M<0||M>=r)continue;let S=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[M]=Le(o[M],p,S*S*(3-2*S))}}let a=s.map((u,g)=>[u.pos.x+u.r.x*o[g],u.pos.z+u.r.z*o[g]]),l=a.map((u,g)=>{let _=a[Math.min(g,r-2)],p=a[Math.min(g,r-2)+1];return Math.atan2(p[0]-_[0],p[1]-_[1])}),c=Ff(l.map((u,g)=>g?Fe(l[g-1],u)/fn:0),3),h=Ff(c.map((u,g)=>Math.sign(u)*.34*Ct((e[g]*e[g]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=Ff(e.map((u,g)=>g<r-1?(e[g+1]**2-u*u)/(2*fn):0),2),d=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&d.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/fn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:d,pull:t.biome.gravity||30}}function Of(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*fn,d=Math.sign(f)*Ct((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-d*a)*(h.form||1),h.chasing=d*a<-.02;let u=0,g=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let p=_===c?_.side:_.plan.line[_.i]+_.dodge,x=g+h.dodge-p;_!==h&&Math.abs(h.i-_.i)*fn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-g,6-g)}Tc(h,t)}}function Tc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=p=>Le(p[s],p[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=Le(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Le(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let d=Le(r.y,o.lift<r.lift-1?r.y:o.y,c)+Zn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/fn;n.air=!1;for(let p of a.jumps){let x=i-p.at,M=p.y+p.up*x-a.pull/2*x*x;x>0&&x<4&&M>d&&(d=M,u=(p.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,d,n.z);let g=a.h[s]+Fe(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(u),g+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Ct(n.v*n.v*_/42,-1,1)*.085,f.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let p of f.wheels)p.spin.rotation.x=i*40,p.front&&(p.hub.rotation.y=Ct(_*9-n.slip*1.1,-.5,.5))}var Mi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],Ac={Relaxed:.93,Normal:1,Expert:1.05},xy=[10,7,5,3],wo="You",zm=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([wo,...km.map(e=>e.name)].map(e=>[e,0])),last:[]}),Bf=n=>`tour-${Mi[n.k].tracks[n.race]}${Mi[n.k].how||""}`,Ua=n=>n.race>=Mi[n.k].tracks.length,q2={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function _y(n,t){let[e,i]=q2[t.medal],s=un(wn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Ac[n.level]}function yy(n,t){t.forEach((e,i)=>{n.points[e]+=xy[i]}),n.last=t,n.race++,ut.set("cupNow",Ua(n)?null:n)}var Hm=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:xy[n.last.indexOf(t)]||0})),To=()=>{let n=ut.get("cups");return n&&typeof n=="object"?n:{}};function vy(n,t){let e=To(),i=Mi[n.k].name;t<(e[i]||9)&&ut.set("cups",{...e,[i]:t})}function kf(){let n=ut.get("cupNow"),t=n&&Mi[n.k]&&Ac[n.level]&&zm(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Ua(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Gm={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function My(n){let t=To(),e=kf();return Mi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(f=>`${(i.how==="s"?_o(Gn[f-1][1]):Oe[Gn[f-1][1]]).emoji} ${Gn[f-1][0]}`).join(", ");let c=t[i.name],h=c?`${Gm[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var by=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],Y2=[14723374,12174550,12154431];function Sy(n){let t=null,e=0,i=new W;function s(){t=new Ue,by.slice(0,3).forEach(({x:o,h:a},l)=>{fi(3.7,a,5.6,1778227,o,a/2,0,t),fi(3.8,.12,5.7,Y2[l],o,a-.04,0,t);let c=Ia(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:d},u)=>{let{x:g,h:_,z:p=0}=by[u],x=new W(g,_+.02,p).applyAxisAngle(new W(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(d.position.copy(x),d.rotation.set(0,c,0),d.visible=!0,r(d.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Rc=20,zf=["TV","Chase","Low","Above","Free"],Ey=["roadside","low","roadside","above","front","roadside","chase","circle"],Ay=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],wy=10,Ty=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Ry(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,d=0,u=0,g=new W,_=new W;function p(y,w,b){let m=Math.max(0,w),v=1/0;for(let L=m;L<=Math.min(t.n,b);L++){let R=t.S[L].pos,D=(R.x-y[0])**2+(R.z-y[2])**2;D<v&&(v=D,m=L)}return m}let x=(y,w=y.i)=>{let b=t.S[w];return(y.x-b.pos.x)*b.r.x+(y.z-b.pos.z)*b.r.z};function M(y){let w=n.position,b=p([w.x,0,w.z],y.i-10,y.i+10),m=t.S[b],v=x(w,b),L=v-Ct(v,-me-.3,me+.3);w.x-=m.r.x*L,w.z-=m.r.z*L,w.y=Math.max(w.y,m.y+Zn(m,v)+.5)}function S(y,w,b){h-=b;let m=c==="roadside"&&y.i>u&&Math.hypot(g.x-y.x,g.z-y.z)>46;if(h>0&&!m)return c;let v=L=>t.S.slice(y.i,y.i+L).some(R=>R.tunnel);if(c=Ey[l++%Ey.length],h=4.2+l*7%5*.4,f=y.h,c==="roadside"){let L=y.i+Math.round(Ct(w*1.5,24,88)/fn),R=l%4<2?1:-1,D=0,z=0;for(let k=0;k<24&&!z;k++){let V=L+(k>>1)*2,J=k%2?-R:R;!t.beside.some(([nt,A,C])=>A===J&&Math.abs(nt-V)<=C)&&!t.S.slice(Math.max(0,V-30),V+4).some(nt=>nt.lift)&&(D=V,z=J)}if(!z||D>t.n-3||v(D-y.i+14))c="low";else{let k=t.S[D],V=z*(me+2.6);g.set(k.pos.x+k.r.x*V,k.pos.y+Zn(k,V)+1.8+l%3*.9,k.pos.z+k.r.z*V),u=D,h=7}}else(c==="above"||c==="circle")&&v(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Rc)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=Ct(y,0,this.length),a=0,h=0;let w=Math.floor(r*Rc);o=i?i[w][0]:p(e[w],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,w){let b=Math.min(e.length-2,Math.floor(r*Rc)),m=Ct(r*Rc-b,0,1),v=C=>e[Ct(C,0,e.length-1)],[L,R,D,z]=[b-1,b,b+1,b+2].map(v),k=Math.hypot(D[0]-R[0],D[2]-R[2])>12;y.x=k?R[0]:Ty(L[0],R[0],D[0],z[0],m),y.z=k?R[2]:Ty(L[2],R[2],D[2],z[2],m),y.y=k?R[1]:Le(R[1],D[1],m),y.h=R[3]+Fe(R[3],D[3])*m;let V=r>=this.length||k?0:Rc;if(y.vx=(D[0]-R[0])*V,y.vz=(D[2]-R[2])*V,y.vy=(D[1]-R[1])*V,!i)return y.i=o=p(R,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let J=i[b],nt=i[b+1]||J,A=C=>Le(J[C],nt[C],m);return y.i=J[0],y.drifting=!!J[1],y.boost=J[2],y.air=!!J[3],y.steer=A(4),y.charge=J[5],y.lead=A(6),w.roll=A(7),w.pitch=A(8),w.y=A(9),y.drifting&&(y.h-=y.steer*.2),J.slice(wy).map((C,B)=>A(wy+B))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,w){let b=Math.hypot(y.vx,y.vz),m=n.aspect<1?1.35:1;f+=Fe(f,y.h)*(1-Math.exp(-7*w)),d+=w*.3;let v=(D,z,k)=>n.position.set(y.x+Math.sin(D)*z*m,y.y+k,y.z+Math.cos(D)*z*m),L=50;_.set(y.x,y.y+.8,y.z);let R=this.shot==="TV"?S(y,b,w):this.shot.toLowerCase();if(R==="roadside")n.position.copy(g),L=Ct(Math.atan(5.5*m/Math.max(4,g.distanceTo(_)))*115,12,62);else if(R==="chase")v(f+Math.PI,7.4,2.7),_.y+=.5,L=62;else if(R==="low")v(f+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,L=66;else if(R==="front")v(f+.35,6.4,1.3),L=56;else if(R==="above")v(f+Math.PI*.85,19,15),L=44;else if(R==="circle")v(d,9.5,2.6),L=52;else{let{yaw:D,up:z,far:k}=this.free,V=Math.cos(z)*k;n.position.set(y.x+Math.sin(D)*V,y.y+.7+Math.sin(z)*k,y.z+Math.cos(D)*V)}["chase","low","front","circle"].includes(R)&&M(y),n.lookAt(_),n.fov=L,n.updateProjectionMatrix()}}}async function Cy(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let d=document.createElement("a");return d.href=URL.createObjectURL(h),d.download=e,d.click(),setTimeout(()=>URL.revokeObjectURL(d.href),1e4),"Photo saved to your downloads."}var Fa={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Iy=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,Py=()=>Object.fromEntries(Object.entries(Fa).map(([n,[,t]])=>[n,[...t]])),Gi=Py();{let n=ut.get("keys");n&&Object.keys(Fa).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Iy.test(e)))&&(Gi=Object.fromEntries(Object.keys(Fa).map(t=>[t,n[t].slice(0,2)])))}var Hf=n=>Object.keys(Gi).find(t=>Gi[t].includes(n));function Ly(n,t){if(!Iy.test(t))return!1;let e=Gi[n][0],i=Hf(t);return i===n?Gi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(Gi[i]=Gi[i].filter(s=>s!==t),Gi[i].length||(Gi[i]=[e])),Gi[n][0]=t),ut.set("keys",Gi),!0}function Dy(){Gi=Py(),ut.drop(n=>n==="keys")}var Ny=null,Uy=async()=>{try{Ny=await navigator.keyboard?.getLayoutMap?.()}catch{}},Vm={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},Z2=n=>(!Vm[n]||Vm[n].length===1&&!n.startsWith("Arrow"))&&Ny?.get(n)?.toUpperCase()||Vm[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Kn=n=>[...new Set(Gi[n].map(Z2))];var Oy="BOOTSPRINT1.",Ao=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Vf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Oa=(n,t,e=()=>!1)=>{let i={...Vf(n)};for(let[s,r]of Object.entries(Vf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&Ao(r)&&(i[s]=Ao(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Gf=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),Wf={tour:Oa,stats:Oa,eventWins:Oa,cups:(n,t)=>Oa(n,t,()=>!0),events:(n,t)=>Oa(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>Oa(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Gf(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Gf(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),made:(n,t)=>Gf(n,t,e=>typeof e=="string"&&!!us(e)).slice(0,8),badges:(n,t)=>Gf(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!Ao(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])Wf[n]=(t,e)=>Ao(e)?Ao(t)?Math.max(t,e):e:t;var J2=new RegExp(`^(?:${Ec})$`);async function By(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var Fy=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},K2=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function ky(){let n={best:{}};for(let e in Wf){let i=ut.get(e);i!==null&&(n[e]=i)}for(let e of ut.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=ut.get(e);Ao(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Oy+(typeof CompressionStream=="function"?"z"+Fy(await By(t,new CompressionStream("deflate-raw"))):"p"+Fy(t))}async function zy(n){let t=new RegExp(`${Oy.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=K2(t[2]);if(t[1]==="z"&&(s=await By(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Vf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in Wf)if(e[s]!==void 0&&e[s]!==null){let r=Wf[s](ut.get(s),e[s]);r!=null&&ut.set(s,r)}let i=0;for(let[s,r]of Object.entries(Vf(e.best)).slice(0,1e3)){if(!J2.test(s)||!Array.isArray(r)||!r.every(Ao)||r[0]<12||r.length>8)continue;let o=ut.get("best4."+s);o&&o.time<=r[0]||(ut.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Vn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Gy=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ni=()=>Gy(new Date),j2=()=>{let n=new Date;return n.setDate(n.getDate()-1),Gy(n)};function Wm(){let n=ut.get("streak");return n&&(n.day===ni()||n.day===j2())?n.n|0:0}function Vy(){let n=ut.get("streak");if(n?.day===ni())return n.n|0;let t=Wm()+1;return ut.set("streak",{day:ni(),n:t}),t}function Wy(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function Xm(n){let t=new RegExp(`^#race=(${Ec}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!us(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Xf(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function Xy(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Ba={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},Hy=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function $y({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let d=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${Hy(l,"drift boost")}`,c?`\u{1F4A5} ${Hy(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+d,`${i} ${e}`,`${Ba[r||""]} ${Vn(s)}, ${o} place`,a.map(g=>Ba[g]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var Jy=n=>{let t=ut.get(n);return t&&typeof t=="object"?t:{}},ka=Jy("stats"),qf=Jy("goals"),za=!1;function Yf(){let n=ni();return qf.day!==n&&(qf={day:n,n:{},done:[]}),qf}var $m=!1,qm=n=>{$m=n};function ln(n,t=1){if($m)return;let e=Yf();ka[n]=(ka[n]||0)+t,e.n[n]=(e.n[n]||0)+t,za=!0}function Ro(n,t){if($m)return;let e=Yf();t>(ka[n]||0)&&(ka[n]=t,za=!0),t>(e.n[n]||0)&&(e.n[n]=t,za=!0)}function cr(){!za||cr.off||(za=!1,ut.set("stats",ka),ut.set("goals",qf))}function Ym(){za=!1,cr.off=!0}var De=n=>ka[n]||0,lr=n=>n===1?"":"s",qy=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${lr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${lr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${lr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${lr(n)}`,[1,2]],["km",n=>`Drive ${Mo(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Mo(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${lr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${lr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${lr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${lr(n)} in free roam`,[1,2]],...Object.entries(Oe).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${lr(e)} in ${t.label}`,[1,2]])];function Zf(){let n=Yf(),t=un(wn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=qy[Math.floor(t()*qy.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${ts(o).split(" ")[0]} of ${Mo(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function Zm(){let n=Zf().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Yf().done.push(t.i),ln("stars");return n.length&&cr(),n}var Co=()=>Math.floor(De("stars")),Q2=()=>(ut.get("wheels")?.length||0)+(ut.get("wheels-isles")?.length||0),$f=(n,t=1)=>Object.entries(Eo()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,Yy=()=>Object.values(To()).filter(n=>n===1).length,Zy=n=>Mo(Math.floor(n)),tA=[["\u{1F3C1}","First Finish","Finish a race",()=>De("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>De("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>De("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>De("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>De("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>De("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>De("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>De("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${sr(285)}`,()=>De("top"),285,sr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>De("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Mo(500)}`,()=>De("km"),500,Zy],["\u{1F949}","Medal Wall",`Win a medal on all ${Gn.length} tracks`,()=>$f(""),Gn.length],["\u{1F947}","Golden",`Win gold on all ${Gn.length} tracks`,()=>$f("",3),Gn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>$f("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>$f("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",Yy,1],["\u{1F451}","Clean Sweep",`Win all ${Mi.length} cups`,Yy,Mi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",Q2,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(ut.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>De("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>De("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>De("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>De("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>De("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Mo(15)} in one marathon`,()=>De("marathonKm"),15,Zy],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>De("built"),1]],Cc=()=>tA.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function Jm(){let n=ut.get("badges")||[],t=Cc().filter(e=>e.won&&!n.includes(e.name));return t.length&&ut.set("badges",[...n,...t.map(e=>e.name)]),t}function Ky(){let n=ut.get("made")||[];ut.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of ut.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=ut.get(i);s?.path&&ut.set(i,{time:s.time,splits:s.splits})}}var eA={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Ic=[56,20,56],jy={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},nA=jy.rain.drops,iA=120,Km=30,jm=1400;function Qy(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(B,H)=>{let F=Math.random()*Math.PI*2,q=4+Math.random()*7;i.set([Math.cos(F)*q,Math.sin(F)*q*.65,H],B*3)};for(let B=0;B<70;B++)r(B,-5-Math.random()*40);let o=new Me;o.setAttribute("position",new Qe(s,3));let a=new Ar({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new ro(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:iA},()=>{let B=new Ci(new yi({map:Ki(),transparent:!0,depthWrite:!1}));return B.visible=!1,n.add(B),{m:B,life:0,max:1,v:new W,grow:0,alpha:1}}),h=new qn(.38,1);h.rotateX(-Math.PI/2);let f=new li(h,new be({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),jm);f.frustumCulled=!1,f.count=0,n.add(f);let d=[null,null],u=new Ye,g=new W,_=new Float32Array(Km*6),p=new Me;p.setAttribute("position",new Qe(_,3));let x=new ro(p,new Ar({color:new wt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Bn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:Km},()=>({p:new W,v:new W,life:0})),S=0,y=0,w=0,b=420,m=Float32Array.from({length:b*4},()=>Math.random()),v=new Float32Array(b*3),L=new Me;L.setAttribute("position",new Qe(v,3));let R=new qs({map:Ki(),transparent:!0,depthWrite:!1,opacity:.85}),D=new Rr(L,R);D.frustumCulled=!1,D.visible=!1,n.add(D);let z=null,k=0,V=new Float32Array(nA*6),J=new Me;J.setAttribute("position",new Qe(V,3));let nt=new ro(J,new Ar({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));nt.frustumCulled=!1,nt.visible=!1,n.add(nt);let A=null,C=(B,H)=>(B%H+H)%H;return{air(B){if(A=jy[B]||null,A&&nt.material.color.set(A.color).multiplyScalar(A.bright),z=eA[B]||null,!z)return;let[H,F,,,q,Y]=z;R.color.set(H).multiplyScalar(Y?2:1),R.size=F*2,R.blending=Y?Bn:Ur,R.needsUpdate=!0,L.setDrawRange(0,q)},drift(B,H,F,q){if(nt.visible=!!A&&F,k+=B,nt.visible){let{box:ht,up:St,speed:Gt,drift:kt,tail:jt}=A,ne=Math.floor(A.drops*(q?.4:1)),gt=[H.x,H.y+St,H.z];J.setDrawRange(0,ne*2);for(let Pt=0;Pt<ne;Pt++){let Lt=m[Pt*2%m.length],Vt=m[(Pt*2+1)%m.length],Ot=m[Pt*3%m.length],ce=Gt*(1+Lt*.32),$t=[Lt*97*ht[0]/44+k*kt[0],Vt*61*ht[1]/22-k*ce,Ot*83*ht[2]/44+k*kt[1]];for(let Qt=0;Qt<3;Qt++)$t[Qt]=gt[Qt]+C($t[Qt]-gt[Qt],ht[Qt])-ht[Qt]/2;V.set([$t[0],$t[1],$t[2],$t[0]+jt[0],$t[1]+jt[1],$t[2]+jt[2]],Pt*6)}J.attributes.position.needsUpdate=!0}if(D.visible=!!z&&F,!D.visible)return;let[,,Y,Z,it,,ct=0]=z,Et=[H.x,H.y+2,H.z];for(let ht=0;ht<it;ht++){let St=m[ht*4],Gt=m[ht*4+1],kt=m[ht*4+2],jt=.7+m[ht*4+3]*.6,ne=[St*Ic[0]+k*ct*jt+Math.sin(k*jt+St*40)*Z,Gt*Ic[1]-k*Y*jt,kt*Ic[2]+Math.cos(k*jt*.8+kt*40)*Z];for(let gt=0;gt<3;gt++)v[ht*3+gt]=Et[gt]+C(ne[gt]-Et[gt],Ic[gt])-Ic[gt]/2}L.attributes.position.needsUpdate=!0},puff(B,H,F,q,Y=0,Z=1,it=0,ct=.7,Et=2,ht=.6,St=.65){let Gt=c[S++%c.length];Gt.m.position.set(B,H,F),Gt.m.scale.setScalar(ht),Gt.m.material.color.set(q),Gt.m.visible=!0,Gt.v.set(Y,Z,it),Gt.life=Gt.max=ct,Gt.grow=Et,Gt.alpha=St},mark(B,H,F,q){g.set(H,F+.06,q);let Y=d[B];if(!Y||Y.distanceTo(g)>6){d[B]=g.clone();return}let Z=Y.distanceTo(g);Z<.7||(u.position.copy(Y).lerp(g,.5),u.lookAt(g),u.scale.set(1,1,Z*1.05),u.updateMatrix(),f.setMatrixAt(y++%jm,u.matrix),f.count=Math.min(y,jm),f.instanceMatrix.needsUpdate=!0,Y.copy(g))},lift(){d[0]=d[1]=null},spark(B,H,F,q,Y){let Z=M[w++%Km];Z.p.set(B,H,F),Z.v.set(q+(Math.random()-.5)*9,2+Math.random()*5,Y+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(B=>{B.life=0,B.m.visible=!1}),M.forEach(B=>B.life=0),y=f.count=0,this.lift()},streak(B,H,F){if(a.opacity=F,l.visible=F>.01,!!l.visible){for(let q=0;q<70;q++){i[q*3+2]+=H*B*1.4,i[q*3+2]>-3&&r(q,-35-Math.random()*10);let Y=i[q*3],Z=i[q*3+1],it=i[q*3+2];s.set([Y,Z,it,Y,Z,it-H*.06],q*6)}o.attributes.position.needsUpdate=!0}},update(B){for(let H of c)H.life<=0||(H.life-=B,H.m.position.addScaledVector(H.v,B),H.m.scale.addScalar(H.grow*B),H.m.material.opacity=Math.max(0,H.life/H.max)*H.alpha,H.m.visible=H.life>0);M.forEach((H,F)=>{H.life>0&&(H.life-=B,H.v.y-=22*B,H.p.addScaledVector(H.v,B));let q=H.life>0?.025:0;_.set([H.p.x,H.p.y,H.p.z,H.p.x-H.v.x*q,H.p.y-H.v.y*q,H.p.z-H.v.z*q],F*6)}),p.attributes.position.needsUpdate=!0}}}function tv(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,g,_,p)=>{t.save(),t.translate(u,g),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+p.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function d(u,g,_){let p=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(p(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=y;for(let w of c.roads)t.beginPath(),w.forEach(([b,m],v)=>v?t.lineTo(p(b),x(m)):t.moveTo(p(b),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(p(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let y=p(S.px??S.x),w=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&y>-5&&y<i+5&&w>-5&&w<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,w,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let b=0;b<=8;b++){let m=S.from+(S.to-S.from)*b/8;t.lineTo(p(Math.sin(m)*S.r),x(Math.cos(m)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let y=p(S.x),w=x(S.z);y>0&&y<i&&w>0&&w<s&&t.fillRect(y-2,w-2,4,4)}let M=c.events.target;M&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(p(M.x),7,i-7),Ct(x(M.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let y=Ct(p(S.x),5,i-5),w=Ct(x(S.z),5,s-5),b=y===p(S.x)&&w===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,w,b?3.6:2,0,Math.PI*2),t.fill()}for(let S of _)t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(p(S.x),7,i-7),Ct(x(S.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();f(i/2,s/2,u.h,g)}return{load(u){if(c=u.roam?u:null,c)return;let g=u.S.slice(u.start,u.finish).map(v=>v.pos),_=g.map(v=>v.x),p=g.map(v=>v.z),x=Math.min(..._),M=Math.max(..._),S=Math.min(...p),y=Math.max(...p),w=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,y-S));a=v=>i/2-(v.x-(x+M)/2)*w,l=v=>s/2-(v.z-(S+y)/2)*w;let b=e.getContext("2d");b.setTransform(o,0,0,o,0,0),b.clearRect(0,0,i,s),b.lineJoin=b.lineCap="round";for(let[v,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])b.lineWidth=v,b.strokeStyle=L,b.beginPath(),g.forEach((R,D)=>D?b.lineTo(a(R),l(R)):b.moveTo(a(R),l(R))),b.stroke();let m=g.at(-1);b.fillStyle="#ffd21f",b.fillRect(a(m)-5,l(m)-3,10,6)},draw(u,g,_){if(c)return d(u,_,g);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let p of g)t.beginPath(),t.arc(a(p),l(p),4.5,0,Math.PI*2),t.fillStyle="#"+p.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,_)}}}var ke,Ni,Ha,Lc,Dc,Nc,Qm,t0,e0,Uc,n0,i0,s0,r0,o0,Fc,Oc,Jf,bi={muted:!!ut.get("muted"),volume:Ct(ut.get("volume")??.7,0,1)};function Kf(n){Object.assign(bi,n),ut.set("muted",bi.muted),ut.set("volume",bi.volume),Ni&&(Ni.gain.value=bi.muted?0:bi.volume*1.4)}var In=(n,t,...e)=>{let i=n==="gain"?ke.createGain():ke.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Pc=()=>{let n=ke.createBufferSource();return n.buffer=Ha,n.loop=!0,n.start(),n};function a0(){if(ke)return void(ke.state==="suspended"&&ke.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ke=new n,Ni=In("gain",{}),Ni.connect(ke.destination),Kf({}),Nc=In("lowpass",{frequency:600}),Qm=In("gain",{gain:0}),Nc.connect(Qm).connect(Ni),Lc=ke.createOscillator(),Lc.type="sawtooth",Lc.connect(Nc),Lc.start(),Dc=ke.createOscillator(),Dc.type="square";let t=In("gain",{gain:.35});Dc.connect(t).connect(Nc),Dc.start(),Fc=ke.createOscillator(),Fc.type="sawtooth",Oc=In("gain",{gain:0}),Jf=ke.createStereoPanner?.(),Fc.connect(In("lowpass",{frequency:900})).connect(Oc),(Jf?Oc.connect(Jf):Oc).connect(Ni),Fc.start(),Ha=ke.createBuffer(1,ke.sampleRate,ke.sampleRate);let e=Ha.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;t0=In("bandpass",{frequency:1250,Q:14}),e0=In("bandpass",{frequency:2100,Q:18}),Uc=In("gain",{gain:0}),Pc().connect(t0).connect(Uc),Pc().connect(e0).connect(Uc),Uc.connect(Ni),n0=In("gain",{gain:0}),Pc().connect(In("highpass",{frequency:2600})).connect(n0).connect(Ni),s0=In("bandpass",{frequency:500,Q:.7}),i0=In("gain",{gain:0}),Pc().connect(s0).connect(i0).connect(Ni),o0=In("bandpass",{frequency:2400,Q:.4}),r0=In("gain",{gain:0}),Pc().connect(o0).connect(r0).connect(Ni)}var ev=()=>({ac:ke,master:Ni,noise:Ha,silent:bi.muted||!bi.volume});function Ve(n,t=.15,e=.08){if(!ke||bi.muted)return;let i=ke.createOscillator(),s=In("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,ke.currentTime),s.gain.exponentialRampToValueAtTime(.001,ke.currentTime+t),i.connect(s).connect(Ni),i.start(),i.stop(ke.currentTime+t)}function nv(){if(!ke||bi.muted)return;let n=ke.currentTime,t=ke.createBufferSource(),e=In("bandpass",{Q:1.3}),i=In("gain",{gain:0});t.buffer=Ha,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ni),t.start(n),t.stop(n+.95)}function iv(n=1){if(!ke||bi.muted)return;let t=ke.currentTime,e=ke.createBufferSource(),i=In("lowpass",{frequency:700+Math.random()*900}),s=In("gain",{gain:0});e.buffer=Ha,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Ni),e.start(t,Math.random()*.5),e.stop(t+.25)}function jf(n,t=99,e=0,i=0,s=0){if(!ke)return;let r=ke.currentTime,{gear:o,rpm:a}=Af(i*3.6);Fc.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),Oc.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),Jf?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function sv(n,t){ke&&(o0.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,ke.currentTime,.1),r0.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,ke.currentTime,.15))}function Qf(n,t=0,e=0,i=!1,s=!1){if(!ke)return;n||jf(!1);let r=ke.currentTime,o=(h,f,d=.04)=>h.setTargetAtTime(f,r,d),{gear:a,rpm:l}=Af(t*3.6),c=42+l*118+a*6+(i?22:0);o(Lc.frequency,c),o(Dc.frequency,c*.5),o(Nc.frequency,380+l*900),o(Qm.gain,n?.04+l*.02:0),o(t0.frequency,1150+e*250+Math.random()*120),o(e0.frequency,2e3+Math.random()*220),o(Uc.gain,n?e*.5:0,.05),o(n0.gain,n&&s?.07:0,.02),o(s0.frequency,400+t*10),o(i0.gain,n?i?.09:t*6e-4:0,.08)}var Bc=[0,2,3,5,7,8,10],rv=[0,2,4,5,7,9,11],ov=[0,2,3,5,7,9,10],td={woods:{bpm:124,key:45,scale:Bc,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:ov,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Bc,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:rv,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Bc,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:rv,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Bc,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:ov,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Bc,chords:[0,6,3,4],warm:1,swing:.12}},sA=n=>440*2**((n-69)/12);function h0(n,t,e){let i=(p,x)=>{let M=n.createGain();return M.gain.value=p,x&&M.connect(x),M},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(p,x,M,S,y,w,b,m=0,v=0,L=.006)=>{let R=n.createOscillator(),D=n.createBiquadFilter(),z=i(0);if(R.type=p,R.frequency.value=x,R.detune.value=v,D.type="lowpass",D.Q.value=1.2,D.frequency.automationRate="k-rate",D.frequency.setValueAtTime(w,M),D.frequency.exponentialRampToValueAtTime(Math.max(90,w*.35),M+S),z.gain.setValueAtTime(1e-4,M),z.gain.linearRampToValueAtTime(y,M+L),z.gain.setValueAtTime(y,M+Math.max(L,S*.55)),z.gain.exponentialRampToValueAtTime(1e-4,M+S),R.connect(D).connect(z).connect(b),m){let k=i(m,a);z.connect(k)}R.start(M),R.stop(M+S+.02)},f=(p,x,M,S,y)=>{let w=n.createBufferSource(),b=n.createBiquadFilter(),m=i(0);w.buffer=e,b.type=S,b.frequency.value=y,m.gain.setValueAtTime(M,p),m.gain.exponentialRampToValueAtTime(1e-4,p+x),w.connect(b).connect(m).connect(o),w.start(p,p*7.3%.5),w.stop(p+x+.02)},d=(p,x)=>{let M=n.createOscillator(),S=i(0);M.frequency.setValueAtTime(150,p),M.frequency.exponentialRampToValueAtTime(46,p+.11),S.gain.setValueAtTime(x,p),S.gain.exponentialRampToValueAtTime(1e-4,p+.24),M.connect(S).connect(o),M.start(p),M.stop(p+.26),r.gain.setValueAtTime(.5,p),r.gain.linearRampToValueAtTime(1,p+.2)},u=null,g="";function _(p){let x=un(wn("tune "+p)),M=()=>{let w=2+Math.floor(x()*4);return Array.from({length:16},(b,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(w=Ct(w+Math.floor(x()*5)-2,0,9),w))},[S,y]=[M(),M()];u=[S,S,y,S],g=p,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(p,x,M,S,y){S!==g&&_(S);let w=td[M]||td.woods,b=60/w.bpm,m=p%16,v=Math.floor(p/16),L=w.chords[v%4];a.delayTime.setValueAtTime(b*.75,x),m%2&&(x+=w.swing*b/4);let R=(k,V=0)=>sA(w.key+12*V+w.scale[(k%7+7)%7]+12*Math.floor(k/7)),D=[0,2,4,5,7,9,11];if(m===0)for(let k of[0,2,4])for(let V of[-7,7])h("sawtooth",R(L+k,1),x,b*3.95,.022,620*w.warm+y*700,r,0,V,.12);(y>.1||m%2===0)&&h("square",R(L+[0,2,4,7][u.picks[m]],2),x,b*.3,y>.1?.024:.016,(900+y*1500)*w.warm,r,.5),y>.1&&(m%2===0&&h("sawtooth",R(L,m%8===6?1:0),x,b*.42,.1,340+y*260,r),f(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),y>.3&&(m%4===0&&d(x,.42),m%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),v%4===3&&m>12&&f(x,.08,.04+(m-12)*.02,"bandpass",1500));let z=u[v%4][m];if(y>.6&&z!==null&&v%8<4+(y>.85?4:0)){let k=R(L+D[z%7]%7+(z>6?7:0),2);h("triangle",k,x,b*.85,.06,2600,s,.45),h("sawtooth",k,x,b*.7,.014,1900*w.warm,s,.3,6)}},beat:p=>60/(td[p]||td.woods).bpm/4}}var Io={volume:Ct(ut.get("music")??.5,0,1)},ed=null,nd=null,Ga=null,l0=0,Va=0,c0={place:"woods",seed:"",heat:0,muffled:!1};function u0(n){Io.volume=Ct(n,0,1),ut.set("music",Io.volume),nd&&(nd.gain.value=Io.volume*1.1)}function av(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=ev();if(s){if(ed||(Ga=s.createBiquadFilter(),Ga.type="lowpass",Ga.frequency.value=12e3,nd=s.createGain(),Ga.connect(nd).connect(r),ed=h0(s,Ga,o),u0(Io.volume)),c0.muffled!==i&&Ga.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),c0.place!==n&&(l0=Math.ceil(l0/16)*16),c0={place:n,seed:t,heat:e,muffled:i},a||!Io.volume||document.hidden||s.state!=="running"){Va=0;return}for(Va<s.currentTime&&(Va=s.currentTime+.05);Va<s.currentTime+.2;)ed.step(l0++,Va,n,t,e),Va+=ed.beat(n)}}function lv(n){let t=ut.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Kn("gas").join(" or ")} just before GO`,drift:`Tap ${Kn("drift")[0]}${l?` or ${Kn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Kn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,U("#tip").textContent=o?i[o]:"",U("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,ut.set("learned2",t))},hide:()=>r("")}}var Po=[{title:"Speed up",keys:()=>`Hold ${Kn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Kn("left").join(" or ")} and right with ${Kn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Kn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${sr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Kn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Kn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],rA=14,oA=1.3;function cv({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Po[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Po[e]?.begin?.(l)};return{get at(){return e},steps:Po.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Po.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Po.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let d=Po[e],u=d.need(c,i)&&i.secs>1.2,g=u?"Nice!":o(f)+(d.help&&i.secs>rA?" "+(d.help.call?d.help():d.help):"");g!==r&&(r=g,U("#lesson").className=u?"good":"",U("#lessonStep").textContent=`${e+1} of ${Po.length}: ${d.title}`,U("#lessonText").textContent=g),u&&(s=oA,n(e))}}}var aA=8,hv=Object.keys(Oe).slice(0,9),lA={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function f0(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...Sf(t).out],c=l.map(y=>y.x),h=l.map(y=>y.z),f=Math.min(...c),d=Math.max(...c),u=Math.min(...h),g=Math.max(...h),_=Math.min((o-s*2)/Math.max(d-f,1),(a-s*2)/Math.max(g-u,1),i?.5:.2),p=y=>o/2-(y.x-(f+d)/2)*_,x=y=>a/2-(y.z-(u+g)/2)*_,M=(y,w,b,m)=>{r.lineWidth=b,r.strokeStyle=m,r.beginPath(),r.moveTo(p(l[y]),x(l[y]));for(let v=y;v<w;v++){let[L,R,D,z]=[l[Math.max(0,v-1)],l[v],l[v+1],l[Math.min(l.length-1,v+2)]];r.bezierCurveTo(p(R)+(p(D)-p(L))/6,x(R)+(x(D)-x(L))/6,p(D)-(p(z)-p(R))/6,x(D)-(x(z)-x(R))/6,p(D),x(D))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;M(0,S,e+6,"rgba(8,11,20,.8)"),M(0,S,e,"#ffffff"),i&&([...t].forEach((y,w)=>{let b=lA[ji[y].has];b&&M(1+w*3,4+w*3,e,b)}),t.length&&M(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(p(l[0]),x(l[0]),e+1,0,7),r.fill())}function uv({race:n,best:t}){let e=String(ut.get("draft")||"").split("."),i=[...e[2]||""].filter((h,f,d)=>ji[h]&&!Pa(d.slice(0,f),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=e[1]==="s",o=()=>(ut.get("made")||[]).filter(h=>typeof h=="string"&&us(h)),a=Object.entries(ji).map(([h,f])=>{let d=document.createElement("button"),u=document.createElement("span"),g;return f.icon?(g=document.createElement("i"),g.textContent=f.icon):(g=document.createElement("canvas"),g.width=g.height=64,f0(g,h,{wide:7,extras:!1,room:9})),g.ariaHidden="true",u.textContent=f.name,d.type="button",d.append(g,u),d.onclick=()=>{let _=Pa(i,h);if(_){U("#buildInfo").textContent=_;return}i.push(h),l()},[h,d]});U("#pieceList").replaceChildren(...a.map(([,h])=>h)),U("#buildPlace").append(...hv.map((h,f)=>new Option(`${Oe[h].emoji} ${Oe[h].label}`,f)));function l(){ut.set("draft",`${s}.${r?"s":""}.${i.join("")}`),U("#buildPlace").value=s,U("#buildStorm").ariaPressed=String(r),f0(U("#buildMap"),i.join(""));let h=M_-i.length,f=(i.length*186+230)/1e3;U("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>ji[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",U("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${kr(fm(s,r,i)).name}: ${ts(f)}, ${i.length} of ${um} pieces.`;for(let[u,g]of a)g.ariaDisabled=String(!!Pa(i,u));U("#buildGo").disabled=h>0,U("#buildUndo").disabled=U("#buildClear").disabled=!i.length;let d=o();U("#madeHead").hidden=U("#madeNote").hidden=!d.length,U("#madeList").replaceChildren(...d.map(u=>{let{pieces:g}=us(u),_=kr(u),p=document.createElement("button"),x=document.createElement("canvas"),M=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",f0(x,g,{wide:4,room:10}),M.textContent=`${Oe[_.place].emoji} ${_.name}`,S.textContent=t(u)||"Not finished yet",p.type="button",p.className="trackpick",p.append(x,M," ",S),p.onclick=()=>{c(u),U("#buildGo").focus()},p}))}function c(h){let f=us(h);f&&(s=f.place,r=f.storm,i=[...f.pieces],l())}return U("#buildPlace").onchange=h=>{s=+h.target.value,l()},U("#buildStorm").onclick=()=>{r=!r,l()},U("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},U("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},U("#buildLuck").onclick=()=>{i=b_(),s=Math.floor(Math.random()*hv.length),l()},U("#buildGo").onclick=()=>n(fm(s,r,i)),{refresh:l,edit:c,remember(h){us(h)&&ut.set("made",[h,...o().filter(f=>f!==h)].slice(0,aA))}}}var cA=2,d0=2,hA=32,uA=4,fA=n=>1.62*.885**(n-1);function fv(){let n={stage:0,left:uA,metres:0,out:0,id:"",bag:[]};return p0(n),n}function p0(n){n.bag.length||(n.bag=Gn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":""}`}function m0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*fA(n.stage)}function id(n,t){n.left=Math.min(hA,Math.max(0,n.left)+t),n.out=0}var sd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*cA)/1e3,dv=[330,190,75],pv=.8;var dA=["Red","Blue","White","Lime"],pA=[5,3,2,1];function mv(n,t){let e=dA.slice(0,n),i=Gn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var kc=n=>n.tracks[n.race],Xa=n=>n.order[n.turn],Wa=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),zc=n=>Wa(n).find(t=>t.time!==null)||null;function gv(n,t){return n.runs.push({seat:Xa(n),...t}),n.turn++,n.turn<n.order.length?!1:(Wa(n).forEach((e,i)=>{e.got=e.time===null?0:pA[i],n.points[e.seat]+=e.got}),!0)}var g0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function xv(n){n.order=rd(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var rd=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Wa(n).findIndex(i=>i.seat===t.seat)-Wa(n).findIndex(i=>i.seat===e.seat));var _v=null;function yv(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=_v=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=_=>(a.buttons[_]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let _ in h)h[_]!==!!e[_]&&(n[_]=h[_],e[_]=h[_]);for(let[_,p]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(p)&&!e[p]&&t(_),e[p]=l(p);let f=a.axes[0]||0,d=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(d))>.6,g=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(d)>=Math.abs(f)?d<0?"up":"down":f<0?"left":"right":"";return g&&(g!==i||o>s)&&(s=o+(g===i?130:380),t(g)),i=g,!0}}function vv(n,t){let e=Math.min(1,n);try{_v?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var mA="button, a[href], select, input, textarea";function x0(n,t){let e=[...n.querySelectorAll(mA)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),d=f.left+f.width/2-a,u=f.top+f.height/2-l,g=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(g<-4)continue;let _=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(d)*.2;g+_<c&&(c=g+_,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var $a={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Vi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gA=new ho(-1,1,1,-1,0,1),_0=class extends Me{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}},xA=new _0,Gr=class{constructor(t){this._mesh=new ie(xA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,gA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var od=class extends Vi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Yn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=tr.clone(t.uniforms),this.material=new Yn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Gr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Hc=class extends Vi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ad=class extends Vi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var ld=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new bt);this._width=i.width,this._height=i.height,e=new Sn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new od($a),this.copyPass.material.blending=Js,this.timer=new Ql}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Hc!==void 0&&(o instanceof Hc?i=!0:o instanceof ad&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var cd=class extends Vi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Mv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var qa=class n extends Vi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Sn(r,o,{type:kn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new Sn(r,o,{type:kn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new Sn(r,o,{type:kn,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Mv;this.highPassUniforms=tr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1),new W(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tr.clone($a.uniforms),this.blendMaterial=new Yn({uniforms:this.copyUniforms,vertexShader:$a.vertexShader,fragmentShader:$a.fragmentShader,premultipliedAlpha:!0,blending:Bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new be,this._fsQuad=new Gr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Yn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};qa.BlurDirectionX=new bt(1,0);qa.BlurDirectionY=new bt(0,1);var Gc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var hd=class extends Vi{constructor(){super(),this.isOutputPass=!0,this.uniforms=tr.clone(Gc.uniforms),this.material=new va({name:Gc.name,uniforms:this.uniforms,vertexShader:Gc.vertexShader,fragmentShader:Gc.fragmentShader}),this._fsQuad=new Gr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Pe.getTransfer(this._outputColorSpace)===We&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ec?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===nc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ic?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===rc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===sc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var y0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],bv=n=>y0.filter(([t,e],i)=>!i||y0[i-1][0]!==t||Math.min(n,y0[i-1][1])!==Math.min(n,e));function Sv(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var ud={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Lo=["shadows","glow","shake","particles"];function Ev(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function wv({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=y=>({level:y,...ud[y],shake:s}),o=ut.get("gfx"),a=o&&ud[o.level]&&Lo.every(y=>typeof o[y]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Lo.map(y=>[y,o[y]]))}:r(Ev()),h=null,f=()=>Math.floor(Date.now()/864e5),d=7,u=null;function g(){let y=bv(devicePixelRatio||1),w=ut.get("autogfx"),b=w&&f()-w.day<d?y.findIndex(([L,R])=>L===w.level&&R===w.sharp):-1,m=b>=0?b:y.findIndex(L=>L[0]===Ev()),v=([L,R])=>Object.assign(c,r(L),{sharp:R});v(y[m]),u=b>=0&&w.settled?null:Sv(y,m,(L,R)=>{v(L),ut.set("autogfx",{level:L[0],sharp:L[1],settled:R,day:f()}),M()})}a||g();let _=null,p=null;function x(){_=new ld(n,new Sn(1,1,{type:kn,samples:4}));let y=new qa(new bt(256,256),.55,.4,1.75),w=y.materialHighPassFilter;w.fragmentShader=w.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),w.fragmentShader=w.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new cd(t,e)),_.addPass(y),_.addPass(new hd)}function M(){let y=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(y),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(y),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",M),M();let S=()=>{l=!0,ut.set("gfx",Object.fromEntries(["level",...Lo].map(y=>[y,c[y]])))};return{settings:c,watch(y){h=y,y(c)},get chosen(){return l},get match(){return Lo.every(y=>y==="shake"||c[y]===ud[c.level][y])?c.level:""},pick(y){Object.assign(c,ud[y],{level:y}),S(),M()},toggle(y,w){c[y]=w,S(),M()},automatic(){l=!1,ut.set("gfx",null),ut.set("autogfx",null),g(),M()},report(y){return!l&&!!u?.report(y)},reflections(y){let w=new so,[b,m,v]=y.sky.map(C=>new wt(C)),L=new wt(y.ground),R=new wt,D=new Un(20,32,24),z=D.attributes.position,k=[];for(let C=0;C<z.count;C++){let B=z.getY(C)/20;B<0?R.copy(L).multiplyScalar(.45):B<.25?R.lerpColors(v,m,B*4):R.lerpColors(m,b,Math.min(1,(B-.25)*2)),k.push(R.r,R.g,R.b)}D.setAttribute("color",new Jt(k,3)),w.add(new ie(D,new be({vertexColors:!0,side:On})));let V=(C,B)=>new be({color:new wt(C).multiplyScalar(B)}),J=new ie(new Un(2.6,12,8),V(y.sun,6));J.position.set(8,6,16),w.add(J);for(let C of[-12,12]){let B=new ie(new En(.5,1.6,22),V(16777215,2));B.position.set(C,9,0),w.add(B)}let nt=new Aa(n),A=nt.fromScene(w,.02);return nt.dispose(),w.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()}),p?.dispose(),p=A,p.texture},render(){c.glow?_.render():n.render(t,e)}}}var tn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},v0={roll:[95,11],pitch:[120,13],heave:[190,13]},xr;try{xr=new _f({canvas:U("#game"),antialias:!0})}catch(n){throw U("#nogl").hidden=!1,n}xr.shadowMap.enabled=!0;xr.shadowMap.type=uo;xr.toneMapping=po;xr.toneMappingExposure=1;nr.anisotropy=xr.capabilities.getMaxAnisotropy();var _n=new so,Te=new ai(62,1,.5,1600),A0=new ql(14478591,5591103,2.3);_n.add(A0);_n.add(new jl(16765600,.35));var ys=new Kl(16763024,3.3);Object.assign(ys.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ys.shadow.bias=-4e-4;ys.shadow.normalBias=.03;ys.shadow.radius=1.5;_n.add(ys,ys.target);var dn=wv({renderer:xr,scene:_n,camera:Te,sun:ys}),Wn=matchMedia("(prefers-reduced-motion: reduce)").matches,kv=tv(U("#map")),yA=F_(U("#tach")),Ti=ms[ut.get("car")]&&Bm(ut.get("car"))?ut.get("car"):"Comet",Qn=Os(16777215,!1,Ti);Qn.rotation.order="YXZ";var zv=Os(16777215,!0);_n.add(Qn,zv);var ve=py(_n),Ke=Qy(_n,Te),Ln={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},Yc={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},R0=n=>Mi.find(t=>t.prize===n),Rd=n=>!R0(n)||To()[R0(n).name]===1,ks=Ln[ut.get("paint")]&&Rd(ut.get("paint"))?ut.get("paint"):"White",Hv=()=>Cc().filter(n=>n.won).length,vA=n=>Hv()>=Hr[n].need,ja=Hr[ut.get("pattern")]&&vA(ut.get("pattern"))?ut.get("pattern"):"Plain",Zc=Ln[ut.get("second")]&&Rd(ut.get("second"))?ut.get("second"):"Blue",mr=(n=Ln[ks],t=ja,e=Ln[Zc])=>wc(Qn,n,t,e);mr();var sn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},C0=1/3,pi=matchMedia("(pointer: coarse)").matches,$r=lv(pi),MA=n=>{pi&&!Wn&&navigator.vibrate?.(n)},xs=ut.get("auto")??pi,yd=!!ut.get("night"),vd=ut.get("matched")??!0,Md=ut.get("help")??!0,dr=ut.get("brakeDrift")??!0,Xi=Xm(location.hash),K=null,Xt="menu",Qc={boosts:0,crashes:0},E,gr,Xr,Wi,Ae=0,Ze=0,Si=0,Do=0,I0=0,Ei=0,Ya=null,bd=new W,Pn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},Za=0,Xc=0,$c=0,gd=0,M0=0,Tv=0,ur=0,qc=0,Qa=0,Jc=0,Av=0,Sd=!1,Rv=0,se=null,Fo=null,Vr=new Map,bA=j_(_n,Te,U("#tags")),_s=null,ae=null,pr=new Map,ue=null,Gv=()=>!!(se||_s||ae),Kc=()=>Gv()?[]:ve,sl=()=>se?[...se.peers.values()].filter(n=>n.p&&n.k===K.id):[],P0=0,jn=(n,t=1.4)=>{U("#msg").textContent=n,I0=t},Oo=n=>"best4."+n;ut.drop(n=>/^best[23]?\./.test(n));var Vv=[-1.05,1.05];function Cd(n){let t=n.startsWith("roam")&&yd;if(K?.id===n&&!!K.night===t)return;K=n.startsWith("roam")?J_(_n,K,n,i=>Ke.air(i),ve,t):N_(_n,n,K),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[K.biome.storm]||K.biome.air),K.roam||my(ve,K);for(let i of ve)i.car.visible=!K.roam&&!se&&!ae,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!K.roam),kv.load(K),ys.color.set(K.biome.light),A0.color.set(K.biome.fill[0]),A0.groundColor.set(K.biome.fill[1]),ys.intensity=3.3*(K.biome.dim||1);let e=Fo=dn.reflections(K.biome);for(let i of Vr.values())Ud(i,e);for(let i of[Qn,...ve.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;vo.envMap=e,vo.needsUpdate=!0,K.wet&&(K.wet.envMap=e,K.wet.envMapIntensity=.8),Wv(dn.settings)}function Wv({detail:n}){K&&(K.extra.visible=n);for(let t of[Qn,...ve.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}dn.watch(Wv);function qr(n){let t=K.S[n];E={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Pn)Pn[e]=0;Jc=0,bd.set(E.x-t.t.x*9,E.y+4.2,E.z-t.t.z*9),ur=E.h,qc=0,Za=E.y,Xc=$c=gd=0}var Be=null,sh=Sy(_n),wi=null;function SA(){let n=Xi?.id===K.id?Xi.ghost:null,t=Object.keys(ms)[n?.car],e=Object.keys(Ln)[n?.paint];wi&&(_n.remove(wi.car),wi=null);let i=t&&e&&Lm(n.run,Xi.time,K);i&&(wi={path:i,colour:e,car:Os(Ln[e],!0,t)},_n.add(wi.car))}function yn(n){a0(),Cd(n),n.startsWith("made-")&&J0.remember(n),Be&&n!==Bf(Be)&&(Be=null),ae&&n!==kc(ae)&&G0(),ue&&n!==ue.id&&(ue=null);for(let t of ve)t.form=Be?_y(Be,t):1;!Be&&!ue&&!K.roam&&vd&&gy(ve,ut.get("pace")??1.2,ut.get(Oo(n))?.time),sh.hide(),SA(),lh(),N0++,Xv(n==="lesson"),Wi=K.roam||ue?null:ae?zc(ae):ut.get(Oo(n)),Qc={boosts:0,crashes:0},U("#split").textContent="",gr=[],Ld=[],k0=[],Xr=[],Ae=0,Ze=K.roam||_s||ue?.stage>1?0:3,Si=0,Do=K.start,Ya=null,Ei=0,qr(K.roam?0:K.start-3),Ke.clear(),K.roam||Of(ve,K,0),oh(),$i=0;for(let t of ve)K.roam||(t.car.visible=!Gv()),t.ahead=!1;Xt="race",Je(null),U("#where").textContent=K.roam?"":(Be?`Race ${Be.race+1} of ${Mi[Be.k].tracks.length}: `:ae?`${Xa(ae)}'s turn: `:"")+K.name+Pd(K),K.roam?(K.moved(),jn("Find the gold wheels",2.2)):ue?.stage>1?jn(`Stage ${ue.stage}`,1.6):_s||jn("3",1),ue&&DA(),Ve(440)}function Xv(n){document.body.classList.toggle("lesson",n),_s=n?cv({done:()=>{Ve(660,.12),Ve(880,.25)},over:()=>{ut.set("lesson",!0),Yr(),Je("taught")}}):null}function EA(){let n=Math.hypot(E.vx,E.vz),{nitro:t}=E;qr(K.start),Object.assign(E,{vx:Math.sin(E.h)*n,vz:Math.cos(E.h)*n,nitro:t}),Si=0,Do=K.start,gr=[],Ld=[],Ae=0,jn("Round again",1)}function $v(n,t,e){let{nitro:i}=E;qr(0),Object.assign(E,{x:n,z:t,h:e,nitro:i}),ur=e,bd.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),K.moved(),Ke.clear()}function Id(){let{nitro:n,x:t,z:e}=E;if(K.roam){let i=K.nearestRoad(t,e);$v(i.x,i.z,i.h)}else qr(Do);E.nitro=n,_s?.did("reset"),Ve(220),jn(K.roam?"Back on the road":"Back to checkpoint")}var gs=(n,t="")=>{E.boost=Math.max(E.boost,n),E.punch=1,t&&jn(t,.9),Cv[t]&&ln(Cv[t]),nv()},Cv={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function rh(){if(!(Xt!=="race"||Ze>0)){if(E.nitro<C0-.001){jn("DRIFT TO FILL NITRO",.7),Ve(150,.08);return}E.nitro=Math.max(0,E.nitro-C0),$r.learn("nitro"),_s?.did("nitro"),gs(Math.min(2.6,Math.max(0,E.boost)+1.3),"NITRO")}}function fd(n){let t=E.charge;E.drifting=!1,E.charge=0,E.latch=0,!(!n||t<tn.longDrift)&&($r.learn("drift"),_s?.did("boost"),Qc.boosts++,t>2.4?gs(1.7,"MEGA BOOST"):t>1.7?gs(1.2,"SUPER BOOST"):gs(.8,"BOOST"))}function oh(){for(let n of K.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(K.S[n.i].t.x,K.S[n.i].t.z),0)}var $i=0,qv=()=>1+(ae?ae.runs.filter(n=>Si&&n.splits?.[Si-1]<Xr[Si-1]).length:se?sl().filter(n=>n.p[6]>E.i).length:ve.filter(n=>n.i>E.i).length),tl=n=>n+(["th","st","nd","rd"][n]||"th");function wA(){if(se)return"";if(ue)return ts(sd(ue,K,E.i));if(ae){let i=zc(ae);return i?`${i.seat}: ${Vn(i.time)}`:""}let n=ve.filter(i=>i.i>E.i).sort((i,s)=>i.i-s.i)[0],t=n||[...ve].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[E.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function b0(n,t,e,[i,s],r){Pn[t]+=((e-Pn[n])*i-Pn[t]*(Wn?2*Math.sqrt(i):s))*r,Pn[n]+=Pn[t]*r}function Yv(n,t,e){if(K.roam&&E.vy>2&&E.y+E.vy*n>t+.008||E.y>t+.25||E.air&&E.y+E.vy*n>t){E.air=!0,E.airTime+=n,E.vy-=(K.biome.gravity||30)*n,E.y=Math.max(t,E.y+E.vy*n);return}if(E.air&&E.airTime>.25){if(dn.settings.particles)for(let s=0;s<10;s++)Ke.spark(E.x,E.y+.2,E.z,E.vx*.6,E.vz*.6);Ve(90,.2),Ei=.35,Pn.yV-=Math.min(3.4,-E.vy*.22),Pn.pitchV+=Math.min(.7,-E.vy*.05),Math.abs(Fe(E.h,e))<.25&&E.airTime>.45&&gs(.6,"CLEAN LANDING")}E.air=!1,E.airTime=0,E.vy=Ct((t-E.y)/n,-20,15),E.y=t}function Zv(n){b0("roll","rollV",Ct(E.latG/42,-1,1)*.085,v0.roll,n),b0("pitch","pitchV",-Ct(E.longG/36,-1,1)*.065,v0.pitch,n),b0("y","yV",E.air?.06:-Math.min(.05,Math.abs(E.longG)*.0012),v0.heave,n)}function TA(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=E.vx-r,l=E.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,d=e;if(h>.7){let u=a*e-l*t>0?1:-1,g=a/c,_=l/c;f=_*u*2.2,d=-g*u*2.2,t=-g*.7+_*u*.714,e=-_*.7-g*u*.714}E.vx=a,E.vz=l,s(t,e,i),E.vx+=r,E.vz+=o,K.traffic.bump(n,f,d)}function AA(n,t){let e=(o,a,l)=>{E.x+=o*l,E.z+=a*l;let c=E.vx*o+E.vz*a;if(c>=0)return;let h=Math.hypot(E.vx,E.vz);E.vx-=o*c,E.vz-=a*c;let f=Math.hypot(E.vx,E.vz),d=h*(1-Ct((-c-4)/80,0,.35));f>1&&f<d&&(E.vx*=d/f,E.vz*=d/f),(t||h>8)&&(E.h+=Math.sign(Fe(E.h,Math.atan2(f>1?E.vx:a,f>1?E.vz:-o)))*3*n),-c>9&&E.scrape<=0&&(Ve(110,.12),Ei=Math.min(.5,-c/40),E.scrape=.25)};for(let o of K.near(E.x,E.z)){let a=E.x-o.x,l=E.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&E.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}TA(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(E.x,E.z);i>K.edge&&e(-E.x/i,-E.z/i,i-K.edge),Yv(n,K.heightAt(E.x,E.z),Math.atan2(E.vx,E.vz)),Zv(n);let s=K.update(E,n),r=K.fallen();if(r&&(ln("smash",r),iv(r),Ei=Math.max(Ei,.12),dn.settings.particles))for(let o=0;o<4;o++)Ke.spark(E.x+Math.sin(E.h)*2,E.y+.8,E.z+Math.cos(E.h)*2,E.vx*.7,E.vz*.7);s?.nitro&&(E.nitro=Math.min(1,E.nitro+s.nitro)),s?.strike&&(ln("strike"),$i=1.2),s?.near?gs(.45,"NEAR MISS"):s&&(s.text&&jn(s.text,s.secs),s.more&&el(s.more),s.tone&&Ve(s.tone,.2),s.medal&&ln("events"),s.won&&(ln("duels"),$i=1.2,gs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ve(o,.18),120+a*110))),s.fresh&&(s.medal===3&&($i=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ve(o,.18),120+a*110)))),E.wrong=0}function Jv(n){if(Ze>0){let C=sn.gas||xs&&pi&&sn.drift;C&&Ya===null&&(Ya=Ze),C||(Ya=null);let B=Math.ceil(Ze);Ze-=n,Math.ceil(Ze)<B&&(jn(Ze>0?String(Math.ceil(Ze)):"GO",.8),Ve(Ze>0?440:880,.25),Ze<=0&&Ya!==null&&Ya<.7&&(gs(1.1,"PERFECT START"),$r.learn("start")));return}if(Ae+=n,E.hurt-=n,E.boost-=n,E.scrape-=n,E.tap-=n,E.punch=Math.max(0,E.punch-n*2.5),ue&&(ue.left-=n)<=0){if(ue.out||(jn("TIME'S UP",2),Ve(196,.5,.1),E.boost=0),ue.out+=n,ue.out>7||ue.out>1&&Math.hypot(E.vx,E.vz)<4)return UA()}else ue&&ue.left<5&&Math.ceil(ue.left)!==Math.ceil(ue.left+n)&&Ve(620,.08);let t=!(ue?.left<=0)&&(sn.gas||xs&&!sn.brake);K.roam&&K.surface(E);let{S:e,biome:i,roam:s}=K,r=e[E.i],o=Math.sin(E.h),a=Math.cos(E.h),l=E.vx*o+E.vz*a,c=E.vx*a-E.vz*o,h=Math.hypot(E.vx,E.vz),f=Math.atan2(E.vx,E.vz),d=E.boost>0,u=E.draft>.3,g=ms[Ti],_=tn.top+g.top+(d?tn.boostExtra:0)+(u?6:0),p=Ct((sn.left?1:0)-(sn.right?1:0)+(sn.axis||0),-1,1),x=Math.abs(p)>.2?Math.sign(p):0;if(E.steer+=(p-E.steer)*Math.min(1,n*10),E.air)E.yaw=E.steer*.7,E.lead=0,E.h+=E.yaw*n;else{if(!E.drifting&&(sn.drift||sn.brake&&dr||E.tap>0)&&x!==0&&l>tn.driftFrom&&(E.drifting=!0,E.latch=x,E.kick=.16,E.loose=0,E.charge=0),E.drifting&&(sn.drift&&x!==0&&(E.latch=x),E.loose=x===E.latch||sn.drift?0:E.loose+n,l<14?fd(!1):E.loose>(x===-E.latch?.12:.25)&&fd(!0)),E.drifting&&Math.abs(E.steer)>.3){let ct=n*(.6+.4*Math.abs(E.steer)),Et=E.charge;E.charge+=ct,E.nitro=Math.min(1,E.nitro+ct*tn.fill*(g.fill||1)),Et<tn.longDrift&&E.charge>=tn.longDrift&&Ve(990,.09,.05)}let C=E.drifting;t&&(l<-.5?l+=tn.brake*n:l+=(tn.accel*g.accel*(1-Ct(l/_,0,1)**2.2)+1)*n),d&&l<_&&(l=Math.min(_,l+30*n)),u&&t&&(l+=7*n),sn.brake&&(l-=(l>1?C?9:tn.brake:l>-12?14:0)*n),!t&&!sn.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!d&&(l-=l*.22*n),s||(l-=(e[Math.min(K.n,E.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[E.i].t.x*o+e[E.i].t.z*a));let B=r.patch?i.grip*g.loose:tn.grip*g.grip*(i.slick||1);C&&(B=Math.min(B,tn.driftGrip));let H=c*(1-Math.exp(-B*n));if(c-=H,C){let ct=Math.max(0,l)*Math.tan(tn.slip),Et=Math.abs(c)-ct;Et>0&&(c=Math.sign(c)*ct,H+=Math.sign(H)*Et),l+=Math.abs(H)*.55}let F=Ct(l/12,-1,1);t&&l>=-.5&&F<.4&&(F=.4);let q=E.steer*(C?tn.driftTurn:tn.turn)*F/(1+Math.max(0,l-24)*.013);if(E.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,C&&(s||(q+=(e[Math.min(K.n,E.i+6)].curve*Math.max(0,l)-q)*tn.assist),q-=Math.sign(E.lead)*Math.max(0,Math.abs(E.lead)-.3)*tn.steady),Md&&!s&&!C){let ct=e[Math.min(K.n,E.i+5)].t,Et=Fe(Math.atan2(ct.x,ct.z),E.h);Math.sign(Et)===Math.sign(q)&&Math.abs(Et)<1.5&&(q*=Ct(1-(Math.abs(Et)-.22)/.3,0,1))}let Y=Le(tn.turnInSlow,tn.turnInFast,Ct(Math.abs(l)/tn.top,0,1));E.yaw+=(q-E.yaw)*(1-Math.exp(-Y*n));let Z=E.yaw;C&&E.kick>0&&(Z+=E.latch*tn.kick,E.kick-=n);let it=Fe(Math.atan2(r.t.x,r.t.z),E.h);!s&&C&&Math.abs(it)>1.05&&Math.sign(Z)===Math.sign(it)&&(Z=E.yaw=0),E.h+=Z*n}E.vx=o*l+a*c,E.vz=a*l-o*c,E.x+=E.vx*n,E.z+=E.vz*n;let M=Math.hypot(E.vx,E.vz),S=E.air||Ze>0?0:Ct((M-h)/n,-45,45),y=E.air||h<3?0:Ct(M*Fe(f,Math.atan2(E.vx,E.vz))/n,-45,45);if(E.longG+=(S-E.longG)*Math.min(1,n*14),E.latG+=(y-E.latG)*Math.min(1,n*14),s)return AA(n,t);let w=E.i,b=1/0;for(let C=Math.max(0,E.i-8);C<=Math.min(K.n,E.i+12);C++){let B=(e[C].pos.x-E.x)**2+(e[C].pos.z-E.z)**2;B<b&&(b=B,w=C)}E.i=w;let m=e[w],v=Math.atan2(m.t.x,m.t.z),L=(E.x-m.pos.x)*m.r.x+(E.z-m.pos.z)*m.r.z,R=(E.x-m.pos.x)*m.t.x+(E.z-m.pos.z)*m.t.z,D=me-.55;if(E.rub=Math.max(0,E.rub-n*.8),Math.abs(L)>D){let C=Math.sign(L),B=L-C*D;E.x-=m.r.x*B,E.z-=m.r.z*B;let H=E.vx*m.r.x+E.vz*m.r.z;if(H*C>0){let F=Math.hypot(E.vx,E.vz),q=Math.abs(H),Y=E.vx*m.t.x+E.vz*m.t.z,Z=Math.sign(Y)||(Math.cos(Fe(E.h,v))<0?-1:1);Y=Z*Math.max(Math.abs(Y),F*(1-Ct((q-4)/80,0,tn.railHit))),E.rub=Math.min(1,E.rub+n*2.6),Y-=Z*Math.max(0,Math.abs(Y)-tn.railSpeed)*E.rub**1.5*tn.railDrag*n,E.vx=m.t.x*Y,E.vz=m.t.z*Y;let it=v+(Z<0&&F>12?Math.PI:0),ct=Fe(E.h,it),Et=C*(Math.sin(E.h)*m.r.x+Math.cos(E.h)*m.r.z)>.05;q>7&&Et?E.h+=ct*.7:(Et||F<8)&&(t||F>8)&&(E.h+=Math.sign(ct)*Math.min(Math.abs(ct),2.8*n)),q>9&&E.scrape<=0&&(Ve(110,.12),Ei=Math.min(.5,q/40)),q>22&&E.drifting&&fd(!1)}Math.hypot(E.vx,E.vz)>8&&(E.scrape=.12,dn.settings.particles&&Math.random()<n*90&&Ke.spark(E.x+m.r.x*C*.9,E.y+.5,E.z+m.r.z*C*.9,E.vx*.5,E.vz*.5)),L=C*D}if(w===0&&R<0){E.x-=m.t.x*R,E.z-=m.t.z*R,E.vx=E.vz=0;let C=Fe(E.h,v);t&&(E.h+=Math.sign(C)*Math.min(Math.abs(C),2.8*n))}let z=e[Ct(w+(R>=0?1:-1),0,K.n)],k=Ct(Math.abs(R)/fn,0,1),V=(Math.abs(z.lift-m.lift)>1?m.y:m.y+(z.y-m.y)*k)+Zn({bank:m.bank+(z.bank-m.bank)*k},L);Yv(n,V,v),Zv(n);for(let C of K.pads)!E.air&&Math.hypot(C.x-E.x,C.z-E.z)<3&&E.boost<.9&&gs(1.1,"BOOST PAD");for(let C of K.hazards){let B=Math.hypot(C.x-E.x,C.z-E.z),H=E.y-C.y<1.6;if(!C.hit&&H&&B<2.3){C.hit=!0,C.fly={x:E.vx*.7,y:9,z:E.vz*.7},k0.push({at:Ae,hz:C,fly:{...C.fly}});let F=ms[Ti].tough?.85:.55;E.vx*=F,E.vz*=F,E.hurt=1,E.boost=0,fd(!1),Ei=.6,Qc.crashes++,jn("CRASH!"),Ve(70,.35,.14),MA(60)}else if(!C.hit&&!C.passed&&E.i>C.i&&(C.passed=!0,H&&B<4.2&&Math.hypot(E.vx,E.vz)>30&&(gs(.45,"NEAR MISS"),dn.settings.particles)))for(let F=0;F<9;F++)Ke.spark((E.x+C.x)/2,E.y+.5+Math.random(),(E.z+C.z)/2,E.vx*.7,E.vz*.7)}Of(ve,K,n,E.i,se?null:E);for(let C of Kc())C.i>E.i+2?C.ahead=!0:C.ahead&&E.i>C.i+2&&(C.ahead=!1,ln("passed"),ue&&id(ue,d0),jn(ue?`Passed ${C.name}  +${d0} s`:`Passed ${C.name}!`,.9),Ve(600,.12));let J=!1;for(let C of Kc()){let B=(C.x-E.x)*o+(C.z-E.z)*a,H=Math.abs((C.x-E.x)*a-(C.z-E.z)*o);B>3&&B<18&&H<2.2&&l>30&&(J=!0)}let nt=E.draft;E.draft=J?E.draft+n:Math.max(0,E.draft-n*2),nt<=.3&&E.draft>.3&&jn("SLIPSTREAM",.8),E.draft>1.6&&(gs(.9,"SLINGSHOT"),E.draft=0);for(let C of Kc()){let B=E.x-C.x,H=E.z-C.z,F=Math.hypot(B,H);if(F<2.5&&F>.01&&Math.abs(E.y-C.car.position.y)<2){let q=(2.5-F)*.5;E.x+=B/F*q,E.z+=H/F*q,Ei=Math.max(Ei,.12)}}if(_s){if(w>=K.cps[Si]&&(Do=K.cps[Si++]),_s.update(n,{speed:Math.hypot(E.vx,E.vz),steer:E.steer,drifting:E.drifting},E,{touch:pi,auto:xs,pad:Sd}),Xt!=="race")return}else if(Si<K.cps.length&&w>=K.cps[Si]){if(ue){Do=K.cps[Si++],Xr.push(Ae);let F=m0(ue,K,ve[0],Si);id(ue,F),jn(`Checkpoint  +${F.toFixed(0)} s`),Ve(780);return}Do=K.cps[Si];let C=Wi?.splits?.[Si];Xr.push(Ae),Si++,jn(`Checkpoint ${Si} \xB7 ${tl(qv())}`);let B=Ae-(C||ve[0].times[Do]),H=B<0;if(U("#split").textContent=`${H?"\u2212":"+"}${Math.abs(B).toFixed(2)}`,!C){let F=document.createElement("span");F.textContent=" to gold",U("#split").append(F)}U("#split").className=H?"gain":"loss",P0=3,Ve(H?780:560)}E.wrong=Math.abs(Fe(E.h,v))>2&&Math.hypot(E.vx,E.vz)>3?E.wrong+n:0,E.wrong>1&&jn(pi?"WRONG WAY":`WRONG WAY  (${Kn("reset")[0]} to reset)`,.3);let A=Math.floor(Ae*20);for(;gr.length<=A;)gr.push([+E.x.toFixed(2),+E.y.toFixed(2),+E.z.toFixed(2),+X0().toFixed(3)]),Ld.push(Ay(E,Pn,ve));w>=K.finish&&(_s?EA():RA())}var Pd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),ah="",Ed="";function RA(){if(ae)return r1(Ae);if(ue)return NA();Xt="done",Dd=1.5;let n=!Wi||Ae<Wi.time,t=1+(se?sl().filter(u=>u.time&&u.timeOn===K.id&&u.time<Ae).length:ve.filter(u=>u.i>=K.finish).length);n&&ut.set(Oo(K.id),{time:Ae,splits:Xr,path:gr});let e=ve.find(u=>Ae<=u.finishTime)?.medal,i=Ct(Ae/ve[2].finishTime,.6,1.6),s=ut.get("pace");ut.set("pace",+(s?Le(s,i,.4):i).toFixed(3)),fy(e,K.id),ln("races"),ln("in-"+K.biomeName),t===1&&ln("wins"),e&&ln("medals"),e==="Gold"&&ln("golds"),Qc.crashes||ln("clean"),K.biome.storm&&ln("storm"),K.mirror&&ln("mirror"),K.id===ni()&&(ln("daily"),ut.get("streak")?.day!==ni()&&ln("days"));let r=[...ve].reverse().find(u=>u.finishTime<Ae);$i=1.6,U("#resTitle").textContent=e&&!Be?`${e} medal, ${tl(t)} place`:`${tl(t)} place`,U("#resTime").textContent=Vn(Ae);let o=Wi&&Math.abs(Ae-Wi.time)<.005;U("#resNote").textContent=o?`Exactly your best (${Vn(Wi.time)})`:n?Wi?`New best, ${(Wi.time-Ae).toFixed(2)} s faster`:"First finish on this track":`+${(Ae-Wi.time).toFixed(2)} s off your best (${Vn(Wi.time)})`,U("#resGoal").textContent=r?`Only ${(Ae-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",U("#resMedals").replaceChildren(...ve.map(u=>o1(u,Ae<=u.finishTime,`${u.medal}
${Vn(u.finishTime)}`)));let a=Xy(Xr,Ae,ve,[...K.cps,K.finish]);U("#resPace").textContent=a.map(u=>Ba[u]).join(" "),U("#resPace").ariaLabel="Pace, part by part: "+a.map(u=>u.toLowerCase()||"slower than bronze").join(", "),U("#resWhere").textContent=`${Oe[K.biomeName].emoji} ${K.name}${Pd(K)}`,Be&&yy(Be,[{name:wo,at:Ae},...ve.map(u=>({name:u.name,at:Ae+(u.finishTime-u.clock)/u.form}))].sort((u,g)=>u.at-g.at).map(u=>u.name)),PA(),jv();let l=Wy(Xr,Ae,Wi);U("#resSplits").replaceChildren(...l.map((u,g)=>{let _=document.createElement("li"),p=Math.abs(u)<.005;return _.className=p?"":u<0?"gain":"loss",_.textContent=`Part ${g+1}
${p?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,_})),U("#resSplits").hidden=!l.length,U("#rebuild").hidden=!K.id.startsWith("made-"),K.id.startsWith("made-")&&ln("built");let c=K.id===ni()?Vy():0;U("#resStreak").textContent=c>1?`${c} days in a row on the daily track`:"";let h=Xi?.id===K.id?Ae-Xi.time:null;U("#resChallenge").textContent=h===null?"":h<0?`You beat their time by ${(-h).toFixed(2)} s. Send it back!`:`${h.toFixed(2)} s behind the time you were sent`;let f=Xf(K.id,Ae);ah=$y({game:Hi.gameName,id:K.id,name:K.name,emoji:K.biome.emoji,time:Ae,medal:e,place:tl(t),pace:a,...Qc,days:c,link:f});let d=(u,g)=>Object.keys(u).indexOf(g).toString(36);Ed=K.id&&Xf(K.id,Ae,`${d(ms,Ti)}${d(Ln,ks)}${Pm(gr,Ae,K)}`),U("#shareGhost").textContent="Send my ghost",U("#shareGhost").hidden=!Ed,U("#share").textContent="Share result",se&&se.done(K.id,+Ae.toFixed(2)),U0(),Je("results"),[523,659,784].forEach((u,g)=>setTimeout(()=>Ve(u,.2),g*130))}var S0=0,dd=0,Iv=0;function Kv(n){if(Xt!=="race"||Ze>0)return;let t=Math.hypot(E.vx,E.vz),e=t*n/1e3;if(ln("km",e),ln("secs",n),K.roam&&ln("roamKm",e),Ro("top",t*3.6),E.drifting&&!E.air?(S0+=n,ln("drift",n),Ro("longDrift",S0)):E.drifting||(S0=0),E.air?(dd+=n,dd>.25&&ln("air",n),Ro("longAir",dd)):dd=0,(Iv-=n)<0){Iv=1;for(let i of Zm())el(`\u2B50 Goal done: ${i.text}`,!0)}}var L0=0,el=(n,t=!1)=>{U("#toast").textContent=n,L0=4,t&&Ve(1040,.18,.05)};function jv(n="#resNews"){let t=[...Zm().map(e=>`\u2B50 Goal done: ${e.text}`),...Jm().map(e=>`${e.icon} New badge: ${e.name}`)];U(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),U(n).hidden=!t.length,cr()}var xn="",Ld=[],k0=[],Wr=null,Dd=0,$e=Ry(Te);Wn&&($e.shot="Chase");var Qv=0;function t1(n,t={path:gr,tape:Ld,hits:k0,time:Ae}){if(n!=="photo"&&!Wr){if(t.path.length<40)return;Qv=t.time,Wr={car:{...E},clocks:ve.map(e=>e.clock),aside:ve.map(e=>e.dodge)},$e.load({track:K,...t}),Ke.clear(),oh(),$i=0}xn=n}function lh(){Wr&&(Object.assign(E,Wr.car),ve.forEach((n,t)=>{n.clock=Wr.clocks[t],n.dodge=Wr.aside[t],K.roam||Tc(n,K)}),Ke.clear()),xn="",Wr=null,$e.paused=!1}function CA(n){$e.play(n)&&(Ke.clear(),oh());let t=$e.pose(E,Pn);ve.forEach((e,i)=>{e.clock=t?t[i]:$e.time,e.dodge=t?t[i+ve.length]:0,Tc(e,K)});for(let{hz:e,fly:i}of $e.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});xn==="watch"&&document.activeElement!==U("#filmAt")&&(U("#filmAt").value=$e.time),U("#filmTime").textContent=Vn($e.time)}function z0(n,t){t1(n,t),xn===n&&(U("#film").dataset.how=n,U("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",U("#filmAt").max=$e.length,U("#filmNote").textContent="Drag the picture to look around",ch(),Je("film"))}function H0(){if(xn==="photo")return xn="",Je("pause");if(Xt==="menu")return Yr(),x1(),Je("records");Wn||se||ae?lh():xn="back",Je("results")}function ch(){U("#filmPlay").textContent=$e.paused?"Play":"Pause",U("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[$e.speed]}`,U("#filmShot").textContent=`Camera: ${$e.shot}`}var IA=()=>{xn==="watch"&&$e.shot!=="Free"&&($e.shot="Free",$e.free.yaw=Math.atan2(Te.position.x-E.x,Te.position.z-E.z),ch())},xd=(n,t,e=1)=>{IA();let i=$e.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function PA(){U("#resCup").hidden=!Be,U("#again").textContent=Be?Ua(Be)?"To the podium":"Next race":"Race again",Be&&(U("#resCupName").textContent=`${Mi[Be.k].name}, ${Ua(Be)?"final points":`after race ${Be.race} of ${Mi[Be.k].tracks.length}`}`,U("#resCupList").replaceChildren(...Hm(Be).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===wo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function e1(n){let t=kf();if(se){U("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Be=t?.k===n?t:zm(n,U("#cupLevel").value),yn(Bf(Be))}function LA(){let n=Hm(Be),t=1+n.findIndex(o=>o.name===wo),{name:e,prize:i}=Mi[Be.k],s=To()[e]===1;lh(),vy(Be,t),ut.set("cupLevel",Be.level),Xt="podium";let r=sh.show(K,n.map(o=>o.name===wo?{me:!0}:{car:ve.find(a=>a.name===o.name).car}));Object.assign(E,{x:r.x,y:r.y,z:r.z,h:r.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Qa=0;for(let o in Pn)Pn[o]=0;Ke.clear(),$i=t<4?6:0,U("#podTitle").textContent=`${Gm[t]||"\u{1F3C1}"} ${tl(t)} in the ${e}`,U("#podText").textContent=t===1?s?`You won it again, on ${Be.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,U("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===wo&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),U("#podAgain").onclick=(o=>()=>e1(o))(Be.k),Be=null,u1(),Je("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>Ve(o,.3),a*170))}function n1(){U("#cupList").replaceChildren(...My(e1)),U("#cupLevel").value=Ac[ut.get("cupLevel")]?ut.get("cupLevel"):"Normal",U("#cupNote").textContent=kf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Nd(){se&&$0(),ue=fv(),yn(ue.id)}function DA(){ve.forEach((n,t)=>{n.form=pv,n.clock=n.times[Math.min(K.finish,K.start+dv[t])],Tc(n,K),n.ahead=!0}),id(ue,m0(ue,K,ve[0],0))}function NA(){let n=Math.hypot(E.vx,E.vz),{nitro:t}=E;ue.metres=sd(ue,K,K.finish)*1e3,p0(ue),yn(ue.id),qr(K.start),Object.assign(E,{vx:Math.sin(E.h)*n,vz:Math.cos(E.h)*n,nitro:t}),ln("races"),Ve(660,.12),setTimeout(()=>Ve(880,.2),120)}function UA(){let n=sd(ue,K,E.i),t=De("marathonKm"),e=n>t;Ro("marathonKm",n),Ro("marathonStage",ue.stage),Xt="done",Dd=1e9,e&&($i=1.6),U("#overKm").textContent=ts(n,2),U("#overStage").textContent=`You reached stage ${ue.stage}, ${K.name}.`,U("#overBest").textContent=e?t?`New best, ${ts(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${ts(t,2)}, on stage ${De("marathonStage")}.`,ah=`${Hi.gameName} marathon: ${ts(n,2)}, stage ${ue.stage}
How far can you get?
${Xf("",0).split("#")[0]}`,U("#overShare").textContent="Share result",jv("#overNews"),Je("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>Ve(i,.25),s*150))}function i1(n,t){G0(),Yr(),ae=mv(n,t),qm(!0);for(let e of ae.seats){let i=Os(Ln[e],!0,Ti);i.visible=!1,_n.add(i),pr.set(e,i)}U("#restart").textContent="Skip this turn",V0("Get ready")}function G0(){if(ae){ae=null,qm(!1);for(let n of pr.values())_n.remove(n);pr.clear(),U("#restart").textContent="Restart",U("#podDone").hidden=!1,mr()}}function V0(n){let t=Xa(ae);if(mr(Ln[t],"Plain"),K.id!==kc(ae)){Cd(kc(ae)),qr(K.start-3),Ae=0,Ke.clear(),Xt="menu";for(let e of ve)e.car.visible=!1}U("#turnTitle").textContent=`${t}, it's your turn`,U("#turnNews").textContent=n,U("#turnTrack").textContent=`${K.biome.emoji||Oe[K.biomeName].emoji} ${K.name}, track ${ae.race+1} of ${ae.tracks.length}`,s1(),U("#turnGo").textContent=`Start ${t}'s turn`,Je("turns")}function s1(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};U("#turnTimes").replaceChildren(...Wa(ae).map(e=>n(e.seat,e.time===null?"skipped":Vn(e.time),e.got===void 0?"":` (+${e.got})`))),U("#turnTimes").hidden=!ae.runs.length;let t=ae.tracks.length>1&&(ae.race>0||ae.turn>=ae.order.length);U("#turnPoints").hidden=U("#turnPointsName").hidden=!t,U("#turnPoints").replaceChildren(...rd(ae).map(e=>n(e.seat,e.points)))}function r1(n){let t=Xa(ae),e=zc(ae),i=gv(ae,n===null?{time:n}:{time:n,splits:Xr,path:gr});Xt="done",Dd=1e9;let s=zc(ae);n!==null&&($i=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>Ve(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Vn(n)}.`;if(!i)return V0(r);U("#turnTitle").textContent=s?`${s.seat} wins ${K.name}`:"Nobody finished",U("#turnNews").textContent=r,U("#turnTrack").textContent=`Track ${ae.race+1} of ${ae.tracks.length} is done.`,s1(),U("#turnGo").textContent=g0(ae)?"To the podium":"Next track",Je("turns")}function W0(){if(Xt==="podium")return;if(ae.turn<ae.order.length)return yn(kc(ae));if(!g0(ae))return xv(ae),V0("The player in front drives first.");let n=rd(ae),t=n[0];mr(Ln[t.seat],"Plain");for(let[i,s]of pr){_n.remove(s);let r=Os(Ln[i],!1,Ti);_n.add(r),Fo&&Ud(r,Fo),r.visible=!1,pr.set(i,r)}lh(),Xt="podium";let e=sh.show(K,n.map((i,s)=>s?{car:pr.get(i.seat)}:{me:!0}));Object.assign(E,{x:e.x,y:e.y,z:e.z,h:e.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Qa=0;for(let i in Pn)Pn[i]=0;Ke.clear(),$i=6,U("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",U("#podText").textContent="",U("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),U("#podDone").hidden=!0,U("#podAgain").onclick=((i,s)=>()=>i1(i,s))(ae.seats.length,ae.tracks.length),Je("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>Ve(i,.3),s*170))}function o1(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var X0=(n=E)=>n.h+(n.drifting?n.steer*.2:0);function Ud(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=dn.settings.detail?1:0}function FA(n,t){let e=new Set;for(let a of xn&&xn!=="photo"?[]:sl()){let l=Vr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(_n.remove(l),l=null),l||(l=Os(Ln[a.paint],!1,a.car),l.userData.kind=a.car,_n.add(l),Vr.set(a.id,l),Fo&&Ud(l,Fo),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,wc(l,Ln[a.paint],a.pattern,Ln[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&Nm(l,So[a.rims][0]));let[h,f,d,u,g,_]=a.p,p=Math.min(.4,(t-a.seen)/1e3),x=h+g*p,M=d+_*p,S=Math.hypot(x-l.position.x,M-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Le(l.position.x,x,S),Le(l.position.y,f,S),Le(l.position.z,M,S)),l.rotation.y+=Fe(l.rotation.y,u)*S;for(let y of l.userData.wheels)y.spin.rotation.x+=Math.hypot(g,_)*n/.52;e.add(a.id)}let i=Xt==="race"||Xt==="paused"||Xt==="done",s=wi?.car.visible?[{id:"ghost",name:"Their ghost",colour:Yc[wi.colour],x:wi.car.position.x,y:wi.car.position.y,z:wi.car.position.z,h:wi.car.rotation.y}]:[];if(ae)for(let[a,l]of pr)l.visible&&s.push({id:a,name:a,colour:Yc[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=K.roam&&Xt==="race"&&(K.events.target||K.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];bA.update(i&&(!xn||xn==="photo")?sl().map(a=>{let l=Vr.get(a.id);return{id:a.id,name:rl(a),colour:Yc[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],E,n);for(let[a,l]of Vr)l.visible=e.has(a)&&Xt!=="menu",(se&&!se.peers.has(a)||!se)&&(_n.remove(l),Vr.delete(a))}function rl(n){let t=i=>`${i.paint} ${i.car}`,e=se?[{id:se.id,paint:ks,car:Ti},...se.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function a1(){let n=document.createElement("li");n.textContent=`You: ${rl({id:se?.id,paint:ks,car:Ti})}`;let t=se&&[...se.peers.values()].find(e=>e.k);U("#mpFollow").hidden=!t,U("#mpWins").textContent=l1(),t&&(U("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),U("#mpList").replaceChildren(n,...se?[...se.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${rl(e)}`,i}):[])}var nl={},D0=0,N0=0,l1=()=>se&&Object.keys(nl).length?`Wins so far: you: ${nl.me||0}${[...se.peers.values()].map(n=>`, ${rl(n)}: ${nl[n.id]||0}`).join("")}`:"";function U0(){let n=se&&!K.roam?[...se.peers.values()].filter(e=>e.time&&e.timeOn===K.id):[];if(U("#resFriends").hidden=!n.length,!(se&&!K.roam&&Xt==="done"?sl().some(e=>!(e.time&&e.timeOn===K.id)):!0)&&n.length&&D0!==N0&&!n.some(e=>e.counted)){D0=N0;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ae.toFixed(2)?e.id:"me";nl[i]=(nl[i]||0)+1}U("#resWins").textContent=l1();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!se;U("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${rl(e)}: ${Vn(e.time)}`,i}))}var OA=(n=Wr?.car||E)=>({k:Xt==="menu"||!n?"":K.id,p:n?[n.x,n.y,n.z,X0(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Bs(n){let t=!!(Hi.multiplayer.url&&Hi.multiplayer.key),e=ut.get("mpAge");U("#mpWho").hidden=!t,U("#mpAge").hidden=!t||e!==null,U("#mpOut").hidden=!t||!!se||e!==!0,U("#mpIn").hidden=!se,U("#mpHere").hidden=!!se,U("#mpRoom").textContent=se?se.code:"",n!==void 0?U("#mpNote").textContent=n:t?e===!1&&(U("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):U("#mpNote").textContent="Playing with friends isn't switched on yet.",a1()}var Pv=null,F0=0,Ja=null,BA=()=>Pv||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Pv=null,e.remove(),t()},document.head.append(e)});async function c1(n){if(ut.get("mpAge")!==!0)return;$0(),Bs("Joining\u2026");let t=++F0,e;try{e=await BA()}catch{return Bs("Can't load the friends part of the game. Check your connection and try again.")}t!==F0||se||(se=e.joinRoom(Hi.multiplayer,n,{paint:ks,car:Ti,pattern:ja,second:Zc,rims:Uo},{paint:Object.keys(Ln),car:Object.keys(ms),pattern:Object.keys(Hr),second:Object.keys(Ln),rims:Object.keys(So)},OA,{players(){a1()},go(i){Xt==="race"&&K.id===i&&!K.roam||yn(i)},done(){Xt==="done"&&U0()},news(i,s){el(`${rl(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Im[s]}`}`),Ve(s==="out"?330:740,.1,.05),Xt==="done"&&U0()},status(i){i==="full"?(se=null,Bs(`That room is full (${4} players).`)):Bs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Ja?el("Connection to your friends lost. Trying again\u2026"):i==="in"&&Ja===!1&&el("Back with your friends"),i==="in"?Ja=!0:Ja&&(Ja=!1)}}),Bs("Joining\u2026"))}function $0(){F0++,Ja=null,nl={},D0=0;let n=se;se=null,n?.leave(),Bs("")}function E0(n,t){let e=Math.max(0,Ae-Ad)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Xt==="race"||Xt==="paused")&&Ze<=0&&!!r,n.visible&&(n.position.set(Le(s[0],r[0],o),Le(s[1],r[1],o),Le(s[2],r[2],o)),n.rotation.y=s[3]+Fe(s[3],r[3])*o)}function kA(n,t,e,i){if(K.roam)return Math.atan((K.heightAt(n+e*1.4,t+i*1.4)-K.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=K.S[Math.max(0,E.i-1)],r=K.S[Math.min(K.n,E.i+1)];return s.lift>r.lift+1?Jc:Math.atan((r.y-s.y)/(2*fn))*(s.t.x*e+s.t.z*i)}function zA(n,t){if(!K.roam)for(let e of Kc()){let i=Math.abs(e.i-E.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Xt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!dn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of Vv)Math.random()<n*26&&Ke.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,K.S[e.i].patch?K.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function th(n,t){let e=Math.hypot(E.vx,E.vz),i=Xt==="race"||!!xn,s=E.boost>0&&i,r=Math.sin(E.h),o=Math.cos(E.h),a=Qn.userData;Qn.position.set(E.x,E.y,E.z),Qn.rotation.y=X0();let l=Wn?.5:1;a.body.rotation.z=Ct(Pn.roll,-.12,.12)*l,a.body.rotation.x=Ct(Pn.pitch+(E.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(Pn.y,-.22,.1)*l;for(let A of K.hazards)A.fly&&A.hit&&Xt!=="paused"&&(A.mesh.position.x+=A.fly.x*n,A.mesh.position.y+=A.fly.y*n,A.mesh.position.z+=A.fly.z*n,A.fly.y-=24*n,A.mesh.rotation.x+=9*n,A.mesh.position.y<-60&&(A.fly=null));let c=sn.brake&&Xt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Qa=Le(Qa,E.air?0:Math.atan(K.S[E.i].bank),Math.min(1,n*10)),Qn.rotation.z=Qa,Jc=Le(Jc,E.air?Math.atan(E.vy/Math.max(20,e))*.6:kA(E.x,E.z,r,o),Math.min(1,n*14)),Qn.rotation.x=-Jc;for(let A of a.flames)A.visible=s,s&&A.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Wn?1:.75+Math.random()*.6);let{particles:h,shake:f}=dn.settings,d=!!K.biome.storm,u=!K.roam&&!!K.S[E.i].tunnel;for(let A of a.wheels)A.spin.rotation.x+=e*n/.52,A.front&&(A.hub.rotation.y=Ct(E.steer*.42-(E.drifting?E.lead*.9:0),-.5,.5));if(i&&!E.air&&Ze<=0){let A=!E.drifting&&Math.abs(E.steer)>.8&&e>32;if(Vv.forEach((C,B)=>{let H=E.x-r*1.32+o*C,F=E.z-o*1.32-r*C,q=E.y+Math.sin(Qa)*C;E.drifting&&Ke.mark(B,H,q,F),h&&(E.drifting?(Math.random()<n*40&&Ke.puff(H,q+.35,F,E.charge>2.4?16743092:E.charge>1.7?16755797:E.charge>=tn.longDrift?8837375:16053752,-E.vx*.1,1.4,-E.vz*.1,.7,2.5,.7,.42),E.charge>=tn.longDrift&&Math.random()<n*14&&Ke.spark(H,q+.1,F,E.vx*.55,E.vz*.55)):d&&e>16&&!K.S[E.i].tunnel?Math.random()<n*e*.5&&Ke.puff(H,q+.25,F,K.biome.dust,E.vx*.35,1.6,E.vz*.35,.5,3,.4,.3):K.S[E.i].patch&&e>10?Math.random()<n*25&&Ke.puff(H,q+.3,F,K.biome.dust,-E.vx*.08,1,-E.vz*.08):A&&Math.random()<n*40&&Ke.puff(H,q+.25,F,14672874,E.vx*.6,.7,E.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(sn.gas||xs)&&!sn.brake)for(let C of[-.55,.55])Math.random()<n*10&&Ke.puff(E.x-r*2.45+o*C,E.y+.47,E.z-o*2.45-r*C,11449792,E.vx*.86,.4,E.vz*.86,.24,1.2,.2,.3)}if((!E.drifting||E.air||!i)&&Ke.lift(),Ke.streak(n,e,Wn||Xt!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,E.draft>.1?.8:0)),$i>0&&!Wn&&h){$i-=n;for(let A=0;A<3;A++)Ke.puff(E.x+r*12+(Math.random()-.5)*14,E.y+6+Math.random()*3,E.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Te.position,!u&&!Wn&&(h||!!K.biome.storm),!h);let g=Xt==="race"||xn==="watch"&&!$e.paused;if(sv(g||Xt==="menu"?K.biome.storm:"",u),d&&h&&i&&Ze<=0){for(let A of Kc())if(Math.abs(A.i-E.i)<45&&Math.random()<n*14){let C=K.S[A.i].t;Ke.puff(A.x-C.x*1.6,A.car.position.y+.4,A.z-C.z*1.6,K.biome.dust,C.x*14,1.8,C.z*14,.55,3.4,.5,.3)}}if(Xt!=="paused"&&zA(n,i&&Ze<=0),E0(zv,ae?null:Wi?.path),wi&&E0(wi.car,wi.path),ae)for(let[A,C]of pr)Xt!=="podium"&&E0(C,ae.runs.find(B=>B.seat===A)?.path);let _=Te.aspect<1?1.3:1,p=No==="Far"?1.6:1,x=(8.4+(s&&!Wn?1.2:0))*_*p,M=E.drifting?E.h+Fe(E.h,Math.atan2(E.vx,E.vz))*.5:E.h;if(Wn||Xt!=="race")ur=M,qc=0;else for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);qc+=(Fe(ur,M)*200-qc*24)*C,ur+=qc*C}let S=new W(E.x-Math.sin(ur)*x,E.y+3.35*_*p,E.z-Math.cos(ur)*x);bd.lerp(S,1-Math.exp(-11*n)),Te.position.copy(bd);let y=E.vx*o-E.vz*r,w=!Wn&&Xt==="race";for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);gd+=(((w?Ct(-y*.09,-1.7,1.7):0)-$c)*55-gd*11)*C,$c+=gd*C,Xc+=((E.y+(w?Pn.y*2.2:0)-Za)*110-Xc*15)*C,Za+=Xc*C}w||(Za=E.y,Xc=0),Te.position.x+=Math.cos(ur)*$c,Te.position.z-=Math.sin(ur)*$c,Te.position.y=Za+3.35*_*p,Sd&&f&&Ei>Rv+.04&&vv(Ei*1.5,90+Ei*350),Rv=Ei=Math.max(0,Ei-n*1.6);let b=f?Ei+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(Te.position.x+=(Math.random()-.5)*b,Te.position.y+=(Math.random()-.5)*b,Te.lookAt(E.x+r*6,Le(E.y,Za,.5)+1.5,E.z+o*6),No==="Bonnet"&&Xt!=="menu"){let A=Math.sin(M),C=Math.cos(M);Te.position.set(E.x+A*.8,E.y+1.62,E.z+C*.8),Te.position.x+=(Math.random()-.5)*b*.4,Te.position.y+=(Math.random()-.5)*b*.4,Te.lookAt(E.x+A*14,E.y+1.1,E.z+C*14)}if(Xt==="podium")sh.film(Te,n);else if(q0){Ka+=Wn?0:n*.35;let A=Te.aspect<1?9.5:7.4;Te.position.set(E.x+Math.sin(E.h+Ka)*A,E.y+2.3,E.z+Math.cos(E.h+Ka)*A),Te.lookAt(E.x,E.y+.75,E.z)}else if(Xt==="menu"){Ka+=Wn?0:n*.13;let A=E.h+Math.sin(Ka)*.55-.35,C=Te.aspect<1?17:13;Te.position.set(E.x+r*3+Math.sin(A)*C,E.y+2.6,E.z+o*3+Math.cos(A)*C),Te.lookAt(E.x+r*3,E.y+1.1,E.z+o*3)}d1(xn!=="watch"&&["podium","menu","done"].includes(Xt)),M0=Le(M0,Wn||Xt!=="race"?0:Ct(Pn.roll,-.1,.1)*.45,Math.min(1,n*6)),Te.rotateZ(-M0);let m=Wn?64:62+Ct(e/tn.top,0,1.2)**1.5*17+(s?7+E.punch*9:0);Te.fov=Le(Te.fov,m,Math.min(1,n*(s&&E.punch>.5?10:5))),Te.updateProjectionMatrix(),xn&&$e.film(E,n),FA(n,performance.now()),K.sky.position.set(Te.position.x,0,Te.position.z),K.roam&&K.frame(E,Xt==="paused"?0:n,!!se,dn.settings.level==="low",()=>{Ve(392,.35,.05),Ve(494,.35,.05)});for(let A of ve)A.car.visible&&Um(A.car,Te);for(let A of Vr.values())A.visible&&Um(A,Te);for(let A of K.slices)A.visible=A.userData.z-E.z>-350&&A.userData.z-E.z<750;ys.position.set(E.x-38,E.y+44,E.z-28),ys.target.position.set(E.x,E.y,E.z),U("#time").textContent=ue?Math.max(0,ue.left).toFixed(1):Vn(Ae),U("#clockChip").classList.toggle("hurry",!!ue&&ue.left<6);let v=K.roam?K.events.line||K.traffic.line:"";U("#event").textContent!==v&&(U("#event").textContent=v),P0>0&&(P0-=n)<=0&&(U("#split").textContent="");let L=U("#lights"),R=Xt==="race"&&!K.roam&&!(ue?.stage>1)&&Ae<.8?Ze>0?String(3-Math.ceil(Ze)+1):"go":"";L.dataset.n!==R&&(L.dataset.n=R),L.classList.toggle("now",Ze>0&&Ze<.7);let D=Math.round(e*3.6);U("#speed").textContent=Math.round(Mm(e*3.6)),U("#gear").textContent=yA.draw(D,s,n),U("#place").textContent=K.roam?K.count():ue?`Stage ${ue.stage}`:tl(qv()),(Tv-=n)<=0&&(Tv=.2,U("#gap").textContent=Xt==="race"&&Ze<=0&&!K.roam?wA():""),U("#progress").style.width=Ct((E.i-K.start)/(K.finish-K.start),0,1)*100+"%";let z=E.nitro>=C0-.001&&Xt==="race"&&Ze<=0;U("#charge").style.width=E.nitro*100+"%",U("#meter").classList.toggle("ready",z),U("#tNitro").classList.toggle("ready",z);let k=z?pi?"NITRO READY":Sd?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Kn("nitro")[0].toUpperCase()}`:"NITRO";U("#meterName").textContent!==k&&(U("#meterName").textContent=k),U("#rush").classList.toggle("on",s&&!Wn);let V=0,J=Ct(Math.round(e*1.8/fn),25,70);for(let A=E.i+8;A<Math.min(K.n,E.i+J);A++)if(Math.abs(K.S[A].curve)>.016){V=Math.sign(K.S[A].curve);break}(Xt!=="race"||Ze>0)&&(V=0),V!==Av&&(Av=V,U("#turn").textContent=V?V>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",V&&Ve(V>0?700:760,.07,.045)),Xt==="race"&&!_s?$r.update({counting:Ze>0,bend:V,speed:e,drifting:E.drifting,ready:E.charge>=tn.longDrift,nitro:z}):$r.hide(),kv.draw(E,se?sl().map(A=>({x:A.p[0],z:A.p[2],paint:parseInt(Yc[A.paint].slice(1),16)})):ae?[...pr].filter(([,A])=>A.visible).map(([A,C])=>({x:C.position.x,z:C.position.z,paint:parseInt(Yc[A].slice(1),16)})):K.roam?K.traffic.dots:ve,Ln[ae&&Xa(ae)||ks]);let nt=E.drifting&&!E.air?Ct(.35+Math.abs(Fe(E.h,Math.atan2(E.vx,E.vz)))*1.2,0,1):0;Qf(g,e,nt,s,Xt==="race"&&E.scrape>0),HA(g&&Ze<=0,n,r,o),h1()}var Vc=0;function HA(n,t,e,i){let s=99,r=null,o=se?[...Vr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(E.vx,E.vz)})):K.roam?K.traffic.heard:ve.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-E.x,c.z-E.z);h<s&&(s=h,r=c)}if(!r||!n){jf(!1),Vc=0;return}let a=r.x-E.x,l=r.z-E.z;jf(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Vc&&t>0&&Math.abs(Vc-s)<6?(Vc-s)/t:0),Vc=s}var Wc=0;function h1(){let n=K.roam?.3:Ct((E.i-K.start)/(K.finish-K.start),0,1),t=Xt==="podium"?.9:Xt==="paused"?Wc:Xt!=="race"?0:Ze>0?.2:E.boost>0||E.charge>1?1:n>.8?.9:.4+n*.4;Wc+=(t-Wc)*(t>Wc?.05:.01),av(K.roam?K.placeAt(E):K.biomeName,K.id,Wc,Xt==="paused")}function Je(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&U(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==q0&&XA(n==="garage"),n==="title"&&K&&GA()}function GA(){let n=ut.get(Oo(K.id)),t=Xi?.id===K.id,e=n&&ve.find(r=>n.time<=r.finishTime)?.medal,i=Oe[K.biomeName];U("#trackName").textContent=`${i.emoji} ${K.id===ni()?"Today: ":""}${K.name}, ${i.label}${Pd(K)}`,U("#bestLine").textContent=n?`Your best on this track: ${Vn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",U("#titleMedals").replaceChildren(...ve.map(r=>o1(r,n&&n.time<=r.finishTime,`${r.medal}
${Vn(r.finishTime)}`)));let s=Wm();U("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",U("#challenge").hidden=!t,t&&(U("#challenge").textContent=`You've been challenged: beat ${Vn(Xi.time)} on this track.${Xi.ghost?" Their ghost will race you.":""}`),U("#daily").textContent=t?"Race the challenge":"Race today's track",U("#lessonOpen").hidden=t||De("races")>0||!!ut.get("lesson"),U("#toToday").hidden=!t||K.id===ni()}function Yr(){lh(),cr(),Xt="menu",Be=null,ue=null,G0(),Xv(!1),sh.hide(),Cd(Xi?.id||ni()),qr(K.start-3),Ae=0,Ke.clear(),Of(ve,K,0),oh(),$i=0,Je("title")}var Fd=()=>{if(Xt==="race"){cr(),Xt="paused";for(let n in sn)sn[n]=!1;Je("pause")}},eh=()=>{Xt==="paused"&&(Xt="race",Je(null))};document.title=`${Hi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Hi.gameName);var u1=()=>U("#paints").replaceChildren(...Object.entries(Ln).map(([n,t])=>{let e=document.createElement("button"),i=Rd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===ks),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(mr(t),U("#paintNote").textContent=i?"":`Win the ${R0(n).name} to unlock ${n} paint.`,!!i){ks=n,ut.set("paint",n),se?.change({paint:n});for(let s of U("#paints").children)s.ariaPressed=String(s===e)}},e}));u1();var VA=()=>{let n=Hv();U("#patterns").replaceChildren(...Object.entries(Hr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===ja),i.onclick=()=>{if(mr(void 0,t),U("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){ja=t,ut.set("pattern",t),se?.change({pattern:ja}),U("#seconds").hidden=t==="Plain";for(let r of U("#patterns").children)r.ariaPressed=String(r===i)}},i})),U("#seconds").hidden=ja==="Plain",U("#seconds").replaceChildren(...Object.entries(Ln).filter(([t])=>Rd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Zc),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Zc=t,ut.set("second",t),mr(),se?.change({second:Zc});for(let s of U("#seconds").children)s.ariaPressed=String(s===i)},i}))},Uo=So[ut.get("rims")]&&Co()>=So[ut.get("rims")][1]?ut.get("rims"):"Chrome",Od=n=>{(n!=="Chrome"||Qn.userData.rimSkin)&&Nm(Qn,So[n][0])},WA=()=>U("#rims").replaceChildren(...Object.entries(So).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Co()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Uo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Od(n),U("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Co()}. Daily goals earn them.`,!!s){Uo=n,ut.set("rims",n),se?.change({rims:Uo});for(let r of U("#rims").children)r.ariaPressed=String(r===i)}},i}));Od(Uo);function f1(){U("#cars").replaceChildren(...Object.entries(ms).map(([n,t])=>{let e=document.createElement("button"),i=Bm(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Ti),e.onclick=()=>{if(!i){Y0(n),Lv(n),U("#carNote").textContent=dy(n);return}$A(n),f1(),U("#cars [aria-pressed=true]").focus()},e})),Lv(Ti)}function Lv(n){let t=ms[n];U("#carNote").textContent=t.about,U("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var q0=!1,Ka=0;function XA(n){q0=n,Ka=.6;for(let t of ve)t.car.visible=!n&&!K?.roam&&!se&&!ae;n?(f1(),WA(),VA(),U("#paintNote").textContent=U("#rimNote").textContent=U("#patternNote").textContent=""):(Y0(Ti),mr(),Od(Uo))}function d1(n){if(!n){Te.view?.enabled&&Te.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=U(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return d1(!1);t>e?Te.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Te.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function $A(n){Y0(n),n!==Ti&&(Ti=n,ut.set("car",n),se?.change({car:n}))}var Dv=Ti;function Y0(n){if(n===Dv)return;Dv=n;let t=Qn;Qn=Os(Ln[ks],!1,n),Qn.position.copy(t.position),Qn.rotation.copy(t.rotation),mr(),Od(Uo),_n.remove(t),_n.add(Qn),Fo&&Ud(Qn,Fo),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var _d=["Chase","Far","Bonnet"],No=_d.includes(ut.get("view"))?ut.get("view"):"Chase",p1=()=>{U("#view").textContent=`Camera: ${No}`};function m1(){No=_d[(_d.indexOf(No)+1)%_d.length],ut.set("view",No),p1(),Xt==="race"&&jn(`${No} camera`,.8)}U("#view").onclick=m1;p1();U("#daily").onclick=()=>yn(Xi?.id||ni());var g1=()=>{U("#byDay").ariaPressed=String(!yd),U("#byNight").ariaPressed=String(yd)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])U(n).onclick=()=>{yd=t,ut.set("night",t),g1()};g1();U("#roam").onclick=()=>yn("roam");U("#isles").onclick=()=>yn("roam-isles");U("#tourOpen").onclick=()=>{Z0(),Je("tour")};U("#podDone").onclick=()=>{Yr(),n1(),Je("cups")};U("#garageOpen").onclick=()=>Je("garage");U("#cupsOpen").onclick=()=>{n1(),Je("cups")};U("#cupLevel").append(...Object.keys(Ac).map(n=>new Option(n,n)));U("#cupLevel").onchange=n=>ut.set("cupLevel",n.target.value);U("#recordsOpen").onclick=()=>{x1(),Je("records")};function x1(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};U("#starCount").textContent=`You have ${Co()} star${Co()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,U("#goalList").replaceChildren(...Zf().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;U("#totals").replaceChildren(...[["Races",De("races")],["First places",De("wins")],["Distance",ts(De("km"),De("km")<10?1:0)],["Time driving",e(De("secs"))],["Top speed",sr(De("top"))],["Longest drift",`${De("longDrift").toFixed(1)} s`],["Longest jump",`${De("longAir").toFixed(1)} s`],["Near misses",De("near")],["Rivals passed",De("passed")],["Things knocked over",De("smash")],["Strikes",De("strike")],["Longest marathon",ts(De("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Cc();U("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,U("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=ut.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Eo(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];U("#bestNone").hidden=!!o.length,U("#bestRuns").replaceChildren(...o.map(a=>{let l=ut.get(Oo(a)),c=kr(a),h=n("li",""),f=`${c.name}${Pd({mirror:c.mirror,biome:c.storm?_o(c.place):{}})}`;h.append(n("span",`${Oe[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Ba[Om(r[a])]+" ":""}${Vn(l.time)}`));let d=n("button","Race");if(d.ariaLabel=`Race ${f}`,d.onclick=()=>yn(a),h.append(d),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{Cd(a),qr(K.start),z0("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var wd=!1,nh=!1,Nv=()=>(wd?"m":"")+(nh?"s":"");U("#tourMirror").onclick=()=>{wd=!wd,Z0()};U("#tourStorm").onclick=()=>{nh=!nh,Z0()};function Z0(){let n=Eo(),t=Object.fromEntries(Gn.map((e,i)=>`tour-${i+1}${Nv()}`).filter(e=>n[e]).map(e=>[e,n[e]]));U("#tourMirror").ariaPressed=String(wd),U("#tourStorm").ariaPressed=String(nh),U("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${Gn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,U("#tourList").replaceChildren(...Gn.map(([e,i],s)=>{let r=`tour-${s+1}${Nv()}`,o=document.createElement("button"),a=ut.get(Oo(r)),l=Om(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",qA(c,r),h.textContent=`${(nh?_o(i):Oe[i]).emoji} ${e}`,f.textContent=a?`${l?Ba[l]+" ":""}${Vn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${Oe[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{se?.go(r),yn(r)},o}))}function qA(n,t){let e=D_(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],d=(o-a*2)/Math.max(c-l,f-h),u=_=>o/2-(_.x-(l+c)/2)*d,g=_=>o/2-(_.z-(h+f)/2)*d;i.lineJoin=i.lineCap="round";for(let[_,p]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=p,i.beginPath(),i.moveTo(u(e[0]),g(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),g(e[x]),(u(e[x])+u(e[x+1]))/2,(g(e[x])+g(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,g(e.at(-1))-5,10,10)}var J0=uv({race:n=>{se?.go(n),yn(n)},best:n=>{let t=ut.get(Oo(n));return t?Vn(t.time):""}});U("#buildOpen").onclick=()=>{J0.refresh(),Je("build")};U("#rebuild").onclick=()=>{let{id:n}=K;Yr(),J0.edit(n),Je("build")};U("#mpOpen").onclick=()=>{Je("mp"),Bs(""),Bs()};U("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));U("#ageGo").onclick=()=>{let n=+U("#ageMonth").value,t=+U("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){U("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);ut.set("mpAge",i>=13),U("#ageYear").value="",U("#ageMonth").value="",U("#mpNote").textContent="",Bs(),U("#mp h2").focus()};U("#mpCreate").onclick=()=>c1(K_());var _1=()=>{let n=Cm(U("#mpCode").value);n?c1(n):U("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};U("#mpJoin").onclick=_1;U("#mpCode").onkeydown=n=>{n.key==="Enter"&&_1()};U("#mpLeave").onclick=$0;U("#mpFollow").onclick=()=>{let n=se&&[...se.peers.values()].find(t=>t.k);n&&yn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Im.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(se){se.say(e),el(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));U("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${se.code}`:se.code;try{await navigator.clipboard.writeText(t),U("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{U("#mpNote").textContent=t}};U("#mpTrack").append(new Option("Today's track",""),...Gn.map(([n,t],e)=>new Option(`${Oe[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>U("#mpTrack").value?U("#mpTrack").value+(U("#mpMirror").checked?"m":"")+(U("#mpStorm").checked?"s":""):ni()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])U(n).onclick=()=>{let e=t();se?.go(e),yn(e)};addEventListener("pagehide",()=>{cr(),se?.leave()});U("#toToday").onclick=()=>{Xi=null,Yr()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>yn("lesson");U("#taughtRace").onclick=()=>yn(ni());U("#random").onclick=()=>yn("practice-"+Math.random().toString(36).slice(2,8));var K0=()=>ue?Nd():ae?W0():Be?Ua(Be)?LA():yn(Bf(Be)):(se?.go(K.id),yn(K.id));U("#again").onclick=K0;U("#marathonGo").onclick=U("#overAgain").onclick=()=>Nd();U("#overShare").onclick=n=>j0(n.currentTarget,ah);U("#turnGo").onclick=()=>W0();U("#partyGo").onclick=()=>i1(+U("#partySize").value,+U("#partyRaces").value);U("#restart").onclick=()=>ae?r1(null):ue?Nd():yn(K.id);U("#resume").onclick=eh;async function j0(n,t){if(pi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{U("#resNote").textContent=t}}U("#watch").onclick=()=>{$e.paused=!1,z0("watch")};U("#events").onclick=()=>{YA(),Je("eventList")};U("#eventsBack").onclick=()=>Je("pause");function YA(){U("#eventRows").replaceChildren(...K.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{$v(n.x,n.z,n.h),eh(),jn(n.name,1.6)},t.append(e,i,r),t}))}U("#photo").onclick=()=>{$e.shot="Free",$e.free.yaw=E.h+2.6,z0("photo")};U("#filmBack").onclick=H0;U("#filmPlay").onclick=()=>{$e.paused=!$e.paused,ch()};U("#filmSpeed").onclick=()=>{$e.speed={1:.5,.5:.25,.25:1}[$e.speed],ch()};U("#filmShot").onclick=()=>{$e.shot=zf[(zf.indexOf($e.shot)+1)%zf.length],ch()};U("#filmAt").oninput=n=>{$e.seek(+n.target.value),Ke.clear(),oh()};U("#filmSnap").onclick=async()=>{dn.render();let n=[Hi.gameName,K.name+(K.mirror?" (mirrored)":""),xn==="watch"&&Vn(Qv)].filter(Boolean).join(", ");U("#filmNote").textContent=await Cy(xr.domElement,n,`boot-sprint-${K.id}.png`,pi)};{let n=new Map,t=U("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?xd(-r*.008,o*.006):n.size===2&&xd(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>xd(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}U("#share").onclick=n=>j0(n.currentTarget,ah);U("#shareGhost").onclick=n=>j0(n.currentTarget,Ed);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Yr():Je(n.dataset.go));U("#mute").textContent=bi.muted?"Sound off":"Sound on";U("#mute").onclick=n=>{Kf({muted:!bi.muted}),n.currentTarget.textContent=bi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var Uv=document.querySelectorAll("input.vol");for(let n of Uv)n.value=Math.round(bi.volume*100),n.oninput=()=>{Kf({volume:n.value/100});for(let t of Uv)t.value=n.value},n.onchange=()=>Ve(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Io.volume*100),n.oninput=()=>{u0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,a0,{capture:!0});U("#auto").checked=xs;U("#matched").checked=vd;U("#miles").checked=O_();U("#steerHelp").checked=Md;U("#brakeDrift").checked=dr;U("#auto").onchange=n=>{Q0(n.target.checked),ut.set("auto",xs)};var y1=()=>{U("#unit").textContent=vm()};U("#miles").onchange=n=>{B_(n.target.checked),y1()};y1();U("#matched").onchange=n=>{vd=n.target.checked,ut.set("matched",vd)};U("#steerHelp").onchange=n=>{Md=n.target.checked,ut.set("help",Md)};U("#brakeDrift").onchange=n=>{dr=n.target.checked,ut.set("brakeDrift",dr),$r.words(pi,xs,dr)};function Q0(n){xs=n,U("#auto").checked=n,document.body.classList.toggle("auto",n),$r.words(pi,xs,dr)}Q0(xs);U("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Fd()};function Bd(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===dn.match);for(let n of Lo)U("#gfx-"+n).checked=dn.settings[n];U("#gfxAuto").hidden=!dn.chosen,U("#gfxNote").textContent=dn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${dn.settings.level[0].toUpperCase()+dn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var v1=()=>{Bd(),Je("gfx")},Td=()=>Je(Xt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=v1;U("#gfxBack").onclick=Td;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{dn.pick(n.dataset.preset),Bd()};for(let n of Lo)U("#gfx-"+n).onchange=t=>{dn.toggle(n,t.target.checked),Bd()};U("#gfxAuto").onclick=()=>{dn.automatic(),Bd(),U("#gfxBack").focus()};var Bo=null;function ko(n=""){U("#keyRows").replaceChildren(...Object.entries(Fa).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Kn(t).join(" or "),o.textContent=Bo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{Bo=t,ko(`Press the new key for "${e}". Esc cancels.`),U(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),U("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Kn(t.dataset.key).join(" or ");$r.words(pi,xs,dr)}function ZA(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=Bo,e=Fa[t][0];Bo=null,n.code==="Escape"?ko("Nothing changed."):ko(Ly(t,n.code)?`"${e}" is now ${Kn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),U(`#keyRows [data-action=${t}]`).focus()}U("#keysOpen").onclick=()=>{ko(),Je("keys")};U("#keysReset").onclick=()=>{Bo=null,Dy(),ko("The keys are back to how they started.")};U("#keysBack").onclick=U("#savesBack").onclick=()=>{Bo=null,v1()};ko();Uy().then(()=>ko());var O0=!1;U("#savesOpen").onclick=()=>{O0=!1,U("#wipe").textContent="Delete everything saved",U("#saveNote").textContent="",U("#saveText").value="",Je("saves")};U("#saveCopy").onclick=async()=>{cr();let n=await ky();U("#saveText").value=n;try{await navigator.clipboard.writeText(n),U("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{U("#saveText").select(),U("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};U("#saveLoad").onclick=async()=>{let n=await zy(U("#saveText").value);if(n<0)return void(U("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");U("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Ym(),setTimeout(()=>location.reload(),1400)};U("#wipe").onclick=()=>{if(!O0){O0=!0,U("#wipe").textContent="Press again to delete it all",U("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Ym(),ut.drop(()=>!0),location.reload()};var M1=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(U("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?H0():e&&n.target!==U("#filmAt")?(n.preventDefault(),xd(...e)):n.code==="Space"&&xn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),U("#filmPlay").click());return}if(Bo)return void ZA(n);if(n.code==="Escape")return U("#gfx").classList.contains("on")?Td():void(Xt==="paused"?eh():Fd());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Xt==="done")return K0();if(Xt==="menu"&&U("#title").classList.contains("on"))return yn(Xi?.id||ni());if(U("#turns").classList.contains("on"))return W0()}if(Xt!=="race"&&Xt!=="done")return;let t=Hf(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ae&&!(Be&&Xt==="done"))return ue?Nd():yn(K.id);if(Xt==="race"){if(t==="camera")return m1();if(t==="reset"&&Ze<=0)return Id();if(t==="nitro"){n.preventDefault(),n.repeat||rh();return}M1.includes(t)&&(sn[t]=!0,n.preventDefault(),pi&&b1(!1),!n.repeat&&(t==="drift"||t==="brake"&&dr)&&(E.tap=.2))}}});addEventListener("keyup",n=>{let t=Hf(n.code);M1.includes(t)&&(sn[t]=!1)});addEventListener("blur",Fd);addEventListener("contextmenu",n=>{Xt==="race"&&n.preventDefault()});function b1(n){n===pi&&document.body.classList.contains("touch")===n||(pi=n,document.body.classList.toggle("touch",n),Q0(ut.get("auto")??n))}pi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&b1(!0)},{capture:!0});var JA=yv(sn,n=>{if(U("#film").classList.contains("on")){(n==="ok"||n==="pause")&&H0();return}n==="pause"?U("#gfx").classList.contains("on")?Td():Xt==="paused"?eh():Fd():n==="reset"&&Xt==="race"&&Ze<=0?Id():n==="nitro"&&rh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return x0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Xt==="done"?K0():t.id==="title"?yn(Xi?.id||ni()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?eh():t.id==="gfx"?Td():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),sn[n.dataset.k]=e,e&&E&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&dr)&&(E.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var zo=U("#steer"),B0=zo.querySelectorAll("b"),ih=null,S1=n=>{let t=zo.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);sn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),B0[0].classList.toggle("on",sn.axis>0),B0[1].classList.toggle("on",sn.axis<0)},KA=n=>{if(n.pointerId===ih){ih=null,sn.axis=0;for(let t of B0)t.classList.remove("on")}};zo.addEventListener("pointerdown",n=>{n.preventDefault(),ih=n.pointerId,zo.setPointerCapture?.(ih),S1(n)});zo.addEventListener("pointermove",n=>{n.pointerId===ih&&S1(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])zo.addEventListener(n,KA);zo.addEventListener("contextmenu",n=>n.preventDefault());U("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),rh()});U("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());U("#tNitro").onclick=n=>{n.detail===0&&rh()};U("#tReset").onclick=()=>{Xt==="race"&&Ze<=0&&Id()};var pd=0,md=0;function jA(n){Xt==="race"&&(++pd<=0||(md+=Math.min(1,n),!(pd<120&&md<3)&&(pd=dn.report(pd/md)?-30:0,md=0)))}var il=!!ut.get("fps"),w0=0,T0=performance.now();U("#fps").hidden=!il;U("#gfx-fps").checked=il;U("#gfx-fps").onchange=n=>{il=n.target.checked,ut.set("fps",il),U("#fps").hidden=!il};function QA(n){w0++,!(n-T0<500)&&(il&&(U("#fps").textContent=`${Math.round(w0*1e3/(n-T0))} fps`),w0=0,T0=n)}var ol=1/120,Fv=performance.now(),jc=0,Ad=0,Ov=0,hr=null,fr=ve.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function tR(){hr={P:E,x:E.x,y:E.y,z:E.z,h:E.h},ve.forEach((n,t)=>fr[t].from.copy(fr[t].to)),Jv(ol),Kv(ol),ve.forEach((n,t)=>{fr[t].to.copy(n.car.position),fr[t].from.distanceToSquared(fr[t].to)>16&&fr[t].from.copy(fr[t].to)})}function eR(n,t){if(Xt!=="race"||hr?.P!==E||Math.hypot(E.x-hr.x,E.z-hr.z)>4)return Ad=0,th(n,t);let e=jc/ol,{x:i,y:s,z:r,h:o}=E;Ad=ol-jc,E.x=Le(hr.x,i,e),E.y=Le(hr.y,s,e),E.z=Le(hr.z,r,e),E.h=hr.h+Fe(hr.h,o)*e,K.roam||ve.forEach((a,l)=>a.car.position.lerpVectors(fr[l].from,fr[l].to,e)),th(n,t),Object.assign(E,{x:i,y:s,z:r,h:o})}function E1(n){let t=(n-Fv)/1e3,e=Math.min(.1,t);for(Fv=n,jc+=e,Sd=JA(),jA(t),QA(n);jc>=ol;)Xt==="race"&&tR(),jc-=ol;Xt==="done"&&!xn&&!se&&!Wn&&(Dd-=e)<0&&t1("back"),xn==="photo"?(th(0,n),Qf(!1,0)):xn?(CA(e),th($e.paused?0:e*$e.speed,n)):Xt!=="paused"?eR(e,n):(Qf(!1,0),h1()),I0>0&&(I0-=e)<=0&&(U("#msg").textContent=""),L0>0&&(L0-=e)<=0&&(U("#toast").textContent=""),(Xt!=="paused"||xn||(Ov-=e)<=0)&&(dn.render(),Ov=1/6),requestAnimationFrame(E1)}Ky();Jm();Yr();addEventListener("hashchange",()=>{(Xm(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var Bv=location.hash.startsWith("#room=")&&Cm(location.hash);Bv&&(U("#mpCode").value=Bv,Je("mp"),Bs(Hi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(E1);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:sn,step:n=>{Jv(n),Kv(n)},start:yn,rivals:ve,nitro:rh,get P(){return E},get track(){return K},get state(){return Xt},get clock(){return Ae},gfx:dn,skip:()=>{Ze=0},respawn:Id,get share(){return ah},get ghostLink(){return Ed},get guest(){return wi},get rec(){return gr},packGhost:Pm,unpackGhost:Lm,makeBand:h0,get cup(){return Be},add:ln,most:Ro,goals:Zf,badges:Cc,total:De,stars:Co,reel:$e,get film(){return xn},get late(){return Ad},camera:Te,renderer:xr,scene:_n,draw:th,moveFocus:x0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
