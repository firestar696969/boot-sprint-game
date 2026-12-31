(()=>{var rx=0,Op=1,ox=2;var po=1,ax=2,wa=3,Br=0,Bn=1,Ge=2,Qs=0,kr=1,kn=2,Bp=3,kp=4,lx=5;var mo=100,cx=101,hx=102,ux=103,fx=104,dx=200,px=201,mx=202,gx=203,zp=204,Hp=205,xx=206,_x=207,yx=208,vx=209,Mx=210,bx=211,Sx=212,wx=213,Ex=214,eu=0,nu=1,iu=2,ca=3,su=4,ru=5,ou=6,au=7,sc=0,Tx=1,Ax=2,Fs=0,rc=1,oc=2,ac=3,go=4,lc=5,cc=6,hc=7;var Gp=300,tr=301,zr=302,uc=303,fc=304,Rr=1e3,Is=1001,lu=1002,_n=1003,Uu=1004;var Vp=1005;var vi=1006,Rx=1007;var xo=1008;var Ui=1009,Wp=1010,Xp=1011,Ea=1012,Fu=1013,ds=1014,Si=1015,zn=1016,Ou=1017,Bu=1018,_o=1020,$p=35902,qp=35899,Yp=1021,Zp=1022,ps=1023,Ls=1026,Os=1027,ku=1028,zu=1029,Hr=1030,Hu=1031;var Gu=1033,dc=33776,pc=33777,mc=33778,gc=33779,Vu=35840,Wu=35841,Xu=35842,$u=35843,qu=36196,Yu=37492,Zu=37496,Ju=37488,Ku=37489,xc=37490,ju=37491,Qu=37808,tf=37809,ef=37810,nf=37811,sf=37812,rf=37813,of=37814,af=37815,lf=37816,cf=37817,hf=37818,uf=37819,ff=37820,df=37821,pf=36492,mf=36494,gf=36495,xf=36283,_f=36284,_c=36285,yf=36286;var Tl=2300,cu=2301,Qh=2302,wp=2303,Ep=2400,Tp=2401,Ap=2402;var Cx=3200;var Ta=0,Ix=1,er="",Cn="srgb",Al="srgb-linear",Rl="linear",Xe="srgb";var tu=7680;var Px=519,Lx=512,Dx=513,Nx=514,Jp=515,Ux=516,Fx=517,Kp=518,jp=519,Qp=35044;var tm="300 es",ji=2e3,ha=2001;function z1(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var H1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(H1.Float16Array=Float16Array);function G1(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Cl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ox(){let n=Cl("canvas");return n.style.display="block",n}var mg={},ua=null;function Il(...n){let t="THREE."+n.shift();ua?ua("log",t,...n):console.log(t,...n)}function Bx(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ue(...n){n=Bx(n);let t="THREE."+n.shift();if(ua)ua("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function de(...n){n=Bx(n);let t="THREE."+n.shift();if(ua)ua("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Qi(...n){let t=n.join(" ");t in mg||(mg[t]=!0,ue(...n))}function kx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var zx={[eu]:eu,[iu]:ou,[su]:su,[ca]:ru,[nu]:nu,[ou]:iu,[au]:au,[ru]:ca},Ds=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},li=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gg=1234567,bl=Math.PI/180,so=180/Math.PI;function nr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(li[n&255]+li[n>>8&255]+li[n>>16&255]+li[n>>24&255]+"-"+li[t&255]+li[t>>8&255]+"-"+li[t>>16&15|64]+li[t>>24&255]+"-"+li[e&63|128]+li[e>>8&255]+"-"+li[e>>16&255]+li[e>>24&255]+li[i&255]+li[i>>8&255]+li[i>>16&255]+li[i>>24&255]).toLowerCase()}function Ee(n,t,e){return Math.max(t,Math.min(e,n))}function em(n,t){return(n%t+t)%t}function V1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function W1(n,t,e){return n!==t?(e-n)/(t-n):0}function Sl(n,t,e){return(1-e)*n+e*t}function X1(n,t,e,i){return Sl(n,t,1-Math.exp(-e*i))}function $1(n,t=1){return t-Math.abs(em(n,t*2)-t)}function q1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Y1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Z1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function J1(n,t){return n+Math.random()*(t-n)}function K1(n){return n*(.5-Math.random())}function j1(n){n!==void 0&&(gg=n);let t=gg+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Q1(n){return n*bl}function tM(n){return n*so}function eM(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function nM(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function yc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function iM(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),d=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*d,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*d,a*c);break;case"ZYZ":n.set(l*d,l*u,a*h,a*c);break;default:ue("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function vf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nm(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function im(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=vf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Aa={DEG2RAD:bl,RAD2DEG:so,generateUUID:nr,clamp:Ee,euclideanModulo:em,mapLinear:V1,inverseLerp:W1,lerp:Sl,damp:X1,pingpong:$1,smoothstep:q1,smootherstep:Y1,randInt:Z1,randFloat:J1,randFloatSpread:K1,seededRandom:j1,degToRad:Q1,radToDeg:tM,isPowerOfTwo:eM,ceilPowerOfTwo:nM,floorPowerOfTwo:yc,setQuaternionFromProperEuler:iM,normalize:im,denormalize:nm},bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],p=r[o+0],u=r[o+1],d=r[o+2],_=r[o+3];if(f!==_||l!==p||c!==u||h!==d){let g=l*p+c*u+h*d+f*_;g<0&&(p=-p,u=-u,d=-d,_=-_,g=-g);let x=1-a;if(g<.9995){let y=Math.acos(g),S=Math.sin(y);x=Math.sin(x*y)/S,a=Math.sin(a*y)/S,l=l*x+p*a,c=c*x+u*a,h=h*x+d*a,f=f*x+_*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+d*a,f=f*x+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=y,c*=y,h*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],p=r[o+1],u=r[o+2],d=r[o+3];return t[e]=a*d+h*f+l*u-c*p,t[e+1]=l*d+h*p+c*f-a*u,t[e+2]=c*d+h*u+a*p-l*f,t[e+3]=h*d-a*f-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),p=l(i/2),u=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"YXZ":this._x=p*h*f+c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"ZXY":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f-p*u*d;break;case"ZYX":this._x=p*h*f-c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f+p*u*d;break;case"YZX":this._x=p*h*f+c*u*d,this._y=c*u*f+p*h*d,this._z=c*h*d-p*u*f,this._w=c*h*f-p*u*d;break;case"XZY":this._x=p*h*f-c*u*d,this._y=c*u*f-p*h*d,this._z=c*h*d+p*u*f,this._w=c*h*f+p*u*d;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xg.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xg.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Kd.copy(this).projectOnVector(t),this.sub(Kd)}reflect(t){return this.sub(Kd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kd=new X,xg=new Pi,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],p=i[2],u=i[5],d=i[8],_=s[0],g=s[3],x=s[6],y=s[1],S=s[4],v=s[7],E=s[2],M=s[5],m=s[8];return r[0]=o*_+a*y+l*E,r[3]=o*g+a*S+l*M,r[6]=o*x+a*v+l*m,r[1]=c*_+h*y+f*E,r[4]=c*g+h*S+f*M,r[7]=c*x+h*v+f*m,r[2]=p*_+u*y+d*E,r[5]=p*g+u*S+d*M,r[8]=p*x+u*v+d*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,p=a*l-h*r,u=c*r-o*l,d=e*f+i*p+s*u;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=f*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=p*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Qi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jd.makeScale(t,e)),this}rotate(t){return Qi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jd.makeRotation(-t)),this}translate(t,e){return Qi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jd=new _e,_g=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yg=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sM(){let n={enabled:!0,workingColorSpace:Al,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Xe&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xe&&(s.r=la(s.r),s.g=la(s.g),s.b=la(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===er?Rl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Al]:{primaries:t,whitePoint:i,transfer:Rl,toXYZ:_g,fromXYZ:yg,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:t,whitePoint:i,transfer:Xe,toXYZ:_g,fromXYZ:yg,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}}),n}var Le=sM();function Zs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function la(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Wo,hu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Wo===void 0&&(Wo=Cl("canvas")),Wo.width=t.width,Wo.height=t.height;let s=Wo.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Wo}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Zs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Zs(e[i]/255)*255):e[i]=Zs(e[i]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},rM=0,fa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=nr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Qd(s[o].image)):r.push(Qd(s[o]))}else r=Qd(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Qd(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?hu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var oM=0,tp=new X,Mi=class n extends Ds{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Is,s=Is,r=vi,o=xo,a=ps,l=Ui,c=n.DEFAULT_ANISOTROPY,h=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oM++}),this.uuid=nr(),this.name="",this.source=new fa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tp).x}get height(){return this.source.getSize(tp).y}get depth(){return this.source.getSize(tp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case lu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case lu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mi.DEFAULT_IMAGE=null;Mi.DEFAULT_MAPPING=Gp;Mi.DEFAULT_ANISOTROPY=1;var rn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],p=l[1],u=l[5],d=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(f-_)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+_)<.1&&Math.abs(d+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(u+1)/2,E=(x+1)/2,M=(h+p)/4,m=(f+_)/4,b=(d+g)/4;return S>v&&S>E?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=m/i):v>E?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=m/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((g-d)*(g-d)+(f-_)*(f-_)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(f-_)/y,this.z=(p-h)/y,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ee(this.x,t.x,e.x),this.y=Ee(this.y,t.y,e.y),this.z=Ee(this.z,t.z,e.z),this.w=Ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ee(this.x,t,e),this.y=Ee(this.y,t,e),this.z=Ee(this.z,t,e),this.w=Ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},uu=class extends Ds{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new rn(0,0,t,e),this.scissorTest=!1,this.viewport=new rn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Mi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new fa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends uu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pl=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var fu=class extends Mi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var He=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,f,p,u,d,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,p,u,d,_,g)}set(t,e,i,s,r,o,a,l,c,h,f,p,u,d,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=f,x[14]=p,x[3]=u,x[7]=d,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Xo.setFromMatrixColumn(t,0).length(),r=1/Xo.setFromMatrixColumn(t,1).length(),o=1/Xo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*f,d=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+d*c,e[5]=p-_*c,e[9]=-a*l,e[2]=_-p*c,e[6]=d+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*f,d=c*h,_=c*f;e[0]=p+_*a,e[4]=d*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-d,e[6]=_+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*f,d=c*h,_=c*f;e[0]=p-_*a,e[4]=-o*f,e[8]=d+u*a,e[1]=u+d*a,e[5]=o*h,e[9]=_-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*f,d=a*h,_=a*f;e[0]=l*h,e[4]=d*c-u,e[8]=p*c+_,e[1]=l*f,e[5]=_*c+p,e[9]=u*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=_-p*f,e[8]=d*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+d,e[10]=p-_*f}else if(t.order==="XZY"){let p=o*l,u=o*c,d=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=p*f+_,e[5]=o*h,e[9]=u*f-d,e[2]=d*f-u,e[6]=a*h,e[10]=_*f+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(aM,t,lM)}lookAt(t,e,i){let s=this.elements;return ki.subVectors(t,e),ki.lengthSq()===0&&(ki.z=1),ki.normalize(),wr.crossVectors(i,ki),wr.lengthSq()===0&&(Math.abs(i.z)===1?ki.x+=1e-4:ki.z+=1e-4,ki.normalize(),wr.crossVectors(i,ki)),wr.normalize(),_h.crossVectors(ki,wr),s[0]=wr.x,s[4]=_h.x,s[8]=ki.x,s[1]=wr.y,s[5]=_h.y,s[9]=ki.y,s[2]=wr.z,s[6]=_h.z,s[10]=ki.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],p=i[9],u=i[13],d=i[2],_=i[6],g=i[10],x=i[14],y=i[3],S=i[7],v=i[11],E=i[15],M=s[0],m=s[4],b=s[8],L=s[12],R=s[1],D=s[5],z=s[9],k=s[13],V=s[2],J=s[6],nt=s[10],A=s[14],C=s[3],B=s[7],H=s[11],U=s[15];return r[0]=o*M+a*R+l*V+c*C,r[4]=o*m+a*D+l*J+c*B,r[8]=o*b+a*z+l*nt+c*H,r[12]=o*L+a*k+l*A+c*U,r[1]=h*M+f*R+p*V+u*C,r[5]=h*m+f*D+p*J+u*B,r[9]=h*b+f*z+p*nt+u*H,r[13]=h*L+f*k+p*A+u*U,r[2]=d*M+_*R+g*V+x*C,r[6]=d*m+_*D+g*J+x*B,r[10]=d*b+_*z+g*nt+x*H,r[14]=d*L+_*k+g*A+x*U,r[3]=y*M+S*R+v*V+E*C,r[7]=y*m+S*D+v*J+E*B,r[11]=y*b+S*z+v*nt+E*H,r[15]=y*L+S*k+v*A+E*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],p=t[10],u=t[14],d=t[3],_=t[7],g=t[11],x=t[15],y=l*u-c*p,S=a*u-c*f,v=a*p-l*f,E=o*u-c*h,M=o*p-l*h,m=o*f-a*h;return e*(_*y-g*S+x*v)-i*(d*y-g*E+x*M)+s*(d*S-_*E+x*m)-r*(d*v-_*M+g*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],p=t[10],u=t[11],d=t[12],_=t[13],g=t[14],x=t[15],y=e*a-i*o,S=e*l-s*o,v=e*c-r*o,E=i*l-s*a,M=i*c-r*a,m=s*c-r*l,b=h*_-f*d,L=h*g-p*d,R=h*x-u*d,D=f*g-p*_,z=f*x-u*_,k=p*x-u*g,V=y*k-S*z+v*D+E*R-M*L+m*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return t[0]=(a*k-l*z+c*D)*J,t[1]=(s*z-i*k-r*D)*J,t[2]=(_*m-g*M+x*E)*J,t[3]=(p*M-f*m-u*E)*J,t[4]=(l*R-o*k-c*L)*J,t[5]=(e*k-s*R+r*L)*J,t[6]=(g*v-d*m-x*S)*J,t[7]=(h*m-p*v+u*S)*J,t[8]=(o*z-a*R+c*b)*J,t[9]=(i*R-e*z-r*b)*J,t[10]=(d*M-_*v+x*y)*J,t[11]=(f*v-h*M-u*y)*J,t[12]=(a*L-o*D-l*b)*J,t[13]=(e*D-i*L+s*b)*J,t[14]=(_*S-d*E-g*y)*J,t[15]=(h*E-f*S+p*y)*J,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,p=r*c,u=r*h,d=r*f,_=o*h,g=o*f,x=a*f,y=l*c,S=l*h,v=l*f,E=i.x,M=i.y,m=i.z;return s[0]=(1-(_+x))*E,s[1]=(u+v)*E,s[2]=(d-S)*E,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(p+x))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(d+S)*m,s[9]=(g-y)*m,s[10]=(1-(p+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Xo.set(s[0],s[1],s[2]).length(),a=Xo.set(s[4],s[5],s[6]).length(),l=Xo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),as.copy(this);let c=1/o,h=1/a,f=1/l;return as.elements[0]*=c,as.elements[1]*=c,as.elements[2]*=c,as.elements[4]*=h,as.elements[5]*=h,as.elements[6]*=h,as.elements[8]*=f,as.elements[9]*=f,as.elements[10]*=f,e.setFromRotationMatrix(as),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ji,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),d,_;if(l)d=r/(o-r),_=o*r/(o-r);else if(a===ji)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===ha)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ji,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),d,_;if(l)d=1/(o-r),_=o/(o-r);else if(a===ji)d=-2/(o-r),_=-(o+r)/(o-r);else if(a===ha)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Xo=new X,as=new He,aM=new X(0,0,0),lM=new X(1,1,1),wr=new X,_h=new X,ki=new X,vg=new He,Mg=new Pi,Hi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ee(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vg.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vg,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mg.setFromEuler(this),this.setFromQuaternion(Mg,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hi.DEFAULT_ORDER="XYZ";var Ll=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},cM=0,bg=new X,$o=new Pi,Ws=new He,yh=new X,ul=new X,hM=new X,uM=new Pi,Sg=new X(1,0,0),wg=new X(0,1,0),Eg=new X(0,0,1),Tg={type:"added"},fM={type:"removed"},qo={type:"childadded",child:null},ep={type:"childremoved",child:null},np=!0,ip=!0,Ye=class n extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cM++}),this.uuid=nr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new X,e=new Hi,i=new Pi,s=new X(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new _e}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=np,this.matrixWorldAutoUpdate=ip,this.matrixWorldNeedsUpdate=!1,this.layers=new Ll,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $o.setFromAxisAngle(t,e),this.quaternion.multiply($o),this}rotateOnWorldAxis(t,e){return $o.setFromAxisAngle(t,e),this.quaternion.premultiply($o),this}rotateX(t){return this.rotateOnAxis(Sg,t)}rotateY(t){return this.rotateOnAxis(wg,t)}rotateZ(t){return this.rotateOnAxis(Eg,t)}translateOnAxis(t,e){return bg.copy(t).applyQuaternion(this.quaternion),this.position.add(bg.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sg,t)}translateY(t){return this.translateOnAxis(wg,t)}translateZ(t){return this.translateOnAxis(Eg,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ws.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yh.copy(t):yh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ws.lookAt(ul,yh,this.up):Ws.lookAt(yh,ul,this.up),this.quaternion.setFromRotationMatrix(Ws),s&&(Ws.extractRotation(s.matrixWorld),$o.setFromRotationMatrix(Ws),this.quaternion.premultiply($o.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(de("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tg),qo.child=t,this.dispatchEvent(qo),qo.child=null):de("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fM),ep.child=t,this.dispatchEvent(ep),ep.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tg),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,t,hM),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ul,uM,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),p=o(t.skeletons),u=o(t.animations),d=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),d.length>0&&(i.nodes=d)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),np}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),np=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ip}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ip=t}};Ye.DEFAULT_UP=new X(0,1,0);var Fe=class extends Ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},dM={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,d=.005;c.inputState.pinching&&p>u+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Hx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ls={h:0,s:0,l:0},Qr={h:0,s:0,l:0};function sp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Cn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=i,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Le.workingColorSpace){if(t=em(t,1),e=Ee(e,0,1),i=Ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=sp(o,r,t+1/3),this.g=sp(o,r,t),this.b=sp(o,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=Cn){function i(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Cn){let i=Hx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zs(t.r),this.g=Zs(t.g),this.b=Zs(t.b),this}copyLinearToSRGB(t){return this.r=la(t.r),this.g=la(t.g),this.b=la(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Cn){return Le.workingToColorSpace(ci.copy(this),t),Math.round(Ee(ci.r*255,0,255))*65536+Math.round(Ee(ci.g*255,0,255))*256+Math.round(Ee(ci.b*255,0,255))}getHexString(t=Cn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(ci.copy(this),e);let i=ci.r,s=ci.g,r=ci.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(ci.copy(this),e),t.r=ci.r,t.g=ci.g,t.b=ci.b,t}getStyle(t=Cn){Le.workingToColorSpace(ci.copy(this),t);let e=ci.r,i=ci.g,s=ci.b;return t!==Cn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ls),this.setHSL(ls.h+t,ls.s+e,ls.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ls),t.getHSL(Qr),ls.s===0&&(ls.h=Qr.h),Qr.s===0&&(Qr.h=ls.h);let i=Sl(ls.h,Qr.h,e),s=Sl(ls.s,Qr.s,e),r=Sl(ls.l,Qr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ci=new wt;wt.NAMES=Hx;var ro=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new wt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oo=class extends Ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hi,this.environmentIntensity=1,this.environmentRotation=new Hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},cs=new X,Xs=new X,rp=new X,$s=new X,Yo=new X,Zo=new X,Ag=new X,op=new X,ap=new X,lp=new X,cp=new rn,hp=new rn,up=new rn,pa=class n{constructor(t=new X,e=new X,i=new X){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),cs.subVectors(t,e),s.cross(cs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){cs.subVectors(s,e),Xs.subVectors(i,e),rp.subVectors(t,e);let o=cs.dot(cs),a=cs.dot(Xs),l=cs.dot(rp),c=Xs.dot(Xs),h=Xs.dot(rp),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let p=1/f,u=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-u-d,d,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,$s)===null?!1:$s.x>=0&&$s.y>=0&&$s.x+$s.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,$s)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$s.x),l.addScaledVector(o,$s.y),l.addScaledVector(a,$s.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return cp.setScalar(0),hp.setScalar(0),up.setScalar(0),cp.fromBufferAttribute(t,e),hp.fromBufferAttribute(t,i),up.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(cp,r.x),o.addScaledVector(hp,r.y),o.addScaledVector(up,r.z),o}static isFrontFacing(t,e,i,s){return cs.subVectors(i,e),Xs.subVectors(t,e),cs.cross(Xs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return cs.subVectors(this.c,this.b),Xs.subVectors(this.a,this.b),cs.cross(Xs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Yo.subVectors(s,i),Zo.subVectors(r,i),op.subVectors(t,i);let l=Yo.dot(op),c=Zo.dot(op);if(l<=0&&c<=0)return e.copy(i);ap.subVectors(t,s);let h=Yo.dot(ap),f=Zo.dot(ap);if(h>=0&&f<=h)return e.copy(s);let p=l*f-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Yo,o);lp.subVectors(t,r);let u=Yo.dot(lp),d=Zo.dot(lp);if(d>=0&&u<=d)return e.copy(r);let _=u*c-l*d;if(_<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(i).addScaledVector(Zo,a);let g=h*d-u*f;if(g<=0&&f-h>=0&&u-d>=0)return Ag.subVectors(r,s),a=(f-h)/(f-h+(u-d)),e.copy(s).addScaledVector(Ag,a);let x=1/(g+_+p);return o=_*x,a=p*x,e.copy(i).addScaledVector(Yo,o).addScaledVector(Zo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ns=class{constructor(t=new X(1/0,1/0,1/0),e=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=hs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,hs):hs.fromBufferAttribute(r,o),hs.applyMatrix4(t.matrixWorld),this.expandByPoint(hs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vh.copy(i.boundingBox)),vh.applyMatrix4(t.matrixWorld),this.union(vh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,hs),hs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(fl),Mh.subVectors(this.max,fl),Jo.subVectors(t.a,fl),Ko.subVectors(t.b,fl),jo.subVectors(t.c,fl),!fp(pM,Jo,Ko,jo,Mh)))return!1;Er.subVectors(Ko,Jo),Tr.subVectors(jo,Ko),to.subVectors(Jo,jo);let e=[0,-Er.z,Er.y,0,-Tr.z,Tr.y,0,-to.z,to.y,Er.z,0,-Er.x,Tr.z,0,-Tr.x,to.z,0,-to.x,-Er.y,Er.x,0,-Tr.y,Tr.x,0,-to.y,to.x,0];return fp(e,Jo,Ko,jo,Mh)?(bh.crossVectors(Er,Tr),e=[bh.x,bh.y,bh.z],fp(e,Jo,Ko,jo,Mh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qs=[new X,new X,new X,new X,new X,new X,new X,new X],hs=new X,vh=new Ns,Jo=new X,Ko=new X,jo=new X,Er=new X,Tr=new X,to=new X,fl=new X,Mh=new X,bh=new X,eo=new X,pM=[1,0,0,0,1,0,0,0,1];function fp(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){eo.fromArray(n,r);let a=s.x*Math.abs(eo.x)+s.y*Math.abs(eo.y)+s.z*Math.abs(eo.z),l=t.dot(eo),c=e.dot(eo),h=i.dot(eo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Rn=new X,Sh=new bt,mM=0,tn=class extends Ds{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mM++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Qp,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=t!==void 0?vf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sh.fromBufferAttribute(this,e),Sh.applyMatrix3(t),this.setXY(e,Sh.x,Sh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix3(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):im(t,this.array)}};var ma=class extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ga=class extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},gM=new Ns,dl=new X,dp=new X,Us=class{constructor(t=new X,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):gM.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;dl.subVectors(t,this.center);let e=dl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(dl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(dl.copy(t.center).add(dp)),this.expandByPoint(dl.copy(t.center).sub(dp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xM=0,Ki=new He,pp=new Ye,Qo=new X,zi=new Ns,pl=new Ns,Rs=new X,wh=new X,Eh=new X,Me=class n extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xM++}),this.uuid=nr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z1(t)?ga:ma)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ki.makeRotationFromQuaternion(t),this.applyMatrix4(Ki),this}rotateX(t){return Ki.makeRotationX(t),this.applyMatrix4(Ki),this}rotateY(t){return Ki.makeRotationY(t),this.applyMatrix4(Ki),this}rotateZ(t){return Ki.makeRotationZ(t),this.applyMatrix4(Ki),this}translate(t,e,i){return Ki.makeTranslation(t,e,i),this.applyMatrix4(Ki),this}scale(t,e,i){return Ki.makeScale(t,e,i),this.applyMatrix4(Ki),this}lookAt(t){return pp.lookAt(t),pp.updateMatrix(),this.applyMatrix4(pp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qo).negate(),this.translate(Qo.x,Qo.y,Qo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ns);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];zi.setFromBufferAttribute(r),this.morphTargetsRelative?(wh.addVectors(this.boundingBox.min,zi.min),Eh.addVectors(this.boundingBox.max,zi.max),this.boundingBox.expandByPoint(wh),this.boundingBox.expandByPoint(Eh)):(this.boundingBox.expandByPoint(zi.min),this.boundingBox.expandByPoint(zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&de('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){de("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(t){let i=this.boundingSphere.center;if(zi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];pl.setFromBufferAttribute(a),this.morphTargetsRelative?(wh.addVectors(zi.min,pl.min),Eh.addVectors(zi.max,pl.max),zi.expandByPoint(wh),zi.expandByPoint(Eh)):(zi.expandByPoint(pl.min),zi.expandByPoint(pl.max))}zi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Rs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Rs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Rs.fromBufferAttribute(a,c),l&&(Qo.fromBufferAttribute(t,c),Rs.add(Qo)),s=Math.max(s,i.distanceToSquared(Rs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&de('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){de("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new tn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let L=0;L<i.count;L++)a[L]=new X,l[L]=new X;let h=new X,f=new X,p=new X,u=new bt,d=new bt,_=new bt,g=new X,x=new X;function y(L,R,D){c[L]=c[R]=c[D]=1,h.fromBufferAttribute(i,L),f.fromBufferAttribute(i,R),p.fromBufferAttribute(i,D),u.fromBufferAttribute(r,L),d.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(h),p.sub(h),d.sub(u),_.sub(u);let z=1/(d.x*_.y-_.x*d.y);isFinite(z)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(p,-d.y).multiplyScalar(z),x.copy(p).multiplyScalar(d.x).addScaledVector(f,-_.x).multiplyScalar(z),a[L].add(g),a[R].add(g),a[D].add(g),l[L].add(x),l[R].add(x),l[D].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,R=S.length;L<R;++L){let D=S[L],z=D.start,k=D.count;for(let V=z,J=Math.min(t.count,z+k);V<J;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let v=new X,E=new X,M=new X,m=new X;function b(L){M.fromBufferAttribute(s,L),m.copy(M);let R=a[L];v.copy(R),v.sub(M.multiplyScalar(M.dot(R))).normalize(),v.lengthSq()===0&&(Math.abs(m.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(m,v).normalize()),E.crossVectors(m,R);let z=E.dot(l[L])<0?-1:1;o.setXYZW(L,v.x,v.y,v.z,z)}for(let L=0,R=i.count;L<R;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new X,r=new X,o=new X,a=new X,l=new X,c=new X,h=new X,f=new X;if(t)for(let p=0,u=t.count;p<u;p+=3){let d=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,d),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(d,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Rs.fromBufferAttribute(t,e),Rs.normalize(),t.setXYZ(e,Rs.x,Rs.y,Rs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,p=new c.constructor(l.length*h),u=0,d=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let x=0;x<h;x++)p[d++]=c[u++]}return new tn(p,h,f)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,p=c.length;f<p;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qp,this.updateRanges=[],this.version=0,this.uuid=nr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Rg(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Rg(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=nr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var yi=new X,xa=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?vf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyMatrix4(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.applyNormalMatrix(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)yi.fromBufferAttribute(this,e),yi.transformDirection(t),this.setXYZ(e,yi.x,yi.y,yi.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Il("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Il("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):im(t,this.data.array)}},mp=new X,_M=new X,yM=new _e,us=class{constructor(t=new X(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=mp.subVectors(i,e).cross(_M.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(mp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||yM.getNormalMatrix(t),s=this.coplanarPoint(mp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},vM=0,Gi=class extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=nr(),this.name="",this.type="Material",this.blending=kr,this.side=Br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=zp,this.blendDst=Hp,this.blendEquation=mo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=ca,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Px,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tu,this.stencilZFail=tu,this.stencilZPass=tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new us().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new bt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bi=class extends Gi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ta,ml=new X,ea=new X,na=new X,ia=new bt,gl=new bt,Gx=new He,Th=new X,xl=new X,Ah=new X,Cg=new bt,gp=new bt,Ig=new bt,Li=class extends Ye{constructor(t=new bi){if(super(),this.isSprite=!0,this.type="Sprite",ta===void 0){ta=new Me;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Dl(e,5);ta.setIndex([0,1,2,0,2,3]),ta.setAttribute("position",new xa(i,3,0,!1)),ta.setAttribute("uv",new xa(i,2,3,!1))}this.geometry=ta,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&de('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ea.setFromMatrixScale(this.matrixWorld),Gx.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),na.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ea.multiplyScalar(-na.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Rh(Th.set(-.5,-.5,0),na,o,ea,s,r),Rh(xl.set(.5,-.5,0),na,o,ea,s,r),Rh(Ah.set(.5,.5,0),na,o,ea,s,r),Cg.set(0,0),gp.set(1,0),Ig.set(1,1);let a=t.ray.intersectTriangle(Th,xl,Ah,!1,ml);if(a===null&&(Rh(xl.set(-.5,.5,0),na,o,ea,s,r),gp.set(0,1),a=t.ray.intersectTriangle(Th,Ah,xl,!1,ml),a===null))return;let l=t.ray.origin.distanceTo(ml);l<t.near||l>t.far||e.push({distance:l,point:ml.clone(),uv:pa.getInterpolation(ml,Th,xl,Ah,Cg,gp,Ig,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Rh(n,t,e,i,s,r){ia.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(gl.x=r*ia.x-s*ia.y,gl.y=s*ia.x+r*ia.y):gl.copy(ia),n.copy(t),n.x+=gl.x,n.y+=gl.y,n.applyMatrix4(Gx)}var Ys=new X,xp=new X,Ch=new X,Ih=new X,_a=class{constructor(t=new X,e=new X(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ys)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ys.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ys.copy(this.origin).addScaledVector(this.direction,e),Ys.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){xp.copy(t).add(e).multiplyScalar(.5),Ch.copy(e).sub(t).normalize(),Ih.copy(this.origin).sub(xp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ch),a=Ih.dot(this.direction),l=-Ih.dot(Ch),c=Ih.lengthSq(),h=Math.abs(1-o*o),f,p,u,d;if(h>0)if(f=o*l-a,p=o*a-l,d=r*h,f>=0)if(p>=-d)if(p<=d){let _=1/h;f*=_,p*=_,u=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p=-r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;else p<=-d?(f=Math.max(0,-(-o*r+a)),p=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c):p<=d?(f=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(f=Math.max(0,-(o*r+a)),p=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+p*(p+2*l)+c);else p=o>0?-r:r,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(xp).addScaledVector(Ch,p),u}intersectSphere(t,e){if(t.radius<0)return null;Ys.subVectors(t.center,this.origin);let i=Ys.dot(this.direction),s=Ys.dot(Ys)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-p.z)*f,l=(t.max.z-p.z)*f):(a=(t.max.z-p.z)*f,l=(t.min.z-p.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ys)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,p=t.y-o.y,u=t.z-o.z,d=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=i.x-o.x,y=i.y-o.y,S=i.z-o.z,v=Math.abs(l),E=Math.abs(c),M=Math.abs(h),m,b,L,R,D,z,k,V,J,nt,A,C;if(v>=E&&v>=M?(L=l,z=f,J=d,C=x,l>=0?(m=c,b=h,R=p,D=u,k=_,V=g,nt=y,A=S):(m=h,b=c,R=u,D=p,k=g,V=_,nt=S,A=y)):E>=M?(L=c,z=p,J=_,C=y,c>=0?(m=h,b=l,R=u,D=f,k=g,V=d,nt=S,A=x):(m=l,b=h,R=f,D=u,k=d,V=g,nt=x,A=S)):(L=h,z=u,J=g,C=S,h>=0?(m=l,b=c,R=f,D=p,k=d,V=_,nt=x,A=y):(m=c,b=l,R=p,D=f,k=_,V=d,nt=y,A=x)),L===0)return null;let B=m/L,H=b/L,U=1/L,Y=R-B*z,Z=D-H*z,q=k-B*J,it=V-H*J,ut=nt-B*C,St=A-H*C,rt=ut*it-St*q,Et=Y*St-Z*ut,Vt=q*Z-it*Y;if(s){if(rt<0||Et<0||Vt<0)return null}else if((rt<0||Et<0||Vt<0)&&(rt>0||Et>0||Vt>0))return null;let zt=rt+Et+Vt;if(zt===0)return null;let Jt=U*(rt*z+Et*J+Vt*C);return(zt>0?Jt<0:Jt>0)?null:this.at(Jt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends Gi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pg=new He,no=new _a,Ph=new Us,Lg=new X,Lh=new X,Dh=new X,Nh=new X,Dg=new X,Ng=new X,Ug=new X,Uh=new bt,Fh=new bt,Oh=new bt,_p=new rn,Bh=new rn,Fg=new X,kh=new X,te=class extends Ye{constructor(t=new Me,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Bh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let f=l[c];f!==0&&(_p.fromBufferAttribute(o[c],e),a?Bh.addScaledVector(_p,f):Bh.addScaledVector(_p.sub(i),f))}i.add(Bh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ph.copy(i.boundingSphere),Ph.applyMatrix4(r),no.copy(t.ray).recast(t.near),!(Ph.containsPoint(no.origin)===!1&&(no.intersectSphere(Ph,Lg)===null||no.origin.distanceToSquared(Lg)>(t.far-t.near)**2))&&(Pg.copy(r).invert(),no.copy(t.ray).applyMatrix4(Pg),!(i.boundingBox!==null&&no.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,no)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,_=p.length;d<_;d++){let g=p[d],x=o[g.materialIndex],y=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,E=S;v<E;v+=3){let M=a.getX(v),m=a.getX(v+1),b=a.getX(v+2);s=zh(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=d,x=_;g<x;g+=3){let y=a.getX(g),S=a.getX(g+1),v=a.getX(g+2);s=zh(this,o,t,i,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,_=p.length;d<_;d++){let g=p[d],x=o[g.materialIndex],y=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let v=y,E=S;v<E;v+=3){let M=v,m=v+1,b=v+2;s=zh(this,x,t,i,c,h,f,M,m,b),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let d=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=d,x=_;g<x;g+=3){let y=g,S=g+1,v=g+2;s=zh(this,o,t,i,c,h,f,y,S,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function MM(n,t,e,i,s,r,o,a){let l;if(t.side===Bn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Br,a),l===null)return null;kh.copy(a),kh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kh);return c<e.near||c>e.far?null:{distance:c,point:kh.clone(),object:n}}function zh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Lh),n.getVertexAttribute("position",l,Dh),n.getVertexAttribute("position",c,Nh);let h=MM(n,t,e,i,Lh,Dh,Nh,Fg);if(h){let f=new X;pa.getBarycoord(Fg,Lh,Dh,Nh,f),s&&(n.getVertexAttribute("uv",a,Uh),n.getVertexAttribute("uv",l,Fh),n.getVertexAttribute("uv",c,Oh),h.uv=new bt().addScaledVector(Uh,f.x).addScaledVector(Fh,f.y).addScaledVector(Oh,f.z)),r&&(n.getVertexAttribute("uv1",a,Uh),n.getVertexAttribute("uv1",l,Fh),n.getVertexAttribute("uv1",c,Oh),h.uv1=new bt().addScaledVector(Uh,f.x).addScaledVector(Fh,f.y).addScaledVector(Oh,f.z)),o&&(n.getVertexAttribute("normal",a,Dg),n.getVertexAttribute("normal",l,Ng),n.getVertexAttribute("normal",c,Ug),h.normal=new X().addScaledVector(Dg,f.x).addScaledVector(Ng,f.y).addScaledVector(Ug,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new X,materialIndex:0};pa.getNormal(Lh,Dh,Nh,p.normal),h.face=p,h.barycoord=f}return h}var Nl=class extends Mi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=_n,h=_n,f,p){super(null,o,a,l,c,h,s,r,f,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cr=class extends tn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},sa=new He,Og=new He,Hh=[],Bg=new Ns,bM=new He,_l=new te,yl=new Us,ui=class extends te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,bM)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),Bg.copy(t.boundingBox).applyMatrix4(sa),this.boundingBox.union(Bg)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Us),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,sa),yl.copy(t.boundingSphere).applyMatrix4(sa),this.boundingSphere.union(yl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(_l.geometry=this.geometry,_l.material=this.material,_l.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yl.copy(this.boundingSphere),yl.applyMatrix4(i),t.ray.intersectsSphere(yl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sa),Og.multiplyMatrices(i,sa),_l.matrixWorld=Og,_l.raycast(t,Hh);for(let o=0,a=Hh.length;o<a;o++){let l=Hh[o];l.instanceId=r,l.object=this,e.push(l)}Hh.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Cr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Nl(new Float32Array(s*this.count),s,this.count,ku,Si));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},io=new Us,SM=new bt(.5,.5),Gh=new X,Ir=class{constructor(t=new us,e=new us,i=new us,s=new us,r=new us,o=new us){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ji,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],p=r[6],u=r[7],d=r[8],_=r[9],g=r[10],x=r[11],y=r[12],S=r[13],v=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-d,E-y).normalize(),s[1].setComponents(c+o,u+h,x+d,E+y).normalize(),s[2].setComponents(c+a,u+f,x+_,E+S).normalize(),s[3].setComponents(c-a,u-f,x-_,E-S).normalize(),i)s[4].setComponents(l,p,g,v).normalize(),s[5].setComponents(c-l,u-p,x-g,E-v).normalize();else if(s[4].setComponents(c-l,u-p,x-g,E-v).normalize(),e===ji)s[5].setComponents(c+l,u+p,x+g,E+v).normalize();else if(e===ha)s[5].setComponents(l,p,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),io.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),io.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(io)}intersectsSprite(t){io.center.set(0,0,0);let e=SM.distanceTo(t.center);return io.radius=.7071067811865476+e,io.applyMatrix4(t.matrixWorld),this.intersectsSphere(io)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Gh.x=s.normal.x>0?t.max.x:t.min.x,Gh.y=s.normal.y>0?t.max.y:t.min.y,Gh.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gh)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kg=new He,du=class n{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];kg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ir),i[s].setFromProjectionMatrix(kg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ir),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Pr=class extends Gi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},pu=new X,mu=new X,zg=new He,vl=new _a,Vh=new Us,yp=new X,Hg=new X,gu=class extends Ye{constructor(t=new Me,e=new Pr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)pu.fromBufferAttribute(e,s-1),mu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=pu.distanceTo(mu);t.setAttribute("lineDistance",new Zt(i,1))}else ue("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vh.copy(i.boundingSphere),Vh.applyMatrix4(s),Vh.radius+=r,t.ray.intersectsSphere(Vh)===!1)return;zg.copy(s).invert(),vl.copy(t.ray).applyMatrix4(zg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=u,g=d-1;_<g;_+=c){let x=h.getX(_),y=h.getX(_+1),S=Wh(this,t,vl,l,x,y,_);S&&e.push(S)}if(this.isLineLoop){let _=h.getX(d-1),g=h.getX(u),x=Wh(this,t,vl,l,_,g,d-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),d=Math.min(p.count,o.start+o.count);for(let _=u,g=d-1;_<g;_+=c){let x=Wh(this,t,vl,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Wh(this,t,vl,l,d-1,u,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wh(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(pu.fromBufferAttribute(a,s),mu.fromBufferAttribute(a,r),e.distanceSqToSegment(pu,mu,yp,Hg)>i)return;yp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(yp);if(!(c<t.near||c>t.far))return{distance:c,point:Hg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Gg=new X,Vg=new X,ao=class extends gu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Gg.fromBufferAttribute(e,s),Vg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Gg.distanceTo(Vg);t.setAttribute("lineDistance",new Zt(i,1))}else ue("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Js=class extends Gi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wg=new He,Rp=new _a,Xh=new Us,$h=new X,Lr=class extends Ye{constructor(t=new Me,e=new Js){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xh.copy(i.boundingSphere),Xh.applyMatrix4(s),Xh.radius+=r,t.ray.intersectsSphere(Xh)===!1)return;Wg.copy(s).invert(),Rp.copy(t.ray).applyMatrix4(Wg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,f=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let d=p,_=u;d<_;d++){let g=c.getX(d);$h.fromBufferAttribute(f,g),Xg($h,g,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let d=p,_=u;d<_;d++)$h.fromBufferAttribute(f,d),Xg($h,d,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xg(n,t,e,i,s,r,o){let a=Rp.distanceSqToPoint(n);if(a<e){let l=new X;Rp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ul=class extends Mi{constructor(t=[],e=tr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fs=class extends Mi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ks=class extends Mi{constructor(t,e,i=ds,s,r,o,a=_n,l=_n,c,h=Ls,f=1){if(h!==Ls&&h!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:f};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Fl=class extends Ks{constructor(t,e=ds,i=tr,s,r,o=_n,a=_n,l,c=Ls){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ol=class extends Mi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},En=class n extends Me{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],p=0,u=0;d("z","y","x",-1,-1,i,e,t,o,r,0),d("z","y","x",1,-1,i,e,-t,o,r,1),d("x","z","y",1,1,t,i,e,s,o,2),d("x","z","y",1,-1,t,i,-e,s,o,3),d("x","y","z",1,-1,t,e,i,s,r,4),d("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2));function d(_,g,x,y,S,v,E,M,m,b,L){let R=v/m,D=E/b,z=v/2,k=E/2,V=M/2,J=m+1,nt=b+1,A=0,C=0,B=new X;for(let H=0;H<nt;H++){let U=H*D-k;for(let Y=0;Y<J;Y++){let Z=Y*R-z;B[_]=Z*y,B[g]=U*S,B[x]=V,c.push(B.x,B.y,B.z),B[_]=0,B[g]=0,B[x]=M>0?1:-1,h.push(B.x,B.y,B.z),f.push(Y/m),f.push(1-H/b),A+=1}}for(let H=0;H<b;H++)for(let U=0;U<m;U++){let Y=p+U+J*H,Z=p+U+J*(H+1),q=p+(U+1)+J*(H+1),it=p+(U+1)+J*H;l.push(Y,Z,it),l.push(Z,q,it),C+=6}a.addGroup(u,C,L),u+=C,p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Dr=class n extends Me{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new X,h=new bt;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,p=3;f<=e;f++,p+=3){let u=i+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ni=class n extends Me{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],p=[],u=[],d=0,_=[],g=i/2,x=0;y(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(u,2));function y(){let v=new X,E=new X,M=0,m=(e-t)/i;for(let b=0;b<=r;b++){let L=[],R=b/r,D=R*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,V=k*l+a,J=Math.sin(V),nt=Math.cos(V);E.x=D*J,E.y=-R*i+g,E.z=D*nt,f.push(E.x,E.y,E.z),v.set(J,m,nt).normalize(),p.push(v.x,v.y,v.z),u.push(k,1-R),L.push(d++)}_.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let R=_[L][b],D=_[L+1][b],z=_[L+1][b+1],k=_[L][b+1];(t>0||L!==0)&&(h.push(R,D,k),M+=3),(e>0||L!==r-1)&&(h.push(D,z,k),M+=3)}c.addGroup(x,M,0),x+=M}function S(v){let E=d,M=new bt,m=new X,b=0,L=v===!0?t:e,R=v===!0?1:-1;for(let z=1;z<=s;z++)f.push(0,g*R,0),p.push(0,R,0),u.push(.5,.5),d++;let D=d;for(let z=0;z<=s;z++){let V=z/s*l+a,J=Math.cos(V),nt=Math.sin(V);m.x=L*nt,m.y=g*R,m.z=L*J,f.push(m.x,m.y,m.z),p.push(0,R,0),M.x=J*.5+.5,M.y=nt*.5*R+.5,u.push(M.x,M.y),d++}for(let z=0;z<s;z++){let k=E+z,V=D+z;v===!0?h.push(V,V+1,k):h.push(V+1,V,k),b+=3}c.addGroup(x,b,v===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Nr=class n extends ni{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bl=class n extends Me{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new X,v=new X,E=new X;for(let M=0;M<e.length;M+=3)u(e[M+0],S),u(e[M+1],v),u(e[M+2],E),l(S,v,E,y)}function l(y,S,v,E){let M=E+1,m=[];for(let b=0;b<=M;b++){m[b]=[];let L=y.clone().lerp(v,b/M),R=S.clone().lerp(v,b/M),D=M-b;for(let z=0;z<=D;z++)z===0&&b===M?m[b][z]=L:m[b][z]=L.clone().lerp(R,z/D)}for(let b=0;b<M;b++)for(let L=0;L<2*(M-b)-1;L++){let R=Math.floor(L/2);L%2===0?(p(m[b][R+1]),p(m[b+1][R]),p(m[b][R])):(p(m[b][R+1]),p(m[b+1][R+1]),p(m[b+1][R]))}}function c(y){let S=new X;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function h(){let y=new X;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=g(y)/2/Math.PI+.5,E=x(y)/Math.PI+.5;o.push(v,1-E)}d(),f()}function f(){for(let y=0;y<o.length;y+=6){let S=o[y+0],v=o[y+2],E=o[y+4],M=Math.max(S,v,E),m=Math.min(S,v,E);M>.9&&m<.1&&(S<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function p(y){r.push(y.x,y.y,y.z)}function u(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function d(){let y=new X,S=new X,v=new X,E=new X,M=new bt,m=new bt,b=new bt;for(let L=0,R=0;L<r.length;L+=9,R+=6){y.set(r[L+0],r[L+1],r[L+2]),S.set(r[L+3],r[L+4],r[L+5]),v.set(r[L+6],r[L+7],r[L+8]),M.set(o[R+0],o[R+1]),m.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),E.copy(y).add(S).add(v).divideScalar(3);let D=g(E);_(M,R+0,y,D),_(m,R+2,S,D),_(b,R+4,v,D)}}function _(y,S,v,E){E<0&&y.x===1&&(o[S]=y.x-1),v.x===0&&v.z===0&&(o[S]=E/2/Math.PI+.5)}function g(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Yn=class n extends Bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Vi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new bt:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new X,s=[],r=[],o=[],a=new X,l=new He;for(let u=0;u<=t;u++){let d=u/t;s[u]=this.getTangentAt(d,new X)}r[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ee(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,d))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ee(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let d=1;d<=t;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],u*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends Vi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new bt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*f+this.aX,c=p*f+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},xu=class extends ya{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function sm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var $g=new X,qg=new X,vp=new sm,Mp=new sm,bp=new sm,va=class extends Vi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new X){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(qg.subVectors(s[0],s[1]).add(s[0]),c=qg);let f=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:($g.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$g),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(h),u);_<1e-4&&(_=1),d<1e-4&&(d=_),g<1e-4&&(g=_),vp.initNonuniformCatmullRom(c.x,f.x,p.x,h.x,d,_,g),Mp.initNonuniformCatmullRom(c.y,f.y,p.y,h.y,d,_,g),bp.initNonuniformCatmullRom(c.z,f.z,p.z,h.z,d,_,g)}else this.curveType==="catmullrom"&&(vp.initCatmullRom(c.x,f.x,p.x,h.x,this.tension),Mp.initCatmullRom(c.y,f.y,p.y,h.y,this.tension),bp.initCatmullRom(c.z,f.z,p.z,h.z,this.tension));return i.set(vp.calc(l),Mp.calc(l),bp.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new X().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function wM(n,t){let e=1-n;return e*e*t}function EM(n,t){return 2*(1-n)*n*t}function TM(n,t){return n*n*t}function wl(n,t,e,i){return wM(n,t)+EM(n,e)+TM(n,i)}function AM(n,t){let e=1-n;return e*e*e*t}function RM(n,t){let e=1-n;return 3*e*e*n*t}function CM(n,t){return 3*(1-n)*n*n*t}function IM(n,t){return n*n*n*t}function El(n,t,e,i,s){return AM(n,t)+RM(n,e)+CM(n,i)+IM(n,s)}var kl=class extends Vi{constructor(t=new bt,e=new bt,i=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(t,s.x,r.x,o.x,a.x),El(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_u=class extends Vi{constructor(t=new X,e=new X,i=new X,s=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(El(t,s.x,r.x,o.x,a.x),El(t,s.y,r.y,o.y,a.y),El(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends Vi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yu=class extends Vi{constructor(t=new X,e=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new X){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new X){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hl=class extends Vi{constructor(t=new bt,e=new bt,i=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new bt){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wl(t,s.x,r.x,o.x),wl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vu=class extends Vi{constructor(t=new X,e=new X,i=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new X){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(wl(t,s.x,r.x,o.x),wl(t,s.y,r.y,o.y),wl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends Vi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Yg(a,l.x,c.x,h.x,f.x),Yg(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Cp=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:va,CubicBezierCurve:kl,CubicBezierCurve3:_u,EllipseCurve:ya,LineCurve:zl,LineCurve3:yu,QuadraticBezierCurve:Hl,QuadraticBezierCurve3:vu,SplineCurve:Gl}),Mu=class extends Vi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cp[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Cp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Vl=class extends Mu{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new zl(this.currentPoint.clone(),new bt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Hl(this.currentPoint.clone(),new bt(t,e),new bt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new kl(this.currentPoint.clone(),new bt(t,e),new bt(i,s),new bt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Gl(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new ya(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Di=class extends Vl{constructor(t){super(t),this.uuid=nr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Vl().fromJSON(s))}return this}};function PM(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Vx(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=FM(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let p=e;p<s;p+=e){let u=n[p],d=n[p+1];u<a&&(a=u),d<l&&(l=d),u>h&&(h=u),d>f&&(f=d)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Wl(r,o,e,a,l,c,0),o}function Vx(n,t,e,i,s){let r;if(s===qM(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Zg(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Zg(o/i|0,n[o],n[o+1],r);return r&&Ma(r,r.next)&&($l(r),r=r.next),r}function lo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ma(e,e.next)||xn(e.prev,e,e.next)===0)){if($l(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Wl(n,t,e,i,s,r,o){if(!n)return;!o&&r&&HM(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?DM(n,i,s,r):LM(n)){t.push(l.i,n.i,c.i),$l(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=NM(lo(n),t),Wl(n,t,e,i,s,r,2)):o===2&&UM(n,t,e,i,s,r):Wl(lo(n),t,e,i,s,r,1);break}}}function LM(n){let t=n.prev,e=n,i=n.next;if(xn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),d=i.next;for(;d!==t;){if(d.x>=h&&d.x<=p&&d.y>=f&&d.y<=u&&Ml(s,a,r,l,o,c,d.x,d.y)&&xn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function DM(n,t,e,i){let s=n.prev,r=n,o=n.next;if(xn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,p=o.y,u=Math.min(a,l,c),d=Math.min(h,f,p),_=Math.max(a,l,c),g=Math.max(h,f,p),x=Ip(u,d,t,e,i),y=Ip(_,g,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=x&&v&&v.z<=y;){if(S.x>=u&&S.x<=_&&S.y>=d&&S.y<=g&&S!==s&&S!==o&&Ml(a,h,l,f,c,p,S.x,S.y)&&xn(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=u&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Ml(a,h,l,f,c,p,v.x,v.y)&&xn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=x;){if(S.x>=u&&S.x<=_&&S.y>=d&&S.y<=g&&S!==s&&S!==o&&Ml(a,h,l,f,c,p,S.x,S.y)&&xn(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=_&&v.y>=d&&v.y<=g&&v!==s&&v!==o&&Ml(a,h,l,f,c,p,v.x,v.y)&&xn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function NM(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ma(i,s)&&Xx(i,e,e.next,s)&&Xl(i,s)&&Xl(s,i)&&(t.push(i.i,e.i,s.i),$l(e),$l(e.next),e=n=s),e=e.next}while(e!==n);return lo(e)}function UM(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&WM(o,a)){let l=$x(o,a);o=lo(o,o.next),l=lo(l,l.next),Wl(o,t,e,i,s,r,0),Wl(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function FM(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Vx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(VM(c))}s.sort(OM);for(let r=0;r<s.length;r++)e=BM(s[r],e);return e}function OM(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function BM(n,t){let e=kM(n,t);if(!e)return t;let i=$x(e,n);return lo(i,i.next),lo(e,e.next)}function kM(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ma(n,e))return e;do{if(Ma(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Wx(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Xl(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&zM(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function zM(n,t){return xn(n.prev,n,t.prev)<0&&xn(t.next,n,n.next)<0}function HM(n,t,e,i){let s=n;do s.z===0&&(s.z=Ip(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,GM(s)}function GM(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Ip(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function VM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Wx(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Ml(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Wx(n,t,e,i,s,r,o,a)}function WM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!XM(n,t)&&(Xl(n,t)&&Xl(t,n)&&$M(n,t)&&(xn(n.prev,n,t.prev)||xn(n,t.prev,t))||Ma(n,t)&&xn(n.prev,n,n.next)>0&&xn(t.prev,t,t.next)>0)}function xn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ma(n,t){return n.x===t.x&&n.y===t.y}function Xx(n,t,e,i){let s=Yh(xn(n,t,e)),r=Yh(xn(n,t,i)),o=Yh(xn(e,i,n)),a=Yh(xn(e,i,t));return!!(s!==r&&o!==a||s===0&&qh(n,e,t)||r===0&&qh(n,i,t)||o===0&&qh(e,n,i)||a===0&&qh(e,t,i))}function qh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Yh(n){return n>0?1:n<0?-1:0}function XM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Xx(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Xl(n,t){return xn(n.prev,n,n.next)<0?xn(n,t,n.next)>=0&&xn(n,n.prev,t)>=0:xn(n,t,n.prev)<0||xn(n,n.next,t)<0}function $M(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function $x(n,t){let e=Pp(n.i,n.x,n.y),i=Pp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Zg(n,t,e,i){let s=Pp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $l(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Pp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Lp=class{static triangulate(t,e,i=2){return PM(t,e,i)}},Ps=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Jg(t),Kg(i,t);let o=t.length;e.forEach(Jg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Kg(i,e[l]);let a=Lp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Jg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Kg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var js=class n extends Me{constructor(t=new Di([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:YM,S,v=!1,E,M,m,b;if(x){S=x.getSpacedPoints(h),v=!0,p=!1;let _t=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,_t),M=new X,m=new X,b=new X}p||(g=0,u=0,d=0,_=0);let L=a.extractPoints(c),R=L.shape,D=L.holes;!Ps.isClockWise(R)&&(R=R.reverse());for(let _t=0,Lt=D.length;_t<Lt;_t++){let Pt=D[_t];Ps.isClockWise(Pt)&&(D[_t]=Pt.reverse())}function k(_t){let Pt=10000000000000001e-36,$t=_t[0];for(let Ot=1;Ot<=_t.length;Ot++){let le=Ot%_t.length,Wt=_t[le],Qt=Wt.x-$t.x,be=Wt.y-$t.y,Se=Qt*Qt+be*be,P=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs($t.x),Math.abs($t.y)),Mt=Pt*P*P;if(Se<=Mt){_t.splice(le,1),Ot--;continue}$t=Wt}}k(R),D.forEach(k);let V=D.length,J=R;for(let _t=0;_t<V;_t++){let Lt=D[_t];R=R.concat(Lt)}function nt(_t,Lt,Pt){return Lt||de("ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(Lt,Pt)}let A=R.length;function C(_t,Lt,Pt){let $t,Ot,le,Wt=_t.x-Lt.x,Qt=_t.y-Lt.y,be=Pt.x-_t.x,Se=Pt.y-_t.y,P=Wt*Wt+Qt*Qt,Mt=Wt*Se-Qt*be;if(Math.abs(Mt)>Number.EPSILON){let at=Math.sqrt(P),At=Math.sqrt(be*be+Se*Se),lt=Lt.x-Qt/at,kt=Lt.y+Wt/at,yt=Pt.x-Se/At,Ft=Pt.y+be/At,F=((yt-lt)*Se-(Ft-kt)*be)/(Wt*Se-Qt*be);$t=lt+Wt*F-_t.x,Ot=kt+Qt*F-_t.y;let T=$t*$t+Ot*Ot;if(T<=2)return new bt($t,Ot);le=Math.sqrt(T/2)}else{let at=!1;Wt>Number.EPSILON?be>Number.EPSILON&&(at=!0):Wt<-Number.EPSILON?be<-Number.EPSILON&&(at=!0):Math.sign(Qt)===Math.sign(Se)&&(at=!0),at?($t=-Qt,Ot=Wt,le=Math.sqrt(P)):($t=Wt,Ot=Qt,le=Math.sqrt(P/2))}return new bt($t/le,Ot/le)}let B=[];for(let _t=0,Lt=J.length,Pt=Lt-1,$t=_t+1;_t<Lt;_t++,Pt++,$t++)Pt===Lt&&(Pt=0),$t===Lt&&($t=0),B[_t]=C(J[_t],J[Pt],J[$t]);let H=[],U,Y=B.concat();for(let _t=0,Lt=V;_t<Lt;_t++){let Pt=D[_t];U=[];for(let $t=0,Ot=Pt.length,le=Ot-1,Wt=$t+1;$t<Ot;$t++,le++,Wt++)le===Ot&&(le=0),Wt===Ot&&(Wt=0),U[$t]=C(Pt[$t],Pt[le],Pt[Wt]);H.push(U),Y=Y.concat(U)}let Z;if(g===0)Z=Ps.triangulateShape(J,D);else{let _t=[],Lt=[];for(let Pt=0;Pt<g;Pt++){let $t=Pt/g,Ot=u*Math.cos($t*Math.PI/2),le=d*Math.sin($t*Math.PI/2)+_;for(let Wt=0,Qt=J.length;Wt<Qt;Wt++){let be=nt(J[Wt],B[Wt],le);Et(be.x,be.y,-Ot),$t===0&&_t.push(be)}for(let Wt=0,Qt=V;Wt<Qt;Wt++){let be=D[Wt];U=H[Wt];let Se=[];for(let P=0,Mt=be.length;P<Mt;P++){let at=nt(be[P],U[P],le);Et(at.x,at.y,-Ot),$t===0&&Se.push(at)}$t===0&&Lt.push(Se)}}Z=Ps.triangulateShape(_t,Lt)}let q=Z.length,it=d+_;for(let _t=0;_t<A;_t++){let Lt=p?nt(R[_t],Y[_t],it):R[_t];v?(m.copy(E.normals[0]).multiplyScalar(Lt.x),M.copy(E.binormals[0]).multiplyScalar(Lt.y),b.copy(S[0]).add(m).add(M),Et(b.x,b.y,b.z)):Et(Lt.x,Lt.y,0)}for(let _t=1;_t<=h;_t++)for(let Lt=0;Lt<A;Lt++){let Pt=p?nt(R[Lt],Y[Lt],it):R[Lt];v?(m.copy(E.normals[_t]).multiplyScalar(Pt.x),M.copy(E.binormals[_t]).multiplyScalar(Pt.y),b.copy(S[_t]).add(m).add(M),Et(b.x,b.y,b.z)):Et(Pt.x,Pt.y,f/h*_t)}for(let _t=g-1;_t>=0;_t--){let Lt=_t/g,Pt=u*Math.cos(Lt*Math.PI/2),$t=d*Math.sin(Lt*Math.PI/2)+_;for(let Ot=0,le=J.length;Ot<le;Ot++){let Wt=nt(J[Ot],B[Ot],$t);Et(Wt.x,Wt.y,f+Pt)}for(let Ot=0,le=D.length;Ot<le;Ot++){let Wt=D[Ot];U=H[Ot];for(let Qt=0,be=Wt.length;Qt<be;Qt++){let Se=nt(Wt[Qt],U[Qt],$t);v?Et(Se.x,Se.y+S[h-1].y,S[h-1].x+Pt):Et(Se.x,Se.y,f+Pt)}}}ut(),St();function ut(){let _t=s.length/3;if(p){let Lt=0,Pt=A*Lt;for(let $t=0;$t<q;$t++){let Ot=Z[$t];Vt(Ot[2]+Pt,Ot[1]+Pt,Ot[0]+Pt)}Lt=h+g*2,Pt=A*Lt;for(let $t=0;$t<q;$t++){let Ot=Z[$t];Vt(Ot[0]+Pt,Ot[1]+Pt,Ot[2]+Pt)}}else{for(let Lt=0;Lt<q;Lt++){let Pt=Z[Lt];Vt(Pt[2],Pt[1],Pt[0])}for(let Lt=0;Lt<q;Lt++){let Pt=Z[Lt];Vt(Pt[0]+A*h,Pt[1]+A*h,Pt[2]+A*h)}}i.addGroup(_t,s.length/3-_t,0)}function St(){let _t=s.length/3,Lt=0;rt(J,Lt),Lt+=J.length;for(let Pt=0,$t=D.length;Pt<$t;Pt++){let Ot=D[Pt];rt(Ot,Lt),Lt+=Ot.length}i.addGroup(_t,s.length/3-_t,1)}function rt(_t,Lt){let Pt=_t.length;for(;--Pt>=0;){let $t=Pt,Ot=Pt-1;Ot<0&&(Ot=_t.length-1);for(let le=0,Wt=h+g*2;le<Wt;le++){let Qt=A*le,be=A*(le+1),Se=Lt+$t+Qt,P=Lt+Ot+Qt,Mt=Lt+Ot+be,at=Lt+$t+be;zt(Se,P,Mt,at)}}}function Et(_t,Lt,Pt){l.push(_t),l.push(Lt),l.push(Pt)}function Vt(_t,Lt,Pt){Jt(_t),Jt(Lt),Jt(Pt);let $t=s.length/3,Ot=y.generateTopUV(i,s,$t-3,$t-2,$t-1);oe(Ot[0]),oe(Ot[1]),oe(Ot[2])}function zt(_t,Lt,Pt,$t){Jt(_t),Jt(Lt),Jt($t),Jt(Lt),Jt(Pt),Jt($t);let Ot=s.length/3,le=y.generateSideWallUV(i,s,Ot-6,Ot-3,Ot-2,Ot-1);oe(le[0]),oe(le[1]),oe(le[3]),oe(le[1]),oe(le[2]),oe(le[3])}function Jt(_t){s.push(l[_t*3+0]),s.push(l[_t*3+1]),s.push(l[_t*3+2])}function oe(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return ZM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cp[s.type]().fromJSON(s)),new n(i,t.options)}},YM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new bt(r,o),new bt(a,l),new bt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],p=t[s*3],u=t[s*3+1],d=t[s*3+2],_=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new bt(o,1-l),new bt(c,1-f),new bt(p,1-d),new bt(_,1-x)]:[new bt(a,1-l),new bt(h,1-f),new bt(u,1-d),new bt(g,1-x)]}};function ZM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ts=class n extends Bl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ql=class n extends Me{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ee(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new X,p=new bt,u=new X,d=new X,_=new X,g=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:g=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,u.x=x*1,u.y=-g,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,u.x=x*1,u.y=-g,u.z=x*0,d.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(d)}for(let y=0;y<=e;y++){let S=i+y*h*s,v=Math.sin(S),E=Math.cos(S);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*v,f.y=t[M].y,f.z=t[M].x*E,o.push(f.x,f.y,f.z),p.x=y/e,p.y=M/(t.length-1),a.push(p.x,p.y);let m=l[3*M+0]*v,b=l[3*M+1],L=l[3*M+0]*E;c.push(m,b,L)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){let v=S+y*t.length,E=v,M=v+t.length,m=v+t.length+1,b=v+1;r.push(E,M,b),r.push(m,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Un=class n extends Me{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,p=e/l,u=[],d=[],_=[],g=[];for(let x=0;x<h;x++){let y=x*p-o;for(let S=0;S<c;S++){let v=S*f-r;d.push(v,-y,0),_.push(0,0,1),g.push(S/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let y=0;y<a;y++){let S=y+c*x,v=y+c*(x+1),E=y+1+c*(x+1),M=y+1+c*x;u.push(S,v,M),u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Yl=class n extends Me{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,p=(e-t)/s,u=new X,d=new bt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=f*Math.cos(x),u.y=f*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),d.x=(u.x/e+1)/2,d.y=(u.y/e+1)/2,h.push(d.x,d.y)}f+=p}for(let _=0;_<s;_++){let g=_*(i+1);for(let x=0;x<i;x++){let y=x+g,S=y,v=y+i+1,E=y+i+2,M=y+1;a.push(S,v,M),a.push(v,E,M)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},co=class n extends Me{constructor(t=new Di([new bt(0,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let f=s.length/3,p=h.extractPoints(e),u=p.shape,d=p.holes;Ps.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=d.length;g<x;g++){let y=d[g];Ps.isClockWise(y)===!0&&(d[g]=y.reverse())}let _=Ps.triangulateShape(u,d);for(let g=0,x=d.length;g<x;g++){let y=d[g];u=u.concat(y)}for(let g=0,x=u.length;g<x;g++){let y=u[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,x=_.length;g<x;g++){let y=_[g],S=y[0]+f,v=y[1]+f,E=y[2]+f;i.push(S,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return JM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function JM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Fn=class n extends Me{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new X,p=new X,u=[],d=[],_=[],g=[];for(let x=0;x<=i;x++){let y=[],S=x/i,v=o+S*a,E=t*Math.cos(v),M=Math.sqrt(t*t-E*E),m=0;x===0&&o===0?m=.5/e:x===i&&l===Math.PI&&(m=-.5/e);for(let b=0;b<=e;b++){let L=b/e,R=s+L*r;f.x=-M*Math.cos(R),f.y=E,f.z=M*Math.sin(R),d.push(f.x,f.y,f.z),p.copy(f).normalize(),_.push(p.x,p.y,p.z),g.push(L+m,1-S),y.push(c++)}h.push(y)}for(let x=0;x<i;x++)for(let y=0;y<e;y++){let S=h[x][y+1],v=h[x][y],E=h[x+1][y],M=h[x+1][y+1];(x!==0||o>0)&&u.push(S,v,M),(x!==i-1||l<Math.PI)&&u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var On=class n extends Me{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],p=new X,u=new X,d=new X;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=s;x++){let y=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(y),u.y=(t+e*Math.cos(g))*Math.sin(y),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),p.x=t*Math.cos(y),p.y=t*Math.sin(y),d.subVectors(u,p).normalize(),h.push(d.x,d.y,d.z),f.push(x/s),f.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,y=(s+1)*(_-1)+g-1,S=(s+1)*(_-1)+g,v=(s+1)*_+g;l.push(x,y,v),l.push(y,S,v)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function yo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(jg(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(jg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function di(n){let t={};for(let e=0;e<n.length;e++){let i=yo(n[e]);for(let s in i)t[s]=i[s]}return t}function jg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function KM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function rm(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var ir={clone:yo,merge:di},jM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,QM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Zn=class extends Gi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jM,this.fragmentShader=QM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yo(t.uniforms),this.uniformsGroups=KM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new wt().setHex(s.value);break;case"v2":this.uniforms[i].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new X().fromArray(s.value);break;case"v4":this.uniforms[i].value=new rn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new He().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ba=class extends Zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ni=class extends Gi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Zl=class extends Ni{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},ho=class extends Gi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new wt(16777215),this.specular=new wt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var fi=class extends Gi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ta,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hi,this.combine=sc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bu=class extends Gi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Su=class extends Gi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ra(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Zh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},wu=class extends Ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ep,endingEnd:Ep}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Tp:r=t,a=2*e-i;break;case Ap:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Tp:o=t,l=2*i-e;break;case Ap:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,d=(i-e)/(s-e),_=d*d,g=_*d,x=-p*g+2*p*_-p*d,y=(1+p)*g+(-1.5-2*p)*_+(-.5+p)*d+1,S=(-1-u)*g+(1.5+u)*_+.5*d,v=u*g-u*_;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+y*o[c+E]+S*o[l+E]+v*o[f+E];return r}},Eu=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*f+o[l+p]*h;return r}},Tu=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Au=class extends Ur{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let d=(i-e)/(s-e),_=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*d;return r}let p=a*2,u=t-1;for(let d=0;d!==a;++d){let _=o[c+d],g=o[l+d],x=u*p+d*2,y=f[x],S=f[x+1],v=t*p+d*2,E=h[v],M=h[v+1],m=eb(i,e,y,E,s);r[d]=qx(m,_,S,M,g)}return r}};function qx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function tb(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function eb(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=qx(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=tb(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Wi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ra(e,this.TimeBufferType),this.values=ra(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:ra(t.times,Array),values:ra(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Zh(t.settings)&&(i.settings={inTangents:ra(t.settings.inTangents,Array),outTangents:ra(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Au(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Tl:e=this.InterpolantFactoryMethodDiscrete;break;case cu:e=this.InterpolantFactoryMethodLinear;break;case Qh:e=this.InterpolantFactoryMethodSmooth;break;case wp:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ue("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tl;case this.InterpolantFactoryMethodLinear:return cu;case this.InterpolantFactoryMethodSmooth:return Qh;case this.InterpolantFactoryMethodBezier:return wp}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Zh(this.settings)&&(Qg(this.settings.inTangents,t),Qg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Zh(this.settings)&&(tx(this.settings.inTangents,t),tx(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(de("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(de("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){de("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){de("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&G1(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){de("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Qh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,p=f-i,u=f+i;for(let d=0;d!==i;++d){let _=e[f+d];if(_!==e[p+d]||_!==e[u+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function tx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Wi.prototype.ValueTypeName="";Wi.prototype.TimeBufferType=Float32Array;Wi.prototype.ValueBufferType=Float32Array;Wi.prototype.DefaultInterpolation=cu;var Fr=class extends Wi{constructor(t,e,i){super(t,e,i)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Tl;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ru=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}};Ru.prototype.ValueTypeName="color";var Cu=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}};Cu.prototype.ValueTypeName="number";var Iu=class extends Ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Pi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Jl=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Iu(this.times,this.values,this.getValueSize(),t)}};Jl.prototype.ValueTypeName="quaternion";Jl.prototype.InterpolantFactoryMethodSmooth=void 0;var Or=class extends Wi{constructor(t,e,i){super(t,e,i)}};Or.prototype.ValueTypeName="string";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=Tl;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Pu=class extends Wi{constructor(t,e,i,s){super(t,e,i,s)}};Pu.prototype.ValueTypeName="vector";var Lu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=c.length;f<p;f+=2){let u=c[f],d=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yx=new Lu,Du=class{constructor(t){this.manager=t!==void 0?t:Yx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Du.DEFAULT_MATERIAL_NAME="__DEFAULT";var uo=class extends Ye{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Kl=class extends uo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sp=new He,ex=new X,nx=new X,jl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=Ui,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new rn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ex.setFromMatrixPosition(t.matrixWorld),e.position.copy(ex),nx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nx),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Sp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ha||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Sp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jh=new X,Kh=new Pi,Cs=new X,Ql=class extends Ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jh,Kh,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jh,Kh,Cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Jh,Kh,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jh,Kh,Cs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ar=new X,ix=new bt,sx=new bt,hi=class extends Ql{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=so*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(bl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return so*2*Math.atan(Math.tan(bl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-t/Ar.z)}getViewSize(t,e){return this.getViewBounds(t,ix,sx),e.subVectors(sx,ix)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(bl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Dp=class extends jl{constructor(){super(new hi(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=so*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},tc=class extends uo{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var fo=class extends Ql{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Np=class extends jl{constructor(){super(new fo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ec=class extends uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ye.DEFAULT_UP),this.updateMatrix(),this.target=new Ye,this.shadow=new Np}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},nc=class extends uo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var oa=-90,aa=1,Sa=class extends Ye{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new hi(oa,aa,t,e);s.layers=this.layers,this.add(s);let r=new hi(oa,aa,t,e);r.layers=this.layers,this.add(r);let o=new hi(oa,aa,t,e);o.layers=this.layers,this.add(o);let a=new hi(oa,aa,t,e);a.layers=this.layers,this.add(a);let l=new hi(oa,aa,t,e);l.layers=this.layers,this.add(l);let c=new hi(oa,aa,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ji)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ha)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,p,u),t.xr.enabled=d,i.texture.needsPMREMUpdate=!0}},Nu=class extends hi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ic=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=nb.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function nb(){this._document.hidden===!1&&this.reset()}var om="\\[\\]\\.:\\/",ib=new RegExp("["+om+"]","g"),am="[^"+om+"]",sb="[^"+om.replace("\\.","")+"]",rb=/((?:WC+[\/:])*)/.source.replace("WC",am),ob=/(WCOD+)?/.source.replace("WCOD",sb),ab=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",am),lb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",am),cb=new RegExp("^"+rb+ob+ab+lb+"$"),hb=["material","materials","bones","map"],jh=["__proto__","constructor","prototype"],Up=class{constructor(t,e,i){let s=i||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},fn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ib,"")}static parseTrackName(t){let e=cb.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);hb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(jh.includes(i)||jh.includes(e.objectIndex)||jh.includes(s)||jh.includes(r)){de("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){de("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){de("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){de("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){de("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){de("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){de("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;de("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){de("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){de("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Up;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var mR=new Float32Array(1);var Fp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function lm(n,t,e,i){let s=ub(i);switch(e){case Yp:return n*t;case ku:return n*t/s.components*s.byteLength;case zu:return n*t/s.components*s.byteLength;case Hr:return n*t*2/s.components*s.byteLength;case Hu:return n*t*2/s.components*s.byteLength;case Zp:return n*t*3/s.components*s.byteLength;case ps:return n*t*4/s.components*s.byteLength;case Gu:return n*t*4/s.components*s.byteLength;case dc:case pc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mc:case gc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wu:case $u:return Math.max(n,16)*Math.max(t,8)/4;case Vu:case Xu:return Math.max(n,8)*Math.max(t,8)/2;case qu:case Yu:case Ju:case Ku:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Zu:case xc:case ju:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case tf:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ef:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case nf:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case sf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case rf:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case of:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case af:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case cf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case hf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case ff:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case df:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case pf:case mf:case gf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case xf:case _f:return Math.ceil(n/4)*Math.ceil(t/4)*8;case _c:case yf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ub(n){switch(n){case Ui:case Wp:return{byteLength:1,components:1};case Ea:case Xp:case zn:return{byteLength:2,components:1};case Ou:case Bu:return{byteLength:2,components:4};case ds:case Fu:case Si:return{byteLength:4,components:1};case $p:case qp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function g_(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function gb(n){let t=new WeakMap;function e(l,c){let h=l.array,f=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,f),l.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let f=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,f);else{p.sort(s);let u=0;for(let d=1;d<p.length;d++){let _=p[u],g=p[d];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,p[u]=g)}p.length=u+1;for(let d=0,_=p.length;d<_;d++){let g=p[d];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=t.get(l);(!f||f.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_b=`#ifdef USE_ALPHAHASH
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
#endif`,yb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sb=`#ifdef USE_AOMAP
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
#endif`,wb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Eb=`#ifdef USE_BATCHING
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
#endif`,Tb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ab=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ib=`#ifdef USE_IRIDESCENCE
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
#endif`,Pb=`#ifdef USE_BUMPMAP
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
#endif`,Lb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Db=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Nb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ob=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,zb=`#define PI 3.141592653589793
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
} // validated`,Hb=`vec3 transformedNormal = objectNormal;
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
#endif`,Gb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$b="gl_FragColor = linearToOutputTexel( gl_FragColor );",qb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yb=`#ifdef USE_ENVMAP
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
#endif`,Zb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Jb=`#ifdef USE_ENVMAP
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
#endif`,Kb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jb=`#ifdef USE_ENVMAP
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
#endif`,Qb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,iS=`#ifdef USE_GRADIENTMAP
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
}`,sS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,oS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lS=`#ifdef USE_ANISOTROPY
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
#endif`,cS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dS=`PhysicalMaterial material;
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
#endif`,pS=`uniform sampler2D dfgLUT;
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
}`,mS=`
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
#endif`,gS=`#if defined( RE_IndirectDiffuse )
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
#endif`,xS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_S=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,MS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,SS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ES=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TS=`#if defined( USE_POINTS_UV )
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
#endif`,AS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,IS=`#if defined( USE_MORPHCOLORS )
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
#endif`,PS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LS=`#ifdef USE_MORPHTARGETS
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
#endif`,DS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,US=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,FS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,BS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kS=`#ifdef USE_NORMALMAP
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
#endif`,zS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,WS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,XS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$S=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,JS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ew=`float getShadowMask() {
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
}`,nw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iw=`#ifdef USE_SKINNING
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
#endif`,sw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rw=`#ifdef USE_SKINNING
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
#endif`,ow=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hw=`#ifdef USE_TRANSMISSION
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
#endif`,uw=`#ifdef USE_TRANSMISSION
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xw=`uniform sampler2D t2D;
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
}`,_w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yw=`uniform float backgroundBlurriness;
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bw=`#include <common>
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
}`,Sw=`#if DEPTH_PACKING == 3200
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
}`,ww=`#define DISTANCE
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
}`,Ew=`#define DISTANCE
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
}`,Tw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Aw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rw=`uniform float scale;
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
}`,Cw=`uniform vec3 diffuse;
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
}`,Iw=`#include <common>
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
}`,Pw=`uniform vec3 diffuse;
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
}`,Lw=`#define LAMBERT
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
}`,Dw=`#define LAMBERT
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
}`,Nw=`#define MATCAP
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
}`,Uw=`#define MATCAP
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
}`,Fw=`#define NORMAL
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
}`,Ow=`#define NORMAL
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
}`,Bw=`#define PHONG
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
}`,kw=`#define PHONG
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
}`,zw=`#define STANDARD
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
}`,Hw=`#define STANDARD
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
}`,Gw=`#define TOON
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
}`,Vw=`#define TOON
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
}`,Ww=`uniform float size;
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
}`,Xw=`uniform vec3 diffuse;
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
}`,$w=`#include <common>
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
}`,qw=`uniform vec3 color;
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
}`,Yw=`uniform float rotation;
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
}`,Zw=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:xb,alphahash_pars_fragment:_b,alphamap_fragment:yb,alphamap_pars_fragment:vb,alphatest_fragment:Mb,alphatest_pars_fragment:bb,aomap_fragment:Sb,aomap_pars_fragment:wb,batching_pars_vertex:Eb,batching_vertex:Tb,begin_vertex:Ab,beginnormal_vertex:Rb,bsdfs:Cb,iridescence_fragment:Ib,bumpmap_pars_fragment:Pb,clipping_planes_fragment:Lb,clipping_planes_pars_fragment:Db,clipping_planes_pars_vertex:Nb,clipping_planes_vertex:Ub,color_fragment:Fb,color_pars_fragment:Ob,color_pars_vertex:Bb,color_vertex:kb,common:zb,defaultnormal_vertex:Hb,displacementmap_pars_vertex:Gb,displacementmap_vertex:Vb,emissivemap_fragment:Wb,emissivemap_pars_fragment:Xb,colorspace_fragment:$b,colorspace_pars_fragment:qb,envmap_fragment:Yb,envmap_common_pars_fragment:Zb,envmap_pars_fragment:Jb,envmap_pars_vertex:Kb,envmap_physical_pars_fragment:lS,envmap_vertex:jb,fog_vertex:Qb,fog_pars_vertex:tS,fog_fragment:eS,fog_pars_fragment:nS,gradientmap_pars_fragment:iS,lightmap_pars_fragment:sS,lights_lambert_fragment:rS,lights_lambert_pars_fragment:oS,lights_pars_begin:aS,lights_toon_fragment:cS,lights_toon_pars_fragment:hS,lights_phong_fragment:uS,lights_phong_pars_fragment:fS,lights_physical_fragment:dS,lights_physical_pars_fragment:pS,lights_fragment_begin:mS,lights_fragment_maps:gS,lights_fragment_end:xS,lightprobes_pars_fragment:_S,logdepthbuf_fragment:yS,logdepthbuf_pars_fragment:vS,logdepthbuf_pars_vertex:MS,logdepthbuf_vertex:bS,map_fragment:SS,map_pars_fragment:wS,map_particle_fragment:ES,map_particle_pars_fragment:TS,metalnessmap_fragment:AS,metalnessmap_pars_fragment:RS,morphinstance_vertex:CS,morphcolor_vertex:IS,morphnormal_vertex:PS,morphtarget_pars_vertex:LS,morphtarget_vertex:DS,normal_fragment_begin:NS,normal_fragment_maps:US,normal_pars_fragment:FS,normal_pars_vertex:OS,normal_vertex:BS,normalmap_pars_fragment:kS,clearcoat_normal_fragment_begin:zS,clearcoat_normal_fragment_maps:HS,clearcoat_pars_fragment:GS,iridescence_pars_fragment:VS,opaque_fragment:WS,packing:XS,premultiplied_alpha_fragment:$S,project_vertex:qS,dithering_fragment:YS,dithering_pars_fragment:ZS,roughnessmap_fragment:JS,roughnessmap_pars_fragment:KS,shadowmap_pars_fragment:jS,shadowmap_pars_vertex:QS,shadowmap_vertex:tw,shadowmask_pars_fragment:ew,skinbase_vertex:nw,skinning_pars_vertex:iw,skinning_vertex:sw,skinnormal_vertex:rw,specularmap_fragment:ow,specularmap_pars_fragment:aw,tonemapping_fragment:lw,tonemapping_pars_fragment:cw,transmission_fragment:hw,transmission_pars_fragment:uw,uv_pars_fragment:fw,uv_pars_vertex:dw,uv_vertex:pw,worldpos_vertex:mw,background_vert:gw,background_frag:xw,backgroundCube_vert:_w,backgroundCube_frag:yw,cube_vert:vw,cube_frag:Mw,depth_vert:bw,depth_frag:Sw,distance_vert:ww,distance_frag:Ew,equirect_vert:Tw,equirect_frag:Aw,linedashed_vert:Rw,linedashed_frag:Cw,meshbasic_vert:Iw,meshbasic_frag:Pw,meshlambert_vert:Lw,meshlambert_frag:Dw,meshmatcap_vert:Nw,meshmatcap_frag:Uw,meshnormal_vert:Fw,meshnormal_frag:Ow,meshphong_vert:Bw,meshphong_frag:kw,meshphysical_vert:zw,meshphysical_frag:Hw,meshtoon_vert:Gw,meshtoon_frag:Vw,points_vert:Ww,points_frag:Xw,shadow_vert:$w,shadow_frag:qw,sprite_vert:Yw,sprite_frag:Zw},bc=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Ul(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Zn({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Bn,blending:Qs});r.uniforms.tEquirect.value=e;let o=new te(s,r),a=e.minFilter;return e.minFilter===xo&&(e.minFilter=vi),new Sa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Sf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sa(1,10,null),this._boxMesh=new te(new En(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===tr||t.mapping===zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zx(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zx(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wf(n,t,e){return new bc(n,{minFilter:xo,generateMipmaps:t,type:zn,colorSpace:Al,depthBuffer:e})}function Ia(n,t,e){return new Zn({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:Bn,blending:Qs,depthTest:!1,depthWrite:!1})}function Zx(n){return Ia(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jx(n){return Ia(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Jw=256,Kx=256,Kw=512,um=class{constructor(t){this._cubeMapGenerator=new Sf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(yc(6/r),16),Jw),a=Math.min(2*o,Kx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=wf(o,!1,!1),i.texture.minFilter=vi);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=jw());let p=this._blurMaterial.uniforms;return p.envMap.value=f.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(f.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===tr||t.mapping===zr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(yc(s),Kx),Kw);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function jw(){return Ia("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},ks={basic:{uniforms:di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:di([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:di([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:di([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new wt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:di([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:di([qt.points,qt.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:di([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:di([qt.common,qt.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:di([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:di([qt.sprite,qt.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:di([qt.common,qt.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:di([qt.lights,qt.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};ks.physical={uniforms:di([ks.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Mf={r:0,b:0,g:0},Qw=new He,x_=new _e;x_.set(-1,0,0,0,1,0,0,0,1);function tE(n,t,e,i,s,r){let o=new wt(0),a=s===!0?0:1,l,c,h=null,f=0,p=null,u=new WeakMap,d=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let m=M.mapping;(m===tr||m===zr||m===uc||m===fc)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,m=u.get(E);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},u.set(E,m));let b=E.backgroundBlurriness;if(m.texture!==M||m.version!==M.pmremVersion||m.blurriness!==b){let L=M.image;if(!(L&&(M.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;d===null&&(d=new um(n)),m.renderTarget=d.fromTexture(M,b,m.renderTarget),m.texture!==M&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),M.addEventListener("dispose",m.onTextureDispose),m.texture=M),m.version=M.pmremVersion,m.blurriness=b}return m.renderTarget.texture}function x(E){let M=!1,m=_(E);m===null?S(o,a):m&&m.isColor&&(S(m,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(E,M){let m=_(M);m&&m.isCubeTexture?(c===void 0&&(c=new te(new En(1,1,1),new Zn({name:"BackgroundCubeMaterial",uniforms:yo(ks.backgroundCube.uniforms),vertexShader:ks.backgroundCube.vertexShader,fragmentShader:ks.backgroundCube.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,L,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Qw.makeRotationFromEuler(M.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(x_),c.material.toneMapped=Le.getTransfer(m.colorSpace)!==Xe,(h!==m||f!==m.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new te(new Un(2,2),new Zn({name:"BackgroundMaterial",uniforms:yo(ks.background.uniforms),vertexShader:ks.background.vertexShader,fragmentShader:ks.background.fragmentShader,side:Br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Le.getTransfer(m.colorSpace)!==Xe,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function S(E,M){E.getRGB(Mf,rm(n)),e.buffers.color.setClear(Mf.r,Mf.g,Mf.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,S(o,a)},render:x,addToRenderList:y,dispose:v}}function eE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(D,z,k,V,J){let nt=!1,A=f(D,V,k,z);r!==A&&(r=A,c(r.object)),nt=u(D,V,k,J),nt&&d(D,V,k,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(nt||o)&&(o=!1,v(D,z,k,V),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function f(D,z,k,V){let J=V.wireframe===!0,nt=i[z.id];nt===void 0&&(nt={},i[z.id]=nt);let A=D.isInstancedMesh===!0?D.id:0,C=nt[A];C===void 0&&(C={},nt[A]=C);let B=C[k.id];B===void 0&&(B={},C[k.id]=B);let H=B[J];return H===void 0&&(H=p(l()),B[J]=H),H}function p(D){let z=[],k=[],V=[];for(let J=0;J<e;J++)z[J]=0,k[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:V,object:D,attributes:{},index:null}}function u(D,z,k,V){let J=r.attributes,nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let U=J[B],Y=nt[B];if(Y===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(Y=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(Y=D.instanceColor)),U===void 0||U.attribute!==Y||Y&&U.data!==Y.data)return!0;A++}return r.attributesNum!==A||r.index!==V}function d(D,z,k,V){let J={},nt=z.attributes,A=0,C=k.getAttributes();for(let B in C)if(C[B].location>=0){let U=nt[B];U===void 0&&(B==="instanceMatrix"&&D.instanceMatrix&&(U=D.instanceMatrix),B==="instanceColor"&&D.instanceColor&&(U=D.instanceColor));let Y={};Y.attribute=U,U&&U.data&&(Y.data=U.data),J[B]=Y,A++}r.attributes=J,r.attributesNum=A,r.index=V}function _(){let D=r.newAttributes;for(let z=0,k=D.length;z<k;z++)D[z]=0}function g(D){x(D,0)}function x(D,z){let k=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;k[D]=1,V[D]===0&&(n.enableVertexAttribArray(D),V[D]=1),J[D]!==z&&(n.vertexAttribDivisor(D,z),J[D]=z)}function y(){let D=r.newAttributes,z=r.enabledAttributes;for(let k=0,V=z.length;k<V;k++)z[k]!==D[k]&&(n.disableVertexAttribArray(k),z[k]=0)}function S(D,z,k,V,J,nt,A){A===!0?n.vertexAttribIPointer(D,z,k,J,nt):n.vertexAttribPointer(D,z,k,V,J,nt)}function v(D,z,k,V){_();let J=V.attributes,nt=k.getAttributes(),A=z.defaultAttributeValues;for(let C in nt){let B=nt[C];if(B.location>=0){let H=J[C];if(H===void 0&&(C==="instanceMatrix"&&D.instanceMatrix&&(H=D.instanceMatrix),C==="instanceColor"&&D.instanceColor&&(H=D.instanceColor)),H!==void 0){let U=H.normalized,Y=H.itemSize,Z=t.get(H);if(Z===void 0)continue;let q=Z.buffer,it=Z.type,ut=Z.bytesPerElement,St=it===n.INT||it===n.UNSIGNED_INT||H.gpuType===Fu;if(H.isInterleavedBufferAttribute){let rt=H.data,Et=rt.isInterleavedBuffer===!0?rt.stride:rt.itemSize,Vt=H.offset;if(rt.isInstancedInterleavedBuffer||rt.isInstancedBufferAttribute){for(let zt=0;zt<B.locationSize;zt++)x(B.location+zt,rt.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let zt=0;zt<B.locationSize;zt++)g(B.location+zt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let zt=0;zt<B.locationSize;zt++)S(B.location+zt,Y/B.locationSize,it,U,Et*ut,(Vt+Y/B.locationSize*zt)*ut,St)}else{if(H.isInstancedBufferAttribute){for(let rt=0;rt<B.locationSize;rt++)x(B.location+rt,H.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let rt=0;rt<B.locationSize;rt++)g(B.location+rt);n.bindBuffer(n.ARRAY_BUFFER,q);for(let rt=0;rt<B.locationSize;rt++)S(B.location+rt,Y/B.locationSize,it,U,Y*ut,Y/B.locationSize*rt*ut,St)}}else if(A!==void 0){let U=A[C];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(B.location,U);break;case 3:n.vertexAttrib3fv(B.location,U);break;case 4:n.vertexAttrib4fv(B.location,U);break;default:n.vertexAttrib1fv(B.location,U)}}}}y()}function E(){L();for(let D in i){let z=i[D];for(let k in z){let V=z[k];for(let J in V){let nt=V[J];for(let A in nt)h(nt[A].object),delete nt[A];delete V[J]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let z=i[D.id];for(let k in z){let V=z[k];for(let J in V){let nt=V[J];for(let A in nt)h(nt[A].object),delete nt[A];delete V[J]}}delete i[D.id]}function m(D){for(let z in i){let k=i[z];for(let V in k){let J=k[V];if(J[D.id]===void 0)continue;let nt=J[D.id];for(let A in nt)h(nt[A].object),delete nt[A];delete J[D.id]}}}function b(D){for(let z in i){let k=i[z],V=D.isInstancedMesh===!0?D.id:0,J=k[V];if(J!==void 0){for(let nt in J){let A=J[nt];for(let C in A)h(A[C].object),delete A[C];delete J[nt]}delete k[V],Object.keys(k).length===0&&delete i[z]}}}function L(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function nE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function iE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==ps&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let b=m===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Ui&&m!==Si&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,maxSamples:E,samples:M}}function sE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new us,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||s;return s=p,i=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){e=h(f,p,0)},this.setState=function(f,p,u){let d=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,x=n.get(f);if(!s||d===null||d.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,S=y*4,v=x.clippingState||null;l.value=v,v=h(d,p,S,u);for(let E=0;E!==S;++E)v[E]=e[E];x.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,p,u,d){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,d!==!0||g===null){let x=u+_*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(g===null||g.length<x)&&(g=new Float32Array(x));for(let S=0,v=u;S!==_;++S,v+=4)o.copy(f[S]).applyMatrix4(y,a),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var jx=256,rE=3,oE=20,__=256,y_=16,aE=3,lE=new X,cE=new wt,Ca=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Sf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=lE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,d=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(cE));let g=new Sa(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=f,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(jx,yc(t))}_fromTexture(t,e){t.mapping===tr||t.mapping===zr?this._setSize(t.image.length===0?jx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wf(t,!1,!1),i=Math.log2(t)-rE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hE(),this._integrationMaterial=uE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/y_);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-aE)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(__*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=fE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function hE(){return Ia("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${__}u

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
	`)}function uE(){return Ia("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y_}},`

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
	`)}function fE(){return Ia("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${oE}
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
	`)}function dE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===uc||u===fc)if(t.has(p)){let d=t.get(p).texture;return a(d,p.mapping)}else{let d=p.image;if(d&&d.height>0){let _=new bc(d.height);return _.fromEquirectangularTexture(n,p),t.set(p,_),p.addEventListener("dispose",c),a(_.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,d=u===uc||u===fc,_=u===tr||u===zr;if(d||_){let g=e.get(p),x=g!==void 0?g.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Ca(n)),g=d?i.fromEquirectangular(p,g):i.fromCubemap(p,g),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),g.texture;if(g!==void 0)return g.texture;{let y=p.image;return d&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new Ca(n)),g=d?i.fromEquirectangular(p):i.fromCubemap(p),g.texture.pmremVersion=p.pmremVersion,e.set(p,g),p.addEventListener("dispose",h),g.texture):null}}}return p}function a(p,u){return u===uc?p.mapping=tr:u===fc&&(p.mapping=zr),p}function l(p){let u=0,d=6;for(let _=0;_<d;_++)p[_]!==void 0&&u++;return u===d}function c(p){let u=p.target;u.removeEventListener("dispose",c);let d=t.get(u);d!==void 0&&(t.delete(u),d.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let d=e.get(u);d!==void 0&&(e.delete(u),d.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function pE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Qi("WebGLRenderer: "+i+" extension not supported."),s}}}function mE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function a(d){l(d.target)}function l(d){d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function f(d){let _=d.index,g=d.attributes.position,x=0;if(g===void 0)return;let y=_!==null?_.count:g.count-1,S=g.count>=65535?ga:ma,v=new S(Math.ceil(y/3)*6,1),E=v.array;if(_!==null){let m=_.array;x=_.version;for(let b=0,L=0;b<y;b+=3){let R=m[b+0],D=m[b+1],z=m[b+2];E[L++]=R,E[L++]=D,E[L++]=D,E[L++]=z,E[L++]=z,E[L++]=R}}else{x=g.version;for(let m=0,b=0;m<y;m+=3){let L=m+0,R=m+1,D=m+2;E[b++]=L,E[b++]=R,E[b++]=R,E[b++]=D,E[b++]=D,E[b++]=L}}v.version=x;let M=r.get(d);M&&t.remove(M),r.set(d,v)}function p(d){let _=r.get(d);if(_){let g=d.index;g!==null&&_.version<g.version&&f(d)}else f(d);return r.get(d)}function u(){for(let d in s){let _=s[d].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function gE(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,r,f*o),e.update(p,i,1)}function c(f,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,f*o,u),e.update(p,i,u))}function h(f,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,f,0,u);let _=0;for(let g=0;g<u;g++)_+=p[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function xE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:de("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _E(n,t,e){let i=new WeakMap,s=new rn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let L=function(){m.dispose(),i.delete(a),a.removeEventListener("dispose",L)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;u===!0&&(S=1),d===!0&&(S=2),_===!0&&(S=3);let v=a.attributes.position.count*S,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*f),m=new Pl(M,v,E,f);m.type=Si,m.needsUpdate=!0;let b=S*4;for(let R=0;R<f;R++){let D=g[R],z=x[R],k=y[R],V=v*E*4*R;for(let J=0;J<D.count;J++){let nt=J*b;u===!0&&(s.fromBufferAttribute(D,J),M[V+nt+0]=s.x,M[V+nt+1]=s.y,M[V+nt+2]=s.z,M[V+nt+3]=0),d===!0&&(s.fromBufferAttribute(z,J),M[V+nt+4]=s.x,M[V+nt+5]=s.y,M[V+nt+6]=s.z,M[V+nt+7]=0),_===!0&&(s.fromBufferAttribute(k,J),M[V+nt+8]=s.x,M[V+nt+9]=s.y,M[V+nt+10]=s.z,M[V+nt+11]=k.itemSize===4?s.w:1)}}p={count:f,texture:m,size:new bt(v,E)},i.set(a,p),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let d=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",d),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function yE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,p=t.get(c,f);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var vE={[rc]:"LINEAR_TONE_MAPPING",[oc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[go]:"ACES_FILMIC_TONE_MAPPING",[cc]:"AGX_TONE_MAPPING",[hc]:"NEUTRAL_TONE_MAPPING",[lc]:"CUSTOM_TONE_MAPPING"};function ME(n,t,e,i,s,r){let o=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Me;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let f=new ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new te(h,f),u=new fo(-1,1,1,-1,0,1),d=null,_=null,g=!1,x,y=null,S=[],v=!1,E=performance.now();this.setSize=function(M,m){o.setSize(M,m),a!==null&&a.setSize(M,m),l!==null&&l.setSize(M,m);for(let b=0;b<S.length;b++){let L=S[b];L.setSize&&L.setSize(M,m)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let m=o.width,b=o.height;S.length>0&&a===null&&(a=new wn(m,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(m,b,{type:zn,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&S.some(R=>R.needsDepthTexture===!0);L!==(o.depthTexture!==null)&&(L===!0&&c===null&&(c=new Ks(m,b),r===!0&&(c.format=Os,c.type=_o)),o.dispose(),o.depthTexture=L?c:null,o.resolveDepthBuffer=L,o.storeMultisampledDepthBuffer=L);for(let R=0;R<S.length;R++){let D=S[R];D.setSize&&D.setSize(m,b),L&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,m){if(g||M.toneMapping===Fs&&S.length===0)return!1;if(y=m,m!==null){let b=m.width,L=m.height;(o.width!==b||o.height!==L)&&this.setSize(b,L)}return v===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Fs,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=x,g=!0;let m=performance.now(),b=(m-E)/1e3;E=m;let L=o,R=a;for(let D=0;D<S.length;D++){let z=S[D];z.enabled!==!1&&(z.render(M,R,L,b),z.needsSwap!==!1&&(L=R,R=R===a?l:a))}if(d!==M.outputColorSpace||_!==M.toneMapping){d=M.outputColorSpace,_=M.toneMapping,f.defines={},Le.getTransfer(d)===Xe&&(f.defines.SRGB_TRANSFER="");let D=vE[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,M.setRenderTarget(y),M.render(p,u),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var v_=new Mi,M_=new Ks(1,1),b_=new Fl(1),S_=new Pl,w_=new fu,E_=new Ul,Qx=[],t_=[],e_=new Float32Array(16),n_=new Float32Array(9),i_=new Float32Array(4);function Pa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qx[s];if(r===void 0&&(r=new Float32Array(s),Qx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Tf(n,t){let e=t_[t];e===void 0&&(e=new Int32Array(t),t_[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function SE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2fv(this.addr,t),Gn(e,t)}}function wE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hn(e,t))return;n.uniform3fv(this.addr,t),Gn(e,t)}}function EE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4fv(this.addr,t),Gn(e,t)}}function TE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,i))return;i_.set(i),n.uniformMatrix2fv(this.addr,!1,i_),Gn(e,i)}}function AE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,i))return;n_.set(i),n.uniformMatrix3fv(this.addr,!1,n_),Gn(e,i)}}function RE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Gn(e,t)}else{if(Hn(e,i))return;e_.set(i),n.uniformMatrix4fv(this.addr,!1,e_),Gn(e,i)}}function CE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function IE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2iv(this.addr,t),Gn(e,t)}}function PE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;n.uniform3iv(this.addr,t),Gn(e,t)}}function LE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4iv(this.addr,t),Gn(e,t)}}function DE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function NE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hn(e,t))return;n.uniform2uiv(this.addr,t),Gn(e,t)}}function UE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hn(e,t))return;n.uniform3uiv(this.addr,t),Gn(e,t)}}function FE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hn(e,t))return;n.uniform4uiv(this.addr,t),Gn(e,t)}}function Af(n){return n.version===0&&(n.compareFunction=jp,n.needsUpdate=!0),n}function OE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Af(M_):r=v_,e.setTexture2D(t||r,s)}function BE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||w_,s)}function kE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Af(b_):r=E_,e.setTextureCube(t||r,s)}function zE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||S_,s)}function HE(n){switch(n){case 5126:return bE;case 35664:return SE;case 35665:return wE;case 35666:return EE;case 35674:return TE;case 35675:return AE;case 35676:return RE;case 5124:case 35670:return CE;case 35667:case 35671:return IE;case 35668:case 35672:return PE;case 35669:case 35673:return LE;case 5125:return DE;case 36294:return NE;case 36295:return UE;case 36296:return FE;case 35678:case 36198:case 36298:case 36306:case 35682:return OE;case 35679:case 36299:case 36307:return BE;case 35680:case 36300:case 36308:case 36293:return kE;case 36289:case 36303:case 36311:case 36292:return zE}}function GE(n,t){n.uniform1fv(this.addr,t)}function VE(n,t){let e=Pa(t,this.size,2);n.uniform2fv(this.addr,e)}function WE(n,t){let e=Pa(t,this.size,3);n.uniform3fv(this.addr,e)}function XE(n,t){let e=Pa(t,this.size,4);n.uniform4fv(this.addr,e)}function $E(n,t){let e=Pa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function qE(n,t){let e=Pa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function YE(n,t){let e=Pa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ZE(n,t){n.uniform1iv(this.addr,t)}function JE(n,t){n.uniform2iv(this.addr,t)}function KE(n,t){n.uniform3iv(this.addr,t)}function jE(n,t){n.uniform4iv(this.addr,t)}function QE(n,t){n.uniform1uiv(this.addr,t)}function tT(n,t){n.uniform2uiv(this.addr,t)}function eT(n,t){n.uniform3uiv(this.addr,t)}function nT(n,t){n.uniform4uiv(this.addr,t)}function iT(n,t,e){let i=this.cache,s=t.length,r=Tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Gn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Af(M_):o=v_;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function sT(n,t,e){let i=this.cache,s=t.length,r=Tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Gn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||w_,r[o])}function rT(n,t,e){let i=this.cache,s=t.length,r=Tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Gn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Af(b_):o=E_;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function oT(n,t,e){let i=this.cache,s=t.length,r=Tf(e,s);Hn(i,r)||(n.uniform1iv(this.addr,r),Gn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||S_,r[o])}function aT(n){switch(n){case 5126:return GE;case 35664:return VE;case 35665:return WE;case 35666:return XE;case 35674:return $E;case 35675:return qE;case 35676:return YE;case 5124:case 35670:return ZE;case 35667:case 35671:return JE;case 35668:case 35672:return KE;case 35669:case 35673:return jE;case 5125:return QE;case 36294:return tT;case 36295:return eT;case 36296:return nT;case 35678:case 36198:case 36298:case 36306:case 35682:return iT;case 35679:case 36299:case 36307:return sT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return oT}}var fm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=HE(e.type)}},dm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=aT(e.type)}},pm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},cm=/(\w+)(\])?(\[|\.)?/g;function s_(n,t){n.seq.push(t),n.map[t.id]=t}function lT(n,t,e){let i=n.name,s=i.length;for(cm.lastIndex=0;;){let r=cm.exec(i),o=cm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){s_(e,c===void 0?new fm(a,n,t):new dm(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new pm(a),s_(e,f)),e=f}}}var Ra=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);lT(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function r_(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var cT=37297,hT=0;function uT(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var o_=new _e;function fT(n){Le._getMatrix(o_,Le.workingColorSpace,n);let t=`mat3( ${o_.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(n)){case Rl:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function a_(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+uT(n.getShaderSource(t),a)}else return r}function dT(n,t){let e=fT(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var pT={[rc]:"Linear",[oc]:"Reinhard",[ac]:"Cineon",[go]:"ACESFilmic",[cc]:"AgX",[hc]:"Neutral",[lc]:"Custom"};function mT(n,t){let e=pT[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bf=new X;function gT(){Le.getLuminanceCoefficients(bf);let n=bf.x.toFixed(4),t=bf.y.toFixed(4),e=bf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xT(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mc).join(`
`)}function _T(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yT(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Mc(n){return n!==""}function l_(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function c_(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vT=/^[ \t]*#include +<([\w\d./]+)>/gm;function mm(n){return n.replace(vT,MT)}function MT(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mm(e)}var bT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function h_(n){return n.replace(bT,ST)}function ST(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function u_(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var wT={[po]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};function ET(n){return wT[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var TT={[zr]:"ENVMAP_MODE_REFRACTION"};function AT(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":TT[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var RT={[sc]:"ENVMAP_BLENDING_MULTIPLY",[Tx]:"ENVMAP_BLENDING_MIX",[Ax]:"ENVMAP_BLENDING_ADD"};function CT(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":RT[n.combine]||"ENVMAP_BLENDING_NONE"}function IT(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ET(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=AT(e),f=CT(e),p=xT(e),u=_T(r),d=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mc).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Mc).join(`
`),g.length>0&&(g+=`
`)):(_=[u_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mc).join(`
`),g=[u_(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Fs?"#define TONE_MAPPING":"",e.toneMapping!==Fs?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Fs?mT("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,dT("linearToOutputTexel",e.outputColorSpace),gT(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Mc).join(`
`)),o=mm(o),o=l_(o,e),o=c_(o,e),a=mm(a),a=l_(a,e),a=c_(a,e),o=h_(o),a=h_(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=x+_+o,S=x+g+a,v=r_(s,s.VERTEX_SHADER,y),E=r_(s,s.FRAGMENT_SHADER,S);s.attachShader(d,v),s.attachShader(d,E),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function M(R){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(d)||"",z=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(E)||"",V=D.trim(),J=z.trim(),nt=k.trim(),A=!0,C=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(A=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,v,E);else{let B=a_(s,v,"vertex"),H=a_(s,E,"fragment");de("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+B+`
`+H)}else V!==""?ue("WebGLProgram: Program Info Log:",V):(J===""||nt==="")&&(C=!1);C&&(R.diagnostics={runnable:A,programLog:V,vertexShader:{log:J,prefix:_},fragmentShader:{log:nt,prefix:g}})}s.deleteShader(v),s.deleteShader(E),m=new Ra(s,d),b=yT(s,d)}let m;this.getUniforms=function(){return m===void 0&&M(this),m};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let L=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,cT)),L},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hT++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=E,this}var PT=0,gm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xm(t),e.set(t,i)),i}},xm=class{constructor(t){this.id=PT++,this.code=t,this.usedTimes=0}};function LT(n){return n===Hr||n===xc||n===_c}function DT(n,t,e,i,s,r){let o=new Ll,a=new gm,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(m){return l.add(m),m===0?"uv":`uv${m}`}function d(m,b,L,R,D,z){let k=R.fog,V=D.geometry,J=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,nt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,A=t.get(m.envMap||J,nt),C=p[m.type],B=i.precision;m.precision!==null&&(B=i.getMaxPrecision(m.precision),B!==m.precision&&ue("WebGLProgram.getParameters:",m.precision,"not supported, using",B,"instead."));let H=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,U=H!==void 0?H.length:0,Y=0;V.morphAttributes.position!==void 0&&(Y=1),V.morphAttributes.normal!==void 0&&(Y=2),V.morphAttributes.color!==void 0&&(Y=3);let Z,q,it,ut;if(C){let Tt=ks[C];Z=Tt.vertexShader,q=Tt.fragmentShader}else{Z=m.vertexShader,q=m.fragmentShader;let Tt=a.getVertexShaderStage(m),Bt=a.getFragmentShaderStage(m);a.update(m,Tt,Bt),it=Tt.id,ut=Bt.id}let St=n.getRenderTarget(),rt=n.state.buffers.depth.getReversed(),Et=D.isInstancedMesh===!0,Vt=D.isBatchedMesh===!0,zt=!!m.map,Jt=!!m.matcap,oe=!!A,_t=oe&&A.isPMREMTexture===!0,Lt=!!m.aoMap,Pt=!!m.lightMap,$t=!!m.bumpMap&&m.wireframe===!1,Ot=!!m.normalMap,le=!!m.displacementMap,Wt=!!m.emissiveMap,Qt=!!m.metalnessMap,be=!!m.roughnessMap,Se=m.anisotropy>0,P=m.clearcoat>0,Mt=m.diffuseRoughness>0,at=m.dispersion>0,At=m.retroreflectivity>0,lt=m.iridescence>0,kt=m.sheen>0,yt=m.transmission>0,Ft=Se&&!!m.anisotropyMap,F=P&&!!m.clearcoatMap,T=P&&!!m.clearcoatNormalMap,et=P&&!!m.clearcoatRoughnessMap,vt=Mt&&!!m.diffuseRoughnessMap,ft=lt&&!!m.iridescenceMap,It=lt&&!!m.iridescenceThicknessMap,Dt=kt&&!!m.sheenColorMap,dt=kt&&!!m.sheenRoughnessMap,pt=!!m.specularMap,Nt=!!m.specularColorMap,Kt=!!m.specularIntensityMap,$=yt&&!!m.transmissionMap,mt=yt&&!!m.thicknessMap,Rt=!!m.gradientMap,O=!!m.alphaMap,G=m.alphaTest>0,W=!!m.alphaHash,tt=!!m.extensions,j=Fs;m.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(j=n.toneMapping);let gt=_t?A.isCompressedCubeTexture?A.image[0].mipmaps:A.mipmaps:null,xt={shaderID:C,shaderType:m.type,shaderName:m.name,vertexShader:Z,fragmentShader:q,defines:m.defines,customVertexShaderID:it,customFragmentShaderID:ut,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:B,batching:Vt,batchingColor:Vt&&D._colorsTexture!==null,instancing:Et,instancingColor:Et&&D.instanceColor!==null,instancingMorph:Et&&D.morphTexture!==null,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:zt,matcap:Jt,envMap:oe,envMapMode:oe&&A.mapping,envMapPMREM:_t,envMapMaxLod:_t?gt.length-1:null,envMapSize:_t?gt[0].width:null,aoMap:Lt,lightMap:Pt,bumpMap:$t,normalMap:Ot,displacementMap:le,emissiveMap:Wt,normalMapObjectSpace:Ot&&m.normalMapType===Ix,normalMapTangentSpace:Ot&&m.normalMapType===Ta,packedNormalMap:Ot&&m.normalMapType===Ta&&LT(m.normalMap.format),metalnessMap:Qt,roughnessMap:be,anisotropy:Se,anisotropyMap:Ft,clearcoat:P,clearcoatMap:F,clearcoatNormalMap:T,clearcoatRoughnessMap:et,diffuseRoughness:Mt,diffuseRoughnessMap:vt,dispersion:at,retroreflection:At,iridescence:lt,iridescenceMap:ft,iridescenceThicknessMap:It,sheen:kt,sheenColorMap:Dt,sheenRoughnessMap:dt,specularMap:pt,specularColorMap:Nt,specularIntensityMap:Kt,transmission:yt,transmissionMap:$,thicknessMap:mt,gradientMap:Rt,opaque:m.transparent===!1&&m.blending===kr&&m.alphaToCoverage===!1,alphaMap:O,alphaTest:G,alphaHash:W,combine:m.combine,mapUv:zt&&u(m.map.channel),aoMapUv:Lt&&u(m.aoMap.channel),lightMapUv:Pt&&u(m.lightMap.channel),bumpMapUv:$t&&u(m.bumpMap.channel),normalMapUv:Ot&&u(m.normalMap.channel),displacementMapUv:le&&u(m.displacementMap.channel),emissiveMapUv:Wt&&u(m.emissiveMap.channel),metalnessMapUv:Qt&&u(m.metalnessMap.channel),roughnessMapUv:be&&u(m.roughnessMap.channel),anisotropyMapUv:Ft&&u(m.anisotropyMap.channel),clearcoatMapUv:F&&u(m.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&u(m.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&u(m.iridescenceMap.channel),iridescenceThicknessMapUv:It&&u(m.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&u(m.sheenColorMap.channel),sheenRoughnessMapUv:dt&&u(m.sheenRoughnessMap.channel),specularMapUv:pt&&u(m.specularMap.channel),specularColorMapUv:Nt&&u(m.specularColorMap.channel),specularIntensityMapUv:Kt&&u(m.specularIntensityMap.channel),transmissionMapUv:$&&u(m.transmissionMap.channel),thicknessMapUv:mt&&u(m.thicknessMap.channel),alphaMapUv:O&&u(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ot||Se),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(zt||O),fog:!!k,useFog:m.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&Ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:rt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:Y,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:zt&&m.map.isVideoTexture===!0&&Le.getTransfer(m.map.colorSpace)===Xe,decodeVideoTextureEmissive:Wt&&m.emissiveMap.isVideoTexture===!0&&Le.getTransfer(m.emissiveMap.colorSpace)===Xe,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ge,flipSided:m.side===Bn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:tt&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&m.extensions.multiDraw===!0||Vt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return xt.vertexUv1s=l.has(1),xt.vertexUv2s=l.has(2),xt.vertexUv3s=l.has(3),l.clear(),xt}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let L in m.defines)b.push(L),b.push(m.defines[L]);return m.isRawShaderMaterial===!1&&(g(b,m),x(b,m)),b.push(m.customProgramCacheKey),b.join()}function g(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function x(m,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function y(m){let b=p[m.type],L;if(b){let R=ks[b];L=ir.clone(R.uniforms)}else L=m.uniforms;return L}function S(m,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new IT(n,b,m,s),c.push(L),h.set(b,L)),L}function v(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function E(m){a.remove(m)}function M(){a.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:S,releaseProgram:v,releaseShaderCache:E,programs:c,dispose:M}}function NT(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function UT(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function f_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function d_(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,d,_,g,x){let y=n[t];return y===void 0?(y={id:p.id,object:p,geometry:u,material:d,materialVariant:o(p),groupOrder:_,renderOrder:p.renderOrder,z:g,group:x},n[t]=y):(y.id=p.id,y.object=p,y.geometry=u,y.material=d,y.materialVariant=o(p),y.groupOrder=_,y.renderOrder=p.renderOrder,y.z=g,y.group=x),t++,y}function l(p,u,d,_,g,x,y){y.reversedDepth===!0&&(g=-g);let S=a(p,u,d,_,g,x);d.transmission>0?i.push(S):d.transparent===!0?s.push(S):e.push(S)}function c(p,u,d,_,g,x){let y=a(p,u,d,_,g,x);d.transmission>0?i.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(p,u){e.length>1&&e.sort(p||UT),i.length>1&&i.sort(u||f_),s.length>1&&s.sort(u||f_)}function f(){for(let p=t,u=n.length;p<u;p++){let d=n[p];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function FT(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new d_,n.set(i,[o])):s>=r.length?(o=new d_,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function OT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new X,color:new wt};break;case"SpotLight":e={position:new X,direction:new X,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new X,color:new wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new X,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":e={color:new wt,position:new X,halfWidth:new X,halfHeight:new X};break}return n[t.id]=e,e}}}function BT(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kT=0;function zT(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function HT(n){let t=new OT,e=BT(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new X,r=new He,o=new He;function a(c){let h=0,f=0,p=0,u=0,d=0,_=0,g=0,x=0,y=0,S=0,v=0,E=0,M=0,m=0,b=0,L=0;c.sort(zT);for(let D=0,z=c.length;D<z;D++){let k=c[D],V=k.color,J=k.intensity,nt=k.distance,A=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Hr?A=k.shadow.map.texture:A=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=V.r*J,f+=V.g*J,p+=V.b*J;else if(k.isSunLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[d]=H,i.sunShadowMap[d]=A;let U=B.getViewportCount();for(let Y=0;Y<U;Y++)i.sunShadowMatrix[_+Y]=B.getMatrix(Y),i.sunShadowCascade[_+Y]=B._cascadeData[Y];_+=U,d++}i.sun[u]=C,u++}else if(k.isDirectionalLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.directionalShadow[g]=H,i.directionalShadowMap[g]=A,i.directionalShadowMatrix[g]=k.shadow.matrix,E++}i.directional[g]=C,g++}else if(k.isSpotLight){let C=t.get(k);C.position.setFromMatrixPosition(k.matrixWorld),C.color.copy(V).multiplyScalar(J),C.distance=nt,C.coneCos=Math.cos(k.angle),C.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),C.decay=k.decay,i.spot[y]=C;let B=k.shadow;if(k.map&&(i.spotLightMap[b]=k.map,b++,B.updateMatrices(k),k.castShadow&&L++),i.spotLightMatrix[y]=B.matrix,k.castShadow){let H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,i.spotShadow[y]=H,i.spotShadowMap[y]=A,m++}y++}else if(k.isRectAreaLight){let C=t.get(k);C.color.copy(V).multiplyScalar(J),C.halfWidth.set(k.width*.5,0,0),C.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=C,S++}else if(k.isPointLight){let C=t.get(k);if(C.color.copy(k.color).multiplyScalar(k.intensity),C.distance=k.distance,C.decay=k.decay,k.castShadow){let B=k.shadow,H=e.get(k);H.shadowIntensity=B.intensity,H.shadowBias=B.bias,H.shadowNormalBias=B.normalBias,H.shadowRadius=B.radius,H.shadowMapSize=B.mapSize,H.shadowCameraNear=B.camera.near,H.shadowCameraFar=B.camera.far,i.pointShadow[x]=H,i.pointShadowMap[x]=A,i.pointShadowMatrix[x]=k.shadow.matrix,M++}i.point[x]=C,x++}else if(k.isHemisphereLight){let C=t.get(k);C.skyColor.copy(k.color).multiplyScalar(J),C.groundColor.copy(k.groundColor).multiplyScalar(J),i.hemi[v]=C,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=qt.LTC_FLOAT_1,i.rectAreaLTC2=qt.LTC_FLOAT_2):(i.rectAreaLTC1=qt.LTC_HALF_1,i.rectAreaLTC2=qt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==S||R.hemiLength!==v||R.numSunShadows!==d||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==m||R.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=y,i.rectArea.length=S,i.point.length=x,i.hemi.length=v,i.sunShadow.length=d,i.sunShadowMap.length=d,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-L,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=L,R.sunLength=u,R.directionalLength=g,R.pointLength=x,R.spotLength=y,R.rectAreaLength=S,R.hemiLength=v,R.numSunShadows=d,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=m,R.numSpotMaps=b,i.version=kT++)}function l(c,h){let f=0,p=0,u=0,d=0,_=0,g=0,x=h.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let v=c[y];if(v.isSunLight){let E=i.sun[f];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),f++}else if(v.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(v.isSpotLight){let E=i.spot[d];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),d++}else if(v.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(v.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(x),u++}else if(v.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function p_(n){let t=new HT(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,p)=>f.priority-p.priority||f.id-p.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function GT(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new p_(n),t.set(s,[a])):r>=o.length?(a=new p_(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var VT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,WT=`uniform sampler2D shadow_pass;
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
}`,XT=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],$T=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],m_=new He,vc=new X,hm=new X;function qT(n,t,e){let i=new Ir,s=new bt,r=new bt,o=new rn,a=new bu,l=new Su,c={},h=e.maxTextureSize,f={[Br]:Bn,[Bn]:Br,[Ge]:Ge},p=new Zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:VT,fragmentShader:WT}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let d=new Me;d.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new te(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=po;let x=this.type;this.render=function(M,m,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===ax&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=po);let L=n.getRenderTarget(),R=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),z=n.state;z.setBlending(Qs),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=x!==this.type;k&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=M.length;V<J;V++){let nt=M[V],A=nt.shadow;if(A===void 0){ue("WebGLShadowMap:",nt,"has no shadow.");continue}if(A.autoUpdate===!1&&A.needsUpdate===!1)continue;s.copy(A.mapSize);let C=A.getFrameExtents();s.multiply(C),r.copy(A.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/C.x),s.x=r.x*C.x,A.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/C.y),s.y=r.y*C.y,A.mapSize.y=r.y));let B=n.state.buffers.depth.getReversed();if(A.camera._reversedDepth=B,A.map===null||k===!0){if(A.map!==null&&(A.map.depthTexture!==null&&(A.map.depthTexture.dispose(),A.map.depthTexture=null),A.map.dispose()),this.type===wa){if(nt.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}A.map=new wn(s.x,s.y,{format:Hr,type:zn,minFilter:vi,magFilter:vi,generateMipmaps:!1}),A.map.texture.name=nt.name+".shadowMap",A.map.depthTexture=new Ks(s.x,s.y,Si),A.map.depthTexture.name=nt.name+".shadowMapDepth",A.map.depthTexture.format=Ls,A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=_n,A.map.depthTexture.magFilter=_n}else nt.isPointLight?(A.map=new bc(s.x),A.map.depthTexture=new Fl(s.x,ds)):(A.map=new wn(s.x,s.y),A.map.depthTexture=new Ks(s.x,s.y,ds)),A.map.depthTexture.name=nt.name+".shadowMap",A.map.depthTexture.format=Ls,this.type===po?(A.map.depthTexture.compareFunction=B?Kp:Jp,A.map.depthTexture.minFilter=vi,A.map.depthTexture.magFilter=vi):(A.map.depthTexture.compareFunction=null,A.map.depthTexture.minFilter=_n,A.map.depthTexture.magFilter=_n);A.camera.updateProjectionMatrix()}A.map.isWebGLCubeRenderTarget!==!0&&(A.map.width!==s.x||A.map.height!==s.y)&&A.map.setSize(s.x,s.y);let H=A.map.isWebGLCubeRenderTarget?6:A.getViewportCount();nt.isPointLight!==!0&&A.updateMatrices(nt,b);let U=(A.camera.layers.mask&4294967294)!==0?A.camera.layers:b.layers;for(let Y=0;Y<H;Y++){let Z=A.getCamera(Y);if(nt.isPointLight){let q=A.camera,it=A.matrix,ut=nt.distance||q.far;ut!==q.far&&(q.far=ut,q.updateProjectionMatrix()),vc.setFromMatrixPosition(nt.matrixWorld),q.position.copy(vc),hm.copy(q.position),hm.add(XT[Y]),q.up.copy($T[Y]),q.lookAt(hm),q.updateMatrixWorld(),it.makeTranslation(-vc.x,-vc.y,-vc.z),m_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),A._frustum.setFromProjectionMatrix(m_,q.coordinateSystem,q.reversedDepth)}if(A.map.isWebGLCubeRenderTarget)n.setRenderTarget(A.map,Y),n.clear();else{Y===0&&(n.setRenderTarget(A.map),n.clear());let q=A.getViewport(Y);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),z.viewport(o)}i=A.getFrustum(Y),v(m,b,Z,nt,U,this.type)}A.isPointLightShadow!==!0&&this.type===wa&&y(A,b),A.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(L,R,D)};function y(M,m){let b=t.update(_);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new wn(s.x,s.y,{format:Hr,type:zn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(m,null,b,p,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(m,null,b,u,_,null)}function S(M,m,b,L){let R=null,D=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)R=D;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let z=R.uuid,k=m.uuid,V=c[z];V===void 0&&(V={},c[z]=V);let J=V[k];J===void 0&&(J=R.clone(),V[k]=J,m.addEventListener("dispose",E)),R=J}if(R.visible=m.visible,R.wireframe=m.wireframe,L===wa?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let z=n.properties.get(R);z.light=b}return R}function v(M,m,b,L,R,D){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===wa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let V=t.update(M),J=M.material;if(Array.isArray(J)){let nt=V.groups;for(let A=0,C=nt.length;A<C;A++){let B=nt[A],H=J[B.materialIndex];if(H&&H.visible){let U=S(M,H,L,D);M.onBeforeShadow(n,M,m,b,V,U,B),n.renderBufferDirect(b,null,V,U,M,B),M.onAfterShadow(n,M,m,b,V,U,B)}}}else if(J.visible){let nt=S(M,J,L,D);M.onBeforeShadow(n,M,m,b,V,nt,null),n.renderBufferDirect(b,null,V,nt,M,null),M.onAfterShadow(n,M,m,b,V,nt,null)}}let k=M.children;for(let V=0,J=k.length;V<J;V++)v(k[V],m,b,L,R,D)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let L=c[b],R=M.target.uuid;R in L&&(L[R].dispose(),delete L[R])}}}function YT(n,t){function e(){let $=!1,mt=new rn,Rt=null,O=new rn(0,0,0,0);return{setMask:function(G){Rt!==G&&!$&&(n.colorMask(G,G,G,G),Rt=G)},setLocked:function(G){$=G},setClear:function(G,W,tt,j,gt){gt===!0&&(G*=j,W*=j,tt*=j),mt.set(G,W,tt,j),O.equals(mt)===!1&&(n.clearColor(G,W,tt,j),O.copy(mt))},reset:function(){$=!1,Rt=null,O.set(-1,0,0,0)}}}function i(){let $=!1,mt=!1,Rt=null,O=null,G=null;return{setReversed:function(W){if(mt!==W){let tt=t.get("EXT_clip_control");W?tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.ZERO_TO_ONE_EXT):tt.clipControlEXT(tt.LOWER_LEFT_EXT,tt.NEGATIVE_ONE_TO_ONE_EXT),mt=W;let j=G;G=null,this.setClear(j)}},getReversed:function(){return mt},setTest:function(W){W?rt(n.DEPTH_TEST):Et(n.DEPTH_TEST)},setMask:function(W){Rt!==W&&!$&&(n.depthMask(W),Rt=W)},setFunc:function(W){if(mt&&(W=zx[W]),O!==W){switch(W){case eu:n.depthFunc(n.NEVER);break;case nu:n.depthFunc(n.ALWAYS);break;case iu:n.depthFunc(n.LESS);break;case ca:n.depthFunc(n.LEQUAL);break;case su:n.depthFunc(n.EQUAL);break;case ru:n.depthFunc(n.GEQUAL);break;case ou:n.depthFunc(n.GREATER);break;case au:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=W}},setLocked:function(W){$=W},setClear:function(W){G!==W&&(G=W,mt&&(W=1-W),n.clearDepth(W))},reset:function(){$=!1,Rt=null,O=null,G=null,mt=!1}}}function s(){let $=!1,mt=null,Rt=null,O=null,G=null,W=null,tt=null,j=null,gt=null;return{setTest:function(xt){$||(xt?rt(n.STENCIL_TEST):Et(n.STENCIL_TEST))},setMask:function(xt){mt!==xt&&!$&&(n.stencilMask(xt),mt=xt)},setFunc:function(xt,Tt,Bt){(Rt!==xt||O!==Tt||G!==Bt)&&(n.stencilFunc(xt,Tt,Bt),Rt=xt,O=Tt,G=Bt)},setOp:function(xt,Tt,Bt){(W!==xt||tt!==Tt||j!==Bt)&&(n.stencilOp(xt,Tt,Bt),W=xt,tt=Tt,j=Bt)},setLocked:function(xt){$=xt},setClear:function(xt){gt!==xt&&(n.clearStencil(xt),gt=xt)},reset:function(){$=!1,mt=null,Rt=null,O=null,G=null,W=null,tt=null,j=null,gt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},p={},u=new WeakMap,d=[],_=null,g=!1,x=null,y=null,S=null,v=null,E=null,M=null,m=null,b=new wt(0,0,0),L=0,R=!1,D=null,z=null,k=null,V=null,J=null,nt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,C=0,B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(C=parseFloat(/^WebGL (\d)/.exec(B)[1]),A=C>=1):B.indexOf("OpenGL ES")!==-1&&(C=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),A=C>=2);let H=null,U={},Y=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),q=new rn().fromArray(Y),it=new rn().fromArray(Z);function ut($,mt,Rt,O){let G=new Uint8Array(4),W=n.createTexture();n.bindTexture($,W),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let tt=0;tt<Rt;tt++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(mt,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,G):n.texImage2D(mt+tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,G);return W}let St={};St[n.TEXTURE_2D]=ut(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=ut(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[n.TEXTURE_2D_ARRAY]=ut(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=ut(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),rt(n.DEPTH_TEST),o.setFunc(ca),Ot(!1),le(Op),rt(n.CULL_FACE),Pt(Qs);function rt($){h[$]!==!0&&(n.enable($),h[$]=!0)}function Et($){h[$]!==!1&&(n.disable($),h[$]=!1)}function Vt($,mt){return $===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===mt&&p[n.READ_FRAMEBUFFER]===mt?!1:(n.bindFramebuffer(n.FRAMEBUFFER,mt),p[n.DRAW_FRAMEBUFFER]=mt,p[n.READ_FRAMEBUFFER]=mt,!0):p[$]===mt?!1:(n.bindFramebuffer($,mt),p[$]=mt,!0)}function zt($){return $===n.FRAMEBUFFER&&($=n.DRAW_FRAMEBUFFER),p[$]||null}function Jt($,mt){let Rt=d,O=!1;if($){Rt=u.get(mt),Rt===void 0&&(Rt=[],u.set(mt,Rt));let G=$.textures;if(Rt.length!==G.length||Rt[0]!==n.COLOR_ATTACHMENT0){for(let W=0,tt=G.length;W<tt;W++)Rt[W]=n.COLOR_ATTACHMENT0+W;Rt.length=G.length,O=!0}}else Rt[0]!==n.BACK&&(Rt[0]=n.BACK,O=!0);O&&n.drawBuffers(Rt)}function oe($){return _!==$?(n.useProgram($),_=$,!0):!1}let _t={[mo]:n.FUNC_ADD,[cx]:n.FUNC_SUBTRACT,[hx]:n.FUNC_REVERSE_SUBTRACT};_t[ux]=n.MIN,_t[fx]=n.MAX;let Lt={[dx]:n.ZERO,[px]:n.ONE,[mx]:n.SRC_COLOR,[zp]:n.SRC_ALPHA,[Mx]:n.SRC_ALPHA_SATURATE,[yx]:n.DST_COLOR,[xx]:n.DST_ALPHA,[gx]:n.ONE_MINUS_SRC_COLOR,[Hp]:n.ONE_MINUS_SRC_ALPHA,[vx]:n.ONE_MINUS_DST_COLOR,[_x]:n.ONE_MINUS_DST_ALPHA,[bx]:n.CONSTANT_COLOR,[Sx]:n.ONE_MINUS_CONSTANT_COLOR,[wx]:n.CONSTANT_ALPHA,[Ex]:n.ONE_MINUS_CONSTANT_ALPHA};function Pt($,mt,Rt,O,G,W,tt,j,gt,xt){if($===Qs){g===!0&&(Et(n.BLEND),g=!1);return}if(g===!1&&(rt(n.BLEND),g=!0),$!==lx){if($!==x||xt!==R){if((y!==mo||E!==mo)&&(n.blendEquation(n.FUNC_ADD),y=mo,E=mo),xt)switch($){case kr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFunc(n.ONE,n.ONE);break;case Bp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case kp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:de("WebGLState: Invalid blending: ",$);break}else switch($){case kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case kn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Bp:de("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kp:de("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:de("WebGLState: Invalid blending: ",$);break}S=null,v=null,M=null,m=null,b.set(0,0,0),L=0,x=$,R=xt}return}G=G||mt,W=W||Rt,tt=tt||O,(mt!==y||G!==E)&&(n.blendEquationSeparate(_t[mt],_t[G]),y=mt,E=G),(Rt!==S||O!==v||W!==M||tt!==m)&&(n.blendFuncSeparate(Lt[Rt],Lt[O],Lt[W],Lt[tt]),S=Rt,v=O,M=W,m=tt),(j.equals(b)===!1||gt!==L)&&(n.blendColor(j.r,j.g,j.b,gt),b.copy(j),L=gt),x=$,R=!1}function $t($,mt){$.side===Ge?Et(n.CULL_FACE):rt(n.CULL_FACE);let Rt=$.side===Bn;mt&&(Rt=!Rt),Ot(Rt),$.blending===kr&&$.transparent===!1?Pt(Qs):Pt($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),r.setMask($.colorWrite);let O=$.stencilWrite;a.setTest(O),O&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),Qt($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Et(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot($){D!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),D=$)}function le($){$!==rx?(rt(n.CULL_FACE),$!==z&&($===Op?n.cullFace(n.BACK):$===ox?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Et(n.CULL_FACE),z=$}function Wt($){$!==k&&(A&&n.lineWidth($),k=$)}function Qt($,mt,Rt){$?(rt(n.POLYGON_OFFSET_FILL),(V!==mt||J!==Rt)&&(V=mt,J=Rt,o.getReversed()&&(mt=-mt,Rt=-Rt),n.polygonOffset(mt,Rt))):Et(n.POLYGON_OFFSET_FILL)}function be($){$?rt(n.SCISSOR_TEST):Et(n.SCISSOR_TEST)}function Se($){$===void 0&&($=n.TEXTURE0+nt-1),H!==$&&(n.activeTexture($),H=$)}function P($,mt,Rt){Rt===void 0&&(H===null?Rt=n.TEXTURE0+nt-1:Rt=H);let O=U[Rt];O===void 0&&(O={type:void 0,texture:void 0},U[Rt]=O),(O.type!==$||O.texture!==mt)&&(H!==Rt&&(n.activeTexture(Rt),H=Rt),n.bindTexture($,mt||St[$]),O.type=$,O.texture=mt)}function Mt(){let $=U[H];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function at(){try{n.compressedTexImage2D(...arguments)}catch($){de("WebGLState:",$)}}function At(){try{n.compressedTexImage3D(...arguments)}catch($){de("WebGLState:",$)}}function lt(){try{n.texSubImage2D(...arguments)}catch($){de("WebGLState:",$)}}function kt(){try{n.texSubImage3D(...arguments)}catch($){de("WebGLState:",$)}}function yt(){try{n.compressedTexSubImage2D(...arguments)}catch($){de("WebGLState:",$)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch($){de("WebGLState:",$)}}function F(){try{n.texStorage2D(...arguments)}catch($){de("WebGLState:",$)}}function T(){try{n.texStorage3D(...arguments)}catch($){de("WebGLState:",$)}}function et(){try{n.texImage2D(...arguments)}catch($){de("WebGLState:",$)}}function vt(){try{n.texImage3D(...arguments)}catch($){de("WebGLState:",$)}}function ft($){return f[$]!==void 0?f[$]:n.getParameter($)}function It($,mt){f[$]!==mt&&(n.pixelStorei($,mt),f[$]=mt)}function Dt($){q.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),q.copy($))}function dt($){it.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),it.copy($))}function pt($,mt){let Rt=c.get(mt);Rt===void 0&&(Rt=new WeakMap,c.set(mt,Rt));let O=Rt.get($);O===void 0&&(O=n.getUniformBlockIndex(mt,$.name),n.uniformBlockBinding(mt,O,O),Rt.set($,O))}function Nt($,mt,Rt){let G=c.get(mt).get($);l[G]!==Rt&&(n.bindBufferBase(n.UNIFORM_BUFFER,G,Rt),l[G]=Rt)}function Kt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},H=null,U={},p={},l={},u=new WeakMap,d=[],_=null,g=!1,x=null,y=null,S=null,v=null,E=null,M=null,m=null,b=new wt(0,0,0),L=0,R=!1,D=null,z=null,k=null,V=null,J=null,q.set(0,0,n.canvas.width,n.canvas.height),it.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:rt,disable:Et,bindFramebuffer:Vt,getBoundFramebuffer:zt,drawBuffers:Jt,useProgram:oe,setBlending:Pt,setMaterial:$t,setFlipSided:Ot,setCullFace:le,setLineWidth:Wt,setPolygonOffset:Qt,setScissorTest:be,activeTexture:Se,bindTexture:P,unbindTexture:Mt,compressedTexImage2D:at,compressedTexImage3D:At,texImage2D:et,texImage3D:vt,pixelStorei:It,getParameter:ft,updateUBOMapping:pt,uniformBlockBinding:Nt,texStorage2D:F,texStorage3D:T,texSubImage2D:lt,texSubImage3D:kt,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ft,scissor:Dt,viewport:dt,reset:Kt}}function ZT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new bt,h=new WeakMap,f=new Set,p,u=new WeakMap,d=new Set,_=new FinalizationRegistry(F=>d.delete(F)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,T){return g?new OffscreenCanvas(F,T):Cl("canvas")}function y(F,T,et){let vt=1,ft=Ft(F);if((ft.width>et||ft.height>et)&&(vt=et/Math.max(ft.width,ft.height)),vt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let It=Math.floor(vt*ft.width),Dt=Math.floor(vt*ft.height);p===void 0&&(p=x(It,Dt));let dt=T?x(It,Dt):p;return dt.width=It,dt.height=Dt,dt.getContext("2d").drawImage(F,0,0,It,Dt),ue("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+It+"x"+Dt+")."),dt}else return"data"in F&&ue("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),F;return F}function S(F){return F.type===Si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function v(F){n.generateMipmap(F)}function E(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(F,T,et,vt,ft,It=!1){if(F!==null){if(n[F]!==void 0)return n[F];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Dt;vt&&(Dt=t.get("EXT_texture_norm16"),Dt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===n.RED&&(et===n.FLOAT&&(dt=n.R32F),et===n.HALF_FLOAT&&(dt=n.R16F),et===n.UNSIGNED_BYTE&&(dt=n.R8),et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.R16_EXT),et===n.SHORT&&Dt&&(dt=Dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.R8UI),et===n.UNSIGNED_SHORT&&(dt=n.R16UI),et===n.UNSIGNED_INT&&(dt=n.R32UI),et===n.BYTE&&(dt=n.R8I),et===n.SHORT&&(dt=n.R16I),et===n.INT&&(dt=n.R32I)),T===n.RG&&(et===n.FLOAT&&(dt=n.RG32F),et===n.HALF_FLOAT&&(dt=n.RG16F),et===n.UNSIGNED_BYTE&&(dt=n.RG8),et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RG16_EXT),et===n.SHORT&&Dt&&(dt=Dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RG8UI),et===n.UNSIGNED_SHORT&&(dt=n.RG16UI),et===n.UNSIGNED_INT&&(dt=n.RG32UI),et===n.BYTE&&(dt=n.RG8I),et===n.SHORT&&(dt=n.RG16I),et===n.INT&&(dt=n.RG32I)),T===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGB16UI),et===n.UNSIGNED_INT&&(dt=n.RGB32UI),et===n.BYTE&&(dt=n.RGB8I),et===n.SHORT&&(dt=n.RGB16I),et===n.INT&&(dt=n.RGB32I)),T===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(dt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(dt=n.RGBA16UI),et===n.UNSIGNED_INT&&(dt=n.RGBA32UI),et===n.BYTE&&(dt=n.RGBA8I),et===n.SHORT&&(dt=n.RGBA16I),et===n.INT&&(dt=n.RGBA32I)),T===n.RGB&&(et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGB16_EXT),et===n.SHORT&&Dt&&(dt=Dt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(dt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(dt=n.R11F_G11F_B10F)),T===n.RGBA){let pt=It?Rl:Le.getTransfer(ft);et===n.FLOAT&&(dt=n.RGBA32F),et===n.HALF_FLOAT&&(dt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(dt=pt===Xe?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Dt&&(dt=Dt.RGBA16_EXT),et===n.SHORT&&Dt&&(dt=Dt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(dt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(dt=n.RGB5_A1)}return(dt===n.R16F||dt===n.R32F||dt===n.RG16F||dt===n.RG32F||dt===n.RGBA16F||dt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function m(F,T){let et;return F?T===null||T===ds||T===_o?et=n.DEPTH24_STENCIL8:T===Si?et=n.DEPTH32F_STENCIL8:T===Ea&&(et=n.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===ds||T===_o?et=n.DEPTH_COMPONENT24:T===Si?et=n.DEPTH_COMPONENT32F:T===Ea&&(et=n.DEPTH_COMPONENT16),et}function b(F,T){return S(F)===!0||F.isFramebufferTexture&&F.minFilter!==_n&&F.minFilter!==vi?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function L(F){let T=new WeakRef(F);i.get(F).__ref=T,d.add(T),_.register(F,T,T)}function R(F){let T=i.get(F).__ref;T!==void 0&&(d.delete(T),_.unregister(T))}function D(F){k(F.target)}function z(F){V(F.target)}function k(F){F.removeEventListener("dispose",D),R(F),nt(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&f.delete(F)}function V(F){F.removeEventListener("dispose",z),R(F),C(F)}function J(){for(let F of d){let T=F.deref();T!==void 0&&(T.isRenderTarget===!0?V(T):k(T))}d.clear(),f.clear()}function nt(F){let T=i.get(F);if(T.__webglInit===void 0)return;let et=F.source,vt=u.get(et);if(vt){let ft=vt[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&A(F),Object.keys(vt).length===0&&u.delete(et)}i.remove(F)}function A(F){let T=i.get(F);n.deleteTexture(T.__webglTexture);let et=F.source,vt=u.get(et);delete vt[T.__cacheKey],o.memory.textures--}function C(F){let T=i.get(F);T.__depthDisposeCallback&&T.__depthDisposeCallback();let et=F.depthTexture;if(et&&et.renderTarget===F&&k(et),F.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let It=0;It<T.__webglFramebuffer[ft].length;It++)n.deleteFramebuffer(T.__webglFramebuffer[ft][It]);else n.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)n.deleteFramebuffer(T.__webglFramebuffer[ft]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let vt=F.textures;for(let ft=0,It=vt.length;ft<It;ft++){let Dt=i.get(vt[ft]);Dt.__webglTexture&&(n.deleteTexture(Dt.__webglTexture),o.memory.textures--),i.remove(vt[ft])}i.remove(F)}let B=0;function H(){B=0}function U(){return B}function Y(F){B=F}function Z(){let F=B;return F>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,F}function q(F){let T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.mipmapsAutoUpdate),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function it(F,T){let et=i.get(F);if(F.isVideoTexture&&kt(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&et.__version!==F.version){let vt=F.image;if(vt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Pt(et,F,T);return}}else F.isExternalTexture&&(et.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+T)}function ut(F,T){let et=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&et.__version!==F.version){Pt(et,F,T);return}else F.isExternalTexture&&(et.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+T)}function St(F,T){let et=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&et.__version!==F.version){Pt(et,F,T);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+T)}function rt(F,T){let et=i.get(F);if(F.version>0&&et.__version!==F.version){$t(et,F,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+T)}let Et={[Rr]:n.REPEAT,[Is]:n.CLAMP_TO_EDGE,[lu]:n.MIRRORED_REPEAT},Vt={[_n]:n.NEAREST,[Uu]:n.NEAREST_MIPMAP_NEAREST,[Vp]:n.NEAREST_MIPMAP_LINEAR,[vi]:n.LINEAR,[Rx]:n.LINEAR_MIPMAP_NEAREST,[xo]:n.LINEAR_MIPMAP_LINEAR},zt={[Lx]:n.NEVER,[jp]:n.ALWAYS,[Dx]:n.LESS,[Jp]:n.LEQUAL,[Nx]:n.EQUAL,[Kp]:n.GEQUAL,[Ux]:n.GREATER,[Fx]:n.NOTEQUAL};function Jt(F,T){let et=T.magFilter,vt=T.minFilter;if(T.type===Si&&T.format!==Ls&&T.format!==Os&&t.has("OES_texture_float_linear")===!1&&((et!==_n||vt!==_n&&vt!==Uu)&&Qi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=_n,vt=vt!==_n&&vt!==vi&&T.mipmaps.length>0?Uu:_n),n.texParameteri(F,n.TEXTURE_WRAP_S,Et[T.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,Et[T.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,Et[T.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,Vt[et]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,Vt[vt]),T.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===_n||T.minFilter!==Vp&&T.minFilter!==xo||T.type===Si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function oe(F,T){let et=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",D),L(T));let vt=T.source,ft=u.get(vt);ft===void 0&&(ft={},u.set(vt,ft));let It=q(T);if(It!==F.__cacheKey){ft[It]===void 0&&(ft[It]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),ft[It].usedTimes++;let Dt=ft[F.__cacheKey];Dt!==void 0&&(ft[F.__cacheKey].usedTimes--,Dt.usedTimes===0&&A(T)),F.__cacheKey=It,F.__webglTexture=ft[It].texture}return et}function _t(F,T,et){return Math.floor(Math.floor(F/et)/T)}function Lt(F,T,et,vt){let It=F.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,et,vt,T.data);else{It.sort((Kt,$)=>Kt.start-$.start);let Dt=0;for(let Kt=1;Kt<It.length;Kt++){let $=It[Dt],mt=It[Kt],Rt=$.start+$.count,O=_t(mt.start,T.width,4),G=_t($.start,T.width,4);mt.start<=Rt+1&&O===G&&_t(mt.start+mt.count-1,T.width,4)===O?$.count=Math.max($.count,mt.start+mt.count-$.start):(++Dt,It[Dt]=mt)}It.length=Dt+1;let dt=e.getParameter(n.UNPACK_ROW_LENGTH),pt=e.getParameter(n.UNPACK_SKIP_PIXELS),Nt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Kt=0,$=It.length;Kt<$;Kt++){let mt=It[Kt],Rt=Math.floor(mt.start/4),O=Math.ceil(mt.count/4),G=Rt%T.width,W=Math.floor(Rt/T.width),tt=O,j=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,G),e.pixelStorei(n.UNPACK_SKIP_ROWS,W),e.texSubImage2D(n.TEXTURE_2D,0,G,W,tt,j,et,vt,T.data)}F.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,dt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt)}}function Pt(F,T,et){let vt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(vt=n.TEXTURE_3D);let ft=oe(F,T),It=T.source;e.bindTexture(vt,F.__webglTexture,n.TEXTURE0+et);let Dt=i.get(It);if(It.version!==Dt.__version||ft===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let j=Le.getPrimaries(Le.workingColorSpace),gt=T.colorSpace===er?null:Le.getPrimaries(T.colorSpace),xt=T.colorSpace===er||j===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let pt=y(T.image,!1,s.maxTextureSize);pt=yt(T,pt);let Nt=r.convert(T.format,T.colorSpace),Kt=r.convert(T.type),$=M(T.internalFormat,Nt,Kt,T.normalized,T.colorSpace,T.isVideoTexture);Jt(vt,T);let mt,Rt=T.mipmaps,O=T.isVideoTexture!==!0,G=Dt.__version===void 0||ft===!0,W=It.dataReady,tt=b(T,pt);if(T.isDepthTexture)$=m(T.format===Os,T.type),G&&(O?e.texStorage2D(n.TEXTURE_2D,1,$,pt.width,pt.height):e.texImage2D(n.TEXTURE_2D,0,$,pt.width,pt.height,0,Nt,Kt,null));else if(T.isDataTexture)if(Rt.length>0){O&&G&&e.texStorage2D(n.TEXTURE_2D,tt,$,Rt[0].width,Rt[0].height);for(let j=0,gt=Rt.length;j<gt;j++)mt=Rt[j],O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,Kt,mt.data):e.texImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,Nt,Kt,mt.data);T.generateMipmaps=!1}else O?(G&&e.texStorage2D(n.TEXTURE_2D,tt,$,pt.width,pt.height),W&&Lt(T,pt,Nt,Kt)):e.texImage2D(n.TEXTURE_2D,0,$,pt.width,pt.height,0,Nt,Kt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,$,Rt[0].width,Rt[0].height,pt.depth);for(let j=0,gt=Rt.length;j<gt;j++)if(mt=Rt[j],T.format!==ps)if(Nt!==null)if(O){if(W)if(T.layerUpdates.size>0){let xt=lm(mt.width,mt.height,T.format,T.type);for(let Tt of T.layerUpdates){let Bt=mt.data.subarray(Tt*xt/mt.data.BYTES_PER_ELEMENT,(Tt+1)*xt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,Tt,mt.width,mt.height,1,Nt,Bt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Nt,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,$,mt.width,mt.height,pt.depth,0,mt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,pt.depth,Nt,Kt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,j,$,mt.width,mt.height,pt.depth,0,Nt,Kt,mt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&G&&e.texStorage2D(n.TEXTURE_2D,tt,$,Rt[0].width,Rt[0].height);for(let j=0,gt=Rt.length;j<gt;j++)mt=Rt[j],T.format!==ps?Nt!==null?O?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,mt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,mt.width,mt.height,Nt,Kt,mt.data):e.texImage2D(n.TEXTURE_2D,j,$,mt.width,mt.height,0,Nt,Kt,mt.data)}else if(T.isDataArrayTexture)if(O){if(G&&e.texStorage3D(n.TEXTURE_2D_ARRAY,tt,$,pt.width,pt.height,pt.depth),W)if(T.layerUpdates.size>0){let j=lm(pt.width,pt.height,T.format,T.type);for(let gt of T.layerUpdates){let xt=pt.data.subarray(gt*j/pt.data.BYTES_PER_ELEMENT,(gt+1)*j/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,gt,pt.width,pt.height,1,Nt,Kt,xt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Kt,pt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,$,pt.width,pt.height,pt.depth,0,Nt,Kt,pt.data);else if(T.isData3DTexture)O?(G&&e.texStorage3D(n.TEXTURE_3D,tt,$,pt.width,pt.height,pt.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Nt,Kt,pt.data)):e.texImage3D(n.TEXTURE_3D,0,$,pt.width,pt.height,pt.depth,0,Nt,Kt,pt.data);else if(T.isFramebufferTexture){if(G)if(O)e.texStorage2D(n.TEXTURE_2D,tt,$,pt.width,pt.height);else{let j=pt.width,gt=pt.height;for(let xt=0;xt<tt;xt++)e.texImage2D(n.TEXTURE_2D,xt,$,j,gt,0,Nt,Kt,null),j>>=1,gt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),pt.hasAttribute("drawable")||pt.setAttribute("drawable",""),pt.parentNode!==j){j.appendChild(pt),f.add(T),j.onpaint=Bt=>{let ve=Bt.changedElements;for(let Qe of f)ve.includes(Qe.image)&&(Qe.needsUpdate=!0)},j.requestPaint();return}let gt;try{gt=j.getElementImageDefaultSize(pt)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;j.requestPaint();return}let xt=Math.ceil(gt.width),Tt=Math.ceil(gt.height);if(xt===0||Tt===0)return;(G||F.__width!==xt||F.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,xt,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),F.__width=xt,F.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,pt,{width:xt,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Rt.length>0){if(O&&G){let j=Ft(Rt[0]);e.texStorage2D(n.TEXTURE_2D,tt,$,j.width,j.height)}for(let j=0,gt=Rt.length;j<gt;j++)mt=Rt[j],O?W&&e.texSubImage2D(n.TEXTURE_2D,j,0,0,Nt,Kt,mt):e.texImage2D(n.TEXTURE_2D,j,$,Nt,Kt,mt);T.generateMipmaps=!1}else if(O){if(G){let j=Ft(pt);e.texStorage2D(n.TEXTURE_2D,tt,$,j.width,j.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Nt,Kt,pt)}else e.texImage2D(n.TEXTURE_2D,0,$,Nt,Kt,pt);S(T)&&T.mipmapsAutoUpdate===!0&&v(vt),Dt.__version=It.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function $t(F,T,et){if(T.image.length!==6)return;let vt=oe(F,T),ft=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+et);let It=i.get(ft);if(ft.version!==It.__version||vt===!0){e.activeTexture(n.TEXTURE0+et);let Dt=Le.getPrimaries(Le.workingColorSpace),dt=T.colorSpace===er?null:Le.getPrimaries(T.colorSpace),pt=T.colorSpace===er||Dt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let Nt=T.isCompressedTexture||T.image[0].isCompressedTexture,Kt=T.image[0]&&T.image[0].isDataTexture,$=[];for(let Tt=0;Tt<6;Tt++)!Nt&&!Kt?$[Tt]=y(T.image[Tt],!0,s.maxCubemapSize):$[Tt]=Kt?T.image[Tt].image:T.image[Tt],$[Tt]=yt(T,$[Tt]);let mt=$[0],Rt=r.convert(T.format,T.colorSpace),O=r.convert(T.type),G=M(T.internalFormat,Rt,O,T.normalized,T.colorSpace),W=T.isVideoTexture!==!0,tt=It.__version===void 0||vt===!0,j=ft.dataReady,gt=b(T,mt);Jt(n.TEXTURE_CUBE_MAP,T);let xt;if(T.isDepthTexture){if(G=m(T.format===Os,T.type),tt)if(W)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,G,mt.width,mt.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,mt.width,mt.height,0,Rt,O,null)}else if(Nt){W&&tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,G,mt.width,mt.height);for(let Tt=0;Tt<6;Tt++){xt=$[Tt].mipmaps;for(let Bt=0;Bt<xt.length;Bt++){let ve=xt[Bt];T.format!==ps?Rt!==null?W?j&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt,0,0,ve.width,ve.height,Rt,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt,G,ve.width,ve.height,0,ve.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt,0,0,ve.width,ve.height,Rt,O,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt,G,ve.width,ve.height,0,Rt,O,ve.data)}}}else{if(xt=T.mipmaps,W&&tt){xt.length>0&&gt++;let Tt=Ft($[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,gt,G,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Kt){W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,$[Tt].width,$[Tt].height,Rt,O,$[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,$[Tt].width,$[Tt].height,0,Rt,O,$[Tt].data);for(let Bt=0;Bt<xt.length;Bt++){let Qe=xt[Bt].image[Tt].image;W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt+1,0,0,Qe.width,Qe.height,Rt,O,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt+1,G,Qe.width,Qe.height,0,Rt,O,Qe.data)}}else{W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Rt,O,$[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,G,Rt,O,$[Tt]);for(let Bt=0;Bt<xt.length;Bt++){let ve=xt[Bt];W?j&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt+1,0,0,Rt,O,ve.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,Bt+1,G,Rt,O,ve.image[Tt])}}}S(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),It.__version=ft.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function Ot(F,T,et,vt,ft,It){let Dt=r.convert(et.format,et.colorSpace),dt=r.convert(et.type),pt=M(et.internalFormat,Dt,dt,et.normalized,et.colorSpace),Nt=i.get(T),Kt=i.get(et);if(Kt.__renderTarget=T,!Nt.__hasExternalTextures){let $=Math.max(1,T.width>>It),mt=Math.max(1,T.height>>It);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,It,pt,$,mt,T.depth,0,Dt,dt,null):e.texImage2D(ft,It,pt,$,mt,0,Dt,dt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,ft,Kt.__webglTexture,0,At(T)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,ft,Kt.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(F,T,et){if(n.bindRenderbuffer(n.RENDERBUFFER,F),T.depthBuffer){let vt=T.depthTexture,ft=vt&&vt.isDepthTexture?vt.type:null,It=m(T.stencilBuffer,ft),Dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;lt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),It,T.width,T.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),It,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,It,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Dt,n.RENDERBUFFER,F)}else{let vt=T.textures;for(let ft=0;ft<vt.length;ft++){let It=vt[ft],Dt=r.convert(It.format,It.colorSpace),dt=r.convert(It.type),pt=M(It.internalFormat,Dt,dt,It.normalized,It.colorSpace);lt(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,At(T),pt,T.width,T.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,At(T),pt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,pt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(F,T,et){let vt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=i.get(T.depthTexture);ft.__renderTarget=T;let It=vt?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||It.width!==T.width||It.height!==T.height)&&(It.width=T.width,It.height=T.height,T.depthTexture.needsUpdate=!0),vt?rt(T.depthTexture,0):it(T.depthTexture,0);let Dt=ft.__webglTexture,dt=At(T),pt=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Nt=T.depthTexture.format===Os?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ls)lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else if(T.depthTexture.format===Os)lt(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Nt,pt,Dt,0,dt):n.framebufferTexture2D(n.FRAMEBUFFER,Nt,pt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(F){let T=i.get(F),et=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){let vt=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),vt){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,vt.removeEventListener("dispose",ft)};vt.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=vt}if(F.depthTexture&&!T.__autoAllocateDepthBuffer)if(et)for(let vt=0;vt<6;vt++)Wt(T.__webglFramebuffer[vt],F,vt);else F.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],F,0):Wt(T.__webglFramebuffer,F,0);else if(et){T.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[vt]),T.__webglDepthbuffer[vt]===void 0)T.__webglDepthbuffer[vt]=n.createRenderbuffer(),le(T.__webglDepthbuffer[vt],F,!1);else{let ft=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,It)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),le(T.__webglDepthbuffer,F,!1);else{let ft=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(F,T,et){let vt=i.get(F);T!==void 0&&Ot(vt.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&Qt(F)}function Se(F){let T=F.texture,et=i.get(F),vt=i.get(T);F.addEventListener("dispose",z),L(F);let ft=F.textures,It=F.isWebGLCubeRenderTarget===!0,Dt=ft.length>1;if(Dt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=T.version,o.memory.textures++),It){et.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){et.__webglFramebuffer[dt]=[];for(let pt=0;pt<T.mipmaps.length;pt++)et.__webglFramebuffer[dt][pt]=n.createFramebuffer()}else et.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){et.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)et.__webglFramebuffer[dt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Dt)for(let dt=0,pt=ft.length;dt<pt;dt++){let Nt=i.get(ft[dt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&lt(F)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let dt=0;dt<ft.length;dt++){let pt=ft[dt];et.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[dt]);let Nt=r.convert(pt.format,pt.colorSpace),Kt=r.convert(pt.type),$=M(pt.internalFormat,Nt,Kt,pt.normalized,pt.colorSpace,F.isXRRenderTarget===!0),mt=At(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,mt,$,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,et.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),le(et.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(et.__webglFramebuffer[dt][pt],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,pt);else Ot(et.__webglFramebuffer[dt],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);S(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let dt=0,pt=ft.length;dt<pt;dt++){let Nt=ft[dt],Kt=i.get(Nt),$=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&($=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,Kt.__webglTexture),Jt($,Nt),Ot(et.__webglFramebuffer,F,Nt,n.COLOR_ATTACHMENT0+dt,$,0),S(Nt)&&v($)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(dt=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(dt,vt.__webglTexture),Jt(dt,T),T.mipmaps.length>0)for(let pt=0;pt<T.mipmaps.length;pt++)Ot(et.__webglFramebuffer[pt],F,T,n.COLOR_ATTACHMENT0,dt,pt);else Ot(et.__webglFramebuffer,F,T,n.COLOR_ATTACHMENT0,dt,0);S(T)?v(dt):T.mipmaps.length>0&&n.texParameteri(dt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&Qt(F)}function P(F){let T=F.textures;for(let et=0,vt=T.length;et<vt;et++){let ft=T[et];if(S(ft)&&ft.mipmapsAutoUpdate===!0){let It=E(F),Dt=i.get(ft).__webglTexture;e.bindTexture(It,Dt),v(It),e.unbindTexture()}}}let Mt=[];function at(F){if(F.samples>0){if(lt(F)===!1){let T=F.textures,et=F.width,vt=F.height,ft=n.COLOR_BUFFER_BIT,It=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Dt=i.get(F),dt=T.length>1;if(dt)for(let Nt=0;Nt<T.length;Nt++)e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<T.length;Nt++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),dt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let Kt=i.get(T[Nt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Kt,0)}n.blitFramebuffer(0,0,et,vt,0,0,et,vt,ft,n.NEAREST),l===!0&&(Mt.length=0,Mt.push(n.COLOR_ATTACHMENT0+Nt),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&Mt.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let Nt=0;Nt<T.length;Nt++){e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let Kt=i.get(T[Nt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Nt,n.TEXTURE_2D,Kt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let T=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function At(F){return Math.min(s.maxSamples,F.samples)}function lt(F){let T=i.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function kt(F){let T=o.render.frame;h.get(F)!==T&&(h.set(F,T),F.update())}function yt(F,T){let et=F.colorSpace,vt=F.format,ft=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||et!==Al&&et!==er&&(Le.getTransfer(et)===Xe?(vt!==ps||ft!==Ui)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):de("WebGLTextures: Unsupported texture color space:",et)),T}function Ft(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=H,this.getTextureUnits=U,this.setTextureUnits=Y,this.setTexture2D=it,this.setTexture2DArray=ut,this.setTexture3D=St,this.setTextureCube=rt,this.rebindTextures=be,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=at,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=lt,this.dispose=J}function JT(n,t){function e(i,s=er){let r,o=Le.getTransfer(s);if(i===Ui)return n.UNSIGNED_BYTE;if(i===Ou)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Bu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$p)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===qp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Wp)return n.BYTE;if(i===Xp)return n.SHORT;if(i===Ea)return n.UNSIGNED_SHORT;if(i===Fu)return n.INT;if(i===ds)return n.UNSIGNED_INT;if(i===Si)return n.FLOAT;if(i===zn)return n.HALF_FLOAT;if(i===Yp)return n.ALPHA;if(i===Zp)return n.RGB;if(i===ps)return n.RGBA;if(i===Ls)return n.DEPTH_COMPONENT;if(i===Os)return n.DEPTH_STENCIL;if(i===ku)return n.RED;if(i===zu)return n.RED_INTEGER;if(i===Hr)return n.RG;if(i===Hu)return n.RG_INTEGER;if(i===Gu)return n.RGBA_INTEGER;if(i===dc||i===pc||i===mc||i===gc)if(o===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===dc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===dc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===pc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===mc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Vu||i===Wu||i===Xu||i===$u)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Vu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$u)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qu||i===Yu||i===Zu||i===Ju||i===Ku||i===xc||i===ju)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===qu||i===Yu)return o===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ju)return r.COMPRESSED_R11_EAC;if(i===Ku)return r.COMPRESSED_SIGNED_R11_EAC;if(i===xc)return r.COMPRESSED_RG11_EAC;if(i===ju)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qu||i===tf||i===ef||i===nf||i===sf||i===rf||i===of||i===af||i===lf||i===cf||i===hf||i===uf||i===ff||i===df)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Qu)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ef)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===nf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===of)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===af)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===cf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uf)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ff)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===df)return o===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pf||i===mf||i===gf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===pf)return o===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xf||i===_f||i===_c||i===yf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===xf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_f)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===_o?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var KT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jT=`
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

}`,_m=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ol(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Zn({vertexShader:KT,fragmentShader:jT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new Un(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ym=class extends Ds{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,p=null,u=null,d=null,_=typeof XRWebGLBinding<"u",g=new _m,x={},y=e.getContextAttributes(),S=null,v=null,E=[],M=[],m=new bt,b=null,L=null,R=new hi;R.viewport=new rn;let D=new hi;D.viewport=new rn;let z=[R,D],k=new Nu,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let it=E[q];return it===void 0&&(it=new da,E[q]=it),it.getTargetRaySpace()},this.getControllerGrip=function(q){let it=E[q];return it===void 0&&(it=new da,E[q]=it),it.getGripSpace()},this.getHand=function(q){let it=E[q];return it===void 0&&(it=new da,E[q]=it),it.getHandSpace()};function nt(q){let it=M.indexOf(q.inputSource);if(it===-1)return;let ut=E[it];ut!==void 0&&(ut.update(q.inputSource,q.frame,c||o),ut.dispatchEvent({type:q.type,data:q.inputSource}))}function A(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",C);for(let q=0;q<E.length;q++){let it=M[q];it!==null&&(M[q]=null,E[q].disconnect(it))}V=null,J=null,g.reset();for(let q in x)delete x[q];if(t.setRenderTarget(S),u=null,p=null,f=null,s=null,v=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),L!==null){let q=L.camera;q.fov=L.fov,q.zoom=L.zoom,q.updateProjectionMatrix(),L=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,i.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",A),s.addEventListener("inputsourceschange",C),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ut=null,St=null,rt=null;y.depth&&(rt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ut=y.stencil?Os:Ls,St=y.stencil?_o:ds);let Et={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};f=this.getBinding(),p=f.createProjectionLayer(Et),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),v=new wn(p.textureWidth,p.textureHeight,{format:ps,type:Ui,depthTexture:new Ks(p.textureWidth,p.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,ut),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let ut={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,ut),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new wn(u.framebufferWidth,u.framebufferHeight,{format:ps,type:Ui,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(q){for(let it=0;it<q.removed.length;it++){let ut=q.removed[it],St=M.indexOf(ut);St>=0&&(M[St]=null,E[St].disconnect(ut))}for(let it=0;it<q.added.length;it++){let ut=q.added[it],St=M.indexOf(ut);if(St===-1){for(let Et=0;Et<E.length;Et++)if(Et>=M.length){M.push(ut),St=Et;break}else if(M[Et]===null){M[Et]=ut,St=Et;break}if(St===-1)break}let rt=E[St];rt&&rt.connect(ut)}}function B(q,it){it===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(it.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let it=q.near,ut=q.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),k.near=D.near=R.near=it,k.far=D.far=R.far=ut,(V!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),V=k.near,J=k.far),k.layers.mask=q.layers.mask|6,R.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let St=q.parent,rt=k.cameras;B(k,St);for(let Et=0;Et<rt.length;Et++)B(rt[Et],St);k.projectionMatrix.copy(R.projectionMatrix),k.projectionMatrixInverse.copy(R.projectionMatrixInverse),L===null&&q.isPerspectiveCamera&&(L={camera:q,fov:q.fov,zoom:q.zoom}),H(q,k,St)};function H(q,it,ut){ut===null?q.matrix.copy(it.matrixWorld):(q.matrix.copy(ut.matrixWorld),q.matrix.invert(),q.matrix.multiply(it.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(it.projectionMatrix),q.projectionMatrixInverse.copy(it.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=so*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(k)},this.getCameraTexture=function(q){return x[q]};let U=null;function Y(q,it){if(h=it.getViewerPose(c||o),d=it,h!==null){let ut=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let St=!1;ut.length!==k.cameras.length&&(k.cameras.length=0,St=!0);for(let zt=0;zt<ut.length;zt++){let Jt=ut[zt],oe=null;if(u!==null)oe=u.getViewport(Jt);else{let Lt=f.getViewSubImage(p,Jt);oe=Lt.viewport,zt===0&&(t.setRenderTargetTextures(v,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(v))}let _t=z[zt];_t===void 0&&(_t=new hi,_t.layers.enable(zt),_t.viewport=new rn,z[zt]=_t),_t.matrix.fromArray(Jt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Jt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(oe.x,oe.y,oe.width,oe.height),zt===0&&(k.matrix.copy(_t.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),St===!0&&k.cameras.push(_t)}let rt=s.enabledFeatures;if(rt&&rt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=i.getBinding();let zt=f.getDepthInformation(ut[0]);zt&&zt.isValid&&zt.texture&&g.init(zt,s.renderState)}if(rt&&rt.includes("camera-access")&&_){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<ut.length;zt++){let Jt=ut[zt].camera;if(Jt){let oe=x[Jt];oe||(oe=new Ol,x[Jt]=oe);let _t=f.getCameraImage(Jt);oe.sourceTexture=_t}}}}for(let ut=0;ut<E.length;ut++){let St=M[ut],rt=E[ut];St!==null&&rt!==void 0&&rt.update(St,it,c||o)}U&&U(q,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),d=null}let Z=new g_;Z.setAnimationLoop(Y),this.setAnimationLoop=function(q){U=q},this.dispose=function(){}}},QT=new He,T_=new _e;T_.set(-1,0,0,0,1,0,0,0,1);function t2(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,rm(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,y,S,v){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),f(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),p(g,x),x.isMeshPhysicalMaterial&&u(g,x,v)):x.isMeshMatcapMaterial?(r(g,x),d(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,y,S):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Bn&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Bn&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let y=t.get(x),S=y.envMap,v=y.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(QT.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(T_),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,y,S){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*y,g.scale.value=S*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function f(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function p(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,y){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Bn&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function d(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let y=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function e2(n,t,e,i){let s={},r={};function o(y,S){let v=S.program;i.uniformBlockBinding(y,v,s[y.id])}function a(y,S){let v=s[y.id];v===void 0&&(d(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",g));let E=S.program;i.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let S=n.createBuffer(),v=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,E),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=s[y.id],v=y.uniforms,E=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,m=v.length;M<m;M++){let b=v[M];if(Array.isArray(b))for(let L=0,R=b.length;L<R;L++)h(b[L],M,L,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,S,v,E){if(p(y,S,v,E)===!0){let M=y.__offset,m=y.value;if(Array.isArray(m)){let b=0;for(let L=0;L<m.length;L++){let R=m[L],D=_(R,!0);f(R,y.__data,b),b+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,y.__data)}}function f(y,S,v){typeof y=="number"||typeof y=="boolean"?S[v]=y:y.isMatrix3?(S[v]=y.elements[0],S[v+1]=y.elements[1],S[v+2]=y.elements[2],S[v+3]=0,S[v+4]=y.elements[3],S[v+5]=y.elements[4],S[v+6]=y.elements[5],S[v+7]=0,S[v+8]=y.elements[6],S[v+9]=y.elements[7],S[v+10]=y.elements[8],S[v+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-v),v):y.toArray(S,v)}function p(y,S,v,E){let M=y.value,m=S+"_"+v;if(Array.isArray(M)){E[m]===void 0&&(E[m]=[]);let b=E[m],L=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(L=!0);return L}return u(M,E,m)}function u(y,S,v){if(S[v]===void 0)return typeof y=="number"||typeof y=="boolean"?S[v]=y:ArrayBuffer.isView(y)?S[v]=y.slice():S[v]=y.clone(),!0;{let E=S[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return S[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function d(y){let S=y.uniforms,v=0,E=16;for(let m=0,b=S.length;m<b;m++){let L=Array.isArray(S[m])?S[m]:[S[m]];for(let R=0,D=L.length;R<D;R++){let z=L[R],k=Array.isArray(z.value)?z.value:[z.value],V=Array.isArray(S[m])||Array.isArray(z.value),J=v;for(let A=0,C=k.length;A<C;A++){let B=k[A],H=_(B,V),U=v%E,Y=U%H.boundary,Z=U+Y;v+=Y,Z!==0&&E-Z<H.storage&&(v+=E-Z),A===0&&(J=v),v+=H.storage}let nt=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new nt((v-J)/Float32Array.BYTES_PER_ELEMENT),z.__offset=J}}let M=v%E;return M>0&&(v+=E-M),y.__size=v,y.__cache={},this}function _(y,S){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function g(y){let S=y.target;S.removeEventListener("dispose",g),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function x(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:x}}var n2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bs=null;function i2(){return Bs===null&&(Bs=new Nl(n2,16,16,Hr,zn),Bs.name="DFG_LUT",Bs.minFilter=vi,Bs.magFilter=vi,Bs.wrapS=Is,Bs.wrapT=Is,Bs.generateMipmaps=!1,Bs.needsUpdate=!0),Bs}var Ef=class{constructor(t={}){let{canvas:e=Ox(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:u=Ui}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=o;let _=u,g=new Set([Gu,Hu,zu]),x=new Set([Ui,ds,Ea,_o,Ou,Bu]),y=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,m=[],b=[],L=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,z=null,k=null,V=null,J=null;this._outputColorSpace=Cn;let nt=0,A=0,C=null,B=-1,H=null,U=new rn,Y=new rn,Z=null,q=new wt(0),it=0,ut=e.width,St=e.height,rt=1,Et=null,Vt=null,zt=new rn(0,0,ut,St),Jt=new rn(0,0,ut,St),oe=!1,_t=new Ir,Lt=new du,Pt=!1,$t=!1,Ot=new He,le=new X,Wt=new rn,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Se(){return C===null?rt:1}let P=i;function Mt(I,Q){return e.getContext(I,Q)}let at,At,lt,kt,yt,Ft,F,T,et,vt,ft,It,Dt,dt,pt,Nt,Kt,$,mt,Rt,O,G,W;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",xt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){let Q="webgl2";if(P=Mt(Q,I),P===null)throw Mt(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(I){throw e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),de("WebGLRenderer: "+I.message),I}function tt(){at=new pE(P),at.init(),O=new JT(P,at),At=new iE(P,at,t,O),lt=new YT(P,at),At.reversedDepthBuffer&&p&&lt.buffers.depth.setReversed(!0),k=P.createFramebuffer(),V=P.createFramebuffer(),J=P.createFramebuffer(),kt=new xE(P),yt=new NT,Ft=new ZT(P,at,lt,yt,At,O,kt),F=new dE(R),T=new gb(P),G=new eE(P,T),et=new mE(P,T,kt,G),vt=new yE(P,et,T,G,kt),$=new _E(P,At,Ft),pt=new sE(yt),ft=new DT(R,F,at,At,G,pt),It=new t2(R,yt),Dt=new FT,dt=new GT(at),Kt=new tE(R,F,lt,vt,d,l),Nt=new qT(R,vt,At),W=new e2(P,kt,At,lt),mt=new nE(P,at,kt),Rt=new gE(P,at,kt),kt.programs=ft.programs,R.capabilities=At,R.extensions=at,R.properties=yt,R.renderLists=Dt,R.shadowMap=Nt,R.state=lt,R.info=kt}_!==Ui&&(L=new ME(_,e.width,e.height,a,s,r));let j=new ym(R,P);this.xr=j,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let I=at.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=at.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return rt},this.setPixelRatio=function(I){I===void 0||I===rt||(rt=I,this.setSize(ut,St,!1))},this.getSize=function(I){return I.set(ut,St)},this.setSize=function(I,Q,ct=!0){if(j.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ut=I,St=Q,e.width=Math.floor(I*rt),e.height=Math.floor(Q*rt),ct===!0&&(e.style.width=I+"px",e.style.height=Q+"px"),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.getDrawingBufferSize=function(I){return I.set(ut*rt,St*rt).floor()},this.setDrawingBufferSize=function(I,Q,ct){ut=I,St=Q,rt=ct,e.width=Math.floor(I*ct),e.height=Math.floor(Q*ct),L!==null&&L.setSize(e.width,e.height),this.setViewport(0,0,I,Q)},this.setEffects=function(I){if(_===Ui){de("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let Q=0;Q<I.length;Q++)if(I[Q].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(U)},this.getViewport=function(I){return I.copy(zt)},this.setViewport=function(I,Q,ct,st){I.isVector4?zt.set(I.x,I.y,I.z,I.w):zt.set(I,Q,ct,st),lt.viewport(U.copy(zt).multiplyScalar(Se()).round())},this.getScissor=function(I){return I.copy(Jt)},this.setScissor=function(I,Q,ct,st){I.isVector4?Jt.set(I.x,I.y,I.z,I.w):Jt.set(I,Q,ct,st),lt.scissor(Y.copy(Jt).multiplyScalar(Se()).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(I){lt.setScissorTest(oe=I)},this.setOpaqueSort=function(I){Et=I},this.setTransparentSort=function(I){Vt=I},this.getClearColor=function(I){return I.copy(Kt.getClearColor())},this.setClearColor=function(){Kt.setClearColor(...arguments)},this.getClearAlpha=function(){return Kt.getClearAlpha()},this.setClearAlpha=function(){Kt.setClearAlpha(...arguments)},this.clear=function(I=!0,Q=!0,ct=!0){let st=0;if(I){let ot=!1;if(C!==null){let Ht=C.texture.format;ot=g.has(Ht)}if(ot){let Ht=C.texture.type,ee=x.has(Ht),Gt=Kt.getClearColor(),Yt=Kt.getClearAlpha(),ce=Gt.r,xe=Gt.g,Ue=Gt.b;ee?(y[0]=ce,y[1]=xe,y[2]=Ue,y[3]=Yt,P.clearBufferuiv(P.COLOR,0,y)):(S[0]=ce,S[1]=xe,S[2]=Ue,S[3]=Yt,P.clearBufferiv(P.COLOR,0,S))}else st|=P.COLOR_BUFFER_BIT}Q&&(st|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&P.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),z=I},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",xt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),L!==null&&L.dispose(),Kt.dispose(),Dt.dispose(),dt.dispose(),Ft.dispose(),yt.dispose(),F.dispose(),vt.dispose(),et.dispose(),G.dispose(),W.dispose(),ft.dispose(),j.dispose(),j.removeEventListener("sessionstart",si),j.removeEventListener("sessionend",ri),he.stop()};function gt(I){I.preventDefault(),Il("WebGLRenderer: Context Lost."),D=!0}function xt(){Il("WebGLRenderer: Context Restored."),D=!1;let I=kt.autoReset,Q=Nt.enabled,ct=Nt.autoUpdate,st=Nt.needsUpdate,ot=Nt.type;tt(),kt.autoReset=I,Nt.enabled=Q,Nt.autoUpdate=ct,Nt.needsUpdate=st,Nt.type=ot}function Tt(I){de("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){let Q=I.target;Q.removeEventListener("dispose",Bt),ve(Q)}function ve(I){Qe(I),yt.remove(I)}function Qe(I){let Q=yt.get(I).programs;Q!==void 0&&(Q.forEach(function(ct){ft.releaseProgram(ct)}),(I.isShaderMaterial||I.isNodeMaterial)&&ft.releaseShaderCache(I))}this.renderBufferDirect=function(I,Q,ct,st,ot,Ht){Q===null&&(Q=Qt);let ee=ot.isMesh&&ot.matrixWorld.determinantAffine()<0,Gt=Jd(I,Q,ct,st,ot);lt.setMaterial(st,ee);let Yt=ct.index,ce=1;if(st.wireframe===!0){if(Yt=et.getWireframeAttribute(ct),Yt===void 0)return;ce=2}let xe=ct.drawRange,Ue=ct.attributes.position,se=xe.start*ce,Pe=(xe.start+xe.count)*ce;Ht!==null&&(se=Math.max(se,Ht.start*ce),Pe=Math.min(Pe,(Ht.start+Ht.count)*ce)),Yt!==null?(se=Math.max(se,0),Pe=Math.min(Pe,Yt.count)):Ue!=null&&(se=Math.max(se,0),Pe=Math.min(Pe,Ue.count));let Sn=Pe-se;if(Sn<0||Sn===1/0)return;G.setup(ot,st,Gt,ct,Yt);let hn,sn=mt;if(Yt!==null&&(hn=T.get(Yt),sn=Rt,sn.setIndex(hn)),ot.isMesh)st.wireframe===!0?(lt.setLineWidth(st.wireframeLinewidth*Se()),sn.setMode(P.LINES)):sn.setMode(P.TRIANGLES);else if(ot.isLine){let oi=st.linewidth;oi===void 0&&(oi=1),lt.setLineWidth(oi*Se()),ot.isLineSegments?sn.setMode(P.LINES):ot.isLineLoop?sn.setMode(P.LINE_LOOP):sn.setMode(P.LINE_STRIP)}else ot.isPoints?sn.setMode(P.POINTS):ot.isSprite&&sn.setMode(P.TRIANGLES);if(ot.isBatchedMesh)if(at.get("WEBGL_multi_draw"))sn.renderMultiDraw(ot._multiDrawStarts,ot._multiDrawCounts,ot._multiDrawCount);else{let oi=ot._multiDrawStarts,ne=ot._multiDrawCounts,_i=ot._multiDrawCount,qe=Yt?T.get(Yt).bytesPerElement:1,Kr=yt.get(st).currentProgram.getUniforms();for(let ai=0;ai<_i;ai++)Kr.setValue(P,"_gl_DrawID",ai),sn.render(oi[ai]/qe,ne[ai])}else if(ot.isInstancedMesh)sn.renderInstances(se,Sn,ot.count);else if(ct.isInstancedBufferGeometry){let oi=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ne=Math.min(ct.instanceCount,oi);sn.renderInstances(se,Sn,ne)}else sn.render(se,Sn)};function ti(I,Q,ct,st){z!==null&&I.isNodeMaterial&&z.setObject(st,I),Pt===!0&&pt.setState(I,ct,!1),I.transparent===!0&&I.side===Ge&&I.forceSinglePass===!1?(I.side=Bn,I.needsUpdate=!0,Ii(I,Q,st),I.side=Br,I.needsUpdate=!0,Ii(I,Q,st),I.side=Ge):Ii(I,Q,st)}this.compile=function(I,Q,ct=null){ct===null&&(ct=I),z!==null&&z.renderStart(I,Q,ct),M=dt.get(ct),M.init(Q),b.push(M),ct.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(M.pushLight(ot),ot.castShadow&&M.pushShadow(ot))}),I!==ct&&I.traverseVisible(function(ot){ot.isLight&&ot.layers.test(Q.layers)&&(M.pushLight(ot),ot.castShadow&&M.pushShadow(ot))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),$t=this.localClippingEnabled,Pt=pt.init(this.clippingPlanes,$t),Pt===!0&&pt.setGlobalState(this.clippingPlanes,Q),z!==null&&Nt.render(M.state.shadowsArray,ct,Q);let st=new Set;return I.traverse(function(ot){if(!(ot.isMesh||ot.isPoints||ot.isLine||ot.isSprite))return;let Ht=ot.material;if(Ht)if(Array.isArray(Ht))for(let ee=0;ee<Ht.length;ee++){let Gt=Ht[ee];ti(Gt,ct,Q,ot),st.add(Gt)}else ti(Ht,ct,Q,ot),st.add(Ht)}),M=b.pop(),z!==null&&z.renderEnd(),st},this.compileAsync=function(I,Q,ct=null){let st=this.compile(I,Q,ct);return new Promise(ot=>{function Ht(){if(st.forEach(function(ee){let Yt=yt.get(ee).currentProgram;(Yt===void 0||Yt.isReady())&&st.delete(ee)}),st.size===0){ot(I);return}setTimeout(Ht,10)}at.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Bi=null;function Ci(I){Bi&&Bi(I)}function si(){he.stop()}function ri(){he.start()}let he=new g_;he.setAnimationLoop(Ci),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(I){Bi=I,j.setAnimationLoop(I),I===null?he.stop():he.start()},j.addEventListener("sessionstart",si),j.addEventListener("sessionend",ri),this.render=function(I,Q){if(Q!==void 0&&Q.isCamera!==!0){de("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;z!==null&&z.renderStart(I,Q);let ct=j.enabled===!0&&j.isPresenting===!0,st=L!==null&&(C===null||ct)&&L.begin(R,C);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(Q),Q=j.getCamera()),I.isScene===!0&&I.onBeforeRender(R,I,Q,C),M=dt.get(I,b.length),M.init(Q),M.state.textureUnits=Ft.getTextureUnits(),b.push(M),Ot.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),Q.isArrayCamera?Lt.setFromArrayCamera(Q):_t.setFromProjectionMatrix(Ot,ji,Q.reversedDepth),$t=this.localClippingEnabled,Pt=pt.init(this.clippingPlanes,$t),E=Dt.get(I,m.length),E.init(),m.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let ee=R.xr.getDepthSensingMesh();ee!==null&&ge(ee,Q,-1/0,R.sortObjects)}ge(I,Q,0,R.sortObjects),E.finish(),z!==null&&z.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(Et,Vt),be=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,be&&Kt.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),Pt===!0&&pt.beginShadows();let ot=M.state.shadowsArray;if(Nt.render(ot,I,Q),Pt===!0&&pt.endShadows(),(st&&L.hasRenderPass())===!1){let ee=E.opaque,Gt=E.transmissive;if(M.setupLights(),Q.isArrayCamera){let Yt=Q.cameras;if(Gt.length>0)for(let ce=0,xe=Yt.length;ce<xe;ce++){let Ue=Yt[ce];cn(ee,Gt,I,Ue)}be&&Kt.render(I);for(let ce=0,xe=Yt.length;ce<xe;ce++){let Ue=Yt[ce];ln(E,I,Ue,Ue.viewport)}}else Gt.length>0&&cn(ee,Gt,I,Q),be&&Kt.render(I),ln(E,I,Q)}C!==null&&A===0&&(Ft.updateMultisampleRenderTarget(C),Ft.updateRenderTargetMipmap(C)),st&&L.end(R),I.isScene===!0&&I.onAfterRender(R,I,Q),G.resetDefaultState(),B=-1,H=null,b.pop(),b.length>0?(M=b[b.length-1],Ft.setTextureUnits(M.state.textureUnits),Pt===!0&&pt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,z!==null&&z.renderEnd()};function ge(I,Q,ct,st){if(I.visible===!1)return;if(I.layers.test(Q.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(Q);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let ee=Q.isArrayCamera?Lt:_t;if(!I.frustumCulled||I.intersectsFrustum(ee)){st&&Wt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Ot);let Gt=vt.update(I),Yt=I.material;Yt.visible&&E.push(I,Gt,Yt,ct,Wt.z,null,Q)}}else if(I.isMesh||I.isLine||I.isPoints){let ee=Q.isArrayCamera?Lt:_t;if(!I.frustumCulled||I.intersectsFrustum(ee)){let Gt=vt.update(I),Yt=I.material;if(st&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Wt.copy(I.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Wt.copy(Gt.boundingSphere.center)),Wt.applyMatrix4(I.matrixWorld).applyMatrix4(Ot)),Array.isArray(Yt)){let ce=Gt.groups;for(let xe=0,Ue=ce.length;xe<Ue;xe++){let se=ce[xe],Pe=Yt[se.materialIndex];Pe&&Pe.visible&&E.push(I,Gt,Pe,ct,Wt.z,se,Q)}}else Yt.visible&&E.push(I,Gt,Yt,ct,Wt.z,null,Q)}}}let Ht=I.children;for(let ee=0,Gt=Ht.length;ee<Gt;ee++)ge(Ht[ee],Q,ct,st)}function ln(I,Q,ct,st){let{opaque:ot,transmissive:Ht,transparent:ee}=I;M.setupLightsView(ct),Pt===!0&&pt.setGlobalState(R.clippingPlanes,ct),st&&lt.viewport(U.copy(st)),ot.length>0&&gn(ot,Q,ct),Ht.length>0&&gn(Ht,Q,ct),ee.length>0&&gn(ee,Q,ct),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function cn(I,Q,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let se=at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new wn(1,1,{generateMipmaps:!0,type:se?zn:Ui,minFilter:xo,samples:Math.max(4,At.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let Ht=M.state.transmissionRenderTarget[st.id],ee=st.viewport||U;Ht.setSize(ee.z*R.transmissionResolutionScale,ee.w*R.transmissionResolutionScale);let Gt=R.getRenderTarget(),Yt=R.getActiveCubeFace(),ce=R.getActiveMipmapLevel();R.setRenderTarget(Ht),R.getClearColor(q),it=R.getClearAlpha(),it<1&&R.setClearColor(16777215,.5),R.clear(),be&&Kt.render(ct);let xe=R.toneMapping;R.toneMapping=Fs;let Ue=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),Pt===!0&&pt.setGlobalState(R.clippingPlanes,st),gn(I,ct,st),Ft.updateMultisampleRenderTarget(Ht),Ft.updateRenderTargetMipmap(Ht),at.has("WEBGL_multisampled_render_to_texture")===!1){let se=!1;for(let Pe=0,Sn=Q.length;Pe<Sn;Pe++){let hn=Q[Pe],{object:sn,geometry:oi,material:ne,group:_i}=hn;if(ne.side===Ge&&sn.layers.test(st.layers)){let qe=ne.side;ne.side=Bn,ne.needsUpdate=!0,bn(sn,ct,st,oi,ne,_i),ne.side=qe,ne.needsUpdate=!0,se=!0}}se===!0&&(Ft.updateMultisampleRenderTarget(Ht),Ft.updateRenderTargetMipmap(Ht))}R.setRenderTarget(Gt,Yt,ce),R.setClearColor(q,it),Ue!==void 0&&(st.viewport=Ue),R.toneMapping=xe}function gn(I,Q,ct){let st=Q.isScene===!0?Q.overrideMaterial:null;for(let ot=0,Ht=I.length;ot<Ht;ot++){let ee=I[ot],{object:Gt,geometry:Yt,group:ce}=ee,xe=ee.material;xe.allowOverride===!0&&st!==null&&(xe=st),Gt.layers.test(ct.layers)&&bn(Gt,Q,ct,Yt,xe,ce)}}function bn(I,Q,ct,st,ot,Ht){z!==null&&ot.isNodeMaterial&&z.setObject(I,ot),I.onBeforeRender(R,Q,ct,st,ot,Ht),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ot.onBeforeRender(R,Q,ct,st,I,Ht),ot.transparent===!0&&ot.side===Ge&&ot.forceSinglePass===!1?(ot.side=Bn,ot.needsUpdate=!0,R.renderBufferDirect(ct,Q,st,ot,I,Ht),ot.side=Br,ot.needsUpdate=!0,R.renderBufferDirect(ct,Q,st,ot,I,Ht),ot.side=Ge):R.renderBufferDirect(ct,Q,st,ot,I,Ht),I.onAfterRender(R,Q,ct,st,ot,Ht)}function Dn(I){let Q=0;for(let ct of I)ct.texture!==null&&Q++;return Q}function Ii(I,Q,ct){Q.isScene!==!0&&(Q=Qt);let st=yt.get(I),ot=M.state.lights,Ht=M.state.shadowsArray,ee=ot.state.version,Gt=ft.getParameters(I,ot.state,Ht,Q,ct,M.state.lightProbeGridArray),Yt=ft.getProgramCacheKey(Gt),ce=st.programs;st.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?Q.environment:null,st.fog=Q.fog;let xe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;st.envMap=F.get(I.envMap||st.environment,xe),st.envMapRotation=st.environment!==null&&I.envMap===null?Q.environmentRotation:I.envMapRotation,ce===void 0&&(I.addEventListener("dispose",Bt),ce=new Map,st.programs=ce,st.programVariants=new Map);let Ue=ce.get(Yt);if(Ue!==void 0){if(st.currentProgram===Ue&&st.lightsStateVersion===ee)return Vo(I,Gt),Ue}else Gt.uniforms=ft.getUniforms(I),z!==null&&I.isNodeMaterial&&z.build(I,ct,Gt),I.onBeforeCompile(Gt,R),Ue=ft.acquireProgram(Gt,Yt),ce.set(Yt,Ue),st.uniforms=Gt.uniforms;let se=st.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(se.clippingPlanes=pt.uniform),Vo(I,Gt),st.needsLights=k1(I),st.lightsStateVersion=ee,st.needsLights&&(se.ambientLightColor.value=ot.state.ambient,se.sunLights.value=ot.state.sun,se.sunLightShadows.value=ot.state.sunShadow,se.directionalLights.value=ot.state.directional,se.directionalLightShadows.value=ot.state.directionalShadow,se.spotLights.value=ot.state.spot,se.spotLightShadows.value=ot.state.spotShadow,se.rectAreaLights.value=ot.state.rectArea,se.ltc_1.value=ot.state.rectAreaLTC1,se.ltc_2.value=ot.state.rectAreaLTC2,se.pointLights.value=ot.state.point,se.pointLightShadows.value=ot.state.pointShadow,se.hemisphereLights.value=ot.state.hemi,se.sunShadowMatrix.value=ot.state.sunShadowMatrix,se.sunShadowCascade.value=ot.state.sunShadowCascade,se.directionalShadowMatrix.value=ot.state.directionalShadowMatrix,se.spotLightMatrix.value=ot.state.spotLightMatrix,se.spotLightMap.value=ot.state.spotLightMap,se.pointShadowMatrix.value=ot.state.pointShadowMatrix),st.numLightProbeGrids=Dn(M.state.lightProbeGridArray),st.currentProgram=Ue,st.uniformsList=null,Ue}function ei(I,Q,ct,st,ot){let Ht=yt.get(I),ee=Ht.currentProgram.id+","+st+","+ot,Gt=Ht.programVariants.get(ee);return Gt===void 0?(Gt=Ii(I,Q,ct),Ht.programVariants.set(ee,Gt)):(Ht.currentProgram=Gt,Ht.uniformsList=null,Ht.outputColorSpace=st,Ht.toneMapping=ot),Gt}function Ts(I){if(I.uniformsList===null){let Q=I.currentProgram.getUniforms();I.uniformsList=Ra.seqWithValue(Q.seq,I.uniforms)}return I.uniformsList}function Vo(I,Q){let ct=yt.get(I);ct.outputColorSpace=Q.outputColorSpace,ct.batching=Q.batching,ct.batchingColor=Q.batchingColor,ct.instancing=Q.instancing,ct.instancingColor=Q.instancingColor,ct.instancingMorph=Q.instancingMorph,ct.skinning=Q.skinning,ct.morphTargets=Q.morphTargets,ct.morphNormals=Q.morphNormals,ct.morphColors=Q.morphColors,ct.morphTargetsCount=Q.morphTargetsCount,ct.numClippingPlanes=Q.numClippingPlanes,ct.numIntersection=Q.numClipIntersection,ct.vertexAlphas=Q.vertexAlphas,ct.vertexTangents=Q.vertexTangents,ct.toneMapping=Q.toneMapping}function Jd(I,Q,ct,st,ot){Q.isScene!==!0&&(Q=Qt),Ft.resetTextureUnits();let Ht=Q.fog,ee=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?Q.environment:null,Gt=C===null?R.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Le.workingColorSpace,Yt=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,ce=F.get(st.envMap||ee,Yt),xe=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Ue=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),se=!!ct.morphAttributes.position,Pe=!!ct.morphAttributes.normal,Sn=!!ct.morphAttributes.color,hn=Fs;st.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(hn=R.toneMapping);let sn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,oi=sn!==void 0?sn.length:0,ne=yt.get(st),_i=M.state.lights;if(Pt===!0&&($t===!0||I!==H)){let un=I===H&&st.id===B;pt.setState(st,I,un)}let qe=!1,Kr=!1;st.version===ne.__version?ne.needsLights&&ne.lightsStateVersion!==_i.state.version||ot.isBatchedMesh&&ne.batching===!1||!ot.isBatchedMesh&&ne.batching===!0||ot.isBatchedMesh&&ne.batchingColor===!0&&ot._colorsTexture===null||ot.isBatchedMesh&&ne.batchingColor===!1&&ot._colorsTexture!==null||ot.isInstancedMesh&&ne.instancing===!1||!ot.isInstancedMesh&&ne.instancing===!0||ot.isSkinnedMesh&&ne.skinning===!1||!ot.isSkinnedMesh&&ne.skinning===!0||ot.isInstancedMesh&&ne.instancingColor===!0&&ot.instanceColor===null||ot.isInstancedMesh&&ne.instancingColor===!1&&ot.instanceColor!==null||ot.isInstancedMesh&&ne.instancingMorph===!0&&ot.morphTexture===null||ot.isInstancedMesh&&ne.instancingMorph===!1&&ot.morphTexture!==null||ne.envMap!==ce||st.fog===!0&&ne.fog!==Ht||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==pt.numPlanes||ne.numIntersection!==pt.numIntersection)||ne.vertexAlphas!==xe||ne.vertexTangents!==Ue||ne.morphTargets!==se||ne.morphNormals!==Pe||ne.morphColors!==Sn||ne.morphTargetsCount!==oi||ne.numLightProbeGrids!==Dn(M.state.lightProbeGridArray)?qe=!0:(ne.outputColorSpace!==Gt||ne.toneMapping!==hn)&&(Kr=!0):(qe=!0,ne.__version=st.version);let ai=ne.currentProgram;(qe===!0||Kr===!0)&&(ai=Kr===!0?ei(st,Q,ot,Gt,hn):Ii(st,Q,ot),z&&st.isNodeMaterial&&z.onUpdateProgram(st,ai,ne));let xh=!1,Sr=!1,jr=!1,ze=ai.getUniforms(),qn=ne.uniforms;if(lt.useProgram(ai.program)&&(xh=!0,Sr=!0,jr=!0),st.id!==B&&(B=st.id,Sr=!0),xh||H!==I){lt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),ze.setValue(P,"projectionMatrix",I.projectionMatrix),ze.setValue(P,"viewMatrix",I.matrixWorldInverse);let Nn=ze.map.cameraPosition;Nn!==void 0&&Nn.setValue(P,le.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&ze.setValue(P,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(P,"isOrthographic",I.isOrthographicCamera===!0),H!==I&&(H=I,Sr=!0,jr=!0)}if(ne.needsLights&&(_i.state.sunShadowMap.length>0&&ze.setValue(P,"sunShadowMap",_i.state.sunShadowMap,Ft),_i.state.directionalShadowMap.length>0&&ze.setValue(P,"directionalShadowMap",_i.state.directionalShadowMap,Ft),_i.state.spotShadowMap.length>0&&ze.setValue(P,"spotShadowMap",_i.state.spotShadowMap,Ft),_i.state.pointShadowMap.length>0&&ze.setValue(P,"pointShadowMap",_i.state.pointShadowMap,Ft)),ot.isSkinnedMesh){ze.setOptional(P,ot,"bindMatrix"),ze.setOptional(P,ot,"bindMatrixInverse");let un=ot.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),ze.setValue(P,"boneTexture",un.boneTexture,Ft))}ot.isBatchedMesh&&(ze.setOptional(P,ot,"batchingTexture"),ze.setValue(P,"batchingTexture",ot._matricesTexture,Ft),ze.setOptional(P,ot,"batchingIdTexture"),ze.setValue(P,"batchingIdTexture",ot._indirectTexture,Ft),ze.setOptional(P,ot,"batchingColorTexture"),ot._colorsTexture!==null&&ze.setValue(P,"batchingColorTexture",ot._colorsTexture,Ft));let os=ct.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&$.update(ot,ct,ai),(Sr||ne.receiveShadow!==ot.receiveShadow)&&(ne.receiveShadow=ot.receiveShadow,ze.setValue(P,"receiveShadow",ot.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&Q.environment!==null&&(qn.envMapIntensity.value=Q.environmentIntensity),qn.dfgLUT!==void 0&&(qn.dfgLUT.value=i2()),Sr){if(ze.setValue(P,"toneMappingExposure",R.toneMappingExposure),ne.needsLights&&B1(qn,jr),Ht&&st.fog===!0&&It.refreshFogUniforms(qn,Ht),It.refreshMaterialUniforms(qn,st,rt,St,M.state.transmissionRenderTarget[I.id]),ne.needsLights&&ne.numLightProbeGrids>0){let un=v,Nn=0;for(let As of M.state.lightProbeGridArray)As.texture!==null&&(un.textures[Nn]=As.texture,un.min[Nn]=As.boundingBox.min,un.max[Nn]=As.boundingBox.max,un.resolution[Nn]=As.resolution,un.intensity[Nn]=As.intensity,Nn++);for(let As in un)un[As].length=Nn;qn.probesSH.value=un.textures,qn.probesMin.value=un.min,qn.probesMax.value=un.max,qn.probesResolution.value=un.resolution,qn.probesIntensity.value=un.intensity}Ra.upload(P,Ts(ne),qn,Ft)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(Ra.upload(P,Ts(ne),qn,Ft),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(P,"center",ot.center),ze.setValue(P,"modelViewMatrix",ot.modelViewMatrix),ze.setValue(P,"normalMatrix",ot.normalMatrix),ze.setValue(P,"modelMatrix",ot.matrixWorld),st.uniformsGroups!==void 0){let un=st.uniformsGroups;for(let Nn=0,As=un.length;Nn<As;Nn++){let pg=un[Nn];W.update(pg,ai),W.bind(pg,ai)}}return ai}function B1(I,Q){I.ambientLightColor.needsUpdate=Q,I.sunLights.needsUpdate=Q,I.sunLightShadows.needsUpdate=Q,I.directionalLights.needsUpdate=Q,I.directionalLightShadows.needsUpdate=Q,I.pointLights.needsUpdate=Q,I.pointLightShadows.needsUpdate=Q,I.spotLights.needsUpdate=Q,I.spotLightShadows.needsUpdate=Q,I.rectAreaLights.needsUpdate=Q,I.hemisphereLights.needsUpdate=Q}function k1(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return nt},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,Q,ct){let st=yt.get(I);st.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),yt.get(I.texture).__webglTexture=Q,yt.get(I.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,Q){let ct=yt.get(I);ct.__webglFramebuffer=Q,ct.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(I,Q=0,ct=0){C=I,nt=Q,A=ct;let st=null,ot=!1,Ht=!1;if(I){let Gt=yt.get(I);if(Gt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(P.FRAMEBUFFER,Gt.__webglFramebuffer),U.copy(I.viewport),Y.copy(I.scissor),Z=I.scissorTest,lt.viewport(U),lt.scissor(Y),lt.setScissorTest(Z),B=-1;return}else if(Gt.__webglFramebuffer===void 0)Ft.setupRenderTarget(I);else if(Gt.__hasExternalTextures)Ft.rebindTextures(I,yt.get(I.texture).__webglTexture,yt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let xe=I.depthTexture;if(Gt.__boundDepthTexture!==xe){if(xe!==null&&yt.has(xe)&&(I.width!==xe.image.width||I.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(I)}}let Yt=I.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ht=!0);let ce=yt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(ce[Q])?st=ce[Q][ct]:st=ce[Q],ot=!0):I.samples>0&&Ft.useMultisampledRTT(I)===!1?st=yt.get(I).__webglMultisampledFramebuffer:Array.isArray(ce)?st=ce[ct]:st=ce,U.copy(I.viewport),Y.copy(I.scissor),Z=I.scissorTest}else U.copy(zt).multiplyScalar(rt).round(),Y.copy(Jt).multiplyScalar(rt).round(),Z=oe;if(ct!==0&&(st=k),lt.bindFramebuffer(P.FRAMEBUFFER,st)&&lt.drawBuffers(I,st),lt.viewport(U),lt.scissor(Y),lt.setScissorTest(Z),ot){let Gt=yt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Gt.__webglTexture,ct)}else if(Ht){let Gt=Q;for(let Yt=0;Yt<I.textures.length;Yt++){let ce=yt.get(I.textures[Yt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Yt,ce.__webglTexture,ct,Gt)}}else if(I!==null&&ct!==0){let Gt=yt.get(I.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gt.__webglTexture,ct)}B=-1};function dg(I){let Q=yt.get(I);return(Q.__readFormat!==I.format||Q.__readType!==I.type)&&(Q.__readFormat=I.format,Q.__readType=I.type,Q.__formatReadable=At.textureFormatReadable(I.format),Q.__typeReadable=At.textureTypeReadable(I.type)),Q}this.readRenderTargetPixels=function(I,Q,ct,st,ot,Ht,ee,Gt=0){if(!(I&&I.isWebGLRenderTarget)){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ee!==void 0&&(Yt=Yt[ee]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let ce=lt.getBoundFramebuffer(P.READ_FRAMEBUFFER);lt.bindFramebuffer(P.READ_FRAMEBUFFER,Yt);try{let xe=I.textures[Gt],Ue=xe.format,se=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Gt);let Pe=dg(xe);if(Pe.__formatReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pe.__typeReadable===!1){de("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=I.width-st&&ct>=0&&ct<=I.height-ot&&P.readPixels(Q,ct,st,ot,O.convert(Ue),O.convert(se),Ht)}finally{lt.bindFramebuffer(P.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(I,Q,ct,st,ot,Ht,ee,Gt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=yt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&ee!==void 0&&(Yt=Yt[ee]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(Q>=0&&Q<=I.width-st&&ct>=0&&ct<=I.height-ot){let ce=lt.getBoundFramebuffer(P.READ_FRAMEBUFFER);lt.bindFramebuffer(P.READ_FRAMEBUFFER,Yt);let xe=I.textures[Gt],Ue=xe.format,se=xe.type;I.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Gt);let Pe=dg(xe);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Sn=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Sn),P.bufferData(P.PIXEL_PACK_BUFFER,Ht.byteLength,P.STREAM_READ),P.readPixels(Q,ct,st,ot,O.convert(Ue),O.convert(se),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(P.READ_FRAMEBUFFER,ce);let hn=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kx(P,hn,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Sn),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ht),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Sn),P.deleteSync(hn),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,Q=null,ct=0){let st=Math.pow(2,-ct),ot=Math.floor(I.image.width*st),Ht=Math.floor(I.image.height*st),ee=Q!==null?Q.x:0,Gt=Q!==null?Q.y:0;Ft.setTexture2D(I,0),lt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,ct,0,0,ee,Gt,ot,Ht),lt.unbindTexture()},this.copyTextureToTexture=function(I,Q,ct=null,st=null,ot=0,Ht=0){let ee,Gt,Yt,ce,xe,Ue,se,Pe,Sn,hn=I.isCompressedTexture?I.mipmaps[Ht]:I.image;if(ct!==null)ee=ct.max.x-ct.min.x,Gt=ct.max.y-ct.min.y,Yt=ct.isBox3?ct.max.z-ct.min.z:1,ce=ct.min.x,xe=ct.min.y,Ue=ct.isBox3?ct.min.z:0;else{let ze=Math.pow(2,-ot);ee=Math.floor(I.width*ze),Gt=Math.floor(I.height*ze),I.isDataArrayTexture?Yt=hn.depth:I.isData3DTexture?Yt=Math.floor(hn.depth*ze):Yt=1,ce=0,xe=0,Ue=0}st!==null?(se=st.x,Pe=st.y,Sn=st.z):(se=0,Pe=0,Sn=0);let sn=O.convert(Q.format),oi=O.convert(Q.type),ne;Q.isData3DTexture?(Ft.setTexture3D(Q,0),ne=P.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(Ft.setTexture2DArray(Q,0),ne=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(Q,0),ne=P.TEXTURE_2D),lt.activeTexture(P.TEXTURE0),lt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,Q.flipY),lt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),lt.pixelStorei(P.UNPACK_ALIGNMENT,Q.unpackAlignment);let _i=lt.getParameter(P.UNPACK_ROW_LENGTH),qe=lt.getParameter(P.UNPACK_IMAGE_HEIGHT),Kr=lt.getParameter(P.UNPACK_SKIP_PIXELS),ai=lt.getParameter(P.UNPACK_SKIP_ROWS),xh=lt.getParameter(P.UNPACK_SKIP_IMAGES);lt.pixelStorei(P.UNPACK_ROW_LENGTH,hn.width),lt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,hn.height),lt.pixelStorei(P.UNPACK_SKIP_PIXELS,ce),lt.pixelStorei(P.UNPACK_SKIP_ROWS,xe),lt.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue);let Sr=I.isDataArrayTexture||I.isData3DTexture,jr=Q.isDataArrayTexture||Q.isData3DTexture;if(I.isDepthTexture){let ze=yt.get(I),qn=yt.get(Q),os=yt.get(ze.__renderTarget),un=yt.get(qn.__renderTarget);lt.bindFramebuffer(P.READ_FRAMEBUFFER,os.__webglFramebuffer),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,un.__webglFramebuffer);for(let Nn=0;Nn<Yt;Nn++)Sr&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(I).__webglTexture,ot,Ue+Nn),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yt.get(Q).__webglTexture,Ht,Sn+Nn)),P.blitFramebuffer(ce,xe,ce+ee,xe+Gt,se,Pe,se+ee,Pe+Gt,P.DEPTH_BUFFER_BIT,P.NEAREST);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(ot!==0||I.isRenderTargetTexture||yt.has(I)){let ze=yt.get(I),qn=yt.get(Q);lt.bindFramebuffer(P.READ_FRAMEBUFFER,V),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,J);for(let os=0;os<Yt;os++)Sr?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ze.__webglTexture,ot,Ue+os):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ze.__webglTexture,ot),jr?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,qn.__webglTexture,Ht,Sn+os):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,qn.__webglTexture,Ht),ot!==0?P.blitFramebuffer(ce,xe,ce+ee,xe+Gt,se,Pe,se+ee,Pe+Gt,P.COLOR_BUFFER_BIT,P.NEAREST):jr?P.copyTexSubImage3D(ne,Ht,se,Pe,Sn+os,ce,xe,ee,Gt):P.copyTexSubImage2D(ne,Ht,se,Pe,ce,xe,ee,Gt);lt.bindFramebuffer(P.READ_FRAMEBUFFER,null),lt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else jr?I.isDataTexture||I.isData3DTexture?P.texSubImage3D(ne,Ht,se,Pe,Sn,ee,Gt,Yt,sn,oi,hn.data):Q.isCompressedArrayTexture?P.compressedTexSubImage3D(ne,Ht,se,Pe,Sn,hn.width,hn.height,Yt,sn,hn.data):P.texSubImage3D(ne,Ht,se,Pe,Sn,ee,Gt,Yt,sn,oi,hn):I.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ht,se,Pe,ee,Gt,sn,oi,hn.data):I.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ht,se,Pe,hn.width,hn.height,sn,hn.data):P.texSubImage2D(P.TEXTURE_2D,Ht,se,Pe,ee,Gt,sn,oi,hn);lt.pixelStorei(P.UNPACK_ROW_LENGTH,_i),lt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,qe),lt.pixelStorei(P.UNPACK_SKIP_PIXELS,Kr),lt.pixelStorei(P.UNPACK_SKIP_ROWS,ai),lt.pixelStorei(P.UNPACK_SKIP_IMAGES,xh),Ht===0&&Q.generateMipmaps===!0&&Q.mipmapsAutoUpdate===!0&&P.generateMipmap(ne),lt.unbindTexture()},this.initRenderTarget=function(I){yt.get(I).__webglFramebuffer===void 0&&Ft.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ft.setTextureCube(I,0):I.isData3DTexture?Ft.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ft.setTexture2DArray(I,0):Ft.setTexture2D(I,0),lt.unbindTexture()},this.resetState=function(){nt=0,A=0,C=null,lt.reset(),G.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Xi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var N=n=>document.querySelector(n),Ct=(n,t,e)=>Math.max(t,Math.min(e,n)),De=(n,t,e)=>n+(t-n)*e,Oe=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),ht={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},vm=new Map;function Rf(n,t){let e=n+JSON.stringify(t||{});return vm.has(e)||vm.set(e,new fi({color:n,flatShading:!0,...t})),vm.get(e)}function mi(n,t,e,i,s=0,r=0,o=0,a){let l=new te(new En(n,t,e),Rf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function A_(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var R_=n=>{let t=new fs(n);return t.colorSpace=Cn,new we({map:t})},C_="#10141c",I_="#ffffff";function La(n,t,e,i=C_,s=I_){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),A_(r.getContext("2d"),0,0,r.height,n,i,s),new te(new Un(t,e),R_(r))}function Cf(n){let t=new te(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function P_(){let n=new Map,t=[];return{sign(e,i,s,r=C_,o=I_){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new te(new Un(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())A_(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=R_(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function en(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function pn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Mm=null;function es(){if(Mm)return Mm;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Mm=new fs(n)}function Gr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Me;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],p=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(f.attributes[d]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[d].length!==n[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(e){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let d=0;d<u.count;++d)f.push(u.getX(d)+h);h+=n[p].attributes.position.count}l.setIndex(f)}for(let h in r){let f=L_(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][p]);let d=L_(u);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(d)}}}return l}function L_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Si:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new tn(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let p=0,u=h.count;p<u;p++)for(let d=0;d<e;d++){let _=h.getComponent(p,d);a.setComponent(p+f,d,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var s2=new Float64Array(1),aI=new Int32Array(s2.buffer);var ns={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},N_=6,bm=20,D_=1.31,r2=-20,o2=36;function a2(n){let t=0,e=0;for(let i of n){for(let s of ns[i].turn||[])t+=s;for(let s of ns[i].climb||[])e+=s}return{h:t,y:e}}function Da(n,t){if(n.length>=bm)return"The track is as long as it can be.";let{h:e,y:i}=a2([...n,t]);return e>D_?"The road points as far left as it can. Turn right first.":e<-D_?"The road points as far right as it can. Turn left first.":i>o2?"That is as high as the road goes. Add a drop first.":i<r2?"That is as low as the road goes. Add a climb first.":""}function ms(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(Da(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var Sc=(n,t,e)=>`made-${n}${t}${e.join("")}`;function If(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=ns[o].turn?.[a]||0,i+=ns[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function Pf(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&ns[r].has||Da(t,r)||t.push(r)}return t}var Be={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},F_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},l2={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},c2={ramps:0,tunnels:0},Em=n=>n==="lesson"?l2:n==="made"?c2:F_[n],Vn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],h2={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},u2={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function Tm(n){let t=u2[n]||"rain",e=Be[n],i=h2[t],s=e.dim?.6:1,r=(o,a)=>new wt(o).lerp(new wt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new wt(o).lerp(new wt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new wt(e.ground).lerp(new wt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var Sm=n=>new wt(n).lerp(new wt(791860),.78).getHex(),Am=n=>({...n,hills:n.hills.map(Sm),peak:n.peak&&{...n.peak,color:Sm(n.peak.color),top:n.peak.glow?n.peak.top:Sm(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),vo=n=>n.storm?Tm(n.place):n.night?Am(Be[n.place]):Be[n.place],O_="2027-01-08",wm=9;function f2(n){let t=Math.round((Date.parse(n)-Date.parse(O_))/864e5),e=Math.floor(t/wm),i=r=>{let o=en(pn("places "+r)),a=Object.keys(Be).slice(0,wm),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%wm]}function ss(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Vn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=ms(n);if(i){let S=en(pn(n+"name")),v=Object.keys(Be)[i.place],[E,M]=Be[v].names,m=b=>b[Math.floor(S()*b.length)];return{name:`${m(E)} ${m(M)}`,place:v,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=O_&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=en(pn(n))(),l=Object.keys(Be).slice(0,s?3:o?9:7),c=r?f2(n):l[Math.floor(a*l.length)],h=en(pn(n+"name")),[f,p]=Be[c].names,u=S=>S[Math.floor(h()*S.length)],d=`${u(f)} ${u(p)}`,_=Object.keys(F_),g=s?"classic":_[Math.floor(h()*_.length)],x=!s&&h()<.2,y=r&&!x&&en(pn(n+"night"))()<.25;return{name:d,place:c,layout:g,old:s,mirror:!1,storm:x,night:y,base:n}}function re(n){return Gr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new wt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);return a.setAttribute("color",new tn(h,3)),a}))}var jt=(n,t,e,i=7)=>new ni(n,t,e,i),Ve=(n,t,e=8)=>new Nr(n,t,e),Ut=(n,t,e)=>new En(n,t,e),Fi=(n,t=0)=>new ts(n,t),sr=(n,t)=>{let e=new Fn(n,10,5);return e.scale(1,t/n*2,1),e},U_=(n,t,e,i)=>{let s=new Nr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},d2=(n,t,e)=>{let i=new Di([new bt(-n/2,0),new bt(n/2,0),new bt(0,t)]),s=new js(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},p2=()=>{let n=new Di([new bt(-2.1,0),new bt(.2,0),new bt(.2,5.6)]),t=new js(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},zs=new we({vertexColors:!0}),is=n=>{let t=re(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Lf={woods:()=>[re([[jt(.3,.45,2),7030572,0,1],[Ve(2.7,3.6),2256956,0,3.3],[Ve(2.1,3.2),2918471,0,4.9],[Ve(1.4,2.6),4629589,0,6.4]]),re([[jt(.28,.4,2.6),7030572,0,1.3],[new ts(2.1,0),6989882,0,3.9],[new ts(1.5,0),9223234,1.1,4.8],[new ts(1.3,0),5216828,-1.2,3.4]]),re([[new Yn(1.5),9147012,0,.6]])],desert:()=>[re([[jt(.55,.65,5,8),4160850,0,2.5],[new Fn(.55,8,4),4160850,0,5],[jt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[jt(.36,.36,1.8),4951388,1.6,3.2],[new Fn(.36,7,4),4951388,1.6,4.1],[jt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[jt(.33,.33,1.3),4951388,-1.35,3.8]]),re([[jt(1.9,2.4,3.2,7),11558975,0,1.6],[jt(1.4,1.75,2.2,7),12875082,.2,4.2],[jt(1.1,1.3,.7,7),9324084,.2,5.6]]),re([[new Yn(1.6),11888703,0,.5],[new Yn(.8),13206614,1.7,.2]])],highlands:()=>[re([[jt(.25,.35,1.4),5917252,0,.7],[Ve(2.2,4.2,7),3036240,0,3],[Ve(1.6,3.2,7),3893344,0,4.9],[Ve(.95,2,7),15922943,0,6.2]]),re([[Ve(2.6,4.6,5),7831708,0,2.3],[Ve(1.15,2,5),16054271,0,3.75]]),re([[new Yn(1.7),9410476,0,.6],[new Yn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([jt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([U_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[re([...n,...t,[Fi(.26),7031340,e(6)-.3,7.45,.2],[Fi(.26),7031340,e(6)+.15,7.4,-.25]]),re([[Fi(1.3,1),5085768,0,.7],[Fi(1,1),7189070,1.1,.5],[Fi(.3),16740241,.3,1.9,.5],[Fi(.26),16765788,1.3,1.4,.3],[Fi(.26),16740241,-.6,1.5,-.6]]),re([[new Yn(1.4),13218956,0,.4],[new Yn(.8),14469538,1.4,.1]])]},city:()=>[re([[Ut(1.8,.8,1.8),5857656,0,.4],[jt(.16,.2,2.4,6),5522236,0,1.9],[Fi(1.35,1),4164188,0,3.8],[Fi(.9,1),5217644,.8,4.5]]),re([[jt(.12,.16,6,6),3817560,0,3],[Ut(.5,3.2,1.5),1448492,0,5.2]]),re([[Ut(3.2,1.1,1.3),5660280,0,.5],[Ut(3.4,.2,1.5),8094882,0,1.1]]),is([[Ut(.6,2.7,.12),16727972,0,5.2,.55],[Ut(.6,2.7,.12),3135743,0,5.2,-.55],[Ut(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[re([[jt(.26,.42,2.8,6),5980216,0,1.4],[Fi(1.9,1),15967936,0,3.9],[Fi(1.4,1),16368597,1.4,4.3,.4],[Fi(1.35,1),15239854,-1.4,3.6,-.3],[Fi(1.1,1),16504803,.1,5.2,-.5]]),re([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[jt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Ve(.55,1.5,4),9420894,t*1.2,i,e],[Ve(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),re([[Ut(1,.3,1),10133664,0,.15],[jt(.2,.26,1.1,6),9080976,0,.8],[Ut(.8,.16,.8),10133664,0,1.4],[Ut(.14,.5,.14),9080976,.27,1.7,.27],[Ut(.14,.5,.14),9080976,-.27,1.7,.27],[Ut(.14,.5,.14),9080976,.27,1.7,-.27],[Ut(.14,.5,.14),9080976,-.27,1.7,-.27],[Ve(.85,.5,4),8225924,0,2.2]]),null,is([[Ut(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[re([[jt(.16,.4,4.6,6),2826790,0,2.3],[jt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[jt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[jt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),re([[jt(.85,.95,4.6,6),4866896,0,2.3],[jt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[jt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[jt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),re([[new Yn(1.5),3813432,0,.5],[new Yn(.75),4865092,1.6,.2]]),null,is([[sr(2.5,.14),16734740,.3,.02],[sr(1.5,.2),16752688,.5,.03]])],moon:()=>[re([[new Yn(1.7),9277854,0,.7],[new Yn(1.05),10725299,1.9,.35,.5],[new Yn(.7),7633030,-1.5,.25,.9]]),re([[Ve(.7,3.4,5),5925532,0,1.6],[Ve(.5,2.3,5),7044272,.8,1,.3,-.35],[Ve(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Yn(.9),7633030,0,.1,.6]]),re([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Ve(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[sr(2.6,.1),5001310,0,.12]]),is([[Ve(.3,1.45,5),8381439,0,2.62],[Ve(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Ve(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[re([[jt(.34,.75,6.4,7),6967094,0,3.2],[Ve(1,1.3,5),5915184,.4,.5,.3],[sr(3.4,1),2323514,0,6.6],[sr(2.6,.9),3117128,.7,7.6,.4],[sr(1.7,.8),5615694,-.4,8.5,-.3],[jt(.05,.05,3,4),5216828,2.2,5,.6],[jt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[jt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),re([[jt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[U_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Ve(.24,.9,5),16734794,0,2.7]]),re([[Ut(1.5,1.1,1.5),10132614,0,.5],[jt(.55,.62,2.6,8),11184527,.1,2.2],[Ut(1.4,.4,1.4),9145976,.1,3.6],[Ut(1.1,.8,.9),9145976,1.8,.3,.5,.3],[sr(.95,.2),6266954,.1,3.82],[sr(.8,.16),6266954,1.8,.72,.5]])]},Df={woods:()=>({solid:re([[jt(2.1,3.3,13,8),15327954,0,6.5],[jt(2.5,2.5,.5,8),8016440,0,12.8],[Ve(2.6,3,8),10829871,0,14.6],[Ut(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ut(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ut(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:re([[jt(3.4,5,10,8),11031866,0,5],[jt(2.2,3,6,8),12875082,0,13],[new Yn(4.2),11558975,.4,19],[jt(4.6,6,8,9),12083778,11,4,-3],[jt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:re([[Ut(9,4,7),8015412,0,2],[Ut(9.2,.5,7.2),6109734,0,4.1],[d2(10.4,3.6,8.6),15922943,0,4.3],[Ut(1.1,3.4,1.1),7171964,2.8,7,-1],[Ut(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:is([[Ut(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ut(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:re([[jt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[jt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[jt(2.3,2.3,.4,12),3095116,0,18.4],[Ve(1.7,1.7,12),13184820,0,21.4]]),glow:is([[jt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:re([[new On(13,.35,6,40),8423592,0,17],[Ut(1,19,1),5857656,-4,8.6,1.6,-.42],[Ut(1,19,1),5857656,4,8.6,1.6,.42],[Ut(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ut(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:is([[new On(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ut(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:re([[Ut(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ut(t,2.4,t),n%2?15852752:15325376,0,e],[Ve(t*1.06,1.3,4),4020840,0,e+1.75],[Ut(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[jt(.1,.16,3,5),14066748,0,18]]),glow:is([0,1,2,3].map(n=>[Ut(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:re([[Ve(4.6,22,6),3090224,0,10.5],[Ve(3.4,14,6),3879484,5.6,6.6,1.5],[Ve(2.8,10,6),2761258,-4.6,4.6,2]]),glow:is([[sr(7.4,.3),16734740,.6,.1,.6],[Ut(.34,7,.3),16742946,.7,5,3.05,.12],[Ut(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:re([[new Fn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[jt(6.3,6.6,1.2,14),9146790,0,.4],[new Fn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[jt(3.8,4,1,12),9146790,9.4,.3,1.5],[jt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Fn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[jt(3,3.2,.9,12),9146790,-8.6,.3,2],[jt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[jt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ut(2.6,.16,.16),10133942,-3,11.5,-6.5],[jt(.25,.35,5,6),10133942,12.6,2.5,-5],[jt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:is([...[-2,-1,0,1,2].map(n=>[Ut(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ut(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ut(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Fi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:re([...[0,1,2,3,4].map(n=>[Ut(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ut(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ut(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ut(4.6,3.4,4.2),10132614,0,16.6],[Ut(5.4,.7,5),11907993,0,18.6],[Ut(1.6,2.4,.3),3095092,0,16.2,2.1],[jt(.5,.7,1.6,7),9145976,-4.6,.9,12],[jt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:is([[Ve(.5,1.3,6),16752688,-4.6,2.3,12],[Ve(.5,1.3,6),16752688,4.6,2.3,12],[Ut(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},B_=()=>re([[Ut(1.6,.7,4.6),16250094,0,.3],[Ut(1.7,.2,4.7),3108804,0,.62],[jt(.07,.09,6.4,5),9071176,0,3.8,.3],[p2(),16777215,0,1]]);function k_(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=en(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new fs(n);r.wrapS=r.wrapT=Rr,r.colorSpace=Cn;let o=Object.assign(new fi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let f=new En(l,c+24,h),p=f.attributes.uv,u=f.attributes.normal;for(let _=0;_<p.count;_++)p.setXY(_,u.getY(_)?.01:p.getX(_)*l/16,u.getY(_)?.01:p.getY(_)*(c+24)/32);f.translate(0,c/2-12,0);let d=_=>is([[Ut(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Ut(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Ut(.3,.35,h+.5),_,l/2+.1,c-.6],[Ut(.3,.35,h+.5),_,-l/2-.1,c-.6],[Ut(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:f,material:o,frames:[16727972,3135743,16763210].map(d)}})}var z_=52,m2=2.4,g2=1.25,x2=130,Cm=n=>Object.assign(n,{userData:{own:!0}}),_2=new wt(1318204),H_=n=>n.lerp(_2,.86),Na=(n,t)=>Cm(new we({map:es(),color:n,transparent:!0,opacity:t,blending:kn,depthWrite:!1,fog:!1}));function Im(n){let t=new tc(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Li(Cm(new bi({map:es(),color:16773590,transparent:!0,blending:kn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var Rm=null;function Nf(n,t){t&&!n.userData.ahead&&(Rm||={geo:new Un(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:Na(16773324,.3)},n.add(n.userData.ahead=new te(Rm.geo,Rm.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function G_(n,t){let e=[],i=t.spokes,s=t.half+m2,r=(y,S,v,E)=>{t.clear(y,S)&&e.push({x:y,z:S,face:Math.atan2(-E,v),lean:0,spin:0,way:0,down:!1})};for(let y of t.rings)for(let S=0,v=Math.round(Math.PI*2*y/z_/2)*2;S<v;S++){let E=(S+.5)/v*Math.PI*2,M=S%2?1:-1,m=Math.sin(E),b=Math.cos(E);i.every(L=>Math.abs(Math.atan2(Math.sin(E-L),Math.cos(E-L)))*y>20)&&r(m*(y+s*M),b*(y+s*M),m*M,b*M)}for(let y of i)for(let S=44,v=0;S<t.ring-20;S+=z_,v++){if(t.rings.some(b=>Math.abs(b-S)<20))continue;let E=v%2?1:-1,M=Math.cos(y)*E,m=-Math.sin(y)*E;r(Math.sin(y)*S+M*s,Math.cos(y)*S+m*s,M,m)}let o=(y,S)=>{let v=new ui(y,S,e.length);return v.frustumCulled=!1,n.add(v),v},a=o(re([[jt(.09,.15,6.4,8),5857914,0,3.2],[Ut(2.3,.12,.12),5857914,-1.1,6.3],[Ut(1,.16,.4),3949398,-2.1,6.27]]),Tn);a.castShadow=!0;let l=o(re([[Ut(.84,.06,.3),16777215,-2.1,6.17]]),Cm(new we({color:t.night?new wt(16765066).multiplyScalar(3):15986658}))),c=new Un(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,Na(16762490,.55)):null,f=new Ye,p=new X,u=new X(0,1,0),d=new Pi;function _(y,S){f.position.set(y.x,0,y.z),f.scale.setScalar(1),d.setFromAxisAngle(u,y.face),f.quaternion.setFromAxisAngle(p.set(Math.cos(y.way),0,-Math.sin(y.way)),y.lean).multiply(d),f.updateMatrix(),a.setMatrixAt(S,f.matrix),a.instanceMatrix.needsUpdate=!0,f.scale.setScalar(y.down?0:1),f.updateMatrix(),l.setMatrixAt(S,f.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(S,f.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(_);let g=t.night?Im(n):null,x=0;return{posts:e,count(){let y=x;return x=0,y},update(y,S){let v=Math.hypot(y.vx,y.vz),E=Math.sin(y.h),M=Math.cos(y.h);e.forEach((m,b)=>{let L=m.x-y.x,R=m.z-y.z,D=Math.abs(L)+Math.abs(R);if(m.down&&m.spin&&(m.spin+=Math.sin(Math.max(.2,m.lean))*9*S,m.lean+=m.spin*S,m.lean>1.53&&(m.lean=1.53,m.spin=m.spin>1.2?-m.spin*.22:0),m.moved=!0),m.down){D>x2*1.4&&(m.down=!1,m.lean=m.spin=0,m.moved=!0);return}if(D>4||v<2||y.y>5)return;let z=Math.max(-1.2,Math.min(1.2,L*E+R*M));Math.hypot(L-E*z,R-M*z)>g2||(Object.assign(m,{down:!0,moved:!0,way:Math.atan2(y.vx,y.vz),spin:1.6+v*.07}),x++,y.vx*=.985,y.vz*=.985)})},frame(y){e.forEach((S,v)=>{S.moved&&(_(S,v),S.moved=!1)}),g?.frame(y)}}}var pe=8,dn=2,Mo=X,Pm=200,Wn=(n,t)=>n.bank*Ct(t,-pe-1,pe+1),V_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function y2(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=en(7),s=o=>(o+pe)/(pe*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let f=0;f<5;f++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new fs(t);return r.wrapS=r.wrapT=Rr,r.colorSpace=Cn,r}var rr=y2(),bo=new Ni({color:14673132,metalness:.8,roughness:.38,side:Ge}),Tn=new fi({vertexColors:!0,flatShading:!0}),Lm=new we({color:new wt(16767392).multiplyScalar(2.4)});function Dm(n,t){let e=new Fe,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Fn(760,32,40),r=[],o=new wt,[a,l,c]=n.sky.map(_=>new wt(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let g=h.getY(_);g<110?o.lerpColors(c,l,Ct(g/110,0,1)):o.lerpColors(l,a,Ct((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new te(s,i(new we({vertexColors:!0,side:Bn,fog:!1,depthWrite:!1,toneMapped:!0}))));let f=new Mo(190,115,600),p=new Li(i(new bi({map:es(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:kn,depthWrite:!1})));p.position.copy(f),p.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(p);let u=new te(new Dr(30,32),i(new we({color:new wt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(f),u.lookAt(0,0,0),n.storm||e.add(u);for(let _=0;_<(n.clear?0:12);_++){let g=_/12*Math.PI*2+t()*.3,x=560,y=90+t()*150,S=new Li(i(new bi({map:es(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));S.position.set(Math.sin(g)*x,y,Math.cos(g)*x),S.scale.set(160+t()*180,18+t()*30,1),e.add(S)}if(n.stars){let _=[];for(let y=0;y<260;y++){let S=t()*Math.PI*2,v=.25+t()*1.2,E=740;_.push(Math.sin(S)*Math.cos(v)*E,Math.sin(v)*E,Math.cos(S)*Math.cos(v)*E)}let g=new Me;g.setAttribute("position",new Zt(_,3));let x=new Lr(g,i(new Js({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let g=_.getContext("2d"),x=en(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,m=x()*256;for(let b=0;b<9;b++){let L=b/9*6.283,R=14+x()*32;g.lineTo(M+Math.cos(L)*R*1.3,m+Math.sin(L)*R)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,m=x()*256;g.beginPath(),g.moveTo(M,m),g.quadraticCurveTo(M+24,m-10,M+30+x()*44,m+4),g.stroke()}let y=g.createRadialGradient(168,96,30,128,128,128);y.addColorStop(0,"rgba(4,6,16,0)"),y.addColorStop(.62,"rgba(4,6,16,.18)"),y.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=y,g.fillRect(0,0,256,256);let S=new fs(_);S.colorSpace=Cn;let v=new Li(Object.assign(new bi({map:S,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[S]}}));v.position.set(-190,205,610),v.scale.setScalar(150),e.add(v)}if(n.peak){let{x:_,r:g,h:x,color:y,top:S,glow:v}=n.peak,E=.72,M=R=>new wt(R).lerp(c,v?.14:.32),m=(R,D,z,k,V,J=1)=>{let nt=new te(new ni(D,R,k-z,18,1,!0),i(new we({color:v&&J>1?new wt(V).multiplyScalar(J):M(V),fog:!1})));nt.position.set(_,(z+k)/2-45,590),e.add(nt)},b=v?26:8,L=R=>g+(b-g)*(1-(1-R)**1.7);for(let R=0;R<6;R++)m(L(R/6),L((R+1)/6),x*R/6,x*(R+1)/6,!v&&(R+1)/6>E?S:y);if(v){m(b-1,b-5,x-1,x+3,S,2.4);let R=new Li(i(new bi({map:es(),color:S,fog:!1,transparent:!0,opacity:.55,blending:kn,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function d(_,g,x,y){let S=[],v=[],E=[],M=[],b=(k,V,J,nt)=>{S.push(Math.sin(k)*J,V,Math.cos(k)*J),v.push(nt.r,nt.g,nt.b)};for(let k=0;k<84;k++){let V=k/84*Math.PI*2,J=V+Math.PI*2/84*(.7+t()*.3),nt=g*(.3+t()**2*.7)-25;b(V,-70,_,y),b(J,-70,_,y),b(J,nt,_,x),b(V,-70,_,y),b(J,nt,_,x),b(V,nt,_,x);for(let A=0;A<9;A++){let C=V+(J-V)*(.12+t()*.76),B=-20+t()*(nt+14);if(B>nt-5)continue;E.push(Math.sin(C)*(_-3),B,Math.cos(C)*(_-3));let H=new wt(t()<.7?16765066:t()<.5?8378623:16748496);M.push(H.r,H.g,H.b)}}let L=new Me;L.setAttribute("position",new Zt(S,3)),L.setAttribute("color",new Zt(v,3));let R=new te(L,i(new we({vertexColors:!0,fog:!1,side:Ge})));R.frustumCulled=!1,e.add(R);let D=new Me;D.setAttribute("position",new Zt(E,3)),D.setAttribute("color",new Zt(M,3));let z=new Lr(D,i(new Js({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));z.frustumCulled=!1,e.add(z)}return n.hills.forEach((_,g)=>{let x=660-g*55,y=96,S=[],v=[],E=new wt(_).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new wt(16180978).lerp(c,[.35,.2,.05][g]):null,m=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return d(x,m,E,E.clone().lerp(c,.3));for(let D=0;D<y;D++)b.push((D%2?.35+t()*.3:.65+t()*.35)*m*(.75+.25*Math.sin(D*.37+g*2)));for(let D=0;D<y;D++){let z=D/y*Math.PI*2,k=(D+1)/y*Math.PI*2,V=b[D],J=b[(D+1)%y],nt=(U,Y)=>[Math.sin(U)*x,Y,Math.cos(U)*x],A=(U,Y)=>U.forEach((Z,q)=>{S.push(...Z),v.push(Y[q].r,Y[q].g,Y[q].b)}),C=E.clone().lerp(c,.35);A([nt(z,-70),nt(k,-70),nt(k,J-25)],[C,C,E]),A([nt(z,-70),nt(k,J-25),nt(z,V-25)],[C,E,E]);let B=b[(D+y-1)%y],H=k-z;if(M&&V>m*.62&&V>=B&&V>=J){let U=(Y,Z)=>[Math.sin(Y)*(x-2),Z,Math.cos(Y)*(x-2)];A([U(z,V-25),U(z-H*.55,V+(B-V)*.55-25),U(z+H*.55,V+(J-V)*.55-25)],[M,M,M])}}let L=new Me;L.setAttribute("position",new Zt(S,3)),L.setAttribute("color",new Zt(v,3));let R=new te(L,i(new we({vertexColors:!0,fog:!1,side:Ge})));R.frustumCulled=!1,e.add(R)}),e}function v2(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([Lm,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new X;for(let h of i){let f=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();f.deleteAttribute("uv"),f.applyMatrix4(h.matrixWorld);let p=h.material.color,u=f.attributes.position.count,d=new Float32Array(u*3);for(let g=0;g<u;g++)d.set([p.r,p.g,p.b],g*3);f.setAttribute("color",new tn(d,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(f),h.geometry.dispose(),h.removeFromParent()}for(let[h,f]of a){let p=new te(Gr(f),Tn);p.castShadow=!0,h.add(p),f.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let f=t(l.setFromMatrixPosition(h.matrixWorld).z),p=f.id+"|"+h.material.id;c.has(p)||c.set(p,{into:f,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:f,list:p}of c.values())h.add(new te(Gr(p),f)),p.forEach(u=>u.dispose())}function Nm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==rr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function W_(n,t){let e=[new Mo(0,0,-60),new Mo(0,0,0),new Mo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Ct(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Ct(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function X_(n){let{out:t,h:e}=If(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Mo(...r))}var $_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},q_=391;function Y_(n){let{base:t,layout:e,mirror:i,pieces:s}=ss(n);if(s)return X_(s);let r=en(pn(t));for(let o=0;o<q_;o++)r();return $_(W_(r,Em(e)),i)}function Z_(n,t,e){Nm(n,e);let i=new Fe,s=new Fe;i.add(s),n.add(i);let r=new Map,o=(O,G=i)=>{let W=(G===s?"x":"w")+Math.floor(O/Pm);if(!r.has(W)){let tt=new Fe;tt.userData.z=(Math.floor(O/Pm)+.5)*Pm,G.add(tt),r.set(W,tt)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:f,base:p,pieces:u}=ss(t),d=vo(ss(t)),_=Em(c),g=en(pn(p)),x=en(pn(p+"scenery")),y=en(pn(p+"features"));for(let O=0;O<q_;O++)g();let S=Dm(d,x);n.add(S),n.fog=new ro(d.fog,d.haze||.0023);let v=u?X_(u):$_(W_(g,_),f),E=new va(v,!1,"centripetal"),M=Math.floor(E.getLength()/dn),m=[];for(let O=0;O<=M;O++){let G=O/M,W=E.getPointAt(G),tt=E.getTangentAt(G).setY(0).normalize();m.push({pos:W,t:tt,r:new Mo(tt.z,0,-tt.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<M-3;O++)m[O].curve=Oe(Math.atan2(m[O-3].t.x,m[O-3].t.z),Math.atan2(m[O+3].t.x,m[O+3].t.z))/(6*dn);let b=24,L=M-40,R=L-b,D=O=>Math.floor(b+R*O);for(let O=0;O<6&&!_.plain&&!u;O++){let G=D(.08+O*.15+g()*.05);for(let W=G;W<G+30;W++)m[W]&&(m[W].patch=!0)}for(let O=0;O<_.ramps;O++){let G=D(.14+O*.9/_.ramps+g()*.03);for(let W=0;W<8;W++)m[G+W].lift=2.6*(W+1)/8}let z=[],k=O=>{let G=0,W=1/0;return m.forEach((tt,j)=>{let gt=(tt.pos.x-O.x)**2+(tt.pos.z-O.z)**2;gt<W&&(W=gt,G=j)}),G};[...u||""].forEach((O,G)=>{let W=ns[O].has,tt=W&&k(v[2+G*3]),j=W&&k(v[5+G*3]),gt=Math.round((tt+j)/2);if(W==="ramp")for(let xt=0;xt<8;xt++)m[gt+xt].lift=2.6*(xt+1)/8;if(W==="patch")for(let xt=tt+12;xt<j-12;xt++)m[xt].patch=!0;if(W==="tunnel"){z.push({a:tt+14,b:j-12});for(let xt=tt+14;xt<=j-12;xt++)m[xt].tunnel=!0}}),m.forEach(O=>O.y=O.pos.y+O.lift);let V=O=>m.slice(O-12,O+12).every(G=>!G.lift&&!G.tunnel),J=[1,2,3,4].map(O=>{let G=D(O/5)+10;for(let W=0;u&&W<90;W++){if(V(G+W))return G+W;if(V(G-W))return G-W}return G});for(let O=0;O<60&&!h&&z.length<_.tunnels;O++){let G=D(.07+y()*.8),W=G+34+Math.floor(y()*26);if(!(W>L-40||J.some(tt=>tt>G-10&&tt<W+10)||z.some(tt=>G<tt.b+70&&W>tt.a-70))&&!m.slice(G-14,W+20).some(tt=>tt.lift||Math.abs(tt.curve)>.02)){z.push({a:G,b:W});for(let tt=G;tt<=W;tt++)m[tt].tunnel=!0}}let nt=(O,G=0)=>z.some(W=>O>W.a-G&&O<W.b+G),A=[];if(d.river)for(let O=0;O<4;O++){let G=D(.03+O*.24+y()*.05);A.push({from:G,to:Math.min(M-4,G+70+Math.floor(y()*70)),side:y()<.5?1:-1})}let C=(O,G,W)=>W>12&&W<24&&A.some(tt=>tt.side===G&&O>tt.from-3&&O<tt.to+3),B=(O,G)=>O.map((W,tt)=>{let j=0,gt=0;for(let xt=Math.max(0,tt-G);xt<=Math.min(M,tt+G);xt++)j+=O[xt],gt++;return j/gt}),H=B(m.map(O=>O.curve),8).map((O,G)=>m.slice(Math.max(0,G-6),G+12).some(W=>W.lift)||G<b+10?0:Ct(-O*6.5,-.12,.12));B(H,5).forEach((O,G)=>m[G].bank=O);let U=(O,G,W,tt,j,gt,xt,Tt=!0,Bt=0,ve=M)=>{let Qe=[],ti=[],Bi=[],Ci=new wt,si=xt===rr;for(let ge=Bt;ge<ve;ge++){let ln=m[ge],cn=m[ge+1],gn=(ei,Ts,Vo)=>[ei.pos.x+ei.r.x*Ts,(gt&&!(cn.lift<ln.lift)?ei.y:ei.pos.y)+Wn(ei,Ts)+Vo,ei.pos.z+ei.r.z*Ts],bn=[gn(ln,O,W),gn(ln,G,tt),gn(cn,G,tt),gn(ln,O,W),gn(cn,G,tt),gn(cn,O,W)];Ci.set(j(ge));for(let ei of bn)Qe.push(...ei),ti.push(Ci.r,Ci.g,Ci.b);let Dn=ge*dn/(pe*2),Ii=(ge+1)*dn/(pe*2);Bi.push(0,Dn,1,Dn,1,Ii,0,Dn,1,Ii,0,Ii)}let ri=new Me;ri.setAttribute("position",new Zt(Qe,3)),ri.setAttribute("color",new Zt(ti,3)),ri.setAttribute("uv",new Zt(Bi,2)),ri.computeVertexNormals();let he=new te(ri,xt?.isMaterial?xt:Object.assign(new fi({vertexColors:!0,side:Ge,map:si?rr:null}),{userData:{own:!si}}));si&&(he.material.userData.own=!0),he.receiveShadow=Tt,he.frustumCulled=!1,i.add(he)},Y=d.storm==="rain"?Object.assign(new Ni({vertexColors:!0,side:Ge,map:rr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,Z=O=>Y?new wt(O).multiplyScalar(.62):O;U(pe,-pe,0,0,O=>Z(m[O].lift?4033535:m[O].patch?d.patch:d.road),!0,Y||rr),U(.16,-.16,.03,.03,O=>O%6<3&&!m[O].patch&&!m[O].lift?16774872:m[O].patch?d.patch:d.road,!0);for(let O of[-1,1]){let G=(tt,j,gt,xt,Tt,Bt=!0)=>O>0?U(j,tt,xt,gt,Tt,Bt):U(-tt,-j,gt,xt,Tt,Bt);G(pe-.5,pe-.2,.035,.035,tt=>m[tt].patch?d.patch:15922423);let W=tt=>tt%2?16250094:14689836;G(pe-.05,pe+.2,.02,.18,W),G(pe+.2,pe+.62,.18,.18,W),G(pe+.62,pe+.82,.18,0,W),G(pe+.82,pe+1.3,-.02,-.02,()=>3948359),G(pe+1.3,26,-.05,-3,()=>d.ground,!1),G(26,80,-3,-28,()=>d.ground,!1),G(80,130,-28,-52,()=>d.ground,!1);for(let[tt,j]of[[.42,.62],[.74,.94]])U(O*(pe+.98),O*(pe+.98),tt,j,()=>16777215,!0,bo,!1)}let q=d.sea&&Object.assign(new ho({color:d.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),it=new te(new Un(6e3,6e3),q||Rf(d.ground));it.rotation.x=-Math.PI/2,it.position.set(0,d.sea?d.sea.y:-58,1200),it.userData.keep=!0,i.add(it);let ut=O=>Object.assign(new we({color:new wt(d.river.color).multiplyScalar(d.river.glow*O),side:Ge}),{userData:{own:!0}});for(let{from:O,to:G,side:W}of A){let tt=j=>-.05-(j-pe-1.3)/16.7*2.95;U(W*14.5,W*21.5,tt(14.5)+.06,tt(21.5)+.06,()=>16777215,!1,ut(.55),!1,O,G),U(W*16,W*20,tt(16)+.1,tt(20)+.1,()=>16777215,!1,ut(1),!1,O,G)}for(let{a:O,b:G}of z){for(let he of[-1,1])U(he*(pe+.8),he*10.6,.01,.01,()=>4870504,!1,null,!0,O,G);let W=12,tt=[],j=[],gt=new wt,xt=(he,ge,ln,cn,gn,bn=0)=>{let Dn=m[he],Ii=ge/W*Math.PI,ei=Math.cos(Ii)*(ln+bn),Ts=Dn.pos.y+gn+Math.sin(Ii)*(cn+bn);return[Dn.pos.x+Dn.r.x*ei,Ts,Dn.pos.z+Dn.r.z*ei]},Tt=(he,ge,ln,cn,gn)=>{tt.push(...he,...ge,...ln,...he,...ln,...cn),gt.set(gn);for(let bn=0;bn<6;bn++)j.push(gt.r,gt.g,gt.b)},Bt=Array.from({length:G-O+3},()=>Array.from({length:W+1},()=>y()*2.6)),ve=new wt(d.ground).multiplyScalar(d.dim?1.25:.82),Qe=ve.clone().multiplyScalar(.86);for(let he=O;he<G;he+=2)for(let ge=0;ge<W;ge++){let ln=Math.min(G,he+2),cn=he-O,gn=ln-O;Tt(xt(he,ge,10.4,9.5,-1.2),xt(he,ge+1,10.4,9.5,-1.2),xt(ln,ge+1,10.4,9.5,-1.2),xt(ln,ge,10.4,9.5,-1.2),cn/2%6<1?9147832:5857919),Tt(xt(he,ge,16,14.5,-4,Bt[cn][ge]),xt(he,ge+1,16,14.5,-4,Bt[cn][ge+1]),xt(ln,ge+1,16,14.5,-4,Bt[gn][ge+1]),xt(ln,ge,16,14.5,-4,Bt[gn][ge]),(cn/2+ge)%2?ve:Qe)}for(let he of[O,G])for(let ge=0;ge<W;ge++)Tt(xt(he,ge,10.4,9.5,-1.2),xt(he,ge+1,10.4,9.5,-1.2),xt(he,ge+1,16,14.5,-4,Bt[he-O][ge+1]),xt(he,ge,16,14.5,-4,Bt[he-O][ge]),4870248);let ti=new Me;ti.setAttribute("position",new Zt(tt,3)),ti.setAttribute("color",new Zt(j,3)),ti.computeVertexNormals();let Bi=new te(ti,Object.assign(new fi({vertexColors:!0,side:Ge}),{userData:{own:!0}}));Bi.castShadow=!0,i.add(Bi);let Ci=[],si=(he,ge,ln,cn,gn)=>{let bn=(Vo,Jd)=>xt(Vo,Jd,gn,gn-.9,-1.2),Dn=bn(he,ge),Ii=bn(he,cn),ei=bn(ln,cn),Ts=bn(ln,ge);Ci.push(...Dn,...Ii,...ei,...Dn,...ei,...Ts)};for(let he=O;he<G;he+=2)for(let[ge,ln]of[[2.6,2.7],[W-2.7,W-2.6]])si(he,ge,Math.min(G,he+2),ln,10.25);for(let he of[O,G]){let ge=m[he],ln=he===O?-.08:.08;for(let cn=0;cn<W;cn++){let gn=Dn=>(Dn[0]+=ge.t.x*ln,Dn[2]+=ge.t.z*ln,Dn),bn=[xt(he,cn,10.4,9.5,-1.2),xt(he,cn+1,10.4,9.5,-1.2),xt(he,cn+1,10.8,9.9,-1.2),xt(he,cn,10.8,9.9,-1.2)].map(gn);Ci.push(...bn[0],...bn[1],...bn[2],...bn[0],...bn[2],...bn[3])}}let ri=new Me;ri.setAttribute("position",new Zt(Ci,3)),i.add(new te(ri,Object.assign(new we({color:new wt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Ge}),{userData:{own:!0}})))}let St=new Ye,rt=(O,G,W,{parent:tt=i,shadow:j=!1}={})=>{let gt=new Map;for(let xt of W){let Tt=o(xt.v.z,tt);gt.has(Tt)||gt.set(Tt,[]),gt.get(Tt).push(xt)}for(let[xt,Tt]of gt){let Bt=new ui(O,G,Tt.length);Tt.forEach((ve,Qe)=>{St.position.copy(ve.v),St.rotation.set(0,ve.rot||0,0),St.scale.setScalar(ve.sc||1),St.updateMatrix(),Bt.setMatrixAt(Qe,St.matrix)}),Bt.castShadow=j,Bt.computeBoundingSphere(),xt.add(Bt)}},Et=(O,G,W)=>O.pos.y+Wn(O,W*Math.min(G,pe+1))-(G<26?.05+(G-pe-1.3)/16.7*2.95:G<80?3+(G-26)/54*25:28+(G-80)/50*24),Vt=(O,G=pe+5)=>m.every((W,tt)=>tt%4||(W.pos.x-O.x)**2+(W.pos.z-O.z)**2>(W.tunnel?Math.max(G,21):G)**2),zt=O=>!d.sea||O.y>d.sea.y+1.5,Jt=[];for(let O=0;O<M;O+=3)for(let G of[-1,1]){if(g()<.25)continue;let W=13+g()*40,tt=m[O],j=tt.pos.clone().addScaledVector(tt.r,G*W);if(!Vt(j))continue;j.y=Et(tt,W,G);let gt={v:j,sc:.7+g()*.8,rot:g()*7};zt(j)&&!C(O,G,W)&&Jt.push(gt)}let[oe,_t,Lt,Pt,$t]=Lf[l](),Ot=Jt.filter((O,G)=>G%5);rt(oe,Tn,Ot.filter((O,G)=>G%3),{shadow:!0}),rt(_t,Tn,Ot.filter((O,G)=>!(G%3)),{shadow:!0}),rt(Lt,Tn,Jt.filter((O,G)=>!(G%5))),Pt&&rt(Pt,zs,Ot.filter((O,G)=>!(G%3))),$t&&rt($t,zs,Jt.filter((O,G)=>!(G%5)));let le=[];for(let O=0;O<M;O+=2)for(let G of[-1,1]){let W=34+x()*60,tt=m[O],j=tt.pos.clone().addScaledVector(tt.r,G*W).addScaledVector(tt.t,x()*4);if(!Vt(j))continue;j.y=Et(tt,W,G);let gt={v:j,sc:.9+x()*1.1,rot:x()*7};zt(j)&&!d.towers&&le.push(gt)}if(rt(oe,Tn,le.filter((O,G)=>G%3),{parent:s}),rt(_t,Tn,le.filter((O,G)=>!(G%3)),{parent:s}),Pt&&rt(Pt,zs,le.filter((O,G)=>!(G%3)),{parent:s}),d.towers){let O=[[],[],[]],G=tt=>Math.min(...m.map((j,gt)=>gt%3?1/0:Math.hypot(j.pos.x-tt.x,j.pos.z-tt.z))),W=[];for(let tt=4;tt<M;tt+=9)for(let j of[-1,1])for(let gt of[25,48,72]){let xt=m[tt],Tt=gt+y()*9,Bt=xt.pos.clone().addScaledVector(xt.r,j*Tt);if(y()<.12||G(Bt)<21||W.some(Qe=>(Qe.x-Bt.x)**2+(Qe.z-Bt.z)**2<400))continue;Bt.y=Et(xt,Tt,j),W.push(Bt);let ve=gt===25?y()<.75?0:1:Math.floor(y()*3);O[ve].push({v:Bt,rot:Math.atan2(xt.t.x,xt.t.z),tone:Math.floor(y()*3),far:gt>60})}k_().forEach(({geo:tt,material:j,frames:gt},xt)=>{rt(tt,j,O[xt].filter(Tt=>!Tt.far)),rt(tt,j,O[xt].filter(Tt=>Tt.far),{parent:s}),gt.forEach((Tt,Bt)=>rt(Tt,zs,O[xt].filter(ve=>ve.tone===Bt)))})}let Wt=Df[l](),Qt=[];for(let O=0;O<24&&Qt.length<3;O++){let G=D(.06+O%3*.3+y()*.24),W=y()<.5?1:-1,tt=m[G],j=Wt.off+y()*6,gt=tt.pos.clone().addScaledVector(tt.r,W*j);gt.y=Et(tt,j,W)-.6,!(!Vt(gt,Wt.off-12)||!zt(gt)||Qt.some(xt=>xt.v.distanceTo(gt)<250))&&Qt.push({v:gt,rot:Math.atan2(-tt.r.x*W,-tt.r.z*W),sc:Wt.grow||1})}if(rt(Wt.solid,Tn,Qt,{shadow:!0}),Wt.glow&&rt(Wt.glow,zs,Qt),d.sea){let O=[];for(let G=10;G<M;G+=26)for(let W of[-1,1]){let tt=m[G],j=tt.pos.clone().addScaledVector(tt.r,W*(105+y()*90));j.y=d.sea.y;let gt={v:j,rot:y()*7,sc:1.2+y()*1.4};Vt(j,95)&&O.push(gt)}rt(B_(),Tn,O)}let be=[];for(let O=0;O<M;O+=2)for(let G of[-1,1]){let W=pe+2.4+x()*5,tt=m[O],j=tt.pos.clone().addScaledVector(tt.r,G*W).addScaledVector(tt.t,x()*4);j.y=Et(tt,W,G);let gt={v:j,sc:.22+x()*.3,rot:x()*7};!nt(O,3)&&!C(O,G,W)&&be.push(gt)}rt(re([[Ve(.9,1.6,5),d.tuft[0],0,.7],[Ve(.7,1.1,5),d.tuft[1],.7,.5]]),Tn,be,{parent:s});let Se=[],P=[],Mt=[],at=[];for(let O=8;O<M-4;O+=15){if(nt(O,2))continue;let G=m[O],W=O/15%2<1?1:-1,tt=Math.atan2(G.t.x,G.t.z)+(W>0?0:Math.PI),j=G.pos.clone().addScaledVector(G.r,W*(pe+2.1));j.y=G.y-G.lift+Wn(G,W*(pe+1))-.1,Se.push([O,W,3]),at.push([O,W]),P.push({v:j,rot:tt}),Mt.push({v:j.clone().addScaledVector(G.r,-W*1.7).add(new Mo(0,6.35,0)),rot:tt})}if(rt(re([[jt(.1,.16,6.5,6),4870236,0,3.25],[Ut(1.9,.1,.1),4870236,-.9,6.5],[Ut(.66,.12,.36),2895928,-1.7,6.46]]),Tn,P),rt(Ut(.5,.07,.26),Lm,Mt),d.night){let O=[],G=[],W=pe-.6,tt=6;for(let[xt,Tt]of at)for(let Bt=-tt;Bt<tt;Bt++){let ve=m[xt+Bt],Qe=m[xt+Bt+1];if(!ve||!Qe||ve.tunnel||Qe.tunnel)continue;let ti=(si,ri,he)=>{O.push(si.pos.x+si.r.x*ri,(Qe.lift<ve.lift?si.pos.y:si.y)+Wn(si,ri)+.05,si.pos.z+si.r.z*ri),G.push(.5+(ri-Tt*4)/22,he)},Bi=.5+Bt/(tt*2),Ci=.5+(Bt+1)/(tt*2);ti(ve,W,Bi),ti(ve,-W,Bi),ti(Qe,-W,Ci),ti(ve,W,Bi),ti(Qe,-W,Ci),ti(Qe,W,Ci)}let j=new Me;j.setAttribute("position",new Zt(O,3)),j.setAttribute("uv",new Zt(G,2));let gt=new te(j,Na(16762490,.4));gt.material.side=Ge,gt.frustumCulled=!1,gt.userData.moving=!0,i.add(gt)}let At=[];for(let O=0;O<=M;O+=2)for(let G of[-1,1]){let W=m[O],tt=W.pos.clone().addScaledVector(W.r,G*(pe+1.04));tt.y=(O&&m[O-1].lift>W.lift?W.pos.y:W.y)+Wn(W,G*(pe+1))+.42,At.push({v:tt,rot:Math.atan2(W.t.x,W.t.z)})}rt(Ut(.12,1.06,.16),Rf(5660009),At);let lt=P_(),kt=(O,G,W,tt=7.6)=>{let j=m[O],gt=new Fe,xt=pe+1.7;Se.push([O,1,3],[O,-1,3]);for(let Bt of[-xt,xt])mi(.55,tt+3,.55,5857648,Bt,(tt-3)/2,0,gt),mi(1.2,.5,1.2,2764600,Bt,.1,0,gt);for(let Bt of[tt-.2,tt+2.1])mi(xt*2+.55,.22,.3,5857648,0,Bt,.12,gt);for(let Bt=-xt+1.2;Bt<xt-1;Bt+=2.4){let ve=mi(.12,2.6,.12,7634317,Bt,tt+.95,.2,gt);ve.rotation.z=Math.round(Bt/2.4)%2?.75:-.75}let Tt=lt.sign(G,pe*2-1,2.1,"#11141d","#ffffff");Tt.position.set(0,tt+.95,-.14),Tt.rotation.y=Math.PI,gt.add(Tt),mi(pe*2-.7,.22,.12,W,0,tt+2,-.14,gt),mi(pe*2-.7,.22,.12,W,0,tt-.1,-.14,gt);for(let Bt of[-6,-2,2,6]){let ve=new te(new En(.5,.14,.2),Lm);ve.position.set(Bt,tt-.38,-.1),gt.add(ve)}gt.position.set(j.pos.x,j.y,j.pos.z),gt.lookAt(gt.position.clone().add(j.t)),i.add(gt)};for(let O=150,G=0;O<M-60;O+=190,G++){if(m[O].lift||nt(O,8)||J.some(j=>Math.abs(j-O)<30))continue;let[W,tt]=V_[G%V_.length];kt(O,W,tt)}let yt=[],Ft=[b+6,b+20,L-20,L-6];for(let O of Ft)for(let G of[-1,1]){let W=m[O],tt=new Fe;Se.push([O,G,8]);for(let gt=0;gt<5;gt++)mi(1.7,1+gt*.8,14,gt%2?10134453:8555680,G*gt*1.7,(1+gt*.8)/2,0,tt);for(let gt of[-7,0,7])mi(.22,9,.22,5857648,G*8.2,4.5,gt,tt);let j=mi(7.6,.24,15,O<b+14?4033535:15025467,G*5,9,0,tt);j.rotation.z=G*.12,tt.position.copy(W.pos).addScaledVector(W.r,G*(pe+3.6)),tt.position.y-=1,tt.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(tt);for(let gt=0;gt<3;gt++)for(let xt=-6;xt<=6;xt+=1.5){let Tt=W.pos.clone().addScaledVector(W.r,G*(pe+3.6+gt*2)).addScaledVector(W.t,xt+g()*.5);Tt.y=W.pos.y+1+gt,yt.push({v:Tt,sc:1,rot:g()*7,row:gt})}}let F=[15025467,4033535,15906852,15922423].map(O=>re([[Ut(.36,.48,.24),O,0,.24],[new ts(.15,0),13209446,0,.64]])),T=[];for(let O of Ft)for(let G of[-1,1])for(let W=0;W<5;W++)for(let tt=-6.6;tt<=6.6;tt+=.8){if(x()<.25)continue;let j=m[O],gt=j.pos.clone().addScaledVector(j.r,G*(pe+3.6+W*1.7)).addScaledVector(j.t,tt);gt.y=j.pos.y+W*.8,T.push({v:gt,rot:Math.atan2(j.t.x,j.t.z),shirt:Math.floor(x()*4)})}F.forEach((O,G)=>rt(O,Tn,T.filter(W=>W.shirt===G),{parent:G<2?i:s}));let et=[],vt=[];for(let O=30;O<M-30;O+=4){let G=m[O];if(Math.abs(G.curve)<.014||nt(O,4))continue;let W=G.curve>0?-1:1,tt=G.pos.clone().addScaledVector(G.r,W*(pe+2.4));tt.y=G.y+Wn(G,W*(pe+1))-.2,et.push({v:tt}),Se.push([O,W,3]),O%12<4&&vt.push({i:O,outside:W})}let ft=()=>{let O=new On(.55,.24,5,9);return O.rotateX(Math.PI/2),O};rt(re([[ft(),1513759,0,.25],[ft(),15264752,0,.72],[ft(),1513759,0,1.19]]),Tn,et,{shadow:!0});for(let{i:O,outside:G}of vt){let W=m[O],tt=lt.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");tt.position.copy(W.pos).addScaledVector(W.r,G*(pe+3.3)),tt.position.y+=2.2+Wn(W,G*(pe+1)),tt.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(tt)}let It=[Xi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,G=0;O<L-10;O+=85,G++){if(nt(O,6))continue;let W=m[O],tt=G%2?1:-1,j=new Fe;mi(.3,4,.3,2764600,-4,2,0,j),mi(.3,4,.3,2764600,4,2,0,j);let gt=lt.sign(It[G%It.length],10,2.8);gt.position.set(0,5.2,-.02),gt.rotation.y=Math.PI,j.add(gt),mi(10.2,3,.1,2764600,0,5.2,.07,j),j.position.copy(W.pos).addScaledVector(W.r,tt*(pe+7)),j.position.y-=1.2,j.lookAt(j.position.clone().add(W.t)),i.add(j),Se.push([O,tt,5])}kt(b,Xi.gameName.toUpperCase(),"#3d8bff"),J.forEach((O,G)=>kt(O,"CHECKPOINT "+(G+1),"#ff7a1a")),kt(L,"FINISH","#3d8bff");let Dt=(O,G,W,tt)=>{let j=m[G];O.position.copy(j.pos).addScaledVector(j.r,W),O.position.y=Math.max(j.y,m[G+2].y)+Wn(j,W)+tt,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(j.t.x,j.t.z),Math.atan(j.bank)),i.add(O)},dt=new Di([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new bt(...O))),pt=[],Nt=Object.assign(new we({color:new wt(3528447).multiplyScalar(2.4),side:Ge}),{userData:{own:!0}});for(let O=0;O<9;O++){let G=D(.05+O*.105+g()*.03),W=m[G];if(W.lift||m[G+6].lift)continue;let tt=Ct(W.curve*260,-4,4),j=new Fe;for(let gt=0;gt<3;gt++){let xt=new te(new co(dt),Nt);xt.rotation.x=Math.PI/2,xt.position.z=gt*2-2,j.add(xt)}Dt(j,G,tt,.12),pt.push({i:G,x:j.position.x,z:j.position.z})}let Kt=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(G=>[Ut(.4,.42,.2),G%2?16250094:14689836,-1+G*.4,O,0])),$=[-1,1].flatMap(O=>[[Ut(.14,1.55,.14),2764600,O,.78,.14],[Ut(.3,.1,.8),2764600,O,.05,.14],[Ut(.22,.22,.22),16757279,O,1.66,.14]]),mt=[],Rt=re([...Kt,...$]);for(let O=0;O<10&&!_.plain;O++){let G=D(.1+O*.088+g()*.02),W=m[G];if(m.slice(G-25,G+8).some(gt=>gt.lift||gt.tunnel)||J.some(gt=>Math.abs(gt-G)<8))continue;let tt=(W.curve>0?-1:W.curve<0||g()<.5?1:-1)*(2.5+g()*3),j=new te(Rt,Tn);j.castShadow=!0,j.position.copy(W.pos).addScaledVector(W.r,tt),j.position.y=W.y+Wn(W,tt),j.rotation.y=Math.atan2(W.t.x,W.t.z),j.userData.moving=!0,i.add(j),mt.push({i:G,x:j.position.x,z:j.position.z,y:j.position.y,off:tt,mesh:j})}return lt.paint(),v2(i,o,[Nt,lt.surface]),{id:t,name:a,layout:c,S:m,n:M,start:b,finish:L,cps:J,pads:pt,hazards:mt,tunnels:z,biome:d,biomeName:l,mirror:f,wet:Y,night:!!d.night,lights:d.night?Im(i):null,beside:Se,world:i,sky:S,extra:s,slices:[...r.values()]}}var Uf=[0,45,85,125,165,205],J_=Math.PI*.75,M2=Math.PI*2.25;function Ff(n){let t=1;for(;t<Uf.length&&n>=Uf[t];)t++;let e=Uf[t-1],i=Uf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function K_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=Ff(o);r+=(h-r)*Math.min(1,l*12);let f=i/2,p=s/2,u=Math.min(i,s)/2-9,d=g=>J_+(M2-J_)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(f,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,y=x<r;t.beginPath(),t.arc(f,p,u,d(x),d(x+.025)),t.lineWidth=9,t.strokeStyle=y?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=y?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=d(r);return t.beginPath(),t.moveTo(f+Math.cos(_)*u*.68,p+Math.sin(_)*u*.68),t.lineTo(f+Math.cos(_)*(u+5),p+Math.sin(_)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var Um=.621371,b2=3.28084,S2=()=>/-(US|GB|LR)$/i.test(navigator.language||""),or=ht.get("miles")??S2(),j_=()=>or;function Q_(n){or=n,ht.set("miles",n)}var Fm=()=>or?"mph":"km/h",Om=n=>n*(or?Um:1),ar=n=>`${Math.round(Om(n))} ${Fm()}`,rs=(n,t=1)=>`${(n*(or?Um:1)).toFixed(t)} ${or?"miles":"km"}`,So=n=>or?`${+(n*Um).toFixed(n<50?1:0)} miles`:`${n} km`,Vr=(n,t=1)=>`${Math.round(n*(or?b2:1)/t)*t} ${or?"ft":"m"}`;var Bm=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,wc=["","Bronze","Silver","Gold"],w2=["","\u{1F949}","\u{1F948}","\u{1F947}"],Of=3528447,E2=11889663,T2=16761375,km={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:Bm},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:ar},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Vr(n)}},Ec=(n,t)=>t==null||!t?0:n.medals.filter(e=>km[n.kind].low?t<=e:t>=e).length;function ty(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(U,Y)=>[Math.sin(U)*Y,Math.cos(U)*Y],h=(U,Y,Z,q)=>Array.from({length:q},(it,ut)=>c(Y+(Z-Y)*(ut+1)/q,U)),f=(U,Y,Z,q)=>Array.from({length:q},(it,ut)=>c(s[U],Y+(Z-Y)*(ut+1)/q));function p(U,Y,Z){let q=[],it=U;for(let ut=0;ut<Z;ut++){it+=.2;let St=c(it,Y);for(let rt=0;rt<40;rt++){let[Et,Vt]=c(it+t.random()*.06,Y+(ut%2?1:-1)*(12+t.random()*34));if(r(Et,Vt,9)){St=[Et,Vt];break}}q.push(St)}return q}let u=t.trials({arc:h,spoke:f,wild:p,ring:e,S:s,TURN:l}).map((U,Y)=>({id:`trial${Y}`,kind:"trial",...U}));for(let U of u){let[Y,Z]=U.route[0],[q,it]=U.from,ut=Math.atan2(Y-q,Z-it),St=[q,it];t:for(let rt=0;rt<60;rt+=4)for(let Et of U.open?[0,6,-6]:[i+4.5,-i-4.5]){let Vt=q-Math.sin(ut)*rt+Math.cos(ut)*Et,zt=it-Math.cos(ut)*rt-Math.sin(ut)*Et;if(r(Vt,zt,5)){St=[Vt,zt];break t}}[U.px,U.pz]=St,U.h=Math.atan2(Y-U.px,Z-U.pz),U.x=U.px-Math.sin(U.h)*14,U.z=U.pz-Math.cos(U.h)*14}t.zones.forEach(([U,Y,Z=e],q)=>{let[it,ut]=c(U-34/Z,Z);u.push({id:`drift${q}`,kind:"drift",name:t.zoneNames[q],medals:t.driftMedals,from:U,to:Y,r:Z,x:it,z:ut,h:U-34/Z+Math.PI/2});for(let St of[-i+.5,i-.5])o(Array.from({length:21},(rt,Et)=>c(U+(Y-U)*Et/20,Z+St)),.4,.07,E2);for(let St of[U,Y])g("DRIFT ZONE",...c(St,Z),St+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((U,Y)=>{let[Z,q]=c(U.a,40);u.push({id:`trap${Y}`,kind:"trap",name:t.trapNames[Y],medals:[190,225,245],x:Z,z:q,h:U.a})});{let U=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:U.x-Math.sin(U.dir)*70,z:U.z-Math.cos(U.dir)*70,h:U.dir})}let d=U=>Object.assign(U,{userData:{own:!0}}),_=(U,Y=1)=>d(new we({color:new wt(U).multiplyScalar(1.6),transparent:Y<1,opacity:Y,depthWrite:Y>=1,side:Ge}));function g(U,Y,Z,q,it,ut,St,rt){let Et=new Fe,Vt=t.steel,zt=it/2-.3;for(let oe of[-zt,zt]){let _t=new te(new En(rt?.5:.16,ut,rt?.5:.16),Vt);_t.position.set(oe,ut/2,0),Et.add(_t)}let Jt=La(U,it,rt?2:1.1,"#11141d",St);Jt.position.y=ut,Et.add(Cf(Jt)),Et.position.set(Y,0,Z),Et.rotation.y=q+Math.PI,n.add(Et)}let x=new Yl(3.1,4,36),y=new ni(.5,.5,26,8,1,!0),S=_(Of),v=_(Of,.2);for(let U of u)if(U.kind==="trial"){let Y=new te(x,S),Z=new te(y,v);Y.rotation.x=-Math.PI/2,Y.position.set(U.px,.08,U.pz),Z.position.set(U.px,13,U.pz),n.add(Y,Z),g("TIME TRIAL",U.px+Math.sin(U.h)*5,U.pz+Math.cos(U.h)*5,U.h,4.4,3.4,"#35d6ff")}let E=new On(i-.6,.26,8,40),M=new ni(.6,.6,60,8,1,!0),m=[1,.3].map((U,Y)=>{let Z=new Fe,q=_(Of,U);return Z.add(new te(E,q)),Y||Z.add(new te(M,v)),Z.children[0].position.y=1.6,Z.visible=!1,Z.userData.skin=q,n.add(Z),Z});function b(){m.forEach((U,Y)=>{let Z=D&&D.route[z+Y];if(U.visible=!!Z,!Z)return;let q=D.route[z+Y-1]||[D.px,D.pz];U.position.set(Z[0],0,Z[1]),U.rotation.y=Math.atan2(Z[0]-q[0],Z[1]-q[1]),U.userData.skin.color.set(z+Y===D.route.length-1?T2:Of).multiplyScalar(1.6)})}let L=()=>{let U=ht.get("events"+a);return U&&typeof U=="object"?U:{}},R=U=>U.kind==="trap"?ht.get(`trap${a}${U.id.slice(4)}`):U.kind==="jump"?ht.get("jump"+a):L()[U.id],D=null,z=0,k=0,V=null,J=0,nt=null,A={};function C(){let U=ht.get("eventWins")||{},Y=Object.fromEntries(u.map(Z=>[t.id+"/"+Z.id,Ec(Z,A[Z.id])]).filter(([Z,q])=>q>(U[Z]||0)));Object.keys(Y).length&&ht.set("eventWins",{...U,...Y})}A=Object.fromEntries(u.map(U=>[U.id,R(U)])),C();function B(U,Y){let Z=A[U.id],q=km[U.kind],it=!Z||(q.low?Y<Z:Y>Z),ut=Ec(U,Y),St=Ec(U,Z);it&&((U.kind==="trial"||U.kind==="drift")&&ht.set("events"+a,{...L(),[U.id]:+Y.toFixed(2)}),A[U.id]=Y,C());let rt=ut<3?`${wc[ut+1]} is ${q.show(U.medals[ut])}`:"";return{text:`${w2[ut]} ${q.show(Y)}${it&&Z?"  NEW BEST":""}`.trim(),more:`${U.name}. ${ut?`${wc[ut]} medal. `:""}${rt}`,secs:2.4,tone:ut?1040:520,medal:ut,fresh:ut>St}}let H=()=>{D=null,V=null,b()};return{events:u,stop:H,get target(){return D?{x:D.route[z][0],z:D.route[z][1],name:z===D.route.length-1?"Finish":`Gate ${z+1}`}:null},get line(){if(D){let U=[...D.medals].reverse().find(Y=>k<=Y);return`\u23F1\uFE0F ${Bm(k)}   Gate ${z+1} of ${D.route.length}${U?`   ${wc[D.medals.indexOf(U)+1]} ${Bm(U)}`:""}`}if(V){let U=V.medals.find(Y=>J<Y);return`\u{1F300} ${Math.round(J)} points${U?`   ${wc[V.medals.indexOf(U)+1]} ${U}`:"   Gold!"}`}return""},table:()=>u.map(U=>{let Y=A[U.id],Z=Ec(U,Y),q=km[U.kind];return{...U,icon:q.icon,word:q.word,medal:Z,best:Y?q.show(Y):"",want:Z<3?`${wc[Z+1]}: ${q.show(U.medals[Z])}`:"Gold won"}}),won:()=>u.filter(U=>Ec(U,A[U.id])).length,record(U,Y){let Z=u.find(it=>it.id===U);return B(Z,Y)},update(U,Y,Z){if(Z)return null;let q=u.find(Et=>Et.kind==="trial"&&Math.hypot(U.x-Et.px,U.z-Et.pz)<4.2)||null,it=q&&q!==nt;if(nt=q,it)return D=q,z=0,k=0,V=null,b(),{text:q.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(D){k+=Y;let[Et,Vt]=D.route[z];if(Math.hypot(U.x-Et,U.z-Vt)<i+1){if(z++,z<D.route.length)return b(),{tone:700+z*20};let zt=D,Jt=k;return H(),B(zt,Jt)}return k>D.medals[0]*1.6+8?(H(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let ut=Math.hypot(U.x,U.z),St=(Math.atan2(U.x,U.z)+l*2)%l,rt=u.find(Et=>Et.kind==="drift"&&Math.abs(ut-Et.r)<i+6&&((St-Et.from)%l+l)%l<Et.to-Et.from)||null;if(rt&&!V)return V=rt,J=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(V&&rt===V)U.drifting&&!U.air&&(J+=Math.abs(Math.sin(Ct(U.lead,-1.2,1.2)))*Math.hypot(U.vx,U.vz)*Y*10);else if(V){let Et=V,Vt=J;if(V=null,Vt>20)return B(Et,Vt)}return null}}}var ey=3.4,A2=26,ny=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],gs={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},R2={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},zm=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=jt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),Bf=(n,t,e)=>[[Ut(1.5,.18,.06),16774088,0,e,n],[Ut(1.5,.18,.06),16726576,0,e,-t]],C2=[()=>re([[Ut(1.8,.62,4),16777215,0,.72],[Ut(1.6,.58,2.2),1778224,0,1.3,-.35],[Ut(1.5,.12,1.8),16777215,0,1.62,-.4],...Bf(2.02,2.02,.78),...zm(.82,1.25)]),()=>re([[Ut(1.95,1.75,4.6),16777215,0,1.4],[Ut(1.75,.62,.1),1778224,0,1.75,2.3],[Ut(1.99,.5,1),1778224,0,1.75,1.35],...Bf(2.33,2.33,.8),...zm(.86,1.5)]),()=>re([[Ut(1.9,.6,4.9),16777215,0,.85],[Ut(1.7,.75,1.6),1778224,0,1.45,.45],[Ut(1.6,.12,1.4),16777215,0,1.86,.4],[Ut(1.5,.1,1.9),2764602,0,1.17,-1.4],...Bf(2.47,2.47,.9),...zm(.86,1.55)])];function iy(n,t,e){let i=Math.PI*2,s=(A,C)=>[Math.sin(A)*C,Math.cos(A)*C],r=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)*A/3);return Array.from({length:H},(U,Y)=>s(C+(B-C)*Y/H,A))},o=(A,C,B)=>{let H=Math.ceil(Math.abs(B-C)/3);return Array.from({length:H},(U,Y)=>s(A,C+(B-C)*Y/H))};function a(A){let C=A.length,B=q=>A[(q+C)%C],H=A.map((q,it)=>{let[ut,St]=B(it-1),[rt,Et]=B(it+1),Vt=Math.hypot(rt-ut,Et-St)||1;return[q[0]-(Et-St)/Vt*ey,q[1]+(rt-ut)/Vt*ey]});for(let q=0;q<3;q++)H=H.map((it,ut)=>{let St=[0,0];for(let rt=-3;rt<=3;rt++){let Et=H[(ut+rt+C)%C];St[0]+=Et[0]/7,St[1]+=Et[1]/7}return St});let U=H.map((q,it)=>Math.hypot(H[(it+1)%C][0]-q[0],H[(it+1)%C][1]-q[1])||.01),Y=H.map((q,it)=>Math.atan2(H[(it+1)%C][0]-q[0],H[(it+1)%C][1]-q[1])),Z=Y.map((q,it)=>Math.abs(Oe(Y[(it+C-2)%C],Y[(it+2)%C]))/(U[it]*4));return{pts:H,len:U,h:Y,bend:Z,N:C}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,C)=>{let B=l[C+1]??l[0]+i,H=[...o(A,0,t.ring),...r(t.ring,A,B),...o(B,t.ring,0)];c.push(a(H),a([...H].reverse()))});let h=t.random,f=new Ye,p=21,u=C2.map(A=>{let C=new ui(A(),Tn,p/3);return C.castShadow=!0,C.frustumCulled=!1,n.add(C),C}),d=A=>new Un(6,17).rotateX(-Math.PI/2).translate(0,.085,A+8),_=t.night&&Na(16773324,.3),g=(A,C,B,H)=>{let U=new ui(A,C,H);return U.instanceMatrix=B,U.frustumCulled=!1,n.add(U),U},x=new Cr(new Float32Array(48),16);if(t.night){let A=Object.assign(new we({vertexColors:!0,color:new wt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([C,B],H)=>{g(re(Bf(C,C,B)),A,u[H].instanceMatrix,p/3),g(d(C),_,u[H].instanceMatrix,p/3)}),g(d(2),_,x,3)}let y=Array.from({length:p},(A,C)=>{let B=C%3,H=Math.floor(C/3),U=c[C%c.length];return u[B].setColorAt(H,new wt(ny[Math.floor(h()*ny.length)])),{kind:B,slot:H,road:U,at:h()*U.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),S=e.map((A,C)=>({rival:A,road:c[C*2%c.length],at:(C+.5)/3*c[C*2%c.length].N,v:0,top:24+C*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),v=[...y,...S],E=(A,C)=>{for(;C>0;){let B=Math.floor(A.at)%A.road.N,H=(1-A.at%1)*A.road.len[B];if(C<H){A.at+=C/A.road.len[B];break}C-=H,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function M(A){let{pts:C,h:B,N:H}=A.road,U=Math.floor(A.at)%H,Y=A.at%1,Z=C[U],q=C[(U+1)%H];A.x=De(Z[0],q[0],Y)+A.knock[0],A.z=De(Z[1],q[1],Y)+A.knock[1],A.h=B[U]+Oe(B[U],B[(U+1)%H])*Y}for(let A of v)M(A);let m=(A,C)=>{let B=Math.floor(A.at),H=99;for(let U=0;U<14;U++)H=Math.min(H,Math.sqrt(C/Math.max(1e-4,A.road.bend[(B+U)%A.road.N])+U*3*14));return H},b=null,L=null,R=4,D=new Fe;{let A=(H,U)=>Object.assign(new we({color:new wt(16761375).multiplyScalar(U),transparent:H<1,opacity:H,depthWrite:H>=1,side:Ge}),{userData:{own:!0}}),C=new te(new On(6.4,.26,8,40),A(1,1.6)),B=new te(new ni(.7,.7,70,8,1,!0),A(.22,1.4));C.position.y=1.6,B.position.y=35,D.add(C,B),D.visible=!1,n.add(D)}function z(A){let{road:C}=A,B=[],H=Math.floor(A.at),U=0;for(;B.length<gs.rings;)U+=C.len[H%C.N],H++,U>=gs.length*(B.length+1)/gs.rings&&B.push({x:C.pts[H%C.N][0],z:C.pts[H%C.N][1],h:C.h[H%C.N],after:U});for(let Y of B)Y.after=U-Y.after;b={c:A,count:3,clock:0,route:B,next:0,left:U,mine:U},k(),L={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let k=()=>{let A=b.route[b.next];D.position.set(A.x,0,A.z),D.rotation.y=A.h,D.visible=!0};function V(A){b=null,D.visible=!1,R=gs.rest,L=A||L}function J(A,C,B){let H=b?.c===A&&b.count<=0,U=Math.sin(A.h),Y=Math.cos(A.h);if(H)return Math.min(m(A,52),R2[A.rival.name]*(1-Ct((b.mine-b.left)/1400,-.05,.07)));let Z=Math.min(A.top,m(A,9));if(b?.c===A)return Math.min(m(A,30),Math.max(Z,Math.min(38,B)));let q=!1;for(let it of[...v,{x:C.x,z:C.z,v:B,h:C.h,me:!0}]){if(it===A||it.size<.5)continue;let ut=it.x-A.x,St=it.z-A.z,rt=ut*U+St*Y;if(rt<0||rt>A2||Math.abs(ut*Y-St*U)>2.3)continue;let Et=Math.cos(Oe(A.h,it.h));!it.me&&Et<.4||(Z=Math.min(Z,Math.max(0,it.v*Et)+Math.max(0,rt-8)*.9),it.me&&rt<12&&B<3&&(q=!0))}return A.blocked=q,nt(A,C,B)?0:Z}function nt(A,C,B){if(B<8||A.v<.1&&A.calm||Math.abs(A.x-C.x)>160||Math.abs(A.z-C.z)>160||Math.abs(Math.cos(Oe(A.h,Math.atan2(C.vx,C.vz))))>.75)return!1;let H=A.x-C.x,U=A.z-C.z;if(Math.abs(H*C.vz-U*C.vx)/B<4.2)return!1;let Z=Math.max(A.v,7),q=Math.sin(A.h)*Z,it=Math.cos(A.h)*Z;for(let ut=.1;ut<2.1;ut+=.1)if(Math.hypot(H+(q-C.vx)*ut,U+(it-C.vz)*ut)<6.5)return!0;return!1}return{solids:(A,C)=>v.filter(B=>B.size>.9&&Math.abs(B.x-A)<14&&Math.abs(B.z-C)<14).map(B=>({x:B.x,z:B.z,r:1.15,car:B})),bump(A,C,B){A.shove[0]=Ct(A.shove[0]-C*.9,-2,2),A.shove[1]=Ct(A.shove[1]-B*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!b)return null;let{x:A,z:C}=b.route[b.next];return{x:A,z:C,name:b.next===gs.rings-1?"Finish":`Ring ${b.next+1}`}},get line(){if(!b)return"";if(b.count>0)return`\u{1F3C1} Duel with ${b.c.rival.name}`;let A=Math.round(b.left-b.mine);return`\u{1F3C1} ${Vr(b.mine,5)} to go, ${A<0?"behind":"ahead"} by ${Vr(Math.abs(A))}`},get busy(){return!!b||R>gs.rest-3},get duel(){return b},cars:y,cruisers:S,get dots(){return e[0].car.visible?S.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return v.filter(A=>A.size>.5)},stop:()=>{b&&V({text:"",more:"Duel called off",tone:300})},summon(A,C){let B=S[A],H=0,U=1e9;return B.road.pts.forEach((Y,Z)=>{let q=(Y[0]-C.x)**2+(Y[1]-C.z)**2;q<U&&(U=q,H=Z)}),B.at=H,M(B),R=0,B},update(A,C,B){let H=Math.hypot(A.vx,A.vz),U=Math.sin(A.h),Y=Math.cos(A.h),Z=!1;for(let it of v){let ut=it.x-A.x,St=it.z-A.z;if(Math.abs(ut)>20||Math.abs(St)>20||it.size<.9){it.side=9;continue}let rt=ut*U+St*Y,Et=Math.abs(ut*Y-St*U);it.side>0&&it.side<9&&rt<=0&&Et<3.5&&Et>1.9&&!it.calm&&H>27&&H-it.v*Math.cos(Oe(A.h,it.h))>14&&(Z=!0),it.side=rt>0?Math.min(8,rt):0,rt<0&&(it.side=-1)}if(b){let it=b,ut=Math.ceil(it.count);if(gate=it.route[it.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),it.mine=off+gate.after,it.count>0)it.count-=C,it.count<=0?L={text:"GO",secs:.8,tone:990}:Math.ceil(it.count)<ut&&(L={text:String(Math.ceil(it.count)),secs:.8,tone:440});else{it.clock+=C;let St=it.c.rival.name;off<gs.reach&&it.next<gs.rings-1?(it.next++,k(),L={tone:700+it.next*60}):off<gs.reach?V({text:"YOU WIN!",more:`You beat ${St} by ${Vr(Math.max(1,it.left))}`,secs:2.2,tone:1040,won:!0}):it.left<=0?V({text:`${St.toUpperCase()} WINS`,more:`You were ${Math.round(it.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||it.clock>90)&&V({text:"",more:`${St} drove off`,tone:300})}}else if(B){R=Math.max(0,R-C);for(let it of S){let ut=Math.hypot(it.x-A.x,it.z-A.z);if(it.near=!R&&it.size>.9&&ut<gs.near&&H>9&&Math.abs(Oe(it.h,A.h))<1?it.near+C:0,it.near>gs.wait){it.near=0,z(it);break}}}let q=L;return L=null,q||(Z?{near:!0}:null)},frame(A,C,B,H,U){let Y=Math.hypot(A.vx,A.vz);for(let Z of v){let q=B(Z)&&!(H&&Z.slot>3),it=Math.hypot(Z.x-A.x,Z.z-A.z);q&&Z.size<.05&&it<60&&C||(Z.size=Ct(Z.size+(q?1:-1)*C*3,0,1));let ut=J(Z,A,Y),St=b?.c===Z&&b.count<=0;Z.calm=Math.max(0,(Z.calm||0)-C);let rt=Z.calm&&!St?Math.min(ut,3):ut;Z.push=Ct((rt-Z.v)*3,-24,St?19:6),Z.v=Math.max(0,Z.v+Z.push*C),E(Z,Z.v*C),St&&(b.left-=Z.v*C);for(let oe of[0,1])Z.shove[oe]*=Math.exp(-C*.9),Z.knock[oe]+=(Z.shove[oe]-Z.knock[oe])*Math.min(1,C*16);let Et=Z.h;if(M(Z),Z.turn=C?Oe(Et,Z.h)/C:0,Z.blocked&&it<14?(Z.stuck+=C,Z.stuck>1.6&&(Z.stuck=-5,U())):Z.stuck>0?Z.stuck=0:Z.stuck=Math.min(0,Z.stuck+C),!Z.rival){f.position.set(Z.x,0,Z.z),f.rotation.set(0,Z.h,0),f.scale.setScalar(Math.max(.001,Z.size)),f.updateMatrix(),u[Z.kind].setMatrixAt(Z.slot,f.matrix);continue}t.night&&(f.position.set(Z.x,0,Z.z),f.rotation.set(0,Z.h,0),f.scale.setScalar(Math.max(.001,Z.size)),f.updateMatrix(),f.matrix.toArray(x.array,S.indexOf(Z)*16),x.needsUpdate=!0);let{car:Vt}=Z.rival,zt=Vt.userData;Vt.visible=Z.size>.02,Vt.position.set(Z.x,0,Z.z),Vt.scale.setScalar(Math.max(.02,Z.size)),Vt.rotation.set(0,Z.h,0),Z.rival.v=Z.v,zt.body.rotation.z=Ct(Z.v*Z.turn/42,-1,1)*.085,zt.body.rotation.x=-Ct(Z.push/36,-1,1)*.065;let Jt=Z.push<-7;zt.halo.visible=Jt,zt.brake.emissiveIntensity=Jt?3.4:2;for(let oe of zt.wheels)oe.spin.rotation.x+=Z.v*C/.52,oe.front&&(oe.hub.rotation.y=Ct(Z.turn*.5,-.4,.4));for(let oe of zt.flames)oe.visible=St&&Z.push>5,oe.visible&&oe.scale.set(1,1,.7+Math.random()*.5)}for(let Z of u)Z.instanceMatrix.needsUpdate=!0;D.children[0].rotation.y+=C*.8}}}var Tc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>re([[jt(.3,.22,.5,10),16251131,0,-.95],[jt(.42,.3,.5,10),16251131,0,-.45],[jt(.2,.42,.8,10),16251131,0,.2],[jt(.22,.2,.22,10),14689836,0,.64],[new Fn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>re([[Ut(1.24,1.24,1.24),13208906],[Ut(1.3,.16,1.3),10118448,0,.57],[Ut(1.3,.16,1.3),10118448,0,-.57],[Ut(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>re([[jt(.5,.5,1.3,12),3112182],[jt(.53,.53,.1,12),16054011,0,.3],[jt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>re([[Ve(.36,1.1,10),16738842],[jt(.17,.24,.2,10),16777215,0,.1],[Ut(.85,.08,.85),16738842,0,-.51]])}},Hm=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),I2={pins:Hm([1,2,3,4],1.7,0,1.5),crates:Hm([4,3,2],1.36,1.3,0),barrels:Hm([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},P2=["pins","crates","barrels","pins","cones","crates"],L2=26,D2=130;function sy(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(p=>P2.forEach(u=>{for(let d=0;d<400;d++){let _=p+(e()-.5)*2,g=60+e()*300,x=Math.sin(_)*g,y=Math.cos(_)*g,S=t.near(x,y);if(S.d<24||S.d>46||!t.clear(x,y)||i.some(R=>Math.hypot(R.x-x,R.z-y)<48))continue;let v=Math.atan2(x-S.x,y-S.z),E=Math.sin(v),M=Math.cos(v),m=u==="cones"?24:5,b=t.free(x,y,6);for(let R=-S.d+9;b&&R<=m;R+=5)b=t.free(x+E*R,y+M*R,3.4);if(!b)continue;let L={kind:u,x,z:y,h:v,items:[],awake:!1,down:0,clock:0};i.push(L);for(let[R,D,z]of I2[u]){let V={home:{x:x+M*R+E*D,y:z+Tc[u].h/2,z:y-E*R+M*D,face:v},n:s[u].length};s[u].push(V),L.items.push(V),r(V)}return}}));function r(p){Object.assign(p,{...p.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new Ye;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Tc).map(([p,u])=>{let d=new ui(u.make(),Tn,Math.max(1,s[p].length));return d.castShadow=!0,d.frustumCulled=!1,n.add(d),s[p].forEach(_=>l(d,_)),[p,d]}));function l(p,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),p.setMatrixAt(u.n,o.matrix),p.instanceMatrix.needsUpdate=!0}let c=0;function h(p,u,d,_,g){u.hit||(u.hit=!0,p.down++,c++),Object.assign(u,{vx:d,vz:_,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(d,_);x>.5&&(u.face=Math.atan2(d,_),u.spin=Math.min(14,1.5+x/Tc[p.kind].h*.8)),p.awake=!0}function f(p,u,d){let _=Tc[p.kind],g=()=>_.h/2+(_.flat-_.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let S=Math.PI/2,v=p.kind==="crates"?Math.round(u.roll/S)*S:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(v-u.roll)*Math.min(1,d*9),Math.abs(v-u.roll)<.02&&(u.roll=v,u.moving=!1),u.y=g();return}if(u.vy-=L2*d,u.x+=u.vx*d,u.y+=u.vy*d,u.z+=u.vz*d,u.roll+=u.spin*d,u.y<1.6){let S=Math.exp(-d*1.3);u.vx*=S,u.vz*=S,u.spin*=S}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*_.spring:0;let y=Math.exp(-d*2.2);u.vx*=y,u.vz*=y,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/_.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let p=c;return c=0,p},update(p,u){let d=null,_=Math.sin(p.h),g=Math.cos(p.h),x=Math.hypot(p.vx,p.vz);for(let y of i){let S=Math.hypot(p.x-y.x,p.z-y.z);if(S>D2){if(y.down&&!y.awake){for(let E of y.items)r(E),l(a[y.kind],E);y.down=0}}else if(S<60&&x>1.5&&p.y<1.6){let{r:E}=Tc[y.kind],M=!y.down;for(let m of y.items){if(m.y-p.y>2.1||m.moving&&m.hit&&m.vy>0)continue;let b=m.x-p.x,L=m.z-p.z,R=Ct(b*_+L*g,-1.2,1.2),D=b-_*R,z=L-g*R,k=Math.hypot(D,z);if(k>E+.95)continue;let V=.8+Math.random()*.35,J=(1+x*.07)/Math.max(.3,k);h(y,m,p.vx*V+D*J,p.vz*V+z*J,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),p.vx*=.994,p.vz*=.994}if(M&&y.down){if(y.clock=0,y.kind==="crates"||y.kind==="barrels"){for(let m of y.items)if(!m.hit){let b=.25+Math.random()*.45;h(y,m,p.vx*b+Math.random()*4-2,p.vz*b+Math.random()*4-2,Math.random()*3)}}y.kind!=="pins"&&(d={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!y.awake)continue;y.awake=!1;for(let E of y.items)if(E.moving&&(f(y,E,u),y.awake=y.awake||E.moving,E.moved=!0,y.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of y.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let m=Math.hypot(M.x-E.x,M.z-E.z)||1;h(y,M,E.vx*.55+(M.x-E.x)/m*1.6,E.vz*.55+(M.z-E.z)/m*1.6,1)}}let v=y.clock;y.clock+=u,y.kind==="pins"&&v<1.5&&y.clock>=1.5&&(d=y.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${y.down} PIN${y.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:y.down*.06}),y.kind==="pins"&&y.clock<1.5&&(y.awake=!0)}return d},frame(p){for(let u of i)for(let d of u.items)d.moved&&(l(a[u.kind],d),d.moved=!1);for(let u in a)a[u].visible=i.some(d=>d.kind===u&&Math.hypot(d.x-p.x,d.z-p.z)<260)}}}var xs=520,gi=300,lr=7,Ac=160,_s=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Ua={roam:{names:["woods","desert","highlands"],sky:()=>Be.desert,seed:"free-roam",save:"",rings:[gi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...Be.coast,peak:Be.volcano.peak}),seed:"isles",save:"-isles",rings:[gi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:Be.coast.sea.color}},kf=16761375,zf=Math.PI*2/3,ry={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*zf+.38,n*zf+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*zf+.38,n*zf+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},oy=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Rc=(n,t)=>Math.floor(oy(n,t)/(Math.PI*2/3))%3;function N2(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of _s){let a=Ct(t*Math.sin(o)+e*Math.cos(o),0,gi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var U2=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=_s[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Jn={len:16,width:10,high:3,soft:2.5};function F2(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Jn.len+Jn.soft||a>Jn.width/2+Jn.soft)continue;let l=o<=Jn.len?o/Jn.len:1-(o-Jn.len)/Jn.soft;return Jn.high*l*Ct((Jn.width/2+Jn.soft-a)/Jn.soft,0,1)}return 0}function ay(n,t,e="roam",i=()=>{},s=[],r=!1){Nm(n,t);let o=Ua[e]||Ua.roam,a=o.names,l=U2(o),c=o.save,h=(P,Mt)=>N2(o.rings,P,Mt),f=(P,Mt)=>F2(l,P,Mt),p=_s[o.lake.region]+o.lake.turn,u={x:Math.sin(p)*o.lake.far,z:Math.cos(p)*o.lake.far,r:o.lake.r},d=new Fe,_=new Fe;d.add(_),n.add(d);let g=en(pn(o.seed)),x=r?Am(o.sky()):o.sky(),y=(P,Mt)=>(P.set(Be[a[Mt]].fog),r?H_(P):P),S=Dm(x,en(5));n.add(S),n.fog=new ro(x.fog,.0023);let v=P=>Object.assign(P,{userData:{own:!0}}),E=(P,Mt,at=!1)=>{let At=new te(P,Mt);return At.receiveShadow=at,d.add(At),At},M=(P,Mt,at,At)=>{let lt=new Me;return lt.setAttribute("position",new Zt(P,3)),lt.setAttribute("color",new Zt(Mt,3)),at&&lt.setAttribute("uv",new Zt(at,2)),lt.computeVertexNormals(),E(lt,v(new fi({vertexColors:!0,side:Ge,map:At||null})),!0)};{let P=[],Mt=[],at=a.map(F=>new wt(Be[F].ground)),At=new wt,lt=180,kt=[0,40,90,150,220,290,360,440,530,o.sea?560:720],yt=F=>{let T=(F/(Math.PI*2/3)%3+3)%3,et=Math.floor(T),vt=T-et;return At.copy(at[et]),vt<.06?At.lerp(at[(et+2)%3],.5-vt/.12):vt>.94&&At.lerp(at[(et+1)%3],.5-(1-vt)/.12),[At.r,At.g,At.b]},Ft=(F,T)=>[Math.sin(F)*T,-.02,Math.cos(F)*T];for(let F=0;F<lt;F++){let T=F/lt*Math.PI*2,et=(F+1)/lt*Math.PI*2;for(let vt=0;vt<kt.length-1;vt++)for(let[ft,It]of[[T,kt[vt]],[et,kt[vt+1]],[et,kt[vt]],[T,kt[vt]],[T,kt[vt+1]],[et,kt[vt+1]]])P.push(...Ft(ft,It)),Mt.push(...yt(ft))}if(M(P,Mt),o.sea){let F=E(new Dr(3e3,40),v(new ho({color:o.sea,specular:16771520,shininess:38})));F.rotation.x=-Math.PI/2,F.position.y=-1.2}}let m=(P,Mt,at,At,lt)=>{let kt=[],yt=[],Ft=[],F=new wt(At),T=0;for(let et=0;et<P.length-1;et++){let[vt,ft]=P[et],[It,Dt]=P[et+1],dt=Math.hypot(It-vt,Dt-ft),pt=(Dt-ft)/dt*Mt,Nt=-(It-vt)/dt*Mt;for(let[Kt,$,mt,Rt]of[[vt+pt,ft+Nt,0,T],[vt-pt,ft-Nt,1,T],[It-pt,Dt-Nt,1,T+dt],[vt+pt,ft+Nt,0,T],[It-pt,Dt-Nt,1,T+dt],[It+pt,Dt+Nt,0,T+dt]])kt.push(Kt,at,$),yt.push(F.r,F.g,F.b),Ft.push(mt,Rt/16);T+=dt}M(kt,yt,Ft,lt)},b=o.rings.map(P=>Array.from({length:145},(Mt,at)=>[Math.sin(at/144*Math.PI*2)*P,Math.cos(at/144*Math.PI*2)*P])),L=[...b,..._s.map(P=>[[0,0],[Math.sin(P)*gi,Math.cos(P)*gi]])];L.forEach((P,Mt)=>{if(m(P,lr,.02+Mt*.002,5858432,rr),Mt>=b.length)for(let at=14;at<gi-14;at+=9){let[At,lt]=P[1],kt=at/gi,yt=(at+4)/gi;m([[At*kt,lt*kt],[At*yt,lt*yt]],.16,.05,16774872)}});for(let P of b)m(P,.16,.05,16774872);let R=E(new Dr(u.r,48),v(new Ni({color:o.lake.color||Be[o.lake.place].patch,roughness:.15,metalness:.4})),!0);R.rotation.x=-Math.PI/2,R.position.set(u.x,.04,u.z);let D=new Map,z=new Map,k=new Ye,V=(P,Mt,at)=>Math.floor(P/at)+","+Math.floor(Mt/at),J=(P,Mt,at)=>{let At=(at===_?"x":"w")+V(P,Mt,Ac);if(!D.has(At)){let lt=new Fe;lt.userData={x:(Math.floor(P/Ac)+.5)*Ac,z:(Math.floor(Mt/Ac)+.5)*Ac},at.add(lt),D.set(At,lt)}return D.get(At)},nt=(P,Mt,{parent:at=d,shadow:At=!1,material:lt=Tn}={})=>{let kt=new Map;for(let yt of Mt){let Ft=J(yt.x,yt.z,at);kt.has(Ft)||kt.set(Ft,[]),kt.get(Ft).push(yt)}for(let[yt,Ft]of kt){let F=new ui(P,lt,Ft.length);Ft.forEach((T,et)=>{k.position.set(T.x,0,T.z),k.rotation.set(0,T.rot||0,0),k.scale.setScalar(T.sc||1),k.updateMatrix(),F.setMatrixAt(et,k.matrix)}),F.castShadow=At,F.computeBoundingSphere(),yt.add(F)}},A=a.map(()=>[[],[],[],[]]),C=a.map(P=>Be[P].thick),B=(P,Mt)=>l.some(at=>Math.hypot(P-at.x-Math.sin(at.dir)*24,Mt-at.z-Math.cos(at.dir)*24)<52);for(let P=-xs;P<xs;P+=21)for(let Mt=-xs;Mt<xs;Mt+=21){let at=P+g()*17,At=Mt+g()*17,lt=Math.hypot(at,At),kt=g(),yt=.7+g()*.7,Ft=g()*7;if(lt>xs-8||lt<36||h(at,At).d<lr+7||Math.hypot(at-u.x,At-u.z)<u.r+5||B(at,At)||kt<.3)continue;let F=Rc(at,At),T=kt<.55?3:kt<.72?0:kt<.88?1:2;if(A[F][T].push({x:at,z:At,sc:yt,rot:Ft}),T===3)continue;let et=V(at,At,20);z.has(et)||z.set(et,[]),z.get(et).push({x:at,z:At,r:C[F][T]*yt})}a.forEach((P,Mt)=>{let[at,At,lt,kt,yt]=Lf[P](),Ft=A[Mt][3].filter(T=>Math.hypot(T.x,T.z)<gi),F=A[Mt][3].filter(T=>Math.hypot(T.x,T.z)>=gi);for(let T of Ft){let et=V(T.x,T.z,20);z.has(et)||z.set(et,[]),z.get(et).push({x:T.x,z:T.z,r:C[Mt][0]*T.sc})}nt(at,[...A[Mt][0],...Ft],{shadow:!0}),nt(at,F,{parent:_}),nt(At,A[Mt][1],{shadow:!0}),nt(lt,A[Mt][2]),kt&&nt(kt,A[Mt][1],{material:zs}),yt&&nt(yt,A[Mt][2],{material:zs})});let H=Array.from({length:360},(P,Mt)=>({x:Math.sin(Mt/360*Math.PI*2)*(xs+2),z:Math.cos(Mt/360*Math.PI*2)*(xs+2),rot:Mt/360*Math.PI*2}));nt(re([[Ut(.4,1.4,.4),14689836,0,.7],[Ut(9,.2,.1),16250094,0,1]]),H);for(let P of l){let Mt=Jn.width+Jn.soft*2,at=Jn.len+Jn.soft,At=new Un(Mt,at,Math.round(Mt/1.25),Math.round(at/1.25)).toNonIndexed(),lt=At.attributes.position,kt=[];for(let yt=0;yt<lt.count;yt++){let Ft=lt.getX(yt),F=lt.getY(yt)+at/2,T=P.x+Math.sin(P.dir)*F+Math.cos(P.dir)*Ft,et=P.z+Math.cos(P.dir)*F-Math.sin(P.dir)*Ft;lt.setXYZ(yt,T,f(T,et)+.06,et);let vt=new wt(Math.abs(Ft)>Jn.width/2||F>Jn.len?16742938:4033535);kt.push(vt.r,vt.g,vt.b)}At.setAttribute("color",new Zt(kt,3)),At.computeVertexNormals(),E(At,v(new fi({vertexColors:!0,side:Ge})),!0)}let U=_s.map((P,Mt)=>{let at=new Fe,At=185;for(let kt of[-lr-1.2,lr+1.2]){let yt=new te(new En(.6,8,.6),bo);yt.position.set(kt,4,0),at.add(yt)}let lt=La("SPEED TRAP",lr*2+3,2.2,"#11141d","#ffd21f");return lt.position.y=8,at.add(Cf(lt)),at.position.set(Math.sin(P)*At,0,Math.cos(P)*At),at.rotation.y=P+Math.PI,d.add(at),{k:Mt,a:P,far:At}}),Y=new Set((ht.get("wheels"+c)||[]).filter(P=>Number.isInteger(P))),Z=[];for(let[P,Mt]of _s.entries()){Z.push([Math.sin(Mt)*80,Math.cos(Mt)*80,1.3],[Math.sin(Mt)*265,Math.cos(Mt)*265,1.3]);let at=Mt+Math.PI/3;Z.push([Math.sin(at)*gi,Math.cos(at)*gi,1.3]);let At=l[P*o.ramps.length];Z.push([At.x+Math.sin(At.dir)*30,At.z+Math.cos(At.dir)*30,3.6])}for(Z.push([u.x,u.z,1.3]);Z.length<24;){let P=g()*Math.PI*2,Mt=90+g()*(xs-140),at=Math.sin(P)*Mt,At=Math.cos(P)*Mt;h(at,At).d>25&&!B(at,At)&&!(z.get(V(at,At,20))||[]).some(lt=>Math.hypot(lt.x-at,lt.z-At)<lt.r+4)&&Z.push([at,At,1.3])}a.forEach((P,Mt)=>{let at=Df[P]();for(let At=0;At<200;At++){let lt=_s[Mt]+(g()-.5)*1.7,kt=70+g()*190,yt=Math.sin(lt)*kt,Ft=Math.cos(lt)*kt,F=h(yt,Ft),T=F.d>24&&!B(yt,Ft)&&Math.hypot(yt-u.x,Ft-u.z)>u.r+14&&!Z.some(([ft,It])=>Math.hypot(ft-yt,It-Ft)<18);for(let ft=-1;ft<=1&&T;ft++)for(let It=-1;It<=1;It++)(z.get(V(yt+ft*20,Ft+It*20,20))||[]).some(Dt=>Math.hypot(Dt.x-yt,Dt.z-Ft)<9+Dt.r)&&(T=!1);if(!T&&At<199)continue;let et=[{x:yt,z:Ft,rot:Math.atan2(F.x-yt,F.z-Ft)}];nt(at.solid,et,{shadow:!0}),at.glow&&nt(at.glow,et,{material:zs});let vt=V(yt,Ft,20);z.has(vt)||z.set(vt,[]),z.get(vt).push({x:yt,z:Ft,r:5});break}});let q=new ni(.35,.35,30,8,1,!0),it=re([[new On(.8,.22,8,20),kf],[new Fn(.22,8,6),kf],...[0,1,2,3,4].map(P=>{let Mt=P/5*Math.PI*2,at=Ut(.14,.75,.14);return at.rotateZ(Mt),[at,kf,-Math.sin(Mt)*.38,Math.cos(Mt)*.38]})]),ut=v(new we({color:new wt(1.8,1.8,1.8),vertexColors:!0})),St=v(new we({color:kf,transparent:!0,opacity:.22,depthWrite:!1,blending:kn,side:Ge})),rt=Z.map(([P,Mt,at],At)=>{let lt=new Fe,kt=new te(it.clone(),ut),yt=new te(q,St);return kt.position.y=at,yt.position.y=at+17,lt.add(kt,yt),lt.position.set(P,0,Mt),lt.visible=!Y.has(At),d.add(lt),{n:At,x:P,y:at,z:Mt,group:lt,spinner:kt}});it.dispose();let Et=(P,Mt,at)=>{if(Math.hypot(P,Mt)>xs-12||B(P,Mt))return!1;for(let At=-1;At<=1;At++)for(let lt=-1;lt<=1;lt++)if((z.get(V(P+At*20,Mt+lt*20,20))||[]).some(kt=>Math.hypot(kt.x-P,kt.z-Mt)<kt.r+at))return!1;return!0},Vt=ty(d,{...ry[Ua[e]?e:"roam"],id:Ua[e]?e:"roam",ring:gi,half:lr,spokes:_s,free:Et,pave:m,steel:bo,save:c,random:en(pn(o.seed+" events")),traps:U,ramp:l[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),zt=sy(d,{spokes:_s,near:h,free:Et,random:en(pn(o.seed+" smash")),clear:(P,Mt)=>Math.hypot(P,Mt)<xs-40&&Math.hypot(P-u.x,Mt-u.z)>u.r+12&&!Z.some(([at,At])=>Math.hypot(at-P,At-Mt)<16)&&!Vt.events.some(at=>Math.hypot(at.x-P,at.z-Mt)<22||at.px!==void 0&&Math.hypot(at.px-P,at.pz-Mt)<22)}),Jt=iy(d,{rings:o.rings,ring:gi,spokes:_s,random:en(pn(o.seed+" traffic")),night:r},s),oe=ry[Ua[e]?e:"roam"].zones,_t=(P,Mt)=>Math.abs(Math.hypot(P,Mt)-gi)<20&&oe.some(([at,At])=>{let lt=oy(P,Mt);return lt>at-.06&&lt<At+.06}),Lt=G_(d,{rings:o.rings,ring:gi,spokes:_s,half:lr,night:r,clear:(P,Mt)=>!B(P,Mt)&&!_t(P,Mt)&&Math.hypot(P-u.x,Mt-u.z)>u.r+4&&!U.some(at=>Math.hypot(Math.sin(at.a)*at.far-P,Math.cos(at.a)*at.far-Mt)<18)}),Pt={pos:new X,t:new X(0,0,1),r:new X(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},$t={...x},Ot=new wt,le=0,Wt=null,Qt=null,be=0,Se=null;return{id:Ua[e]?e:"roam",roam:!0,S:[Pt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:$t,biomeName:a[0],placeAt:P=>a[Rc(P.x,P.z)],world:d,sky:S,extra:_,wheels:rt,found:Y,roads:L,lake:u,edge:xs,heightAt:f,events:Vt,traffic:Jt,smash:zt,lamps:Lt,night:r,fallen:()=>zt.count()+Lt.count(),count:()=>`${Y.size}/${rt.length} wheels, ${Vt.won()}/${Vt.events.length} events`,surface(P){le=Rc(P.x,P.z);let Mt=Math.hypot(P.x-u.x,P.z-u.z)<u.r,at=Be[a[le]];Pt.patch=Mt||h(P.x,P.z).d>lr+.5&&Math.hypot(P.x,P.z)>18,$t.grip=Mt?o.lake.grip:at.patchName==="ice"?4.2:at.grip,$t.patchName=Mt?o.lake.word:at.patchName==="ice"?"snow":at.patchName,$t.dust=at.dust},near(P,Mt){let at=[],At=Math.floor(P/20),lt=Math.floor(Mt/20);for(let kt=-1;kt<=1;kt++)for(let yt=-1;yt<=1;yt++){let Ft=z.get(`${At+kt},${lt+yt}`);Ft&&at.push(...Ft)}return at.push(...Jt.solids(P,Mt)),at},nearestRoad:(P,Mt)=>h(P,Mt),update(P,Mt){let at=Vt.update(P,Mt,Jt.busy),At=Jt.update(P,Mt,!Vt.line);at=at||At,Lt.update(P,Mt);let lt=zt.update(P,Mt);lt&&!at&&(at=Vt.line?{nitro:lt.nitro,strike:lt.strike}:lt);for(let yt of rt)!Y.has(yt.n)&&Math.hypot(yt.x-P.x,yt.z-P.z)<3.2&&Math.abs(P.y+1-yt.y)<3&&(Y.add(yt.n),ht.set("wheels"+c,[...Y]),yt.group.visible=!1,at={text:Y.size===rt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Y.size}/${rt.length}`,secs:2,tone:880});let kt=Math.round(Math.hypot(P.vx,P.vz)*3.6);for(let yt of U){let Ft=P.x*Math.sin(yt.a)+P.z*Math.cos(yt.a),F=Math.abs(P.x*Math.cos(yt.a)-P.z*Math.sin(yt.a));if(Wt&&F<lr+1&&(Wt[yt.k]-yt.far)*(Ft-yt.far)<0&&kt>40){let T=ht.get("trap"+c+yt.k)||0;kt>T&&ht.set("trap"+c+yt.k,kt),at=Vt.record("trap"+yt.k,kt)}}if(Wt=U.map(yt=>P.x*Math.sin(yt.a)+P.z*Math.cos(yt.a)),P.air&&!Qt&&(Qt={x:P.x,z:P.z,t:0}),Qt&&P.air&&(Qt.t+=Mt),Qt&&!P.air){let yt=Math.round(Math.hypot(P.x-Qt.x,P.z-Qt.z));if(Qt.t>.45&&yt>=5){let Ft=ht.get("jump"+c)||0;yt>Ft&&ht.set("jump"+c,yt),at=Vt.record("jump",yt)}Qt=null}return at},moved(){Wt=null,Qt=null,Vt.stop(),Jt.stop()},frame(P,Mt,at,At,lt){Jt.frame(P,Mt,()=>!at&&!Vt.target,At,lt),zt.frame(P),Lt.frame(P),be+=Mt;let kt=Be[a[Rc(P.x,P.z)]].air;kt!==Se&&(Se=kt,i(kt));for(let yt of rt)yt.spinner.rotation.y=be*2+yt.n;for(let yt of D.values())yt.visible=Math.hypot(yt.userData.x-P.x,yt.userData.z-P.z)<430;n.fog.color.lerp(y(Ot,Rc(P.x,P.z)),Math.min(1,Mt*1.5))}}}var O2="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",ly=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>O2[n%32]).join(""),Gm=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Vm=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Cc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}",jI=new RegExp(`^(?:roam|roam-isles|${Cc})$`);var wo=40,B2=.045;function cy(n,t,e){let i=new Map,s=new X;function r(l){let c=document.createElement("div"),h=document.createElement("i"),f=document.createElement("span");c.className="tag",c.append(h,f),e.append(c);let p=new Float32Array(wo*12),u=new Float32Array(wo*16),d=[];for(let y=0;y<wo-1;y++)for(let S of[0,2]){let v=y*4+S;d.push(v,v+1,v+5,v,v+5,v+4)}let _=new Me;_.setIndex(d),_.setAttribute("position",new tn(p,3)),_.setAttribute("color",new tn(u,4));let g=new te(_,new we({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ge,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:f,ribbon:g,geo:_,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let f=l.trail.at(-1);f&&Math.hypot(f.x-c.x,f.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=B2,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>wo-1&&l.trail.shift());let p=[...l.trail,c],u=new wt(c.colour);for(let d=0;d<wo;d++){let _=p[Math.max(0,d-(wo-p.length))],g=Ct((d-(wo-p.length))/p.length,0,1),x=2.2,y=_.x-Math.sin(_.h)*x,S=_.z-Math.cos(_.h)*x,v=.3+g*.55,E=Math.cos(_.h)*v,M=-Math.sin(_.h)*v;l.pos.set([y-E,_.y+.75,S-M,y+E,_.y+.75,S+M,y,_.y+.45,S,y,_.y+1.15,S],d*12);for(let m=0;m<4;m++)l.col.set([u.r,u.g,u.b,g*.8],(d*4+m)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let p of i.keys())l.some(u=>u.id===p)||o(p);if(!l.length)return;t.updateMatrixWorld();let f=Math.tan(t.fov*Math.PI/360);for(let p of l){let u=i.get(p.id)||r(p.id);a(u,p,h),s.set(p.x,p.y+2.7,p.z).applyMatrix4(t.matrixWorldInverse);let d=s.z>-1,_=Math.max(1,Math.abs(s.z)),g=s.x/(_*f*t.aspect),x=d?-1:s.y/(_*f),y=d?"\u25BC ":g<-.92?"\u25C0 ":g>.92?"\u25B6 ":"";g=Ct(g,-.86,.86),x=Ct(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((g+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let S=Math.hypot(p.x-c.x,p.z-c.z),v=`${y}${p.name} ${Vr(S,S<100?1:10)}`;v!==u.said&&(u.said=v,u.text.textContent=v),u.dot.style.background=p.colour,u.tag.style.opacity=S<9&&!y?.35:1}}}}var hy="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",uy=280,cr={go:.15,side:.25,turn:.06,high:.3};function Wm(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(uy,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),f=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,d=De(f[0],p[0],u),_=De(f[1],p[1],u),g=De(f[2],p[2],u),x=f[3]+Oe(f[3],p[3])*u,y=1/0,S=o;for(let D=Math.max(0,o-10);D<=Math.min(i.length-1,o+45);D++){let z=(i[D].pos.x-d)**2+(i[D].pos.z-g)**2;z<y&&(y=z,S=D)}o=S;let v=i[o],E=d-v.pos.x,M=g-v.pos.z,m=E*v.r.x+M*v.r.z,b=Ct(Math.round(((o-s)*dn+E*v.t.x+M*v.t.z-a)/cr.go),0,255);a+=b*cr.go;let L=_-v.pos.y-Wn(v,m)-(E*v.t.x+M*v.t.z)*k2(i,o),R=b*65536+Ct(Math.round(m/cr.side)+32,0,63)*1024+Ct(Math.round(Oe(Math.atan2(v.t.x,v.t.z),x)/cr.turn)+16,0,31)*32+Ct(Math.round(L/cr.high),0,31);for(let D of[262144,4096,64,1])l+=hy[Math.floor(R/D)%64]}return l}var k2=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/dn:0;function Xm(n,t,e){if(n.length%4||n.length<40||n.length>uy*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,f)=>h*64+hy.indexOf(f),0);o+=Math.floor(c/65536)*cr.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*cr.side,turn:(Math.floor(c/32)%32-16)*cr.turn,high:c%32*cr.high})}let a=(l,c,h)=>{let[f,p,u,d]=[c-1,c,c+1,c+2].map(_=>r[Ct(_,0,r.length-1)][l]);return p+.5*h*(u-f+h*(2*f-5*p+4*u-d+h*(3*(p-u)+d-f)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),f=Math.floor(h),p=h-f,u=Ct(s+a("gone",f,p)/dn,0,i.length-1.001),d=Math.floor(u),_=u-d,g=i[d],x=i[d+1],y=Ct(a("side",f,p),-8,8),S=Math.atan2(g.t.x,g.t.z),v=E=>De(g.pos[E]+g.r[E]*y,x.pos[E]+x.r[E]*y,_);return[v("x"),De(g.pos.y,x.pos.y,_)+Wn(g,y)+Math.max(0,De(r[f].high,r[f+1].high,p)),v("z"),S+Oe(S,Math.atan2(x.t.x,x.t.z))*_+De(r[f].turn,r[f+1].turn,p)]})}var Wr={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>Aa.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},$m=Object.keys(Wr),z2=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${$m.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Wr[n].glsl};`).join(`
`)}
  return 0.0;
}
`,Hf="1.5",fy=n=>n.setRGB(n.r**Hf,n.g**Hf,n.b**Hf);function dy(n){let t={uPattern:{value:0},uSecond:{value:new wt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+z2).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+Hf+" ) );")},t}var py=(n,t,e)=>{n.uPattern.value=Math.max(0,$m.indexOf(t)),n.uSecond.value.set(e)},my=(n,t,e,i)=>Wr[$m[n.uPattern.value]].look(t,e,i);var H2=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Wf=n=>Object.assign(new Zl(n),{onBeforeCompile:H2}),G2=(n,t)=>new we({color:new wt(n).multiplyScalar(t)}),gy=Wf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Gf=Wf({color:14278374,metalness:1,roughness:.18}),V2=new Ni({color:1316379,metalness:.2,roughness:.6}),xy=new Ni({color:1052948,roughness:.85}),W2=G2(16773583,2.3),X2=new Ni({color:14100014,roughness:.4});function Vf(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],f=Aa.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,d=(h-o)/Math.max(.001,c-r)*p,_=f*f,g=_*f;return(2*g-3*_+1)*o+(g-2*_+f)*u+(-2*g+3*_)*l+(g-_)*d}}var Te=-2.16,je=2.3,My={Comet:{width:[[Te,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[je,.8]],shoulder:[[Te,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[je,.47]],deck:[[Te,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[je,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Te,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[je,.96]],shoulder:[[Te,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[je,.72]],deck:[[Te,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[je,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Te,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[je,.6]],shoulder:[[Te,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[je,.4]],deck:[[Te,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[je,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Te,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[je,1]],shoulder:[[Te,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[je,.8]],deck:[[Te,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[je,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Te,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[je,.72]],shoulder:[[Te,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[je,.52]],deck:[[Te,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[je,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Te,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[je,.74]],shoulder:[[Te,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[je,.74]],deck:[[Te,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[je,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Te,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[je,1]],shoulder:[[Te,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[je,.9]],deck:[[Te,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[je,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},$2=n=>({width:Vf(n.width),shoulder:Vf(n.shoulder),deck:Vf(n.deck)}),hr=.46,Oa=[[1.36,.99],[-1.32,1.05]];function q2(n){let t=.32;for(let[e]of Oa){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,hr+Math.sqrt(s*s-i*i)))}return t}function Y2({width:n,shoulder:t,deck:e},i){let s=n(i),r=q2(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Fa(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((f,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],f)});for(let f=0;f<t.length-1;f++)if(s((t[f]+t[f+1])/2))for(let p=0;p<a-1;p++){let u=h+f*a+p,d=u+1,_=u+a,g=_+1;c>0?o.push(u,d,_,d,g,_):o.push(u,_,d,d,_,g)}}let l=new Me;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function _y(n,t,e){let i=new Di([...n.map(([r,o])=>new bt(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new bt(-r,o))]),s=new co(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function yy(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new He().compose(new X(i,s,r),new Pi().setFromEuler(new Hi(o,a,l)),new X(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Gr(e)]))}}}var me=(n,t,e)=>new En(n,t,e),An=(n,t,e=16,i=n)=>new ni(n,i,t,e),Z2={};function J2(n){let t=My[n],e=$2(t),{width:i,deck:s}=e,r=yy(),o=[];for(let M=0;M<=72;M++)o.push(Te+(je-Te)*M/72);let a=o.map(M=>Y2(e,M));r.add("trim",Fa(a,o,0,3)),r.add("paint",Fa(a,o,3,9)),r.add("paint",_y(a[0],Te,!1)),r.add("paint",_y(a.at(-1),je,!0));let l=Vf(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let m=l(M),b=s(M)-.02,L=Math.max(0,m-b),R=Math.min(1,L/.5);return[[.86-.06*R,b],[.84-.26*R,b+L*.9],[(.84-.26*R)*.86,b+L*.975],[0,b+L]]});r.add("glass",Fa(h,c,0,1)),r.add("paint",Fa(h,c,1,2));let f=t.front-.72;r.add("paint",Fa(h,c,2,3,M=>M>t.glassTail&&M<f)),r.add("glass",Fa(h,c,2,3,M=>M<=t.glassTail||M>=f));for(let M of[-1,1]){let m=Math.max(t.glassTail+.1,-.62),b=s(m);r.add("paint",me(.05,l(m)-b,.11),M*.71,(l(m)+b)/2-.02,m,0,0,M*.42);for(let L of[-.62,.62])r.add("trim",me(.012,.42,.018),M*(i(L)+.003),.66,L,0,0,M*-.04);r.add("chrome",me(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(je)-.43;if(r.add("trim",me(p*1.85,.05,.24),0,.29,2.2),r.add("trim",me(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",An(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",An(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",me(.5,.03,.03),0,.62,2.32),r.add("chrome",me(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",me(p*1.8,.2,.04),0,s(je)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",An(.115,.05,18),M,s(je)-.13,2.32,Math.PI/2),r.add("head",An(.09,.05,18),M,s(je)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",me(.74,.014,.03),0,s(je)+M,2.325)}else if(n==="Wisp")r.add("head",me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",me(.56,.04,.24),M*p/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",me(.46,.045,.085),M*p/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",me(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let L=0;L<3;L++)r.add("trim",me(.05,.035,.5),M*(i(-.9)-.06+L*.012),.56+L*.085,-.9,.12);let m=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",me(.2,.035,.05),M*(b-.14),m-.03,t.front-.28),r.add("paint",me(.14,.085,.1),M*b,m,t.front-.28,0,M*.2)}let d=i(Te),_=s(Te)-.16;if(r.add("trim",me(d*1.8,.26,.05),0,_-.02,Te-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let m of[0,.15])r.add("brake",An(.075,.05,16),M*(d-.2),_-.08+m,Te-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let m=0;m<3;m++)r.add("brake",me(.15,.16,.04),M*(d-.2-m*.2),_,Te-.045);else{if(r.add("brake",me(d*1.67,.085,.04),0,_+.02,Te-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",me(.3,.05,.04),M,_-.08,Te-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",An(.07,.05,16),M*.62,_-.1,Te-.04,Math.PI/2)}r.add("chrome",me(.44,.12,.02),0,_-.085,Te-.05),r.add("trim",me(.34,.05,.02),0,_-.085,Te-.055),r.add("trim",me(1.7,.14,.3),0,.36,Te+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",me(.035,.13,.36),M,.31,Te);for(let M of[-.55,.55])r.add("chrome",An(.095,.2),M,.47,Te-.04,Math.PI/2),r.add("trim",An(.068,.02),M,.47,Te-.145,Math.PI/2);for(let[M,m]of Oa)for(let b of[-1,1])r.add("trim",An(.25,.04,20),b*(m+.08),hr,M,0,0,Math.PI/2),r.add("caliper",me(.07,.14,.2),b*(m+.125),hr+.15,M);if(n==="Comet"){let M=new Di;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let m=new js(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});m.translate(0,0,-1.04),m.rotateY(-Math.PI/2),r.add("paint",m,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",me(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",me(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",me(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",me(1,.05,.09),0,1.57,.02);for(let m of[-.36,-.12,.12,.36])r.add("trim",me(.19,.14,.09),m,1.65,.02),r.add("head",me(.14,.09,.02),m,1.65,.07);for(let m of[-1,1])r.add("trim",me(.36,.32,.04),m*1.02,.3,-1.92);let M=new On(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of Oa)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),hr-.02,m)}else if(n==="Thumper"){let M=(m,b,L)=>{for(let R of[-1,1])for(let D=0;D<16;D++){let z=m+(b-m)*D/16,k=m+(b-m)*(D+1)/16,V=L(z),J=L(k);r.add("trim",me(.2,.012,Math.hypot(k-z,J-V)+.012),R*.2,(V+J)/2+.034,(z+k)/2,-Math.atan2(J-V,k-z))}};M(t.front,je-.06,s),M(t.glassTail,f,m=>l(m)-.03),r.add("paint",me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",me(2,.07,.26),0,s(Te)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",me(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",me(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",me(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",me(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",me(.88,.03,.04),0,2,M);r.add("caliper",me(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",me(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",An(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new ts(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let m of[-1,1])r.add("paint",me(.1,.34,1.5),m*1.03,1.05,-1.38),r.add("trim",me(.13,.04,1.52),m*1.03,1.235,-1.38);r.add("paint",me(2,.34,.09),0,1.05,-2.1),r.add("trim",me(1.94,.03,1.42),0,.925,-1.38);for(let m of[-1,1])r.add("trim",An(.05,.72,10),m*.82,1.52,-.86),r.add("trim",An(.045,.95,10),m*.82,1.45,-1.18,.72);r.add("trim",An(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let m of[-.54,-.18,.18,.54])r.add("trim",An(.12,.1,14),m,1.98,-.86,Math.PI/2),r.add("head",An(.095,.1,14),m,1.98,-.84,Math.PI/2);for(let m of[-.42,.42])r.add("chrome",An(.04,.62,10),m,.62,2.44);for(let m of[.4,.66,.92])r.add("chrome",An(.04,m>.9?.9:1.5,10),0,m,2.45,0,0,Math.PI/2);r.add("trim",An(.05,.95,10),1,1.42,.78),r.add("trim",me(.13,.13,.16),1,1.9,.82);let M=new On(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[m]of Oa)for(let b of[-1,1])r.add("trim",M,b*(i(m)-.01),hr-.02,m);r.add("caliper",An(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new On(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Di;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let m=new js(M,{depth:.05,bevelEnabled:!1});m.translate(0,0,-.025),m.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",m,b*.9,.96,-1.65),r.add("paint",An(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[hr,-.08],[hr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,m])=>new bt(M,m)),x=new ql(g,24);x.rotateZ(Math.PI/2);let y=yy(),S=t.spokes,v=new On(.29,.035,8,24);v.rotateY(Math.PI/2);for(let M of[-1,1]){y.add("rim",v,M*.19);for(let m=0;m<S*2;m++){let b=(Math.floor(m/2)/S+(m%2?.2:-.2)/S)*Math.PI*2;y.add("rim",me(.035,.27,.15/S+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}y.add("rim",An(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,m)=>{let b=new Nr(M,m,12,1,!0);return b.translate(0,m/2,0),b.rotateX(-Math.PI/2),b};return{lamp:_,body:r.merged(),tyre:x,rim:y.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var by=(n,t)=>new we({color:new wt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:kn,depthWrite:!1,side:Ge}),K2=by(16738836,1.15),j2=by(3120383,1.25),Q2=new bi({map:es(),color:16722462,transparent:!0,opacity:0,blending:kn,depthWrite:!1});function qm(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Wf({color:t,metalness:.75,roughness:.24,envMap:Gf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var vy=85,tA=new fi({vertexColors:!0});function eA(n,t,e,i){let s=i.uSecond.value,r=new wt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new wt,c=(f,p,u=0,d=0,_=0,g=1)=>{let x=f.index?f.toNonIndexed():f.clone(),y=x.attributes.position.count,S=new Float32Array(y*3);l.set(p);for(let v=0;v<y;v++)l.toArray(S,v*3);if(p===e)for(let v=0,E=x.attributes.position;v<y;v++)fy(r.copy(l).lerp(s,my(i,E.getX(v),E.getY(v),E.getZ(v)))).toArray(S,v*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,d,_),x.setAttribute("color",new tn(S,3)),a.push(x)};for(let[f,p]of Object.entries(n.body))o[f]!==void 0&&c(p,o[f],0,t.lift,0);for(let[f,p]of Oa)for(let u of[-1,1]){let d=[u*p,hr*t.wheel,f,t.wheel];c(n.tyre,1052948,...d),c(n.rim,13225430,...d)}let h=new te(Gr(a).scale(t.size||1,t.size||1,t.size||1),tA);return h.castShadow=!0,h.visible=!1,a.forEach(f=>f.dispose()),h}function Ym(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?vy-10:vy);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function Ic(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),py(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Hs(n=15659509,t=!1,e="Comet"){let i=My[e],s=Z2[e]||=J2(e),r=new Fe,o=new Fe,a=i.size||1;r.add(o);let l=new Fe;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Wf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=dy(c),f=new Ni({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:V2,glass:gy,chrome:Gf,head:W2,brake:f,caliper:X2,rubber:xy};for(let[x,y]of Object.entries(s.body)){let S=new te(y,p[x]);S.castShadow=x==="paint"||x==="trim",S.receiveShadow=x==="paint",l.add(S)}let u=[],d=[];for(let[x,y]of Oa)for(let S of[-1,1]){let v=new Fe,E=new Fe;v.position.set(S*y*a,hr*i.wheel*a,x*a),v.scale.setScalar(i.wheel*a),v.add(E);let M=new te(s.tyre,xy);M.castShadow=!0;let m=new te(s.rim,Gf);d.push(m),E.add(M,m),r.add(v),u.push({hub:v,spin:E,front:x>0})}let _=[];for(let x of[-.55,.55]){let y=new Fe;y.position.set(x,.47,Te-.14),y.visible=!1,y.add(new te(s.flameOuter,K2),new te(s.flameInner,j2)),l.add(y),_.push(y)}let g=new Li(Q2.clone());if(g.position.set(0,s.lamp,Te-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new we({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(y=>{y.isMesh&&(y.material=x,y.castShadow=y.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>eA(s,i,c.color,h),body:o,wheels:u,rims:d,flames:_,halo:g,skin:c,brake:f,shiny:[c,gy,Gf]},r}var ys={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},Eo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},Zm={Bronze:1,Silver:2,Gold:3},To=()=>{let n=ht.get("tour");return n&&typeof n=="object"?n:{}},Sy=(n,t)=>{let e=Zm[n]||0;e>(ht.get("rank")||0)&&ht.set("rank",e);let i=To();t.startsWith("tour-")&&e>(i[t]||0)&&ht.set("tour",{...i,[t]:e})},Jm=n=>Object.keys(Zm).find(t=>Zm[t]===n)||"",nA=()=>(ht.get("wheels")?.length||0)+(ht.get("wheels-isles")?.length||0),Km=n=>{let t=ys[n].need;if(!t)return!0;let e=Object.values(To());return nA()>=t.wheels||t.medal&&(ht.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},wy=n=>{let t=ys[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var jm=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function Ey(n){return jm.map(t=>{let e=Hs(t.paint,!1,t.body);return Ic(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function iA({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*dn/(53.5+17*i)}function Ty(n,t){let{S:e,start:i,finish:s}=t,r=iA(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(f=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(f.curve),1e-4))));for(let f=l.length-2;f>=0;f--)l[f]=Math.min(l[f],Math.sqrt(l[f+1]**2+44*dn));l[i]=0;for(let f=i+1;f<l.length;f++)l[f]=Math.min(l[f],Math.sqrt(l[f-1]**2+2*o.accel*dn));o.times=new Array(e.length).fill(0);for(let f=i+1;f<e.length;f++)o.times[f]=o.times[f-1]+dn/Math.max(3,(l[f]+l[f-1])/2);let c=r*o.ease/o.times[s],h=l.map(f=>f/c);o.times=o.times.map(f=>f*c),o.finishTime=o.times[s],rA(o,t,h,a/c/c)}}var sA={Gold:.955,Silver:.985,Bronze:1.035};function Ay(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*sA[r.medal]))}var Xf=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function rA(n,t,e,i){let{S:s}=t,r=s.length,o=Xf(s.map((u,d)=>Ct(n.lane*(1-Math.min(1,n.times[d]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let d=o[u.i]>=u.off?1:-1,_=3.2;if(Math.abs(o[u.i]-u.off)>_)continue;let g=Math.abs(u.off+d*_)<6?u.off+d*_:u.off-d*_;for(let x=-30;x<=22;x++){let y=u.i+x;if(y<0||y>=r)continue;let S=Ct(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[y]=De(o[y],g,S*S*(3-2*S))}}let a=s.map((u,d)=>[u.pos.x+u.r.x*o[d],u.pos.z+u.r.z*o[d]]),l=a.map((u,d)=>{let _=a[Math.min(d,r-2)],g=a[Math.min(d,r-2)+1];return Math.atan2(g[0]-_[0],g[1]-_[1])}),c=Xf(l.map((u,d)=>d?Oe(l[d-1],u)/dn:0),3),h=Xf(c.map((u,d)=>Math.sign(u)*.34*Ct((e[d]*e[d]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),f=Xf(e.map((u,d)=>d<r-1?(e[d+1]**2-u*u)/(2*dn):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/dn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:f,v:e,jumps:p,pull:t.biome.gravity||30}}function $f(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Ct((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let f=(h.i-i)*dn,p=Math.sign(f)*Ct((Math.abs(f)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,d=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let g=_===c?_.side:_.plan.line[_.i]+_.dodge,x=d+h.dodge-g;_!==h&&Math.abs(h.i-_.i)*dn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Ct(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-d,6-d)}Pc(h,t)}}function Pc(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>De(g[s],g[s+1],c),c=Ct((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,f=n.car.userData;n.x=De(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=De(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=De(r.y,o.lift<r.lift-1?r.y:o.y,c)+Wn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/dn;n.air=!1;for(let g of a.jumps){let x=i-g.at,y=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&y>p&&(p=y,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let d=a.h[s]+Oe(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(u),d+n.slip,n.air?0:Math.atan(r.bank)),f.body.rotation.z=Ct(n.v*n.v*_/42,-1,1)*.085,f.body.rotation.x=-Ct(n.push/36,-1,1)*.065,n.braking=n.push<-7,f.brake.emissiveIntensity=n.braking?3.4:2,f.halo.visible=n.braking;for(let g of f.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Ct(_*9-n.slip*1.1,-.5,.5))}var Ms=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],vs="week",Dc=2;function Lc(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var Qm=null;function Yf(n=Lc()){if(Qm?.week===n)return Qm;let t=en(pn("week "+n)),e=en(pn("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(Sc(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",Pf(t)));return Qm={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var Ao=n=>n.k===vs?Yf(n.week):Ms[n.k],Nc={Relaxed:.93,Normal:1,Expert:1.05},Ry=[10,7,5,3],Ro="You",t0=(n,t)=>({k:n,...n===vs&&{week:Lc()},level:t,race:0,points:Object.fromEntries([Ro,...jm.map(e=>e.name)].map(e=>[e,0])),last:[]}),Zf=n=>n.k===vs?Ao(n).tracks[n.race]:`tour-${Ms[n.k].tracks[n.race]}${Ms[n.k].how||""}`,Ba=n=>n.race>=Ao(n).tracks.length,oA={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Cy(n,t){let[e,i]=oA[t.medal],s=en(pn(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Nc[n.level]}function Iy(n,t){t.forEach((e,i)=>{n.points[e]+=Ry[i]}),n.last=t,n.race++,ht.set("cupNow",Ba(n)?null:n)}var e0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Ry[n.last.indexOf(t)]||0})),Co=()=>{let n=ht.get("cups");return n&&typeof n=="object"?n:{}};function Py(n,t){if(n.k===vs){let s=Ly(),r=t===1&&s.place!==1;return n.week<s.week?!1:(ht.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=Co(),i=Ms[n.k].name;t<(e[i]||9)&&ht.set("cups",{...e,[i]:t})}function Ly(){let n=ht.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===Lc()?{week:n.week,place:n.place,won:t}:{week:Lc(),place:0,won:t}}function Jf(){let n=ht.get("cupNow"),t=n&&(Ms[n.k]||n.k===vs&&n.week===Lc())&&Nc[n.level]&&t0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Ba(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var qf={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Dy(n){let t=Co(),e=Jf(),i=Ly(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[vs,Yf()],...Ms.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===vs?o.tracks.map(d=>{let _=ss(d);return`${vo(_).emoji} ${_.name}${_.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(d=>`${(o.how==="s"?Tm(Vn[d-1][1]):Be[Vn[d-1][1]]).emoji} ${Vn[d-1][0]}`).join(", ");let f=t[o.name],p=f?`${qf[f]||""} Best: ${s(f)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${qf[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${Dc} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===vs?u:p,a.type="button",a.className="cuppick"+(r===vs?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var Ny=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],aA=[14723374,12174550,12154431];function Uy(n){let t=null,e=0,i=new X;function s(){t=new Fe,Ny.slice(0,3).forEach(({x:o,h:a},l)=>{mi(3.7,a,5.6,1778227,o,a/2,0,t),mi(3.8,.12,5.7,aA[l],o,a-.04,0,t);let c=La(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:f,car:p},u)=>{let{x:d,h:_,z:g=0}=Ny[u],x=new X(d,_+.02,g).applyAxisAngle(new X(0,1,0),c).add(t.position);f?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var Uc=20,Kf=["TV","Chase","Low","Above","Free"],Fy=["roadside","low","roadside","above","front","roadside","chase","circle"],ky=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Oy=10,By=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function zy(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,f=0,p=0,u=0,d=new X,_=new X;function g(v,E,M){let m=Math.max(0,E),b=1/0;for(let L=m;L<=Math.min(t.n,M);L++){let R=t.S[L].pos,D=(R.x-v[0])**2+(R.z-v[2])**2;D<b&&(b=D,m=L)}return m}let x=(v,E=v.i)=>{let M=t.S[E];return(v.x-M.pos.x)*M.r.x+(v.z-M.pos.z)*M.r.z};function y(v){let E=n.position,M=g([E.x,0,E.z],v.i-10,v.i+10),m=t.S[M],b=x(E,M),L=b-Ct(b,-pe-.3,pe+.3);E.x-=m.r.x*L,E.z-=m.r.z*L,E.y=Math.max(E.y,m.y+Wn(m,b)+.5)}function S(v,E,M){h-=M;let m=c==="roadside"&&v.i>u&&Math.hypot(d.x-v.x,d.z-v.z)>46;if(h>0&&!m)return c;let b=L=>t.S.slice(v.i,v.i+L).some(R=>R.tunnel);if(c=Fy[l++%Fy.length],h=4.2+l*7%5*.4,f=v.h,c==="roadside"){let L=v.i+Math.round(Ct(E*1.5,24,88)/dn),R=l%4<2?1:-1,D=0,z=0;for(let k=0;k<24&&!z;k++){let V=L+(k>>1)*2,J=k%2?-R:R;!t.beside.some(([nt,A,C])=>A===J&&Math.abs(nt-V)<=C)&&!t.S.slice(Math.max(0,V-30),V+4).some(nt=>nt.lift)&&(D=V,z=J)}if(!z||D>t.n-3||b(D-v.i+14))c="low";else{let k=t.S[D],V=z*(pe+2.6);d.set(k.pos.x+k.r.x*V,k.pos.y+Wn(k,V)+1.8+l%3*.9,k.pos.z+k.r.z*V),u=D,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/Uc)},load(v){({track:t,path:e,tape:i=null,hits:s=[]}=v),l=0,this.seek(0)},seek(v){r=Ct(v,0,this.length),a=0,h=0;let E=Math.floor(r*Uc);o=i?i[E][0]:g(e[E],0,t.n)},play(v){return this.paused?!1:r>=this.length?(a+=v)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+v*this.speed),!1)},pose(v,E){let M=Math.min(e.length-2,Math.floor(r*Uc)),m=Ct(r*Uc-M,0,1),b=C=>e[Ct(C,0,e.length-1)],[L,R,D,z]=[M-1,M,M+1,M+2].map(b),k=Math.hypot(D[0]-R[0],D[2]-R[2])>12;v.x=k?R[0]:By(L[0],R[0],D[0],z[0],m),v.z=k?R[2]:By(L[2],R[2],D[2],z[2],m),v.y=k?R[1]:De(R[1],D[1],m),v.h=R[3]+Oe(R[3],D[3])*m;let V=r>=this.length||k?0:Uc;if(v.vx=(D[0]-R[0])*V,v.vz=(D[2]-R[2])*V,v.vy=(D[1]-R[1])*V,!i)return v.i=o=g(R,o-2,o+12),v.drifting=v.air=!1,v.boost=v.steer=v.charge=0,null;let J=i[M],nt=i[M+1]||J,A=C=>De(J[C],nt[C],m);return v.i=J[0],v.drifting=!!J[1],v.boost=J[2],v.air=!!J[3],v.steer=A(4),v.charge=J[5],v.lead=A(6),E.roll=A(7),E.pitch=A(8),E.y=A(9),v.drifting&&(v.h-=v.steer*.2),J.slice(Oy).map((C,B)=>A(Oy+B))},hitsSoFar:()=>s.filter(v=>v.at<=r),film(v,E){let M=Math.hypot(v.vx,v.vz),m=n.aspect<1?1.35:1;f+=Oe(f,v.h)*(1-Math.exp(-7*E)),p+=E*.3;let b=(D,z,k)=>n.position.set(v.x+Math.sin(D)*z*m,v.y+k,v.z+Math.cos(D)*z*m),L=50;_.set(v.x,v.y+.8,v.z);let R=this.shot==="TV"?S(v,M,E):this.shot.toLowerCase();if(R==="roadside")n.position.copy(d),L=Ct(Math.atan(5.5*m/Math.max(4,d.distanceTo(_)))*115,12,62);else if(R==="chase")b(f+Math.PI,7.4,2.7),_.y+=.5,L=62;else if(R==="low")b(f+Math.PI*(x(v)>0?1.2:.8),5,.75),_.x+=Math.sin(v.h)*3,_.z+=Math.cos(v.h)*3,L=66;else if(R==="front")b(f+.35,6.4,1.3),L=56;else if(R==="above")b(f+Math.PI*.85,19,15),L=44;else if(R==="circle")b(p,9.5,2.6),L=52;else{let{yaw:D,up:z,far:k}=this.free,V=Math.cos(z)*k;n.position.set(v.x+Math.sin(D)*V,v.y+.7+Math.sin(z)*k,v.z+Math.cos(D)*V)}["chase","low","front","circle"].includes(R)&&y(v),n.lookAt(_),n.fov=L,n.updateProjectionMatrix()}}}async function Hy(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let f=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[f]}))try{return await navigator.share({files:[f]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var ka={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Gy=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,Vy=()=>Object.fromEntries(Object.entries(ka).map(([n,[,t]])=>[n,[...t]])),$i=Vy();{let n=ht.get("keys");n&&Object.keys(ka).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Gy.test(e)))&&($i=Object.fromEntries(Object.keys(ka).map(t=>[t,n[t].slice(0,2)])))}var jf=n=>Object.keys($i).find(t=>$i[t].includes(n));function Wy(n,t){if(!Gy.test(t))return!1;let e=$i[n][0],i=jf(t);return i===n?$i[n].sort((s,r)=>(r===t)-(s===t)):(i&&($i[i]=$i[i].filter(s=>s!==t),$i[i].length||($i[i]=[e])),$i[n][0]=t),ht.set("keys",$i),!0}function Xy(){$i=Vy(),ht.drop(n=>n==="keys")}var $y=null,qy=async()=>{try{$y=await navigator.keyboard?.getLayoutMap?.()}catch{}},n0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},lA=n=>(!n0[n]||n0[n].length===1&&!n.startsWith("Arrow"))&&$y?.get(n)?.toUpperCase()||n0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Kn=n=>[...new Set($i[n].map(lA))];var Zy="BOOTSPRINT1.",ur=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,td=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},za=(n,t,e=()=>!1)=>{let i={...td(n)};for(let[s,r]of Object.entries(td(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&ur(r)&&(i[s]=ur(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Qf=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),ed={tour:za,stats:za,eventWins:za,cups:(n,t)=>za(n,t,()=>!0),events:(n,t)=>za(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>za(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Qf(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Qf(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!ur(t.won)||!ur(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>Qf(n,t,e=>typeof e=="string"&&!!ms(e)).slice(0,8),badges:(n,t)=>Qf(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!ur(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])ed[n]=(t,e)=>ur(e)?ur(t)?Math.max(t,e):e:t;var cA=new RegExp(`^(?:${Cc})$`);async function Jy(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var Yy=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},hA=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function Ky(){let n={best:{}};for(let e in ed){let i=ht.get(e);i!==null&&(n[e]=i)}for(let e of ht.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=ht.get(e);ur(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return Zy+(typeof CompressionStream=="function"?"z"+Yy(await Jy(t,new CompressionStream("deflate-raw"))):"p"+Yy(t))}async function jy(n){let t=new RegExp(`${Zy.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=hA(t[2]);if(t[1]==="z"&&(s=await Jy(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=td(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in ed)if(e[s]!==void 0&&e[s]!==null){let r=ed[s](ht.get(s),e[s]);r!=null&&ht.set(s,r)}let i=0;for(let[s,r]of Object.entries(td(e.best)).slice(0,1e3)){if(!cA.test(s)||!Array.isArray(r)||!r.every(ur)||r[0]<12||r.length>8)continue;let o=ht.get("best4."+s);o&&o.time<=r[0]||(ht.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Xn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),tv=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ii=()=>tv(new Date),uA=()=>{let n=new Date;return n.setDate(n.getDate()-1),tv(n)};function i0(){let n=ht.get("streak");return n&&(n.day===ii()||n.day===uA())?n.n|0:0}function ev(){let n=ht.get("streak");if(n?.day===ii())return n.n|0;let t=i0()+1;return ht.set("streak",{day:ii(),n:t}),t}function nv(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function s0(n){let t=new RegExp(`^#race=(${Cc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!ms(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function nd(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function iv(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Ha={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},Qy=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function sv({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:f}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${Qy(l,"drift boost")}`,c?`\u{1F4A5} ${Qy(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${Ha[r||""]} ${Xn(s)}, ${o} place`,a.map(d=>Ha[d]).join(""),u.join("  "),f&&`Beat my time: ${f}`].filter(Boolean).join(`
`)}var lv=n=>{let t=ht.get(n);return t&&typeof t=="object"?t:{}},Ga=lv("stats"),id=lv("goals"),Va=!1;function sd(){let n=ii();return id.day!==n&&(id={day:n,n:{},done:[]}),id}var r0=!1,o0=n=>{r0=n};function on(n,t=1){if(r0)return;let e=sd();Ga[n]=(Ga[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Va=!0}function Io(n,t){if(r0)return;let e=sd();t>(Ga[n]||0)&&(Ga[n]=t,Va=!0),t>(e.n[n]||0)&&(e.n[n]=t,Va=!0)}function dr(){!Va||dr.off||(Va=!1,ht.set("stats",Ga),ht.set("goals",id))}function a0(){Va=!1,dr.off=!0}var Ne=n=>Ga[n]||0,fr=n=>n===1?"":"s",rv=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${fr(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${fr(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${fr(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${fr(n)}`,[1,2]],["km",n=>`Drive ${So(n)}`,[6,9,15]],["roamKm",n=>`Drive ${So(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${fr(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${fr(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${fr(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${fr(n)} in free roam`,[1,2]],...Object.entries(Be).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${fr(e)} in ${t.label}`,[1,2]])];function rd(){let n=sd(),t=en(pn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=rv[Math.floor(t()*rv.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${rs(o).split(" ")[0]} of ${So(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function l0(){let n=rd().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)sd().done.push(t.i),on("stars");return n.length&&dr(),n}var Po=()=>Math.floor(Ne("stars")),fA=()=>(ht.get("wheels")?.length||0)+(ht.get("wheels-isles")?.length||0),Fc=(n,t=1)=>Object.entries(To()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,ov=()=>Object.values(Co()).filter(n=>n===1).length,av=n=>So(Math.floor(n)),dA=[["\u{1F3C1}","First Finish","Finish a race",()=>Ne("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ne("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ne("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ne("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ne("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ne("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ne("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ne("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${ar(285)}`,()=>Ne("top"),285,ar],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ne("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${So(500)}`,()=>Ne("km"),500,av],["\u{1F949}","Medal Wall",`Win a medal on all ${Vn.length} tracks`,()=>Fc(""),Vn.length],["\u{1F947}","Golden",`Win gold on all ${Vn.length} tracks`,()=>Fc("",3),Vn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Fc("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>Fc("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Fc("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",ov,1],["\u{1F451}","Clean Sweep",`Win all ${Ms.length} cups`,ov,Ms.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",fA,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(ht.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ne("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ne("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ne("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ne("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ne("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${So(15)} in one marathon`,()=>Ne("marathonKm"),15,av],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>Ne("built"),1]],Oc=()=>dA.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function c0(){let n=ht.get("badges")||[],t=Oc().filter(e=>e.won&&!n.includes(e.name));return t.length&&ht.set("badges",[...n,...t.map(e=>e.name)]),t}function cv(){let n=[...ht.get("made")||[],...Yf().tracks];ht.drop(i=>/^best4\.practice-/.test(i)||/^best4\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of ht.names())if(/^best4\.\d{4}-/.test(i)&&i.slice(6)<e){let s=ht.get(i);s?.path&&ht.set(i,{time:s.time,splits:s.splits})}}var pA={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Bc=[56,20,56],hv={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},mA=hv.rain.drops,gA=120,h0=30,u0=1400;function uv(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(B,H)=>{let U=Math.random()*Math.PI*2,Y=4+Math.random()*7;i.set([Math.cos(U)*Y,Math.sin(U)*Y*.65,H],B*3)};for(let B=0;B<70;B++)r(B,-5-Math.random()*40);let o=new Me;o.setAttribute("position",new tn(s,3));let a=new Pr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new ao(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:gA},()=>{let B=new Li(new bi({map:es(),transparent:!0,depthWrite:!1}));return B.visible=!1,n.add(B),{m:B,life:0,max:1,v:new X,grow:0,alpha:1}}),h=new Un(.38,1);h.rotateX(-Math.PI/2);let f=new ui(h,new we({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),u0);f.frustumCulled=!1,f.count=0,n.add(f);let p=[null,null],u=new Ye,d=new X,_=new Float32Array(h0*6),g=new Me;g.setAttribute("position",new tn(_,3));let x=new ao(g,new Pr({color:new wt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:kn}));x.frustumCulled=!1,n.add(x);let y=Array.from({length:h0},()=>({p:new X,v:new X,life:0})),S=0,v=0,E=0,M=420,m=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),L=new Me;L.setAttribute("position",new tn(b,3));let R=new Js({map:es(),transparent:!0,depthWrite:!1,opacity:.85}),D=new Lr(L,R);D.frustumCulled=!1,D.visible=!1,n.add(D);let z=null,k=0,V=new Float32Array(mA*6),J=new Me;J.setAttribute("position",new tn(V,3));let nt=new ao(J,new Pr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));nt.frustumCulled=!1,nt.visible=!1,n.add(nt);let A=null,C=(B,H)=>(B%H+H)%H;return{air(B){if(A=hv[B]||null,A&&nt.material.color.set(A.color).multiplyScalar(A.bright),z=pA[B]||null,!z)return;let[H,U,,,Y,Z]=z;R.color.set(H).multiplyScalar(Z?2:1),R.size=U*2,R.blending=Z?kn:kr,R.needsUpdate=!0,L.setDrawRange(0,Y)},drift(B,H,U,Y){if(nt.visible=!!A&&U,k+=B,nt.visible){let{box:rt,up:Et,speed:Vt,drift:zt,tail:Jt}=A,oe=Math.floor(A.drops*(Y?.4:1)),_t=[H.x,H.y+Et,H.z];J.setDrawRange(0,oe*2);for(let Lt=0;Lt<oe;Lt++){let Pt=m[Lt*2%m.length],$t=m[(Lt*2+1)%m.length],Ot=m[Lt*3%m.length],le=Vt*(1+Pt*.32),Wt=[Pt*97*rt[0]/44+k*zt[0],$t*61*rt[1]/22-k*le,Ot*83*rt[2]/44+k*zt[1]];for(let Qt=0;Qt<3;Qt++)Wt[Qt]=_t[Qt]+C(Wt[Qt]-_t[Qt],rt[Qt])-rt[Qt]/2;V.set([Wt[0],Wt[1],Wt[2],Wt[0]+Jt[0],Wt[1]+Jt[1],Wt[2]+Jt[2]],Lt*6)}J.attributes.position.needsUpdate=!0}if(D.visible=!!z&&U,!D.visible)return;let[,,Z,q,it,,ut=0]=z,St=[H.x,H.y+2,H.z];for(let rt=0;rt<it;rt++){let Et=m[rt*4],Vt=m[rt*4+1],zt=m[rt*4+2],Jt=.7+m[rt*4+3]*.6,oe=[Et*Bc[0]+k*ut*Jt+Math.sin(k*Jt+Et*40)*q,Vt*Bc[1]-k*Z*Jt,zt*Bc[2]+Math.cos(k*Jt*.8+zt*40)*q];for(let _t=0;_t<3;_t++)b[rt*3+_t]=St[_t]+C(oe[_t]-St[_t],Bc[_t])-Bc[_t]/2}L.attributes.position.needsUpdate=!0},puff(B,H,U,Y,Z=0,q=1,it=0,ut=.7,St=2,rt=.6,Et=.65){let Vt=c[S++%c.length];Vt.m.position.set(B,H,U),Vt.m.scale.setScalar(rt),Vt.m.material.color.set(Y),Vt.m.visible=!0,Vt.v.set(Z,q,it),Vt.life=Vt.max=ut,Vt.grow=St,Vt.alpha=Et},mark(B,H,U,Y){d.set(H,U+.06,Y);let Z=p[B];if(!Z||Z.distanceTo(d)>6){p[B]=d.clone();return}let q=Z.distanceTo(d);q<.7||(u.position.copy(Z).lerp(d,.5),u.lookAt(d),u.scale.set(1,1,q*1.05),u.updateMatrix(),f.setMatrixAt(v++%u0,u.matrix),f.count=Math.min(v,u0),f.instanceMatrix.needsUpdate=!0,Z.copy(d))},lift(){p[0]=p[1]=null},spark(B,H,U,Y,Z){let q=y[E++%h0];q.p.set(B,H,U),q.v.set(Y+(Math.random()-.5)*9,2+Math.random()*5,Z+(Math.random()-.5)*9),q.life=.25+Math.random()*.3},clear(){c.forEach(B=>{B.life=0,B.m.visible=!1}),y.forEach(B=>B.life=0),v=f.count=0,this.lift()},streak(B,H,U){if(a.opacity=U,l.visible=U>.01,!!l.visible){for(let Y=0;Y<70;Y++){i[Y*3+2]+=H*B*1.4,i[Y*3+2]>-3&&r(Y,-35-Math.random()*10);let Z=i[Y*3],q=i[Y*3+1],it=i[Y*3+2];s.set([Z,q,it,Z,q,it-H*.06],Y*6)}o.attributes.position.needsUpdate=!0}},update(B){for(let H of c)H.life<=0||(H.life-=B,H.m.position.addScaledVector(H.v,B),H.m.scale.addScalar(H.grow*B),H.m.material.opacity=Math.max(0,H.life/H.max)*H.alpha,H.m.visible=H.life>0);y.forEach((H,U)=>{H.life>0&&(H.life-=B,H.v.y-=22*B,H.p.addScaledVector(H.v,B));let Y=H.life>0?.025:0;_.set([H.p.x,H.p.y,H.p.z,H.p.x-H.v.x*Y,H.p.y-H.v.y*Y,H.p.z-H.v.z*Y],U*6)}),g.attributes.position.needsUpdate=!0}}}function fv(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,f=(u,d,_,g)=>{t.save(),t.translate(u,d),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,d,_){let g=S=>i/2-(S-u.x)*h,x=S=>s/2-(S-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[S,v]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=S,t.strokeStyle=v;for(let E of c.roads)t.beginPath(),E.forEach(([M,m],b)=>b?t.lineTo(g(M),x(m)):t.moveTo(g(M),x(m))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let S of c.events.events){let v=g(S.px??S.x),E=x(S.pz??S.z);if(t.lineWidth=2.4,S.kind==="trial"&&v>-5&&v<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(v,E,5,0,Math.PI*2),t.stroke()),S.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let m=S.from+(S.to-S.from)*M/8;t.lineTo(g(Math.sin(m)*S.r),x(Math.cos(m)*S.r))}t.stroke()}}t.fillStyle="#ffffff";for(let S of c.smash.sites){let v=g(S.x),E=x(S.z);v>0&&v<i&&E>0&&E<s&&t.fillRect(v-2,E-2,4,4)}let y=c.events.target;y&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(g(y.x),7,i-7),Ct(x(y.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let S of c.wheels)if(!c.found.has(S.n)){let v=Ct(g(S.x),5,i-5),E=Ct(x(S.z),5,s-5),M=v===g(S.x)&&E===x(S.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(v,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let S of _)t.fillStyle="#"+S.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Ct(g(S.x),7,i-7),Ct(x(S.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();f(i/2,s/2,u.h,d)}return{load(u){if(c=u.roam?u:null,c)return;let d=u.S.slice(u.start,u.finish).map(b=>b.pos),_=d.map(b=>b.x),g=d.map(b=>b.z),x=Math.min(..._),y=Math.max(..._),S=Math.min(...g),v=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,y-x),(s-r*2)/Math.max(1,v-S));a=b=>i/2-(b.x-(x+y)/2)*E,l=b=>s/2-(b.z-(S+v)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,L]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=L,M.beginPath(),d.forEach((R,D)=>D?M.lineTo(a(R),l(R)):M.moveTo(a(R),l(R))),M.stroke();let m=d.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(m)-5,l(m)-3,10,6)},draw(u,d,_){if(c)return p(u,_,d);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of d)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();f(a(u),l(u),u.h,_)}}}var ke,Oi,Wa,zc,Hc,Gc,f0,d0,p0,Vc,m0,g0,x0,_0,y0,Wc,Xc,od,wi={muted:!!ht.get("muted"),volume:Ct(ht.get("volume")??.7,0,1)};function ad(n){Object.assign(wi,n),ht.set("muted",wi.muted),ht.set("volume",wi.volume),Oi&&(Oi.gain.value=wi.muted?0:wi.volume*1.4)}var In=(n,t,...e)=>{let i=n==="gain"?ke.createGain():ke.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},kc=()=>{let n=ke.createBufferSource();return n.buffer=Wa,n.loop=!0,n.start(),n};function v0(){if(ke)return void(ke.state==="suspended"&&ke.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;ke=new n,Oi=In("gain",{}),Oi.connect(ke.destination),ad({}),Gc=In("lowpass",{frequency:600}),f0=In("gain",{gain:0}),Gc.connect(f0).connect(Oi),zc=ke.createOscillator(),zc.type="sawtooth",zc.connect(Gc),zc.start(),Hc=ke.createOscillator(),Hc.type="square";let t=In("gain",{gain:.35});Hc.connect(t).connect(Gc),Hc.start(),Wc=ke.createOscillator(),Wc.type="sawtooth",Xc=In("gain",{gain:0}),od=ke.createStereoPanner?.(),Wc.connect(In("lowpass",{frequency:900})).connect(Xc),(od?Xc.connect(od):Xc).connect(Oi),Wc.start(),Wa=ke.createBuffer(1,ke.sampleRate,ke.sampleRate);let e=Wa.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;d0=In("bandpass",{frequency:1250,Q:14}),p0=In("bandpass",{frequency:2100,Q:18}),Vc=In("gain",{gain:0}),kc().connect(d0).connect(Vc),kc().connect(p0).connect(Vc),Vc.connect(Oi),m0=In("gain",{gain:0}),kc().connect(In("highpass",{frequency:2600})).connect(m0).connect(Oi),x0=In("bandpass",{frequency:500,Q:.7}),g0=In("gain",{gain:0}),kc().connect(x0).connect(g0).connect(Oi),y0=In("bandpass",{frequency:2400,Q:.4}),_0=In("gain",{gain:0}),kc().connect(y0).connect(_0).connect(Oi)}var dv=()=>({ac:ke,master:Oi,noise:Wa,silent:wi.muted||!wi.volume});function We(n,t=.15,e=.08){if(!ke||wi.muted)return;let i=ke.createOscillator(),s=In("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,ke.currentTime),s.gain.exponentialRampToValueAtTime(.001,ke.currentTime+t),i.connect(s).connect(Oi),i.start(),i.stop(ke.currentTime+t)}function pv(){if(!ke||wi.muted)return;let n=ke.currentTime,t=ke.createBufferSource(),e=In("bandpass",{Q:1.3}),i=In("gain",{gain:0});t.buffer=Wa,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Oi),t.start(n),t.stop(n+.95)}function mv(n=1){if(!ke||wi.muted)return;let t=ke.currentTime,e=ke.createBufferSource(),i=In("lowpass",{frequency:700+Math.random()*900}),s=In("gain",{gain:0});e.buffer=Wa,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Oi),e.start(t,Math.random()*.5),e.stop(t+.25)}function ld(n,t=99,e=0,i=0,s=0){if(!ke)return;let r=ke.currentTime,{gear:o,rpm:a}=Ff(i*3.6);Wc.frequency.setTargetAtTime((50+a*128+o*6)*Ct(1+s/160,.75,1.3),r,.05),Xc.gain.setTargetAtTime(n?.085*Ct(1-t/38,0,1)**2:0,r,.06),od?.pan.setTargetAtTime(Ct(e,-1,1)*.8,r,.06)}function gv(n,t){ke&&(y0.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,ke.currentTime,.1),_0.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,ke.currentTime,.15))}function cd(n,t=0,e=0,i=!1,s=!1){if(!ke)return;n||ld(!1);let r=ke.currentTime,o=(h,f,p=.04)=>h.setTargetAtTime(f,r,p),{gear:a,rpm:l}=Ff(t*3.6),c=42+l*118+a*6+(i?22:0);o(zc.frequency,c),o(Hc.frequency,c*.5),o(Gc.frequency,380+l*900),o(f0.gain,n?.04+l*.02:0),o(d0.frequency,1150+e*250+Math.random()*120),o(p0.frequency,2e3+Math.random()*220),o(Vc.gain,n?e*.5:0,.05),o(m0.gain,n&&s?.07:0,.02),o(x0.frequency,400+t*10),o(g0.gain,n?i?.09:t*6e-4:0,.08)}var $c=[0,2,3,5,7,8,10],xv=[0,2,4,5,7,9,11],_v=[0,2,3,5,7,9,10],hd={woods:{bpm:124,key:45,scale:$c,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:_v,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:$c,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:xv,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:$c,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:xv,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:$c,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:_v,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:$c,chords:[0,6,3,4],warm:1,swing:.12}},xA=n=>440*2**((n-69)/12);function S0(n,t,e){let i=(g,x)=>{let y=n.createGain();return y.gain.value=g,x&&y.connect(x),y},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,y,S,v,E,M,m=0,b=0,L=.006)=>{let R=n.createOscillator(),D=n.createBiquadFilter(),z=i(0);if(R.type=g,R.frequency.value=x,R.detune.value=b,D.type="lowpass",D.Q.value=1.2,D.frequency.automationRate="k-rate",D.frequency.setValueAtTime(E,y),D.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),y+S),z.gain.setValueAtTime(1e-4,y),z.gain.linearRampToValueAtTime(v,y+L),z.gain.setValueAtTime(v,y+Math.max(L,S*.55)),z.gain.exponentialRampToValueAtTime(1e-4,y+S),R.connect(D).connect(z).connect(M),m){let k=i(m,a);z.connect(k)}R.start(y),R.stop(y+S+.02)},f=(g,x,y,S,v)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),m=i(0);E.buffer=e,M.type=S,M.frequency.value=v,m.gain.setValueAtTime(y,g),m.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(m).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},p=(g,x)=>{let y=n.createOscillator(),S=i(0);y.frequency.setValueAtTime(150,g),y.frequency.exponentialRampToValueAtTime(46,g+.11),S.gain.setValueAtTime(x,g),S.gain.exponentialRampToValueAtTime(1e-4,g+.24),y.connect(S).connect(o),y.start(g),y.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,d="";function _(g){let x=en(pn("tune "+g)),y=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,m)=>x()>(m%4===0?.85:m%2===0?.5:.14)?null:(E=Ct(E+Math.floor(x()*5)-2,0,9),E))},[S,v]=[y(),y()];u=[S,S,v,S],d=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,y,S,v){S!==d&&_(S);let E=hd[y]||hd.woods,M=60/E.bpm,m=g%16,b=Math.floor(g/16),L=E.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),m%2&&(x+=E.swing*M/4);let R=(k,V=0)=>xA(E.key+12*V+E.scale[(k%7+7)%7]+12*Math.floor(k/7)),D=[0,2,4,5,7,9,11];if(m===0)for(let k of[0,2,4])for(let V of[-7,7])h("sawtooth",R(L+k,1),x,M*3.95,.022,620*E.warm+v*700,r,0,V,.12);(v>.1||m%2===0)&&h("square",R(L+[0,2,4,7][u.picks[m]],2),x,M*.3,v>.1?.024:.016,(900+v*1500)*E.warm,r,.5),v>.1&&(m%2===0&&h("sawtooth",R(L,m%8===6?1:0),x,M*.42,.1,340+v*260,r),f(x,m%4===2?.09:.03,m%4===2?.05:.022,"highpass",8200)),v>.3&&(m%4===0&&p(x,.42),m%8===4&&(f(x,.15,.12,"bandpass",1900),f(x,.06,.06,"highpass",4200)),b%4===3&&m>12&&f(x,.08,.04+(m-12)*.02,"bandpass",1500));let z=u[b%4][m];if(v>.6&&z!==null&&b%8<4+(v>.85?4:0)){let k=R(L+D[z%7]%7+(z>6?7:0),2);h("triangle",k,x,M*.85,.06,2600,s,.45),h("sawtooth",k,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(hd[g]||hd.woods).bpm/4}}var Lo={volume:Ct(ht.get("music")??.5,0,1)},ud=null,fd=null,Xa=null,M0=0,$a=0,b0={place:"woods",seed:"",heat:0,muffled:!1};function w0(n){Lo.volume=Ct(n,0,1),ht.set("music",Lo.volume),fd&&(fd.gain.value=Lo.volume*1.1)}function yv(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=dv();if(s){if(ud||(Xa=s.createBiquadFilter(),Xa.type="lowpass",Xa.frequency.value=12e3,fd=s.createGain(),Xa.connect(fd).connect(r),ud=S0(s,Xa,o),w0(Lo.volume)),b0.muffled!==i&&Xa.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),b0.place!==n&&(M0=Math.ceil(M0/16)*16),b0={place:n,seed:t,heat:e,muffled:i},a||!Lo.volume||document.hidden||s.state!=="running"){$a=0;return}for($a<s.currentTime&&($a=s.currentTime+.05);$a<s.currentTime+.2;)ud.step(M0++,$a,n,t,e),$a+=ud.beat(n)}}function vv(n){let t=ht.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Kn("gas").join(" or ")} just before GO`,drift:`Tap ${Kn("drift")[0]}${l?` or ${Kn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Kn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,N("#tip").textContent=o?i[o]:"",N("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:f}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&f&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,ht.set("learned2",t))},hide:()=>r("")}}var Do=[{title:"Speed up",keys:()=>`Hold ${Kn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Kn("left").join(" or ")} and right with ${Kn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Kn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${ar(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Kn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Kn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],_A=14,yA=1.3;function Mv({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Do[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Do[e]?.begin?.(l)};return{get at(){return e},steps:Do.length,did(l){i&&i[l]++},update(l,c,h,f){if(e<0&&a(h),e>=Do.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Do.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let p=Do[e],u=p.need(c,i)&&i.secs>1.2,d=u?"Nice!":o(f)+(p.help&&i.secs>_A?" "+(p.help.call?p.help():p.help):"");d!==r&&(r=d,N("#lesson").className=u?"good":"",N("#lessonStep").textContent=`${e+1} of ${Do.length}: ${p.title}`,N("#lessonText").textContent=d),u&&(s=yA,n(e))}}}var vA=8,bv=Object.keys(Be).slice(0,9),Sv=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],MA={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function E0(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...If(t).out],c=l.map(v=>v.x),h=l.map(v=>v.z),f=Math.min(...c),p=Math.max(...c),u=Math.min(...h),d=Math.max(...h),_=Math.min((o-s*2)/Math.max(p-f,1),(a-s*2)/Math.max(d-u,1),i?.5:.2),g=v=>o/2-(v.x-(f+p)/2)*_,x=v=>a/2-(v.z-(u+d)/2)*_,y=(v,E,M,m)=>{r.lineWidth=M,r.strokeStyle=m,r.beginPath(),r.moveTo(g(l[v]),x(l[v]));for(let b=v;b<E;b++){let[L,R,D,z]=[l[Math.max(0,b-1)],l[b],l[b+1],l[Math.min(l.length-1,b+2)]];r.bezierCurveTo(g(R)+(g(D)-g(L))/6,x(R)+(x(D)-x(L))/6,g(D)-(g(z)-g(R))/6,x(D)-(x(z)-x(R))/6,g(D),x(D))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let S=l.length-1;y(0,S,e+6,"rgba(8,11,20,.8)"),y(0,S,e,"#ffffff"),i&&([...t].forEach((v,E)=>{let M=MA[ns[v].has];M&&y(1+E*3,4+E*3,e,M)}),t.length&&y(S-3,S,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(g(l[0]),x(l[0]),e+1,0,7),r.fill())}function wv({race:n,best:t}){let e=String(ht.get("draft")||"").split("."),i=[...e[2]||""].filter((h,f,p)=>ns[h]&&!Da(p.slice(0,f),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(ht.get("made")||[]).filter(h=>typeof h=="string"&&ms(h)),a=Object.entries(ns).map(([h,f])=>{let p=document.createElement("button"),u=document.createElement("span"),d;return f.icon?(d=document.createElement("i"),d.textContent=f.icon):(d=document.createElement("canvas"),d.width=d.height=64,E0(d,h,{wide:7,extras:!1,room:9})),d.ariaHidden="true",u.textContent=f.name,p.type="button",p.append(d,u),p.onclick=()=>{let _=Da(i,h);if(_){N("#buildInfo").textContent=_;return}i.push(h),l()},[h,p]});N("#pieceList").replaceChildren(...a.map(([,h])=>h)),N("#buildPlace").append(...bv.map((h,f)=>new Option(`${Be[h].emoji} ${Be[h].label}`,f)));function l(){ht.set("draft",`${s}.${r}.${i.join("")}`),N("#buildPlace").value=s;for(let[u,d]of Sv)N(u).ariaPressed=String(d===r);E0(N("#buildMap"),i.join(""));let h=N_-i.length,f=(i.length*186+230)/1e3;N("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>ns[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",N("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${ss(Sc(s,r,i)).name}: ${rs(f)}, ${i.length} of ${bm} pieces.`;for(let[u,d]of a)d.ariaDisabled=String(!!Da(i,u));N("#buildGo").disabled=h>0,N("#buildUndo").disabled=N("#buildClear").disabled=!i.length;let p=o();N("#madeHead").hidden=N("#madeNote").hidden=!p.length,N("#madeList").replaceChildren(...p.map(u=>{let{pieces:d}=ms(u),_=ss(u),g=document.createElement("button"),x=document.createElement("canvas"),y=document.createElement("span"),S=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",E0(x,d,{wide:4,room:10}),y.textContent=`${Be[_.place].emoji} ${_.name}`,S.textContent=t(u)||"Not finished yet",g.type="button",g.className="trackpick",g.append(x,y," ",S),g.onclick=()=>{c(u),N("#buildGo").focus()},g}))}function c(h){let f=ms(h);f&&(s=f.place,r=f.sky,i=[...f.pieces],l())}N("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,f]of Sv)N(h).onclick=()=>{r=f,l()};return N("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},N("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},N("#buildLuck").onclick=()=>{i=Pf(),s=Math.floor(Math.random()*bv.length),l()},N("#buildGo").onclick=()=>n(Sc(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let f=o();if(!f.length)return;let p=document.createElement("optgroup");p.label="Built tracks",h.append(p),p.append(...f.map(u=>{let d=ss(u);return new Option(`${Be[d.place].emoji} ${d.name}${d.storm?", storm":d.night?", night":""}`,u)}))},remember(h){ms(h)&&ht.set("made",[h,...o().filter(f=>f!==h)].slice(0,vA))}}}var bA=2,T0=2,SA=32,wA=4,EA=n=>1.62*.885**(n-1);function Ev(){let n={stage:0,left:wA,metres:0,out:0,id:"",bag:[]};return A0(n),n}function A0(n){n.bag.length||(n.bag=Vn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function R0(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*EA(n.stage)}function dd(n,t){n.left=Math.min(SA,Math.max(0,n.left)+t),n.out=0}var pd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*bA)/1e3,Tv=[330,190,75],Av=.8;var TA=["Red","Blue","White","Lime"],AA=[5,3,2,1];function Rv(n,t){let e=TA.slice(0,n),i=Vn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var qc=n=>n.tracks[n.race],Ya=n=>n.order[n.turn],qa=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Yc=n=>qa(n).find(t=>t.time!==null)||null;function Cv(n,t){return n.runs.push({seat:Ya(n),...t}),n.turn++,n.turn<n.order.length?!1:(qa(n).forEach((e,i)=>{e.got=e.time===null?0:AA[i],n.points[e.seat]+=e.got}),!0)}var C0=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function Iv(n){n.order=md(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var md=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||qa(n).findIndex(i=>i.seat===t.seat)-qa(n).findIndex(i=>i.seat===e.seat));var Pv=null;function Lv(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=Pv=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=_=>(a.buttons[_]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let _ in h)h[_]!==!!e[_]&&(n[_]=h[_],e[_]=h[_]);for(let[_,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(_),e[g]=l(g);let f=a.axes[0]||0,p=a.axes[1]||0,u=Math.max(Math.abs(f),Math.abs(p))>.6,d=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(p)>=Math.abs(f)?p<0?"up":"down":f<0?"left":"right":"";return d&&(d!==i||o>s)&&(s=o+(d===i?130:380),t(d)),i=d,!0}}function Dv(n,t){let e=Math.min(1,n);try{Pv?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var RA="button, a[href], select, input, textarea";function I0(n,t){let e=[...n.querySelectorAll(RA)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let f=h.getBoundingClientRect(),p=f.left+f.width/2-a,u=f.top+f.height/2-l,d=t==="up"?o.top-f.bottom:t==="down"?f.top-o.bottom:t==="left"?o.left-f.right:f.left-o.right;if(d<-4)continue;let _=s?Math.max(0,Math.abs(u)-(o.height+f.height)/2)*3+Math.abs(u)*.2:Math.max(0,f.left-o.right,o.left-f.right)+Math.abs(p)*.2;d+_<c&&(c=d+_,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Za={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var qi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},CA=new fo(-1,1,1,-1,0,1),P0=class extends Me{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},IA=new P0,Xr=class{constructor(t){this._mesh=new te(IA,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,CA)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var gd=class extends qi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof Zn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ir.clone(t.uniforms),this.material=new Zn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Xr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Zc=class extends qi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},xd=class extends qi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var _d=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new bt);this._width=i.width,this._height=i.height,e=new wn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:zn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new gd(Za),this.copyPass.material.blending=Qs,this.timer=new ic}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zc!==void 0&&(o instanceof Zc?i=!0:o instanceof xd&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new bt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var yd=class extends qi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new wt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Nv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new wt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ja=class n extends qi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new bt(t.x,t.y):new bt(256,256),this.clearColor=new wt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new wn(r,o,{type:zn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new wn(r,o,{type:zn,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let p=new wn(r,o,{type:zn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=Nv;this.highPassUniforms=ir.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Zn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new bt(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ir.clone(Za.uniforms),this.blendMaterial=new Zn({uniforms:this.copyUniforms,vertexShader:Za.vertexShader,fragmentShader:Za.fragmentShader,premultipliedAlpha:!0,blending:kn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new wt,this._oldClearAlpha=1,this._basic=new we,this._fsQuad=new Xr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new bt(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Zn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new bt(.5,.5)},direction:{value:new bt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Zn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ja.BlurDirectionX=new bt(1,0);Ja.BlurDirectionY=new bt(0,1);var Jc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var vd=class extends qi{constructor(){super(),this.isOutputPass=!0,this.uniforms=ir.clone(Jc.uniforms),this.material=new ba({name:Jc.name,uniforms:this.uniforms,vertexShader:Jc.vertexShader,fragmentShader:Jc.fragmentShader}),this._fsQuad=new Xr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Le.getTransfer(this._outputColorSpace)===Xe&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===rc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===oc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ac?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===go?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===lc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var L0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],Uv=n=>L0.filter(([t,e],i)=>!i||L0[i-1][0]!==t||Math.min(n,L0[i-1][1])!==Math.min(n,e));function Fv(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Md={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},No=["shadows","glow","shake","particles"];function Ov(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Bv({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=v=>({level:v,...Md[v],shake:s}),o=ht.get("gfx"),a=o&&Md[o.level]&&No.every(v=>typeof o[v]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(No.map(v=>[v,o[v]]))}:r(Ov()),h=null,f=()=>Math.floor(Date.now()/864e5),p=7,u=null;function d(){let v=Uv(devicePixelRatio||1),E=ht.get("autogfx"),M=E&&f()-E.day<p?v.findIndex(([L,R])=>L===E.level&&R===E.sharp):-1,m=M>=0?M:v.findIndex(L=>L[0]===Ov()),b=([L,R])=>Object.assign(c,r(L),{sharp:R});b(v[m]),u=M>=0&&E.settled?null:Fv(v,m,(L,R)=>{b(L),ht.set("autogfx",{level:L[0],sharp:L[1],settled:R,day:f()}),y()})}a||d();let _=null,g=null;function x(){_=new _d(n,new wn(1,1,{type:zn,samples:4}));let v=new Ja(new bt(256,256),.55,.4,1.75),E=v.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new yd(t,e)),_.addPass(v),_.addPass(new vd)}function y(){let v=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(v),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(v),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",y),y();let S=()=>{l=!0,ht.set("gfx",Object.fromEntries(["level",...No].map(v=>[v,c[v]])))};return{settings:c,watch(v){h=v,v(c)},get chosen(){return l},get match(){return No.every(v=>v==="shake"||c[v]===Md[c.level][v])?c.level:""},pick(v){Object.assign(c,Md[v],{level:v}),S(),y()},toggle(v,E){c[v]=E,S(),y()},automatic(){l=!1,ht.set("gfx",null),ht.set("autogfx",null),d(),y()},report(v){return!l&&!!u?.report(v)},reflections(v){let E=new oo,[M,m,b]=v.sky.map(C=>new wt(C)),L=new wt(v.ground),R=new wt,D=new Fn(20,32,24),z=D.attributes.position,k=[];for(let C=0;C<z.count;C++){let B=z.getY(C)/20;B<0?R.copy(L).multiplyScalar(.45):B<.25?R.lerpColors(b,m,B*4):R.lerpColors(m,M,Math.min(1,(B-.25)*2)),k.push(R.r,R.g,R.b)}D.setAttribute("color",new Zt(k,3)),E.add(new te(D,new we({vertexColors:!0,side:Bn})));let V=(C,B)=>new we({color:new wt(C).multiplyScalar(B)}),J=new te(new Fn(2.6,12,8),V(v.sun,6));J.position.set(8,6,16),E.add(J);for(let C of[-12,12]){let B=new te(new En(.5,1.6,22),V(16777215,2));B.position.set(C,9,0),E.add(B)}let nt=new Ca(n),A=nt.fromScene(E,.02);return nt.dispose(),E.traverse(C=>{C.geometry?.dispose(),C.material?.dispose()}),g?.dispose(),g=A,g.texture},render(){c.glow?_.render():n.render(t,e)}}}var nn={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},D0={roll:[95,11],pitch:[120,13],heave:[190,13]},br;try{br=new Ef({canvas:N("#game"),antialias:!0})}catch(n){throw N("#nogl").hidden=!1,n}br.shadowMap.enabled=!0;br.shadowMap.type=po;br.toneMapping=go;br.toneMappingExposure=1;rr.anisotropy=br.capabilities.getMaxAnisotropy();var vn=new oo,Ce=new hi(62,1,.5,1600),z0=new Kl(14478591,5591103,2.3);vn.add(z0);vn.add(new nc(16765600,.35));var Es=new ec(16763024,3.3);Object.assign(Es.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Es.shadow.bias=-4e-4;Es.shadow.normalBias=.03;Es.shadow.radius=1.5;vn.add(Es,Es.target);var mn=Bv({renderer:br,scene:vn,camera:Ce,sun:Es}),$n=matchMedia("(prefers-reduced-motion: reduce)").matches,jv=fv(N("#map")),LA=K_(N("#tach")),Ri=ys[ht.get("car")]&&Km(ht.get("car"))?ht.get("car"):"Comet",Qn=Hs(16777215,!1,Ri);Qn.rotation.order="YXZ";var Qv=Hs(16777215,!0);vn.add(Qn,Qv);var ye=Ey(vn),Ke=uv(vn,Ce),Ln={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},nh={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},H0=n=>Ms.find(t=>t.prize===n),Bd=n=>!H0(n)||Co()[H0(n).name]===1,Vs=Ln[ht.get("paint")]&&Bd(ht.get("paint"))?ht.get("paint"):"White",t1=()=>Oc().filter(n=>n.won).length,DA=n=>t1()>=Wr[n].need,el=Wr[ht.get("pattern")]&&DA(ht.get("pattern"))?ht.get("pattern"):"Plain",ih=Ln[ht.get("second")]&&Bd(ht.get("second"))?ht.get("second"):"Blue",vr=(n=Ln[Vs],t=el,e=Ln[ih])=>Ic(Qn,n,t,e);vr();var an={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},G0=1/3,xi=matchMedia("(pointer: coarse)").matches,Yr=vv(xi),NA=n=>{xi&&!$n&&navigator.vibrate?.(n)},Ss=ht.get("auto")??xi,Cd=!!ht.get("night"),Id=ht.get("matched")??!0,Pd=ht.get("help")??!0,_r=ht.get("brakeDrift")??!0,Zi=s0(location.hash),K=null,Xt="menu",ah={boosts:0,crashes:0},w,Mr,qr,Yi,Ie=0,Ze=0,Ei=0,Uo=0,V0=0,Ti=0,Ka=null,Ld=new X,Pn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},ja=0,Qc=0,th=0,Td=0,N0=0,kv=0,mr=0,eh=0,nl=0,sh=0,zv=0,Dd=!1,Hv=0,ie=null,Bo=null,xr=new Map,UA=cy(vn,Ce,N("#tags")),ws=null,ae=null,yr=new Map,fe=null,e1=()=>!!(ie||ws||ae),rh=()=>e1()?[]:ye,ll=()=>ie?[...ie.peers.values()].filter(n=>n.p&&n.k===K.id):[],W0=0,jn=(n,t=1.4)=>{N("#msg").textContent=n,V0=t},ko=n=>"best4."+n;ht.drop(n=>/^best[23]?\./.test(n));var n1=[-1.05,1.05],j0=(n=!!K.night)=>{for(let t of ye)Nf(t.car,n&&!K.roam);for(let t of xr.values())Nf(t,n)};function kd(n){let t=n.startsWith("roam")&&Cd;if(K?.id===n&&!!K.night===t)return;K=n.startsWith("roam")?ay(vn,K,n,i=>Ke.air(i),ye,t):Z_(vn,n,K),Ke.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[K.biome.storm]||K.biome.air),K.roam||Ty(ye,K);for(let i of ye)i.car.visible=!K.roam&&!ie&&!ae,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!K.roam),jv.load(K),Es.color.set(K.biome.light),z0.color.set(K.biome.fill[0]),z0.groundColor.set(K.biome.fill[1]),Es.intensity=3.3*(K.biome.dim||1);let e=Bo=mn.reflections(K.biome);for(let i of xr.values())Xd(i,e);for(let i of[Qn,...ye.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;bo.envMap=e,bo.needsUpdate=!0,K.wet&&(K.wet.envMap=e,K.wet.envMapIntensity=.8),i1(mn.settings),j0()}function i1({detail:n}){K&&(K.extra.visible=n);for(let t of[Qn,...ye.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}mn.watch(i1);function Zr(n){let t=K.S[n];w={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Pn)Pn[e]=0;sh=0,Ld.set(w.x-t.t.x*9,w.y+4.2,w.z-t.t.z*9),mr=w.h,eh=0,ja=w.y,Qc=th=Td=0}var Re=null,uh=Uy(vn),Ai=null;function FA(){let n=Zi?.id===K.id?Zi.ghost:null,t=Object.keys(ys)[n?.car],e=Object.keys(Ln)[n?.paint];Ai&&(vn.remove(Ai.car),Ai=null);let i=t&&e&&Xm(n.run,Zi.time,K);i&&(Ai={path:i,colour:e,car:Hs(Ln[e],!0,t)},vn.add(Ai.car))}function Mn(n){v0(),kd(n),j0(),Re&&n!==Zf(Re)&&(Re=null),n.startsWith("made-")&&!Re&&Yd.remember(n),ae&&n!==qc(ae)&&ng(),fe&&n!==fe.id&&(fe=null);for(let t of ye)t.form=Re?Cy(Re,t):1;!Re&&!fe&&!K.roam&&Id&&Ay(ye,ht.get("pace")??1.2,ht.get(ko(n))?.time),uh.hide(),FA(),mh(),q0++,s1(n==="lesson"),Yi=K.roam||fe?null:ae?Yc(ae):ht.get(ko(n)),ah={boosts:0,crashes:0},N("#split").textContent="",Mr=[],Gd=[],Q0=[],qr=[],Ie=0,Ze=K.roam||ws||fe?.stage>1?0:3,Ei=0,Uo=K.start,Ka=null,Ti=0,Zr(K.roam?0:K.start-3),Ke.clear(),K.roam||$f(ye,K,0),dh(),Ji=0;for(let t of ye)K.roam||(t.car.visible=!e1()),t.ahead=!1;Xt="race",Je(null),N("#where").textContent=K.roam?"":(Re?`Race ${Re.race+1} of ${Ao(Re).tracks.length}: `:ae?`${Ya(ae)}'s turn: `:"")+K.name+Hd(K),K.roam?(K.moved(),jn("Find the gold wheels",2.2)):fe?.stage>1?jn(`Stage ${fe.stage}`,1.6):ws||jn("3",1),fe&&$A(),We(440)}function s1(n){document.body.classList.toggle("lesson",n),ws=n?Mv({done:()=>{We(660,.12),We(880,.25)},over:()=>{ht.set("lesson",!0),Jr(),Je("taught")}}):null}function OA(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;Zr(K.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),Ei=0,Uo=K.start,Mr=[],Gd=[],Ie=0,jn("Round again",1)}function r1(n,t,e){let{nitro:i}=w;Zr(0),Object.assign(w,{x:n,z:t,h:e,nitro:i}),mr=e,Ld.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),K.moved(),Ke.clear()}function zd(){let{nitro:n,x:t,z:e}=w;if(K.roam){let i=K.nearestRoad(t,e);r1(i.x,i.z,i.h)}else Zr(Uo);w.nitro=n,ws?.did("reset"),We(220),jn(K.roam?"Back on the road":"Back to checkpoint")}var bs=(n,t="")=>{w.boost=Math.max(w.boost,n),w.punch=1,t&&jn(t,.9),Gv[t]&&on(Gv[t]),pv()},Gv={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function fh(){if(!(Xt!=="race"||Ze>0)){if(w.nitro<G0-.001){jn("DRIFT TO FILL NITRO",.7),We(150,.08);return}w.nitro=Math.max(0,w.nitro-G0),Yr.learn("nitro"),ws?.did("nitro"),bs(Math.min(2.6,Math.max(0,w.boost)+1.3),"NITRO")}}function bd(n){let t=w.charge;w.drifting=!1,w.charge=0,w.latch=0,!(!n||t<nn.longDrift)&&(Yr.learn("drift"),ws?.did("boost"),ah.boosts++,t>2.4?bs(1.7,"MEGA BOOST"):t>1.7?bs(1.2,"SUPER BOOST"):bs(.8,"BOOST"))}function dh(){for(let n of K.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(K.S[n.i].t.x,K.S[n.i].t.z),0)}var Ji=0,o1=()=>1+(ae?ae.runs.filter(n=>Ei&&n.splits?.[Ei-1]<qr[Ei-1]).length:ie?ll().filter(n=>n.p[6]>w.i).length:ye.filter(n=>n.i>w.i).length),il=n=>n+(["th","st","nd","rd"][n]||"th");function BA(){if(ie)return"";if(fe)return rs(pd(fe,K,w.i));if(ae){let i=Yc(ae);return i?`${i.seat}: ${Xn(i.time)}`:""}let n=ye.filter(i=>i.i>w.i).sort((i,s)=>i.i-s.i)[0],t=n||[...ye].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[w.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function U0(n,t,e,[i,s],r){Pn[t]+=((e-Pn[n])*i-Pn[t]*($n?2*Math.sqrt(i):s))*r,Pn[n]+=Pn[t]*r}function a1(n,t,e){if(K.roam&&w.vy>2&&w.y+w.vy*n>t+.008||w.y>t+.25||w.air&&w.y+w.vy*n>t){w.air=!0,w.airTime+=n,w.vy-=(K.biome.gravity||30)*n,w.y=Math.max(t,w.y+w.vy*n);return}if(w.air&&w.airTime>.25){if(mn.settings.particles)for(let s=0;s<10;s++)Ke.spark(w.x,w.y+.2,w.z,w.vx*.6,w.vz*.6);We(90,.2),Ti=.35,Pn.yV-=Math.min(3.4,-w.vy*.22),Pn.pitchV+=Math.min(.7,-w.vy*.05),Math.abs(Oe(w.h,e))<.25&&w.airTime>.45&&bs(.6,"CLEAN LANDING")}w.air=!1,w.airTime=0,w.vy=Ct((t-w.y)/n,-20,15),w.y=t}function l1(n){U0("roll","rollV",Ct(w.latG/42,-1,1)*.085,D0.roll,n),U0("pitch","pitchV",-Ct(w.longG/36,-1,1)*.065,D0.pitch,n),U0("y","yV",w.air?.06:-Math.min(.05,Math.abs(w.longG)*.0012),D0.heave,n)}function kA(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=w.vx-r,l=w.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,f=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,d=a/c,_=l/c;f=_*u*2.2,p=-d*u*2.2,t=-d*.7+_*u*.714,e=-_*.7-d*u*.714}w.vx=a,w.vz=l,s(t,e,i),w.vx+=r,w.vz+=o,K.traffic.bump(n,f,p)}function zA(n,t){let e=(o,a,l)=>{w.x+=o*l,w.z+=a*l;let c=w.vx*o+w.vz*a;if(c>=0)return;let h=Math.hypot(w.vx,w.vz);w.vx-=o*c,w.vz-=a*c;let f=Math.hypot(w.vx,w.vz),p=h*(1-Ct((-c-4)/80,0,.35));f>1&&f<p&&(w.vx*=p/f,w.vz*=p/f),(t||h>8)&&(w.h+=Math.sign(Oe(w.h,Math.atan2(f>1?w.vx:a,f>1?w.vz:-o)))*3*n),-c>9&&w.scrape<=0&&(We(110,.12),Ti=Math.min(.5,-c/40),w.scrape=.25)};for(let o of K.near(w.x,w.z)){let a=w.x-o.x,l=w.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&w.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}kA(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(w.x,w.z);i>K.edge&&e(-w.x/i,-w.z/i,i-K.edge),a1(n,K.heightAt(w.x,w.z),Math.atan2(w.vx,w.vz)),l1(n);let s=K.update(w,n),r=K.fallen();if(r&&(on("smash",r),mv(r),Ti=Math.max(Ti,.12),mn.settings.particles))for(let o=0;o<4;o++)Ke.spark(w.x+Math.sin(w.h)*2,w.y+.8,w.z+Math.cos(w.h)*2,w.vx*.7,w.vz*.7);s?.nitro&&(w.nitro=Math.min(1,w.nitro+s.nitro)),s?.strike&&(on("strike"),Ji=1.2),s?.near?bs(.45,"NEAR MISS"):s&&(s.text&&jn(s.text,s.secs),s.more&&sl(s.more),s.tone&&We(s.tone,.2),s.medal&&on("events"),s.won&&(on("duels"),Ji=1.2,bs(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>We(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Ji=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>We(o,.18),120+a*110)))),w.wrong=0}function c1(n){if(Ze>0){let C=an.gas||Ss&&xi&&an.drift;C&&Ka===null&&(Ka=Ze),C||(Ka=null);let B=Math.ceil(Ze);Ze-=n,Math.ceil(Ze)<B&&(jn(Ze>0?String(Math.ceil(Ze)):"GO",.8),We(Ze>0?440:880,.25),Ze<=0&&Ka!==null&&Ka<.7&&(bs(1.1,"PERFECT START"),Yr.learn("start")));return}if(Ie+=n,w.hurt-=n,w.boost-=n,w.scrape-=n,w.tap-=n,w.punch=Math.max(0,w.punch-n*2.5),fe&&(fe.left-=n)<=0){if(fe.out||(jn("TIME'S UP",2),We(196,.5,.1),w.boost=0),fe.out+=n,fe.out>7||fe.out>1&&Math.hypot(w.vx,w.vz)<4)return YA()}else fe&&fe.left<5&&Math.ceil(fe.left)!==Math.ceil(fe.left+n)&&We(620,.08);let t=!(fe?.left<=0)&&(an.gas||Ss&&!an.brake);K.roam&&K.surface(w);let{S:e,biome:i,roam:s}=K,r=e[w.i],o=Math.sin(w.h),a=Math.cos(w.h),l=w.vx*o+w.vz*a,c=w.vx*a-w.vz*o,h=Math.hypot(w.vx,w.vz),f=Math.atan2(w.vx,w.vz),p=w.boost>0,u=w.draft>.3,d=ys[Ri],_=nn.top+d.top+(p?nn.boostExtra:0)+(u?6:0),g=Ct((an.left?1:0)-(an.right?1:0)+(an.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(w.steer+=(g-w.steer)*Math.min(1,n*10),w.air)w.yaw=w.steer*.7,w.lead=0,w.h+=w.yaw*n;else{if(!w.drifting&&(an.drift||an.brake&&_r||w.tap>0)&&x!==0&&l>nn.driftFrom&&(w.drifting=!0,w.latch=x,w.kick=.16,w.loose=0,w.charge=0),w.drifting&&(an.drift&&x!==0&&(w.latch=x),w.loose=x===w.latch||an.drift?0:w.loose+n,l<14?bd(!1):w.loose>(x===-w.latch?.12:.25)&&bd(!0)),w.drifting&&Math.abs(w.steer)>.3){let ut=n*(.6+.4*Math.abs(w.steer)),St=w.charge;w.charge+=ut,w.nitro=Math.min(1,w.nitro+ut*nn.fill*(d.fill||1)),St<nn.longDrift&&w.charge>=nn.longDrift&&We(990,.09,.05)}let C=w.drifting;t&&(l<-.5?l+=nn.brake*n:l+=(nn.accel*d.accel*(1-Ct(l/_,0,1)**2.2)+1)*n),p&&l<_&&(l=Math.min(_,l+30*n)),u&&t&&(l+=7*n),an.brake&&(l-=(l>1?C?9:nn.brake:l>-12?14:0)*n),!t&&!an.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!p&&(l-=l*.22*n),s||(l-=(e[Math.min(K.n,w.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[w.i].t.x*o+e[w.i].t.z*a));let B=r.patch?i.grip*d.loose:nn.grip*d.grip*(i.slick||1);C&&(B=Math.min(B,nn.driftGrip));let H=c*(1-Math.exp(-B*n));if(c-=H,C){let ut=Math.max(0,l)*Math.tan(nn.slip),St=Math.abs(c)-ut;St>0&&(c=Math.sign(c)*ut,H+=Math.sign(H)*St),l+=Math.abs(H)*.55}let U=Ct(l/12,-1,1);t&&l>=-.5&&U<.4&&(U=.4);let Y=w.steer*(C?nn.driftTurn:nn.turn)*U/(1+Math.max(0,l-24)*.013);if(w.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,C&&(s||(Y+=(e[Math.min(K.n,w.i+6)].curve*Math.max(0,l)-Y)*nn.assist),Y-=Math.sign(w.lead)*Math.max(0,Math.abs(w.lead)-.3)*nn.steady),Pd&&!s&&!C){let ut=e[Math.min(K.n,w.i+5)].t,St=Oe(Math.atan2(ut.x,ut.z),w.h);Math.sign(St)===Math.sign(Y)&&Math.abs(St)<1.5&&(Y*=Ct(1-(Math.abs(St)-.22)/.3,0,1))}let Z=De(nn.turnInSlow,nn.turnInFast,Ct(Math.abs(l)/nn.top,0,1));w.yaw+=(Y-w.yaw)*(1-Math.exp(-Z*n));let q=w.yaw;C&&w.kick>0&&(q+=w.latch*nn.kick,w.kick-=n);let it=Oe(Math.atan2(r.t.x,r.t.z),w.h);!s&&C&&Math.abs(it)>1.05&&Math.sign(q)===Math.sign(it)&&(q=w.yaw=0),w.h+=q*n}w.vx=o*l+a*c,w.vz=a*l-o*c,w.x+=w.vx*n,w.z+=w.vz*n;let y=Math.hypot(w.vx,w.vz),S=w.air||Ze>0?0:Ct((y-h)/n,-45,45),v=w.air||h<3?0:Ct(y*Oe(f,Math.atan2(w.vx,w.vz))/n,-45,45);if(w.longG+=(S-w.longG)*Math.min(1,n*14),w.latG+=(v-w.latG)*Math.min(1,n*14),s)return zA(n,t);let E=w.i,M=1/0;for(let C=Math.max(0,w.i-8);C<=Math.min(K.n,w.i+12);C++){let B=(e[C].pos.x-w.x)**2+(e[C].pos.z-w.z)**2;B<M&&(M=B,E=C)}w.i=E;let m=e[E],b=Math.atan2(m.t.x,m.t.z),L=(w.x-m.pos.x)*m.r.x+(w.z-m.pos.z)*m.r.z,R=(w.x-m.pos.x)*m.t.x+(w.z-m.pos.z)*m.t.z,D=pe-.55;if(w.rub=Math.max(0,w.rub-n*.8),Math.abs(L)>D){let C=Math.sign(L),B=L-C*D;w.x-=m.r.x*B,w.z-=m.r.z*B;let H=w.vx*m.r.x+w.vz*m.r.z;if(H*C>0){let U=Math.hypot(w.vx,w.vz),Y=Math.abs(H),Z=w.vx*m.t.x+w.vz*m.t.z,q=Math.sign(Z)||(Math.cos(Oe(w.h,b))<0?-1:1);Z=q*Math.max(Math.abs(Z),U*(1-Ct((Y-4)/80,0,nn.railHit))),w.rub=Math.min(1,w.rub+n*2.6),Z-=q*Math.max(0,Math.abs(Z)-nn.railSpeed)*w.rub**1.5*nn.railDrag*n,w.vx=m.t.x*Z,w.vz=m.t.z*Z;let it=b+(q<0&&U>12?Math.PI:0),ut=Oe(w.h,it),St=C*(Math.sin(w.h)*m.r.x+Math.cos(w.h)*m.r.z)>.05;Y>7&&St?w.h+=ut*.7:(St||U<8)&&(t||U>8)&&(w.h+=Math.sign(ut)*Math.min(Math.abs(ut),2.8*n)),Y>9&&w.scrape<=0&&(We(110,.12),Ti=Math.min(.5,Y/40)),Y>22&&w.drifting&&bd(!1)}Math.hypot(w.vx,w.vz)>8&&(w.scrape=.12,mn.settings.particles&&Math.random()<n*90&&Ke.spark(w.x+m.r.x*C*.9,w.y+.5,w.z+m.r.z*C*.9,w.vx*.5,w.vz*.5)),L=C*D}if(E===0&&R<0){w.x-=m.t.x*R,w.z-=m.t.z*R,w.vx=w.vz=0;let C=Oe(w.h,b);t&&(w.h+=Math.sign(C)*Math.min(Math.abs(C),2.8*n))}let z=e[Ct(E+(R>=0?1:-1),0,K.n)],k=Ct(Math.abs(R)/dn,0,1),V=(Math.abs(z.lift-m.lift)>1?m.y:m.y+(z.y-m.y)*k)+Wn({bank:m.bank+(z.bank-m.bank)*k},L);a1(n,V,b),l1(n);for(let C of K.pads)!w.air&&Math.hypot(C.x-w.x,C.z-w.z)<3&&w.boost<.9&&bs(1.1,"BOOST PAD");for(let C of K.hazards){let B=Math.hypot(C.x-w.x,C.z-w.z),H=w.y-C.y<1.6;if(!C.hit&&H&&B<2.3){C.hit=!0,C.fly={x:w.vx*.7,y:9,z:w.vz*.7},Q0.push({at:Ie,hz:C,fly:{...C.fly}});let U=ys[Ri].tough?.85:.55;w.vx*=U,w.vz*=U,w.hurt=1,w.boost=0,bd(!1),Ti=.6,ah.crashes++,jn("CRASH!"),We(70,.35,.14),NA(60)}else if(!C.hit&&!C.passed&&w.i>C.i&&(C.passed=!0,H&&B<4.2&&Math.hypot(w.vx,w.vz)>30&&(bs(.45,"NEAR MISS"),mn.settings.particles)))for(let U=0;U<9;U++)Ke.spark((w.x+C.x)/2,w.y+.5+Math.random(),(w.z+C.z)/2,w.vx*.7,w.vz*.7)}$f(ye,K,n,w.i,ie?null:w);for(let C of rh())C.i>w.i+2?C.ahead=!0:C.ahead&&w.i>C.i+2&&(C.ahead=!1,on("passed"),fe&&dd(fe,T0),jn(fe?`Passed ${C.name}  +${T0} s`:`Passed ${C.name}!`,.9),We(600,.12));let J=!1;for(let C of rh()){let B=(C.x-w.x)*o+(C.z-w.z)*a,H=Math.abs((C.x-w.x)*a-(C.z-w.z)*o);B>3&&B<18&&H<2.2&&l>30&&(J=!0)}let nt=w.draft;w.draft=J?w.draft+n:Math.max(0,w.draft-n*2),nt<=.3&&w.draft>.3&&jn("SLIPSTREAM",.8),w.draft>1.6&&(bs(.9,"SLINGSHOT"),w.draft=0);for(let C of rh()){let B=w.x-C.x,H=w.z-C.z,U=Math.hypot(B,H);if(U<2.5&&U>.01&&Math.abs(w.y-C.car.position.y)<2){let Y=(2.5-U)*.5;w.x+=B/U*Y,w.z+=H/U*Y,Ti=Math.max(Ti,.12)}}if(ws){if(E>=K.cps[Ei]&&(Uo=K.cps[Ei++]),ws.update(n,{speed:Math.hypot(w.vx,w.vz),steer:w.steer,drifting:w.drifting},w,{touch:xi,auto:Ss,pad:Dd}),Xt!=="race")return}else if(Ei<K.cps.length&&E>=K.cps[Ei]){if(fe){Uo=K.cps[Ei++],qr.push(Ie);let U=R0(fe,K,ye[0],Ei);dd(fe,U),jn(`Checkpoint  +${U.toFixed(0)} s`),We(780);return}Uo=K.cps[Ei];let C=Yi?.splits?.[Ei];qr.push(Ie),Ei++,jn(`Checkpoint ${Ei} \xB7 ${il(o1())}`);let B=Ie-(C||ye[0].times[Uo]),H=B<0;if(N("#split").textContent=`${H?"\u2212":"+"}${Math.abs(B).toFixed(2)}`,!C){let U=document.createElement("span");U.textContent=" to gold",N("#split").append(U)}N("#split").className=H?"gain":"loss",W0=3,We(H?780:560)}w.wrong=Math.abs(Oe(w.h,b))>2&&Math.hypot(w.vx,w.vz)>3?w.wrong+n:0,w.wrong>1&&jn(xi?"WRONG WAY":`WRONG WAY  (${Kn("reset")[0]} to reset)`,.3);let A=Math.floor(Ie*20);for(;Mr.length<=A;)Mr.push([+w.x.toFixed(2),+w.y.toFixed(2),+w.z.toFixed(2),+rg().toFixed(3)]),Gd.push(ky(w,Pn,ye));E>=K.finish&&(ws?OA():HA())}var Hd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),ph="",Nd="";function HA(){if(ae)return _1(Ie);if(fe)return qA();Xt="done",Vd=1.5;let n=!Yi||Ie<Yi.time,t=1+(ie?ll().filter(d=>d.time&&d.timeOn===K.id&&d.time<Ie).length:ye.filter(d=>d.i>=K.finish).length);n&&ht.set(ko(K.id),{time:Ie,splits:qr,path:Mr});let e=ye.find(d=>Ie<=d.finishTime)?.medal,i=Ct(Ie/ye[2].finishTime,.6,1.6),s=ht.get("pace");ht.set("pace",+(s?De(s,i,.4):i).toFixed(3)),Sy(e,K.id),on("races"),on("in-"+K.biomeName),t===1&&on("wins"),e&&on("medals"),e==="Gold"&&on("golds"),ah.crashes||on("clean"),K.biome.storm&&on("storm"),K.mirror&&on("mirror"),K.id===ii()&&(on("daily"),ht.get("streak")?.day!==ii()&&on("days"));let r=[...ye].reverse().find(d=>d.finishTime<Ie);Ji=1.6,N("#resTitle").textContent=e&&!Re?`${e} medal, ${il(t)} place`:`${il(t)} place`,N("#resTime").textContent=Xn(Ie);let o=Yi&&Math.abs(Ie-Yi.time)<.005;N("#resNote").textContent=o?`Exactly your best (${Xn(Yi.time)})`:n?Yi?`New best, ${(Yi.time-Ie).toFixed(2)} s faster`:"First finish on this track":`+${(Ie-Yi.time).toFixed(2)} s off your best (${Xn(Yi.time)})`,N("#resGoal").textContent=r?`Only ${(Ie-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",N("#resMedals").replaceChildren(...ye.map(d=>y1(d,Ie<=d.finishTime,`${d.medal}
${Xn(d.finishTime)}`)));let a=iv(qr,Ie,ye,[...K.cps,K.finish]);N("#resPace").textContent=a.map(d=>Ha[d]).join(" "),N("#resPace").ariaLabel="Pace, part by part: "+a.map(d=>d.toLowerCase()||"slower than bronze").join(", "),N("#resWhere").textContent=`${Be[K.biomeName].emoji} ${K.name}${Hd(K)}`,Re&&Iy(Re,[{name:Ro,at:Ie},...ye.map(d=>({name:d.name,at:Ie+(d.finishTime-d.clock)/d.form}))].sort((d,_)=>d.at-_.at).map(d=>d.name)),WA(),u1();let l=nv(qr,Ie,Yi);N("#resSplits").replaceChildren(...l.map((d,_)=>{let g=document.createElement("li"),x=Math.abs(d)<.005;return g.className=x?"":d<0?"gain":"loss",g.textContent=`Part ${_+1}
${x?"even":(d<0?"\u2212":"+")+Math.abs(d).toFixed(2)}`,g})),N("#resSplits").hidden=!l.length;let c=K.id.startsWith("made-")&&!Re;N("#rebuild").hidden=!c,c&&on("built");let h=K.id===ii()?ev():0;N("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let f=Zi?.id===K.id?Ie-Zi.time:null;N("#resChallenge").textContent=f===null?"":f<0?`You beat their time by ${(-f).toFixed(2)} s. Send it back!`:`${f.toFixed(2)} s behind the time you were sent`;let p=nd(K.id,Ie);ph=sv({game:Xi.gameName,id:K.id,name:K.name,emoji:K.biome.emoji,time:Ie,medal:e,place:il(t),pace:a,...ah,days:h,link:p});let u=(d,_)=>Object.keys(d).indexOf(_).toString(36);Nd=K.id&&nd(K.id,Ie,`${u(ys,Ri)}${u(Ln,Vs)}${Wm(Mr,Ie,K)}`),N("#shareGhost").textContent="Send my ghost",N("#shareGhost").hidden=!Nd,N("#share").textContent="Share result",ie&&ie.done(K.id,+Ie.toFixed(2)),Y0(),Je("results"),[523,659,784].forEach((d,_)=>setTimeout(()=>We(d,.2),_*130))}var F0=0,Sd=0,Vv=0;function h1(n){if(Xt!=="race"||Ze>0)return;let t=Math.hypot(w.vx,w.vz),e=t*n/1e3;if(on("km",e),on("secs",n),K.roam&&on("roamKm",e),Io("top",t*3.6),w.drifting&&!w.air?(F0+=n,on("drift",n),Io("longDrift",F0)):w.drifting||(F0=0),w.air?(Sd+=n,Sd>.25&&on("air",n),Io("longAir",Sd)):Sd=0,(Vv-=n)<0){Vv=1;for(let i of l0())sl(`\u2B50 Goal done: ${i.text}`,!0)}}var X0=0,sl=(n,t=!1)=>{N("#toast").textContent=n,X0=4,t&&We(1040,.18,.05)};function u1(n="#resNews"){let t=[...l0().map(e=>`\u2B50 Goal done: ${e.text}`),...c0().map(e=>`${e.icon} New badge: ${e.name}`)];N(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),N(n).hidden=!t.length,dr()}var yn="",Gd=[],Q0=[],$r=null,Vd=0,$e=zy(Ce);$n&&($e.shot="Chase");var f1=0;function d1(n,t={path:Mr,tape:Gd,hits:Q0,time:Ie}){if(n!=="photo"&&!$r){if(t.path.length<40)return;f1=t.time,$r={car:{...w},clocks:ye.map(e=>e.clock),aside:ye.map(e=>e.dodge)},$e.load({track:K,...t}),Ke.clear(),dh(),Ji=0}yn=n}function mh(){$r&&(Object.assign(w,$r.car),ye.forEach((n,t)=>{n.clock=$r.clocks[t],n.dodge=$r.aside[t],K.roam||Pc(n,K)}),Ke.clear()),yn="",$r=null,$e.paused=!1}function GA(n){$e.play(n)&&(Ke.clear(),dh());let t=$e.pose(w,Pn);ye.forEach((e,i)=>{e.clock=t?t[i]:$e.time,e.dodge=t?t[i+ye.length]:0,Pc(e,K)});for(let{hz:e,fly:i}of $e.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});yn==="watch"&&document.activeElement!==N("#filmAt")&&(N("#filmAt").value=$e.time),N("#filmTime").textContent=Xn($e.time)}function tg(n,t){d1(n,t),yn===n&&(N("#film").dataset.how=n,N("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",N("#filmAt").max=$e.length,N("#filmNote").textContent="Drag the picture to look around",gh(),Je("film"))}function eg(){if(yn==="photo")return yn="",Je("pause");if(Xt==="menu")return Jr(),I1(),Je("records");$n||ie||ae?mh():yn="back",Je("results")}function gh(){N("#filmPlay").textContent=$e.paused?"Play":"Pause",N("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[$e.speed]}`,N("#filmShot").textContent=`Camera: ${$e.shot}`}var VA=()=>{yn==="watch"&&$e.shot!=="Free"&&($e.shot="Free",$e.free.yaw=Math.atan2(Ce.position.x-w.x,Ce.position.z-w.z),gh())},Ad=(n,t,e=1)=>{VA();let i=$e.free;i.yaw+=n,i.up=Ct(i.up+t,.02,1.45),i.far=Ct(i.far*e,3.6,40)};function WA(){N("#resCup").hidden=!Re,N("#again").textContent=Re?Ba(Re)?"To the podium":"Next race":"Race again",Re&&(N("#resCupName").textContent=`${Ao(Re).name}, ${Ba(Re)?"final points":`after race ${Re.race} of ${Ao(Re).tracks.length}`}`,N("#resCupList").replaceChildren(...e0(Re).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Ro&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function p1(n){let t=Jf();if(ie){N("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Re=t?.k===n?t:t0(n,N("#cupLevel").value),Mn(Zf(Re))}function XA(){let n=e0(Re),t=1+n.findIndex(l=>l.name===Ro),{name:e,prize:i}=Ao(Re),s=Co()[e]===1,r=Re.k===vs;mh();let o=Py(Re,t);o&&on("stars",Dc),ht.set("cupLevel",Re.level),j0(!1),Xt="podium";let a=uh.show(K,n.map(l=>l.name===Ro?{me:!0}:{car:ye.find(c=>c.name===l.name).car}));Object.assign(w,{x:a.x,y:a.y,z:a.z,h:a.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),nl=0;for(let l in Pn)Pn[l]=0;Ke.clear(),Ji=t<4?6:0,N("#podTitle").textContent=`${qf[t]||"\u{1F3C1}"} ${il(t)} in the ${e}`,N("#podText").textContent=r?o?`You won this week's cup and earned ${Dc} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Re.level}.`:`Win it to earn ${Dc} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Re.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,N("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Ro&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),N("#podAgain").onclick=(l=>()=>p1(l))(Re.k),Re=null,w1(),Je("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>We(l,.3),c*170))}function m1(){N("#cupList").replaceChildren(...Dy(p1)),N("#cupLevel").value=Nc[ht.get("cupLevel")]?ht.get("cupLevel"):"Normal",N("#cupNote").textContent=Jf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Wd(){ie&&og(),fe=Ev(),Mn(fe.id)}function $A(){ye.forEach((n,t)=>{n.form=Av,n.clock=n.times[Math.min(K.finish,K.start+Tv[t])],Pc(n,K),n.ahead=!0}),dd(fe,R0(fe,K,ye[0],0))}function qA(){let n=Math.hypot(w.vx,w.vz),{nitro:t}=w;fe.metres=pd(fe,K,K.finish)*1e3,A0(fe),Mn(fe.id),Zr(K.start),Object.assign(w,{vx:Math.sin(w.h)*n,vz:Math.cos(w.h)*n,nitro:t}),on("races"),We(660,.12),setTimeout(()=>We(880,.2),120)}function YA(){let n=pd(fe,K,w.i),t=Ne("marathonKm"),e=n>t;Io("marathonKm",n),Io("marathonStage",fe.stage),Xt="done",Vd=1e9,e&&(Ji=1.6),N("#overKm").textContent=rs(n,2),N("#overStage").textContent=`You reached stage ${fe.stage}, ${K.name}.`,N("#overBest").textContent=e?t?`New best, ${rs(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${rs(t,2)}, on stage ${Ne("marathonStage")}.`,ph=`${Xi.gameName} marathon: ${rs(n,2)}, stage ${fe.stage}
How far can you get?
${nd("",0).split("#")[0]}`,N("#overShare").textContent="Share result",u1("#overNews"),Je("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>We(i,.25),s*150))}function g1(n,t){ng(),Jr(),ae=Rv(n,t),o0(!0);for(let e of ae.seats){let i=Hs(Ln[e],!0,Ri);i.visible=!1,vn.add(i),yr.set(e,i)}N("#restart").textContent="Skip this turn",ig("Get ready")}function ng(){if(ae){ae=null,o0(!1);for(let n of yr.values())vn.remove(n);yr.clear(),N("#restart").textContent="Restart",N("#podDone").hidden=!1,vr()}}function ig(n){let t=Ya(ae);if(vr(Ln[t],"Plain"),K.id!==qc(ae)){kd(qc(ae)),Zr(K.start-3),Ie=0,Ke.clear(),Xt="menu";for(let e of ye)e.car.visible=!1}N("#turnTitle").textContent=`${t}, it's your turn`,N("#turnNews").textContent=n,N("#turnTrack").textContent=`${K.biome.emoji||Be[K.biomeName].emoji} ${K.name}, track ${ae.race+1} of ${ae.tracks.length}`,x1(),N("#turnGo").textContent=`Start ${t}'s turn`,Je("turns")}function x1(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};N("#turnTimes").replaceChildren(...qa(ae).map(e=>n(e.seat,e.time===null?"skipped":Xn(e.time),e.got===void 0?"":` (+${e.got})`))),N("#turnTimes").hidden=!ae.runs.length;let t=ae.tracks.length>1&&(ae.race>0||ae.turn>=ae.order.length);N("#turnPoints").hidden=N("#turnPointsName").hidden=!t,N("#turnPoints").replaceChildren(...md(ae).map(e=>n(e.seat,e.points)))}function _1(n){let t=Ya(ae),e=Yc(ae),i=Cv(ae,n===null?{time:n}:{time:n,splits:qr,path:Mr});Xt="done",Vd=1e9;let s=Yc(ae);n!==null&&(Ji=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>We(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Xn(n)}.`;if(!i)return ig(r);N("#turnTitle").textContent=s?`${s.seat} wins ${K.name}`:"Nobody finished",N("#turnNews").textContent=r,N("#turnTrack").textContent=`Track ${ae.race+1} of ${ae.tracks.length} is done.`,x1(),N("#turnGo").textContent=C0(ae)?"To the podium":"Next track",Je("turns")}function sg(){if(Xt==="podium")return;if(ae.turn<ae.order.length)return Mn(qc(ae));if(!C0(ae))return Iv(ae),ig("The player in front drives first.");let n=md(ae),t=n[0];vr(Ln[t.seat],"Plain");for(let[i,s]of yr){vn.remove(s);let r=Hs(Ln[i],!1,Ri);vn.add(r),Bo&&Xd(r,Bo),r.visible=!1,yr.set(i,r)}mh(),Xt="podium";let e=uh.show(K,n.map((i,s)=>s?{car:yr.get(i.seat)}:{me:!0}));Object.assign(w,{x:e.x,y:e.y,z:e.z,h:e.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),nl=0;for(let i in Pn)Pn[i]=0;Ke.clear(),Ji=6,N("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",N("#podText").textContent="",N("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),N("#podDone").hidden=!0,N("#podAgain").onclick=((i,s)=>()=>g1(i,s))(ae.seats.length,ae.tracks.length),Je("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>We(i,.3),s*170))}function y1(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var rg=(n=w)=>n.h+(n.drifting?n.steer*.2:0);function Xd(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=mn.settings.detail?1:0}function ZA(n,t){let e=new Set;for(let a of yn&&yn!=="photo"?[]:ll()){let l=xr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(vn.remove(l),l=null),l||(l=Hs(Ln[a.paint],!1,a.car),l.userData.kind=a.car,vn.add(l),xr.set(a.id,l),Nf(l,!!K.night),Bo&&Xd(l,Bo),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,Ic(l,Ln[a.paint],a.pattern,Ln[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&qm(l,Eo[a.rims][0]));let[h,f,p,u,d,_]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+d*g,y=p+_*g,S=Math.hypot(x-l.position.x,y-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(De(l.position.x,x,S),De(l.position.y,f,S),De(l.position.z,y,S)),l.rotation.y+=Oe(l.rotation.y,u)*S;for(let v of l.userData.wheels)v.spin.rotation.x+=Math.hypot(d,_)*n/.52;e.add(a.id)}let i=Xt==="race"||Xt==="paused"||Xt==="done",s=Ai?.car.visible?[{id:"ghost",name:"Their ghost",colour:nh[Ai.colour],x:Ai.car.position.x,y:Ai.car.position.y,z:Ai.car.position.z,h:Ai.car.rotation.y}]:[];if(ae)for(let[a,l]of yr)l.visible&&s.push({id:a,name:a,colour:nh[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=K.roam&&Xt==="race"&&(K.events.target||K.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];UA.update(i&&(!yn||yn==="photo")?ll().map(a=>{let l=xr.get(a.id);return{id:a.id,name:cl(a),colour:nh[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],w,n);for(let[a,l]of xr)l.visible=e.has(a)&&Xt!=="menu",(ie&&!ie.peers.has(a)||!ie)&&(vn.remove(l),xr.delete(a))}function cl(n){let t=i=>`${i.paint} ${i.car}`,e=ie?[{id:ie.id,paint:Vs,car:Ri},...ie.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function v1(){let n=document.createElement("li");n.textContent=`You: ${cl({id:ie?.id,paint:Vs,car:Ri})}`;let t=ie&&[...ie.peers.values()].find(e=>e.k);N("#mpFollow").hidden=!t,N("#mpWins").textContent=M1(),t&&(N("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),N("#mpList").replaceChildren(n,...ie?[...ie.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${cl(e)}`,i}):[])}var rl={},$0=0,q0=0,M1=()=>ie&&Object.keys(rl).length?`Wins so far: you: ${rl.me||0}${[...ie.peers.values()].map(n=>`, ${cl(n)}: ${rl[n.id]||0}`).join("")}`:"";function Y0(){let n=ie&&!K.roam?[...ie.peers.values()].filter(e=>e.time&&e.timeOn===K.id):[];if(N("#resFriends").hidden=!n.length,!(ie&&!K.roam&&Xt==="done"?ll().some(e=>!(e.time&&e.timeOn===K.id)):!0)&&n.length&&$0!==q0&&!n.some(e=>e.counted)){$0=q0;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ie.toFixed(2)?e.id:"me";rl[i]=(rl[i]||0)+1}N("#resWins").textContent=M1();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!ie;N("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${cl(e)}: ${Xn(e.time)}`,i}))}var JA=(n=$r?.car||w)=>({k:Xt==="menu"||!n?"":K.id,p:n?[n.x,n.y,n.z,rg(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Gs(n){let t=!!(Xi.multiplayer.url&&Xi.multiplayer.key),e=ht.get("mpAge");N("#mpWho").hidden=!t,N("#mpAge").hidden=!t||e!==null,N("#mpOut").hidden=!t||!!ie||e!==!0,N("#mpIn").hidden=!ie,N("#mpHere").hidden=!!ie,N("#mpRoom").textContent=ie?ie.code:"",n!==void 0?N("#mpNote").textContent=n:t?e===!1&&(N("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):N("#mpNote").textContent="Playing with friends isn't switched on yet.",v1()}var Wv=null,Z0=0,Qa=null,KA=()=>Wv||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{Wv=null,e.remove(),t()},document.head.append(e)});async function b1(n){if(ht.get("mpAge")!==!0)return;og(),Gs("Joining\u2026");let t=++Z0,e;try{e=await KA()}catch{return Gs("Can't load the friends part of the game. Check your connection and try again.")}t!==Z0||ie||(ie=e.joinRoom(Xi.multiplayer,n,{paint:Vs,car:Ri,pattern:el,second:ih,rims:Oo},{paint:Object.keys(Ln),car:Object.keys(ys),pattern:Object.keys(Wr),second:Object.keys(Ln),rims:Object.keys(Eo)},JA,{players(){v1()},go(i){Xt==="race"&&K.id===i&&!K.roam||Mn(i)},done(){Xt==="done"&&Y0()},news(i,s){sl(`${cl(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${Vm[s]}`}`),We(s==="out"?330:740,.1,.05),Xt==="done"&&Y0()},status(i){i==="full"?(ie=null,Gs(`That room is full (${4} players).`)):Gs(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Qa?sl("Connection to your friends lost. Trying again\u2026"):i==="in"&&Qa===!1&&sl("Back with your friends"),i==="in"?Qa=!0:Qa&&(Qa=!1)}}),Gs("Joining\u2026"))}function og(){Z0++,Qa=null,rl={},$0=0;let n=ie;ie=null,n?.leave(),Gs("")}function O0(n,t){let e=Math.max(0,Ie-Od)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Xt==="race"||Xt==="paused")&&Ze<=0&&!!r,n.visible&&(n.position.set(De(s[0],r[0],o),De(s[1],r[1],o),De(s[2],r[2],o)),n.rotation.y=s[3]+Oe(s[3],r[3])*o)}function jA(n,t,e,i){if(K.roam)return Math.atan((K.heightAt(n+e*1.4,t+i*1.4)-K.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=K.S[Math.max(0,w.i-1)],r=K.S[Math.min(K.n,w.i+1)];return s.lift>r.lift+1?sh:Math.atan((r.y-s.y)/(2*dn))*(s.t.x*e+s.t.z*i)}function QA(n,t){if(!K.roam)for(let e of rh()){let i=Math.abs(e.i-w.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Xt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,$n?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!mn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of n1)Math.random()<n*26&&Ke.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,K.S[e.i].patch?K.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function lh(n,t){let e=Math.hypot(w.vx,w.vz),i=Xt==="race"||!!yn,s=w.boost>0&&i,r=Math.sin(w.h),o=Math.cos(w.h),a=Qn.userData;Qn.position.set(w.x,w.y,w.z),Qn.rotation.y=rg();let l=$n?.5:1;a.body.rotation.z=Ct(Pn.roll,-.12,.12)*l,a.body.rotation.x=Ct(Pn.pitch+(w.air?-.06:0),-.11,.11)*l,a.body.position.y=Ct(Pn.y,-.22,.1)*l;for(let A of K.hazards)A.fly&&A.hit&&Xt!=="paused"&&(A.mesh.position.x+=A.fly.x*n,A.mesh.position.y+=A.fly.y*n,A.mesh.position.z+=A.fly.z*n,A.fly.y-=24*n,A.mesh.rotation.x+=9*n,A.mesh.position.y<-60&&(A.fly=null));let c=an.brake&&Xt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,nl=De(nl,w.air?0:Math.atan(K.S[w.i].bank),Math.min(1,n*10)),Qn.rotation.z=nl,sh=De(sh,w.air?Math.atan(w.vy/Math.max(20,e))*.6:jA(w.x,w.z,r,o),Math.min(1,n*14)),Qn.rotation.x=-sh;for(let A of a.flames)A.visible=s,s&&A.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,$n?1:.75+Math.random()*.6);let{particles:h,shake:f}=mn.settings,p=!!K.biome.storm,u=!K.roam&&!!K.S[w.i].tunnel;for(let A of a.wheels)A.spin.rotation.x+=e*n/.52,A.front&&(A.hub.rotation.y=Ct(w.steer*.42-(w.drifting?w.lead*.9:0),-.5,.5));if(i&&!w.air&&Ze<=0){let A=!w.drifting&&Math.abs(w.steer)>.8&&e>32;if(n1.forEach((C,B)=>{let H=w.x-r*1.32+o*C,U=w.z-o*1.32-r*C,Y=w.y+Math.sin(nl)*C;w.drifting&&Ke.mark(B,H,Y,U),h&&(w.drifting?(Math.random()<n*40&&Ke.puff(H,Y+.35,U,w.charge>2.4?16743092:w.charge>1.7?16755797:w.charge>=nn.longDrift?8837375:16053752,-w.vx*.1,1.4,-w.vz*.1,.7,2.5,.7,.42),w.charge>=nn.longDrift&&Math.random()<n*14&&Ke.spark(H,Y+.1,U,w.vx*.55,w.vz*.55)):p&&e>16&&!K.S[w.i].tunnel?Math.random()<n*e*.5&&Ke.puff(H,Y+.25,U,K.biome.dust,w.vx*.35,1.6,w.vz*.35,.5,3,.4,.3):K.S[w.i].patch&&e>10?Math.random()<n*25&&Ke.puff(H,Y+.3,U,K.biome.dust,-w.vx*.08,1,-w.vz*.08):A&&Math.random()<n*40&&Ke.puff(H,Y+.25,U,14672874,w.vx*.6,.7,w.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(an.gas||Ss)&&!an.brake)for(let C of[-.55,.55])Math.random()<n*10&&Ke.puff(w.x-r*2.45+o*C,w.y+.47,w.z-o*2.45-r*C,11449792,w.vx*.86,.4,w.vz*.86,.24,1.2,.2,.3)}if((!w.drifting||w.air||!i)&&Ke.lift(),Ke.streak(n,e,$n||Xt!=="race"?0:Math.max(Ct((e-38)/30,0,1)*.55,w.draft>.1?.8:0)),Ji>0&&!$n&&h){Ji-=n;for(let A=0;A<3;A++)Ke.puff(w.x+r*12+(Math.random()-.5)*14,w.y+6+Math.random()*3,w.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ke.update(n),Ke.drift(n,Ce.position,!u&&!$n&&(h||!!K.biome.storm),!h);let d=Xt==="race"||yn==="watch"&&!$e.paused;if(gv(d||Xt==="menu"?K.biome.storm:"",u),p&&h&&i&&Ze<=0){for(let A of rh())if(Math.abs(A.i-w.i)<45&&Math.random()<n*14){let C=K.S[A.i].t;Ke.puff(A.x-C.x*1.6,A.car.position.y+.4,A.z-C.z*1.6,K.biome.dust,C.x*14,1.8,C.z*14,.55,3.4,.5,.3)}}if(Xt!=="paused"&&QA(n,i&&Ze<=0),O0(Qv,ae?null:Yi?.path),Ai&&O0(Ai.car,Ai.path),ae)for(let[A,C]of yr)Xt!=="podium"&&O0(C,ae.runs.find(B=>B.seat===A)?.path);let _=Ce.aspect<1?1.3:1,g=Fo==="Far"?1.6:1,x=(8.4+(s&&!$n?1.2:0))*_*g,y=w.drifting?w.h+Oe(w.h,Math.atan2(w.vx,w.vz))*.5:w.h;if($n||Xt!=="race")mr=y,eh=0;else for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);eh+=(Oe(mr,y)*200-eh*24)*C,mr+=eh*C}let S=new X(w.x-Math.sin(mr)*x,w.y+3.35*_*g,w.z-Math.cos(mr)*x);Ld.lerp(S,1-Math.exp(-11*n)),Ce.position.copy(Ld);let v=w.vx*o-w.vz*r,E=!$n&&Xt==="race";for(let A=n;A>0;A-=.01){let C=Math.min(.01,A);Td+=(((E?Ct(-v*.09,-1.7,1.7):0)-th)*55-Td*11)*C,th+=Td*C,Qc+=((w.y+(E?Pn.y*2.2:0)-ja)*110-Qc*15)*C,ja+=Qc*C}E||(ja=w.y,Qc=0),Ce.position.x+=Math.cos(mr)*th,Ce.position.z-=Math.sin(mr)*th,Ce.position.y=ja+3.35*_*g,Dd&&f&&Ti>Hv+.04&&Dv(Ti*1.5,90+Ti*350),Hv=Ti=Math.max(0,Ti-n*1.6);let M=f?Ti+(s?.06:0)+Ct((e-42)/12,0,1)*.055:0;if(Ce.position.x+=(Math.random()-.5)*M,Ce.position.y+=(Math.random()-.5)*M,Ce.lookAt(w.x+r*6,De(w.y,ja,.5)+1.5,w.z+o*6),Fo==="Bonnet"&&Xt!=="menu"){let A=Math.sin(y),C=Math.cos(y);Ce.position.set(w.x+A*.8,w.y+1.62,w.z+C*.8),Ce.position.x+=(Math.random()-.5)*M*.4,Ce.position.y+=(Math.random()-.5)*M*.4,Ce.lookAt(w.x+A*14,w.y+1.1,w.z+C*14)}if(Xt==="podium")uh.film(Ce,n);else if(ag){tl+=$n?0:n*.35;let A=Ce.aspect<1?9.5:7.4;Ce.position.set(w.x+Math.sin(w.h+tl)*A,w.y+2.3,w.z+Math.cos(w.h+tl)*A),Ce.lookAt(w.x,w.y+.75,w.z)}else if(Xt==="menu"){tl+=$n?0:n*.13;let A=w.h+Math.sin(tl)*.55-.35,C=Ce.aspect<1?17:13;Ce.position.set(w.x+r*3+Math.sin(A)*C,w.y+2.6,w.z+o*3+Math.cos(A)*C),Ce.lookAt(w.x+r*3,w.y+1.1,w.z+o*3)}T1(yn!=="watch"&&["podium","menu","done"].includes(Xt)),N0=De(N0,$n||Xt!=="race"?0:Ct(Pn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ce.rotateZ(-N0);let m=$n?64:62+Ct(e/nn.top,0,1.2)**1.5*17+(s?7+w.punch*9:0);Ce.fov=De(Ce.fov,m,Math.min(1,n*(s&&w.punch>.5?10:5))),Ce.updateProjectionMatrix(),yn&&$e.film(w,n),ZA(n,performance.now()),K.sky.position.set(Ce.position.x,0,Ce.position.z),K.roam?K.frame(w,Xt==="paused"?0:n,!!ie,mn.settings.level==="low",()=>{We(392,.35,.05),We(494,.35,.05)}):K.lights?.frame(w);for(let A of ye)A.car.visible&&Ym(A.car,Ce);for(let A of xr.values())A.visible&&Ym(A,Ce);for(let A of K.slices)A.visible=A.userData.z-w.z>-350&&A.userData.z-w.z<750;Es.position.set(w.x-38,w.y+44,w.z-28),Es.target.position.set(w.x,w.y,w.z),N("#time").textContent=fe?Math.max(0,fe.left).toFixed(1):Xn(Ie),N("#clockChip").classList.toggle("hurry",!!fe&&fe.left<6);let b=K.roam?K.events.line||K.traffic.line:"";N("#event").textContent!==b&&(N("#event").textContent=b),W0>0&&(W0-=n)<=0&&(N("#split").textContent="");let L=N("#lights"),R=Xt==="race"&&!K.roam&&!(fe?.stage>1)&&Ie<.8?Ze>0?String(3-Math.ceil(Ze)+1):"go":"";L.dataset.n!==R&&(L.dataset.n=R),L.classList.toggle("now",Ze>0&&Ze<.7);let D=Math.round(e*3.6);N("#speed").textContent=Math.round(Om(e*3.6)),N("#gear").textContent=LA.draw(D,s,n),N("#place").textContent=K.roam?K.count():fe?`Stage ${fe.stage}`:il(o1()),(kv-=n)<=0&&(kv=.2,N("#gap").textContent=Xt==="race"&&Ze<=0&&!K.roam?BA():""),N("#progress").style.width=Ct((w.i-K.start)/(K.finish-K.start),0,1)*100+"%";let z=w.nitro>=G0-.001&&Xt==="race"&&Ze<=0;N("#charge").style.width=w.nitro*100+"%",N("#meter").classList.toggle("ready",z),N("#tNitro").classList.toggle("ready",z);let k=z?xi?"NITRO READY":Dd?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Kn("nitro")[0].toUpperCase()}`:"NITRO";N("#meterName").textContent!==k&&(N("#meterName").textContent=k),N("#rush").classList.toggle("on",s&&!$n);let V=0,J=Ct(Math.round(e*1.8/dn),25,70);for(let A=w.i+8;A<Math.min(K.n,w.i+J);A++)if(Math.abs(K.S[A].curve)>.016){V=Math.sign(K.S[A].curve);break}(Xt!=="race"||Ze>0)&&(V=0),V!==zv&&(zv=V,N("#turn").textContent=V?V>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",V&&We(V>0?700:760,.07,.045)),Xt==="race"&&!ws?Yr.update({counting:Ze>0,bend:V,speed:e,drifting:w.drifting,ready:w.charge>=nn.longDrift,nitro:z}):Yr.hide(),jv.draw(w,ie?ll().map(A=>({x:A.p[0],z:A.p[2],paint:parseInt(nh[A.paint].slice(1),16)})):ae?[...yr].filter(([,A])=>A.visible).map(([A,C])=>({x:C.position.x,z:C.position.z,paint:parseInt(nh[A].slice(1),16)})):K.roam?K.traffic.dots:ye,Ln[ae&&Ya(ae)||Vs]);let nt=w.drifting&&!w.air?Ct(.35+Math.abs(Oe(w.h,Math.atan2(w.vx,w.vz)))*1.2,0,1):0;cd(d,e,nt,s,Xt==="race"&&w.scrape>0),tR(d&&Ze<=0,n,r,o),S1()}var Kc=0;function tR(n,t,e,i){let s=99,r=null,o=ie?[...xr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(w.vx,w.vz)})):K.roam?K.traffic.heard:ye.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-w.x,c.z-w.z);h<s&&(s=h,r=c)}if(!r||!n){ld(!1),Kc=0;return}let a=r.x-w.x,l=r.z-w.z;ld(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Kc&&t>0&&Math.abs(Kc-s)<6?(Kc-s)/t:0),Kc=s}var jc=0;function S1(){let n=K.roam?.3:Ct((w.i-K.start)/(K.finish-K.start),0,1),t=Xt==="podium"?.9:Xt==="paused"?jc:Xt!=="race"?0:Ze>0?.2:w.boost>0||w.charge>1?1:n>.8?.9:.4+n*.4;jc+=(t-jc)*(t>jc?.05:.01),yv(K.roam?K.placeAt(w):K.biomeName,K.id,jc,Xt==="paused")}function Je(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&N(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==ag&&sR(n==="garage"),n==="title"&&K&&eR()}function eR(){let n=ht.get(ko(K.id)),t=Zi?.id===K.id,e=n&&ye.find(r=>n.time<=r.finishTime)?.medal,i=Be[K.biomeName];N("#trackName").textContent=`${i.emoji} ${K.id===ii()?"Today: ":""}${K.name}, ${i.label}${Hd(K)}`,N("#bestLine").textContent=n?`Your best on this track: ${Xn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",N("#titleMedals").replaceChildren(...ye.map(r=>y1(r,n&&n.time<=r.finishTime,`${r.medal}
${Xn(r.finishTime)}`)));let s=i0();N("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",N("#challenge").hidden=!t,t&&(N("#challenge").textContent=`You've been challenged: beat ${Xn(Zi.time)} on this track.${Zi.ghost?" Their ghost will race you.":""}`),N("#daily").textContent=t?"Race the challenge":"Race today's track",N("#lessonOpen").hidden=t||Ne("races")>0||!!ht.get("lesson"),N("#toToday").hidden=!t||K.id===ii()}function Jr(){mh(),dr(),Xt="menu",Re=null,fe=null,ng(),s1(!1),uh.hide(),kd(Zi?.id||ii()),Zr(K.start-3),Ie=0,Ke.clear(),$f(ye,K,0),dh(),Ji=0,Je("title")}var $d=()=>{if(Xt==="race"){dr(),Xt="paused";for(let n in an)an[n]=!1;Je("pause")}},ch=()=>{Xt==="paused"&&(Xt="race",Je(null))};document.title=`${Xi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Xi.gameName);var w1=()=>N("#paints").replaceChildren(...Object.entries(Ln).map(([n,t])=>{let e=document.createElement("button"),i=Bd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Vs),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(vr(t),N("#paintNote").textContent=i?"":`Win the ${H0(n).name} to unlock ${n} paint.`,!!i){Vs=n,ht.set("paint",n),ie?.change({paint:n});for(let s of N("#paints").children)s.ariaPressed=String(s===e)}},e}));w1();var nR=()=>{let n=t1();N("#patterns").replaceChildren(...Object.entries(Wr).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===el),i.onclick=()=>{if(vr(void 0,t),N("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){el=t,ht.set("pattern",t),ie?.change({pattern:el}),N("#seconds").hidden=t==="Plain";for(let r of N("#patterns").children)r.ariaPressed=String(r===i)}},i})),N("#seconds").hidden=el==="Plain",N("#seconds").replaceChildren(...Object.entries(Ln).filter(([t])=>Bd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===ih),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{ih=t,ht.set("second",t),vr(),ie?.change({second:ih});for(let s of N("#seconds").children)s.ariaPressed=String(s===i)},i}))},Oo=Eo[ht.get("rims")]&&Po()>=Eo[ht.get("rims")][1]?ht.get("rims"):"Chrome",qd=n=>{(n!=="Chrome"||Qn.userData.rimSkin)&&qm(Qn,Eo[n][0])},iR=()=>N("#rims").replaceChildren(...Object.entries(Eo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Po()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===Oo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(qd(n),N("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Po()}. Daily goals and the Cup of the Week earn them.`,!!s){Oo=n,ht.set("rims",n),ie?.change({rims:Oo});for(let r of N("#rims").children)r.ariaPressed=String(r===i)}},i}));qd(Oo);function E1(){N("#cars").replaceChildren(...Object.entries(ys).map(([n,t])=>{let e=document.createElement("button"),i=Km(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Ri),e.onclick=()=>{if(!i){lg(n),Xv(n),N("#carNote").textContent=wy(n);return}rR(n),E1(),N("#cars [aria-pressed=true]").focus()},e})),Xv(Ri)}function Xv(n){let t=ys[n];N("#carNote").textContent=t.about,N("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var ag=!1,tl=0;function sR(n){ag=n,tl=.6;for(let t of ye)t.car.visible=!n&&!K?.roam&&!ie&&!ae;n?(E1(),iR(),nR(),N("#paintNote").textContent=N("#rimNote").textContent=N("#patternNote").textContent=""):(lg(Ri),vr(),qd(Oo))}function T1(n){if(!n){Ce.view?.enabled&&Ce.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=N(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return T1(!1);t>e?Ce.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ce.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function rR(n){lg(n),n!==Ri&&(Ri=n,ht.set("car",n),ie?.change({car:n}))}var $v=Ri;function lg(n){if(n===$v)return;$v=n;let t=Qn;Qn=Hs(Ln[Vs],!1,n),Qn.position.copy(t.position),Qn.rotation.copy(t.rotation),vr(),qd(Oo),vn.remove(t),vn.add(Qn),Bo&&Xd(Qn,Bo),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var Rd=["Chase","Far","Bonnet"],Fo=Rd.includes(ht.get("view"))?ht.get("view"):"Chase",A1=()=>{N("#view").textContent=`Camera: ${Fo}`};function R1(){Fo=Rd[(Rd.indexOf(Fo)+1)%Rd.length],ht.set("view",Fo),A1(),Xt==="race"&&jn(`${Fo} camera`,.8)}N("#view").onclick=R1;A1();N("#daily").onclick=()=>Mn(Zi?.id||ii());var C1=()=>{N("#byDay").ariaPressed=String(!Cd),N("#byNight").ariaPressed=String(Cd)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])N(n).onclick=()=>{Cd=t,ht.set("night",t),C1()};C1();N("#roam").onclick=()=>Mn("roam");N("#isles").onclick=()=>Mn("roam-isles");N("#tourOpen").onclick=()=>{cg(),Je("tour")};N("#podDone").onclick=()=>{Jr(),m1(),Je("cups")};N("#garageOpen").onclick=()=>Je("garage");N("#cupsOpen").onclick=()=>{m1(),Je("cups")};N("#cupLevel").append(...Object.keys(Nc).map(n=>new Option(n,n)));N("#cupLevel").onchange=n=>ht.set("cupLevel",n.target.value);N("#recordsOpen").onclick=()=>{I1(),Je("records")};function I1(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};N("#starCount").textContent=`You have ${Po()} star${Po()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,N("#goalList").replaceChildren(...rd().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;N("#totals").replaceChildren(...[["Races",Ne("races")],["First places",Ne("wins")],["Distance",rs(Ne("km"),Ne("km")<10?1:0)],["Time driving",e(Ne("secs"))],["Top speed",ar(Ne("top"))],["Longest drift",`${Ne("longDrift").toFixed(1)} s`],["Longest jump",`${Ne("longAir").toFixed(1)} s`],["Near misses",Ne("near")],["Rivals passed",Ne("passed")],["Things knocked over",Ne("smash")],["Strikes",Ne("strike")],["Longest marathon",rs(Ne("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Oc();N("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,N("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=ht.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=To(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];N("#bestNone").hidden=!!o.length,N("#bestRuns").replaceChildren(...o.map(a=>{let l=ht.get(ko(a)),c=ss(a),h=n("li",""),f=`${c.name}${Hd({mirror:c.mirror,biome:vo(c)})}`;h.append(n("span",`${Be[c.place].emoji} ${f}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Ha[Jm(r[a])]+" ":""}${Xn(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${f}`,p.onclick=()=>Mn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${f}`,u.onclick=()=>{kd(a),Zr(K.start),tg("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var Ud=!1,ol="",qv=()=>(Ud?"m":"")+ol;N("#tourMirror").onclick=()=>{Ud=!Ud,cg()};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])N(n).onclick=()=>{ol=ol===t?"":t,cg()};function cg(){let n=To(),t=Object.fromEntries(Vn.map((e,i)=>`tour-${i+1}${qv()}`).filter(e=>n[e]).map(e=>[e,n[e]]));N("#tourMirror").ariaPressed=String(Ud),N("#tourNight").ariaPressed=String(ol==="n"),N("#tourStorm").ariaPressed=String(ol==="s"),N("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${Vn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,N("#tourList").replaceChildren(...Vn.map(([e,i],s)=>{let r=`tour-${s+1}${qv()}`,o=document.createElement("button"),a=ht.get(ko(r)),l=Jm(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),f=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",oR(c,r),h.textContent=`${vo({place:i,storm:ol==="s"}).emoji} ${e}`,f.textContent=a?`${l?Ha[l]+" ":""}${Xn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",f),o.ariaLabel=`${h.textContent} ${f.textContent}, ${Be[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{ie?.go(r),Mn(r)},o}))}function oR(n,t){let e=Y_(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,f]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,f-h),u=_=>o/2-(_.x-(l+c)/2)*p,d=_=>o/2-(_.z-(h+f)/2)*p;i.lineJoin=i.lineCap="round";for(let[_,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),d(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),d(e[x]),(u(e[x])+u(e[x+1]))/2,(d(e[x])+d(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,d(e.at(-1))-5,10,10)}var Yd=wv({race:n=>{ie?.go(n),Mn(n)},best:n=>{let t=ht.get(ko(n));return t?Xn(t.time):""}});N("#buildOpen").onclick=()=>{Yd.refresh(),Je("build")};N("#rebuild").onclick=()=>{let{id:n}=K;Jr(),Yd.edit(n),Je("build")};N("#mpOpen").onclick=()=>{let n=N("#mpTrack").value;Yd.offer(N("#mpTrack")),N("#mpTrack").value=n,N("#mpTrack").selectedIndex<0&&(N("#mpTrack").value=""),Je("mp"),Gs(""),Gs()};N("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));N("#ageGo").onclick=()=>{let n=+N("#ageMonth").value,t=+N("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){N("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);ht.set("mpAge",i>=13),N("#ageYear").value="",N("#ageMonth").value="",N("#mpNote").textContent="",Gs(),N("#mp h2").focus()};N("#mpCreate").onclick=()=>b1(ly());var P1=()=>{let n=Gm(N("#mpCode").value);n?b1(n):N("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};N("#mpJoin").onclick=P1;N("#mpCode").onkeydown=n=>{n.key==="Enter"&&P1()};N("#mpLeave").onclick=og;N("#mpFollow").onclick=()=>{let n=ie&&[...ie.peers.values()].find(t=>t.k);n&&Mn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...Vm.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(ie){ie.say(e),sl(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));N("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${ie.code}`:ie.code;try{await navigator.clipboard.writeText(t),N("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{N("#mpNote").textContent=t}};N("#mpTrack").append(new Option("Today's track",""),...Vn.map(([n,t],e)=>new Option(`${Be[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>N("#mpTrack").value.startsWith("made-")?N("#mpTrack").value:N("#mpTrack").value?N("#mpTrack").value+(N("#mpMirror").checked?"m":"")+N("#mpSky").value:ii()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])N(n).onclick=()=>{let e=t();ie?.go(e),Mn(e)};addEventListener("pagehide",()=>{dr(),ie?.leave()});N("#toToday").onclick=()=>{Zi=null,Jr()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Mn("lesson");N("#taughtRace").onclick=()=>Mn(ii());N("#random").onclick=()=>Mn("practice-"+Math.random().toString(36).slice(2,8));var hg=()=>fe?Wd():ae?sg():Re?Ba(Re)?XA():Mn(Zf(Re)):(ie?.go(K.id),Mn(K.id));N("#again").onclick=hg;N("#marathonGo").onclick=N("#overAgain").onclick=()=>Wd();N("#overShare").onclick=n=>ug(n.currentTarget,ph);N("#turnGo").onclick=()=>sg();N("#partyGo").onclick=()=>g1(+N("#partySize").value,+N("#partyRaces").value);N("#restart").onclick=()=>ae?_1(null):fe?Wd():Mn(K.id);N("#resume").onclick=ch;async function ug(n,t){if(xi&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{N("#resNote").textContent=t}}N("#watch").onclick=()=>{$e.paused=!1,tg("watch")};N("#events").onclick=()=>{aR(),Je("eventList")};N("#eventsBack").onclick=()=>Je("pause");function aR(){N("#eventRows").replaceChildren(...K.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{r1(n.x,n.z,n.h),ch(),jn(n.name,1.6)},t.append(e,i,r),t}))}N("#photo").onclick=()=>{$e.shot="Free",$e.free.yaw=w.h+2.6,tg("photo")};N("#filmBack").onclick=eg;N("#filmPlay").onclick=()=>{$e.paused=!$e.paused,gh()};N("#filmSpeed").onclick=()=>{$e.speed={1:.5,.5:.25,.25:1}[$e.speed],gh()};N("#filmShot").onclick=()=>{$e.shot=Kf[(Kf.indexOf($e.shot)+1)%Kf.length],gh()};N("#filmAt").oninput=n=>{$e.seek(+n.target.value),Ke.clear(),dh()};N("#filmSnap").onclick=async()=>{mn.render();let n=[Xi.gameName,K.name+(K.mirror?" (mirrored)":""),yn==="watch"&&Xn(f1)].filter(Boolean).join(", ");N("#filmNote").textContent=await Hy(br.domElement,n,`boot-sprint-${K.id}.png`,xi)};{let n=new Map,t=N("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?Ad(-r*.008,o*.006):n.size===2&&Ad(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>Ad(0,0,Math.exp(Ct(i.deltaY,-120,120)*.002)),{passive:!0})}N("#share").onclick=n=>ug(n.currentTarget,ph);N("#shareGhost").onclick=n=>ug(n.currentTarget,Nd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Jr():Je(n.dataset.go));N("#mute").textContent=wi.muted?"Sound off":"Sound on";N("#mute").onclick=n=>{ad({muted:!wi.muted}),n.currentTarget.textContent=wi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var Yv=document.querySelectorAll("input.vol");for(let n of Yv)n.value=Math.round(wi.volume*100),n.oninput=()=>{ad({volume:n.value/100});for(let t of Yv)t.value=n.value},n.onchange=()=>We(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Lo.volume*100),n.oninput=()=>{w0(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,v0,{capture:!0});N("#auto").checked=Ss;N("#matched").checked=Id;N("#miles").checked=j_();N("#steerHelp").checked=Pd;N("#brakeDrift").checked=_r;N("#auto").onchange=n=>{fg(n.target.checked),ht.set("auto",Ss)};var L1=()=>{N("#unit").textContent=Fm()};N("#miles").onchange=n=>{Q_(n.target.checked),L1()};L1();N("#matched").onchange=n=>{Id=n.target.checked,ht.set("matched",Id)};N("#steerHelp").onchange=n=>{Pd=n.target.checked,ht.set("help",Pd)};N("#brakeDrift").onchange=n=>{_r=n.target.checked,ht.set("brakeDrift",_r),Yr.words(xi,Ss,_r)};function fg(n){Ss=n,N("#auto").checked=n,document.body.classList.toggle("auto",n),Yr.words(xi,Ss,_r)}fg(Ss);N("#pauseBtn").onclick=n=>{n.currentTarget.blur(),$d()};function Zd(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===mn.match);for(let n of No)N("#gfx-"+n).checked=mn.settings[n];N("#gfxAuto").hidden=!mn.chosen,N("#gfxNote").textContent=mn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${mn.settings.level[0].toUpperCase()+mn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var D1=()=>{Zd(),Je("gfx")},Fd=()=>Je(Xt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=D1;N("#gfxBack").onclick=Fd;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{mn.pick(n.dataset.preset),Zd()};for(let n of No)N("#gfx-"+n).onchange=t=>{mn.toggle(n,t.target.checked),Zd()};N("#gfxAuto").onclick=()=>{mn.automatic(),Zd(),N("#gfxBack").focus()};var zo=null;function Ho(n=""){N("#keyRows").replaceChildren(...Object.entries(ka).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Kn(t).join(" or "),o.textContent=zo===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{zo=t,Ho(`Press the new key for "${e}". Esc cancels.`),N(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),N("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Kn(t.dataset.key).join(" or ");Yr.words(xi,Ss,_r)}function lR(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=zo,e=ka[t][0];zo=null,n.code==="Escape"?Ho("Nothing changed."):Ho(Wy(t,n.code)?`"${e}" is now ${Kn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),N(`#keyRows [data-action=${t}]`).focus()}N("#keysOpen").onclick=()=>{Ho(),Je("keys")};N("#keysReset").onclick=()=>{zo=null,Xy(),Ho("The keys are back to how they started.")};N("#keysBack").onclick=N("#savesBack").onclick=()=>{zo=null,D1()};Ho();qy().then(()=>Ho());var J0=!1;N("#savesOpen").onclick=()=>{J0=!1,N("#wipe").textContent="Delete everything saved",N("#saveNote").textContent="",N("#saveText").value="",Je("saves")};N("#saveCopy").onclick=async()=>{dr();let n=await Ky();N("#saveText").value=n;try{await navigator.clipboard.writeText(n),N("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{N("#saveText").select(),N("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};N("#saveLoad").onclick=async()=>{let n=await jy(N("#saveText").value);if(n<0)return void(N("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");N("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,a0(),setTimeout(()=>location.reload(),1400)};N("#wipe").onclick=()=>{if(!J0){J0=!0,N("#wipe").textContent="Press again to delete it all",N("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}a0(),ht.drop(()=>!0),location.reload()};var N1=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(N("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?eg():e&&n.target!==N("#filmAt")?(n.preventDefault(),Ad(...e)):n.code==="Space"&&yn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),N("#filmPlay").click());return}if(zo)return void lR(n);if(n.code==="Escape")return N("#gfx").classList.contains("on")?Fd():void(Xt==="paused"?ch():$d());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Xt==="done")return hg();if(Xt==="menu"&&N("#title").classList.contains("on"))return Mn(Zi?.id||ii());if(N("#turns").classList.contains("on"))return sg()}if(Xt!=="race"&&Xt!=="done")return;let t=jf(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ae&&!(Re&&Xt==="done"))return fe?Wd():Mn(K.id);if(Xt==="race"){if(t==="camera")return R1();if(t==="reset"&&Ze<=0)return zd();if(t==="nitro"){n.preventDefault(),n.repeat||fh();return}N1.includes(t)&&(an[t]=!0,n.preventDefault(),xi&&U1(!1),!n.repeat&&(t==="drift"||t==="brake"&&_r)&&(w.tap=.2))}}});addEventListener("keyup",n=>{let t=jf(n.code);N1.includes(t)&&(an[t]=!1)});addEventListener("blur",$d);addEventListener("contextmenu",n=>{Xt==="race"&&n.preventDefault()});function U1(n){n===xi&&document.body.classList.contains("touch")===n||(xi=n,document.body.classList.toggle("touch",n),fg(ht.get("auto")??n))}xi&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&U1(!0)},{capture:!0});var cR=Lv(an,n=>{if(N("#film").classList.contains("on")){(n==="ok"||n==="pause")&&eg();return}n==="pause"?N("#gfx").classList.contains("on")?Fd():Xt==="paused"?ch():$d():n==="reset"&&Xt==="race"&&Ze<=0?zd():n==="nitro"&&fh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return I0(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Xt==="done"?hg():t.id==="title"?Mn(Zi?.id||ii()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?ch():t.id==="gfx"?Fd():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),an[n.dataset.k]=e,e&&w&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&_r)&&(w.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Go=N("#steer"),K0=Go.querySelectorAll("b"),hh=null,F1=n=>{let t=Go.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);an.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),K0[0].classList.toggle("on",an.axis>0),K0[1].classList.toggle("on",an.axis<0)},hR=n=>{if(n.pointerId===hh){hh=null,an.axis=0;for(let t of K0)t.classList.remove("on")}};Go.addEventListener("pointerdown",n=>{n.preventDefault(),hh=n.pointerId,Go.setPointerCapture?.(hh),F1(n)});Go.addEventListener("pointermove",n=>{n.pointerId===hh&&F1(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Go.addEventListener(n,hR);Go.addEventListener("contextmenu",n=>n.preventDefault());N("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),fh()});N("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());N("#tNitro").onclick=n=>{n.detail===0&&fh()};N("#tReset").onclick=()=>{Xt==="race"&&Ze<=0&&zd()};var wd=0,Ed=0;function uR(n){Xt==="race"&&(++wd<=0||(Ed+=Math.min(1,n),!(wd<120&&Ed<3)&&(wd=mn.report(wd/Ed)?-30:0,Ed=0)))}var al=!!ht.get("fps"),B0=0,k0=performance.now();N("#fps").hidden=!al;N("#gfx-fps").checked=al;N("#gfx-fps").onchange=n=>{al=n.target.checked,ht.set("fps",al),N("#fps").hidden=!al};function fR(n){B0++,!(n-k0<500)&&(al&&(N("#fps").textContent=`${Math.round(B0*1e3/(n-k0))} fps`),B0=0,k0=n)}var hl=1/120,Zv=performance.now(),oh=0,Od=0,Jv=0,pr=null,gr=ye.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function dR(){pr={P:w,x:w.x,y:w.y,z:w.z,h:w.h},ye.forEach((n,t)=>gr[t].from.copy(gr[t].to)),c1(hl),h1(hl),ye.forEach((n,t)=>{gr[t].to.copy(n.car.position),gr[t].from.distanceToSquared(gr[t].to)>16&&gr[t].from.copy(gr[t].to)})}function pR(n,t){if(Xt!=="race"||pr?.P!==w||Math.hypot(w.x-pr.x,w.z-pr.z)>4)return Od=0,lh(n,t);let e=oh/hl,{x:i,y:s,z:r,h:o}=w;Od=hl-oh,w.x=De(pr.x,i,e),w.y=De(pr.y,s,e),w.z=De(pr.z,r,e),w.h=pr.h+Oe(pr.h,o)*e,K.roam||ye.forEach((a,l)=>a.car.position.lerpVectors(gr[l].from,gr[l].to,e)),lh(n,t),Object.assign(w,{x:i,y:s,z:r,h:o})}function O1(n){let t=(n-Zv)/1e3,e=Math.min(.1,t);for(Zv=n,oh+=e,Dd=cR(),uR(t),fR(n);oh>=hl;)Xt==="race"&&dR(),oh-=hl;Xt==="done"&&!yn&&!ie&&!$n&&(Vd-=e)<0&&d1("back"),yn==="photo"?(lh(0,n),cd(!1,0)):yn?(GA(e),lh($e.paused?0:e*$e.speed,n)):Xt!=="paused"?pR(e,n):(cd(!1,0),S1()),V0>0&&(V0-=e)<=0&&(N("#msg").textContent=""),X0>0&&(X0-=e)<=0&&(N("#toast").textContent=""),(Xt!=="paused"||yn||(Jv-=e)<=0)&&(mn.render(),Jv=1/6),requestAnimationFrame(O1)}cv();c0();Jr();addEventListener("hashchange",()=>{(s0(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var Kv=location.hash.startsWith("#room=")&&Gm(location.hash);Kv&&(N("#mpCode").value=Kv,Je("mp"),Gs(Xi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(O1);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:an,step:n=>{c1(n),h1(n)},start:Mn,rivals:ye,nitro:fh,get P(){return w},get track(){return K},get state(){return Xt},get clock(){return Ie},gfx:mn,skip:()=>{Ze=0},respawn:zd,get share(){return ph},get ghostLink(){return Nd},get guest(){return Ai},get rec(){return Mr},packGhost:Wm,unpackGhost:Xm,makeBand:S0,get cup(){return Re},add:on,most:Io,goals:rd,badges:Oc,total:Ne,stars:Po,reel:$e,get film(){return yn},get late(){return Od},camera:Ce,renderer:br,scene:vn,draw:lh,moveFocus:I0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
