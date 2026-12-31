(()=>{var Rg=0,dp=1,Cg=2;var no=1,Ig=2,pa=3,Rr=0,Un=1,Oe=2,Xs=0,Cr=1,oi=2,pp=3,mp=4,Pg=5;var io=100,Lg=101,Dg=102,Ng=103,Ug=104,Fg=200,Og=201,Bg=202,kg=203,gp=204,xp=205,zg=206,Hg=207,Gg=208,Vg=209,Wg=210,Xg=211,$g=212,qg=213,Yg=214,zh=0,Hh=1,Gh=2,Jo=3,Vh=4,Wh=5,Xh=6,$h=7,Wl=0,Zg=1,Jg=2,ws=0,Xl=1,$l=2,ql=3,so=4,Yl=5,Zl=6,Jl=7;var _p=300,$s=301,Ir=302,Kl=303,jl=304,yr=1e3,ys=1001,qh=1002,pn=1003,Mu=1004;var yp=1005;var di=1006,Kg=1007;var ro=1008;var Ti=1009,vp=1010,Mp=1011,ma=1012,bu=1013,os=1014,mi=1015,Fn=1016,Su=1017,Eu=1018,oo=1020,bp=35902,Sp=35899,Ep=1021,wp=1022,as=1023,Ms=1026,Ts=1027,wu=1028,Tu=1029,Pr=1030,Au=1031;var Ru=1033,Ql=33776,tc=33777,ec=33778,nc=33779,Cu=35840,Iu=35841,Pu=35842,Lu=35843,Du=36196,Nu=37492,Uu=37496,Fu=37488,Ou=37489,ic=37490,Bu=37491,ku=37808,zu=37809,Hu=37810,Gu=37811,Vu=37812,Wu=37813,Xu=37814,$u=37815,qu=37816,Yu=37817,Zu=37818,Ju=37819,Ku=37820,ju=37821,Qu=36492,tf=36494,ef=36495,nf=36283,sf=36284,sc=36285,rf=36286;var pl=2300,Yh=2301,Bh=2302,ep=2303,np=2400,ip=2401,sp=2402;var jg=3200;var ga=0,Qg=1,qs="",An="srgb",ml="srgb-linear",gl="linear",Ve="srgb";var kh=7680;var tx=519,ex=512,nx=513,ix=514,Tp=515,sx=516,rx=517,Ap=518,Rp=519,Cp=35044;var Ip="300 es",qi=2e3,Ko=2001;function Kv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var jv={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(jv.Float16Array=Float16Array);function Qv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function xl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ox(){let n=xl("canvas");return n.style.display="block",n}var B0={},jo=null;function _l(...n){let t="THREE."+n.shift();jo?jo("log",t,...n):console.log(t,...n)}function ax(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function he(...n){n=ax(n);let t="THREE."+n.shift();if(jo)jo("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function fe(...n){n=ax(n);let t="THREE."+n.shift();if(jo)jo("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Yi(...n){let t=n.join(" ");t in B0||(B0[t]=!0,he(...n))}function lx(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cx={[zh]:zh,[Gh]:Xh,[Vh]:Vh,[Jo]:Wh,[Hh]:Hh,[Xh]:Gh,[$h]:$h,[Wh]:Jo},bs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ii=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],k0=1234567,hl=Math.PI/180,Qo=180/Math.PI;function Ys(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ii[n&255]+ii[n>>8&255]+ii[n>>16&255]+ii[n>>24&255]+"-"+ii[t&255]+ii[t>>8&255]+"-"+ii[t>>16&15|64]+ii[t>>24&255]+"-"+ii[e&63|128]+ii[e>>8&255]+"-"+ii[e>>16&255]+ii[e>>24&255]+ii[i&255]+ii[i>>8&255]+ii[i>>16&255]+ii[i>>24&255]).toLowerCase()}function Se(n,t,e){return Math.max(t,Math.min(e,n))}function Pp(n,t){return(n%t+t)%t}function t1(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function e1(n,t,e){return n!==t?(e-n)/(t-n):0}function ul(n,t,e){return(1-e)*n+e*t}function n1(n,t,e,i){return ul(n,t,1-Math.exp(-e*i))}function i1(n,t=1){return t-Math.abs(Pp(n,t*2)-t)}function s1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function r1(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function o1(n,t){return n+Math.floor(Math.random()*(t-n+1))}function a1(n,t){return n+Math.random()*(t-n)}function l1(n){return n*(.5-Math.random())}function c1(n){n!==void 0&&(k0=n);let t=k0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function h1(n){return n*hl}function u1(n){return n*Qo}function f1(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function d1(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function rc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function p1(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),f=o((t-i)/2),u=r((i-t)/2),m=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*m,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*m,a*c);break;case"ZYZ":n.set(l*m,l*u,a*h,a*c);break;default:he("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function of(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Dp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var xa={DEG2RAD:hl,RAD2DEG:Qo,generateUUID:Ys,clamp:Se,euclideanModulo:Pp,mapLinear:t1,inverseLerp:e1,lerp:ul,damp:n1,pingpong:i1,smoothstep:s1,smootherstep:r1,randInt:o1,randFloat:a1,randFloatSpread:l1,seededRandom:c1,degToRad:h1,radToDeg:u1,isPowerOfTwo:f1,ceilPowerOfTwo:d1,floorPowerOfTwo:rc,setQuaternionFromProperEuler:p1,normalize:Dp,denormalize:Lp},_t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],f=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==u||h!==m){let g=l*f+c*u+h*m+d*_;g<0&&(f=-f,u=-u,m=-m,_=-_,g=-g);let x=1-a;if(g<.9995){let v=Math.acos(g),w=Math.sin(v);x=Math.sin(x*v)/w,a=Math.sin(a*v)/w,l=l*x+f*a,c=c*x+u*a,h=h*x+m*a,d=d*x+_*a}else{l=l*x+f*a,c=c*x+u*a,h=h*x+m*a,d=d*x+_*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],f=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*d+l*u-c*f,t[e+1]=l*m+h*f+c*d-a*u,t[e+2]=c*m+h*u+a*f-l*d,t[e+3]=h*m-a*d-l*f-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),f=l(i/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"YXZ":this._x=f*h*d+c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"ZXY":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d-f*u*m;break;case"ZYX":this._x=f*h*d-c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d+f*u*m;break;case"YZX":this._x=f*h*d+c*u*m,this._y=c*u*d+f*h*m,this._z=c*h*m-f*u*d,this._w=c*h*d-f*u*m;break;case"XZY":this._x=f*h*d-c*u*m,this._y=c*u*d-f*h*m,this._z=c*h*m+f*u*d,this._w=c*h*d+f*u*m;break;default:he("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(z0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(z0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Rd.copy(this).projectOnVector(t),this.sub(Rd)}reflect(t){return this.sub(Rd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rd=new $,z0=new Zi,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],m=i[8],_=s[0],g=s[3],x=s[6],v=s[1],w=s[4],y=s[7],E=s[2],M=s[5],p=s[8];return r[0]=o*_+a*v+l*E,r[3]=o*g+a*w+l*M,r[6]=o*x+a*y+l*p,r[1]=c*_+h*v+d*E,r[4]=c*g+h*w+d*M,r[7]=c*x+h*y+d*p,r[2]=f*_+u*v+m*E,r[5]=f*g+u*w+m*M,r[8]=f*x+u*y+m*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,m=e*d+i*f+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(a*i-s*o)*_,t[3]=f*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(i*l-c*e)*_,t[8]=(o*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Yi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Cd.makeScale(t,e)),this}rotate(t){return Yi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Cd.makeRotation(-t)),this}translate(t,e){return Yi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Cd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Cd=new _e,H0=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),G0=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m1(){let n={enabled:!0,workingColorSpace:ml,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ve&&(s.r=Hs(s.r),s.g=Hs(s.g),s.b=Hs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ve&&(s.r=Zo(s.r),s.g=Zo(s.g),s.b=Zo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===qs?gl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ml]:{primaries:t,whitePoint:i,transfer:gl,toXYZ:H0,fromXYZ:G0,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:An},outputColorSpaceConfig:{drawingBufferColorSpace:An}},[An]:{primaries:t,whitePoint:i,transfer:Ve,toXYZ:H0,fromXYZ:G0,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:An}}}),n}var Ce=m1();function Hs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Po,Zh=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Po===void 0&&(Po=xl("canvas")),Po.width=t.width,Po.height=t.height;let s=Po.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Po}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xl("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Hs(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Hs(e[i]/255)*255):e[i]=Hs(e[i]);return{data:e,width:t.width,height:t.height}}else return he("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g1=0,ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Id(s[o].image)):r.push(Id(s[o]))}else r=Id(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Id(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Zh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(he("Texture: Unable to serialize Texture."),{})}var x1=0,Pd=new $,pi=class n extends bs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ys,s=ys,r=di,o=ro,a=as,l=Ti,c=n.DEFAULT_ANISOTROPY,h=qs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x1++}),this.uuid=Ys(),this.name="",this.source=new ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new _t(0,0),this.repeat=new _t(1,1),this.center=new _t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Pd).x}get height(){return this.source.getSize(Pd).y}get depth(){return this.source.getSize(Pd).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){he(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_p)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case yr:t.x=t.x-Math.floor(t.x);break;case ys:t.x=t.x<0?0:1;break;case qh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case yr:t.y=t.y-Math.floor(t.y);break;case ys:t.y=t.y<0?0:1;break;case qh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pi.DEFAULT_IMAGE=null;pi.DEFAULT_MAPPING=_p;pi.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],m=l[9],_=l[2],g=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,y=(u+1)/2,E=(x+1)/2,M=(h+f)/4,p=(d+_)/4,b=(m+g)/4;return w>y&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=p/i):y>E?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=M/s,r=b/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=p/r,s=b/r),this.set(i,s,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(d-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jh=class extends bs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pi({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:di,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Jh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},yl=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kh=class extends pi{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ys,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ze=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g)}set(t,e,i,s,r,o,a,l,c,h,d,f,u,m,_,g){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=f,x[3]=u,x[7]=m,x[11]=_,x[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Lo.setFromMatrixColumn(t,0).length(),r=1/Lo.setFromMatrixColumn(t,1).length(),o=1/Lo.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+m*c,e[5]=f-_*c,e[9]=-a*l,e[2]=_-f*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,u=l*d,m=c*h,_=c*d;e[0]=f-_*a,e[4]=-o*d,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,u=o*d,m=a*h,_=a*d;e[0]=l*h,e[4]=m*c-u,e[8]=f*c+_,e[1]=l*d,e[5]=_*c+f,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-f*d,e[8]=m*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+m,e[10]=f-_*d}else if(t.order==="XZY"){let f=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+_,e[5]=o*h,e[9]=u*d-m,e[2]=m*d-u,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_1,t,y1)}lookAt(t,e,i){let s=this.elements;return Pi.subVectors(t,e),Pi.lengthSq()===0&&(Pi.z=1),Pi.normalize(),mr.crossVectors(i,Pi),mr.lengthSq()===0&&(Math.abs(i.z)===1?Pi.x+=1e-4:Pi.z+=1e-4,Pi.normalize(),mr.crossVectors(i,Pi)),mr.normalize(),ih.crossVectors(Pi,mr),s[0]=mr.x,s[4]=ih.x,s[8]=Pi.x,s[1]=mr.y,s[5]=ih.y,s[9]=Pi.y,s[2]=mr.z,s[6]=ih.z,s[10]=Pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],m=i[2],_=i[6],g=i[10],x=i[14],v=i[3],w=i[7],y=i[11],E=i[15],M=s[0],p=s[4],b=s[8],D=s[12],R=s[1],N=s[5],G=s[9],A=s[13],I=s[2],z=s[6],q=s[10],F=s[14],H=s[3],U=s[7],X=s[11],L=s[15];return r[0]=o*M+a*R+l*I+c*H,r[4]=o*p+a*N+l*z+c*U,r[8]=o*b+a*G+l*q+c*X,r[12]=o*D+a*A+l*F+c*L,r[1]=h*M+d*R+f*I+u*H,r[5]=h*p+d*N+f*z+u*U,r[9]=h*b+d*G+f*q+u*X,r[13]=h*D+d*A+f*F+u*L,r[2]=m*M+_*R+g*I+x*H,r[6]=m*p+_*N+g*z+x*U,r[10]=m*b+_*G+g*q+x*X,r[14]=m*D+_*A+g*F+x*L,r[3]=v*M+w*R+y*I+E*H,r[7]=v*p+w*N+y*z+E*U,r[11]=v*b+w*G+y*q+E*X,r[15]=v*D+w*A+y*F+E*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],u=t[14],m=t[3],_=t[7],g=t[11],x=t[15],v=l*u-c*f,w=a*u-c*d,y=a*f-l*d,E=o*u-c*h,M=o*f-l*h,p=o*d-a*h;return e*(_*v-g*w+x*y)-i*(m*v-g*E+x*M)+s*(m*w-_*E+x*p)-r*(m*y-_*M+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],u=t[11],m=t[12],_=t[13],g=t[14],x=t[15],v=e*a-i*o,w=e*l-s*o,y=e*c-r*o,E=i*l-s*a,M=i*c-r*a,p=s*c-r*l,b=h*_-d*m,D=h*g-f*m,R=h*x-u*m,N=d*g-f*_,G=d*x-u*_,A=f*x-u*g,I=v*A-w*G+y*N+E*R-M*D+p*b;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return t[0]=(a*A-l*G+c*N)*z,t[1]=(s*G-i*A-r*N)*z,t[2]=(_*p-g*M+x*E)*z,t[3]=(f*M-d*p-u*E)*z,t[4]=(l*R-o*A-c*D)*z,t[5]=(e*A-s*R+r*D)*z,t[6]=(g*y-m*p-x*w)*z,t[7]=(h*p-f*y+u*w)*z,t[8]=(o*G-a*R+c*b)*z,t[9]=(i*R-e*G-r*b)*z,t[10]=(m*M-_*y+x*v)*z,t[11]=(d*y-h*M-u*v)*z,t[12]=(a*D-o*N-l*b)*z,t[13]=(e*N-i*D+s*b)*z,t[14]=(_*w-m*E-g*v)*z,t[15]=(h*E-d*w+f*v)*z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,m=r*d,_=o*h,g=o*d,x=a*d,v=l*c,w=l*h,y=l*d,E=i.x,M=i.y,p=i.z;return s[0]=(1-(_+x))*E,s[1]=(u+y)*E,s[2]=(m-w)*E,s[3]=0,s[4]=(u-y)*M,s[5]=(1-(f+x))*M,s[6]=(g+v)*M,s[7]=0,s[8]=(m+w)*p,s[9]=(g-v)*p,s[10]=(1-(f+_))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Lo.set(s[0],s[1],s[2]).length(),a=Lo.set(s[4],s[5],s[6]).length(),l=Lo.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ts.copy(this);let c=1/o,h=1/a,d=1/l;return ts.elements[0]*=c,ts.elements[1]*=c,ts.elements[2]*=c,ts.elements[4]*=h,ts.elements[5]*=h,ts.elements[6]*=h,ts.elements[8]*=d,ts.elements[9]*=d,ts.elements[10]*=d,e.setFromRotationMatrix(ts),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=qi,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),f=(e+t)/(e-t),u=(i+s)/(i-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===qi)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ko)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qi,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),f=-(e+t)/(e-t),u=-(i+s)/(i-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===qi)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ko)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Lo=new $,ts=new ze,_1=new $(0,0,0),y1=new $(1,1,1),mr=new $,ih=new $,Pi=new $,V0=new ze,W0=new Zi,Di=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:he("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return V0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(V0,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return W0.setFromEuler(this),this.setFromQuaternion(W0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Di.DEFAULT_ORDER="XYZ";var vl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},v1=0,X0=new $,Do=new Zi,Fs=new ze,sh=new $,Qa=new $,M1=new $,b1=new Zi,$0=new $(1,0,0),q0=new $(0,1,0),Y0=new $(0,0,1),Z0={type:"added"},S1={type:"removed"},No={type:"childadded",child:null},Ld={type:"childremoved",child:null},Dd=!0,Nd=!0,nn=class n extends bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Di,i=new Zi,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ze},normalMatrix:{value:new _e}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=Dd,this.matrixWorldAutoUpdate=Nd,this.matrixWorldNeedsUpdate=!1,this.layers=new vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.multiply(Do),this}rotateOnWorldAxis(t,e){return Do.setFromAxisAngle(t,e),this.quaternion.premultiply(Do),this}rotateX(t){return this.rotateOnAxis($0,t)}rotateY(t){return this.rotateOnAxis(q0,t)}rotateZ(t){return this.rotateOnAxis(Y0,t)}translateOnAxis(t,e){return X0.copy(t).applyQuaternion(this.quaternion),this.position.add(X0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($0,t)}translateY(t){return this.translateOnAxis(q0,t)}translateZ(t){return this.translateOnAxis(Y0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fs.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?sh.copy(t):sh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fs.lookAt(Qa,sh,this.up):Fs.lookAt(sh,Qa,this.up),this.quaternion.setFromRotationMatrix(Fs),s&&(Fs.extractRotation(s.matrixWorld),Do.setFromRotationMatrix(Fs),this.quaternion.premultiply(Do.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(fe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Z0),No.child=t,this.dispatchEvent(No),No.child=null):fe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S1),Ld.child=t,this.dispatchEvent(Ld),Ld.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Z0),No.child=t,this.dispatchEvent(No),No.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,t,M1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qa,b1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Dd=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Yi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nd=t}};nn.DEFAULT_UP=new $(0,1,0);var De=class extends nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},E1={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new De,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new De,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new De,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),x=this._getHandJoint(c,_);g!==null&&(x.matrix.fromArray(g.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=g.radius),x.visible=g!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,m=.005;c.inputState.pinching&&f>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(E1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new De;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function Ud(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=An){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ce.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ce.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ce.workingColorSpace){if(t=Pp(t,1),e=Se(e,0,1),i=Se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Ud(o,r,t+1/3),this.g=Ud(o,r,t),this.b=Ud(o,r,t-1/3)}return Ce.colorSpaceToWorking(this,s),this}setStyle(t,e=An){function i(r){r!==void 0&&parseFloat(r)<1&&he("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:he("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);he("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=An){let i=hx[t.toLowerCase()];return i!==void 0?this.setHex(i,e):he("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Hs(t.r),this.g=Hs(t.g),this.b=Hs(t.b),this}copyLinearToSRGB(t){return this.r=Zo(t.r),this.g=Zo(t.g),this.b=Zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=An){return Ce.workingToColorSpace(si.copy(this),t),Math.round(Se(si.r*255,0,255))*65536+Math.round(Se(si.g*255,0,255))*256+Math.round(Se(si.b*255,0,255))}getHexString(t=An){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ce.workingColorSpace){Ce.workingToColorSpace(si.copy(this),e);let i=si.r,s=si.g,r=si.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ce.workingColorSpace){return Ce.workingToColorSpace(si.copy(this),e),t.r=si.r,t.g=si.g,t.b=si.b,t}getStyle(t=An){Ce.workingToColorSpace(si.copy(this),t);let e=si.r,i=si.g,s=si.b;return t!==An?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(Wr),es.s===0&&(es.h=Wr.h),Wr.s===0&&(Wr.h=es.h);let i=ul(es.h,Wr.h,e),s=ul(es.s,Wr.s,e),r=ul(es.l,Wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},si=new Et;Et.NAMES=hx;var Zr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Jr=class extends nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Di,this.environmentIntensity=1,this.environmentRotation=new Di,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ns=new $,Os=new $,Fd=new $,Bs=new $,Uo=new $,Fo=new $,J0=new $,Od=new $,Bd=new $,kd=new $,zd=new en,Hd=new en,Gd=new en,na=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ns.subVectors(t,e),s.cross(ns);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ns.subVectors(s,e),Os.subVectors(i,e),Fd.subVectors(t,e);let o=ns.dot(ns),a=ns.dot(Os),l=ns.dot(Fd),c=Os.dot(Os),h=Os.dot(Fd),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,m=(o*h-a*l)*f;return r.set(1-u-m,m,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Bs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bs.x),l.addScaledVector(o,Bs.y),l.addScaledVector(a,Bs.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return zd.setScalar(0),Hd.setScalar(0),Gd.setScalar(0),zd.fromBufferAttribute(t,e),Hd.fromBufferAttribute(t,i),Gd.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(zd,r.x),o.addScaledVector(Hd,r.y),o.addScaledVector(Gd,r.z),o}static isFrontFacing(t,e,i,s){return ns.subVectors(i,e),Os.subVectors(t,e),ns.cross(Os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ns.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),ns.cross(Os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Uo.subVectors(s,i),Fo.subVectors(r,i),Od.subVectors(t,i);let l=Uo.dot(Od),c=Fo.dot(Od);if(l<=0&&c<=0)return e.copy(i);Bd.subVectors(t,s);let h=Uo.dot(Bd),d=Fo.dot(Bd);if(h>=0&&d<=h)return e.copy(s);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Uo,o);kd.subVectors(t,r);let u=Uo.dot(kd),m=Fo.dot(kd);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(i).addScaledVector(Fo,a);let g=h*m-u*d;if(g<=0&&d-h>=0&&u-m>=0)return J0.subVectors(r,s),a=(d-h)/(d-h+(u-m)),e.copy(s).addScaledVector(J0,a);let x=1/(g+_+f);return o=_*x,a=f*x,e.copy(i).addScaledVector(Uo,o).addScaledVector(Fo,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ss=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,is):is.fromBufferAttribute(r,o),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rh.copy(i.boundingBox)),rh.applyMatrix4(t.matrixWorld),this.union(rh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(tl),oh.subVectors(this.max,tl),Oo.subVectors(t.a,tl),Bo.subVectors(t.b,tl),ko.subVectors(t.c,tl),!Vd(w1,Oo,Bo,ko,oh)))return!1;gr.subVectors(Bo,Oo),xr.subVectors(ko,Bo),Xr.subVectors(Oo,ko);let e=[0,-gr.z,gr.y,0,-xr.z,xr.y,0,-Xr.z,Xr.y,gr.z,0,-gr.x,xr.z,0,-xr.x,Xr.z,0,-Xr.x,-gr.y,gr.x,0,-xr.y,xr.x,0,-Xr.y,Xr.x,0];return Vd(e,Oo,Bo,ko,oh)?(ah.crossVectors(gr,xr),e=[ah.x,ah.y,ah.z],Vd(e,Oo,Bo,ko,oh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ks[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ks[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ks[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ks[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ks[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ks[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ks[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ks[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ks),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ks=[new $,new $,new $,new $,new $,new $,new $,new $],is=new $,rh=new Ss,Oo=new $,Bo=new $,ko=new $,gr=new $,xr=new $,Xr=new $,tl=new $,oh=new $,ah=new $,$r=new $,w1=[1,0,0,0,1,0,0,0,1];function Vd(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){$r.fromArray(n,r);let a=s.x*Math.abs($r.x)+s.y*Math.abs($r.y)+s.z*Math.abs($r.z),l=t.dot($r),c=e.dot($r),h=i.dot($r);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var Tn=new $,lh=new _t,T1=0,Ke=class extends bs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:T1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Cp,this.updateRanges=[],this.gpuType=mi,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)lh.fromBufferAttribute(this,e),lh.applyMatrix3(t),this.setXY(e,lh.x,lh.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix3(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.array)}};var ia=class extends Ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var sa=class extends Ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends Ke{constructor(t,e,i){super(new Float32Array(t),e,i)}},A1=new Ss,el=new $,Wd=new $,Es=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):A1.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;el.subVectors(t,this.center);let e=el.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(el,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(el.copy(t.center).add(Wd)),this.expandByPoint(el.copy(t.center).sub(Wd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},R1=0,$i=new ze,Xd=new nn,zo=new $,Li=new Ss,nl=new Ss,xs=new $,ch=new $,hh=new $,be=class n extends bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kv(t)?sa:ia)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $i.makeRotationFromQuaternion(t),this.applyMatrix4($i),this}rotateX(t){return $i.makeRotationX(t),this.applyMatrix4($i),this}rotateY(t){return $i.makeRotationY(t),this.applyMatrix4($i),this}rotateZ(t){return $i.makeRotationZ(t),this.applyMatrix4($i),this}translate(t,e,i){return $i.makeTranslation(t,e,i),this.applyMatrix4($i),this}scale(t,e,i){return $i.makeScale(t,e,i),this.applyMatrix4($i),this}lookAt(t){return Xd.lookAt(t),Xd.updateMatrix(),this.applyMatrix4(Xd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zo).negate(),this.translate(zo.x,zo.y,zo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&he("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Li.setFromBufferAttribute(r),this.morphTargetsRelative?(ch.addVectors(this.boundingBox.min,Li.min),hh.addVectors(this.boundingBox.max,Li.max),this.boundingBox.expandByPoint(ch),this.boundingBox.expandByPoint(hh)):(this.boundingBox.expandByPoint(Li.min),this.boundingBox.expandByPoint(Li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Es);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Li.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nl.setFromBufferAttribute(a),this.morphTargetsRelative?(ch.addVectors(Li.min,nl.min),hh.addVectors(Li.max,nl.max),Li.expandByPoint(ch),Li.expandByPoint(hh)):(Li.expandByPoint(nl.min),Li.expandByPoint(nl.max))}Li.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)xs.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xs));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xs.fromBufferAttribute(a,c),l&&(zo.fromBufferAttribute(t,c),xs.add(zo)),s=Math.max(s,i.distanceToSquared(xs))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ke(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new $,l[D]=new $;let h=new $,d=new $,f=new $,u=new _t,m=new _t,_=new _t,g=new $,x=new $;function v(D,R,N){c[D]=c[R]=c[N]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,R),f.fromBufferAttribute(i,N),u.fromBufferAttribute(r,D),m.fromBufferAttribute(r,R),_.fromBufferAttribute(r,N),d.sub(h),f.sub(h),m.sub(u),_.sub(u);let G=1/(m.x*_.y-_.x*m.y);isFinite(G)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(f,-m.y).multiplyScalar(G),x.copy(f).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(G),a[D].add(g),a[R].add(g),a[N].add(g),l[D].add(x),l[R].add(x),l[N].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let D=0,R=w.length;D<R;++D){let N=w[D],G=N.start,A=N.count;for(let I=G,z=Math.min(t.count,G+A);I<z;I+=3)v(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let y=new $,E=new $,M=new $,p=new $;function b(D){M.fromBufferAttribute(s,D),p.copy(M);let R=a[D];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),y.lengthSq()===0&&(Math.abs(p.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(p,y).normalize()),E.crossVectors(p,R);let G=E.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,G)}for(let D=0,R=i.count;D<R;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,d=new $;if(t)for(let f=0,u=t.count;f<u;f+=3){let m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),a.add(h),l.add(h),c.add(h),i.setXYZ(m,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xs.fromBufferAttribute(t,e),xs.normalize(),t.setXYZ(e,xs.x,xs.y,xs.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let x=0;x<h;x++)f[m++]=c[u++]}return new Ke(f,h,d)}if(this.index===null)return he("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=t(f,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ml=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Cp,this.updateRanges=[],this.version=0,this.uuid=Ys()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=K0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=K0(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function K0(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ys()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var ui=new $,ra=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyMatrix4(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.applyNormalMatrix(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ui.fromBufferAttribute(this,e),ui.transformDirection(t),this.setXYZ(e,ui.x,ui.y,ui.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){_l("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){_l("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Lp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Dp(t,this.data.array)}},$d=new $,C1=new $,I1=new _e,ss=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=$d.subVectors(i,e).cross(C1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta($d),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||I1.getNormalMatrix(t),s=this.coplanarPoint($d).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P1=0,Ni=class extends bs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=Ys(),this.name="",this.type="Material",this.blending=Cr,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gp,this.blendDst=xp,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=tx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kh,this.stencilZFail=kh,this.stencilZPass=kh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){he(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){he(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new ss().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new _t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new _t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ui=class extends Ni{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ho,il=new $,Go=new $,Vo=new $,Wo=new _t,sl=new _t,ux=new ze,uh=new $,rl=new $,fh=new $,j0=new _t,qd=new _t,Q0=new _t,Ji=class extends nn{constructor(t=new Ui){if(super(),this.isSprite=!0,this.type="Sprite",Ho===void 0){Ho=new be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ml(e,5);Ho.setIndex([0,1,2,0,2,3]),Ho.setAttribute("position",new ra(i,3,0,!1)),Ho.setAttribute("uv",new ra(i,2,3,!1))}this.geometry=Ho,this.material=t,this.center=new _t(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Go.setFromMatrixScale(this.matrixWorld),ux.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Vo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Go.multiplyScalar(-Vo.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;dh(uh.set(-.5,-.5,0),Vo,o,Go,s,r),dh(rl.set(.5,-.5,0),Vo,o,Go,s,r),dh(fh.set(.5,.5,0),Vo,o,Go,s,r),j0.set(0,0),qd.set(1,0),Q0.set(1,1);let a=t.ray.intersectTriangle(uh,rl,fh,!1,il);if(a===null&&(dh(rl.set(-.5,.5,0),Vo,o,Go,s,r),qd.set(0,1),a=t.ray.intersectTriangle(uh,fh,rl,!1,il),a===null))return;let l=t.ray.origin.distanceTo(il);l<t.near||l>t.far||e.push({distance:l,point:il.clone(),uv:na.getInterpolation(il,uh,rl,fh,j0,qd,Q0,new _t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function dh(n,t,e,i,s,r){Wo.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(sl.x=r*Wo.x-s*Wo.y,sl.y=s*Wo.x+r*Wo.y):sl.copy(Wo),n.copy(t),n.x+=sl.x,n.y+=sl.y,n.applyMatrix4(ux)}var zs=new $,Yd=new $,ph=new $,mh=new $,oa=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zs.copy(this.origin).addScaledVector(this.direction,e),zs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Yd.copy(t).add(e).multiplyScalar(.5),ph.copy(e).sub(t).normalize(),mh.copy(this.origin).sub(Yd);let r=t.distanceTo(e)*.5,o=-this.direction.dot(ph),a=mh.dot(this.direction),l=-mh.dot(ph),c=mh.lengthSq(),h=Math.abs(1-o*o),d,f,u,m;if(h>0)if(d=o*l-a,f=o*a-l,m=r*h,d>=0)if(f>=-m)if(f<=m){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yd).addScaledVector(ph,f),u}intersectSphere(t,e){if(t.radius<0)return null;zs.subVectors(t.center,this.origin);let i=zs.dot(this.direction),s=zs.dot(zs)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,zs)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,f=t.y-o.y,u=t.z-o.z,m=e.x-o.x,_=e.y-o.y,g=e.z-o.z,x=i.x-o.x,v=i.y-o.y,w=i.z-o.z,y=Math.abs(l),E=Math.abs(c),M=Math.abs(h),p,b,D,R,N,G,A,I,z,q,F,H;if(y>=E&&y>=M?(D=l,G=d,z=m,H=x,l>=0?(p=c,b=h,R=f,N=u,A=_,I=g,q=v,F=w):(p=h,b=c,R=u,N=f,A=g,I=_,q=w,F=v)):E>=M?(D=c,G=f,z=_,H=v,c>=0?(p=h,b=l,R=u,N=d,A=g,I=m,q=w,F=x):(p=l,b=h,R=d,N=u,A=m,I=g,q=x,F=w)):(D=h,G=u,z=g,H=w,h>=0?(p=l,b=c,R=d,N=f,A=m,I=_,q=x,F=v):(p=c,b=l,R=f,N=d,A=_,I=m,q=v,F=x)),D===0)return null;let U=p/D,X=b/D,L=1/D,J=R-U*G,nt=N-X*G,Z=A-U*z,pt=I-X*z,lt=q-U*H,At=F-X*H,mt=lt*pt-At*Z,bt=J*At-nt*lt,Qt=Z*nt-pt*J;if(s){if(mt<0||bt<0||Qt<0)return null}else if((mt<0||bt<0||Qt<0)&&(mt>0||bt>0||Qt>0))return null;let qt=mt+bt+Qt;if(qt===0)return null;let ne=L*(mt*G+bt*z+Qt*H);return(qt>0?ne<0:ne>0)?null:this.at(ne/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class extends Ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},tg=new ze,qr=new oa,gh=new Es,eg=new $,xh=new $,_h=new $,yh=new $,ng=new $,ig=new $,sg=new $,vh=new _t,Mh=new _t,bh=new _t,Zd=new en,Sh=new en,rg=new $,Eh=new $,se=class extends nn{constructor(t=new be,e=new Ie){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){Sh.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Zd.fromBufferAttribute(o[c],e),a?Sh.addScaledVector(Zd,d):Sh.addScaledVector(Zd.sub(i),d))}i.add(Sh)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),gh.copy(i.boundingSphere),gh.applyMatrix4(r),qr.copy(t.ray).recast(t.near),!(gh.containsPoint(qr.origin)===!1&&(qr.intersectSphere(gh,eg)===null||qr.origin.distanceToSquared(eg)>(t.far-t.near)**2))&&(tg.copy(r).invert(),qr.copy(t.ray).applyMatrix4(tg),!(i.boundingBox!==null&&qr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],x=o[g.materialIndex],v=Math.max(g.start,u.start),w=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,E=w;y<E;y+=3){let M=a.getX(y),p=a.getX(y+1),b=a.getX(y+2);s=wh(this,x,t,i,c,h,d,M,p,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,x=_;g<x;g+=3){let v=a.getX(g),w=a.getX(g+1),y=a.getX(g+2);s=wh(this,o,t,i,c,h,d,v,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=f.length;m<_;m++){let g=f[m],x=o[g.materialIndex],v=Math.max(g.start,u.start),w=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=v,E=w;y<E;y+=3){let M=y,p=y+1,b=y+2;s=wh(this,x,t,i,c,h,d,M,p,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,x=_;g<x;g+=3){let v=g,w=g+1,y=g+2;s=wh(this,o,t,i,c,h,d,v,w,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function L1(n,t,e,i,s,r,o,a){let l;if(t.side===Un?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Rr,a),l===null)return null;Eh.copy(a),Eh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Eh);return c<e.near||c>e.far?null:{distance:c,point:Eh.clone(),object:n}}function wh(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,xh),n.getVertexAttribute("position",l,_h),n.getVertexAttribute("position",c,yh);let h=L1(n,t,e,i,xh,_h,yh,rg);if(h){let d=new $;na.getBarycoord(rg,xh,_h,yh,d),s&&(n.getVertexAttribute("uv",a,vh),n.getVertexAttribute("uv",l,Mh),n.getVertexAttribute("uv",c,bh),h.uv=new _t().addScaledVector(vh,d.x).addScaledVector(Mh,d.y).addScaledVector(bh,d.z)),r&&(n.getVertexAttribute("uv1",a,vh),n.getVertexAttribute("uv1",l,Mh),n.getVertexAttribute("uv1",c,bh),h.uv1=new _t().addScaledVector(vh,d.x).addScaledVector(Mh,d.y).addScaledVector(bh,d.z)),o&&(n.getVertexAttribute("normal",a,ng),n.getVertexAttribute("normal",l,ig),n.getVertexAttribute("normal",c,sg),h.normal=new $().addScaledVector(ng,d.x).addScaledVector(ig,d.y).addScaledVector(sg,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new $,materialIndex:0};na.getNormal(xh,_h,yh,f.normal),h.face=f,h.barycoord=d}return h}var bl=class extends pi{constructor(t=null,e=1,i=1,s,r,o,a,l,c=pn,h=pn,d,f){super(null,o,a,l,c,h,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var aa=class extends Ke{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Xo=new ze,og=new ze,Th=[],ag=new Ss,D1=new ze,ol=new se,al=new Es,Fi=class extends se{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new aa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ss),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xo),ag.copy(t.boundingBox).applyMatrix4(Xo),this.boundingBox.union(ag)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Es),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Xo),al.copy(t.boundingSphere).applyMatrix4(Xo),this.boundingSphere.union(al)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ol.geometry=this.geometry,ol.material=this.material,ol.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),al.copy(this.boundingSphere),al.applyMatrix4(i),t.ray.intersectsSphere(al)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xo),og.multiplyMatrices(i,Xo),ol.matrixWorld=og,ol.raycast(t,Th);for(let o=0,a=Th.length;o<a;o++){let l=Th[o];l.instanceId=r,l.object=this,e.push(l)}Th.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new aa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new bl(new Float32Array(s*this.count),s,this.count,wu,mi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Yr=new Es,N1=new _t(.5,.5),Ah=new $,vr=class{constructor(t=new ss,e=new ss,i=new ss,s=new ss,r=new ss,o=new ss){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qi,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],m=r[8],_=r[9],g=r[10],x=r[11],v=r[12],w=r[13],y=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-m,E-v).normalize(),s[1].setComponents(c+o,u+h,x+m,E+v).normalize(),s[2].setComponents(c+a,u+d,x+_,E+w).normalize(),s[3].setComponents(c-a,u-d,x-_,E-w).normalize(),i)s[4].setComponents(l,f,g,y).normalize(),s[5].setComponents(c-l,u-f,x-g,E-y).normalize();else if(s[4].setComponents(c-l,u-f,x-g,E-y).normalize(),e===qi)s[5].setComponents(c+l,u+f,x+g,E+y).normalize();else if(e===Ko)s[5].setComponents(l,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yr)}intersectsSprite(t){Yr.center.set(0,0,0);let e=N1.distanceTo(t.center);return Yr.radius=.7071067811865476+e,Yr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ah.x=s.normal.x>0?t.max.x:t.min.x,Ah.y=s.normal.y>0?t.max.y:t.min.y,Ah.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ah)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},lg=new ze,jh=class n{constructor(){this.coordinateSystem=qi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];lg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new vr),i[s].setFromProjectionMatrix(lg,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new vr),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Mr=class extends Ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Qh=new $,tu=new $,cg=new ze,ll=new oa,Rh=new Es,Jd=new $,hg=new $,eu=class extends nn{constructor(t=new be,e=new Mr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Qh.fromBufferAttribute(e,s-1),tu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Qh.distanceTo(tu);t.setAttribute("lineDistance",new Zt(i,1))}else he("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Rh.copy(i.boundingSphere),Rh.applyMatrix4(s),Rh.radius+=r,t.ray.intersectsSphere(Rh)===!1)return;cg.copy(s).invert(),ll.copy(t.ray).applyMatrix4(cg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){let x=h.getX(_),v=h.getX(_+1),w=Ch(this,t,ll,l,x,v,_);w&&e.push(w)}if(this.isLineLoop){let _=h.getX(m-1),g=h.getX(u),x=Ch(this,t,ll,l,_,g,m-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let _=u,g=m-1;_<g;_+=c){let x=Ch(this,t,ll,l,_,_+1,_);x&&e.push(x)}if(this.isLineLoop){let _=Ch(this,t,ll,l,m-1,u,m-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ch(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Qh.fromBufferAttribute(a,s),tu.fromBufferAttribute(a,r),e.distanceSqToSegment(Qh,tu,Jd,hg)>i)return;Jd.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Jd);if(!(c<t.near||c>t.far))return{distance:c,point:hg.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ug=new $,fg=new $,Kr=class extends eu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)ug.fromBufferAttribute(e,s),fg.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+ug.distanceTo(fg);t.setAttribute("lineDistance",new Zt(i,1))}else he("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Gs=class extends Ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},dg=new ze,rp=new oa,Ih=new Es,Ph=new $,br=class extends nn{constructor(t=new be,e=new Gs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ih.copy(i.boundingSphere),Ih.applyMatrix4(s),Ih.radius+=r,t.ray.intersectsSphere(Ih)===!1)return;dg.copy(s).invert(),rp.copy(t.ray).applyMatrix4(dg);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=f,_=u;m<_;m++){let g=c.getX(m);Ph.fromBufferAttribute(d,g),pg(Ph,g,l,s,t,e,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let m=f,_=u;m<_;m++)Ph.fromBufferAttribute(d,m),pg(Ph,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function pg(n,t,e,i,s,r,o){let a=rp.distanceSqToPoint(n);if(a<e){let l=new $;rp.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Sl=class extends pi{constructor(t=[],e=$s,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rs=class extends pi{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Vs=class extends pi{constructor(t,e,i=os,s,r,o,a=pn,l=pn,c,h=Ms,d=1){if(h!==Ms&&h!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},El=class extends Vs{constructor(t,e=os,i=$s,s,r,o=pn,a=pn,l,c=Ms){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wl=class extends pi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Sn=class n extends be{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;m("z","y","x",-1,-1,i,e,t,o,r,0),m("z","y","x",1,-1,i,e,-t,o,r,1),m("x","z","y",1,1,t,i,e,s,o,2),m("x","z","y",1,-1,t,i,-e,s,o,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function m(_,g,x,v,w,y,E,M,p,b,D){let R=y/p,N=E/b,G=y/2,A=E/2,I=M/2,z=p+1,q=b+1,F=0,H=0,U=new $;for(let X=0;X<q;X++){let L=X*N-A;for(let J=0;J<z;J++){let nt=J*R-G;U[_]=nt*v,U[g]=L*w,U[x]=I,c.push(U.x,U.y,U.z),U[_]=0,U[g]=0,U[x]=M>0?1:-1,h.push(U.x,U.y,U.z),d.push(J/p),d.push(1-X/b),F+=1}}for(let X=0;X<b;X++)for(let L=0;L<p;L++){let J=f+L+z*X,nt=f+L+z*(X+1),Z=f+(L+1)+z*(X+1),pt=f+(L+1)+z*X;l.push(J,nt,pt),l.push(nt,Z,pt),H+=6}a.addGroup(u,H,D),u+=H,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Sr=class n extends be{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new _t;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qn=class n extends be{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],u=[],m=0,_=[],g=i/2,x=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(f,3)),this.setAttribute("uv",new Zt(u,2));function v(){let y=new $,E=new $,M=0,p=(e-t)/i;for(let b=0;b<=r;b++){let D=[],R=b/r,N=R*(e-t)+t;for(let G=0;G<=s;G++){let A=G/s,I=A*l+a,z=Math.sin(I),q=Math.cos(I);E.x=N*z,E.y=-R*i+g,E.z=N*q,d.push(E.x,E.y,E.z),y.set(z,p,q).normalize(),f.push(y.x,y.y,y.z),u.push(A,1-R),D.push(m++)}_.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let R=_[D][b],N=_[D+1][b],G=_[D+1][b+1],A=_[D][b+1];(t>0||D!==0)&&(h.push(R,N,A),M+=3),(e>0||D!==r-1)&&(h.push(N,G,A),M+=3)}c.addGroup(x,M,0),x+=M}function w(y){let E=m,M=new _t,p=new $,b=0,D=y===!0?t:e,R=y===!0?1:-1;for(let G=1;G<=s;G++)d.push(0,g*R,0),f.push(0,R,0),u.push(.5,.5),m++;let N=m;for(let G=0;G<=s;G++){let I=G/s*l+a,z=Math.cos(I),q=Math.sin(I);p.x=D*q,p.y=g*R,p.z=D*z,d.push(p.x,p.y,p.z),f.push(0,R,0),M.x=z*.5+.5,M.y=q*.5*R+.5,u.push(M.x,M.y),m++}for(let G=0;G<s;G++){let A=E+G,I=N+G;y===!0?h.push(I,I+1,A):h.push(I+1,I,A),b+=3}c.addGroup(x,b,y===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Er=class n extends Qn{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Tl=class n extends be{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new $,y=new $,E=new $;for(let M=0;M<e.length;M+=3)u(e[M+0],w),u(e[M+1],y),u(e[M+2],E),l(w,y,E,v)}function l(v,w,y,E){let M=E+1,p=[];for(let b=0;b<=M;b++){p[b]=[];let D=v.clone().lerp(y,b/M),R=w.clone().lerp(y,b/M),N=M-b;for(let G=0;G<=N;G++)G===0&&b===M?p[b][G]=D:p[b][G]=D.clone().lerp(R,G/N)}for(let b=0;b<M;b++)for(let D=0;D<2*(M-b)-1;D++){let R=Math.floor(D/2);D%2===0?(f(p[b][R+1]),f(p[b+1][R]),f(p[b][R])):(f(p[b][R+1]),f(p[b+1][R+1]),f(p[b+1][R]))}}function c(v){let w=new $;for(let y=0;y<r.length;y+=3)w.x=r[y+0],w.y=r[y+1],w.z=r[y+2],w.normalize().multiplyScalar(v),r[y+0]=w.x,r[y+1]=w.y,r[y+2]=w.z}function h(){let v=new $;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let y=g(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;o.push(y,1-E)}m(),d()}function d(){for(let v=0;v<o.length;v+=6){let w=o[v+0],y=o[v+2],E=o[v+4],M=Math.max(w,y,E),p=Math.min(w,y,E);M>.9&&p<.1&&(w<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,w){let y=v*3;w.x=t[y+0],w.y=t[y+1],w.z=t[y+2]}function m(){let v=new $,w=new $,y=new $,E=new $,M=new _t,p=new _t,b=new _t;for(let D=0,R=0;D<r.length;D+=9,R+=6){v.set(r[D+0],r[D+1],r[D+2]),w.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),M.set(o[R+0],o[R+1]),p.set(o[R+2],o[R+3]),b.set(o[R+4],o[R+5]),E.copy(v).add(w).add(y).divideScalar(3);let N=g(E);_(M,R+0,v,N),_(p,R+2,w,N),_(b,R+4,y,N)}}function _(v,w,y,E){E<0&&v.x===1&&(o[w]=v.x-1),y.x===0&&y.z===0&&(o[w]=E/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},Xn=class n extends Tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Oi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){he("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,u=(o-h)/f;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new _t:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new ze;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Se(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Se(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},la=class extends Oi{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new _t){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},nu=class extends la{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Np(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,s(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var mg=new $,gg=new $,Kd=new Np,jd=new Np,Qd=new Np,ca=class extends Oi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(gg.subVectors(s[0],s[1]).add(s[0]),c=gg);let d=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(mg.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=mg),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Kd.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,m,_,g),jd.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,m,_,g),Qd.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Kd.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),jd.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Qd.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(Kd.calc(l),jd.calc(l),Qd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function xg(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function U1(n,t){let e=1-n;return e*e*t}function F1(n,t){return 2*(1-n)*n*t}function O1(n,t){return n*n*t}function fl(n,t,e,i){return U1(n,t)+F1(n,e)+O1(n,i)}function B1(n,t){let e=1-n;return e*e*e*t}function k1(n,t){let e=1-n;return 3*e*e*n*t}function z1(n,t){return 3*(1-n)*n*n*t}function H1(n,t){return n*n*n*t}function dl(n,t,e,i,s){return B1(n,t)+k1(n,e)+z1(n,i)+H1(n,s)}var Al=class extends Oi{constructor(t=new _t,e=new _t,i=new _t,s=new _t){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dl(t,s.x,r.x,o.x,a.x),dl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},iu=class extends Oi{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(dl(t,s.x,r.x,o.x,a.x),dl(t,s.y,r.y,o.y,a.y),dl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rl=class extends Oi{constructor(t=new _t,e=new _t){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new _t){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new _t){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},su=class extends Oi{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cl=class extends Oi{constructor(t=new _t,e=new _t,i=new _t){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new _t){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fl(t,s.x,r.x,o.x),fl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ru=class extends Oi{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(fl(t,s.x,r.x,o.x),fl(t,s.y,r.y,o.y),fl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Il=class extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new _t){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(xg(a,l.x,c.x,h.x,d.x),xg(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new _t().fromArray(s))}return this}},op=Object.freeze({__proto__:null,ArcCurve:nu,CatmullRomCurve3:ca,CubicBezierCurve:Al,CubicBezierCurve3:iu,EllipseCurve:la,LineCurve:Rl,LineCurve3:su,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:ru,SplineCurve:Il}),ou=class extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new op[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new op[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pl=class extends ou{constructor(t){super(),this.type="Path",this.currentPoint=new _t,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new Rl(this.currentPoint.clone(),new _t(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Cl(this.currentPoint.clone(),new _t(t,e),new _t(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new Al(this.currentPoint.clone(),new _t(t,e),new _t(i,s),new _t(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Il(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new la(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Si=class extends Pl{constructor(t){super(t),this.uuid=Ys(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Pl().fromJSON(s))}return this}};function G1(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=fx(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=q1(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let f=e;f<s;f+=e){let u=n[f],m=n[f+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>d&&(d=m)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Ll(r,o,e,a,l,c,0),o}function fx(n,t,e,i,s){let r;if(s===sM(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=_g(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=_g(o/i|0,n[o],n[o+1],r);return r&&ha(r,r.next)&&(Nl(r),r=r.next),r}function jr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ha(e,e.next)||dn(e.prev,e,e.next)===0)){if(Nl(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ll(n,t,e,i,s,r,o){if(!n)return;!o&&r&&j1(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?W1(n,i,s,r):V1(n)){t.push(l.i,n.i,c.i),Nl(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=X1(jr(n),t),Ll(n,t,e,i,s,r,2)):o===2&&$1(n,t,e,i,s,r):Ll(jr(n),t,e,i,s,r,1);break}}}function V1(n){let t=n.prev,e=n,i=n.next;if(dn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),f=Math.max(s,r,o),u=Math.max(a,l,c),m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=d&&m.y<=u&&cl(s,a,r,l,o,c,m.x,m.y)&&dn(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function W1(n,t,e,i){let s=n.prev,r=n,o=n.next;if(dn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,f=o.y,u=Math.min(a,l,c),m=Math.min(h,d,f),_=Math.max(a,l,c),g=Math.max(h,d,f),x=ap(u,m,t,e,i),v=ap(_,g,t,e,i),w=n.prevZ,y=n.nextZ;for(;w&&w.z>=x&&y&&y.z<=v;){if(w.x>=u&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&cl(a,h,l,d,c,f,w.x,w.y)&&dn(w.prev,w,w.next)>=0||(w=w.prevZ,y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&cl(a,h,l,d,c,f,y.x,y.y)&&dn(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;w&&w.z>=x;){if(w.x>=u&&w.x<=_&&w.y>=m&&w.y<=g&&w!==s&&w!==o&&cl(a,h,l,d,c,f,w.x,w.y)&&dn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&cl(a,h,l,d,c,f,y.x,y.y)&&dn(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function X1(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ha(i,s)&&px(i,e,e.next,s)&&Dl(i,s)&&Dl(s,i)&&(t.push(i.i,e.i,s.i),Nl(e),Nl(e.next),e=n=s),e=e.next}while(e!==n);return jr(e)}function $1(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&eM(o,a)){let l=mx(o,a);o=jr(o,o.next),l=jr(l,l.next),Ll(o,t,e,i,s,r,0),Ll(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function q1(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=fx(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(tM(c))}s.sort(Y1);for(let r=0;r<s.length;r++)e=Z1(s[r],e);return e}function Y1(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Z1(n,t){let e=J1(n,t);if(!e)return t;let i=mx(e,n);return jr(i,i.next),jr(e,e.next)}function J1(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(ha(n,e))return e;do{if(ha(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&dx(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);Dl(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&K1(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function K1(n,t){return dn(n.prev,n,t.prev)<0&&dn(t.next,n,n.next)<0}function j1(n,t,e,i){let s=n;do s.z===0&&(s.z=ap(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Q1(s)}function Q1(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function ap(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function tM(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function dx(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function cl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&dx(n,t,e,i,s,r,o,a)}function eM(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!nM(n,t)&&(Dl(n,t)&&Dl(t,n)&&iM(n,t)&&(dn(n.prev,n,t.prev)||dn(n,t.prev,t))||ha(n,t)&&dn(n.prev,n,n.next)>0&&dn(t.prev,t,t.next)>0)}function dn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ha(n,t){return n.x===t.x&&n.y===t.y}function px(n,t,e,i){let s=Dh(dn(n,t,e)),r=Dh(dn(n,t,i)),o=Dh(dn(e,i,n)),a=Dh(dn(e,i,t));return!!(s!==r&&o!==a||s===0&&Lh(n,e,t)||r===0&&Lh(n,i,t)||o===0&&Lh(e,n,i)||a===0&&Lh(e,t,i))}function Lh(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Dh(n){return n>0?1:n<0?-1:0}function nM(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&px(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Dl(n,t){return dn(n.prev,n,n.next)<0?dn(n,t,n.next)>=0&&dn(n,n.prev,t)>=0:dn(n,t,n.prev)<0||dn(n,n.next,t)<0}function iM(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function mx(n,t){let e=lp(n.i,n.x,n.y),i=lp(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function _g(n,t,e,i){let s=lp(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Nl(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function lp(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sM(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var cp=class{static triangulate(t,e,i=2){return G1(t,e,i)}},vs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];yg(t),vg(i,t);let o=t.length;e.forEach(yg);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,vg(i,e[l]);let a=cp.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function yg(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function vg(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Ws=class n extends be{constructor(t=new Si([new _t(.5,.5),new _t(-.5,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:rM,w,y=!1,E,M,p,b;if(x){w=x.getSpacedPoints(h),y=!0,f=!1;let ht=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,ht),M=new $,p=new $,b=new $}f||(g=0,u=0,m=0,_=0);let D=a.extractPoints(c),R=D.shape,N=D.holes;!vs.isClockWise(R)&&(R=R.reverse());for(let ht=0,Ct=N.length;ht<Ct;ht++){let Tt=N[ht];vs.isClockWise(Tt)&&(N[ht]=Tt.reverse())}function A(ht){let Tt=10000000000000001e-36,Wt=ht[0];for(let Pt=1;Pt<=ht.length;Pt++){let Q=Pt%ht.length,it=ht[Q],ot=it.x-Wt.x,vt=it.y-Wt.y,It=ot*ot+vt*vt,V=Math.max(Math.abs(it.x),Math.abs(it.y),Math.abs(Wt.x),Math.abs(Wt.y)),wt=Tt*V*V;if(It<=wt){ht.splice(Q,1),Pt--;continue}Wt=it}}A(R),N.forEach(A);let I=N.length,z=R;for(let ht=0;ht<I;ht++){let Ct=N[ht];R=R.concat(Ct)}function q(ht,Ct,Tt){return Ct||fe("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Ct,Tt)}let F=R.length;function H(ht,Ct,Tt){let Wt,Pt,Q,it=ht.x-Ct.x,ot=ht.y-Ct.y,vt=Tt.x-ht.x,It=Tt.y-ht.y,V=it*it+ot*ot,wt=it*It-ot*vt;if(Math.abs(wt)>Number.EPSILON){let Ot=Math.sqrt(V),Yt=Math.sqrt(vt*vt+It*It),ut=Ct.x-ot/Ot,le=Ct.y+it/Ot,Bt=Tt.x-It/Yt,jt=Tt.y+vt/Yt,O=((Bt-ut)*It-(jt-le)*vt)/(it*It-ot*vt);Wt=ut+it*O-ht.x,Pt=le+ot*O-ht.y;let C=Wt*Wt+Pt*Pt;if(C<=2)return new _t(Wt,Pt);Q=Math.sqrt(C/2)}else{let Ot=!1;it>Number.EPSILON?vt>Number.EPSILON&&(Ot=!0):it<-Number.EPSILON?vt<-Number.EPSILON&&(Ot=!0):Math.sign(ot)===Math.sign(It)&&(Ot=!0),Ot?(Wt=-ot,Pt=it,Q=Math.sqrt(V)):(Wt=it,Pt=ot,Q=Math.sqrt(V/2))}return new _t(Wt/Q,Pt/Q)}let U=[];for(let ht=0,Ct=z.length,Tt=Ct-1,Wt=ht+1;ht<Ct;ht++,Tt++,Wt++)Tt===Ct&&(Tt=0),Wt===Ct&&(Wt=0),U[ht]=H(z[ht],z[Tt],z[Wt]);let X=[],L,J=U.concat();for(let ht=0,Ct=I;ht<Ct;ht++){let Tt=N[ht];L=[];for(let Wt=0,Pt=Tt.length,Q=Pt-1,it=Wt+1;Wt<Pt;Wt++,Q++,it++)Q===Pt&&(Q=0),it===Pt&&(it=0),L[Wt]=H(Tt[Wt],Tt[Q],Tt[it]);X.push(L),J=J.concat(L)}let nt;if(g===0)nt=vs.triangulateShape(z,N);else{let ht=[],Ct=[];for(let Tt=0;Tt<g;Tt++){let Wt=Tt/g,Pt=u*Math.cos(Wt*Math.PI/2),Q=m*Math.sin(Wt*Math.PI/2)+_;for(let it=0,ot=z.length;it<ot;it++){let vt=q(z[it],U[it],Q);bt(vt.x,vt.y,-Pt),Wt===0&&ht.push(vt)}for(let it=0,ot=I;it<ot;it++){let vt=N[it];L=X[it];let It=[];for(let V=0,wt=vt.length;V<wt;V++){let Ot=q(vt[V],L[V],Q);bt(Ot.x,Ot.y,-Pt),Wt===0&&It.push(Ot)}Wt===0&&Ct.push(It)}}nt=vs.triangulateShape(ht,Ct)}let Z=nt.length,pt=m+_;for(let ht=0;ht<F;ht++){let Ct=f?q(R[ht],J[ht],pt):R[ht];y?(p.copy(E.normals[0]).multiplyScalar(Ct.x),M.copy(E.binormals[0]).multiplyScalar(Ct.y),b.copy(w[0]).add(p).add(M),bt(b.x,b.y,b.z)):bt(Ct.x,Ct.y,0)}for(let ht=1;ht<=h;ht++)for(let Ct=0;Ct<F;Ct++){let Tt=f?q(R[Ct],J[Ct],pt):R[Ct];y?(p.copy(E.normals[ht]).multiplyScalar(Tt.x),M.copy(E.binormals[ht]).multiplyScalar(Tt.y),b.copy(w[ht]).add(p).add(M),bt(b.x,b.y,b.z)):bt(Tt.x,Tt.y,d/h*ht)}for(let ht=g-1;ht>=0;ht--){let Ct=ht/g,Tt=u*Math.cos(Ct*Math.PI/2),Wt=m*Math.sin(Ct*Math.PI/2)+_;for(let Pt=0,Q=z.length;Pt<Q;Pt++){let it=q(z[Pt],U[Pt],Wt);bt(it.x,it.y,d+Tt)}for(let Pt=0,Q=N.length;Pt<Q;Pt++){let it=N[Pt];L=X[Pt];for(let ot=0,vt=it.length;ot<vt;ot++){let It=q(it[ot],L[ot],Wt);y?bt(It.x,It.y+w[h-1].y,w[h-1].x+Tt):bt(It.x,It.y,d+Tt)}}}lt(),At();function lt(){let ht=s.length/3;if(f){let Ct=0,Tt=F*Ct;for(let Wt=0;Wt<Z;Wt++){let Pt=nt[Wt];Qt(Pt[2]+Tt,Pt[1]+Tt,Pt[0]+Tt)}Ct=h+g*2,Tt=F*Ct;for(let Wt=0;Wt<Z;Wt++){let Pt=nt[Wt];Qt(Pt[0]+Tt,Pt[1]+Tt,Pt[2]+Tt)}}else{for(let Ct=0;Ct<Z;Ct++){let Tt=nt[Ct];Qt(Tt[2],Tt[1],Tt[0])}for(let Ct=0;Ct<Z;Ct++){let Tt=nt[Ct];Qt(Tt[0]+F*h,Tt[1]+F*h,Tt[2]+F*h)}}i.addGroup(ht,s.length/3-ht,0)}function At(){let ht=s.length/3,Ct=0;mt(z,Ct),Ct+=z.length;for(let Tt=0,Wt=N.length;Tt<Wt;Tt++){let Pt=N[Tt];mt(Pt,Ct),Ct+=Pt.length}i.addGroup(ht,s.length/3-ht,1)}function mt(ht,Ct){let Tt=ht.length;for(;--Tt>=0;){let Wt=Tt,Pt=Tt-1;Pt<0&&(Pt=ht.length-1);for(let Q=0,it=h+g*2;Q<it;Q++){let ot=F*Q,vt=F*(Q+1),It=Ct+Wt+ot,V=Ct+Pt+ot,wt=Ct+Pt+vt,Ot=Ct+Wt+vt;qt(It,V,wt,Ot)}}}function bt(ht,Ct,Tt){l.push(ht),l.push(Ct),l.push(Tt)}function Qt(ht,Ct,Tt){ne(ht),ne(Ct),ne(Tt);let Wt=s.length/3,Pt=v.generateTopUV(i,s,Wt-3,Wt-2,Wt-1);ye(Pt[0]),ye(Pt[1]),ye(Pt[2])}function qt(ht,Ct,Tt,Wt){ne(ht),ne(Ct),ne(Wt),ne(Ct),ne(Tt),ne(Wt);let Pt=s.length/3,Q=v.generateSideWallUV(i,s,Pt-6,Pt-3,Pt-2,Pt-1);ye(Q[0]),ye(Q[1]),ye(Q[3]),ye(Q[1]),ye(Q[2]),ye(Q[3])}function ne(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ye(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return oM(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new op[s.type]().fromJSON(s)),new n(i,t.options)}},rM={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new _t(r,o),new _t(a,l),new _t(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],f=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new _t(o,1-l),new _t(c,1-d),new _t(f,1-m),new _t(_,1-x)]:[new _t(a,1-l),new _t(h,1-d),new _t(u,1-m),new _t(g,1-x)]}};function oM(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ki=class n extends Tl{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},Ul=class n extends be{constructor(t=[new _t(0,-.5),new _t(.5,0),new _t(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new $,f=new _t,u=new $,m=new $,_=new $,g=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-g,u.z=x*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:g=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-g,u.z=x*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let v=0;v<=e;v++){let w=i+v*h*s,y=Math.sin(w),E=Math.cos(w);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*y,d.y=t[M].y,d.z=t[M].x*E,o.push(d.x,d.y,d.z),f.x=v/e,f.y=M/(t.length-1),a.push(f.x,f.y);let p=l[3*M+0]*y,b=l[3*M+1],D=l[3*M+0]*E;c.push(p,b,D)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let y=w+v*t.length,E=y,M=y+t.length,p=y+t.length+1,b=y+1;r.push(E,M,b),r.push(p,b,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Ei=class n extends be{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,f=e/l,u=[],m=[],_=[],g=[];for(let x=0;x<h;x++){let v=x*f-o;for(let w=0;w<c;w++){let y=w*d-r;m.push(y,-v,0),_.push(0,0,1),g.push(w/a),g.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let w=v+c*x,y=v+c*(x+1),E=v+1+c*(x+1),M=v+1+c*x;u.push(w,y,M),u.push(y,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Fl=class n extends be{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,f=(e-t)/s,u=new $,m=new _t;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let x=r+g/i*o;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,h.push(m.x,m.y)}d+=f}for(let _=0;_<s;_++){let g=_*(i+1);for(let x=0;x<i;x++){let v=x+g,w=v,y=v+i+1,E=v+i+2,M=v+1;a.push(w,y,M),a.push(y,E,M)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Qr=class n extends be{constructor(t=new Si([new _t(0,.5),new _t(-.5,-.5),new _t(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let d=s.length/3,f=h.extractPoints(e),u=f.shape,m=f.holes;vs.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,x=m.length;g<x;g++){let v=m[g];vs.isClockWise(v)===!0&&(m[g]=v.reverse())}let _=vs.triangulateShape(u,m);for(let g=0,x=m.length;g<x;g++){let v=m[g];u=u.concat(v)}for(let g=0,x=u.length;g<x;g++){let v=u[g];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,x=_.length;g<x;g++){let v=_[g],w=v[0]+d,y=v[1]+d,E=v[2]+d;i.push(w,y,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return aM(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function aM(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Dn=class n extends be{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new $,f=new $,u=[],m=[],_=[],g=[];for(let x=0;x<=i;x++){let v=[],w=x/i,y=o+w*a,E=t*Math.cos(y),M=Math.sqrt(t*t-E*E),p=0;x===0&&o===0?p=.5/e:x===i&&l===Math.PI&&(p=-.5/e);for(let b=0;b<=e;b++){let D=b/e,R=s+D*r;d.x=-M*Math.cos(R),d.y=E,d.z=M*Math.sin(R),m.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),g.push(D+p,1-w),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let w=h[x][v+1],y=h[x][v],E=h[x+1][v],M=h[x+1][v+1];(x!==0||o>0)&&u.push(w,y,M),(x!==i-1||l<Math.PI)&&u.push(y,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(m,3)),this.setAttribute("normal",new Zt(_,3)),this.setAttribute("uv",new Zt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class n extends be{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],f=new $,u=new $,m=new $;for(let _=0;_<=i;_++){let g=o+_/i*a;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(t+e*Math.cos(g))*Math.cos(v),u.y=(t+e*Math.cos(g))*Math.sin(v),u.z=e*Math.sin(g),c.push(u.x,u.y,u.z),f.x=t*Math.cos(v),f.y=t*Math.sin(v),m.subVectors(u,f).normalize(),h.push(m.x,m.y,m.z),d.push(x/s),d.push(_/i)}}for(let _=1;_<=i;_++)for(let g=1;g<=s;g++){let x=(s+1)*_+g-1,v=(s+1)*(_-1)+g-1,w=(s+1)*(_-1)+g,y=(s+1)*_+g;l.push(x,v,y),l.push(v,w,y)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ao(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Mg(s))s.isRenderTargetTexture?(he("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Mg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ai(n){let t={};for(let e=0;e<n.length;e++){let i=ao(n[e]);for(let s in i)t[s]=i[s]}return t}function Mg(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lM(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Up(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ce.workingColorSpace}var Zs={clone:ao,merge:ai},cM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cM,this.fragmentShader=hM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ao(t.uniforms),this.uniformsGroups=lM(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new _t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new en().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},ua=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},wi=class extends Ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends wi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new _t(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Se(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Yi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},to=class extends Ni{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ri=class extends Ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ga,this.normalScale=new _t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Di,this.combine=Wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},au=class extends Ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lu=class extends Ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function $o(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Nh(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var wr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},cu=class extends wr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:np,endingEnd:np}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case ip:r=t,a=2*e-i;break;case sp:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ip:o=t,l=2*i-e;break;case sp:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,m=(i-e)/(s-e),_=m*m,g=_*m,x=-f*g+2*f*_-f*m,v=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,w=(-1-u)*g+(1.5+u)*_+.5*m,y=u*g-u*_;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+v*o[c+E]+w*o[l+E]+y*o[d+E];return r}},hu=class extends wr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},uu=class extends wr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fu=class extends wr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let m=(i-e)/(s-e),_=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*_+o[l+g]*m;return r}let f=a*2,u=t-1;for(let m=0;m!==a;++m){let _=o[c+m],g=o[l+m],x=u*f+m*2,v=d[x],w=d[x+1],y=t*f+m*2,E=h[y],M=h[y+1],p=fM(i,e,v,E,s);r[m]=gx(p,_,w,M,g)}return r}};function gx(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function uM(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function fM(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=gx(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=uM(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Bi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=$o(e,this.TimeBufferType),this.values=$o(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:$o(t.times,Array),values:$o(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Nh(t.settings)&&(i.settings={inTangents:$o(t.settings.inTangents,Array),outTangents:$o(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new uu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new hu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fu(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pl:e=this.InterpolantFactoryMethodDiscrete;break;case Yh:e=this.InterpolantFactoryMethodLinear;break;case Bh:e=this.InterpolantFactoryMethodSmooth;break;case ep:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return he("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pl;case this.InterpolantFactoryMethodLinear:return Yh;case this.InterpolantFactoryMethodSmooth:return Bh;case this.InterpolantFactoryMethodBezier:return ep}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Nh(this.settings)&&(bg(this.settings.inTangents,t),bg(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Nh(this.settings)&&(Sg(this.settings.inTangents,t),Sg(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(fe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(fe("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){fe("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){fe("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Qv(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){fe("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Bh,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let m=0;m!==i;++m){let _=e[d+m];if(_!==e[f+m]||_!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)e[f+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Nh(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Sg(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Bi.prototype.ValueTypeName="";Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=Yh;var Tr=class extends Bi{constructor(t,e,i){super(t,e,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=pl;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var du=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}};du.prototype.ValueTypeName="color";var pu=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}};pu.prototype.ValueTypeName="number";var mu=class extends wr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Zi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Bl=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new mu(this.times,this.values,this.getValueSize(),t)}};Bl.prototype.ValueTypeName="quaternion";Bl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends Bi{constructor(t,e,i){super(t,e,i)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=pl;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var gu=class extends Bi{constructor(t,e,i,s){super(t,e,i,s)}};gu.prototype.ValueTypeName="vector";var xu=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],m=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xx=new xu,_u=class{constructor(t){this.manager=t!==void 0?t:xx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},kl=class extends fa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},tp=new ze,Eg=new $,wg=new $,yu=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _t(512,512),this.mapType=Ti,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new vr,this._frameExtents=new _t(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eg.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eg),wg.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(wg),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){tp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(tp,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ko||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(tp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uh=new $,Fh=new Zi,_s=new $,zl=class extends nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=qi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uh,Fh,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uh,Fh,_s.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Uh,Fh,_s),_s.x===1&&_s.y===1&&_s.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uh,Fh,_s.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_r=new $,Tg=new _t,Ag=new _t,fi=class extends zl{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_r.x,_r.y).multiplyScalar(-t/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-t/_r.z)}getViewSize(t,e){return this.getViewBounds(t,Tg,Ag),e.subVectors(Ag,Tg)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var eo=class extends zl{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},hp=class extends yu{constructor(){super(new eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Hl=class extends fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(nn.DEFAULT_UP),this.updateMatrix(),this.target=new nn,this.shadow=new hp}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Gl=class extends fa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var qo=-90,Yo=1,da=class extends nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fi(qo,Yo,t,e);s.layers=this.layers,this.add(s);let r=new fi(qo,Yo,t,e);r.layers=this.layers,this.add(r);let o=new fi(qo,Yo,t,e);o.layers=this.layers,this.add(o);let a=new fi(qo,Yo,t,e);a.layers=this.layers,this.add(a);let l=new fi(qo,Yo,t,e);l.layers=this.layers,this.add(l);let c=new fi(qo,Yo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===qi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},vu=class extends fi{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Vl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=dM.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function dM(){this._document.hidden===!1&&this.reset()}var Fp="\\[\\]\\.:\\/",pM=new RegExp("["+Fp+"]","g"),Op="[^"+Fp+"]",mM="[^"+Fp.replace("\\.","")+"]",gM=/((?:WC+[\/:])*)/.source.replace("WC",Op),xM=/(WCOD+)?/.source.replace("WCOD",mM),_M=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Op),yM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Op),vM=new RegExp("^"+gM+xM+_M+yM+"$"),MM=["material","materials","bones","map"],Oh=["__proto__","constructor","prototype"],up=class{constructor(t,e,i){let s=i||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},cn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pM,"")}static parseTrackName(t){let e=vM.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);MM.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){he("PropertyBinding: No target node found for track: "+this.path+".");return}if(Oh.includes(i)||Oh.includes(e.objectIndex)||Oh.includes(s)||Oh.includes(r)){fe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){fe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){fe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;fe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){fe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=up;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xA=new Float32Array(1);var fp=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Bp(n,t,e,i){let s=bM(i);switch(e){case Ep:return n*t;case wu:return n*t/s.components*s.byteLength;case Tu:return n*t/s.components*s.byteLength;case Pr:return n*t*2/s.components*s.byteLength;case Au:return n*t*2/s.components*s.byteLength;case wp:return n*t*3/s.components*s.byteLength;case as:return n*t*4/s.components*s.byteLength;case Ru:return n*t*4/s.components*s.byteLength;case Ql:case tc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Iu:case Lu:return Math.max(n,16)*Math.max(t,8)/4;case Cu:case Pu:return Math.max(n,8)*Math.max(t,8)/2;case Du:case Nu:case Fu:case Ou:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Uu:case ic:case Bu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ku:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case zu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Hu:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Gu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Vu:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Wu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Xu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case $u:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case qu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Yu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Zu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ju:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ku:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ju:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Qu:case tf:case ef:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nf:case sf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case sc:case rf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function bM(n){switch(n){case Ti:case vp:return{byteLength:1,components:1};case ma:case Mp:case Fn:return{byteLength:2,components:1};case Su:case Eu:return{byteLength:2,components:4};case os:case bu:case mi:return{byteLength:4,components:1};case bp:case Sp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?he("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kx(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function AM(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let m;if(h instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=n.HALF_FLOAT;else if(h instanceof Uint16Array)m=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=n.SHORT;else if(h instanceof Uint32Array)m=n.UNSIGNED_INT;else if(h instanceof Int32Array)m=n.INT;else if(h instanceof Int8Array)m=n.BYTE;else if(h instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,d);else{f.sort(s);let u=0;for(let m=1;m<f.length;m++){let _=f[u],g=f[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++u,f[u]=g)}f.length=u+1;for(let m=0,_=f.length;m<_;m++){let g=f[m];n.bufferSubData(h,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var RM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CM=`#ifdef USE_ALPHAHASH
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
#endif`,IM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,NM=`#ifdef USE_AOMAP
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
#endif`,UM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FM=`#ifdef USE_BATCHING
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
#endif`,OM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,BM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zM=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,HM=`#ifdef USE_IRIDESCENCE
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
#endif`,GM=`#ifdef USE_BUMPMAP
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
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$M=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,YM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ZM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,JM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,KM=`#define PI 3.141592653589793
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
} // validated`,jM=`vec3 transformedNormal = objectNormal;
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
#endif`,QM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ib="gl_FragColor = linearToOutputTexel( gl_FragColor );",sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rb=`#ifdef USE_ENVMAP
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
#endif`,ob=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ab=`#ifdef USE_ENVMAP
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
#endif`,lb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cb=`#ifdef USE_ENVMAP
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
#endif`,hb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ub=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,db=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pb=`#ifdef USE_GRADIENTMAP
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
}`,mb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,xb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_b=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yb=`#ifdef USE_ANISOTROPY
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
#endif`,vb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Eb=`PhysicalMaterial material;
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
#endif`,wb=`uniform sampler2D dfgLUT;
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
}`,Tb=`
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
#endif`,Ab=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ib=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Db=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ub=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ob=`#if defined( USE_POINTS_UV )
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
#endif`,Bb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hb=`#if defined( USE_MORPHCOLORS )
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
#endif`,Gb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vb=`#ifdef USE_MORPHTARGETS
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
#endif`,Wb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$b=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Jb=`#ifdef USE_NORMALMAP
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
#endif`,Kb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,oS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fS=`float getShadowMask() {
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
}`,dS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pS=`#ifdef USE_SKINNING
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
#endif`,mS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gS=`#ifdef USE_SKINNING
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
#endif`,xS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_S=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,MS=`#ifdef USE_TRANSMISSION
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
#endif`,bS=`#ifdef USE_TRANSMISSION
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
#endif`,SS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ES=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,AS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RS=`uniform sampler2D t2D;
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
}`,CS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,IS=`uniform float backgroundBlurriness;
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
}`,PS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DS=`#include <common>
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
}`,NS=`#if DEPTH_PACKING == 3200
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
}`,US=`#define DISTANCE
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
}`,FS=`#define DISTANCE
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
}`,OS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,BS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kS=`uniform float scale;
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
}`,zS=`uniform vec3 diffuse;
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
}`,HS=`#include <common>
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
}`,GS=`uniform vec3 diffuse;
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
}`,VS=`#define LAMBERT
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
}`,WS=`#define LAMBERT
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
}`,XS=`#define MATCAP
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
}`,$S=`#define MATCAP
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
}`,qS=`#define NORMAL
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
}`,YS=`#define NORMAL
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
}`,ZS=`#define PHONG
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
}`,JS=`#define PHONG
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
}`,KS=`#define STANDARD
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
}`,jS=`#define STANDARD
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
}`,QS=`#define TOON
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
}`,tE=`#define TOON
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
}`,eE=`uniform float size;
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
}`,nE=`uniform vec3 diffuse;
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
}`,iE=`#include <common>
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
}`,sE=`uniform vec3 color;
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
}`,rE=`uniform float rotation;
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
}`,oE=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:RM,alphahash_pars_fragment:CM,alphamap_fragment:IM,alphamap_pars_fragment:PM,alphatest_fragment:LM,alphatest_pars_fragment:DM,aomap_fragment:NM,aomap_pars_fragment:UM,batching_pars_vertex:FM,batching_vertex:OM,begin_vertex:BM,beginnormal_vertex:kM,bsdfs:zM,iridescence_fragment:HM,bumpmap_pars_fragment:GM,clipping_planes_fragment:VM,clipping_planes_pars_fragment:WM,clipping_planes_pars_vertex:XM,clipping_planes_vertex:$M,color_fragment:qM,color_pars_fragment:YM,color_pars_vertex:ZM,color_vertex:JM,common:KM,defaultnormal_vertex:jM,displacementmap_pars_vertex:QM,displacementmap_vertex:tb,emissivemap_fragment:eb,emissivemap_pars_fragment:nb,colorspace_fragment:ib,colorspace_pars_fragment:sb,envmap_fragment:rb,envmap_common_pars_fragment:ob,envmap_pars_fragment:ab,envmap_pars_vertex:lb,envmap_physical_pars_fragment:yb,envmap_vertex:cb,fog_vertex:hb,fog_pars_vertex:ub,fog_fragment:fb,fog_pars_fragment:db,gradientmap_pars_fragment:pb,lightmap_pars_fragment:mb,lights_lambert_fragment:gb,lights_lambert_pars_fragment:xb,lights_pars_begin:_b,lights_toon_fragment:vb,lights_toon_pars_fragment:Mb,lights_phong_fragment:bb,lights_phong_pars_fragment:Sb,lights_physical_fragment:Eb,lights_physical_pars_fragment:wb,lights_fragment_begin:Tb,lights_fragment_maps:Ab,lights_fragment_end:Rb,lightprobes_pars_fragment:Cb,logdepthbuf_fragment:Ib,logdepthbuf_pars_fragment:Pb,logdepthbuf_pars_vertex:Lb,logdepthbuf_vertex:Db,map_fragment:Nb,map_pars_fragment:Ub,map_particle_fragment:Fb,map_particle_pars_fragment:Ob,metalnessmap_fragment:Bb,metalnessmap_pars_fragment:kb,morphinstance_vertex:zb,morphcolor_vertex:Hb,morphnormal_vertex:Gb,morphtarget_pars_vertex:Vb,morphtarget_vertex:Wb,normal_fragment_begin:Xb,normal_fragment_maps:$b,normal_pars_fragment:qb,normal_pars_vertex:Yb,normal_vertex:Zb,normalmap_pars_fragment:Jb,clearcoat_normal_fragment_begin:Kb,clearcoat_normal_fragment_maps:jb,clearcoat_pars_fragment:Qb,iridescence_pars_fragment:tS,opaque_fragment:eS,packing:nS,premultiplied_alpha_fragment:iS,project_vertex:sS,dithering_fragment:rS,dithering_pars_fragment:oS,roughnessmap_fragment:aS,roughnessmap_pars_fragment:lS,shadowmap_pars_fragment:cS,shadowmap_pars_vertex:hS,shadowmap_vertex:uS,shadowmask_pars_fragment:fS,skinbase_vertex:dS,skinning_pars_vertex:pS,skinning_vertex:mS,skinnormal_vertex:gS,specularmap_fragment:xS,specularmap_pars_fragment:_S,tonemapping_fragment:yS,tonemapping_pars_fragment:vS,transmission_fragment:MS,transmission_pars_fragment:bS,uv_pars_fragment:SS,uv_pars_vertex:ES,uv_vertex:wS,worldpos_vertex:TS,background_vert:AS,background_frag:RS,backgroundCube_vert:CS,backgroundCube_frag:IS,cube_vert:PS,cube_frag:LS,depth_vert:DS,depth_frag:NS,distance_vert:US,distance_frag:FS,equirect_vert:OS,equirect_frag:BS,linedashed_vert:kS,linedashed_frag:zS,meshbasic_vert:HS,meshbasic_frag:GS,meshlambert_vert:VS,meshlambert_frag:WS,meshmatcap_vert:XS,meshmatcap_frag:$S,meshnormal_vert:qS,meshnormal_frag:YS,meshphong_vert:ZS,meshphong_frag:JS,meshphysical_vert:KS,meshphysical_frag:jS,meshtoon_vert:QS,meshtoon_frag:tE,points_vert:eE,points_frag:nE,shadow_vert:iE,shadow_frag:sE,sprite_vert:rE,sprite_frag:oE},lc=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Sl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Sn(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Un,blending:Xs});r.uniforms.tEquirect.value=e;let o=new se(s,r),a=e.minFilter;return e.minFilter===ro&&(e.minFilter=di),new da(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},cf=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new da(1,10,null),this._boxMesh=new se(new Sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===$s||t.mapping===Ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=yx(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_x(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yx(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_x(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function hf(n,t,e){return new lc(n,{minFilter:ro,generateMipmaps:t,type:Fn,colorSpace:ml,depthBuffer:e})}function va(n,t,e){return new $n({name:n,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:Un,blending:Xs,depthTest:!1,depthWrite:!1})}function _x(n){return va(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yx(n){return va(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var aE=256,vx=256,lE=512,Hp=class{constructor(t){this._cubeMapGenerator=new cf(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(rc(6/r),16),aE),a=Math.min(2*o,vx),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=hf(o,!1,!1),i.texture.minFilter=di);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=cE());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===$s||t.mapping===Ir?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(rc(s),vx),lE);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=hf(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function cE(){return va("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new _t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new _t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Rs={basic:{uniforms:ai([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:ai([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:ai([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:ai([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:ai([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Et(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:ai([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:ai([Xt.points,Xt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:ai([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:ai([Xt.common,Xt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:ai([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:ai([Xt.sprite,Xt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:ai([Xt.common,Xt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:ai([Xt.lights,Xt.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Rs.physical={uniforms:ai([Rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new _t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new _t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new _t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var af={r:0,b:0,g:0},hE=new ze,zx=new _e;zx.set(-1,0,0,0,1,0,0,0,1);function uE(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,d=0,f=null,u=new WeakMap,m=null;function _(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let p=M.mapping;(p===$s||p===Ir||p===Kl||p===jl)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(E):M=t.get(M)}return M}function g(E){let M=E.background,p=u.get(E);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},u.set(E,p));let b=E.backgroundBlurriness;if(p.texture!==M||p.version!==M.pmremVersion||p.blurriness!==b){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;m===null&&(m=new Hp(n)),p.renderTarget=m.fromTexture(M,b,p.renderTarget),p.texture!==M&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),M.addEventListener("dispose",p.onTextureDispose),p.texture=M),p.version=M.pmremVersion,p.blurriness=b}return p.renderTarget.texture}function x(E){let M=!1,p=_(E);p===null?w(o,a):p&&p.isColor&&(w(p,1),M=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,M){let p=_(M);p&&p.isCubeTexture?(c===void 0&&(c=new se(new Sn(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:ao(Rs.backgroundCube.uniforms),vertexShader:Rs.backgroundCube.vertexShader,fragmentShader:Rs.backgroundCube.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hE.makeRotationFromEuler(M.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(zx),c.material.toneMapped=Ce.getTransfer(p.colorSpace)!==Ve,(h!==p||d!==p.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,d=p.version,f=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new se(new Ei(2,2),new $n({name:"BackgroundMaterial",uniforms:ao(Rs.background.uniforms),vertexShader:Rs.background.vertexShader,fragmentShader:Rs.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ce.getTransfer(p.colorSpace)!==Ve,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||d!==p.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=p,d=p.version,f=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,M){E.getRGB(af,Up(n)),e.buffers.color.setClear(af.r,af.g,af.b,M,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:x,addToRenderList:v,dispose:y}}function fE(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(N,G,A,I,z){let q=!1,F=d(N,I,A,G);r!==F&&(r=F,c(r.object)),q=u(N,I,A,z),q&&m(N,I,A,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,y(N,G,A,I),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,G,A,I){let z=I.wireframe===!0,q=i[G.id];q===void 0&&(q={},i[G.id]=q);let F=N.isInstancedMesh===!0?N.id:0,H=q[F];H===void 0&&(H={},q[F]=H);let U=H[A.id];U===void 0&&(U={},H[A.id]=U);let X=U[z];return X===void 0&&(X=f(l()),U[z]=X),X}function f(N){let G=[],A=[],I=[];for(let z=0;z<e;z++)G[z]=0,A[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:A,attributeDivisors:I,object:N,attributes:{},index:null}}function u(N,G,A,I){let z=r.attributes,q=G.attributes,F=0,H=A.getAttributes();for(let U in H)if(H[U].location>=0){let L=z[U],J=q[U];if(J===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(J=N.instanceColor)),L===void 0||L.attribute!==J||J&&L.data!==J.data)return!0;F++}return r.attributesNum!==F||r.index!==I}function m(N,G,A,I){let z={},q=G.attributes,F=0,H=A.getAttributes();for(let U in H)if(H[U].location>=0){let L=q[U];L===void 0&&(U==="instanceMatrix"&&N.instanceMatrix&&(L=N.instanceMatrix),U==="instanceColor"&&N.instanceColor&&(L=N.instanceColor));let J={};J.attribute=L,L&&L.data&&(J.data=L.data),z[U]=J,F++}r.attributes=z,r.attributesNum=F,r.index=I}function _(){let N=r.newAttributes;for(let G=0,A=N.length;G<A;G++)N[G]=0}function g(N){x(N,0)}function x(N,G){let A=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;A[N]=1,I[N]===0&&(n.enableVertexAttribArray(N),I[N]=1),z[N]!==G&&(n.vertexAttribDivisor(N,G),z[N]=G)}function v(){let N=r.newAttributes,G=r.enabledAttributes;for(let A=0,I=G.length;A<I;A++)G[A]!==N[A]&&(n.disableVertexAttribArray(A),G[A]=0)}function w(N,G,A,I,z,q,F){F===!0?n.vertexAttribIPointer(N,G,A,z,q):n.vertexAttribPointer(N,G,A,I,z,q)}function y(N,G,A,I){_();let z=I.attributes,q=A.getAttributes(),F=G.defaultAttributeValues;for(let H in q){let U=q[H];if(U.location>=0){let X=z[H];if(X===void 0&&(H==="instanceMatrix"&&N.instanceMatrix&&(X=N.instanceMatrix),H==="instanceColor"&&N.instanceColor&&(X=N.instanceColor)),X!==void 0){let L=X.normalized,J=X.itemSize,nt=t.get(X);if(nt===void 0)continue;let Z=nt.buffer,pt=nt.type,lt=nt.bytesPerElement,At=pt===n.INT||pt===n.UNSIGNED_INT||X.gpuType===bu;if(X.isInterleavedBufferAttribute){let mt=X.data,bt=mt.isInterleavedBuffer===!0?mt.stride:mt.itemSize,Qt=X.offset;if(mt.isInstancedInterleavedBuffer||mt.isInstancedBufferAttribute){for(let qt=0;qt<U.locationSize;qt++)x(U.location+qt,mt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let qt=0;qt<U.locationSize;qt++)g(U.location+qt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let qt=0;qt<U.locationSize;qt++)w(U.location+qt,J/U.locationSize,pt,L,bt*lt,(Qt+J/U.locationSize*qt)*lt,At)}else{if(X.isInstancedBufferAttribute){for(let mt=0;mt<U.locationSize;mt++)x(U.location+mt,X.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let mt=0;mt<U.locationSize;mt++)g(U.location+mt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let mt=0;mt<U.locationSize;mt++)w(U.location+mt,J/U.locationSize,pt,L,J*lt,J/U.locationSize*mt*lt,At)}}else if(F!==void 0){let L=F[H];if(L!==void 0)switch(L.length){case 2:n.vertexAttrib2fv(U.location,L);break;case 3:n.vertexAttrib3fv(U.location,L);break;case 4:n.vertexAttrib4fv(U.location,L);break;default:n.vertexAttrib1fv(U.location,L)}}}}v()}function E(){D();for(let N in i){let G=i[N];for(let A in G){let I=G[A];for(let z in I){let q=I[z];for(let F in q)h(q[F].object),delete q[F];delete I[z]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let G=i[N.id];for(let A in G){let I=G[A];for(let z in I){let q=I[z];for(let F in q)h(q[F].object),delete q[F];delete I[z]}}delete i[N.id]}function p(N){for(let G in i){let A=i[G];for(let I in A){let z=A[I];if(z[N.id]===void 0)continue;let q=z[N.id];for(let F in q)h(q[F].object),delete q[F];delete z[N.id]}}}function b(N){for(let G in i){let A=i[G],I=N.isInstancedMesh===!0?N.id:0,z=A[I];if(z!==void 0){for(let q in z){let F=z[q];for(let H in F)h(F[H].object),delete F[H];delete z[q]}delete A[I],Object.keys(A).length===0&&delete i[G]}}}function D(){R(),o=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:b,releaseStatesOfProgram:p,initAttributes:_,enableAttribute:g,disableUnusedAttributes:v}}function dE(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function pE(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(p){return!(p!==as&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(p){let b=p===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==Ti&&p!==mi&&!b&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(he("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&he("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&he("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:y,maxSamples:E,samples:M}}function mE(n){let t=this,e=null,i=0,s=!1,r=!1,o=new ss,a=new _e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||s;return s=f,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){let m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,x=n.get(d);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let v=r?0:i,w=v*4,y=x.clippingState||null;l.value=y,y=h(m,f,w,u);for(let E=0;E!==w;++E)y[E]=e[E];x.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,u,m){let _=d!==null?d.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let x=u+_*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<x)&&(g=new Float32Array(x));for(let w=0,y=u;w!==_;++w,y+=4)o.copy(d[w]).applyMatrix4(v,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}var Mx=256,gE=3,xE=20,Hx=256,Gx=16,_E=3,yE=new $,vE=new Et,ya=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cf(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=yE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(vE));let g=new da(i,s,h);return g.position.copy(a),g.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=m,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Mx,rc(t))}_fromTexture(t,e){t.mapping===$s||t.mapping===Ir?this._setSize(t.image.length===0?Mx:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=hf(t,!1,!1),i=Math.log2(t)-gE;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=hf(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ME(),this._integrationMaterial=bE());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gx);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-_E)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Hx*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=SE());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function ME(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hx}u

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
	`)}function bE(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gx}},`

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
	`)}function SE(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xE}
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
	`)}function EE(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===Kl||u===jl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let _=new lc(m.height);return _.fromEquirectangularTexture(n,f),t.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,m=u===Kl||u===jl,_=u===$s||u===Ir;if(m||_){let g=e.get(f),x=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new ya(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),g.texture;if(g!==void 0)return g.texture;{let v=f.image;return m&&v&&v.height>0||_&&v&&l(v)?(i===null&&(i=new ya(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,e.set(f,g),f.addEventListener("dispose",h),g.texture):null}}}return f}function a(f,u){return u===Kl?f.mapping=$s:u===jl&&(f.mapping=Ir),f}function l(f){let u=0,m=6;for(let _=0;_<m;_++)f[_]!==void 0&&u++;return u===m}function c(f){let u=f.target;u.removeEventListener("dispose",c);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function wE(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Yi("WebGLRenderer: "+i+" extension not supported."),s}}}function TE(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let _=r.get(m);_&&(t.remove(_),r.delete(m)),i.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,_){return s[_.id]!==void 0||(_.addEventListener("dispose",a),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(m){let _=m.attributes;for(let g in _)t.update(_[g],n.ARRAY_BUFFER)}function d(m){let _=m.index,g=m.attributes.position,x=0;if(g===void 0)return;let v=_!==null?_.count:g.count-1,w=g.count>=65535?sa:ia,y=new w(Math.ceil(v/3)*6,1),E=y.array;if(_!==null){let p=_.array;x=_.version;for(let b=0,D=0;b<v;b+=3){let R=p[b+0],N=p[b+1],G=p[b+2];E[D++]=R,E[D++]=N,E[D++]=N,E[D++]=G,E[D++]=G,E[D++]=R}}else{x=g.version;for(let p=0,b=0;p<v;p+=3){let D=p+0,R=p+1,N=p+2;E[b++]=D,E[b++]=R,E[b++]=R,E[b++]=N,E[b++]=N,E[b++]=D}}y.version=x;let M=r.get(m);M&&t.remove(M),r.set(m,y)}function f(m){let _=r.get(m);if(_){let g=m.index;g!==null&&_.version<g.version&&d(m)}else d(m);return r.get(m)}function u(){for(let m in s){let _=s[m].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function AE(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*o),e.update(f,i,1)}function c(d,f,u){u!==0&&(n.drawElementsInstanced(i,f,r,d*o,u),e.update(f,i,u))}function h(d,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,u);let _=0;for(let g=0;g<u;g++)_+=f[g];e.update(_,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function RE(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:fe("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function CE(n,t,e){let i=new WeakMap,s=new en;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let D=function(){p.dispose(),i.delete(a),a.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;u===!0&&(w=1),m===!0&&(w=2),_===!0&&(w=3);let y=a.attributes.position.count*w,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*E*4*d),p=new yl(M,y,E,d);p.type=mi,p.needsUpdate=!0;let b=w*4;for(let R=0;R<d;R++){let N=g[R],G=x[R],A=v[R],I=y*E*4*R;for(let z=0;z<N.count;z++){let q=z*b;u===!0&&(s.fromBufferAttribute(N,z),M[I+q+0]=s.x,M[I+q+1]=s.y,M[I+q+2]=s.z,M[I+q+3]=0),m===!0&&(s.fromBufferAttribute(G,z),M[I+q+4]=s.x,M[I+q+5]=s.y,M[I+q+6]=s.z,M[I+q+7]=0),_===!0&&(s.fromBufferAttribute(A,z),M[I+q+8]=s.x,M[I+q+9]=s.y,M[I+q+10]=s.z,M[I+q+11]=A.itemSize===4?s.w:1)}}f={count:d,texture:p,size:new _t(y,E)},i.set(a,f),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function IE(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var PE={[Xl]:"LINEAR_TONE_MAPPING",[$l]:"REINHARD_TONE_MAPPING",[ql]:"CINEON_TONE_MAPPING",[so]:"ACES_FILMIC_TONE_MAPPING",[Zl]:"AGX_TONE_MAPPING",[Jl]:"NEUTRAL_TONE_MAPPING",[Yl]:"CUSTOM_TONE_MAPPING"};function LE(n,t,e,i,s,r){let o=new bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new be;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let d=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new se(h,d),u=new eo(-1,1,1,-1,0,1),m=null,_=null,g=!1,x,v=null,w=[],y=!1,E=performance.now();this.setSize=function(M,p){o.setSize(M,p),a!==null&&a.setSize(M,p),l!==null&&l.setSize(M,p);for(let b=0;b<w.length;b++){let D=w[b];D.setSize&&D.setSize(M,p)}},this.setEffects=function(M){w=M,y=w.length>0&&w[0].isRenderPass===!0;let p=o.width,b=o.height;w.length>0&&a===null&&(a=new bn(p,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(p,b,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&w.some(R=>R.needsDepthTexture===!0);D!==(o.depthTexture!==null)&&(D===!0&&c===null&&(c=new Vs(p,b),r===!0&&(c.format=Ts,c.type=oo)),o.dispose(),o.depthTexture=D?c:null,o.resolveDepthBuffer=D,o.storeMultisampledDepthBuffer=D);for(let R=0;R<w.length;R++){let N=w[R];N.setSize&&N.setSize(p,b),D&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,p){if(g||M.toneMapping===ws&&w.length===0)return!1;if(v=p,p!==null){let b=p.width,D=p.height;(o.width!==b||o.height!==D)&&this.setSize(b,D)}return y===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=ws,!0},this.hasRenderPass=function(){return y},this.end=function(M){M.toneMapping=x,g=!0;let p=performance.now(),b=(p-E)/1e3;E=p;let D=o,R=a;for(let N=0;N<w.length;N++){let G=w[N];G.enabled!==!1&&(G.render(M,R,D,b),G.needsSwap!==!1&&(D=R,R=R===a?l:a))}if(m!==M.outputColorSpace||_!==M.toneMapping){m=M.outputColorSpace,_=M.toneMapping,d.defines={},Ce.getTransfer(m)===Ve&&(d.defines.SRGB_TRANSFER="");let N=PE[_];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(v),M.render(f,u),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var Vx=new pi,Wx=new Vs(1,1),Xx=new El(1),$x=new yl,qx=new Kh,Yx=new Sl,bx=[],Sx=[],Ex=new Float32Array(16),wx=new Float32Array(9),Tx=new Float32Array(4);function Ma(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=bx[s];if(r===void 0&&(r=new Float32Array(s),bx[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function On(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Bn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ff(n,t){let e=Sx[t];e===void 0&&(e=new Int32Array(t),Sx[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function DE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function NE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2fv(this.addr,t),Bn(e,t)}}function UE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;n.uniform3fv(this.addr,t),Bn(e,t)}}function FE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4fv(this.addr,t),Bn(e,t)}}function OE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,i))return;Tx.set(i),n.uniformMatrix2fv(this.addr,!1,Tx),Bn(e,i)}}function BE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,i))return;wx.set(i),n.uniformMatrix3fv(this.addr,!1,wx),Bn(e,i)}}function kE(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(On(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(On(e,i))return;Ex.set(i),n.uniformMatrix4fv(this.addr,!1,Ex),Bn(e,i)}}function zE(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function HE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2iv(this.addr,t),Bn(e,t)}}function GE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3iv(this.addr,t),Bn(e,t)}}function VE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4iv(this.addr,t),Bn(e,t)}}function WE(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function XE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;n.uniform2uiv(this.addr,t),Bn(e,t)}}function $E(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;n.uniform3uiv(this.addr,t),Bn(e,t)}}function qE(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;n.uniform4uiv(this.addr,t),Bn(e,t)}}function df(n){return n.version===0&&(n.compareFunction=Rp,n.needsUpdate=!0),n}function YE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=df(Wx):r=Vx,e.setTexture2D(t||r,s)}function ZE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||qx,s)}function JE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=df(Xx):r=Yx,e.setTextureCube(t||r,s)}function KE(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||$x,s)}function jE(n){switch(n){case 5126:return DE;case 35664:return NE;case 35665:return UE;case 35666:return FE;case 35674:return OE;case 35675:return BE;case 35676:return kE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return GE;case 35669:case 35673:return VE;case 5125:return WE;case 36294:return XE;case 36295:return $E;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return YE;case 35679:case 36299:case 36307:return ZE;case 35680:case 36300:case 36308:case 36293:return JE;case 36289:case 36303:case 36311:case 36292:return KE}}function QE(n,t){n.uniform1fv(this.addr,t)}function tw(n,t){let e=Ma(t,this.size,2);n.uniform2fv(this.addr,e)}function ew(n,t){let e=Ma(t,this.size,3);n.uniform3fv(this.addr,e)}function nw(n,t){let e=Ma(t,this.size,4);n.uniform4fv(this.addr,e)}function iw(n,t){let e=Ma(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function sw(n,t){let e=Ma(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function rw(n,t){let e=Ma(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ow(n,t){n.uniform1iv(this.addr,t)}function aw(n,t){n.uniform2iv(this.addr,t)}function lw(n,t){n.uniform3iv(this.addr,t)}function cw(n,t){n.uniform4iv(this.addr,t)}function hw(n,t){n.uniform1uiv(this.addr,t)}function uw(n,t){n.uniform2uiv(this.addr,t)}function fw(n,t){n.uniform3uiv(this.addr,t)}function dw(n,t){n.uniform4uiv(this.addr,t)}function pw(n,t,e){let i=this.cache,s=t.length,r=ff(e,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=df(Wx):o=Vx;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function mw(n,t,e){let i=this.cache,s=t.length,r=ff(e,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||qx,r[o])}function gw(n,t,e){let i=this.cache,s=t.length,r=ff(e,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=df(Xx):o=Yx;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function xw(n,t,e){let i=this.cache,s=t.length,r=ff(e,s);On(i,r)||(n.uniform1iv(this.addr,r),Bn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$x,r[o])}function _w(n){switch(n){case 5126:return QE;case 35664:return tw;case 35665:return ew;case 35666:return nw;case 35674:return iw;case 35675:return sw;case 35676:return rw;case 5124:case 35670:return ow;case 35667:case 35671:return aw;case 35668:case 35672:return lw;case 35669:case 35673:return cw;case 5125:return hw;case 36294:return uw;case 36295:return fw;case 36296:return dw;case 35678:case 36198:case 36298:case 36306:case 35682:return pw;case 35679:case 36299:case 36307:return mw;case 35680:case 36300:case 36308:case 36293:return gw;case 36289:case 36303:case 36311:case 36292:return xw}}var Gp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=jE(e.type)}},Vp=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_w(e.type)}},Wp=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},kp=/(\w+)(\])?(\[|\.)?/g;function Ax(n,t){n.seq.push(t),n.map[t.id]=t}function yw(n,t,e){let i=n.name,s=i.length;for(kp.lastIndex=0;;){let r=kp.exec(i),o=kp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Ax(e,c===void 0?new Gp(a,n,t):new Vp(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Wp(a),Ax(e,d)),e=d}}}var _a=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);yw(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Rx(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var vw=37297,Mw=0;function bw(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Cx=new _e;function Sw(n){Ce._getMatrix(Cx,Ce.workingColorSpace,n);let t=`mat3( ${Cx.elements.map(e=>e.toFixed(4))} )`;switch(Ce.getTransfer(n)){case gl:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return he("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ix(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+bw(n.getShaderSource(t),a)}else return r}function Ew(n,t){let e=Sw(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ww={[Xl]:"Linear",[$l]:"Reinhard",[ql]:"Cineon",[so]:"ACESFilmic",[Zl]:"AgX",[Jl]:"Neutral",[Yl]:"Custom"};function Tw(n,t){let e=ww[t];return e===void 0?(he("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var lf=new $;function Aw(){Ce.getLuminanceCoefficients(lf);let n=lf.x.toFixed(4),t=lf.y.toFixed(4),e=lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Rw(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function Cw(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Iw(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function ac(n){return n!==""}function Px(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Lx(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Pw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xp(n){return n.replace(Pw,Lw)}function Lw(n,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xp(e)}var Dw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dx(n){return n.replace(Dw,Nw)}function Nw(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nx(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Uw={[no]:"SHADOWMAP_TYPE_PCF",[pa]:"SHADOWMAP_TYPE_VSM"};function Fw(n){return Uw[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ow={[Ir]:"ENVMAP_MODE_REFRACTION"};function Bw(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ow[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var kw={[Wl]:"ENVMAP_BLENDING_MULTIPLY",[Zg]:"ENVMAP_BLENDING_MIX",[Jg]:"ENVMAP_BLENDING_ADD"};function zw(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kw[n.combine]||"ENVMAP_BLENDING_NONE"}function Hw(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=Fw(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bw(e),d=zw(e),f=Rw(e),u=Cw(r),m=s.createProgram(),_,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ac).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(ac).join(`
`),g.length>0&&(g+=`
`)):(_=[Nx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),g=[Nx(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?we.tonemapping_pars_fragment:"",e.toneMapping!==ws?Tw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Ew("linearToOutputTexel",e.outputColorSpace),Aw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ac).join(`
`)),o=Xp(o),o=Px(o,e),o=Lx(o,e),a=Xp(a),a=Px(a,e),a=Lx(a,e),o=Dx(o),a=Dx(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",e.glslVersion===Ip?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ip?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let v=x+_+o,w=x+g+a,y=Rx(s,s.VERTEX_SHADER,v),E=Rx(s,s.FRAGMENT_SHADER,w);s.attachShader(m,y),s.attachShader(m,E),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function M(R){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(m)||"",G=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(E)||"",I=N.trim(),z=G.trim(),q=A.trim(),F=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,y,E);else{let U=Ix(s,y,"vertex"),X=Ix(s,E,"fragment");fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+U+`
`+X)}else I!==""?he("WebGLProgram: Program Info Log:",I):(z===""||q==="")&&(H=!1);H&&(R.diagnostics={runnable:F,programLog:I,vertexShader:{log:z,prefix:_},fragmentShader:{log:q,prefix:g}})}s.deleteShader(y),s.deleteShader(E),p=new _a(s,m),b=Iw(s,m)}let p;this.getUniforms=function(){return p===void 0&&M(this),p};let b;this.getAttributes=function(){return b===void 0&&M(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(m,vw)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Mw++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=E,this}var Gw=0,$p=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new qp(t),e.set(t,i)),i}},qp=class{constructor(t){this.id=Gw++,this.code=t,this.usedTimes=0}};function Vw(n){return n===Pr||n===ic||n===sc}function Ww(n,t,e,i,s,r){let o=new vl,a=new $p,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(p){return l.add(p),p===0?"uv":`uv${p}`}function m(p,b,D,R,N,G){let A=R.fog,I=N.geometry,z=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,q=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,F=t.get(p.envMap||z,q),H=f[p.type],U=i.precision;p.precision!==null&&(U=i.getMaxPrecision(p.precision),U!==p.precision&&he("WebGLProgram.getParameters:",p.precision,"not supported, using",U,"instead."));let X=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,L=X!==void 0?X.length:0,J=0;I.morphAttributes.position!==void 0&&(J=1),I.morphAttributes.normal!==void 0&&(J=2),I.morphAttributes.color!==void 0&&(J=3);let nt,Z,pt,lt;if(H){let Ft=Rs[H];nt=Ft.vertexShader,Z=Ft.fragmentShader}else{nt=p.vertexShader,Z=p.fragmentShader;let Ft=a.getVertexShaderStage(p),me=a.getFragmentShaderStage(p);a.update(p,Ft,me),pt=Ft.id,lt=me.id}let At=n.getRenderTarget(),mt=n.state.buffers.depth.getReversed(),bt=N.isInstancedMesh===!0,Qt=N.isBatchedMesh===!0,qt=!!p.map,ne=!!p.matcap,ye=!!F,ht=ye&&F.isPMREMTexture===!0,Ct=!!p.aoMap,Tt=!!p.lightMap,Wt=!!p.bumpMap&&p.wireframe===!1,Pt=!!p.normalMap,Q=!!p.displacementMap,it=!!p.emissiveMap,ot=!!p.metalnessMap,vt=!!p.roughnessMap,It=p.anisotropy>0,V=p.clearcoat>0,wt=p.diffuseRoughness>0,Ot=p.dispersion>0,Yt=p.retroreflectivity>0,ut=p.iridescence>0,le=p.sheen>0,Bt=p.transmission>0,jt=It&&!!p.anisotropyMap,O=V&&!!p.clearcoatMap,C=V&&!!p.clearcoatNormalMap,et=V&&!!p.clearcoatRoughnessMap,Mt=wt&&!!p.diffuseRoughnessMap,yt=ut&&!!p.iridescenceMap,Lt=ut&&!!p.iridescenceThicknessMap,Nt=le&&!!p.sheenColorMap,gt=le&&!!p.sheenRoughnessMap,xt=!!p.specularMap,Ut=!!p.specularColorMap,Jt=!!p.specularIntensityMap,T=Bt&&!!p.transmissionMap,B=Bt&&!!p.thicknessMap,W=!!p.gradientMap,Y=!!p.alphaMap,tt=p.alphaTest>0,rt=!!p.alphaHash,St=!!p.extensions,ft=ws;p.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Ht=ht?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Gt={shaderID:H,shaderType:p.type,shaderName:p.name,vertexShader:nt,fragmentShader:Z,defines:p.defines,customVertexShaderID:pt,customFragmentShaderID:lt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:U,batching:Qt,batchingColor:Qt&&N._colorsTexture!==null,instancing:bt,instancingColor:bt&&N.instanceColor!==null,instancingMorph:bt&&N.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Ce.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:qt,matcap:ne,envMap:ye,envMapMode:ye&&F.mapping,envMapPMREM:ht,envMapMaxLod:ht?Ht.length-1:null,envMapSize:ht?Ht[0].width:null,aoMap:Ct,lightMap:Tt,bumpMap:Wt,normalMap:Pt,displacementMap:Q,emissiveMap:it,normalMapObjectSpace:Pt&&p.normalMapType===Qg,normalMapTangentSpace:Pt&&p.normalMapType===ga,packedNormalMap:Pt&&p.normalMapType===ga&&Vw(p.normalMap.format),metalnessMap:ot,roughnessMap:vt,anisotropy:It,anisotropyMap:jt,clearcoat:V,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:et,diffuseRoughness:wt,diffuseRoughnessMap:Mt,dispersion:Ot,retroreflection:Yt,iridescence:ut,iridescenceMap:yt,iridescenceThicknessMap:Lt,sheen:le,sheenColorMap:Nt,sheenRoughnessMap:gt,specularMap:xt,specularColorMap:Ut,specularIntensityMap:Jt,transmission:Bt,transmissionMap:T,thicknessMap:B,gradientMap:W,opaque:p.transparent===!1&&p.blending===Cr&&p.alphaToCoverage===!1,alphaMap:Y,alphaTest:tt,alphaHash:rt,combine:p.combine,mapUv:qt&&u(p.map.channel),aoMapUv:Ct&&u(p.aoMap.channel),lightMapUv:Tt&&u(p.lightMap.channel),bumpMapUv:Wt&&u(p.bumpMap.channel),normalMapUv:Pt&&u(p.normalMap.channel),displacementMapUv:Q&&u(p.displacementMap.channel),emissiveMapUv:it&&u(p.emissiveMap.channel),metalnessMapUv:ot&&u(p.metalnessMap.channel),roughnessMapUv:vt&&u(p.roughnessMap.channel),anisotropyMapUv:jt&&u(p.anisotropyMap.channel),clearcoatMapUv:O&&u(p.clearcoatMap.channel),clearcoatNormalMapUv:C&&u(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&u(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Mt&&u(p.diffuseRoughnessMap.channel),iridescenceMapUv:yt&&u(p.iridescenceMap.channel),iridescenceThicknessMapUv:Lt&&u(p.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&u(p.sheenColorMap.channel),sheenRoughnessMapUv:gt&&u(p.sheenRoughnessMap.channel),specularMapUv:xt&&u(p.specularMap.channel),specularColorMapUv:Ut&&u(p.specularColorMap.channel),specularIntensityMapUv:Jt&&u(p.specularIntensityMap.channel),transmissionMapUv:T&&u(p.transmissionMap.channel),thicknessMapUv:B&&u(p.thicknessMap.channel),alphaMapUv:Y&&u(p.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Pt||It),vertexNormals:!!I.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(qt||Y),fog:!!A,useFog:p.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||I.attributes.normal===void 0&&Pt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:J,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:qt&&p.map.isVideoTexture===!0&&Ce.getTransfer(p.map.colorSpace)===Ve,decodeVideoTextureEmissive:it&&p.emissiveMap.isVideoTexture===!0&&Ce.getTransfer(p.emissiveMap.colorSpace)===Ve,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Oe,flipSided:p.side===Un,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:St&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&p.extensions.multiDraw===!0||Qt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function _(p){let b=[];if(p.shaderID?b.push(p.shaderID):(b.push(p.customVertexShaderID),b.push(p.customFragmentShaderID)),p.defines!==void 0)for(let D in p.defines)b.push(D),b.push(p.defines[D]);return p.isRawShaderMaterial===!1&&(g(b,p),x(b,p)),b.push(p.customProgramCacheKey),b.join()}function g(p,b){p.push(b.precision),p.push(b.outputColorSpace),p.push(b.envMapMode),p.push(b.envMapPMREM),p.push(b.envMapMaxLod),p.push(b.envMapSize),p.push(b.mapUv),p.push(b.alphaMapUv),p.push(b.lightMapUv),p.push(b.aoMapUv),p.push(b.bumpMapUv),p.push(b.normalMapUv),p.push(b.displacementMapUv),p.push(b.emissiveMapUv),p.push(b.metalnessMapUv),p.push(b.roughnessMapUv),p.push(b.anisotropyMapUv),p.push(b.clearcoatMapUv),p.push(b.clearcoatNormalMapUv),p.push(b.clearcoatRoughnessMapUv),p.push(b.diffuseRoughnessMapUv),p.push(b.iridescenceMapUv),p.push(b.iridescenceThicknessMapUv),p.push(b.sheenColorMapUv),p.push(b.sheenRoughnessMapUv),p.push(b.specularMapUv),p.push(b.specularColorMapUv),p.push(b.specularIntensityMapUv),p.push(b.transmissionMapUv),p.push(b.thicknessMapUv),p.push(b.combine),p.push(b.fogExp2),p.push(b.sizeAttenuation),p.push(b.morphTargetsCount),p.push(b.numSunLights),p.push(b.numDirLights),p.push(b.numPointLights),p.push(b.numSpotLights),p.push(b.numSpotLightMaps),p.push(b.numHemiLights),p.push(b.numRectAreaLights),p.push(b.numSunLightShadows),p.push(b.numDirLightShadows),p.push(b.numPointLightShadows),p.push(b.numSpotLightShadows),p.push(b.numSpotLightShadowsWithMaps),p.push(b.numLightProbeGrids),p.push(b.shadowMapType),p.push(b.toneMapping),p.push(b.numClippingPlanes),p.push(b.numClipIntersection),p.push(b.depthPacking)}function x(p,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),p.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),p.push(o.mask)}function v(p){let b=f[p.type],D;if(b){let R=Rs[b];D=Zs.clone(R.uniforms)}else D=p.uniforms;return D}function w(p,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new Hw(n,b,p,s),c.push(D),h.set(b,D)),D}function y(p){if(--p.usedTimes===0){let b=c.indexOf(p);c[b]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function E(p){a.remove(p)}function M(){a.dispose()}return{getParameters:m,getProgramCacheKey:_,getUniforms:v,acquireProgram:w,releaseProgram:y,releaseShaderCache:E,programs:c,dispose:M}}function Xw(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function $w(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Ux(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Fx(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,m,_,g,x){let v=n[t];return v===void 0?(v={id:f.id,object:f,geometry:u,material:m,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:g,group:x},n[t]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=m,v.materialVariant=o(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=g,v.group=x),t++,v}function l(f,u,m,_,g,x,v){v.reversedDepth===!0&&(g=-g);let w=a(f,u,m,_,g,x);m.transmission>0?i.push(w):m.transparent===!0?s.push(w):e.push(w)}function c(f,u,m,_,g,x){let v=a(f,u,m,_,g,x);m.transmission>0?i.unshift(v):m.transparent===!0?s.unshift(v):e.unshift(v)}function h(f,u){e.length>1&&e.sort(f||$w),i.length>1&&i.sort(u||Ux),s.length>1&&s.sort(u||Ux)}function d(){for(let f=t,u=n.length;f<u;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function qw(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Fx,n.set(i,[o])):s>=r.length?(o=new Fx,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function Yw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Et};break;case"SpotLight":e={position:new $,direction:new $,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function Zw(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Jw=0;function Kw(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function jw(n){let t=new Yw,e=Zw(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new ze,o=new ze;function a(c){let h=0,d=0,f=0,u=0,m=0,_=0,g=0,x=0,v=0,w=0,y=0,E=0,M=0,p=0,b=0,D=0;c.sort(Kw);for(let N=0,G=c.length;N<G;N++){let A=c[N],I=A.color,z=A.intensity,q=A.distance,F=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Pr?F=A.shadow.map.texture:F=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)h+=I.r*z,d+=I.g*z,f+=I.b*z;else if(A.isSunLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=F;let L=U.getViewportCount();for(let J=0;J<L;J++)i.sunShadowMatrix[_+J]=U.getMatrix(J),i.sunShadowCascade[_+J]=U._cascadeData[J];_+=L,m++}i.sun[u]=H,u++}else if(A.isDirectionalLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=F,i.directionalShadowMatrix[g]=A.shadow.matrix,E++}i.directional[g]=H,g++}else if(A.isSpotLight){let H=t.get(A);H.position.setFromMatrixPosition(A.matrixWorld),H.color.copy(I).multiplyScalar(z),H.distance=q,H.coneCos=Math.cos(A.angle),H.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),H.decay=A.decay,i.spot[v]=H;let U=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,U.updateMatrices(A),A.castShadow&&D++),i.spotLightMatrix[v]=U.matrix,A.castShadow){let X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=F,p++}v++}else if(A.isRectAreaLight){let H=t.get(A);H.color.copy(I).multiplyScalar(z),H.halfWidth.set(A.width*.5,0,0),H.halfHeight.set(0,A.height*.5,0),i.rectArea[w]=H,w++}else if(A.isPointLight){let H=t.get(A);if(H.color.copy(A.color).multiplyScalar(A.intensity),H.distance=A.distance,H.decay=A.decay,A.castShadow){let U=A.shadow,X=e.get(A);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,X.shadowCameraNear=U.camera.near,X.shadowCameraFar=U.camera.far,i.pointShadow[x]=X,i.pointShadowMap[x]=F,i.pointShadowMatrix[x]=A.shadow.matrix,M++}i.point[x]=H,x++}else if(A.isHemisphereLight){let H=t.get(A);H.skyColor.copy(A.color).multiplyScalar(z),H.groundColor.copy(A.groundColor).multiplyScalar(z),i.hemi[y]=H,y++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==w||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==E||R.numPointShadows!==M||R.numSpotShadows!==p||R.numSpotMaps!==b)&&(i.sun.length=u,i.directional.length=g,i.spot.length=v,i.rectArea.length=w,i.point.length=x,i.hemi.length=y,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,R.sunLength=u,R.directionalLength=g,R.pointLength=x,R.spotLength=v,R.rectAreaLength=w,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=E,R.numPointShadows=M,R.numSpotShadows=p,R.numSpotMaps=b,i.version=Jw++)}function l(c,h){let d=0,f=0,u=0,m=0,_=0,g=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let y=c[v];if(y.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),d++}else if(y.isDirectionalLight){let E=i.directional[f];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(y.isSpotLight){let E=i.spot[m];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),m++}else if(y.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(y.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(x),u++}else if(y.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(x),g++}}}return{setup:a,setupView:l,state:i}}function Ox(n){let t=new jw(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Qw(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ox(n),t.set(s,[a])):r>=o.length?(a=new Ox(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var tT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,eT=`uniform sampler2D shadow_pass;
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
}`,nT=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],iT=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],Bx=new ze,oc=new $,zp=new $;function sT(n,t,e){let i=new vr,s=new _t,r=new _t,o=new en,a=new au,l=new lu,c={},h=e.maxTextureSize,d={[Rr]:Un,[Un]:Rr,[Oe]:Oe},f=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _t},radius:{value:4}},vertexShader:tT,fragmentShader:eT}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let m=new be;m.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new se(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=no;let x=this.type;this.render=function(M,p,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Ig&&(he("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=no);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),G=n.state;G.setBlending(Xs),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let A=x!==this.type;A&&p.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=M.length;I<z;I++){let q=M[I],F=q.shadow;if(F===void 0){he("WebGLShadowMap:",q,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let H=F.getFrameExtents();s.multiply(H),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,F.mapSize.y=r.y));let U=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=U,F.map===null||A===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===pa){if(q.isPointLight){he("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bn(s.x,s.y,{format:Pr,type:Fn,minFilter:di,magFilter:di,generateMipmaps:!1}),F.map.texture.name=q.name+".shadowMap",F.map.depthTexture=new Vs(s.x,s.y,mi),F.map.depthTexture.name=q.name+".shadowMapDepth",F.map.depthTexture.format=Ms,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=pn,F.map.depthTexture.magFilter=pn}else q.isPointLight?(F.map=new lc(s.x),F.map.depthTexture=new El(s.x,os)):(F.map=new bn(s.x,s.y),F.map.depthTexture=new Vs(s.x,s.y,os)),F.map.depthTexture.name=q.name+".shadowMap",F.map.depthTexture.format=Ms,this.type===no?(F.map.depthTexture.compareFunction=U?Ap:Tp,F.map.depthTexture.minFilter=di,F.map.depthTexture.magFilter=di):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=pn,F.map.depthTexture.magFilter=pn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let X=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();q.isPointLight!==!0&&F.updateMatrices(q,b);let L=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let J=0;J<X;J++){let nt=F.getCamera(J);if(q.isPointLight){let Z=F.camera,pt=F.matrix,lt=q.distance||Z.far;lt!==Z.far&&(Z.far=lt,Z.updateProjectionMatrix()),oc.setFromMatrixPosition(q.matrixWorld),Z.position.copy(oc),zp.copy(Z.position),zp.add(nT[J]),Z.up.copy(iT[J]),Z.lookAt(zp),Z.updateMatrixWorld(),pt.makeTranslation(-oc.x,-oc.y,-oc.z),Bx.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Bx,Z.coordinateSystem,Z.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,J),n.clear();else{J===0&&(n.setRenderTarget(F.map),n.clear());let Z=F.getViewport(J);o.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),G.viewport(o)}i=F.getFrustum(J),y(p,b,nt,q,L,this.type)}F.isPointLightShadow!==!0&&this.type===pa&&v(F,b),F.needsUpdate=!1}x=this.type,g.needsUpdate=!1,n.setRenderTarget(D,R,N)};function v(M,p){let b=t.update(_);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new bn(s.x,s.y,{format:Pr,type:Fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(p,null,b,f,_,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(p,null,b,u,_,null)}function w(M,p,b,D){let R=null,N=b.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)R=N;else if(R=b.isPointLight===!0?l:a,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let G=R.uuid,A=p.uuid,I=c[G];I===void 0&&(I={},c[G]=I);let z=I[A];z===void 0&&(z=R.clone(),I[A]=z,p.addEventListener("dispose",E)),R=z}if(R.visible=p.visible,R.wireframe=p.wireframe,D===pa?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,b.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=n.properties.get(R);G.light=b}return R}function y(M,p,b,D,R,N){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===pa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,M.matrixWorld);let I=t.update(M),z=M.material;if(Array.isArray(z)){let q=I.groups;for(let F=0,H=q.length;F<H;F++){let U=q[F],X=z[U.materialIndex];if(X&&X.visible){let L=w(M,X,D,N);M.onBeforeShadow(n,M,p,b,I,L,U),n.renderBufferDirect(b,null,I,L,M,U),M.onAfterShadow(n,M,p,b,I,L,U)}}}else if(z.visible){let q=w(M,z,D,N);M.onBeforeShadow(n,M,p,b,I,q,null),n.renderBufferDirect(b,null,I,q,M,null),M.onAfterShadow(n,M,p,b,I,q,null)}}let A=M.children;for(let I=0,z=A.length;I<z;I++)y(A[I],p,b,D,R,N)}function E(M){M.target.removeEventListener("dispose",E);for(let b in c){let D=c[b],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function rT(n,t){function e(){let T=!1,B=new en,W=null,Y=new en(0,0,0,0);return{setMask:function(tt){W!==tt&&!T&&(n.colorMask(tt,tt,tt,tt),W=tt)},setLocked:function(tt){T=tt},setClear:function(tt,rt,St,ft,Ht){Ht===!0&&(tt*=ft,rt*=ft,St*=ft),B.set(tt,rt,St,ft),Y.equals(B)===!1&&(n.clearColor(tt,rt,St,ft),Y.copy(B))},reset:function(){T=!1,W=null,Y.set(-1,0,0,0)}}}function i(){let T=!1,B=!1,W=null,Y=null,tt=null;return{setReversed:function(rt){if(B!==rt){let St=t.get("EXT_clip_control");rt?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),B=rt;let ft=tt;tt=null,this.setClear(ft)}},getReversed:function(){return B},setTest:function(rt){rt?mt(n.DEPTH_TEST):bt(n.DEPTH_TEST)},setMask:function(rt){W!==rt&&!T&&(n.depthMask(rt),W=rt)},setFunc:function(rt){if(B&&(rt=cx[rt]),Y!==rt){switch(rt){case zh:n.depthFunc(n.NEVER);break;case Hh:n.depthFunc(n.ALWAYS);break;case Gh:n.depthFunc(n.LESS);break;case Jo:n.depthFunc(n.LEQUAL);break;case Vh:n.depthFunc(n.EQUAL);break;case Wh:n.depthFunc(n.GEQUAL);break;case Xh:n.depthFunc(n.GREATER);break;case $h:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=rt}},setLocked:function(rt){T=rt},setClear:function(rt){tt!==rt&&(tt=rt,B&&(rt=1-rt),n.clearDepth(rt))},reset:function(){T=!1,W=null,Y=null,tt=null,B=!1}}}function s(){let T=!1,B=null,W=null,Y=null,tt=null,rt=null,St=null,ft=null,Ht=null;return{setTest:function(Gt){T||(Gt?mt(n.STENCIL_TEST):bt(n.STENCIL_TEST))},setMask:function(Gt){B!==Gt&&!T&&(n.stencilMask(Gt),B=Gt)},setFunc:function(Gt,Ft,me){(W!==Gt||Y!==Ft||tt!==me)&&(n.stencilFunc(Gt,Ft,me),W=Gt,Y=Ft,tt=me)},setOp:function(Gt,Ft,me){(rt!==Gt||St!==Ft||ft!==me)&&(n.stencilOp(Gt,Ft,me),rt=Gt,St=Ft,ft=me)},setLocked:function(Gt){T=Gt},setClear:function(Gt){Ht!==Gt&&(n.clearStencil(Gt),Ht=Gt)},reset:function(){T=!1,B=null,W=null,Y=null,tt=null,rt=null,St=null,ft=null,Ht=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,m=[],_=null,g=!1,x=null,v=null,w=null,y=null,E=null,M=null,p=null,b=new Et(0,0,0),D=0,R=!1,N=null,G=null,A=null,I=null,z=null,q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,H=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(U)[1]),F=H>=1):U.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),F=H>=2);let X=null,L={},J=n.getParameter(n.SCISSOR_BOX),nt=n.getParameter(n.VIEWPORT),Z=new en().fromArray(J),pt=new en().fromArray(nt);function lt(T,B,W,Y){let tt=new Uint8Array(4),rt=n.createTexture();n.bindTexture(T,rt),n.texParameteri(T,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(T,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let St=0;St<W;St++)T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,Y,0,n.RGBA,n.UNSIGNED_BYTE,tt):n.texImage2D(B+St,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,tt);return rt}let At={};At[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),mt(n.DEPTH_TEST),o.setFunc(Jo),Pt(!1),Q(dp),mt(n.CULL_FACE),Tt(Xs);function mt(T){h[T]!==!0&&(n.enable(T),h[T]=!0)}function bt(T){h[T]!==!1&&(n.disable(T),h[T]=!1)}function Qt(T,B){return T===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===B&&f[n.READ_FRAMEBUFFER]===B?!1:(n.bindFramebuffer(n.FRAMEBUFFER,B),f[n.DRAW_FRAMEBUFFER]=B,f[n.READ_FRAMEBUFFER]=B,!0):f[T]===B?!1:(n.bindFramebuffer(T,B),f[T]=B,!0)}function qt(T){return T===n.FRAMEBUFFER&&(T=n.DRAW_FRAMEBUFFER),f[T]||null}function ne(T,B){let W=m,Y=!1;if(T){W=u.get(B),W===void 0&&(W=[],u.set(B,W));let tt=T.textures;if(W.length!==tt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let rt=0,St=tt.length;rt<St;rt++)W[rt]=n.COLOR_ATTACHMENT0+rt;W.length=tt.length,Y=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,Y=!0);Y&&n.drawBuffers(W)}function ye(T){return _!==T?(n.useProgram(T),_=T,!0):!1}let ht={[io]:n.FUNC_ADD,[Lg]:n.FUNC_SUBTRACT,[Dg]:n.FUNC_REVERSE_SUBTRACT};ht[Ng]=n.MIN,ht[Ug]=n.MAX;let Ct={[Fg]:n.ZERO,[Og]:n.ONE,[Bg]:n.SRC_COLOR,[gp]:n.SRC_ALPHA,[Wg]:n.SRC_ALPHA_SATURATE,[Gg]:n.DST_COLOR,[zg]:n.DST_ALPHA,[kg]:n.ONE_MINUS_SRC_COLOR,[xp]:n.ONE_MINUS_SRC_ALPHA,[Vg]:n.ONE_MINUS_DST_COLOR,[Hg]:n.ONE_MINUS_DST_ALPHA,[Xg]:n.CONSTANT_COLOR,[$g]:n.ONE_MINUS_CONSTANT_COLOR,[qg]:n.CONSTANT_ALPHA,[Yg]:n.ONE_MINUS_CONSTANT_ALPHA};function Tt(T,B,W,Y,tt,rt,St,ft,Ht,Gt){if(T===Xs){g===!0&&(bt(n.BLEND),g=!1);return}if(g===!1&&(mt(n.BLEND),g=!0),T!==Pg){if(T!==x||Gt!==R){if((v!==io||E!==io)&&(n.blendEquation(n.FUNC_ADD),v=io,E=io),Gt)switch(T){case Cr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFunc(n.ONE,n.ONE);break;case pp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case mp:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:fe("WebGLState: Invalid blending: ",T);break}else switch(T){case Cr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case oi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case pp:fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case mp:fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:fe("WebGLState: Invalid blending: ",T);break}w=null,y=null,M=null,p=null,b.set(0,0,0),D=0,x=T,R=Gt}return}tt=tt||B,rt=rt||W,St=St||Y,(B!==v||tt!==E)&&(n.blendEquationSeparate(ht[B],ht[tt]),v=B,E=tt),(W!==w||Y!==y||rt!==M||St!==p)&&(n.blendFuncSeparate(Ct[W],Ct[Y],Ct[rt],Ct[St]),w=W,y=Y,M=rt,p=St),(ft.equals(b)===!1||Ht!==D)&&(n.blendColor(ft.r,ft.g,ft.b,Ht),b.copy(ft),D=Ht),x=T,R=!1}function Wt(T,B){T.side===Oe?bt(n.CULL_FACE):mt(n.CULL_FACE);let W=T.side===Un;B&&(W=!W),Pt(W),T.blending===Cr&&T.transparent===!1?Tt(Xs):Tt(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),o.setFunc(T.depthFunc),o.setTest(T.depthTest),o.setMask(T.depthWrite),r.setMask(T.colorWrite);let Y=T.stencilWrite;a.setTest(Y),Y&&(a.setMask(T.stencilWriteMask),a.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),a.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ot(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?mt(n.SAMPLE_ALPHA_TO_COVERAGE):bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(T){N!==T&&(T?n.frontFace(n.CW):n.frontFace(n.CCW),N=T)}function Q(T){T!==Rg?(mt(n.CULL_FACE),T!==G&&(T===dp?n.cullFace(n.BACK):T===Cg?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):bt(n.CULL_FACE),G=T}function it(T){T!==A&&(F&&n.lineWidth(T),A=T)}function ot(T,B,W){T?(mt(n.POLYGON_OFFSET_FILL),(I!==B||z!==W)&&(I=B,z=W,o.getReversed()&&(B=-B,W=-W),n.polygonOffset(B,W))):bt(n.POLYGON_OFFSET_FILL)}function vt(T){T?mt(n.SCISSOR_TEST):bt(n.SCISSOR_TEST)}function It(T){T===void 0&&(T=n.TEXTURE0+q-1),X!==T&&(n.activeTexture(T),X=T)}function V(T,B,W){W===void 0&&(X===null?W=n.TEXTURE0+q-1:W=X);let Y=L[W];Y===void 0&&(Y={type:void 0,texture:void 0},L[W]=Y),(Y.type!==T||Y.texture!==B)&&(X!==W&&(n.activeTexture(W),X=W),n.bindTexture(T,B||At[T]),Y.type=T,Y.texture=B)}function wt(){let T=L[X];T!==void 0&&T.type!==void 0&&(n.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Ot(){try{n.compressedTexImage2D(...arguments)}catch(T){fe("WebGLState:",T)}}function Yt(){try{n.compressedTexImage3D(...arguments)}catch(T){fe("WebGLState:",T)}}function ut(){try{n.texSubImage2D(...arguments)}catch(T){fe("WebGLState:",T)}}function le(){try{n.texSubImage3D(...arguments)}catch(T){fe("WebGLState:",T)}}function Bt(){try{n.compressedTexSubImage2D(...arguments)}catch(T){fe("WebGLState:",T)}}function jt(){try{n.compressedTexSubImage3D(...arguments)}catch(T){fe("WebGLState:",T)}}function O(){try{n.texStorage2D(...arguments)}catch(T){fe("WebGLState:",T)}}function C(){try{n.texStorage3D(...arguments)}catch(T){fe("WebGLState:",T)}}function et(){try{n.texImage2D(...arguments)}catch(T){fe("WebGLState:",T)}}function Mt(){try{n.texImage3D(...arguments)}catch(T){fe("WebGLState:",T)}}function yt(T){return d[T]!==void 0?d[T]:n.getParameter(T)}function Lt(T,B){d[T]!==B&&(n.pixelStorei(T,B),d[T]=B)}function Nt(T){Z.equals(T)===!1&&(n.scissor(T.x,T.y,T.z,T.w),Z.copy(T))}function gt(T){pt.equals(T)===!1&&(n.viewport(T.x,T.y,T.z,T.w),pt.copy(T))}function xt(T,B){let W=c.get(B);W===void 0&&(W=new WeakMap,c.set(B,W));let Y=W.get(T);Y===void 0&&(Y=n.getUniformBlockIndex(B,T.name),n.uniformBlockBinding(B,Y,Y),W.set(T,Y))}function Ut(T,B,W){let tt=c.get(B).get(T);l[tt]!==W&&(n.bindBufferBase(n.UNIFORM_BUFFER,tt,W),l[tt]=W)}function Jt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,L={},f={},l={},u=new WeakMap,m=[],_=null,g=!1,x=null,v=null,w=null,y=null,E=null,M=null,p=null,b=new Et(0,0,0),D=0,R=!1,N=null,G=null,A=null,I=null,z=null,Z.set(0,0,n.canvas.width,n.canvas.height),pt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:mt,disable:bt,bindFramebuffer:Qt,getBoundFramebuffer:qt,drawBuffers:ne,useProgram:ye,setBlending:Tt,setMaterial:Wt,setFlipSided:Pt,setCullFace:Q,setLineWidth:it,setPolygonOffset:ot,setScissorTest:vt,activeTexture:It,bindTexture:V,unbindTexture:wt,compressedTexImage2D:Ot,compressedTexImage3D:Yt,texImage2D:et,texImage3D:Mt,pixelStorei:Lt,getParameter:yt,updateUBOMapping:xt,uniformBlockBinding:Ut,texStorage2D:O,texStorage3D:C,texSubImage2D:ut,texSubImage3D:le,compressedTexSubImage2D:Bt,compressedTexSubImage3D:jt,scissor:Nt,viewport:gt,reset:Jt}}function oT(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new _t,h=new WeakMap,d=new Set,f,u=new WeakMap,m=new Set,_=new FinalizationRegistry(O=>m.delete(O)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(O,C){return g?new OffscreenCanvas(O,C):xl("canvas")}function v(O,C,et){let Mt=1,yt=jt(O);if((yt.width>et||yt.height>et)&&(Mt=et/Math.max(yt.width,yt.height)),Mt<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let Lt=Math.floor(Mt*yt.width),Nt=Math.floor(Mt*yt.height);f===void 0&&(f=x(Lt,Nt));let gt=C?x(Lt,Nt):f;return gt.width=Lt,gt.height=Nt,gt.getContext("2d").drawImage(O,0,0,Lt,Nt),he("WebGLRenderer: Texture has been resized from ("+yt.width+"x"+yt.height+") to ("+Lt+"x"+Nt+")."),gt}else return"data"in O&&he("WebGLRenderer: Image in DataTexture is too big ("+yt.width+"x"+yt.height+")."),O;return O}function w(O){return O.type===mi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:O.generateMipmaps}function y(O){n.generateMipmap(O)}function E(O){return O.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?n.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(O,C,et,Mt,yt,Lt=!1){if(O!==null){if(n[O]!==void 0)return n[O];he("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let Nt;Mt&&(Nt=t.get("EXT_texture_norm16"),Nt||he("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let gt=C;if(C===n.RED&&(et===n.FLOAT&&(gt=n.R32F),et===n.HALF_FLOAT&&(gt=n.R16F),et===n.UNSIGNED_BYTE&&(gt=n.R8),et===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.R16_EXT),et===n.SHORT&&Nt&&(gt=Nt.R16_SNORM_EXT)),C===n.RED_INTEGER&&(et===n.UNSIGNED_BYTE&&(gt=n.R8UI),et===n.UNSIGNED_SHORT&&(gt=n.R16UI),et===n.UNSIGNED_INT&&(gt=n.R32UI),et===n.BYTE&&(gt=n.R8I),et===n.SHORT&&(gt=n.R16I),et===n.INT&&(gt=n.R32I)),C===n.RG&&(et===n.FLOAT&&(gt=n.RG32F),et===n.HALF_FLOAT&&(gt=n.RG16F),et===n.UNSIGNED_BYTE&&(gt=n.RG8),et===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.RG16_EXT),et===n.SHORT&&Nt&&(gt=Nt.RG16_SNORM_EXT)),C===n.RG_INTEGER&&(et===n.UNSIGNED_BYTE&&(gt=n.RG8UI),et===n.UNSIGNED_SHORT&&(gt=n.RG16UI),et===n.UNSIGNED_INT&&(gt=n.RG32UI),et===n.BYTE&&(gt=n.RG8I),et===n.SHORT&&(gt=n.RG16I),et===n.INT&&(gt=n.RG32I)),C===n.RGB_INTEGER&&(et===n.UNSIGNED_BYTE&&(gt=n.RGB8UI),et===n.UNSIGNED_SHORT&&(gt=n.RGB16UI),et===n.UNSIGNED_INT&&(gt=n.RGB32UI),et===n.BYTE&&(gt=n.RGB8I),et===n.SHORT&&(gt=n.RGB16I),et===n.INT&&(gt=n.RGB32I)),C===n.RGBA_INTEGER&&(et===n.UNSIGNED_BYTE&&(gt=n.RGBA8UI),et===n.UNSIGNED_SHORT&&(gt=n.RGBA16UI),et===n.UNSIGNED_INT&&(gt=n.RGBA32UI),et===n.BYTE&&(gt=n.RGBA8I),et===n.SHORT&&(gt=n.RGBA16I),et===n.INT&&(gt=n.RGBA32I)),C===n.RGB&&(et===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.RGB16_EXT),et===n.SHORT&&Nt&&(gt=Nt.RGB16_SNORM_EXT),et===n.UNSIGNED_INT_5_9_9_9_REV&&(gt=n.RGB9_E5),et===n.UNSIGNED_INT_10F_11F_11F_REV&&(gt=n.R11F_G11F_B10F)),C===n.RGBA){let xt=Lt?gl:Ce.getTransfer(yt);et===n.FLOAT&&(gt=n.RGBA32F),et===n.HALF_FLOAT&&(gt=n.RGBA16F),et===n.UNSIGNED_BYTE&&(gt=xt===Ve?n.SRGB8_ALPHA8:n.RGBA8),et===n.UNSIGNED_SHORT&&Nt&&(gt=Nt.RGBA16_EXT),et===n.SHORT&&Nt&&(gt=Nt.RGBA16_SNORM_EXT),et===n.UNSIGNED_SHORT_4_4_4_4&&(gt=n.RGBA4),et===n.UNSIGNED_SHORT_5_5_5_1&&(gt=n.RGB5_A1)}return(gt===n.R16F||gt===n.R32F||gt===n.RG16F||gt===n.RG32F||gt===n.RGBA16F||gt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function p(O,C){let et;return O?C===null||C===os||C===oo?et=n.DEPTH24_STENCIL8:C===mi?et=n.DEPTH32F_STENCIL8:C===ma&&(et=n.DEPTH24_STENCIL8,he("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===os||C===oo?et=n.DEPTH_COMPONENT24:C===mi?et=n.DEPTH_COMPONENT32F:C===ma&&(et=n.DEPTH_COMPONENT16),et}function b(O,C){return w(O)===!0||O.isFramebufferTexture&&O.minFilter!==pn&&O.minFilter!==di?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function D(O){let C=new WeakRef(O);i.get(O).__ref=C,m.add(C),_.register(O,C,C)}function R(O){let C=i.get(O).__ref;C!==void 0&&(m.delete(C),_.unregister(C))}function N(O){A(O.target)}function G(O){I(O.target)}function A(O){O.removeEventListener("dispose",N),R(O),q(O),O.isVideoTexture&&h.delete(O),O.isHTMLTexture&&d.delete(O)}function I(O){O.removeEventListener("dispose",G),R(O),H(O)}function z(){for(let O of m){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?I(C):A(C))}m.clear(),d.clear()}function q(O){let C=i.get(O);if(C.__webglInit===void 0)return;let et=O.source,Mt=u.get(et);if(Mt){let yt=Mt[C.__cacheKey];yt.usedTimes--,yt.usedTimes===0&&F(O),Object.keys(Mt).length===0&&u.delete(et)}i.remove(O)}function F(O){let C=i.get(O);n.deleteTexture(C.__webglTexture);let et=O.source,Mt=u.get(et);delete Mt[C.__cacheKey],o.memory.textures--}function H(O){let C=i.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let et=O.depthTexture;if(et&&et.renderTarget===O&&A(et),O.isWebGLCubeRenderTarget)for(let yt=0;yt<6;yt++){if(Array.isArray(C.__webglFramebuffer[yt]))for(let Lt=0;Lt<C.__webglFramebuffer[yt].length;Lt++)n.deleteFramebuffer(C.__webglFramebuffer[yt][Lt]);else n.deleteFramebuffer(C.__webglFramebuffer[yt]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[yt])}else{if(Array.isArray(C.__webglFramebuffer))for(let yt=0;yt<C.__webglFramebuffer.length;yt++)n.deleteFramebuffer(C.__webglFramebuffer[yt]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let yt=0;yt<C.__webglColorRenderbuffer.length;yt++)C.__webglColorRenderbuffer[yt]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[yt]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let Mt=O.textures;for(let yt=0,Lt=Mt.length;yt<Lt;yt++){let Nt=i.get(Mt[yt]);Nt.__webglTexture&&(n.deleteTexture(Nt.__webglTexture),o.memory.textures--),i.remove(Mt[yt])}i.remove(O)}let U=0;function X(){U=0}function L(){return U}function J(O){U=O}function nt(){let O=U;return O>=s.maxTextures&&he("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,O}function Z(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function pt(O,C){let et=i.get(O);if(O.isVideoTexture&&le(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&et.__version!==O.version){let Mt=O.image;if(Mt===null)he("WebGLRenderer: Texture marked for update but no image data found.");else if(Mt.complete===!1)he("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt(et,O,C);return}}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,et.__webglTexture,n.TEXTURE0+C)}function lt(O,C){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){Tt(et,O,C);return}else O.isExternalTexture&&(et.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,et.__webglTexture,n.TEXTURE0+C)}function At(O,C){let et=i.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&et.__version!==O.version){Tt(et,O,C);return}e.bindTexture(n.TEXTURE_3D,et.__webglTexture,n.TEXTURE0+C)}function mt(O,C){let et=i.get(O);if(O.version>0&&et.__version!==O.version){Wt(et,O,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture,n.TEXTURE0+C)}let bt={[yr]:n.REPEAT,[ys]:n.CLAMP_TO_EDGE,[qh]:n.MIRRORED_REPEAT},Qt={[pn]:n.NEAREST,[Mu]:n.NEAREST_MIPMAP_NEAREST,[yp]:n.NEAREST_MIPMAP_LINEAR,[di]:n.LINEAR,[Kg]:n.LINEAR_MIPMAP_NEAREST,[ro]:n.LINEAR_MIPMAP_LINEAR},qt={[ex]:n.NEVER,[Rp]:n.ALWAYS,[nx]:n.LESS,[Tp]:n.LEQUAL,[ix]:n.EQUAL,[Ap]:n.GEQUAL,[sx]:n.GREATER,[rx]:n.NOTEQUAL};function ne(O,C){let et=C.magFilter,Mt=C.minFilter;if(C.type===mi&&C.format!==Ms&&C.format!==Ts&&t.has("OES_texture_float_linear")===!1&&((et!==pn||Mt!==pn&&Mt!==Mu)&&Yi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),et=pn,Mt=Mt!==pn&&Mt!==di&&C.mipmaps.length>0?Mu:pn),n.texParameteri(O,n.TEXTURE_WRAP_S,bt[C.wrapS]),n.texParameteri(O,n.TEXTURE_WRAP_T,bt[C.wrapT]),(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)&&n.texParameteri(O,n.TEXTURE_WRAP_R,bt[C.wrapR]),n.texParameteri(O,n.TEXTURE_MAG_FILTER,Qt[et]),n.texParameteri(O,n.TEXTURE_MIN_FILTER,Qt[Mt]),C.compareFunction&&(n.texParameteri(O,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(O,n.TEXTURE_COMPARE_FUNC,qt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===pn||C.minFilter!==yp&&C.minFilter!==ro||C.type===mi&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let yt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(O,yt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function ye(O,C){let et=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",N),D(C));let Mt=C.source,yt=u.get(Mt);yt===void 0&&(yt={},u.set(Mt,yt));let Lt=Z(C);if(Lt!==O.__cacheKey){yt[Lt]===void 0&&(yt[Lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,et=!0),yt[Lt].usedTimes++;let Nt=yt[O.__cacheKey];Nt!==void 0&&(yt[O.__cacheKey].usedTimes--,Nt.usedTimes===0&&F(C)),O.__cacheKey=Lt,O.__webglTexture=yt[Lt].texture}return et}function ht(O,C,et){return Math.floor(Math.floor(O/et)/C)}function Ct(O,C,et,Mt){let Lt=O.updateRanges;if(Lt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,et,Mt,C.data);else{Lt.sort((Jt,T)=>Jt.start-T.start);let Nt=0;for(let Jt=1;Jt<Lt.length;Jt++){let T=Lt[Nt],B=Lt[Jt],W=T.start+T.count,Y=ht(B.start,C.width,4),tt=ht(T.start,C.width,4);B.start<=W+1&&Y===tt&&ht(B.start+B.count-1,C.width,4)===Y?T.count=Math.max(T.count,B.start+B.count-T.start):(++Nt,Lt[Nt]=B)}Lt.length=Nt+1;let gt=e.getParameter(n.UNPACK_ROW_LENGTH),xt=e.getParameter(n.UNPACK_SKIP_PIXELS),Ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let Jt=0,T=Lt.length;Jt<T;Jt++){let B=Lt[Jt],W=Math.floor(B.start/4),Y=Math.ceil(B.count/4),tt=W%C.width,rt=Math.floor(W/C.width),St=Y,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),e.pixelStorei(n.UNPACK_SKIP_ROWS,rt),e.texSubImage2D(n.TEXTURE_2D,0,tt,rt,St,ft,et,Mt,C.data)}O.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,gt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut)}}function Tt(O,C,et){let Mt=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Mt=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Mt=n.TEXTURE_3D);let yt=ye(O,C),Lt=C.source;e.bindTexture(Mt,O.__webglTexture,n.TEXTURE0+et);let Nt=i.get(Lt);if(Lt.version!==Nt.__version||yt===!0){if(e.activeTexture(n.TEXTURE0+et),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ft=Ce.getPrimaries(Ce.workingColorSpace),Ht=C.colorSpace===qs?null:Ce.getPrimaries(C.colorSpace),Gt=C.colorSpace===qs||ft===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment);let xt=v(C.image,!1,s.maxTextureSize);xt=Bt(C,xt);let Ut=r.convert(C.format,C.colorSpace),Jt=r.convert(C.type),T=M(C.internalFormat,Ut,Jt,C.normalized,C.colorSpace,C.isVideoTexture);ne(Mt,C);let B,W=C.mipmaps,Y=C.isVideoTexture!==!0,tt=Nt.__version===void 0||yt===!0,rt=Lt.dataReady,St=b(C,xt);if(C.isDepthTexture)T=p(C.format===Ts,C.type),tt&&(Y?e.texStorage2D(n.TEXTURE_2D,1,T,xt.width,xt.height):e.texImage2D(n.TEXTURE_2D,0,T,xt.width,xt.height,0,Ut,Jt,null));else if(C.isDataTexture)if(W.length>0){Y&&tt&&e.texStorage2D(n.TEXTURE_2D,St,T,W[0].width,W[0].height);for(let ft=0,Ht=W.length;ft<Ht;ft++)B=W[ft],Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,B.width,B.height,Ut,Jt,B.data):e.texImage2D(n.TEXTURE_2D,ft,T,B.width,B.height,0,Ut,Jt,B.data);C.generateMipmaps=!1}else Y?(tt&&e.texStorage2D(n.TEXTURE_2D,St,T,xt.width,xt.height),rt&&Ct(C,xt,Ut,Jt)):e.texImage2D(n.TEXTURE_2D,0,T,xt.width,xt.height,0,Ut,Jt,xt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Y&&tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,T,W[0].width,W[0].height,xt.depth);for(let ft=0,Ht=W.length;ft<Ht;ft++)if(B=W[ft],C.format!==as)if(Ut!==null)if(Y){if(rt)if(C.layerUpdates.size>0){let Gt=Bp(B.width,B.height,C.format,C.type);for(let Ft of C.layerUpdates){let me=B.data.subarray(Ft*Gt/B.data.BYTES_PER_ELEMENT,(Ft+1)*Gt/B.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Ft,B.width,B.height,1,Ut,me)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,B.width,B.height,xt.depth,Ut,B.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,T,B.width,B.height,xt.depth,0,B.data,0,0);else he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Y?rt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,B.width,B.height,xt.depth,Ut,Jt,B.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,T,B.width,B.height,xt.depth,0,Ut,Jt,B.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{Y&&tt&&e.texStorage2D(n.TEXTURE_2D,St,T,W[0].width,W[0].height);for(let ft=0,Ht=W.length;ft<Ht;ft++)B=W[ft],C.format!==as?Ut!==null?Y?rt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,B.width,B.height,Ut,B.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,T,B.width,B.height,0,B.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,B.width,B.height,Ut,Jt,B.data):e.texImage2D(n.TEXTURE_2D,ft,T,B.width,B.height,0,Ut,Jt,B.data)}else if(C.isDataArrayTexture)if(Y){if(tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,St,T,xt.width,xt.height,xt.depth),rt)if(C.layerUpdates.size>0){let ft=Bp(xt.width,xt.height,C.format,C.type);for(let Ht of C.layerUpdates){let Gt=xt.data.subarray(Ht*ft/xt.data.BYTES_PER_ELEMENT,(Ht+1)*ft/xt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,xt.width,xt.height,1,Ut,Jt,Gt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,xt.width,xt.height,xt.depth,Ut,Jt,xt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,T,xt.width,xt.height,xt.depth,0,Ut,Jt,xt.data);else if(C.isData3DTexture)Y?(tt&&e.texStorage3D(n.TEXTURE_3D,St,T,xt.width,xt.height,xt.depth),rt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,xt.width,xt.height,xt.depth,Ut,Jt,xt.data)):e.texImage3D(n.TEXTURE_3D,0,T,xt.width,xt.height,xt.depth,0,Ut,Jt,xt.data);else if(C.isFramebufferTexture){if(tt)if(Y)e.texStorage2D(n.TEXTURE_2D,St,T,xt.width,xt.height);else{let ft=xt.width,Ht=xt.height;for(let Gt=0;Gt<St;Gt++)e.texImage2D(n.TEXTURE_2D,Gt,T,ft,Ht,0,Ut,Jt,null),ft>>=1,Ht>>=1}}else if(C.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ft=n.canvas;if(ft.getAttribute("content")!=="drawable"&&ft.setAttribute("content","drawable"),xt.hasAttribute("drawable")||xt.setAttribute("drawable",""),xt.parentNode!==ft){ft.appendChild(xt),d.add(C),ft.onpaint=me=>{let rn=me.changedElements;for(let wn of d)rn.includes(wn.image)&&(wn.needsUpdate=!0)},ft.requestPaint();return}let Ht;try{Ht=ft.getElementImageDefaultSize(xt)}catch(me){if(me.name!=="InvalidStateError")throw me;ft.requestPaint();return}let Gt=Math.ceil(Ht.width),Ft=Math.ceil(Ht.height);if(Gt===0||Ft===0)return;(tt||O.__width!==Gt||O.__height!==Ft)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Gt,Ft,0,n.RGBA,n.UNSIGNED_BYTE,null),O.__width=Gt,O.__height=Ft),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,xt,{width:Gt,height:Ft}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(W.length>0){if(Y&&tt){let ft=jt(W[0]);e.texStorage2D(n.TEXTURE_2D,St,T,ft.width,ft.height)}for(let ft=0,Ht=W.length;ft<Ht;ft++)B=W[ft],Y?rt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Ut,Jt,B):e.texImage2D(n.TEXTURE_2D,ft,T,Ut,Jt,B);C.generateMipmaps=!1}else if(Y){if(tt){let ft=jt(xt);e.texStorage2D(n.TEXTURE_2D,St,T,ft.width,ft.height)}rt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ut,Jt,xt)}else e.texImage2D(n.TEXTURE_2D,0,T,Ut,Jt,xt);w(C)&&C.mipmapsAutoUpdate===!0&&y(Mt),Nt.__version=Lt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Wt(O,C,et){if(C.image.length!==6)return;let Mt=ye(O,C),yt=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,O.__webglTexture,n.TEXTURE0+et);let Lt=i.get(yt);if(yt.version!==Lt.__version||Mt===!0){e.activeTexture(n.TEXTURE0+et);let Nt=Ce.getPrimaries(Ce.workingColorSpace),gt=C.colorSpace===qs?null:Ce.getPrimaries(C.colorSpace),xt=C.colorSpace===qs||Nt===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Ut=C.isCompressedTexture||C.image[0].isCompressedTexture,Jt=C.image[0]&&C.image[0].isDataTexture,T=[];for(let Ft=0;Ft<6;Ft++)!Ut&&!Jt?T[Ft]=v(C.image[Ft],!0,s.maxCubemapSize):T[Ft]=Jt?C.image[Ft].image:C.image[Ft],T[Ft]=Bt(C,T[Ft]);let B=T[0],W=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),tt=M(C.internalFormat,W,Y,C.normalized,C.colorSpace),rt=C.isVideoTexture!==!0,St=Lt.__version===void 0||Mt===!0,ft=yt.dataReady,Ht=b(C,B);ne(n.TEXTURE_CUBE_MAP,C);let Gt;if(C.isDepthTexture){if(tt=p(C.format===Ts,C.type),St)if(rt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,tt,B.width,B.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,tt,B.width,B.height,0,W,Y,null)}else if(Ut){rt&&St&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,tt,B.width,B.height);for(let Ft=0;Ft<6;Ft++){Gt=T[Ft].mipmaps;for(let me=0;me<Gt.length;me++){let rn=Gt[me];C.format!==as?W!==null?rt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me,0,0,rn.width,rn.height,W,rn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me,tt,rn.width,rn.height,0,rn.data):he("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me,0,0,rn.width,rn.height,W,Y,rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me,tt,rn.width,rn.height,0,W,Y,rn.data)}}}else{if(Gt=C.mipmaps,rt&&St){Gt.length>0&&Ht++;let Ft=jt(T[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,tt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Jt){rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,T[Ft].width,T[Ft].height,W,Y,T[Ft].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,tt,T[Ft].width,T[Ft].height,0,W,Y,T[Ft].data);for(let me=0;me<Gt.length;me++){let wn=Gt[me].image[Ft].image;rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me+1,0,0,wn.width,wn.height,W,Y,wn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me+1,tt,wn.width,wn.height,0,W,Y,wn.data)}}else{rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,W,Y,T[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,tt,W,Y,T[Ft]);for(let me=0;me<Gt.length;me++){let rn=Gt[me];rt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me+1,0,0,W,Y,rn.image[Ft]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,me+1,tt,W,Y,rn.image[Ft])}}}w(C)&&C.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),Lt.__version=yt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Pt(O,C,et,Mt,yt,Lt){let Nt=r.convert(et.format,et.colorSpace),gt=r.convert(et.type),xt=M(et.internalFormat,Nt,gt,et.normalized,et.colorSpace),Ut=i.get(C),Jt=i.get(et);if(Jt.__renderTarget=C,!Ut.__hasExternalTextures){let T=Math.max(1,C.width>>Lt),B=Math.max(1,C.height>>Lt);yt===n.TEXTURE_3D||yt===n.TEXTURE_2D_ARRAY?e.texImage3D(yt,Lt,xt,T,B,C.depth,0,Nt,gt,null):e.texImage2D(yt,Lt,xt,T,B,0,Nt,gt,null)}e.bindFramebuffer(n.FRAMEBUFFER,O),ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Mt,yt,Jt.__webglTexture,0,Yt(C)):(yt===n.TEXTURE_2D||yt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&yt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Mt,yt,Jt.__webglTexture,Lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Q(O,C,et){if(n.bindRenderbuffer(n.RENDERBUFFER,O),C.depthBuffer){let Mt=C.depthTexture,yt=Mt&&Mt.isDepthTexture?Mt.type:null,Lt=p(C.stencilBuffer,yt),Nt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(C),Lt,C.width,C.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(C),Lt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Lt,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Nt,n.RENDERBUFFER,O)}else{let Mt=C.textures;for(let yt=0;yt<Mt.length;yt++){let Lt=Mt[yt],Nt=r.convert(Lt.format,Lt.colorSpace),gt=r.convert(Lt.type),xt=M(Lt.internalFormat,Nt,gt,Lt.normalized,Lt.colorSpace);ut(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Yt(C),xt,C.width,C.height):et?n.renderbufferStorageMultisample(n.RENDERBUFFER,Yt(C),xt,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,xt,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function it(O,C,et){let Mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let yt=i.get(C.depthTexture);yt.__renderTarget=C;let Lt=Mt?C.depthTexture.image[0]:C.depthTexture.image;(!yt.__webglTexture||Lt.width!==C.width||Lt.height!==C.height)&&(Lt.width=C.width,Lt.height=C.height,C.depthTexture.needsUpdate=!0),Mt?mt(C.depthTexture,0):pt(C.depthTexture,0);let Nt=yt.__webglTexture,gt=Yt(C),xt=Mt?n.TEXTURE_CUBE_MAP_POSITIVE_X+et:n.TEXTURE_2D,Ut=C.depthTexture.format===Ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ms)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,xt,Nt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,xt,Nt,0);else if(C.depthTexture.format===Ts)ut(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ut,xt,Nt,0,gt):n.framebufferTexture2D(n.FRAMEBUFFER,Ut,xt,Nt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ot(O){let C=i.get(O),et=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let Mt=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Mt){let yt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Mt.removeEventListener("dispose",yt)};Mt.addEventListener("dispose",yt),C.__depthDisposeCallback=yt}C.__boundDepthTexture=Mt}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(et)for(let Mt=0;Mt<6;Mt++)it(C.__webglFramebuffer[Mt],O,Mt);else O.texture.mipmaps.length>0?it(C.__webglFramebuffer[0],O,0):it(C.__webglFramebuffer,O,0);else if(et){C.__webglDepthbuffer=[];for(let Mt=0;Mt<6;Mt++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Mt]),C.__webglDepthbuffer[Mt]===void 0)C.__webglDepthbuffer[Mt]=n.createRenderbuffer(),Q(C.__webglDepthbuffer[Mt],O,!1);else{let yt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=C.__webglDepthbuffer[Mt];n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Lt)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),Q(C.__webglDepthbuffer,O,!1);else{let yt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Lt=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,Lt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(O,C,et){let Mt=i.get(O);C!==void 0&&Pt(Mt.__webglFramebuffer,O,O.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),et!==void 0&&ot(O)}function It(O){let C=O.texture,et=i.get(O),Mt=i.get(C);O.addEventListener("dispose",G),D(O);let yt=O.textures,Lt=O.isWebGLCubeRenderTarget===!0,Nt=yt.length>1;if(Nt||(Mt.__webglTexture===void 0&&(Mt.__webglTexture=n.createTexture()),Mt.__version=C.version,o.memory.textures++),Lt){et.__webglFramebuffer=[];for(let gt=0;gt<6;gt++)if(C.mipmaps.length>0){et.__webglFramebuffer[gt]=[];for(let xt=0;xt<C.mipmaps.length;xt++)et.__webglFramebuffer[gt][xt]=n.createFramebuffer()}else et.__webglFramebuffer[gt]=n.createFramebuffer()}else{if(C.mipmaps.length>0){et.__webglFramebuffer=[];for(let gt=0;gt<C.mipmaps.length;gt++)et.__webglFramebuffer[gt]=n.createFramebuffer()}else et.__webglFramebuffer=n.createFramebuffer();if(Nt)for(let gt=0,xt=yt.length;gt<xt;gt++){let Ut=i.get(yt[gt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}if(O.samples>0&&ut(O)===!1){et.__webglMultisampledFramebuffer=n.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let gt=0;gt<yt.length;gt++){let xt=yt[gt];et.__webglColorRenderbuffer[gt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,et.__webglColorRenderbuffer[gt]);let Ut=r.convert(xt.format,xt.colorSpace),Jt=r.convert(xt.type),T=M(xt.internalFormat,Ut,Jt,xt.normalized,xt.colorSpace,O.isXRRenderTarget===!0),B=Yt(O);n.renderbufferStorageMultisample(n.RENDERBUFFER,B,T,O.width,O.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,et.__webglColorRenderbuffer[gt])}n.bindRenderbuffer(n.RENDERBUFFER,null),O.depthBuffer&&(et.__webglDepthRenderbuffer=n.createRenderbuffer(),Q(et.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Lt){e.bindTexture(n.TEXTURE_CUBE_MAP,Mt.__webglTexture),ne(n.TEXTURE_CUBE_MAP,C);for(let gt=0;gt<6;gt++)if(C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)Pt(et.__webglFramebuffer[gt][xt],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,xt);else Pt(et.__webglFramebuffer[gt],O,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0);w(C)?y(n.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(Nt){for(let gt=0,xt=yt.length;gt<xt;gt++){let Ut=yt[gt],Jt=i.get(Ut),T=n.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(T=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(T,Jt.__webglTexture),ne(T,Ut),Pt(et.__webglFramebuffer,O,Ut,n.COLOR_ATTACHMENT0+gt,T,0),w(Ut)&&y(T)}e.unbindTexture()}else{let gt=n.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(gt=O.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(gt,Mt.__webglTexture),ne(gt,C),C.mipmaps.length>0)for(let xt=0;xt<C.mipmaps.length;xt++)Pt(et.__webglFramebuffer[xt],O,C,n.COLOR_ATTACHMENT0,gt,xt);else Pt(et.__webglFramebuffer,O,C,n.COLOR_ATTACHMENT0,gt,0);w(C)?y(gt):C.mipmaps.length>0&&n.texParameteri(gt,n.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&ot(O)}function V(O){let C=O.textures;for(let et=0,Mt=C.length;et<Mt;et++){let yt=C[et];if(w(yt)&&yt.mipmapsAutoUpdate===!0){let Lt=E(O),Nt=i.get(yt).__webglTexture;e.bindTexture(Lt,Nt),y(Lt),e.unbindTexture()}}}let wt=[];function Ot(O){if(O.samples>0){if(ut(O)===!1){let C=O.textures,et=O.width,Mt=O.height,yt=n.COLOR_BUFFER_BIT,Lt=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Nt=i.get(O),gt=C.length>1;if(gt)for(let Ut=0;Ut<C.length;Ut++)e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let Ut=0;Ut<C.length;Ut++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(yt|=n.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(yt|=n.STENCIL_BUFFER_BIT)),gt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let Jt=i.get(C[Ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Jt,0)}n.blitFramebuffer(0,0,et,Mt,0,0,et,Mt,yt,n.NEAREST),l===!0&&(wt.length=0,wt.push(n.COLOR_ATTACHMENT0+Ut),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&wt.push(Lt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,wt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),gt)for(let Ut=0;Ut<C.length;Ut++){e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.RENDERBUFFER,Nt.__webglColorRenderbuffer[Ut]);let Jt=i.get(C[Ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Nt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ut,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&l){let C=O.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function Yt(O){return Math.min(s.maxSamples,O.samples)}function ut(O){let C=i.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function le(O){let C=o.render.frame;h.get(O)!==C&&(h.set(O,C),O.update())}function Bt(O,C){let et=O.colorSpace,Mt=O.format,yt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||et!==ml&&et!==qs&&(Ce.getTransfer(et)===Ve?(Mt!==as||yt!==Ti)&&he("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):fe("WebGLTextures: Unsupported texture color space:",et)),C}function jt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=nt,this.resetTextureUnits=X,this.getTextureUnits=L,this.setTextureUnits=J,this.setTexture2D=pt,this.setTexture2DArray=lt,this.setTexture3D=At,this.setTextureCube=mt,this.rebindTextures=vt,this.setupRenderTarget=It,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=ot,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=ut,this.dispose=z}function aT(n,t){function e(i,s=qs){let r,o=Ce.getTransfer(s);if(i===Ti)return n.UNSIGNED_BYTE;if(i===Su)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Eu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bp)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sp)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vp)return n.BYTE;if(i===Mp)return n.SHORT;if(i===ma)return n.UNSIGNED_SHORT;if(i===bu)return n.INT;if(i===os)return n.UNSIGNED_INT;if(i===mi)return n.FLOAT;if(i===Fn)return n.HALF_FLOAT;if(i===Ep)return n.ALPHA;if(i===wp)return n.RGB;if(i===as)return n.RGBA;if(i===Ms)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===wu)return n.RED;if(i===Tu)return n.RED_INTEGER;if(i===Pr)return n.RG;if(i===Au)return n.RG_INTEGER;if(i===Ru)return n.RGBA_INTEGER;if(i===Ql||i===tc||i===ec||i===nc)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ql)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ec)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ql)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===tc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ec)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cu||i===Iu||i===Pu||i===Lu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Cu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Iu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Du||i===Nu||i===Uu||i===Fu||i===Ou||i===ic||i===Bu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Du||i===Nu)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Uu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fu)return r.COMPRESSED_R11_EAC;if(i===Ou)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ic)return r.COMPRESSED_RG11_EAC;if(i===Bu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ku||i===zu||i===Hu||i===Gu||i===Vu||i===Wu||i===Xu||i===$u||i===qu||i===Yu||i===Zu||i===Ju||i===Ku||i===ju)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ku)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Hu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Gu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$u)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zu)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ju)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ku)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ju)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qu||i===tf||i===ef)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Qu)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===tf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ef)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nf||i===sf||i===sc||i===rf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===nf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===sf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var lT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cT=`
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

}`,Yp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new wl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:lT,fragmentShader:cT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new se(new Ei(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zp=class extends bs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,m=null,_=typeof XRWebGLBinding<"u",g=new Yp,x={},v=e.getContextAttributes(),w=null,y=null,E=[],M=[],p=new _t,b=null,D=null,R=new fi;R.viewport=new en;let N=new fi;N.viewport=new en;let G=[R,N],A=new vu,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=E[Z];return pt===void 0&&(pt=new ea,E[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=E[Z];return pt===void 0&&(pt=new ea,E[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=E[Z];return pt===void 0&&(pt=new ea,E[Z]=pt),pt.getHandSpace()};function q(Z){let pt=M.indexOf(Z.inputSource);if(pt===-1)return;let lt=E[pt];lt!==void 0&&(lt.update(Z.inputSource,Z.frame,c||o),lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function F(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",H);for(let Z=0;Z<E.length;Z++){let pt=M[Z];pt!==null&&(M[Z]=null,E[Z].disconnect(pt))}I=null,z=null,g.reset();for(let Z in x)delete x[Z];if(t.setRenderTarget(w),u=null,f=null,d=null,s=null,y=null,nt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(p.width,p.height,!1),D!==null){let Z=D.camera;Z.fov=D.fov,Z.zoom=D.zoom,Z.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,i.isPresenting===!0&&he("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",F),s.addEventListener("inputsourceschange",H),v.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(p),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,At=null,mt=null;v.depth&&(mt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=v.stencil?Ts:Ms,At=v.stencil?oo:os);let bt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new bn(f.textureWidth,f.textureHeight,{format:as,type:Ti,depthTexture:new Vs(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let lt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new bn(u.framebufferWidth,u.framebufferHeight,{format:as,type:Ti,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(Z){for(let pt=0;pt<Z.removed.length;pt++){let lt=Z.removed[pt],At=M.indexOf(lt);At>=0&&(M[At]=null,E[At].disconnect(lt))}for(let pt=0;pt<Z.added.length;pt++){let lt=Z.added[pt],At=M.indexOf(lt);if(At===-1){for(let bt=0;bt<E.length;bt++)if(bt>=M.length){M.push(lt),At=bt;break}else if(M[bt]===null){M[bt]=lt,At=bt;break}if(At===-1)break}let mt=E[At];mt&&mt.connect(lt)}}function U(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,lt=Z.far;g.texture!==null&&(g.depthNear>0&&(pt=g.depthNear),g.depthFar>0&&(lt=g.depthFar)),A.near=N.near=R.near=pt,A.far=N.far=R.far=lt,(I!==A.near||z!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),I=A.near,z=A.far),A.layers.mask=Z.layers.mask|6,R.layers.mask=A.layers.mask&-5,N.layers.mask=A.layers.mask&-3;let At=Z.parent,mt=A.cameras;U(A,At);for(let bt=0;bt<mt.length;bt++)U(mt[bt],At);A.projectionMatrix.copy(R.projectionMatrix),A.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Z.isPerspectiveCamera&&(D={camera:Z,fov:Z.fov,zoom:Z.zoom}),X(Z,A,At)};function X(Z,pt,lt){lt===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Qo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Z){return x[Z]};let L=null;function J(Z,pt){if(h=pt.getViewerPose(c||o),m=pt,h!==null){let lt=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let At=!1;lt.length!==A.cameras.length&&(A.cameras.length=0,At=!0);for(let qt=0;qt<lt.length;qt++){let ne=lt[qt],ye=null;if(u!==null)ye=u.getViewport(ne);else{let Ct=d.getViewSubImage(f,ne);ye=Ct.viewport,qt===0&&(t.setRenderTargetTextures(y,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(y))}let ht=G[qt];ht===void 0&&(ht=new fi,ht.layers.enable(qt),ht.viewport=new en,G[qt]=ht),ht.matrix.fromArray(ne.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(ne.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ye.x,ye.y,ye.width,ye.height),qt===0&&(A.matrix.copy(ht.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),At===!0&&A.cameras.push(ht)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let qt=d.getDepthInformation(lt[0]);qt&&qt.isValid&&qt.texture&&g.init(qt,s.renderState)}if(mt&&mt.includes("camera-access")&&_){t.state.unbindTexture(),d=i.getBinding();for(let qt=0;qt<lt.length;qt++){let ne=lt[qt].camera;if(ne){let ye=x[ne];ye||(ye=new wl,x[ne]=ye);let ht=d.getCameraImage(ne);ye.sourceTexture=ht}}}}for(let lt=0;lt<E.length;lt++){let At=M[lt],mt=E[lt];At!==null&&mt!==void 0&&mt.update(At,pt,c||o)}L&&L(Z,pt),pt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:pt}),m=null}let nt=new kx;nt.setAnimationLoop(J),this.setAnimationLoop=function(Z){L=Z},this.dispose=function(){}}},hT=new ze,Zx=new _e;Zx.set(-1,0,0,0,1,0,0,0,1);function uT(n,t){function e(g,x){g.matrixAutoUpdate===!0&&g.updateMatrix(),x.value.copy(g.matrix)}function i(g,x){x.color.getRGB(g.fogColor.value,Up(n)),x.isFog?(g.fogNear.value=x.near,g.fogFar.value=x.far):x.isFogExp2&&(g.fogDensity.value=x.density)}function s(g,x,v,w,y){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(g,x):x.isMeshLambertMaterial?(r(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(g,x),d(g,x)):x.isMeshPhongMaterial?(r(g,x),h(g,x),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(g,x),f(g,x),x.isMeshPhysicalMaterial&&u(g,x,y)):x.isMeshMatcapMaterial?(r(g,x),m(g,x)):x.isMeshDepthMaterial?r(g,x):x.isMeshDistanceMaterial?(r(g,x),_(g,x)):x.isMeshNormalMaterial?r(g,x):x.isLineBasicMaterial?(o(g,x),x.isLineDashedMaterial&&a(g,x)):x.isPointsMaterial?l(g,x,v,w):x.isSpriteMaterial?c(g,x):x.isShadowMaterial?(g.color.value.copy(x.color),g.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(g,x){g.opacity.value=x.opacity,x.color&&g.diffuse.value.copy(x.color),x.emissive&&g.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.bumpMap&&(g.bumpMap.value=x.bumpMap,e(x.bumpMap,g.bumpMapTransform),g.bumpScale.value=x.bumpScale,x.side===Un&&(g.bumpScale.value*=-1)),x.normalMap&&(g.normalMap.value=x.normalMap,e(x.normalMap,g.normalMapTransform),g.normalScale.value.copy(x.normalScale),x.side===Un&&g.normalScale.value.negate()),x.displacementMap&&(g.displacementMap.value=x.displacementMap,e(x.displacementMap,g.displacementMapTransform),g.displacementScale.value=x.displacementScale,g.displacementBias.value=x.displacementBias),x.emissiveMap&&(g.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,g.emissiveMapTransform)),x.specularMap&&(g.specularMap.value=x.specularMap,e(x.specularMap,g.specularMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest);let v=t.get(x),w=v.envMap,y=v.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(hT.makeRotationFromEuler(y)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Zx),g.reflectivity.value=x.reflectivity,g.ior.value=x.ior,g.refractionRatio.value=x.refractionRatio),x.lightMap&&(g.lightMap.value=x.lightMap,g.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,g.lightMapTransform)),x.aoMap&&(g.aoMap.value=x.aoMap,g.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,g.aoMapTransform))}function o(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform))}function a(g,x){g.dashSize.value=x.dashSize,g.totalSize.value=x.dashSize+x.gapSize,g.scale.value=x.scale}function l(g,x,v,w){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.size.value=x.size*v,g.scale.value=w*.5,x.map&&(g.map.value=x.map,e(x.map,g.uvTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function c(g,x){g.diffuse.value.copy(x.color),g.opacity.value=x.opacity,g.rotation.value=x.rotation,x.map&&(g.map.value=x.map,e(x.map,g.mapTransform)),x.alphaMap&&(g.alphaMap.value=x.alphaMap,e(x.alphaMap,g.alphaMapTransform)),x.alphaTest>0&&(g.alphaTest.value=x.alphaTest)}function h(g,x){g.specular.value.copy(x.specular),g.shininess.value=Math.max(x.shininess,1e-4)}function d(g,x){x.gradientMap&&(g.gradientMap.value=x.gradientMap)}function f(g,x){g.metalness.value=x.metalness,x.metalnessMap&&(g.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,g.metalnessMapTransform)),g.roughness.value=x.roughness,x.roughnessMap&&(g.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,g.roughnessMapTransform)),x.envMap&&(g.envMapIntensity.value=x.envMapIntensity)}function u(g,x,v){g.ior.value=x.ior,x.diffuseRoughness>0&&(g.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),x.sheen>0&&(g.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),g.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(g.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,g.sheenColorMapTransform)),x.sheenRoughnessMap&&(g.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,g.sheenRoughnessMapTransform))),x.clearcoat>0&&(g.clearcoat.value=x.clearcoat,g.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(g.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,g.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(g.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Un&&g.clearcoatNormalScale.value.negate())),x.dispersion>0&&(g.dispersion.value=x.dispersion),x.retroreflectivity>0&&(g.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(g.iridescence.value=x.iridescence,g.iridescenceIOR.value=x.iridescenceIOR,g.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(g.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,g.iridescenceMapTransform)),x.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),x.transmission>0&&(g.transmission.value=x.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(g.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,g.transmissionMapTransform)),g.thickness.value=x.thickness,x.thicknessMap&&(g.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=x.attenuationDistance,g.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(g.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(g.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=x.specularIntensity,g.specularColor.value.copy(x.specularColor),x.specularColorMap&&(g.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,g.specularColorMapTransform)),x.specularIntensityMap&&(g.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,x){x.matcap&&(g.matcap.value=x.matcap)}function _(g,x){let v=t.get(x).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function fT(n,t,e,i){let s={},r={};function o(v,w){let y=w.program;i.uniformBlockBinding(v,y,s[v.id])}function a(v,w){let y=s[v.id];y===void 0&&(m(v),y=l(v),s[v.id]=y,v.addEventListener("dispose",g));let E=w.program;i.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=n.createBuffer(),y=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,y,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],y=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,p=y.length;M<p;M++){let b=y[M];if(Array.isArray(b))for(let D=0,R=b.length;D<R;D++)h(b[D],M,D,E);else h(b,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,y,E){if(f(v,w,y,E)===!0){let M=v.__offset,p=v.value;if(Array.isArray(p)){let b=0;for(let D=0;D<p.length;D++){let R=p[D],N=_(R,!0);d(R,v.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,w,y){typeof v=="number"||typeof v=="boolean"?w[y]=v:v.isMatrix3?(w[y]=v.elements[0],w[y+1]=v.elements[1],w[y+2]=v.elements[2],w[y+3]=0,w[y+4]=v.elements[3],w[y+5]=v.elements[4],w[y+6]=v.elements[5],w[y+7]=0,w[y+8]=v.elements[6],w[y+9]=v.elements[7],w[y+10]=v.elements[8],w[y+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-y),y):v.toArray(w,y)}function f(v,w,y,E){let M=v.value,p=w+"_"+y;if(Array.isArray(M)){E[p]===void 0&&(E[p]=[]);let b=E[p],D=!1;for(let R=0;R<M.length;R++)u(M[R],b,R)===!0&&(D=!0);return D}return u(M,E,p)}function u(v,w,y){if(w[y]===void 0)return typeof v=="number"||typeof v=="boolean"?w[y]=v:ArrayBuffer.isView(v)?w[y]=v.slice():w[y]=v.clone(),!0;{let E=w[y];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function m(v){let w=v.uniforms,y=0,E=16;for(let p=0,b=w.length;p<b;p++){let D=Array.isArray(w[p])?w[p]:[w[p]];for(let R=0,N=D.length;R<N;R++){let G=D[R],A=Array.isArray(G.value)?G.value:[G.value],I=Array.isArray(w[p])||Array.isArray(G.value),z=y;for(let F=0,H=A.length;F<H;F++){let U=A[F],X=_(U,I),L=y%E,J=L%X.boundary,nt=L+J;y+=J,nt!==0&&E-nt<X.storage&&(y+=E-nt),F===0&&(z=y),y+=X.storage}let q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new q((y-z)/Float32Array.BYTES_PER_ELEMENT),G.__offset=z}}let M=y%E;return M>0&&(y+=E-M),v.__size=y,v.__cache={},this}function _(v,w){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?he("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):he("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(v){let w=v.target;w.removeEventListener("dispose",g),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var dT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function pT(){return As===null&&(As=new bl(dT,16,16,Pr,Fn),As.name="DFG_LUT",As.minFilter=di,As.magFilter=di,As.wrapS=ys,As.wrapT=ys,As.generateMipmaps=!1,As.needsUpdate=!0),As}var uf=class{constructor(t={}){let{canvas:e=ox(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ti}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let _=u,g=new Set([Ru,Au,Tu]),x=new Set([Ti,os,ma,oo,Su,Eu]),v=new Uint32Array(4),w=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,p=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,G=null,A=null,I=null,z=null;this._outputColorSpace=An;let q=0,F=0,H=null,U=-1,X=null,L=new en,J=new en,nt=null,Z=new Et(0),pt=0,lt=e.width,At=e.height,mt=1,bt=null,Qt=null,qt=new en(0,0,lt,At),ne=new en(0,0,lt,At),ye=!1,ht=new vr,Ct=new jh,Tt=!1,Wt=!1,Pt=new ze,Q=new $,it=new en,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function It(){return H===null?mt:1}let V=i;function wt(P,j){return e.getContext(P,j)}let Ot,Yt,ut,le,Bt,jt,O,C,et,Mt,yt,Lt,Nt,gt,xt,Ut,Jt,T,B,W,Y,tt,rt;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),V===null){let j="webgl2";if(V=wt(j,P),V===null)throw wt(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(P){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),fe("WebGLRenderer: "+P.message),P}function St(){Ot=new wE(V),Ot.init(),Y=new aT(V,Ot),Yt=new pE(V,Ot,t,Y),ut=new rT(V,Ot),Yt.reversedDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),A=V.createFramebuffer(),I=V.createFramebuffer(),z=V.createFramebuffer(),le=new RE(V),Bt=new Xw,jt=new oT(V,Ot,ut,Bt,Yt,Y,le),O=new EE(R),C=new AM(V),tt=new fE(V,C),et=new TE(V,C,le,tt),Mt=new IE(V,et,C,tt,le),T=new CE(V,Yt,jt),xt=new mE(Bt),yt=new Ww(R,O,Ot,Yt,tt,xt),Lt=new uT(R,Bt),Nt=new qw,gt=new Qw(Ot),Jt=new uE(R,O,ut,Mt,m,l),Ut=new sT(R,Mt,Yt),rt=new fT(V,le,Yt,ut),B=new dE(V,Ot,le),W=new AE(V,Ot,le),le.programs=yt.programs,R.capabilities=Yt,R.extensions=Ot,R.properties=Bt,R.renderLists=Nt,R.shadowMap=Ut,R.state=ut,R.info=le}_!==Ti&&(D=new LE(_,e.width,e.height,a,s,r));let ft=new Zp(R,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let P=Ot.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ot.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return mt},this.setPixelRatio=function(P){P===void 0||P===mt||(mt=P,this.setSize(lt,At,!1))},this.getSize=function(P){return P.set(lt,At)},this.setSize=function(P,j,ct=!0){if(ft.isPresenting){he("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=P,At=j,e.width=Math.floor(P*mt),e.height=Math.floor(j*mt),ct===!0&&(e.style.width=P+"px",e.style.height=j+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.getDrawingBufferSize=function(P){return P.set(lt*mt,At*mt).floor()},this.setDrawingBufferSize=function(P,j,ct){lt=P,At=j,mt=ct,e.width=Math.floor(P*ct),e.height=Math.floor(j*ct),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,P,j)},this.setEffects=function(P){if(_===Ti){fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let j=0;j<P.length;j++)if(P[j].isOutputPass===!0){he("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(qt)},this.setViewport=function(P,j,ct,st){P.isVector4?qt.set(P.x,P.y,P.z,P.w):qt.set(P,j,ct,st),ut.viewport(L.copy(qt).multiplyScalar(It()).round())},this.getScissor=function(P){return P.copy(ne)},this.setScissor=function(P,j,ct,st){P.isVector4?ne.set(P.x,P.y,P.z,P.w):ne.set(P,j,ct,st),ut.scissor(J.copy(ne).multiplyScalar(It()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(P){ut.setScissorTest(ye=P)},this.setOpaqueSort=function(P){bt=P},this.setTransparentSort=function(P){Qt=P},this.getClearColor=function(P){return P.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor(...arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha(...arguments)},this.clear=function(P=!0,j=!0,ct=!0){let st=0;if(P){let at=!1;if(H!==null){let kt=H.texture.format;at=g.has(kt)}if(at){let kt=H.texture.type,te=x.has(kt),zt=Jt.getClearColor(),$t=Jt.getClearAlpha(),ce=zt.r,ge=zt.g,Le=zt.b;te?(v[0]=ce,v[1]=ge,v[2]=Le,v[3]=$t,V.clearBufferuiv(V.COLOR,0,v)):(w[0]=ce,w[1]=ge,w[2]=Le,w[3]=$t,V.clearBufferiv(V.COLOR,0,w))}else st|=V.COLOR_BUFFER_BIT}j&&(st|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(st|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),st!==0&&V.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),G=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),D!==null&&D.dispose(),Jt.dispose(),Nt.dispose(),gt.dispose(),jt.dispose(),Bt.dispose(),O.dispose(),Mt.dispose(),et.dispose(),tt.dispose(),rt.dispose(),yt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",xe),ft.removeEventListener("sessionend",on),Xe.stop()};function Ht(P){P.preventDefault(),_l("WebGLRenderer: Context Lost."),N=!0}function Gt(){_l("WebGLRenderer: Context Restored."),N=!1;let P=le.autoReset,j=Ut.enabled,ct=Ut.autoUpdate,st=Ut.needsUpdate,at=Ut.type;St(),le.autoReset=P,Ut.enabled=j,Ut.autoUpdate=ct,Ut.needsUpdate=st,Ut.type=at}function Ft(P){fe("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function me(P){let j=P.target;j.removeEventListener("dispose",me),rn(j)}function rn(P){wn(P),Bt.remove(P)}function wn(P){let j=Bt.get(P).programs;j!==void 0&&(j.forEach(function(ct){yt.releaseProgram(ct)}),(P.isShaderMaterial||P.isNodeMaterial)&&yt.releaseShaderCache(P))}this.renderBufferDirect=function(P,j,ct,st,at,kt){j===null&&(j=ot);let te=at.isMesh&&at.matrixWorld.determinantAffine()<0,zt=Yv(P,j,ct,st,at);ut.setMaterial(st,te);let $t=ct.index,ce=1;if(st.wireframe===!0){if($t=et.getWireframeAttribute(ct),$t===void 0)return;ce=2}let ge=ct.drawRange,Le=ct.attributes.position,ie=ge.start*ce,Re=(ge.start+ge.count)*ce;kt!==null&&(ie=Math.max(ie,kt.start*ce),Re=Math.min(Re,(kt.start+kt.count)*ce)),$t!==null?(ie=Math.max(ie,0),Re=Math.min(Re,$t.count)):Le!=null&&(ie=Math.max(ie,0),Re=Math.min(Re,Le.count));let vn=Re-ie;if(vn<0||vn===1/0)return;tt.setup(at,st,zt,ct,$t);let an,tn=B;if($t!==null&&(an=C.get($t),tn=W,tn.setIndex(an)),at.isMesh)st.wireframe===!0?(ut.setLineWidth(st.wireframeLinewidth*It()),tn.setMode(V.LINES)):tn.setMode(V.TRIANGLES);else if(at.isLine){let ei=st.linewidth;ei===void 0&&(ei=1),ut.setLineWidth(ei*It()),at.isLineSegments?tn.setMode(V.LINES):at.isLineLoop?tn.setMode(V.LINE_LOOP):tn.setMode(V.LINE_STRIP)}else at.isPoints?tn.setMode(V.POINTS):at.isSprite&&tn.setMode(V.TRIANGLES);if(at.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))tn.renderMultiDraw(at._multiDrawStarts,at._multiDrawCounts,at._multiDrawCount);else{let ei=at._multiDrawStarts,ee=at._multiDrawCounts,hi=at._multiDrawCount,$e=$t?C.get($t).bytesPerElement:1,Gr=Bt.get(st).currentProgram.getUniforms();for(let ni=0;ni<hi;ni++)Gr.setValue(V,"_gl_DrawID",ni),tn.render(ei[ni]/$e,ee[ni])}else if(at.isInstancedMesh)tn.renderInstances(ie,vn,at.count);else if(ct.isInstancedBufferGeometry){let ei=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,ee=Math.min(ct.instanceCount,ei);tn.renderInstances(ie,vn,ee)}else tn.render(ie,vn)};function dr(P,j,ct,st){G!==null&&P.isNodeMaterial&&G.setObject(st,P),Tt===!0&&xt.setState(P,ct,!1),P.transparent===!0&&P.side===Oe&&P.forceSinglePass===!1?(P.side=Un,P.needsUpdate=!0,Us(P,j,st),P.side=Rr,P.needsUpdate=!0,Us(P,j,st),P.side=Oe):Us(P,j,st)}this.compile=function(P,j,ct=null){ct===null&&(ct=P),G!==null&&G.renderStart(P,j,ct),M=gt.get(ct),M.init(j),b.push(M),ct.traverseVisible(function(at){at.isLight&&at.layers.test(j.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),P!==ct&&P.traverseVisible(function(at){at.isLight&&at.layers.test(j.layers)&&(M.pushLight(at),at.castShadow&&M.pushShadow(at))}),M.setupLights(),G!==null&&G.updateLights(M.state.lightsArray),Wt=this.localClippingEnabled,Tt=xt.init(this.clippingPlanes,Wt),Tt===!0&&xt.setGlobalState(this.clippingPlanes,j),G!==null&&Ut.render(M.state.shadowsArray,ct,j);let st=new Set;return P.traverse(function(at){if(!(at.isMesh||at.isPoints||at.isLine||at.isSprite))return;let kt=at.material;if(kt)if(Array.isArray(kt))for(let te=0;te<kt.length;te++){let zt=kt[te];dr(zt,ct,j,at),st.add(zt)}else dr(kt,ct,j,at),st.add(kt)}),M=b.pop(),G!==null&&G.renderEnd(),st},this.compileAsync=function(P,j,ct=null){let st=this.compile(P,j,ct);return new Promise(at=>{function kt(){if(st.forEach(function(te){let $t=Bt.get(te).currentProgram;($t===void 0||$t.isReady())&&st.delete(te)}),st.size===0){at(P);return}setTimeout(kt,10)}Ot.get("KHR_parallel_shader_compile")!==null?kt():setTimeout(kt,10)})};let Xi=null;function ve(P){Xi&&Xi(P)}function xe(){Xe.stop()}function on(){Xe.start()}let Xe=new kx;Xe.setAnimationLoop(ve),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(P){Xi=P,ft.setAnimationLoop(P),P===null?Xe.stop():Xe.start()},ft.addEventListener("sessionstart",xe),ft.addEventListener("sessionend",on),this.render=function(P,j){if(j!==void 0&&j.isCamera!==!0){fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;G!==null&&G.renderStart(P,j);let ct=ft.enabled===!0&&ft.isPresenting===!0,st=D!==null&&(H===null||ct)&&D.begin(R,H);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(j),j=ft.getCamera()),P.isScene===!0&&P.onBeforeRender(R,P,j,H),M=gt.get(P,b.length),M.init(j),M.state.textureUnits=jt.getTextureUnits(),b.push(M),Pt.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),j.isArrayCamera?Ct.setFromArrayCamera(j):ht.setFromProjectionMatrix(Pt,qi,j.reversedDepth),Wt=this.localClippingEnabled,Tt=xt.init(this.clippingPlanes,Wt),E=Nt.get(P,p.length),E.init(),p.push(E),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let te=R.xr.getDepthSensingMesh();te!==null&&_n(te,j,-1/0,R.sortObjects)}_n(P,j,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(M.state.lightsArray),R.sortObjects===!0&&E.sort(bt,Qt),vt=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,vt&&Jt.addToRenderList(E,P),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&xt.beginShadows();let at=M.state.shadowsArray;if(Ut.render(at,P,j),Tt===!0&&xt.endShadows(),(st&&D.hasRenderPass())===!1){let te=E.opaque,zt=E.transmissive;if(M.setupLights(),j.isArrayCamera){let $t=j.cameras;if(zt.length>0)for(let ce=0,ge=$t.length;ce<ge;ce++){let Le=$t[ce];Pn(te,zt,P,Le)}vt&&Jt.render(P);for(let ce=0,ge=$t.length;ce<ge;ce++){let Le=$t[ce];yn(E,P,Le,Le.viewport)}}else zt.length>0&&Pn(te,zt,P,j),vt&&Jt.render(P),yn(E,P,j)}H!==null&&F===0&&(jt.updateMultisampleRenderTarget(H),jt.updateRenderTargetMipmap(H)),st&&D.end(R),P.isScene===!0&&P.onAfterRender(R,P,j),tt.resetDefaultState(),U=-1,X=null,b.pop(),b.length>0?(M=b[b.length-1],jt.setTextureUnits(M.state.textureUnits),Tt===!0&&xt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,p.pop(),p.length>0?E=p[p.length-1]:E=null,G!==null&&G.renderEnd()};function _n(P,j,ct,st){if(P.visible===!1)return;if(P.layers.test(j.layers)){if(P.isGroup)ct=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(j);else if(P.isLight)M.pushLight(P),P.castShadow&&M.pushShadow(P);else if(P.isSprite){let te=j.isArrayCamera?Ct:ht;if(!P.frustumCulled||P.intersectsFrustum(te)){st&&it.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Pt);let zt=Mt.update(P),$t=P.material;$t.visible&&E.push(P,zt,$t,ct,it.z,null,j)}}else if(P.isMesh||P.isLine||P.isPoints){let te=j.isArrayCamera?Ct:ht;if(!P.frustumCulled||P.intersectsFrustum(te)){let zt=Mt.update(P),$t=P.material;if(st&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),it.copy(P.boundingSphere.center)):(zt.boundingSphere===null&&zt.computeBoundingSphere(),it.copy(zt.boundingSphere.center)),it.applyMatrix4(P.matrixWorld).applyMatrix4(Pt)),Array.isArray($t)){let ce=zt.groups;for(let ge=0,Le=ce.length;ge<Le;ge++){let ie=ce[ge],Re=$t[ie.materialIndex];Re&&Re.visible&&E.push(P,zt,Re,ct,it.z,ie,j)}}else $t.visible&&E.push(P,zt,$t,ct,it.z,null,j)}}}let kt=P.children;for(let te=0,zt=kt.length;te<zt;te++)_n(kt[te],j,ct,st)}function yn(P,j,ct,st){let{opaque:at,transmissive:kt,transparent:te}=P;M.setupLightsView(ct),Tt===!0&&xt.setGlobalState(R.clippingPlanes,ct),st&&ut.viewport(L.copy(st)),at.length>0&&Ii(at,j,ct),kt.length>0&&Ii(kt,j,ct),te.length>0&&Ii(te,j,ct),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Pn(P,j,ct,st){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[st.id]===void 0){let ie=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[st.id]=new bn(1,1,{generateMipmaps:!0,type:ie?Fn:Ti,minFilter:ro,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ce.workingColorSpace})}let kt=M.state.transmissionRenderTarget[st.id],te=st.viewport||L;kt.setSize(te.z*R.transmissionResolutionScale,te.w*R.transmissionResolutionScale);let zt=R.getRenderTarget(),$t=R.getActiveCubeFace(),ce=R.getActiveMipmapLevel();R.setRenderTarget(kt),R.getClearColor(Z),pt=R.getClearAlpha(),pt<1&&R.setClearColor(16777215,.5),R.clear(),vt&&Jt.render(ct);let ge=R.toneMapping;R.toneMapping=ws;let Le=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),M.setupLightsView(st),Tt===!0&&xt.setGlobalState(R.clippingPlanes,st),Ii(P,ct,st),jt.updateMultisampleRenderTarget(kt),jt.updateRenderTargetMipmap(kt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let Re=0,vn=j.length;Re<vn;Re++){let an=j[Re],{object:tn,geometry:ei,material:ee,group:hi}=an;if(ee.side===Oe&&tn.layers.test(st.layers)){let $e=ee.side;ee.side=Un,ee.needsUpdate=!0,Vn(tn,ct,st,ei,ee,hi),ee.side=$e,ee.needsUpdate=!0,ie=!0}}ie===!0&&(jt.updateMultisampleRenderTarget(kt),jt.updateRenderTargetMipmap(kt))}R.setRenderTarget(zt,$t,ce),R.setClearColor(Z,pt),Le!==void 0&&(st.viewport=Le),R.toneMapping=ge}function Ii(P,j,ct){let st=j.isScene===!0?j.overrideMaterial:null;for(let at=0,kt=P.length;at<kt;at++){let te=P[at],{object:zt,geometry:$t,group:ce}=te,ge=te.material;ge.allowOverride===!0&&st!==null&&(ge=st),zt.layers.test(ct.layers)&&Vn(zt,j,ct,$t,ge,ce)}}function Vn(P,j,ct,st,at,kt){G!==null&&at.isNodeMaterial&&G.setObject(P,at),P.onBeforeRender(R,j,ct,st,at,kt),P.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),at.onBeforeRender(R,j,ct,st,P,kt),at.transparent===!0&&at.side===Oe&&at.forceSinglePass===!1?(at.side=Un,at.needsUpdate=!0,R.renderBufferDirect(ct,j,st,at,P,kt),at.side=Rr,at.needsUpdate=!0,R.renderBufferDirect(ct,j,st,at,P,kt),at.side=Oe):R.renderBufferDirect(ct,j,st,at,P,kt),P.onAfterRender(R,j,ct,st,at,kt)}function ms(P){let j=0;for(let ct of P)ct.texture!==null&&j++;return j}function Us(P,j,ct){j.isScene!==!0&&(j=ot);let st=Bt.get(P),at=M.state.lights,kt=M.state.shadowsArray,te=at.state.version,zt=yt.getParameters(P,at.state,kt,j,ct,M.state.lightProbeGridArray),$t=yt.getProgramCacheKey(zt),ce=st.programs;st.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?j.environment:null,st.fog=j.fog;let ge=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;st.envMap=O.get(P.envMap||st.environment,ge),st.envMapRotation=st.environment!==null&&P.envMap===null?j.environmentRotation:P.envMapRotation,ce===void 0&&(P.addEventListener("dispose",me),ce=new Map,st.programs=ce,st.programVariants=new Map);let Le=ce.get($t);if(Le!==void 0){if(st.currentProgram===Le&&st.lightsStateVersion===te)return U0(P,zt),Le}else zt.uniforms=yt.getUniforms(P),G!==null&&P.isNodeMaterial&&G.build(P,ct,zt),P.onBeforeCompile(zt,R),Le=yt.acquireProgram(zt,$t),ce.set($t,Le),st.uniforms=zt.uniforms;let ie=st.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(ie.clippingPlanes=xt.uniform),U0(P,zt),st.needsLights=Jv(P),st.lightsStateVersion=te,st.needsLights&&(ie.ambientLightColor.value=at.state.ambient,ie.sunLights.value=at.state.sun,ie.sunLightShadows.value=at.state.sunShadow,ie.directionalLights.value=at.state.directional,ie.directionalLightShadows.value=at.state.directionalShadow,ie.spotLights.value=at.state.spot,ie.spotLightShadows.value=at.state.spotShadow,ie.rectAreaLights.value=at.state.rectArea,ie.ltc_1.value=at.state.rectAreaLTC1,ie.ltc_2.value=at.state.rectAreaLTC2,ie.pointLights.value=at.state.point,ie.pointLightShadows.value=at.state.pointShadow,ie.hemisphereLights.value=at.state.hemi,ie.sunShadowMatrix.value=at.state.sunShadowMatrix,ie.sunShadowCascade.value=at.state.sunShadowCascade,ie.directionalShadowMatrix.value=at.state.directionalShadowMatrix,ie.spotLightMatrix.value=at.state.spotLightMatrix,ie.spotLightMap.value=at.state.spotLightMap,ie.pointShadowMatrix.value=at.state.pointShadowMatrix),st.numLightProbeGrids=ms(M.state.lightProbeGridArray),st.currentProgram=Le,st.uniformsList=null,Le}function Ad(P,j,ct,st,at){let kt=Bt.get(P),te=kt.currentProgram.id+","+st+","+at,zt=kt.programVariants.get(te);return zt===void 0?(zt=Us(P,j,ct),kt.programVariants.set(te,zt)):(kt.currentProgram=zt,kt.uniformsList=null,kt.outputColorSpace=st,kt.toneMapping=at),zt}function N0(P){if(P.uniformsList===null){let j=P.currentProgram.getUniforms();P.uniformsList=_a.seqWithValue(j.seq,P.uniforms)}return P.uniformsList}function U0(P,j){let ct=Bt.get(P);ct.outputColorSpace=j.outputColorSpace,ct.batching=j.batching,ct.batchingColor=j.batchingColor,ct.instancing=j.instancing,ct.instancingColor=j.instancingColor,ct.instancingMorph=j.instancingMorph,ct.skinning=j.skinning,ct.morphTargets=j.morphTargets,ct.morphNormals=j.morphNormals,ct.morphColors=j.morphColors,ct.morphTargetsCount=j.morphTargetsCount,ct.numClippingPlanes=j.numClippingPlanes,ct.numIntersection=j.numClipIntersection,ct.vertexAlphas=j.vertexAlphas,ct.vertexTangents=j.vertexTangents,ct.toneMapping=j.toneMapping}function Yv(P,j,ct,st,at){j.isScene!==!0&&(j=ot),jt.resetTextureUnits();let kt=j.fog,te=st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial?j.environment:null,zt=H===null?R.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:Ce.workingColorSpace,$t=st.isMeshStandardMaterial||st.isMeshLambertMaterial&&!st.envMap||st.isMeshPhongMaterial&&!st.envMap,ce=O.get(st.envMap||te,$t),ge=st.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Le=!!ct.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),ie=!!ct.morphAttributes.position,Re=!!ct.morphAttributes.normal,vn=!!ct.morphAttributes.color,an=ws;st.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(an=R.toneMapping);let tn=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ei=tn!==void 0?tn.length:0,ee=Bt.get(st),hi=M.state.lights;if(Tt===!0&&(Wt===!0||P!==X)){let ln=P===X&&st.id===U;xt.setState(st,P,ln)}let $e=!1,Gr=!1;st.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==hi.state.version||at.isBatchedMesh&&ee.batching===!1||!at.isBatchedMesh&&ee.batching===!0||at.isBatchedMesh&&ee.batchingColor===!0&&at._colorsTexture===null||at.isBatchedMesh&&ee.batchingColor===!1&&at._colorsTexture!==null||at.isInstancedMesh&&ee.instancing===!1||!at.isInstancedMesh&&ee.instancing===!0||at.isSkinnedMesh&&ee.skinning===!1||!at.isSkinnedMesh&&ee.skinning===!0||at.isInstancedMesh&&ee.instancingColor===!0&&at.instanceColor===null||at.isInstancedMesh&&ee.instancingColor===!1&&at.instanceColor!==null||at.isInstancedMesh&&ee.instancingMorph===!0&&at.morphTexture===null||at.isInstancedMesh&&ee.instancingMorph===!1&&at.morphTexture!==null||ee.envMap!==ce||st.fog===!0&&ee.fog!==kt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==xt.numPlanes||ee.numIntersection!==xt.numIntersection)||ee.vertexAlphas!==ge||ee.vertexTangents!==Le||ee.morphTargets!==ie||ee.morphNormals!==Re||ee.morphColors!==vn||ee.morphTargetsCount!==ei||ee.numLightProbeGrids!==ms(M.state.lightProbeGridArray)?$e=!0:(ee.outputColorSpace!==zt||ee.toneMapping!==an)&&(Gr=!0):($e=!0,ee.__version=st.version);let ni=ee.currentProgram;($e===!0||Gr===!0)&&(ni=Gr===!0?Ad(st,j,at,zt,an):Us(st,j,at),G&&st.isNodeMaterial&&G.onUpdateProgram(st,ni,ee));let nh=!1,pr=!1,Vr=!1,ke=ni.getUniforms(),Wn=ee.uniforms;if(ut.useProgram(ni.program)&&(nh=!0,pr=!0,Vr=!0),st.id!==U&&(U=st.id,pr=!0),nh||X!==P){ut.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ke.setValue(V,"projectionMatrix",P.projectionMatrix),ke.setValue(V,"viewMatrix",P.matrixWorldInverse);let Ln=ke.map.cameraPosition;Ln!==void 0&&Ln.setValue(V,Q.setFromMatrixPosition(P.matrixWorld)),Yt.logarithmicDepthBuffer&&ke.setValue(V,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ke.setValue(V,"isOrthographic",P.isOrthographicCamera===!0),X!==P&&(X=P,pr=!0,Vr=!0)}if(ee.needsLights&&(hi.state.sunShadowMap.length>0&&ke.setValue(V,"sunShadowMap",hi.state.sunShadowMap,jt),hi.state.directionalShadowMap.length>0&&ke.setValue(V,"directionalShadowMap",hi.state.directionalShadowMap,jt),hi.state.spotShadowMap.length>0&&ke.setValue(V,"spotShadowMap",hi.state.spotShadowMap,jt),hi.state.pointShadowMap.length>0&&ke.setValue(V,"pointShadowMap",hi.state.pointShadowMap,jt)),at.isSkinnedMesh){ke.setOptional(V,at,"bindMatrix"),ke.setOptional(V,at,"bindMatrixInverse");let ln=at.skeleton;ln&&(ln.boneTexture===null&&ln.computeBoneTexture(),ke.setValue(V,"boneTexture",ln.boneTexture,jt))}at.isBatchedMesh&&(ke.setOptional(V,at,"batchingTexture"),ke.setValue(V,"batchingTexture",at._matricesTexture,jt),ke.setOptional(V,at,"batchingIdTexture"),ke.setValue(V,"batchingIdTexture",at._indirectTexture,jt),ke.setOptional(V,at,"batchingColorTexture"),at._colorsTexture!==null&&ke.setValue(V,"batchingColorTexture",at._colorsTexture,jt));let Qi=ct.morphAttributes;if((Qi.position!==void 0||Qi.normal!==void 0||Qi.color!==void 0)&&T.update(at,ct,ni),(pr||ee.receiveShadow!==at.receiveShadow)&&(ee.receiveShadow=at.receiveShadow,ke.setValue(V,"receiveShadow",at.receiveShadow)),(st.isMeshStandardMaterial||st.isMeshLambertMaterial||st.isMeshPhongMaterial)&&st.envMap===null&&j.environment!==null&&(Wn.envMapIntensity.value=j.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=pT()),pr){if(ke.setValue(V,"toneMappingExposure",R.toneMappingExposure),ee.needsLights&&Zv(Wn,Vr),kt&&st.fog===!0&&Lt.refreshFogUniforms(Wn,kt),Lt.refreshMaterialUniforms(Wn,st,mt,At,M.state.transmissionRenderTarget[P.id]),ee.needsLights&&ee.numLightProbeGrids>0){let ln=y,Ln=0;for(let gs of M.state.lightProbeGridArray)gs.texture!==null&&(ln.textures[Ln]=gs.texture,ln.min[Ln]=gs.boundingBox.min,ln.max[Ln]=gs.boundingBox.max,ln.resolution[Ln]=gs.resolution,ln.intensity[Ln]=gs.intensity,Ln++);for(let gs in ln)ln[gs].length=Ln;Wn.probesSH.value=ln.textures,Wn.probesMin.value=ln.min,Wn.probesMax.value=ln.max,Wn.probesResolution.value=ln.resolution,Wn.probesIntensity.value=ln.intensity}_a.upload(V,N0(ee),Wn,jt)}if(st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(_a.upload(V,N0(ee),Wn,jt),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ke.setValue(V,"center",at.center),ke.setValue(V,"modelViewMatrix",at.modelViewMatrix),ke.setValue(V,"normalMatrix",at.normalMatrix),ke.setValue(V,"modelMatrix",at.matrixWorld),st.uniformsGroups!==void 0){let ln=st.uniformsGroups;for(let Ln=0,gs=ln.length;Ln<gs;Ln++){let O0=ln[Ln];rt.update(O0,ni),rt.bind(O0,ni)}}return ni}function Zv(P,j){P.ambientLightColor.needsUpdate=j,P.sunLights.needsUpdate=j,P.sunLightShadows.needsUpdate=j,P.directionalLights.needsUpdate=j,P.directionalLightShadows.needsUpdate=j,P.pointLights.needsUpdate=j,P.pointLightShadows.needsUpdate=j,P.spotLights.needsUpdate=j,P.spotLightShadows.needsUpdate=j,P.rectAreaLights.needsUpdate=j,P.hemisphereLights.needsUpdate=j}function Jv(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(P,j,ct){let st=Bt.get(P);st.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Bt.get(P.texture).__webglTexture=j,Bt.get(P.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:ct,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,j){let ct=Bt.get(P);ct.__webglFramebuffer=j,ct.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(P,j=0,ct=0){H=P,q=j,F=ct;let st=null,at=!1,kt=!1;if(P){let zt=Bt.get(P);if(zt.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(V.FRAMEBUFFER,zt.__webglFramebuffer),L.copy(P.viewport),J.copy(P.scissor),nt=P.scissorTest,ut.viewport(L),ut.scissor(J),ut.setScissorTest(nt),U=-1;return}else if(zt.__webglFramebuffer===void 0)jt.setupRenderTarget(P);else if(zt.__hasExternalTextures)jt.rebindTextures(P,Bt.get(P.texture).__webglTexture,Bt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let ge=P.depthTexture;if(zt.__boundDepthTexture!==ge){if(ge!==null&&Bt.has(ge)&&(P.width!==ge.image.width||P.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");jt.setupDepthRenderbuffer(P)}}let $t=P.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(kt=!0);let ce=Bt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ce[j])?st=ce[j][ct]:st=ce[j],at=!0):P.samples>0&&jt.useMultisampledRTT(P)===!1?st=Bt.get(P).__webglMultisampledFramebuffer:Array.isArray(ce)?st=ce[ct]:st=ce,L.copy(P.viewport),J.copy(P.scissor),nt=P.scissorTest}else L.copy(qt).multiplyScalar(mt).round(),J.copy(ne).multiplyScalar(mt).round(),nt=ye;if(ct!==0&&(st=A),ut.bindFramebuffer(V.FRAMEBUFFER,st)&&ut.drawBuffers(P,st),ut.viewport(L),ut.scissor(J),ut.setScissorTest(nt),at){let zt=Bt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+j,zt.__webglTexture,ct)}else if(kt){let zt=j;for(let $t=0;$t<P.textures.length;$t++){let ce=Bt.get(P.textures[$t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+$t,ce.__webglTexture,ct,zt)}}else if(P!==null&&ct!==0){let zt=Bt.get(P.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,zt.__webglTexture,ct)}U=-1};function F0(P){let j=Bt.get(P);return(j.__readFormat!==P.format||j.__readType!==P.type)&&(j.__readFormat=P.format,j.__readType=P.type,j.__formatReadable=Yt.textureFormatReadable(P.format),j.__typeReadable=Yt.textureTypeReadable(P.type)),j}this.readRenderTargetPixels=function(P,j,ct,st,at,kt,te,zt=0){if(!(P&&P.isWebGLRenderTarget)){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let $t=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&($t=$t[te]),Array.isArray($t)&&($t=$t[0]),$t){let ce=ut.getBoundFramebuffer(V.READ_FRAMEBUFFER);ut.bindFramebuffer(V.READ_FRAMEBUFFER,$t);try{let ge=P.textures[zt],Le=ge.format,ie=ge.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+zt);let Re=F0(ge);if(Re.__formatReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=P.width-st&&ct>=0&&ct<=P.height-at&&V.readPixels(j,ct,st,at,Y.convert(Le),Y.convert(ie),kt)}finally{ut.bindFramebuffer(V.READ_FRAMEBUFFER,ce)}}},this.readRenderTargetPixelsAsync=async function(P,j,ct,st,at,kt,te,zt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let $t=Bt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&te!==void 0&&($t=$t[te]),Array.isArray($t)&&($t=$t[0]),$t)if(j>=0&&j<=P.width-st&&ct>=0&&ct<=P.height-at){let ce=ut.getBoundFramebuffer(V.READ_FRAMEBUFFER);ut.bindFramebuffer(V.READ_FRAMEBUFFER,$t);let ge=P.textures[zt],Le=ge.format,ie=ge.type;P.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+zt);let Re=F0(ge);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let vn=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,vn),V.bufferData(V.PIXEL_PACK_BUFFER,kt.byteLength,V.STREAM_READ),V.readPixels(j,ct,st,at,Y.convert(Le),Y.convert(ie),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(V.READ_FRAMEBUFFER,ce);let an=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await lx(V,an,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,vn),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,kt),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(vn),V.deleteSync(an),kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,j=null,ct=0){let st=Math.pow(2,-ct),at=Math.floor(P.image.width*st),kt=Math.floor(P.image.height*st),te=j!==null?j.x:0,zt=j!==null?j.y:0;jt.setTexture2D(P,0),ut.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ct,0,0,te,zt,at,kt),ut.unbindTexture()},this.copyTextureToTexture=function(P,j,ct=null,st=null,at=0,kt=0){let te,zt,$t,ce,ge,Le,ie,Re,vn,an=P.isCompressedTexture?P.mipmaps[kt]:P.image;if(ct!==null)te=ct.max.x-ct.min.x,zt=ct.max.y-ct.min.y,$t=ct.isBox3?ct.max.z-ct.min.z:1,ce=ct.min.x,ge=ct.min.y,Le=ct.isBox3?ct.min.z:0;else{let ke=Math.pow(2,-at);te=Math.floor(P.width*ke),zt=Math.floor(P.height*ke),P.isDataArrayTexture?$t=an.depth:P.isData3DTexture?$t=Math.floor(an.depth*ke):$t=1,ce=0,ge=0,Le=0}st!==null?(ie=st.x,Re=st.y,vn=st.z):(ie=0,Re=0,vn=0);let tn=Y.convert(j.format),ei=Y.convert(j.type),ee;j.isData3DTexture?(jt.setTexture3D(j,0),ee=V.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(jt.setTexture2DArray(j,0),ee=V.TEXTURE_2D_ARRAY):(jt.setTexture2D(j,0),ee=V.TEXTURE_2D),ut.activeTexture(V.TEXTURE0),ut.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,j.flipY),ut.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),ut.pixelStorei(V.UNPACK_ALIGNMENT,j.unpackAlignment);let hi=ut.getParameter(V.UNPACK_ROW_LENGTH),$e=ut.getParameter(V.UNPACK_IMAGE_HEIGHT),Gr=ut.getParameter(V.UNPACK_SKIP_PIXELS),ni=ut.getParameter(V.UNPACK_SKIP_ROWS),nh=ut.getParameter(V.UNPACK_SKIP_IMAGES);ut.pixelStorei(V.UNPACK_ROW_LENGTH,an.width),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,an.height),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,ce),ut.pixelStorei(V.UNPACK_SKIP_ROWS,ge),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,Le);let pr=P.isDataArrayTexture||P.isData3DTexture,Vr=j.isDataArrayTexture||j.isData3DTexture;if(P.isDepthTexture){let ke=Bt.get(P),Wn=Bt.get(j),Qi=Bt.get(ke.__renderTarget),ln=Bt.get(Wn.__renderTarget);ut.bindFramebuffer(V.READ_FRAMEBUFFER,Qi.__webglFramebuffer),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,ln.__webglFramebuffer);for(let Ln=0;Ln<$t;Ln++)pr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.get(P).__webglTexture,at,Le+Ln),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Bt.get(j).__webglTexture,kt,vn+Ln)),V.blitFramebuffer(ce,ge,ce+te,ge+zt,ie,Re,ie+te,Re+zt,V.DEPTH_BUFFER_BIT,V.NEAREST);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(at!==0||P.isRenderTargetTexture||Bt.has(P)){let ke=Bt.get(P),Wn=Bt.get(j);ut.bindFramebuffer(V.READ_FRAMEBUFFER,I),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,z);for(let Qi=0;Qi<$t;Qi++)pr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ke.__webglTexture,at,Le+Qi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ke.__webglTexture,at),Vr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Wn.__webglTexture,kt,vn+Qi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Wn.__webglTexture,kt),at!==0?V.blitFramebuffer(ce,ge,ce+te,ge+zt,ie,Re,ie+te,Re+zt,V.COLOR_BUFFER_BIT,V.NEAREST):Vr?V.copyTexSubImage3D(ee,kt,ie,Re,vn+Qi,ce,ge,te,zt):V.copyTexSubImage2D(ee,kt,ie,Re,ce,ge,te,zt);ut.bindFramebuffer(V.READ_FRAMEBUFFER,null),ut.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Vr?P.isDataTexture||P.isData3DTexture?V.texSubImage3D(ee,kt,ie,Re,vn,te,zt,$t,tn,ei,an.data):j.isCompressedArrayTexture?V.compressedTexSubImage3D(ee,kt,ie,Re,vn,an.width,an.height,$t,tn,an.data):V.texSubImage3D(ee,kt,ie,Re,vn,te,zt,$t,tn,ei,an):P.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,kt,ie,Re,te,zt,tn,ei,an.data):P.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,kt,ie,Re,an.width,an.height,tn,an.data):V.texSubImage2D(V.TEXTURE_2D,kt,ie,Re,te,zt,tn,ei,an);ut.pixelStorei(V.UNPACK_ROW_LENGTH,hi),ut.pixelStorei(V.UNPACK_IMAGE_HEIGHT,$e),ut.pixelStorei(V.UNPACK_SKIP_PIXELS,Gr),ut.pixelStorei(V.UNPACK_SKIP_ROWS,ni),ut.pixelStorei(V.UNPACK_SKIP_IMAGES,nh),kt===0&&j.generateMipmaps===!0&&j.mipmapsAutoUpdate===!0&&V.generateMipmap(ee),ut.unbindTexture()},this.initRenderTarget=function(P){Bt.get(P).__webglFramebuffer===void 0&&jt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?jt.setTextureCube(P,0):P.isData3DTexture?jt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?jt.setTexture2DArray(P,0):jt.setTexture2D(P,0),ut.unbindTexture()},this.resetState=function(){q=0,F=0,H=null,ut.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ce._getUnpackColorSpace()}};var ki={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var k=n=>document.querySelector(n),Rt=(n,t,e)=>Math.max(t,Math.min(e,n)),Pe=(n,t,e)=>n+(t-n)*e,Ne=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),dt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Jp=new Map;function pf(n,t){let e=n+JSON.stringify(t||{});return Jp.has(e)||Jp.set(e,new ri({color:n,flatShading:!0,...t})),Jp.get(e)}function li(n,t,e,i,s=0,r=0,o=0,a){let l=new se(new Sn(n,t,e),pf(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function Jx(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var Kx=n=>{let t=new rs(n);return t.colorSpace=An,new Ie({map:t})},jx="#10141c",Qx="#ffffff";function ba(n,t,e,i=jx,s=Qx){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),Jx(r.getContext("2d"),0,0,r.height,n,i,s),new se(new Ei(t,e),Kx(r))}function t_(){let n=new Map,t=[];return{sign(e,i,s,r=jx,o=Qx){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new se(new Ei(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())Jx(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=Kx(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function mn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kn(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var Kp=null;function Js(){if(Kp)return Kp;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Kp=new rs(n)}function Lr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new be;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],f=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[m].length!==n[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(d.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(e){let h=0,d=[];for(let f=0;f<n.length;++f){let u=n[f].index;for(let m=0;m<u.count;++m)d.push(u.getX(m)+h);h+=n[f].attributes.position.count}l.setIndex(d)}for(let h in r){let d=e_(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<d;++f){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][f]);let m=e_(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function e_(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?mi:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ke(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let f=0,u=h.count;f<u;f++)for(let m=0;m<e;m++){let _=h.getComponent(f,m);a.setComponent(f+d,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var mT=new Float64Array(1),hC=new Int32Array(mT.buffer);var je={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},i_={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},gT={count:34,gap:84,bend:1.5,limit:1.15,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},jp=n=>n==="lesson"?gT:i_[n],zn=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],xT={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},_T={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"};function lo(n){let t=_T[n]||"rain",e=je[n],i=xT[t],s=e.dim?.6:1,r=(o,a)=>new Et(o).lerp(new Et(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Et(o).lerp(new Et(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Et(e.ground).lerp(new Et(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}function cc(n){let t=/^tour-(\d{1,2})(m?)(s?)$/.exec(n),e=zn[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:!!t[3],base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=/^\d{4}-/.test(n)&&n<"2027-01-01",s=/^\d/.test(n)?n>="2027-01-08":/^practice-.{6}/.test(n),r=mn(kn(n))(),o=Object.keys(je).slice(0,i?3:s?void 0:7),a=o[Math.floor(r*o.length)],l=mn(kn(n+"name")),[c,h]=je[a].names,d=_=>_[Math.floor(l()*_.length)],f=`${d(c)} ${d(h)}`,u=Object.keys(i_),m=i?"classic":u[Math.floor(l()*u.length)];return{name:f,place:a,layout:m,old:i,mirror:!1,storm:!i&&l()<.2,base:n}}function oe(n){return Lr(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);return a.setAttribute("color",new Ke(h,3)),a}))}var Kt=(n,t,e,i=7)=>new Qn(n,t,e,i),He=(n,t,e=8)=>new Er(n,t,e),Dt=(n,t,e)=>new Sn(n,t,e),Ai=(n,t=0)=>new Ki(n,t),Ks=(n,t)=>{let e=new Dn(n,10,5);return e.scale(1,t/n*2,1),e},n_=(n,t,e,i)=>{let s=new Er(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},yT=(n,t,e)=>{let i=new Si([new _t(-n/2,0),new _t(n/2,0),new _t(0,t)]),s=new Ws(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},vT=()=>{let n=new Si([new _t(-2.1,0),new _t(.2,0),new _t(.2,5.6)]),t=new Ws(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Cs=new Ie({vertexColors:!0}),ji=n=>{let t=oe(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},mf={woods:()=>[oe([[Kt(.3,.45,2),7030572,0,1],[He(2.7,3.6),2256956,0,3.3],[He(2.1,3.2),2918471,0,4.9],[He(1.4,2.6),4629589,0,6.4]]),oe([[Kt(.28,.4,2.6),7030572,0,1.3],[new Ki(2.1,0),6989882,0,3.9],[new Ki(1.5,0),9223234,1.1,4.8],[new Ki(1.3,0),5216828,-1.2,3.4]]),oe([[new Xn(1.5),9147012,0,.6]])],desert:()=>[oe([[Kt(.55,.65,5,8),4160850,0,2.5],[new Dn(.55,8,4),4160850,0,5],[Kt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Kt(.36,.36,1.8),4951388,1.6,3.2],[new Dn(.36,7,4),4951388,1.6,4.1],[Kt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Kt(.33,.33,1.3),4951388,-1.35,3.8]]),oe([[Kt(1.9,2.4,3.2,7),11558975,0,1.6],[Kt(1.4,1.75,2.2,7),12875082,.2,4.2],[Kt(1.1,1.3,.7,7),9324084,.2,5.6]]),oe([[new Xn(1.6),11888703,0,.5],[new Xn(.8),13206614,1.7,.2]])],highlands:()=>[oe([[Kt(.25,.35,1.4),5917252,0,.7],[He(2.2,4.2,7),3036240,0,3],[He(1.6,3.2,7),3893344,0,4.9],[He(.95,2,7),15922943,0,6.2]]),oe([[He(2.6,4.6,5),7831708,0,2.3],[He(1.15,2,5),16054271,0,3.75]]),oe([[new Xn(1.7),9410476,0,.6],[new Xn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Kt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([n_(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[oe([...n,...t,[Ai(.26),7031340,e(6)-.3,7.45,.2],[Ai(.26),7031340,e(6)+.15,7.4,-.25]]),oe([[Ai(1.3,1),5085768,0,.7],[Ai(1,1),7189070,1.1,.5],[Ai(.3),16740241,.3,1.9,.5],[Ai(.26),16765788,1.3,1.4,.3],[Ai(.26),16740241,-.6,1.5,-.6]]),oe([[new Xn(1.4),13218956,0,.4],[new Xn(.8),14469538,1.4,.1]])]},city:()=>[oe([[Dt(1.8,.8,1.8),5857656,0,.4],[Kt(.16,.2,2.4,6),5522236,0,1.9],[Ai(1.35,1),4164188,0,3.8],[Ai(.9,1),5217644,.8,4.5]]),oe([[Kt(.12,.16,6,6),3817560,0,3],[Dt(.5,3.2,1.5),1448492,0,5.2]]),oe([[Dt(3.2,1.1,1.3),5660280,0,.5],[Dt(3.4,.2,1.5),8094882,0,1.1]]),ji([[Dt(.6,2.7,.12),16727972,0,5.2,.55],[Dt(.6,2.7,.12),3135743,0,5.2,-.55],[Dt(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[oe([[Kt(.26,.42,2.8,6),5980216,0,1.4],[Ai(1.9,1),15967936,0,3.9],[Ai(1.4,1),16368597,1.4,4.3,.4],[Ai(1.35,1),15239854,-1.4,3.6,-.3],[Ai(1.1,1),16504803,.1,5.2,-.5]]),oe([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Kt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[He(.55,1.5,4),9420894,t*1.2,i,e],[He(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),oe([[Dt(1,.3,1),10133664,0,.15],[Kt(.2,.26,1.1,6),9080976,0,.8],[Dt(.8,.16,.8),10133664,0,1.4],[Dt(.14,.5,.14),9080976,.27,1.7,.27],[Dt(.14,.5,.14),9080976,-.27,1.7,.27],[Dt(.14,.5,.14),9080976,.27,1.7,-.27],[Dt(.14,.5,.14),9080976,-.27,1.7,-.27],[He(.85,.5,4),8225924,0,2.2]]),null,ji([[Dt(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[oe([[Kt(.16,.4,4.6,6),2826790,0,2.3],[Kt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Kt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Kt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),oe([[Kt(.85,.95,4.6,6),4866896,0,2.3],[Kt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Kt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Kt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),oe([[new Xn(1.5),3813432,0,.5],[new Xn(.75),4865092,1.6,.2]]),null,ji([[Ks(2.5,.14),16734740,.3,.02],[Ks(1.5,.2),16752688,.5,.03]])],moon:()=>[oe([[new Xn(1.7),9277854,0,.7],[new Xn(1.05),10725299,1.9,.35,.5],[new Xn(.7),7633030,-1.5,.25,.9]]),oe([[He(.7,3.4,5),5925532,0,1.6],[He(.5,2.3,5),7044272,.8,1,.3,-.35],[He(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new Xn(.9),7633030,0,.1,.6]]),oe([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[He(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[Ks(2.6,.1),5001310,0,.12]]),ji([[He(.3,1.45,5),8381439,0,2.62],[He(.2,.9,5),12033023,1.16,1.95,.3,-.35],[He(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[oe([[Kt(.34,.75,6.4,7),6967094,0,3.2],[He(1,1.3,5),5915184,.4,.5,.3],[Ks(3.4,1),2323514,0,6.6],[Ks(2.6,.9),3117128,.7,7.6,.4],[Ks(1.7,.8),5615694,-.4,8.5,-.3],[Kt(.05,.05,3,4),5216828,2.2,5,.6],[Kt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Kt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),oe([[Kt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[n_(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[He(.24,.9,5),16734794,0,2.7]]),oe([[Dt(1.5,1.1,1.5),10132614,0,.5],[Kt(.55,.62,2.6,8),11184527,.1,2.2],[Dt(1.4,.4,1.4),9145976,.1,3.6],[Dt(1.1,.8,.9),9145976,1.8,.3,.5,.3],[Ks(.95,.2),6266954,.1,3.82],[Ks(.8,.16),6266954,1.8,.72,.5]])]},gf={woods:()=>({solid:oe([[Kt(2.1,3.3,13,8),15327954,0,6.5],[Kt(2.5,2.5,.5,8),8016440,0,12.8],[He(2.6,3,8),10829871,0,14.6],[Dt(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Dt(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Dt(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:oe([[Kt(3.4,5,10,8),11031866,0,5],[Kt(2.2,3,6,8),12875082,0,13],[new Xn(4.2),11558975,.4,19],[Kt(4.6,6,8,9),12083778,11,4,-3],[Kt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:oe([[Dt(9,4,7),8015412,0,2],[Dt(9.2,.5,7.2),6109734,0,4.1],[yT(10.4,3.6,8.6),15922943,0,4.3],[Dt(1.1,3.4,1.1),7171964,2.8,7,-1],[Dt(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:ji([[Dt(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Dt(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:oe([[Kt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Kt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Kt(2.3,2.3,.4,12),3095116,0,18.4],[He(1.7,1.7,12),13184820,0,21.4]]),glow:ji([[Kt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:oe([[new Nn(13,.35,6,40),8423592,0,17],[Dt(1,19,1),5857656,-4,8.6,1.6,-.42],[Dt(1,19,1),5857656,4,8.6,1.6,.42],[Dt(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Dt(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:ji([[new Nn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Dt(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:oe([[Dt(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Dt(t,2.4,t),n%2?15852752:15325376,0,e],[He(t*1.06,1.3,4),4020840,0,e+1.75],[Dt(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Kt(.1,.16,3,5),14066748,0,18]]),glow:ji([0,1,2,3].map(n=>[Dt(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:oe([[He(4.6,22,6),3090224,0,10.5],[He(3.4,14,6),3879484,5.6,6.6,1.5],[He(2.8,10,6),2761258,-4.6,4.6,2]]),glow:ji([[Ks(7.4,.3),16734740,.6,.1,.6],[Dt(.34,7,.3),16742946,.7,5,3.05,.12],[Dt(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:oe([[new Dn(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Kt(6.3,6.6,1.2,14),9146790,0,.4],[new Dn(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Kt(3.8,4,1,12),9146790,9.4,.3,1.5],[Kt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new Dn(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Kt(3,3.2,.9,12),9146790,-8.6,.3,2],[Kt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Kt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Dt(2.6,.16,.16),10133942,-3,11.5,-6.5],[Kt(.25,.35,5,6),10133942,12.6,2.5,-5],[Kt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:ji([...[-2,-1,0,1,2].map(n=>[Dt(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Dt(1.5,.7,.3),8381439,9.4,1.8,4.9],[Dt(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Ai(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:oe([...[0,1,2,3,4].map(n=>[Dt(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Dt(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Dt(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Dt(4.6,3.4,4.2),10132614,0,16.6],[Dt(5.4,.7,5),11907993,0,18.6],[Dt(1.6,2.4,.3),3095092,0,16.2,2.1],[Kt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Kt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:ji([[He(.5,1.3,6),16752688,-4.6,2.3,12],[He(.5,1.3,6),16752688,4.6,2.3,12],[Dt(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},s_=()=>oe([[Dt(1.6,.7,4.6),16250094,0,.3],[Dt(1.7,.2,4.7),3108804,0,.62],[Kt(.07,.09,6.4,5),9071176,0,3.8,.3],[vT(),16777215,0,1]]);function r_(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=mn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new rs(n);r.wrapS=r.wrapT=yr,r.colorSpace=An;let o=Object.assign(new ri({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let d=new Sn(l,c+24,h),f=d.attributes.uv,u=d.attributes.normal;for(let _=0;_<f.count;_++)f.setXY(_,u.getY(_)?.01:f.getX(_)*l/16,u.getY(_)?.01:f.getY(_)*(c+24)/32);d.translate(0,c/2-12,0);let m=_=>ji([[Dt(l+.5,.35,.3),_,0,c-.6,h/2+.1],[Dt(l+.5,.35,.3),_,0,c-.6,-h/2-.1],[Dt(.3,.35,h+.5),_,l/2+.1,c-.6],[Dt(.3,.35,h+.5),_,-l/2-.1,c-.6],[Dt(.4,c*.55,.4),_,l/2+.05,c*.7,h/2+.05]]);return{geo:d,material:o,frames:[16727972,3135743,16763210].map(m)}})}var pe=8,hn=2,Sa=$,Qp=200,qn=(n,t)=>n.bank*Rt(t,-pe-1,pe+1),o_=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function MT(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=mn(7),s=o=>(o+pe)/(pe*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let d=0;d<5;d++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new rs(t);return r.wrapS=r.wrapT=yr,r.colorSpace=An,r}var js=MT(),co=new wi({color:14673132,metalness:.8,roughness:.38,side:Oe}),Hn=new ri({vertexColors:!0,flatShading:!0}),tm=new Ie({color:new Et(16767392).multiplyScalar(2.4)});function em(n,t){let e=new De,i=_=>Object.assign(_,{userData:{own:!0}}),s=new Dn(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(_=>new Et(_)),h=s.attributes.position;for(let _=0;_<h.count;_++){let g=h.getY(_);g<110?o.lerpColors(c,l,Rt(g/110,0,1)):o.lerpColors(l,a,Rt((g-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new se(s,i(new Ie({vertexColors:!0,side:Un,fog:!1,depthWrite:!1,toneMapped:!0}))));let d=new Sa(190,115,600),f=new Ji(i(new Ui({map:Js(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.stars?.3:.75,blending:oi,depthWrite:!1})));f.position.copy(d),f.scale.set(n.clear?170:420,n.clear?170:300,1),e.add(f);let u=new se(new Sr(30,32),i(new Ie({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(d),u.lookAt(0,0,0),n.storm||e.add(u);for(let _=0;_<(n.clear?0:12);_++){let g=_/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,w=new Ji(i(new Ui({map:Js(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(g)*x,v,Math.cos(g)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let _=[];for(let v=0;v<260;v++){let w=t()*Math.PI*2,y=.25+t()*1.2,E=740;_.push(Math.sin(w)*Math.cos(y)*E,Math.sin(y)*E,Math.cos(w)*Math.cos(y)*E)}let g=new be;g.setAttribute("position",new Zt(_,3));let x=new br(g,i(new Gs({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let _=document.createElement("canvas");_.width=_.height=256;let g=_.getContext("2d"),x=mn(5);g.beginPath(),g.arc(128,128,120,0,7),g.clip(),g.fillStyle="#2a6fd0",g.fillRect(0,0,256,256);for(let E=0;E<9;E++){g.fillStyle=E%3?"#4fa564":"#c2a765",g.beginPath();let M=x()*256,p=x()*256;for(let b=0;b<9;b++){let D=b/9*6.283,R=14+x()*32;g.lineTo(M+Math.cos(D)*R*1.3,p+Math.sin(D)*R)}g.fill()}g.strokeStyle="rgba(255,255,255,.75)",g.lineCap="round";for(let E=0;E<16;E++){g.lineWidth=3+x()*8;let M=x()*256,p=x()*256;g.beginPath(),g.moveTo(M,p),g.quadraticCurveTo(M+24,p-10,M+30+x()*44,p+4),g.stroke()}let v=g.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),g.fillStyle=v,g.fillRect(0,0,256,256);let w=new rs(_);w.colorSpace=An;let y=new Ji(Object.assign(new Ui({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));y.position.set(-190,205,610),y.scale.setScalar(150),e.add(y)}if(n.peak){let{x:_,r:g,h:x,color:v,top:w,glow:y}=n.peak,E=.72,M=R=>new Et(R).lerp(c,y?.14:.32),p=(R,N,G,A,I,z=1)=>{let q=new se(new Qn(N,R,A-G,18,1,!0),i(new Ie({color:y&&z>1?new Et(I).multiplyScalar(z):M(I),fog:!1})));q.position.set(_,(G+A)/2-45,590),e.add(q)},b=y?26:8,D=R=>g+(b-g)*(1-(1-R)**1.7);for(let R=0;R<6;R++)p(D(R/6),D((R+1)/6),x*R/6,x*(R+1)/6,!y&&(R+1)/6>E?w:v);if(y){p(b-1,b-5,x-1,x+3,w,2.4);let R=new Ji(i(new Ui({map:Js(),color:w,fog:!1,transparent:!0,opacity:.55,blending:oi,depthWrite:!1})));R.position.set(_,x-30,560),R.scale.set(230,170,1),e.add(R)}}function m(_,g,x,v){let w=[],y=[],E=[],M=[],b=(A,I,z,q)=>{w.push(Math.sin(A)*z,I,Math.cos(A)*z),y.push(q.r,q.g,q.b)};for(let A=0;A<84;A++){let I=A/84*Math.PI*2,z=I+Math.PI*2/84*(.7+t()*.3),q=g*(.3+t()**2*.7)-25;b(I,-70,_,v),b(z,-70,_,v),b(z,q,_,x),b(I,-70,_,v),b(z,q,_,x),b(I,q,_,x);for(let F=0;F<9;F++){let H=I+(z-I)*(.12+t()*.76),U=-20+t()*(q+14);if(U>q-5)continue;E.push(Math.sin(H)*(_-3),U,Math.cos(H)*(_-3));let X=new Et(t()<.7?16765066:t()<.5?8378623:16748496);M.push(X.r,X.g,X.b)}}let D=new be;D.setAttribute("position",new Zt(w,3)),D.setAttribute("color",new Zt(y,3));let R=new se(D,i(new Ie({vertexColors:!0,fog:!1,side:Oe})));R.frustumCulled=!1,e.add(R);let N=new be;N.setAttribute("position",new Zt(E,3)),N.setAttribute("color",new Zt(M,3));let G=new br(N,i(new Gs({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));G.frustumCulled=!1,e.add(G)}return n.hills.forEach((_,g)=>{let x=660-g*55,v=96,w=[],y=[],E=new Et(_).lerp(c,[.5,.28,.08][g]),M=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][g]):null,p=(n.tall||[150,100,55])[g],b=[];if(n.skyline)return m(x,p,E,E.clone().lerp(c,.3));for(let N=0;N<v;N++)b.push((N%2?.35+t()*.3:.65+t()*.35)*p*(.75+.25*Math.sin(N*.37+g*2)));for(let N=0;N<v;N++){let G=N/v*Math.PI*2,A=(N+1)/v*Math.PI*2,I=b[N],z=b[(N+1)%v],q=(L,J)=>[Math.sin(L)*x,J,Math.cos(L)*x],F=(L,J)=>L.forEach((nt,Z)=>{w.push(...nt),y.push(J[Z].r,J[Z].g,J[Z].b)}),H=E.clone().lerp(c,.35);F([q(G,-70),q(A,-70),q(A,z-25)],[H,H,E]),F([q(G,-70),q(A,z-25),q(G,I-25)],[H,E,E]);let U=b[(N+v-1)%v],X=A-G;if(M&&I>p*.62&&I>=U&&I>=z){let L=(J,nt)=>[Math.sin(J)*(x-2),nt,Math.cos(J)*(x-2)];F([L(G,I-25),L(G-X*.55,I+(U-I)*.55-25),L(G+X*.55,I+(z-I)*.55-25)],[M,M,M])}}let D=new be;D.setAttribute("position",new Zt(w,3)),D.setAttribute("color",new Zt(y,3));let R=new se(D,i(new Ie({vertexColors:!0,fog:!1,side:Oe})));R.frustumCulled=!1,e.add(R)}),e}function bT(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([tm,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let d=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(h.matrixWorld);let f=h.material.color,u=d.attributes.position.count,m=new Float32Array(u*3);for(let g=0;g<u;g++)m.set([f.r,f.g,f.b],g*3);d.setAttribute("color",new Ke(m,3));let _=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(_)||a.set(_,[]),a.get(_).push(d),h.geometry.dispose(),h.removeFromParent()}for(let[h,d]of a){let f=new se(Lr(d),Hn);f.castShadow=!0,h.add(f),d.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let d=t(l.setFromMatrixPosition(h.matrixWorld).z),f=d.id+"|"+h.material.id;c.has(f)||c.set(f,{into:d,material:h.material,list:[]}),c.get(f).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:d,list:f}of c.values())h.add(new se(Lr(f),d)),f.forEach(u=>u.dispose())}function nm(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==js&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function a_(n,t){let e=[new Sa(0,0,-60),new Sa(0,0,0),new Sa(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Rt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Rt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var l_=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},c_=391;function h_(n){let{base:t,layout:e,mirror:i}=cc(n),s=mn(kn(t));for(let r=0;r<c_;r++)s();return l_(a_(s,jp(e)),i)}function u_(n,t,e){nm(n,e);let i=new De,s=new De;i.add(s),n.add(i);let r=new Map,o=(T,B=i)=>{let W=(B===s?"x":"w")+Math.floor(T/Qp);if(!r.has(W)){let Y=new De;Y.userData.z=(Math.floor(T/Qp)+.5)*Qp,B.add(Y),r.set(W,Y)}return r.get(W)},{name:a,place:l,layout:c,old:h,mirror:d,storm:f,base:u}=cc(t),m=f?lo(l):je[l],_=jp(c),g=mn(kn(u)),x=mn(kn(u+"scenery")),v=mn(kn(u+"features"));for(let T=0;T<c_;T++)g();let w=em(m,x);n.add(w),n.fog=new Zr(m.fog,m.haze||.0023);let y=l_(a_(g,_),d),E=new ca(y,!1,"centripetal"),M=Math.floor(E.getLength()/hn),p=[];for(let T=0;T<=M;T++){let B=T/M,W=E.getPointAt(B),Y=E.getTangentAt(B).setY(0).normalize();p.push({pos:W,t:Y,r:new Sa(Y.z,0,-Y.x),patch:!1,lift:0,curve:0,bank:0})}for(let T=3;T<M-3;T++)p[T].curve=Ne(Math.atan2(p[T-3].t.x,p[T-3].t.z),Math.atan2(p[T+3].t.x,p[T+3].t.z))/(6*hn);let b=24,D=M-40,R=D-b,N=T=>Math.floor(b+R*T);for(let T=0;T<6&&!_.plain;T++){let B=N(.08+T*.15+g()*.05);for(let W=B;W<B+30;W++)p[W]&&(p[W].patch=!0)}for(let T=0;T<_.ramps;T++){let B=N(.14+T*.9/_.ramps+g()*.03);for(let W=0;W<8;W++)p[B+W].lift=2.6*(W+1)/8}p.forEach(T=>T.y=T.pos.y+T.lift);let G=[1,2,3,4].map(T=>N(T/5)+10),A=[];for(let T=0;T<60&&!h&&A.length<_.tunnels;T++){let B=N(.07+v()*.8),W=B+34+Math.floor(v()*26);if(!(W>D-40||G.some(Y=>Y>B-10&&Y<W+10)||A.some(Y=>B<Y.b+70&&W>Y.a-70))&&!p.slice(B-14,W+20).some(Y=>Y.lift||Math.abs(Y.curve)>.02)){A.push({a:B,b:W});for(let Y=B;Y<=W;Y++)p[Y].tunnel=!0}}let I=(T,B=0)=>A.some(W=>T>W.a-B&&T<W.b+B),z=[];if(m.river)for(let T=0;T<4;T++){let B=N(.03+T*.24+v()*.05);z.push({from:B,to:Math.min(M-4,B+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let q=(T,B,W)=>W>12&&W<24&&z.some(Y=>Y.side===B&&T>Y.from-3&&T<Y.to+3),F=(T,B)=>T.map((W,Y)=>{let tt=0,rt=0;for(let St=Math.max(0,Y-B);St<=Math.min(M,Y+B);St++)tt+=T[St],rt++;return tt/rt}),H=F(p.map(T=>T.curve),8).map((T,B)=>p.slice(Math.max(0,B-6),B+12).some(W=>W.lift)||B<b+10?0:Rt(-T*6.5,-.12,.12));F(H,5).forEach((T,B)=>p[B].bank=T);let U=(T,B,W,Y,tt,rt,St,ft=!0,Ht=0,Gt=M)=>{let Ft=[],me=[],rn=[],wn=new Et,dr=St===js;for(let xe=Ht;xe<Gt;xe++){let on=p[xe],Xe=p[xe+1],_n=(Vn,ms,Us)=>[Vn.pos.x+Vn.r.x*ms,(rt&&!(Xe.lift<on.lift)?Vn.y:Vn.pos.y)+qn(Vn,ms)+Us,Vn.pos.z+Vn.r.z*ms],yn=[_n(on,T,W),_n(on,B,Y),_n(Xe,B,Y),_n(on,T,W),_n(Xe,B,Y),_n(Xe,T,W)];wn.set(tt(xe));for(let Vn of yn)Ft.push(...Vn),me.push(wn.r,wn.g,wn.b);let Pn=xe*hn/(pe*2),Ii=(xe+1)*hn/(pe*2);rn.push(0,Pn,1,Pn,1,Ii,0,Pn,1,Ii,0,Ii)}let Xi=new be;Xi.setAttribute("position",new Zt(Ft,3)),Xi.setAttribute("color",new Zt(me,3)),Xi.setAttribute("uv",new Zt(rn,2)),Xi.computeVertexNormals();let ve=new se(Xi,St?.isMaterial?St:Object.assign(new ri({vertexColors:!0,side:Oe,map:dr?js:null}),{userData:{own:!dr}}));dr&&(ve.material.userData.own=!0),ve.receiveShadow=ft,ve.frustumCulled=!1,i.add(ve)},X=m.storm==="rain"?Object.assign(new wi({vertexColors:!0,side:Oe,map:js,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,L=T=>X?new Et(T).multiplyScalar(.62):T;U(pe,-pe,0,0,T=>L(p[T].lift?4033535:p[T].patch?m.patch:m.road),!0,X||js),U(.16,-.16,.03,.03,T=>T%6<3&&!p[T].patch&&!p[T].lift?16774872:p[T].patch?m.patch:m.road,!0);for(let T of[-1,1]){let B=(Y,tt,rt,St,ft,Ht=!0)=>T>0?U(tt,Y,St,rt,ft,Ht):U(-Y,-tt,rt,St,ft,Ht);B(pe-.5,pe-.2,.035,.035,Y=>p[Y].patch?m.patch:15922423);let W=Y=>Y%2?16250094:14689836;B(pe-.05,pe+.2,.02,.18,W),B(pe+.2,pe+.62,.18,.18,W),B(pe+.62,pe+.82,.18,0,W),B(pe+.82,pe+1.3,-.02,-.02,()=>3948359),B(pe+1.3,26,-.05,-3,()=>m.ground,!1),B(26,80,-3,-28,()=>m.ground,!1),B(80,130,-28,-52,()=>m.ground,!1);for(let[Y,tt]of[[.42,.62],[.74,.94]])U(T*(pe+.98),T*(pe+.98),Y,tt,()=>16777215,!0,co,!1)}let J=m.sea&&Object.assign(new to({color:m.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),nt=new se(new Ei(6e3,6e3),J||pf(m.ground));nt.rotation.x=-Math.PI/2,nt.position.set(0,m.sea?m.sea.y:-58,1200),nt.userData.keep=!0,i.add(nt);let Z=T=>Object.assign(new Ie({color:new Et(m.river.color).multiplyScalar(m.river.glow*T),side:Oe}),{userData:{own:!0}});for(let{from:T,to:B,side:W}of z){let Y=tt=>-.05-(tt-pe-1.3)/16.7*2.95;U(W*14.5,W*21.5,Y(14.5)+.06,Y(21.5)+.06,()=>16777215,!1,Z(.55),!1,T,B),U(W*16,W*20,Y(16)+.1,Y(20)+.1,()=>16777215,!1,Z(1),!1,T,B)}for(let{a:T,b:B}of A){for(let ve of[-1,1])U(ve*(pe+.8),ve*10.6,.01,.01,()=>4870504,!1,null,!0,T,B);let W=12,Y=[],tt=[],rt=new Et,St=(ve,xe,on,Xe,_n,yn=0)=>{let Pn=p[ve],Ii=xe/W*Math.PI,Vn=Math.cos(Ii)*(on+yn),ms=Pn.pos.y+_n+Math.sin(Ii)*(Xe+yn);return[Pn.pos.x+Pn.r.x*Vn,ms,Pn.pos.z+Pn.r.z*Vn]},ft=(ve,xe,on,Xe,_n)=>{Y.push(...ve,...xe,...on,...ve,...on,...Xe),rt.set(_n);for(let yn=0;yn<6;yn++)tt.push(rt.r,rt.g,rt.b)},Ht=Array.from({length:B-T+3},()=>Array.from({length:W+1},()=>v()*2.6)),Gt=new Et(m.ground).multiplyScalar(m.dim?1.25:.82),Ft=Gt.clone().multiplyScalar(.86);for(let ve=T;ve<B;ve+=2)for(let xe=0;xe<W;xe++){let on=Math.min(B,ve+2),Xe=ve-T,_n=on-T;ft(St(ve,xe,10.4,9.5,-1.2),St(ve,xe+1,10.4,9.5,-1.2),St(on,xe+1,10.4,9.5,-1.2),St(on,xe,10.4,9.5,-1.2),Xe/2%6<1?9147832:5857919),ft(St(ve,xe,16,14.5,-4,Ht[Xe][xe]),St(ve,xe+1,16,14.5,-4,Ht[Xe][xe+1]),St(on,xe+1,16,14.5,-4,Ht[_n][xe+1]),St(on,xe,16,14.5,-4,Ht[_n][xe]),(Xe/2+xe)%2?Gt:Ft)}for(let ve of[T,B])for(let xe=0;xe<W;xe++)ft(St(ve,xe,10.4,9.5,-1.2),St(ve,xe+1,10.4,9.5,-1.2),St(ve,xe+1,16,14.5,-4,Ht[ve-T][xe+1]),St(ve,xe,16,14.5,-4,Ht[ve-T][xe]),4870248);let me=new be;me.setAttribute("position",new Zt(Y,3)),me.setAttribute("color",new Zt(tt,3)),me.computeVertexNormals();let rn=new se(me,Object.assign(new ri({vertexColors:!0,side:Oe}),{userData:{own:!0}}));rn.castShadow=!0,i.add(rn);let wn=[],dr=(ve,xe,on,Xe,_n)=>{let yn=(Us,Ad)=>St(Us,Ad,_n,_n-.9,-1.2),Pn=yn(ve,xe),Ii=yn(ve,Xe),Vn=yn(on,Xe),ms=yn(on,xe);wn.push(...Pn,...Ii,...Vn,...Pn,...Vn,...ms)};for(let ve=T;ve<B;ve+=2)for(let[xe,on]of[[2.6,2.7],[W-2.7,W-2.6]])dr(ve,xe,Math.min(B,ve+2),on,10.25);for(let ve of[T,B]){let xe=p[ve],on=ve===T?-.08:.08;for(let Xe=0;Xe<W;Xe++){let _n=Pn=>(Pn[0]+=xe.t.x*on,Pn[2]+=xe.t.z*on,Pn),yn=[St(ve,Xe,10.4,9.5,-1.2),St(ve,Xe+1,10.4,9.5,-1.2),St(ve,Xe+1,10.8,9.9,-1.2),St(ve,Xe,10.8,9.9,-1.2)].map(_n);wn.push(...yn[0],...yn[1],...yn[2],...yn[0],...yn[2],...yn[3])}}let Xi=new be;Xi.setAttribute("position",new Zt(wn,3)),i.add(new se(Xi,Object.assign(new Ie({color:new Et(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Oe}),{userData:{own:!0}})))}let pt=new nn,lt=(T,B,W,{parent:Y=i,shadow:tt=!1}={})=>{let rt=new Map;for(let St of W){let ft=o(St.v.z,Y);rt.has(ft)||rt.set(ft,[]),rt.get(ft).push(St)}for(let[St,ft]of rt){let Ht=new Fi(T,B,ft.length);ft.forEach((Gt,Ft)=>{pt.position.copy(Gt.v),pt.rotation.set(0,Gt.rot||0,0),pt.scale.setScalar(Gt.sc||1),pt.updateMatrix(),Ht.setMatrixAt(Ft,pt.matrix)}),Ht.castShadow=tt,Ht.computeBoundingSphere(),St.add(Ht)}},At=(T,B,W)=>T.pos.y+qn(T,W*Math.min(B,pe+1))-(B<26?.05+(B-pe-1.3)/16.7*2.95:B<80?3+(B-26)/54*25:28+(B-80)/50*24),mt=(T,B=pe+5)=>p.every((W,Y)=>Y%4||(W.pos.x-T.x)**2+(W.pos.z-T.z)**2>(W.tunnel?Math.max(B,21):B)**2),bt=T=>!m.sea||T.y>m.sea.y+1.5,Qt=[];for(let T=0;T<M;T+=3)for(let B of[-1,1]){if(g()<.25)continue;let W=13+g()*40,Y=p[T],tt=Y.pos.clone().addScaledVector(Y.r,B*W);if(!mt(tt))continue;tt.y=At(Y,W,B);let rt={v:tt,sc:.7+g()*.8,rot:g()*7};bt(tt)&&!q(T,B,W)&&Qt.push(rt)}let[qt,ne,ye,ht,Ct]=mf[l](),Tt=Qt.filter((T,B)=>B%5);lt(qt,Hn,Tt.filter((T,B)=>B%3),{shadow:!0}),lt(ne,Hn,Tt.filter((T,B)=>!(B%3)),{shadow:!0}),lt(ye,Hn,Qt.filter((T,B)=>!(B%5))),ht&&lt(ht,Cs,Tt.filter((T,B)=>!(B%3))),Ct&&lt(Ct,Cs,Qt.filter((T,B)=>!(B%5)));let Wt=[];for(let T=0;T<M;T+=2)for(let B of[-1,1]){let W=34+x()*60,Y=p[T],tt=Y.pos.clone().addScaledVector(Y.r,B*W).addScaledVector(Y.t,x()*4);if(!mt(tt))continue;tt.y=At(Y,W,B);let rt={v:tt,sc:.9+x()*1.1,rot:x()*7};bt(tt)&&!m.towers&&Wt.push(rt)}if(lt(qt,Hn,Wt.filter((T,B)=>B%3),{parent:s}),lt(ne,Hn,Wt.filter((T,B)=>!(B%3)),{parent:s}),ht&&lt(ht,Cs,Wt.filter((T,B)=>!(B%3)),{parent:s}),m.towers){let T=[[],[],[]],B=Y=>Math.min(...p.map((tt,rt)=>rt%3?1/0:Math.hypot(tt.pos.x-Y.x,tt.pos.z-Y.z))),W=[];for(let Y=4;Y<M;Y+=9)for(let tt of[-1,1])for(let rt of[25,48,72]){let St=p[Y],ft=rt+v()*9,Ht=St.pos.clone().addScaledVector(St.r,tt*ft);if(v()<.12||B(Ht)<21||W.some(Ft=>(Ft.x-Ht.x)**2+(Ft.z-Ht.z)**2<400))continue;Ht.y=At(St,ft,tt),W.push(Ht);let Gt=rt===25?v()<.75?0:1:Math.floor(v()*3);T[Gt].push({v:Ht,rot:Math.atan2(St.t.x,St.t.z),tone:Math.floor(v()*3),far:rt>60})}r_().forEach(({geo:Y,material:tt,frames:rt},St)=>{lt(Y,tt,T[St].filter(ft=>!ft.far)),lt(Y,tt,T[St].filter(ft=>ft.far),{parent:s}),rt.forEach((ft,Ht)=>lt(ft,Cs,T[St].filter(Gt=>Gt.tone===Ht)))})}let Pt=gf[l](),Q=[];for(let T=0;T<24&&Q.length<3;T++){let B=N(.06+T%3*.3+v()*.24),W=v()<.5?1:-1,Y=p[B],tt=Pt.off+v()*6,rt=Y.pos.clone().addScaledVector(Y.r,W*tt);rt.y=At(Y,tt,W)-.6,!(!mt(rt,Pt.off-12)||!bt(rt)||Q.some(St=>St.v.distanceTo(rt)<250))&&Q.push({v:rt,rot:Math.atan2(-Y.r.x*W,-Y.r.z*W),sc:Pt.grow||1})}if(lt(Pt.solid,Hn,Q,{shadow:!0}),Pt.glow&&lt(Pt.glow,Cs,Q),m.sea){let T=[];for(let B=10;B<M;B+=26)for(let W of[-1,1]){let Y=p[B],tt=Y.pos.clone().addScaledVector(Y.r,W*(105+v()*90));tt.y=m.sea.y;let rt={v:tt,rot:v()*7,sc:1.2+v()*1.4};mt(tt,95)&&T.push(rt)}lt(s_(),Hn,T)}let it=[];for(let T=0;T<M;T+=2)for(let B of[-1,1]){let W=pe+2.4+x()*5,Y=p[T],tt=Y.pos.clone().addScaledVector(Y.r,B*W).addScaledVector(Y.t,x()*4);tt.y=At(Y,W,B);let rt={v:tt,sc:.22+x()*.3,rot:x()*7};!I(T,3)&&!q(T,B,W)&&it.push(rt)}lt(oe([[He(.9,1.6,5),m.tuft[0],0,.7],[He(.7,1.1,5),m.tuft[1],.7,.5]]),Hn,it,{parent:s});let ot=[],vt=[],It=[];for(let T=8;T<M-4;T+=15){if(I(T,2))continue;let B=p[T],W=T/15%2<1?1:-1,Y=Math.atan2(B.t.x,B.t.z)+(W>0?0:Math.PI),tt=B.pos.clone().addScaledVector(B.r,W*(pe+2.1));tt.y=B.y-B.lift+qn(B,W*(pe+1))-.1,ot.push([T,W,3]),vt.push({v:tt,rot:Y}),It.push({v:tt.clone().addScaledVector(B.r,-W*1.7).add(new Sa(0,6.35,0)),rot:Y})}lt(oe([[Kt(.1,.16,6.5,6),4870236,0,3.25],[Dt(1.9,.1,.1),4870236,-.9,6.5],[Dt(.66,.12,.36),2895928,-1.7,6.46]]),Hn,vt),lt(Dt(.5,.07,.26),tm,It);let V=[];for(let T=0;T<=M;T+=2)for(let B of[-1,1]){let W=p[T],Y=W.pos.clone().addScaledVector(W.r,B*(pe+1.04));Y.y=(T&&p[T-1].lift>W.lift?W.pos.y:W.y)+qn(W,B*(pe+1))+.42,V.push({v:Y,rot:Math.atan2(W.t.x,W.t.z)})}lt(Dt(.12,1.06,.16),pf(5660009),V);let wt=t_(),Ot=(T,B,W,Y=7.6)=>{let tt=p[T],rt=new De,St=pe+1.7;ot.push([T,1,3],[T,-1,3]);for(let Ht of[-St,St])li(.55,Y+3,.55,5857648,Ht,(Y-3)/2,0,rt),li(1.2,.5,1.2,2764600,Ht,.1,0,rt);for(let Ht of[Y-.2,Y+2.1])li(St*2+.55,.22,.3,5857648,0,Ht,.12,rt);for(let Ht=-St+1.2;Ht<St-1;Ht+=2.4){let Gt=li(.12,2.6,.12,7634317,Ht,Y+.95,.2,rt);Gt.rotation.z=Math.round(Ht/2.4)%2?.75:-.75}let ft=wt.sign(B,pe*2-1,2.1,"#11141d","#ffffff");ft.position.set(0,Y+.95,-.14),ft.rotation.y=Math.PI,rt.add(ft),li(pe*2-.7,.22,.12,W,0,Y+2,-.14,rt),li(pe*2-.7,.22,.12,W,0,Y-.1,-.14,rt);for(let Ht of[-6,-2,2,6]){let Gt=new se(new Sn(.5,.14,.2),tm);Gt.position.set(Ht,Y-.38,-.1),rt.add(Gt)}rt.position.set(tt.pos.x,tt.y,tt.pos.z),rt.lookAt(rt.position.clone().add(tt.t)),i.add(rt)};for(let T=150,B=0;T<M-60;T+=190,B++){if(p[T].lift||I(T,8)||G.some(tt=>Math.abs(tt-T)<30))continue;let[W,Y]=o_[B%o_.length];Ot(T,W,Y)}let Yt=[],ut=[b+6,b+20,D-20,D-6];for(let T of ut)for(let B of[-1,1]){let W=p[T],Y=new De;ot.push([T,B,8]);for(let rt=0;rt<5;rt++)li(1.7,1+rt*.8,14,rt%2?10134453:8555680,B*rt*1.7,(1+rt*.8)/2,0,Y);for(let rt of[-7,0,7])li(.22,9,.22,5857648,B*8.2,4.5,rt,Y);let tt=li(7.6,.24,15,T<b+14?4033535:15025467,B*5,9,0,Y);tt.rotation.z=B*.12,Y.position.copy(W.pos).addScaledVector(W.r,B*(pe+3.6)),Y.position.y-=1,Y.rotation.y=Math.atan2(W.t.x,W.t.z),i.add(Y);for(let rt=0;rt<3;rt++)for(let St=-6;St<=6;St+=1.5){let ft=W.pos.clone().addScaledVector(W.r,B*(pe+3.6+rt*2)).addScaledVector(W.t,St+g()*.5);ft.y=W.pos.y+1+rt,Yt.push({v:ft,sc:1,rot:g()*7,row:rt})}}let le=[15025467,4033535,15906852,15922423].map(T=>oe([[Dt(.36,.48,.24),T,0,.24],[new Ki(.15,0),13209446,0,.64]])),Bt=[];for(let T of ut)for(let B of[-1,1])for(let W=0;W<5;W++)for(let Y=-6.6;Y<=6.6;Y+=.8){if(x()<.25)continue;let tt=p[T],rt=tt.pos.clone().addScaledVector(tt.r,B*(pe+3.6+W*1.7)).addScaledVector(tt.t,Y);rt.y=tt.pos.y+W*.8,Bt.push({v:rt,rot:Math.atan2(tt.t.x,tt.t.z),shirt:Math.floor(x()*4)})}le.forEach((T,B)=>lt(T,Hn,Bt.filter(W=>W.shirt===B),{parent:B<2?i:s}));let jt=[],O=[];for(let T=30;T<M-30;T+=4){let B=p[T];if(Math.abs(B.curve)<.014||I(T,4))continue;let W=B.curve>0?-1:1,Y=B.pos.clone().addScaledVector(B.r,W*(pe+2.4));Y.y=B.y+qn(B,W*(pe+1))-.2,jt.push({v:Y}),ot.push([T,W,3]),T%12<4&&O.push({i:T,outside:W})}let C=()=>{let T=new Nn(.55,.24,5,9);return T.rotateX(Math.PI/2),T};lt(oe([[C(),1513759,0,.25],[C(),15264752,0,.72],[C(),1513759,0,1.19]]),Hn,jt,{shadow:!0});for(let{i:T,outside:B}of O){let W=p[T],Y=wt.sign(W.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");Y.position.copy(W.pos).addScaledVector(W.r,B*(pe+3.3)),Y.position.y+=2.2+qn(W,B*(pe+1)),Y.rotation.y=Math.atan2(W.t.x,W.t.z)+Math.PI,i.add(Y)}let et=[ki.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let T=55,B=0;T<D-10;T+=85,B++){if(I(T,6))continue;let W=p[T],Y=B%2?1:-1,tt=new De;li(.3,4,.3,2764600,-4,2,0,tt),li(.3,4,.3,2764600,4,2,0,tt);let rt=wt.sign(et[B%et.length],10,2.8);rt.position.set(0,5.2,-.02),rt.rotation.y=Math.PI,tt.add(rt),li(10.2,3,.1,2764600,0,5.2,.07,tt),tt.position.copy(W.pos).addScaledVector(W.r,Y*(pe+7)),tt.position.y-=1.2,tt.lookAt(tt.position.clone().add(W.t)),i.add(tt),ot.push([T,Y,5])}Ot(b,ki.gameName.toUpperCase(),"#3d8bff"),G.forEach((T,B)=>Ot(T,"CHECKPOINT "+(B+1),"#ff7a1a")),Ot(D,"FINISH","#3d8bff");let Mt=(T,B,W,Y)=>{let tt=p[B];T.position.copy(tt.pos).addScaledVector(tt.r,W),T.position.y=Math.max(tt.y,p[B+2].y)+qn(tt,W)+Y,T.rotation.order="YXZ",T.rotation.set(0,Math.atan2(tt.t.x,tt.t.z),Math.atan(tt.bank)),i.add(T)},yt=new Si([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(T=>new _t(...T))),Lt=[],Nt=Object.assign(new Ie({color:new Et(3528447).multiplyScalar(2.4),side:Oe}),{userData:{own:!0}});for(let T=0;T<9;T++){let B=N(.05+T*.105+g()*.03),W=p[B];if(W.lift||p[B+6].lift)continue;let Y=Rt(W.curve*260,-4,4),tt=new De;for(let rt=0;rt<3;rt++){let St=new se(new Qr(yt),Nt);St.rotation.x=Math.PI/2,St.position.z=rt*2-2,tt.add(St)}Mt(tt,B,Y,.12),Lt.push({i:B,x:tt.position.x,z:tt.position.z})}let gt=[.65,1.3].flatMap(T=>[0,1,2,3,4,5].map(B=>[Dt(.4,.42,.2),B%2?16250094:14689836,-1+B*.4,T,0])),xt=[-1,1].flatMap(T=>[[Dt(.14,1.55,.14),2764600,T,.78,.14],[Dt(.3,.1,.8),2764600,T,.05,.14],[Dt(.22,.22,.22),16757279,T,1.66,.14]]),Ut=[],Jt=oe([...gt,...xt]);for(let T=0;T<10&&!_.plain;T++){let B=N(.1+T*.088+g()*.02),W=p[B];if(p.slice(B-25,B+8).some(rt=>rt.lift||rt.tunnel)||G.some(rt=>Math.abs(rt-B)<8))continue;let Y=(W.curve>0?-1:W.curve<0||g()<.5?1:-1)*(2.5+g()*3),tt=new se(Jt,Hn);tt.castShadow=!0,tt.position.copy(W.pos).addScaledVector(W.r,Y),tt.position.y=W.y+qn(W,Y),tt.rotation.y=Math.atan2(W.t.x,W.t.z),tt.userData.moving=!0,i.add(tt),Ut.push({i:B,x:tt.position.x,z:tt.position.z,y:tt.position.y,off:Y,mesh:tt})}return wt.paint(),bT(i,o,[Nt,wt.surface]),{id:t,name:a,layout:c,S:p,n:M,start:b,finish:D,cps:G,pads:Lt,hazards:Ut,tunnels:A,biome:m,biomeName:l,mirror:d,wet:X,beside:ot,world:i,sky:w,extra:s,slices:[...r.values()]}}var xf=[0,45,85,125,165,205],f_=Math.PI*.75,ST=Math.PI*2.25;function _f(n){let t=1;for(;t<xf.length&&n>=xf[t];)t++;let e=xf[t-1],i=xf[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function d_(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=_f(o);r+=(h-r)*Math.min(1,l*12);let d=i/2,f=s/2,u=Math.min(i,s)/2-9,m=g=>f_+(ST-f_)*g;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(d,f,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let g=0;g<30;g++){let x=g/30,v=x<r;t.beginPath(),t.arc(d,f,u,m(x),m(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?a?14:6:0,t.stroke()}t.shadowBlur=0;let _=m(r);return t.beginPath(),t.moveTo(d+Math.cos(_)*u*.68,f+Math.sin(_)*u*.68),t.lineTo(d+Math.cos(_)*(u+5),f+Math.sin(_)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var im=.621371,ET=3.28084,wT=()=>/-(US|GB|LR)$/i.test(navigator.language||""),Qs=dt.get("miles")??wT(),p_=()=>Qs;function m_(n){Qs=n,dt.set("miles",n)}var sm=()=>Qs?"mph":"km/h",rm=n=>n*(Qs?im:1),tr=n=>`${Math.round(rm(n))} ${sm()}`,Is=(n,t=1)=>`${(n*(Qs?im:1)).toFixed(t)} ${Qs?"miles":"km"}`,ho=n=>Qs?`${+(n*im).toFixed(n<50?1:0)} miles`:`${n} km`,Dr=(n,t=1)=>`${Math.round(n*(Qs?ET:1)/t)*t} ${Qs?"ft":"m"}`;var om=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,hc=["","Bronze","Silver","Gold"],TT=["","\u{1F949}","\u{1F948}","\u{1F947}"],yf=3528447,AT=11889663,RT=16761375,am={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:om},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:tr},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Dr(n)}},uc=(n,t)=>t==null||!t?0:n.medals.filter(e=>am[n.kind].low?t<=e:t>=e).length;function g_(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(L,J)=>[Math.sin(L)*J,Math.cos(L)*J],h=(L,J,nt,Z)=>Array.from({length:Z},(pt,lt)=>c(J+(nt-J)*(lt+1)/Z,L)),d=(L,J,nt,Z)=>Array.from({length:Z},(pt,lt)=>c(s[L],J+(nt-J)*(lt+1)/Z));function f(L,J,nt){let Z=[],pt=L;for(let lt=0;lt<nt;lt++){pt+=.2;let At=c(pt,J);for(let mt=0;mt<40;mt++){let[bt,Qt]=c(pt+t.random()*.06,J+(lt%2?1:-1)*(12+t.random()*34));if(r(bt,Qt,9)){At=[bt,Qt];break}}Z.push(At)}return Z}let u=t.trials({arc:h,spoke:d,wild:f,ring:e,S:s,TURN:l}).map((L,J)=>({id:`trial${J}`,kind:"trial",...L}));for(let L of u){let[J,nt]=L.route[0],[Z,pt]=L.from,lt=Math.atan2(J-Z,nt-pt),At=[Z,pt];t:for(let mt=0;mt<60;mt+=4)for(let bt of L.open?[0,6,-6]:[i+4.5,-i-4.5]){let Qt=Z-Math.sin(lt)*mt+Math.cos(lt)*bt,qt=pt-Math.cos(lt)*mt-Math.sin(lt)*bt;if(r(Qt,qt,5)){At=[Qt,qt];break t}}[L.px,L.pz]=At,L.h=Math.atan2(J-L.px,nt-L.pz),L.x=L.px-Math.sin(L.h)*14,L.z=L.pz-Math.cos(L.h)*14}t.zones.forEach(([L,J,nt=e],Z)=>{let[pt,lt]=c(L-34/nt,nt);u.push({id:`drift${Z}`,kind:"drift",name:t.zoneNames[Z],medals:t.driftMedals,from:L,to:J,r:nt,x:pt,z:lt,h:L-34/nt+Math.PI/2});for(let At of[-i+.5,i-.5])o(Array.from({length:21},(mt,bt)=>c(L+(J-L)*bt/20,nt+At)),.4,.07,AT);for(let At of[L,J])g("DRIFT ZONE",...c(At,nt),At+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((L,J)=>{let[nt,Z]=c(L.a,40);u.push({id:`trap${J}`,kind:"trap",name:t.trapNames[J],medals:[190,225,245],x:nt,z:Z,h:L.a})});{let L=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:L.x-Math.sin(L.dir)*70,z:L.z-Math.cos(L.dir)*70,h:L.dir})}let m=L=>Object.assign(L,{userData:{own:!0}}),_=(L,J=1)=>m(new Ie({color:new Et(L).multiplyScalar(1.6),transparent:J<1,opacity:J,depthWrite:J>=1,side:Oe}));function g(L,J,nt,Z,pt,lt,At,mt){let bt=new De,Qt=t.steel,qt=pt/2-.3;for(let ye of[-qt,qt]){let ht=new se(new Sn(mt?.5:.16,lt,mt?.5:.16),Qt);ht.position.set(ye,lt/2,0),bt.add(ht)}let ne=ba(L,pt,mt?2:1.1,"#11141d",At);ne.position.y=lt,ne.material.side=Oe,bt.add(ne),bt.position.set(J,0,nt),bt.rotation.y=Z+Math.PI,n.add(bt)}let x=new Fl(3.1,4,36),v=new Qn(.5,.5,26,8,1,!0),w=_(yf),y=_(yf,.2);for(let L of u)if(L.kind==="trial"){let J=new se(x,w),nt=new se(v,y);J.rotation.x=-Math.PI/2,J.position.set(L.px,.08,L.pz),nt.position.set(L.px,13,L.pz),n.add(J,nt),g("TIME TRIAL",L.px+Math.sin(L.h)*5,L.pz+Math.cos(L.h)*5,L.h,4.4,3.4,"#35d6ff")}let E=new Nn(i-.6,.26,8,40),M=new Qn(.6,.6,60,8,1,!0),p=[1,.3].map((L,J)=>{let nt=new De,Z=_(yf,L);return nt.add(new se(E,Z)),J||nt.add(new se(M,y)),nt.children[0].position.y=1.6,nt.visible=!1,nt.userData.skin=Z,n.add(nt),nt});function b(){p.forEach((L,J)=>{let nt=N&&N.route[G+J];if(L.visible=!!nt,!nt)return;let Z=N.route[G+J-1]||[N.px,N.pz];L.position.set(nt[0],0,nt[1]),L.rotation.y=Math.atan2(nt[0]-Z[0],nt[1]-Z[1]),L.userData.skin.color.set(G+J===N.route.length-1?RT:yf).multiplyScalar(1.6)})}let D=()=>{let L=dt.get("events"+a);return L&&typeof L=="object"?L:{}},R=L=>L.kind==="trap"?dt.get(`trap${a}${L.id.slice(4)}`):L.kind==="jump"?dt.get("jump"+a):D()[L.id],N=null,G=0,A=0,I=null,z=0,q=null,F={};function H(){let L=dt.get("eventWins")||{},J=Object.fromEntries(u.map(nt=>[t.id+"/"+nt.id,uc(nt,F[nt.id])]).filter(([nt,Z])=>Z>(L[nt]||0)));Object.keys(J).length&&dt.set("eventWins",{...L,...J})}F=Object.fromEntries(u.map(L=>[L.id,R(L)])),H();function U(L,J){let nt=F[L.id],Z=am[L.kind],pt=!nt||(Z.low?J<nt:J>nt),lt=uc(L,J),At=uc(L,nt);pt&&((L.kind==="trial"||L.kind==="drift")&&dt.set("events"+a,{...D(),[L.id]:+J.toFixed(2)}),F[L.id]=J,H());let mt=lt<3?`${hc[lt+1]} is ${Z.show(L.medals[lt])}`:"";return{text:`${TT[lt]} ${Z.show(J)}${pt&&nt?"  NEW BEST":""}`.trim(),more:`${L.name}. ${lt?`${hc[lt]} medal. `:""}${mt}`,secs:2.4,tone:lt?1040:520,medal:lt,fresh:lt>At}}let X=()=>{N=null,I=null,b()};return{events:u,stop:X,get target(){return N?{x:N.route[G][0],z:N.route[G][1],name:G===N.route.length-1?"Finish":`Gate ${G+1}`}:null},get line(){if(N){let L=[...N.medals].reverse().find(J=>A<=J);return`\u23F1\uFE0F ${om(A)}   Gate ${G+1} of ${N.route.length}${L?`   ${hc[N.medals.indexOf(L)+1]} ${om(L)}`:""}`}if(I){let L=I.medals.find(J=>z<J);return`\u{1F300} ${Math.round(z)} points${L?`   ${hc[I.medals.indexOf(L)+1]} ${L}`:"   Gold!"}`}return""},table:()=>u.map(L=>{let J=F[L.id],nt=uc(L,J),Z=am[L.kind];return{...L,icon:Z.icon,word:Z.word,medal:nt,best:J?Z.show(J):"",want:nt<3?`${hc[nt+1]}: ${Z.show(L.medals[nt])}`:"Gold won"}}),won:()=>u.filter(L=>uc(L,F[L.id])).length,record(L,J){let nt=u.find(pt=>pt.id===L);return U(nt,J)},update(L,J,nt){if(nt)return null;let Z=u.find(bt=>bt.kind==="trial"&&Math.hypot(L.x-bt.px,L.z-bt.pz)<4.2)||null,pt=Z&&Z!==q;if(q=Z,pt)return N=Z,G=0,A=0,I=null,b(),{text:Z.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){A+=J;let[bt,Qt]=N.route[G];if(Math.hypot(L.x-bt,L.z-Qt)<i+1){if(G++,G<N.route.length)return b(),{tone:700+G*20};let qt=N,ne=A;return X(),U(qt,ne)}return A>N.medals[0]*1.6+8?(X(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let lt=Math.hypot(L.x,L.z),At=(Math.atan2(L.x,L.z)+l*2)%l,mt=u.find(bt=>bt.kind==="drift"&&Math.abs(lt-bt.r)<i+6&&((At-bt.from)%l+l)%l<bt.to-bt.from)||null;if(mt&&!I)return I=mt,z=0,{text:"DRIFT ZONE",more:"Stay sideways to the end",secs:1,tone:880};if(I&&mt===I)L.drifting&&!L.air&&(z+=Math.abs(Math.sin(Rt(L.lead,-1.2,1.2)))*Math.hypot(L.vx,L.vz)*J*10);else if(I){let bt=I,Qt=z;if(I=null,Qt>20)return U(bt,Qt)}return null}}}var x_=3.4,CT=26,__=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],ls={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},IT={"Apex Annie":58,"Dusty Miles":53.5,"Backfire Bob":49},lm=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Kt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),cm=(n,t,e)=>[[Dt(1.5,.18,.06),16774088,0,e,n],[Dt(1.5,.18,.06),16726576,0,e,-t]],PT=[()=>oe([[Dt(1.8,.62,4),16777215,0,.72],[Dt(1.6,.58,2.2),1778224,0,1.3,-.35],[Dt(1.5,.12,1.8),16777215,0,1.62,-.4],...cm(2.02,2.02,.78),...lm(.82,1.25)]),()=>oe([[Dt(1.95,1.75,4.6),16777215,0,1.4],[Dt(1.75,.62,.1),1778224,0,1.75,2.3],[Dt(1.99,.5,1),1778224,0,1.75,1.35],...cm(2.33,2.33,.8),...lm(.86,1.5)]),()=>oe([[Dt(1.9,.6,4.9),16777215,0,.85],[Dt(1.7,.75,1.6),1778224,0,1.45,.45],[Dt(1.6,.12,1.4),16777215,0,1.86,.4],[Dt(1.5,.1,1.9),2764602,0,1.17,-1.4],...cm(2.47,2.47,.9),...lm(.86,1.55)])];function y_(n,t,e){let i=Math.PI*2,s=(A,I)=>[Math.sin(A)*I,Math.cos(A)*I],r=(A,I,z)=>{let q=Math.ceil(Math.abs(z-I)*A/3);return Array.from({length:q},(F,H)=>s(I+(z-I)*H/q,A))},o=(A,I,z)=>{let q=Math.ceil(Math.abs(z-I)/3);return Array.from({length:q},(F,H)=>s(A,I+(z-I)*H/q))};function a(A){let I=A.length,z=X=>A[(X+I)%I],q=A.map((X,L)=>{let[J,nt]=z(L-1),[Z,pt]=z(L+1),lt=Math.hypot(Z-J,pt-nt)||1;return[X[0]-(pt-nt)/lt*x_,X[1]+(Z-J)/lt*x_]});for(let X=0;X<3;X++)q=q.map((L,J)=>{let nt=[0,0];for(let Z=-3;Z<=3;Z++){let pt=q[(J+Z+I)%I];nt[0]+=pt[0]/7,nt[1]+=pt[1]/7}return nt});let F=q.map((X,L)=>Math.hypot(q[(L+1)%I][0]-X[0],q[(L+1)%I][1]-X[1])||.01),H=q.map((X,L)=>Math.atan2(q[(L+1)%I][0]-X[0],q[(L+1)%I][1]-X[1])),U=H.map((X,L)=>Math.abs(Ne(H[(L+I-2)%I],H[(L+2)%I]))/(F[L]*4));return{pts:q,len:F,h:H,bend:U,N:I}}let l=t.spokes,c=[];for(let A of t.rings)c.push(a(r(A,0,i)),a(r(A,i,0)));l.forEach((A,I)=>{let z=l[I+1]??l[0]+i,q=[...o(A,0,t.ring),...r(t.ring,A,z),...o(z,t.ring,0)];c.push(a(q),a([...q].reverse()))});let h=t.random,d=new nn,f=21,u=PT.map(A=>{let I=new Fi(A(),Hn,f/3);return I.castShadow=!0,I.frustumCulled=!1,n.add(I),I}),m=Array.from({length:f},(A,I)=>{let z=I%3,q=Math.floor(I/3),F=c[I%c.length];return u[z].setColorAt(q,new Et(__[Math.floor(h()*__.length)])),{kind:z,slot:q,road:F,at:h()*F.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),_=e.map((A,I)=>({rival:A,road:c[I*2%c.length],at:(I+.5)/3*c[I*2%c.length].N,v:0,top:24+I*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),g=[...m,..._],x=(A,I)=>{for(;I>0;){let z=Math.floor(A.at)%A.road.N,q=(1-A.at%1)*A.road.len[z];if(I<q){A.at+=I/A.road.len[z];break}I-=q,A.at=Math.floor(A.at)+1,A.at>=A.road.N&&(A.at-=A.road.N)}};function v(A){let{pts:I,h:z,N:q}=A.road,F=Math.floor(A.at)%q,H=A.at%1,U=I[F],X=I[(F+1)%q];A.x=Pe(U[0],X[0],H)+A.knock[0],A.z=Pe(U[1],X[1],H)+A.knock[1],A.h=z[F]+Ne(z[F],z[(F+1)%q])*H}for(let A of g)v(A);let w=(A,I)=>{let z=Math.floor(A.at),q=99;for(let F=0;F<14;F++)q=Math.min(q,Math.sqrt(I/Math.max(1e-4,A.road.bend[(z+F)%A.road.N])+F*3*14));return q},y=null,E=null,M=4,p=new De;{let A=(q,F)=>Object.assign(new Ie({color:new Et(16761375).multiplyScalar(F),transparent:q<1,opacity:q,depthWrite:q>=1,side:Oe}),{userData:{own:!0}}),I=new se(new Nn(6.4,.26,8,40),A(1,1.6)),z=new se(new Qn(.7,.7,70,8,1,!0),A(.22,1.4));I.position.y=1.6,z.position.y=35,p.add(I,z),p.visible=!1,n.add(p)}function b(A){let{road:I}=A,z=[],q=Math.floor(A.at),F=0;for(;z.length<ls.rings;)F+=I.len[q%I.N],q++,F>=ls.length*(z.length+1)/ls.rings&&z.push({x:I.pts[q%I.N][0],z:I.pts[q%I.N][1],h:I.h[q%I.N],after:F});for(let H of z)H.after=F-H.after;y={c:A,count:3,clock:0,route:z,next:0,left:F,mine:F},D(),E={text:`DUEL: ${A.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let D=()=>{let A=y.route[y.next];p.position.set(A.x,0,A.z),p.rotation.y=A.h,p.visible=!0};function R(A){y=null,p.visible=!1,M=ls.rest,E=A||E}function N(A,I,z){let q=y?.c===A&&y.count<=0,F=Math.sin(A.h),H=Math.cos(A.h);if(q)return Math.min(w(A,52),IT[A.rival.name]*(1-Rt((y.mine-y.left)/1400,-.05,.07)));let U=Math.min(A.top,w(A,9));if(y?.c===A)return Math.min(w(A,30),Math.max(U,Math.min(38,z)));let X=!1;for(let L of[...g,{x:I.x,z:I.z,v:z,h:I.h,me:!0}]){if(L===A||L.size<.5)continue;let J=L.x-A.x,nt=L.z-A.z,Z=J*F+nt*H;if(Z<0||Z>CT||Math.abs(J*H-nt*F)>2.3)continue;let pt=Math.cos(Ne(A.h,L.h));!L.me&&pt<.4||(U=Math.min(U,Math.max(0,L.v*pt)+Math.max(0,Z-8)*.9),L.me&&Z<12&&z<3&&(X=!0))}return A.blocked=X,G(A,I,z)?0:U}function G(A,I,z){if(z<8||A.v<.1&&A.calm||Math.abs(A.x-I.x)>160||Math.abs(A.z-I.z)>160||Math.abs(Math.cos(Ne(A.h,Math.atan2(I.vx,I.vz))))>.75)return!1;let q=A.x-I.x,F=A.z-I.z;if(Math.abs(q*I.vz-F*I.vx)/z<4.2)return!1;let U=Math.max(A.v,7),X=Math.sin(A.h)*U,L=Math.cos(A.h)*U;for(let J=.1;J<2.1;J+=.1)if(Math.hypot(q+(X-I.vx)*J,F+(L-I.vz)*J)<6.5)return!0;return!1}return{solids:(A,I)=>g.filter(z=>z.size>.9&&Math.abs(z.x-A)<14&&Math.abs(z.z-I)<14).map(z=>({x:z.x,z:z.z,r:1.15,car:z})),bump(A,I,z){A.shove[0]=Rt(A.shove[0]-I*.9,-2,2),A.shove[1]=Rt(A.shove[1]-z*.9,-2,2),A.calm||(A.v*=.7),A.calm=2},get target(){if(!y)return null;let{x:A,z:I}=y.route[y.next];return{x:A,z:I,name:y.next===ls.rings-1?"Finish":`Ring ${y.next+1}`}},get line(){if(!y)return"";if(y.count>0)return`\u{1F3C1} Duel with ${y.c.rival.name}`;let A=Math.round(y.left-y.mine);return`\u{1F3C1} ${Dr(y.mine,5)} to go, ${A<0?"behind":"ahead"} by ${Dr(Math.abs(A))}`},get busy(){return!!y||M>ls.rest-3},get duel(){return y},cars:m,cruisers:_,get dots(){return e[0].car.visible?_.map(A=>({x:A.x,z:A.z,paint:A.rival.paint})):[]},get heard(){return g.filter(A=>A.size>.5)},stop:()=>{y&&R({text:"",more:"Duel called off",tone:300})},summon(A,I){let z=_[A],q=0,F=1e9;return z.road.pts.forEach((H,U)=>{let X=(H[0]-I.x)**2+(H[1]-I.z)**2;X<F&&(F=X,q=U)}),z.at=q,v(z),M=0,z},update(A,I,z){let q=Math.hypot(A.vx,A.vz),F=Math.sin(A.h),H=Math.cos(A.h),U=!1;for(let L of g){let J=L.x-A.x,nt=L.z-A.z;if(Math.abs(J)>20||Math.abs(nt)>20||L.size<.9){L.side=9;continue}let Z=J*F+nt*H,pt=Math.abs(J*H-nt*F);L.side>0&&L.side<9&&Z<=0&&pt<3.5&&pt>1.9&&!L.calm&&q>27&&q-L.v*Math.cos(Ne(A.h,L.h))>14&&(U=!0),L.side=Z>0?Math.min(8,Z):0,Z<0&&(L.side=-1)}if(y){let L=y,J=Math.ceil(L.count);if(gate=L.route[L.next],off=Math.hypot(A.x-gate.x,A.z-gate.z),L.mine=off+gate.after,L.count>0)L.count-=I,L.count<=0?E={text:"GO",secs:.8,tone:990}:Math.ceil(L.count)<J&&(E={text:String(Math.ceil(L.count)),secs:.8,tone:440});else{L.clock+=I;let nt=L.c.rival.name;off<ls.reach&&L.next<ls.rings-1?(L.next++,D(),E={tone:700+L.next*60}):off<ls.reach?R({text:"YOU WIN!",more:`You beat ${nt} by ${Dr(Math.max(1,L.left))}`,secs:2.2,tone:1040,won:!0}):L.left<=0?R({text:`${nt.toUpperCase()} WINS`,more:`You were ${Math.round(L.mine)} m away. Catch them again for another go.`,secs:2.2,tone:330}):(off>700||L.clock>90)&&R({text:"",more:`${nt} drove off`,tone:300})}}else if(z){M=Math.max(0,M-I);for(let L of _){let J=Math.hypot(L.x-A.x,L.z-A.z);if(L.near=!M&&L.size>.9&&J<ls.near&&q>9&&Math.abs(Ne(L.h,A.h))<1?L.near+I:0,L.near>ls.wait){L.near=0,b(L);break}}}let X=E;return E=null,X||(U?{near:!0}:null)},frame(A,I,z,q,F){let H=Math.hypot(A.vx,A.vz);for(let U of g){let X=z(U)&&!(q&&U.slot>3),L=Math.hypot(U.x-A.x,U.z-A.z);X&&U.size<.05&&L<60&&I||(U.size=Rt(U.size+(X?1:-1)*I*3,0,1));let J=N(U,A,H),nt=y?.c===U&&y.count<=0;U.calm=Math.max(0,(U.calm||0)-I);let Z=U.calm&&!nt?Math.min(J,3):J;U.push=Rt((Z-U.v)*3,-24,nt?19:6),U.v=Math.max(0,U.v+U.push*I),x(U,U.v*I),nt&&(y.left-=U.v*I);for(let bt of[0,1])U.shove[bt]*=Math.exp(-I*.9),U.knock[bt]+=(U.shove[bt]-U.knock[bt])*Math.min(1,I*16);let pt=U.h;if(v(U),U.turn=I?Ne(pt,U.h)/I:0,U.blocked&&L<14?(U.stuck+=I,U.stuck>1.6&&(U.stuck=-5,F())):U.stuck>0?U.stuck=0:U.stuck=Math.min(0,U.stuck+I),!U.rival){d.position.set(U.x,0,U.z),d.rotation.set(0,U.h,0),d.scale.setScalar(Math.max(.001,U.size)),d.updateMatrix(),u[U.kind].setMatrixAt(U.slot,d.matrix);continue}let{car:lt}=U.rival,At=lt.userData;lt.visible=U.size>.02,lt.position.set(U.x,0,U.z),lt.scale.setScalar(Math.max(.02,U.size)),lt.rotation.set(0,U.h,0),U.rival.v=U.v,At.body.rotation.z=Rt(U.v*U.turn/42,-1,1)*.085,At.body.rotation.x=-Rt(U.push/36,-1,1)*.065;let mt=U.push<-7;At.halo.visible=mt,At.brake.emissiveIntensity=mt?3.4:2;for(let bt of At.wheels)bt.spin.rotation.x+=U.v*I/.52,bt.front&&(bt.hub.rotation.y=Rt(U.turn*.5,-.4,.4));for(let bt of At.flames)bt.visible=nt&&U.push>5,bt.visible&&bt.scale.set(1,1,.7+Math.random()*.5)}for(let U of u)U.instanceMatrix.needsUpdate=!0;p.children[0].rotation.y+=I*.8}}}var fc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>oe([[Kt(.3,.22,.5,10),16251131,0,-.95],[Kt(.42,.3,.5,10),16251131,0,-.45],[Kt(.2,.42,.8,10),16251131,0,.2],[Kt(.22,.2,.22,10),14689836,0,.64],[new Dn(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>oe([[Dt(1.24,1.24,1.24),13208906],[Dt(1.3,.16,1.3),10118448,0,.57],[Dt(1.3,.16,1.3),10118448,0,-.57],[Dt(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>oe([[Kt(.5,.5,1.3,12),3112182],[Kt(.53,.53,.1,12),16054011,0,.3],[Kt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>oe([[He(.36,1.1,10),16738842],[Kt(.17,.24,.2,10),16777215,0,.1],[Dt(.85,.08,.85),16738842,0,-.51]])}},hm=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),LT={pins:hm([1,2,3,4],1.7,0,1.5),crates:hm([4,3,2],1.36,1.3,0),barrels:hm([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},DT=["pins","crates","barrels","pins","cones","crates"],NT=26,UT=130;function v_(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(f=>DT.forEach(u=>{for(let m=0;m<400;m++){let _=f+(e()-.5)*2,g=60+e()*300,x=Math.sin(_)*g,v=Math.cos(_)*g,w=t.near(x,v);if(w.d<24||w.d>46||!t.clear(x,v)||i.some(R=>Math.hypot(R.x-x,R.z-v)<48))continue;let y=Math.atan2(x-w.x,v-w.z),E=Math.sin(y),M=Math.cos(y),p=u==="cones"?24:5,b=t.free(x,v,6);for(let R=-w.d+9;b&&R<=p;R+=5)b=t.free(x+E*R,v+M*R,3.4);if(!b)continue;let D={kind:u,x,z:v,h:y,items:[],awake:!1,down:0,clock:0};i.push(D);for(let[R,N,G]of LT[u]){let I={home:{x:x+M*R+E*N,y:G+fc[u].h/2,z:v-E*R+M*N,face:y},n:s[u].length};s[u].push(I),D.items.push(I),r(I)}return}}));function r(f){Object.assign(f,{...f.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new nn;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(fc).map(([f,u])=>{let m=new Fi(u.make(),Hn,Math.max(1,s[f].length));return m.castShadow=!0,m.frustumCulled=!1,n.add(m),s[f].forEach(_=>l(m,_)),[f,m]}));function l(f,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),f.setMatrixAt(u.n,o.matrix),f.instanceMatrix.needsUpdate=!0}let c=0;function h(f,u,m,_,g){u.hit||(u.hit=!0,f.down++,c++),Object.assign(u,{vx:m,vz:_,vy:Math.max(u.vy,g),moving:!0,tip:!1});let x=Math.hypot(m,_);x>.5&&(u.face=Math.atan2(m,_),u.spin=Math.min(14,1.5+x/fc[f.kind].h*.8)),f.awake=!0}function d(f,u,m){let _=fc[f.kind],g=()=>_.h/2+(_.flat-_.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let w=Math.PI/2,y=f.kind==="crates"?Math.round(u.roll/w)*w:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(y-u.roll)*Math.min(1,m*9),Math.abs(y-u.roll)<.02&&(u.roll=y,u.moving=!1),u.y=g();return}if(u.vy-=NT*m,u.x+=u.vx*m,u.y+=u.vy*m,u.z+=u.vz*m,u.roll+=u.spin*m,u.y<1.6){let w=Math.exp(-m*1.3);u.vx*=w,u.vz*=w,u.spin*=w}let x=g();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*_.spring:0;let v=Math.exp(-m*2.2);u.vx*=v,u.vz*=v,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/_.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let f=c;return c=0,f},update(f,u){let m=null,_=Math.sin(f.h),g=Math.cos(f.h),x=Math.hypot(f.vx,f.vz);for(let v of i){let w=Math.hypot(f.x-v.x,f.z-v.z);if(w>UT){if(v.down&&!v.awake){for(let E of v.items)r(E),l(a[v.kind],E);v.down=0}}else if(w<60&&x>1.5&&f.y<1.6){let{r:E}=fc[v.kind],M=!v.down;for(let p of v.items){if(p.y-f.y>2.1||p.moving&&p.hit&&p.vy>0)continue;let b=p.x-f.x,D=p.z-f.z,R=Rt(b*_+D*g,-1.2,1.2),N=b-_*R,G=D-g*R,A=Math.hypot(N,G);if(A>E+.95)continue;let I=.8+Math.random()*.35,z=(1+x*.07)/Math.max(.3,A);h(v,p,f.vx*I+N*z,f.vz*I+G*z,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),f.vx*=.994,f.vz*=.994}if(M&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let p of v.items)if(!p.hit){let b=.25+Math.random()*.45;h(v,p,f.vx*b+Math.random()*4-2,f.vz*b+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(m={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let E of v.items)if(E.moving&&(d(v,E,u),v.awake=v.awake||E.moving,E.moved=!0,v.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of v.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let p=Math.hypot(M.x-E.x,M.z-E.z)||1;h(v,M,E.vx*.55+(M.x-E.x)/p*1.6,E.vz*.55+(M.z-E.z)/p*1.6,1)}}let y=v.clock;v.clock+=u,v.kind==="pins"&&y<1.5&&v.clock>=1.5&&(m=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return m},frame(f){for(let u of i)for(let m of u.items)m.moved&&(l(a[u.kind],m),m.moved=!1);for(let u in a)a[u].visible=i.some(m=>m.kind===u&&Math.hypot(m.x-f.x,m.z-f.z)<260)}}}var cs=520,Ri=300,Nr=7,dc=160,Ps=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),pc={roam:{names:["woods","desert","highlands"],sky:()=>je.desert,seed:"free-roam",save:"",rings:[Ri],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...je.coast,peak:je.volcano.peak}),seed:"isles",save:"-isles",rings:[Ri,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:je.coast.sea.color}},vf=16761375,Mf=Math.PI*2/3,FT={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[37,30,26]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[41,33,28]}],zones:[0,1,2].map(n=>[n*Mf+.38,n*Mf+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[47,38,33]}],zones:[0,1,2].map(n=>[n*Mf+.38,n*Mf+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]}},OT=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),mc=(n,t)=>Math.floor(OT(n,t)/(Math.PI*2/3))%3;function BT(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Ps){let a=Rt(t*Math.sin(o)+e*Math.cos(o),0,Ri),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var kT=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Ps[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),Yn={len:16,width:10,high:3,soft:2.5};function zT(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>Yn.len+Yn.soft||a>Yn.width/2+Yn.soft)continue;let l=o<=Yn.len?o/Yn.len:1-(o-Yn.len)/Yn.soft;return Yn.high*l*Rt((Yn.width/2+Yn.soft-a)/Yn.soft,0,1)}return 0}function M_(n,t,e="roam",i=()=>{},s=[]){nm(n,t);let r=pc[e]||pc.roam,o=r.names,a=kT(r),l=r.save,c=(Q,it)=>BT(r.rings,Q,it),h=(Q,it)=>zT(a,Q,it),d=Ps[r.lake.region]+r.lake.turn,f={x:Math.sin(d)*r.lake.far,z:Math.cos(d)*r.lake.far,r:r.lake.r},u=new De,m=new De;u.add(m),n.add(u);let _=mn(kn(r.seed)),g=r.sky(),x=em(g,mn(5));n.add(x),n.fog=new Zr(g.fog,.0023);let v=Q=>Object.assign(Q,{userData:{own:!0}}),w=(Q,it,ot=!1)=>{let vt=new se(Q,it);return vt.receiveShadow=ot,u.add(vt),vt},y=(Q,it,ot,vt)=>{let It=new be;return It.setAttribute("position",new Zt(Q,3)),It.setAttribute("color",new Zt(it,3)),ot&&It.setAttribute("uv",new Zt(ot,2)),It.computeVertexNormals(),w(It,v(new ri({vertexColors:!0,side:Oe,map:vt||null})),!0)};{let Q=[],it=[],ot=o.map(Yt=>new Et(je[Yt].ground)),vt=new Et,It=180,V=[0,40,90,150,220,290,360,440,530,r.sea?560:720],wt=Yt=>{let ut=(Yt/(Math.PI*2/3)%3+3)%3,le=Math.floor(ut),Bt=ut-le;return vt.copy(ot[le]),Bt<.06?vt.lerp(ot[(le+2)%3],.5-Bt/.12):Bt>.94&&vt.lerp(ot[(le+1)%3],.5-(1-Bt)/.12),[vt.r,vt.g,vt.b]},Ot=(Yt,ut)=>[Math.sin(Yt)*ut,-.02,Math.cos(Yt)*ut];for(let Yt=0;Yt<It;Yt++){let ut=Yt/It*Math.PI*2,le=(Yt+1)/It*Math.PI*2;for(let Bt=0;Bt<V.length-1;Bt++)for(let[jt,O]of[[ut,V[Bt]],[le,V[Bt+1]],[le,V[Bt]],[ut,V[Bt]],[ut,V[Bt+1]],[le,V[Bt+1]]])Q.push(...Ot(jt,O)),it.push(...wt(jt))}if(y(Q,it),r.sea){let Yt=w(new Sr(3e3,40),v(new to({color:r.sea,specular:16771520,shininess:38})));Yt.rotation.x=-Math.PI/2,Yt.position.y=-1.2}}let E=(Q,it,ot,vt,It)=>{let V=[],wt=[],Ot=[],Yt=new Et(vt),ut=0;for(let le=0;le<Q.length-1;le++){let[Bt,jt]=Q[le],[O,C]=Q[le+1],et=Math.hypot(O-Bt,C-jt),Mt=(C-jt)/et*it,yt=-(O-Bt)/et*it;for(let[Lt,Nt,gt,xt]of[[Bt+Mt,jt+yt,0,ut],[Bt-Mt,jt-yt,1,ut],[O-Mt,C-yt,1,ut+et],[Bt+Mt,jt+yt,0,ut],[O-Mt,C-yt,1,ut+et],[O+Mt,C+yt,0,ut+et]])V.push(Lt,ot,Nt),wt.push(Yt.r,Yt.g,Yt.b),Ot.push(gt,xt/16);ut+=et}y(V,wt,Ot,It)},M=r.rings.map(Q=>Array.from({length:145},(it,ot)=>[Math.sin(ot/144*Math.PI*2)*Q,Math.cos(ot/144*Math.PI*2)*Q])),p=[...M,...Ps.map(Q=>[[0,0],[Math.sin(Q)*Ri,Math.cos(Q)*Ri]])];p.forEach((Q,it)=>{if(E(Q,Nr,.02+it*.002,5858432,js),it>=M.length)for(let ot=14;ot<Ri-14;ot+=9){let[vt,It]=Q[1],V=ot/Ri,wt=(ot+4)/Ri;E([[vt*V,It*V],[vt*wt,It*wt]],.16,.05,16774872)}});for(let Q of M)E(Q,.16,.05,16774872);let b=w(new Sr(f.r,48),v(new wi({color:r.lake.color||je[r.lake.place].patch,roughness:.15,metalness:.4})),!0);b.rotation.x=-Math.PI/2,b.position.set(f.x,.04,f.z);let D=new Map,R=new Map,N=new nn,G=(Q,it,ot)=>Math.floor(Q/ot)+","+Math.floor(it/ot),A=(Q,it,ot)=>{let vt=(ot===m?"x":"w")+G(Q,it,dc);if(!D.has(vt)){let It=new De;It.userData={x:(Math.floor(Q/dc)+.5)*dc,z:(Math.floor(it/dc)+.5)*dc},ot.add(It),D.set(vt,It)}return D.get(vt)},I=(Q,it,{parent:ot=u,shadow:vt=!1,material:It=Hn}={})=>{let V=new Map;for(let wt of it){let Ot=A(wt.x,wt.z,ot);V.has(Ot)||V.set(Ot,[]),V.get(Ot).push(wt)}for(let[wt,Ot]of V){let Yt=new Fi(Q,It,Ot.length);Ot.forEach((ut,le)=>{N.position.set(ut.x,0,ut.z),N.rotation.set(0,ut.rot||0,0),N.scale.setScalar(ut.sc||1),N.updateMatrix(),Yt.setMatrixAt(le,N.matrix)}),Yt.castShadow=vt,Yt.computeBoundingSphere(),wt.add(Yt)}},z=o.map(()=>[[],[],[],[]]),q=o.map(Q=>je[Q].thick),F=(Q,it)=>a.some(ot=>Math.hypot(Q-ot.x-Math.sin(ot.dir)*24,it-ot.z-Math.cos(ot.dir)*24)<52);for(let Q=-cs;Q<cs;Q+=21)for(let it=-cs;it<cs;it+=21){let ot=Q+_()*17,vt=it+_()*17,It=Math.hypot(ot,vt),V=_(),wt=.7+_()*.7,Ot=_()*7;if(It>cs-8||It<36||c(ot,vt).d<Nr+7||Math.hypot(ot-f.x,vt-f.z)<f.r+5||F(ot,vt)||V<.3)continue;let Yt=mc(ot,vt),ut=V<.55?3:V<.72?0:V<.88?1:2;if(z[Yt][ut].push({x:ot,z:vt,sc:wt,rot:Ot}),ut===3)continue;let le=G(ot,vt,20);R.has(le)||R.set(le,[]),R.get(le).push({x:ot,z:vt,r:q[Yt][ut]*wt})}o.forEach((Q,it)=>{let[ot,vt,It,V,wt]=mf[Q](),Ot=z[it][3].filter(ut=>Math.hypot(ut.x,ut.z)<Ri),Yt=z[it][3].filter(ut=>Math.hypot(ut.x,ut.z)>=Ri);for(let ut of Ot){let le=G(ut.x,ut.z,20);R.has(le)||R.set(le,[]),R.get(le).push({x:ut.x,z:ut.z,r:q[it][0]*ut.sc})}I(ot,[...z[it][0],...Ot],{shadow:!0}),I(ot,Yt,{parent:m}),I(vt,z[it][1],{shadow:!0}),I(It,z[it][2]),V&&I(V,z[it][1],{material:Cs}),wt&&I(wt,z[it][2],{material:Cs})});let H=Array.from({length:360},(Q,it)=>({x:Math.sin(it/360*Math.PI*2)*(cs+2),z:Math.cos(it/360*Math.PI*2)*(cs+2),rot:it/360*Math.PI*2}));I(oe([[Dt(.4,1.4,.4),14689836,0,.7],[Dt(9,.2,.1),16250094,0,1]]),H);for(let Q of a){let it=Yn.width+Yn.soft*2,ot=Yn.len+Yn.soft,vt=new Ei(it,ot,Math.round(it/1.25),Math.round(ot/1.25)).toNonIndexed(),It=vt.attributes.position,V=[];for(let wt=0;wt<It.count;wt++){let Ot=It.getX(wt),Yt=It.getY(wt)+ot/2,ut=Q.x+Math.sin(Q.dir)*Yt+Math.cos(Q.dir)*Ot,le=Q.z+Math.cos(Q.dir)*Yt-Math.sin(Q.dir)*Ot;It.setXYZ(wt,ut,h(ut,le)+.06,le);let Bt=new Et(Math.abs(Ot)>Yn.width/2||Yt>Yn.len?16742938:4033535);V.push(Bt.r,Bt.g,Bt.b)}vt.setAttribute("color",new Zt(V,3)),vt.computeVertexNormals(),w(vt,v(new ri({vertexColors:!0,side:Oe})),!0)}let U=Ps.map((Q,it)=>{let ot=new De,vt=185;for(let V of[-Nr-1.2,Nr+1.2]){let wt=new se(new Sn(.6,8,.6),co);wt.position.set(V,4,0),ot.add(wt)}let It=ba("SPEED TRAP",Nr*2+3,2.2,"#11141d","#ffd21f");return It.position.y=8,It.material.side=Oe,ot.add(It),ot.position.set(Math.sin(Q)*vt,0,Math.cos(Q)*vt),ot.rotation.y=Q+Math.PI,u.add(ot),{k:it,a:Q,far:vt}}),X=new Set((dt.get("wheels"+l)||[]).filter(Q=>Number.isInteger(Q))),L=[];for(let[Q,it]of Ps.entries()){L.push([Math.sin(it)*80,Math.cos(it)*80,1.3],[Math.sin(it)*265,Math.cos(it)*265,1.3]);let ot=it+Math.PI/3;L.push([Math.sin(ot)*Ri,Math.cos(ot)*Ri,1.3]);let vt=a[Q*r.ramps.length];L.push([vt.x+Math.sin(vt.dir)*30,vt.z+Math.cos(vt.dir)*30,3.6])}for(L.push([f.x,f.z,1.3]);L.length<24;){let Q=_()*Math.PI*2,it=90+_()*(cs-140),ot=Math.sin(Q)*it,vt=Math.cos(Q)*it;c(ot,vt).d>25&&!F(ot,vt)&&!(R.get(G(ot,vt,20))||[]).some(It=>Math.hypot(It.x-ot,It.z-vt)<It.r+4)&&L.push([ot,vt,1.3])}o.forEach((Q,it)=>{let ot=gf[Q]();for(let vt=0;vt<200;vt++){let It=Ps[it]+(_()-.5)*1.7,V=70+_()*190,wt=Math.sin(It)*V,Ot=Math.cos(It)*V,Yt=c(wt,Ot),ut=Yt.d>24&&!F(wt,Ot)&&Math.hypot(wt-f.x,Ot-f.z)>f.r+14&&!L.some(([jt,O])=>Math.hypot(jt-wt,O-Ot)<18);for(let jt=-1;jt<=1&&ut;jt++)for(let O=-1;O<=1;O++)(R.get(G(wt+jt*20,Ot+O*20,20))||[]).some(C=>Math.hypot(C.x-wt,C.z-Ot)<9+C.r)&&(ut=!1);if(!ut&&vt<199)continue;let le=[{x:wt,z:Ot,rot:Math.atan2(Yt.x-wt,Yt.z-Ot)}];I(ot.solid,le,{shadow:!0}),ot.glow&&I(ot.glow,le,{material:Cs});let Bt=G(wt,Ot,20);R.has(Bt)||R.set(Bt,[]),R.get(Bt).push({x:wt,z:Ot,r:5});break}});let J=new Qn(.35,.35,30,8,1,!0),nt=oe([[new Nn(.8,.22,8,20),vf],[new Dn(.22,8,6),vf],...[0,1,2,3,4].map(Q=>{let it=Q/5*Math.PI*2,ot=Dt(.14,.75,.14);return ot.rotateZ(it),[ot,vf,-Math.sin(it)*.38,Math.cos(it)*.38]})]),Z=v(new Ie({color:new Et(1.8,1.8,1.8),vertexColors:!0})),pt=v(new Ie({color:vf,transparent:!0,opacity:.22,depthWrite:!1,blending:oi,side:Oe})),lt=L.map(([Q,it,ot],vt)=>{let It=new De,V=new se(nt.clone(),Z),wt=new se(J,pt);return V.position.y=ot,wt.position.y=ot+17,It.add(V,wt),It.position.set(Q,0,it),It.visible=!X.has(vt),u.add(It),{n:vt,x:Q,y:ot,z:it,group:It,spinner:V}});nt.dispose();let At=(Q,it,ot)=>{if(Math.hypot(Q,it)>cs-12||F(Q,it))return!1;for(let vt=-1;vt<=1;vt++)for(let It=-1;It<=1;It++)if((R.get(G(Q+vt*20,it+It*20,20))||[]).some(V=>Math.hypot(V.x-Q,V.z-it)<V.r+ot))return!1;return!0},mt=g_(u,{...FT[pc[e]?e:"roam"],id:pc[e]?e:"roam",ring:Ri,half:Nr,spokes:Ps,free:At,pave:E,steel:co,save:l,random:mn(kn(r.seed+" events")),traps:U,ramp:a[0],driftMedals:[120,260,400],jumpMedals:[35,50,65]}),bt=v_(u,{spokes:Ps,near:c,free:At,random:mn(kn(r.seed+" smash")),clear:(Q,it)=>Math.hypot(Q,it)<cs-40&&Math.hypot(Q-f.x,it-f.z)>f.r+12&&!L.some(([ot,vt])=>Math.hypot(ot-Q,vt-it)<16)&&!mt.events.some(ot=>Math.hypot(ot.x-Q,ot.z-it)<22||ot.px!==void 0&&Math.hypot(ot.px-Q,ot.pz-it)<22)}),Qt=y_(u,{rings:r.rings,ring:Ri,spokes:Ps,random:mn(kn(r.seed+" traffic"))},s),qt={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},ne={...g},ye=new Et,ht=0,Ct=null,Tt=null,Wt=0,Pt=null;return{id:pc[e]?e:"roam",roam:!0,S:[qt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:ne,biomeName:o[0],placeAt:Q=>o[mc(Q.x,Q.z)],world:u,sky:x,extra:m,wheels:lt,found:X,roads:p,lake:f,edge:cs,heightAt:h,events:mt,traffic:Qt,smash:bt,count:()=>`${X.size}/${lt.length} wheels, ${mt.won()}/${mt.events.length} events`,surface(Q){ht=mc(Q.x,Q.z);let it=Math.hypot(Q.x-f.x,Q.z-f.z)<f.r,ot=je[o[ht]];qt.patch=it||c(Q.x,Q.z).d>Nr+.5&&Math.hypot(Q.x,Q.z)>18,ne.grip=it?r.lake.grip:ot.patchName==="ice"?4.2:ot.grip,ne.patchName=it?r.lake.word:ot.patchName==="ice"?"snow":ot.patchName,ne.dust=ot.dust},near(Q,it){let ot=[],vt=Math.floor(Q/20),It=Math.floor(it/20);for(let V=-1;V<=1;V++)for(let wt=-1;wt<=1;wt++){let Ot=R.get(`${vt+V},${It+wt}`);Ot&&ot.push(...Ot)}return ot.push(...Qt.solids(Q,it)),ot},nearestRoad:(Q,it)=>c(Q,it),update(Q,it){let ot=mt.update(Q,it,Qt.busy),vt=Qt.update(Q,it,!mt.line);ot=ot||vt;let It=bt.update(Q,it);It&&!ot&&(ot=mt.line?{nitro:It.nitro,strike:It.strike}:It);for(let wt of lt)!X.has(wt.n)&&Math.hypot(wt.x-Q.x,wt.z-Q.z)<3.2&&Math.abs(Q.y+1-wt.y)<3&&(X.add(wt.n),dt.set("wheels"+l,[...X]),wt.group.visible=!1,ot={text:X.size===lt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${X.size}/${lt.length}`,secs:2,tone:880});let V=Math.round(Math.hypot(Q.vx,Q.vz)*3.6);for(let wt of U){let Ot=Q.x*Math.sin(wt.a)+Q.z*Math.cos(wt.a),Yt=Math.abs(Q.x*Math.cos(wt.a)-Q.z*Math.sin(wt.a));if(Ct&&Yt<Nr+1&&(Ct[wt.k]-wt.far)*(Ot-wt.far)<0&&V>40){let ut=dt.get("trap"+l+wt.k)||0;V>ut&&dt.set("trap"+l+wt.k,V),ot=mt.record("trap"+wt.k,V)}}if(Ct=U.map(wt=>Q.x*Math.sin(wt.a)+Q.z*Math.cos(wt.a)),Q.air&&!Tt&&(Tt={x:Q.x,z:Q.z,t:0}),Tt&&Q.air&&(Tt.t+=it),Tt&&!Q.air){let wt=Math.round(Math.hypot(Q.x-Tt.x,Q.z-Tt.z));if(Tt.t>.45&&wt>=5){let Ot=dt.get("jump"+l)||0;wt>Ot&&dt.set("jump"+l,wt),ot=mt.record("jump",wt)}Tt=null}return ot},moved(){Ct=null,Tt=null,mt.stop(),Qt.stop()},frame(Q,it,ot,vt,It){Qt.frame(Q,it,()=>!ot&&!mt.target,vt,It),bt.frame(Q),Wt+=it;let V=je[o[mc(Q.x,Q.z)]].air;V!==Pt&&(Pt=V,i(V));for(let wt of lt)wt.spinner.rotation.y=Wt*2+wt.n;for(let wt of D.values())wt.visible=Math.hypot(wt.userData.x-Q.x,wt.userData.z-Q.z)<430;n.fog.color.lerp(ye.set(je[o[mc(Q.x,Q.z)]].fog),Math.min(1,it*1.5))}}}var HT="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",b_=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>HT[n%32]).join(""),um=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,fm=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],gc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?s?|practice-[a-z0-9]{1,8}",WC=new RegExp(`^(?:roam|roam-isles|${gc})$`);var uo=40,GT=.045;function S_(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),d=document.createElement("span");c.className="tag",c.append(h,d),e.append(c);let f=new Float32Array(uo*12),u=new Float32Array(uo*16),m=[];for(let v=0;v<uo-1;v++)for(let w of[0,2]){let y=v*4+w;m.push(y,y+1,y+5,y,y+5,y+4)}let _=new be;_.setIndex(m),_.setAttribute("position",new Ke(f,3)),_.setAttribute("color",new Ke(u,4));let g=new se(_,new Ie({vertexColors:!0,transparent:!0,depthWrite:!1,side:Oe,fog:!1}));g.frustumCulled=!1,n.add(g);let x={tag:c,dot:h,text:d,ribbon:g,geo:_,pos:f,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let d=l.trail.at(-1);d&&Math.hypot(d.x-c.x,d.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=GT,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>uo-1&&l.trail.shift());let f=[...l.trail,c],u=new Et(c.colour);for(let m=0;m<uo;m++){let _=f[Math.max(0,m-(uo-f.length))],g=Rt((m-(uo-f.length))/f.length,0,1),x=2.2,v=_.x-Math.sin(_.h)*x,w=_.z-Math.cos(_.h)*x,y=.3+g*.55,E=Math.cos(_.h)*y,M=-Math.sin(_.h)*y;l.pos.set([v-E,_.y+.75,w-M,v+E,_.y+.75,w+M,v,_.y+.45,w,v,_.y+1.15,w],m*12);for(let p=0;p<4;p++)l.col.set([u.r,u.g,u.b,g*.8],(m*4+p)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let f of i.keys())l.some(u=>u.id===f)||o(f);if(!l.length)return;t.updateMatrixWorld();let d=Math.tan(t.fov*Math.PI/360);for(let f of l){let u=i.get(f.id)||r(f.id);a(u,f,h),s.set(f.x,f.y+2.7,f.z).applyMatrix4(t.matrixWorldInverse);let m=s.z>-1,_=Math.max(1,Math.abs(s.z)),g=s.x/(_*d*t.aspect),x=m?-1:s.y/(_*d),v=m?"\u25BC ":g<-.92?"\u25C0 ":g>.92?"\u25B6 ":"";g=Rt(g,-.86,.86),x=Rt(x,-.62,.7),u.tag.style.transform=`translate(-50%,-100%) translate(${((g+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let w=Math.hypot(f.x-c.x,f.z-c.z),y=`${v}${f.name} ${Dr(w,w<100?1:10)}`;y!==u.said&&(u.said=y,u.text.textContent=y),u.dot.style.background=f.colour,u.tag.style.opacity=w<9&&!v?.35:1}}}}var E_="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",w_=280,er={go:.15,side:.25,turn:.06,high:.3};function dm(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(w_,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),d=n[Math.floor(h)],f=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,m=Pe(d[0],f[0],u),_=Pe(d[1],f[1],u),g=Pe(d[2],f[2],u),x=d[3]+Ne(d[3],f[3])*u,v=1/0,w=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let G=(i[N].pos.x-m)**2+(i[N].pos.z-g)**2;G<v&&(v=G,w=N)}o=w;let y=i[o],E=m-y.pos.x,M=g-y.pos.z,p=E*y.r.x+M*y.r.z,b=Rt(Math.round(((o-s)*hn+E*y.t.x+M*y.t.z-a)/er.go),0,255);a+=b*er.go;let D=_-y.pos.y-qn(y,p)-(E*y.t.x+M*y.t.z)*VT(i,o),R=b*65536+Rt(Math.round(p/er.side)+32,0,63)*1024+Rt(Math.round(Ne(Math.atan2(y.t.x,y.t.z),x)/er.turn)+16,0,31)*32+Rt(Math.round(D/er.high),0,31);for(let N of[262144,4096,64,1])l+=E_[Math.floor(R/N)%64]}return l}var VT=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/hn:0;function pm(n,t,e){if(n.length%4||n.length<40||n.length>w_*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,d)=>h*64+E_.indexOf(d),0);o+=Math.floor(c/65536)*er.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*er.side,turn:(Math.floor(c/32)%32-16)*er.turn,high:c%32*er.high})}let a=(l,c,h)=>{let[d,f,u,m]=[c-1,c,c+1,c+2].map(_=>r[Rt(_,0,r.length-1)][l]);return f+.5*h*(u-d+h*(2*d-5*f+4*u-m+h*(3*(f-u)+m-d)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),d=Math.floor(h),f=h-d,u=Rt(s+a("gone",d,f)/hn,0,i.length-1.001),m=Math.floor(u),_=u-m,g=i[m],x=i[m+1],v=Rt(a("side",d,f),-8,8),w=Math.atan2(g.t.x,g.t.z),y=E=>Pe(g.pos[E]+g.r[E]*v,x.pos[E]+x.r[E]*v,_);return[y("x"),Pe(g.pos.y,x.pos.y,_)+qn(g,v)+Math.max(0,Pe(r[d].high,r[d+1].high,f)),y("z"),w+Ne(w,Math.atan2(x.t.x,x.t.z))*_+Pe(r[d].turn,r[d+1].turn,f)]})}var Ur={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>xa.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},mm=Object.keys(Ur),WT=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${mm.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${Ur[n].glsl};`).join(`
`)}
  return 0.0;
}
`,bf="1.5",T_=n=>n.setRGB(n.r**bf,n.g**bf,n.b**bf);function A_(n){let t={uPattern:{value:0},uSecond:{value:new Et(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+WT).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+bf+" ) );")},t}var R_=(n,t,e)=>{n.uPattern.value=Math.max(0,mm.indexOf(t)),n.uSecond.value.set(e)},C_=(n,t,e,i)=>Ur[mm[n.uPattern.value]].look(t,e,i);var XT=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},wf=n=>Object.assign(new Ol(n),{onBeforeCompile:XT}),$T=(n,t)=>new Ie({color:new Et(n).multiplyScalar(t)}),I_=wf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Sf=wf({color:14278374,metalness:1,roughness:.18}),qT=new wi({color:1316379,metalness:.2,roughness:.6}),P_=new wi({color:1052948,roughness:.85}),YT=$T(16773583,2.3),ZT=new wi({color:14100014,roughness:.4});function Ef(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],d=xa.clamp((t-r)/(a-r),0,1),f=a-r,u=(l-s)/Math.max(.001,a-i)*f,m=(h-o)/Math.max(.001,c-r)*f,_=d*d,g=_*d;return(2*g-3*_+1)*o+(g-2*_+d)*u+(-2*g+3*_)*l+(g-_)*m}}var Ee=-2.16,Ze=2.3,U_={Comet:{width:[[Ee,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[Ze,.8]],shoulder:[[Ee,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[Ze,.47]],deck:[[Ee,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[Ze,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Ee,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[Ze,.96]],shoulder:[[Ee,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[Ze,.72]],deck:[[Ee,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[Ze,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Ee,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[Ze,.6]],shoulder:[[Ee,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[Ze,.4]],deck:[[Ee,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[Ze,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Ee,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[Ze,1]],shoulder:[[Ee,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[Ze,.8]],deck:[[Ee,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[Ze,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Ee,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[Ze,.72]],shoulder:[[Ee,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[Ze,.52]],deck:[[Ee,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[Ze,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Ee,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[Ze,.74]],shoulder:[[Ee,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[Ze,.74]],deck:[[Ee,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[Ze,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Ee,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[Ze,1]],shoulder:[[Ee,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[Ze,.9]],deck:[[Ee,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[Ze,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},JT=n=>({width:Ef(n.width),shoulder:Ef(n.shoulder),deck:Ef(n.deck)}),nr=.46,wa=[[1.36,.99],[-1.32,1.05]];function KT(n){let t=.32;for(let[e]of wa){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,nr+Math.sqrt(s*s-i*i)))}return t}function jT({width:n,shoulder:t,deck:e},i){let s=n(i),r=KT(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function Ea(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((d,f)=>{for(let u=e;u<=i;u++)r.push(n[f][u][0]*c,n[f][u][1],d)});for(let d=0;d<t.length-1;d++)if(s((t[d]+t[d+1])/2))for(let f=0;f<a-1;f++){let u=h+d*a+f,m=u+1,_=u+a,g=_+1;c>0?o.push(u,m,_,m,g,_):o.push(u,_,m,m,_,g)}}let l=new be;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function L_(n,t,e){let i=new Si([...n.map(([r,o])=>new _t(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new _t(-r,o))]),s=new Qr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function D_(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new ze().compose(new $(i,s,r),new Zi().setFromEuler(new Di(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,Lr(e)]))}}}var de=(n,t,e)=>new Sn(n,t,e),En=(n,t,e=16,i=n)=>new Qn(n,i,t,e),QT={};function t2(n){let t=U_[n],e=JT(t),{width:i,deck:s}=e,r=D_(),o=[];for(let M=0;M<=72;M++)o.push(Ee+(Ze-Ee)*M/72);let a=o.map(M=>jT(e,M));r.add("trim",Ea(a,o,0,3)),r.add("paint",Ea(a,o,3,9)),r.add("paint",L_(a[0],Ee,!1)),r.add("paint",L_(a.at(-1),Ze,!0));let l=Ef(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let p=l(M),b=s(M)-.02,D=Math.max(0,p-b),R=Math.min(1,D/.5);return[[.86-.06*R,b],[.84-.26*R,b+D*.9],[(.84-.26*R)*.86,b+D*.975],[0,b+D]]});r.add("glass",Ea(h,c,0,1)),r.add("paint",Ea(h,c,1,2));let d=t.front-.72;r.add("paint",Ea(h,c,2,3,M=>M>t.glassTail&&M<d)),r.add("glass",Ea(h,c,2,3,M=>M<=t.glassTail||M>=d));for(let M of[-1,1]){let p=Math.max(t.glassTail+.1,-.62),b=s(p);r.add("paint",de(.05,l(p)-b,.11),M*.71,(l(p)+b)/2-.02,p,0,0,M*.42);for(let D of[-.62,.62])r.add("trim",de(.012,.42,.018),M*(i(D)+.003),.66,D,0,0,M*-.04);r.add("chrome",de(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let f=i(2.2),u=s(Ze)-.43;if(r.add("trim",de(f*1.85,.05,.24),0,.29,2.2),r.add("trim",de(f*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",En(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",En(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",de(.5,.03,.03),0,.62,2.32),r.add("chrome",de(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",de(f*1.8,.2,.04),0,s(Ze)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",En(.115,.05,18),M,s(Ze)-.13,2.32,Math.PI/2),r.add("head",En(.09,.05,18),M,s(Ze)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",de(.74,.014,.03),0,s(Ze)+M,2.325)}else if(n==="Wisp")r.add("head",de(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",de(.56,.04,.24),M*f/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",de(.46,.045,.085),M*f/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",de(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let D=0;D<3;D++)r.add("trim",de(.05,.035,.5),M*(i(-.9)-.06+D*.012),.56+D*.085,-.9,.12);let p=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",de(.2,.035,.05),M*(b-.14),p-.03,t.front-.28),r.add("paint",de(.14,.085,.1),M*b,p,t.front-.28,0,M*.2)}let m=i(Ee),_=s(Ee)-.16;if(r.add("trim",de(m*1.8,.26,.05),0,_-.02,Ee-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let p of[0,.15])r.add("brake",En(.075,.05,16),M*(m-.2),_-.08+p,Ee-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let p=0;p<3;p++)r.add("brake",de(.15,.16,.04),M*(m-.2-p*.2),_,Ee-.045);else{if(r.add("brake",de(m*1.67,.085,.04),0,_+.02,Ee-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",de(.3,.05,.04),M,_-.08,Ee-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",En(.07,.05,16),M*.62,_-.1,Ee-.04,Math.PI/2)}r.add("chrome",de(.44,.12,.02),0,_-.085,Ee-.05),r.add("trim",de(.34,.05,.02),0,_-.085,Ee-.055),r.add("trim",de(1.7,.14,.3),0,.36,Ee+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",de(.035,.13,.36),M,.31,Ee);for(let M of[-.55,.55])r.add("chrome",En(.095,.2),M,.47,Ee-.04,Math.PI/2),r.add("trim",En(.068,.02),M,.47,Ee-.145,Math.PI/2);for(let[M,p]of wa)for(let b of[-1,1])r.add("trim",En(.25,.04,20),b*(p+.08),nr,M,0,0,Math.PI/2),r.add("caliper",de(.07,.14,.2),b*(p+.125),nr+.15,M);if(n==="Comet"){let M=new Si;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let p=new Ws(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});p.translate(0,0,-1.04),p.rotateY(-Math.PI/2),r.add("paint",p,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",de(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",de(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",de(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",de(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",de(1,.05,.09),0,1.57,.02);for(let p of[-.36,-.12,.12,.36])r.add("trim",de(.19,.14,.09),p,1.65,.02),r.add("head",de(.14,.09,.02),p,1.65,.07);for(let p of[-1,1])r.add("trim",de(.36,.32,.04),p*1.02,.3,-1.92);let M=new Nn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[p]of wa)for(let b of[-1,1])r.add("trim",M,b*(i(p)-.01),nr-.02,p)}else if(n==="Thumper"){let M=(p,b,D)=>{for(let R of[-1,1])for(let N=0;N<16;N++){let G=p+(b-p)*N/16,A=p+(b-p)*(N+1)/16,I=D(G),z=D(A);r.add("trim",de(.2,.012,Math.hypot(A-G,z-I)+.012),R*.2,(I+z)/2+.034,(G+A)/2,-Math.atan2(z-I,A-G))}};M(t.front,Ze-.06,s),M(t.glassTail,d,p=>l(p)-.03),r.add("paint",de(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",de(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",de(2,.07,.26),0,s(Ee)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",de(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",de(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",de(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",de(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",de(.88,.03,.04),0,2,M);r.add("caliper",de(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",de(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",En(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new Ki(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let p of[-1,1])r.add("paint",de(.1,.34,1.5),p*1.03,1.05,-1.38),r.add("trim",de(.13,.04,1.52),p*1.03,1.235,-1.38);r.add("paint",de(2,.34,.09),0,1.05,-2.1),r.add("trim",de(1.94,.03,1.42),0,.925,-1.38);for(let p of[-1,1])r.add("trim",En(.05,.72,10),p*.82,1.52,-.86),r.add("trim",En(.045,.95,10),p*.82,1.45,-1.18,.72);r.add("trim",En(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let p of[-.54,-.18,.18,.54])r.add("trim",En(.12,.1,14),p,1.98,-.86,Math.PI/2),r.add("head",En(.095,.1,14),p,1.98,-.84,Math.PI/2);for(let p of[-.42,.42])r.add("chrome",En(.04,.62,10),p,.62,2.44);for(let p of[.4,.66,.92])r.add("chrome",En(.04,p>.9?.9:1.5,10),0,p,2.45,0,0,Math.PI/2);r.add("trim",En(.05,.95,10),1,1.42,.78),r.add("trim",de(.13,.13,.16),1,1.9,.82);let M=new Nn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[p]of wa)for(let b of[-1,1])r.add("trim",M,b*(i(p)-.01),nr-.02,p);r.add("caliper",En(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Nn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Si;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let p=new Ws(M,{depth:.05,bevelEnabled:!1});p.translate(0,0,-.025),p.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",p,b*.9,.96,-1.65),r.add("paint",En(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let g=[[.27,-.2],[.4,-.22],[.455,-.17],[nr,-.08],[nr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,p])=>new _t(M,p)),x=new Ul(g,24);x.rotateZ(Math.PI/2);let v=D_(),w=t.spokes,y=new Nn(.29,.035,8,24);y.rotateY(Math.PI/2);for(let M of[-1,1]){v.add("rim",y,M*.19);for(let p=0;p<w*2;p++){let b=(Math.floor(p/2)/w+(p%2?.2:-.2)/w)*Math.PI*2;v.add("rim",de(.035,.27,.15/w+.006),M*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}v.add("rim",En(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,p)=>{let b=new Er(M,p,12,1,!0);return b.translate(0,p/2,0),b.rotateX(-Math.PI/2),b};return{lamp:_,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var F_=(n,t)=>new Ie({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:oi,depthWrite:!1,side:Oe}),e2=F_(16738836,1.15),n2=F_(3120383,1.25),i2=new Ui({map:Js(),color:16722462,transparent:!0,opacity:0,blending:oi,depthWrite:!1});function gm(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=wf({color:t,metalness:.75,roughness:.24,envMap:Sf.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var N_=85,s2=new ri({vertexColors:!0});function r2(n,t,e,i){let s=i.uSecond.value,r=new Et,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new Et,c=(d,f,u=0,m=0,_=0,g=1)=>{let x=d.index?d.toNonIndexed():d.clone(),v=x.attributes.position.count,w=new Float32Array(v*3);l.set(f);for(let y=0;y<v;y++)l.toArray(w,y*3);if(f===e)for(let y=0,E=x.attributes.position;y<v;y++)T_(r.copy(l).lerp(s,C_(i,E.getX(y),E.getY(y),E.getZ(y)))).toArray(w,y*3);x.deleteAttribute("uv"),x.scale(g,g,g),x.translate(u,m,_),x.setAttribute("color",new Ke(w,3)),a.push(x)};for(let[d,f]of Object.entries(n.body))o[d]!==void 0&&c(f,o[d],0,t.lift,0);for(let[d,f]of wa)for(let u of[-1,1]){let m=[u*f,nr*t.wheel,d,t.wheel];c(n.tyre,1052948,...m),c(n.rim,13225430,...m)}let h=new se(Lr(a).scale(t.size||1,t.size||1,t.size||1),s2);return h.castShadow=!0,h.visible=!1,a.forEach(d=>d.dispose()),h}function xm(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?N_-10:N_);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function xc(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),R_(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function Ls(n=15659509,t=!1,e="Comet"){let i=U_[e],s=QT[e]||=t2(e),r=new De,o=new De,a=i.size||1;r.add(o);let l=new De;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=wf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=A_(c),d=new wi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),f={paint:c,trim:qT,glass:I_,chrome:Sf,head:YT,brake:d,caliper:ZT,rubber:P_};for(let[x,v]of Object.entries(s.body)){let w=new se(v,f[x]);w.castShadow=x==="paint"||x==="trim",w.receiveShadow=x==="paint",l.add(w)}let u=[],m=[];for(let[x,v]of wa)for(let w of[-1,1]){let y=new De,E=new De;y.position.set(w*v*a,nr*i.wheel*a,x*a),y.scale.setScalar(i.wheel*a),y.add(E);let M=new se(s.tyre,P_);M.castShadow=!0;let p=new se(s.rim,Sf);m.push(p),E.add(M,p),r.add(y),u.push({hub:y,spin:E,front:x>0})}let _=[];for(let x of[-.55,.55]){let v=new De;v.position.set(x,.47,Ee-.14),v.visible=!1,v.add(new se(s.flameOuter,e2),new se(s.flameInner,n2)),l.add(v),_.push(v)}let g=new Ji(i2.clone());if(g.position.set(0,s.lamp,Ee-.12),g.scale.set(2.6,.7,1),g.visible=!1,l.add(g),t){let x=new Ie({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>r2(s,i,c.color,h),body:o,wheels:u,rims:m,flames:_,halo:g,skin:c,brake:d,shiny:[c,I_,Sf]},r}var hs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}},Pebble:{about:"Tiny bubble car: nitro fills faster, lower top speed",top:-3,accel:1.16,grip:1.12,loose:1,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{about:"Monster pickup: barriers barely slow it down",top:-1,accel:1.06,grip:.96,loose:1.4,tough:!0,need:{medals:11,wheels:32}}},fo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},_m={Bronze:1,Silver:2,Gold:3},po=()=>{let n=dt.get("tour");return n&&typeof n=="object"?n:{}},O_=(n,t)=>{let e=_m[n]||0;e>(dt.get("rank")||0)&&dt.set("rank",e);let i=po();t.startsWith("tour-")&&e>(i[t]||0)&&dt.set("tour",{...i,[t]:e})},ym=n=>Object.keys(_m).find(t=>_m[t]===n)||"",o2=()=>(dt.get("wheels")?.length||0)+(dt.get("wheels-isles")?.length||0),vm=n=>{let t=hs[n].need;if(!t)return!0;let e=Object.values(po());return o2()>=t.wheels||t.medal&&(dt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},B_=n=>{let t=hs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Mm=[{name:"Apex Annie",medal:"Gold",ease:1.07,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:50,corner:40,accel:13,lane:0}];function k_(n){return Mm.map(t=>{let e=Ls(t.paint,!1,t.body);return xc(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function a2({S:n,start:t,finish:e}){let i=n.reduce((s,r)=>s+Math.min(1,Math.abs(r.curve)/.02),0)/n.length;return(e-t)*hn/(53.5+17*i)}function z_(n,t){let{S:e,start:i,finish:s}=t,r=a2(t);for(let o of n){let a=t.biome.slick?.5+t.biome.slick/2:1,l=e.map(d=>Math.min(o.top,Math.sqrt(o.corner*a/Math.max(Math.abs(d.curve),1e-4))));for(let d=l.length-2;d>=0;d--)l[d]=Math.min(l[d],Math.sqrt(l[d+1]**2+44*hn));l[i]=0;for(let d=i+1;d<l.length;d++)l[d]=Math.min(l[d],Math.sqrt(l[d-1]**2+2*o.accel*hn));o.times=new Array(e.length).fill(0);for(let d=i+1;d<e.length;d++)o.times[d]=o.times[d-1]+hn/Math.max(3,(l[d]+l[d-1])/2);let c=r*o.ease/o.times[s],h=l.map(d=>d/c);o.times=o.times.map(d=>d*c),o.finishTime=o.times[s],c2(o,t,h,a/c/c)}}var l2={Gold:.955,Silver:.985,Bronze:1.035};function H_(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*l2[r.medal]))}var Tf=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function c2(n,t,e,i){let{S:s}=t,r=s.length,o=Tf(s.map((u,m)=>Rt(n.lane*(1-Math.min(1,n.times[m]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let m=o[u.i]>=u.off?1:-1,_=3.2;if(Math.abs(o[u.i]-u.off)>_)continue;let g=Math.abs(u.off+m*_)<6?u.off+m*_:u.off-m*_;for(let x=-30;x<=22;x++){let v=u.i+x;if(v<0||v>=r)continue;let w=Rt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Pe(o[v],g,w*w*(3-2*w))}}let a=s.map((u,m)=>[u.pos.x+u.r.x*o[m],u.pos.z+u.r.z*o[m]]),l=a.map((u,m)=>{let _=a[Math.min(m,r-2)],g=a[Math.min(m,r-2)+1];return Math.atan2(g[0]-_[0],g[1]-_[1])}),c=Tf(l.map((u,m)=>m?Ne(l[m-1],u)/hn:0),3),h=Tf(c.map((u,m)=>Math.sign(u)*.34*Rt((e[m]*e[m]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),d=Tf(e.map((u,m)=>m<r-1?(e[m+1]**2-u*u)/(2*hn):0),2),f=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&f.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/hn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:d,v:e,jumps:f,pull:t.biome.gravity||30}}function Af(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=Rt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1;else{let d=(h.i-i)*hn,f=Math.sign(d)*Rt((Math.abs(d)-30)/1500,0,.06);h.clock+=e*(1-f*a)*(h.form||1),h.chasing=f*a<-.02;let u=0,m=h.plan.line[h.i];for(let _ of s?[c,...n]:[]){let g=_===c?_.side:_.plan.line[_.i]+_.dodge,x=m+h.dodge-g;_!==h&&Math.abs(h.i-_.i)*hn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=Rt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-m,6-m)}_c(h,t)}}function _c(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=g=>Pe(g[s],g[s+1],c),c=Rt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,d=n.car.userData;n.x=Pe(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Pe(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let f=Pe(r.y,o.lift<r.lift-1?r.y:o.y,c)+qn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/hn;n.air=!1;for(let g of a.jumps){let x=i-g.at,v=g.y+g.up*x-a.pull/2*x*x;x>0&&x<4&&v>f&&(f=v,u=(g.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,f,n.z);let m=a.h[s]+Ne(a.h[s],a.h[s+1])*c,_=l(a.bend);n.car.rotation.set(-Math.atan(u),m+n.slip,n.air?0:Math.atan(r.bank)),d.body.rotation.z=Rt(n.v*n.v*_/42,-1,1)*.085,d.body.rotation.x=-Rt(n.push/36,-1,1)*.065,n.braking=n.push<-7,d.brake.emissiveIntensity=n.braking?3.4:2,d.halo.visible=n.braking;for(let g of d.wheels)g.spin.rotation.x=i*40,g.front&&(g.hub.rotation.y=Rt(_*9-n.slip*1.1,-.5,.5))}var xi=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"}],yc={Relaxed:.93,Normal:1,Expert:1.05},G_=[10,7,5,3],mo="You",bm=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([mo,...Mm.map(e=>e.name)].map(e=>[e,0])),last:[]}),Rf=n=>`tour-${xi[n.k].tracks[n.race]}${xi[n.k].how||""}`,Ta=n=>n.race>=xi[n.k].tracks.length,h2={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function V_(n,t){let[e,i]=h2[t.medal],s=mn(kn(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*yc[n.level]}function W_(n,t){t.forEach((e,i)=>{n.points[e]+=G_[i]}),n.last=t,n.race++,dt.set("cupNow",Ta(n)?null:n)}var Sm=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:G_[n.last.indexOf(t)]||0})),go=()=>{let n=dt.get("cups");return n&&typeof n=="object"?n:{}};function X_(n,t){let e=go(),i=xi[n.k].name;t<(e[i]||9)&&dt.set("cups",{...e,[i]:t})}function Cf(){let n=dt.get("cupNow"),t=n&&xi[n.k]&&yc[n.level]&&bm(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Ta(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var Em={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function $_(n){let t=go(),e=Cf();return xi.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(d=>`${(i.how==="s"?lo(zn[d-1][1]):je[zn[d-1][1]]).emoji} ${zn[d-1][0]}`).join(", ");let c=t[i.name],h=c?`${Em[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var q_=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],u2=[14723374,12174550,12154431];function Y_(n){let t=null,e=0,i=new $;function s(){t=new De,q_.slice(0,3).forEach(({x:o,h:a},l)=>{li(3.7,a,5.6,1778227,o,a/2,0,t),li(3.8,.12,5.7,u2[l],o,a-.04,0,t);let c=ba(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:d,car:f},u)=>{let{x:m,h:_,z:g=0}=q_[u],x=new $(m,_+.02,g).applyAxisAngle(new $(0,1,0),c).add(t.position);d?h={x:x.x,y:x.y,z:x.z,h:c}:(f.position.copy(x),f.rotation.set(0,c,0),f.visible=!0,r(f.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var vc=20,If=["TV","Chase","Low","Above","Free"],Z_=["roadside","low","roadside","above","front","roadside","chase","circle"],j_=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],J_=10,K_=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Q_(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,d=0,f=0,u=0,m=new $,_=new $;function g(y,E,M){let p=Math.max(0,E),b=1/0;for(let D=p;D<=Math.min(t.n,M);D++){let R=t.S[D].pos,N=(R.x-y[0])**2+(R.z-y[2])**2;N<b&&(b=N,p=D)}return p}let x=(y,E=y.i)=>{let M=t.S[E];return(y.x-M.pos.x)*M.r.x+(y.z-M.pos.z)*M.r.z};function v(y){let E=n.position,M=g([E.x,0,E.z],y.i-10,y.i+10),p=t.S[M],b=x(E,M),D=b-Rt(b,-pe-.3,pe+.3);E.x-=p.r.x*D,E.z-=p.r.z*D,E.y=Math.max(E.y,p.y+qn(p,b)+.5)}function w(y,E,M){h-=M;let p=c==="roadside"&&y.i>u&&Math.hypot(m.x-y.x,m.z-y.z)>46;if(h>0&&!p)return c;let b=D=>t.S.slice(y.i,y.i+D).some(R=>R.tunnel);if(c=Z_[l++%Z_.length],h=4.2+l*7%5*.4,d=y.h,c==="roadside"){let D=y.i+Math.round(Rt(E*1.5,24,88)/hn),R=l%4<2?1:-1,N=0,G=0;for(let A=0;A<24&&!G;A++){let I=D+(A>>1)*2,z=A%2?-R:R;!t.beside.some(([q,F,H])=>F===z&&Math.abs(q-I)<=H)&&!t.S.slice(Math.max(0,I-30),I+4).some(q=>q.lift)&&(N=I,G=z)}if(!G||N>t.n-3||b(N-y.i+14))c="low";else{let A=t.S[N],I=G*(pe+2.6);m.set(A.pos.x+A.r.x*I,A.pos.y+qn(A,I)+1.8+l%3*.9,A.pos.z+A.r.z*I),u=N,h=7}}else(c==="above"||c==="circle")&&b(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/vc)},load(y){({track:t,path:e,tape:i=null,hits:s=[]}=y),l=0,this.seek(0)},seek(y){r=Rt(y,0,this.length),a=0,h=0;let E=Math.floor(r*vc);o=i?i[E][0]:g(e[E],0,t.n)},play(y){return this.paused?!1:r>=this.length?(a+=y)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+y*this.speed),!1)},pose(y,E){let M=Math.min(e.length-2,Math.floor(r*vc)),p=Rt(r*vc-M,0,1),b=H=>e[Rt(H,0,e.length-1)],[D,R,N,G]=[M-1,M,M+1,M+2].map(b),A=Math.hypot(N[0]-R[0],N[2]-R[2])>12;y.x=A?R[0]:K_(D[0],R[0],N[0],G[0],p),y.z=A?R[2]:K_(D[2],R[2],N[2],G[2],p),y.y=A?R[1]:Pe(R[1],N[1],p),y.h=R[3]+Ne(R[3],N[3])*p;let I=r>=this.length||A?0:vc;if(y.vx=(N[0]-R[0])*I,y.vz=(N[2]-R[2])*I,y.vy=(N[1]-R[1])*I,!i)return y.i=o=g(R,o-2,o+12),y.drifting=y.air=!1,y.boost=y.steer=y.charge=0,null;let z=i[M],q=i[M+1]||z,F=H=>Pe(z[H],q[H],p);return y.i=z[0],y.drifting=!!z[1],y.boost=z[2],y.air=!!z[3],y.steer=F(4),y.charge=z[5],y.lead=F(6),E.roll=F(7),E.pitch=F(8),E.y=F(9),y.drifting&&(y.h-=y.steer*.2),z.slice(J_).map((H,U)=>F(J_+U))},hitsSoFar:()=>s.filter(y=>y.at<=r),film(y,E){let M=Math.hypot(y.vx,y.vz),p=n.aspect<1?1.35:1;d+=Ne(d,y.h)*(1-Math.exp(-7*E)),f+=E*.3;let b=(N,G,A)=>n.position.set(y.x+Math.sin(N)*G*p,y.y+A,y.z+Math.cos(N)*G*p),D=50;_.set(y.x,y.y+.8,y.z);let R=this.shot==="TV"?w(y,M,E):this.shot.toLowerCase();if(R==="roadside")n.position.copy(m),D=Rt(Math.atan(5.5*p/Math.max(4,m.distanceTo(_)))*115,12,62);else if(R==="chase")b(d+Math.PI,7.4,2.7),_.y+=.5,D=62;else if(R==="low")b(d+Math.PI*(x(y)>0?1.2:.8),5,.75),_.x+=Math.sin(y.h)*3,_.z+=Math.cos(y.h)*3,D=66;else if(R==="front")b(d+.35,6.4,1.3),D=56;else if(R==="above")b(d+Math.PI*.85,19,15),D=44;else if(R==="circle")b(f,9.5,2.6),D=52;else{let{yaw:N,up:G,far:A}=this.free,I=Math.cos(G)*A;n.position.set(y.x+Math.sin(N)*I,y.y+.7+Math.sin(G)*A,y.z+Math.cos(N)*I)}["chase","low","front","circle"].includes(R)&&v(y),n.lookAt(_),n.fov=D,n.updateProjectionMatrix()}}}async function ty(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let d=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[d]}))try{return await navigator.share({files:[d]}),""}catch(u){if(u.name==="AbortError")return""}let f=document.createElement("a");return f.href=URL.createObjectURL(h),f.download=e,f.click(),setTimeout(()=>URL.revokeObjectURL(f.href),1e4),"Photo saved to your downloads."}var Aa={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},ey=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,ny=()=>Object.fromEntries(Object.entries(Aa).map(([n,[,t]])=>[n,[...t]])),zi=ny();{let n=dt.get("keys");n&&Object.keys(Aa).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>ey.test(e)))&&(zi=Object.fromEntries(Object.keys(Aa).map(t=>[t,n[t].slice(0,2)])))}var Pf=n=>Object.keys(zi).find(t=>zi[t].includes(n));function iy(n,t){if(!ey.test(t))return!1;let e=zi[n][0],i=Pf(t);return i===n?zi[n].sort((s,r)=>(r===t)-(s===t)):(i&&(zi[i]=zi[i].filter(s=>s!==t),zi[i].length||(zi[i]=[e])),zi[n][0]=t),dt.set("keys",zi),!0}function sy(){zi=ny(),dt.drop(n=>n==="keys")}var ry=null,oy=async()=>{try{ry=await navigator.keyboard?.getLayoutMap?.()}catch{}},wm={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},f2=n=>(!wm[n]||wm[n].length===1&&!n.startsWith("Arrow"))&&ry?.get(n)?.toUpperCase()||wm[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Zn=n=>[...new Set(zi[n].map(f2))];var ly="BOOTSPRINT1.",xo=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,Lf=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},Ra=(n,t,e=()=>!1)=>{let i={...Lf(n)};for(let[s,r]of Object.entries(Lf(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&xo(r)&&(i[s]=xo(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},Tm=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),Df={tour:Ra,stats:Ra,eventWins:Ra,cups:(n,t)=>Ra(n,t,()=>!0),events:(n,t)=>Ra(n,t,e=>e.startsWith("trial")),"events-isles":(n,t)=>Ra(n,t,e=>e.startsWith("trial")),wheels:(n,t)=>Tm(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),"wheels-isles":(n,t)=>Tm(n,t,e=>Number.isInteger(e)&&e>=0&&e<24),badges:(n,t)=>Tm(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!xo(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of["rank","jump","jump-isles",...[0,1,2].flatMap(t=>["trap"+t,"trap-isles"+t])])Df[n]=(t,e)=>xo(e)?xo(t)?Math.max(t,e):e:t;var d2=new RegExp(`^(?:${gc})$`);async function cy(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var ay=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},p2=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function hy(){let n={best:{}};for(let e in Df){let i=dt.get(e);i!==null&&(n[e]=i)}for(let e of dt.names())if(e.startsWith("best4.")&&!e.includes("practice")){let i=dt.get(e);xo(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return ly+(typeof CompressionStream=="function"?"z"+ay(await cy(t,new CompressionStream("deflate-raw"))):"p"+ay(t))}async function uy(n){let t=new RegExp(`${ly.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=p2(t[2]);if(t[1]==="z"&&(s=await cy(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=Lf(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}for(let s in Df)if(e[s]!==void 0&&e[s]!==null){let r=Df[s](dt.get(s),e[s]);r!=null&&dt.set(s,r)}let i=0;for(let[s,r]of Object.entries(Lf(e.best)).slice(0,1e3)){if(!d2.test(s)||!Array.isArray(r)||!r.every(xo)||r[0]<20||r.length>8)continue;let o=dt.get("best4."+s);o&&o.time<=r[0]||(dt.set("best4."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var Jn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),dy=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ti=()=>dy(new Date),m2=()=>{let n=new Date;return n.setDate(n.getDate()-1),dy(n)};function Am(){let n=dt.get("streak");return n&&(n.day===ti()||n.day===m2())?n.n|0:0}function py(){let n=dt.get("streak");if(n?.day===ti())return n.n|0;let t=Am()+1;return dt.set("streak",{day:ti(),n:t}),t}function my(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function gy(n){let t=new RegExp(`^#race=(${gc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function Nf(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function xy(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Ca={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},fy=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function _y({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:d}){let f=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":""}`:" practice",u=[`\u{1F525} ${fy(l,"drift boost")}`,c?`\u{1F4A5} ${fy(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+f,`${i} ${e}`,`${Ca[r||""]} ${Jn(s)}, ${o} place`,a.map(m=>Ca[m]).join(""),u.join("  "),d&&`Beat my time: ${d}`].filter(Boolean).join(`
`)}var by=n=>{let t=dt.get(n);return t&&typeof t=="object"?t:{}},Ia=by("stats"),Ff=by("goals"),Pa=!1;function Of(){let n=ti();return Ff.day!==n&&(Ff={day:n,n:{},done:[]}),Ff}var Rm=!1,Cm=n=>{Rm=n};function un(n,t=1){if(Rm)return;let e=Of();Ia[n]=(Ia[n]||0)+t,e.n[n]=(e.n[n]||0)+t,Pa=!0}function _o(n,t){if(Rm)return;let e=Of();t>(Ia[n]||0)&&(Ia[n]=t,Pa=!0),t>(e.n[n]||0)&&(e.n[n]=t,Pa=!0)}function sr(){!Pa||sr.off||(Pa=!1,dt.set("stats",Ia),dt.set("goals",Ff))}function Im(){Pa=!1,sr.off=!0}var Ue=n=>Ia[n]||0,ir=n=>n===1?"":"s",yy=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${ir(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${ir(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${ir(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${ir(n)}`,[1,2]],["km",n=>`Drive ${ho(n)}`,[6,9,15]],["roamKm",n=>`Drive ${ho(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${ir(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${ir(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${ir(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${ir(n)} in free roam`,[1,2]],...Object.entries(je).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${ir(e)} in ${t.label}`,[1,2]])];function Bf(){let n=Of(),t=mn(kn("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=yy[Math.floor(t()*yy.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${Is(o).split(" ")[0]} of ${ho(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function Pm(){let n=Bf().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Of().done.push(t.i),un("stars");return n.length&&sr(),n}var yo=()=>Math.floor(Ue("stars")),g2=()=>(dt.get("wheels")?.length||0)+(dt.get("wheels-isles")?.length||0),Uf=(n,t=1)=>Object.entries(po()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,vy=()=>Object.values(go()).filter(n=>n===1).length,My=n=>ho(Math.floor(n)),x2=[["\u{1F3C1}","First Finish","Finish a race",()=>Ue("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>Ue("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>Ue("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>Ue("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>Ue("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>Ue("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>Ue("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>Ue("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${tr(285)}`,()=>Ue("top"),285,tr],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>Ue("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${ho(500)}`,()=>Ue("km"),500,My],["\u{1F949}","Medal Wall",`Win a medal on all ${zn.length} tracks`,()=>Uf(""),zn.length],["\u{1F947}","Golden",`Win gold on all ${zn.length} tracks`,()=>Uf("",3),zn.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>Uf("s$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>Uf("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",vy,1],["\u{1F451}","Clean Sweep",`Win all ${xi.length} cups`,vy,xi.length],["\u{1F6DE}","Explorer","Find all 48 gold wheels in the open maps",g2,48],["\u{1F5FA}\uFE0F","Open Road","Win a medal in all 20 events in the open maps",()=>Object.keys(dt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>Ue("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>Ue("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>Ue("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>Ue("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>Ue("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${ho(15)} in one marathon`,()=>Ue("marathonKm"),15,My]],Mc=()=>x2.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function Lm(){let n=dt.get("badges")||[],t=Mc().filter(e=>e.won&&!n.includes(e.name));return t.length&&dt.set("badges",[...n,...t.map(e=>e.name)]),t}function Sy(){dt.drop(e=>/^best4\.practice-/.test(e));let n=new Date;n.setDate(n.getDate()-14);let t=n.toISOString().slice(0,10);for(let e of dt.names())if(/^best4\.\d{4}-/.test(e)&&e.slice(6)<t){let i=dt.get(e);i?.path&&dt.set(e,{time:i.time,splits:i.splits})}}var _2={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},bc=[56,20,56],Ey={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},y2=Ey.rain.drops,v2=120,Dm=30,Nm=1400;function wy(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(U,X)=>{let L=Math.random()*Math.PI*2,J=4+Math.random()*7;i.set([Math.cos(L)*J,Math.sin(L)*J*.65,X],U*3)};for(let U=0;U<70;U++)r(U,-5-Math.random()*40);let o=new be;o.setAttribute("position",new Ke(s,3));let a=new Mr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new Kr(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:v2},()=>{let U=new Ji(new Ui({map:Js(),transparent:!0,depthWrite:!1}));return U.visible=!1,n.add(U),{m:U,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new Ei(.38,1);h.rotateX(-Math.PI/2);let d=new Fi(h,new Ie({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),Nm);d.frustumCulled=!1,d.count=0,n.add(d);let f=[null,null],u=new nn,m=new $,_=new Float32Array(Dm*6),g=new be;g.setAttribute("position",new Ke(_,3));let x=new Kr(g,new Mr({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:oi}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:Dm},()=>({p:new $,v:new $,life:0})),w=0,y=0,E=0,M=420,p=Float32Array.from({length:M*4},()=>Math.random()),b=new Float32Array(M*3),D=new be;D.setAttribute("position",new Ke(b,3));let R=new Gs({map:Js(),transparent:!0,depthWrite:!1,opacity:.85}),N=new br(D,R);N.frustumCulled=!1,N.visible=!1,n.add(N);let G=null,A=0,I=new Float32Array(y2*6),z=new be;z.setAttribute("position",new Ke(I,3));let q=new Kr(z,new Mr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));q.frustumCulled=!1,q.visible=!1,n.add(q);let F=null,H=(U,X)=>(U%X+X)%X;return{air(U){if(F=Ey[U]||null,F&&q.material.color.set(F.color).multiplyScalar(F.bright),G=_2[U]||null,!G)return;let[X,L,,,J,nt]=G;R.color.set(X).multiplyScalar(nt?2:1),R.size=L*2,R.blending=nt?oi:Cr,R.needsUpdate=!0,D.setDrawRange(0,J)},drift(U,X,L,J){if(q.visible=!!F&&L,A+=U,q.visible){let{box:mt,up:bt,speed:Qt,drift:qt,tail:ne}=F,ye=Math.floor(F.drops*(J?.4:1)),ht=[X.x,X.y+bt,X.z];z.setDrawRange(0,ye*2);for(let Ct=0;Ct<ye;Ct++){let Tt=p[Ct*2%p.length],Wt=p[(Ct*2+1)%p.length],Pt=p[Ct*3%p.length],Q=Qt*(1+Tt*.32),it=[Tt*97*mt[0]/44+A*qt[0],Wt*61*mt[1]/22-A*Q,Pt*83*mt[2]/44+A*qt[1]];for(let ot=0;ot<3;ot++)it[ot]=ht[ot]+H(it[ot]-ht[ot],mt[ot])-mt[ot]/2;I.set([it[0],it[1],it[2],it[0]+ne[0],it[1]+ne[1],it[2]+ne[2]],Ct*6)}z.attributes.position.needsUpdate=!0}if(N.visible=!!G&&L,!N.visible)return;let[,,nt,Z,pt,,lt=0]=G,At=[X.x,X.y+2,X.z];for(let mt=0;mt<pt;mt++){let bt=p[mt*4],Qt=p[mt*4+1],qt=p[mt*4+2],ne=.7+p[mt*4+3]*.6,ye=[bt*bc[0]+A*lt*ne+Math.sin(A*ne+bt*40)*Z,Qt*bc[1]-A*nt*ne,qt*bc[2]+Math.cos(A*ne*.8+qt*40)*Z];for(let ht=0;ht<3;ht++)b[mt*3+ht]=At[ht]+H(ye[ht]-At[ht],bc[ht])-bc[ht]/2}D.attributes.position.needsUpdate=!0},puff(U,X,L,J,nt=0,Z=1,pt=0,lt=.7,At=2,mt=.6,bt=.65){let Qt=c[w++%c.length];Qt.m.position.set(U,X,L),Qt.m.scale.setScalar(mt),Qt.m.material.color.set(J),Qt.m.visible=!0,Qt.v.set(nt,Z,pt),Qt.life=Qt.max=lt,Qt.grow=At,Qt.alpha=bt},mark(U,X,L,J){m.set(X,L+.06,J);let nt=f[U];if(!nt||nt.distanceTo(m)>6){f[U]=m.clone();return}let Z=nt.distanceTo(m);Z<.7||(u.position.copy(nt).lerp(m,.5),u.lookAt(m),u.scale.set(1,1,Z*1.05),u.updateMatrix(),d.setMatrixAt(y++%Nm,u.matrix),d.count=Math.min(y,Nm),d.instanceMatrix.needsUpdate=!0,nt.copy(m))},lift(){f[0]=f[1]=null},spark(U,X,L,J,nt){let Z=v[E++%Dm];Z.p.set(U,X,L),Z.v.set(J+(Math.random()-.5)*9,2+Math.random()*5,nt+(Math.random()-.5)*9),Z.life=.25+Math.random()*.3},clear(){c.forEach(U=>{U.life=0,U.m.visible=!1}),v.forEach(U=>U.life=0),y=d.count=0,this.lift()},streak(U,X,L){if(a.opacity=L,l.visible=L>.01,!!l.visible){for(let J=0;J<70;J++){i[J*3+2]+=X*U*1.4,i[J*3+2]>-3&&r(J,-35-Math.random()*10);let nt=i[J*3],Z=i[J*3+1],pt=i[J*3+2];s.set([nt,Z,pt,nt,Z,pt-X*.06],J*6)}o.attributes.position.needsUpdate=!0}},update(U){for(let X of c)X.life<=0||(X.life-=U,X.m.position.addScaledVector(X.v,U),X.m.scale.addScalar(X.grow*U),X.m.material.opacity=Math.max(0,X.life/X.max)*X.alpha,X.m.visible=X.life>0);v.forEach((X,L)=>{X.life>0&&(X.life-=U,X.v.y-=22*U,X.p.addScaledVector(X.v,U));let J=X.life>0?.025:0;_.set([X.p.x,X.p.y,X.p.z,X.p.x-X.v.x*J,X.p.y-X.v.y*J,X.p.z-X.v.z*J],L*6)}),g.attributes.position.needsUpdate=!0}}}function Ty(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,d=(u,m,_,g)=>{t.save(),t.translate(u,m),t.rotate(-_),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+g.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function f(u,m,_){let g=w=>i/2-(w-u.x)*h,x=w=>s/2-(w-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(g(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[w,y]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=y;for(let E of c.roads)t.beginPath(),E.forEach(([M,p],b)=>b?t.lineTo(g(M),x(p)):t.moveTo(g(M),x(p))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(g(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let y=g(w.px??w.x),E=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&y>-5&&y<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(y,E,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let p=w.from+(w.to-w.from)*M/8;t.lineTo(g(Math.sin(p)*w.r),x(Math.cos(p)*w.r))}t.stroke()}}t.fillStyle="#ffffff";for(let w of c.smash.sites){let y=g(w.x),E=x(w.z);y>0&&y<i&&E>0&&E<s&&t.fillRect(y-2,E-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(g(v.x),7,i-7),Rt(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let y=Rt(g(w.x),5,i-5),E=Rt(x(w.z),5,s-5),M=y===g(w.x)&&E===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(y,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let w of _)t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Rt(g(w.x),7,i-7),Rt(x(w.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();d(i/2,s/2,u.h,m)}return{load(u){if(c=u.roam?u:null,c)return;let m=u.S.slice(u.start,u.finish).map(b=>b.pos),_=m.map(b=>b.x),g=m.map(b=>b.z),x=Math.min(..._),v=Math.max(..._),w=Math.min(...g),y=Math.max(...g),E=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,y-w));a=b=>i/2-(b.x-(x+v)/2)*E,l=b=>s/2-(b.z-(w+y)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[b,D]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=b,M.strokeStyle=D,M.beginPath(),m.forEach((R,N)=>N?M.lineTo(a(R),l(R)):M.moveTo(a(R),l(R))),M.stroke();let p=m.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(p)-5,l(p)-3,10,6)},draw(u,m,_){if(c)return f(u,_,m);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let g of m)t.beginPath(),t.arc(a(g),l(g),4.5,0,Math.PI*2),t.fillStyle="#"+g.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();d(a(u),l(u),u.h,_)}}}var Be,Ci,La,Ec,wc,Tc,Um,Fm,Om,Ac,Bm,km,zm,Hm,Gm,Rc,Cc,kf,_i={muted:!!dt.get("muted"),volume:Rt(dt.get("volume")??.7,0,1)};function zf(n){Object.assign(_i,n),dt.set("muted",_i.muted),dt.set("volume",_i.volume),Ci&&(Ci.gain.value=_i.muted?0:_i.volume*1.4)}var Rn=(n,t,...e)=>{let i=n==="gain"?Be.createGain():Be.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Sc=()=>{let n=Be.createBufferSource();return n.buffer=La,n.loop=!0,n.start(),n};function Vm(){if(Be)return void(Be.state==="suspended"&&Be.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Be=new n,Ci=Rn("gain",{}),Ci.connect(Be.destination),zf({}),Tc=Rn("lowpass",{frequency:600}),Um=Rn("gain",{gain:0}),Tc.connect(Um).connect(Ci),Ec=Be.createOscillator(),Ec.type="sawtooth",Ec.connect(Tc),Ec.start(),wc=Be.createOscillator(),wc.type="square";let t=Rn("gain",{gain:.35});wc.connect(t).connect(Tc),wc.start(),Rc=Be.createOscillator(),Rc.type="sawtooth",Cc=Rn("gain",{gain:0}),kf=Be.createStereoPanner?.(),Rc.connect(Rn("lowpass",{frequency:900})).connect(Cc),(kf?Cc.connect(kf):Cc).connect(Ci),Rc.start(),La=Be.createBuffer(1,Be.sampleRate,Be.sampleRate);let e=La.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;Fm=Rn("bandpass",{frequency:1250,Q:14}),Om=Rn("bandpass",{frequency:2100,Q:18}),Ac=Rn("gain",{gain:0}),Sc().connect(Fm).connect(Ac),Sc().connect(Om).connect(Ac),Ac.connect(Ci),Bm=Rn("gain",{gain:0}),Sc().connect(Rn("highpass",{frequency:2600})).connect(Bm).connect(Ci),zm=Rn("bandpass",{frequency:500,Q:.7}),km=Rn("gain",{gain:0}),Sc().connect(zm).connect(km).connect(Ci),Gm=Rn("bandpass",{frequency:2400,Q:.4}),Hm=Rn("gain",{gain:0}),Sc().connect(Gm).connect(Hm).connect(Ci)}var Ay=()=>({ac:Be,master:Ci,noise:La,silent:_i.muted||!_i.volume});function Ge(n,t=.15,e=.08){if(!Be||_i.muted)return;let i=Be.createOscillator(),s=Rn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,Be.currentTime),s.gain.exponentialRampToValueAtTime(.001,Be.currentTime+t),i.connect(s).connect(Ci),i.start(),i.stop(Be.currentTime+t)}function Ry(){if(!Be||_i.muted)return;let n=Be.currentTime,t=Be.createBufferSource(),e=Rn("bandpass",{Q:1.3}),i=Rn("gain",{gain:0});t.buffer=La,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Ci),t.start(n),t.stop(n+.95)}function Cy(n=1){if(!Be||_i.muted)return;let t=Be.currentTime,e=Be.createBufferSource(),i=Rn("lowpass",{frequency:700+Math.random()*900}),s=Rn("gain",{gain:0});e.buffer=La,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(Ci),e.start(t,Math.random()*.5),e.stop(t+.25)}function Hf(n,t=99,e=0,i=0,s=0){if(!Be)return;let r=Be.currentTime,{gear:o,rpm:a}=_f(i*3.6);Rc.frequency.setTargetAtTime((50+a*128+o*6)*Rt(1+s/160,.75,1.3),r,.05),Cc.gain.setTargetAtTime(n?.085*Rt(1-t/38,0,1)**2:0,r,.06),kf?.pan.setTargetAtTime(Rt(e,-1,1)*.8,r,.06)}function Iy(n,t){Be&&(Gm.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,Be.currentTime,.1),Hm.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,Be.currentTime,.15))}function Gf(n,t=0,e=0,i=!1,s=!1){if(!Be)return;n||Hf(!1);let r=Be.currentTime,o=(h,d,f=.04)=>h.setTargetAtTime(d,r,f),{gear:a,rpm:l}=_f(t*3.6),c=42+l*118+a*6+(i?22:0);o(Ec.frequency,c),o(wc.frequency,c*.5),o(Tc.frequency,380+l*900),o(Um.gain,n?.04+l*.02:0),o(Fm.frequency,1150+e*250+Math.random()*120),o(Om.frequency,2e3+Math.random()*220),o(Ac.gain,n?e*.5:0,.05),o(Bm.gain,n&&s?.07:0,.02),o(zm.frequency,400+t*10),o(km.gain,n?i?.09:t*6e-4:0,.08)}var Ic=[0,2,3,5,7,8,10],Py=[0,2,4,5,7,9,11],Ly=[0,2,3,5,7,9,10],Vf={woods:{bpm:124,key:45,scale:Ic,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:Ly,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:Ic,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:Py,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:Ic,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:Py,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:Ic,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:Ly,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:Ic,chords:[0,6,3,4],warm:1,swing:.12}},M2=n=>440*2**((n-69)/12);function $m(n,t,e){let i=(g,x)=>{let v=n.createGain();return v.gain.value=g,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(g,x,v,w,y,E,M,p=0,b=0,D=.006)=>{let R=n.createOscillator(),N=n.createBiquadFilter(),G=i(0);if(R.type=g,R.frequency.value=x,R.detune.value=b,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(E,v),N.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),v+w),G.gain.setValueAtTime(1e-4,v),G.gain.linearRampToValueAtTime(y,v+D),G.gain.setValueAtTime(y,v+Math.max(D,w*.55)),G.gain.exponentialRampToValueAtTime(1e-4,v+w),R.connect(N).connect(G).connect(M),p){let A=i(p,a);G.connect(A)}R.start(v),R.stop(v+w+.02)},d=(g,x,v,w,y)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),p=i(0);E.buffer=e,M.type=w,M.frequency.value=y,p.gain.setValueAtTime(v,g),p.gain.exponentialRampToValueAtTime(1e-4,g+x),E.connect(M).connect(p).connect(o),E.start(g,g*7.3%.5),E.stop(g+x+.02)},f=(g,x)=>{let v=n.createOscillator(),w=i(0);v.frequency.setValueAtTime(150,g),v.frequency.exponentialRampToValueAtTime(46,g+.11),w.gain.setValueAtTime(x,g),w.gain.exponentialRampToValueAtTime(1e-4,g+.24),v.connect(w).connect(o),v.start(g),v.stop(g+.26),r.gain.setValueAtTime(.5,g),r.gain.linearRampToValueAtTime(1,g+.2)},u=null,m="";function _(g){let x=mn(kn("tune "+g)),v=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,p)=>x()>(p%4===0?.85:p%2===0?.5:.14)?null:(E=Rt(E+Math.floor(x()*5)-2,0,9),E))},[w,y]=[v(),v()];u=[w,w,y,w],m=g,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(g,x,v,w,y){w!==m&&_(w);let E=Vf[v]||Vf.woods,M=60/E.bpm,p=g%16,b=Math.floor(g/16),D=E.chords[b%4];a.delayTime.setValueAtTime(M*.75,x),p%2&&(x+=E.swing*M/4);let R=(A,I=0)=>M2(E.key+12*I+E.scale[(A%7+7)%7]+12*Math.floor(A/7)),N=[0,2,4,5,7,9,11];if(p===0)for(let A of[0,2,4])for(let I of[-7,7])h("sawtooth",R(D+A,1),x,M*3.95,.022,620*E.warm+y*700,r,0,I,.12);(y>.1||p%2===0)&&h("square",R(D+[0,2,4,7][u.picks[p]],2),x,M*.3,y>.1?.024:.016,(900+y*1500)*E.warm,r,.5),y>.1&&(p%2===0&&h("sawtooth",R(D,p%8===6?1:0),x,M*.42,.1,340+y*260,r),d(x,p%4===2?.09:.03,p%4===2?.05:.022,"highpass",8200)),y>.3&&(p%4===0&&f(x,.42),p%8===4&&(d(x,.15,.12,"bandpass",1900),d(x,.06,.06,"highpass",4200)),b%4===3&&p>12&&d(x,.08,.04+(p-12)*.02,"bandpass",1500));let G=u[b%4][p];if(y>.6&&G!==null&&b%8<4+(y>.85?4:0)){let A=R(D+N[G%7]%7+(G>6?7:0),2);h("triangle",A,x,M*.85,.06,2600,s,.45),h("sawtooth",A,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:g=>60/(Vf[g]||Vf.woods).bpm/4}}var vo={volume:Rt(dt.get("music")??.5,0,1)},Wf=null,Xf=null,Da=null,Wm=0,Na=0,Xm={place:"woods",seed:"",heat:0,muffled:!1};function qm(n){vo.volume=Rt(n,0,1),dt.set("music",vo.volume),Xf&&(Xf.gain.value=vo.volume*1.1)}function Dy(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=Ay();if(s){if(Wf||(Da=s.createBiquadFilter(),Da.type="lowpass",Da.frequency.value=12e3,Xf=s.createGain(),Da.connect(Xf).connect(r),Wf=$m(s,Da,o),qm(vo.volume)),Xm.muffled!==i&&Da.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),Xm.place!==n&&(Wm=Math.ceil(Wm/16)*16),Xm={place:n,seed:t,heat:e,muffled:i},a||!vo.volume||document.hidden||s.state!=="running"){Na=0;return}for(Na<s.currentTime&&(Na=s.currentTime+.05);Na<s.currentTime+.2;)Wf.step(Wm++,Na,n,t,e),Na+=Wf.beat(n)}}function Ny(n){let t=dt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Zn("gas").join(" or ")} just before GO`,drift:`Tap ${Zn("drift")[0]}${l?` or ${Zn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Zn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,k("#tip").textContent=o?i[o]:"",k("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:d}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&d&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,dt.set("learned2",t))},hide:()=>r("")}}var Mo=[{title:"Speed up",keys:()=>`Hold ${Zn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Zn("left").join(" or ")} and right with ${Zn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Drift",keys:()=>`Steer and hold ${Zn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${tr(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Zn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Zn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],b2=14,S2=1.3;function Uy({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Mo[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Mo[e]?.begin?.(l)};return{get at(){return e},steps:Mo.length,did(l){i&&i[l]++},update(l,c,h,d){if(e<0&&a(h),e>=Mo.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Mo.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l);let f=Mo[e],u=f.need(c,i)&&i.secs>1.2,m=u?"Nice!":o(d)+(f.help&&i.secs>b2?" "+(f.help.call?f.help():f.help):"");m!==r&&(r=m,k("#lesson").className=u?"good":"",k("#lessonStep").textContent=`${e+1} of ${Mo.length}: ${f.title}`,k("#lessonText").textContent=m),u&&(s=S2,n(e))}}}var E2=2,Ym=2,w2=32,T2=4,A2=n=>1.62*.885**(n-1);function Fy(){let n={stage:0,left:T2,metres:0,out:0,id:"",bag:[]};return Zm(n),n}function Zm(n){n.bag.length||(n.bag=zn.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":""}`}function Jm(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*A2(n.stage)}function $f(n,t){n.left=Math.min(w2,Math.max(0,n.left)+t),n.out=0}var qf=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*E2)/1e3,Oy=[330,190,75],By=.8;var R2=["Red","Blue","White","Lime"],C2=[5,3,2,1];function ky(n,t){let e=R2.slice(0,n),i=zn.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var Pc=n=>n.tracks[n.race],Fa=n=>n.order[n.turn],Ua=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),Lc=n=>Ua(n).find(t=>t.time!==null)||null;function zy(n,t){return n.runs.push({seat:Fa(n),...t}),n.turn++,n.turn<n.order.length?!1:(Ua(n).forEach((e,i)=>{e.got=e.time===null?0:C2[i],n.points[e.seat]+=e.got}),!0)}var Km=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function Hy(n){n.order=Yf(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var Yf=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||Ua(n).findIndex(i=>i.seat===t.seat)-Ua(n).findIndex(i=>i.seat===e.seat));var Gy=null;function Vy(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=Gy=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=_=>(a.buttons[_]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let _ in h)h[_]!==!!e[_]&&(n[_]=h[_],e[_]=h[_]);for(let[_,g]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(g)&&!e[g]&&t(_),e[g]=l(g);let d=a.axes[0]||0,f=a.axes[1]||0,u=Math.max(Math.abs(d),Math.abs(f))>.6,m=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(f)>=Math.abs(d)?f<0?"up":"down":d<0?"left":"right":"";return m&&(m!==i||o>s)&&(s=o+(m===i?130:380),t(m)),i=m,!0}}function Wy(n,t){let e=Math.min(1,n);try{Gy?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var I2="button, a[href], select, input, textarea";function jm(n,t){let e=[...n.querySelectorAll(I2)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let d=h.getBoundingClientRect(),f=d.left+d.width/2-a,u=d.top+d.height/2-l,m=t==="up"?o.top-d.bottom:t==="down"?d.top-o.bottom:t==="left"?o.left-d.right:d.left-o.right;if(m<-4)continue;let _=s?Math.max(0,Math.abs(u)-(o.height+d.height)/2)*3+Math.abs(u)*.2:Math.max(0,d.left-o.right,o.left-d.right)+Math.abs(f)*.2;m+_<c&&(c=m+_,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Oa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Hi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},P2=new eo(-1,1,1,-1,0,1),Qm=class extends be{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},L2=new Qm,Fr=class{constructor(t){this._mesh=new se(L2,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,P2)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Zf=class extends Hi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof $n?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Zs.clone(t.uniforms),this.material=new $n({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new Fr(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Dc=class extends Hi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jf=class extends Hi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Kf=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new _t);this._width=i.width,this._height=i.height,e=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zf(Oa),this.copyPass.material.blending=Xs,this.timer=new Vl}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Dc!==void 0&&(o instanceof Dc?i=!0:o instanceof Jf&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new _t);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var jf=class extends Hi{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Xy={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ba=class n extends Hi{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new _t(t.x,t.y):new _t(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new bn(r,o,{type:Fn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new bn(r,o,{type:Fn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Xy;this.highPassUniforms=Zs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $n({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new _t(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Zs.clone(Oa.uniforms),this.blendMaterial=new $n({uniforms:this.copyUniforms,vertexShader:Oa.vertexShader,fragmentShader:Oa.fragmentShader,premultipliedAlpha:!0,blending:oi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Ie,this._fsQuad=new Fr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new _t(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new $n({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new _t(.5,.5)},direction:{value:new _t(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new $n({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ba.BlurDirectionX=new _t(1,0);Ba.BlurDirectionY=new _t(0,1);var Nc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Qf=class extends Hi{constructor(){super(),this.isOutputPass=!0,this.uniforms=Zs.clone(Nc.uniforms),this.material=new ua({name:Nc.name,uniforms:this.uniforms,vertexShader:Nc.vertexShader,fragmentShader:Nc.fragmentShader}),this._fsQuad=new Fr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ce.getTransfer(this._outputColorSpace)===Ve&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Xl?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===ql?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===so?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Jl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Yl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var t0=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],$y=n=>t0.filter(([t,e],i)=>!i||t0[i-1][0]!==t||Math.min(n,t0[i-1][1])!==Math.min(n,e));function qy(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var td={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},bo=["shadows","glow","shake","particles"];function Yy(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Zy({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=y=>({level:y,...td[y],shake:s}),o=dt.get("gfx"),a=o&&td[o.level]&&bo.every(y=>typeof o[y]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(bo.map(y=>[y,o[y]]))}:r(Yy()),h=null,d=()=>Math.floor(Date.now()/864e5),f=7,u=null;function m(){let y=$y(devicePixelRatio||1),E=dt.get("autogfx"),M=E&&d()-E.day<f?y.findIndex(([D,R])=>D===E.level&&R===E.sharp):-1,p=M>=0?M:y.findIndex(D=>D[0]===Yy()),b=([D,R])=>Object.assign(c,r(D),{sharp:R});b(y[p]),u=M>=0&&E.settled?null:qy(y,p,(D,R)=>{b(D),dt.set("autogfx",{level:D[0],sharp:D[1],settled:R,day:d()}),v()})}a||m();let _=null,g=null;function x(){_=new Kf(n,new bn(1,1,{type:Fn,samples:4}));let y=new Ba(new _t(256,256),.55,.4,1.75),E=y.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),_.addPass(new jf(t,e)),_.addPass(y),_.addPass(new Qf)}function v(){let y=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(y),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!_&&x(),_&&(_.setPixelRatio(y),_.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",v),v();let w=()=>{l=!0,dt.set("gfx",Object.fromEntries(["level",...bo].map(y=>[y,c[y]])))};return{settings:c,watch(y){h=y,y(c)},get chosen(){return l},get match(){return bo.every(y=>y==="shake"||c[y]===td[c.level][y])?c.level:""},pick(y){Object.assign(c,td[y],{level:y}),w(),v()},toggle(y,E){c[y]=E,w(),v()},automatic(){l=!1,dt.set("gfx",null),dt.set("autogfx",null),m(),v()},report(y){return!l&&!!u?.report(y)},reflections(y){let E=new Jr,[M,p,b]=y.sky.map(H=>new Et(H)),D=new Et(y.ground),R=new Et,N=new Dn(20,32,24),G=N.attributes.position,A=[];for(let H=0;H<G.count;H++){let U=G.getY(H)/20;U<0?R.copy(D).multiplyScalar(.45):U<.25?R.lerpColors(b,p,U*4):R.lerpColors(p,M,Math.min(1,(U-.25)*2)),A.push(R.r,R.g,R.b)}N.setAttribute("color",new Zt(A,3)),E.add(new se(N,new Ie({vertexColors:!0,side:Un})));let I=(H,U)=>new Ie({color:new Et(H).multiplyScalar(U)}),z=new se(new Dn(2.6,12,8),I(y.sun,6));z.position.set(8,6,16),E.add(z);for(let H of[-12,12]){let U=new se(new Sn(.5,1.6,22),I(16777215,2));U.position.set(H,9,0),E.add(U)}let q=new ya(n),F=q.fromScene(E,.02);return q.dispose(),E.traverse(H=>{H.geometry?.dispose(),H.material?.dispose()}),g?.dispose(),g=F,g.texture},render(){c.glow?_.render():n.render(t,e)}}}var Qe={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},e0={roll:[95,11],pitch:[120,13],heave:[190,13]},fr;try{fr=new uf({canvas:k("#game"),antialias:!0})}catch(n){throw k("#nogl").hidden=!1,n}fr.shadowMap.enabled=!0;fr.shadowMap.type=no;fr.toneMapping=so;fr.toneMappingExposure=1;js.anisotropy=fr.capabilities.getMaxAnisotropy();var xn=new Jr,Te=new fi(62,1,.5,1600),l0=new kl(14478591,5591103,2.3);xn.add(l0);xn.add(new Gl(16765600,.35));var ps=new Hl(16763024,3.3);Object.assign(ps.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});ps.shadow.bias=-4e-4;ps.shadow.normalBias=.03;ps.shadow.radius=1.5;xn.add(ps,ps.target);var fn=Zy({renderer:fr,scene:xn,camera:Te,sun:ps}),Gn=matchMedia("(prefers-reduced-motion: reduce)").matches,cv=Ty(k("#map")),N2=d_(k("#tach")),bi=hs[dt.get("car")]&&vm(dt.get("car"))?dt.get("car"):"Comet",jn=Ls(16777215,!1,bi);jn.rotation.order="YXZ";var hv=Ls(16777215,!0);xn.add(jn,hv);var Me=k_(xn),Ye=wy(xn,Te),In={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779},zc={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},c0=n=>xi.find(t=>t.prize===n),gd=n=>!c0(n)||go()[c0(n).name]===1,Ns=In[dt.get("paint")]&&gd(dt.get("paint"))?dt.get("paint"):"White",uv=()=>Mc().filter(n=>n.won).length,U2=n=>uv()>=Ur[n].need,Va=Ur[dt.get("pattern")]&&U2(dt.get("pattern"))?dt.get("pattern"):"Plain",Hc=In[dt.get("second")]&&gd(dt.get("second"))?dt.get("second"):"Blue",hr=(n=In[Ns],t=Va,e=In[Hc])=>xc(jn,n,t,e);hr();var sn={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},h0=1/3,ci=matchMedia("(pointer: coarse)").matches,zr=Ny(ci),F2=n=>{ci&&!Gn&&navigator.vibrate?.(n)},fs=dt.get("auto")??ci,ld=dt.get("matched")??!0,cd=dt.get("help")??!0,lr=dt.get("brakeDrift")??!0,Vi=gy(location.hash),K=null,Vt="menu",Xc={boosts:0,crashes:0},S,ur,kr,Gi,Ae=0,qe=0,yi=0,So=0,u0=0,vi=0,ka=null,hd=new $,Cn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},za=0,Oc=0,Bc=0,rd=0,n0=0,Jy=0,or=0,kc=0,Wa=0,Gc=0,Ky=0,ud=!1,jy=0,re=null,To=null,Or=new Map,O2=S_(xn,Te,k("#tags")),ds=null,ae=null,cr=new Map,ue=null,fv=()=>!!(re||ds||ae),Vc=()=>fv()?[]:Me,Za=()=>re?[...re.peers.values()].filter(n=>n.p&&n.k===K.id):[],f0=0,Kn=(n,t=1.4)=>{k("#msg").textContent=n,u0=t},Ja=n=>"best4."+n;dt.drop(n=>/^best[23]?\./.test(n));var dv=[-1.05,1.05];function xd(n){if(K?.id===n)return;K=n.startsWith("roam")?M_(xn,K,n,e=>Ye.air(e),Me):u_(xn,n,K),Ye.air({rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"}[K.biome.storm]||K.biome.air),K.roam||z_(Me,K);for(let e of Me)e.car.visible=!K.roam&&!re&&!ae,e.car.scale.setScalar(1);document.body.classList.toggle("roam",!!K.roam),cv.load(K),ps.color.set(K.biome.light),l0.color.set(K.biome.fill[0]),l0.groundColor.set(K.biome.fill[1]),ps.intensity=3.3*(K.biome.dim||1);let t=To=fn.reflections(K.biome);for(let e of Or.values())Sd(e,t);for(let e of[jn,...Me.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;co.envMap=t,co.needsUpdate=!0,K.wet&&(K.wet.envMap=t,K.wet.envMapIntensity=.8),pv(fn.settings)}function pv({detail:n}){K&&(K.extra.visible=n);for(let t of[jn,...Me.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}fn.watch(pv);function Hr(n){let t=K.S[n];S={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in Cn)Cn[e]=0;Gc=0,hd.set(S.x-t.t.x*9,S.y+4.2,S.z-t.t.z*9),or=S.h,kc=0,za=S.y,Oc=Bc=rd=0}var Fe=null,Jc=Y_(xn),Mi=null;function B2(){let n=Vi?.id===K.id?Vi.ghost:null,t=Object.keys(hs)[n?.car],e=Object.keys(In)[n?.paint];Mi&&(xn.remove(Mi.car),Mi=null);let i=t&&e&&pm(n.run,Vi.time,K);i&&(Mi={path:i,colour:e,car:Ls(In[e],!0,t)},xn.add(Mi.car))}function Mn(n){Vm(),xd(n),Fe&&n!==Rf(Fe)&&(Fe=null),ae&&n!==Pc(ae)&&S0(),ue&&n!==ue.id&&(ue=null);for(let t of Me)t.form=Fe?V_(Fe,t):1;!Fe&&!ue&&!K.roam&&ld&&H_(Me,dt.get("pace")??1.2,dt.get(Ja(n))?.time),Jc.hide(),B2(),th(),m0++,mv(n==="lesson"),Gi=K.roam||ue?null:ae?Lc(ae):dt.get(Ja(n)),Xc={boosts:0,crashes:0},k("#split").textContent="",ur=[],vd=[],v0=[],kr=[],Ae=0,qe=K.roam||ds||ue?.stage>1?0:3,yi=0,So=K.start,ka=null,vi=0,Hr(K.roam?0:K.start-3),Ye.clear(),K.roam||Af(Me,K,0),jc(),Wi=0;for(let t of Me)K.roam||(t.car.visible=!fv()),t.ahead=!1;Vt="race",Je(null),k("#where").textContent=K.roam?"":(Fe?`Race ${Fe.race+1} of ${xi[Fe.k].tracks.length}: `:ae?`${Fa(ae)}'s turn: `:"")+K.name+yd(K),K.roam?(K.moved(),Kn("Find the gold wheels",2.2)):ue?.stage>1?Kn(`Stage ${ue.stage}`,1.6):ds||Kn("3",1),ue&&Y2(),Ge(440)}function mv(n){document.body.classList.toggle("lesson",n),ds=n?Uy({done:()=>{Ge(660,.12),Ge(880,.25)},over:()=>{dt.set("lesson",!0),Io(),Je("taught")}}):null}function k2(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;Hr(K.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),yi=0,So=K.start,ur=[],vd=[],Ae=0,Kn("Round again",1)}function gv(n,t,e){let{nitro:i}=S;Hr(0),Object.assign(S,{x:n,z:t,h:e,nitro:i}),or=e,hd.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),K.moved(),Ye.clear()}function _d(){let{nitro:n,x:t,z:e}=S;if(K.roam){let i=K.nearestRoad(t,e);gv(i.x,i.z,i.h)}else Hr(So);S.nitro=n,ds?.did("reset"),Ge(220),Kn(K.roam?"Back on the road":"Back to checkpoint")}var us=(n,t="")=>{S.boost=Math.max(S.boost,n),S.punch=1,t&&Kn(t,.9),Qy[t]&&un(Qy[t]),Ry()},Qy={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Kc(){if(!(Vt!=="race"||qe>0)){if(S.nitro<h0-.001){Kn("DRIFT TO FILL NITRO",.7),Ge(150,.08);return}S.nitro=Math.max(0,S.nitro-h0),zr.learn("nitro"),ds?.did("nitro"),us(Math.min(2.6,Math.max(0,S.boost)+1.3),"NITRO")}}function ed(n){let t=S.charge;S.drifting=!1,S.charge=0,S.latch=0,!(!n||t<Qe.longDrift)&&(zr.learn("drift"),ds?.did("boost"),Xc.boosts++,t>2.4?us(1.7,"MEGA BOOST"):t>1.7?us(1.2,"SUPER BOOST"):us(.8,"BOOST"))}function jc(){for(let n of K.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(K.S[n.i].t.x,K.S[n.i].t.z),0)}var Wi=0,xv=()=>1+(ae?ae.runs.filter(n=>yi&&n.splits?.[yi-1]<kr[yi-1]).length:re?Za().filter(n=>n.p[6]>S.i).length:Me.filter(n=>n.i>S.i).length),Xa=n=>n+(["th","st","nd","rd"][n]||"th");function z2(){if(re)return"";if(ue)return Is(qf(ue,K,S.i));if(ae){let i=Lc(ae);return i?`${i.seat}: ${Jn(i.time)}`:""}let n=Me.filter(i=>i.i>S.i).sort((i,s)=>i.i-s.i)[0],t=n||[...Me].sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[S.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function i0(n,t,e,[i,s],r){Cn[t]+=((e-Cn[n])*i-Cn[t]*(Gn?2*Math.sqrt(i):s))*r,Cn[n]+=Cn[t]*r}function _v(n,t,e){if(K.roam&&S.vy>2&&S.y+S.vy*n>t+.008||S.y>t+.25||S.air&&S.y+S.vy*n>t){S.air=!0,S.airTime+=n,S.vy-=(K.biome.gravity||30)*n,S.y=Math.max(t,S.y+S.vy*n);return}if(S.air&&S.airTime>.25){if(fn.settings.particles)for(let s=0;s<10;s++)Ye.spark(S.x,S.y+.2,S.z,S.vx*.6,S.vz*.6);Ge(90,.2),vi=.35,Cn.yV-=Math.min(3.4,-S.vy*.22),Cn.pitchV+=Math.min(.7,-S.vy*.05),Math.abs(Ne(S.h,e))<.25&&S.airTime>.45&&us(.6,"CLEAN LANDING")}S.air=!1,S.airTime=0,S.vy=Rt((t-S.y)/n,-20,15),S.y=t}function yv(n){i0("roll","rollV",Rt(S.latG/42,-1,1)*.085,e0.roll,n),i0("pitch","pitchV",-Rt(S.longG/36,-1,1)*.065,e0.pitch,n),i0("y","yV",S.air?.06:-Math.min(.05,Math.abs(S.longG)*.0012),e0.heave,n)}function H2(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=S.vx-r,l=S.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,d=t,f=e;if(h>.7){let u=a*e-l*t>0?1:-1,m=a/c,_=l/c;d=_*u*2.2,f=-m*u*2.2,t=-m*.7+_*u*.714,e=-_*.7-m*u*.714}S.vx=a,S.vz=l,s(t,e,i),S.vx+=r,S.vz+=o,K.traffic.bump(n,d,f)}function G2(n,t){let e=(o,a,l)=>{S.x+=o*l,S.z+=a*l;let c=S.vx*o+S.vz*a;if(c>=0)return;let h=Math.hypot(S.vx,S.vz);S.vx-=o*c,S.vz-=a*c;let d=Math.hypot(S.vx,S.vz),f=h*(1-Rt((-c-4)/80,0,.35));d>1&&d<f&&(S.vx*=f/d,S.vz*=f/d),(t||h>8)&&(S.h+=Math.sign(Ne(S.h,Math.atan2(d>1?S.vx:a,d>1?S.vz:-o)))*3*n),-c>9&&S.scrape<=0&&(Ge(110,.12),vi=Math.min(.5,-c/40),S.scrape=.25)};for(let o of K.near(S.x,S.z)){let a=S.x-o.x,l=S.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&S.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}H2(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(S.x,S.z);i>K.edge&&e(-S.x/i,-S.z/i,i-K.edge),_v(n,K.heightAt(S.x,S.z),Math.atan2(S.vx,S.vz)),yv(n);let s=K.update(S,n),r=K.smash.count();if(r&&(un("smash",r),Cy(r),vi=Math.max(vi,.12),fn.settings.particles))for(let o=0;o<4;o++)Ye.spark(S.x+Math.sin(S.h)*2,S.y+.8,S.z+Math.cos(S.h)*2,S.vx*.7,S.vz*.7);s?.nitro&&(S.nitro=Math.min(1,S.nitro+s.nitro)),s?.strike&&(un("strike"),Wi=1.2),s?.near?us(.45,"NEAR MISS"):s&&(s.text&&Kn(s.text,s.secs),s.more&&$a(s.more),s.tone&&Ge(s.tone,.2),s.medal&&un("events"),s.won&&(un("duels"),Wi=1.2,us(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ge(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Wi=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>Ge(o,.18),120+a*110)))),S.wrong=0}function vv(n){if(qe>0){let H=sn.gas||fs&&ci&&sn.drift;H&&ka===null&&(ka=qe),H||(ka=null);let U=Math.ceil(qe);qe-=n,Math.ceil(qe)<U&&(Kn(qe>0?String(Math.ceil(qe)):"GO",.8),Ge(qe>0?440:880,.25),qe<=0&&ka!==null&&ka<.7&&(us(1.1,"PERFECT START"),zr.learn("start")));return}if(Ae+=n,S.hurt-=n,S.boost-=n,S.scrape-=n,S.tap-=n,S.punch=Math.max(0,S.punch-n*2.5),ue&&(ue.left-=n)<=0){if(ue.out||(Kn("TIME'S UP",2),Ge(196,.5,.1),S.boost=0),ue.out+=n,ue.out>7||ue.out>1&&Math.hypot(S.vx,S.vz)<4)return J2()}else ue&&ue.left<5&&Math.ceil(ue.left)!==Math.ceil(ue.left+n)&&Ge(620,.08);let t=!(ue?.left<=0)&&(sn.gas||fs&&!sn.brake);K.roam&&K.surface(S);let{S:e,biome:i,roam:s}=K,r=e[S.i],o=Math.sin(S.h),a=Math.cos(S.h),l=S.vx*o+S.vz*a,c=S.vx*a-S.vz*o,h=Math.hypot(S.vx,S.vz),d=Math.atan2(S.vx,S.vz),f=S.boost>0,u=S.draft>.3,m=hs[bi],_=Qe.top+m.top+(f?Qe.boostExtra:0)+(u?6:0),g=Rt((sn.left?1:0)-(sn.right?1:0)+(sn.axis||0),-1,1),x=Math.abs(g)>.2?Math.sign(g):0;if(S.steer+=(g-S.steer)*Math.min(1,n*10),S.air)S.yaw=S.steer*.7,S.lead=0,S.h+=S.yaw*n;else{if(!S.drifting&&(sn.drift||sn.brake&&lr||S.tap>0)&&x!==0&&l>Qe.driftFrom&&(S.drifting=!0,S.latch=x,S.kick=.16,S.loose=0,S.charge=0),S.drifting&&(sn.drift&&x!==0&&(S.latch=x),S.loose=x===S.latch||sn.drift?0:S.loose+n,l<14?ed(!1):S.loose>(x===-S.latch?.12:.25)&&ed(!0)),S.drifting&&Math.abs(S.steer)>.3){let lt=n*(.6+.4*Math.abs(S.steer)),At=S.charge;S.charge+=lt,S.nitro=Math.min(1,S.nitro+lt*Qe.fill*(m.fill||1)),At<Qe.longDrift&&S.charge>=Qe.longDrift&&Ge(990,.09,.05)}let H=S.drifting;t&&(l<-.5?l+=Qe.brake*n:l+=(Qe.accel*m.accel*(1-Rt(l/_,0,1)**2.2)+1)*n),f&&l<_&&(l=Math.min(_,l+30*n)),u&&t&&(l+=7*n),sn.brake&&(l-=(l>1?H?9:Qe.brake:l>-12?14:0)*n),!t&&!sn.brake&&(l-=l*.45*n),l>_&&(l-=(l-_)*1.6*n),r.patch&&i.patchName!=="ice"&&!f&&(l-=l*.22*n),s||(l-=(e[Math.min(K.n,S.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[S.i].t.x*o+e[S.i].t.z*a));let U=r.patch?i.grip*m.loose:Qe.grip*m.grip*(i.slick||1);H&&(U=Math.min(U,Qe.driftGrip));let X=c*(1-Math.exp(-U*n));if(c-=X,H){let lt=Math.max(0,l)*Math.tan(Qe.slip),At=Math.abs(c)-lt;At>0&&(c=Math.sign(c)*lt,X+=Math.sign(X)*At),l+=Math.abs(X)*.55}let L=Rt(l/12,-1,1);t&&l>=-.5&&L<.4&&(L=.4);let J=S.steer*(H?Qe.driftTurn:Qe.turn)*L/(1+Math.max(0,l-24)*.013);if(S.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,H&&(s||(J+=(e[Math.min(K.n,S.i+6)].curve*Math.max(0,l)-J)*Qe.assist),J-=Math.sign(S.lead)*Math.max(0,Math.abs(S.lead)-.3)*Qe.steady),cd&&!s&&!H){let lt=e[Math.min(K.n,S.i+5)].t,At=Ne(Math.atan2(lt.x,lt.z),S.h);Math.sign(At)===Math.sign(J)&&Math.abs(At)<1.5&&(J*=Rt(1-(Math.abs(At)-.22)/.3,0,1))}let nt=Pe(Qe.turnInSlow,Qe.turnInFast,Rt(Math.abs(l)/Qe.top,0,1));S.yaw+=(J-S.yaw)*(1-Math.exp(-nt*n));let Z=S.yaw;H&&S.kick>0&&(Z+=S.latch*Qe.kick,S.kick-=n);let pt=Ne(Math.atan2(r.t.x,r.t.z),S.h);!s&&H&&Math.abs(pt)>1.05&&Math.sign(Z)===Math.sign(pt)&&(Z=S.yaw=0),S.h+=Z*n}S.vx=o*l+a*c,S.vz=a*l-o*c,S.x+=S.vx*n,S.z+=S.vz*n;let v=Math.hypot(S.vx,S.vz),w=S.air||qe>0?0:Rt((v-h)/n,-45,45),y=S.air||h<3?0:Rt(v*Ne(d,Math.atan2(S.vx,S.vz))/n,-45,45);if(S.longG+=(w-S.longG)*Math.min(1,n*14),S.latG+=(y-S.latG)*Math.min(1,n*14),s)return G2(n,t);let E=S.i,M=1/0;for(let H=Math.max(0,S.i-8);H<=Math.min(K.n,S.i+12);H++){let U=(e[H].pos.x-S.x)**2+(e[H].pos.z-S.z)**2;U<M&&(M=U,E=H)}S.i=E;let p=e[E],b=Math.atan2(p.t.x,p.t.z),D=(S.x-p.pos.x)*p.r.x+(S.z-p.pos.z)*p.r.z,R=(S.x-p.pos.x)*p.t.x+(S.z-p.pos.z)*p.t.z,N=pe-.55;if(S.rub=Math.max(0,S.rub-n*.8),Math.abs(D)>N){let H=Math.sign(D),U=D-H*N;S.x-=p.r.x*U,S.z-=p.r.z*U;let X=S.vx*p.r.x+S.vz*p.r.z;if(X*H>0){let L=Math.hypot(S.vx,S.vz),J=Math.abs(X),nt=S.vx*p.t.x+S.vz*p.t.z,Z=Math.sign(nt)||(Math.cos(Ne(S.h,b))<0?-1:1);nt=Z*Math.max(Math.abs(nt),L*(1-Rt((J-4)/80,0,Qe.railHit))),S.rub=Math.min(1,S.rub+n*2.6),nt-=Z*Math.max(0,Math.abs(nt)-Qe.railSpeed)*S.rub**1.5*Qe.railDrag*n,S.vx=p.t.x*nt,S.vz=p.t.z*nt;let pt=b+(Z<0&&L>12?Math.PI:0),lt=Ne(S.h,pt),At=H*(Math.sin(S.h)*p.r.x+Math.cos(S.h)*p.r.z)>.05;J>7&&At?S.h+=lt*.7:(At||L<8)&&(t||L>8)&&(S.h+=Math.sign(lt)*Math.min(Math.abs(lt),2.8*n)),J>9&&S.scrape<=0&&(Ge(110,.12),vi=Math.min(.5,J/40)),J>22&&S.drifting&&ed(!1)}Math.hypot(S.vx,S.vz)>8&&(S.scrape=.12,fn.settings.particles&&Math.random()<n*90&&Ye.spark(S.x+p.r.x*H*.9,S.y+.5,S.z+p.r.z*H*.9,S.vx*.5,S.vz*.5)),D=H*N}if(E===0&&R<0){S.x-=p.t.x*R,S.z-=p.t.z*R,S.vx=S.vz=0;let H=Ne(S.h,b);t&&(S.h+=Math.sign(H)*Math.min(Math.abs(H),2.8*n))}let G=e[Rt(E+(R>=0?1:-1),0,K.n)],A=Rt(Math.abs(R)/hn,0,1),I=(Math.abs(G.lift-p.lift)>1?p.y:p.y+(G.y-p.y)*A)+qn({bank:p.bank+(G.bank-p.bank)*A},D);_v(n,I,b),yv(n);for(let H of K.pads)!S.air&&Math.hypot(H.x-S.x,H.z-S.z)<3&&S.boost<.9&&us(1.1,"BOOST PAD");for(let H of K.hazards){let U=Math.hypot(H.x-S.x,H.z-S.z),X=S.y-H.y<1.6;if(!H.hit&&X&&U<2.3){H.hit=!0,H.fly={x:S.vx*.7,y:9,z:S.vz*.7},v0.push({at:Ae,hz:H,fly:{...H.fly}});let L=hs[bi].tough?.85:.55;S.vx*=L,S.vz*=L,S.hurt=1,S.boost=0,ed(!1),vi=.6,Xc.crashes++,Kn("CRASH!"),Ge(70,.35,.14),F2(60)}else if(!H.hit&&!H.passed&&S.i>H.i&&(H.passed=!0,X&&U<4.2&&Math.hypot(S.vx,S.vz)>30&&(us(.45,"NEAR MISS"),fn.settings.particles)))for(let L=0;L<9;L++)Ye.spark((S.x+H.x)/2,S.y+.5+Math.random(),(S.z+H.z)/2,S.vx*.7,S.vz*.7)}Af(Me,K,n,S.i,re?null:S);for(let H of Vc())H.i>S.i+2?H.ahead=!0:H.ahead&&S.i>H.i+2&&(H.ahead=!1,un("passed"),ue&&$f(ue,Ym),Kn(ue?`Passed ${H.name}  +${Ym} s`:`Passed ${H.name}!`,.9),Ge(600,.12));let z=!1;for(let H of Vc()){let U=(H.x-S.x)*o+(H.z-S.z)*a,X=Math.abs((H.x-S.x)*a-(H.z-S.z)*o);U>3&&U<18&&X<2.2&&l>30&&(z=!0)}let q=S.draft;S.draft=z?S.draft+n:Math.max(0,S.draft-n*2),q<=.3&&S.draft>.3&&Kn("SLIPSTREAM",.8),S.draft>1.6&&(us(.9,"SLINGSHOT"),S.draft=0);for(let H of Vc()){let U=S.x-H.x,X=S.z-H.z,L=Math.hypot(U,X);if(L<2.5&&L>.01&&Math.abs(S.y-H.car.position.y)<2){let J=(2.5-L)*.5;S.x+=U/L*J,S.z+=X/L*J,vi=Math.max(vi,.12)}}if(ds){if(E>=K.cps[yi]&&(So=K.cps[yi++]),ds.update(n,{speed:Math.hypot(S.vx,S.vz),steer:S.steer,drifting:S.drifting},S,{touch:ci,auto:fs,pad:ud}),Vt!=="race")return}else if(yi<K.cps.length&&E>=K.cps[yi]){if(ue){So=K.cps[yi++],kr.push(Ae);let L=Jm(ue,K,Me[0],yi);$f(ue,L),Kn(`Checkpoint  +${L.toFixed(0)} s`),Ge(780);return}So=K.cps[yi];let H=Gi?.splits?.[yi];kr.push(Ae),yi++,Kn(`Checkpoint ${yi} \xB7 ${Xa(xv())}`);let U=Ae-(H||Me[0].times[So]),X=U<0;if(k("#split").textContent=`${X?"\u2212":"+"}${Math.abs(U).toFixed(2)}`,!H){let L=document.createElement("span");L.textContent=" to gold",k("#split").append(L)}k("#split").className=X?"gain":"loss",f0=3,Ge(X?780:560)}S.wrong=Math.abs(Ne(S.h,b))>2&&Math.hypot(S.vx,S.vz)>3?S.wrong+n:0,S.wrong>1&&Kn(ci?"WRONG WAY":`WRONG WAY  (${Zn("reset")[0]} to reset)`,.3);let F=Math.floor(Ae*20);for(;ur.length<=F;)ur.push([+S.x.toFixed(2),+S.y.toFixed(2),+S.z.toFixed(2),+T0().toFixed(3)]),vd.push(j_(S,Cn,Me));E>=K.finish&&(ds?k2():V2())}var yd=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:""),Qc="",fd="";function V2(){if(ae)return Cv(Ae);if(ue)return Z2();Vt="done",Md=1.5;let n=!Gi||Ae<Gi.time,t=1+(re?Za().filter(u=>u.time&&u.timeOn===K.id&&u.time<Ae).length:Me.filter(u=>u.i>=K.finish).length);n&&dt.set(Ja(K.id),{time:Ae,splits:kr,path:ur});let e=Me.find(u=>Ae<=u.finishTime)?.medal,i=Rt(Ae/Me[2].finishTime,.6,1.6),s=dt.get("pace");dt.set("pace",+(s?Pe(s,i,.4):i).toFixed(3)),O_(e,K.id),un("races"),un("in-"+K.biomeName),t===1&&un("wins"),e&&un("medals"),e==="Gold"&&un("golds"),Xc.crashes||un("clean"),K.biome.storm&&un("storm"),K.mirror&&un("mirror"),K.id===ti()&&(un("daily"),dt.get("streak")?.day!==ti()&&un("days"));let r=[...Me].reverse().find(u=>u.finishTime<Ae);Wi=1.6,k("#resTitle").textContent=e&&!Fe?`${e} medal, ${Xa(t)} place`:`${Xa(t)} place`,k("#resTime").textContent=Jn(Ae);let o=Gi&&Math.abs(Ae-Gi.time)<.005;k("#resNote").textContent=o?`Exactly your best (${Jn(Gi.time)})`:n?Gi?`New best, ${(Gi.time-Ae).toFixed(2)} s faster`:"First finish on this track":`+${(Ae-Gi.time).toFixed(2)} s off your best (${Jn(Gi.time)})`,k("#resGoal").textContent=r?`Only ${(Ae-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",k("#resMedals").replaceChildren(...Me.map(u=>Iv(u,Ae<=u.finishTime,`${u.medal}
${Jn(u.finishTime)}`)));let a=xy(kr,Ae,Me,[...K.cps,K.finish]);k("#resPace").textContent=a.map(u=>Ca[u]).join(" "),k("#resPace").ariaLabel="Pace, part by part: "+a.map(u=>u.toLowerCase()||"slower than bronze").join(", "),k("#resWhere").textContent=`${je[K.biomeName].emoji} ${K.name}${yd(K)}`,Fe&&W_(Fe,[{name:mo,at:Ae},...Me.map(u=>({name:u.name,at:Ae+(u.finishTime-u.clock)/u.form}))].sort((u,m)=>u.at-m.at).map(u=>u.name)),$2(),bv();let l=my(kr,Ae,Gi);k("#resSplits").replaceChildren(...l.map((u,m)=>{let _=document.createElement("li"),g=Math.abs(u)<.005;return _.className=g?"":u<0?"gain":"loss",_.textContent=`Part ${m+1}
${g?"even":(u<0?"\u2212":"+")+Math.abs(u).toFixed(2)}`,_})),k("#resSplits").hidden=!l.length;let c=K.id===ti()?py():0;k("#resStreak").textContent=c>1?`${c} days in a row on the daily track`:"";let h=Vi?.id===K.id?Ae-Vi.time:null;k("#resChallenge").textContent=h===null?"":h<0?`You beat their time by ${(-h).toFixed(2)} s. Send it back!`:`${h.toFixed(2)} s behind the time you were sent`;let d=Nf(K.id,Ae);Qc=_y({game:ki.gameName,id:K.id,name:K.name,emoji:K.biome.emoji,time:Ae,medal:e,place:Xa(t),pace:a,...Xc,days:c,link:d});let f=(u,m)=>Object.keys(u).indexOf(m).toString(36);fd=K.id&&Nf(K.id,Ae,`${f(hs,bi)}${f(In,Ns)}${dm(ur,Ae,K)}`),k("#shareGhost").textContent="Send my ghost",k("#shareGhost").hidden=!fd,k("#share").textContent="Share result",re&&re.done(K.id,+Ae.toFixed(2)),g0(),Je("results"),[523,659,784].forEach((u,m)=>setTimeout(()=>Ge(u,.2),m*130))}var s0=0,nd=0,tv=0;function Mv(n){if(Vt!=="race"||qe>0)return;let t=Math.hypot(S.vx,S.vz),e=t*n/1e3;if(un("km",e),un("secs",n),K.roam&&un("roamKm",e),_o("top",t*3.6),S.drifting&&!S.air?(s0+=n,un("drift",n),_o("longDrift",s0)):S.drifting||(s0=0),S.air?(nd+=n,nd>.25&&un("air",n),_o("longAir",nd)):nd=0,(tv-=n)<0){tv=1;for(let i of Pm())$a(`\u2B50 Goal done: ${i.text}`,!0)}}var d0=0,$a=(n,t=!1)=>{k("#toast").textContent=n,d0=4,t&&Ge(1040,.18,.05)};function bv(n="#resNews"){let t=[...Pm().map(e=>`\u2B50 Goal done: ${e.text}`),...Lm().map(e=>`${e.icon} New badge: ${e.name}`)];k(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),k(n).hidden=!t.length,sr()}var gn="",vd=[],v0=[],Br=null,Md=0,We=Q_(Te);Gn&&(We.shot="Chase");var Sv=0;function Ev(n,t={path:ur,tape:vd,hits:v0,time:Ae}){if(n!=="photo"&&!Br){if(t.path.length<40)return;Sv=t.time,Br={car:{...S},clocks:Me.map(e=>e.clock),aside:Me.map(e=>e.dodge)},We.load({track:K,...t}),Ye.clear(),jc(),Wi=0}gn=n}function th(){Br&&(Object.assign(S,Br.car),Me.forEach((n,t)=>{n.clock=Br.clocks[t],n.dodge=Br.aside[t],K.roam||_c(n,K)}),Ye.clear()),gn="",Br=null,We.paused=!1}function W2(n){We.play(n)&&(Ye.clear(),jc());let t=We.pose(S,Cn);Me.forEach((e,i)=>{e.clock=t?t[i]:We.time,e.dodge=t?t[i+Me.length]:0,_c(e,K)});for(let{hz:e,fly:i}of We.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});gn==="watch"&&document.activeElement!==k("#filmAt")&&(k("#filmAt").value=We.time),k("#filmTime").textContent=Jn(We.time)}function M0(n,t){Ev(n,t),gn===n&&(k("#film").dataset.how=n,k("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",k("#filmAt").max=We.length,k("#filmNote").textContent="Drag the picture to look around",eh(),Je("film"))}function b0(){if(gn==="photo")return gn="",Je("pause");if(Vt==="menu")return Io(),zv(),Je("records");Gn||re||ae?th():gn="back",Je("results")}function eh(){k("#filmPlay").textContent=We.paused?"Play":"Pause",k("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[We.speed]}`,k("#filmShot").textContent=`Camera: ${We.shot}`}var X2=()=>{gn==="watch"&&We.shot!=="Free"&&(We.shot="Free",We.free.yaw=Math.atan2(Te.position.x-S.x,Te.position.z-S.z),eh())},od=(n,t,e=1)=>{X2();let i=We.free;i.yaw+=n,i.up=Rt(i.up+t,.02,1.45),i.far=Rt(i.far*e,3.6,40)};function $2(){k("#resCup").hidden=!Fe,k("#again").textContent=Fe?Ta(Fe)?"To the podium":"Next race":"Race again",Fe&&(k("#resCupName").textContent=`${xi[Fe.k].name}, ${Ta(Fe)?"final points":`after race ${Fe.race} of ${xi[Fe.k].tracks.length}`}`,k("#resCupList").replaceChildren(...Sm(Fe).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===mo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function wv(n){let t=Cf();if(re){k("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Fe=t?.k===n?t:bm(n,k("#cupLevel").value),Mn(Rf(Fe))}function q2(){let n=Sm(Fe),t=1+n.findIndex(o=>o.name===mo),{name:e,prize:i}=xi[Fe.k],s=go()[e]===1;th(),X_(Fe,t),dt.set("cupLevel",Fe.level),Vt="podium";let r=Jc.show(K,n.map(o=>o.name===mo?{me:!0}:{car:Me.find(a=>a.name===o.name).car}));Object.assign(S,{x:r.x,y:r.y,z:r.z,h:r.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Wa=0;for(let o in Cn)Cn[o]=0;Ye.clear(),Wi=t<4?6:0,k("#podTitle").textContent=`${Em[t]||"\u{1F3C1}"} ${Xa(t)} in the ${e}`,k("#podText").textContent=t===1?s?`You won it again, on ${Fe.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,k("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===mo&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),k("#podAgain").onclick=(o=>()=>wv(o))(Fe.k),Fe=null,Uv(),Je("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>Ge(o,.3),a*170))}function Tv(){k("#cupList").replaceChildren(...$_(wv)),k("#cupLevel").value=yc[dt.get("cupLevel")]?dt.get("cupLevel"):"Normal",k("#cupNote").textContent=Cf()?"You can carry on with the cup you started. Starting another one replaces it.":""}function bd(){re&&A0(),ue=Fy(),Mn(ue.id)}function Y2(){Me.forEach((n,t)=>{n.form=By,n.clock=n.times[Math.min(K.finish,K.start+Oy[t])],_c(n,K),n.ahead=!0}),$f(ue,Jm(ue,K,Me[0],0))}function Z2(){let n=Math.hypot(S.vx,S.vz),{nitro:t}=S;ue.metres=qf(ue,K,K.finish)*1e3,Zm(ue),Mn(ue.id),Hr(K.start),Object.assign(S,{vx:Math.sin(S.h)*n,vz:Math.cos(S.h)*n,nitro:t}),un("races"),Ge(660,.12),setTimeout(()=>Ge(880,.2),120)}function J2(){let n=qf(ue,K,S.i),t=Ue("marathonKm"),e=n>t;_o("marathonKm",n),_o("marathonStage",ue.stage),Vt="done",Md=1e9,e&&(Wi=1.6),k("#overKm").textContent=Is(n,2),k("#overStage").textContent=`You reached stage ${ue.stage}, ${K.name}.`,k("#overBest").textContent=e?t?`New best, ${Is(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${Is(t,2)}, on stage ${Ue("marathonStage")}.`,Qc=`${ki.gameName} marathon: ${Is(n,2)}, stage ${ue.stage}
How far can you get?
${Nf("",0).split("#")[0]}`,k("#overShare").textContent="Share result",bv("#overNews"),Je("over"),[523,440,392].forEach((i,s)=>setTimeout(()=>Ge(i,.25),s*150))}function Av(n,t){S0(),Io(),ae=ky(n,t),Cm(!0);for(let e of ae.seats){let i=Ls(In[e],!0,bi);i.visible=!1,xn.add(i),cr.set(e,i)}k("#restart").textContent="Skip this turn",E0("Get ready")}function S0(){if(ae){ae=null,Cm(!1);for(let n of cr.values())xn.remove(n);cr.clear(),k("#restart").textContent="Restart",k("#podDone").hidden=!1,hr()}}function E0(n){let t=Fa(ae);if(hr(In[t],"Plain"),K.id!==Pc(ae)){xd(Pc(ae)),Hr(K.start-3),Ae=0,Ye.clear(),Vt="menu";for(let e of Me)e.car.visible=!1}k("#turnTitle").textContent=`${t}, it's your turn`,k("#turnNews").textContent=n,k("#turnTrack").textContent=`${K.biome.emoji||je[K.biomeName].emoji} ${K.name}, track ${ae.race+1} of ${ae.tracks.length}`,Rv(),k("#turnGo").textContent=`Start ${t}'s turn`,Je("turns")}function Rv(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};k("#turnTimes").replaceChildren(...Ua(ae).map(e=>n(e.seat,e.time===null?"skipped":Jn(e.time),e.got===void 0?"":` (+${e.got})`))),k("#turnTimes").hidden=!ae.runs.length;let t=ae.tracks.length>1&&(ae.race>0||ae.turn>=ae.order.length);k("#turnPoints").hidden=k("#turnPointsName").hidden=!t,k("#turnPoints").replaceChildren(...Yf(ae).map(e=>n(e.seat,e.points)))}function Cv(n){let t=Fa(ae),e=Lc(ae),i=zy(ae,n===null?{time:n}:{time:n,splits:kr,path:ur});Vt="done",Md=1e9;let s=Lc(ae);n!==null&&(Wi=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>Ge(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${Jn(n)}.`;if(!i)return E0(r);k("#turnTitle").textContent=s?`${s.seat} wins ${K.name}`:"Nobody finished",k("#turnNews").textContent=r,k("#turnTrack").textContent=`Track ${ae.race+1} of ${ae.tracks.length} is done.`,Rv(),k("#turnGo").textContent=Km(ae)?"To the podium":"Next track",Je("turns")}function w0(){if(Vt==="podium")return;if(ae.turn<ae.order.length)return Mn(Pc(ae));if(!Km(ae))return Hy(ae),E0("The player in front drives first.");let n=Yf(ae),t=n[0];hr(In[t.seat],"Plain");for(let[i,s]of cr){xn.remove(s);let r=Ls(In[i],!1,bi);xn.add(r),To&&Sd(r,To),r.visible=!1,cr.set(i,r)}th(),Vt="podium";let e=Jc.show(K,n.map((i,s)=>s?{car:cr.get(i.seat)}:{me:!0}));Object.assign(S,{x:e.x,y:e.y,z:e.z,h:e.h,i:K.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Wa=0;for(let i in Cn)Cn[i]=0;Ye.clear(),Wi=6,k("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",k("#podText").textContent="",k("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),k("#podDone").hidden=!0,k("#podAgain").onclick=((i,s)=>()=>Av(i,s))(ae.seats.length,ae.tracks.length),Je("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>Ge(i,.3),s*170))}function Iv(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var T0=(n=S)=>n.h+(n.drifting?n.steer*.2:0);function Sd(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=fn.settings.detail?1:0}function K2(n,t){let e=new Set;for(let a of gn&&gn!=="photo"?[]:Za()){let l=Or.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(xn.remove(l),l=null),l||(l=Ls(In[a.paint],!1,a.car),l.userData.kind=a.car,xn.add(l),Or.set(a.id,l),To&&Sd(l,To),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,xc(l,In[a.paint],a.pattern,In[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&gm(l,fo[a.rims][0]));let[h,d,f,u,m,_]=a.p,g=Math.min(.4,(t-a.seen)/1e3),x=h+m*g,v=f+_*g,w=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Pe(l.position.x,x,w),Pe(l.position.y,d,w),Pe(l.position.z,v,w)),l.rotation.y+=Ne(l.rotation.y,u)*w;for(let y of l.userData.wheels)y.spin.rotation.x+=Math.hypot(m,_)*n/.52;e.add(a.id)}let i=Vt==="race"||Vt==="paused"||Vt==="done",s=Mi?.car.visible?[{id:"ghost",name:"Their ghost",colour:zc[Mi.colour],x:Mi.car.position.x,y:Mi.car.position.y,z:Mi.car.position.z,h:Mi.car.rotation.y}]:[];if(ae)for(let[a,l]of cr)l.visible&&s.push({id:a,name:a,colour:zc[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=K.roam&&Vt==="race"&&(K.events.target||K.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];O2.update(i&&(!gn||gn==="photo")?Za().map(a=>{let l=Or.get(a.id);return{id:a.id,name:Ka(a),colour:zc[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],S,n);for(let[a,l]of Or)l.visible=e.has(a)&&Vt!=="menu",(re&&!re.peers.has(a)||!re)&&(xn.remove(l),Or.delete(a))}function Ka(n){let t=i=>`${i.paint} ${i.car}`,e=re?[{id:re.id,paint:Ns,car:bi},...re.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function Pv(){let n=document.createElement("li");n.textContent=`You: ${Ka({id:re?.id,paint:Ns,car:bi})}`;let t=re&&[...re.peers.values()].find(e=>e.k);k("#mpFollow").hidden=!t,k("#mpWins").textContent=Lv(),t&&(k("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),k("#mpList").replaceChildren(n,...re?[...re.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${Ka(e)}`,i}):[])}var qa={},p0=0,m0=0,Lv=()=>re&&Object.keys(qa).length?`Wins so far: you: ${qa.me||0}${[...re.peers.values()].map(n=>`, ${Ka(n)}: ${qa[n.id]||0}`).join("")}`:"";function g0(){let n=re&&!K.roam?[...re.peers.values()].filter(e=>e.time&&e.timeOn===K.id):[];if(k("#resFriends").hidden=!n.length,!(re&&!K.roam&&Vt==="done"?Za().some(e=>!(e.time&&e.timeOn===K.id)):!0)&&n.length&&p0!==m0&&!n.some(e=>e.counted)){p0=m0;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Ae.toFixed(2)?e.id:"me";qa[i]=(qa[i]||0)+1}k("#resWins").textContent=Lv();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!re;k("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${Ka(e)}: ${Jn(e.time)}`,i}))}var j2=(n=Br?.car||S)=>({k:Vt==="menu"||!n?"":K.id,p:n?[n.x,n.y,n.z,T0(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function Ds(n){let t=!!(ki.multiplayer.url&&ki.multiplayer.key),e=dt.get("mpAge");k("#mpWho").hidden=!t,k("#mpAge").hidden=!t||e!==null,k("#mpOut").hidden=!t||!!re||e!==!0,k("#mpIn").hidden=!re,k("#mpHere").hidden=!!re,k("#mpRoom").textContent=re?re.code:"",n!==void 0?k("#mpNote").textContent=n:t?e===!1&&(k("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):k("#mpNote").textContent="Playing with friends isn't switched on yet.",Pv()}var ev=null,x0=0,Ha=null,Q2=()=>ev||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{ev=null,e.remove(),t()},document.head.append(e)});async function Dv(n){if(dt.get("mpAge")!==!0)return;A0(),Ds("Joining\u2026");let t=++x0,e;try{e=await Q2()}catch{return Ds("Can't load the friends part of the game. Check your connection and try again.")}t!==x0||re||(re=e.joinRoom(ki.multiplayer,n,{paint:Ns,car:bi,pattern:Va,second:Hc,rims:wo},{paint:Object.keys(In),car:Object.keys(hs),pattern:Object.keys(Ur),second:Object.keys(In),rims:Object.keys(fo)},j2,{players(){Pv()},go(i){Vt==="race"&&K.id===i&&!K.roam||Mn(i)},done(){Vt==="done"&&g0()},news(i,s){$a(`${Ka(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${fm[s]}`}`),Ge(s==="out"?330:740,.1,.05),Vt==="done"&&g0()},status(i){i==="full"?(re=null,Ds(`That room is full (${4} players).`)):Ds(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&Ha?$a("Connection to your friends lost. Trying again\u2026"):i==="in"&&Ha===!1&&$a("Back with your friends"),i==="in"?Ha=!0:Ha&&(Ha=!1)}}),Ds("Joining\u2026"))}function A0(){x0++,Ha=null,qa={},p0=0;let n=re;re=null,n?.leave(),Ds("")}function r0(n,t){let e=Math.max(0,Ae-md)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Vt==="race"||Vt==="paused")&&qe<=0&&!!r,n.visible&&(n.position.set(Pe(s[0],r[0],o),Pe(s[1],r[1],o),Pe(s[2],r[2],o)),n.rotation.y=s[3]+Ne(s[3],r[3])*o)}function tA(n,t,e,i){if(K.roam)return Math.atan((K.heightAt(n+e*1.4,t+i*1.4)-K.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=K.S[Math.max(0,S.i-1)],r=K.S[Math.min(K.n,S.i+1)];return s.lift>r.lift+1?Gc:Math.atan((r.y-s.y)/(2*hn))*(s.t.x*e+s.t.z*i)}function eA(n,t){if(!K.roam)for(let e of Vc()){let i=Math.abs(e.i-S.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Vt==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Gn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!fn.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of dv)Math.random()<n*26&&Ye.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,K.S[e.i].patch?K.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function $c(n,t){let e=Math.hypot(S.vx,S.vz),i=Vt==="race"||!!gn,s=S.boost>0&&i,r=Math.sin(S.h),o=Math.cos(S.h),a=jn.userData;jn.position.set(S.x,S.y,S.z),jn.rotation.y=T0();let l=Gn?.5:1;a.body.rotation.z=Rt(Cn.roll,-.12,.12)*l,a.body.rotation.x=Rt(Cn.pitch+(S.air?-.06:0),-.11,.11)*l,a.body.position.y=Rt(Cn.y,-.22,.1)*l;for(let F of K.hazards)F.fly&&F.hit&&Vt!=="paused"&&(F.mesh.position.x+=F.fly.x*n,F.mesh.position.y+=F.fly.y*n,F.mesh.position.z+=F.fly.z*n,F.fly.y-=24*n,F.mesh.rotation.x+=9*n,F.mesh.position.y<-60&&(F.fly=null));let c=sn.brake&&Vt==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Wa=Pe(Wa,S.air?0:Math.atan(K.S[S.i].bank),Math.min(1,n*10)),jn.rotation.z=Wa,Gc=Pe(Gc,S.air?Math.atan(S.vy/Math.max(20,e))*.6:tA(S.x,S.z,r,o),Math.min(1,n*14)),jn.rotation.x=-Gc;for(let F of a.flames)F.visible=s,s&&F.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Gn?1:.75+Math.random()*.6);let{particles:h,shake:d}=fn.settings,f=!!K.biome.storm,u=!K.roam&&!!K.S[S.i].tunnel;for(let F of a.wheels)F.spin.rotation.x+=e*n/.52,F.front&&(F.hub.rotation.y=Rt(S.steer*.42-(S.drifting?S.lead*.9:0),-.5,.5));if(i&&!S.air&&qe<=0){let F=!S.drifting&&Math.abs(S.steer)>.8&&e>32;if(dv.forEach((H,U)=>{let X=S.x-r*1.32+o*H,L=S.z-o*1.32-r*H,J=S.y+Math.sin(Wa)*H;S.drifting&&Ye.mark(U,X,J,L),h&&(S.drifting?(Math.random()<n*40&&Ye.puff(X,J+.35,L,S.charge>2.4?16743092:S.charge>1.7?16755797:S.charge>=Qe.longDrift?8837375:16053752,-S.vx*.1,1.4,-S.vz*.1,.7,2.5,.7,.42),S.charge>=Qe.longDrift&&Math.random()<n*14&&Ye.spark(X,J+.1,L,S.vx*.55,S.vz*.55)):f&&e>16&&!K.S[S.i].tunnel?Math.random()<n*e*.5&&Ye.puff(X,J+.25,L,K.biome.dust,S.vx*.35,1.6,S.vz*.35,.5,3,.4,.3):K.S[S.i].patch&&e>10?Math.random()<n*25&&Ye.puff(X,J+.3,L,K.biome.dust,-S.vx*.08,1,-S.vz*.08):F&&Math.random()<n*40&&Ye.puff(X,J+.25,L,14672874,S.vx*.6,.7,S.vz*.6,.35,2.6,.28,.34))}),h&&!s&&(sn.gas||fs)&&!sn.brake)for(let H of[-.55,.55])Math.random()<n*10&&Ye.puff(S.x-r*2.45+o*H,S.y+.47,S.z-o*2.45-r*H,11449792,S.vx*.86,.4,S.vz*.86,.24,1.2,.2,.3)}if((!S.drifting||S.air||!i)&&Ye.lift(),Ye.streak(n,e,Gn||Vt!=="race"?0:Math.max(Rt((e-38)/30,0,1)*.55,S.draft>.1?.8:0)),Wi>0&&!Gn&&h){Wi-=n;for(let F=0;F<3;F++)Ye.puff(S.x+r*12+(Math.random()-.5)*14,S.y+6+Math.random()*3,S.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}Ye.update(n),Ye.drift(n,Te.position,!u&&!Gn&&(h||!!K.biome.storm),!h);let m=Vt==="race"||gn==="watch"&&!We.paused;if(Iy(m||Vt==="menu"?K.biome.storm:"",u),f&&h&&i&&qe<=0){for(let F of Vc())if(Math.abs(F.i-S.i)<45&&Math.random()<n*14){let H=K.S[F.i].t;Ye.puff(F.x-H.x*1.6,F.car.position.y+.4,F.z-H.z*1.6,K.biome.dust,H.x*14,1.8,H.z*14,.55,3.4,.5,.3)}}if(Vt!=="paused"&&eA(n,i&&qe<=0),r0(hv,ae?null:Gi?.path),Mi&&r0(Mi.car,Mi.path),ae)for(let[F,H]of cr)Vt!=="podium"&&r0(H,ae.runs.find(U=>U.seat===F)?.path);let _=Te.aspect<1?1.3:1,g=Eo==="Far"?1.6:1,x=(8.4+(s&&!Gn?1.2:0))*_*g,v=S.drifting?S.h+Ne(S.h,Math.atan2(S.vx,S.vz))*.5:S.h;if(Gn||Vt!=="race")or=v,kc=0;else for(let F=n;F>0;F-=.01){let H=Math.min(.01,F);kc+=(Ne(or,v)*200-kc*24)*H,or+=kc*H}let w=new $(S.x-Math.sin(or)*x,S.y+3.35*_*g,S.z-Math.cos(or)*x);hd.lerp(w,1-Math.exp(-11*n)),Te.position.copy(hd);let y=S.vx*o-S.vz*r,E=!Gn&&Vt==="race";for(let F=n;F>0;F-=.01){let H=Math.min(.01,F);rd+=(((E?Rt(-y*.09,-1.7,1.7):0)-Bc)*55-rd*11)*H,Bc+=rd*H,Oc+=((S.y+(E?Cn.y*2.2:0)-za)*110-Oc*15)*H,za+=Oc*H}E||(za=S.y,Oc=0),Te.position.x+=Math.cos(or)*Bc,Te.position.z-=Math.sin(or)*Bc,Te.position.y=za+3.35*_*g,ud&&d&&vi>jy+.04&&Wy(vi*1.5,90+vi*350),jy=vi=Math.max(0,vi-n*1.6);let M=d?vi+(s?.06:0)+Rt((e-42)/12,0,1)*.055:0;if(Te.position.x+=(Math.random()-.5)*M,Te.position.y+=(Math.random()-.5)*M,Te.lookAt(S.x+r*6,Pe(S.y,za,.5)+1.5,S.z+o*6),Eo==="Bonnet"&&Vt!=="menu"){let F=Math.sin(v),H=Math.cos(v);Te.position.set(S.x+F*.8,S.y+1.62,S.z+H*.8),Te.position.x+=(Math.random()-.5)*M*.4,Te.position.y+=(Math.random()-.5)*M*.4,Te.lookAt(S.x+F*14,S.y+1.1,S.z+H*14)}if(Vt==="podium")Jc.film(Te,n);else if(R0){Ga+=Gn?0:n*.35;let F=Te.aspect<1?9.5:7.4;Te.position.set(S.x+Math.sin(S.h+Ga)*F,S.y+2.3,S.z+Math.cos(S.h+Ga)*F),Te.lookAt(S.x,S.y+.75,S.z)}else if(Vt==="menu"){Ga+=Gn?0:n*.13;let F=S.h+Math.sin(Ga)*.55-.35,H=Te.aspect<1?17:13;Te.position.set(S.x+r*3+Math.sin(F)*H,S.y+2.6,S.z+o*3+Math.cos(F)*H),Te.lookAt(S.x+r*3,S.y+1.1,S.z+o*3)}Ov(gn!=="watch"&&["podium","menu","done"].includes(Vt)),n0=Pe(n0,Gn||Vt!=="race"?0:Rt(Cn.roll,-.1,.1)*.45,Math.min(1,n*6)),Te.rotateZ(-n0);let p=Gn?64:62+Rt(e/Qe.top,0,1.2)**1.5*17+(s?7+S.punch*9:0);Te.fov=Pe(Te.fov,p,Math.min(1,n*(s&&S.punch>.5?10:5))),Te.updateProjectionMatrix(),gn&&We.film(S,n),K2(n,performance.now()),K.sky.position.set(Te.position.x,0,Te.position.z),K.roam&&K.frame(S,Vt==="paused"?0:n,!!re,fn.settings.level==="low",()=>{Ge(392,.35,.05),Ge(494,.35,.05)});for(let F of Me)F.car.visible&&xm(F.car,Te);for(let F of Or.values())F.visible&&xm(F,Te);for(let F of K.slices)F.visible=F.userData.z-S.z>-350&&F.userData.z-S.z<750;ps.position.set(S.x-38,S.y+44,S.z-28),ps.target.position.set(S.x,S.y,S.z),k("#time").textContent=ue?Math.max(0,ue.left).toFixed(1):Jn(Ae),k("#clockChip").classList.toggle("hurry",!!ue&&ue.left<6);let b=K.roam?K.events.line||K.traffic.line:"";k("#event").textContent!==b&&(k("#event").textContent=b),f0>0&&(f0-=n)<=0&&(k("#split").textContent="");let D=k("#lights"),R=Vt==="race"&&!K.roam&&!(ue?.stage>1)&&Ae<.8?qe>0?String(3-Math.ceil(qe)+1):"go":"";D.dataset.n!==R&&(D.dataset.n=R),D.classList.toggle("now",qe>0&&qe<.7);let N=Math.round(e*3.6);k("#speed").textContent=Math.round(rm(e*3.6)),k("#gear").textContent=N2.draw(N,s,n),k("#place").textContent=K.roam?K.count():ue?`Stage ${ue.stage}`:Xa(xv()),(Jy-=n)<=0&&(Jy=.2,k("#gap").textContent=Vt==="race"&&qe<=0&&!K.roam?z2():""),k("#progress").style.width=Rt((S.i-K.start)/(K.finish-K.start),0,1)*100+"%";let G=S.nitro>=h0-.001&&Vt==="race"&&qe<=0;k("#charge").style.width=S.nitro*100+"%",k("#meter").classList.toggle("ready",G),k("#tNitro").classList.toggle("ready",G);let A=G?ci?"NITRO READY":ud?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Zn("nitro")[0].toUpperCase()}`:"NITRO";k("#meterName").textContent!==A&&(k("#meterName").textContent=A),k("#rush").classList.toggle("on",s&&!Gn);let I=0,z=Rt(Math.round(e*1.8/hn),25,70);for(let F=S.i+8;F<Math.min(K.n,S.i+z);F++)if(Math.abs(K.S[F].curve)>.016){I=Math.sign(K.S[F].curve);break}(Vt!=="race"||qe>0)&&(I=0),I!==Ky&&(Ky=I,k("#turn").textContent=I?I>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",I&&Ge(I>0?700:760,.07,.045)),Vt==="race"&&!ds?zr.update({counting:qe>0,bend:I,speed:e,drifting:S.drifting,ready:S.charge>=Qe.longDrift,nitro:G}):zr.hide(),cv.draw(S,re?Za().map(F=>({x:F.p[0],z:F.p[2],paint:parseInt(zc[F.paint].slice(1),16)})):ae?[...cr].filter(([,F])=>F.visible).map(([F,H])=>({x:H.position.x,z:H.position.z,paint:parseInt(zc[F].slice(1),16)})):K.roam?K.traffic.dots:Me,In[ae&&Fa(ae)||Ns]);let q=S.drifting&&!S.air?Rt(.35+Math.abs(Ne(S.h,Math.atan2(S.vx,S.vz)))*1.2,0,1):0;Gf(m,e,q,s,Vt==="race"&&S.scrape>0),nA(m&&qe<=0,n,r,o),Nv()}var Uc=0;function nA(n,t,e,i){let s=99,r=null,o=re?[...Or.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(S.vx,S.vz)})):K.roam?K.traffic.heard:Me.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-S.x,c.z-S.z);h<s&&(s=h,r=c)}if(!r||!n){Hf(!1),Uc=0;return}let a=r.x-S.x,l=r.z-S.z;Hf(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Uc&&t>0&&Math.abs(Uc-s)<6?(Uc-s)/t:0),Uc=s}var Fc=0;function Nv(){let n=K.roam?.3:Rt((S.i-K.start)/(K.finish-K.start),0,1),t=Vt==="podium"?.9:Vt==="paused"?Fc:Vt!=="race"?0:qe>0?.2:S.boost>0||S.charge>1?1:n>.8?.9:.4+n*.4;Fc+=(t-Fc)*(t>Fc?.05:.01),Dy(K.roam?K.placeAt(S):K.biomeName,K.id,Fc,Vt==="paused")}function Je(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&k(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==R0&&oA(n==="garage"),n==="title"&&K&&iA()}function iA(){let n=dt.get(Ja(K.id)),t=Vi?.id===K.id,e=n&&Me.find(r=>n.time<=r.finishTime)?.medal,i=je[K.biomeName];k("#trackName").textContent=`${i.emoji} ${K.id===ti()?"Today: ":""}${K.name}, ${i.label}${yd(K)}`,k("#bestLine").textContent=n?`Your best on this track: ${Jn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",k("#titleMedals").replaceChildren(...Me.map(r=>Iv(r,n&&n.time<=r.finishTime,`${r.medal}
${Jn(r.finishTime)}`)));let s=Am();k("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",k("#challenge").hidden=!t,t&&(k("#challenge").textContent=`You've been challenged: beat ${Jn(Vi.time)} on this track.${Vi.ghost?" Their ghost will race you.":""}`),k("#daily").textContent=t?"Race the challenge":"Race today's track",k("#lessonOpen").hidden=t||Ue("races")>0||!!dt.get("lesson"),k("#toToday").hidden=!t||K.id===ti()}function Io(){th(),sr(),Vt="menu",Fe=null,ue=null,S0(),mv(!1),Jc.hide(),xd(Vi?.id||ti()),Hr(K.start-3),Ae=0,Ye.clear(),Af(Me,K,0),jc(),Wi=0,Je("title")}var Ed=()=>{if(Vt==="race"){sr(),Vt="paused";for(let n in sn)sn[n]=!1;Je("pause")}},qc=()=>{Vt==="paused"&&(Vt="race",Je(null))};document.title=`${ki.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=ki.gameName);var Uv=()=>k("#paints").replaceChildren(...Object.entries(In).map(([n,t])=>{let e=document.createElement("button"),i=gd(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===Ns),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(hr(t),k("#paintNote").textContent=i?"":`Win the ${c0(n).name} to unlock ${n} paint.`,!!i){Ns=n,dt.set("paint",n),re?.change({paint:n});for(let s of k("#paints").children)s.ariaPressed=String(s===e)}},e}));Uv();var sA=()=>{let n=uv();k("#patterns").replaceChildren(...Object.entries(Ur).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Va),i.onclick=()=>{if(hr(void 0,t),k("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Va=t,dt.set("pattern",t),re?.change({pattern:Va}),k("#seconds").hidden=t==="Plain";for(let r of k("#patterns").children)r.ariaPressed=String(r===i)}},i})),k("#seconds").hidden=Va==="Plain",k("#seconds").replaceChildren(...Object.entries(In).filter(([t])=>gd(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Hc),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Hc=t,dt.set("second",t),hr(),re?.change({second:Hc});for(let s of k("#seconds").children)s.ariaPressed=String(s===i)},i}))},wo=fo[dt.get("rims")]&&yo()>=fo[dt.get("rims")][1]?dt.get("rims"):"Chrome",wd=n=>{(n!=="Chrome"||jn.userData.rimSkin)&&gm(jn,fo[n][0])},rA=()=>k("#rims").replaceChildren(...Object.entries(fo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=yo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===wo),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(wd(n),k("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${yo()}. Daily goals earn them.`,!!s){wo=n,dt.set("rims",n),re?.change({rims:wo});for(let r of k("#rims").children)r.ariaPressed=String(r===i)}},i}));wd(wo);function Fv(){k("#cars").replaceChildren(...Object.entries(hs).map(([n,t])=>{let e=document.createElement("button"),i=vm(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===bi),e.onclick=()=>{if(!i){C0(n),nv(n),k("#carNote").textContent=B_(n);return}aA(n),Fv(),k("#cars [aria-pressed=true]").focus()},e})),nv(bi)}function nv(n){let t=hs[n];k("#carNote").textContent=t.about,k("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var R0=!1,Ga=0;function oA(n){R0=n,Ga=.6;for(let t of Me)t.car.visible=!n&&!K?.roam&&!re&&!ae;n?(Fv(),rA(),sA(),k("#paintNote").textContent=k("#rimNote").textContent=k("#patternNote").textContent=""):(C0(bi),hr(),wd(wo))}function Ov(n){if(!n){Te.view?.enabled&&Te.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=k(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return Ov(!1);t>e?Te.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Te.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function aA(n){C0(n),n!==bi&&(bi=n,dt.set("car",n),re?.change({car:n}))}var iv=bi;function C0(n){if(n===iv)return;iv=n;let t=jn;jn=Ls(In[Ns],!1,n),jn.position.copy(t.position),jn.rotation.copy(t.rotation),hr(),wd(wo),xn.remove(t),xn.add(jn),To&&Sd(jn,To),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var ad=["Chase","Far","Bonnet"],Eo=ad.includes(dt.get("view"))?dt.get("view"):"Chase",Bv=()=>{k("#view").textContent=`Camera: ${Eo}`};function kv(){Eo=ad[(ad.indexOf(Eo)+1)%ad.length],dt.set("view",Eo),Bv(),Vt==="race"&&Kn(`${Eo} camera`,.8)}k("#view").onclick=kv;Bv();k("#daily").onclick=()=>Mn(Vi?.id||ti());k("#roam").onclick=()=>Mn("roam");k("#isles").onclick=()=>Mn("roam-isles");k("#tourOpen").onclick=()=>{I0(),Je("tour")};k("#podDone").onclick=()=>{Io(),Tv(),Je("cups")};k("#garageOpen").onclick=()=>Je("garage");k("#cupsOpen").onclick=()=>{Tv(),Je("cups")};k("#cupLevel").append(...Object.keys(yc).map(n=>new Option(n,n)));k("#cupLevel").onchange=n=>dt.set("cupLevel",n.target.value);k("#recordsOpen").onclick=()=>{zv(),Je("records")};function zv(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};k("#starCount").textContent=`You have ${yo()} star${yo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,k("#goalList").replaceChildren(...Bf().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;k("#totals").replaceChildren(...[["Races",Ue("races")],["First places",Ue("wins")],["Distance",Is(Ue("km"),Ue("km")<10?1:0)],["Time driving",e(Ue("secs"))],["Top speed",tr(Ue("top"))],["Longest drift",`${Ue("longDrift").toFixed(1)} s`],["Longest jump",`${Ue("longAir").toFixed(1)} s`],["Near misses",Ue("near")],["Rivals passed",Ue("passed")],["Things knocked over",Ue("smash")],["Strikes",Ue("strike")],["Longest marathon",Is(Ue("marathonKm"))]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=Mc();k("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,k("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=dt.names().filter(a=>/^best4\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=po(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];k("#bestNone").hidden=!!o.length,k("#bestRuns").replaceChildren(...o.map(a=>{let l=dt.get(Ja(a)),c=cc(a),h=n("li",""),d=`${c.name}${yd({mirror:c.mirror,biome:c.storm?lo(c.place):{}})}`;h.append(n("span",`${je[c.place].emoji} ${d}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Ca[ym(r[a])]+" ":""}${Jn(l.time)}`));let f=n("button","Race");if(f.ariaLabel=`Race ${d}`,f.onclick=()=>Mn(a),h.append(f),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${d}`,u.onclick=()=>{xd(a),Hr(K.start),M0("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var dd=!1,Yc=!1,sv=()=>(dd?"m":"")+(Yc?"s":"");k("#tourMirror").onclick=()=>{dd=!dd,I0()};k("#tourStorm").onclick=()=>{Yc=!Yc,I0()};function I0(){let n=po(),t=Object.fromEntries(zn.map((e,i)=>`tour-${i+1}${sv()}`).filter(e=>n[e]).map(e=>[e,n[e]]));k("#tourMirror").ariaPressed=String(dd),k("#tourStorm").ariaPressed=String(Yc),k("#tourCount").textContent=`Medals on ${Object.keys(t).length} of ${zn.length} tracks, ${Object.values(t).filter(e=>e===3).length} of them gold.`,k("#tourList").replaceChildren(...zn.map(([e,i],s)=>{let r=`tour-${s+1}${sv()}`,o=document.createElement("button"),a=dt.get(Ja(r)),l=ym(t[r]),c=document.createElement("canvas"),h=document.createElement("span"),d=document.createElement("small");return c.width=c.height=96,c.ariaHidden="true",lA(c,r),h.textContent=`${(Yc?lo(i):je[i]).emoji} ${e}`,d.textContent=a?`${l?Ca[l]+" ":""}${Jn(a.time)}`:"Not raced yet",o.type="button",o.className="trackpick",o.append(c,h," ",d),o.ariaLabel=`${h.textContent} ${d.textContent}, ${je[i].label}${l?`, ${l.toLowerCase()} medal`:""}`,o.onclick=()=>{re?.go(r),Mn(r)},o}))}function lA(n,t){let e=h_(t),i=n.getContext("2d"),s=e.map(_=>_.x),r=e.map(_=>_.z),o=n.width,a=9,[l,c,h,d]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],f=(o-a*2)/Math.max(c-l,d-h),u=_=>o/2-(_.x-(l+c)/2)*f,m=_=>o/2-(_.z-(h+d)/2)*f;i.lineJoin=i.lineCap="round";for(let[_,g]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=_,i.strokeStyle=g,i.beginPath(),i.moveTo(u(e[0]),m(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),m(e[x]),(u(e[x])+u(e[x+1]))/2,(m(e[x])+m(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,m(e.at(-1))-5,10,10)}k("#mpOpen").onclick=()=>{Je("mp"),Ds(""),Ds()};k("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));k("#ageGo").onclick=()=>{let n=+k("#ageMonth").value,t=+k("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){k("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);dt.set("mpAge",i>=13),k("#ageYear").value="",k("#ageMonth").value="",k("#mpNote").textContent="",Ds(),k("#mp h2").focus()};k("#mpCreate").onclick=()=>Dv(b_());var Hv=()=>{let n=um(k("#mpCode").value);n?Dv(n):k("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};k("#mpJoin").onclick=Hv;k("#mpCode").onkeydown=n=>{n.key==="Enter"&&Hv()};k("#mpLeave").onclick=A0;k("#mpFollow").onclick=()=>{let n=re&&[...re.peers.values()].find(t=>t.k);n&&Mn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...fm.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(re){re.say(e),$a(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));k("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${re.code}`:re.code;try{await navigator.clipboard.writeText(t),k("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{k("#mpNote").textContent=t}};k("#mpTrack").append(new Option("Today's track",""),...zn.map(([n,t],e)=>new Option(`${je[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>k("#mpTrack").value?k("#mpTrack").value+(k("#mpMirror").checked?"m":"")+(k("#mpStorm").checked?"s":""):ti()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])k(n).onclick=()=>{let e=t();re?.go(e),Mn(e)};addEventListener("pagehide",()=>{sr(),re?.leave()});k("#toToday").onclick=()=>{Vi=null,Io()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>Mn("lesson");k("#taughtRace").onclick=()=>Mn(ti());k("#random").onclick=()=>Mn("practice-"+Math.random().toString(36).slice(2,8));var P0=()=>ue?bd():ae?w0():Fe?Ta(Fe)?q2():Mn(Rf(Fe)):(re?.go(K.id),Mn(K.id));k("#again").onclick=P0;k("#marathonGo").onclick=k("#overAgain").onclick=()=>bd();k("#overShare").onclick=n=>L0(n.currentTarget,Qc);k("#turnGo").onclick=()=>w0();k("#partyGo").onclick=()=>Av(+k("#partySize").value,+k("#partyRaces").value);k("#restart").onclick=()=>ae?Cv(null):ue?bd():Mn(K.id);k("#resume").onclick=qc;async function L0(n,t){if(ci&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{k("#resNote").textContent=t}}k("#watch").onclick=()=>{We.paused=!1,M0("watch")};k("#events").onclick=()=>{cA(),Je("eventList")};k("#eventsBack").onclick=()=>Je("pause");function cA(){k("#eventRows").replaceChildren(...K.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{gv(n.x,n.z,n.h),qc(),Kn(n.name,1.6)},t.append(e,i,r),t}))}k("#photo").onclick=()=>{We.shot="Free",We.free.yaw=S.h+2.6,M0("photo")};k("#filmBack").onclick=b0;k("#filmPlay").onclick=()=>{We.paused=!We.paused,eh()};k("#filmSpeed").onclick=()=>{We.speed={1:.5,.5:.25,.25:1}[We.speed],eh()};k("#filmShot").onclick=()=>{We.shot=If[(If.indexOf(We.shot)+1)%If.length],eh()};k("#filmAt").oninput=n=>{We.seek(+n.target.value),Ye.clear(),jc()};k("#filmSnap").onclick=async()=>{fn.render();let n=[ki.gameName,K.name+(K.mirror?" (mirrored)":""),gn==="watch"&&Jn(Sv)].filter(Boolean).join(", ");k("#filmNote").textContent=await ty(fr.domElement,n,`boot-sprint-${K.id}.png`,ci)};{let n=new Map,t=k("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?od(-r*.008,o*.006):n.size===2&&od(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>od(0,0,Math.exp(Rt(i.deltaY,-120,120)*.002)),{passive:!0})}k("#share").onclick=n=>L0(n.currentTarget,Qc);k("#shareGhost").onclick=n=>L0(n.currentTarget,fd);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?Io():Je(n.dataset.go));k("#mute").textContent=_i.muted?"Sound off":"Sound on";k("#mute").onclick=n=>{zf({muted:!_i.muted}),n.currentTarget.textContent=_i.muted?"Sound off":"Sound on",n.currentTarget.blur()};var rv=document.querySelectorAll("input.vol");for(let n of rv)n.value=Math.round(_i.volume*100),n.oninput=()=>{zf({volume:n.value/100});for(let t of rv)t.value=n.value},n.onchange=()=>Ge(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(vo.volume*100),n.oninput=()=>{qm(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Vm,{capture:!0});k("#auto").checked=fs;k("#matched").checked=ld;k("#miles").checked=p_();k("#steerHelp").checked=cd;k("#brakeDrift").checked=lr;k("#auto").onchange=n=>{D0(n.target.checked),dt.set("auto",fs)};var Gv=()=>{k("#unit").textContent=sm()};k("#miles").onchange=n=>{m_(n.target.checked),Gv()};Gv();k("#matched").onchange=n=>{ld=n.target.checked,dt.set("matched",ld)};k("#steerHelp").onchange=n=>{cd=n.target.checked,dt.set("help",cd)};k("#brakeDrift").onchange=n=>{lr=n.target.checked,dt.set("brakeDrift",lr),zr.words(ci,fs,lr)};function D0(n){fs=n,k("#auto").checked=n,document.body.classList.toggle("auto",n),zr.words(ci,fs,lr)}D0(fs);k("#pauseBtn").onclick=n=>{n.currentTarget.blur(),Ed()};function Td(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===fn.match);for(let n of bo)k("#gfx-"+n).checked=fn.settings[n];k("#gfxAuto").hidden=!fn.chosen,k("#gfxNote").textContent=fn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${fn.settings.level[0].toUpperCase()+fn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var Vv=()=>{Td(),Je("gfx")},pd=()=>Je(Vt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=Vv;k("#gfxBack").onclick=pd;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{fn.pick(n.dataset.preset),Td()};for(let n of bo)k("#gfx-"+n).onchange=t=>{fn.toggle(n,t.target.checked),Td()};k("#gfxAuto").onclick=()=>{fn.automatic(),Td(),k("#gfxBack").focus()};var Ao=null;function Ro(n=""){k("#keyRows").replaceChildren(...Object.entries(Aa).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Zn(t).join(" or "),o.textContent=Ao===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{Ao=t,Ro(`Press the new key for "${e}". Esc cancels.`),k(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),k("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Zn(t.dataset.key).join(" or ");zr.words(ci,fs,lr)}function hA(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=Ao,e=Aa[t][0];Ao=null,n.code==="Escape"?Ro("Nothing changed."):Ro(iy(t,n.code)?`"${e}" is now ${Zn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),k(`#keyRows [data-action=${t}]`).focus()}k("#keysOpen").onclick=()=>{Ro(),Je("keys")};k("#keysReset").onclick=()=>{Ao=null,sy(),Ro("The keys are back to how they started.")};k("#keysBack").onclick=k("#savesBack").onclick=()=>{Ao=null,Vv()};Ro();oy().then(()=>Ro());var _0=!1;k("#savesOpen").onclick=()=>{_0=!1,k("#wipe").textContent="Delete everything saved",k("#saveNote").textContent="",k("#saveText").value="",Je("saves")};k("#saveCopy").onclick=async()=>{sr();let n=await hy();k("#saveText").value=n;try{await navigator.clipboard.writeText(n),k("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{k("#saveText").select(),k("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};k("#saveLoad").onclick=async()=>{let n=await uy(k("#saveText").value);if(n<0)return void(k("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");k("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,Im(),setTimeout(()=>location.reload(),1400)};k("#wipe").onclick=()=>{if(!_0){_0=!0,k("#wipe").textContent="Press again to delete it all",k("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}Im(),dt.drop(()=>!0),location.reload()};var Wv=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(k("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?b0():e&&n.target!==k("#filmAt")?(n.preventDefault(),od(...e)):n.code==="Space"&&gn==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),k("#filmPlay").click());return}if(Ao)return void hA(n);if(n.code==="Escape")return k("#gfx").classList.contains("on")?pd():void(Vt==="paused"?qc():Ed());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Vt==="done")return P0();if(Vt==="menu"&&k("#title").classList.contains("on"))return Mn(Vi?.id||ti());if(k("#turns").classList.contains("on"))return w0()}if(Vt!=="race"&&Vt!=="done")return;let t=Pf(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!ae&&!(Fe&&Vt==="done"))return ue?bd():Mn(K.id);if(Vt==="race"){if(t==="camera")return kv();if(t==="reset"&&qe<=0)return _d();if(t==="nitro"){n.preventDefault(),n.repeat||Kc();return}Wv.includes(t)&&(sn[t]=!0,n.preventDefault(),ci&&Xv(!1),!n.repeat&&(t==="drift"||t==="brake"&&lr)&&(S.tap=.2))}}});addEventListener("keyup",n=>{let t=Pf(n.code);Wv.includes(t)&&(sn[t]=!1)});addEventListener("blur",Ed);addEventListener("contextmenu",n=>{Vt==="race"&&n.preventDefault()});function Xv(n){n===ci&&document.body.classList.contains("touch")===n||(ci=n,document.body.classList.toggle("touch",n),D0(dt.get("auto")??n))}ci&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&Xv(!0)},{capture:!0});var uA=Vy(sn,n=>{if(k("#film").classList.contains("on")){(n==="ok"||n==="pause")&&b0();return}n==="pause"?k("#gfx").classList.contains("on")?pd():Vt==="paused"?qc():Ed():n==="reset"&&Vt==="race"&&qe<=0?_d():n==="nitro"&&Kc();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return jm(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Vt==="done"?P0():t.id==="title"?Mn(Vi?.id||ti()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?qc():t.id==="gfx"?pd():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),sn[n.dataset.k]=e,e&&S&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&lr)&&(S.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Co=k("#steer"),y0=Co.querySelectorAll("b"),Zc=null,$v=n=>{let t=Co.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);sn.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),y0[0].classList.toggle("on",sn.axis>0),y0[1].classList.toggle("on",sn.axis<0)},fA=n=>{if(n.pointerId===Zc){Zc=null,sn.axis=0;for(let t of y0)t.classList.remove("on")}};Co.addEventListener("pointerdown",n=>{n.preventDefault(),Zc=n.pointerId,Co.setPointerCapture?.(Zc),$v(n)});Co.addEventListener("pointermove",n=>{n.pointerId===Zc&&$v(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Co.addEventListener(n,fA);Co.addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Kc()});k("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());k("#tNitro").onclick=n=>{n.detail===0&&Kc()};k("#tReset").onclick=()=>{Vt==="race"&&qe<=0&&_d()};var id=0,sd=0;function dA(n){Vt==="race"&&(++id<=0||(sd+=Math.min(1,n),!(id<120&&sd<3)&&(id=fn.report(id/sd)?-30:0,sd=0)))}var Ya=!!dt.get("fps"),o0=0,a0=performance.now();k("#fps").hidden=!Ya;k("#gfx-fps").checked=Ya;k("#gfx-fps").onchange=n=>{Ya=n.target.checked,dt.set("fps",Ya),k("#fps").hidden=!Ya};function pA(n){o0++,!(n-a0<500)&&(Ya&&(k("#fps").textContent=`${Math.round(o0*1e3/(n-a0))} fps`),o0=0,a0=n)}var ja=1/120,ov=performance.now(),Wc=0,md=0,av=0,rr=null,ar=Me.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function mA(){rr={P:S,x:S.x,y:S.y,z:S.z,h:S.h},Me.forEach((n,t)=>ar[t].from.copy(ar[t].to)),vv(ja),Mv(ja),Me.forEach((n,t)=>{ar[t].to.copy(n.car.position),ar[t].from.distanceToSquared(ar[t].to)>16&&ar[t].from.copy(ar[t].to)})}function gA(n,t){if(Vt!=="race"||rr?.P!==S||Math.hypot(S.x-rr.x,S.z-rr.z)>4)return md=0,$c(n,t);let e=Wc/ja,{x:i,y:s,z:r,h:o}=S;md=ja-Wc,S.x=Pe(rr.x,i,e),S.y=Pe(rr.y,s,e),S.z=Pe(rr.z,r,e),S.h=rr.h+Ne(rr.h,o)*e,K.roam||Me.forEach((a,l)=>a.car.position.lerpVectors(ar[l].from,ar[l].to,e)),$c(n,t),Object.assign(S,{x:i,y:s,z:r,h:o})}function qv(n){let t=(n-ov)/1e3,e=Math.min(.1,t);for(ov=n,Wc+=e,ud=uA(),dA(t),pA(n);Wc>=ja;)Vt==="race"&&mA(),Wc-=ja;Vt==="done"&&!gn&&!re&&!Gn&&(Md-=e)<0&&Ev("back"),gn==="photo"?($c(0,n),Gf(!1,0)):gn?(W2(e),$c(We.paused?0:e*We.speed,n)):Vt!=="paused"?gA(e,n):(Gf(!1,0),Nv()),u0>0&&(u0-=e)<=0&&(k("#msg").textContent=""),d0>0&&(d0-=e)<=0&&(k("#toast").textContent=""),(Vt!=="paused"||gn||(av-=e)<=0)&&(fn.render(),av=1/6),requestAnimationFrame(qv)}Sy();Lm();Io();var lv=location.hash.startsWith("#room=")&&um(location.hash);lv&&(k("#mpCode").value=lv,Je("mp"),Ds(ki.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(qv);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={keys:sn,step:n=>{vv(n),Mv(n)},start:Mn,rivals:Me,nitro:Kc,get P(){return S},get track(){return K},get state(){return Vt},get clock(){return Ae},gfx:fn,skip:()=>{qe=0},respawn:_d,get share(){return Qc},get ghostLink(){return fd},get guest(){return Mi},get rec(){return ur},packGhost:dm,unpackGhost:pm,makeBand:$m,get cup(){return Fe},add:un,most:_o,goals:Bf,badges:Mc,total:Ue,stars:yo,reel:We,get film(){return gn},get late(){return md},camera:Te,renderer:fr,scene:xn,draw:$c,moveFocus:jm});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
