(()=>{var Op=0,ef=1,Bp=2;var ur=1,zp=2,fo=3,Bs=0,ln=1,Ue=2,cs=0,zs=1,bn=2,nf=3,sf=4,kp=5;var fr=100,Hp=101,Gp=102,Vp=103,Wp=104,Xp=200,qp=201,Yp=202,$p=203,rf=204,of=205,Zp=206,Jp=207,Kp=208,jp=209,Qp=210,tm=211,em=212,nm=213,im=214,nc=0,ic=1,sc=2,Yr=3,rc=4,oc=5,ac=6,lc=7,Aa=0,sm=1,rm=2,Vi=0,Ra=1,Ca=2,Ia=3,dr=4,Pa=5,La=6,Da=7;var af=300,hs=301,ks=302,Na=303,Ua=304,Is=1e3,Ui=1001,cc=1002,$e=1003,Oc=1004;var lf=1005;var Pn=1006,om=1007;var pr=1008;var Vn=1009,cf=1010,hf=1011,po=1012,Bc=1013,Ai=1014,Dn=1015,cn=1016,zc=1017,kc=1018,mr=1020,uf=35902,ff=35899,df=1021,pf=1022,Ri=1023,Oi=1026,Wi=1027,Hc=1028,Gc=1029,Hs=1030,Vc=1031;var Wc=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Xc=35840,qc=35841,Yc=35842,$c=35843,Zc=36196,Jc=37492,Kc=37496,jc=37488,Qc=37489,ka=37490,th=37491,eh=37808,nh=37809,ih=37810,sh=37811,rh=37812,oh=37813,ah=37814,lh=37815,ch=37816,hh=37817,uh=37818,fh=37819,dh=37820,ph=37821,mh=36492,gh=36494,xh=36495,_h=36283,vh=36284,Ha=36285,yh=36286;var jo=2300,hc=2301,tc=2302,Vu=2303,Wu=2400,Xu=2401,qu=2402;var am=3200;var mo=0,lm=1,us="",on="srgb",Qo="srgb-linear",ta="linear",Ie="srgb";var ec=7680;var cm=519,hm=512,um=513,fm=514,mf=515,dm=516,pm=517,gf=518,xf=519,_f=35044;var vf="300 es",ri=2e3,$r=2001;function B0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var z0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(z0.Float16Array=Float16Array);function k0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ea(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mm(){let n=ea("canvas");return n.style.display="block",n}var Yd={},Zr=null;function na(...n){let t="THREE."+n.shift();Zr?Zr("log",t,...n):console.log(t,...n)}function gm(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function te(...n){n=gm(n);let t="THREE."+n.shift();if(Zr)Zr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=gm(n);let t="THREE."+n.shift();if(Zr)Zr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function oi(...n){let t=n.join(" ");t in Yd||(Yd[t]=!0,te(...n))}function xm(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _m={[nc]:nc,[sc]:ac,[rc]:rc,[Yr]:oc,[ic]:ic,[ac]:sc,[lc]:lc,[oc]:Yr},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$d=1234567,$o=Math.PI/180,Jr=180/Math.PI;function fs(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]).toLowerCase()}function ue(n,t,e){return Math.max(t,Math.min(e,n))}function yf(n,t){return(n%t+t)%t}function H0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function G0(n,t,e){return n!==t?(e-n)/(t-n):0}function Zo(n,t,e){return(1-e)*n+e*t}function V0(n,t,e,i){return Zo(n,t,1-Math.exp(-e*i))}function W0(n,t=1){return t-Math.abs(yf(n,t*2)-t)}function X0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function q0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Y0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $0(n,t){return n+Math.random()*(t-n)}function Z0(n){return n*(.5-Math.random())}function J0(n){n!==void 0&&($d=n);let t=$d+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function K0(n){return n*$o}function j0(n){return n*Jr}function Q0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Ga(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ex(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),u=r((t-i)/2),f=o((t-i)/2),d=r((i-t)/2),p=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*u,l*f,a*c);break;case"YZY":n.set(l*f,a*h,l*u,a*c);break;case"ZXZ":n.set(l*u,l*f,a*h,a*c);break;case"XZX":n.set(a*h,l*p,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*p,a*c);break;case"ZYZ":n.set(l*p,l*d,a*h,a*c);break;default:te("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Mh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Mf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Sf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Mh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Sh={DEG2RAD:$o,RAD2DEG:Jr,generateUUID:fs,clamp:ue,euclideanModulo:yf,mapLinear:H0,inverseLerp:G0,lerp:Zo,damp:V0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:Y0,randFloat:$0,randFloatSpread:Z0,seededRandom:J0,degToRad:K0,radToDeg:j0,isPowerOfTwo:Q0,ceilPowerOfTwo:tx,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:ex,normalize:Sf,denormalize:Mf},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],f=r[o+0],d=r[o+1],p=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*v;m<0&&(f=-f,d=-d,p=-p,v=-v,m=-m);let x=1-a;if(m<.9995){let M=Math.acos(m),T=Math.sin(M);x=Math.sin(x*M)/T,a=Math.sin(a*M)/T,l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+v*a}else{l=l*x+f*a,c=c*x+d*a,h=h*x+p*a,u=u*x+v*a;let M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[o],f=r[o+1],d=r[o+2],p=r[o+3];return t[e]=a*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-a*d,t[e+2]=c*p+h*d+a*f-l*u,t[e+3]=h*p-a*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),u=a(r/2),f=l(i/2),d=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:te("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>u){let d=2*Math.sqrt(1+i-a-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>u){let d=2*Math.sqrt(1+a-i-u);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),u=2*(r*i-o*e);return this.x=e+l*c+o*u-a*h,this.y=i+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return gu.copy(this).projectOnVector(t),this.sub(gu)}reflect(t){return this.sub(gu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ue(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gu=new B,Zd=new ai,ae=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],p=i[8],v=s[0],m=s[3],x=s[6],M=s[1],T=s[4],S=s[7],R=s[2],y=s[5],g=s[8];return r[0]=o*v+a*M+l*R,r[3]=o*m+a*T+l*y,r[6]=o*x+a*S+l*g,r[1]=c*v+h*M+u*R,r[4]=c*m+h*T+u*y,r[7]=c*x+h*S+u*g,r[2]=f*v+d*M+p*R,r[5]=f*m+d*T+p*y,r[8]=f*x+d*S+p*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,f=a*l-h*r,d=c*r-o*l,p=e*u+i*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xu.makeScale(t,e)),this}rotate(t){return oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xu.makeRotation(-t)),this}translate(t,e){return oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},xu=new ae,Jd=new ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kd=new ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nx(){let n={enabled:!0,workingColorSpace:Qo,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ie&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ie&&(s.r=qr(s.r),s.g=qr(s.g),s.b=qr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Qo]:{primaries:t,whitePoint:i,transfer:ta,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:on},outputColorSpaceConfig:{drawingBufferColorSpace:on}},[on]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:Jd,fromXYZ:Kd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:on}}}),n}var xe=nx();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Rr,uc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Rr===void 0&&(Rr=ea("canvas")),Rr.width=t.width,Rr.height=t.height;let s=Rr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Rr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ea("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ss(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ix=0,Kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ix++}),this.uuid=fs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_u(s[o].image)):r.push(_u(s[o]))}else r=_u(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function _u(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(te("Texture: Unable to serialize Texture."),{})}var sx=0,vu=new B,Ln=class n extends Bi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Ui,s=Ui,r=Pn,o=pr,a=Ri,l=Vn,c=n.DEFAULT_ANISOTROPY,h=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=fs(),this.name="",this.source=new Kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vu).x}get height(){return this.source.getSize(vu).y}get depth(){return this.source.getSize(vu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case cc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case cc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=af;Ln.DEFAULT_ANISOTROPY=1;var Be=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],v=l[2],m=l[6],x=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,S=(d+1)/2,R=(x+1)/2,y=(h+f)/4,g=(u+v)/4,b=(p+m)/4;return T>S&&T>R?T<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(T),s=y/i,r=g/i):S>R?S<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),i=y/s,r=b/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=g/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ue(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends Bi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},je=class extends fc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ia=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var dc=class extends Ln{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Re=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,m)}set(t,e,i,s,r,o,a,l,c,h,u,f,d,p,v,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=u,x[14]=f,x[3]=d,x[7]=p,x[11]=v,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Cr.setFromMatrixColumn(t,0).length(),r=1/Cr.setFromMatrixColumn(t,1).length(),o=1/Cr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-v*c,e[9]=-a*l,e[2]=v-f*c,e[6]=p+d*c,e[10]=o*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f+v*a,e[4]=p*a-d,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-p,e[6]=v+f*a,e[10]=o*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,v=c*u;e[0]=f-v*a,e[4]=-o*u,e[8]=p+d*a,e[1]=d+p*a,e[5]=o*h,e[9]=v-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let f=o*h,d=o*u,p=a*h,v=a*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-p,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=v-f*u,e[8]=p*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-v*u}else if(t.order==="XZY"){let f=o*l,d=o*c,p=a*l,v=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=o*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=a*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rx,t,ox)}lookAt(t,e,i){let s=this.elements;return qn.subVectors(t,e),qn.lengthSq()===0&&(qn.z=1),qn.normalize(),ws.crossVectors(i,qn),ws.lengthSq()===0&&(Math.abs(i.z)===1?qn.x+=1e-4:qn.z+=1e-4,qn.normalize(),ws.crossVectors(i,qn)),ws.normalize(),vl.crossVectors(qn,ws),s[0]=ws.x,s[4]=vl.x,s[8]=qn.x,s[1]=ws.y,s[5]=vl.y,s[9]=qn.y,s[2]=ws.z,s[6]=vl.z,s[10]=qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],p=i[2],v=i[6],m=i[10],x=i[14],M=i[3],T=i[7],S=i[11],R=i[15],y=s[0],g=s[4],b=s[8],P=s[12],C=s[1],U=s[5],W=s[9],F=s[13],V=s[2],H=s[6],L=s[10],X=s[14],G=s[3],Y=s[7],K=s[11],ot=s[15];return r[0]=o*y+a*C+l*V+c*G,r[4]=o*g+a*U+l*H+c*Y,r[8]=o*b+a*W+l*L+c*K,r[12]=o*P+a*F+l*X+c*ot,r[1]=h*y+u*C+f*V+d*G,r[5]=h*g+u*U+f*H+d*Y,r[9]=h*b+u*W+f*L+d*K,r[13]=h*P+u*F+f*X+d*ot,r[2]=p*y+v*C+m*V+x*G,r[6]=p*g+v*U+m*H+x*Y,r[10]=p*b+v*W+m*L+x*K,r[14]=p*P+v*F+m*X+x*ot,r[3]=M*y+T*C+S*V+R*G,r[7]=M*g+T*U+S*H+R*Y,r[11]=M*b+T*W+S*L+R*K,r[15]=M*P+T*F+S*X+R*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],v=t[7],m=t[11],x=t[15],M=l*d-c*f,T=a*d-c*u,S=a*f-l*u,R=o*d-c*h,y=o*f-l*h,g=o*u-a*h;return e*(v*M-m*T+x*S)-i*(p*M-m*R+x*y)+s*(p*T-v*R+x*g)-r*(p*S-v*y+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],v=t[13],m=t[14],x=t[15],M=e*a-i*o,T=e*l-s*o,S=e*c-r*o,R=i*l-s*a,y=i*c-r*a,g=s*c-r*l,b=h*v-u*p,P=h*m-f*p,C=h*x-d*p,U=u*m-f*v,W=u*x-d*v,F=f*x-d*m,V=M*F-T*W+S*U+R*C-y*P+g*b;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/V;return t[0]=(a*F-l*W+c*U)*H,t[1]=(s*W-i*F-r*U)*H,t[2]=(v*g-m*y+x*R)*H,t[3]=(f*y-u*g-d*R)*H,t[4]=(l*C-o*F-c*P)*H,t[5]=(e*F-s*C+r*P)*H,t[6]=(m*S-p*g-x*T)*H,t[7]=(h*g-f*S+d*T)*H,t[8]=(o*W-a*C+c*b)*H,t[9]=(i*C-e*W-r*b)*H,t[10]=(p*y-v*S+x*M)*H,t[11]=(u*S-h*y-d*M)*H,t[12]=(a*P-o*U-l*b)*H,t[13]=(e*U-i*P+s*b)*H,t[14]=(v*T-p*R-m*M)*H,t[15]=(h*R-u*T+f*M)*H,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,f=r*c,d=r*h,p=r*u,v=o*h,m=o*u,x=a*u,M=l*c,T=l*h,S=l*u,R=i.x,y=i.y,g=i.z;return s[0]=(1-(v+x))*R,s[1]=(d+S)*R,s[2]=(p-T)*R,s[3]=0,s[4]=(d-S)*y,s[5]=(1-(f+x))*y,s[6]=(m+M)*y,s[7]=0,s[8]=(p+T)*g,s[9]=(m-M)*g,s[10]=(1-(f+v))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Cr.set(s[0],s[1],s[2]).length(),a=Cr.set(s[4],s[5],s[6]).length(),l=Cr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Mi.copy(this);let c=1/o,h=1/a,u=1/l;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=h,Mi.elements[5]*=h,Mi.elements[6]*=h,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ri,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,v;if(l)p=r/(o-r),v=o*r/(o-r);else if(a===ri)p=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===$r)p=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ri,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s),p,v;if(l)p=1/(o-r),v=o/(o-r);else if(a===ri)p=-2/(o-r),v=-(o+r)/(o-r);else if(a===$r)p=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cr=new B,Mi=new Re,rx=new B(0,0,0),ox=new B(1,1,1),ws=new B,vl=new B,qn=new B,jd=new Re,Qd=new ai,$n=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qd.setFromEuler(this),this.setFromQuaternion(Qd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ax=0,tp=new B,Ir=new ai,Qi=new Re,yl=new B,Oo=new B,lx=new B,cx=new ai,ep=new B(1,0,0),np=new B(0,1,0),ip=new B(0,0,1),sp={type:"added"},hx={type:"removed"},Pr={type:"childadded",child:null},yu={type:"childremoved",child:null},Mu=!0,Su=!0,Ze=class n extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new $n,i=new ai,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Re},normalMatrix:{value:new ae}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=Mu,this.matrixWorldAutoUpdate=Su,this.matrixWorldNeedsUpdate=!1,this.layers=new sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(t,e){return Ir.setFromAxisAngle(t,e),this.quaternion.premultiply(Ir),this}rotateX(t){return this.rotateOnAxis(ep,t)}rotateY(t){return this.rotateOnAxis(np,t)}rotateZ(t){return this.rotateOnAxis(ip,t)}translateOnAxis(t,e){return tp.copy(t).applyQuaternion(this.quaternion),this.position.add(tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ep,t)}translateY(t){return this.translateOnAxis(np,t)}translateZ(t){return this.translateOnAxis(ip,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?yl.copy(t):yl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Oo,yl,this.up):Qi.lookAt(yl,Oo,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Qi),this.quaternion.premultiply(Ir.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hx),yu.child=t,this.dispatchEvent(yu),yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sp),Pr.child=t,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,t,lx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,cx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),p=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Mu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Su=t}};Ze.DEFAULT_UP=new B(0,1,0);var Ce=class extends Ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},ux={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,i),x=this._getHandJoint(c,v);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ux)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ce;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},vm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function bu(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Et=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=i,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=xe.workingColorSpace){if(t=yf(t,1),e=ue(e,0,1),i=ue(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=bu(o,r,t+1/3),this.g=bu(o,r,t),this.b=bu(o,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=vm[t.toLowerCase()];return i!==void 0?this.setHex(i,e):te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=qr(t.r),this.g=qr(t.g),this.b=qr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return xe.workingToColorSpace(Sn.copy(this),t),Math.round(ue(Sn.r*255,0,255))*65536+Math.round(ue(Sn.g*255,0,255))*256+Math.round(ue(Sn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(Sn.copy(this),e);let i=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=on){xe.workingToColorSpace(Sn.copy(this),t);let e=Sn.r,i=Sn.g,s=Sn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Qs),Si.s===0&&(Si.h=Qs.h),Qs.s===0&&(Qs.h=Si.h);let i=Zo(Si.h,Qs.h,e),s=Zo(Si.s,Qs.s,e),r=Zo(Si.l,Qs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Et;Et.NAMES=vm;var sr=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends Ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bi=new B,ts=new B,Eu=new B,es=new B,Lr=new B,Dr=new B,rp=new B,Tu=new B,wu=new B,Au=new B,Ru=new Be,Cu=new Be,Iu=new Be,Qr=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),bi.subVectors(t,e),s.cross(bi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){bi.subVectors(s,e),ts.subVectors(i,e),Eu.subVectors(t,e);let o=bi.dot(bi),a=bi.dot(ts),l=bi.dot(Eu),c=ts.dot(ts),h=ts.dot(Eu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(o,es.y),l.addScaledVector(a,es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Ru.setScalar(0),Cu.setScalar(0),Iu.setScalar(0),Ru.fromBufferAttribute(t,e),Cu.fromBufferAttribute(t,i),Iu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ru,r.x),o.addScaledVector(Cu,r.y),o.addScaledVector(Iu,r.z),o}static isFrontFacing(t,e,i,s){return bi.subVectors(i,e),ts.subVectors(t,e),bi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),bi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Lr.subVectors(s,i),Dr.subVectors(r,i),Tu.subVectors(t,i);let l=Lr.dot(Tu),c=Dr.dot(Tu);if(l<=0&&c<=0)return e.copy(i);wu.subVectors(t,s);let h=Lr.dot(wu),u=Dr.dot(wu);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Lr,o);Au.subVectors(t,r);let d=Lr.dot(Au),p=Dr.dot(Au);if(p>=0&&d<=p)return e.copy(r);let v=d*c-l*p;if(v<=0&&c>=0&&p<=0)return a=c/(c-p),e.copy(i).addScaledVector(Dr,a);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return rp.subVectors(r,s),a=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(rp,a);let x=1/(m+v+f);return o=v*x,a=f*x,e.copy(i).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ei):Ei.fromBufferAttribute(r,o),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ml.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ml.copy(i.boundingBox)),Ml.applyMatrix4(t.matrixWorld),this.union(Ml)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Bo),Sl.subVectors(this.max,Bo),Nr.subVectors(t.a,Bo),Ur.subVectors(t.b,Bo),Fr.subVectors(t.c,Bo),!Pu(fx,Nr,Ur,Fr,Sl)))return!1;As.subVectors(Ur,Nr),Rs.subVectors(Fr,Ur),tr.subVectors(Nr,Fr);let e=[0,-As.z,As.y,0,-Rs.z,Rs.y,0,-tr.z,tr.y,As.z,0,-As.x,Rs.z,0,-Rs.x,tr.z,0,-tr.x,-As.y,As.x,0,-Rs.y,Rs.x,0,-tr.y,tr.x,0];return Pu(e,Nr,Ur,Fr,Sl)?(bl.crossVectors(As,Rs),e=[bl.x,bl.y,bl.z],Pu(e,Nr,Ur,Fr,Sl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new B,new B,new B,new B,new B,new B,new B,new B],Ei=new B,Ml=new zi,Nr=new B,Ur=new B,Fr=new B,As=new B,Rs=new B,tr=new B,Bo=new B,Sl=new B,bl=new B,er=new B,fx=[1,0,0,0,1,0,0,0,1];function Pu(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){er.fromArray(n,r);let a=s.x*Math.abs(er.x)+s.y*Math.abs(er.y)+s.z*Math.abs(er.z),l=t.dot(er),c=e.dot(er),h=i.dot(er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var tn=new B,El=new ut,dx=0,We=class extends Bi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=Dn,this.version=0,this._normalizationScale=t!==void 0?Mh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)El.fromBufferAttribute(this,e),El.applyMatrix3(t),this.setXY(e,El.x,El.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix3(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyMatrix4(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.applyNormalMatrix(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)tn.fromBufferAttribute(this,e),tn.transformDirection(t),this.setXYZ(e,tn.x,tn.y,tn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.array)}};var to=class extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var eo=class extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Gt=class extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}},px=new zi,zo=new B,Lu=new B,ki=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):px.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zo.subVectors(t,this.center);let e=zo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(zo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zo.copy(t.center).add(Lu)),this.expandByPoint(zo.copy(t.center).sub(Lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mx=0,si=new Re,Du=new Ze,Or=new B,Yn=new zi,ko=new zi,Di=new B,Tl=new B,wl=new B,fe=class n extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B0(t)?eo:to)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return Du.lookAt(t),Du.updateMatrix(),this.applyMatrix4(Du.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Or).negate(),this.translate(Or.x,Or.y,Or.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Gt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Tl.addVectors(this.boundingBox.min,Yn.min),wl.addVectors(this.boundingBox.max,Yn.max),this.boundingBox.expandByPoint(Tl),this.boundingBox.expandByPoint(wl)):(this.boundingBox.expandByPoint(Yn.min),this.boundingBox.expandByPoint(Yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Yn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];ko.setFromBufferAttribute(a),this.morphTargetsRelative?(Tl.addVectors(Yn.min,ko.min),wl.addVectors(Yn.max,ko.max),Yn.expandByPoint(Tl),Yn.expandByPoint(wl)):(Yn.expandByPoint(ko.min),Yn.expandByPoint(ko.max))}Yn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Di.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Di));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Di.fromBufferAttribute(a,c),l&&(Or.fromBufferAttribute(t,c),Di.add(Or)),s=Math.max(s,i.distanceToSquared(Di))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new We(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)a[P]=new B,l[P]=new B;let h=new B,u=new B,f=new B,d=new ut,p=new ut,v=new ut,m=new B,x=new B;function M(P,C,U){c[P]=c[C]=c[U]=1,h.fromBufferAttribute(i,P),u.fromBufferAttribute(i,C),f.fromBufferAttribute(i,U),d.fromBufferAttribute(r,P),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,U),u.sub(h),f.sub(h),p.sub(d),v.sub(d);let W=1/(p.x*v.y-v.x*p.y);isFinite(W)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-p.y).multiplyScalar(W),x.copy(f).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(W),a[P].add(m),a[C].add(m),a[U].add(m),l[P].add(x),l[C].add(x),l[U].add(x))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let U=T[P],W=U.start,F=U.count;for(let V=W,H=Math.min(t.count,W+F);V<H;V+=3)M(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let S=new B,R=new B,y=new B,g=new B;function b(P){y.fromBufferAttribute(s,P),g.copy(y);let C=a[P];S.copy(C),S.sub(y.multiplyScalar(y.dot(C))).normalize(),S.lengthSq()===0&&(Math.abs(g.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(g,S).normalize()),R.crossVectors(g,C);let W=R.dot(l[P])<0?-1:1;o.setXYZW(P,S.x,S.y,S.z,W)}for(let P=0,C=i.count;P<C;++P)c[P]&&b(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new B,r=new B,o=new B,a=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Di.fromBufferAttribute(t,e),Di.normalize(),t.setXYZ(e,Di.x,Di.y,Di.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let x=0;x<h;x++)f[p++]=c[d++]}return new We(f,h,u)}if(this.index===null)return te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ra=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_f,this.updateRanges=[],this.version=0,this.uuid=fs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=op(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function op(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=fs()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Cn=new B,no=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?Mh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){na("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new We(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){na("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Mf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sf(t,this.data.array)}},Nu=new B,gx=new B,xx=new ae,Ti=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nu.subVectors(i,e).cross(gx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xx.getNormalMatrix(t),s=this.coplanarPoint(Nu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_x=0,Zn=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=fs(),this.name="",this.type="Material",this.blending=zs,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rf,this.blendDst=of,this.blendEquation=fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ec,this.stencilZFail=ec,this.stencilZPass=ec,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Et().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ti().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ut().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},li=class extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Br,Ho=new B,zr=new B,kr=new B,Hr=new ut,Go=new ut,ym=new Re,Al=new B,Vo=new B,Rl=new B,ap=new ut,Uu=new ut,lp=new ut,wi=class extends Ze{constructor(t=new li){if(super(),this.isSprite=!0,this.type="Sprite",Br===void 0){Br=new fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ra(e,5);Br.setIndex([0,1,2,0,2,3]),Br.setAttribute("position",new no(i,3,0,!1)),Br.setAttribute("uv",new no(i,2,3,!1))}this.geometry=Br,this.material=t,this.center=new ut(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zr.setFromMatrixScale(this.matrixWorld),ym.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),kr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zr.multiplyScalar(-kr.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Cl(Al.set(-.5,-.5,0),kr,o,zr,s,r),Cl(Vo.set(.5,-.5,0),kr,o,zr,s,r),Cl(Rl.set(.5,.5,0),kr,o,zr,s,r),ap.set(0,0),Uu.set(1,0),lp.set(1,1);let a=t.ray.intersectTriangle(Al,Vo,Rl,!1,Ho);if(a===null&&(Cl(Vo.set(-.5,.5,0),kr,o,zr,s,r),Uu.set(0,1),a=t.ray.intersectTriangle(Al,Rl,Vo,!1,Ho),a===null))return;let l=t.ray.origin.distanceTo(Ho);l<t.near||l>t.far||e.push({distance:l,point:Ho.clone(),uv:Qr.getInterpolation(Ho,Al,Vo,Rl,ap,Uu,lp,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Cl(n,t,e,i,s,r){Hr.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Go.x=r*Hr.x-s*Hr.y,Go.y=s*Hr.x+r*Hr.y):Go.copy(Hr),n.copy(t),n.x+=Go.x,n.y+=Go.y,n.applyMatrix4(ym)}var is=new B,Fu=new B,Il=new B,Pl=new B,io=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fu.copy(t).add(e).multiplyScalar(.5),Il.copy(e).sub(t).normalize(),Pl.copy(this.origin).sub(Fu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Il),a=Pl.dot(this.direction),l=-Pl.dot(Il),c=Pl.lengthSq(),h=Math.abs(1-o*o),u,f,d,p;if(h>0)if(u=o*l-a,f=o*a-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fu).addScaledVector(Il,f),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,p=e.x-o.x,v=e.y-o.y,m=e.z-o.z,x=i.x-o.x,M=i.y-o.y,T=i.z-o.z,S=Math.abs(l),R=Math.abs(c),y=Math.abs(h),g,b,P,C,U,W,F,V,H,L,X,G;if(S>=R&&S>=y?(P=l,W=u,H=p,G=x,l>=0?(g=c,b=h,C=f,U=d,F=v,V=m,L=M,X=T):(g=h,b=c,C=d,U=f,F=m,V=v,L=T,X=M)):R>=y?(P=c,W=f,H=v,G=M,c>=0?(g=h,b=l,C=d,U=u,F=m,V=p,L=T,X=x):(g=l,b=h,C=u,U=d,F=p,V=m,L=x,X=T)):(P=h,W=d,H=m,G=T,h>=0?(g=l,b=c,C=u,U=f,F=p,V=v,L=x,X=M):(g=c,b=l,C=f,U=u,F=v,V=p,L=M,X=x)),P===0)return null;let Y=g/P,K=b/P,ot=1/P,pt=C-Y*W,Bt=U-K*W,rt=F-Y*H,xt=V-K*H,_t=L-Y*G,Nt=X-K*G,Tt=_t*xt-Nt*rt,Xt=pt*Nt-Bt*_t,we=rt*Bt-xt*pt;if(s){if(Tt<0||Xt<0||we<0)return null}else if((Tt<0||Xt<0||we<0)&&(Tt>0||Xt>0||we>0))return null;let kt=Tt+Xt+we;if(kt===0)return null;let re=ot*(Tt*W+Xt*H+we*G);return(kt>0?re<0:re>0)?null:this.at(re/kt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ee=class extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Aa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},cp=new Re,nr=new io,Ll=new ki,hp=new B,Dl=new B,Nl=new B,Ul=new B,up=new B,fp=new B,dp=new B,Fl=new ut,Ol=new ut,Bl=new ut,Ou=new Be,zl=new Be,pp=new B,kl=new B,oe=class extends Ze{constructor(t=new fe,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){zl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Ou.fromBufferAttribute(o[c],e),a?zl.addScaledVector(Ou,u):zl.addScaledVector(Ou.sub(i),u))}i.add(zl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ll.copy(i.boundingSphere),Ll.applyMatrix4(r),nr.copy(t.ray).recast(t.near),!(Ll.containsPoint(nr.origin)===!1&&(nr.intersectSphere(Ll,hp)===null||nr.origin.distanceToSquared(hp)>(t.far-t.near)**2))&&(cp.copy(r).invert(),nr.copy(t.ray).applyMatrix4(cp),!(i.boundingBox!==null&&nr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,nr)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let S=M,R=T;S<R;S+=3){let y=a.getX(S),g=a.getX(S+1),b=a.getX(S+2);s=Hl(this,x,t,i,c,h,u,y,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let M=a.getX(m),T=a.getX(m+1),S=a.getX(m+2);s=Hl(this,o,t,i,c,h,u,M,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,v=f.length;p<v;p++){let m=f[p],x=o[m.materialIndex],M=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let S=M,R=T;S<R;S+=3){let y=S,g=S+1,b=S+2;s=Hl(this,x,t,i,c,h,u,y,g,b),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=p,x=v;m<x;m+=3){let M=m,T=m+1,S=m+2;s=Hl(this,o,t,i,c,h,u,M,T,S),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function vx(n,t,e,i,s,r,o,a){let l;if(t.side===ln?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Bs,a),l===null)return null;kl.copy(a),kl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(kl);return c<e.near||c>e.far?null:{distance:c,point:kl.clone(),object:n}}function Hl(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,Dl),n.getVertexAttribute("position",l,Nl),n.getVertexAttribute("position",c,Ul);let h=vx(n,t,e,i,Dl,Nl,Ul,pp);if(h){let u=new B;Qr.getBarycoord(pp,Dl,Nl,Ul,u),s&&(n.getVertexAttribute("uv",a,Fl),n.getVertexAttribute("uv",l,Ol),n.getVertexAttribute("uv",c,Bl),h.uv=new ut().addScaledVector(Fl,u.x).addScaledVector(Ol,u.y).addScaledVector(Bl,u.z)),r&&(n.getVertexAttribute("uv1",a,Fl),n.getVertexAttribute("uv1",l,Ol),n.getVertexAttribute("uv1",c,Bl),h.uv1=new ut().addScaledVector(Fl,u.x).addScaledVector(Ol,u.y).addScaledVector(Bl,u.z)),o&&(n.getVertexAttribute("normal",a,up),n.getVertexAttribute("normal",l,fp),n.getVertexAttribute("normal",c,dp),h.normal=new B().addScaledVector(up,u.x).addScaledVector(fp,u.y).addScaledVector(dp,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new B,materialIndex:0};Qr.getNormal(Dl,Nl,Ul,f.normal),h.face=f,h.barycoord=u}return h}var oa=class extends Ln{constructor(t=null,e=1,i=1,s,r,o,a,l,c=$e,h=$e,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var so=class extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Gr=new Re,mp=new Re,Gl=[],gp=new zi,yx=new Re,Wo=new oe,Xo=new ki,rs=class extends oe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new so(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,yx)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gr),gp.copy(t.boundingBox).applyMatrix4(Gr),this.boundingBox.union(gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Gr),Xo.copy(t.boundingSphere).applyMatrix4(Gr),this.boundingSphere.union(Xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),t.ray.intersectsSphere(Xo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gr),mp.multiplyMatrices(i,Gr),Wo.matrixWorld=mp,Wo.raycast(t,Gl);for(let o=0,a=Gl.length;o<a;o++){let l=Gl[o];l.instanceId=r,l.object=this,e.push(l)}Gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new so(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new oa(new Float32Array(s*this.count),s,this.count,Hc,Dn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ir=new ki,Mx=new ut(.5,.5),Vl=new B,Ps=class{constructor(t=new Ti,e=new Ti,i=new Ti,s=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],v=r[9],m=r[10],x=r[11],M=r[12],T=r[13],S=r[14],R=r[15];if(s[0].setComponents(c-o,d-h,x-p,R-M).normalize(),s[1].setComponents(c+o,d+h,x+p,R+M).normalize(),s[2].setComponents(c+a,d+u,x+v,R+T).normalize(),s[3].setComponents(c-a,d-u,x-v,R-T).normalize(),i)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,d-f,x-m,R-S).normalize();else if(s[4].setComponents(c-l,d-f,x-m,R-S).normalize(),e===ri)s[5].setComponents(c+l,d+f,x+m,R+S).normalize();else if(e===$r)s[5].setComponents(l,f,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(t){ir.center.set(0,0,0);let e=Mx.distanceTo(t.center);return ir.radius=.7071067811865476+e,ir.applyMatrix4(t.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Vl.x=s.normal.x>0?t.max.x:t.min.x,Vl.y=s.normal.y>0?t.max.y:t.min.y,Vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xp=new Re,pc=class n{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];xp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(xp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var or=class extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},mc=new B,gc=new B,_p=new Re,qo=new io,Wl=new ki,Bu=new B,vp=new B,xc=class extends Ze{constructor(t=new fe,e=new or){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)mc.fromBufferAttribute(e,s-1),gc.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=mc.distanceTo(gc);t.setAttribute("lineDistance",new Gt(i,1))}else te("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(s),Wl.radius+=r,t.ray.intersectsSphere(Wl)===!1)return;_p.copy(s).invert(),qo.copy(t.ray).applyMatrix4(_p);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let x=h.getX(v),M=h.getX(v+1),T=Xl(this,t,qo,l,x,M,v);T&&e.push(T)}if(this.isLineLoop){let v=h.getX(p-1),m=h.getX(d),x=Xl(this,t,qo,l,v,m,p-1);x&&e.push(x)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let v=d,m=p-1;v<m;v+=c){let x=Xl(this,t,qo,l,v,v+1,v);x&&e.push(x)}if(this.isLineLoop){let v=Xl(this,t,qo,l,p-1,d,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Xl(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(mc.fromBufferAttribute(a,s),gc.fromBufferAttribute(a,r),e.distanceSqToSegment(mc,gc,Bu,vp)>i)return;Bu.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Bu);if(!(c<t.near||c>t.far))return{distance:c,point:vp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var yp=new B,Mp=new B,ro=class extends xc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)yp.fromBufferAttribute(e,s),Mp.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+yp.distanceTo(Mp);t.setAttribute("lineDistance",new Gt(i,1))}else te("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var os=class extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Sp=new Re,Yu=new io,ql=new ki,Yl=new B,Ls=class extends Ze{constructor(t=new fe,e=new os){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(s),ql.radius+=r,t.ray.intersectsSphere(ql)===!1)return;Sp.copy(s).invert(),Yu.copy(t.ray).applyMatrix4(Sp);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,u=i.attributes.position;if(c!==null){let f=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let p=f,v=d;p<v;p++){let m=c.getX(p);Yl.fromBufferAttribute(u,m),bp(Yl,m,l,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let p=f,v=d;p<v;p++)Yl.fromBufferAttribute(u,p),bp(Yl,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bp(n,t,e,i,s,r,o){let a=Yu.distanceSqToPoint(n);if(a<e){let l=new B;Yu.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var aa=class extends Ln{constructor(t=[],e=hs,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hi=class extends Ln{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var as=class extends Ln{constructor(t,e,i=Ai,s,r,o,a=$e,l=$e,c,h=Oi,u=1){if(h!==Oi&&h!==Wi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends as{constructor(t,e=Ai,i=hs,s,r,o=$e,a=$e,l,c=Oi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Ln{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},an=class n extends fe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,i,e,t,o,r,0),p("z","y","x",1,-1,i,e,-t,o,r,1),p("x","z","y",1,1,t,i,e,s,o,2),p("x","z","y",1,-1,t,i,-e,s,o,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2));function p(v,m,x,M,T,S,R,y,g,b,P){let C=S/g,U=R/b,W=S/2,F=R/2,V=y/2,H=g+1,L=b+1,X=0,G=0,Y=new B;for(let K=0;K<L;K++){let ot=K*U-F;for(let pt=0;pt<H;pt++){let Bt=pt*C-W;Y[v]=Bt*M,Y[m]=ot*T,Y[x]=V,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[x]=y>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(pt/g),u.push(1-K/b),X+=1}}for(let K=0;K<b;K++)for(let ot=0;ot<g;ot++){let pt=f+ot+H*K,Bt=f+ot+H*(K+1),rt=f+(ot+1)+H*(K+1),xt=f+(ot+1)+H*K;l.push(pt,Bt,xt),l.push(Bt,rt,xt),G+=6}a.addGroup(d,G,P),d+=G,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ds=class n extends fe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new B,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=i+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("normal",new Gt(a,3)),this.setAttribute("uv",new Gt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ci=class n extends fe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,v=[],m=i/2,x=0;M(),o===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Gt(u,3)),this.setAttribute("normal",new Gt(f,3)),this.setAttribute("uv",new Gt(d,2));function M(){let S=new B,R=new B,y=0,g=(e-t)/i;for(let b=0;b<=r;b++){let P=[],C=b/r,U=C*(e-t)+t;for(let W=0;W<=s;W++){let F=W/s,V=F*l+a,H=Math.sin(V),L=Math.cos(V);R.x=U*H,R.y=-C*i+m,R.z=U*L,u.push(R.x,R.y,R.z),S.set(H,g,L).normalize(),f.push(S.x,S.y,S.z),d.push(F,1-C),P.push(p++)}v.push(P)}for(let b=0;b<s;b++)for(let P=0;P<r;P++){let C=v[P][b],U=v[P+1][b],W=v[P+1][b+1],F=v[P][b+1];(t>0||P!==0)&&(h.push(C,U,F),y+=3),(e>0||P!==r-1)&&(h.push(U,W,F),y+=3)}c.addGroup(x,y,0),x+=y}function T(S){let R=p,y=new ut,g=new B,b=0,P=S===!0?t:e,C=S===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,m*C,0),f.push(0,C,0),d.push(.5,.5),p++;let U=p;for(let W=0;W<=s;W++){let V=W/s*l+a,H=Math.cos(V),L=Math.sin(V);g.x=P*L,g.y=m*C,g.z=P*H,u.push(g.x,g.y,g.z),f.push(0,C,0),y.x=H*.5+.5,y.y=L*.5*C+.5,d.push(y.x,y.y),p++}for(let W=0;W<s;W++){let F=R+W,V=U+W;S===!0?h.push(V,V+1,F):h.push(V+1,V,F),b+=3}c.addGroup(x,b,S===!0?1:2),x+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ns=class n extends ci{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ha=class n extends fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){let T=new B,S=new B,R=new B;for(let y=0;y<e.length;y+=3)d(e[y+0],T),d(e[y+1],S),d(e[y+2],R),l(T,S,R,M)}function l(M,T,S,R){let y=R+1,g=[];for(let b=0;b<=y;b++){g[b]=[];let P=M.clone().lerp(S,b/y),C=T.clone().lerp(S,b/y),U=y-b;for(let W=0;W<=U;W++)W===0&&b===y?g[b][W]=P:g[b][W]=P.clone().lerp(C,W/U)}for(let b=0;b<y;b++)for(let P=0;P<2*(y-b)-1;P++){let C=Math.floor(P/2);P%2===0?(f(g[b][C+1]),f(g[b+1][C]),f(g[b][C])):(f(g[b][C+1]),f(g[b+1][C+1]),f(g[b+1][C]))}}function c(M){let T=new B;for(let S=0;S<r.length;S+=3)T.x=r[S+0],T.y=r[S+1],T.z=r[S+2],T.normalize().multiplyScalar(M),r[S+0]=T.x,r[S+1]=T.y,r[S+2]=T.z}function h(){let M=new B;for(let T=0;T<r.length;T+=3){M.x=r[T+0],M.y=r[T+1],M.z=r[T+2];let S=m(M)/2/Math.PI+.5,R=x(M)/Math.PI+.5;o.push(S,1-R)}p(),u()}function u(){for(let M=0;M<o.length;M+=6){let T=o[M+0],S=o[M+2],R=o[M+4],y=Math.max(T,S,R),g=Math.min(T,S,R);y>.9&&g<.1&&(T<.2&&(o[M+0]+=1),S<.2&&(o[M+2]+=1),R<.2&&(o[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,T){let S=M*3;T.x=t[S+0],T.y=t[S+1],T.z=t[S+2]}function p(){let M=new B,T=new B,S=new B,R=new B,y=new ut,g=new ut,b=new ut;for(let P=0,C=0;P<r.length;P+=9,C+=6){M.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),S.set(r[P+6],r[P+7],r[P+8]),y.set(o[C+0],o[C+1]),g.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),R.copy(M).add(T).add(S).divideScalar(3);let U=m(R);v(y,C+0,M,U),v(g,C+2,T,U),v(b,C+4,S,U)}}function v(M,T,S,R){R<0&&M.x===1&&(o[T]=M.x-1),S.x===0&&S.z===0&&(o[T]=R/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function x(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},zn=class n extends ha{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new B);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new B,s=[],r=[],o=[],a=new B,l=new Re;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new B)}r[0]=new B,o[0]=new B;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},oo=class extends Jn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_c=class extends oo{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bf(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Ep=new B,Tp=new B,zu=new bf,ku=new bf,Hu=new bf,ao=class extends Jn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new B){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Tp.subVectors(s[0],s[1]).add(s[0]),c=Tp);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Ep.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ep),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),zu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,v,m),ku.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,v,m),Hu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(zu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),ku.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Hu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(zu.calc(l),ku.calc(l),Hu.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new B().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wp(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Sx(n,t){let e=1-n;return e*e*t}function bx(n,t){return 2*(1-n)*n*t}function Ex(n,t){return n*n*t}function Jo(n,t,e,i){return Sx(n,t)+bx(n,e)+Ex(n,i)}function Tx(n,t){let e=1-n;return e*e*e*t}function wx(n,t){let e=1-n;return 3*e*e*n*t}function Ax(n,t){return 3*(1-n)*n*n*t}function Rx(n,t){return n*n*n*t}function Ko(n,t,e,i,s){return Tx(n,t)+wx(n,e)+Ax(n,i)+Rx(n,s)}var ua=class extends Jn{constructor(t=new ut,e=new ut,i=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},vc=class extends Jn{constructor(t=new B,e=new B,i=new B,s=new B){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Ko(t,s.x,r.x,o.x,a.x),Ko(t,s.y,r.y,o.y,a.y),Ko(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},fa=class extends Jn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yc=class extends Jn{constructor(t=new B,e=new B){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new B){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new B){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Jn{constructor(t=new ut,e=new ut,i=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ut){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mc=class extends Jn{constructor(t=new B,e=new B,i=new B){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new B){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Jo(t,s.x,r.x,o.x),Jo(t,s.y,r.y,o.y),Jo(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return i.set(wp(a,l.x,c.x,h.x,u.x),wp(a,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},$u=Object.freeze({__proto__:null,ArcCurve:_c,CatmullRomCurve3:ao,CubicBezierCurve:ua,CubicBezierCurve3:vc,EllipseCurve:oo,LineCurve:fa,LineCurve3:yc,QuadraticBezierCurve:da,QuadraticBezierCurve3:Mc,SplineCurve:pa}),Sc=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $u[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new $u[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ma=class extends Sc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new fa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new da(this.currentPoint.clone(),new ut(t,e),new ut(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new ua(this.currentPoint.clone(),new ut(t,e),new ut(i,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new pa(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new oo(t,e,i,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},kn=class extends ma{constructor(t){super(t),this.uuid=fs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new ma().fromJSON(s))}return this}};function Cx(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Mm(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=Nx(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,u=l;for(let f=e;f<s;f+=e){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ga(r,o,e,a,l,c,0),o}function Mm(n,t,e,i,s){let r;if(s===Xx(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Ap(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Ap(o/i|0,n[o],n[o+1],r);return r&&lo(r,r.next)&&(_a(r),r=r.next),r}function ar(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(lo(e,e.next)||Ye(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ga(n,t,e,i,s,r,o){if(!n)return;!o&&r&&zx(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Px(n,i,s,r):Ix(n)){t.push(l.i,n.i,c.i),_a(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Lx(ar(n),t),ga(n,t,e,i,s,r,2)):o===2&&Dx(n,t,e,i,s,r):ga(ar(n),t,e,i,s,r,1);break}}}function Ix(n){let t=n.prev,e=n,i=n.next;if(Ye(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),d=Math.max(a,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Yo(s,a,r,l,o,c,p.x,p.y)&&Ye(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Px(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Ye(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,l,c),p=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),x=Zu(d,p,t,e,i),M=Zu(v,m,t,e,i),T=n.prevZ,S=n.nextZ;for(;T&&T.z>=x&&S&&S.z<=M;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Yo(a,h,l,u,c,f,T.x,T.y)&&Ye(T.prev,T,T.next)>=0||(T=T.prevZ,S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Yo(a,h,l,u,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;T&&T.z>=x;){if(T.x>=d&&T.x<=v&&T.y>=p&&T.y<=m&&T!==s&&T!==o&&Yo(a,h,l,u,c,f,T.x,T.y)&&Ye(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;S&&S.z<=M;){if(S.x>=d&&S.x<=v&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Yo(a,h,l,u,c,f,S.x,S.y)&&Ye(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Lx(n,t){let e=n;do{let i=e.prev,s=e.next.next;!lo(i,s)&&bm(i,e,e.next,s)&&xa(i,s)&&xa(s,i)&&(t.push(i.i,e.i,s.i),_a(e),_a(e.next),e=n=s),e=e.next}while(e!==n);return ar(e)}function Dx(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Gx(o,a)){let l=Em(o,a);o=ar(o,o.next),l=ar(l,l.next),ga(o,t,e,i,s,r,0),ga(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function Nx(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=Mm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Hx(c))}s.sort(Ux);for(let r=0;r<s.length;r++)e=Fx(s[r],e);return e}function Ux(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Fx(n,t){let e=Ox(n,t);if(!e)return t;let i=Em(e,n);return ar(i,i.next),ar(e,e.next)}function Ox(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(lo(n,e))return e;do{if(lo(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Sm(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);xa(e,n)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Bx(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Bx(n,t){return Ye(n.prev,n,t.prev)<0&&Ye(t.next,n,n.next)<0}function zx(n,t,e,i){let s=n;do s.z===0&&(s.z=Zu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,kx(s)}function kx(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function Zu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Hx(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Sm(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Yo(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&Sm(n,t,e,i,s,r,o,a)}function Gx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vx(n,t)&&(xa(n,t)&&xa(t,n)&&Wx(n,t)&&(Ye(n.prev,n,t.prev)||Ye(n,t.prev,t))||lo(n,t)&&Ye(n.prev,n,n.next)>0&&Ye(t.prev,t,t.next)>0)}function Ye(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function lo(n,t){return n.x===t.x&&n.y===t.y}function bm(n,t,e,i){let s=Zl(Ye(n,t,e)),r=Zl(Ye(n,t,i)),o=Zl(Ye(e,i,n)),a=Zl(Ye(e,i,t));return!!(s!==r&&o!==a||s===0&&$l(n,e,t)||r===0&&$l(n,i,t)||o===0&&$l(e,n,i)||a===0&&$l(e,t,i))}function $l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Zl(n){return n>0?1:n<0?-1:0}function Vx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&bm(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xa(n,t){return Ye(n.prev,n,n.next)<0?Ye(n,t,n.next)>=0&&Ye(n,n.prev,t)>=0:Ye(n,t,n.prev)<0||Ye(n,n.next,t)<0}function Wx(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Em(n,t){let e=Ju(n.i,n.x,n.y),i=Ju(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Ap(n,t,e,i){let s=Ju(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function _a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ju(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xx(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var Ku=class{static triangulate(t,e,i=2){return Cx(t,e,i)}},Fi=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Rp(t),Cp(i,t);let o=t.length;e.forEach(Rp);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Cp(i,e[l]);let a=Ku.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Rp(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Cp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var ls=class n extends fe{constructor(t=new kn([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:qx,T,S=!1,R,y,g,b;if(x){T=x.getSpacedPoints(h),S=!0,f=!1;let k=x.isCatmullRomCurve3?x.closed:!1;R=x.computeFrenetFrames(h,k),y=new B,g=new B,b=new B}f||(m=0,d=0,p=0,v=0);let P=a.extractPoints(c),C=P.shape,U=P.holes;!Fi.isClockWise(C)&&(C=C.reverse());for(let k=0,Q=U.length;k<Q;k++){let J=U[k];Fi.isClockWise(J)&&(U[k]=J.reverse())}function F(k){let J=10000000000000001e-36,lt=k[0];for(let nt=1;nt<=k.length;nt++){let vt=nt%k.length,mt=k[vt],Dt=mt.x-lt.x,Ut=mt.y-lt.y,It=Dt*Dt+Ut*Ut,z=Math.max(Math.abs(mt.x),Math.abs(mt.y),Math.abs(lt.x),Math.abs(lt.y)),ee=J*z*z;if(It<=ee){k.splice(vt,1),nt--;continue}lt=mt}}F(C),U.forEach(F);let V=U.length,H=C;for(let k=0;k<V;k++){let Q=U[k];C=C.concat(Q)}function L(k,Q,J){return Q||ne("ExtrudeGeometry: vec does not exist"),k.clone().addScaledVector(Q,J)}let X=C.length;function G(k,Q,J){let lt,nt,vt,mt=k.x-Q.x,Dt=k.y-Q.y,Ut=J.x-k.x,It=J.y-k.y,z=mt*mt+Dt*Dt,ee=mt*It-Dt*Ut;if(Math.abs(ee)>Number.EPSILON){let Jt=Math.sqrt(z),ce=Math.sqrt(Ut*Ut+It*It),Mt=Q.x-Dt/Jt,Pe=Q.y+mt/Jt,qt=J.x-It/ce,Kt=J.y+Ut/ce,I=((qt-Mt)*It-(Kt-Pe)*Ut)/(mt*It-Dt*Ut);lt=Mt+mt*I-k.x,nt=Pe+Dt*I-k.y;let _=lt*lt+nt*nt;if(_<=2)return new ut(lt,nt);vt=Math.sqrt(_/2)}else{let Jt=!1;mt>Number.EPSILON?Ut>Number.EPSILON&&(Jt=!0):mt<-Number.EPSILON?Ut<-Number.EPSILON&&(Jt=!0):Math.sign(Dt)===Math.sign(It)&&(Jt=!0),Jt?(lt=-Dt,nt=mt,vt=Math.sqrt(z)):(lt=mt,nt=Dt,vt=Math.sqrt(z/2))}return new ut(lt/vt,nt/vt)}let Y=[];for(let k=0,Q=H.length,J=Q-1,lt=k+1;k<Q;k++,J++,lt++)J===Q&&(J=0),lt===Q&&(lt=0),Y[k]=G(H[k],H[J],H[lt]);let K=[],ot,pt=Y.concat();for(let k=0,Q=V;k<Q;k++){let J=U[k];ot=[];for(let lt=0,nt=J.length,vt=nt-1,mt=lt+1;lt<nt;lt++,vt++,mt++)vt===nt&&(vt=0),mt===nt&&(mt=0),ot[lt]=G(J[lt],J[vt],J[mt]);K.push(ot),pt=pt.concat(ot)}let Bt;if(m===0)Bt=Fi.triangulateShape(H,U);else{let k=[],Q=[];for(let J=0;J<m;J++){let lt=J/m,nt=d*Math.cos(lt*Math.PI/2),vt=p*Math.sin(lt*Math.PI/2)+v;for(let mt=0,Dt=H.length;mt<Dt;mt++){let Ut=L(H[mt],Y[mt],vt);Xt(Ut.x,Ut.y,-nt),lt===0&&k.push(Ut)}for(let mt=0,Dt=V;mt<Dt;mt++){let Ut=U[mt];ot=K[mt];let It=[];for(let z=0,ee=Ut.length;z<ee;z++){let Jt=L(Ut[z],ot[z],vt);Xt(Jt.x,Jt.y,-nt),lt===0&&It.push(Jt)}lt===0&&Q.push(It)}}Bt=Fi.triangulateShape(k,Q)}let rt=Bt.length,xt=p+v;for(let k=0;k<X;k++){let Q=f?L(C[k],pt[k],xt):C[k];S?(g.copy(R.normals[0]).multiplyScalar(Q.x),y.copy(R.binormals[0]).multiplyScalar(Q.y),b.copy(T[0]).add(g).add(y),Xt(b.x,b.y,b.z)):Xt(Q.x,Q.y,0)}for(let k=1;k<=h;k++)for(let Q=0;Q<X;Q++){let J=f?L(C[Q],pt[Q],xt):C[Q];S?(g.copy(R.normals[k]).multiplyScalar(J.x),y.copy(R.binormals[k]).multiplyScalar(J.y),b.copy(T[k]).add(g).add(y),Xt(b.x,b.y,b.z)):Xt(J.x,J.y,u/h*k)}for(let k=m-1;k>=0;k--){let Q=k/m,J=d*Math.cos(Q*Math.PI/2),lt=p*Math.sin(Q*Math.PI/2)+v;for(let nt=0,vt=H.length;nt<vt;nt++){let mt=L(H[nt],Y[nt],lt);Xt(mt.x,mt.y,u+J)}for(let nt=0,vt=U.length;nt<vt;nt++){let mt=U[nt];ot=K[nt];for(let Dt=0,Ut=mt.length;Dt<Ut;Dt++){let It=L(mt[Dt],ot[Dt],lt);S?Xt(It.x,It.y+T[h-1].y,T[h-1].x+J):Xt(It.x,It.y,u+J)}}}_t(),Nt();function _t(){let k=s.length/3;if(f){let Q=0,J=X*Q;for(let lt=0;lt<rt;lt++){let nt=Bt[lt];we(nt[2]+J,nt[1]+J,nt[0]+J)}Q=h+m*2,J=X*Q;for(let lt=0;lt<rt;lt++){let nt=Bt[lt];we(nt[0]+J,nt[1]+J,nt[2]+J)}}else{for(let Q=0;Q<rt;Q++){let J=Bt[Q];we(J[2],J[1],J[0])}for(let Q=0;Q<rt;Q++){let J=Bt[Q];we(J[0]+X*h,J[1]+X*h,J[2]+X*h)}}i.addGroup(k,s.length/3-k,0)}function Nt(){let k=s.length/3,Q=0;Tt(H,Q),Q+=H.length;for(let J=0,lt=U.length;J<lt;J++){let nt=U[J];Tt(nt,Q),Q+=nt.length}i.addGroup(k,s.length/3-k,1)}function Tt(k,Q){let J=k.length;for(;--J>=0;){let lt=J,nt=J-1;nt<0&&(nt=k.length-1);for(let vt=0,mt=h+m*2;vt<mt;vt++){let Dt=X*vt,Ut=X*(vt+1),It=Q+lt+Dt,z=Q+nt+Dt,ee=Q+nt+Ut,Jt=Q+lt+Ut;kt(It,z,ee,Jt)}}}function Xt(k,Q,J){l.push(k),l.push(Q),l.push(J)}function we(k,Q,J){re(k),re(Q),re(J);let lt=s.length/3,nt=M.generateTopUV(i,s,lt-3,lt-2,lt-1);he(nt[0]),he(nt[1]),he(nt[2])}function kt(k,Q,J,lt){re(k),re(Q),re(lt),re(Q),re(J),re(lt);let nt=s.length/3,vt=M.generateSideWallUV(i,s,nt-6,nt-3,nt-2,nt-1);he(vt[0]),he(vt[1]),he(vt[3]),he(vt[1]),he(vt[2]),he(vt[3])}function re(k){s.push(l[k*3+0]),s.push(l[k*3+1]),s.push(l[k*3+2])}function he(k){r.push(k.x),r.push(k.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yx(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new $u[s.type]().fromJSON(s)),new n(i,t.options)}},qx={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],v=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(f,1-p),new ut(v,1-x)]:[new ut(a,1-l),new ut(h,1-u),new ut(d,1-p),new ut(m,1-x)]}};function Yx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Gi=class n extends ha{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},va=class n extends fe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ue(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,u=new B,f=new ut,d=new B,p=new B,v=new B,m=0,x=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-m,d.z=x*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=t[M+1].x-t[M].x,x=t[M+1].y-t[M].y,d.x=x*1,d.y=-m,d.z=x*0,p.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(p)}for(let M=0;M<=e;M++){let T=i+M*h*s,S=Math.sin(T),R=Math.cos(T);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*S,u.y=t[y].y,u.z=t[y].x*R,o.push(u.x,u.y,u.z),f.x=M/e,f.y=y/(t.length-1),a.push(f.x,f.y);let g=l[3*y+0]*S,b=l[3*y+1],P=l[3*y+0]*R;c.push(g,b,P)}}for(let M=0;M<e;M++)for(let T=0;T<t.length-1;T++){let S=T+M*t.length,R=S,y=S+t.length,g=S+t.length+1,b=S+1;r.push(R,y,b),r.push(g,b,y)}this.setIndex(r),this.setAttribute("position",new Gt(o,3)),this.setAttribute("uv",new Gt(a,2)),this.setAttribute("normal",new Gt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Kn=class n extends fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,u=t/a,f=e/l,d=[],p=[],v=[],m=[];for(let x=0;x<h;x++){let M=x*f-o;for(let T=0;T<c;T++){let S=T*u-r;p.push(S,-M,0),v.push(0,0,1),m.push(T/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let M=0;M<a;M++){let T=M+c*x,S=M+c*(x+1),R=M+1+c*(x+1),y=M+1+c*x;d.push(T,S,y),d.push(S,R,y)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var lr=class n extends fe{constructor(t=new kn([new ut(0,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Gt(s,3)),this.setAttribute("normal",new Gt(r,3)),this.setAttribute("uv",new Gt(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,p=f.holes;Fi.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,x=p.length;m<x;m++){let M=p[m];Fi.isClockWise(M)===!0&&(p[m]=M.reverse())}let v=Fi.triangulateShape(d,p);for(let m=0,x=p.length;m<x;m++){let M=p[m];d=d.concat(M)}for(let m=0,x=d.length;m<x;m++){let M=d[m];s.push(M.x,M.y,0),r.push(0,0,1),o.push(M.x,M.y)}for(let m=0,x=v.length;m<x;m++){let M=v[m],T=M[0]+u,S=M[1]+u,R=M[2]+u;i.push(T,S,R),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return $x(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function $x(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Hn=class n extends fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new B,f=new B,d=[],p=[],v=[],m=[];for(let x=0;x<=i;x++){let M=[],T=x/i,S=o+T*a,R=t*Math.cos(S),y=Math.sqrt(t*t-R*R),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let b=0;b<=e;b++){let P=b/e,C=s+P*r;u.x=-y*Math.cos(C),u.y=R,u.z=y*Math.sin(C),p.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(P+g,1-T),M.push(c++)}h.push(M)}for(let x=0;x<i;x++)for(let M=0;M<e;M++){let T=h[x][M+1],S=h[x][M],R=h[x+1][M],y=h[x+1][M+1];(x!==0||o>0)&&d.push(T,S,y),(x!==i-1||l<Math.PI)&&d.push(S,R,y)}this.setIndex(d),this.setAttribute("position",new Gt(p,3)),this.setAttribute("normal",new Gt(v,3)),this.setAttribute("uv",new Gt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var jn=class n extends fe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new B,d=new B,p=new B;for(let v=0;v<=i;v++){let m=o+v/i*a;for(let x=0;x<=s;x++){let M=x/s*r;d.x=(t+e*Math.cos(m))*Math.cos(M),d.y=(t+e*Math.cos(m))*Math.sin(M),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(M),f.y=t*Math.sin(M),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(x/s),u.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){let x=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,T=(s+1)*(v-1)+m,S=(s+1)*v+m;l.push(x,M,S),l.push(M,T,S)}this.setIndex(l),this.setAttribute("position",new Gt(c,3)),this.setAttribute("normal",new Gt(h,3)),this.setAttribute("uv",new Gt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Ip(s))s.isRenderTargetTexture?(te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Ip(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function En(n){let t={};for(let e=0;e<n.length;e++){let i=gr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ip(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Zx(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}var ds={clone:gr,merge:En},Jx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mn=class extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jx,this.fragmentShader=Kx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gr(t.uniforms),this.uniformsGroups=Zx(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Et().setHex(s.value);break;case"v2":this.uniforms[i].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[i].value=new B().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Be().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ae().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Re().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},co=class extends mn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qn=class extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ya=class extends Qn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ue(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){oi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},cr=class extends Zn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Et(16777215),this.specular=new Et(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gn=class extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mo,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Aa,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},bc=class extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=am,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ec=class extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Vr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Jl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Us=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tc=class extends Us{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wu,endingEnd:Wu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xu:r=t,a=2*e-i;break;case qu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Xu:o=t,l=2*i-e;break;case qu:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-e)/(s-e),v=p*p,m=v*p,x=-f*m+2*f*v-f*p,M=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*p+1,T=(-1-d)*m+(1.5+d)*v+.5*p,S=d*m-d*v;for(let R=0;R!==a;++R)r[R]=x*o[h+R]+M*o[c+R]+T*o[l+R]+S*o[u+R];return r}},wc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Ac=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Rc=class extends Us{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),v=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*p;return r}let f=a*2,d=t-1;for(let p=0;p!==a;++p){let v=o[c+p],m=o[l+p],x=d*f+p*2,M=u[x],T=u[x+1],S=t*f+p*2,R=h[S],y=h[S+1],g=Qx(i,e,M,R,s);r[p]=Tm(g,v,T,y,m)}return r}};function Tm(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function jx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Qx(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Tm(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=jx(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Vr(e,this.TimeBufferType),this.values=Vr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Vr(t.times,Array),values:Vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Jl(t.settings)&&(i.settings={inTangents:Vr(t.settings.inTangents,Array),outTangents:Vr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ac(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Rc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case jo:e=this.InterpolantFactoryMethodDiscrete;break;case hc:e=this.InterpolantFactoryMethodLinear;break;case tc:e=this.InterpolantFactoryMethodSmooth;break;case Vu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return te("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return jo;case this.InterpolantFactoryMethodLinear:return hc;case this.InterpolantFactoryMethodSmooth:return tc;case this.InterpolantFactoryMethodBezier:return Vu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Jl(this.settings)&&(Pp(this.settings.inTangents,t),Pp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Jl(this.settings)&&(Lp(this.settings.inTangents,t),Lp(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&k0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===tc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let u=a*i,f=u-i,d=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[f+p]||v!==e[d+p]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let u=a*i,f=o*i;for(let d=0;d!==i;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Jl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Lp(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=hc;var Fs=class extends ti{constructor(t,e,i){super(t,e,i)}};Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=jo;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Cc.prototype.ValueTypeName="color";var Ic=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Ic.prototype.ValueTypeName="number";var Pc=class extends Us{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)ai.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Pc(this.times,this.values,this.getValueSize(),t)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends ti{constructor(t,e,i){super(t,e,i)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=jo;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};Lc.prototype.ValueTypeName="vector";var Dc=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wm=new Dc,Nc=class{constructor(t){this.manager=t!==void 0?t:wm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=class extends Ze{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Sa=class extends ho{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gu=new Re,Dp=new B,Np=new B,Uc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Dp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dp),Np.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Np),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Gu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Gu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===$r||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(Gu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Kl=new B,jl=new ai,Ni=new B,ba=class extends Ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Kl,jl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,jl,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Kl,jl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,jl,Ni.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Cs=new B,Up=new ut,Fp=new ut,In=class extends ba{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Cs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z),Cs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cs.x,Cs.y).multiplyScalar(-t/Cs.z)}getViewSize(t,e){return this.getViewBounds(t,Up,Fp),e.subVectors(Fp,Up)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan($o*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hr=class extends ba{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ju=class extends Uc{constructor(){super(new hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ea=class extends ho{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ze.DEFAULT_UP),this.updateMatrix(),this.target=new Ze,this.shadow=new ju}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ta=class extends ho{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Wr=-90,Xr=1,uo=class extends Ze{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new In(Wr,Xr,t,e);s.layers=this.layers,this.add(s);let r=new In(Wr,Xr,t,e);r.layers=this.layers,this.add(r);let o=new In(Wr,Xr,t,e);o.layers=this.layers,this.add(o);let a=new In(Wr,Xr,t,e);a.layers=this.layers,this.add(a);let l=new In(Wr,Xr,t,e);l.layers=this.layers,this.add(l);let c=new In(Wr,Xr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Fc=class extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},wa=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=t_.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function t_(){this._document.hidden===!1&&this.reset()}var Tf="\\[\\]\\.:\\/",e_=new RegExp("["+Tf+"]","g"),wf="[^"+Tf+"]",n_="[^"+Tf.replace("\\.","")+"]",i_=/((?:WC+[\/:])*)/.source.replace("WC",wf),s_=/(WCOD+)?/.source.replace("WCOD",n_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),a_=new RegExp("^"+i_+s_+r_+o_+"$"),l_=["material","materials","bones","map"],Ql=["__proto__","constructor","prototype"],Qu=class{constructor(t,e,i){let s=i||Ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e_,"")}static parseTrackName(t){let e=a_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){te("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ql.includes(i)||Ql.includes(e.objectIndex)||Ql.includes(s)||Ql.includes(r)){ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ve.Composite=Qu;Ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ve.prototype.GetterByBindingType=[Ve.prototype._getValue_direct,Ve.prototype._getValue_array,Ve.prototype._getValue_arrayElement,Ve.prototype._getValue_toArray];Ve.prototype.SetterByBindingTypeAndVersioning=[[Ve.prototype._setValue_direct,Ve.prototype._setValue_direct_setNeedsUpdate,Ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_array,Ve.prototype._setValue_array_setNeedsUpdate,Ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_arrayElement,Ve.prototype._setValue_arrayElement_setNeedsUpdate,Ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ve.prototype._setValue_fromArray,Ve.prototype._setValue_fromArray_setNeedsUpdate,Ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lb=new Float32Array(1);var tf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Af(n,t,e,i){let s=c_(i);switch(e){case df:return n*t;case Hc:return n*t/s.components*s.byteLength;case Gc:return n*t/s.components*s.byteLength;case Hs:return n*t*2/s.components*s.byteLength;case Vc:return n*t*2/s.components*s.byteLength;case pf:return n*t*3/s.components*s.byteLength;case Ri:return n*t*4/s.components*s.byteLength;case Wc:return n*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case qc:case $c:return Math.max(n,16)*Math.max(t,8)/4;case Xc:case Yc:return Math.max(n,8)*Math.max(t,8)/2;case Zc:case Jc:case jc:case Qc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Kc:case ka:case th:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case nh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ih:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case sh:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case rh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case oh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ah:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case lh:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case ch:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case hh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case uh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case fh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case dh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ph:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case mh:case gh:case xh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case _h:case vh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ha:case yh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c_(n){switch(n){case Vn:case cf:return{byteLength:1,components:1};case po:case hf:case cn:return{byteLength:2,components:1};case zc:case kc:return{byteLength:2,components:4};case Ai:case Bc:case Dn:return{byteLength:4,components:1};case uf:case ff:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $m(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function p_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let u=c.array,f=c.updateRanges;if(n.bindBuffer(h,l),f.length===0)n.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let v=f[d],m=f[p];m.start<=v.start+v.count+1?v.count=Math.max(v.count,m.start+m.count-v.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,v=f.length;p<v;p++){let m=f[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var m_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,g_=`#ifdef USE_ALPHAHASH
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
#endif`,x_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,__=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,M_=`#ifdef USE_AOMAP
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
#endif`,S_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b_=`#ifdef USE_BATCHING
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
#endif`,E_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,T_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R_=`#ifdef USE_IRIDESCENCE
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
#endif`,C_=`#ifdef USE_BUMPMAP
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
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,D_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,U_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,F_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,O_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,B_=`#define PI 3.141592653589793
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
} // validated`,z_=`vec3 transformedNormal = objectNormal;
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
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,H_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,W_="gl_FragColor = linearToOutputTexel( gl_FragColor );",X_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,q_=`#ifdef USE_ENVMAP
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
#endif`,Y_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,J_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ev=`#ifdef USE_GRADIENTMAP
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
}`,nv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ov=`#ifdef USE_ANISOTROPY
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
#endif`,av=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uv=`PhysicalMaterial material;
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
#endif`,fv=`uniform sampler2D dfgLUT;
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
}`,dv=`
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
#endif`,pv=`#if defined( RE_IndirectDiffuse )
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
#endif`,mv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Sv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ev=`#if defined( USE_POINTS_UV )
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
#endif`,Tv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Av=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rv=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Iv=`#ifdef USE_MORPHTARGETS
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
#endif`,Pv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Dv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ov=`#ifdef USE_NORMALMAP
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
#endif`,Bv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Yv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$v=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qv=`float getShadowMask() {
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
}`,ty=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ny=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,sy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ry=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ay=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ly=`#ifdef USE_TRANSMISSION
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
#endif`,cy=`#ifdef USE_TRANSMISSION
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
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,my=`uniform sampler2D t2D;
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
}`,gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xy=`uniform float backgroundBlurriness;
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`#include <common>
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
}`,My=`#if DEPTH_PACKING == 3200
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
}`,Sy=`#define DISTANCE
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
}`,by=`#define DISTANCE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ty=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wy=`uniform float scale;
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
}`,Ay=`uniform vec3 diffuse;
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
}`,Ry=`#include <common>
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Iy=`#define LAMBERT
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
}`,Py=`#define LAMBERT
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
}`,Ly=`#define MATCAP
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
}`,Dy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,Uy=`#define NORMAL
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
}`,Fy=`#define PHONG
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
}`,Oy=`#define PHONG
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
}`,By=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,ky=`#define TOON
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
}`,Hy=`#define TOON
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
}`,Gy=`uniform float size;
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
}`,Vy=`uniform vec3 diffuse;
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
}`,Wy=`#include <common>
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
}`,Xy=`uniform vec3 color;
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
}`,qy=`uniform float rotation;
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
}`,Yy=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:m_,alphahash_pars_fragment:g_,alphamap_fragment:x_,alphamap_pars_fragment:__,alphatest_fragment:v_,alphatest_pars_fragment:y_,aomap_fragment:M_,aomap_pars_fragment:S_,batching_pars_vertex:b_,batching_vertex:E_,begin_vertex:T_,beginnormal_vertex:w_,bsdfs:A_,iridescence_fragment:R_,bumpmap_pars_fragment:C_,clipping_planes_fragment:I_,clipping_planes_pars_fragment:P_,clipping_planes_pars_vertex:L_,clipping_planes_vertex:D_,color_fragment:N_,color_pars_fragment:U_,color_pars_vertex:F_,color_vertex:O_,common:B_,defaultnormal_vertex:z_,displacementmap_pars_vertex:k_,displacementmap_vertex:H_,emissivemap_fragment:G_,emissivemap_pars_fragment:V_,colorspace_fragment:W_,colorspace_pars_fragment:X_,envmap_fragment:q_,envmap_common_pars_fragment:Y_,envmap_pars_fragment:$_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:ov,envmap_vertex:J_,fog_vertex:K_,fog_pars_vertex:j_,fog_fragment:Q_,fog_pars_fragment:tv,gradientmap_pars_fragment:ev,lightmap_pars_fragment:nv,lights_lambert_fragment:iv,lights_lambert_pars_fragment:sv,lights_pars_begin:rv,lights_toon_fragment:av,lights_toon_pars_fragment:lv,lights_phong_fragment:cv,lights_phong_pars_fragment:hv,lights_physical_fragment:uv,lights_physical_pars_fragment:fv,lights_fragment_begin:dv,lights_fragment_maps:pv,lights_fragment_end:mv,lightprobes_pars_fragment:gv,logdepthbuf_fragment:xv,logdepthbuf_pars_fragment:_v,logdepthbuf_pars_vertex:vv,logdepthbuf_vertex:yv,map_fragment:Mv,map_pars_fragment:Sv,map_particle_fragment:bv,map_particle_pars_fragment:Ev,metalnessmap_fragment:Tv,metalnessmap_pars_fragment:wv,morphinstance_vertex:Av,morphcolor_vertex:Rv,morphnormal_vertex:Cv,morphtarget_pars_vertex:Iv,morphtarget_vertex:Pv,normal_fragment_begin:Lv,normal_fragment_maps:Dv,normal_pars_fragment:Nv,normal_pars_vertex:Uv,normal_vertex:Fv,normalmap_pars_fragment:Ov,clearcoat_normal_fragment_begin:Bv,clearcoat_normal_fragment_maps:zv,clearcoat_pars_fragment:kv,iridescence_pars_fragment:Hv,opaque_fragment:Gv,packing:Vv,premultiplied_alpha_fragment:Wv,project_vertex:Xv,dithering_fragment:qv,dithering_pars_fragment:Yv,roughnessmap_fragment:$v,roughnessmap_pars_fragment:Zv,shadowmap_pars_fragment:Jv,shadowmap_pars_vertex:Kv,shadowmap_vertex:jv,shadowmask_pars_fragment:Qv,skinbase_vertex:ty,skinning_pars_vertex:ey,skinning_vertex:ny,skinnormal_vertex:iy,specularmap_fragment:sy,specularmap_pars_fragment:ry,tonemapping_fragment:oy,tonemapping_pars_fragment:ay,transmission_fragment:ly,transmission_pars_fragment:cy,uv_pars_fragment:hy,uv_pars_vertex:uy,uv_vertex:fy,worldpos_vertex:dy,background_vert:py,background_frag:my,backgroundCube_vert:gy,backgroundCube_frag:xy,cube_vert:_y,cube_frag:vy,depth_vert:yy,depth_frag:My,distance_vert:Sy,distance_frag:by,equirect_vert:Ey,equirect_frag:Ty,linedashed_vert:wy,linedashed_frag:Ay,meshbasic_vert:Ry,meshbasic_frag:Cy,meshlambert_vert:Iy,meshlambert_frag:Py,meshmatcap_vert:Ly,meshmatcap_frag:Dy,meshnormal_vert:Ny,meshnormal_frag:Uy,meshphong_vert:Fy,meshphong_frag:Oy,meshphysical_vert:By,meshphysical_frag:zy,meshtoon_vert:ky,meshtoon_frag:Hy,points_vert:Gy,points_frag:Vy,shadow_vert:Wy,shadow_frag:Xy,sprite_vert:qy,sprite_frag:Yy},Xa=class extends je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new aa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new mn({name:"CubemapFromEquirect",uniforms:gr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:cs});r.uniforms.tEquirect.value=e;let o=new oe(s,r),a=e.minFilter;return e.minFilter===pr&&(e.minFilter=Pn),new uo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},Th=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new uo(1,10,null),this._boxMesh=new oe(new an(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===hs||t.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Am(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Am(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function wh(n,t,e){return new Xa(n,{minFilter:pr,generateMipmaps:t,type:cn,colorSpace:Qo,depthBuffer:e})}function _o(n,t,e){return new mn({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:ln,blending:cs,depthTest:!1,depthWrite:!1})}function Am(n){return _o(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Rm(n){return _o(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $y=256,Cm=256,Zy=512,If=class{constructor(t){this._cubeMapGenerator=new Th(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ga(6/r),16),$y),a=Math.min(2*o,Cm),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=wh(o,!1,!1),i.texture.minFilter=Pn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Jy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===hs||t.mapping===ks?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Cm),Zy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=wh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Jy(){return _o("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ft={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},qi={basic:{uniforms:En([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:En([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:En([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:En([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:En([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Et(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:En([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:En([Ft.points,Ft.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:En([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:En([Ft.common,Ft.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:En([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:En([Ft.sprite,Ft.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:En([Ft.common,Ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:En([Ft.lights,Ft.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};qi.physical={uniforms:En([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var bh={r:0,b:0,g:0},Ky=new Re,Zm=new ae;Zm.set(-1,0,0,0,1,0,0,0,1);function jy(n,t,e,i,s,r){let o=new Et(0),a=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function v(R){let y=R.isScene===!0?R.background:null;if(y&&y.isTexture){let g=y.mapping;(g===hs||g===ks||g===Na||g===Ua)&&R.backgroundBlurriness>0&&y.isPMREMTexture===!1?y=m(R):y=t.get(y)}return y}function m(R){let y=R.background,g=d.get(R);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},d.set(R,g));let b=R.backgroundBlurriness;if(g.texture!==y||g.version!==y.pmremVersion||g.blurriness!==b){let P=y.image;if(!(P&&(y.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;p===null&&(p=new If(n)),g.renderTarget=p.fromTexture(y,b,g.renderTarget),g.texture!==y&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),y.addEventListener("dispose",g.onTextureDispose),g.texture=y),g.version=y.pmremVersion,g.blurriness=b}return g.renderTarget.texture}function x(R){let y=!1,g=v(R);g===null?T(o,a):g&&g.isColor&&(T(g,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||y)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function M(R,y){let g=v(y);g&&g.isCubeTexture?(c===void 0&&(c=new oe(new an(1,1,1),new mn({name:"BackgroundCubeMaterial",uniforms:gr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(y.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Zm),c.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ie,(h!==g||u!==g.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,u=g.version,f=n.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new oe(new Kn(2,2),new mn({name:"BackgroundMaterial",uniforms:gr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=xe.getTransfer(g.colorSpace)!==Ie,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||u!==g.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,u=g.version,f=n.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function T(R,y){R.getRGB(bh,Ef(n)),e.buffers.color.setClear(bh.r,bh.g,bh.b,y,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(R,y=1){o.set(R),a=y,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(R){a=R,T(o,a)},render:x,addToRenderList:M,dispose:S}}function Qy(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,o=!1;function a(U,W,F,V,H){let L=!1,X=u(U,V,F,W);r!==X&&(r=X,c(r.object)),L=d(U,V,F,H),L&&p(U,V,F,H),H!==null&&t.update(H,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,S(U,W,F,V),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function h(U){return n.deleteVertexArray(U)}function u(U,W,F,V){let H=V.wireframe===!0,L=i[W.id];L===void 0&&(L={},i[W.id]=L);let X=U.isInstancedMesh===!0?U.id:0,G=L[X];G===void 0&&(G={},L[X]=G);let Y=G[F.id];Y===void 0&&(Y={},G[F.id]=Y);let K=Y[H];return K===void 0&&(K=f(l()),Y[H]=K),K}function f(U){let W=[],F=[],V=[];for(let H=0;H<e;H++)W[H]=0,F[H]=0,V[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:F,attributeDivisors:V,object:U,attributes:{},index:null}}function d(U,W,F,V){let H=r.attributes,L=W.attributes,X=0,G=F.getAttributes();for(let Y in G)if(G[Y].location>=0){let ot=H[Y],pt=L[Y];if(pt===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(pt=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(pt=U.instanceColor)),ot===void 0||ot.attribute!==pt||pt&&ot.data!==pt.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function p(U,W,F,V){let H={},L=W.attributes,X=0,G=F.getAttributes();for(let Y in G)if(G[Y].location>=0){let ot=L[Y];ot===void 0&&(Y==="instanceMatrix"&&U.instanceMatrix&&(ot=U.instanceMatrix),Y==="instanceColor"&&U.instanceColor&&(ot=U.instanceColor));let pt={};pt.attribute=ot,ot&&ot.data&&(pt.data=ot.data),H[Y]=pt,X++}r.attributes=H,r.attributesNum=X,r.index=V}function v(){let U=r.newAttributes;for(let W=0,F=U.length;W<F;W++)U[W]=0}function m(U){x(U,0)}function x(U,W){let F=r.newAttributes,V=r.enabledAttributes,H=r.attributeDivisors;F[U]=1,V[U]===0&&(n.enableVertexAttribArray(U),V[U]=1),H[U]!==W&&(n.vertexAttribDivisor(U,W),H[U]=W)}function M(){let U=r.newAttributes,W=r.enabledAttributes;for(let F=0,V=W.length;F<V;F++)W[F]!==U[F]&&(n.disableVertexAttribArray(F),W[F]=0)}function T(U,W,F,V,H,L,X){X===!0?n.vertexAttribIPointer(U,W,F,H,L):n.vertexAttribPointer(U,W,F,V,H,L)}function S(U,W,F,V){v();let H=V.attributes,L=F.getAttributes(),X=W.defaultAttributeValues;for(let G in L){let Y=L[G];if(Y.location>=0){let K=H[G];if(K===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(K=U.instanceColor)),K!==void 0){let ot=K.normalized,pt=K.itemSize,Bt=t.get(K);if(Bt===void 0)continue;let rt=Bt.buffer,xt=Bt.type,_t=Bt.bytesPerElement,Nt=xt===n.INT||xt===n.UNSIGNED_INT||K.gpuType===Bc;if(K.isInterleavedBufferAttribute){let Tt=K.data,Xt=Tt.isInterleavedBuffer===!0?Tt.stride:Tt.itemSize,we=K.offset;if(Tt.isInstancedInterleavedBuffer||Tt.isInstancedBufferAttribute){for(let kt=0;kt<Y.locationSize;kt++)x(Y.location+kt,Tt.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Tt.meshPerAttribute*Tt.count)}else for(let kt=0;kt<Y.locationSize;kt++)m(Y.location+kt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let kt=0;kt<Y.locationSize;kt++)T(Y.location+kt,pt/Y.locationSize,xt,ot,Xt*_t,(we+pt/Y.locationSize*kt)*_t,Nt)}else{if(K.isInstancedBufferAttribute){for(let Tt=0;Tt<Y.locationSize;Tt++)x(Y.location+Tt,K.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Tt=0;Tt<Y.locationSize;Tt++)m(Y.location+Tt);n.bindBuffer(n.ARRAY_BUFFER,rt);for(let Tt=0;Tt<Y.locationSize;Tt++)T(Y.location+Tt,pt/Y.locationSize,xt,ot,pt*_t,pt/Y.locationSize*Tt*_t,Nt)}}else if(X!==void 0){let ot=X[G];if(ot!==void 0)switch(ot.length){case 2:n.vertexAttrib2fv(Y.location,ot);break;case 3:n.vertexAttrib3fv(Y.location,ot);break;case 4:n.vertexAttrib4fv(Y.location,ot);break;default:n.vertexAttrib1fv(Y.location,ot)}}}}M()}function R(){P();for(let U in i){let W=i[U];for(let F in W){let V=W[F];for(let H in V){let L=V[H];for(let X in L)h(L[X].object),delete L[X];delete V[H]}}delete i[U]}}function y(U){if(i[U.id]===void 0)return;let W=i[U.id];for(let F in W){let V=W[F];for(let H in V){let L=V[H];for(let X in L)h(L[X].object),delete L[X];delete V[H]}}delete i[U.id]}function g(U){for(let W in i){let F=i[W];for(let V in F){let H=F[V];if(H[U.id]===void 0)continue;let L=H[U.id];for(let X in L)h(L[X].object),delete L[X];delete H[U.id]}}}function b(U){for(let W in i){let F=i[W],V=U.isInstancedMesh===!0?U.id:0,H=F[V];if(H!==void 0){for(let L in H){let X=H[L];for(let G in X)h(X[G].object),delete X[G];delete H[L]}delete F[V],Object.keys(F).length===0&&delete i[W]}}}function P(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:y,releaseStatesOfObject:b,releaseStatesOfProgram:g,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function tM(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function eM(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ri&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let b=g===cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==Vn&&g!==Dn&&!b&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(te("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),y=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:S,maxSamples:R,samples:y}}function nM(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ti,a=new ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,x=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let M=r?0:i,T=M*4,S=x.clippingState||null;l.value=S,S=h(p,f,T,d);for(let R=0;R!==T;++R)S[R]=e[R];x.clippingState=S,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,p){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,p!==!0||m===null){let x=d+v*4,M=f.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<x)&&(m=new Float32Array(x));for(let T=0,S=d;T!==v;++T,S+=4)o.copy(u[T]).applyMatrix4(M,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}var Im=256,iM=3,sM=20,Jm=256,Km=16,rM=3,oM=new B,aM=new Et,xo=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Th(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=oM}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(aM));let m=new uo(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Im,Ga(t))}_fromTexture(t,e){t.mapping===hs||t.mapping===ks?this._setSize(t.image.length===0?Im:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=wh(t,!1,!1),i=Math.log2(t)-iM;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=wh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=lM(),this._integrationMaterial=cM());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Km);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-rM)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(Jm*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=hM());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function lM(){return _o("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Jm}u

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
	`)}function cM(){return _o("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Km}},`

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
	`)}function hM(){return _o("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${sM}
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
	`)}function uM(n){let t=new WeakMap,e=new WeakMap,i=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Na||d===Ua)if(t.has(f)){let p=t.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let v=new Xa(p.height);return v.fromEquirectangularTexture(n,f),t.set(f,v),f.addEventListener("dispose",c),a(v.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Na||d===Ua,v=d===hs||d===ks;if(p||v){let m=e.get(f),x=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==x)return i===null&&(i=new xo(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let M=f.image;return p&&M&&M.height>0||v&&M&&l(M)?(i===null&&(i=new xo(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,d){return d===Na?f.mapping=hs:d===Ua&&(f.mapping=ks),f}function l(f){let d=0,p=6;for(let v=0;v<p;v++)f[v]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function fM(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&oi("WebGLRenderer: "+i+" extension not supported."),s}}}function dM(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let m in v)t.update(v[m],n.ARRAY_BUFFER)}function u(p){let v=p.index,m=p.attributes.position,x=0;if(m===void 0)return;let M=v!==null?v.count:m.count-1,T=m.count>=65535?eo:to,S=new T(Math.ceil(M/3)*6,1),R=S.array;if(v!==null){let g=v.array;x=v.version;for(let b=0,P=0;b<M;b+=3){let C=g[b+0],U=g[b+1],W=g[b+2];R[P++]=C,R[P++]=U,R[P++]=U,R[P++]=W,R[P++]=W,R[P++]=C}}else{x=m.version;for(let g=0,b=0;g<M;g+=3){let P=g+0,C=g+1,U=g+2;R[b++]=P,R[b++]=C,R[b++]=C,R[b++]=U,R[b++]=U,R[b++]=P}}S.version=x;let y=r.get(p);y&&t.remove(y),r.set(p,S)}function f(p){let v=r.get(p);if(v){let m=p.index;m!==null&&v.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let v=s[p].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function pM(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function c(u,f,d){d!==0&&(n.drawElementsInstanced(i,f,r,u*o,d),e.update(f,i,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,d);let v=0;for(let m=0;m<d;m++)v+=f[m];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function mM(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function gM(n,t,e){let i=new WeakMap,s=new Be;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==u){let P=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),v===!0&&(T=3);let S=a.attributes.position.count*T,R=1;S>t.maxTextureSize&&(R=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);let y=new Float32Array(S*R*4*u),g=new ia(y,S,R,u);g.type=Dn,g.needsUpdate=!0;let b=T*4;for(let C=0;C<u;C++){let U=m[C],W=x[C],F=M[C],V=S*R*4*C;for(let H=0;H<U.count;H++){let L=H*b;d===!0&&(s.fromBufferAttribute(U,H),y[V+L+0]=s.x,y[V+L+1]=s.y,y[V+L+2]=s.z,y[V+L+3]=0),p===!0&&(s.fromBufferAttribute(W,H),y[V+L+4]=s.x,y[V+L+5]=s.y,y[V+L+6]=s.z,y[V+L+7]=0),v===!0&&(s.fromBufferAttribute(F,H),y[V+L+8]=s.x,y[V+L+9]=s.y,y[V+L+10]=s.z,y[V+L+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:g,size:new ut(S,R)},i.set(a,f),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function xM(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var _M={[Ra]:"LINEAR_TONE_MAPPING",[Ca]:"REINHARD_TONE_MAPPING",[Ia]:"CINEON_TONE_MAPPING",[dr]:"ACES_FILMIC_TONE_MAPPING",[La]:"AGX_TONE_MAPPING",[Da]:"NEUTRAL_TONE_MAPPING",[Pa]:"CUSTOM_TONE_MAPPING"};function vM(n,t,e,i,s,r){let o=new je(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new fe;h.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let u=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new oe(h,u),d=new hr(-1,1,1,-1,0,1),p=null,v=null,m=!1,x,M=null,T=[],S=!1,R=performance.now();this.setSize=function(y,g){o.setSize(y,g),a!==null&&a.setSize(y,g),l!==null&&l.setSize(y,g);for(let b=0;b<T.length;b++){let P=T[b];P.setSize&&P.setSize(y,g)}},this.setEffects=function(y){T=y,S=T.length>0&&T[0].isRenderPass===!0;let g=o.width,b=o.height;T.length>0&&a===null&&(a=new je(g,b,{type:cn,depthBuffer:!1,stencilBuffer:!1}),l=new je(g,b,{type:cn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new as(g,b),r===!0&&(c.format=Wi,c.type=mr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let U=T[C];U.setSize&&U.setSize(g,b),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(y,g){if(m||y.toneMapping===Vi&&T.length===0)return!1;if(M=g,g!==null){let b=g.width,P=g.height;(o.width!==b||o.height!==P)&&this.setSize(b,P)}return S===!1&&y.setRenderTarget(o),x=y.toneMapping,y.toneMapping=Vi,!0},this.hasRenderPass=function(){return S},this.end=function(y){y.toneMapping=x,m=!0;let g=performance.now(),b=(g-R)/1e3;R=g;let P=o,C=a;for(let U=0;U<T.length;U++){let W=T[U];W.enabled!==!1&&(W.render(y,C,P,b),W.needsSwap!==!1&&(P=C,C=C===a?l:a))}if(p!==y.outputColorSpace||v!==y.toneMapping){p=y.outputColorSpace,v=y.toneMapping,u.defines={},xe.getTransfer(p)===Ie&&(u.defines.SRGB_TRANSFER="");let U=_M[v];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=P.texture,y.setRenderTarget(M),y.render(f,d),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var jm=new Ln,Qm=new as(1,1),tg=new la(1),eg=new ia,ng=new dc,ig=new aa,Pm=[],Lm=[],Dm=new Float32Array(16),Nm=new Float32Array(9),Um=new Float32Array(4);function vo(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Pm[s];if(r===void 0&&(r=new Float32Array(s),Pm[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function hn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function un(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Rh(n,t){let e=Lm[t];e===void 0&&(e=new Int32Array(t),Lm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function yM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function MM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2fv(this.addr,t),un(e,t)}}function SM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(hn(e,t))return;n.uniform3fv(this.addr,t),un(e,t)}}function bM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4fv(this.addr,t),un(e,t)}}function EM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;Um.set(i),n.uniformMatrix2fv(this.addr,!1,Um),un(e,i)}}function TM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;Nm.set(i),n.uniformMatrix3fv(this.addr,!1,Nm),un(e,i)}}function wM(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(hn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),un(e,t)}else{if(hn(e,i))return;Dm.set(i),n.uniformMatrix4fv(this.addr,!1,Dm),un(e,i)}}function AM(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function RM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2iv(this.addr,t),un(e,t)}}function CM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3iv(this.addr,t),un(e,t)}}function IM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4iv(this.addr,t),un(e,t)}}function PM(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function LM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(hn(e,t))return;n.uniform2uiv(this.addr,t),un(e,t)}}function DM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(hn(e,t))return;n.uniform3uiv(this.addr,t),un(e,t)}}function NM(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(hn(e,t))return;n.uniform4uiv(this.addr,t),un(e,t)}}function Ch(n){return n.version===0&&(n.compareFunction=xf,n.needsUpdate=!0),n}function UM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Ch(Qm):r=jm,e.setTexture2D(t||r,s)}function FM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ng,s)}function OM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Ch(tg):r=ig,e.setTextureCube(t||r,s)}function BM(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||eg,s)}function zM(n){switch(n){case 5126:return yM;case 35664:return MM;case 35665:return SM;case 35666:return bM;case 35674:return EM;case 35675:return TM;case 35676:return wM;case 5124:case 35670:return AM;case 35667:case 35671:return RM;case 35668:case 35672:return CM;case 35669:case 35673:return IM;case 5125:return PM;case 36294:return LM;case 36295:return DM;case 36296:return NM;case 35678:case 36198:case 36298:case 36306:case 35682:return UM;case 35679:case 36299:case 36307:return FM;case 35680:case 36300:case 36308:case 36293:return OM;case 36289:case 36303:case 36311:case 36292:return BM}}function kM(n,t){n.uniform1fv(this.addr,t)}function HM(n,t){let e=vo(t,this.size,2);n.uniform2fv(this.addr,e)}function GM(n,t){let e=vo(t,this.size,3);n.uniform3fv(this.addr,e)}function VM(n,t){let e=vo(t,this.size,4);n.uniform4fv(this.addr,e)}function WM(n,t){let e=vo(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function XM(n,t){let e=vo(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function qM(n,t){let e=vo(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function YM(n,t){n.uniform1iv(this.addr,t)}function $M(n,t){n.uniform2iv(this.addr,t)}function ZM(n,t){n.uniform3iv(this.addr,t)}function JM(n,t){n.uniform4iv(this.addr,t)}function KM(n,t){n.uniform1uiv(this.addr,t)}function jM(n,t){n.uniform2uiv(this.addr,t)}function QM(n,t){n.uniform3uiv(this.addr,t)}function tS(n,t){n.uniform4uiv(this.addr,t)}function eS(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=Ch(Qm):o=jm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function nS(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ng,r[o])}function iS(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=Ch(tg):o=ig;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function sS(n,t,e){let i=this.cache,s=t.length,r=Rh(e,s);hn(i,r)||(n.uniform1iv(this.addr,r),un(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||eg,r[o])}function rS(n){switch(n){case 5126:return kM;case 35664:return HM;case 35665:return GM;case 35666:return VM;case 35674:return WM;case 35675:return XM;case 35676:return qM;case 5124:case 35670:return YM;case 35667:case 35671:return $M;case 35668:case 35672:return ZM;case 35669:case 35673:return JM;case 5125:return KM;case 36294:return jM;case 36295:return QM;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return eS;case 35679:case 36299:case 36307:return nS;case 35680:case 36300:case 36308:case 36293:return iS;case 36289:case 36303:case 36311:case 36292:return sS}}var Pf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zM(e.type)}},Lf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rS(e.type)}},Df=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Rf=/(\w+)(\])?(\[|\.)?/g;function Fm(n,t){n.seq.push(t),n.map[t.id]=t}function oS(n,t,e){let i=n.name,s=i.length;for(Rf.lastIndex=0;;){let r=Rf.exec(i),o=Rf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Fm(e,c===void 0?new Pf(a,n,t):new Lf(a,n,t));break}else{let u=e.map[a];u===void 0&&(u=new Df(a),Fm(e,u)),e=u}}}var go=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);oS(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function Om(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var aS=37297,lS=0;function cS(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var Bm=new ae;function hS(n){xe._getMatrix(Bm,xe.workingColorSpace,n);let t=`mat3( ${Bm.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(n)){case ta:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return te("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function zm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+cS(n.getShaderSource(t),a)}else return r}function uS(n,t){let e=hS(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var fS={[Ra]:"Linear",[Ca]:"Reinhard",[Ia]:"Cineon",[dr]:"ACESFilmic",[La]:"AgX",[Da]:"Neutral",[Pa]:"Custom"};function dS(n,t){let e=fS[t];return e===void 0?(te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Eh=new B;function pS(){xe.getLuminanceCoefficients(Eh);let n=Eh.x.toFixed(4),t=Eh.y.toFixed(4),e=Eh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function gS(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function xS(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Wa(n){return n!==""}function km(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _S=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(n){return n.replace(_S,vS)}function vS(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nf(e)}var yS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gm(n){return n.replace(yS,MS)}function MS(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vm(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var SS={[ur]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function bS(n){return SS[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ES={[ks]:"ENVMAP_MODE_REFRACTION"};function TS(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ES[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wS={[Aa]:"ENVMAP_BLENDING_MULTIPLY",[sm]:"ENVMAP_BLENDING_MIX",[rm]:"ENVMAP_BLENDING_ADD"};function AS(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":wS[n.combine]||"ENVMAP_BLENDING_NONE"}function RS(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=bS(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=TS(e),u=AS(e),f=mS(e),d=gS(r),p=s.createProgram(),v,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(v=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[Vm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?de.tonemapping_pars_fragment:"",e.toneMapping!==Vi?dS("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,uS("linearToOutputTexel",e.outputColorSpace),pS(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=Nf(o),o=km(o,e),o=Hm(o,e),a=Nf(a),a=km(a,e),a=Hm(a,e),o=Gm(o),a=Gm(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",e.glslVersion===vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let M=x+v+o,T=x+m+a,S=Om(s,s.VERTEX_SHADER,M),R=Om(s,s.FRAGMENT_SHADER,T);s.attachShader(p,S),s.attachShader(p,R),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function y(C){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(S)||"",F=s.getShaderInfoLog(R)||"",V=U.trim(),H=W.trim(),L=F.trim(),X=!0,G=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,S,R);else{let Y=zm(s,S,"vertex"),K=zm(s,R,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+V+`
`+Y+`
`+K)}else V!==""?te("WebGLProgram: Program Info Log:",V):(H===""||L==="")&&(G=!1);G&&(C.diagnostics={runnable:X,programLog:V,vertexShader:{log:H,prefix:v},fragmentShader:{log:L,prefix:m}})}s.deleteShader(S),s.deleteShader(R),g=new go(s,p),b=xS(s,p)}let g;this.getUniforms=function(){return g===void 0&&y(this),g};let b;this.getAttributes=function(){return b===void 0&&y(this),b};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(p,aS)),P},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lS++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=R,this}var CS=0,Uf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ff(t),e.set(t,i)),i}},Ff=class{constructor(t){this.id=CS++,this.code=t,this.usedTimes=0}};function IS(n){return n===Hs||n===ka||n===Ha}function PS(n,t,e,i,s,r){let o=new sa,a=new Uf,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(g){return l.add(g),g===0?"uv":`uv${g}`}function p(g,b,P,C,U,W){let F=C.fog,V=U.geometry,H=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,L=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,X=t.get(g.envMap||H,L),G=f[g.type],Y=i.precision;g.precision!==null&&(Y=i.getMaxPrecision(g.precision),Y!==g.precision&&te("WebGLProgram.getParameters:",g.precision,"not supported, using",Y,"instead."));let K=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ot=K!==void 0?K.length:0,pt=0;V.morphAttributes.position!==void 0&&(pt=1),V.morphAttributes.normal!==void 0&&(pt=2),V.morphAttributes.color!==void 0&&(pt=3);let Bt,rt,xt,_t;if(G){let St=qi[G];Bt=St.vertexShader,rt=St.fragmentShader}else{Bt=g.vertexShader,rt=g.fragmentShader;let St=a.getVertexShaderStage(g),Yt=a.getFragmentShaderStage(g);a.update(g,St,Yt),xt=St.id,_t=Yt.id}let Nt=n.getRenderTarget(),Tt=n.state.buffers.depth.getReversed(),Xt=U.isInstancedMesh===!0,we=U.isBatchedMesh===!0,kt=!!g.map,re=!!g.matcap,he=!!X,k=he&&X.isPMREMTexture===!0,Q=!!g.aoMap,J=!!g.lightMap,lt=!!g.bumpMap&&g.wireframe===!1,nt=!!g.normalMap,vt=!!g.displacementMap,mt=!!g.emissiveMap,Dt=!!g.metalnessMap,Ut=!!g.roughnessMap,It=g.anisotropy>0,z=g.clearcoat>0,ee=g.diffuseRoughness>0,Jt=g.dispersion>0,ce=g.retroreflectivity>0,Mt=g.iridescence>0,Pe=g.sheen>0,qt=g.transmission>0,Kt=It&&!!g.anisotropyMap,I=z&&!!g.clearcoatMap,_=z&&!!g.clearcoatNormalMap,A=z&&!!g.clearcoatRoughnessMap,N=ee&&!!g.diffuseRoughnessMap,D=Mt&&!!g.iridescenceMap,Z=Mt&&!!g.iridescenceThicknessMap,j=Pe&&!!g.sheenColorMap,$=Pe&&!!g.sheenRoughnessMap,it=!!g.specularMap,ft=!!g.specularColorMap,Ct=!!g.specularIntensityMap,O=qt&&!!g.transmissionMap,ht=qt&&!!g.thicknessMap,gt=!!g.gradientMap,yt=!!g.alphaMap,wt=g.alphaTest>0,At=!!g.alphaHash,bt=!!g.extensions,at=Vi;g.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(at=n.toneMapping);let Ht=k?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Rt={shaderID:G,shaderType:g.type,shaderName:g.name,vertexShader:Bt,fragmentShader:rt,defines:g.defines,customVertexShaderID:xt,customFragmentShaderID:_t,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Y,batching:we,batchingColor:we&&U._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&U.instanceColor!==null,instancingMorph:Xt&&U.morphTexture!==null,outputColorSpace:Nt===null?n.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:xe.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:kt,matcap:re,envMap:he,envMapMode:he&&X.mapping,envMapPMREM:k,envMapMaxLod:k?Ht.length-1:null,envMapSize:k?Ht[0].width:null,aoMap:Q,lightMap:J,bumpMap:lt,normalMap:nt,displacementMap:vt,emissiveMap:mt,normalMapObjectSpace:nt&&g.normalMapType===lm,normalMapTangentSpace:nt&&g.normalMapType===mo,packedNormalMap:nt&&g.normalMapType===mo&&IS(g.normalMap.format),metalnessMap:Dt,roughnessMap:Ut,anisotropy:It,anisotropyMap:Kt,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:_,clearcoatRoughnessMap:A,diffuseRoughness:ee,diffuseRoughnessMap:N,dispersion:Jt,retroreflection:ce,iridescence:Mt,iridescenceMap:D,iridescenceThicknessMap:Z,sheen:Pe,sheenColorMap:j,sheenRoughnessMap:$,specularMap:it,specularColorMap:ft,specularIntensityMap:Ct,transmission:qt,transmissionMap:O,thicknessMap:ht,gradientMap:gt,opaque:g.transparent===!1&&g.blending===zs&&g.alphaToCoverage===!1,alphaMap:yt,alphaTest:wt,alphaHash:At,combine:g.combine,mapUv:kt&&d(g.map.channel),aoMapUv:Q&&d(g.aoMap.channel),lightMapUv:J&&d(g.lightMap.channel),bumpMapUv:lt&&d(g.bumpMap.channel),normalMapUv:nt&&d(g.normalMap.channel),displacementMapUv:vt&&d(g.displacementMap.channel),emissiveMapUv:mt&&d(g.emissiveMap.channel),metalnessMapUv:Dt&&d(g.metalnessMap.channel),roughnessMapUv:Ut&&d(g.roughnessMap.channel),anisotropyMapUv:Kt&&d(g.anisotropyMap.channel),clearcoatMapUv:I&&d(g.clearcoatMap.channel),clearcoatNormalMapUv:_&&d(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:A&&d(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:N&&d(g.diffuseRoughnessMap.channel),iridescenceMapUv:D&&d(g.iridescenceMap.channel),iridescenceThicknessMapUv:Z&&d(g.iridescenceThicknessMap.channel),sheenColorMapUv:j&&d(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(g.sheenRoughnessMap.channel),specularMapUv:it&&d(g.specularMap.channel),specularColorMapUv:ft&&d(g.specularColorMap.channel),specularIntensityMapUv:Ct&&d(g.specularIntensityMap.channel),transmissionMapUv:O&&d(g.transmissionMap.channel),thicknessMapUv:ht&&d(g.thicknessMap.channel),alphaMapUv:yt&&d(g.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(nt||It),vertexNormals:!!V.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(kt||yt),fog:!!F,useFog:g.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||V.attributes.normal===void 0&&nt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Tt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:pt,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:at,decodeVideoTexture:kt&&g.map.isVideoTexture===!0&&xe.getTransfer(g.map.colorSpace)===Ie,decodeVideoTextureEmissive:mt&&g.emissiveMap.isVideoTexture===!0&&xe.getTransfer(g.emissiveMap.colorSpace)===Ie,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ue,flipSided:g.side===ln,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:bt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&g.extensions.multiDraw===!0||we)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function v(g){let b=[];if(g.shaderID?b.push(g.shaderID):(b.push(g.customVertexShaderID),b.push(g.customFragmentShaderID)),g.defines!==void 0)for(let P in g.defines)b.push(P),b.push(g.defines[P]);return g.isRawShaderMaterial===!1&&(m(b,g),x(b,g)),b.push(g.customProgramCacheKey),b.join()}function m(g,b){g.push(b.precision),g.push(b.outputColorSpace),g.push(b.envMapMode),g.push(b.envMapPMREM),g.push(b.envMapMaxLod),g.push(b.envMapSize),g.push(b.mapUv),g.push(b.alphaMapUv),g.push(b.lightMapUv),g.push(b.aoMapUv),g.push(b.bumpMapUv),g.push(b.normalMapUv),g.push(b.displacementMapUv),g.push(b.emissiveMapUv),g.push(b.metalnessMapUv),g.push(b.roughnessMapUv),g.push(b.anisotropyMapUv),g.push(b.clearcoatMapUv),g.push(b.clearcoatNormalMapUv),g.push(b.clearcoatRoughnessMapUv),g.push(b.diffuseRoughnessMapUv),g.push(b.iridescenceMapUv),g.push(b.iridescenceThicknessMapUv),g.push(b.sheenColorMapUv),g.push(b.sheenRoughnessMapUv),g.push(b.specularMapUv),g.push(b.specularColorMapUv),g.push(b.specularIntensityMapUv),g.push(b.transmissionMapUv),g.push(b.thicknessMapUv),g.push(b.combine),g.push(b.fogExp2),g.push(b.sizeAttenuation),g.push(b.morphTargetsCount),g.push(b.numSunLights),g.push(b.numDirLights),g.push(b.numPointLights),g.push(b.numSpotLights),g.push(b.numSpotLightMaps),g.push(b.numHemiLights),g.push(b.numRectAreaLights),g.push(b.numSunLightShadows),g.push(b.numDirLightShadows),g.push(b.numPointLightShadows),g.push(b.numSpotLightShadows),g.push(b.numSpotLightShadowsWithMaps),g.push(b.numLightProbeGrids),g.push(b.shadowMapType),g.push(b.toneMapping),g.push(b.numClippingPlanes),g.push(b.numClipIntersection),g.push(b.depthPacking)}function x(g,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function M(g){let b=f[g.type],P;if(b){let C=qi[b];P=ds.clone(C.uniforms)}else P=g.uniforms;return P}function T(g,b){let P=h.get(b);return P!==void 0?++P.usedTimes:(P=new RS(n,b,g,s),c.push(P),h.set(b,P)),P}function S(g){if(--g.usedTimes===0){let b=c.indexOf(g);c[b]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function R(g){a.remove(g)}function y(){a.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:T,releaseProgram:S,releaseShaderCache:R,programs:c,dispose:y}}function LS(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function DS(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Wm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,v,m,x){let M=n[t];return M===void 0?(M={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:v,renderOrder:f.renderOrder,z:m,group:x},n[t]=M):(M.id=f.id,M.object=f,M.geometry=d,M.material=p,M.materialVariant=o(f),M.groupOrder=v,M.renderOrder=f.renderOrder,M.z=m,M.group=x),t++,M}function l(f,d,p,v,m,x,M){M.reversedDepth===!0&&(m=-m);let T=a(f,d,p,v,m,x);p.transmission>0?i.push(T):p.transparent===!0?s.push(T):e.push(T)}function c(f,d,p,v,m,x){let M=a(f,d,p,v,m,x);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):e.unshift(M)}function h(f,d){e.length>1&&e.sort(f||DS),i.length>1&&i.sort(d||Wm),s.length>1&&s.sort(d||Wm)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function NS(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new Xm,n.set(i,[o])):s>=r.length?(o=new Xm,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function US(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new B,color:new Et};break;case"SpotLight":e={position:new B,direction:new B,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function FS(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var OS=0;function BS(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zS(n){let t=new US,e=FS(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new Re,o=new Re;function a(c){let h=0,u=0,f=0,d=0,p=0,v=0,m=0,x=0,M=0,T=0,S=0,R=0,y=0,g=0,b=0,P=0;c.sort(BS);for(let U=0,W=c.length;U<W;U++){let F=c[U],V=F.color,H=F.intensity,L=F.distance,X=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Hs?X=F.shadow.map.texture:X=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=V.r*H,u+=V.g*H,f+=V.b*H;else if(F.isSunLight){let G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,K=e.get(F);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=X;let ot=Y.getViewportCount();for(let pt=0;pt<ot;pt++)i.sunShadowMatrix[v+pt]=Y.getMatrix(pt),i.sunShadowCascade[v+pt]=Y._cascadeData[pt];v+=ot,p++}i.sun[d]=G,d++}else if(F.isDirectionalLight){let G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let Y=F.shadow,K=e.get(F);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.directionalShadow[m]=K,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=F.shadow.matrix,R++}i.directional[m]=G,m++}else if(F.isSpotLight){let G=t.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(V).multiplyScalar(H),G.distance=L,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,i.spot[M]=G;let Y=F.shadow;if(F.map&&(i.spotLightMap[b]=F.map,b++,Y.updateMatrices(F),F.castShadow&&P++),i.spotLightMatrix[M]=Y.matrix,F.castShadow){let K=e.get(F);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,i.spotShadow[M]=K,i.spotShadowMap[M]=X,g++}M++}else if(F.isRectAreaLight){let G=t.get(F);G.color.copy(V).multiplyScalar(H),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),i.rectArea[T]=G,T++}else if(F.isPointLight){let G=t.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){let Y=F.shadow,K=e.get(F);K.shadowIntensity=Y.intensity,K.shadowBias=Y.bias,K.shadowNormalBias=Y.normalBias,K.shadowRadius=Y.radius,K.shadowMapSize=Y.mapSize,K.shadowCameraNear=Y.camera.near,K.shadowCameraFar=Y.camera.far,i.pointShadow[x]=K,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=F.shadow.matrix,y++}i.point[x]=G,x++}else if(F.isHemisphereLight){let G=t.get(F);G.skyColor.copy(F.color).multiplyScalar(H),G.groundColor.copy(F.groundColor).multiplyScalar(H),i.hemi[S]=G,S++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let C=i.hash;(C.sunLength!==d||C.directionalLength!==m||C.pointLength!==x||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==S||C.numSunShadows!==p||C.numDirectionalShadows!==R||C.numPointShadows!==y||C.numSpotShadows!==g||C.numSpotMaps!==b)&&(i.sun.length=d,i.directional.length=m,i.spot.length=M,i.rectArea.length=T,i.point.length=x,i.hemi.length=S,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=y,i.pointShadowMap.length=y,i.pointShadowMatrix.length=y,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+b-P,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=P,C.sunLength=d,C.directionalLength=m,C.pointLength=x,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=S,C.numSunShadows=p,C.numDirectionalShadows=R,C.numPointShadows=y,C.numSpotShadows=g,C.numSpotMaps=b,i.version=OS++)}function l(c,h){let u=0,f=0,d=0,p=0,v=0,m=0,x=h.matrixWorldInverse;for(let M=0,T=c.length;M<T;M++){let S=c[M];if(S.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),u++}else if(S.isDirectionalLight){let R=i.directional[f];R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),f++}else if(S.isSpotLight){let R=i.spot[p];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),R.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(x),p++}else if(S.isRectAreaLight){let R=i.rectArea[v];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),o.identity(),r.copy(S.matrixWorld),r.premultiply(x),o.extractRotation(r),R.halfWidth.set(S.width*.5,0,0),R.halfHeight.set(0,S.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(S.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(S.matrixWorld),R.position.applyMatrix4(x),d++}else if(S.isHemisphereLight){let R=i.hemi[m];R.direction.setFromMatrixPosition(S.matrixWorld),R.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function qm(n){let t=new zS(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){i.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function kS(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new qm(n),t.set(s,[a])):r>=o.length?(a=new qm(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var HS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GS=`uniform sampler2D shadow_pass;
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
}`,VS=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],WS=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],Ym=new Re,Va=new B,Cf=new B;function XS(n,t,e){let i=new Ps,s=new ut,r=new ut,o=new Be,a=new bc,l=new Ec,c={},h=e.maxTextureSize,u={[Bs]:ln,[ln]:Bs,[Ue]:Ue},f=new mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:HS,fragmentShader:GS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new fe;p.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new oe(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let x=this.type;this.render=function(y,g,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;this.type===zp&&(te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let P=n.getRenderTarget(),C=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),W=n.state;W.setBlending(cs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let F=x!==this.type;F&&g.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(H=>H.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,H=y.length;V<H;V++){let L=y[V],X=L.shadow;if(X===void 0){te("WebGLShadowMap:",L,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let G=X.getFrameExtents();s.multiply(G),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,X.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(X.camera._reversedDepth=Y,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===fo){if(L.isPointLight){te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new je(s.x,s.y,{format:Hs,type:cn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),X.map.texture.name=L.name+".shadowMap",X.map.depthTexture=new as(s.x,s.y,Dn),X.map.depthTexture.name=L.name+".shadowMapDepth",X.map.depthTexture.format=Oi,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=$e,X.map.depthTexture.magFilter=$e}else L.isPointLight?(X.map=new Xa(s.x),X.map.depthTexture=new la(s.x,Ai)):(X.map=new je(s.x,s.y),X.map.depthTexture=new as(s.x,s.y,Ai)),X.map.depthTexture.name=L.name+".shadowMap",X.map.depthTexture.format=Oi,this.type===ur?(X.map.depthTexture.compareFunction=Y?gf:mf,X.map.depthTexture.minFilter=Pn,X.map.depthTexture.magFilter=Pn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=$e,X.map.depthTexture.magFilter=$e);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let K=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();L.isPointLight!==!0&&X.updateMatrices(L,b);let ot=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:b.layers;for(let pt=0;pt<K;pt++){let Bt=X.getCamera(pt);if(L.isPointLight){let rt=X.camera,xt=X.matrix,_t=L.distance||rt.far;_t!==rt.far&&(rt.far=_t,rt.updateProjectionMatrix()),Va.setFromMatrixPosition(L.matrixWorld),rt.position.copy(Va),Cf.copy(rt.position),Cf.add(VS[pt]),rt.up.copy(WS[pt]),rt.lookAt(Cf),rt.updateMatrixWorld(),xt.makeTranslation(-Va.x,-Va.y,-Va.z),Ym.multiplyMatrices(rt.projectionMatrix,rt.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Ym,rt.coordinateSystem,rt.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)n.setRenderTarget(X.map,pt),n.clear();else{pt===0&&(n.setRenderTarget(X.map),n.clear());let rt=X.getViewport(pt);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),W.viewport(o)}i=X.getFrustum(pt),S(g,b,Bt,L,ot,this.type)}X.isPointLightShadow!==!0&&this.type===fo&&M(X,b),X.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(P,C,U)};function M(y,g){let b=t.update(v);f.defines.VSM_SAMPLES!==y.blurSamples&&(f.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null?y.mapPass=new je(s.x,s.y,{format:Hs,type:cn}):(y.mapPass.width!==y.map.width||y.mapPass.height!==y.map.height)&&y.mapPass.setSize(y.map.width,y.map.height),f.uniforms.shadow_pass.value=y.map.depthTexture,f.uniforms.resolution.value.set(y.map.width,y.map.height),f.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(g,null,b,f,v,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value.set(y.map.width,y.map.height),d.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(g,null,b,d,v,null)}function T(y,g,b,P){let C=null,U=b.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(U!==void 0)C=U;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let W=C.uuid,F=g.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let H=V[F];H===void 0&&(H=C.clone(),V[F]=H,g.addEventListener("dispose",R)),C=H}if(C.visible=g.visible,C.wireframe=g.wireframe,P===fo?C.side=g.shadowSide!==null?g.shadowSide:g.side:C.side=g.shadowSide!==null?g.shadowSide:u[g.side],C.alphaMap=g.alphaMap,C.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,C.map=g.map,C.clipShadows=g.clipShadows,C.clippingPlanes=g.clippingPlanes,C.clipIntersection=g.clipIntersection,C.displacementMap=g.displacementMap,C.displacementScale=g.displacementScale,C.displacementBias=g.displacementBias,C.wireframeLinewidth=g.wireframeLinewidth,C.linewidth=g.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let W=n.properties.get(C);W.light=b}return C}function S(y,g,b,P,C,U){if(y.visible===!1)return;if(y.layers.test(C)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&U===fo)&&(!y.frustumCulled||y.intersectsFrustum(i))){y.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,y.matrixWorld);let V=t.update(y),H=y.material;if(Array.isArray(H)){let L=V.groups;for(let X=0,G=L.length;X<G;X++){let Y=L[X],K=H[Y.materialIndex];if(K&&K.visible){let ot=T(y,K,P,U);y.onBeforeShadow(n,y,g,b,V,ot,Y),n.renderBufferDirect(b,null,V,ot,y,Y),y.onAfterShadow(n,y,g,b,V,ot,Y)}}}else if(H.visible){let L=T(y,H,P,U);y.onBeforeShadow(n,y,g,b,V,L,null),n.renderBufferDirect(b,null,V,L,y,null),y.onAfterShadow(n,y,g,b,V,L,null)}}let F=y.children;for(let V=0,H=F.length;V<H;V++)S(F[V],g,b,P,C,U)}function R(y){y.target.removeEventListener("dispose",R);for(let b in c){let P=c[b],C=y.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function qS(n,t){function e(){let O=!1,ht=new Be,gt=null,yt=new Be(0,0,0,0);return{setMask:function(wt){gt!==wt&&!O&&(n.colorMask(wt,wt,wt,wt),gt=wt)},setLocked:function(wt){O=wt},setClear:function(wt,At,bt,at,Ht){Ht===!0&&(wt*=at,At*=at,bt*=at),ht.set(wt,At,bt,at),yt.equals(ht)===!1&&(n.clearColor(wt,At,bt,at),yt.copy(ht))},reset:function(){O=!1,gt=null,yt.set(-1,0,0,0)}}}function i(){let O=!1,ht=!1,gt=null,yt=null,wt=null;return{setReversed:function(At){if(ht!==At){let bt=t.get("EXT_clip_control");At?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),ht=At;let at=wt;wt=null,this.setClear(at)}},getReversed:function(){return ht},setTest:function(At){At?Tt(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(At){gt!==At&&!O&&(n.depthMask(At),gt=At)},setFunc:function(At){if(ht&&(At=_m[At]),yt!==At){switch(At){case nc:n.depthFunc(n.NEVER);break;case ic:n.depthFunc(n.ALWAYS);break;case sc:n.depthFunc(n.LESS);break;case Yr:n.depthFunc(n.LEQUAL);break;case rc:n.depthFunc(n.EQUAL);break;case oc:n.depthFunc(n.GEQUAL);break;case ac:n.depthFunc(n.GREATER);break;case lc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=At}},setLocked:function(At){O=At},setClear:function(At){wt!==At&&(wt=At,ht&&(At=1-At),n.clearDepth(At))},reset:function(){O=!1,gt=null,yt=null,wt=null,ht=!1}}}function s(){let O=!1,ht=null,gt=null,yt=null,wt=null,At=null,bt=null,at=null,Ht=null;return{setTest:function(Rt){O||(Rt?Tt(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function(Rt){ht!==Rt&&!O&&(n.stencilMask(Rt),ht=Rt)},setFunc:function(Rt,St,Yt){(gt!==Rt||yt!==St||wt!==Yt)&&(n.stencilFunc(Rt,St,Yt),gt=Rt,yt=St,wt=Yt)},setOp:function(Rt,St,Yt){(At!==Rt||bt!==St||at!==Yt)&&(n.stencilOp(Rt,St,Yt),At=Rt,bt=St,at=Yt)},setLocked:function(Rt){O=Rt},setClear:function(Rt){Ht!==Rt&&(n.clearStencil(Rt),Ht=Rt)},reset:function(){O=!1,ht=null,gt=null,yt=null,wt=null,At=null,bt=null,at=null,Ht=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],v=null,m=!1,x=null,M=null,T=null,S=null,R=null,y=null,g=null,b=new Et(0,0,0),P=0,C=!1,U=null,W=null,F=null,V=null,H=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,G=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(Y)[1]),X=G>=1):Y.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),X=G>=2);let K=null,ot={},pt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),rt=new Be().fromArray(pt),xt=new Be().fromArray(Bt);function _t(O,ht,gt,yt){let wt=new Uint8Array(4),At=n.createTexture();n.bindTexture(O,At),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<gt;bt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(ht,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,wt):n.texImage2D(ht+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,wt);return At}let Nt={};Nt[n.TEXTURE_2D]=_t(n.TEXTURE_2D,n.TEXTURE_2D,1),Nt[n.TEXTURE_CUBE_MAP]=_t(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[n.TEXTURE_2D_ARRAY]=_t(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Nt[n.TEXTURE_3D]=_t(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Tt(n.DEPTH_TEST),o.setFunc(Yr),nt(!1),vt(ef),Tt(n.CULL_FACE),J(cs);function Tt(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Xt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function we(O,ht){return O===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ht&&f[n.READ_FRAMEBUFFER]===ht?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ht),f[n.DRAW_FRAMEBUFFER]=ht,f[n.READ_FRAMEBUFFER]=ht,!0):f[O]===ht?!1:(n.bindFramebuffer(O,ht),f[O]=ht,!0)}function kt(O){return O===n.FRAMEBUFFER&&(O=n.DRAW_FRAMEBUFFER),f[O]||null}function re(O,ht){let gt=p,yt=!1;if(O){gt=d.get(ht),gt===void 0&&(gt=[],d.set(ht,gt));let wt=O.textures;if(gt.length!==wt.length||gt[0]!==n.COLOR_ATTACHMENT0){for(let At=0,bt=wt.length;At<bt;At++)gt[At]=n.COLOR_ATTACHMENT0+At;gt.length=wt.length,yt=!0}}else gt[0]!==n.BACK&&(gt[0]=n.BACK,yt=!0);yt&&n.drawBuffers(gt)}function he(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let k={[fr]:n.FUNC_ADD,[Hp]:n.FUNC_SUBTRACT,[Gp]:n.FUNC_REVERSE_SUBTRACT};k[Vp]=n.MIN,k[Wp]=n.MAX;let Q={[Xp]:n.ZERO,[qp]:n.ONE,[Yp]:n.SRC_COLOR,[rf]:n.SRC_ALPHA,[Qp]:n.SRC_ALPHA_SATURATE,[Kp]:n.DST_COLOR,[Zp]:n.DST_ALPHA,[$p]:n.ONE_MINUS_SRC_COLOR,[of]:n.ONE_MINUS_SRC_ALPHA,[jp]:n.ONE_MINUS_DST_COLOR,[Jp]:n.ONE_MINUS_DST_ALPHA,[tm]:n.CONSTANT_COLOR,[em]:n.ONE_MINUS_CONSTANT_COLOR,[nm]:n.CONSTANT_ALPHA,[im]:n.ONE_MINUS_CONSTANT_ALPHA};function J(O,ht,gt,yt,wt,At,bt,at,Ht,Rt){if(O===cs){m===!0&&(Xt(n.BLEND),m=!1);return}if(m===!1&&(Tt(n.BLEND),m=!0),O!==kp){if(O!==x||Rt!==C){if((M!==fr||R!==fr)&&(n.blendEquation(n.FUNC_ADD),M=fr,R=fr),Rt)switch(O){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFunc(n.ONE,n.ONE);break;case nf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case nf:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sf:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}T=null,S=null,y=null,g=null,b.set(0,0,0),P=0,x=O,C=Rt}return}wt=wt||ht,At=At||gt,bt=bt||yt,(ht!==M||wt!==R)&&(n.blendEquationSeparate(k[ht],k[wt]),M=ht,R=wt),(gt!==T||yt!==S||At!==y||bt!==g)&&(n.blendFuncSeparate(Q[gt],Q[yt],Q[At],Q[bt]),T=gt,S=yt,y=At,g=bt),(at.equals(b)===!1||Ht!==P)&&(n.blendColor(at.r,at.g,at.b,Ht),b.copy(at),P=Ht),x=O,C=!1}function lt(O,ht){O.side===Ue?Xt(n.CULL_FACE):Tt(n.CULL_FACE);let gt=O.side===ln;ht&&(gt=!gt),nt(gt),O.blending===zs&&O.transparent===!1?J(cs):J(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let yt=O.stencilWrite;a.setTest(yt),yt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Dt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Tt(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(O){U!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),U=O)}function vt(O){O!==Op?(Tt(n.CULL_FACE),O!==W&&(O===ef?n.cullFace(n.BACK):O===Bp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),W=O}function mt(O){O!==F&&(X&&n.lineWidth(O),F=O)}function Dt(O,ht,gt){O?(Tt(n.POLYGON_OFFSET_FILL),(V!==ht||H!==gt)&&(V=ht,H=gt,o.getReversed()&&(ht=-ht,gt=-gt),n.polygonOffset(ht,gt))):Xt(n.POLYGON_OFFSET_FILL)}function Ut(O){O?Tt(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function It(O){O===void 0&&(O=n.TEXTURE0+L-1),K!==O&&(n.activeTexture(O),K=O)}function z(O,ht,gt){gt===void 0&&(K===null?gt=n.TEXTURE0+L-1:gt=K);let yt=ot[gt];yt===void 0&&(yt={type:void 0,texture:void 0},ot[gt]=yt),(yt.type!==O||yt.texture!==ht)&&(K!==gt&&(n.activeTexture(gt),K=gt),n.bindTexture(O,ht||Nt[O]),yt.type=O,yt.texture=ht)}function ee(){let O=ot[K];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Jt(){try{n.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function ce(){try{n.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Mt(){try{n.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Pe(){try{n.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function qt(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Kt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function I(){try{n.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function _(){try{n.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function A(){try{n.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function N(){try{n.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function D(O){return u[O]!==void 0?u[O]:n.getParameter(O)}function Z(O,ht){u[O]!==ht&&(n.pixelStorei(O,ht),u[O]=ht)}function j(O){rt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),rt.copy(O))}function $(O){xt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),xt.copy(O))}function it(O,ht){let gt=c.get(ht);gt===void 0&&(gt=new WeakMap,c.set(ht,gt));let yt=gt.get(O);yt===void 0&&(yt=n.getUniformBlockIndex(ht,O.name),n.uniformBlockBinding(ht,yt,yt),gt.set(O,yt))}function ft(O,ht,gt){let wt=c.get(ht).get(O);l[wt]!==gt&&(n.bindBufferBase(n.UNIFORM_BUFFER,wt,gt),l[wt]=gt)}function Ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},K=null,ot={},f={},l={},d=new WeakMap,p=[],v=null,m=!1,x=null,M=null,T=null,S=null,R=null,y=null,g=null,b=new Et(0,0,0),P=0,C=!1,U=null,W=null,F=null,V=null,H=null,rt.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Tt,disable:Xt,bindFramebuffer:we,getBoundFramebuffer:kt,drawBuffers:re,useProgram:he,setBlending:J,setMaterial:lt,setFlipSided:nt,setCullFace:vt,setLineWidth:mt,setPolygonOffset:Dt,setScissorTest:Ut,activeTexture:It,bindTexture:z,unbindTexture:ee,compressedTexImage2D:Jt,compressedTexImage3D:ce,texImage2D:A,texImage3D:N,pixelStorei:Z,getParameter:D,updateUBOMapping:it,uniformBlockBinding:ft,texStorage2D:I,texStorage3D:_,texSubImage2D:Mt,texSubImage3D:Pe,compressedTexSubImage2D:qt,compressedTexSubImage3D:Kt,scissor:j,viewport:$,reset:Ct}}function YS(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,v=new FinalizationRegistry(I=>p.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,_){return m?new OffscreenCanvas(I,_):ea("canvas")}function M(I,_,A){let N=1,D=Kt(I);if((D.width>A||D.height>A)&&(N=A/Math.max(D.width,D.height)),N<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let Z=Math.floor(N*D.width),j=Math.floor(N*D.height);f===void 0&&(f=x(Z,j));let $=_?x(Z,j):f;return $.width=Z,$.height=j,$.getContext("2d").drawImage(I,0,0,Z,j),te("WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+Z+"x"+j+")."),$}else return"data"in I&&te("WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),I;return I}function T(I){return I.type===Dn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function S(I){n.generateMipmap(I)}function R(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,_,A,N,D,Z=!1){if(I!==null){if(n[I]!==void 0)return n[I];te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let j;N&&(j=t.get("EXT_texture_norm16"),j||te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===n.RED&&(A===n.FLOAT&&($=n.R32F),A===n.HALF_FLOAT&&($=n.R16F),A===n.UNSIGNED_BYTE&&($=n.R8),A===n.UNSIGNED_SHORT&&j&&($=j.R16_EXT),A===n.SHORT&&j&&($=j.R16_SNORM_EXT)),_===n.RED_INTEGER&&(A===n.UNSIGNED_BYTE&&($=n.R8UI),A===n.UNSIGNED_SHORT&&($=n.R16UI),A===n.UNSIGNED_INT&&($=n.R32UI),A===n.BYTE&&($=n.R8I),A===n.SHORT&&($=n.R16I),A===n.INT&&($=n.R32I)),_===n.RG&&(A===n.FLOAT&&($=n.RG32F),A===n.HALF_FLOAT&&($=n.RG16F),A===n.UNSIGNED_BYTE&&($=n.RG8),A===n.UNSIGNED_SHORT&&j&&($=j.RG16_EXT),A===n.SHORT&&j&&($=j.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(A===n.UNSIGNED_BYTE&&($=n.RG8UI),A===n.UNSIGNED_SHORT&&($=n.RG16UI),A===n.UNSIGNED_INT&&($=n.RG32UI),A===n.BYTE&&($=n.RG8I),A===n.SHORT&&($=n.RG16I),A===n.INT&&($=n.RG32I)),_===n.RGB_INTEGER&&(A===n.UNSIGNED_BYTE&&($=n.RGB8UI),A===n.UNSIGNED_SHORT&&($=n.RGB16UI),A===n.UNSIGNED_INT&&($=n.RGB32UI),A===n.BYTE&&($=n.RGB8I),A===n.SHORT&&($=n.RGB16I),A===n.INT&&($=n.RGB32I)),_===n.RGBA_INTEGER&&(A===n.UNSIGNED_BYTE&&($=n.RGBA8UI),A===n.UNSIGNED_SHORT&&($=n.RGBA16UI),A===n.UNSIGNED_INT&&($=n.RGBA32UI),A===n.BYTE&&($=n.RGBA8I),A===n.SHORT&&($=n.RGBA16I),A===n.INT&&($=n.RGBA32I)),_===n.RGB&&(A===n.UNSIGNED_SHORT&&j&&($=j.RGB16_EXT),A===n.SHORT&&j&&($=j.RGB16_SNORM_EXT),A===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),A===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),_===n.RGBA){let it=Z?ta:xe.getTransfer(D);A===n.FLOAT&&($=n.RGBA32F),A===n.HALF_FLOAT&&($=n.RGBA16F),A===n.UNSIGNED_BYTE&&($=it===Ie?n.SRGB8_ALPHA8:n.RGBA8),A===n.UNSIGNED_SHORT&&j&&($=j.RGBA16_EXT),A===n.SHORT&&j&&($=j.RGBA16_SNORM_EXT),A===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),A===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(I,_){let A;return I?_===null||_===Ai||_===mr?A=n.DEPTH24_STENCIL8:_===Dn?A=n.DEPTH32F_STENCIL8:_===po&&(A=n.DEPTH24_STENCIL8,te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ai||_===mr?A=n.DEPTH_COMPONENT24:_===Dn?A=n.DEPTH_COMPONENT32F:_===po&&(A=n.DEPTH_COMPONENT16),A}function b(I,_){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==$e&&I.minFilter!==Pn?Math.log2(Math.max(_.width,_.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?_.mipmaps.length:1}function P(I){let _=new WeakRef(I);i.get(I).__ref=_,p.add(_),v.register(I,_,_)}function C(I){let _=i.get(I).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function U(I){F(I.target)}function W(I){V(I.target)}function F(I){I.removeEventListener("dispose",U),C(I),L(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function V(I){I.removeEventListener("dispose",W),C(I),G(I)}function H(){for(let I of p){let _=I.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):F(_))}p.clear(),u.clear()}function L(I){let _=i.get(I);if(_.__webglInit===void 0)return;let A=I.source,N=d.get(A);if(N){let D=N[_.__cacheKey];D.usedTimes--,D.usedTimes===0&&X(I),Object.keys(N).length===0&&d.delete(A)}i.remove(I)}function X(I){let _=i.get(I);n.deleteTexture(_.__webglTexture);let A=I.source,N=d.get(A);delete N[_.__cacheKey],o.memory.textures--}function G(I){let _=i.get(I);_.__depthDisposeCallback&&_.__depthDisposeCallback();let A=I.depthTexture;if(A&&A.renderTarget===I&&F(A),I.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(_.__webglFramebuffer[D]))for(let Z=0;Z<_.__webglFramebuffer[D].length;Z++)n.deleteFramebuffer(_.__webglFramebuffer[D][Z]);else n.deleteFramebuffer(_.__webglFramebuffer[D]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[D])}else{if(Array.isArray(_.__webglFramebuffer))for(let D=0;D<_.__webglFramebuffer.length;D++)n.deleteFramebuffer(_.__webglFramebuffer[D]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let D=0;D<_.__webglColorRenderbuffer.length;D++)_.__webglColorRenderbuffer[D]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[D]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let N=I.textures;for(let D=0,Z=N.length;D<Z;D++){let j=i.get(N[D]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(N[D])}i.remove(I)}let Y=0;function K(){Y=0}function ot(){return Y}function pt(I){Y=I}function Bt(){let I=Y;return I>=s.maxTextures&&te("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,I}function rt(I){let _=[];return _.push(I.wrapS),_.push(I.wrapT),_.push(I.wrapR||0),_.push(I.magFilter),_.push(I.minFilter),_.push(I.anisotropy),_.push(I.internalFormat),_.push(I.format),_.push(I.type),_.push(I.generateMipmaps),_.push(I.mipmapsAutoUpdate),_.push(I.premultiplyAlpha),_.push(I.flipY),_.push(I.unpackAlignment),_.push(I.colorSpace),_.join()}function xt(I,_){let A=i.get(I);if(I.isVideoTexture&&Pe(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&A.__version!==I.version){let N=I.image;if(N===null)te("WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)te("WebGLRenderer: Texture marked for update but image is incomplete");else{J(A,I,_);return}}else I.isExternalTexture&&(A.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,A.__webglTexture,n.TEXTURE0+_)}function _t(I,_){let A=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&A.__version!==I.version){J(A,I,_);return}else I.isExternalTexture&&(A.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,A.__webglTexture,n.TEXTURE0+_)}function Nt(I,_){let A=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&A.__version!==I.version){J(A,I,_);return}e.bindTexture(n.TEXTURE_3D,A.__webglTexture,n.TEXTURE0+_)}function Tt(I,_){let A=i.get(I);if(I.version>0&&A.__version!==I.version){lt(A,I,_);return}e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+_)}let Xt={[Is]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[cc]:n.MIRRORED_REPEAT},we={[$e]:n.NEAREST,[Oc]:n.NEAREST_MIPMAP_NEAREST,[lf]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[om]:n.LINEAR_MIPMAP_NEAREST,[pr]:n.LINEAR_MIPMAP_LINEAR},kt={[hm]:n.NEVER,[xf]:n.ALWAYS,[um]:n.LESS,[mf]:n.LEQUAL,[fm]:n.EQUAL,[gf]:n.GEQUAL,[dm]:n.GREATER,[pm]:n.NOTEQUAL};function re(I,_){let A=_.magFilter,N=_.minFilter;if(_.type===Dn&&_.format!==Oi&&_.format!==Wi&&t.has("OES_texture_float_linear")===!1&&((A!==$e||N!==$e&&N!==Oc)&&oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),A=$e,N=N!==$e&&N!==Pn&&_.mipmaps.length>0?Oc:$e),n.texParameteri(I,n.TEXTURE_WRAP_S,Xt[_.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,Xt[_.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,Xt[_.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,we[A]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,we[N]),_.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,kt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===$e||_.minFilter!==lf&&_.minFilter!==pr||_.type===Dn&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function he(I,_){let A=!1;I.__webglInit===void 0&&(I.__webglInit=!0,_.addEventListener("dispose",U),P(_));let N=_.source,D=d.get(N);D===void 0&&(D={},d.set(N,D));let Z=rt(_);if(Z!==I.__cacheKey){D[Z]===void 0&&(D[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,A=!0),D[Z].usedTimes++;let j=D[I.__cacheKey];j!==void 0&&(D[I.__cacheKey].usedTimes--,j.usedTimes===0&&X(_)),I.__cacheKey=Z,I.__webglTexture=D[Z].texture}return A}function k(I,_,A){return Math.floor(Math.floor(I/A)/_)}function Q(I,_,A,N){let Z=I.updateRanges;if(Z.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,A,N,_.data);else{Z.sort((Ct,O)=>Ct.start-O.start);let j=0;for(let Ct=1;Ct<Z.length;Ct++){let O=Z[j],ht=Z[Ct],gt=O.start+O.count,yt=k(ht.start,_.width,4),wt=k(O.start,_.width,4);ht.start<=gt+1&&yt===wt&&k(ht.start+ht.count-1,_.width,4)===yt?O.count=Math.max(O.count,ht.start+ht.count-O.start):(++j,Z[j]=ht)}Z.length=j+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),ft=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let Ct=0,O=Z.length;Ct<O;Ct++){let ht=Z[Ct],gt=Math.floor(ht.start/4),yt=Math.ceil(ht.count/4),wt=gt%_.width,At=Math.floor(gt/_.width),bt=yt,at=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),e.pixelStorei(n.UNPACK_SKIP_ROWS,At),e.texSubImage2D(n.TEXTURE_2D,0,wt,At,bt,at,A,N,_.data)}I.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,ft)}}function J(I,_,A){let N=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(N=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(N=n.TEXTURE_3D);let D=he(I,_),Z=_.source;e.bindTexture(N,I.__webglTexture,n.TEXTURE0+A);let j=i.get(Z);if(Z.version!==j.__version||D===!0){if(e.activeTexture(n.TEXTURE0+A),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let at=xe.getPrimaries(xe.workingColorSpace),Ht=_.colorSpace===us?null:xe.getPrimaries(_.colorSpace),Rt=_.colorSpace===us||at===Ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let it=M(_.image,!1,s.maxTextureSize);it=qt(_,it);let ft=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),O=y(_.internalFormat,ft,Ct,_.normalized,_.colorSpace,_.isVideoTexture);re(N,_);let ht,gt=_.mipmaps,yt=_.isVideoTexture!==!0,wt=j.__version===void 0||D===!0,At=Z.dataReady,bt=b(_,it);if(_.isDepthTexture)O=g(_.format===Wi,_.type),wt&&(yt?e.texStorage2D(n.TEXTURE_2D,1,O,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,ft,Ct,null));else if(_.isDataTexture)if(gt.length>0){yt&&wt&&e.texStorage2D(n.TEXTURE_2D,bt,O,gt[0].width,gt[0].height);for(let at=0,Ht=gt.length;at<Ht;at++)ht=gt[at],yt?At&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ht.width,ht.height,ft,Ct,ht.data):e.texImage2D(n.TEXTURE_2D,at,O,ht.width,ht.height,0,ft,Ct,ht.data);_.generateMipmaps=!1}else yt?(wt&&e.texStorage2D(n.TEXTURE_2D,bt,O,it.width,it.height),At&&Q(_,it,ft,Ct)):e.texImage2D(n.TEXTURE_2D,0,O,it.width,it.height,0,ft,Ct,it.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){yt&&wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,O,gt[0].width,gt[0].height,it.depth);for(let at=0,Ht=gt.length;at<Ht;at++)if(ht=gt[at],_.format!==Ri)if(ft!==null)if(yt){if(At)if(_.layerUpdates.size>0){let Rt=Af(ht.width,ht.height,_.format,_.type);for(let St of _.layerUpdates){let Yt=ht.data.subarray(St*Rt/ht.data.BYTES_PER_ELEMENT,(St+1)*Rt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,St,ht.width,ht.height,1,ft,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,ht.width,ht.height,it.depth,ft,ht.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,at,O,ht.width,ht.height,it.depth,0,ht.data,0,0);else te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?At&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,at,0,0,0,ht.width,ht.height,it.depth,ft,Ct,ht.data):e.texImage3D(n.TEXTURE_2D_ARRAY,at,O,ht.width,ht.height,it.depth,0,ft,Ct,ht.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{yt&&wt&&e.texStorage2D(n.TEXTURE_2D,bt,O,gt[0].width,gt[0].height);for(let at=0,Ht=gt.length;at<Ht;at++)ht=gt[at],_.format!==Ri?ft!==null?yt?At&&e.compressedTexSubImage2D(n.TEXTURE_2D,at,0,0,ht.width,ht.height,ft,ht.data):e.compressedTexImage2D(n.TEXTURE_2D,at,O,ht.width,ht.height,0,ht.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?At&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ht.width,ht.height,ft,Ct,ht.data):e.texImage2D(n.TEXTURE_2D,at,O,ht.width,ht.height,0,ft,Ct,ht.data)}else if(_.isDataArrayTexture)if(yt){if(wt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,O,it.width,it.height,it.depth),At)if(_.layerUpdates.size>0){let at=Af(it.width,it.height,_.format,_.type);for(let Ht of _.layerUpdates){let Rt=it.data.subarray(Ht*at/it.data.BYTES_PER_ELEMENT,(Ht+1)*at/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ht,it.width,it.height,1,ft,Ct,Rt)}_.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,ft,Ct,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,O,it.width,it.height,it.depth,0,ft,Ct,it.data);else if(_.isData3DTexture)yt?(wt&&e.texStorage3D(n.TEXTURE_3D,bt,O,it.width,it.height,it.depth),At&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,ft,Ct,it.data)):e.texImage3D(n.TEXTURE_3D,0,O,it.width,it.height,it.depth,0,ft,Ct,it.data);else if(_.isFramebufferTexture){if(wt)if(yt)e.texStorage2D(n.TEXTURE_2D,bt,O,it.width,it.height);else{let at=it.width,Ht=it.height;for(let Rt=0;Rt<bt;Rt++)e.texImage2D(n.TEXTURE_2D,Rt,O,at,Ht,0,ft,Ct,null),at>>=1,Ht>>=1}}else if(_.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let at=n.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),it.hasAttribute("drawable")||it.setAttribute("drawable",""),it.parentNode!==at){at.appendChild(it),u.add(_),at.onpaint=Yt=>{let ve=Yt.changedElements;for(let Qe of u)ve.includes(Qe.image)&&(Qe.needsUpdate=!0)},at.requestPaint();return}let Ht;try{Ht=at.getElementImageDefaultSize(it)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;at.requestPaint();return}let Rt=Math.ceil(Ht.width),St=Math.ceil(Ht.height);if(Rt===0||St===0)return;(wt||I.__width!==Rt||I.__height!==St)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Rt,St,0,n.RGBA,n.UNSIGNED_BYTE,null),I.__width=Rt,I.__height=St),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,it,{width:Rt,height:St}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(gt.length>0){if(yt&&wt){let at=Kt(gt[0]);e.texStorage2D(n.TEXTURE_2D,bt,O,at.width,at.height)}for(let at=0,Ht=gt.length;at<Ht;at++)ht=gt[at],yt?At&&e.texSubImage2D(n.TEXTURE_2D,at,0,0,ft,Ct,ht):e.texImage2D(n.TEXTURE_2D,at,O,ft,Ct,ht);_.generateMipmaps=!1}else if(yt){if(wt){let at=Kt(it);e.texStorage2D(n.TEXTURE_2D,bt,O,at.width,at.height)}At&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft,Ct,it)}else e.texImage2D(n.TEXTURE_2D,0,O,ft,Ct,it);T(_)&&_.mipmapsAutoUpdate===!0&&S(N),j.__version=Z.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function lt(I,_,A){if(_.image.length!==6)return;let N=he(I,_),D=_.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+A);let Z=i.get(D);if(D.version!==Z.__version||N===!0){e.activeTexture(n.TEXTURE0+A);let j=xe.getPrimaries(xe.workingColorSpace),$=_.colorSpace===us?null:xe.getPrimaries(_.colorSpace),it=_.colorSpace===us||j===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let ft=_.isCompressedTexture||_.image[0].isCompressedTexture,Ct=_.image[0]&&_.image[0].isDataTexture,O=[];for(let St=0;St<6;St++)!ft&&!Ct?O[St]=M(_.image[St],!0,s.maxCubemapSize):O[St]=Ct?_.image[St].image:_.image[St],O[St]=qt(_,O[St]);let ht=O[0],gt=r.convert(_.format,_.colorSpace),yt=r.convert(_.type),wt=y(_.internalFormat,gt,yt,_.normalized,_.colorSpace),At=_.isVideoTexture!==!0,bt=Z.__version===void 0||N===!0,at=D.dataReady,Ht=b(_,ht);re(n.TEXTURE_CUBE_MAP,_);let Rt;if(_.isDepthTexture){if(wt=g(_.format===Wi,_.type),bt)if(At)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,wt,ht.width,ht.height);else for(let St=0;St<6;St++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,ht.width,ht.height,0,gt,yt,null)}else if(ft){At&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,wt,ht.width,ht.height);for(let St=0;St<6;St++){Rt=O[St].mipmaps;for(let Yt=0;Yt<Rt.length;Yt++){let ve=Rt[Yt];_.format!==Ri?gt!==null?At?at&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,ve.width,ve.height,gt,ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,wt,ve.width,ve.height,0,ve.data):te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,0,0,ve.width,ve.height,gt,yt,ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt,wt,ve.width,ve.height,0,gt,yt,ve.data)}}}else{if(Rt=_.mipmaps,At&&bt){Rt.length>0&&Ht++;let St=Kt(O[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ht,wt,St.width,St.height)}for(let St=0;St<6;St++)if(Ct){At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,O[St].width,O[St].height,gt,yt,O[St].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,O[St].width,O[St].height,0,gt,yt,O[St].data);for(let Yt=0;Yt<Rt.length;Yt++){let Qe=Rt[Yt].image[St].image;At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,Qe.width,Qe.height,gt,yt,Qe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,wt,Qe.width,Qe.height,0,gt,yt,Qe.data)}}else{At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,gt,yt,O[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,wt,gt,yt,O[St]);for(let Yt=0;Yt<Rt.length;Yt++){let ve=Rt[Yt];At?at&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,0,0,gt,yt,ve.image[St]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+St,Yt+1,wt,gt,yt,ve.image[St])}}}T(_)&&_.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),Z.__version=D.version,_.onUpdate&&_.onUpdate(_)}I.__version=_.version}function nt(I,_,A,N,D,Z){let j=r.convert(A.format,A.colorSpace),$=r.convert(A.type),it=y(A.internalFormat,j,$,A.normalized,A.colorSpace),ft=i.get(_),Ct=i.get(A);if(Ct.__renderTarget=_,!ft.__hasExternalTextures){let O=Math.max(1,_.width>>Z),ht=Math.max(1,_.height>>Z);D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?e.texImage3D(D,Z,it,O,ht,_.depth,0,j,$,null):e.texImage2D(D,Z,it,O,ht,0,j,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),Mt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,N,D,Ct.__webglTexture,0,ce(_)):(D===n.TEXTURE_2D||D>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,N,D,Ct.__webglTexture,Z),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(I,_,A){if(n.bindRenderbuffer(n.RENDERBUFFER,I),_.depthBuffer){let N=_.depthTexture,D=N&&N.isDepthTexture?N.type:null,Z=g(_.stencilBuffer,D),j=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Mt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(_),Z,_.width,_.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(_),Z,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,Z,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,I)}else{let N=_.textures;for(let D=0;D<N.length;D++){let Z=N[D],j=r.convert(Z.format,Z.colorSpace),$=r.convert(Z.type),it=y(Z.internalFormat,j,$,Z.normalized,Z.colorSpace);Mt(_)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce(_),it,_.width,_.height):A?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce(_),it,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,it,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function mt(I,_,A){let N=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let D=i.get(_.depthTexture);D.__renderTarget=_;let Z=N?_.depthTexture.image[0]:_.depthTexture.image;(!D.__webglTexture||Z.width!==_.width||Z.height!==_.height)&&(Z.width=_.width,Z.height=_.height,_.depthTexture.needsUpdate=!0),N?Tt(_.depthTexture,0):xt(_.depthTexture,0);let j=D.__webglTexture,$=ce(_),it=N?n.TEXTURE_CUBE_MAP_POSITIVE_X+A:n.TEXTURE_2D,ft=_.depthTexture.format===Wi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===Oi)Mt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,it,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ft,it,j,0);else if(_.depthTexture.format===Wi)Mt(_)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ft,it,j,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,ft,it,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Dt(I){let _=i.get(I),A=I.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==I.depthTexture){let N=I.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),N){let D=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,N.removeEventListener("dispose",D)};N.addEventListener("dispose",D),_.__depthDisposeCallback=D}_.__boundDepthTexture=N}if(I.depthTexture&&!_.__autoAllocateDepthBuffer)if(A)for(let N=0;N<6;N++)mt(_.__webglFramebuffer[N],I,N);else I.texture.mipmaps.length>0?mt(_.__webglFramebuffer[0],I,0):mt(_.__webglFramebuffer,I,0);else if(A){_.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[N]),_.__webglDepthbuffer[N]===void 0)_.__webglDepthbuffer[N]=n.createRenderbuffer(),vt(_.__webglDepthbuffer[N],I,!1);else{let D=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[N];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,Z)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),vt(_.__webglDepthbuffer,I,!1);else{let D=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,D,n.RENDERBUFFER,Z)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(I,_,A){let N=i.get(I);_!==void 0&&nt(N.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),A!==void 0&&Dt(I)}function It(I){let _=I.texture,A=i.get(I),N=i.get(_);I.addEventListener("dispose",W),P(I);let D=I.textures,Z=I.isWebGLCubeRenderTarget===!0,j=D.length>1;if(j||(N.__webglTexture===void 0&&(N.__webglTexture=n.createTexture()),N.__version=_.version,o.memory.textures++),Z){A.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){A.__webglFramebuffer[$]=[];for(let it=0;it<_.mipmaps.length;it++)A.__webglFramebuffer[$][it]=n.createFramebuffer()}else A.__webglFramebuffer[$]=n.createFramebuffer()}else{if(_.mipmaps.length>0){A.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)A.__webglFramebuffer[$]=n.createFramebuffer()}else A.__webglFramebuffer=n.createFramebuffer();if(j)for(let $=0,it=D.length;$<it;$++){let ft=i.get(D[$]);ft.__webglTexture===void 0&&(ft.__webglTexture=n.createTexture(),o.memory.textures++)}if(I.samples>0&&Mt(I)===!1){A.__webglMultisampledFramebuffer=n.createFramebuffer(),A.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,A.__webglMultisampledFramebuffer);for(let $=0;$<D.length;$++){let it=D[$];A.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,A.__webglColorRenderbuffer[$]);let ft=r.convert(it.format,it.colorSpace),Ct=r.convert(it.type),O=y(it.internalFormat,ft,Ct,it.normalized,it.colorSpace,I.isXRRenderTarget===!0),ht=ce(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,O,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,A.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(A.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(A.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture),re(n.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)nt(A.__webglFramebuffer[$][it],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,it);else nt(A.__webglFramebuffer[$],I,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(_)?S(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(j){for(let $=0,it=D.length;$<it;$++){let ft=D[$],Ct=i.get(ft),O=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(O=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(O,Ct.__webglTexture),re(O,ft),nt(A.__webglFramebuffer,I,ft,n.COLOR_ATTACHMENT0+$,O,0),T(ft)&&S(O)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&($=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,N.__webglTexture),re($,_),_.mipmaps.length>0)for(let it=0;it<_.mipmaps.length;it++)nt(A.__webglFramebuffer[it],I,_,n.COLOR_ATTACHMENT0,$,it);else nt(A.__webglFramebuffer,I,_,n.COLOR_ATTACHMENT0,$,0);T(_)?S($):_.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Dt(I)}function z(I){let _=I.textures;for(let A=0,N=_.length;A<N;A++){let D=_[A];if(T(D)&&D.mipmapsAutoUpdate===!0){let Z=R(I),j=i.get(D).__webglTexture;e.bindTexture(Z,j),S(Z),e.unbindTexture()}}}let ee=[];function Jt(I){if(I.samples>0){if(Mt(I)===!1){let _=I.textures,A=I.width,N=I.height,D=n.COLOR_BUFFER_BIT,Z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=i.get(I),$=_.length>1;if($)for(let ft=0;ft<_.length;ft++)e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let ft=0;ft<_.length;ft++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(D|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(D|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,j.__webglColorRenderbuffer[ft]);let Ct=i.get(_[ft]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ct,0)}n.blitFramebuffer(0,0,A,N,0,0,A,N,D,n.NEAREST),l===!0&&(ee.length=0,ee.push(n.COLOR_ATTACHMENT0+ft),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&ee.push(Z),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ee))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let ft=0;ft<_.length;ft++){e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,j.__webglColorRenderbuffer[ft]);let Ct=i.get(_[ft]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,Ct,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let _=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function ce(I){return Math.min(s.maxSamples,I.samples)}function Mt(I){let _=i.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Pe(I){let _=o.render.frame;h.get(I)!==_&&(h.set(I,_),I.update())}function qt(I,_){let A=I.colorSpace,N=I.format,D=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||A!==Qo&&A!==us&&(xe.getTransfer(A)===Ie?(N!==Ri||D!==Vn)&&te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",A)),_}function Kt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=K,this.getTextureUnits=ot,this.setTextureUnits=pt,this.setTexture2D=xt,this.setTexture2DArray=_t,this.setTexture3D=Nt,this.setTextureCube=Tt,this.rebindTextures=Ut,this.setupRenderTarget=It,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Jt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Mt,this.dispose=H}function $S(n,t){function e(i,s=us){let r,o=xe.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===kc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ff)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===cf)return n.BYTE;if(i===hf)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===Bc)return n.INT;if(i===Ai)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===cn)return n.HALF_FLOAT;if(i===df)return n.ALPHA;if(i===pf)return n.RGB;if(i===Ri)return n.RGBA;if(i===Oi)return n.DEPTH_COMPONENT;if(i===Wi)return n.DEPTH_STENCIL;if(i===Hc)return n.RED;if(i===Gc)return n.RED_INTEGER;if(i===Hs)return n.RG;if(i===Vc)return n.RG_INTEGER;if(i===Wc)return n.RGBA_INTEGER;if(i===Fa||i===Oa||i===Ba||i===za)if(o===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xc||i===qc||i===Yc||i===$c)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===qc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$c)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===Jc||i===Kc||i===jc||i===Qc||i===ka||i===th)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Zc||i===Jc)return o===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Kc)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===jc)return r.COMPRESSED_R11_EAC;if(i===Qc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ka)return r.COMPRESSED_RG11_EAC;if(i===th)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===eh||i===nh||i===ih||i===sh||i===rh||i===oh||i===ah||i===lh||i===ch||i===hh||i===uh||i===fh||i===dh||i===ph)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===eh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ih)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===sh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===rh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===oh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ah)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===lh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ch)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===uh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===dh)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ph)return o===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===mh||i===gh||i===xh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===mh)return o===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===gh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===xh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===_h||i===vh||i===Ha||i===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===_h)return r.COMPRESSED_RED_RGTC1_EXT;if(i===vh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===mr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ZS=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JS=`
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

}`,Of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new mn({vertexShader:ZS,fragmentShader:JS,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new oe(new Kn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends Bi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,v=typeof XRWebGLBinding<"u",m=new Of,x={},M=e.getContextAttributes(),T=null,S=null,R=[],y=[],g=new ut,b=null,P=null,C=new In;C.viewport=new Be;let U=new In;U.viewport=new Be;let W=[C,U],F=new Fc,V=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let xt=R[rt];return xt===void 0&&(xt=new jr,R[rt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(rt){let xt=R[rt];return xt===void 0&&(xt=new jr,R[rt]=xt),xt.getGripSpace()},this.getHand=function(rt){let xt=R[rt];return xt===void 0&&(xt=new jr,R[rt]=xt),xt.getHandSpace()};function L(rt){let xt=y.indexOf(rt.inputSource);if(xt===-1)return;let _t=R[xt];_t!==void 0&&(_t.update(rt.inputSource,rt.frame,c||o),_t.dispatchEvent({type:rt.type,data:rt.inputSource}))}function X(){s.removeEventListener("select",L),s.removeEventListener("selectstart",L),s.removeEventListener("selectend",L),s.removeEventListener("squeeze",L),s.removeEventListener("squeezestart",L),s.removeEventListener("squeezeend",L),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",G);for(let rt=0;rt<R.length;rt++){let xt=y[rt];xt!==null&&(y[rt]=null,R[rt].disconnect(xt))}V=null,H=null,m.reset();for(let rt in x)delete x[rt];if(t.setRenderTarget(T),d=null,f=null,u=null,s=null,S=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(g.width,g.height,!1),P!==null){let rt=P.camera;rt.fov=P.fov,rt.zoom=P.zoom,rt.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,i.isPresenting===!0&&te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){a=rt,i.isPresenting===!0&&te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(rt){c=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",L),s.addEventListener("selectstart",L),s.addEventListener("selectend",L),s.addEventListener("squeeze",L),s.addEventListener("squeezestart",L),s.addEventListener("squeezeend",L),s.addEventListener("end",X),s.addEventListener("inputsourceschange",G),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(g),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Nt=null,Tt=null;M.depth&&(Tt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=M.stencil?Wi:Oi,Nt=M.stencil?mr:Ai);let Xt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),S=new je(f.textureWidth,f.textureHeight,{format:Ri,type:Vn,depthTexture:new as(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let _t={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new je(d.framebufferWidth,d.framebufferHeight,{format:Ri,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(rt){for(let xt=0;xt<rt.removed.length;xt++){let _t=rt.removed[xt],Nt=y.indexOf(_t);Nt>=0&&(y[Nt]=null,R[Nt].disconnect(_t))}for(let xt=0;xt<rt.added.length;xt++){let _t=rt.added[xt],Nt=y.indexOf(_t);if(Nt===-1){for(let Xt=0;Xt<R.length;Xt++)if(Xt>=y.length){y.push(_t),Nt=Xt;break}else if(y[Xt]===null){y[Xt]=_t,Nt=Xt;break}if(Nt===-1)break}let Tt=R[Nt];Tt&&Tt.connect(_t)}}function Y(rt,xt){xt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(xt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let xt=rt.near,_t=rt.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(_t=m.depthFar)),F.near=U.near=C.near=xt,F.far=U.far=C.far=_t,(V!==F.near||H!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,H=F.far),F.layers.mask=rt.layers.mask|6,C.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let Nt=rt.parent,Tt=F.cameras;Y(F,Nt);for(let Xt=0;Xt<Tt.length;Xt++)Y(Tt[Xt],Nt);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&rt.isPerspectiveCamera&&(P={camera:rt,fov:rt.fov,zoom:rt.zoom}),K(rt,F,Nt)};function K(rt,xt,_t){_t===null?rt.matrix.copy(xt.matrixWorld):(rt.matrix.copy(_t.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(xt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(xt.projectionMatrix),rt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=Jr*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(rt){l=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(rt){return x[rt]};let ot=null;function pt(rt,xt){if(h=xt.getViewerPose(c||o),p=xt,h!==null){let _t=h.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let Nt=!1;_t.length!==F.cameras.length&&(F.cameras.length=0,Nt=!0);for(let kt=0;kt<_t.length;kt++){let re=_t[kt],he=null;if(d!==null)he=d.getViewport(re);else{let Q=u.getViewSubImage(f,re);he=Q.viewport,kt===0&&(t.setRenderTargetTextures(S,Q.colorTexture,Q.depthStencilTexture),t.setRenderTarget(S))}let k=W[kt];k===void 0&&(k=new In,k.layers.enable(kt),k.viewport=new Be,W[kt]=k),k.matrix.fromArray(re.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(re.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(he.x,he.y,he.width,he.height),kt===0&&(F.matrix.copy(k.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Nt===!0&&F.cameras.push(k)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let kt=u.getDepthInformation(_t[0]);kt&&kt.isValid&&kt.texture&&m.init(kt,s.renderState)}if(Tt&&Tt.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let kt=0;kt<_t.length;kt++){let re=_t[kt].camera;if(re){let he=x[re];he||(he=new ca,x[re]=he);let k=u.getCameraImage(re);he.sourceTexture=k}}}}for(let _t=0;_t<R.length;_t++){let Nt=y[_t],Tt=R[_t];Nt!==null&&Tt!==void 0&&Tt.update(Nt,xt,c||o)}ot&&ot(rt,xt),xt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xt}),p=null}let Bt=new $m;Bt.setAnimationLoop(pt),this.setAnimationLoop=function(rt){ot=rt},this.dispose=function(){}}},KS=new Re,sg=new ae;sg.set(-1,0,0,0,1,0,0,0,1);function jS(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,Ef(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,M,T,S){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),u(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),f(m,x),x.isMeshPhysicalMaterial&&d(m,x,S)):x.isMeshMatcapMaterial?(r(m,x),p(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),v(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,M,T):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===ln&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===ln&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let M=t.get(x),T=M.envMap,S=M.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(KS.makeRotationFromEuler(S)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(sg),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,M,T){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*M,m.scale.value=T*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function u(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function f(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function d(m,x,M){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===ln&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,x){x.matcap&&(m.matcap.value=x.matcap)}function v(m,x){let M=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function QS(n,t,e,i){let s={},r={};function o(M,T){let S=T.program;i.uniformBlockBinding(M,S,s[M.id])}function a(M,T){let S=s[M.id];S===void 0&&(p(M),S=l(M),s[M.id]=S,M.addEventListener("dispose",m));let R=T.program;i.updateUBOMapping(M,R);let y=t.render.frame;r[M.id]!==y&&(c(M),r[M.id]=y)}function l(M){let T=n.createBuffer(),S=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,S,R),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(M){let T=s[M.id],S=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let y=0,g=S.length;y<g;y++){let b=S[y];if(Array.isArray(b))for(let P=0,C=b.length;P<C;P++)h(b[P],y,P,R);else h(b,y,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,T,S,R){if(f(M,T,S,R)===!0){let y=M.__offset,g=M.value;if(Array.isArray(g)){let b=0;for(let P=0;P<g.length;P++){let C=g[P],U=v(C,!0);u(C,M.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(g,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,y,M.__data)}}function u(M,T,S){typeof M=="number"||typeof M=="boolean"?T[S]=M:M.isMatrix3?(T[S]=M.elements[0],T[S+1]=M.elements[1],T[S+2]=M.elements[2],T[S+3]=0,T[S+4]=M.elements[3],T[S+5]=M.elements[4],T[S+6]=M.elements[5],T[S+7]=0,T[S+8]=M.elements[6],T[S+9]=M.elements[7],T[S+10]=M.elements[8],T[S+11]=0):ArrayBuffer.isView(M)?T.set(M.subarray(0,T.length-S),S):M.toArray(T,S)}function f(M,T,S,R){let y=M.value,g=T+"_"+S;if(Array.isArray(y)){R[g]===void 0&&(R[g]=[]);let b=R[g],P=!1;for(let C=0;C<y.length;C++)d(y[C],b,C)===!0&&(P=!0);return P}return d(y,R,g)}function d(M,T,S){if(T[S]===void 0)return typeof M=="number"||typeof M=="boolean"?T[S]=M:ArrayBuffer.isView(M)?T[S]=M.slice():T[S]=M.clone(),!0;{let R=T[S];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return T[S]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){let T=M.uniforms,S=0,R=16;for(let g=0,b=T.length;g<b;g++){let P=Array.isArray(T[g])?T[g]:[T[g]];for(let C=0,U=P.length;C<U;C++){let W=P[C],F=Array.isArray(W.value)?W.value:[W.value],V=Array.isArray(T[g])||Array.isArray(W.value),H=S;for(let X=0,G=F.length;X<G;X++){let Y=F[X],K=v(Y,V),ot=S%R,pt=ot%K.boundary,Bt=ot+pt;S+=pt,Bt!==0&&R-Bt<K.storage&&(S+=R-Bt),X===0&&(H=S),S+=K.storage}let L=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new L((S-H)/Float32Array.BYTES_PER_ELEMENT),W.__offset=H}}let y=S%R;return y>0&&(S+=R-y),M.__size=S,M.__cache={},this}function v(M,T){let S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=16,S.storage=48):M.isMatrix4?(S.boundary=16,S.storage=64):M.isTexture?te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(S.boundary=16,S.storage=M.byteLength):te("WebGLRenderer: Unsupported uniform value type.",M),T===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(M){let T=M.target;T.removeEventListener("dispose",m),n.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function x(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:o,update:a,dispose:x}}var t1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xi=null;function e1(){return Xi===null&&(Xi=new oa(t1,16,16,Hs,cn),Xi.name="DFG_LUT",Xi.minFilter=Pn,Xi.magFilter=Pn,Xi.wrapS=Ui,Xi.wrapT=Ui,Xi.generateMipmaps=!1,Xi.needsUpdate=!0),Xi}var Ah=class{constructor(t={}){let{canvas:e=mm(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Vn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=d,m=new Set([Wc,Vc,Gc]),x=new Set([Vn,Ai,po,mr,zc,kc]),M=new Uint32Array(4),T=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,y=null,g=[],b=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,U=!1,W=null,F=null,V=null,H=null;this._outputColorSpace=on;let L=0,X=0,G=null,Y=-1,K=null,ot=new Be,pt=new Be,Bt=null,rt=new Et(0),xt=0,_t=e.width,Nt=e.height,Tt=1,Xt=null,we=null,kt=new Be(0,0,_t,Nt),re=new Be(0,0,_t,Nt),he=!1,k=new Ps,Q=new pc,J=!1,lt=!1,nt=new Re,vt=new B,mt=new Be,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ut=!1;function It(){return G===null?Tt:1}let z=i;function ee(w,q){return e.getContext(w,q)}let Jt,ce,Mt,Pe,qt,Kt,I,_,A,N,D,Z,j,$,it,ft,Ct,O,ht,gt,yt,wt,At;try{let w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ht,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",St,!1),z===null){let q="webgl2";if(z=ee(q,w),z===null)throw ee(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(w){throw e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),ne("WebGLRenderer: "+w.message),w}function bt(){Jt=new fM(z),Jt.init(),yt=new $S(z,Jt),ce=new eM(z,Jt,t,yt),Mt=new qS(z,Jt),ce.reversedDepthBuffer&&f&&Mt.buffers.depth.setReversed(!0),F=z.createFramebuffer(),V=z.createFramebuffer(),H=z.createFramebuffer(),Pe=new mM(z),qt=new LS,Kt=new YS(z,Jt,Mt,qt,ce,yt,Pe),I=new uM(C),_=new p_(z),wt=new Qy(z,_),A=new dM(z,_,Pe,wt),N=new xM(z,A,_,wt,Pe),O=new gM(z,ce,Kt),it=new nM(qt),D=new PS(C,I,Jt,ce,wt,it),Z=new jS(C,qt),j=new NS,$=new kS(Jt),Ct=new jy(C,I,Mt,N,p,l),ft=new XS(C,N,ce),At=new QS(z,Pe,ce,Mt),ht=new tM(z,Jt,Pe),gt=new pM(z,Jt,Pe),Pe.programs=D.programs,C.capabilities=ce,C.extensions=Jt,C.properties=qt,C.renderLists=j,C.shadowMap=ft,C.state=Mt,C.info=Pe}v!==Vn&&(P=new vM(v,e.width,e.height,a,s,r));let at=new Bf(C,z);this.xr=at,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=Jt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Jt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Tt},this.setPixelRatio=function(w){w===void 0||w===Tt||(Tt=w,this.setSize(_t,Nt,!1))},this.getSize=function(w){return w.set(_t,Nt)},this.setSize=function(w,q,ct=!0){if(at.isPresenting){te("WebGLRenderer: Can't change size while VR device is presenting.");return}_t=w,Nt=q,e.width=Math.floor(w*Tt),e.height=Math.floor(q*Tt),ct===!0&&(e.style.width=w+"px",e.style.height=q+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.getDrawingBufferSize=function(w){return w.set(_t*Tt,Nt*Tt).floor()},this.setDrawingBufferSize=function(w,q,ct){_t=w,Nt=q,Tt=ct,e.width=Math.floor(w*ct),e.height=Math.floor(q*ct),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,w,q)},this.setEffects=function(w){if(v===Vn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let q=0;q<w.length;q++)if(w[q].isOutputPass===!0){te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ot)},this.getViewport=function(w){return w.copy(kt)},this.setViewport=function(w,q,ct,tt){w.isVector4?kt.set(w.x,w.y,w.z,w.w):kt.set(w,q,ct,tt),Mt.viewport(ot.copy(kt).multiplyScalar(It()).round())},this.getScissor=function(w){return w.copy(re)},this.setScissor=function(w,q,ct,tt){w.isVector4?re.set(w.x,w.y,w.z,w.w):re.set(w,q,ct,tt),Mt.scissor(pt.copy(re).multiplyScalar(It()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(w){Mt.setScissorTest(he=w)},this.setOpaqueSort=function(w){Xt=w},this.setTransparentSort=function(w){we=w},this.getClearColor=function(w){return w.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(w=!0,q=!0,ct=!0){let tt=0;if(w){let st=!1;if(G!==null){let Pt=G.texture.format;st=m.has(Pt)}if(st){let Pt=G.texture.type,Vt=x.has(Pt),Lt=Ct.getClearColor(),Ot=Ct.getClearAlpha(),jt=Lt.r,se=Lt.g,ye=Lt.b;Vt?(M[0]=jt,M[1]=se,M[2]=ye,M[3]=Ot,z.clearBufferuiv(z.COLOR,0,M)):(T[0]=jt,T[1]=se,T[2]=ye,T[3]=Ot,z.clearBufferiv(z.COLOR,0,T))}else tt|=z.COLOR_BUFFER_BIT}q&&(tt|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ct&&(tt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&z.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),W=w},this.dispose=function(){e.removeEventListener("webglcontextlost",Ht,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),P!==null&&P.dispose(),Ct.dispose(),j.dispose(),$.dispose(),Kt.dispose(),qt.dispose(),I.dispose(),N.dispose(),A.dispose(),wt.dispose(),At.dispose(),D.dispose(),at.dispose(),at.removeEventListener("sessionstart",gl),at.removeEventListener("sessionend",Bd),Js.stop()};function Ht(w){w.preventDefault(),na("WebGLRenderer: Context Lost."),U=!0}function Rt(){na("WebGLRenderer: Context Restored."),U=!1;let w=Pe.autoReset,q=ft.enabled,ct=ft.autoUpdate,tt=ft.needsUpdate,st=ft.type;bt(),Pe.autoReset=w,ft.enabled=q,ft.autoUpdate=ct,ft.needsUpdate=tt,ft.type=st}function St(w){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Yt(w){let q=w.target;q.removeEventListener("dispose",Yt),ve(q)}function ve(w){Qe(w),qt.remove(w)}function Qe(w){let q=qt.get(w).programs;q!==void 0&&(q.forEach(function(ct){D.releaseProgram(ct)}),(w.isShaderMaterial||w.isNodeMaterial)&&D.releaseShaderCache(w))}this.renderBufferDirect=function(w,q,ct,tt,st,Pt){q===null&&(q=Dt);let Vt=st.isMesh&&st.matrixWorld.determinantAffine()<0,Lt=U0(w,q,ct,tt,st);Mt.setMaterial(tt,Vt);let Ot=ct.index,jt=1;if(tt.wireframe===!0){if(Ot=A.getWireframeAttribute(ct),Ot===void 0)return;jt=2}let se=ct.drawRange,ye=ct.attributes.position,$t=se.start*jt,ge=(se.start+se.count)*jt;Pt!==null&&($t=Math.max($t,Pt.start*jt),ge=Math.min(ge,(Pt.start+Pt.count)*jt)),Ot!==null?($t=Math.max($t,0),ge=Math.min(ge,Ot.count)):ye!=null&&($t=Math.max($t,0),ge=Math.min(ge,ye.count));let Ke=ge-$t;if(Ke<0||Ke===1/0)return;wt.setup(st,tt,Lt,ct,Ot);let ke,Oe=ht;if(Ot!==null&&(ke=_.get(Ot),Oe=gt,Oe.setIndex(ke)),st.isMesh)tt.wireframe===!0?(Mt.setLineWidth(tt.wireframeLinewidth*It()),Oe.setMode(z.LINES)):Oe.setMode(z.TRIANGLES);else if(st.isLine){let vn=tt.linewidth;vn===void 0&&(vn=1),Mt.setLineWidth(vn*It()),st.isLineSegments?Oe.setMode(z.LINES):st.isLineLoop?Oe.setMode(z.LINE_LOOP):Oe.setMode(z.LINE_STRIP)}else st.isPoints?Oe.setMode(z.POINTS):st.isSprite&&Oe.setMode(z.TRIANGLES);if(st.isBatchedMesh)if(Jt.get("WEBGL_multi_draw"))Oe.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let vn=st._multiDrawStarts,Wt=st._multiDrawCounts,Rn=st._multiDrawCount,Le=Ot?_.get(Ot).bytesPerElement:1,Ks=qt.get(tt).currentProgram.getUniforms();for(let yn=0;yn<Rn;yn++)Ks.setValue(z,"_gl_DrawID",yn),Oe.render(vn[yn]/Le,Wt[yn])}else if(st.isInstancedMesh)Oe.renderInstances($t,Ke,st.count);else if(ct.isInstancedBufferGeometry){let vn=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Wt=Math.min(ct.instanceCount,vn);Oe.renderInstances($t,Ke,Wt)}else Oe.render($t,Ke)};function dn(w,q,ct,tt){W!==null&&w.isNodeMaterial&&W.setObject(tt,w),J===!0&&it.setState(w,ct,!1),w.transparent===!0&&w.side===Ue&&w.forceSinglePass===!1?(w.side=ln,w.needsUpdate=!0,Fo(w,q,tt),w.side=Bs,w.needsUpdate=!0,Fo(w,q,tt),w.side=Ue):Fo(w,q,tt)}this.compile=function(w,q,ct=null){ct===null&&(ct=w),W!==null&&W.renderStart(w,q,ct),y=$.get(ct),y.init(q),b.push(y),ct.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(y.pushLight(st),st.castShadow&&y.pushShadow(st))}),w!==ct&&w.traverseVisible(function(st){st.isLight&&st.layers.test(q.layers)&&(y.pushLight(st),st.castShadow&&y.pushShadow(st))}),y.setupLights(),W!==null&&W.updateLights(y.state.lightsArray),lt=this.localClippingEnabled,J=it.init(this.clippingPlanes,lt),J===!0&&it.setGlobalState(this.clippingPlanes,q),W!==null&&ft.render(y.state.shadowsArray,ct,q);let tt=new Set;return w.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Pt=st.material;if(Pt)if(Array.isArray(Pt))for(let Vt=0;Vt<Pt.length;Vt++){let Lt=Pt[Vt];dn(Lt,ct,q,st),tt.add(Lt)}else dn(Pt,ct,q,st),tt.add(Pt)}),y=b.pop(),W!==null&&W.renderEnd(),tt},this.compileAsync=function(w,q,ct=null){let tt=this.compile(w,q,ct);return new Promise(st=>{function Pt(){if(tt.forEach(function(Vt){let Ot=qt.get(Vt).currentProgram;(Ot===void 0||Ot.isReady())&&tt.delete(Vt)}),tt.size===0){st(w);return}setTimeout(Pt,10)}Jt.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let vi=null;function Uo(w){vi&&vi(w)}function gl(){Js.stop()}function Bd(){Js.start()}let Js=new $m;Js.setAnimationLoop(Uo),typeof self<"u"&&Js.setContext(self),this.setAnimationLoop=function(w){vi=w,at.setAnimationLoop(w),w===null?Js.stop():Js.start()},at.addEventListener("sessionstart",gl),at.addEventListener("sessionend",Bd),this.render=function(w,q){if(q!==void 0&&q.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;W!==null&&W.renderStart(w,q);let ct=at.enabled===!0&&at.isPresenting===!0,tt=P!==null&&(G===null||ct)&&P.begin(C,G);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(q),q=at.getCamera()),w.isScene===!0&&w.onBeforeRender(C,w,q,G),y=$.get(w,b.length),y.init(q),y.state.textureUnits=Kt.getTextureUnits(),b.push(y),nt.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Q.setFromArrayCamera(q):k.setFromProjectionMatrix(nt,ri,q.reversedDepth),lt=this.localClippingEnabled,J=it.init(this.clippingPlanes,lt),R=j.get(w,g.length),R.init(),g.push(R),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Vt=C.xr.getDepthSensingMesh();Vt!==null&&mu(Vt,q,-1/0,C.sortObjects)}mu(w,q,0,C.sortObjects),R.finish(),W!==null&&W.updateLights(y.state.lightsArray),C.sortObjects===!0&&R.sort(Xt,we),Ut=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Ut&&Ct.addToRenderList(R,w),this.info.autoReset===!0&&this.info.reset(),J===!0&&it.beginShadows();let st=y.state.shadowsArray;if(ft.render(st,w,q),J===!0&&it.endShadows(),(tt&&P.hasRenderPass())===!1){let Vt=R.opaque,Lt=R.transmissive;if(y.setupLights(),q.isArrayCamera){let Ot=q.cameras;if(Lt.length>0)for(let jt=0,se=Ot.length;jt<se;jt++){let ye=Ot[jt];kd(Vt,Lt,w,ye)}Ut&&Ct.render(w);for(let jt=0,se=Ot.length;jt<se;jt++){let ye=Ot[jt];zd(R,w,ye,ye.viewport)}}else Lt.length>0&&kd(Vt,Lt,w,q),Ut&&Ct.render(w),zd(R,w,q)}G!==null&&X===0&&(Kt.updateMultisampleRenderTarget(G),Kt.updateRenderTargetMipmap(G)),tt&&P.end(C),w.isScene===!0&&w.onAfterRender(C,w,q),wt.resetDefaultState(),Y=-1,K=null,b.pop(),b.length>0?(y=b[b.length-1],Kt.setTextureUnits(y.state.textureUnits),J===!0&&it.setGlobalState(C.clippingPlanes,y.state.camera)):y=null,g.pop(),g.length>0?R=g[g.length-1]:R=null,W!==null&&W.renderEnd()};function mu(w,q,ct,tt){if(w.visible===!1)return;if(w.layers.test(q.layers)){if(w.isGroup)ct=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(q);else if(w.isLight)y.pushLight(w),w.castShadow&&y.pushShadow(w);else if(w.isSprite){let Vt=q.isArrayCamera?Q:k;if(!w.frustumCulled||w.intersectsFrustum(Vt)){tt&&mt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);let Lt=N.update(w),Ot=w.material;Ot.visible&&R.push(w,Lt,Ot,ct,mt.z,null,q)}}else if(w.isMesh||w.isLine||w.isPoints){let Vt=q.isArrayCamera?Q:k;if(!w.frustumCulled||w.intersectsFrustum(Vt)){let Lt=N.update(w),Ot=w.material;if(tt&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),mt.copy(w.boundingSphere.center)):(Lt.boundingSphere===null&&Lt.computeBoundingSphere(),mt.copy(Lt.boundingSphere.center)),mt.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(Ot)){let jt=Lt.groups;for(let se=0,ye=jt.length;se<ye;se++){let $t=jt[se],ge=Ot[$t.materialIndex];ge&&ge.visible&&R.push(w,Lt,ge,ct,mt.z,$t,q)}}else Ot.visible&&R.push(w,Lt,Ot,ct,mt.z,null,q)}}}let Pt=w.children;for(let Vt=0,Lt=Pt.length;Vt<Lt;Vt++)mu(Pt[Vt],q,ct,tt)}function zd(w,q,ct,tt){let{opaque:st,transmissive:Pt,transparent:Vt}=w;y.setupLightsView(ct),J===!0&&it.setGlobalState(C.clippingPlanes,ct),tt&&Mt.viewport(ot.copy(tt)),st.length>0&&xl(st,q,ct),Pt.length>0&&xl(Pt,q,ct),Vt.length>0&&xl(Vt,q,ct),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function kd(w,q,ct,tt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;if(y.state.transmissionRenderTarget[tt.id]===void 0){let $t=Jt.has("EXT_color_buffer_half_float")||Jt.has("EXT_color_buffer_float");y.state.transmissionRenderTarget[tt.id]=new je(1,1,{generateMipmaps:!0,type:$t?cn:Vn,minFilter:pr,samples:Math.max(4,ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xe.workingColorSpace})}let Pt=y.state.transmissionRenderTarget[tt.id],Vt=tt.viewport||ot;Pt.setSize(Vt.z*C.transmissionResolutionScale,Vt.w*C.transmissionResolutionScale);let Lt=C.getRenderTarget(),Ot=C.getActiveCubeFace(),jt=C.getActiveMipmapLevel();C.setRenderTarget(Pt),C.getClearColor(rt),xt=C.getClearAlpha(),xt<1&&C.setClearColor(16777215,.5),C.clear(),Ut&&Ct.render(ct);let se=C.toneMapping;C.toneMapping=Vi;let ye=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),y.setupLightsView(tt),J===!0&&it.setGlobalState(C.clippingPlanes,tt),xl(w,ct,tt),Kt.updateMultisampleRenderTarget(Pt),Kt.updateRenderTargetMipmap(Pt),Jt.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let ge=0,Ke=q.length;ge<Ke;ge++){let ke=q[ge],{object:Oe,geometry:vn,material:Wt,group:Rn}=ke;if(Wt.side===Ue&&Oe.layers.test(tt.layers)){let Le=Wt.side;Wt.side=ln,Wt.needsUpdate=!0,Hd(Oe,ct,tt,vn,Wt,Rn),Wt.side=Le,Wt.needsUpdate=!0,$t=!0}}$t===!0&&(Kt.updateMultisampleRenderTarget(Pt),Kt.updateRenderTargetMipmap(Pt))}C.setRenderTarget(Lt,Ot,jt),C.setClearColor(rt,xt),ye!==void 0&&(tt.viewport=ye),C.toneMapping=se}function xl(w,q,ct){let tt=q.isScene===!0?q.overrideMaterial:null;for(let st=0,Pt=w.length;st<Pt;st++){let Vt=w[st],{object:Lt,geometry:Ot,group:jt}=Vt,se=Vt.material;se.allowOverride===!0&&tt!==null&&(se=tt),Lt.layers.test(ct.layers)&&Hd(Lt,q,ct,Ot,se,jt)}}function Hd(w,q,ct,tt,st,Pt){W!==null&&st.isNodeMaterial&&W.setObject(w,st),w.onBeforeRender(C,q,ct,tt,st,Pt),w.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),st.onBeforeRender(C,q,ct,tt,w,Pt),st.transparent===!0&&st.side===Ue&&st.forceSinglePass===!1?(st.side=ln,st.needsUpdate=!0,C.renderBufferDirect(ct,q,tt,st,w,Pt),st.side=Bs,st.needsUpdate=!0,C.renderBufferDirect(ct,q,tt,st,w,Pt),st.side=Ue):C.renderBufferDirect(ct,q,tt,st,w,Pt),w.onAfterRender(C,q,ct,tt,st,Pt)}function Gd(w){let q=0;for(let ct of w)ct.texture!==null&&q++;return q}function Fo(w,q,ct){q.isScene!==!0&&(q=Dt);let tt=qt.get(w),st=y.state.lights,Pt=y.state.shadowsArray,Vt=st.state.version,Lt=D.getParameters(w,st.state,Pt,q,ct,y.state.lightProbeGridArray),Ot=D.getProgramCacheKey(Lt),jt=tt.programs;tt.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?q.environment:null,tt.fog=q.fog;let se=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;tt.envMap=I.get(w.envMap||tt.environment,se),tt.envMapRotation=tt.environment!==null&&w.envMap===null?q.environmentRotation:w.envMapRotation,jt===void 0&&(w.addEventListener("dispose",Yt),jt=new Map,tt.programs=jt,tt.programVariants=new Map);let ye=jt.get(Ot);if(ye!==void 0){if(tt.currentProgram===ye&&tt.lightsStateVersion===Vt)return Wd(w,Lt),ye}else Lt.uniforms=D.getUniforms(w),W!==null&&w.isNodeMaterial&&W.build(w,ct,Lt),w.onBeforeCompile(Lt,C),ye=D.acquireProgram(Lt,Ot),jt.set(Ot,ye),tt.uniforms=Lt.uniforms;let $t=tt.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&($t.clippingPlanes=it.uniform),Wd(w,Lt),tt.needsLights=O0(w),tt.lightsStateVersion=Vt,tt.needsLights&&($t.ambientLightColor.value=st.state.ambient,$t.sunLights.value=st.state.sun,$t.sunLightShadows.value=st.state.sunShadow,$t.directionalLights.value=st.state.directional,$t.directionalLightShadows.value=st.state.directionalShadow,$t.spotLights.value=st.state.spot,$t.spotLightShadows.value=st.state.spotShadow,$t.rectAreaLights.value=st.state.rectArea,$t.ltc_1.value=st.state.rectAreaLTC1,$t.ltc_2.value=st.state.rectAreaLTC2,$t.pointLights.value=st.state.point,$t.pointLightShadows.value=st.state.pointShadow,$t.hemisphereLights.value=st.state.hemi,$t.sunShadowMatrix.value=st.state.sunShadowMatrix,$t.sunShadowCascade.value=st.state.sunShadowCascade,$t.directionalShadowMatrix.value=st.state.directionalShadowMatrix,$t.spotLightMatrix.value=st.state.spotLightMatrix,$t.spotLightMap.value=st.state.spotLightMap,$t.pointShadowMatrix.value=st.state.pointShadowMatrix),tt.numLightProbeGrids=Gd(y.state.lightProbeGridArray),tt.currentProgram=ye,tt.uniformsList=null,ye}function N0(w,q,ct,tt,st){let Pt=qt.get(w),Vt=Pt.currentProgram.id+","+tt+","+st,Lt=Pt.programVariants.get(Vt);return Lt===void 0?(Lt=Fo(w,q,ct),Pt.programVariants.set(Vt,Lt)):(Pt.currentProgram=Lt,Pt.uniformsList=null,Pt.outputColorSpace=tt,Pt.toneMapping=st),Lt}function Vd(w){if(w.uniformsList===null){let q=w.currentProgram.getUniforms();w.uniformsList=go.seqWithValue(q.seq,w.uniforms)}return w.uniformsList}function Wd(w,q){let ct=qt.get(w);ct.outputColorSpace=q.outputColorSpace,ct.batching=q.batching,ct.batchingColor=q.batchingColor,ct.instancing=q.instancing,ct.instancingColor=q.instancingColor,ct.instancingMorph=q.instancingMorph,ct.skinning=q.skinning,ct.morphTargets=q.morphTargets,ct.morphNormals=q.morphNormals,ct.morphColors=q.morphColors,ct.morphTargetsCount=q.morphTargetsCount,ct.numClippingPlanes=q.numClippingPlanes,ct.numIntersection=q.numClipIntersection,ct.vertexAlphas=q.vertexAlphas,ct.vertexTangents=q.vertexTangents,ct.toneMapping=q.toneMapping}function U0(w,q,ct,tt,st){q.isScene!==!0&&(q=Dt),Kt.resetTextureUnits();let Pt=q.fog,Vt=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?q.environment:null,Lt=G===null?C.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:xe.workingColorSpace,Ot=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,jt=I.get(tt.envMap||Vt,Ot),se=tt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,ye=!!ct.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),$t=!!ct.morphAttributes.position,ge=!!ct.morphAttributes.normal,Ke=!!ct.morphAttributes.color,ke=Vi;tt.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(ke=C.toneMapping);let Oe=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,vn=Oe!==void 0?Oe.length:0,Wt=qt.get(tt),Rn=y.state.lights;if(J===!0&&(lt===!0||w!==K)){let Ge=w===K&&tt.id===Y;it.setState(tt,w,Ge)}let Le=!1,Ks=!1;tt.version===Wt.__version?Wt.needsLights&&Wt.lightsStateVersion!==Rn.state.version||st.isBatchedMesh&&Wt.batching===!1||!st.isBatchedMesh&&Wt.batching===!0||st.isBatchedMesh&&Wt.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&Wt.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&Wt.instancing===!1||!st.isInstancedMesh&&Wt.instancing===!0||st.isSkinnedMesh&&Wt.skinning===!1||!st.isSkinnedMesh&&Wt.skinning===!0||st.isInstancedMesh&&Wt.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&Wt.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&Wt.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&Wt.instancingMorph===!1&&st.morphTexture!==null||Wt.envMap!==jt||tt.fog===!0&&Wt.fog!==Pt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==it.numPlanes||Wt.numIntersection!==it.numIntersection)||Wt.vertexAlphas!==se||Wt.vertexTangents!==ye||Wt.morphTargets!==$t||Wt.morphNormals!==ge||Wt.morphColors!==Ke||Wt.morphTargetsCount!==vn||Wt.numLightProbeGrids!==Gd(y.state.lightProbeGridArray)?Le=!0:(Wt.outputColorSpace!==Lt||Wt.toneMapping!==ke)&&(Ks=!0):(Le=!0,Wt.__version=tt.version);let yn=Wt.currentProgram;(Le===!0||Ks===!0)&&(yn=Ks===!0?N0(tt,q,st,Lt,ke):Fo(tt,q,st),W&&tt.isNodeMaterial&&W.onUpdateProgram(tt,yn,Wt));let _l=!1,Ts=!1,js=!1,Ae=yn.getUniforms(),pn=Wt.uniforms;if(Mt.useProgram(yn.program)&&(_l=!0,Ts=!0,js=!0),tt.id!==Y&&(Y=tt.id,Ts=!0),_l||K!==w){Mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Ae.setValue(z,"projectionMatrix",w.projectionMatrix),Ae.setValue(z,"viewMatrix",w.matrixWorldInverse);let rn=Ae.map.cameraPosition;rn!==void 0&&rn.setValue(z,vt.setFromMatrixPosition(w.matrixWorld)),ce.logarithmicDepthBuffer&&Ae.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&Ae.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),K!==w&&(K=w,Ts=!0,js=!0)}if(Wt.needsLights&&(Rn.state.sunShadowMap.length>0&&Ae.setValue(z,"sunShadowMap",Rn.state.sunShadowMap,Kt),Rn.state.directionalShadowMap.length>0&&Ae.setValue(z,"directionalShadowMap",Rn.state.directionalShadowMap,Kt),Rn.state.spotShadowMap.length>0&&Ae.setValue(z,"spotShadowMap",Rn.state.spotShadowMap,Kt),Rn.state.pointShadowMap.length>0&&Ae.setValue(z,"pointShadowMap",Rn.state.pointShadowMap,Kt)),st.isSkinnedMesh){Ae.setOptional(z,st,"bindMatrix"),Ae.setOptional(z,st,"bindMatrixInverse");let Ge=st.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Ae.setValue(z,"boneTexture",Ge.boneTexture,Kt))}st.isBatchedMesh&&(Ae.setOptional(z,st,"batchingTexture"),Ae.setValue(z,"batchingTexture",st._matricesTexture,Kt),Ae.setOptional(z,st,"batchingIdTexture"),Ae.setValue(z,"batchingIdTexture",st._indirectTexture,Kt),Ae.setOptional(z,st,"batchingColorTexture"),st._colorsTexture!==null&&Ae.setValue(z,"batchingColorTexture",st._colorsTexture,Kt));let yi=ct.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&O.update(st,ct,yn),(Ts||Wt.receiveShadow!==st.receiveShadow)&&(Wt.receiveShadow=st.receiveShadow,Ae.setValue(z,"receiveShadow",st.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&q.environment!==null&&(pn.envMapIntensity.value=q.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=e1()),Ts){if(Ae.setValue(z,"toneMappingExposure",C.toneMappingExposure),Wt.needsLights&&F0(pn,js),Pt&&tt.fog===!0&&Z.refreshFogUniforms(pn,Pt),Z.refreshMaterialUniforms(pn,tt,Tt,Nt,y.state.transmissionRenderTarget[w.id]),Wt.needsLights&&Wt.numLightProbeGrids>0){let Ge=S,rn=0;for(let Li of y.state.lightProbeGridArray)Li.texture!==null&&(Ge.textures[rn]=Li.texture,Ge.min[rn]=Li.boundingBox.min,Ge.max[rn]=Li.boundingBox.max,Ge.resolution[rn]=Li.resolution,Ge.intensity[rn]=Li.intensity,rn++);for(let Li in Ge)Ge[Li].length=rn;pn.probesSH.value=Ge.textures,pn.probesMin.value=Ge.min,pn.probesMax.value=Ge.max,pn.probesResolution.value=Ge.resolution,pn.probesIntensity.value=Ge.intensity}go.upload(z,Vd(Wt),pn,Kt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(go.upload(z,Vd(Wt),pn,Kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&Ae.setValue(z,"center",st.center),Ae.setValue(z,"modelViewMatrix",st.modelViewMatrix),Ae.setValue(z,"normalMatrix",st.normalMatrix),Ae.setValue(z,"modelMatrix",st.matrixWorld),tt.uniformsGroups!==void 0){let Ge=tt.uniformsGroups;for(let rn=0,Li=Ge.length;rn<Li;rn++){let qd=Ge[rn];At.update(qd,yn),At.bind(qd,yn)}}return yn}function F0(w,q){w.ambientLightColor.needsUpdate=q,w.sunLights.needsUpdate=q,w.sunLightShadows.needsUpdate=q,w.directionalLights.needsUpdate=q,w.directionalLightShadows.needsUpdate=q,w.pointLights.needsUpdate=q,w.pointLightShadows.needsUpdate=q,w.spotLights.needsUpdate=q,w.spotLightShadows.needsUpdate=q,w.rectAreaLights.needsUpdate=q,w.hemisphereLights.needsUpdate=q}function O0(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(w,q,ct){let tt=qt.get(w);tt.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),qt.get(w.texture).__webglTexture=q,qt.get(w.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:ct,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,q){let ct=qt.get(w);ct.__webglFramebuffer=q,ct.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(w,q=0,ct=0){G=w,L=q,X=ct;let tt=null,st=!1,Pt=!1;if(w){let Lt=qt.get(w);if(Lt.__useDefaultFramebuffer!==void 0){Mt.bindFramebuffer(z.FRAMEBUFFER,Lt.__webglFramebuffer),ot.copy(w.viewport),pt.copy(w.scissor),Bt=w.scissorTest,Mt.viewport(ot),Mt.scissor(pt),Mt.setScissorTest(Bt),Y=-1;return}else if(Lt.__webglFramebuffer===void 0)Kt.setupRenderTarget(w);else if(Lt.__hasExternalTextures)Kt.rebindTextures(w,qt.get(w.texture).__webglTexture,qt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let se=w.depthTexture;if(Lt.__boundDepthTexture!==se){if(se!==null&&qt.has(se)&&(w.width!==se.image.width||w.height!==se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Kt.setupDepthRenderbuffer(w)}}let Ot=w.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Pt=!0);let jt=qt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(jt[q])?tt=jt[q][ct]:tt=jt[q],st=!0):w.samples>0&&Kt.useMultisampledRTT(w)===!1?tt=qt.get(w).__webglMultisampledFramebuffer:Array.isArray(jt)?tt=jt[ct]:tt=jt,ot.copy(w.viewport),pt.copy(w.scissor),Bt=w.scissorTest}else ot.copy(kt).multiplyScalar(Tt).round(),pt.copy(re).multiplyScalar(Tt).round(),Bt=he;if(ct!==0&&(tt=F),Mt.bindFramebuffer(z.FRAMEBUFFER,tt)&&Mt.drawBuffers(w,tt),Mt.viewport(ot),Mt.scissor(pt),Mt.setScissorTest(Bt),st){let Lt=qt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+q,Lt.__webglTexture,ct)}else if(Pt){let Lt=q;for(let Ot=0;Ot<w.textures.length;Ot++){let jt=qt.get(w.textures[Ot]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ot,jt.__webglTexture,ct,Lt)}}else if(w!==null&&ct!==0){let Lt=qt.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,ct)}Y=-1};function Xd(w){let q=qt.get(w);return(q.__readFormat!==w.format||q.__readType!==w.type)&&(q.__readFormat=w.format,q.__readType=w.type,q.__formatReadable=ce.textureFormatReadable(w.format),q.__typeReadable=ce.textureTypeReadable(w.type)),q}this.readRenderTargetPixels=function(w,q,ct,tt,st,Pt,Vt,Lt=0){if(!(w&&w.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot){let jt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);try{let se=w.textures[Lt],ye=se.format,$t=se.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt);let ge=Xd(se);if(ge.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=w.width-tt&&ct>=0&&ct<=w.height-st&&z.readPixels(q,ct,tt,st,yt.convert(ye),yt.convert($t),Pt)}finally{Mt.bindFramebuffer(z.READ_FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(w,q,ct,tt,st,Pt,Vt,Lt=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=qt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Vt!==void 0&&(Ot=Ot[Vt]),Array.isArray(Ot)&&(Ot=Ot[0]),Ot)if(q>=0&&q<=w.width-tt&&ct>=0&&ct<=w.height-st){let jt=Mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,Ot);let se=w.textures[Lt],ye=se.format,$t=se.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Lt);let ge=Xd(se);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ke),z.bufferData(z.PIXEL_PACK_BUFFER,Pt.byteLength,z.STREAM_READ),z.readPixels(q,ct,tt,st,yt.convert(ye),yt.convert($t),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),Mt.bindFramebuffer(z.READ_FRAMEBUFFER,jt);let ke=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await xm(z,ke,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ke),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Pt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ke),z.deleteSync(ke),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,q=null,ct=0){let tt=Math.pow(2,-ct),st=Math.floor(w.image.width*tt),Pt=Math.floor(w.image.height*tt),Vt=q!==null?q.x:0,Lt=q!==null?q.y:0;Kt.setTexture2D(w,0),Mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,ct,0,0,Vt,Lt,st,Pt),Mt.unbindTexture()},this.copyTextureToTexture=function(w,q,ct=null,tt=null,st=0,Pt=0){let Vt,Lt,Ot,jt,se,ye,$t,ge,Ke,ke=w.isCompressedTexture?w.mipmaps[Pt]:w.image;if(ct!==null)Vt=ct.max.x-ct.min.x,Lt=ct.max.y-ct.min.y,Ot=ct.isBox3?ct.max.z-ct.min.z:1,jt=ct.min.x,se=ct.min.y,ye=ct.isBox3?ct.min.z:0;else{let Ae=Math.pow(2,-st);Vt=Math.floor(w.width*Ae),Lt=Math.floor(w.height*Ae),w.isDataArrayTexture?Ot=ke.depth:w.isData3DTexture?Ot=Math.floor(ke.depth*Ae):Ot=1,jt=0,se=0,ye=0}tt!==null?($t=tt.x,ge=tt.y,Ke=tt.z):($t=0,ge=0,Ke=0);let Oe=yt.convert(q.format),vn=yt.convert(q.type),Wt;q.isData3DTexture?(Kt.setTexture3D(q,0),Wt=z.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(Kt.setTexture2DArray(q,0),Wt=z.TEXTURE_2D_ARRAY):(Kt.setTexture2D(q,0),Wt=z.TEXTURE_2D),Mt.activeTexture(z.TEXTURE0),Mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,q.flipY),Mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Mt.pixelStorei(z.UNPACK_ALIGNMENT,q.unpackAlignment);let Rn=Mt.getParameter(z.UNPACK_ROW_LENGTH),Le=Mt.getParameter(z.UNPACK_IMAGE_HEIGHT),Ks=Mt.getParameter(z.UNPACK_SKIP_PIXELS),yn=Mt.getParameter(z.UNPACK_SKIP_ROWS),_l=Mt.getParameter(z.UNPACK_SKIP_IMAGES);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,ke.width),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ke.height),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,jt),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,se),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ye);let Ts=w.isDataArrayTexture||w.isData3DTexture,js=q.isDataArrayTexture||q.isData3DTexture;if(w.isDepthTexture){let Ae=qt.get(w),pn=qt.get(q),yi=qt.get(Ae.__renderTarget),Ge=qt.get(pn.__renderTarget);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,yi.__webglFramebuffer),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let rn=0;rn<Ot;rn++)Ts&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(w).__webglTexture,st,ye+rn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(q).__webglTexture,Pt,Ke+rn)),z.blitFramebuffer(jt,se,jt+Vt,se+Lt,$t,ge,$t+Vt,ge+Lt,z.DEPTH_BUFFER_BIT,z.NEAREST);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(st!==0||w.isRenderTargetTexture||qt.has(w)){let Ae=qt.get(w),pn=qt.get(q);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,V),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,H);for(let yi=0;yi<Ot;yi++)Ts?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ae.__webglTexture,st,ye+yi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ae.__webglTexture,st),js?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,pn.__webglTexture,Pt,Ke+yi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,pn.__webglTexture,Pt),st!==0?z.blitFramebuffer(jt,se,jt+Vt,se+Lt,$t,ge,$t+Vt,ge+Lt,z.COLOR_BUFFER_BIT,z.NEAREST):js?z.copyTexSubImage3D(Wt,Pt,$t,ge,Ke+yi,jt,se,Vt,Lt):z.copyTexSubImage2D(Wt,Pt,$t,ge,jt,se,Vt,Lt);Mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else js?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Wt,Pt,$t,ge,Ke,Vt,Lt,Ot,Oe,vn,ke.data):q.isCompressedArrayTexture?z.compressedTexSubImage3D(Wt,Pt,$t,ge,Ke,ke.width,ke.height,Ot,Oe,ke.data):z.texSubImage3D(Wt,Pt,$t,ge,Ke,Vt,Lt,Ot,Oe,vn,ke):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Pt,$t,ge,Vt,Lt,Oe,vn,ke.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Pt,$t,ge,ke.width,ke.height,Oe,ke.data):z.texSubImage2D(z.TEXTURE_2D,Pt,$t,ge,Vt,Lt,Oe,vn,ke);Mt.pixelStorei(z.UNPACK_ROW_LENGTH,Rn),Mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Le),Mt.pixelStorei(z.UNPACK_SKIP_PIXELS,Ks),Mt.pixelStorei(z.UNPACK_SKIP_ROWS,yn),Mt.pixelStorei(z.UNPACK_SKIP_IMAGES,_l),Pt===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&z.generateMipmap(Wt),Mt.unbindTexture()},this.initRenderTarget=function(w){qt.get(w).__webglFramebuffer===void 0&&Kt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Kt.setTextureCube(w,0):w.isData3DTexture?Kt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Kt.setTexture2DArray(w,0):Kt.setTexture2D(w,0),Mt.unbindTexture()},this.resetState=function(){L=0,X=0,G=null,Mt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}};var Ci={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var et=n=>document.querySelector(n),Qt=(n,t,e)=>Math.max(t,Math.min(e,n)),Nn=(n,t,e)=>n+(t-n)*e,gn=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),zt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},zf=new Map;function Ih(n,t){let e=n+JSON.stringify(t||{});return zf.has(e)||zf.set(e,new Gn({color:n,flatShading:!0,...t})),zf.get(e)}function en(n,t,e,i,s=0,r=0,o=0,a){let l=new oe(new an(n,t,e),Ih(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function Gs(n,t,e,i="#10141c",s="#ffffff"){let r=document.createElement("canvas");r.width=512,r.height=Math.round(512*e/t);let o=r.getContext("2d");o.fillStyle=i,o.fillRect(0,0,r.width,r.height),o.fillStyle="#3d8bff",o.fillRect(0,r.height-10,r.width,10);let a=r.height*.5;for(o.font=`700 ${a}px system-ui, sans-serif`;o.measureText(n).width>470;)o.font=`700 ${--a}px system-ui, sans-serif`;o.fillStyle=s,o.textAlign="center",o.textBaseline="middle",o.fillText(n,256,r.height/2);let l=new Hi(r);return l.colorSpace=on,new oe(new Kn(t,e),new Ee({map:l}))}function Un(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function hi(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var kf=null;function ps(){if(kf)return kf;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),kf=new Hi(n)}function yo(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new fe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let u=n[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==n[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=rg(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let p=rg(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function rg(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?Dn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new We(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let v=h.getComponent(f,p);a.setComponent(f+u,p,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var n1=new Float64Array(1),nw=new Int32Array(n1.buffer);var qe={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}}},Ph={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},Vs=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"]];function Gf(n){let t=Vs[+/^tour-(\d{1,2})$/.exec(n)?.[1]-1];if(t)return{name:t[0],place:t[1],layout:t[2],old:!1};let e=/^\d{4}-/.test(n)&&n<"2027-01-01",i=Un(hi(n))(),s=Object.keys(qe).slice(0,e?3:void 0),r=s[Math.floor(i*s.length)],o=Un(hi(n+"name")),[a,l]=qe[r].names,c=f=>f[Math.floor(o()*f.length)],h=`${c(a)} ${c(l)}`,u=Object.keys(Ph);return{name:h,place:r,layout:e?"classic":u[Math.floor(o()*u.length)],old:e}}function _e(n){return yo(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Et(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let u=0;u<c;u++)h.set([l.r,l.g,l.b],u*3);return a.setAttribute("color",new We(h,3)),a}))}var pe=(n,t,e,i=7)=>new ci(n,t,e,i),nn=(n,t,e=8)=>new Ns(n,t,e),ie=(n,t,e)=>new an(n,t,e),ei=(n,t=0)=>new Gi(n,t),Hf=(n,t)=>{let e=new Hn(n,10,5);return e.scale(1,t/n*2,1),e},i1=(n,t,e,i)=>{let s=new Ns(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},s1=(n,t,e)=>{let i=new kn([new ut(-n/2,0),new ut(n/2,0),new ut(0,t)]),s=new ls(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},r1=()=>{let n=new kn([new ut(-2.1,0),new ut(.2,0),new ut(.2,5.6)]),t=new ls(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},$i=new Ee({vertexColors:!0}),ms=n=>{let t=_e(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},Lh={woods:()=>[_e([[pe(.3,.45,2),7030572,0,1],[nn(2.7,3.6),2256956,0,3.3],[nn(2.1,3.2),2918471,0,4.9],[nn(1.4,2.6),4629589,0,6.4]]),_e([[pe(.28,.4,2.6),7030572,0,1.3],[new Gi(2.1,0),6989882,0,3.9],[new Gi(1.5,0),9223234,1.1,4.8],[new Gi(1.3,0),5216828,-1.2,3.4]]),_e([[new zn(1.5),9147012,0,.6]])],desert:()=>[_e([[pe(.55,.65,5,8),4160850,0,2.5],[new Hn(.55,8,4),4160850,0,5],[pe(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[pe(.36,.36,1.8),4951388,1.6,3.2],[new Hn(.36,7,4),4951388,1.6,4.1],[pe(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[pe(.33,.33,1.3),4951388,-1.35,3.8]]),_e([[pe(1.9,2.4,3.2,7),11558975,0,1.6],[pe(1.4,1.75,2.2,7),12875082,.2,4.2],[pe(1.1,1.3,.7,7),9324084,.2,5.6]]),_e([[new zn(1.6),11888703,0,.5],[new zn(.8),13206614,1.7,.2]])],highlands:()=>[_e([[pe(.25,.35,1.4),5917252,0,.7],[nn(2.2,4.2,7),3036240,0,3],[nn(1.6,3.2,7),3893344,0,4.9],[nn(.95,2,7),15922943,0,6.2]]),_e([[nn(2.6,4.6,5),7831708,0,2.3],[nn(1.15,2,5),16054271,0,3.75]]),_e([[new zn(1.7),9410476,0,.6],[new zn(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([pe(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([i1(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[_e([...n,...t,[ei(.26),7031340,e(6)-.3,7.45,.2],[ei(.26),7031340,e(6)+.15,7.4,-.25]]),_e([[ei(1.3,1),5085768,0,.7],[ei(1,1),7189070,1.1,.5],[ei(.3),16740241,.3,1.9,.5],[ei(.26),16765788,1.3,1.4,.3],[ei(.26),16740241,-.6,1.5,-.6]]),_e([[new zn(1.4),13218956,0,.4],[new zn(.8),14469538,1.4,.1]])]},city:()=>[_e([[ie(1.8,.8,1.8),5857656,0,.4],[pe(.16,.2,2.4,6),5522236,0,1.9],[ei(1.35,1),4164188,0,3.8],[ei(.9,1),5217644,.8,4.5]]),_e([[pe(.12,.16,6,6),3817560,0,3],[ie(.5,3.2,1.5),1448492,0,5.2]]),_e([[ie(3.2,1.1,1.3),5660280,0,.5],[ie(3.4,.2,1.5),8094882,0,1.1]]),ms([[ie(.6,2.7,.12),16727972,0,5.2,.55],[ie(.6,2.7,.12),3135743,0,5.2,-.55],[ie(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[_e([[pe(.26,.42,2.8,6),5980216,0,1.4],[ei(1.9,1),15967936,0,3.9],[ei(1.4,1),16368597,1.4,4.3,.4],[ei(1.35,1),15239854,-1.4,3.6,-.3],[ei(1.1,1),16504803,.1,5.2,-.5]]),_e([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[pe(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[nn(.55,1.5,4),9420894,t*1.2,i,e],[nn(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),_e([[ie(1,.3,1),10133664,0,.15],[pe(.2,.26,1.1,6),9080976,0,.8],[ie(.8,.16,.8),10133664,0,1.4],[ie(.14,.5,.14),9080976,.27,1.7,.27],[ie(.14,.5,.14),9080976,-.27,1.7,.27],[ie(.14,.5,.14),9080976,.27,1.7,-.27],[ie(.14,.5,.14),9080976,-.27,1.7,-.27],[nn(.85,.5,4),8225924,0,2.2]]),null,ms([[ie(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[_e([[pe(.16,.4,4.6,6),2826790,0,2.3],[pe(.07,.14,2,5),3484206,.75,3.5,0,-.9],[pe(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[pe(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),_e([[pe(.85,.95,4.6,6),4866896,0,2.3],[pe(.75,.85,3.3,6),3946050,1.35,1.6,.4],[pe(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[pe(.65,.75,1.6,6),4537930,.4,.8,1.4]]),_e([[new zn(1.5),3813432,0,.5],[new zn(.75),4865092,1.6,.2]]),null,ms([[Hf(2.5,.14),16734740,.3,.02],[Hf(1.5,.2),16752688,.5,.03]])]},Dh={woods:()=>({solid:_e([[pe(2.1,3.3,13,8),15327954,0,6.5],[pe(2.5,2.5,.5,8),8016440,0,12.8],[nn(2.6,3,8),10829871,0,14.6],[ie(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[ie(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[ie(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:_e([[pe(3.4,5,10,8),11031866,0,5],[pe(2.2,3,6,8),12875082,0,13],[new zn(4.2),11558975,.4,19],[pe(4.6,6,8,9),12083778,11,4,-3],[pe(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:_e([[ie(9,4,7),8015412,0,2],[ie(9.2,.5,7.2),6109734,0,4.1],[s1(10.4,3.6,8.6),15922943,0,4.3],[ie(1.1,3.4,1.1),7171964,2.8,7,-1],[ie(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:ms([[ie(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[ie(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:_e([[pe(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[pe(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[pe(2.3,2.3,.4,12),3095116,0,18.4],[nn(1.7,1.7,12),13184820,0,21.4]]),glow:ms([[pe(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:_e([[new jn(13,.35,6,40),8423592,0,17],[ie(1,19,1),5857656,-4,8.6,1.6,-.42],[ie(1,19,1),5857656,4,8.6,1.6,.42],[ie(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[ie(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:ms([[new jn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[ie(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:_e([[ie(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[ie(t,2.4,t),n%2?15852752:15325376,0,e],[nn(t*1.06,1.3,4),4020840,0,e+1.75],[ie(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[pe(.1,.16,3,5),14066748,0,18]]),glow:ms([0,1,2,3].map(n=>[ie(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:_e([[nn(4.6,22,6),3090224,0,10.5],[nn(3.4,14,6),3879484,5.6,6.6,1.5],[nn(2.8,10,6),2761258,-4.6,4.6,2]]),glow:ms([[Hf(7.4,.3),16734740,.6,.1,.6],[ie(.34,7,.3),16742946,.7,5,3.05,.12],[ie(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36})},og=()=>_e([[ie(1.6,.7,4.6),16250094,0,.3],[ie(1.7,.2,4.7),3108804,0,.62],[pe(.07,.09,6.4,5),9071176,0,3.8,.3],[r1(),16777215,0,1]]);function ag(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=Un(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new Hi(n);r.wrapS=r.wrapT=Is,r.colorSpace=on;let o=Object.assign(new Gn({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let u=new an(l,c+24,h),f=u.attributes.uv,d=u.attributes.normal;for(let v=0;v<f.count;v++)f.setXY(v,d.getY(v)?.01:f.getX(v)*l/16,d.getY(v)?.01:f.getY(v)*(c+24)/32);u.translate(0,c/2-12,0);let p=v=>ms([[ie(l+.5,.35,.3),v,0,c-.6,h/2+.1],[ie(l+.5,.35,.3),v,0,c-.6,-h/2-.1],[ie(.3,.35,h+.5),v,l/2+.1,c-.6],[ie(.3,.35,h+.5),v,-l/2-.1,c-.6],[ie(.4,c*.55,.4),v,l/2+.05,c*.7,h/2+.05]]);return{geo:u,material:o,frames:[16727972,3135743,16763210].map(p)}})}var le=8,fi=2,Mo=B,Vf=200,ui=(n,t)=>n.bank*Qt(t,-le-1,le+1),lg=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function o1(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=Un(7),s=o=>(o+le)/(le*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let u=0;u<5;u++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new Hi(t);return r.wrapS=r.wrapT=Is,r.colorSpace=on,r}var Ws=o1(),So=new Qn({color:14673132,metalness:.8,roughness:.38,side:Ue}),Wn=new Gn({vertexColors:!0,flatShading:!0}),cg=new Ee({color:new Et(16767392).multiplyScalar(2.4)});function Wf(n,t){let e=new Ce,i=v=>Object.assign(v,{userData:{own:!0}}),s=new Hn(760,32,40),r=[],o=new Et,[a,l,c]=n.sky.map(v=>new Et(v)),h=s.attributes.position;for(let v=0;v<h.count;v++){let m=h.getY(v);m<110?o.lerpColors(c,l,Qt(m/110,0,1)):o.lerpColors(l,a,Qt((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Gt(r,3)),e.add(new oe(s,i(new Ee({vertexColors:!0,side:ln,fog:!1,depthWrite:!1,toneMapped:!0}))));let u=new Mo(190,115,600),f=new wi(i(new li({map:ps(),color:n.sun,fog:!1,transparent:!0,opacity:n.stars?.3:.75,blending:bn,depthWrite:!1})));f.position.copy(u),f.scale.set(420,300,1),e.add(f);let d=new oe(new Ds(30,32),i(new Ee({color:new Et(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));d.position.copy(u),d.lookAt(0,0,0),e.add(d);for(let v=0;v<12;v++){let m=v/12*Math.PI*2+t()*.3,x=560,M=90+t()*150,T=new wi(i(new li({map:ps(),color:n.cloud,fog:!1,transparent:!0,opacity:.35+t()*.3,depthWrite:!1})));T.position.set(Math.sin(m)*x,M,Math.cos(m)*x),T.scale.set(160+t()*180,18+t()*30,1),e.add(T)}if(n.stars){let v=[];for(let M=0;M<260;M++){let T=t()*Math.PI*2,S=.25+t()*1.2,R=740;v.push(Math.sin(T)*Math.cos(S)*R,Math.sin(S)*R,Math.cos(T)*Math.cos(S)*R)}let m=new fe;m.setAttribute("position",new Gt(v,3));let x=new Ls(m,i(new os({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.peak){let{x:v,r:m,h:x,color:M,top:T,glow:S}=n.peak,R=.72,y=C=>new Et(C).lerp(c,S?.14:.32),g=(C,U,W,F,V,H=1)=>{let L=new oe(new ci(U,C,F-W,18,1,!0),i(new Ee({color:S&&H>1?new Et(V).multiplyScalar(H):y(V),fog:!1})));L.position.set(v,(W+F)/2-45,590),e.add(L)},b=S?26:8,P=C=>m+(b-m)*(1-(1-C)**1.7);for(let C=0;C<6;C++)g(P(C/6),P((C+1)/6),x*C/6,x*(C+1)/6,!S&&(C+1)/6>R?T:M);if(S){g(b-1,b-5,x-1,x+3,T,2.4);let C=new wi(i(new li({map:ps(),color:T,fog:!1,transparent:!0,opacity:.55,blending:bn,depthWrite:!1})));C.position.set(v,x-30,560),C.scale.set(230,170,1),e.add(C)}}function p(v,m,x,M){let T=[],S=[],R=[],y=[],b=(F,V,H,L)=>{T.push(Math.sin(F)*H,V,Math.cos(F)*H),S.push(L.r,L.g,L.b)};for(let F=0;F<84;F++){let V=F/84*Math.PI*2,H=V+Math.PI*2/84*(.7+t()*.3),L=m*(.3+t()**2*.7)-25;b(V,-70,v,M),b(H,-70,v,M),b(H,L,v,x),b(V,-70,v,M),b(H,L,v,x),b(V,L,v,x);for(let X=0;X<9;X++){let G=V+(H-V)*(.12+t()*.76),Y=-20+t()*(L+14);if(Y>L-5)continue;R.push(Math.sin(G)*(v-3),Y,Math.cos(G)*(v-3));let K=new Et(t()<.7?16765066:t()<.5?8378623:16748496);y.push(K.r,K.g,K.b)}}let P=new fe;P.setAttribute("position",new Gt(T,3)),P.setAttribute("color",new Gt(S,3));let C=new oe(P,i(new Ee({vertexColors:!0,fog:!1,side:Ue})));C.frustumCulled=!1,e.add(C);let U=new fe;U.setAttribute("position",new Gt(R,3)),U.setAttribute("color",new Gt(y,3));let W=new Ls(U,i(new os({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));W.frustumCulled=!1,e.add(W)}return n.hills.forEach((v,m)=>{let x=660-m*55,M=96,T=[],S=[],R=new Et(v).lerp(c,[.5,.28,.08][m]),y=n.patchName==="ice"?new Et(16180978).lerp(c,[.35,.2,.05][m]):null,g=(n.tall||[150,100,55])[m],b=[];if(n.skyline)return p(x,g,R,R.clone().lerp(c,.3));for(let U=0;U<M;U++)b.push((U%2?.35+t()*.3:.65+t()*.35)*g*(.75+.25*Math.sin(U*.37+m*2)));for(let U=0;U<M;U++){let W=U/M*Math.PI*2,F=(U+1)/M*Math.PI*2,V=b[U],H=b[(U+1)%M],L=(ot,pt)=>[Math.sin(ot)*x,pt,Math.cos(ot)*x],X=(ot,pt)=>ot.forEach((Bt,rt)=>{T.push(...Bt),S.push(pt[rt].r,pt[rt].g,pt[rt].b)}),G=R.clone().lerp(c,.35);X([L(W,-70),L(F,-70),L(F,H-25)],[G,G,R]),X([L(W,-70),L(F,H-25),L(W,V-25)],[G,R,R]);let Y=b[(U+M-1)%M],K=F-W;if(y&&V>g*.62&&V>=Y&&V>=H){let ot=(pt,Bt)=>[Math.sin(pt)*(x-2),Bt,Math.cos(pt)*(x-2)];X([ot(W,V-25),ot(W-K*.55,V+(Y-V)*.55-25),ot(W+K*.55,V+(H-V)*.55-25)],[y,y,y])}}let P=new fe;P.setAttribute("position",new Gt(T,3)),P.setAttribute("color",new Gt(S,3));let C=new oe(P,i(new Ee({vertexColors:!0,fog:!1,side:Ue})));C.frustumCulled=!1,e.add(C)}),e}function a1(n,t){n.updateMatrixWorld(!0);let e=[],i=o=>{o.userData.moving||o.userData.keep||(o.isMesh&&!o.isInstancedMesh&&o.material.isMeshLambertMaterial&&!o.material.map&&!o.material.vertexColors&&e.push(o),o.children.forEach(i))};i(n);let s=new Map,r=new B;for(let o of e){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();a.deleteAttribute("uv"),a.applyMatrix4(o.matrixWorld);let l=o.material.color,c=a.attributes.position.count,h=new Float32Array(c*3);for(let f=0;f<c;f++)h.set([l.r,l.g,l.b],f*3);a.setAttribute("color",new We(h,3));let u=t(r.setFromMatrixPosition(o.matrixWorld).z);s.has(u)||s.set(u,[]),s.get(u).push(a),o.geometry.dispose(),o.removeFromParent()}for(let[o,a]of s){let l=new oe(yo(a),Wn);l.castShadow=!0,o.add(l),a.forEach(c=>c.dispose())}}function Xf(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==Ws&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function hg(n,t){let e=[new Mo(0,0,-60),new Mo(0,0,0),new Mo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=Qt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=Qt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}var ug=391;function fg(n){let t=Un(hi(n));for(let e=0;e<ug;e++)t();return hg(t,Ph[Gf(n).layout])}function dg(n,t,e){Xf(n,e);let i=new Ce,s=new Ce;i.add(s),n.add(i);let r=new Map,o=(_,A=i)=>{let N=(A===s?"x":"w")+Math.floor(_/Vf);if(!r.has(N)){let D=new Ce;D.userData.z=(Math.floor(_/Vf)+.5)*Vf,A.add(D),r.set(N,D)}return r.get(N)},a=Un(hi(t)),l=Un(hi(t+"scenery")),c=Un(hi(t+"features")),{name:h,place:u,layout:f,old:d}=Gf(t),p=qe[u],v=Ph[f];for(let _=0;_<ug;_++)a();let m=Wf(p,l);n.add(m),n.fog=new sr(p.fog,.0023);let x=hg(a,v),M=new ao(x,!1,"centripetal"),T=Math.floor(M.getLength()/fi),S=[];for(let _=0;_<=T;_++){let A=_/T,N=M.getPointAt(A),D=M.getTangentAt(A).setY(0).normalize();S.push({pos:N,t:D,r:new Mo(D.z,0,-D.x),patch:!1,lift:0,curve:0,bank:0})}for(let _=3;_<T-3;_++)S[_].curve=gn(Math.atan2(S[_-3].t.x,S[_-3].t.z),Math.atan2(S[_+3].t.x,S[_+3].t.z))/(6*fi);let R=24,y=T-40,g=y-R,b=_=>Math.floor(R+g*_);for(let _=0;_<6;_++){let A=b(.08+_*.15+a()*.05);for(let N=A;N<A+30;N++)S[N]&&(S[N].patch=!0)}for(let _=0;_<v.ramps;_++){let A=b(.14+_*.9/v.ramps+a()*.03);for(let N=0;N<8;N++)S[A+N].lift=2.6*(N+1)/8}S.forEach(_=>_.y=_.pos.y+_.lift);let P=[1,2,3,4].map(_=>b(_/5)+10),C=[];for(let _=0;_<60&&!d&&C.length<v.tunnels;_++){let A=b(.07+c()*.8),N=A+34+Math.floor(c()*26);if(!(N>y-40||P.some(D=>D>A-10&&D<N+10)||C.some(D=>A<D.b+70&&N>D.a-70))&&!S.slice(A-14,N+20).some(D=>D.lift||Math.abs(D.curve)>.02)){C.push({a:A,b:N});for(let D=A;D<=N;D++)S[D].tunnel=!0}}let U=(_,A=0)=>C.some(N=>_>N.a-A&&_<N.b+A),W=[];if(p.river)for(let _=0;_<4;_++){let A=b(.03+_*.24+c()*.05);W.push({from:A,to:Math.min(T-4,A+70+Math.floor(c()*70)),side:c()<.5?1:-1})}let F=(_,A,N)=>N>12&&N<24&&W.some(D=>D.side===A&&_>D.from-3&&_<D.to+3),V=(_,A)=>_.map((N,D)=>{let Z=0,j=0;for(let $=Math.max(0,D-A);$<=Math.min(T,D+A);$++)Z+=_[$],j++;return Z/j}),H=V(S.map(_=>_.curve),8).map((_,A)=>S.slice(Math.max(0,A-6),A+12).some(N=>N.lift)||A<R+10?0:Qt(-_*6.5,-.12,.12));V(H,5).forEach((_,A)=>S[A].bank=_);let L=(_,A,N,D,Z,j,$,it=!0,ft=0,Ct=T)=>{let O=[],ht=[],gt=[],yt=new Et,wt=$===Ws;for(let at=ft;at<Ct;at++){let Ht=S[at],Rt=S[at+1],St=(dn,vi,Uo)=>[dn.pos.x+dn.r.x*vi,(j&&!(Rt.lift<Ht.lift)?dn.y:dn.pos.y)+ui(dn,vi)+Uo,dn.pos.z+dn.r.z*vi],Yt=[St(Ht,_,N),St(Ht,A,D),St(Rt,A,D),St(Ht,_,N),St(Rt,A,D),St(Rt,_,N)];yt.set(Z(at));for(let dn of Yt)O.push(...dn),ht.push(yt.r,yt.g,yt.b);let ve=at*fi/(le*2),Qe=(at+1)*fi/(le*2);gt.push(0,ve,1,ve,1,Qe,0,ve,1,Qe,0,Qe)}let At=new fe;At.setAttribute("position",new Gt(O,3)),At.setAttribute("color",new Gt(ht,3)),At.setAttribute("uv",new Gt(gt,2)),At.computeVertexNormals();let bt=new oe(At,$?.isMaterial?$:Object.assign(new Gn({vertexColors:!0,side:Ue,map:wt?Ws:null}),{userData:{own:!wt}}));wt&&(bt.material.userData.own=!0),bt.receiveShadow=it,bt.frustumCulled=!1,i.add(bt)};L(le,-le,0,0,_=>S[_].lift?4033535:S[_].patch?p.patch:p.road,!0,Ws),L(.16,-.16,.03,.03,_=>_%6<3&&!S[_].patch&&!S[_].lift?16774872:S[_].patch?p.patch:p.road,!0);for(let _ of[-1,1]){let A=(D,Z,j,$,it,ft=!0)=>_>0?L(Z,D,$,j,it,ft):L(-D,-Z,j,$,it,ft);A(le-.5,le-.2,.035,.035,D=>S[D].patch?p.patch:15922423);let N=D=>D%2?16250094:14689836;A(le-.05,le+.2,.02,.18,N),A(le+.2,le+.62,.18,.18,N),A(le+.62,le+.82,.18,0,N),A(le+.82,le+1.3,-.02,-.02,()=>3948359),A(le+1.3,26,-.05,-3,()=>p.ground,!1),A(26,80,-3,-28,()=>p.ground,!1),A(80,130,-28,-52,()=>p.ground,!1);for(let[D,Z]of[[.42,.62],[.74,.94]])L(_*(le+.98),_*(le+.98),D,Z,()=>16777215,!0,So,!1)}let X=p.sea&&Object.assign(new cr({color:p.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),G=new oe(new Kn(6e3,6e3),X||Ih(p.ground));G.rotation.x=-Math.PI/2,G.position.set(0,p.sea?p.sea.y:-58,1200),G.userData.keep=!0,i.add(G);let Y=_=>Object.assign(new Ee({color:new Et(p.river.color).multiplyScalar(p.river.glow*_),side:Ue}),{userData:{own:!0}});for(let{from:_,to:A,side:N}of W){let D=Z=>-.05-(Z-le-1.3)/16.7*2.95;L(N*14.5,N*21.5,D(14.5)+.06,D(21.5)+.06,()=>16777215,!1,Y(.55),!1,_,A),L(N*16,N*20,D(16)+.1,D(20)+.1,()=>16777215,!1,Y(1),!1,_,A)}for(let{a:_,b:A}of C){for(let bt of[-1,1])L(bt*(le+.8),bt*10.6,.01,.01,()=>4870504,!1,null,!0,_,A);let N=12,D=[],Z=[],j=new Et,$=(bt,at,Ht,Rt,St,Yt=0)=>{let ve=S[bt],Qe=at/N*Math.PI,dn=Math.cos(Qe)*(Ht+Yt),vi=ve.pos.y+St+Math.sin(Qe)*(Rt+Yt);return[ve.pos.x+ve.r.x*dn,vi,ve.pos.z+ve.r.z*dn]},it=(bt,at,Ht,Rt,St)=>{D.push(...bt,...at,...Ht,...bt,...Ht,...Rt),j.set(St);for(let Yt=0;Yt<6;Yt++)Z.push(j.r,j.g,j.b)},ft=Array.from({length:A-_+3},()=>Array.from({length:N+1},()=>c()*2.6)),Ct=new Et(p.ground).multiplyScalar(p.dim?1.25:.82),O=Ct.clone().multiplyScalar(.86);for(let bt=_;bt<A;bt+=2)for(let at=0;at<N;at++){let Ht=Math.min(A,bt+2),Rt=bt-_,St=Ht-_;it($(bt,at,10.4,9.5,-1.2),$(bt,at+1,10.4,9.5,-1.2),$(Ht,at+1,10.4,9.5,-1.2),$(Ht,at,10.4,9.5,-1.2),Rt/2%6<1?9147832:5857919),it($(bt,at,16,14.5,-4,ft[Rt][at]),$(bt,at+1,16,14.5,-4,ft[Rt][at+1]),$(Ht,at+1,16,14.5,-4,ft[St][at+1]),$(Ht,at,16,14.5,-4,ft[St][at]),(Rt/2+at)%2?Ct:O)}for(let bt of[_,A])for(let at=0;at<N;at++)it($(bt,at,10.4,9.5,-1.2),$(bt,at+1,10.4,9.5,-1.2),$(bt,at+1,16,14.5,-4,ft[bt-_][at+1]),$(bt,at,16,14.5,-4,ft[bt-_][at]),4870248);let ht=new fe;ht.setAttribute("position",new Gt(D,3)),ht.setAttribute("color",new Gt(Z,3)),ht.computeVertexNormals();let gt=new oe(ht,Object.assign(new Gn({vertexColors:!0,side:Ue}),{userData:{own:!0}}));gt.castShadow=!0,i.add(gt);let yt=[],wt=(bt,at,Ht,Rt,St)=>{let Yt=(Uo,gl)=>$(Uo,gl,St,St-.9,-1.2),ve=Yt(bt,at),Qe=Yt(bt,Rt),dn=Yt(Ht,Rt),vi=Yt(Ht,at);yt.push(...ve,...Qe,...dn,...ve,...dn,...vi)};for(let bt=_;bt<A;bt+=2)for(let[at,Ht]of[[2.6,2.7],[N-2.7,N-2.6]])wt(bt,at,Math.min(A,bt+2),Ht,10.25);for(let bt of[_,A]){let at=S[bt],Ht=bt===_?-.08:.08;for(let Rt=0;Rt<N;Rt++){let St=ve=>(ve[0]+=at.t.x*Ht,ve[2]+=at.t.z*Ht,ve),Yt=[$(bt,Rt,10.4,9.5,-1.2),$(bt,Rt+1,10.4,9.5,-1.2),$(bt,Rt+1,10.8,9.9,-1.2),$(bt,Rt,10.8,9.9,-1.2)].map(St);yt.push(...Yt[0],...Yt[1],...Yt[2],...Yt[0],...Yt[2],...Yt[3])}}let At=new fe;At.setAttribute("position",new Gt(yt,3)),i.add(new oe(At,Object.assign(new Ee({color:new Et(u==="city"?3135743:16763274).multiplyScalar(1.7),side:Ue}),{userData:{own:!0}})))}let K=new Ze,ot=(_,A,N,{parent:D=i,shadow:Z=!1}={})=>{let j=new Map;for(let $ of N){let it=o($.v.z,D);j.has(it)||j.set(it,[]),j.get(it).push($)}for(let[$,it]of j){let ft=new rs(_,A,it.length);it.forEach((Ct,O)=>{K.position.copy(Ct.v),K.rotation.set(0,Ct.rot||0,0),K.scale.setScalar(Ct.sc||1),K.updateMatrix(),ft.setMatrixAt(O,K.matrix)}),ft.castShadow=Z,ft.computeBoundingSphere(),$.add(ft)}},pt=(_,A,N)=>_.pos.y+ui(_,N*Math.min(A,le+1))-(A<26?.05+(A-le-1.3)/16.7*2.95:A<80?3+(A-26)/54*25:28+(A-80)/50*24),Bt=(_,A=le+5)=>S.every((N,D)=>D%4||(N.pos.x-_.x)**2+(N.pos.z-_.z)**2>(N.tunnel?Math.max(A,21):A)**2),rt=_=>!p.sea||_.y>p.sea.y+1.5,xt=[];for(let _=0;_<T;_+=3)for(let A of[-1,1]){if(a()<.25)continue;let N=13+a()*40,D=S[_],Z=D.pos.clone().addScaledVector(D.r,A*N);if(!Bt(Z))continue;Z.y=pt(D,N,A);let j={v:Z,sc:.7+a()*.8,rot:a()*7};rt(Z)&&!F(_,A,N)&&xt.push(j)}let[_t,Nt,Tt,Xt,we]=Lh[u](),kt=xt.filter((_,A)=>A%5);ot(_t,Wn,kt.filter((_,A)=>A%3),{shadow:!0}),ot(Nt,Wn,kt.filter((_,A)=>!(A%3)),{shadow:!0}),ot(Tt,Wn,xt.filter((_,A)=>!(A%5))),Xt&&ot(Xt,$i,kt.filter((_,A)=>!(A%3))),we&&ot(we,$i,xt.filter((_,A)=>!(A%5)));let re=[];for(let _=0;_<T;_+=2)for(let A of[-1,1]){let N=34+l()*60,D=S[_],Z=D.pos.clone().addScaledVector(D.r,A*N).addScaledVector(D.t,l()*4);if(!Bt(Z))continue;Z.y=pt(D,N,A);let j={v:Z,sc:.9+l()*1.1,rot:l()*7};rt(Z)&&!p.towers&&re.push(j)}if(ot(_t,Wn,re.filter((_,A)=>A%3),{parent:s}),ot(Nt,Wn,re.filter((_,A)=>!(A%3)),{parent:s}),Xt&&ot(Xt,$i,re.filter((_,A)=>!(A%3)),{parent:s}),p.towers){let _=[[],[],[]],A=D=>Math.min(...S.map((Z,j)=>j%3?1/0:Math.hypot(Z.pos.x-D.x,Z.pos.z-D.z))),N=[];for(let D=4;D<T;D+=9)for(let Z of[-1,1])for(let j of[25,48,72]){let $=S[D],it=j+c()*9,ft=$.pos.clone().addScaledVector($.r,Z*it);if(c()<.12||A(ft)<21||N.some(O=>(O.x-ft.x)**2+(O.z-ft.z)**2<400))continue;ft.y=pt($,it,Z),N.push(ft);let Ct=j===25?c()<.75?0:1:Math.floor(c()*3);_[Ct].push({v:ft,rot:Math.atan2($.t.x,$.t.z),tone:Math.floor(c()*3),far:j>60})}ag().forEach(({geo:D,material:Z,frames:j},$)=>{ot(D,Z,_[$].filter(it=>!it.far)),ot(D,Z,_[$].filter(it=>it.far),{parent:s}),j.forEach((it,ft)=>ot(it,$i,_[$].filter(Ct=>Ct.tone===ft)))})}let he=Dh[u](),k=[];for(let _=0;_<24&&k.length<3;_++){let A=b(.06+_%3*.3+c()*.24),N=c()<.5?1:-1,D=S[A],Z=he.off+c()*6,j=D.pos.clone().addScaledVector(D.r,N*Z);j.y=pt(D,Z,N)-.6,!(!Bt(j,he.off-12)||!rt(j)||k.some($=>$.v.distanceTo(j)<250))&&k.push({v:j,rot:Math.atan2(-D.r.x*N,-D.r.z*N)})}if(ot(he.solid,Wn,k,{shadow:!0}),he.glow&&ot(he.glow,$i,k),p.sea){let _=[];for(let A=10;A<T;A+=26)for(let N of[-1,1]){let D=S[A],Z=D.pos.clone().addScaledVector(D.r,N*(105+c()*90));Z.y=p.sea.y;let j={v:Z,rot:c()*7,sc:1.2+c()*1.4};Bt(Z,95)&&_.push(j)}ot(og(),Wn,_)}let Q=[];for(let _=0;_<T;_+=2)for(let A of[-1,1]){let N=le+2.4+l()*5,D=S[_],Z=D.pos.clone().addScaledVector(D.r,A*N).addScaledVector(D.t,l()*4);Z.y=pt(D,N,A);let j={v:Z,sc:.22+l()*.3,rot:l()*7};!U(_,3)&&!F(_,A,N)&&Q.push(j)}ot(_e([[nn(.9,1.6,5),p.tuft[0],0,.7],[nn(.7,1.1,5),p.tuft[1],.7,.5]]),Wn,Q,{parent:s});let J=[],lt=[];for(let _=8;_<T-4;_+=15){if(U(_,2))continue;let A=S[_],N=_/15%2<1?1:-1,D=Math.atan2(A.t.x,A.t.z)+(N>0?0:Math.PI),Z=A.pos.clone().addScaledVector(A.r,N*(le+2.1));Z.y=A.y-A.lift+ui(A,N*(le+1))-.1,J.push({v:Z,rot:D}),lt.push({v:Z.clone().addScaledVector(A.r,-N*1.7).add(new Mo(0,6.35,0)),rot:D})}ot(_e([[pe(.1,.16,6.5,6),4870236,0,3.25],[ie(1.9,.1,.1),4870236,-.9,6.5],[ie(.66,.12,.36),2895928,-1.7,6.46]]),Wn,J),ot(ie(.5,.07,.26),cg,lt);let nt=[];for(let _=0;_<=T;_+=2)for(let A of[-1,1]){let N=S[_],D=N.pos.clone().addScaledVector(N.r,A*(le+1.04));D.y=(_&&S[_-1].lift>N.lift?N.pos.y:N.y)+ui(N,A*(le+1))+.42,nt.push({v:D,rot:Math.atan2(N.t.x,N.t.z)})}ot(ie(.12,1.06,.16),Ih(5660009),nt);let vt=(_,A,N,D=7.6)=>{let Z=S[_],j=new Ce,$=le+1.7;for(let ft of[-$,$])en(.55,D+3,.55,5857648,ft,(D-3)/2,0,j),en(1.2,.5,1.2,2764600,ft,.1,0,j);for(let ft of[D-.2,D+2.1])en($*2+.55,.22,.3,5857648,0,ft,.12,j);for(let ft=-$+1.2;ft<$-1;ft+=2.4){let Ct=en(.12,2.6,.12,7634317,ft,D+.95,.2,j);Ct.rotation.z=Math.round(ft/2.4)%2?.75:-.75}let it=Gs(A,le*2-1,2.1,"#11141d","#ffffff");it.position.set(0,D+.95,-.14),it.rotation.y=Math.PI,j.add(it),en(le*2-.7,.22,.12,N,0,D+2,-.14,j),en(le*2-.7,.22,.12,N,0,D-.1,-.14,j);for(let ft of[-6,-2,2,6]){let Ct=new oe(new an(.5,.14,.2),cg);Ct.position.set(ft,D-.38,-.1),j.add(Ct)}j.position.set(Z.pos.x,Z.y,Z.pos.z),j.lookAt(j.position.clone().add(Z.t)),i.add(j)};for(let _=150,A=0;_<T-60;_+=190,A++){if(S[_].lift||U(_,8)||P.some(Z=>Math.abs(Z-_)<30))continue;let[N,D]=lg[A%lg.length];vt(_,N,D)}let mt=[],Dt=[R+6,R+20,y-20,y-6];for(let _ of Dt)for(let A of[-1,1]){let N=S[_],D=new Ce;for(let j=0;j<5;j++)en(1.7,1+j*.8,14,j%2?10134453:8555680,A*j*1.7,(1+j*.8)/2,0,D);for(let j of[-7,0,7])en(.22,9,.22,5857648,A*8.2,4.5,j,D);let Z=en(7.6,.24,15,_<R+14?4033535:15025467,A*5,9,0,D);Z.rotation.z=A*.12,D.position.copy(N.pos).addScaledVector(N.r,A*(le+3.6)),D.position.y-=1,D.rotation.y=Math.atan2(N.t.x,N.t.z),i.add(D);for(let j=0;j<3;j++)for(let $=-6;$<=6;$+=1.5){let it=N.pos.clone().addScaledVector(N.r,A*(le+3.6+j*2)).addScaledVector(N.t,$+a()*.5);it.y=N.pos.y+1+j,mt.push({v:it,sc:1,rot:a()*7,row:j})}}let Ut=[15025467,4033535,15906852,15922423].map(_=>_e([[ie(.36,.48,.24),_,0,.24],[new Gi(.15,0),13209446,0,.64]])),It=[];for(let _ of Dt)for(let A of[-1,1])for(let N=0;N<5;N++)for(let D=-6.6;D<=6.6;D+=.8){if(l()<.25)continue;let Z=S[_],j=Z.pos.clone().addScaledVector(Z.r,A*(le+3.6+N*1.7)).addScaledVector(Z.t,D);j.y=Z.pos.y+N*.8,It.push({v:j,rot:Math.atan2(Z.t.x,Z.t.z),shirt:Math.floor(l()*4)})}Ut.forEach((_,A)=>ot(_,Wn,It.filter(N=>N.shirt===A),{parent:A<2?i:s}));let z=[],ee=[];for(let _=30;_<T-30;_+=4){let A=S[_];if(Math.abs(A.curve)<.014||U(_,4))continue;let N=A.curve>0?-1:1,D=A.pos.clone().addScaledVector(A.r,N*(le+2.4));D.y=A.y+ui(A,N*(le+1))-.2,z.push({v:D}),_%12<4&&ee.push({i:_,outside:N})}let Jt=()=>{let _=new jn(.55,.24,5,9);return _.rotateX(Math.PI/2),_};ot(_e([[Jt(),1513759,0,.25],[Jt(),15264752,0,.72],[Jt(),1513759,0,1.19]]),Wn,z,{shadow:!0});for(let{i:_,outside:A}of ee){let N=S[_],D=Gs(N.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");D.position.copy(N.pos).addScaledVector(N.r,A*(le+3.3)),D.position.y+=2.2+ui(N,A*(le+1)),D.rotation.y=Math.atan2(N.t.x,N.t.z)+Math.PI,i.add(D)}let ce=[Ci.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let _=55,A=0;_<y-10;_+=85,A++){if(U(_,6))continue;let N=S[_],D=A%2?1:-1,Z=new Ce;en(.3,4,.3,2764600,-4,2,0,Z),en(.3,4,.3,2764600,4,2,0,Z);let j=Gs(ce[A%ce.length],10,2.8);j.position.set(0,5.2,-.02),j.rotation.y=Math.PI,Z.add(j),en(10.2,3,.1,2764600,0,5.2,.07,Z),Z.position.copy(N.pos).addScaledVector(N.r,D*(le+7)),Z.position.y-=1.2,Z.lookAt(Z.position.clone().add(N.t)),i.add(Z)}vt(R,Ci.gameName.toUpperCase(),"#3d8bff"),P.forEach((_,A)=>vt(_,"CHECKPOINT "+(A+1),"#ff7a1a")),vt(y,"FINISH","#3d8bff");let Mt=(_,A,N,D)=>{let Z=S[A];_.position.copy(Z.pos).addScaledVector(Z.r,N),_.position.y=Math.max(Z.y,S[A+2].y)+ui(Z,N)+D,_.rotation.order="YXZ",_.rotation.set(0,Math.atan2(Z.t.x,Z.t.z),Math.atan(Z.bank)),i.add(_)},Pe=new kn([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(_=>new ut(..._))),qt=[],Kt=Object.assign(new Ee({color:new Et(3528447).multiplyScalar(2.4),side:Ue}),{userData:{own:!0}});for(let _=0;_<9;_++){let A=b(.05+_*.105+a()*.03),N=S[A];if(N.lift||S[A+6].lift)continue;let D=Qt(N.curve*260,-4,4),Z=new Ce;for(let j=0;j<3;j++){let $=new oe(new lr(Pe),Kt);$.rotation.x=Math.PI/2,$.position.z=j*2-2,Z.add($)}Mt(Z,A,D,.12),Z.userData.moving=!0,qt.push({i:A,x:Z.position.x,z:Z.position.z})}let I=[];for(let _=0;_<10;_++){let A=b(.1+_*.088+a()*.02),N=S[A];if(S.slice(A-25,A+8).some(j=>j.lift||j.tunnel)||P.some(j=>Math.abs(j-A)<8))continue;let D=(N.curve>0?-1:N.curve<0||a()<.5?1:-1)*(2.5+a()*3),Z=new Ce;for(let j of[.65,1.3])for(let $=0;$<6;$++)en(.4,.42,.2,$%2?16250094:14689836,-1+$*.4,j,0,Z);for(let j of[-1,1])en(.14,1.55,.14,2764600,j,.78,.14,Z),en(.3,.1,.8,2764600,j,.05,.14,Z),en(.22,.22,.22,16757279,j,1.66,.14,Z);Z.position.copy(N.pos).addScaledVector(N.r,D),Z.position.y=N.y+ui(N,D),Z.rotation.y=Math.atan2(N.t.x,N.t.z),Z.userData.moving=!0,i.add(Z),I.push({i:A,x:Z.position.x,z:Z.position.z,y:Z.position.y,off:D,mesh:Z})}return a1(i,o),{id:t,name:h,layout:f,S,n:T,start:R,finish:y,cps:P,pads:qt,hazards:I,tunnels:C,biome:p,biomeName:u,world:i,sky:m,extra:s,slices:[...r.values()]}}var Nh=[0,45,85,125,165,205],pg=Math.PI*.75,l1=Math.PI*2.25;function qf(n){let t=1;for(;t<Nh.length&&n>=Nh[t];)t++;let e=Nh[t-1],i=Nh[t]??250;return{gear:t,rpm:n<1?.08:.3+.68*Math.min(1,(n-e)/(i-e))}}function mg(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,a,l){let{gear:c,rpm:h}=qf(o);r+=(h-r)*Math.min(1,l*12);let u=i/2,f=s/2,d=Math.min(i,s)/2-9,p=m=>pg+(l1-pg)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(u,f,d+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=a?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,M=x<r;t.beginPath(),t.arc(u,f,d,p(x),p(x+.025)),t.lineWidth=9,t.strokeStyle=M?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=M?a?14:6:0,t.stroke()}t.shadowBlur=0;let v=p(r);return t.beginPath(),t.moveTo(u+Math.cos(v)*d*.68,f+Math.sin(v)*d*.68),t.lineTo(u+Math.cos(v)*(d+5),f+Math.sin(v)*(d+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(c)}}}var gs=520,di=300,xr=7,qa=160,_r=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),Yf={roam:{names:["woods","desert","highlands"],sky:()=>qe.desert,seed:"free-roam",save:"",rings:[di],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...qe.coast,peak:qe.volcano.peak}),seed:"isles",save:"-isles",rings:[di,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:qe.coast.sea.color}},Uh=16761375,c1=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),Fh=(n,t)=>Math.floor(c1(n,t)/(Math.PI*2/3))%3;function h1(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of _r){let a=Qt(t*Math.sin(o)+e*Math.cos(o),0,di),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var u1=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=_r[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),xn={len:16,width:10,high:3,soft:2.5};function f1(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>xn.len+xn.soft||a>xn.width/2+xn.soft)continue;let l=o<=xn.len?o/xn.len:1-(o-xn.len)/xn.soft;return xn.high*l*Qt((xn.width/2+xn.soft-a)/xn.soft,0,1)}return 0}function gg(n,t,e="roam",i=()=>{}){Xf(n,t);let s=Yf[e]||Yf.roam,r=s.names,o=u1(s),a=s.save,l=(k,Q)=>h1(s.rings,k,Q),c=(k,Q)=>f1(o,k,Q),h=_r[s.lake.region]+s.lake.turn,u={x:Math.sin(h)*s.lake.far,z:Math.cos(h)*s.lake.far,r:s.lake.r},f=new Ce,d=new Ce;f.add(d),n.add(f);let p=Un(hi(s.seed)),v=s.sky(),m=Wf(v,Un(5));n.add(m),n.fog=new sr(v.fog,.0023);let x=k=>Object.assign(k,{userData:{own:!0}}),M=(k,Q,J=!1)=>{let lt=new oe(k,Q);return lt.receiveShadow=J,f.add(lt),lt},T=(k,Q,J,lt)=>{let nt=new fe;return nt.setAttribute("position",new Gt(k,3)),nt.setAttribute("color",new Gt(Q,3)),J&&nt.setAttribute("uv",new Gt(J,2)),nt.computeVertexNormals(),M(nt,x(new Gn({vertexColors:!0,side:Ue,map:lt||null})),!0)};{let k=[],Q=[],J=r.map(Ut=>new Et(qe[Ut].ground)),lt=new Et,nt=180,vt=[0,40,90,150,220,290,360,440,530,s.sea?560:720],mt=Ut=>{let It=(Ut/(Math.PI*2/3)%3+3)%3,z=Math.floor(It),ee=It-z;return lt.copy(J[z]),ee<.06?lt.lerp(J[(z+2)%3],.5-ee/.12):ee>.94&&lt.lerp(J[(z+1)%3],.5-(1-ee)/.12),[lt.r,lt.g,lt.b]},Dt=(Ut,It)=>[Math.sin(Ut)*It,-.02,Math.cos(Ut)*It];for(let Ut=0;Ut<nt;Ut++){let It=Ut/nt*Math.PI*2,z=(Ut+1)/nt*Math.PI*2;for(let ee=0;ee<vt.length-1;ee++)for(let[Jt,ce]of[[It,vt[ee]],[z,vt[ee+1]],[z,vt[ee]],[It,vt[ee]],[It,vt[ee+1]],[z,vt[ee+1]]])k.push(...Dt(Jt,ce)),Q.push(...mt(Jt))}if(T(k,Q),s.sea){let Ut=M(new Ds(3e3,40),x(new cr({color:s.sea,specular:16771520,shininess:38})));Ut.rotation.x=-Math.PI/2,Ut.position.y=-1.2}}let S=(k,Q,J,lt,nt)=>{let vt=[],mt=[],Dt=[],Ut=new Et(lt),It=0;for(let z=0;z<k.length-1;z++){let[ee,Jt]=k[z],[ce,Mt]=k[z+1],Pe=Math.hypot(ce-ee,Mt-Jt),qt=(Mt-Jt)/Pe*Q,Kt=-(ce-ee)/Pe*Q;for(let[I,_,A,N]of[[ee+qt,Jt+Kt,0,It],[ee-qt,Jt-Kt,1,It],[ce-qt,Mt-Kt,1,It+Pe],[ee+qt,Jt+Kt,0,It],[ce-qt,Mt-Kt,1,It+Pe],[ce+qt,Mt+Kt,0,It+Pe]])vt.push(I,J,_),mt.push(Ut.r,Ut.g,Ut.b),Dt.push(A,N/16);It+=Pe}T(vt,mt,Dt,nt)},R=s.rings.map(k=>Array.from({length:145},(Q,J)=>[Math.sin(J/144*Math.PI*2)*k,Math.cos(J/144*Math.PI*2)*k])),y=[...R,..._r.map(k=>[[0,0],[Math.sin(k)*di,Math.cos(k)*di]])];y.forEach((k,Q)=>{if(S(k,xr,.02+Q*.002,5858432,Ws),Q>=R.length)for(let J=14;J<di-14;J+=9){let[lt,nt]=k[1],vt=J/di,mt=(J+4)/di;S([[lt*vt,nt*vt],[lt*mt,nt*mt]],.16,.05,16774872)}});for(let k of R)S(k,.16,.05,16774872);let g=M(new Ds(u.r,48),x(new Qn({color:s.lake.color||qe[s.lake.place].patch,roughness:.15,metalness:.4})),!0);g.rotation.x=-Math.PI/2,g.position.set(u.x,.04,u.z);let b=new Map,P=new Map,C=new Ze,U=(k,Q,J)=>Math.floor(k/J)+","+Math.floor(Q/J),W=(k,Q,J)=>{let lt=(J===d?"x":"w")+U(k,Q,qa);if(!b.has(lt)){let nt=new Ce;nt.userData={x:(Math.floor(k/qa)+.5)*qa,z:(Math.floor(Q/qa)+.5)*qa},J.add(nt),b.set(lt,nt)}return b.get(lt)},F=(k,Q,{parent:J=f,shadow:lt=!1,material:nt=Wn}={})=>{let vt=new Map;for(let mt of Q){let Dt=W(mt.x,mt.z,J);vt.has(Dt)||vt.set(Dt,[]),vt.get(Dt).push(mt)}for(let[mt,Dt]of vt){let Ut=new rs(k,nt,Dt.length);Dt.forEach((It,z)=>{C.position.set(It.x,0,It.z),C.rotation.set(0,It.rot||0,0),C.scale.setScalar(It.sc||1),C.updateMatrix(),Ut.setMatrixAt(z,C.matrix)}),Ut.castShadow=lt,Ut.computeBoundingSphere(),mt.add(Ut)}},V=r.map(()=>[[],[],[],[]]),H=r.map(k=>qe[k].thick),L=(k,Q)=>o.some(J=>Math.hypot(k-J.x-Math.sin(J.dir)*24,Q-J.z-Math.cos(J.dir)*24)<52);for(let k=-gs;k<gs;k+=21)for(let Q=-gs;Q<gs;Q+=21){let J=k+p()*17,lt=Q+p()*17,nt=Math.hypot(J,lt),vt=p(),mt=.7+p()*.7,Dt=p()*7;if(nt>gs-8||nt<36||l(J,lt).d<xr+7||Math.hypot(J-u.x,lt-u.z)<u.r+5||L(J,lt)||vt<.3)continue;let Ut=Fh(J,lt),It=vt<.55?3:vt<.72?0:vt<.88?1:2;if(V[Ut][It].push({x:J,z:lt,sc:mt,rot:Dt}),It===3)continue;let z=U(J,lt,20);P.has(z)||P.set(z,[]),P.get(z).push({x:J,z:lt,r:H[Ut][It]*mt})}r.forEach((k,Q)=>{let[J,lt,nt,vt,mt]=Lh[k](),Dt=V[Q][3].filter(It=>Math.hypot(It.x,It.z)<di),Ut=V[Q][3].filter(It=>Math.hypot(It.x,It.z)>=di);for(let It of Dt){let z=U(It.x,It.z,20);P.has(z)||P.set(z,[]),P.get(z).push({x:It.x,z:It.z,r:H[Q][0]*It.sc})}F(J,[...V[Q][0],...Dt],{shadow:!0}),F(J,Ut,{parent:d}),F(lt,V[Q][1],{shadow:!0}),F(nt,V[Q][2]),vt&&F(vt,V[Q][1],{material:$i}),mt&&F(mt,V[Q][2],{material:$i})});let X=Array.from({length:360},(k,Q)=>({x:Math.sin(Q/360*Math.PI*2)*(gs+2),z:Math.cos(Q/360*Math.PI*2)*(gs+2),rot:Q/360*Math.PI*2}));F(_e([[ie(.4,1.4,.4),14689836,0,.7],[ie(9,.2,.1),16250094,0,1]]),X);for(let k of o){let Q=xn.width+xn.soft*2,J=xn.len+xn.soft,lt=new Kn(Q,J,Math.round(Q/1.25),Math.round(J/1.25)).toNonIndexed(),nt=lt.attributes.position,vt=[];for(let mt=0;mt<nt.count;mt++){let Dt=nt.getX(mt),Ut=nt.getY(mt)+J/2,It=k.x+Math.sin(k.dir)*Ut+Math.cos(k.dir)*Dt,z=k.z+Math.cos(k.dir)*Ut-Math.sin(k.dir)*Dt;nt.setXYZ(mt,It,c(It,z)+.06,z);let ee=new Et(Math.abs(Dt)>xn.width/2||Ut>xn.len?16742938:4033535);vt.push(ee.r,ee.g,ee.b)}lt.setAttribute("color",new Gt(vt,3)),lt.computeVertexNormals(),M(lt,x(new Gn({vertexColors:!0,side:Ue})),!0)}let G=_r.map((k,Q)=>{let J=new Ce,lt=185;for(let vt of[-xr-1.2,xr+1.2]){let mt=new oe(new an(.6,8,.6),So);mt.position.set(vt,4,0),J.add(mt)}let nt=Gs("SPEED TRAP",xr*2+3,2.2,"#11141d","#ffd21f");return nt.position.y=8,nt.material.side=Ue,J.add(nt),J.position.set(Math.sin(k)*lt,0,Math.cos(k)*lt),J.rotation.y=k+Math.PI,f.add(J),{k:Q,a:k,far:lt}}),Y=new Set((zt.get("wheels"+a)||[]).filter(k=>Number.isInteger(k))),K=[];for(let[k,Q]of _r.entries()){K.push([Math.sin(Q)*80,Math.cos(Q)*80,1.3],[Math.sin(Q)*265,Math.cos(Q)*265,1.3]);let J=Q+Math.PI/3;K.push([Math.sin(J)*di,Math.cos(J)*di,1.3]);let lt=o[k*s.ramps.length];K.push([lt.x+Math.sin(lt.dir)*30,lt.z+Math.cos(lt.dir)*30,3.6])}for(K.push([u.x,u.z,1.3]);K.length<24;){let k=p()*Math.PI*2,Q=90+p()*(gs-140),J=Math.sin(k)*Q,lt=Math.cos(k)*Q;l(J,lt).d>25&&!L(J,lt)&&!(P.get(U(J,lt,20))||[]).some(nt=>Math.hypot(nt.x-J,nt.z-lt)<nt.r+4)&&K.push([J,lt,1.3])}r.forEach((k,Q)=>{let J=Dh[k]();for(let lt=0;lt<200;lt++){let nt=_r[Q]+(p()-.5)*1.7,vt=70+p()*190,mt=Math.sin(nt)*vt,Dt=Math.cos(nt)*vt,Ut=l(mt,Dt),It=Ut.d>24&&!L(mt,Dt)&&Math.hypot(mt-u.x,Dt-u.z)>u.r+14&&!K.some(([Jt,ce])=>Math.hypot(Jt-mt,ce-Dt)<18);for(let Jt=-1;Jt<=1&&It;Jt++)for(let ce=-1;ce<=1;ce++)(P.get(U(mt+Jt*20,Dt+ce*20,20))||[]).some(Mt=>Math.hypot(Mt.x-mt,Mt.z-Dt)<9+Mt.r)&&(It=!1);if(!It&&lt<199)continue;let z=[{x:mt,z:Dt,rot:Math.atan2(Ut.x-mt,Ut.z-Dt)}];F(J.solid,z,{shadow:!0}),J.glow&&F(J.glow,z,{material:$i});let ee=U(mt,Dt,20);P.has(ee)||P.set(ee,[]),P.get(ee).push({x:mt,z:Dt,r:5});break}});let ot=new ci(.35,.35,30,8,1,!0),pt=_e([[new jn(.8,.22,8,20),Uh],[new Hn(.22,8,6),Uh],...[0,1,2,3,4].map(k=>{let Q=k/5*Math.PI*2,J=ie(.14,.75,.14);return J.rotateZ(Q),[J,Uh,-Math.sin(Q)*.38,Math.cos(Q)*.38]})]),Bt=x(new Ee({color:new Et(1.8,1.8,1.8),vertexColors:!0})),rt=x(new Ee({color:Uh,transparent:!0,opacity:.22,depthWrite:!1,blending:bn,side:Ue})),xt=K.map(([k,Q,J],lt)=>{let nt=new Ce,vt=new oe(pt.clone(),Bt),mt=new oe(ot,rt);return vt.position.y=J,mt.position.y=J+17,nt.add(vt,mt),nt.position.set(k,0,Q),nt.visible=!Y.has(lt),f.add(nt),{n:lt,x:k,y:J,z:Q,group:nt,spinner:vt}});pt.dispose();let _t={pos:new B,t:new B(0,0,1),r:new B(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},Nt={...v},Tt=new Et,Xt=0,we=null,kt=null,re=0,he=null;return{id:Yf[e]?e:"roam",roam:!0,S:[_t],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:Nt,biomeName:r[0],world:f,sky:m,extra:d,wheels:xt,found:Y,roads:y,lake:u,edge:gs,heightAt:c,count:()=>`${Y.size}/${xt.length} wheels`,surface(k){Xt=Fh(k.x,k.z);let Q=Math.hypot(k.x-u.x,k.z-u.z)<u.r,J=qe[r[Xt]];_t.patch=Q||l(k.x,k.z).d>xr+.5&&Math.hypot(k.x,k.z)>18,Nt.grip=Q?s.lake.grip:J.patchName==="ice"?4.2:J.grip,Nt.patchName=Q?s.lake.word:J.patchName==="ice"?"snow":J.patchName,Nt.dust=J.dust},near(k,Q){let J=[],lt=Math.floor(k/20),nt=Math.floor(Q/20);for(let vt=-1;vt<=1;vt++)for(let mt=-1;mt<=1;mt++){let Dt=P.get(`${lt+vt},${nt+mt}`);Dt&&J.push(...Dt)}return J},nearestRoad:(k,Q)=>l(k,Q),update(k,Q){let J=null;for(let nt of xt)!Y.has(nt.n)&&Math.hypot(nt.x-k.x,nt.z-k.z)<3.2&&Math.abs(k.y+1-nt.y)<3&&(Y.add(nt.n),zt.set("wheels"+a,[...Y]),nt.group.visible=!1,J={text:Y.size===xt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${Y.size}/${xt.length}`,secs:2,tone:880});let lt=Math.round(Math.hypot(k.vx,k.vz)*3.6);for(let nt of G){let vt=k.x*Math.sin(nt.a)+k.z*Math.cos(nt.a),mt=Math.abs(k.x*Math.cos(nt.a)-k.z*Math.sin(nt.a));if(we&&mt<xr+1&&(we[nt.k]-nt.far)*(vt-nt.far)<0&&lt>40){let Dt=zt.get("trap"+a+nt.k)||0;lt>Dt&&zt.set("trap"+a+nt.k,lt),J={text:`SPEED TRAP ${lt} km/h`+(lt>Dt?"  NEW BEST":`  best ${Dt}`),secs:1.8,tone:700}}}if(we=G.map(nt=>k.x*Math.sin(nt.a)+k.z*Math.cos(nt.a)),k.air&&!kt&&(kt={x:k.x,z:k.z,t:0}),kt&&k.air&&(kt.t+=Q),kt&&!k.air){let nt=Math.round(Math.hypot(k.x-kt.x,k.z-kt.z));if(kt.t>.45&&nt>=5){let vt=zt.get("jump"+a)||0;nt>vt&&zt.set("jump"+a,nt),J={text:`JUMP ${nt} m`+(nt>vt?"  NEW BEST":`  best ${vt}`),secs:1.6,tone:620}}kt=null}return J},moved(){we=null,kt=null},frame(k,Q){re+=Q;let J=qe[r[Fh(k.x,k.z)]].air;J!==he&&(he=J,i(J));for(let lt of xt)lt.spinner.rotation.y=re*2+lt.n;for(let lt of b.values())lt.visible=Math.hypot(lt.userData.x-k.x,lt.userData.z-k.z)<430;n.fog.color.lerp(Tt.set(qe[r[Fh(k.x,k.z)]].fog),Math.min(1,Q*1.5))}}}var d1="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",xg=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>d1[n%32]).join(""),$f=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,Zf="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)|practice-[a-z0-9]{1,8}",vw=new RegExp(`^(?:roam|roam-isles|${Zf})$`);var vr=40,p1=.045;function _g(n,t,e){let i=new Map,s=new B;function r(l){let c=document.createElement("div"),h=document.createElement("i"),u=document.createElement("span");c.className="tag",c.append(h,u),e.append(c);let f=new Float32Array(vr*12),d=new Float32Array(vr*16),p=[];for(let M=0;M<vr-1;M++)for(let T of[0,2]){let S=M*4+T;p.push(S,S+1,S+5,S,S+5,S+4)}let v=new fe;v.setIndex(p),v.setAttribute("position",new We(f,3)),v.setAttribute("color",new We(d,4));let m=new oe(v,new Ee({vertexColors:!0,transparent:!0,depthWrite:!1,side:Ue,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:u,ribbon:m,geo:v,pos:f,col:d,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let u=l.trail.at(-1);u&&Math.hypot(u.x-c.x,u.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=p1,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>vr-1&&l.trail.shift());let f=[...l.trail,c],d=new Et(c.colour);for(let p=0;p<vr;p++){let v=f[Math.max(0,p-(vr-f.length))],m=Qt((p-(vr-f.length))/f.length,0,1),x=2.2,M=v.x-Math.sin(v.h)*x,T=v.z-Math.cos(v.h)*x,S=.3+m*.55,R=Math.cos(v.h)*S,y=-Math.sin(v.h)*S;l.pos.set([M-R,v.y+.75,T-y,M+R,v.y+.75,T+y,M,v.y+.45,T,M,v.y+1.15,T],p*12);for(let g=0;g<4;g++)l.col.set([d.r,d.g,d.b,m*.8],(p*4+g)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let f of i.keys())l.some(d=>d.id===f)||o(f);if(!l.length)return;t.updateMatrixWorld();let u=Math.tan(t.fov*Math.PI/360);for(let f of l){let d=i.get(f.id)||r(f.id);a(d,f,h),s.set(f.x,f.y+2.7,f.z).applyMatrix4(t.matrixWorldInverse);let p=s.z>-1,v=Math.max(1,Math.abs(s.z)),m=s.x/(v*u*t.aspect),x=p?-1:s.y/(v*u),M=p?"\u25BC ":m<-.92?"\u25C0 ":m>.92?"\u25B6 ":"";m=Qt(m,-.86,.86),x=Qt(x,-.62,.7),d.tag.style.transform=`translate(-50%,-100%) translate(${((m+1)/2*innerWidth).toFixed(1)}px,${((1-x)/2*innerHeight).toFixed(1)}px)`;let T=Math.hypot(f.x-c.x,f.z-c.z),S=`${M}${f.name} ${T<100?Math.round(T):Math.round(T/10)*10} m`;S!==d.said&&(d.said=S,d.text.textContent=S),d.dot.style.background=f.colour,d.tag.style.opacity=T<9&&!M?.35:1}}}}var m1=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`outgoingLight = min( outgoingLight, vec3( 1.5 ) );
#include <opaque_fragment>`)},Kf=n=>Object.assign(new ya(n),{onBeforeCompile:m1}),g1=(n,t)=>new Ee({color:new Et(n).multiplyScalar(t)}),vg=Kf({color:857638,metalness:.7,roughness:.06,clearcoat:1}),Jf=Kf({color:14278374,metalness:1,roughness:.18}),x1=new Qn({color:1316379,metalness:.2,roughness:.6}),_1=new Qn({color:1052948,roughness:.85}),v1=g1(16773583,2.3),y1=new Qn({color:14100014,roughness:.4});function Oh(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],u=Sh.clamp((t-r)/(a-r),0,1),f=a-r,d=(l-s)/Math.max(.001,a-i)*f,p=(h-o)/Math.max(.001,c-r)*f,v=u*u,m=v*u;return(2*m-3*v+1)*o+(m-2*v+u)*d+(-2*m+3*v)*l+(m-v)*p}}var Se=-2.16,Je=2.3,Sg={Comet:{width:[[Se,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[Je,.8]],shoulder:[[Se,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[Je,.47]],deck:[[Se,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[Je,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Se,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[Je,.96]],shoulder:[[Se,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[Je,.72]],deck:[[Se,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[Je,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Se,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[Je,.6]],shoulder:[[Se,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[Je,.4]],deck:[[Se,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[Je,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Se,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[Je,1]],shoulder:[[Se,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[Je,.8]],deck:[[Se,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[Je,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Se,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[Je,.72]],shoulder:[[Se,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[Je,.52]],deck:[[Se,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[Je,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9}},M1=n=>({width:Oh(n.width),shoulder:Oh(n.shoulder),deck:Oh(n.deck)}),yr=.46,Bh=[[1.36,.99],[-1.32,1.05]];function S1(n){let t=.32;for(let[e]of Bh){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,yr+Math.sqrt(s*s-i*i)))}return t}function b1({width:n,shoulder:t,deck:e},i){let s=n(i),r=S1(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function bo(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((u,f)=>{for(let d=e;d<=i;d++)r.push(n[f][d][0]*c,n[f][d][1],u)});for(let u=0;u<t.length-1;u++)if(s((t[u]+t[u+1])/2))for(let f=0;f<a-1;f++){let d=h+u*a+f,p=d+1,v=d+a,m=v+1;c>0?o.push(d,p,v,p,m,v):o.push(d,v,p,p,v,m)}}let l=new fe;return l.setAttribute("position",new Gt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function yg(n,t,e){let i=new kn([...n.map(([r,o])=>new ut(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new ut(-r,o))]),s=new lr(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function Mg(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Re().compose(new B(i,s,r),new ai().setFromEuler(new $n(o,a,l)),new B(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,yo(e)]))}}}var me=(n,t,e)=>new an(n,t,e),xs=(n,t,e=16,i=n)=>new ci(n,i,t,e),E1={};function T1(n){let t=Sg[n],e=M1(t),{width:i,deck:s}=e,r=Mg(),o=[];for(let y=0;y<=72;y++)o.push(Se+(Je-Se)*y/72);let a=o.map(y=>b1(e,y));r.add("trim",bo(a,o,0,3)),r.add("paint",bo(a,o,3,9)),r.add("paint",yg(a[0],Se,!1)),r.add("paint",yg(a.at(-1),Je,!0));let l=Oh(t.roof),c=[];for(let y=0;y<=40;y++)c.push(t.from+(t.front-t.from)*y/40);let h=c.map(y=>{let g=l(y),b=s(y)-.02,P=Math.max(0,g-b),C=Math.min(1,P/.5);return[[.86-.06*C,b],[.84-.26*C,b+P*.9],[(.84-.26*C)*.86,b+P*.975],[0,b+P]]});r.add("glass",bo(h,c,0,1)),r.add("paint",bo(h,c,1,2));let u=t.front-.72;r.add("paint",bo(h,c,2,3,y=>y>t.glassTail&&y<u)),r.add("glass",bo(h,c,2,3,y=>y<=t.glassTail||y>=u));for(let y of[-1,1]){let g=Math.max(t.glassTail+.1,-.62),b=s(g);r.add("paint",me(.05,l(g)-b,.11),y*.71,(l(g)+b)/2-.02,g,0,0,y*.42);for(let P of[-.62,.62])r.add("trim",me(.012,.42,.018),y*(i(P)+.003),.66,P,0,0,y*-.04);r.add("chrome",me(.03,.03,.16),y*(i(-.42)+.005),.78,-.42)}let f=i(2.2),d=s(Je)-.43;if(r.add("trim",me(f*1.85,.05,.24),0,.29,2.2),r.add("trim",me(f*1.1,.1+d*.7,.05),0,.38+d*.3,2.31),n==="Badger"||n==="Thumper"){r.add("trim",me(f*1.8,.2,.04),0,s(Je)-.13,2.3);for(let y of n==="Badger"?[-.62,.62]:[-.76,-.5,.5,.76])r.add("chrome",xs(.115,.05,18),y,s(Je)-.13,2.32,Math.PI/2),r.add("head",xs(.09,.05,18),y,s(Je)-.13,2.335,Math.PI/2);for(let y of[-.2,-.13,-.06])r.add("chrome",me(.74,.014,.03),0,s(Je)+y,2.325)}else if(n==="Wisp")r.add("head",me(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let y of[-.54,.54])r.add("trim",me(.56,.04,.24),y*f/.85,s(2.04)+.012,2.04,.36,y>0?.14:-.14),r.add("head",me(.46,.045,.085),y*f/.85,s(2.07)+.032,2.07,.36,y>0?.14:-.14);for(let y of[-1,1]){if(r.add("trim",me(.12,.1,1.5),y*1,.33,0),n==="Comet"||n==="Arrow")for(let P=0;P<3;P++)r.add("trim",me(.05,.035,.5),y*(i(-.9)-.06+P*.012),.56+P*.085,-.9,.12);let g=s(t.front-.28)+.1,b=i(t.front-.28);r.add("trim",me(.2,.035,.05),y*(b-.14),g-.03,t.front-.28),r.add("paint",me(.14,.085,.1),y*b,g,t.front-.28,0,y*.2)}let p=i(Se),v=s(Se)-.16;if(r.add("trim",me(p*1.8,.26,.05),0,v-.02,Se-.015),n==="Badger")for(let y of[-1,1])for(let g of[0,.15])r.add("brake",xs(.075,.05,16),y*(p-.2),v-.08+g,Se-.04,Math.PI/2);else if(n==="Thumper")for(let y of[-1,1])for(let g=0;g<3;g++)r.add("brake",me(.15,.16,.04),y*(p-.2-g*.2),v,Se-.045);else{if(r.add("brake",me(p*1.67,.085,.04),0,v+.02,Se-.045),n==="Comet")for(let y of[-.72,.72])r.add("brake",me(.3,.05,.04),y,v-.08,Se-.045);if(n==="Arrow")for(let y of[-1,1])r.add("brake",xs(.07,.05,16),y*.62,v-.1,Se-.04,Math.PI/2)}r.add("chrome",me(.44,.12,.02),0,v-.085,Se-.05),r.add("trim",me(.34,.05,.02),0,v-.085,Se-.055),r.add("trim",me(1.7,.14,.3),0,.36,Se+.08,-.25);for(let y of[-.24,0,.24])r.add("trim",me(.035,.13,.36),y,.31,Se);for(let y of[-.55,.55])r.add("chrome",xs(.095,.2),y,.47,Se-.04,Math.PI/2),r.add("trim",xs(.068,.02),y,.47,Se-.145,Math.PI/2);for(let[y,g]of Bh)for(let b of[-1,1])r.add("trim",xs(.25,.04,20),b*(g+.08),yr,y,0,0,Math.PI/2),r.add("caliper",me(.07,.14,.2),b*(g+.125),yr+.15,y);if(n==="Comet"){let y=new kn;y.moveTo(-.22,0),y.quadraticCurveTo(.02,.09,.22,.02),y.quadraticCurveTo(0,-.02,-.22,0);let g=new ls(y,{depth:2.08,bevelEnabled:!1,curveSegments:6});g.translate(0,0,-1.04),g.rotateY(-Math.PI/2),r.add("paint",g,0,1.27,-1.93,-.08);for(let b of[-1,1])r.add("trim",me(.05,.2,.46),b*1.05,1.3,-1.93),r.add("trim",me(.07,.3,.16),b*.66,1.11,-1.89,-.2);for(let b=0;b<5;b++)r.add("trim",me(.9,.03,.06),0,s(-1.34-b*.12)+.03,-1.34-b*.12)}else if(n==="Badger"){r.add("paint",me(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",me(1,.05,.09),0,1.57,.02);for(let g of[-.36,-.12,.12,.36])r.add("trim",me(.19,.14,.09),g,1.65,.02),r.add("head",me(.14,.09,.02),g,1.65,.07);for(let g of[-1,1])r.add("trim",me(.36,.32,.04),g*1.02,.3,-1.92);let y=new jn(.62,.055,6,16,Math.PI);y.rotateY(Math.PI/2);for(let[g]of Bh)for(let b of[-1,1])r.add("trim",y,b*(i(g)-.01),yr-.02,g)}else if(n==="Thumper"){let y=(g,b,P)=>{for(let C of[-1,1])for(let U=0;U<16;U++){let W=g+(b-g)*U/16,F=g+(b-g)*(U+1)/16,V=P(W),H=P(F);r.add("trim",me(.2,.012,Math.hypot(F-W,H-V)+.012),C*.2,(V+H)/2+.034,(W+F)/2,-Math.atan2(H-V,F-W))}};y(t.front,Je-.06,s),y(t.glassTail,u,g=>l(g)-.03),r.add("paint",me(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",me(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",me(2,.07,.26),0,s(Se)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",me(1.7,.045,.3),0,1.16,-2,-.1);for(let y of[-1,1])r.add("paint",me(.045,.32,.3),y*.84,1.02,-1.98,-.15),r.add("trim",me(.03,.1,1.1),y*(i(1.36)-.02),.4,.55)}else{let y=new kn;y.moveTo(-.5,0),y.lineTo(.45,0),y.lineTo(-.4,.42),y.lineTo(-.55,.4);let g=new ls(y,{depth:.05,bevelEnabled:!1});g.translate(0,0,-.025),g.rotateY(-Math.PI/2);for(let b of[-1,1])r.add("paint",g,b*.9,.96,-1.65),r.add("paint",xs(.04,.75,12,.2),b*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[yr,-.08],[yr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([y,g])=>new ut(y,g)),x=new va(m,24);x.rotateZ(Math.PI/2);let M=Mg(),T=t.spokes,S=new jn(.29,.035,8,24);S.rotateY(Math.PI/2);for(let y of[-1,1]){M.add("rim",S,y*.19);for(let g=0;g<T*2;g++){let b=(Math.floor(g/2)/T+(g%2?.2:-.2)/T)*Math.PI*2;M.add("rim",me(.035,.27,.15/T+.006),y*.19,Math.cos(b)*.15,Math.sin(b)*.15,b)}M.add("rim",xs(.085,.05,12),y*.2,0,0,0,0,Math.PI/2)}let R=(y,g)=>{let b=new Ns(y,g,12,1,!0);return b.translate(0,g/2,0),b.rotateX(-Math.PI/2),b};return{lamp:v,body:r.merged(),tyre:x,rim:M.merged().rim,flameOuter:R(.2,2),flameInner:R(.11,1.1)}}var bg=(n,t)=>new Ee({color:new Et(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:bn,depthWrite:!1,side:Ue}),w1=bg(16742942,1.8),A1=bg(4175103,2.6),R1=new li({map:ps(),color:16722462,transparent:!0,opacity:0,blending:bn,depthWrite:!1});function Mr(n=15659509,t=!1,e="Comet"){let i=Sg[e],s=E1[e]||=T1(e),r=new Ce,o=new Ce;r.add(o);let a=new Ce;a.position.y=i.lift,o.add(a),r.rotation.order="YXZ";let l=Kf({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),c=new Qn({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),h={paint:l,trim:x1,glass:vg,chrome:Jf,head:v1,brake:c,caliper:y1};for(let[p,v]of Object.entries(s.body)){let m=new oe(v,h[p]);m.castShadow=p==="paint"||p==="trim",m.receiveShadow=p==="paint",a.add(m)}let u=[];for(let[p,v]of Bh)for(let m of[-1,1]){let x=new Ce,M=new Ce;x.position.set(m*v,yr*i.wheel,p),x.scale.setScalar(i.wheel),x.add(M);let T=new oe(s.tyre,_1);T.castShadow=!0,M.add(T,new oe(s.rim,Jf)),r.add(x),u.push({hub:x,spin:M,front:p>0})}let f=[];for(let p of[-.55,.55]){let v=new Ce;v.position.set(p,.47,Se-.14),v.visible=!1,v.add(new oe(s.flameOuter,w1),new oe(s.flameInner,A1)),a.add(v),f.push(v)}let d=new wi(R1.clone());if(d.position.set(0,s.lamp,Se-.12),d.scale.set(2.6,.7,1),d.visible=!1,a.add(d),t){let p=new Ee({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=p,v.castShadow=v.receiveShadow=!1)})}return r.userData={body:o,wheels:u,flames:f,halo:d,skin:l,brake:c,shiny:[l,vg,Jf]},r}var Xs={Comet:{about:"All-rounder coupe",top:0,accel:1,grip:1,loose:1,need:null},Badger:{about:"Rally hatch: grips loose ground",top:-2,accel:1.1,grip:1.15,loose:1.45,need:{medal:1,wheels:3}},Arrow:{about:"Speedster: fastest, slides more",top:3,accel:.97,grip:.86,loose:.9,need:{medal:3,wheels:8}},Thumper:{about:"Muscle car: huge launch, heavy in bends",top:1,accel:1.24,grip:.9,loose:1,need:{medals:4,wheels:14}},Wisp:{about:"Featherweight: sticks to corners, lower top speed",top:-2,accel:1.04,grip:1.26,loose:.85,need:{golds:5,wheels:24}}},jf={Bronze:1,Silver:2,Gold:3},zh=()=>{let n=zt.get("tour");return n&&typeof n=="object"?n:{}},Eg=(n,t)=>{let e=jf[n]||0;e>(zt.get("rank")||0)&&zt.set("rank",e);let i=zh();t.startsWith("tour-")&&e>(i[t]||0)&&zt.set("tour",{...i,[t]:e})},Tg=n=>Object.keys(jf).find(t=>jf[t]===n)||"",C1=()=>(zt.get("wheels")?.length||0)+(zt.get("wheels-isles")?.length||0),Qf=n=>{let t=Xs[n].need;if(!t)return!0;let e=Object.values(zh());return C1()>=t.wheels||t.medal&&(zt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},wg=n=>{let t=Xs[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var td=[{name:"Apex Annie",medal:"Gold",body:"Arrow",paint:15906852,top:61,corner:62,accel:20,lane:3.6},{name:"Dusty Miles",medal:"Silver",body:"Thumper",paint:10135480,top:56.5,corner:50,accel:16.5,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",body:"Badger",paint:13201727,top:50,corner:40,accel:13,lane:0}];function Ag(n){return td.map(t=>{let e=Mr(t.paint,!1,t.body);return n.add(e),{...t,car:e,times:[],i:0,x:0,z:0}})}function Rg(n,t){let{S:e,start:i,finish:s}=t;for(let r of n){let o=e.map(a=>Math.min(r.top,Math.sqrt(r.corner/Math.max(Math.abs(a.curve),1e-4))));for(let a=o.length-2;a>=0;a--)o[a]=Math.min(o[a],Math.sqrt(o[a+1]**2+44*fi));o[i]=0;for(let a=i+1;a<o.length;a++)o[a]=Math.min(o[a],Math.sqrt(o[a-1]**2+2*r.accel*fi));r.times=new Array(e.length).fill(0);for(let a=i+1;a<e.length;a++)r.times[a]=r.times[a-1]+fi/Math.max(3,(o[a]+o[a-1])/2);r.finishTime=r.times[s]}}function kh(n,t,e,i=0){let{S:s}=t,r=(i-t.start)/(t.finish-t.start),o=Qt((.95-r)/.15,0,1);for(let a of n){if(e===0)a.clock=0,a.i=t.start;else{let p=(a.i-i)*fi,v=Math.sign(p)*Qt((Math.abs(p)-30)/1500,0,.06);a.clock+=e*(1-v*o)*(a.form||1)}let l=a.clock,c=a.i;for(;c<s.length-2&&a.times[c+1]<=l;)c++;a.i=c;let h=s[c],u=s[c+1],f=Qt((l-a.times[c])/Math.max(.001,a.times[c+1]-a.times[c]),0,1),d=Qt(a.lane*(1-Math.min(1,l/6)*.6)+h.curve*180,-5.5,5.5);a.x=h.pos.x+(u.pos.x-h.pos.x)*f+h.r.x*d,a.z=h.pos.z+(u.pos.z-h.pos.z)*f+h.r.z*d,a.car.position.set(a.x,h.y+(u.y-h.y)*f*(u.lift<h.lift?0:1)+ui(h,d),a.z),a.car.rotation.z=Math.atan(h.bank),a.car.rotation.y=Math.atan2(h.t.x,h.t.z);for(let p of a.car.userData.wheels)p.spin.rotation.x=l*40}}var Ii=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"}],Ya={Relaxed:.93,Normal:1,Expert:1.05},Cg=[10,7,5,3],Sr="You",ed=(n,t)=>({k:n,level:t,race:0,points:Object.fromEntries([Sr,...td.map(e=>e.name)].map(e=>[e,0])),last:[]}),Hh=n=>`tour-${Ii[n.k].tracks[n.race]}`,Eo=n=>n.race>=Ii[n.k].tracks.length,I1={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function Ig(n,t){let[e,i]=I1[t.medal],s=Un(hi(`cup ${n.k} ${n.race} ${t.name}`))();return(e+(i-e)*s)*Ya[n.level]}function Pg(n,t){t.forEach((e,i)=>{n.points[e]+=Cg[i]}),n.last=t,n.race++,zt.set("cupNow",Eo(n)?null:n)}var nd=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Cg[n.last.indexOf(t)]||0})),$a=()=>{let n=zt.get("cups");return n&&typeof n=="object"?n:{}};function Lg(n,t){let e=$a(),i=Ii[n.k].name;t<(e[i]||9)&&zt.set("cups",{...e,[i]:t})}function Gh(){let n=zt.get("cupNow"),t=n&&Ii[n.k]&&Ya[n.level]&&ed(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||Eo(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var id={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Dg(n){let t=$a(),e=Gh();return Ii.map((i,s)=>{let r=document.createElement("button"),o=document.createElement("strong"),a=document.createElement("span"),l=document.createElement("small");o.textContent=`${i.emoji} ${i.name}`,a.textContent=i.tracks.map(u=>`${qe[Vs[u-1][1]].emoji} ${Vs[u-1][0]}`).join(", ");let c=t[i.name],h=c?`${id[c]||""} Best: ${["1st","2nd","3rd","4th"][c-1]}`:`Win it for ${i.prize} paint`;return l.textContent=e?.k===s?`Continue: race ${e.race+1} of ${i.tracks.length}`:h,r.type="button",r.className="cuppick",r.append(o," ",a," ",l),r.onclick=()=>n(s),r})}var Ng=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],P1=[14723374,12174550,12154431];function Ug(n){let t=null,e=0,i=new B;function s(){t=new Ce,Ng.slice(0,3).forEach(({x:r,h:o},a)=>{en(3.7,o,5.6,1778227,r,o/2,0,t),en(3.8,.12,5.7,P1[a],r,o-.04,0,t);let l=Gs(String(a+1),2.4,Math.min(1.2,o*.8),"#1b2233");l.position.set(r,o/2,2.83),t.add(l)}),n.add(t)}return{show(r,o){t||s();let a=r.S[r.start],l=Math.atan2(a.t.x,a.t.z)+Math.PI;t.position.set(a.pos.x-a.t.x*14,a.y,a.pos.z-a.t.z*14),t.rotation.y=l,t.visible=!0,i.copy(t.position),e=0;let c=null;return o.forEach(({me:h,car:u},f)=>{let{x:d,h:p,z:v=0}=Ng[f],m=new B(d,p+.02,v).applyAxisAngle(new B(0,1,0),l).add(t.position);h?c={x:m.x,y:m.y,z:m.z,h:l}:(u.position.copy(m),u.rotation.set(0,l,0),u.visible=!0)}),c},hide(){t&&(t.visible=!1)},film(r,o){e+=o*.28;let a=t.rotation.y+Math.sin(e)*.75,l=r.aspect<1?22:13.5;r.position.set(i.x+Math.sin(a)*l,i.y+4.3,i.z+Math.cos(a)*l),r.lookAt(i.x,i.y+(r.aspect<1?.2:1.1),i.z)}}}var L1={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},Za=[56,20,56],D1=120,sd=30,rd=1400;function Fg(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(H,L)=>{let X=Math.random()*Math.PI*2,G=4+Math.random()*7;i.set([Math.cos(X)*G,Math.sin(X)*G*.65,L],H*3)};for(let H=0;H<70;H++)r(H,-5-Math.random()*40);let o=new fe;o.setAttribute("position",new We(s,3));let a=new or({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new ro(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:D1},()=>{let H=new wi(new li({map:ps(),transparent:!0,depthWrite:!1}));return H.visible=!1,n.add(H),{m:H,life:0,max:1,v:new B,grow:0,alpha:1}}),h=new Kn(.38,1);h.rotateX(-Math.PI/2);let u=new rs(h,new Ee({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),rd);u.frustumCulled=!1,u.count=0,n.add(u);let f=[null,null],d=new Ze,p=new B,v=new Float32Array(sd*6),m=new fe;m.setAttribute("position",new We(v,3));let x=new ro(m,new or({color:new Et(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:bn}));x.frustumCulled=!1,n.add(x);let M=Array.from({length:sd},()=>({p:new B,v:new B,life:0})),T=0,S=0,R=0,y=220,g=Float32Array.from({length:y*4},()=>Math.random()),b=new Float32Array(y*3),P=new fe;P.setAttribute("position",new We(b,3));let C=new os({map:ps(),transparent:!0,depthWrite:!1,opacity:.85}),U=new Ls(P,C);U.frustumCulled=!1,U.visible=!1,n.add(U);let W=null,F=0,V=(H,L)=>(H%L+L)%L;return{air(H){if(W=L1[H]||null,!W)return;let[L,X,,,G,Y]=W;C.color.set(L).multiplyScalar(Y?2:1),C.size=X*2,C.blending=Y?bn:zs,C.needsUpdate=!0,P.setDrawRange(0,G)},drift(H,L,X){if(U.visible=!!W&&X,!U.visible)return;F+=H;let[,,G,Y,K]=W,ot=[L.x,L.y+2,L.z];for(let pt=0;pt<K;pt++){let Bt=g[pt*4],rt=g[pt*4+1],xt=g[pt*4+2],_t=.7+g[pt*4+3]*.6,Nt=[Bt*Za[0]+Math.sin(F*_t+Bt*40)*Y,rt*Za[1]-F*G*_t,xt*Za[2]+Math.cos(F*_t*.8+xt*40)*Y];for(let Tt=0;Tt<3;Tt++)b[pt*3+Tt]=ot[Tt]+V(Nt[Tt]-ot[Tt],Za[Tt])-Za[Tt]/2}P.attributes.position.needsUpdate=!0},puff(H,L,X,G,Y=0,K=1,ot=0,pt=.7,Bt=2,rt=.6,xt=.65){let _t=c[T++%c.length];_t.m.position.set(H,L,X),_t.m.scale.setScalar(rt),_t.m.material.color.set(G),_t.m.visible=!0,_t.v.set(Y,K,ot),_t.life=_t.max=pt,_t.grow=Bt,_t.alpha=xt},mark(H,L,X,G){p.set(L,X+.06,G);let Y=f[H];if(!Y||Y.distanceTo(p)>6){f[H]=p.clone();return}let K=Y.distanceTo(p);K<.7||(d.position.copy(Y).lerp(p,.5),d.lookAt(p),d.scale.set(1,1,K*1.05),d.updateMatrix(),u.setMatrixAt(S++%rd,d.matrix),u.count=Math.min(S,rd),u.instanceMatrix.needsUpdate=!0,Y.copy(p))},lift(){f[0]=f[1]=null},spark(H,L,X,G,Y){let K=M[R++%sd];K.p.set(H,L,X),K.v.set(G+(Math.random()-.5)*9,2+Math.random()*5,Y+(Math.random()-.5)*9),K.life=.25+Math.random()*.3},clear(){c.forEach(H=>{H.life=0,H.m.visible=!1}),M.forEach(H=>H.life=0),S=u.count=0,this.lift()},streak(H,L,X){if(a.opacity=X,l.visible=X>.01,!!l.visible){for(let G=0;G<70;G++){i[G*3+2]+=L*H*1.4,i[G*3+2]>-3&&r(G,-35-Math.random()*10);let Y=i[G*3],K=i[G*3+1],ot=i[G*3+2];s.set([Y,K,ot,Y,K,ot-L*.06],G*6)}o.attributes.position.needsUpdate=!0}},update(H){for(let L of c)L.life<=0||(L.life-=H,L.m.position.addScaledVector(L.v,H),L.m.scale.addScalar(L.grow*H),L.m.material.opacity=Math.max(0,L.life/L.max)*L.alpha,L.m.visible=L.life>0);M.forEach((L,X)=>{L.life>0&&(L.life-=H,L.v.y-=22*H,L.p.addScaledVector(L.v,H));let G=L.life>0?.025:0;v.set([L.p.x,L.p.y,L.p.z,L.p.x-L.v.x*G,L.p.y-L.v.y*G,L.p.z-L.v.z*G],X*6)}),m.attributes.position.needsUpdate=!0}}}function Og(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,u=(d,p,v,m)=>{t.save(),t.translate(d,p),t.rotate(-v),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function f(d,p,v){let m=M=>i/2-(M-d.x)*h,x=M=>s/2-(M-d.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[M,T]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=M,t.strokeStyle=T;for(let S of c.roads)t.beginPath(),S.forEach(([R,y],g)=>g?t.lineTo(m(R),x(y)):t.moveTo(m(R),x(y))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let M of c.wheels)if(!c.found.has(M.n)){let T=Qt(m(M.x),5,i-5),S=Qt(x(M.z),5,s-5),R=T===m(M.x)&&S===x(M.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(T,S,R?3.6:2,0,Math.PI*2),t.fill()}for(let M of v)t.fillStyle="#"+M.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(Qt(m(M.x),7,i-7),Qt(x(M.z),7,s-7),5,0,Math.PI*2),t.fill(),t.stroke();u(i/2,s/2,d.h,p)}return{load(d){if(c=d.roam?d:null,c)return;let p=d.S.slice(d.start,d.finish).map(b=>b.pos),v=p.map(b=>b.x),m=p.map(b=>b.z),x=Math.min(...v),M=Math.max(...v),T=Math.min(...m),S=Math.max(...m),R=Math.min((i-r*2)/Math.max(1,M-x),(s-r*2)/Math.max(1,S-T));a=b=>i/2-(b.x-(x+M)/2)*R,l=b=>s/2-(b.z-(T+S)/2)*R;let y=e.getContext("2d");y.setTransform(o,0,0,o,0,0),y.clearRect(0,0,i,s),y.lineJoin=y.lineCap="round";for(let[b,P]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])y.lineWidth=b,y.strokeStyle=P,y.beginPath(),p.forEach((C,U)=>U?y.lineTo(a(C),l(C)):y.moveTo(a(C),l(C))),y.stroke();let g=p.at(-1);y.fillStyle="#ffd21f",y.fillRect(a(g)-5,l(g)-3,10,6)},draw(d,p,v){if(c)return f(d,v,p);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of p)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();u(a(d),l(d),d.h,v)}}}var Xe,Zi,Wh,Ja,Ka,ja,od,ad,ld,Qa,cd,hd,ud,mi={muted:!!zt.get("muted"),volume:Qt(zt.get("volume")??.7,0,1)};function Xh(n){Object.assign(mi,n),zt.set("muted",mi.muted),zt.set("volume",mi.volume),Zi&&(Zi.gain.value=mi.muted?0:mi.volume*1.4)}var pi=(n,t,...e)=>{let i=n==="gain"?Xe.createGain():Xe.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},Vh=()=>{let n=Xe.createBufferSource();return n.buffer=Wh,n.loop=!0,n.start(),n};function fd(){if(Xe)return void(Xe.state==="suspended"&&Xe.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Xe=new n,Zi=pi("gain",{}),Zi.connect(Xe.destination),Xh({}),ja=pi("lowpass",{frequency:600}),od=pi("gain",{gain:0}),ja.connect(od).connect(Zi),Ja=Xe.createOscillator(),Ja.type="sawtooth",Ja.connect(ja),Ja.start(),Ka=Xe.createOscillator(),Ka.type="square";let t=pi("gain",{gain:.35});Ka.connect(t).connect(ja),Ka.start(),Wh=Xe.createBuffer(1,Xe.sampleRate,Xe.sampleRate);let e=Wh.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;ad=pi("bandpass",{frequency:1250,Q:14}),ld=pi("bandpass",{frequency:2100,Q:18}),Qa=pi("gain",{gain:0}),Vh().connect(ad).connect(Qa),Vh().connect(ld).connect(Qa),Qa.connect(Zi),cd=pi("gain",{gain:0}),Vh().connect(pi("highpass",{frequency:2600})).connect(cd).connect(Zi),ud=pi("bandpass",{frequency:500,Q:.7}),hd=pi("gain",{gain:0}),Vh().connect(ud).connect(hd).connect(Zi)}function _n(n,t=.15,e=.08){if(!Xe||mi.muted)return;let i=Xe.createOscillator(),s=Xe.createGain();i.frequency.value=n,s.gain.setValueAtTime(e,Xe.currentTime),s.gain.exponentialRampToValueAtTime(.001,Xe.currentTime+t),i.connect(s).connect(Zi),i.start(),i.stop(Xe.currentTime+t)}function Bg(){if(!Xe||mi.muted)return;let n=Xe.currentTime,t=Xe.createBufferSource(),e=pi("bandpass",{Q:1.3}),i=Xe.createGain();t.buffer=Wh,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(Zi),t.start(n),t.stop(n+.95)}function dd(n,t=0,e=0,i=!1,s=!1){if(!Xe)return;let r=Xe.currentTime,o=(h,u,f=.04)=>h.setTargetAtTime(u,r,f),{gear:a,rpm:l}=qf(t*3.6),c=42+l*118+a*6+(i?22:0);o(Ja.frequency,c),o(Ka.frequency,c*.5),o(ja.frequency,380+l*900),o(od.gain,n?.04+l*.02:0),o(ad.frequency,1150+e*250+Math.random()*120),o(ld.frequency,2e3+Math.random()*220),o(Qa.gain,n?e*.5:0,.05),o(cd.gain,n&&s?.07:0,.02),o(ud.frequency,400+t*10),o(hd.gain,n?i?.09:t*6e-4:0,.08)}function zg(n){let t=zt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:"Press \u2191 or W just before GO",drift:l?"Tap Space or \u2193 while you steer to drift":"Tap Space while you steer to drift",release:"Let go to boost",nitro:"Press Shift to use nitro"},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,et("#tip").textContent=o?i[o]:"",et("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,speed:l,drifting:c,ready:h,nitro:u}){r(o?!t.start&&"start"||"":c&&h?"release":!t.nitro&&u&&!c?"nitro":!t.drift&&a&&l>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,zt.set("learned2",t))},hide:()=>r("")}}var xi=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),Hg=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,gi=()=>Hg(new Date),N1=()=>{let n=new Date;return n.setDate(n.getDate()-1),Hg(n)};function pd(){let n=zt.get("streak");return n&&(n.day===gi()||n.day===N1())?n.n|0:0}function Gg(){let n=zt.get("streak");if(n?.day===gi())return n.n|0;let t=pd()+1;return zt.set("streak",{day:gi(),n:t}),t}function Vg(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function Wg(n){let t=new RegExp(`^#race=(${Zf}),(\\d{1,3}\\.\\d{2})$`).exec(n);return t&&Number(t[2])>5?{id:t[1],time:Number(t[2])}:null}function Xg(n,t){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}`:""}function qg(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var tl={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},kg=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function Yg({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:u}){let f=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${t.slice(5)}`:" practice",d=[`\u{1F525} ${kg(l,"drift boost")}`,c?`\u{1F4A5} ${kg(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+f,`${i} ${e}`,`${tl[r||""]} ${xi(s)}, ${o} place`,a.map(p=>tl[p]).join(""),d.join("  "),u&&`Beat my time: ${u}`].filter(Boolean).join(`
`)}function $g(n,t){let e={};return function(){let s=[...navigator.getGamepads?.()||[]].find(Boolean);if(!s)return!1;let r=l=>(s.buttons[l]?.value||0)>.3,o=s.axes[0]||0,a={gas:r(7)||r(0),brake:r(6)||r(1),drift:r(2),left:r(14),right:r(15),axis:Math.abs(o)<.14?0:-Math.sign(o)*Math.min(1,(Math.abs(o)-.14)/.72)**1.25};a.axis!==(e.axis||0)&&(n.axis=a.axis,e.axis=a.axis),delete a.axis;for(let l in a)a[l]!==!!e[l]&&(n[l]=a[l],e[l]=a[l]);for(let[l,c]of[["ok",0],["reset",3],["nitro",4],["nitro",5],["pause",9]])r(c)&&!e[c]&&t(l),e[c]=r(c);return!0}}var To={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ni=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},U1=new hr(-1,1,1,-1,0,1),md=class extends fe{constructor(){super(),this.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Gt([0,2,0,0,2,0],2))}},F1=new md,qs=class{constructor(t){this._mesh=new oe(F1,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,U1)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var qh=class extends ni{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof mn?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=ds.clone(t.uniforms),this.material=new mn({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new qs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var el=class extends ni{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Yh=class extends ni{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var $h=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new ut);this._width=i.width,this._height=i.height,e=new je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qh(To),this.copyPass.material.blending=cs,this.timer=new wa}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}el!==void 0&&(o instanceof el?i=!0:o instanceof Yh&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new ut);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zh=class extends ni{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Et}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var Zg={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Et(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var wo=class n extends ni{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new ut(t.x,t.y):new ut(256,256),this.clearColor=new Et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new je(r,o,{type:cn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new je(r,o,{type:cn,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new je(r,o,{type:cn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Zg;this.highPassUniforms=ds.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new mn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ut(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1),new B(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ds.clone(To.uniforms),this.blendMaterial=new mn({uniforms:this.copyUniforms,vertexShader:To.vertexShader,fragmentShader:To.fragmentShader,premultipliedAlpha:!0,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Et,this._oldClearAlpha=1,this._basic=new Ee,this._fsQuad=new qs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ut(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new mn({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ut(.5,.5)},direction:{value:new ut(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new mn({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};wo.BlurDirectionX=new ut(1,0);wo.BlurDirectionY=new ut(0,1);var nl={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Jh=class extends ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=ds.clone(nl.uniforms),this.material=new co({name:nl.name,uniforms:this.uniforms,vertexShader:nl.vertexShader,fragmentShader:nl.fragmentShader}),this._fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ra?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ca?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ia?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===dr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===La?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Da?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Pa&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Kh={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},br=["shadows","glow","shake","particles"];function Jg(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function Kg({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=m=>({level:m,...Kh[m],shake:s}),o=zt.get("gfx"),a=o&&Kh[o.level]&&br.every(m=>typeof o[m]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(br.map(m=>[m,o[m]]))}:r(Jg()),h=null,u=null,f=null;function d(){u=new $h(n,new je(1,1,{type:cn,samples:4}));let m=new wo(new ut(256,256),.55,.4,1.75),x=m.materialHighPassFilter;x.fragmentShader=x.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),x.fragmentShader=x.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),u.addPass(new Zh(t,e)),u.addPass(m),u.addPass(new Jh)}function p(){let m=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(m),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!u&&d(),u&&(u.setPixelRatio(m),u.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",p),p();let v=()=>{l=!0,zt.set("gfx",Object.fromEntries(["level",...br].map(m=>[m,c[m]])))};return{settings:c,watch(m){h=m,m(c)},get chosen(){return l},get match(){return br.every(m=>m==="shake"||c[m]===Kh[c.level][m])?c.level:""},pick(m){Object.assign(c,Kh[m],{level:m}),v(),p()},toggle(m,x){c[m]=x,v(),p()},automatic(){l=!1,zt.set("gfx",null),Object.assign(c,r(Jg())),p()},slow(){let m={high:"medium",medium:"low"}[c.level];l||!m||(Object.assign(c,r(m)),p())},reflections(m){let x=new rr,[M,T,S]=m.sky.map(V=>new Et(V)),R=new Et(m.ground),y=new Et,g=new Hn(20,32,24),b=g.attributes.position,P=[];for(let V=0;V<b.count;V++){let H=b.getY(V)/20;H<0?y.copy(R).multiplyScalar(.45):H<.25?y.lerpColors(S,T,H*4):y.lerpColors(T,M,Math.min(1,(H-.25)*2)),P.push(y.r,y.g,y.b)}g.setAttribute("color",new Gt(P,3)),x.add(new oe(g,new Ee({vertexColors:!0,side:ln})));let C=(V,H)=>new Ee({color:new Et(V).multiplyScalar(H)}),U=new oe(new Hn(2.6,12,8),C(m.sun,6));U.position.set(8,6,16),x.add(U);for(let V of[-12,12]){let H=new oe(new an(.5,1.6,22),C(16777215,2));H.position.set(V,9,0),x.add(H)}let W=new xo(n),F=W.fromScene(x,.02);return W.dispose(),x.traverse(V=>{V.geometry?.dispose(),V.material?.dispose()}),f?.dispose(),f=F,f.texture},render(){c.glow?u.render():n.render(t,e)}}}var Fe={top:53,accel:24,brake:44,grip:7.5,driftGrip:2.3,turn:2,driftTurn:2.3,assist:.35,driftFrom:22,kick:1.5,slip:.55,longDrift:1,fill:.3,boostExtra:16,turnInSlow:16,turnInFast:11,railHit:.3,railDrag:2.2,railSpeed:19,steady:1.6},gd={roll:[95,11],pitch:[120,13],heave:[190,13]},Zs;try{Zs=new Ah({canvas:et("#game"),antialias:!0})}catch(n){throw et("#nogl").hidden=!1,n}Zs.shadowMap.enabled=!0;Zs.shadowMap.type=ur;Zs.toneMapping=dr;Zs.toneMappingExposure=1;Ws.anisotropy=Zs.capabilities.getMaxAnisotropy();var An=new rr,Te=new In(62,1,.5,1600),bd=new Sa(14478591,5591103,2.3);An.add(bd);An.add(new Ta(16765600,.35));var Pi=new Ea(16763024,3.3);Object.assign(Pi.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});Pi.shadow.bias=-4e-4;Pi.shadow.normalBias=.03;Pi.shadow.radius=1.5;An.add(Pi,Pi.target);var sn=Kg({renderer:Zs,scene:An,camera:Te,sun:Pi}),Fn=matchMedia("(prefers-reduced-motion: reduce)").matches,a0=Og(et("#map")),B1=mg(et("#tach")),ji=Xs[zt.get("car")]&&Qf(zt.get("car"))?zt.get("car"):"Comet",Tn=Mr(16777215,!1,ji),il=Mr(16777215,!0);An.add(Tn,il);var De=Ag(An),fn=Fg(An,Te),Ss={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374},l0={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e"},Ed=n=>Ii.find(t=>t.prize===n),c0=n=>!Ed(n)||$a()[Ed(n).name]===1,$s=Ss[zt.get("paint")]&&c0(zt.get("paint"))?zt.get("paint"):"White";Tn.userData.skin.color.set(Ss[$s]);var ze={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Td=1/3,_i=matchMedia("(pointer: coarse)").matches,wr=zg(_i),z1=n=>{_i&&!Fn&&navigator.vibrate?.(n)},bs=zt.get("auto")??_i,nu=zt.get("help")??!0,Ys=zt.get("brakeDrift")??!0,Es=Wg(location.hash),dt=null,Zt="menu",lu={boosts:0,crashes:0},E,iu,ll,Xn,Ne=0,He=0,Er=0,su=0,wd=0,Ki=0,Ao=null,ru=new B,wn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},Ro=0,sl=0,rl=0,tu=0,xd=0,jg=0,vs=0,ol=0,al=0,Qg=0,h0=!1,Me=null,ul=null,Co=new Map,k1=_g(An,Te,et("#tags")),_d=()=>Me?[]:De,fl=()=>Me?[...Me.peers.values()].filter(n=>n.p&&n.k===dt.id):[],Ad=0,ii=(n,t=1.4)=>{et("#msg").textContent=n,wd=t},cu=n=>"best4."+n;zt.drop(n=>/^best[23]?\./.test(n));var H1=[-1.05,1.05];function u0(n){if(dt?.id===n)return;dt=n.startsWith("roam")?gg(An,dt,n,e=>fn.air(e)):dg(An,n,dt),fn.air(dt.biome.air),dt.roam||Rg(De,dt);for(let e of De)e.car.visible=!dt.roam&&!Me;document.body.classList.toggle("roam",!!dt.roam),a0.load(dt),Pi.color.set(dt.biome.light),bd.color.set(dt.biome.fill[0]),bd.groundColor.set(dt.biome.fill[1]),Pi.intensity=3.3*(dt.biome.dim||1);let t=ul=sn.reflections(dt.biome);for(let e of Co.values())Pd(e,t);for(let e of[Tn,...De.map(i=>i.car)])for(let i of e.userData.shiny)i.envMap=t,i.envMapIntensity=.95,i.needsUpdate=!0;So.envMap=t,So.needsUpdate=!0,f0(sn.settings)}function f0({detail:n}){dt&&(dt.extra.visible=n);for(let t of[Tn,...De.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}sn.watch(f0);function ou(n){let t=dt.S[n];E={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,steer:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,yaw:0,latG:0,longG:0,lead:0};for(let e in wn)wn[e]=0;ru.set(E.x-t.t.x*9,E.y+4.2,E.z-t.t.z*9),vs=E.h,ol=0,Ro=E.y,sl=rl=tu=0}var be=null,hu=Ug(An);function On(n){fd(),u0(n),be&&n!==Hh(be)&&(be=null);for(let t of De)t.form=be?Ig(be,t):1;hu.hide(),Xn=dt.roam?null:zt.get(cu(n)),lu={boosts:0,crashes:0},et("#split").textContent="",iu=[],ll=[],Ne=0,He=dt.roam?0:3,Er=0,su=dt.start,Ao=null,Ki=0,ou(dt.roam?0:dt.start-3),fn.clear(),dt.roam||kh(De,dt,0),d0(),No=0;for(let t of De)t.car.visible=!dt.roam&&!Me;for(let t of De)t.ahead=!1;Zt="race",Bn(null),et("#where").textContent=dt.roam?"":be?`Race ${be.race+1} of ${Ii[be.k].tracks.length}: ${dt.name}`:dt.name,dt.roam?(dt.moved(),ii("Find the gold wheels",2.2)):ii("3",1),_n(440)}function uu(){let{nitro:n,x:t,z:e}=E;if(dt.roam){let i=dt.nearestRoad(t,e);ou(0),Object.assign(E,{x:i.x,z:i.z,h:i.h}),vs=i.h,ru.set(i.x-Math.sin(i.h)*9,4.2,i.z-Math.cos(i.h)*9),dt.moved()}else ou(su);E.nitro=n,_n(220),ii(dt.roam?"Back on the road":"Back to checkpoint")}var Ms=(n,t)=>{E.boost=Math.max(E.boost,n),E.punch=1,t&&ii(t,.9),Bg()};function ml(){if(!(Zt!=="race"||He>0)){if(E.nitro<Td-.001){ii("DRIFT TO FILL NITRO",.7),_n(150,.08);return}E.nitro=Math.max(0,E.nitro-Td),wr.learn("nitro"),Ms(Math.min(2.6,Math.max(0,E.boost)+1.3),"NITRO")}}function jh(n){let t=E.charge;E.drifting=!1,E.charge=0,E.latch=0,!(!n||t<Fe.longDrift)&&(wr.learn("drift"),lu.boosts++,t>2.4?Ms(1.7,"MEGA BOOST"):t>1.7?Ms(1.2,"SUPER BOOST"):Ms(.8,"BOOST"))}function d0(){for(let n of dt.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(dt.S[n.i].t.x,dt.S[n.i].t.z),0)}var No=0,p0=()=>1+(Me?fl().filter(n=>n.p[6]>E.i).length:De.filter(n=>n.i>E.i).length),Lo=n=>n+(["th","st","nd","rd"][n]||"th");function G1(){if(Me)return"";let n=De.filter(i=>i.i>E.i).sort((i,s)=>i.i-s.i)[0],t=n||[...De].sort((i,s)=>s.i-i.i)[0],e=Math.abs(t.clock-t.times[E.i]).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function vd(n,t,e,[i,s],r){wn[t]+=((e-wn[n])*i-wn[t]*(Fn?2*Math.sqrt(i):s))*r,wn[n]+=wn[t]*r}function m0(n,t,e){if(E.y>t+.25||E.air&&E.y+E.vy*n>t){E.air=!0,E.airTime+=n,E.vy-=30*n,E.y=Math.max(t,E.y+E.vy*n);return}if(E.air&&E.airTime>.25){if(sn.settings.particles)for(let i=0;i<10;i++)fn.spark(E.x,E.y+.2,E.z,E.vx*.6,E.vz*.6);_n(90,.2),Ki=.35,wn.yV-=Math.min(3.4,-E.vy*.22),wn.pitchV+=Math.min(.7,-E.vy*.05),Math.abs(gn(E.h,e))<.25&&E.airTime>.45&&Ms(.6,"CLEAN LANDING")}E.air=!1,E.airTime=0,E.vy=Qt((t-E.y)/n,-20,15),E.y=t}function g0(n){vd("roll","rollV",Qt(E.latG/42,-1,1)*.085,gd.roll,n),vd("pitch","pitchV",-Qt(E.longG/36,-1,1)*.065,gd.pitch,n),vd("y","yV",E.air?.06:-Math.min(.05,Math.abs(E.longG)*.0012),gd.heave,n)}function V1(n,t){let e=(r,o,a)=>{E.x+=r*a,E.z+=o*a;let l=E.vx*r+E.vz*o;if(l>=0)return;let c=Math.hypot(E.vx,E.vz);E.vx-=r*l,E.vz-=o*l;let h=Math.hypot(E.vx,E.vz),u=c*(1-Qt((-l-4)/80,0,.35));h>1&&h<u&&(E.vx*=u/h,E.vz*=u/h),(t||c>8)&&(E.h+=Math.sign(gn(E.h,Math.atan2(h>1?E.vx:o,h>1?E.vz:-r)))*3*n),-l>9&&E.scrape<=0&&(_n(110,.12),Ki=Math.min(.5,-l/40),E.scrape=.25)};for(let r of dt.near(E.x,E.z)){let o=E.x-r.x,a=E.z-r.z,l=Math.hypot(o,a),c=r.r+1.1;l<c&&l>.01&&E.y<2.5&&e(o/l,a/l,c-l)}let i=Math.hypot(E.x,E.z);i>dt.edge&&e(-E.x/i,-E.z/i,i-dt.edge),m0(n,dt.heightAt(E.x,E.z),Math.atan2(E.vx,E.vz)),g0(n);let s=dt.update(E,n);s&&(ii(s.text,s.secs),_n(s.tone,.2)),E.wrong=0}function x0(n){if(He>0){let G=ze.gas||bs&&_i&&ze.drift;G&&Ao===null&&(Ao=He),G||(Ao=null);let Y=Math.ceil(He);He-=n,Math.ceil(He)<Y&&(ii(He>0?String(Math.ceil(He)):"GO",.8),_n(He>0?440:880,.25),He<=0&&Ao!==null&&Ao<.7&&(Ms(1.1,"PERFECT START"),wr.learn("start")));return}Ne+=n,E.hurt-=n,E.boost-=n,E.scrape-=n,E.tap-=n,E.punch=Math.max(0,E.punch-n*2.5);let t=ze.gas||bs&&!ze.brake;dt.roam&&dt.surface(E);let{S:e,biome:i,roam:s}=dt,r=e[E.i],o=Math.sin(E.h),a=Math.cos(E.h),l=E.vx*o+E.vz*a,c=E.vx*a-E.vz*o,h=Math.hypot(E.vx,E.vz),u=Math.atan2(E.vx,E.vz),f=E.boost>0,d=E.draft>.3,p=Xs[ji],v=Fe.top+p.top+(f?Fe.boostExtra:0)+(d?6:0),m=Qt((ze.left?1:0)-(ze.right?1:0)+(ze.axis||0),-1,1),x=Math.abs(m)>.2?Math.sign(m):0;if(E.steer+=(m-E.steer)*Math.min(1,n*10),E.air)E.yaw=E.steer*.7,E.lead=0,E.h+=E.yaw*n;else{if(!E.drifting&&(ze.drift||ze.brake&&Ys||E.tap>0)&&x!==0&&l>Fe.driftFrom&&(E.drifting=!0,E.latch=x,E.kick=.16,E.loose=0,E.charge=0),E.drifting&&(ze.drift&&x!==0&&(E.latch=x),E.loose=x===E.latch||ze.drift?0:E.loose+n,l<14?jh(!1):E.loose>(x===-E.latch?.12:.25)&&jh(!0)),E.drifting&&Math.abs(E.steer)>.3){let _t=n*(.6+.4*Math.abs(E.steer)),Nt=E.charge;E.charge+=_t,E.nitro=Math.min(1,E.nitro+_t*Fe.fill),Nt<Fe.longDrift&&E.charge>=Fe.longDrift&&_n(990,.09,.05)}let G=E.drifting;t&&(l<-.5?l+=Fe.brake*n:l+=(Fe.accel*p.accel*(1-Qt(l/v,0,1)**2.2)+1)*n),f&&l<v&&(l=Math.min(v,l+30*n)),d&&t&&(l+=7*n),ze.brake&&(l-=(l>1?G?9:Fe.brake:l>-12?14:0)*n),!t&&!ze.brake&&(l-=l*.45*n),l>v&&(l-=(l-v)*1.6*n),r.patch&&i.patchName!=="ice"&&!f&&(l-=l*.22*n),s||(l-=(e[Math.min(dt.n,E.i+2)].pos.y-r.pos.y)*2.2*n*Math.sign(e[E.i].t.x*o+e[E.i].t.z*a));let Y=r.patch?i.grip*p.loose:Fe.grip*p.grip;G&&(Y=Math.min(Y,Fe.driftGrip));let K=c*(1-Math.exp(-Y*n));if(c-=K,G){let _t=Math.max(0,l)*Math.tan(Fe.slip),Nt=Math.abs(c)-_t;Nt>0&&(c=Math.sign(c)*_t,K+=Math.sign(K)*Nt),l+=Math.abs(K)*.55}let ot=Qt(l/12,-1,1);t&&l>=-.5&&ot<.4&&(ot=.4);let pt=E.steer*(G?Fe.driftTurn:Fe.turn)*ot/(1+Math.max(0,l-24)*.013);if(E.lead=Math.abs(l)>5?-Math.atan2(c,Math.abs(l)):0,G&&(s||(pt+=(e[Math.min(dt.n,E.i+6)].curve*Math.max(0,l)-pt)*Fe.assist),pt-=Math.sign(E.lead)*Math.max(0,Math.abs(E.lead)-.3)*Fe.steady),nu&&!s&&!G){let _t=e[Math.min(dt.n,E.i+5)].t,Nt=gn(Math.atan2(_t.x,_t.z),E.h);Math.sign(Nt)===Math.sign(pt)&&Math.abs(Nt)<1.5&&(pt*=Qt(1-(Math.abs(Nt)-.22)/.3,0,1))}let Bt=Nn(Fe.turnInSlow,Fe.turnInFast,Qt(Math.abs(l)/Fe.top,0,1));E.yaw+=(pt-E.yaw)*(1-Math.exp(-Bt*n));let rt=E.yaw;G&&E.kick>0&&(rt+=E.latch*Fe.kick,E.kick-=n);let xt=gn(Math.atan2(r.t.x,r.t.z),E.h);!s&&G&&Math.abs(xt)>1.05&&Math.sign(rt)===Math.sign(xt)&&(rt=E.yaw=0),E.h+=rt*n}E.vx=o*l+a*c,E.vz=a*l-o*c,E.x+=E.vx*n,E.z+=E.vz*n;let M=Math.hypot(E.vx,E.vz),T=E.air||He>0?0:Qt((M-h)/n,-45,45),S=E.air||h<3?0:Qt(M*gn(u,Math.atan2(E.vx,E.vz))/n,-45,45);if(E.longG+=(T-E.longG)*Math.min(1,n*14),E.latG+=(S-E.latG)*Math.min(1,n*14),s)return V1(n,t);let R=E.i,y=1/0;for(let G=Math.max(0,E.i-8);G<=Math.min(dt.n,E.i+12);G++){let Y=(e[G].pos.x-E.x)**2+(e[G].pos.z-E.z)**2;Y<y&&(y=Y,R=G)}E.i=R;let g=e[R],b=Math.atan2(g.t.x,g.t.z),P=(E.x-g.pos.x)*g.r.x+(E.z-g.pos.z)*g.r.z,C=(E.x-g.pos.x)*g.t.x+(E.z-g.pos.z)*g.t.z,U=le-.55;if(E.rub=Math.max(0,E.rub-n*.8),Math.abs(P)>U){let G=Math.sign(P),Y=P-G*U;E.x-=g.r.x*Y,E.z-=g.r.z*Y;let K=E.vx*g.r.x+E.vz*g.r.z;if(K*G>0){let ot=Math.hypot(E.vx,E.vz),pt=Math.abs(K),Bt=E.vx*g.t.x+E.vz*g.t.z,rt=Math.sign(Bt)||(Math.cos(gn(E.h,b))<0?-1:1);Bt=rt*Math.max(Math.abs(Bt),ot*(1-Qt((pt-4)/80,0,Fe.railHit))),E.rub=Math.min(1,E.rub+n*2.6),Bt-=rt*Math.max(0,Math.abs(Bt)-Fe.railSpeed)*E.rub**1.5*Fe.railDrag*n,E.vx=g.t.x*Bt,E.vz=g.t.z*Bt;let xt=b+(rt<0&&ot>12?Math.PI:0),_t=gn(E.h,xt),Nt=G*(Math.sin(E.h)*g.r.x+Math.cos(E.h)*g.r.z)>.05;pt>7&&Nt?E.h+=_t*.7:(Nt||ot<8)&&(t||ot>8)&&(E.h+=Math.sign(_t)*Math.min(Math.abs(_t),2.8*n)),pt>9&&E.scrape<=0&&(_n(110,.12),Ki=Math.min(.5,pt/40)),pt>22&&E.drifting&&jh(!1)}Math.hypot(E.vx,E.vz)>8&&(E.scrape=.12,sn.settings.particles&&Math.random()<n*90&&fn.spark(E.x+g.r.x*G*.9,E.y+.5,E.z+g.r.z*G*.9,E.vx*.5,E.vz*.5)),P=G*U}if(R===0&&C<0){E.x-=g.t.x*C,E.z-=g.t.z*C,E.vx=E.vz=0;let G=gn(E.h,b);t&&(E.h+=Math.sign(G)*Math.min(Math.abs(G),2.8*n))}let W=e[Qt(R+(C>=0?1:-1),0,dt.n)],F=Qt(Math.abs(C)/fi,0,1),V=(Math.abs(W.lift-g.lift)>1?g.y:g.y+(W.y-g.y)*F)+ui({bank:g.bank+(W.bank-g.bank)*F},P);m0(n,V,b),g0(n);for(let G of dt.pads)!E.air&&Math.hypot(G.x-E.x,G.z-E.z)<3&&E.boost<.9&&Ms(1.1,"BOOST PAD");for(let G of dt.hazards){let Y=Math.hypot(G.x-E.x,G.z-E.z),K=E.y-G.y<1.6;if(!G.hit&&K&&Y<2.3)G.hit=!0,G.fly={x:E.vx*.7,y:9,z:E.vz*.7},E.vx*=.55,E.vz*=.55,E.hurt=1,E.boost=0,jh(!1),Ki=.6,lu.crashes++,ii("CRASH!"),_n(70,.35,.14),z1(60);else if(!G.hit&&!G.passed&&E.i>G.i&&(G.passed=!0,K&&Y<4.2&&Math.hypot(E.vx,E.vz)>30&&(Ms(.45,"NEAR MISS"),sn.settings.particles)))for(let ot=0;ot<9;ot++)fn.spark((E.x+G.x)/2,E.y+.5+Math.random(),(E.z+G.z)/2,E.vx*.7,E.vz*.7)}kh(De,dt,n,E.i);for(let G of _d())G.i>E.i+2?G.ahead=!0:G.ahead&&E.i>G.i+2&&(G.ahead=!1,ii(`Passed ${G.name}!`,.9),_n(600,.12));let H=!1;for(let G of _d()){let Y=(G.x-E.x)*o+(G.z-E.z)*a,K=Math.abs((G.x-E.x)*a-(G.z-E.z)*o);Y>3&&Y<18&&K<2.2&&l>30&&(H=!0)}let L=E.draft;E.draft=H?E.draft+n:Math.max(0,E.draft-n*2),L<=.3&&E.draft>.3&&ii("SLIPSTREAM",.8),E.draft>1.6&&(Ms(.9,"SLINGSHOT"),E.draft=0);for(let G of _d()){let Y=E.x-G.x,K=E.z-G.z,ot=Math.hypot(Y,K);if(ot<2.5&&ot>.01&&Math.abs(E.y-G.car.position.y)<2){let pt=(2.5-ot)*.5;E.x+=Y/ot*pt,E.z+=K/ot*pt,Ki=Math.max(Ki,.12)}}if(Er<dt.cps.length&&R>=dt.cps[Er]){su=dt.cps[Er];let G=Xn?.splits?.[Er];ll.push(Ne),Er++,ii(`Checkpoint ${Er} \xB7 ${Lo(p0())}`);let Y=Ne-(G||De[0].times[su]),K=Y<0;if(et("#split").textContent=`${K?"\u2212":"+"}${Math.abs(Y).toFixed(2)}`,!G){let ot=document.createElement("span");ot.textContent=" to gold",et("#split").append(ot)}et("#split").className=K?"gain":"loss",Ad=3,_n(K?780:560)}E.wrong=Math.abs(gn(E.h,b))>2&&Math.hypot(E.vx,E.vz)>3?E.wrong+n:0,E.wrong>1&&ii("WRONG WAY  (R to reset)",.3);let X=Math.floor(Ne*20);for(;iu.length<=X;)iu.push([+E.x.toFixed(2),+E.y.toFixed(2),+E.z.toFixed(2),+Id().toFixed(3)]);R>=dt.finish&&W1()}var cl="";function W1(){Zt="done";let n=!Xn||Ne<Xn.time,t=1+(Me?fl().filter(h=>h.time&&h.timeOn===dt.id&&h.time<Ne).length:De.filter(h=>h.i>=dt.finish).length);n&&zt.set(cu(dt.id),{time:Ne,splits:ll,path:iu});let e=De.find(h=>Ne<=h.finishTime)?.medal;Eg(e,dt.id);let i=[...De].reverse().find(h=>h.finishTime<Ne);No=1.6,et("#resTitle").textContent=e&&!be?`${e} medal, ${Lo(t)} place`:`${Lo(t)} place`,et("#resTime").textContent=xi(Ne);let s=Xn&&Math.abs(Ne-Xn.time)<.005;et("#resNote").textContent=s?`Exactly your best (${xi(Xn.time)})`:n?Xn?`New best, ${(Xn.time-Ne).toFixed(2)} s faster`:"First finish on this track":`+${(Ne-Xn.time).toFixed(2)} s off your best (${xi(Xn.time)})`,et("#resGoal").textContent=i?`Only ${(Ne-i.finishTime).toFixed(2)} s off the ${i.medal.toLowerCase()} time`:"You beat the gold time",et("#resMedals").replaceChildren(...De.map(h=>y0(h,Ne<=h.finishTime,`${h.medal}
${xi(h.finishTime)}`)));let r=qg(ll,Ne,De,[...dt.cps,dt.finish]);et("#resPace").textContent=r.map(h=>tl[h]).join(" "),et("#resPace").ariaLabel="Pace, part by part: "+r.map(h=>h.toLowerCase()||"slower than bronze").join(", "),et("#resWhere").textContent=`${qe[dt.biomeName].emoji} ${dt.name}`,be&&Pg(be,[{name:Sr,at:Ne},...De.map(h=>({name:h.name,at:Ne+(h.finishTime-h.clock)/h.form}))].sort((h,u)=>h.at-u.at).map(h=>h.name)),X1();let o=Vg(ll,Ne,Xn);et("#resSplits").replaceChildren(...o.map((h,u)=>{let f=document.createElement("li"),d=Math.abs(h)<.005;return f.className=d?"":h<0?"gain":"loss",f.textContent=`Part ${u+1}
${d?"even":(h<0?"\u2212":"+")+Math.abs(h).toFixed(2)}`,f})),et("#resSplits").hidden=!o.length;let a=dt.id===gi()?Gg():0;et("#resStreak").textContent=a>1?`${a} days in a row on the daily track`:"";let l=Es?.id===dt.id?Ne-Es.time:null;et("#resChallenge").textContent=l===null?"":l<0?`You beat their time by ${(-l).toFixed(2)} s. Send it back!`:`${l.toFixed(2)} s behind the time you were sent`;let c=Xg(dt.id,Ne);cl=Yg({game:Ci.gameName,id:dt.id,name:dt.name,emoji:qe[dt.biomeName].emoji,time:Ne,medal:e,place:Lo(t),pace:r,...lu,days:a,link:c}),et("#share").textContent="Share result",Me&&Me.done(dt.id,+Ne.toFixed(2)),S0(),Bn("results"),[523,659,784].forEach((h,u)=>setTimeout(()=>_n(h,.2),u*130))}function X1(){et("#resCup").hidden=!be,et("#again").textContent=be?Eo(be)?"To the podium":"Next race":"Race again",be&&(et("#resCupName").textContent=`${Ii[be.k].name}, ${Eo(be)?"final points":`after race ${be.race} of ${Ii[be.k].tracks.length}`}`,et("#resCupList").replaceChildren(...nd(be).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Sr&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function _0(n){let t=Gh();if(Me){et("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}be=t?.k===n?t:ed(n,et("#cupLevel").value),On(Hh(be))}function q1(){let n=nd(be),t=1+n.findIndex(o=>o.name===Sr),{name:e,prize:i}=Ii[be.k],s=$a()[e]===1;Lg(be,t),zt.set("cupLevel",be.level),Zt="podium";let r=hu.show(dt,n.map(o=>o.name===Sr?{me:!0}:{car:De.find(a=>a.name===o.name).car}));Object.assign(E,{x:r.x,y:r.y,z:r.z,h:r.h,i:dt.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),al=0;for(let o in wn)wn[o]=0;fn.clear(),No=t<4?6:0,et("#podTitle").textContent=`${id[t]||"\u{1F3C1}"} ${Lo(t)} in the ${e}`,et("#podText").textContent=t===1?s?`You won it again, on ${be.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,et("#podList").replaceChildren(...n.map(o=>{let a=document.createElement("li"),l=document.createElement("b");return o.name===Sr&&(a.className="you"),l.textContent=o.points,a.append(o.name+" ",l),a})),et("#podAgain").onclick=(o=>()=>_0(o))(be.k),be=null,T0(),Bn("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((o,a)=>setTimeout(()=>_n(o,.3),a*170))}function v0(){et("#cupList").replaceChildren(...Dg(_0)),et("#cupLevel").value=Ya[zt.get("cupLevel")]?zt.get("cupLevel"):"Normal",et("#cupNote").textContent=Gh()?"You can carry on with the cup you started. Starting another one replaces it.":""}function y0(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var Id=()=>E.h+(E.drifting?E.steer*.2:0);function Pd(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=sn.settings.detail?1:0}function Y1(n,t){let e=new Set;for(let s of fl()){let r=Co.get(s.id);r&&r.userData.paint!==s.paint&&(r.userData.skin.color.set(Ss[s.paint]),r.userData.paint=s.paint),r&&r.userData.kind!==s.car&&(An.remove(r),r=null),r||(r=Mr(Ss[s.paint],!1,s.car),r.userData.kind=s.car,r.userData.paint=s.paint,An.add(r),Co.set(s.id,r),ul&&Pd(r,ul),r.position.set(s.p[0],s.p[1],s.p[2]));let[o,a,l,c,h,u]=s.p,f=Math.min(.4,(t-s.seen)/1e3),d=o+h*f,p=l+u*f,v=Math.hypot(d-r.position.x,p-r.position.z)>20?1:1-Math.exp(-12*n);r.position.set(Nn(r.position.x,d,v),Nn(r.position.y,a,v),Nn(r.position.z,p,v)),r.rotation.y+=gn(r.rotation.y,c)*v;for(let m of r.userData.wheels)m.spin.rotation.x+=Math.hypot(h,u)*n/.52;e.add(s.id)}let i=Zt==="race"||Zt==="paused"||Zt==="done";k1.update(i?fl().map(s=>{let r=Co.get(s.id);return{id:s.id,name:`${s.paint} ${s.car}`,colour:l0[s.paint],x:r.position.x,y:r.position.y,z:r.position.z,h:r.rotation.y}}):[],E,n);for(let[s,r]of Co)r.visible=e.has(s)&&Zt!=="menu",(Me&&!Me.peers.has(s)||!Me)&&(An.remove(r),Co.delete(s))}function M0(){let n=document.createElement("li");n.textContent=`You: ${$s} ${ji}`,et("#mpList").replaceChildren(n,...Me?[...Me.peers.values()].map(t=>{let e=document.createElement("li");return e.textContent=`Friend: ${t.paint} ${t.car}`,e}):[])}function S0(){let n=Me&&!dt.roam?[...Me.peers.values()].filter(t=>t.time&&t.timeOn===dt.id):[];et("#resFriends").hidden=!n.length,et("#resFriends").replaceChildren(...n.map(t=>{let e=document.createElement("li");return e.textContent=`${t.paint} ${t.car}: ${xi(t.time)}`,e}))}var $1=()=>({k:Zt==="menu"||!E?"":dt.id,p:E?[E.x,E.y,E.z,Id(),E.vx,E.vz,E.i].map(n=>+n.toFixed(2)):[0,0,0,0,0,0,0]});function Ji(n){let t=!!(Ci.multiplayer.url&&Ci.multiplayer.key),e=zt.get("mpAge");et("#mpWho").hidden=!t,et("#mpAge").hidden=!t||e!==null,et("#mpOut").hidden=!t||!!Me||e!==!0,et("#mpIn").hidden=!Me,et("#mpRoom").textContent=Me?Me.code:"",n!==void 0?et("#mpNote").textContent=n:t?e===!1&&(et("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):et("#mpNote").textContent="Playing with friends isn't switched on yet.",M0()}var t0=null,Rd=0,Z1=()=>t0||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{t0=null,e.remove(),t()},document.head.append(e)});async function b0(n){if(zt.get("mpAge")!==!0)return;E0(),Ji("Joining\u2026");let t=++Rd,e;try{e=await Z1()}catch{return Ji("Can't load the friends part of the game. Check your connection and try again.")}t!==Rd||Me||(Me=e.joinRoom(Ci.multiplayer,n,{paint:$s,car:ji},{paint:Object.keys(Ss),car:Object.keys(Xs)},$1,{players(){M0()},go(i){Zt==="race"&&dt.id===i&&!dt.roam||On(i)},done(){Zt==="done"&&S0()},status(i){i==="full"?(Me=null,Ji(`That room is full (${4} players).`)):Ji(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection and try again.")}}),Ji("Joining\u2026"))}function E0(){Rd++;let n=Me;Me=null,n?.leave(),Ji("")}function e0(n,t){let e=Math.hypot(E.vx,E.vz),i=E.boost>0&&Zt==="race",s=Math.sin(E.h),r=Math.cos(E.h),o=Tn.userData;Tn.position.set(E.x,E.y,E.z),Tn.rotation.y=Id();let a=Fn?.5:1;o.body.rotation.z=Qt(wn.roll,-.12,.12)*a,o.body.rotation.x=Qt(wn.pitch+(E.air?-.06:0),-.11,.11)*a,o.body.position.y=Qt(wn.y,-.22,.1)*a;for(let L of dt.hazards)L.fly&&L.hit&&Zt!=="paused"&&(L.mesh.position.x+=L.fly.x*n,L.mesh.position.y+=L.fly.y*n,L.mesh.position.z+=L.fly.z*n,L.fly.y-=24*n,L.mesh.rotation.x+=9*n,L.mesh.position.y<-60&&(L.fly=null));let l=ze.brake&&Zt==="race";o.brake.emissiveIntensity=l?3.4:2,o.halo.material.opacity=.75,o.halo.visible=l,al=Nn(al,E.air?0:Math.atan(dt.S[E.i].bank),Math.min(1,n*10)),Tn.rotation.z=al;for(let L of o.flames)L.visible=i,i&&L.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,Fn?1:.75+Math.random()*.6);let{particles:c,shake:h}=sn.settings;for(let L of o.wheels)L.spin.rotation.x+=e*n/.52,L.front&&(L.hub.rotation.y=Qt(E.steer*.42-(E.drifting?E.lead*.9:0),-.5,.5));if(Zt==="race"&&!E.air&&He<=0){let L=!E.drifting&&Math.abs(E.steer)>.8&&e>32;if(H1.forEach((X,G)=>{let Y=E.x-s*1.32+r*X,K=E.z-r*1.32-s*X,ot=E.y+Math.sin(al)*X;E.drifting&&fn.mark(G,Y,ot,K),c&&(E.drifting?(Math.random()<n*40&&fn.puff(Y,ot+.35,K,E.charge>2.4?16743092:E.charge>1.7?16755797:E.charge>=Fe.longDrift?8837375:16053752,-E.vx*.1,1.4,-E.vz*.1,.7,2.5,.7,.42),E.charge>=Fe.longDrift&&Math.random()<n*14&&fn.spark(Y,ot+.1,K,E.vx*.55,E.vz*.55)):dt.S[E.i].patch&&e>10?Math.random()<n*25&&fn.puff(Y,ot+.3,K,dt.biome.dust,-E.vx*.08,1,-E.vz*.08):L&&Math.random()<n*40&&fn.puff(Y,ot+.25,K,14672874,E.vx*.6,.7,E.vz*.6,.35,2.6,.28,.34))}),c&&!i&&(ze.gas||bs)&&!ze.brake)for(let X of[-.55,.55])Math.random()<n*10&&fn.puff(E.x-s*2.45+r*X,E.y+.47,E.z-r*2.45-s*X,11449792,E.vx*.86,.4,E.vz*.86,.24,1.2,.2,.3)}if((!E.drifting||E.air||Zt!=="race")&&fn.lift(),fn.streak(n,e,Fn||Zt!=="race"?0:Math.max(Qt((e-38)/30,0,1)*.55,E.draft>.1?.8:0)),No>0&&!Fn&&c){No-=n;for(let L=0;L<3;L++)fn.puff(E.x+s*12+(Math.random()-.5)*14,E.y+6+Math.random()*3,E.z+r*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}fn.update(n),fn.drift(n,Te.position,c&&!Fn);let u=Math.max(0,Ne-au)*20,f=Math.floor(u),d=Xn?.path?.[f],p=Xn?.path?.[f+1];if(il.visible=Zt==="race"&&He<=0&&!!p,il.visible){let L=u-f;il.position.set(Nn(d[0],p[0],L),Nn(d[1],p[1],L),Nn(d[2],p[2],L)),il.rotation.y=d[3]+gn(d[3],p[3])*L}let v=Te.aspect<1?1.3:1,m=Tr==="Far"?1.6:1,x=(8.4+(i&&!Fn?1.2:0))*v*m,M=E.drifting?E.h+gn(E.h,Math.atan2(E.vx,E.vz))*.5:E.h;if(Fn||Zt!=="race")vs=M,ol=0;else for(let L=n;L>0;L-=.01){let X=Math.min(.01,L);ol+=(gn(vs,M)*200-ol*24)*X,vs+=ol*X}let T=new B(E.x-Math.sin(vs)*x,E.y+3.35*v*m,E.z-Math.cos(vs)*x);ru.lerp(T,1-Math.exp(-11*n)),Te.position.copy(ru);let S=E.vx*r-E.vz*s,R=!Fn&&Zt==="race";for(let L=n;L>0;L-=.01){let X=Math.min(.01,L);tu+=(((R?Qt(-S*.09,-1.7,1.7):0)-rl)*55-tu*11)*X,rl+=tu*X,sl+=((E.y+(R?wn.y*2.2:0)-Ro)*110-sl*15)*X,Ro+=sl*X}R||(Ro=E.y,sl=0),Te.position.x+=Math.cos(vs)*rl,Te.position.z-=Math.sin(vs)*rl,Te.position.y=Ro+3.35*v*m,Ki=Math.max(0,Ki-n*1.6);let y=h?Ki+(i?.06:0)+Qt((e-42)/12,0,1)*.055:0;if(Te.position.x+=(Math.random()-.5)*y,Te.position.y+=(Math.random()-.5)*y,Te.lookAt(E.x+s*6,Nn(E.y,Ro,.5)+1.5,E.z+r*6),Tr==="Bonnet"&&Zt!=="menu"){let L=Math.sin(M),X=Math.cos(M);Te.position.set(E.x+L*.8,E.y+1.62,E.z+X*.8),Te.position.x+=(Math.random()-.5)*y*.4,Te.position.y+=(Math.random()-.5)*y*.4,Te.lookAt(E.x+L*14,E.y+1.1,E.z+X*14)}if(Zt==="podium")hu.film(Te,n);else if(Dd){Io+=Fn?0:n*.35;let L=Te.aspect<1?9.5:7.4;Te.position.set(E.x+Math.sin(E.h+Io)*L,E.y+2.3,E.z+Math.cos(E.h+Io)*L),Te.lookAt(E.x,E.y+.75,E.z)}else if(Zt==="menu"){Io+=Fn?0:n*.13;let L=E.h+Math.sin(Io)*.55-.35,X=Te.aspect<1?17:13;Te.position.set(E.x+s*3+Math.sin(L)*X,E.y+2.6,E.z+r*3+Math.cos(L)*X),Te.lookAt(E.x+s*3,E.y+1.1,E.z+r*3)}A0(Zt==="podium"||Zt==="menu"),xd=Nn(xd,Fn||Zt!=="race"?0:Qt(wn.roll,-.1,.1)*.45,Math.min(1,n*6)),Te.rotateZ(-xd);let g=Fn?64:62+Qt(e/Fe.top,0,1.2)**1.5*17+(i?7+E.punch*9:0);Te.fov=Nn(Te.fov,g,Math.min(1,n*(i&&E.punch>.5?10:5))),Te.updateProjectionMatrix(),Y1(n,performance.now()),dt.sky.position.set(Te.position.x,0,Te.position.z),dt.roam&&dt.frame(E,Zt==="paused"?0:n);for(let L of dt.slices)L.visible=L.userData.z-E.z>-350&&L.userData.z-E.z<750;Pi.position.set(E.x-38,E.y+44,E.z-28),Pi.target.position.set(E.x,E.y,E.z),et("#time").textContent=xi(Ne),Ad>0&&(Ad-=n)<=0&&(et("#split").textContent="");let b=et("#lights"),P=Zt==="race"&&!dt.roam&&Ne<.8?He>0?String(3-Math.ceil(He)+1):"go":"";b.dataset.n!==P&&(b.dataset.n=P),b.classList.toggle("now",He>0&&He<.7);let C=Math.round(e*3.6);et("#speed").textContent=C,et("#gear").textContent=B1.draw(C,i,n),et("#place").textContent=dt.roam?dt.count():Lo(p0()),(jg-=n)<=0&&(jg=.2,et("#gap").textContent=Zt==="race"&&He<=0&&!dt.roam?G1():""),et("#progress").style.width=Qt((E.i-dt.start)/(dt.finish-dt.start),0,1)*100+"%";let U=E.nitro>=Td-.001&&Zt==="race"&&He<=0;et("#charge").style.width=E.nitro*100+"%",et("#meter").classList.toggle("ready",U),et("#tNitro").classList.toggle("ready",U);let W=U?_i?"NITRO READY":h0?"NITRO \xB7 PRESS RB":"NITRO \xB7 PRESS SHIFT":"NITRO";et("#meterName").textContent!==W&&(et("#meterName").textContent=W),et("#rush").classList.toggle("on",i&&!Fn);let F=0,V=Qt(Math.round(e*1.8/fi),25,70);for(let L=E.i+8;L<Math.min(dt.n,E.i+V);L++)if(Math.abs(dt.S[L].curve)>.016){F=Math.sign(dt.S[L].curve);break}(Zt!=="race"||He>0)&&(F=0),F!==Qg&&(Qg=F,et("#turn").textContent=F?F>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6":"",F&&_n(F>0?700:760,.07,.045)),Zt==="race"?wr.update({counting:He>0,bend:F,speed:e,drifting:E.drifting,ready:E.charge>=Fe.longDrift,nitro:U}):wr.hide(),a0.draw(E,Me?fl().map(L=>({x:L.p[0],z:L.p[2],paint:parseInt(l0[L.paint].slice(1),16)})):dt.roam?[]:De,Ss[$s]);let H=E.drifting&&!E.air?Qt(.35+Math.abs(gn(E.h,Math.atan2(E.vx,E.vz)))*1.2,0,1):0;dd(Zt==="race",e,H,i,E.scrape>0)}function Bn(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&et(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==Dd&&K1(n==="garage"),n==="title"&&dt&&J1()}function J1(){let n=zt.get(cu(dt.id)),t=Es?.id===dt.id,e=n&&De.find(r=>n.time<=r.finishTime)?.medal,i=qe[dt.biomeName];et("#trackName").textContent=`${i.emoji} ${dt.id===gi()?"Today: ":""}${dt.name}, ${i.label}`,et("#bestLine").textContent=n?`Your best on this track: ${xi(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Can you beat all three?",et("#titleMedals").replaceChildren(...De.map(r=>y0(r,n&&n.time<=r.finishTime,`${r.name}
${r.medal} ${xi(r.finishTime)}`)));let s=pd();et("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",et("#challenge").hidden=!t,t&&(et("#challenge").textContent=`You've been challenged: beat ${xi(Es.time)} on this track.`),et("#daily").textContent=t?"Race the challenge":"Race today's track",et("#toToday").hidden=!t||dt.id===gi()}function fu(){Zt="menu",be=null,hu.hide(),u0(Es?.id||gi()),ou(dt.start-3),Ne=0,fn.clear(),kh(De,dt,0),d0(),No=0,Bn("title")}var du=()=>{if(Zt==="race"){Zt="paused";for(let n in ze)ze[n]=!1;Bn("pause")}},Ld=()=>{Zt==="paused"&&(Zt="race",Bn(null))};document.title=`${Ci.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Ci.gameName);var T0=()=>et("#paints").replaceChildren(...Object.entries(Ss).map(([n,t])=>{let e=document.createElement("button"),i=c0(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===$s),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Tn.userData.skin.color.set(t),et("#paintNote").textContent=i?"":`Win the ${Ed(n).name} to unlock ${n} paint.`,!!i){$s=n,zt.set("paint",n),Me?.change({paint:n});for(let s of et("#paints").children)s.ariaPressed=String(s===e)}},e}));T0();function w0(){et("#cars").replaceChildren(...Object.entries(Xs).map(([n,t])=>{let e=document.createElement("button"),i=Qf(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===ji),e.onclick=()=>{if(!i){Nd(n),n0(n),et("#carNote").textContent=wg(n);return}j1(n),w0(),et("#cars [aria-pressed=true]").focus()},e})),n0(ji)}function n0(n){let t=Xs[n];et("#carNote").textContent=t.about,et("#carStats").replaceChildren(...[["Speed",6+t.top],["Launch",6+(t.accel-1)*16],["Grip",6+(t.grip-1)*13],["Dirt, sand, ice",6+(t.loose-1)*8]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var Dd=!1,Io=0;function K1(n){Dd=n,Io=.6;for(let t of De)t.car.visible=!n&&!dt?.roam&&!Me;n?(w0(),et("#paintNote").textContent=""):(Nd(ji),Tn.userData.skin.color.set(Ss[$s]))}function A0(n){if(!n){Te.view?.enabled&&Te.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=et(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return A0(!1);t>e?Te.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Te.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function j1(n){Nd(n),n!==ji&&(ji=n,zt.set("car",n),Me?.change({car:n}))}var i0=ji;function Nd(n){if(n===i0)return;i0=n;let t=Tn;Tn=Mr(Ss[$s],!1,n),Tn.position.copy(t.position),Tn.rotation.copy(t.rotation),An.remove(t),An.add(Tn),ul&&Pd(Tn,ul),t.userData.skin.dispose(),t.userData.brake.dispose()}var eu=["Chase","Far","Bonnet"],Tr=eu.includes(zt.get("view"))?zt.get("view"):"Chase",R0=()=>{et("#view").textContent=`Camera: ${Tr}`};function C0(){Tr=eu[(eu.indexOf(Tr)+1)%eu.length],zt.set("view",Tr),R0(),Zt==="race"&&ii(`${Tr} camera`,.8)}et("#view").onclick=C0;R0();et("#daily").onclick=()=>On(Es?.id||gi());et("#roam").onclick=()=>On("roam");et("#isles").onclick=()=>On("roam-isles");et("#tourOpen").onclick=()=>{Q1(),Bn("tour")};et("#podDone").onclick=()=>{fu(),v0(),Bn("cups")};et("#garageOpen").onclick=()=>Bn("garage");et("#cupsOpen").onclick=()=>{v0(),Bn("cups")};et("#cupLevel").append(...Object.keys(Ya).map(n=>new Option(n,n)));et("#cupLevel").onchange=n=>zt.set("cupLevel",n.target.value);function Q1(){let n=zh();et("#tourCount").textContent=`Medals on ${Object.keys(n).length} of ${Vs.length} tracks, ${Object.values(n).filter(t=>t===3).length} of them gold.`,et("#tourList").replaceChildren(...Vs.map(([t,e],i)=>{let s=`tour-${i+1}`,r=document.createElement("button"),o=zt.get(cu(s)),a=Tg(n[s]),l=document.createElement("canvas"),c=document.createElement("span"),h=document.createElement("small");return l.width=l.height=96,l.ariaHidden="true",tb(l,s),c.textContent=`${qe[e].emoji} ${t}`,h.textContent=o?`${a?tl[a]+" ":""}${xi(o.time)}`:"Not raced yet",r.type="button",r.className="trackpick",r.append(l,c," ",h),r.ariaLabel=`${c.textContent} ${h.textContent}, ${qe[e].label}${a?`, ${a.toLowerCase()} medal`:""}`,r.onclick=()=>{Me?.go(s),On(s)},r}))}function tb(n,t){let e=fg(t),i=n.getContext("2d"),s=e.map(v=>v.x),r=e.map(v=>v.z),o=n.width,a=9,[l,c,h,u]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],f=(o-a*2)/Math.max(c-l,u-h),d=v=>o/2-(v.x-(l+c)/2)*f,p=v=>o/2-(v.z-(h+u)/2)*f;i.lineJoin=i.lineCap="round";for(let[v,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=v,i.strokeStyle=m,i.beginPath(),i.moveTo(d(e[0]),p(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(d(e[x]),p(e[x]),(d(e[x])+d(e[x+1]))/2,(p(e[x])+p(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(d(e.at(-1))-5,p(e.at(-1))-5,10,10)}et("#mpOpen").onclick=()=>{Bn("mp"),Ji(""),Ji()};et("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));et("#ageGo").onclick=()=>{let n=+et("#ageMonth").value,t=+et("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){et("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);zt.set("mpAge",i>=13),et("#ageYear").value="",et("#ageMonth").value="",et("#mpNote").textContent="",Ji(),et("#mp h2").focus()};et("#mpCreate").onclick=()=>b0(xg());var I0=()=>{let n=$f(et("#mpCode").value);n?b0(n):et("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};et("#mpJoin").onclick=I0;et("#mpCode").onkeydown=n=>{n.key==="Enter"&&I0()};et("#mpLeave").onclick=E0;et("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Me.code}`:Me.code;try{await navigator.clipboard.writeText(t),et("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{et("#mpNote").textContent=t}};et("#mpTrack").append(new Option("Today's track",""),...Vs.map(([n,t],e)=>new Option(`${qe[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>et("#mpTrack").value||gi()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"]])et(n).onclick=()=>{let e=t();Me?.go(e),On(e)};addEventListener("pagehide",()=>Me?.leave());et("#toToday").onclick=()=>{Es=null,fu()};et("#random").onclick=()=>On("practice-"+Math.random().toString(36).slice(2,7));var Ud=()=>be?Eo(be)?q1():On(Hh(be)):On(dt.id);et("#again").onclick=Ud;et("#restart").onclick=()=>On(dt.id);et("#resume").onclick=Ld;et("#share").onclick=async n=>{let t=n.currentTarget;if(_i&&navigator.share){try{await navigator.share({text:cl})}catch{}return}try{await navigator.clipboard.writeText(cl),t.textContent="Copied"}catch{et("#resNote").textContent=cl}};document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?fu():Bn(n.dataset.go));et("#mute").textContent=mi.muted?"Sound off":"Sound on";et("#mute").onclick=n=>{Xh({muted:!mi.muted}),n.currentTarget.textContent=mi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var s0=document.querySelectorAll("input.vol");for(let n of s0)n.value=Math.round(mi.volume*100),n.oninput=()=>{Xh({volume:n.value/100});for(let t of s0)t.value=n.value},n.onchange=()=>_n(660,.12);for(let n of["pointerdown","keydown","touchend"])addEventListener(n,fd,{capture:!0});et("#auto").checked=bs;et("#steerHelp").checked=nu;et("#brakeDrift").checked=Ys;et("#auto").onchange=n=>{Fd(n.target.checked),zt.set("auto",bs)};et("#steerHelp").onchange=n=>{nu=n.target.checked,zt.set("help",nu)};et("#brakeDrift").onchange=n=>{Ys=n.target.checked,zt.set("brakeDrift",Ys),wr.words(_i,bs,Ys)};function Fd(n){bs=n,et("#auto").checked=n,document.body.classList.toggle("auto",n),wr.words(_i,bs,Ys)}Fd(bs);et("#pauseBtn").onclick=n=>{n.currentTarget.blur(),du()};function pu(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===sn.match);for(let n of br)et("#gfx-"+n).checked=sn.settings[n];et("#gfxAuto").hidden=!sn.chosen,et("#gfxNote").textContent=sn.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${sn.settings.level[0].toUpperCase()+sn.settings.level.slice(1)}. It steps down if the race runs slowly.`}var eb=()=>{pu(),Bn("gfx")},Od=()=>Bn(Zt==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=eb;et("#gfxBack").onclick=Od;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{sn.pick(n.dataset.preset),pu()};for(let n of br)et("#gfx-"+n).onchange=t=>{sn.toggle(n,t.target.checked),pu()};et("#gfxAuto").onclick=()=>{sn.automatic(),pu(),et("#gfxBack").focus()};var Po={KeyW:"gas",ArrowUp:"gas",KeyS:"brake",ArrowDown:"brake",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",Space:"drift"};addEventListener("keydown",n=>{if(n.code==="Escape")return et("#gfx").classList.contains("on")?Od():void(Zt==="paused"?Ld():du());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Zt==="done")return Ud();if(Zt==="menu"&&et("#title").classList.contains("on"))return On(Es?.id||gi())}if(!(Zt!=="race"&&Zt!=="done")){if(n.code==="KeyF"&&!(be&&Zt==="done"))return On(dt.id);if(Zt==="race"){if(n.code==="KeyC")return C0();if(n.code==="KeyR"&&He<=0)return uu();if(n.code==="ShiftLeft"||n.code==="ShiftRight"){n.preventDefault(),n.repeat||ml();return}Po[n.code]&&(ze[Po[n.code]]=!0,n.preventDefault(),_i&&P0(!1),!n.repeat&&(Po[n.code]==="drift"||Po[n.code]==="brake"&&Ys)&&(E.tap=.2))}}});addEventListener("keyup",n=>{Po[n.code]&&(ze[Po[n.code]]=!1)});addEventListener("blur",du);addEventListener("contextmenu",n=>{Zt==="race"&&n.preventDefault()});function P0(n){n===_i&&document.body.classList.contains("touch")===n||(_i=n,document.body.classList.toggle("touch",n),Fd(zt.get("auto")??n))}_i&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&P0(!0)},{capture:!0});var nb=$g(ze,n=>{n==="pause"?et("#gfx").classList.contains("on")?Od():Zt==="paused"?Ld():du():n==="reset"&&Zt==="race"&&He<=0?uu():n==="nitro"?ml():n==="ok"&&(Zt==="done"||Zt==="menu"&&et("#title").classList.contains("on"))&&(Zt==="done"?Ud():On(Es?.id||gi()))});document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),ze[n.dataset.k]=e,e&&E&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&Ys)&&(E.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var Ar=et("#steer"),Cd=Ar.querySelectorAll("b"),dl=null,L0=n=>{let t=Ar.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);ze.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),Cd[0].classList.toggle("on",ze.axis>0),Cd[1].classList.toggle("on",ze.axis<0)},ib=n=>{if(n.pointerId===dl){dl=null,ze.axis=0;for(let t of Cd)t.classList.remove("on")}};Ar.addEventListener("pointerdown",n=>{n.preventDefault(),dl=n.pointerId,Ar.setPointerCapture?.(dl),L0(n)});Ar.addEventListener("pointermove",n=>{n.pointerId===dl&&L0(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])Ar.addEventListener(n,ib);Ar.addEventListener("contextmenu",n=>n.preventDefault());et("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),ml()});et("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());et("#tNitro").onclick=n=>{n.detail===0&&ml()};et("#tReset").onclick=()=>{Zt==="race"&&He<=0&&uu()};var Qh=0,yd=0;function sb(n){Zt==="race"&&(Qh++,yd+=n,!(Qh<120)&&(yd/Qh>1/35&&sn.slow(),Qh=yd=0))}var Do=!!zt.get("fps"),Md=0,Sd=performance.now();et("#fps").hidden=!Do;et("#gfx-fps").checked=Do;et("#gfx-fps").onchange=n=>{Do=n.target.checked,zt.set("fps",Do),et("#fps").hidden=!Do};function rb(n){Md++,!(n-Sd<500)&&(Do&&(et("#fps").textContent=`${Math.round(Md*1e3/(n-Sd))} fps`),Md=0,Sd=n)}var pl=1/120,r0=performance.now(),hl=0,au=0,_s=null,ys=De.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function ob(){_s={P:E,x:E.x,y:E.y,z:E.z,h:E.h},De.forEach((n,t)=>ys[t].from.copy(ys[t].to)),x0(pl),De.forEach((n,t)=>{ys[t].to.copy(n.car.position),ys[t].from.distanceToSquared(ys[t].to)>16&&ys[t].from.copy(ys[t].to)})}function ab(n,t){if(Zt!=="race"||_s?.P!==E||Math.hypot(E.x-_s.x,E.z-_s.z)>4)return au=0,e0(n,t);let e=hl/pl,{x:i,y:s,z:r,h:o}=E;au=pl-hl,E.x=Nn(_s.x,i,e),E.y=Nn(_s.y,s,e),E.z=Nn(_s.z,r,e),E.h=_s.h+gn(_s.h,o)*e,dt.roam||De.forEach((a,l)=>a.car.position.lerpVectors(ys[l].from,ys[l].to,e)),e0(n,t),Object.assign(E,{x:i,y:s,z:r,h:o})}function D0(n){let t=Math.min(.1,(n-r0)/1e3);for(r0=n,hl+=t,h0=nb(),sb(t),rb(n);hl>=pl;)Zt==="race"&&ob(),hl-=pl;Zt!=="paused"?ab(t,n):dd(!1,0),wd>0&&(wd-=t)<=0&&(et("#msg").textContent=""),sn.render(),requestAnimationFrame(D0)}fu();var o0=location.hash.startsWith("#room=")&&$f(location.hash);o0&&(et("#mpCode").value=o0,Bn("mp"),Ji(Ci.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(D0);location.hash==="#test"&&(window.__bs={keys:ze,step:x0,start:On,rivals:De,nitro:ml,get P(){return E},get track(){return dt},get state(){return Zt},get clock(){return Ne},gfx:sn,skip:()=>{He=0},respawn:uu,get share(){return cl},get cup(){return be},get late(){return au},camera:Te,renderer:Zs});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
