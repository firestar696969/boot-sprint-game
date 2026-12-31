(()=>{var t1=0,gm=1,e1=2;var Io=1,n1=2,$a=3,Qr=0,Pn=1,Je=2,dr=0,to=1,Zn=2,xm=3,ym=4,i1=5;var Po=100,s1=101,r1=102,o1=103,a1=104,l1=200,c1=201,h1=202,u1=203,vm=204,_m=205,f1=206,d1=207,p1=208,m1=209,g1=210,x1=211,y1=212,v1=213,_1=214,Du=0,Nu=1,Ou=2,Ia=3,Uu=4,Fu=5,ku=6,Bu=7,Cc=0,M1=1,b1=2,Xs=0,Ic=1,Pc=2,Lc=3,Lo=4,Dc=5,Nc=6,Oc=7;var Mm=300,pr=301,eo=302,Uc=303,Fc=304,Vr=1e3,zs=1001,zu=1002,wn=1003,pf=1004;var bm=1005;var Pi=1006,S1=1007;var Do=1008;var $i=1009,Sm=1010,wm=1011,Xa=1012,mf=1013,Es=1014,Ni=1015,Jn=1016,gf=1017,xf=1018,No=1020,Em=35902,Tm=35899,Am=1021,Rm=1022,Ts=1023,Gs=1026,qs=1027,yf=1028,vf=1029,no=1030,_f=1031;var Mf=1033,kc=33776,Bc=33777,zc=33778,Hc=33779,bf=35840,Sf=35841,wf=35842,Ef=35843,Tf=36196,Af=37492,Rf=37496,Cf=37488,If=37489,Gc=37490,Pf=37491,Lf=37808,Df=37809,Nf=37810,Of=37811,Uf=37812,Ff=37813,kf=37814,Bf=37815,zf=37816,Hf=37817,Gf=37818,Vf=37819,Wf=37820,$f=37821,Xf=36492,qf=36494,Yf=36495,Zf=36283,Jf=36284,Vc=36285,Kf=36286;var Kl=2300,Hu=2301,Pu=2302,im=2303,sm=2400,rm=2401,om=2402;var w1=3200;var qa=0,E1=1,mr="",Un="srgb",jl="srgb-linear",Ql="linear",je="srgb";var Lu=7680;var T1=519,A1=512,R1=513,C1=514,Cm=515,I1=516,P1=517,Im=518,Pm=519,Lm=35044;var Dm="300 es",ls=2e3,Pa=2001;function fb(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var db={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(db.Float16Array=Float16Array);function pb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function tc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function L1(){let n=tc("canvas");return n.style.display="block",n}var hx={},La=null;function ec(...n){let t="THREE."+n.shift();La?La("log",t,...n):console.log(t,...n)}function D1(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function ce(...n){n=D1(n);let t="THREE."+n.shift();if(La)La("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ue(...n){n=D1(n);let t="THREE."+n.shift();if(La)La("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function cs(...n){let t=n.join(" ");t in hx||(hx[t]=!0,ce(...n))}function N1(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var O1={[Du]:Du,[Ou]:ku,[Uu]:Uu,[Ia]:Fu,[Nu]:Nu,[ku]:Ou,[Bu]:Bu,[Fu]:Ia},Vs=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},yi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ux=1234567,ql=Math.PI/180,Mo=180/Math.PI;function gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yi[n&255]+yi[n>>8&255]+yi[n>>16&255]+yi[n>>24&255]+"-"+yi[t&255]+yi[t>>8&255]+"-"+yi[t>>16&15|64]+yi[t>>24&255]+"-"+yi[e&63|128]+yi[e>>8&255]+"-"+yi[e>>16&255]+yi[e>>24&255]+yi[i&255]+yi[i>>8&255]+yi[i>>16&255]+yi[i>>24&255]).toLowerCase()}function Ae(n,t,e){return Math.max(t,Math.min(e,n))}function Nm(n,t){return(n%t+t)%t}function mb(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function gb(n,t,e){return n!==t?(e-n)/(t-n):0}function Yl(n,t,e){return(1-e)*n+e*t}function xb(n,t,e,i){return Yl(n,t,1-Math.exp(-e*i))}function yb(n,t=1){return t-Math.abs(Nm(n,t*2)-t)}function vb(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function _b(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Mb(n,t){return n+Math.floor(Math.random()*(t-n+1))}function bb(n,t){return n+Math.random()*(t-n)}function Sb(n){return n*(.5-Math.random())}function wb(n){n!==void 0&&(ux=n);let t=ux+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Eb(n){return n*ql}function Tb(n){return n*Mo}function Ab(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Rb(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Wc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Cb(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),p=o((t-i)/2),u=r((i-t)/2),f=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*d,l*p,a*c);break;case"YZY":n.set(l*p,a*h,l*d,a*c);break;case"ZXZ":n.set(l*d,l*p,a*h,a*c);break;case"XZX":n.set(a*h,l*f,l*u,a*c);break;case"YXY":n.set(l*u,a*h,l*f,a*c);break;case"ZYZ":n.set(l*f,l*u,a*h,a*c);break;default:ce("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function jf(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Om(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Um(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=jf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Ya={DEG2RAD:ql,RAD2DEG:Mo,generateUUID:gr,clamp:Ae,euclideanModulo:Nm,mapLinear:mb,inverseLerp:gb,lerp:Yl,damp:xb,pingpong:yb,smoothstep:vb,smootherstep:_b,randInt:Mb,randFloat:bb,randFloatSpread:Sb,seededRandom:wb,degToRad:Eb,radToDeg:Tb,isPowerOfTwo:Ab,ceilPowerOfTwo:Rb,floorPowerOfTwo:Wc,setQuaternionFromProperEuler:Cb,normalize:Um,denormalize:Om},Et=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],p=r[o+0],u=r[o+1],f=r[o+2],y=r[o+3];if(d!==y||l!==p||c!==u||h!==f){let m=l*p+c*u+h*f+d*y;m<0&&(p=-p,u=-u,f=-f,y=-y,m=-m);let x=1-a;if(m<.9995){let v=Math.acos(m),w=Math.sin(v);x=Math.sin(x*v)/w,a=Math.sin(a*v)/w,l=l*x+p*a,c=c*x+u*a,h=h*x+f*a,d=d*x+y*a}else{l=l*x+p*a,c=c*x+u*a,h=h*x+f*a,d=d*x+y*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[o],p=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+h*d+l*u-c*p,t[e+1]=l*f+h*p+c*d-a*u,t[e+2]=c*f+h*u+a*p-l*d,t[e+3]=h*f-a*d-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),d=a(r/2),p=l(i/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"YXZ":this._x=p*h*d+c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"ZXY":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d-p*u*f;break;case"ZYX":this._x=p*h*d-c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d+p*u*f;break;case"YZX":this._x=p*h*d+c*u*f,this._y=c*u*d+p*h*f,this._z=c*h*f-p*u*d,this._w=c*h*d-p*u*f;break;case"XZY":this._x=p*h*d-c*u*f,this._y=c*u*d-p*h*f,this._z=c*h*f+p*u*d,this._w=c*h*d+p*u*f;break;default:ce("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],p=i+a+d;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},$=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fx.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fx.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+l*c+o*d-a*h,this.y=i+l*h+a*c-r*d,this.z=s+l*d+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ip.copy(this).projectOnVector(t),this.sub(Ip)}reflect(t){return this.sub(Ip.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ip=new $,fx=new Hi,ye=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],p=i[2],u=i[5],f=i[8],y=s[0],m=s[3],x=s[6],v=s[1],w=s[4],_=s[7],E=s[2],M=s[5],g=s[8];return r[0]=o*y+a*v+l*E,r[3]=o*m+a*w+l*M,r[6]=o*x+a*_+l*g,r[1]=c*y+h*v+d*E,r[4]=c*m+h*w+d*M,r[7]=c*x+h*_+d*g,r[2]=p*y+u*v+f*E,r[5]=p*m+u*w+f*M,r[8]=p*x+u*_+f*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*o-a*c,p=a*l-h*r,u=c*r-o*l,f=e*d+i*p+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/f;return t[0]=d*y,t[1]=(s*c-h*i)*y,t[2]=(a*i-s*o)*y,t[3]=p*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-a*e)*y,t[6]=u*y,t[7]=(i*l-c*e)*y,t[8]=(o*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pp.makeScale(t,e)),this}rotate(t){return cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pp.makeRotation(-t)),this}translate(t,e){return cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pp.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pp=new ye,dx=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),px=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ib(){let n={enabled:!0,workingColorSpace:jl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===je&&(s.r=cr(s.r),s.g=cr(s.g),s.b=cr(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(s.r=Ca(s.r),s.g=Ca(s.g),s.b=Ca(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mr?Ql:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[jl]:{primaries:t,whitePoint:i,transfer:Ql,toXYZ:dx,fromXYZ:px,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Un},outputColorSpaceConfig:{drawingBufferColorSpace:Un}},[Un]:{primaries:t,whitePoint:i,transfer:je,toXYZ:dx,fromXYZ:px,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Un}}}),n}var Ue=Ib();function cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ua,Gu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ua===void 0&&(ua=tc("canvas")),ua.width=t.width,ua.height=t.height;let s=ua.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ua}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=tc("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=cr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(cr(e[i]/255)*255):e[i]=cr(e[i]);return{data:e,width:t.width,height:t.height}}else return ce("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pb=0,Da=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pb++}),this.uuid=gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Lp(s[o].image)):r.push(Lp(s[o]))}else r=Lp(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lp(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Gu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(ce("Texture: Unable to serialize Texture."),{})}var Lb=0,Dp=new $,Li=class n extends Vs{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=zs,s=zs,r=Pi,o=Do,a=Ts,l=$i,c=n.DEFAULT_ANISOTROPY,h=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lb++}),this.uuid=gr(),this.name="",this.source=new Da(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dp).x}get height(){return this.source.getSize(Dp).y}get depth(){return this.source.getSize(Dp).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){ce(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vr:t.x=t.x-Math.floor(t.x);break;case zs:t.x=t.x<0?0:1;break;case zu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vr:t.y=t.y-Math.floor(t.y);break;case zs:t.y=t.y<0?0:1;break;case zu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Li.DEFAULT_IMAGE=null;Li.DEFAULT_MAPPING=Mm;Li.DEFAULT_ANISOTROPY=1;var hn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],p=l[1],u=l[5],f=l[9],y=l[2],m=l[6],x=l[10];if(Math.abs(h-p)<.01&&Math.abs(d-y)<.01&&Math.abs(f-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+y)<.1&&Math.abs(f+m)<.1&&Math.abs(c+u+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,_=(u+1)/2,E=(x+1)/2,M=(h+p)/4,g=(d+y)/4,S=(f+m)/4;return w>_&&w>E?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=M/i,r=g/i):_>E?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=M/s,r=S/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=g/r,s=S/r),this.set(i,s,r,e),this}let v=Math.sqrt((m-f)*(m-f)+(d-y)*(d-y)+(p-h)*(p-h));return Math.abs(v)<.001&&(v=1),this.x=(m-f)/v,this.y=(d-y)/v,this.z=(p-h)/v,this.w=Math.acos((c+u+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Vu=class extends Vs{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new hn(0,0,t,e),this.scissorTest=!1,this.viewport=new hn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Li({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Da(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends Vu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},nc=class extends Li{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wu=class extends Li{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=wn,this.minFilter=wn,this.wrapR=zs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ze=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,m)}set(t,e,i,s,r,o,a,l,c,h,d,p,u,f,y,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=i,x[12]=s,x[1]=r,x[5]=o,x[9]=a,x[13]=l,x[2]=c,x[6]=h,x[10]=d,x[14]=p,x[3]=u,x[7]=f,x[11]=y,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fa.setFromMatrixColumn(t,0).length(),r=1/fa.setFromMatrixColumn(t,1).length(),o=1/fa.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let p=o*h,u=o*d,f=a*h,y=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=u+f*c,e[5]=p-y*c,e[9]=-a*l,e[2]=y-p*c,e[6]=f+u*c,e[10]=o*l}else if(t.order==="YXZ"){let p=l*h,u=l*d,f=c*h,y=c*d;e[0]=p+y*a,e[4]=f*a-u,e[8]=o*c,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-f,e[6]=y+p*a,e[10]=o*l}else if(t.order==="ZXY"){let p=l*h,u=l*d,f=c*h,y=c*d;e[0]=p-y*a,e[4]=-o*d,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*h,e[9]=y-p*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let p=o*h,u=o*d,f=a*h,y=a*d;e[0]=l*h,e[4]=f*c-u,e[8]=p*c+y,e[1]=l*d,e[5]=y*c+p,e[9]=u*c-f,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let p=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=y-p*d,e[8]=f*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*d+f,e[10]=p-y*d}else if(t.order==="XZY"){let p=o*l,u=o*c,f=a*l,y=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=p*d+y,e[5]=o*h,e[9]=u*d-f,e[2]=f*d-u,e[6]=a*h,e[10]=y*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Db,t,Nb)}lookAt(t,e,i){let s=this.elements;return Yi.subVectors(t,e),Yi.lengthSq()===0&&(Yi.z=1),Yi.normalize(),Br.crossVectors(i,Yi),Br.lengthSq()===0&&(Math.abs(i.z)===1?Yi.x+=1e-4:Yi.z+=1e-4,Yi.normalize(),Br.crossVectors(i,Yi)),Br.normalize(),Jh.crossVectors(Yi,Br),s[0]=Br.x,s[4]=Jh.x,s[8]=Yi.x,s[1]=Br.y,s[5]=Jh.y,s[9]=Yi.y,s[2]=Br.z,s[6]=Jh.z,s[10]=Yi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],p=i[9],u=i[13],f=i[2],y=i[6],m=i[10],x=i[14],v=i[3],w=i[7],_=i[11],E=i[15],M=s[0],g=s[4],S=s[8],R=s[12],A=s[1],N=s[5],F=s[9],k=s[13],z=s[2],Y=s[6],it=s[10],j=s[14],ot=s[3],P=s[7],U=s[11],nt=s[15];return r[0]=o*M+a*A+l*z+c*ot,r[4]=o*g+a*N+l*Y+c*P,r[8]=o*S+a*F+l*it+c*U,r[12]=o*R+a*k+l*j+c*nt,r[1]=h*M+d*A+p*z+u*ot,r[5]=h*g+d*N+p*Y+u*P,r[9]=h*S+d*F+p*it+u*U,r[13]=h*R+d*k+p*j+u*nt,r[2]=f*M+y*A+m*z+x*ot,r[6]=f*g+y*N+m*Y+x*P,r[10]=f*S+y*F+m*it+x*U,r[14]=f*R+y*k+m*j+x*nt,r[3]=v*M+w*A+_*z+E*ot,r[7]=v*g+w*N+_*Y+E*P,r[11]=v*S+w*F+_*it+E*U,r[15]=v*R+w*k+_*j+E*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],p=t[10],u=t[14],f=t[3],y=t[7],m=t[11],x=t[15],v=l*u-c*p,w=a*u-c*d,_=a*p-l*d,E=o*u-c*h,M=o*p-l*h,g=o*d-a*h;return e*(y*v-m*w+x*_)-i*(f*v-m*E+x*M)+s*(f*w-y*E+x*g)-r*(f*_-y*M+m*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],p=t[10],u=t[11],f=t[12],y=t[13],m=t[14],x=t[15],v=e*a-i*o,w=e*l-s*o,_=e*c-r*o,E=i*l-s*a,M=i*c-r*a,g=s*c-r*l,S=h*y-d*f,R=h*m-p*f,A=h*x-u*f,N=d*m-p*y,F=d*x-u*y,k=p*x-u*m,z=v*k-w*F+_*N+E*A-M*R+g*S;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/z;return t[0]=(a*k-l*F+c*N)*Y,t[1]=(s*F-i*k-r*N)*Y,t[2]=(y*g-m*M+x*E)*Y,t[3]=(p*M-d*g-u*E)*Y,t[4]=(l*A-o*k-c*R)*Y,t[5]=(e*k-s*A+r*R)*Y,t[6]=(m*_-f*g-x*w)*Y,t[7]=(h*g-p*_+u*w)*Y,t[8]=(o*F-a*A+c*S)*Y,t[9]=(i*A-e*F-r*S)*Y,t[10]=(f*M-y*_+x*v)*Y,t[11]=(d*_-h*M-u*v)*Y,t[12]=(a*R-o*N-l*S)*Y,t[13]=(e*N-i*R+s*S)*Y,t[14]=(y*w-f*E-m*v)*Y,t[15]=(h*E-d*w+p*v)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,d=a+a,p=r*c,u=r*h,f=r*d,y=o*h,m=o*d,x=a*d,v=l*c,w=l*h,_=l*d,E=i.x,M=i.y,g=i.z;return s[0]=(1-(y+x))*E,s[1]=(u+_)*E,s[2]=(f-w)*E,s[3]=0,s[4]=(u-_)*M,s[5]=(1-(p+x))*M,s[6]=(m+v)*M,s[7]=0,s[8]=(f+w)*g,s[9]=(m-v)*g,s[10]=(1-(p+y))*g,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=fa.set(s[0],s[1],s[2]).length(),a=fa.set(s[4],s[5],s[6]).length(),l=fa.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vs.copy(this);let c=1/o,h=1/a,d=1/l;return vs.elements[0]*=c,vs.elements[1]*=c,vs.elements[2]*=c,vs.elements[4]*=h,vs.elements[5]*=h,vs.elements[6]*=h,vs.elements[8]*=d,vs.elements[9]*=d,vs.elements[10]*=d,e.setFromRotationMatrix(vs),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=ls,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-s),p=(e+t)/(e-t),u=(i+s)/(i-s),f,y;if(l)f=r/(o-r),y=o*r/(o-r);else if(a===ls)f=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(a===Pa)f=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=ls,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-s),p=-(e+t)/(e-t),u=-(i+s)/(i-s),f,y;if(l)f=1/(o-r),y=o/(o-r);else if(a===ls)f=-2/(o-r),y=-(o+r)/(o-r);else if(a===Pa)f=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=f,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fa=new $,vs=new Ze,Db=new $(0,0,0),Nb=new $(1,1,1),Br=new $,Jh=new $,Yi=new $,mx=new Ze,gx=new Hi,Ji=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],p=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ce("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mx,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gx.setFromEuler(this),this.setFromQuaternion(gx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ob=0,xx=new $,da=new Hi,sr=new Ze,Kh=new $,Ul=new $,Ub=new $,Fb=new Hi,yx=new $(1,0,0),vx=new $(0,1,0),_x=new $(0,0,1),Mx={type:"added"},kb={type:"removed"},pa={type:"childadded",child:null},Np={type:"childremoved",child:null},Op=!0,Up=!0,en=class n extends Vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ob++}),this.uuid=gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new $,e=new Ji,i=new Hi,s=new $(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ze},normalMatrix:{value:new ye}}),this.matrix=new Ze,this.matrixWorld=new Ze,this.matrixAutoUpdate=Op,this.matrixWorldAutoUpdate=Up,this.matrixWorldNeedsUpdate=!1,this.layers=new ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.multiply(da),this}rotateOnWorldAxis(t,e){return da.setFromAxisAngle(t,e),this.quaternion.premultiply(da),this}rotateX(t){return this.rotateOnAxis(yx,t)}rotateY(t){return this.rotateOnAxis(vx,t)}rotateZ(t){return this.rotateOnAxis(_x,t)}translateOnAxis(t,e){return xx.copy(t).applyQuaternion(this.quaternion),this.position.add(xx.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yx,t)}translateY(t){return this.translateOnAxis(vx,t)}translateZ(t){return this.translateOnAxis(_x,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kh.copy(t):Kh.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ul.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Ul,Kh,this.up):sr.lookAt(Kh,Ul,this.up),this.quaternion.setFromRotationMatrix(sr),s&&(sr.extractRotation(s.matrixWorld),da.setFromRotationMatrix(sr),this.quaternion.premultiply(da.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Mx),pa.child=t,this.dispatchEvent(pa),pa.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kb),Np.child=t,this.dispatchEvent(Np),Np.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),sr.multiply(t.parent.matrixWorld)),t.applyMatrix4(sr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Mx),pa.child=t,this.dispatchEvent(pa),pa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,t,Ub),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ul,Fb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),f.length>0&&(i.nodes=f)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return cs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Op}static set DEFAULT_MATRIX_AUTO_UPDATE(t){cs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Op=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return cs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Up}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){cs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Up=t}};en.DEFAULT_UP=new $(0,1,0);var ze=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bb={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ze,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ze,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ze,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),x=this._getHandJoint(c,y);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=h.position.distanceTo(d.position),u=.02,f=.005;c.inputState.pinching&&p>u+f?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-f&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ze;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},U1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_s={h:0,s:0,l:0},go={h:0,s:0,l:0};function Fp(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ue.workingColorSpace){if(t=Nm(t,1),e=Ae(e,0,1),i=Ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fp(o,r,t+1/3),this.g=Fp(o,r,t),this.b=Fp(o,r,t-1/3)}return Ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Un){function i(r){r!==void 0&&parseFloat(r)<1&&ce("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ce("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);ce("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Un){let i=U1[t.toLowerCase()];return i!==void 0?this.setHex(i,e):ce("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Un){return Ue.workingToColorSpace(vi.copy(this),t),Math.round(Ae(vi.r*255,0,255))*65536+Math.round(Ae(vi.g*255,0,255))*256+Math.round(Ae(vi.b*255,0,255))}getHexString(t=Un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ue.workingColorSpace){Ue.workingToColorSpace(vi.copy(this),e);let i=vi.r,s=vi.g,r=vi.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ue.workingColorSpace){return Ue.workingToColorSpace(vi.copy(this),e),t.r=vi.r,t.g=vi.g,t.b=vi.b,t}getStyle(t=Un){Ue.workingToColorSpace(vi.copy(this),t);let e=vi.r,i=vi.g,s=vi.b;return t!==Un?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(_s),this.setHSL(_s.h+t,_s.s+e,_s.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(_s),t.getHSL(go),_s.s===0&&(_s.h=go.h),go.s===0&&(go.h=_s.h);let i=Yl(_s.h,go.h,e),s=Yl(_s.s,go.s,e),r=Yl(_s.l,go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vi=new Rt;Rt.NAMES=U1;var bo=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var So=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ms=new $,rr=new $,kp=new $,or=new $,ma=new $,ga=new $,bx=new $,Bp=new $,zp=new $,Hp=new $,Gp=new hn,Vp=new hn,Wp=new hn,Oa=class n{constructor(t=new $,e=new $,i=new $){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ms.subVectors(t,e),s.cross(Ms);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ms.subVectors(s,e),rr.subVectors(i,e),kp.subVectors(t,e);let o=Ms.dot(Ms),a=Ms.dot(rr),l=Ms.dot(kp),c=rr.dot(rr),h=rr.dot(kp),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let p=1/d,u=(c*l-a*h)*p,f=(o*h-a*l)*p;return r.set(1-u-f,f,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,or)===null?!1:or.x>=0&&or.y>=0&&or.x+or.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,or)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,or.x),l.addScaledVector(o,or.y),l.addScaledVector(a,or.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Gp.setScalar(0),Vp.setScalar(0),Wp.setScalar(0),Gp.fromBufferAttribute(t,e),Vp.fromBufferAttribute(t,i),Wp.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Gp,r.x),o.addScaledVector(Vp,r.y),o.addScaledVector(Wp,r.z),o}static isFrontFacing(t,e,i,s){return Ms.subVectors(i,e),rr.subVectors(t,e),Ms.cross(rr).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ms.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),Ms.cross(rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;ma.subVectors(s,i),ga.subVectors(r,i),Bp.subVectors(t,i);let l=ma.dot(Bp),c=ga.dot(Bp);if(l<=0&&c<=0)return e.copy(i);zp.subVectors(t,s);let h=ma.dot(zp),d=ga.dot(zp);if(h>=0&&d<=h)return e.copy(s);let p=l*d-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(ma,o);Hp.subVectors(t,r);let u=ma.dot(Hp),f=ga.dot(Hp);if(f>=0&&u<=f)return e.copy(r);let y=u*c-l*f;if(y<=0&&c>=0&&f<=0)return a=c/(c-f),e.copy(i).addScaledVector(ga,a);let m=h*f-u*d;if(m<=0&&d-h>=0&&u-f>=0)return bx.subVectors(r,s),a=(d-h)/(d-h+(u-f)),e.copy(s).addScaledVector(bx,a);let x=1/(m+y+p);return o=y*x,a=p*x,e.copy(i).addScaledVector(ma,o).addScaledVector(ga,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ws=class{constructor(t=new $(1/0,1/0,1/0),e=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(bs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(bs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=bs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,bs):bs.fromBufferAttribute(r,o),bs.applyMatrix4(t.matrixWorld),this.expandByPoint(bs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jh.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jh.copy(i.boundingBox)),jh.applyMatrix4(t.matrixWorld),this.union(jh)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,bs),bs.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Fl),Qh.subVectors(this.max,Fl),xa.subVectors(t.a,Fl),ya.subVectors(t.b,Fl),va.subVectors(t.c,Fl),!$p(zb,xa,ya,va,Qh)))return!1;zr.subVectors(ya,xa),Hr.subVectors(va,ya),xo.subVectors(xa,va);let e=[0,-zr.z,zr.y,0,-Hr.z,Hr.y,0,-xo.z,xo.y,zr.z,0,-zr.x,Hr.z,0,-Hr.x,xo.z,0,-xo.x,-zr.y,zr.x,0,-Hr.y,Hr.x,0,-xo.y,xo.x,0];return $p(e,xa,ya,va,Qh)?(tu.crossVectors(zr,Hr),e=[tu.x,tu.y,tu.z],$p(e,xa,ya,va,Qh)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,bs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(bs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ar=[new $,new $,new $,new $,new $,new $,new $,new $],bs=new $,jh=new Ws,xa=new $,ya=new $,va=new $,zr=new $,Hr=new $,xo=new $,Fl=new $,Qh=new $,tu=new $,yo=new $,zb=[1,0,0,0,1,0,0,0,1];function $p(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){yo.fromArray(n,r);let a=s.x*Math.abs(yo.x)+s.y*Math.abs(yo.y)+s.z*Math.abs(yo.z),l=t.dot(yo),c=e.dot(yo),h=i.dot(yo);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var On=new $,eu=new Et,Hb=0,ln=class extends Vs{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hb++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Lm,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?jf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)eu.fromBufferAttribute(this,e),eu.applyMatrix3(t),this.setXY(e,eu.x,eu.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix3(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyMatrix4(t),this.setXYZ(e,On.x,On.y,On.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.applyNormalMatrix(t),this.setXYZ(e,On.x,On.y,On.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)On.fromBufferAttribute(this,e),On.transformDirection(t),this.setXYZ(e,On.x,On.y,On.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Om(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Um(t,this.array)}};var Ua=class extends ln{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fa=class extends ln{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Zt=class extends ln{constructor(t,e,i){super(new Float32Array(t),e,i)}},Gb=new Ws,kl=new $,Xp=new $,$s=class{constructor(t=new $,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gb.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kl.subVectors(t,this.center);let e=kl.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kl,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kl.copy(t.center).add(Xp)),this.expandByPoint(kl.copy(t.center).sub(Xp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vb=0,as=new Ze,qp=new en,_a=new $,Zi=new Ws,Bl=new Ws,ks=new $,nu=new $,iu=new $,Se=class n extends Vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vb++}),this.uuid=gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(fb(t)?Fa:Ua)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ye().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return as.makeRotationFromQuaternion(t),this.applyMatrix4(as),this}rotateX(t){return as.makeRotationX(t),this.applyMatrix4(as),this}rotateY(t){return as.makeRotationY(t),this.applyMatrix4(as),this}rotateZ(t){return as.makeRotationZ(t),this.applyMatrix4(as),this}translate(t,e,i){return as.makeTranslation(t,e,i),this.applyMatrix4(as),this}scale(t,e,i){return as.makeScale(t,e,i),this.applyMatrix4(as),this}lookAt(t){return qp.lookAt(t),qp.updateMatrix(),this.applyMatrix4(qp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_a).negate(),this.translate(_a.x,_a.y,_a.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Zt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ce("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Zi.setFromBufferAttribute(r),this.morphTargetsRelative?(nu.addVectors(this.boundingBox.min,Zi.min),iu.addVectors(this.boundingBox.max,Zi.max),this.boundingBox.expandByPoint(nu),this.boundingBox.expandByPoint(iu)):(this.boundingBox.expandByPoint(Zi.min),this.boundingBox.expandByPoint(Zi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(t){let i=this.boundingSphere.center;if(Zi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Bl.setFromBufferAttribute(a),this.morphTargetsRelative?(nu.addVectors(Zi.min,Bl.min),iu.addVectors(Zi.max,Bl.max),Zi.expandByPoint(nu),Zi.expandByPoint(iu)):(Zi.expandByPoint(Bl.min),Zi.expandByPoint(Bl.max))}Zi.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)ks.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ks));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)ks.fromBufferAttribute(a,c),l&&(_a.fromBufferAttribute(t,c),ks.add(_a)),s=Math.max(s,i.distanceToSquared(ks))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new ln(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new $,l[R]=new $;let h=new $,d=new $,p=new $,u=new Et,f=new Et,y=new Et,m=new $,x=new $;function v(R,A,N){c[R]=c[A]=c[N]=1,h.fromBufferAttribute(i,R),d.fromBufferAttribute(i,A),p.fromBufferAttribute(i,N),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,A),y.fromBufferAttribute(r,N),d.sub(h),p.sub(h),f.sub(u),y.sub(u);let F=1/(f.x*y.y-y.x*f.y);isFinite(F)&&(m.copy(d).multiplyScalar(y.y).addScaledVector(p,-f.y).multiplyScalar(F),x.copy(p).multiplyScalar(f.x).addScaledVector(d,-y.x).multiplyScalar(F),a[R].add(m),a[A].add(m),a[N].add(m),l[R].add(x),l[A].add(x),l[N].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,A=w.length;R<A;++R){let N=w[R],F=N.start,k=N.count;for(let z=F,Y=Math.min(t.count,F+k);z<Y;z+=3)v(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new $,E=new $,M=new $,g=new $;function S(R){M.fromBufferAttribute(s,R),g.copy(M);let A=a[R];_.copy(A),_.sub(M.multiplyScalar(M.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(g.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(g,_).normalize()),E.crossVectors(g,A);let F=E.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,F)}for(let R=0,A=i.count;R<A;++R)c[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ln(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let s=new $,r=new $,o=new $,a=new $,l=new $,c=new $,h=new $,d=new $;if(t)for(let p=0,u=t.count;p<u;p+=3){let f=t.getX(p+0),y=t.getX(p+1),m=t.getX(p+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,f),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(f,a.x,a.y,a.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ks.fromBufferAttribute(t,e),ks.normalize(),t.setXYZ(e,ks.x,ks.y,ks.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,d=a.normalized,p=new c.constructor(l.length*h),u=0,f=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?u=l[y]*a.data.stride+a.offset:u=l[y]*h;for(let x=0;x<h;x++)p[f++]=c[u++]}return new ln(p,h,d)}if(this.index===null)return ce("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let p=c[h],u=t(p,i);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,p=c.length;d<p;d++){let u=c[d];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let p=0,u=d.length;p<u;p++)h.push(d[p].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},sc=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Lm,this.updateRanges=[],this.version=0,this.uuid=gr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Sx(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Sx(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=gr()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ii=new $,ka=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?jf(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyMatrix4(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.applyNormalMatrix(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ii.fromBufferAttribute(this,e),Ii.transformDirection(t),this.setXYZ(e,Ii.x,Ii.y,Ii.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ec("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ln(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ec("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Om(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Um(t,this.data.array)}},Yp=new $,Wb=new $,$b=new ye,Ss=class{constructor(t=new $(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Yp.subVectors(i,e).cross(Wb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Yp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||$b.getNormalMatrix(t),s=this.coplanarPoint(Yp).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xb=0,Ki=class extends Vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=gr(),this.name="",this.type="Material",this.blending=to,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vm,this.blendDst=_m,this.blendEquation=Po,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ia,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=T1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lu,this.stencilZFail=Lu,this.stencilZPass=Lu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){ce(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ce(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ss().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Et().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Di=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ma,zl=new $,ba=new $,Sa=new $,wa=new Et,Hl=new Et,F1=new Ze,su=new $,Gl=new $,ru=new $,wx=new Et,Zp=new Et,Ex=new Et,Gi=class extends en{constructor(t=new Di){if(super(),this.isSprite=!0,this.type="Sprite",Ma===void 0){Ma=new Se;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sc(e,5);Ma.setIndex([0,1,2,0,2,3]),Ma.setAttribute("position",new ka(i,3,0,!1)),Ma.setAttribute("uv",new ka(i,2,3,!1))}this.geometry=Ma,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ba.setFromMatrixScale(this.matrixWorld),F1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Sa.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ba.multiplyScalar(-Sa.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;ou(su.set(-.5,-.5,0),Sa,o,ba,s,r),ou(Gl.set(.5,-.5,0),Sa,o,ba,s,r),ou(ru.set(.5,.5,0),Sa,o,ba,s,r),wx.set(0,0),Zp.set(1,0),Ex.set(1,1);let a=t.ray.intersectTriangle(su,Gl,ru,!1,zl);if(a===null&&(ou(Gl.set(-.5,.5,0),Sa,o,ba,s,r),Zp.set(0,1),a=t.ray.intersectTriangle(su,ru,Gl,!1,zl),a===null))return;let l=t.ray.origin.distanceTo(zl);l<t.near||l>t.far||e.push({distance:l,point:zl.clone(),uv:Oa.getInterpolation(zl,su,Gl,ru,wx,Zp,Ex,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function ou(n,t,e,i,s,r){wa.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Hl.x=r*wa.x-s*wa.y,Hl.y=s*wa.x+r*wa.y):Hl.copy(wa),n.copy(t),n.x+=Hl.x,n.y+=Hl.y,n.applyMatrix4(F1)}var lr=new $,Jp=new $,au=new $,lu=new $,Ba=class{constructor(t=new $,e=new $(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,lr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=lr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(lr.copy(this.origin).addScaledVector(this.direction,e),lr.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Jp.copy(t).add(e).multiplyScalar(.5),au.copy(e).sub(t).normalize(),lu.copy(this.origin).sub(Jp);let r=t.distanceTo(e)*.5,o=-this.direction.dot(au),a=lu.dot(this.direction),l=-lu.dot(au),c=lu.lengthSq(),h=Math.abs(1-o*o),d,p,u,f;if(h>0)if(d=o*l-a,p=o*a-l,f=r*h,d>=0)if(p>=-f)if(p<=f){let y=1/h;d*=y,p*=y,u=d*(d+o*p+2*a)+p*(o*d+p+2*l)+c}else p=r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p=-r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;else p<=-f?(d=Math.max(0,-(-o*r+a)),p=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c):p<=f?(d=0,p=Math.min(Math.max(-r,-l),r),u=p*(p+2*l)+c):(d=Math.max(0,-(o*r+a)),p=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+p*(p+2*l)+c);else p=o>0?-r:r,d=Math.max(0,-(o*p+a)),u=-d*d+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Jp).addScaledVector(au,p),u}intersectSphere(t,e){if(t.radius<0)return null;lr.subVectors(t.center,this.origin);let i=lr.dot(this.direction),s=lr.dot(lr)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),h>=0?(r=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(r=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,lr)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=t.x-o.x,p=t.y-o.y,u=t.z-o.z,f=e.x-o.x,y=e.y-o.y,m=e.z-o.z,x=i.x-o.x,v=i.y-o.y,w=i.z-o.z,_=Math.abs(l),E=Math.abs(c),M=Math.abs(h),g,S,R,A,N,F,k,z,Y,it,j,ot;if(_>=E&&_>=M?(R=l,F=d,Y=f,ot=x,l>=0?(g=c,S=h,A=p,N=u,k=y,z=m,it=v,j=w):(g=h,S=c,A=u,N=p,k=m,z=y,it=w,j=v)):E>=M?(R=c,F=p,Y=y,ot=v,c>=0?(g=h,S=l,A=u,N=d,k=m,z=f,it=w,j=x):(g=l,S=h,A=d,N=u,k=f,z=m,it=x,j=w)):(R=h,F=u,Y=m,ot=w,h>=0?(g=l,S=c,A=d,N=p,k=f,z=y,it=x,j=v):(g=c,S=l,A=p,N=d,k=y,z=f,it=v,j=x)),R===0)return null;let P=g/R,U=S/R,nt=1/R,C=A-P*F,Z=N-U*F,W=k-P*Y,J=z-U*Y,gt=it-P*ot,st=j-U*ot,lt=gt*J-st*W,Tt=C*st-Z*gt,Lt=W*Z-J*C;if(s){if(lt<0||Tt<0||Lt<0)return null}else if((lt<0||Tt<0||Lt<0)&&(lt>0||Tt>0||Lt>0))return null;let Dt=lt+Tt+Lt;if(Dt===0)return null;let zt=nt*(lt*F+Tt*Y+Lt*ot);return(Dt>0?zt<0:zt>0)?null:this.at(zt/Dt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},we=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tx=new Ze,vo=new Ba,cu=new $s,Ax=new $,hu=new $,uu=new $,fu=new $,Rx=new $,Cx=new $,Ix=new $,du=new Et,pu=new Et,mu=new Et,Kp=new hn,gu=new hn,Px=new $,xu=new $,Kt=class extends en{constructor(t=new Se,e=new we){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){gu.setScalar(0);for(let c=0,h=o.length;c<h;c++){let d=l[c];d!==0&&(Kp.fromBufferAttribute(o[c],e),a?gu.addScaledVector(Kp,d):gu.addScaledVector(Kp.sub(i),d))}i.add(gu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),cu.copy(i.boundingSphere),cu.applyMatrix4(r),vo.copy(t.ray).recast(t.near),!(cu.containsPoint(vo.origin)===!1&&(vo.intersectSphere(cu,Ax)===null||vo.origin.distanceToSquared(Ax)>(t.far-t.near)**2))&&(Tx.copy(r).invert(),vo.copy(t.ray).applyMatrix4(Tx),!(i.boundingBox!==null&&vo.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,vo)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,p=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],x=o[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,E=w;_<E;_+=3){let M=a.getX(_),g=a.getX(_+1),S=a.getX(_+2);s=yu(this,x,t,i,c,h,d,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(a.count,u.start+u.count);for(let m=f,x=y;m<x;m+=3){let v=a.getX(m),w=a.getX(m+1),_=a.getX(m+2);s=yu(this,o,t,i,c,h,d,v,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,y=p.length;f<y;f++){let m=p[f],x=o[m.materialIndex],v=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let _=v,E=w;_<E;_+=3){let M=_,g=_+1,S=_+2;s=yu(this,x,t,i,c,h,d,M,g,S),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),y=Math.min(l.count,u.start+u.count);for(let m=f,x=y;m<x;m+=3){let v=m,w=m+1,_=m+2;s=yu(this,o,t,i,c,h,d,v,w,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qb(n,t,e,i,s,r,o,a){let l;if(t.side===Pn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qr,a),l===null)return null;xu.copy(a),xu.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(xu);return c<e.near||c>e.far?null:{distance:c,point:xu.clone(),object:n}}function yu(n,t,e,i,s,r,o,a,l,c){n.getVertexAttribute("position",a,hu),n.getVertexAttribute("position",l,uu),n.getVertexAttribute("position",c,fu);let h=qb(n,t,e,i,hu,uu,fu,Px);if(h){let d=new $;Oa.getBarycoord(Px,hu,uu,fu,d),s&&(n.getVertexAttribute("uv",a,du),n.getVertexAttribute("uv",l,pu),n.getVertexAttribute("uv",c,mu),h.uv=new Et().addScaledVector(du,d.x).addScaledVector(pu,d.y).addScaledVector(mu,d.z)),r&&(n.getVertexAttribute("uv1",a,du),n.getVertexAttribute("uv1",l,pu),n.getVertexAttribute("uv1",c,mu),h.uv1=new Et().addScaledVector(du,d.x).addScaledVector(pu,d.y).addScaledVector(mu,d.z)),o&&(n.getVertexAttribute("normal",a,Rx),n.getVertexAttribute("normal",l,Cx),n.getVertexAttribute("normal",c,Ix),h.normal=new $().addScaledVector(Rx,d.x).addScaledVector(Cx,d.y).addScaledVector(Ix,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new $,materialIndex:0};Oa.getNormal(hu,uu,fu,p.normal),h.face=p,h.barycoord=d}return h}var rc=class extends Li{constructor(t=null,e=1,i=1,s,r,o,a,l,c=wn,h=wn,d,p){super(null,o,a,l,c,h,s,r,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends ln{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ea=new Ze,Lx=new Ze,vu=[],Dx=new Ws,Yb=new Ze,Vl=new Kt,Wl=new $s,Mi=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Yb)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ws),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ea),Dx.copy(t.boundingBox).applyMatrix4(Ea),this.boundingBox.union(Dx)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ea),Wl.copy(t.boundingSphere).applyMatrix4(Ea),this.boundingSphere.union(Wl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Vl.geometry=this.geometry,Vl.material=this.material,Vl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wl.copy(this.boundingSphere),Wl.applyMatrix4(i),t.ray.intersectsSphere(Wl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ea),Lx.multiplyMatrices(i,Ea),Vl.matrixWorld=Lx,Vl.raycast(t,vu);for(let o=0,a=vu.length;o<a;o++){let l=vu[o];l.instanceId=r,l.object=this,e.push(l)}vu.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rc(new Float32Array(s*this.count),s,this.count,yf,Ni));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},_o=new $s,Zb=new Et(.5,.5),_u=new $,$r=class{constructor(t=new Ss,e=new Ss,i=new Ss,s=new Ss,r=new Ss,o=new Ss){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ls,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],p=r[6],u=r[7],f=r[8],y=r[9],m=r[10],x=r[11],v=r[12],w=r[13],_=r[14],E=r[15];if(s[0].setComponents(c-o,u-h,x-f,E-v).normalize(),s[1].setComponents(c+o,u+h,x+f,E+v).normalize(),s[2].setComponents(c+a,u+d,x+y,E+w).normalize(),s[3].setComponents(c-a,u-d,x-y,E-w).normalize(),i)s[4].setComponents(l,p,m,_).normalize(),s[5].setComponents(c-l,u-p,x-m,E-_).normalize();else if(s[4].setComponents(c-l,u-p,x-m,E-_).normalize(),e===ls)s[5].setComponents(c+l,u+p,x+m,E+_).normalize();else if(e===Pa)s[5].setComponents(l,p,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_o.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_o.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_o)}intersectsSprite(t){_o.center.set(0,0,0);let e=Zb.distanceTo(t.center);return _o.radius=.7071067811865476+e,_o.applyMatrix4(t.matrixWorld),this.intersectsSphere(_o)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(_u.x=s.normal.x>0?t.max.x:t.min.x,_u.y=s.normal.y>0?t.max.y:t.min.y,_u.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_u)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nx=new Ze,$u=class n{constructor(){this.coordinateSystem=ls,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Nx.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new $r),i[s].setFromProjectionMatrix(Nx,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new $r),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Xr=class extends Ki{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xu=new $,qu=new $,Ox=new Ze,$l=new Ba,Mu=new $s,jp=new $,Ux=new $,Yu=class extends en{constructor(t=new Se,e=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)Xu.fromBufferAttribute(e,s-1),qu.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=Xu.distanceTo(qu);t.setAttribute("lineDistance",new Zt(i,1))}else ce("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Mu.copy(i.boundingSphere),Mu.applyMatrix4(s),Mu.radius+=r,t.ray.intersectsSphere(Mu)===!1)return;Ox.copy(s).invert(),$l.copy(t.ray).applyMatrix4(Ox);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=i.index,p=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let x=h.getX(y),v=h.getX(y+1),w=bu(this,t,$l,l,x,v,y);w&&e.push(w)}if(this.isLineLoop){let y=h.getX(f-1),m=h.getX(u),x=bu(this,t,$l,l,y,m,f-1);x&&e.push(x)}}else{let u=Math.max(0,o.start),f=Math.min(p.count,o.start+o.count);for(let y=u,m=f-1;y<m;y+=c){let x=bu(this,t,$l,l,y,y+1,y);x&&e.push(x)}if(this.isLineLoop){let y=bu(this,t,$l,l,f-1,u,f-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function bu(n,t,e,i,s,r,o){let a=n.geometry.attributes.position;if(Xu.fromBufferAttribute(a,s),qu.fromBufferAttribute(a,r),e.distanceSqToSegment(Xu,qu,jp,Ux)>i)return;jp.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(jp);if(!(c<t.near||c>t.far))return{distance:c,point:Ux.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Fx=new $,kx=new $,wo=class extends Yu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)Fx.fromBufferAttribute(e,s),kx.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Fx.distanceTo(kx);t.setAttribute("lineDistance",new Zt(i,1))}else ce("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var hr=class extends Ki{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Bx=new Ze,am=new Ba,Su=new $s,wu=new $,qr=class extends en{constructor(t=new Se,e=new hr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Su.copy(i.boundingSphere),Su.applyMatrix4(s),Su.radius+=r,t.ray.intersectsSphere(Su)===!1)return;Bx.copy(s).invert(),am.copy(t.ray).applyMatrix4(Bx);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=i.index,d=i.attributes.position;if(c!==null){let p=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let f=p,y=u;f<y;f++){let m=c.getX(f);wu.fromBufferAttribute(d,m),zx(wu,m,l,s,t,e,this)}}else{let p=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let f=p,y=u;f<y;f++)wu.fromBufferAttribute(d,f),zx(wu,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function zx(n,t,e,i,s,r,o){let a=am.distanceSqToPoint(n);if(a<e){let l=new $;am.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var oc=class extends Li{constructor(t=[],e=pr,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ws=class extends Li{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ur=class extends Li{constructor(t,e,i=Es,s,r,o,a=wn,l=wn,c,h=Gs,d=1){if(h!==Gs&&h!==qs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Da(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ac=class extends ur{constructor(t,e=Es,i=pr,s,r,o=wn,a=wn,l,c=Gs){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},lc=class extends Li{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Cn=class n extends Se{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],p=0,u=0;f("z","y","x",-1,-1,i,e,t,o,r,0),f("z","y","x",1,-1,i,e,-t,o,r,1),f("x","z","y",1,1,t,i,e,s,o,2),f("x","z","y",1,-1,t,i,-e,s,o,3),f("x","y","z",1,-1,t,e,i,s,r,4),f("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2));function f(y,m,x,v,w,_,E,M,g,S,R){let A=_/g,N=E/S,F=_/2,k=E/2,z=M/2,Y=g+1,it=S+1,j=0,ot=0,P=new $;for(let U=0;U<it;U++){let nt=U*N-k;for(let C=0;C<Y;C++){let Z=C*A-F;P[y]=Z*v,P[m]=nt*w,P[x]=z,c.push(P.x,P.y,P.z),P[y]=0,P[m]=0,P[x]=M>0?1:-1,h.push(P.x,P.y,P.z),d.push(C/g),d.push(1-U/S),j+=1}}for(let U=0;U<S;U++)for(let nt=0;nt<g;nt++){let C=p+nt+Y*U,Z=p+nt+Y*(U+1),W=p+(nt+1)+Y*(U+1),J=p+(nt+1)+Y*U;l.push(C,Z,J),l.push(Z,W,J),ot+=6}a.addGroup(u,ot,R),u+=ot,p+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Yr=class n extends Se{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new $,h=new Et;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let u=i+d/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("normal",new Zt(a,3)),this.setAttribute("uv",new Zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},li=class n extends Se{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],p=[],u=[],f=0,y=[],m=i/2,x=0;v(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Zt(d,3)),this.setAttribute("normal",new Zt(p,3)),this.setAttribute("uv",new Zt(u,2));function v(){let _=new $,E=new $,M=0,g=(e-t)/i;for(let S=0;S<=r;S++){let R=[],A=S/r,N=A*(e-t)+t;for(let F=0;F<=s;F++){let k=F/s,z=k*l+a,Y=Math.sin(z),it=Math.cos(z);E.x=N*Y,E.y=-A*i+m,E.z=N*it,d.push(E.x,E.y,E.z),_.set(Y,g,it).normalize(),p.push(_.x,_.y,_.z),u.push(k,1-A),R.push(f++)}y.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let A=y[R][S],N=y[R+1][S],F=y[R+1][S+1],k=y[R][S+1];(t>0||R!==0)&&(h.push(A,N,k),M+=3),(e>0||R!==r-1)&&(h.push(N,F,k),M+=3)}c.addGroup(x,M,0),x+=M}function w(_){let E=f,M=new Et,g=new $,S=0,R=_===!0?t:e,A=_===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,m*A,0),p.push(0,A,0),u.push(.5,.5),f++;let N=f;for(let F=0;F<=s;F++){let z=F/s*l+a,Y=Math.cos(z),it=Math.sin(z);g.x=R*it,g.y=m*A,g.z=R*Y,d.push(g.x,g.y,g.z),p.push(0,A,0),M.x=Y*.5+.5,M.y=it*.5*A+.5,u.push(M.x,M.y),f++}for(let F=0;F<s;F++){let k=E+F,z=N+F;_===!0?h.push(z,z+1,k):h.push(z+1,z,k),S+=3}c.addGroup(x,S,_===!0?1:2),x+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class n extends li{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cc=class n extends Se{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Zt(r,3)),this.setAttribute("normal",new Zt(r.slice(),3)),this.setAttribute("uv",new Zt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let w=new $,_=new $,E=new $;for(let M=0;M<e.length;M+=3)u(e[M+0],w),u(e[M+1],_),u(e[M+2],E),l(w,_,E,v)}function l(v,w,_,E){let M=E+1,g=[];for(let S=0;S<=M;S++){g[S]=[];let R=v.clone().lerp(_,S/M),A=w.clone().lerp(_,S/M),N=M-S;for(let F=0;F<=N;F++)F===0&&S===M?g[S][F]=R:g[S][F]=R.clone().lerp(A,F/N)}for(let S=0;S<M;S++)for(let R=0;R<2*(M-S)-1;R++){let A=Math.floor(R/2);R%2===0?(p(g[S][A+1]),p(g[S+1][A]),p(g[S][A])):(p(g[S][A+1]),p(g[S+1][A+1]),p(g[S+1][A]))}}function c(v){let w=new $;for(let _=0;_<r.length;_+=3)w.x=r[_+0],w.y=r[_+1],w.z=r[_+2],w.normalize().multiplyScalar(v),r[_+0]=w.x,r[_+1]=w.y,r[_+2]=w.z}function h(){let v=new $;for(let w=0;w<r.length;w+=3){v.x=r[w+0],v.y=r[w+1],v.z=r[w+2];let _=m(v)/2/Math.PI+.5,E=x(v)/Math.PI+.5;o.push(_,1-E)}f(),d()}function d(){for(let v=0;v<o.length;v+=6){let w=o[v+0],_=o[v+2],E=o[v+4],M=Math.max(w,_,E),g=Math.min(w,_,E);M>.9&&g<.1&&(w<.2&&(o[v+0]+=1),_<.2&&(o[v+2]+=1),E<.2&&(o[v+4]+=1))}}function p(v){r.push(v.x,v.y,v.z)}function u(v,w){let _=v*3;w.x=t[_+0],w.y=t[_+1],w.z=t[_+2]}function f(){let v=new $,w=new $,_=new $,E=new $,M=new Et,g=new Et,S=new Et;for(let R=0,A=0;R<r.length;R+=9,A+=6){v.set(r[R+0],r[R+1],r[R+2]),w.set(r[R+3],r[R+4],r[R+5]),_.set(r[R+6],r[R+7],r[R+8]),M.set(o[A+0],o[A+1]),g.set(o[A+2],o[A+3]),S.set(o[A+4],o[A+5]),E.copy(v).add(w).add(_).divideScalar(3);let N=m(E);y(M,A+0,v,N),y(g,A+2,w,N),y(S,A+4,_,N)}}function y(v,w,_,E){E<0&&v.x===1&&(o[w]=v.x-1),_.x===0&&_.z===0&&(o[w]=E/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function x(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}},ni=class n extends cc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ji=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ce("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],p=i[s+1]-h,u=(o-h)/p;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new Et:new $);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new $,s=[],r=[],o=[],a=new $,l=new Ze;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new $)}r[0]=new $,o[0]=new $;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),p<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Ae(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Ae(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},za=class extends ji{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Et){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*h-u*d+this.aX,c=p*d+u*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zu=class extends za{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fm(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;p*=h,u*=h,s(o,a,p,u)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var Hx=new $,Gx=new $,Qp=new Fm,tm=new Fm,em=new Fm,Ha=class extends ji{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new $){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gx.subVectors(s[0],s[1]).add(s[0]),c=Gx);let d=s[a%r],p=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Hx.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Hx),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(c.distanceToSquared(d),u),y=Math.pow(d.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);y<1e-4&&(y=1),f<1e-4&&(f=y),m<1e-4&&(m=y),Qp.initNonuniformCatmullRom(c.x,d.x,p.x,h.x,f,y,m),tm.initNonuniformCatmullRom(c.y,d.y,p.y,h.y,f,y,m),em.initNonuniformCatmullRom(c.z,d.z,p.z,h.z,f,y,m)}else this.curveType==="catmullrom"&&(Qp.initCatmullRom(c.x,d.x,p.x,h.x,this.tension),tm.initCatmullRom(c.y,d.y,p.y,h.y,this.tension),em.initCatmullRom(c.z,d.z,p.z,h.z,this.tension));return i.set(Qp.calc(l),tm.calc(l),em.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vx(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function Jb(n,t){let e=1-n;return e*e*t}function Kb(n,t){return 2*(1-n)*n*t}function jb(n,t){return n*n*t}function Zl(n,t,e,i){return Jb(n,t)+Kb(n,e)+jb(n,i)}function Qb(n,t){let e=1-n;return e*e*e*t}function tS(n,t){let e=1-n;return 3*e*e*n*t}function eS(n,t){return 3*(1-n)*n*n*t}function nS(n,t){return n*n*n*t}function Jl(n,t,e,i,s){return Qb(n,t)+tS(n,e)+eS(n,i)+nS(n,s)}var hc=class extends ji{constructor(t=new Et,e=new Et,i=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jl(t,s.x,r.x,o.x,a.x),Jl(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ju=class extends ji{constructor(t=new $,e=new $,i=new $,s=new $){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(Jl(t,s.x,r.x,o.x,a.x),Jl(t,s.y,r.y,o.y,a.y),Jl(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends ji{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ku=class extends ji{constructor(t=new $,e=new $){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new $){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends ji{constructor(t=new Et,e=new Et,i=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new Et){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zl(t,s.x,r.x,o.x),Zl(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ju=class extends ji{constructor(t=new $,e=new $,i=new $){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new $){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Zl(t,s.x,r.x,o.x),Zl(t,s.y,r.y,o.y),Zl(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dc=class extends ji{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(Vx(a,l.x,c.x,h.x,d.x),Vx(a,l.y,c.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},lm=Object.freeze({__proto__:null,ArcCurve:Zu,CatmullRomCurve3:Ha,CubicBezierCurve:hc,CubicBezierCurve3:Ju,EllipseCurve:za,LineCurve:uc,LineCurve3:Ku,QuadraticBezierCurve:fc,QuadraticBezierCurve3:ju,SplineCurve:dc}),Qu=class extends ji{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lm[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new lm[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},pc=class extends Qu{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new uc(this.currentPoint.clone(),new Et(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new fc(this.currentPoint.clone(),new Et(t,e),new Et(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new hc(this.currentPoint.clone(),new Et(t,e),new Et(i,s),new Et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new dc(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new za(t,e,i,s,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Vi=class extends pc{constructor(t){super(t),this.uuid=gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new pc().fromJSON(s))}return this}};function iS(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=k1(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=lS(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,d=l;for(let p=e;p<s;p+=e){let u=n[p],f=n[p+1];u<a&&(a=u),f<l&&(l=f),u>h&&(h=u),f>d&&(d=f)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return mc(r,o,e,a,l,c,0),o}function k1(n,t,e,i,s){let r;if(s===vS(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Wx(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Wx(o/i|0,n[o],n[o+1],r);return r&&Ga(r,r.next)&&(xc(r),r=r.next),r}function Eo(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ga(e,e.next)||Sn(e.prev,e,e.next)===0)){if(xc(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function mc(n,t,e,i,s,r,o){if(!n)return;!o&&r&&dS(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?rS(n,i,s,r):sS(n)){t.push(l.i,n.i,c.i),xc(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=oS(Eo(n),t),mc(n,t,e,i,s,r,2)):o===2&&aS(n,t,e,i,s,r):mc(Eo(n),t,e,i,s,r,1);break}}}function sS(n){let t=n.prev,e=n,i=n.next;if(Sn(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),d=Math.min(a,l,c),p=Math.max(s,r,o),u=Math.max(a,l,c),f=i.next;for(;f!==t;){if(f.x>=h&&f.x<=p&&f.y>=d&&f.y<=u&&Xl(s,a,r,l,o,c,f.x,f.y)&&Sn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function rS(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,d=r.y,p=o.y,u=Math.min(a,l,c),f=Math.min(h,d,p),y=Math.max(a,l,c),m=Math.max(h,d,p),x=cm(u,f,t,e,i),v=cm(y,m,t,e,i),w=n.prevZ,_=n.nextZ;for(;w&&w.z>=x&&_&&_.z<=v;){if(w.x>=u&&w.x<=y&&w.y>=f&&w.y<=m&&w!==s&&w!==o&&Xl(a,h,l,d,c,p,w.x,w.y)&&Sn(w.prev,w,w.next)>=0||(w=w.prevZ,_.x>=u&&_.x<=y&&_.y>=f&&_.y<=m&&_!==s&&_!==o&&Xl(a,h,l,d,c,p,_.x,_.y)&&Sn(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;w&&w.z>=x;){if(w.x>=u&&w.x<=y&&w.y>=f&&w.y<=m&&w!==s&&w!==o&&Xl(a,h,l,d,c,p,w.x,w.y)&&Sn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;_&&_.z<=v;){if(_.x>=u&&_.x<=y&&_.y>=f&&_.y<=m&&_!==s&&_!==o&&Xl(a,h,l,d,c,p,_.x,_.y)&&Sn(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function oS(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ga(i,s)&&z1(i,e,e.next,s)&&gc(i,s)&&gc(s,i)&&(t.push(i.i,e.i,s.i),xc(e),xc(e.next),e=n=s),e=e.next}while(e!==n);return Eo(e)}function aS(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&gS(o,a)){let l=H1(o,a);o=Eo(o,o.next),l=Eo(l,l.next),mc(o,t,e,i,s,r,0),mc(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function lS(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=k1(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(mS(c))}s.sort(cS);for(let r=0;r<s.length;r++)e=hS(s[r],e);return e}function cS(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function hS(n,t){let e=uS(n,t);if(!e)return t;let i=H1(e,n);return Eo(i,i.next),Eo(e,e.next)}function uS(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(Ga(n,e))return e;do{if(Ga(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let d=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=i&&d>r&&(r=d,o=e.x<e.next.x?e:e.next,d===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&B1(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let d=Math.abs(s-e.y)/(i-e.x);gc(e,n)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&fS(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function fS(n,t){return Sn(n.prev,n,t.prev)<0&&Sn(t.next,n,n.next)<0}function dS(n,t,e,i){let s=n;do s.z===0&&(s.z=cm(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pS(s)}function pS(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function cm(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function mS(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function B1(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Xl(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&B1(n,t,e,i,s,r,o,a)}function gS(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!xS(n,t)&&(gc(n,t)&&gc(t,n)&&yS(n,t)&&(Sn(n.prev,n,t.prev)||Sn(n,t.prev,t))||Ga(n,t)&&Sn(n.prev,n,n.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ga(n,t){return n.x===t.x&&n.y===t.y}function z1(n,t,e,i){let s=Tu(Sn(n,t,e)),r=Tu(Sn(n,t,i)),o=Tu(Sn(e,i,n)),a=Tu(Sn(e,i,t));return!!(s!==r&&o!==a||s===0&&Eu(n,e,t)||r===0&&Eu(n,i,t)||o===0&&Eu(e,n,i)||a===0&&Eu(e,t,i))}function Eu(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function Tu(n){return n>0?1:n<0?-1:0}function xS(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&z1(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function gc(n,t){return Sn(n.prev,n,n.next)<0?Sn(n,t,n.next)>=0&&Sn(n,n.prev,t)>=0:Sn(n,t,n.prev)<0||Sn(n,n.next,t)<0}function yS(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function H1(n,t){let e=hm(n.i,n.x,n.y),i=hm(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Wx(n,t,e,i){let s=hm(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function xc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function hm(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function vS(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var um=class{static triangulate(t,e,i=2){return iS(t,e,i)}},Hs=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];$x(t),Xx(i,t);let o=t.length;e.forEach($x);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xx(i,e[l]);let a=um.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function $x(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xx(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var fr=class n extends Se{constructor(t=new Vi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Zt(s,3)),this.setAttribute("uv",new Zt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,x=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:_S,w,_=!1,E,M,g,S;if(x){w=x.getSpacedPoints(h),_=!0,p=!1;let pt=x.isCatmullRomCurve3?x.closed:!1;E=x.computeFrenetFrames(h,pt),M=new $,g=new $,S=new $}p||(m=0,u=0,f=0,y=0);let R=a.extractPoints(c),A=R.shape,N=R.holes;!Hs.isClockWise(A)&&(A=A.reverse());for(let pt=0,Ot=N.length;pt<Ot;pt++){let Nt=N[pt];Hs.isClockWise(Nt)&&(N[pt]=Nt.reverse())}function k(pt){let Nt=10000000000000001e-36,qt=pt[0];for(let kt=1;kt<=pt.length;kt++){let ie=kt%pt.length,Wt=pt[ie],ne=Wt.x-qt.x,Te=Wt.y-qt.y,Ee=ne*ne+Te*Te,Q=Math.max(Math.abs(Wt.x),Math.abs(Wt.y),Math.abs(qt.x),Math.abs(qt.y)),Ve=Nt*Q*Q;if(Ee<=Ve){pt.splice(ie,1),kt--;continue}qt=Wt}}k(A),N.forEach(k);let z=N.length,Y=A;for(let pt=0;pt<z;pt++){let Ot=N[pt];A=A.concat(Ot)}function it(pt,Ot,Nt){return Ot||ue("ExtrudeGeometry: vec does not exist"),pt.clone().addScaledVector(Ot,Nt)}let j=A.length;function ot(pt,Ot,Nt){let qt,kt,ie,Wt=pt.x-Ot.x,ne=pt.y-Ot.y,Te=Nt.x-pt.x,Ee=Nt.y-pt.y,Q=Wt*Wt+ne*ne,Ve=Wt*Ee-ne*Te;if(Math.abs(Ve)>Number.EPSILON){let be=Math.sqrt(Q),qe=Math.sqrt(Te*Te+Ee*Ee),V=Ot.x-ne/be,xt=Ot.y+Wt/be,ct=Nt.x-Ee/qe,Mt=Nt.y+Te/qe,D=((ct-V)*Ee-(Mt-xt)*Te)/(Wt*Ee-ne*Te);qt=V+Wt*D-pt.x,kt=xt+ne*D-pt.y;let T=qt*qt+kt*kt;if(T<=2)return new Et(qt,kt);ie=Math.sqrt(T/2)}else{let be=!1;Wt>Number.EPSILON?Te>Number.EPSILON&&(be=!0):Wt<-Number.EPSILON?Te<-Number.EPSILON&&(be=!0):Math.sign(ne)===Math.sign(Ee)&&(be=!0),be?(qt=-ne,kt=Wt,ie=Math.sqrt(Q)):(qt=Wt,kt=ne,ie=Math.sqrt(Q/2))}return new Et(qt/ie,kt/ie)}let P=[];for(let pt=0,Ot=Y.length,Nt=Ot-1,qt=pt+1;pt<Ot;pt++,Nt++,qt++)Nt===Ot&&(Nt=0),qt===Ot&&(qt=0),P[pt]=ot(Y[pt],Y[Nt],Y[qt]);let U=[],nt,C=P.concat();for(let pt=0,Ot=z;pt<Ot;pt++){let Nt=N[pt];nt=[];for(let qt=0,kt=Nt.length,ie=kt-1,Wt=qt+1;qt<kt;qt++,ie++,Wt++)ie===kt&&(ie=0),Wt===kt&&(Wt=0),nt[qt]=ot(Nt[qt],Nt[ie],Nt[Wt]);U.push(nt),C=C.concat(nt)}let Z;if(m===0)Z=Hs.triangulateShape(Y,N);else{let pt=[],Ot=[];for(let Nt=0;Nt<m;Nt++){let qt=Nt/m,kt=u*Math.cos(qt*Math.PI/2),ie=f*Math.sin(qt*Math.PI/2)+y;for(let Wt=0,ne=Y.length;Wt<ne;Wt++){let Te=it(Y[Wt],P[Wt],ie);Tt(Te.x,Te.y,-kt),qt===0&&pt.push(Te)}for(let Wt=0,ne=z;Wt<ne;Wt++){let Te=N[Wt];nt=U[Wt];let Ee=[];for(let Q=0,Ve=Te.length;Q<Ve;Q++){let be=it(Te[Q],nt[Q],ie);Tt(be.x,be.y,-kt),qt===0&&Ee.push(be)}qt===0&&Ot.push(Ee)}}Z=Hs.triangulateShape(pt,Ot)}let W=Z.length,J=f+y;for(let pt=0;pt<j;pt++){let Ot=p?it(A[pt],C[pt],J):A[pt];_?(g.copy(E.normals[0]).multiplyScalar(Ot.x),M.copy(E.binormals[0]).multiplyScalar(Ot.y),S.copy(w[0]).add(g).add(M),Tt(S.x,S.y,S.z)):Tt(Ot.x,Ot.y,0)}for(let pt=1;pt<=h;pt++)for(let Ot=0;Ot<j;Ot++){let Nt=p?it(A[Ot],C[Ot],J):A[Ot];_?(g.copy(E.normals[pt]).multiplyScalar(Nt.x),M.copy(E.binormals[pt]).multiplyScalar(Nt.y),S.copy(w[pt]).add(g).add(M),Tt(S.x,S.y,S.z)):Tt(Nt.x,Nt.y,d/h*pt)}for(let pt=m-1;pt>=0;pt--){let Ot=pt/m,Nt=u*Math.cos(Ot*Math.PI/2),qt=f*Math.sin(Ot*Math.PI/2)+y;for(let kt=0,ie=Y.length;kt<ie;kt++){let Wt=it(Y[kt],P[kt],qt);Tt(Wt.x,Wt.y,d+Nt)}for(let kt=0,ie=N.length;kt<ie;kt++){let Wt=N[kt];nt=U[kt];for(let ne=0,Te=Wt.length;ne<Te;ne++){let Ee=it(Wt[ne],nt[ne],qt);_?Tt(Ee.x,Ee.y+w[h-1].y,w[h-1].x+Nt):Tt(Ee.x,Ee.y,d+Nt)}}}gt(),st();function gt(){let pt=s.length/3;if(p){let Ot=0,Nt=j*Ot;for(let qt=0;qt<W;qt++){let kt=Z[qt];Lt(kt[2]+Nt,kt[1]+Nt,kt[0]+Nt)}Ot=h+m*2,Nt=j*Ot;for(let qt=0;qt<W;qt++){let kt=Z[qt];Lt(kt[0]+Nt,kt[1]+Nt,kt[2]+Nt)}}else{for(let Ot=0;Ot<W;Ot++){let Nt=Z[Ot];Lt(Nt[2],Nt[1],Nt[0])}for(let Ot=0;Ot<W;Ot++){let Nt=Z[Ot];Lt(Nt[0]+j*h,Nt[1]+j*h,Nt[2]+j*h)}}i.addGroup(pt,s.length/3-pt,0)}function st(){let pt=s.length/3,Ot=0;lt(Y,Ot),Ot+=Y.length;for(let Nt=0,qt=N.length;Nt<qt;Nt++){let kt=N[Nt];lt(kt,Ot),Ot+=kt.length}i.addGroup(pt,s.length/3-pt,1)}function lt(pt,Ot){let Nt=pt.length;for(;--Nt>=0;){let qt=Nt,kt=Nt-1;kt<0&&(kt=pt.length-1);for(let ie=0,Wt=h+m*2;ie<Wt;ie++){let ne=j*ie,Te=j*(ie+1),Ee=Ot+qt+ne,Q=Ot+kt+ne,Ve=Ot+kt+Te,be=Ot+qt+Te;Dt(Ee,Q,Ve,be)}}}function Tt(pt,Ot,Nt){l.push(pt),l.push(Ot),l.push(Nt)}function Lt(pt,Ot,Nt){zt(pt),zt(Ot),zt(Nt);let qt=s.length/3,kt=v.generateTopUV(i,s,qt-3,qt-2,qt-1);re(kt[0]),re(kt[1]),re(kt[2])}function Dt(pt,Ot,Nt,qt){zt(pt),zt(Ot),zt(qt),zt(Ot),zt(Nt),zt(qt);let kt=s.length/3,ie=v.generateSideWallUV(i,s,kt-6,kt-3,kt-2,kt-1);re(ie[0]),re(ie[1]),re(ie[3]),re(ie[1]),re(ie[2]),re(ie[3])}function zt(pt){s.push(l[pt*3+0]),s.push(l[pt*3+1]),s.push(l[pt*3+2])}function re(pt){r.push(pt.x),r.push(pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return MS(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new lm[s.type]().fromJSON(s)),new n(i,t.options)}},_S={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new Et(r,o),new Et(a,l),new Et(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],d=t[i*3+2],p=t[s*3],u=t[s*3+1],f=t[s*3+2],y=t[r*3],m=t[r*3+1],x=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new Et(o,1-l),new Et(c,1-d),new Et(p,1-f),new Et(y,1-x)]:[new Et(a,1-l),new Et(h,1-d),new Et(u,1-f),new Et(m,1-x)]}};function MS(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var hs=class n extends cc{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},yc=class n extends Se{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Ae(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,d=new $,p=new Et,u=new $,f=new $,y=new $,m=0,x=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,y.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[v+1].x-t[v].x,x=t[v+1].y-t[v].y,u.x=x*1,u.y=-m,u.z=x*0,f.copy(u),u.x+=y.x,u.y+=y.y,u.z+=y.z,u.normalize(),l.push(u.x,u.y,u.z),y.copy(f)}for(let v=0;v<=e;v++){let w=i+v*h*s,_=Math.sin(w),E=Math.cos(w);for(let M=0;M<=t.length-1;M++){d.x=t[M].x*_,d.y=t[M].y,d.z=t[M].x*E,o.push(d.x,d.y,d.z),p.x=v/e,p.y=M/(t.length-1),a.push(p.x,p.y);let g=l[3*M+0]*_,S=l[3*M+1],R=l[3*M+0]*E;c.push(g,S,R)}}for(let v=0;v<e;v++)for(let w=0;w<t.length-1;w++){let _=w+v*t.length,E=_,M=_+t.length,g=_+t.length+1,S=_+1;r.push(E,M,S),r.push(g,S,M)}this.setIndex(r),this.setAttribute("position",new Zt(o,3)),this.setAttribute("uv",new Zt(a,2)),this.setAttribute("normal",new Zt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var qn=class n extends Se{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,d=t/a,p=e/l,u=[],f=[],y=[],m=[];for(let x=0;x<h;x++){let v=x*p-o;for(let w=0;w<c;w++){let _=w*d-r;f.push(_,-v,0),y.push(0,0,1),m.push(w/a),m.push(1-x/l)}}for(let x=0;x<l;x++)for(let v=0;v<a;v++){let w=v+c*x,_=v+c*(x+1),E=v+1+c*(x+1),M=v+1+c*x;u.push(w,_,M),u.push(_,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},vc=class n extends Se{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],d=t,p=(e-t)/s,u=new $,f=new Et;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let x=r+m/i*o;u.x=d*Math.cos(x),u.y=d*Math.sin(x),l.push(u.x,u.y,u.z),c.push(0,0,1),f.x=(u.x/e+1)/2,f.y=(u.y/e+1)/2,h.push(f.x,f.y)}d+=p}for(let y=0;y<s;y++){let m=y*(i+1);for(let x=0;x<i;x++){let v=x+m,w=v,_=v+i+1,E=v+i+2,M=v+1;a.push(w,_,M),a.push(_,E,M)}}this.setIndex(a),this.setAttribute("position",new Zt(l,3)),this.setAttribute("normal",new Zt(c,3)),this.setAttribute("uv",new Zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},To=class n extends Se{constructor(t=new Vi([new Et(0,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Zt(s,3)),this.setAttribute("normal",new Zt(r,3)),this.setAttribute("uv",new Zt(o,2));function c(h){let d=s.length/3,p=h.extractPoints(e),u=p.shape,f=p.holes;Hs.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,x=f.length;m<x;m++){let v=f[m];Hs.isClockWise(v)===!0&&(f[m]=v.reverse())}let y=Hs.triangulateShape(u,f);for(let m=0,x=f.length;m<x;m++){let v=f[m];u=u.concat(v)}for(let m=0,x=u.length;m<x;m++){let v=u[m];s.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let m=0,x=y.length;m<x;m++){let v=y[m],w=v[0]+d,_=v[1]+d,E=v[2]+d;i.push(w,_,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return bS(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function bS(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var In=class n extends Se{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new $,p=new $,u=[],f=[],y=[],m=[];for(let x=0;x<=i;x++){let v=[],w=x/i,_=o+w*a,E=t*Math.cos(_),M=Math.sqrt(t*t-E*E),g=0;x===0&&o===0?g=.5/e:x===i&&l===Math.PI&&(g=-.5/e);for(let S=0;S<=e;S++){let R=S/e,A=s+R*r;d.x=-M*Math.cos(A),d.y=E,d.z=M*Math.sin(A),f.push(d.x,d.y,d.z),p.copy(d).normalize(),y.push(p.x,p.y,p.z),m.push(R+g,1-w),v.push(c++)}h.push(v)}for(let x=0;x<i;x++)for(let v=0;v<e;v++){let w=h[x][v+1],_=h[x][v],E=h[x+1][v],M=h[x+1][v+1];(x!==0||o>0)&&u.push(w,_,M),(x!==i-1||l<Math.PI)&&u.push(_,E,M)}this.setIndex(u),this.setAttribute("position",new Zt(f,3)),this.setAttribute("normal",new Zt(y,3)),this.setAttribute("uv",new Zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yn=class n extends Se{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],d=[],p=new $,u=new $,f=new $;for(let y=0;y<=i;y++){let m=o+y/i*a;for(let x=0;x<=s;x++){let v=x/s*r;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),p.x=t*Math.cos(v),p.y=t*Math.sin(v),f.subVectors(u,p).normalize(),h.push(f.x,f.y,f.z),d.push(x/s),d.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let x=(s+1)*y+m-1,v=(s+1)*(y-1)+m-1,w=(s+1)*(y-1)+m,_=(s+1)*y+m;l.push(x,v,_),l.push(v,w,_)}this.setIndex(l),this.setAttribute("position",new Zt(c,3)),this.setAttribute("normal",new Zt(h,3)),this.setAttribute("uv",new Zt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Oo(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qx(s))s.isRenderTargetTexture?(ce("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qx(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Si(n){let t={};for(let e=0;e<n.length;e++){let i=Oo(n[e]);for(let s in i)t[s]=i[s]}return t}function qx(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function SS(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function km(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ue.workingColorSpace}var xr={clone:Oo,merge:Si},wS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ES=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ii=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wS,this.fragmentShader=ES,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Oo(t.uniforms),this.uniformsGroups=SS(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new hn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ye().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Ze().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Va=class extends ii{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wi=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_c=class extends Wi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Rt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Rt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Rt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return Ae(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}},Ao=class extends Ki{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var bi=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qa,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=Cc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},tf=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=w1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ef=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ta(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Au(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Jr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break e}o=e.length;break n}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break e}o=i,i=0;break n}break t}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},nf=class extends Jr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:sm,endingEnd:sm}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case rm:r=t,a=2*e-i;break;case om:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rm:o=t,l=2*i-e;break;case om:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,u=this._weightNext,f=(i-e)/(s-e),y=f*f,m=y*f,x=-p*m+2*p*y-p*f,v=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*f+1,w=(-1-u)*m+(1.5+u)*y+.5*f,_=u*m-u*y;for(let E=0;E!==a;++E)r[E]=x*o[h+E]+v*o[c+E]+w*o[l+E]+_*o[d+E];return r}},sf=class extends Jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),d=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*d+o[l+p]*h;return r}},rf=class extends Jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},of=class extends Jr{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let f=(i-e)/(s-e),y=1-f;for(let m=0;m!==a;++m)r[m]=o[c+m]*y+o[l+m]*f;return r}let p=a*2,u=t-1;for(let f=0;f!==a;++f){let y=o[c+f],m=o[l+f],x=u*p+f*2,v=d[x],w=d[x+1],_=t*p+f*2,E=h[_],M=h[_+1],g=AS(i,e,v,E,s);r[f]=G1(g,y,w,M,m)}return r}};function G1(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function TS(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function AS(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=G1(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=TS(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Qi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ta(e,this.TimeBufferType),this.values=Ta(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ta(t.times,Array),values:Ta(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Au(t.settings)&&(i.settings={inTangents:Ta(t.settings.inTangents,Array),outTangents:Ta(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new rf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new sf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new of(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Kl:e=this.InterpolantFactoryMethodDiscrete;break;case Hu:e=this.InterpolantFactoryMethodLinear;break;case Pu:e=this.InterpolantFactoryMethodSmooth;break;case im:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return ce("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Kl;case this.InterpolantFactoryMethodLinear:return Hu;case this.InterpolantFactoryMethodSmooth:return Pu;case this.InterpolantFactoryMethodBezier:return im}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Au(this.settings)&&(Yx(this.settings.inTangents,t),Yx(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Au(this.settings)&&(Zx(this.settings.inTangents,t),Zx(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ue("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&pb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Pu,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let d=a*i,p=d-i,u=d+i;for(let f=0;f!==i;++f){let y=e[d+f];if(y!==e[p+f]||y!==e[u+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let d=a*i,p=o*i;for(let u=0;u!==i;++u)e[p+u]=e[d+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Au(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zx(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Qi.prototype.ValueTypeName="";Qi.prototype.TimeBufferType=Float32Array;Qi.prototype.ValueBufferType=Float32Array;Qi.prototype.DefaultInterpolation=Hu;var Kr=class extends Qi{constructor(t,e,i){super(t,e,i)}};Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=Kl;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var af=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}};af.prototype.ValueTypeName="color";var lf=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}};lf.prototype.ValueTypeName="number";var cf=class extends Jr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)Hi.slerpFlat(r,0,o,c-a,o,c,l);return r}},Mc=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new cf(this.times,this.values,this.getValueSize(),t)}};Mc.prototype.ValueTypeName="quaternion";Mc.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends Qi{constructor(t,e,i){super(t,e,i)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=Kl;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var hf=class extends Qi{constructor(t,e,i,s){super(t,e,i,s)}};hf.prototype.ValueTypeName="vector";var uf=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=c.length;d<p;d+=2){let u=c[d],f=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},V1=new uf,ff=class{constructor(t){this.manager=t!==void 0?t:V1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ff.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ro=class extends en{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},bc=class extends Ro{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},nm=new Ze,Jx=new $,Kx=new $,Sc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=$i,this.map=null,this.mapPass=null,this.matrix=new Ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $r,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new hn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jx.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jx),Kx.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kx),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){nm.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(nm,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Pa||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(nm)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ru=new $,Cu=new Hi,Bs=new $,wc=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ze,this.projectionMatrix=new Ze,this.projectionMatrixInverse=new Ze,this.coordinateSystem=ls,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ru,Cu,Bs),Bs.x===1&&Bs.y===1&&Bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ru,Cu,Bs.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Ru,Cu,Bs),Bs.x===1&&Bs.y===1&&Bs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ru,Cu,Bs.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gr=new $,jx=new Et,Qx=new Et,_i=class extends wc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mo*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gr.x,Gr.y).multiplyScalar(-t/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gr.x,Gr.y).multiplyScalar(-t/Gr.z)}getViewSize(t,e){return this.getViewBounds(t,jx,Qx),e.subVectors(Qx,jx)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ql*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fm=class extends Sc{constructor(){super(new _i(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Mo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(i!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=i,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Ec=class extends Ro{constructor(t,e,i=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=i,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new fm}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}};var Co=class extends wc{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},dm=class extends Sc{constructor(){super(new Co(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Tc=class extends Ro{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new dm}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}},Ac=class extends Ro{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Aa=-90,Ra=1,Wa=class extends en{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _i(Aa,Ra,t,e);s.layers=this.layers,this.add(s);let r=new _i(Aa,Ra,t,e);r.layers=this.layers,this.add(r);let o=new _i(Aa,Ra,t,e);o.layers=this.layers,this.add(o);let a=new _i(Aa,Ra,t,e);a.layers=this.layers,this.add(a);let l=new _i(Aa,Ra,t,e);l.layers=this.layers,this.add(l);let c=new _i(Aa,Ra,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===ls)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,u),t.xr.enabled=f,i.texture.needsPMREMUpdate=!0}},df=class extends _i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},Rc=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=RS.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function RS(){this._document.hidden===!1&&this.reset()}var Bm="\\[\\]\\.:\\/",CS=new RegExp("["+Bm+"]","g"),zm="[^"+Bm+"]",IS="[^"+Bm.replace("\\.","")+"]",PS=/((?:WC+[\/:])*)/.source.replace("WC",zm),LS=/(WCOD+)?/.source.replace("WCOD",IS),DS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zm),NS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zm),OS=new RegExp("^"+PS+LS+DS+NS+"$"),US=["material","materials","bones","map"],Iu=["__proto__","constructor","prototype"],pm=class{constructor(t,e,i){let s=i||vn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},vn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(CS,"")}static parseTrackName(t){let e=OS.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);US.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ce("PropertyBinding: No target node found for track: "+this.path+".");return}if(Iu.includes(i)||Iu.includes(e.objectIndex)||Iu.includes(s)||Iu.includes(r)){ue("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ue("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=pm;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sC=new Float32Array(1);var mm=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Hm(n,t,e,i){let s=FS(i);switch(e){case Am:return n*t;case yf:return n*t/s.components*s.byteLength;case vf:return n*t/s.components*s.byteLength;case no:return n*t*2/s.components*s.byteLength;case _f:return n*t*2/s.components*s.byteLength;case Rm:return n*t*3/s.components*s.byteLength;case Ts:return n*t*4/s.components*s.byteLength;case Mf:return n*t*4/s.components*s.byteLength;case kc:case Bc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sf:case Ef:return Math.max(n,16)*Math.max(t,8)/4;case bf:case wf:return Math.max(n,8)*Math.max(t,8)/2;case Tf:case Af:case Cf:case If:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rf:case Gc:case Pf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Lf:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Df:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Nf:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Of:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Uf:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ff:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case kf:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Bf:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case zf:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Hf:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Gf:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Vf:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Wf:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case $f:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xf:case qf:case Yf:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Zf:case Jf:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Vc:case Kf:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function FS(n){switch(n){case $i:case Sm:return{byteLength:1,components:1};case Xa:case wm:case Jn:return{byteLength:2,components:1};case gf:case xf:return{byteLength:2,components:4};case Es:case mf:case Ni:return{byteLength:4,components:1};case Em:case Tm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ce("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uy(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function GS(n){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,p=h.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,h,d),l.onUploadCallback();let f;if(h instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)f=n.HALF_FLOAT;else if(h instanceof Uint16Array)f=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=n.SHORT;else if(h instanceof Uint32Array)f=n.UNSIGNED_INT;else if(h instanceof Int32Array)f=n.INT;else if(h instanceof Int8Array)f=n.BYTE;else if(h instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:p}}function i(l,c,h){let d=c.array,p=c.updateRanges;if(n.bindBuffer(h,l),p.length===0)n.bufferSubData(h,0,d);else{p.sort(s);let u=0;for(let f=1;f<p.length;f++){let y=p[u],m=p[f];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++u,p[u]=m)}p.length=u+1;for(let f=0,y=p.length;f<y;f++){let m=p[f];n.bufferSubData(h,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var VS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WS=`#ifdef USE_ALPHAHASH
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
#endif`,$S=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,XS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,YS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ZS=`#ifdef USE_AOMAP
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
#endif`,JS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KS=`#ifdef USE_BATCHING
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
#endif`,jS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,QS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ew=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nw=`#ifdef USE_IRIDESCENCE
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
#endif`,iw=`#ifdef USE_BUMPMAP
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
#endif`,sw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ow=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,aw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fw=`#define PI 3.141592653589793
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
} // validated`,dw=`vec3 transformedNormal = objectNormal;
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
#endif`,pw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yw="gl_FragColor = linearToOutputTexel( gl_FragColor );",vw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_w=`#ifdef USE_ENVMAP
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
#endif`,Mw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bw=`#ifdef USE_ENVMAP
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
#endif`,Sw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ww=`#ifdef USE_ENVMAP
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
#endif`,Ew=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Aw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cw=`#ifdef USE_GRADIENTMAP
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
}`,Iw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Dw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nw=`#ifdef USE_ANISOTROPY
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
#endif`,Ow=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bw=`PhysicalMaterial material;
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
#endif`,zw=`uniform sampler2D dfgLUT;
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
}`,Hw=`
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
#endif`,Gw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vw=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ww=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$w=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jw=`#if defined( USE_POINTS_UV )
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
#endif`,Qw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,nE=`#if defined( USE_MORPHCOLORS )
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
#endif`,iE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sE=`#ifdef USE_MORPHTARGETS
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
#endif`,rE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,aE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uE=`#ifdef USE_NORMALMAP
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
#endif`,fE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,yE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_E=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ME=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,EE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AE=`float getShadowMask() {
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
}`,RE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CE=`#ifdef USE_SKINNING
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
#endif`,IE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,PE=`#ifdef USE_SKINNING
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
#endif`,LE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,DE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,NE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#ifdef USE_TRANSMISSION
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,GE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VE=`uniform sampler2D t2D;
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
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$E=`uniform float backgroundBlurriness;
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
}`,XE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YE=`#include <common>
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
}`,ZE=`#if DEPTH_PACKING == 3200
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
}`,JE=`#define DISTANCE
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
}`,KE=`#define DISTANCE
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
}`,jE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tT=`uniform float scale;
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
}`,eT=`uniform vec3 diffuse;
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
}`,nT=`#include <common>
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
}`,iT=`uniform vec3 diffuse;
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
}`,sT=`#define LAMBERT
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
}`,rT=`#define LAMBERT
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
}`,oT=`#define MATCAP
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
}`,aT=`#define MATCAP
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
}`,lT=`#define NORMAL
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
}`,cT=`#define NORMAL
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
}`,hT=`#define PHONG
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
}`,uT=`#define PHONG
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
}`,fT=`#define STANDARD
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
}`,dT=`#define STANDARD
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
}`,pT=`#define TOON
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
}`,mT=`#define TOON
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
}`,gT=`uniform float size;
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
}`,xT=`uniform vec3 diffuse;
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
}`,yT=`#include <common>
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
}`,vT=`uniform vec3 color;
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
}`,_T=`uniform float rotation;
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
}`,MT=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:VS,alphahash_pars_fragment:WS,alphamap_fragment:$S,alphamap_pars_fragment:XS,alphatest_fragment:qS,alphatest_pars_fragment:YS,aomap_fragment:ZS,aomap_pars_fragment:JS,batching_pars_vertex:KS,batching_vertex:jS,begin_vertex:QS,beginnormal_vertex:tw,bsdfs:ew,iridescence_fragment:nw,bumpmap_pars_fragment:iw,clipping_planes_fragment:sw,clipping_planes_pars_fragment:rw,clipping_planes_pars_vertex:ow,clipping_planes_vertex:aw,color_fragment:lw,color_pars_fragment:cw,color_pars_vertex:hw,color_vertex:uw,common:fw,defaultnormal_vertex:dw,displacementmap_pars_vertex:pw,displacementmap_vertex:mw,emissivemap_fragment:gw,emissivemap_pars_fragment:xw,colorspace_fragment:yw,colorspace_pars_fragment:vw,envmap_fragment:_w,envmap_common_pars_fragment:Mw,envmap_pars_fragment:bw,envmap_pars_vertex:Sw,envmap_physical_pars_fragment:Nw,envmap_vertex:ww,fog_vertex:Ew,fog_pars_vertex:Tw,fog_fragment:Aw,fog_pars_fragment:Rw,gradientmap_pars_fragment:Cw,lightmap_pars_fragment:Iw,lights_lambert_fragment:Pw,lights_lambert_pars_fragment:Lw,lights_pars_begin:Dw,lights_toon_fragment:Ow,lights_toon_pars_fragment:Uw,lights_phong_fragment:Fw,lights_phong_pars_fragment:kw,lights_physical_fragment:Bw,lights_physical_pars_fragment:zw,lights_fragment_begin:Hw,lights_fragment_maps:Gw,lights_fragment_end:Vw,lightprobes_pars_fragment:Ww,logdepthbuf_fragment:$w,logdepthbuf_pars_fragment:Xw,logdepthbuf_pars_vertex:qw,logdepthbuf_vertex:Yw,map_fragment:Zw,map_pars_fragment:Jw,map_particle_fragment:Kw,map_particle_pars_fragment:jw,metalnessmap_fragment:Qw,metalnessmap_pars_fragment:tE,morphinstance_vertex:eE,morphcolor_vertex:nE,morphnormal_vertex:iE,morphtarget_pars_vertex:sE,morphtarget_vertex:rE,normal_fragment_begin:oE,normal_fragment_maps:aE,normal_pars_fragment:lE,normal_pars_vertex:cE,normal_vertex:hE,normalmap_pars_fragment:uE,clearcoat_normal_fragment_begin:fE,clearcoat_normal_fragment_maps:dE,clearcoat_pars_fragment:pE,iridescence_pars_fragment:mE,opaque_fragment:gE,packing:xE,premultiplied_alpha_fragment:yE,project_vertex:vE,dithering_fragment:_E,dithering_pars_fragment:ME,roughnessmap_fragment:bE,roughnessmap_pars_fragment:SE,shadowmap_pars_fragment:wE,shadowmap_pars_vertex:EE,shadowmap_vertex:TE,shadowmask_pars_fragment:AE,skinbase_vertex:RE,skinning_pars_vertex:CE,skinning_vertex:IE,skinnormal_vertex:PE,specularmap_fragment:LE,specularmap_pars_fragment:DE,tonemapping_fragment:NE,tonemapping_pars_fragment:OE,transmission_fragment:UE,transmission_pars_fragment:FE,uv_pars_fragment:kE,uv_pars_vertex:BE,uv_vertex:zE,worldpos_vertex:HE,background_vert:GE,background_frag:VE,backgroundCube_vert:WE,backgroundCube_frag:$E,cube_vert:XE,cube_frag:qE,depth_vert:YE,depth_frag:ZE,distance_vert:JE,distance_frag:KE,equirect_vert:jE,equirect_frag:QE,linedashed_vert:tT,linedashed_frag:eT,meshbasic_vert:nT,meshbasic_frag:iT,meshlambert_vert:sT,meshlambert_frag:rT,meshmatcap_vert:oT,meshmatcap_frag:aT,meshnormal_vert:lT,meshnormal_frag:cT,meshphong_vert:hT,meshphong_frag:uT,meshphysical_vert:fT,meshphysical_frag:dT,meshtoon_vert:pT,meshtoon_frag:mT,points_vert:gT,points_frag:xT,shadow_vert:yT,shadow_frag:vT,sprite_vert:_T,sprite_frag:MT},qc=class extends Rn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new oc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new ii({name:"CubemapFromEquirect",uniforms:Oo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pn,blending:dr});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Do&&(e.minFilter=Pi),new Wa(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},ed=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Wa(1,10,null),this._boxMesh=new Kt(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===pr||t.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=$1(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=W1(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function nd(n,t,e){return new qc(n,{minFilter:Do,generateMipmaps:t,type:Jn,colorSpace:jl,depthBuffer:e})}function Ka(n,t,e){return new ii({name:n,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Pn,blending:dr,depthTest:!1,depthWrite:!1})}function W1(n){return Ka(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $1(n){return Ka(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bT=256,X1=256,ST=512,Wm=class{constructor(t){this._cubeMapGenerator=new ed(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Wc(6/r),16),bT),a=Math.min(2*o,X1),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=nd(o,!1,!1),i.texture.minFilter=Pi);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=wT());let p=this._blurMaterial.uniforms;return p.envMap.value=d.texture,p.falloff.value=-.5/(h*h),p.level.value=Math.log2(d.width/a),p.sourceSize.value=a,p.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===pr||t.mapping===eo?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Wc(s),X1),ST);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=nd(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function wT(){return Ka("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Xt={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Zs={basic:{uniforms:Si([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Si([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Si([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Si([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Si([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Si([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Si([Xt.points,Xt.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Si([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Si([Xt.common,Xt.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Si([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Si([Xt.sprite,Xt.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:Si([Xt.common,Xt.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:Si([Xt.lights,Xt.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};Zs.physical={uniforms:Si([Zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ye},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Qf={r:0,b:0,g:0},ET=new Ze,fy=new ye;fy.set(-1,0,0,0,1,0,0,0,1);function TT(n,t,e,i,s,r){let o=new Rt(0),a=s===!0?0:1,l,c,h=null,d=0,p=null,u=new WeakMap,f=null;function y(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let g=M.mapping;(g===pr||g===eo||g===Uc||g===Fc)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(E):M=t.get(M)}return M}function m(E){let M=E.background,g=u.get(E);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},u.set(E,g));let S=E.backgroundBlurriness;if(g.texture!==M||g.version!==M.pmremVersion||g.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new Wm(n)),g.renderTarget=f.fromTexture(M,S,g.renderTarget),g.texture!==M&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),M.addEventListener("dispose",g.onTextureDispose),g.texture=M),g.version=M.pmremVersion,g.blurriness=S}return g.renderTarget.texture}function x(E){let M=!1,g=y(E);g===null?w(o,a):g&&g.isColor&&(w(g,1),M=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(E,M){let g=y(M);g&&g.isCubeTexture?(c===void 0&&(c=new Kt(new Cn(1,1,1),new ii({name:"BackgroundCubeMaterial",uniforms:Oo(Zs.backgroundCube.uniforms),vertexShader:Zs.backgroundCube.vertexShader,fragmentShader:Zs.backgroundCube.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=g,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ET.makeRotationFromEuler(M.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(fy),c.material.toneMapped=Ue.getTransfer(g.colorSpace)!==je,(h!==g||d!==g.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=g,d=g.version,p=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Kt(new qn(2,2),new ii({name:"BackgroundMaterial",uniforms:Oo(Zs.background.uniforms),vertexShader:Zs.background.vertexShader,fragmentShader:Zs.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ue.getTransfer(g.colorSpace)!==je,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(h!==g||d!==g.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,h=g,d=g.version,p=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,M){E.getRGB(Qf,km(n)),e.buffers.color.setClear(Qf.r,Qf.g,Qf.b,M,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:x,addToRenderList:v,dispose:_}}function AT(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=p(null),r=s,o=!1;function a(N,F,k,z,Y){let it=!1,j=d(N,z,k,F);r!==j&&(r=j,c(r.object)),it=u(N,z,k,Y),it&&f(N,z,k,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(it||o)&&(o=!1,_(N,F,k,z),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return n.createVertexArray()}function c(N){return n.bindVertexArray(N)}function h(N){return n.deleteVertexArray(N)}function d(N,F,k,z){let Y=z.wireframe===!0,it=i[F.id];it===void 0&&(it={},i[F.id]=it);let j=N.isInstancedMesh===!0?N.id:0,ot=it[j];ot===void 0&&(ot={},it[j]=ot);let P=ot[k.id];P===void 0&&(P={},ot[k.id]=P);let U=P[Y];return U===void 0&&(U=p(l()),P[Y]=U),U}function p(N){let F=[],k=[],z=[];for(let Y=0;Y<e;Y++)F[Y]=0,k[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:k,attributeDivisors:z,object:N,attributes:{},index:null}}function u(N,F,k,z){let Y=r.attributes,it=F.attributes,j=0,ot=k.getAttributes();for(let P in ot)if(ot[P].location>=0){let nt=Y[P],C=it[P];if(C===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(C=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(C=N.instanceColor)),nt===void 0||nt.attribute!==C||C&&nt.data!==C.data)return!0;j++}return r.attributesNum!==j||r.index!==z}function f(N,F,k,z){let Y={},it=F.attributes,j=0,ot=k.getAttributes();for(let P in ot)if(ot[P].location>=0){let nt=it[P];nt===void 0&&(P==="instanceMatrix"&&N.instanceMatrix&&(nt=N.instanceMatrix),P==="instanceColor"&&N.instanceColor&&(nt=N.instanceColor));let C={};C.attribute=nt,nt&&nt.data&&(C.data=nt.data),Y[P]=C,j++}r.attributes=Y,r.attributesNum=j,r.index=z}function y(){let N=r.newAttributes;for(let F=0,k=N.length;F<k;F++)N[F]=0}function m(N){x(N,0)}function x(N,F){let k=r.newAttributes,z=r.enabledAttributes,Y=r.attributeDivisors;k[N]=1,z[N]===0&&(n.enableVertexAttribArray(N),z[N]=1),Y[N]!==F&&(n.vertexAttribDivisor(N,F),Y[N]=F)}function v(){let N=r.newAttributes,F=r.enabledAttributes;for(let k=0,z=F.length;k<z;k++)F[k]!==N[k]&&(n.disableVertexAttribArray(k),F[k]=0)}function w(N,F,k,z,Y,it,j){j===!0?n.vertexAttribIPointer(N,F,k,Y,it):n.vertexAttribPointer(N,F,k,z,Y,it)}function _(N,F,k,z){y();let Y=z.attributes,it=k.getAttributes(),j=F.defaultAttributeValues;for(let ot in it){let P=it[ot];if(P.location>=0){let U=Y[ot];if(U===void 0&&(ot==="instanceMatrix"&&N.instanceMatrix&&(U=N.instanceMatrix),ot==="instanceColor"&&N.instanceColor&&(U=N.instanceColor)),U!==void 0){let nt=U.normalized,C=U.itemSize,Z=t.get(U);if(Z===void 0)continue;let W=Z.buffer,J=Z.type,gt=Z.bytesPerElement,st=J===n.INT||J===n.UNSIGNED_INT||U.gpuType===mf;if(U.isInterleavedBufferAttribute){let lt=U.data,Tt=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,Lt=U.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let Dt=0;Dt<P.locationSize;Dt++)x(P.location+Dt,lt.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Dt=0;Dt<P.locationSize;Dt++)m(P.location+Dt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let Dt=0;Dt<P.locationSize;Dt++)w(P.location+Dt,C/P.locationSize,J,nt,Tt*gt,(Lt+C/P.locationSize*Dt)*gt,st)}else{if(U.isInstancedBufferAttribute){for(let lt=0;lt<P.locationSize;lt++)x(P.location+lt,U.meshPerAttribute);N.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let lt=0;lt<P.locationSize;lt++)m(P.location+lt);n.bindBuffer(n.ARRAY_BUFFER,W);for(let lt=0;lt<P.locationSize;lt++)w(P.location+lt,C/P.locationSize,J,nt,C*gt,C/P.locationSize*lt*gt,st)}}else if(j!==void 0){let nt=j[ot];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(P.location,nt);break;case 3:n.vertexAttrib3fv(P.location,nt);break;case 4:n.vertexAttrib4fv(P.location,nt);break;default:n.vertexAttrib1fv(P.location,nt)}}}}v()}function E(){R();for(let N in i){let F=i[N];for(let k in F){let z=F[k];for(let Y in z){let it=z[Y];for(let j in it)h(it[j].object),delete it[j];delete z[Y]}}delete i[N]}}function M(N){if(i[N.id]===void 0)return;let F=i[N.id];for(let k in F){let z=F[k];for(let Y in z){let it=z[Y];for(let j in it)h(it[j].object),delete it[j];delete z[Y]}}delete i[N.id]}function g(N){for(let F in i){let k=i[F];for(let z in k){let Y=k[z];if(Y[N.id]===void 0)continue;let it=Y[N.id];for(let j in it)h(it[j].object),delete it[j];delete Y[N.id]}}}function S(N){for(let F in i){let k=i[F],z=N.isInstancedMesh===!0?N.id:0,Y=k[z];if(Y!==void 0){for(let it in Y){let j=Y[it];for(let ot in j)h(j[ot].object),delete j[ot];delete Y[it]}delete k[z],Object.keys(k).length===0&&delete i[F]}}}function R(){A(),o=!0,r!==s&&(r=s,c(r.object))}function A(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:m,disableUnusedAttributes:v}}function RT(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let p=0;for(let u=0;u<h;u++)p+=c[u];e.update(p,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function CT(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(g){return!(g!==Ts&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(g){let S=g===Jn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==$i&&g!==Ni&&!S&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ce("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&ce("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&ce("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),x=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:f,maxTextureSize:y,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:v,maxVaryings:w,maxFragmentUniforms:_,maxSamples:E,samples:M}}function IT(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Ss,a=new ye,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let u=d.length!==0||p||i!==0||s;return s=p,i=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,u){let f=d.clippingPlanes,y=d.clipIntersection,m=d.clipShadows,x=n.get(d);if(!s||f===null||f.length===0||r&&!m)r?h(null):c();else{let v=r?0:i,w=v*4,_=x.clippingState||null;l.value=_,_=h(f,p,w,u);for(let E=0;E!==w;++E)_[E]=e[E];x.clippingState=_,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,p,u,f){let y=d!==null?d.length:0,m=null;if(y!==0){if(m=l.value,f!==!0||m===null){let x=u+y*4,v=p.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<x)&&(m=new Float32Array(x));for(let w=0,_=u;w!==y;++w,_+=4)o.copy(d[w]).applyMatrix4(v,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var q1=256,PT=3,LT=20,dy=256,py=16,DT=3,NT=new $,OT=new Rt,Ja=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ed(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=NT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,p=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(OT));let m=new Wa(i,s,h);return m.position.copy(a),m.update(l,t),l.autoClear=d,l.autoClearColor=p,l.autoClearDepth=u,l.autoClearStencil=f,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(q1,Wc(t))}_fromTexture(t,e){t.mapping===pr||t.mapping===eo?this._setSize(t.image.length===0?q1:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),i=Math.log2(t)-PT;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=UT(),this._integrationMaterial=FT());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/py);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-DT)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(dy*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kT());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function UT(){return Ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dy}u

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
	`)}function FT(){return Ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:py}},`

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
	`)}function kT(){return Ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LT}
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
	`)}function BT(n){let t=new WeakMap,e=new WeakMap,i=null;function s(p,u=!1){return p==null?null:u?o(p):r(p)}function r(p){if(p&&p.isTexture){let u=p.mapping;if(u===Uc||u===Fc)if(t.has(p)){let f=t.get(p).texture;return a(f,p.mapping)}else{let f=p.image;if(f&&f.height>0){let y=new qc(f.height);return y.fromEquirectangularTexture(n,p),t.set(p,y),p.addEventListener("dispose",c),a(y.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let u=p.mapping,f=u===Uc||u===Fc,y=u===pr||u===eo;if(f||y){let m=e.get(p),x=m!==void 0?m.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==x)return i===null&&(i=new Ja(n)),m=f?i.fromEquirectangular(p,m):i.fromCubemap(p,m),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),m.texture;if(m!==void 0)return m.texture;{let v=p.image;return f&&v&&v.height>0||y&&v&&l(v)?(i===null&&(i=new Ja(n)),m=f?i.fromEquirectangular(p):i.fromCubemap(p),m.texture.pmremVersion=p.pmremVersion,e.set(p,m),p.addEventListener("dispose",h),m.texture):null}}}return p}function a(p,u){return u===Uc?p.mapping=pr:u===Fc&&(p.mapping=eo),p}function l(p){let u=0,f=6;for(let y=0;y<f;y++)p[y]!==void 0&&u++;return u===f}function c(p){let u=p.target;u.removeEventListener("dispose",c);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function h(p){let u=p.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function zT(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&cs("WebGLRenderer: "+i+" extension not supported."),s}}}function HT(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let m in f.attributes)t.remove(f.attributes[m]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let y=r.get(f);y&&(t.remove(y),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function c(f,y){return s[y.id]!==void 0||(y.addEventListener("dispose",a),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(f){let y=f.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function d(f){let y=f.index,m=f.attributes.position,x=0;if(m===void 0)return;let v=y!==null?y.count:m.count-1,w=m.count>=65535?Fa:Ua,_=new w(Math.ceil(v/3)*6,1),E=_.array;if(y!==null){let g=y.array;x=y.version;for(let S=0,R=0;S<v;S+=3){let A=g[S+0],N=g[S+1],F=g[S+2];E[R++]=A,E[R++]=N,E[R++]=N,E[R++]=F,E[R++]=F,E[R++]=A}}else{x=m.version;for(let g=0,S=0;g<v;g+=3){let R=g+0,A=g+1,N=g+2;E[S++]=R,E[S++]=A,E[S++]=A,E[S++]=N,E[S++]=N,E[S++]=R}}_.version=x;let M=r.get(f);M&&t.remove(M),r.set(f,_)}function p(f){let y=r.get(f);if(y){let m=f.index;m!==null&&y.version<m.version&&d(f)}else d(f);return r.get(f)}function u(){for(let f in s){let y=s[f].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:p,dispose:u}}function GT(n,t,e){let i;function s(d){i=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*o),e.update(p,i,1)}function c(d,p,u){u!==0&&(n.drawElementsInstanced(i,p,r,d*o,u),e.update(p,i,u))}function h(d,p,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,u);let y=0;for(let m=0;m<u;m++)y+=p[m];e.update(y,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function VT(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ue("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function WT(n,t,e){let i=new WeakMap,s=new hn;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==d){let R=function(){g.dispose(),i.delete(a),a.removeEventListener("dispose",R)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],w=0;u===!0&&(w=1),f===!0&&(w=2),y===!0&&(w=3);let _=a.attributes.position.count*w,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*E*4*d),g=new nc(M,_,E,d);g.type=Ni,g.needsUpdate=!0;let S=w*4;for(let A=0;A<d;A++){let N=m[A],F=x[A],k=v[A],z=_*E*4*A;for(let Y=0;Y<N.count;Y++){let it=Y*S;u===!0&&(s.fromBufferAttribute(N,Y),M[z+it+0]=s.x,M[z+it+1]=s.y,M[z+it+2]=s.z,M[z+it+3]=0),f===!0&&(s.fromBufferAttribute(F,Y),M[z+it+4]=s.x,M[z+it+5]=s.y,M[z+it+6]=s.z,M[z+it+7]=0),y===!0&&(s.fromBufferAttribute(k,Y),M[z+it+8]=s.x,M[z+it+9]=s.y,M[z+it+10]=s.z,M[z+it+11]=k.itemSize===4?s.w:1)}}p={count:d,texture:g,size:new Et(_,E)},i.set(a,p),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let u=0;for(let y=0;y<c.length;y++)u+=c[y];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:r}}function $T(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,d=c.geometry,p=t.get(c,d);if(r.get(p)!==h&&(t.update(p),r.set(p,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return p}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var XT={[Ic]:"LINEAR_TONE_MAPPING",[Pc]:"REINHARD_TONE_MAPPING",[Lc]:"CINEON_TONE_MAPPING",[Lo]:"ACES_FILMIC_TONE_MAPPING",[Nc]:"AGX_TONE_MAPPING",[Oc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function qT(n,t,e,i,s,r){let o=new Rn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Se;h.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Zt([0,2,0,0,2,0],2));let d=new Va({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Kt(h,d),u=new Co(-1,1,1,-1,0,1),f=null,y=null,m=!1,x,v=null,w=[],_=!1,E=performance.now();this.setSize=function(M,g){o.setSize(M,g),a!==null&&a.setSize(M,g),l!==null&&l.setSize(M,g);for(let S=0;S<w.length;S++){let R=w[S];R.setSize&&R.setSize(M,g)}},this.setEffects=function(M){w=M,_=w.length>0&&w[0].isRenderPass===!0;let g=o.width,S=o.height;w.length>0&&a===null&&(a=new Rn(g,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(g,S,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new ur(g,S),r===!0&&(c.format=qs,c.type=No)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<w.length;A++){let N=w[A];N.setSize&&N.setSize(g,S),R&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(M,g){if(m||M.toneMapping===Xs&&w.length===0)return!1;if(v=g,g!==null){let S=g.width,R=g.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return _===!1&&M.setRenderTarget(o),x=M.toneMapping,M.toneMapping=Xs,!0},this.hasRenderPass=function(){return _},this.end=function(M){M.toneMapping=x,m=!0;let g=performance.now(),S=(g-E)/1e3;E=g;let R=o,A=a;for(let N=0;N<w.length;N++){let F=w[N];F.enabled!==!1&&(F.render(M,A,R,S),F.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(f!==M.outputColorSpace||y!==M.toneMapping){f=M.outputColorSpace,y=M.toneMapping,d.defines={},Ue.getTransfer(f)===je&&(d.defines.SRGB_TRANSFER="");let N=XT[y];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(v),M.render(p,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var my=new Li,gy=new ur(1,1),xy=new ac(1),yy=new nc,vy=new Wu,_y=new oc,Y1=[],Z1=[],J1=new Float32Array(16),K1=new Float32Array(9),j1=new Float32Array(4);function ja(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Y1[s];if(r===void 0&&(r=new Float32Array(s),Y1[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Kn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function jn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function sd(n,t){let e=Z1[t];e===void 0&&(e=new Int32Array(t),Z1[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function YT(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ZT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;n.uniform2fv(this.addr,t),jn(e,t)}}function JT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Kn(e,t))return;n.uniform3fv(this.addr,t),jn(e,t)}}function KT(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;n.uniform4fv(this.addr,t),jn(e,t)}}function jT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Kn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),jn(e,t)}else{if(Kn(e,i))return;j1.set(i),n.uniformMatrix2fv(this.addr,!1,j1),jn(e,i)}}function QT(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Kn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),jn(e,t)}else{if(Kn(e,i))return;K1.set(i),n.uniformMatrix3fv(this.addr,!1,K1),jn(e,i)}}function t2(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Kn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),jn(e,t)}else{if(Kn(e,i))return;J1.set(i),n.uniformMatrix4fv(this.addr,!1,J1),jn(e,i)}}function e2(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function n2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;n.uniform2iv(this.addr,t),jn(e,t)}}function i2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Kn(e,t))return;n.uniform3iv(this.addr,t),jn(e,t)}}function s2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;n.uniform4iv(this.addr,t),jn(e,t)}}function r2(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function o2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Kn(e,t))return;n.uniform2uiv(this.addr,t),jn(e,t)}}function a2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Kn(e,t))return;n.uniform3uiv(this.addr,t),jn(e,t)}}function l2(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Kn(e,t))return;n.uniform4uiv(this.addr,t),jn(e,t)}}function rd(n){return n.version===0&&(n.compareFunction=Pm,n.needsUpdate=!0),n}function c2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=rd(gy):r=my,e.setTexture2D(t||r,s)}function h2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||vy,s)}function u2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=rd(xy):r=_y,e.setTextureCube(t||r,s)}function f2(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||yy,s)}function d2(n){switch(n){case 5126:return YT;case 35664:return ZT;case 35665:return JT;case 35666:return KT;case 35674:return jT;case 35675:return QT;case 35676:return t2;case 5124:case 35670:return e2;case 35667:case 35671:return n2;case 35668:case 35672:return i2;case 35669:case 35673:return s2;case 5125:return r2;case 36294:return o2;case 36295:return a2;case 36296:return l2;case 35678:case 36198:case 36298:case 36306:case 35682:return c2;case 35679:case 36299:case 36307:return h2;case 35680:case 36300:case 36308:case 36293:return u2;case 36289:case 36303:case 36311:case 36292:return f2}}function p2(n,t){n.uniform1fv(this.addr,t)}function m2(n,t){let e=ja(t,this.size,2);n.uniform2fv(this.addr,e)}function g2(n,t){let e=ja(t,this.size,3);n.uniform3fv(this.addr,e)}function x2(n,t){let e=ja(t,this.size,4);n.uniform4fv(this.addr,e)}function y2(n,t){let e=ja(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function v2(n,t){let e=ja(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _2(n,t){let e=ja(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function M2(n,t){n.uniform1iv(this.addr,t)}function b2(n,t){n.uniform2iv(this.addr,t)}function S2(n,t){n.uniform3iv(this.addr,t)}function w2(n,t){n.uniform4iv(this.addr,t)}function E2(n,t){n.uniform1uiv(this.addr,t)}function T2(n,t){n.uniform2uiv(this.addr,t)}function A2(n,t){n.uniform3uiv(this.addr,t)}function R2(n,t){n.uniform4uiv(this.addr,t)}function C2(n,t,e){let i=this.cache,s=t.length,r=sd(e,s);Kn(i,r)||(n.uniform1iv(this.addr,r),jn(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=rd(gy):o=my;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function I2(n,t,e){let i=this.cache,s=t.length,r=sd(e,s);Kn(i,r)||(n.uniform1iv(this.addr,r),jn(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||vy,r[o])}function P2(n,t,e){let i=this.cache,s=t.length,r=sd(e,s);Kn(i,r)||(n.uniform1iv(this.addr,r),jn(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=rd(xy):o=_y;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function L2(n,t,e){let i=this.cache,s=t.length,r=sd(e,s);Kn(i,r)||(n.uniform1iv(this.addr,r),jn(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||yy,r[o])}function D2(n){switch(n){case 5126:return p2;case 35664:return m2;case 35665:return g2;case 35666:return x2;case 35674:return y2;case 35675:return v2;case 35676:return _2;case 5124:case 35670:return M2;case 35667:case 35671:return b2;case 35668:case 35672:return S2;case 35669:case 35673:return w2;case 5125:return E2;case 36294:return T2;case 36295:return A2;case 36296:return R2;case 35678:case 36198:case 36298:case 36306:case 35682:return C2;case 35679:case 36299:case 36307:return I2;case 35680:case 36300:case 36308:case 36293:return P2;case 36289:case 36303:case 36311:case 36292:return L2}}var $m=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=d2(e.type)}},Xm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=D2(e.type)}},qm=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},Gm=/(\w+)(\])?(\[|\.)?/g;function Q1(n,t){n.seq.push(t),n.map[t.id]=t}function N2(n,t,e){let i=n.name,s=i.length;for(Gm.lastIndex=0;;){let r=Gm.exec(i),o=Gm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Q1(e,c===void 0?new $m(a,n,t):new Xm(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new qm(a),Q1(e,d)),e=d}}}var Za=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);N2(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function ty(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var O2=37297,U2=0;function F2(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ey=new ye;function k2(n){Ue._getMatrix(ey,Ue.workingColorSpace,n);let t=`mat3( ${ey.elements.map(e=>e.toFixed(4))} )`;switch(Ue.getTransfer(n)){case Ql:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return ce("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function ny(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+F2(n.getShaderSource(t),a)}else return r}function B2(n,t){let e=k2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var z2={[Ic]:"Linear",[Pc]:"Reinhard",[Lc]:"Cineon",[Lo]:"ACESFilmic",[Nc]:"AgX",[Oc]:"Neutral",[Dc]:"Custom"};function H2(n,t){let e=z2[t];return e===void 0?(ce("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var td=new $;function G2(){Ue.getLuminanceCoefficients(td);let n=td.x.toFixed(4),t=td.y.toFixed(4),e=td.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xc).join(`
`)}function W2(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $2(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xc(n){return n!==""}function iy(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function sy(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var X2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ym(n){return n.replace(X2,q2)}function q2(n,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ym(e)}var Y2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ry(n){return n.replace(Y2,Z2)}function Z2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oy(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var J2={[Io]:"SHADOWMAP_TYPE_PCF",[$a]:"SHADOWMAP_TYPE_VSM"};function K2(n){return J2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var j2={[eo]:"ENVMAP_MODE_REFRACTION"};function Q2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":j2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var tA={[Cc]:"ENVMAP_BLENDING_MULTIPLY",[M1]:"ENVMAP_BLENDING_MIX",[b1]:"ENVMAP_BLENDING_ADD"};function eA(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":tA[n.combine]||"ENVMAP_BLENDING_NONE"}function nA(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=K2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Q2(e),d=eA(e),p=V2(e),u=W2(r),f=s.createProgram(),y,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xc).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xc).join(`
`),m.length>0&&(m+=`
`)):(y=[oy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xc).join(`
`),m=[oy(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xs?"#define TONE_MAPPING":"",e.toneMapping!==Xs?Ie.tonemapping_pars_fragment:"",e.toneMapping!==Xs?H2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,B2("linearToOutputTexel",e.outputColorSpace),G2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xc).join(`
`)),o=Ym(o),o=iy(o,e),o=sy(o,e),a=Ym(a),a=iy(a,e),a=sy(a,e),o=ry(o),a=ry(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,y=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Dm?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=x+y+o,w=x+m+a,_=ty(s,s.VERTEX_SHADER,v),E=ty(s,s.FRAGMENT_SHADER,w);s.attachShader(f,_),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(A){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",F=s.getShaderInfoLog(_)||"",k=s.getShaderInfoLog(E)||"",z=N.trim(),Y=F.trim(),it=k.trim(),j=!0,ot=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,f,_,E);else{let P=ny(s,_,"vertex"),U=ny(s,E,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+P+`
`+U)}else z!==""?ce("WebGLProgram: Program Info Log:",z):(Y===""||it==="")&&(ot=!1);ot&&(A.diagnostics={runnable:j,programLog:z,vertexShader:{log:Y,prefix:y},fragmentShader:{log:it,prefix:m}})}s.deleteShader(_),s.deleteShader(E),g=new Za(s,f),S=$2(s,f)}let g;this.getUniforms=function(){return g===void 0&&M(this),g};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,O2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U2++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=_,this.fragmentShader=E,this}var iA=0,Zm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Jm(t),e.set(t,i)),i}},Jm=class{constructor(t){this.id=iA++,this.code=t,this.usedTimes=0}};function sA(n){return n===no||n===Gc||n===Vc}function rA(n,t,e,i,s,r){let o=new ic,a=new Zm,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(g){return l.add(g),g===0?"uv":`uv${g}`}function f(g,S,R,A,N,F){let k=A.fog,z=N.geometry,Y=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?A.environment:null,it=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,j=t.get(g.envMap||Y,it),ot=p[g.type],P=i.precision;g.precision!==null&&(P=i.getMaxPrecision(g.precision),P!==g.precision&&ce("WebGLProgram.getParameters:",g.precision,"not supported, using",P,"instead."));let U=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,nt=U!==void 0?U.length:0,C=0;z.morphAttributes.position!==void 0&&(C=1),z.morphAttributes.normal!==void 0&&(C=2),z.morphAttributes.color!==void 0&&(C=3);let Z,W,J,gt;if(ot){let Ct=Zs[ot];Z=Ct.vertexShader,W=Ct.fragmentShader}else{Z=g.vertexShader,W=g.fragmentShader;let Ct=a.getVertexShaderStage(g),Bt=a.getFragmentShaderStage(g);a.update(g,Ct,Bt),J=Ct.id,gt=Bt.id}let st=n.getRenderTarget(),lt=n.state.buffers.depth.getReversed(),Tt=N.isInstancedMesh===!0,Lt=N.isBatchedMesh===!0,Dt=!!g.map,zt=!!g.matcap,re=!!j,pt=re&&j.isPMREMTexture===!0,Ot=!!g.aoMap,Nt=!!g.lightMap,qt=!!g.bumpMap&&g.wireframe===!1,kt=!!g.normalMap,ie=!!g.displacementMap,Wt=!!g.emissiveMap,ne=!!g.metalnessMap,Te=!!g.roughnessMap,Ee=g.anisotropy>0,Q=g.clearcoat>0,Ve=g.diffuseRoughness>0,be=g.dispersion>0,qe=g.retroreflectivity>0,V=g.iridescence>0,xt=g.sheen>0,ct=g.transmission>0,Mt=Ee&&!!g.anisotropyMap,D=Q&&!!g.clearcoatMap,T=Q&&!!g.clearcoatNormalMap,q=Q&&!!g.clearcoatRoughnessMap,rt=Ve&&!!g.diffuseRoughnessMap,at=V&&!!g.iridescenceMap,wt=V&&!!g.iridescenceThicknessMap,At=xt&&!!g.sheenColorMap,ut=xt&&!!g.sheenRoughnessMap,yt=!!g.specularMap,Pt=!!g.specularColorMap,$t=!!g.specularIntensityMap,X=ct&&!!g.transmissionMap,_t=ct&&!!g.thicknessMap,It=!!g.gradientMap,O=!!g.alphaMap,B=g.alphaTest>0,H=!!g.alphaHash,et=!!g.extensions,K=Xs;g.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(K=n.toneMapping);let bt=pt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,St={shaderID:ot,shaderType:g.type,shaderName:g.name,vertexShader:Z,fragmentShader:W,defines:g.defines,customVertexShaderID:J,customFragmentShaderID:gt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:P,batching:Lt,batchingColor:Lt&&N._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&N.instanceColor!==null,instancingMorph:Tt&&N.morphTexture!==null,outputColorSpace:st===null?n.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Ue.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Dt,matcap:zt,envMap:re,envMapMode:re&&j.mapping,envMapPMREM:pt,envMapMaxLod:pt?bt.length-1:null,envMapSize:pt?bt[0].width:null,aoMap:Ot,lightMap:Nt,bumpMap:qt,normalMap:kt,displacementMap:ie,emissiveMap:Wt,normalMapObjectSpace:kt&&g.normalMapType===E1,normalMapTangentSpace:kt&&g.normalMapType===qa,packedNormalMap:kt&&g.normalMapType===qa&&sA(g.normalMap.format),metalnessMap:ne,roughnessMap:Te,anisotropy:Ee,anisotropyMap:Mt,clearcoat:Q,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:q,diffuseRoughness:Ve,diffuseRoughnessMap:rt,dispersion:be,retroreflection:qe,iridescence:V,iridescenceMap:at,iridescenceThicknessMap:wt,sheen:xt,sheenColorMap:At,sheenRoughnessMap:ut,specularMap:yt,specularColorMap:Pt,specularIntensityMap:$t,transmission:ct,transmissionMap:X,thicknessMap:_t,gradientMap:It,opaque:g.transparent===!1&&g.blending===to&&g.alphaToCoverage===!1,alphaMap:O,alphaTest:B,alphaHash:H,combine:g.combine,mapUv:Dt&&u(g.map.channel),aoMapUv:Ot&&u(g.aoMap.channel),lightMapUv:Nt&&u(g.lightMap.channel),bumpMapUv:qt&&u(g.bumpMap.channel),normalMapUv:kt&&u(g.normalMap.channel),displacementMapUv:ie&&u(g.displacementMap.channel),emissiveMapUv:Wt&&u(g.emissiveMap.channel),metalnessMapUv:ne&&u(g.metalnessMap.channel),roughnessMapUv:Te&&u(g.roughnessMap.channel),anisotropyMapUv:Mt&&u(g.anisotropyMap.channel),clearcoatMapUv:D&&u(g.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&u(g.diffuseRoughnessMap.channel),iridescenceMapUv:at&&u(g.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(g.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(g.sheenColorMap.channel),sheenRoughnessMapUv:ut&&u(g.sheenRoughnessMap.channel),specularMapUv:yt&&u(g.specularMap.channel),specularColorMapUv:Pt&&u(g.specularColorMap.channel),specularIntensityMapUv:$t&&u(g.specularIntensityMap.channel),transmissionMapUv:X&&u(g.transmissionMap.channel),thicknessMapUv:_t&&u(g.thicknessMap.channel),alphaMapUv:O&&u(g.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(kt||Ee),vertexNormals:!!z.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!z.attributes.uv&&(Dt||O),fog:!!k,useFog:g.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||z.attributes.normal===void 0&&kt===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:C,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ct=>Ct.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Dt&&g.map.isVideoTexture===!0&&Ue.getTransfer(g.map.colorSpace)===je,decodeVideoTextureEmissive:Wt&&g.emissiveMap.isVideoTexture===!0&&Ue.getTransfer(g.emissiveMap.colorSpace)===je,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Je,flipSided:g.side===Pn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:et&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(et&&g.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return St.vertexUv1s=l.has(1),St.vertexUv2s=l.has(2),St.vertexUv3s=l.has(3),l.clear(),St}function y(g){let S=[];if(g.shaderID?S.push(g.shaderID):(S.push(g.customVertexShaderID),S.push(g.customFragmentShaderID)),g.defines!==void 0)for(let R in g.defines)S.push(R),S.push(g.defines[R]);return g.isRawShaderMaterial===!1&&(m(S,g),x(S,g)),S.push(g.customProgramCacheKey),S.join()}function m(g,S){g.push(S.precision),g.push(S.outputColorSpace),g.push(S.envMapMode),g.push(S.envMapPMREM),g.push(S.envMapMaxLod),g.push(S.envMapSize),g.push(S.mapUv),g.push(S.alphaMapUv),g.push(S.lightMapUv),g.push(S.aoMapUv),g.push(S.bumpMapUv),g.push(S.normalMapUv),g.push(S.displacementMapUv),g.push(S.emissiveMapUv),g.push(S.metalnessMapUv),g.push(S.roughnessMapUv),g.push(S.anisotropyMapUv),g.push(S.clearcoatMapUv),g.push(S.clearcoatNormalMapUv),g.push(S.clearcoatRoughnessMapUv),g.push(S.diffuseRoughnessMapUv),g.push(S.iridescenceMapUv),g.push(S.iridescenceThicknessMapUv),g.push(S.sheenColorMapUv),g.push(S.sheenRoughnessMapUv),g.push(S.specularMapUv),g.push(S.specularColorMapUv),g.push(S.specularIntensityMapUv),g.push(S.transmissionMapUv),g.push(S.thicknessMapUv),g.push(S.combine),g.push(S.fogExp2),g.push(S.sizeAttenuation),g.push(S.morphTargetsCount),g.push(S.numSunLights),g.push(S.numDirLights),g.push(S.numPointLights),g.push(S.numSpotLights),g.push(S.numSpotLightMaps),g.push(S.numHemiLights),g.push(S.numRectAreaLights),g.push(S.numSunLightShadows),g.push(S.numDirLightShadows),g.push(S.numPointLightShadows),g.push(S.numSpotLightShadows),g.push(S.numSpotLightShadowsWithMaps),g.push(S.numLightProbeGrids),g.push(S.shadowMapType),g.push(S.toneMapping),g.push(S.numClippingPlanes),g.push(S.numClipIntersection),g.push(S.depthPacking)}function x(g,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),g.push(o.mask)}function v(g){let S=p[g.type],R;if(S){let A=Zs[S];R=xr.clone(A.uniforms)}else R=g.uniforms;return R}function w(g,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new nA(n,S,g,s),c.push(R),h.set(S,R)),R}function _(g){if(--g.usedTimes===0){let S=c.indexOf(g);c[S]=c[c.length-1],c.pop(),h.delete(g.cacheKey),g.destroy()}}function E(g){a.remove(g)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:y,getUniforms:v,acquireProgram:w,releaseProgram:_,releaseShaderCache:E,programs:c,dispose:M}}function oA(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function aA(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function ay(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ly(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(p){let u=0;return p.isInstancedMesh&&(u+=2),p.isSkinnedMesh&&(u+=1),u}function a(p,u,f,y,m,x){let v=n[t];return v===void 0?(v={id:p.id,object:p,geometry:u,material:f,materialVariant:o(p),groupOrder:y,renderOrder:p.renderOrder,z:m,group:x},n[t]=v):(v.id=p.id,v.object=p,v.geometry=u,v.material=f,v.materialVariant=o(p),v.groupOrder=y,v.renderOrder=p.renderOrder,v.z=m,v.group=x),t++,v}function l(p,u,f,y,m,x,v){v.reversedDepth===!0&&(m=-m);let w=a(p,u,f,y,m,x);f.transmission>0?i.push(w):f.transparent===!0?s.push(w):e.push(w)}function c(p,u,f,y,m,x){let v=a(p,u,f,y,m,x);f.transmission>0?i.unshift(v):f.transparent===!0?s.unshift(v):e.unshift(v)}function h(p,u){e.length>1&&e.sort(p||aA),i.length>1&&i.sort(u||ay),s.length>1&&s.sort(u||ay)}function d(){for(let p=t,u=n.length;p<u;p++){let f=n[p];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function lA(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new ly,n.set(i,[o])):s>=r.length?(o=new ly,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function cA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new $,color:new Rt};break;case"SpotLight":e={position:new $,direction:new $,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new $,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new $,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new $,halfWidth:new $,halfHeight:new $};break}return n[t.id]=e,e}}}function hA(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var uA=0;function fA(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function dA(n){let t=new cA,e=hA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Ze,o=new Ze;function a(c){let h=0,d=0,p=0,u=0,f=0,y=0,m=0,x=0,v=0,w=0,_=0,E=0,M=0,g=0,S=0,R=0;c.sort(fA);for(let N=0,F=c.length;N<F;N++){let k=c[N],z=k.color,Y=k.intensity,it=k.distance,j=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===no?j=k.shadow.map.texture:j=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=z.r*Y,d+=z.g*Y,p+=z.b*Y;else if(k.isSunLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let P=k.shadow,U=e.get(k);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),i.sunShadow[f]=U,i.sunShadowMap[f]=j;let nt=P.getViewportCount();for(let C=0;C<nt;C++)i.sunShadowMatrix[y+C]=P.getMatrix(C),i.sunShadowCascade[y+C]=P._cascadeData[C];y+=nt,f++}i.sun[u]=ot,u++}else if(k.isDirectionalLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let P=k.shadow,U=e.get(k);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize=P.mapSize,i.directionalShadow[m]=U,i.directionalShadowMap[m]=j,i.directionalShadowMatrix[m]=k.shadow.matrix,E++}i.directional[m]=ot,m++}else if(k.isSpotLight){let ot=t.get(k);ot.position.setFromMatrixPosition(k.matrixWorld),ot.color.copy(z).multiplyScalar(Y),ot.distance=it,ot.coneCos=Math.cos(k.angle),ot.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ot.decay=k.decay,i.spot[v]=ot;let P=k.shadow;if(k.map&&(i.spotLightMap[S]=k.map,S++,P.updateMatrices(k),k.castShadow&&R++),i.spotLightMatrix[v]=P.matrix,k.castShadow){let U=e.get(k);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize=P.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=j,g++}v++}else if(k.isRectAreaLight){let ot=t.get(k);ot.color.copy(z).multiplyScalar(Y),ot.halfWidth.set(k.width*.5,0,0),ot.halfHeight.set(0,k.height*.5,0),i.rectArea[w]=ot,w++}else if(k.isPointLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),ot.distance=k.distance,ot.decay=k.decay,k.castShadow){let P=k.shadow,U=e.get(k);U.shadowIntensity=P.intensity,U.shadowBias=P.bias,U.shadowNormalBias=P.normalBias,U.shadowRadius=P.radius,U.shadowMapSize=P.mapSize,U.shadowCameraNear=P.camera.near,U.shadowCameraFar=P.camera.far,i.pointShadow[x]=U,i.pointShadowMap[x]=j,i.pointShadowMatrix[x]=k.shadow.matrix,M++}i.point[x]=ot,x++}else if(k.isHemisphereLight){let ot=t.get(k);ot.skyColor.copy(k.color).multiplyScalar(Y),ot.groundColor.copy(k.groundColor).multiplyScalar(Y),i.hemi[_]=ot,_++}}w>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Xt.LTC_FLOAT_1,i.rectAreaLTC2=Xt.LTC_FLOAT_2):(i.rectAreaLTC1=Xt.LTC_HALF_1,i.rectAreaLTC2=Xt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=p;let A=i.hash;(A.sunLength!==u||A.directionalLength!==m||A.pointLength!==x||A.spotLength!==v||A.rectAreaLength!==w||A.hemiLength!==_||A.numSunShadows!==f||A.numDirectionalShadows!==E||A.numPointShadows!==M||A.numSpotShadows!==g||A.numSpotMaps!==S)&&(i.sun.length=u,i.directional.length=m,i.spot.length=v,i.rectArea.length=w,i.point.length=x,i.hemi.length=_,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,A.sunLength=u,A.directionalLength=m,A.pointLength=x,A.spotLength=v,A.rectAreaLength=w,A.hemiLength=_,A.numSunShadows=f,A.numDirectionalShadows=E,A.numPointShadows=M,A.numSpotShadows=g,A.numSpotMaps=S,i.version=uA++)}function l(c,h){let d=0,p=0,u=0,f=0,y=0,m=0,x=h.matrixWorldInverse;for(let v=0,w=c.length;v<w;v++){let _=c[v];if(_.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),d++}else if(_.isDirectionalLight){let E=i.directional[p];E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),p++}else if(_.isSpotLight){let E=i.spot[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),E.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(x),f++}else if(_.isRectAreaLight){let E=i.rectArea[y];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),o.identity(),r.copy(_.matrixWorld),r.premultiply(x),o.extractRotation(r),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),y++}else if(_.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(x),u++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(x),m++}}}return{setup:a,setupView:l,state:i}}function cy(n){let t=new dA(n),e=[],i=[],s=[];function r(d){h.camera=d,e.length=0,i.length=0,s.length=0}function o(d){d.isLightProbeGrid?s.push(d):e.push(d)}function a(d){i.push(d)}function l(){t.setup(e),s.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function pA(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new cy(n),t.set(s,[a])):r>=o.length?(a=new cy(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var mA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gA=`uniform sampler2D shadow_pass;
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
}`,xA=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],yA=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],hy=new Ze,$c=new $,Vm=new $;function vA(n,t,e){let i=new $r,s=new Et,r=new Et,o=new hn,a=new tf,l=new ef,c={},h=e.maxTextureSize,d={[Qr]:Pn,[Pn]:Qr,[Je]:Je},p=new ii({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:mA,fragmentShader:gA}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let f=new Se;f.setAttribute("position",new ln(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Kt(f,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Io;let x=this.type;this.render=function(M,g,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===n1&&(ce("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Io);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),N=n.getActiveMipmapLevel(),F=n.state;F.setBlending(dr),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let k=x!==this.type;k&&g.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(Y=>Y.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,Y=M.length;z<Y;z++){let it=M[z],j=it.shadow;if(j===void 0){ce("WebGLShadowMap:",it,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ot=j.getFrameExtents();s.multiply(ot),r.copy(j.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,j.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,j.mapSize.y=r.y));let P=n.state.buffers.depth.getReversed();if(j.camera._reversedDepth=P,j.map===null||k===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===$a){if(it.isPointLight){ce("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new Rn(s.x,s.y,{format:no,type:Jn,minFilter:Pi,magFilter:Pi,generateMipmaps:!1}),j.map.texture.name=it.name+".shadowMap",j.map.depthTexture=new ur(s.x,s.y,Ni),j.map.depthTexture.name=it.name+".shadowMapDepth",j.map.depthTexture.format=Gs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=wn,j.map.depthTexture.magFilter=wn}else it.isPointLight?(j.map=new qc(s.x),j.map.depthTexture=new ac(s.x,Es)):(j.map=new Rn(s.x,s.y),j.map.depthTexture=new ur(s.x,s.y,Es)),j.map.depthTexture.name=it.name+".shadowMap",j.map.depthTexture.format=Gs,this.type===Io?(j.map.depthTexture.compareFunction=P?Im:Cm,j.map.depthTexture.minFilter=Pi,j.map.depthTexture.magFilter=Pi):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=wn,j.map.depthTexture.magFilter=wn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let U=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();it.isPointLight!==!0&&j.updateMatrices(it,S);let nt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:S.layers;for(let C=0;C<U;C++){let Z=j.getCamera(C);if(it.isPointLight){let W=j.camera,J=j.matrix,gt=it.distance||W.far;gt!==W.far&&(W.far=gt,W.updateProjectionMatrix()),$c.setFromMatrixPosition(it.matrixWorld),W.position.copy($c),Vm.copy(W.position),Vm.add(xA[C]),W.up.copy(yA[C]),W.lookAt(Vm),W.updateMatrixWorld(),J.makeTranslation(-$c.x,-$c.y,-$c.z),hy.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),j._frustum.setFromProjectionMatrix(hy,W.coordinateSystem,W.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)n.setRenderTarget(j.map,C),n.clear();else{C===0&&(n.setRenderTarget(j.map),n.clear());let W=j.getViewport(C);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),F.viewport(o)}i=j.getFrustum(C),_(g,S,Z,it,nt,this.type)}j.isPointLightShadow!==!0&&this.type===$a&&v(j,S),j.needsUpdate=!1}x=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,N)};function v(M,g){let S=t.update(y);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Rn(s.x,s.y,{format:no,type:Jn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),p.uniforms.shadow_pass.value=M.map.depthTexture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(g,null,S,p,y,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(g,null,S,u,y,null)}function w(M,g,S,R){let A=null,N=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(N!==void 0)A=N;else if(A=S.isPointLight===!0?l:a,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let F=A.uuid,k=g.uuid,z=c[F];z===void 0&&(z={},c[F]=z);let Y=z[k];Y===void 0&&(Y=A.clone(),z[k]=Y,g.addEventListener("dispose",E)),A=Y}if(A.visible=g.visible,A.wireframe=g.wireframe,R===$a?A.side=g.shadowSide!==null?g.shadowSide:g.side:A.side=g.shadowSide!==null?g.shadowSide:d[g.side],A.alphaMap=g.alphaMap,A.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,A.map=g.map,A.clipShadows=g.clipShadows,A.clippingPlanes=g.clippingPlanes,A.clipIntersection=g.clipIntersection,A.displacementMap=g.displacementMap,A.displacementScale=g.displacementScale,A.displacementBias=g.displacementBias,A.wireframeLinewidth=g.wireframeLinewidth,A.linewidth=g.linewidth,S.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let F=n.properties.get(A);F.light=S}return A}function _(M,g,S,R,A,N){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&N===$a)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let z=t.update(M),Y=M.material;if(Array.isArray(Y)){let it=z.groups;for(let j=0,ot=it.length;j<ot;j++){let P=it[j],U=Y[P.materialIndex];if(U&&U.visible){let nt=w(M,U,R,N);M.onBeforeShadow(n,M,g,S,z,nt,P),n.renderBufferDirect(S,null,z,nt,M,P),M.onAfterShadow(n,M,g,S,z,nt,P)}}}else if(Y.visible){let it=w(M,Y,R,N);M.onBeforeShadow(n,M,g,S,z,it,null),n.renderBufferDirect(S,null,z,it,M,null),M.onAfterShadow(n,M,g,S,z,it,null)}}let k=M.children;for(let z=0,Y=k.length;z<Y;z++)_(k[z],g,S,R,A,N)}function E(M){M.target.removeEventListener("dispose",E);for(let S in c){let R=c[S],A=M.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function _A(n,t){function e(){let X=!1,_t=new hn,It=null,O=new hn(0,0,0,0);return{setMask:function(B){It!==B&&!X&&(n.colorMask(B,B,B,B),It=B)},setLocked:function(B){X=B},setClear:function(B,H,et,K,bt){bt===!0&&(B*=K,H*=K,et*=K),_t.set(B,H,et,K),O.equals(_t)===!1&&(n.clearColor(B,H,et,K),O.copy(_t))},reset:function(){X=!1,It=null,O.set(-1,0,0,0)}}}function i(){let X=!1,_t=!1,It=null,O=null,B=null;return{setReversed:function(H){if(_t!==H){let et=t.get("EXT_clip_control");H?et.clipControlEXT(et.LOWER_LEFT_EXT,et.ZERO_TO_ONE_EXT):et.clipControlEXT(et.LOWER_LEFT_EXT,et.NEGATIVE_ONE_TO_ONE_EXT),_t=H;let K=B;B=null,this.setClear(K)}},getReversed:function(){return _t},setTest:function(H){H?lt(n.DEPTH_TEST):Tt(n.DEPTH_TEST)},setMask:function(H){It!==H&&!X&&(n.depthMask(H),It=H)},setFunc:function(H){if(_t&&(H=O1[H]),O!==H){switch(H){case Du:n.depthFunc(n.NEVER);break;case Nu:n.depthFunc(n.ALWAYS);break;case Ou:n.depthFunc(n.LESS);break;case Ia:n.depthFunc(n.LEQUAL);break;case Uu:n.depthFunc(n.EQUAL);break;case Fu:n.depthFunc(n.GEQUAL);break;case ku:n.depthFunc(n.GREATER);break;case Bu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}O=H}},setLocked:function(H){X=H},setClear:function(H){B!==H&&(B=H,_t&&(H=1-H),n.clearDepth(H))},reset:function(){X=!1,It=null,O=null,B=null,_t=!1}}}function s(){let X=!1,_t=null,It=null,O=null,B=null,H=null,et=null,K=null,bt=null;return{setTest:function(St){X||(St?lt(n.STENCIL_TEST):Tt(n.STENCIL_TEST))},setMask:function(St){_t!==St&&!X&&(n.stencilMask(St),_t=St)},setFunc:function(St,Ct,Bt){(It!==St||O!==Ct||B!==Bt)&&(n.stencilFunc(St,Ct,Bt),It=St,O=Ct,B=Bt)},setOp:function(St,Ct,Bt){(H!==St||et!==Ct||K!==Bt)&&(n.stencilOp(St,Ct,Bt),H=St,et=Ct,K=Bt)},setLocked:function(St){X=St},setClear:function(St){bt!==St&&(n.clearStencil(St),bt=St)},reset:function(){X=!1,_t=null,It=null,O=null,B=null,H=null,et=null,K=null,bt=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},d={},p={},u=new WeakMap,f=[],y=null,m=!1,x=null,v=null,w=null,_=null,E=null,M=null,g=null,S=new Rt(0,0,0),R=0,A=!1,N=null,F=null,k=null,z=null,Y=null,it=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ot=0,P=n.getParameter(n.VERSION);P.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(P)[1]),j=ot>=1):P.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),j=ot>=2);let U=null,nt={},C=n.getParameter(n.SCISSOR_BOX),Z=n.getParameter(n.VIEWPORT),W=new hn().fromArray(C),J=new hn().fromArray(Z);function gt(X,_t,It,O){let B=new Uint8Array(4),H=n.createTexture();n.bindTexture(X,H),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let et=0;et<It;et++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(_t,0,n.RGBA,1,1,O,0,n.RGBA,n.UNSIGNED_BYTE,B):n.texImage2D(_t+et,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,B);return H}let st={};st[n.TEXTURE_2D]=gt(n.TEXTURE_2D,n.TEXTURE_2D,1),st[n.TEXTURE_CUBE_MAP]=gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[n.TEXTURE_2D_ARRAY]=gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),st[n.TEXTURE_3D]=gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),lt(n.DEPTH_TEST),o.setFunc(Ia),kt(!1),ie(gm),lt(n.CULL_FACE),Nt(dr);function lt(X){h[X]!==!0&&(n.enable(X),h[X]=!0)}function Tt(X){h[X]!==!1&&(n.disable(X),h[X]=!1)}function Lt(X,_t){return X===n.FRAMEBUFFER?p[n.DRAW_FRAMEBUFFER]===_t&&p[n.READ_FRAMEBUFFER]===_t?!1:(n.bindFramebuffer(n.FRAMEBUFFER,_t),p[n.DRAW_FRAMEBUFFER]=_t,p[n.READ_FRAMEBUFFER]=_t,!0):p[X]===_t?!1:(n.bindFramebuffer(X,_t),p[X]=_t,!0)}function Dt(X){return X===n.FRAMEBUFFER&&(X=n.DRAW_FRAMEBUFFER),p[X]||null}function zt(X,_t){let It=f,O=!1;if(X){It=u.get(_t),It===void 0&&(It=[],u.set(_t,It));let B=X.textures;if(It.length!==B.length||It[0]!==n.COLOR_ATTACHMENT0){for(let H=0,et=B.length;H<et;H++)It[H]=n.COLOR_ATTACHMENT0+H;It.length=B.length,O=!0}}else It[0]!==n.BACK&&(It[0]=n.BACK,O=!0);O&&n.drawBuffers(It)}function re(X){return y!==X?(n.useProgram(X),y=X,!0):!1}let pt={[Po]:n.FUNC_ADD,[s1]:n.FUNC_SUBTRACT,[r1]:n.FUNC_REVERSE_SUBTRACT};pt[o1]=n.MIN,pt[a1]=n.MAX;let Ot={[l1]:n.ZERO,[c1]:n.ONE,[h1]:n.SRC_COLOR,[vm]:n.SRC_ALPHA,[g1]:n.SRC_ALPHA_SATURATE,[p1]:n.DST_COLOR,[f1]:n.DST_ALPHA,[u1]:n.ONE_MINUS_SRC_COLOR,[_m]:n.ONE_MINUS_SRC_ALPHA,[m1]:n.ONE_MINUS_DST_COLOR,[d1]:n.ONE_MINUS_DST_ALPHA,[x1]:n.CONSTANT_COLOR,[y1]:n.ONE_MINUS_CONSTANT_COLOR,[v1]:n.CONSTANT_ALPHA,[_1]:n.ONE_MINUS_CONSTANT_ALPHA};function Nt(X,_t,It,O,B,H,et,K,bt,St){if(X===dr){m===!0&&(Tt(n.BLEND),m=!1);return}if(m===!1&&(lt(n.BLEND),m=!0),X!==i1){if(X!==x||St!==A){if((v!==Po||E!==Po)&&(n.blendEquation(n.FUNC_ADD),v=Po,E=Po),St)switch(X){case to:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFunc(n.ONE,n.ONE);break;case xm:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ym:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ue("WebGLState: Invalid blending: ",X);break}else switch(X){case to:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zn:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case xm:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ym:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",X);break}w=null,_=null,M=null,g=null,S.set(0,0,0),R=0,x=X,A=St}return}B=B||_t,H=H||It,et=et||O,(_t!==v||B!==E)&&(n.blendEquationSeparate(pt[_t],pt[B]),v=_t,E=B),(It!==w||O!==_||H!==M||et!==g)&&(n.blendFuncSeparate(Ot[It],Ot[O],Ot[H],Ot[et]),w=It,_=O,M=H,g=et),(K.equals(S)===!1||bt!==R)&&(n.blendColor(K.r,K.g,K.b,bt),S.copy(K),R=bt),x=X,A=!1}function qt(X,_t){X.side===Je?Tt(n.CULL_FACE):lt(n.CULL_FACE);let It=X.side===Pn;_t&&(It=!It),kt(It),X.blending===to&&X.transparent===!1?Nt(dr):Nt(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let O=X.stencilWrite;a.setTest(O),O&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),ne(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?lt(n.SAMPLE_ALPHA_TO_COVERAGE):Tt(n.SAMPLE_ALPHA_TO_COVERAGE)}function kt(X){N!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),N=X)}function ie(X){X!==t1?(lt(n.CULL_FACE),X!==F&&(X===gm?n.cullFace(n.BACK):X===e1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Tt(n.CULL_FACE),F=X}function Wt(X){X!==k&&(j&&n.lineWidth(X),k=X)}function ne(X,_t,It){X?(lt(n.POLYGON_OFFSET_FILL),(z!==_t||Y!==It)&&(z=_t,Y=It,o.getReversed()&&(_t=-_t,It=-It),n.polygonOffset(_t,It))):Tt(n.POLYGON_OFFSET_FILL)}function Te(X){X?lt(n.SCISSOR_TEST):Tt(n.SCISSOR_TEST)}function Ee(X){X===void 0&&(X=n.TEXTURE0+it-1),U!==X&&(n.activeTexture(X),U=X)}function Q(X,_t,It){It===void 0&&(U===null?It=n.TEXTURE0+it-1:It=U);let O=nt[It];O===void 0&&(O={type:void 0,texture:void 0},nt[It]=O),(O.type!==X||O.texture!==_t)&&(U!==It&&(n.activeTexture(It),U=It),n.bindTexture(X,_t||st[X]),O.type=X,O.texture=_t)}function Ve(){let X=nt[U];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function be(){try{n.compressedTexImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function qe(){try{n.compressedTexImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function V(){try{n.texSubImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function xt(){try{n.texSubImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function ct(){try{n.compressedTexSubImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function Mt(){try{n.compressedTexSubImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function D(){try{n.texStorage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function T(){try{n.texStorage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function q(){try{n.texImage2D(...arguments)}catch(X){ue("WebGLState:",X)}}function rt(){try{n.texImage3D(...arguments)}catch(X){ue("WebGLState:",X)}}function at(X){return d[X]!==void 0?d[X]:n.getParameter(X)}function wt(X,_t){d[X]!==_t&&(n.pixelStorei(X,_t),d[X]=_t)}function At(X){W.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),W.copy(X))}function ut(X){J.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),J.copy(X))}function yt(X,_t){let It=c.get(_t);It===void 0&&(It=new WeakMap,c.set(_t,It));let O=It.get(X);O===void 0&&(O=n.getUniformBlockIndex(_t,X.name),n.uniformBlockBinding(_t,O,O),It.set(X,O))}function Pt(X,_t,It){let B=c.get(_t).get(X);l[B]!==It&&(n.bindBufferBase(n.UNIFORM_BUFFER,B,It),l[B]=It)}function $t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},U=null,nt={},p={},l={},u=new WeakMap,f=[],y=null,m=!1,x=null,v=null,w=null,_=null,E=null,M=null,g=null,S=new Rt(0,0,0),R=0,A=!1,N=null,F=null,k=null,z=null,Y=null,W.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:lt,disable:Tt,bindFramebuffer:Lt,getBoundFramebuffer:Dt,drawBuffers:zt,useProgram:re,setBlending:Nt,setMaterial:qt,setFlipSided:kt,setCullFace:ie,setLineWidth:Wt,setPolygonOffset:ne,setScissorTest:Te,activeTexture:Ee,bindTexture:Q,unbindTexture:Ve,compressedTexImage2D:be,compressedTexImage3D:qe,texImage2D:q,texImage3D:rt,pixelStorei:wt,getParameter:at,updateUBOMapping:yt,uniformBlockBinding:Pt,texStorage2D:D,texStorage3D:T,texSubImage2D:V,texSubImage3D:xt,compressedTexSubImage2D:ct,compressedTexSubImage3D:Mt,scissor:At,viewport:ut,reset:$t}}function MA(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,h=new WeakMap,d=new Set,p,u=new WeakMap,f=new Set,y=new FinalizationRegistry(D=>f.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(D,T){return m?new OffscreenCanvas(D,T):tc("canvas")}function v(D,T,q){let rt=1,at=Mt(D);if((at.width>q||at.height>q)&&(rt=q/Math.max(at.width,at.height)),rt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let wt=Math.floor(rt*at.width),At=Math.floor(rt*at.height);p===void 0&&(p=x(wt,At));let ut=T?x(wt,At):p;return ut.width=wt,ut.height=At,ut.getContext("2d").drawImage(D,0,0,wt,At),ce("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+wt+"x"+At+")."),ut}else return"data"in D&&ce("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function w(D){return D.type===Ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function _(D){n.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,T,q,rt,at,wt=!1){if(D!==null){if(n[D]!==void 0)return n[D];ce("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let At;rt&&(At=t.get("EXT_texture_norm16"),At||ce("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ut=T;if(T===n.RED&&(q===n.FLOAT&&(ut=n.R32F),q===n.HALF_FLOAT&&(ut=n.R16F),q===n.UNSIGNED_BYTE&&(ut=n.R8),q===n.UNSIGNED_SHORT&&At&&(ut=At.R16_EXT),q===n.SHORT&&At&&(ut=At.R16_SNORM_EXT)),T===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ut=n.R8UI),q===n.UNSIGNED_SHORT&&(ut=n.R16UI),q===n.UNSIGNED_INT&&(ut=n.R32UI),q===n.BYTE&&(ut=n.R8I),q===n.SHORT&&(ut=n.R16I),q===n.INT&&(ut=n.R32I)),T===n.RG&&(q===n.FLOAT&&(ut=n.RG32F),q===n.HALF_FLOAT&&(ut=n.RG16F),q===n.UNSIGNED_BYTE&&(ut=n.RG8),q===n.UNSIGNED_SHORT&&At&&(ut=At.RG16_EXT),q===n.SHORT&&At&&(ut=At.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ut=n.RG8UI),q===n.UNSIGNED_SHORT&&(ut=n.RG16UI),q===n.UNSIGNED_INT&&(ut=n.RG32UI),q===n.BYTE&&(ut=n.RG8I),q===n.SHORT&&(ut=n.RG16I),q===n.INT&&(ut=n.RG32I)),T===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ut=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ut=n.RGB16UI),q===n.UNSIGNED_INT&&(ut=n.RGB32UI),q===n.BYTE&&(ut=n.RGB8I),q===n.SHORT&&(ut=n.RGB16I),q===n.INT&&(ut=n.RGB32I)),T===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ut=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ut=n.RGBA16UI),q===n.UNSIGNED_INT&&(ut=n.RGBA32UI),q===n.BYTE&&(ut=n.RGBA8I),q===n.SHORT&&(ut=n.RGBA16I),q===n.INT&&(ut=n.RGBA32I)),T===n.RGB&&(q===n.UNSIGNED_SHORT&&At&&(ut=At.RGB16_EXT),q===n.SHORT&&At&&(ut=At.RGB16_SNORM_EXT),q===n.UNSIGNED_INT_5_9_9_9_REV&&(ut=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(ut=n.R11F_G11F_B10F)),T===n.RGBA){let yt=wt?Ql:Ue.getTransfer(at);q===n.FLOAT&&(ut=n.RGBA32F),q===n.HALF_FLOAT&&(ut=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ut=yt===je?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT&&At&&(ut=At.RGBA16_EXT),q===n.SHORT&&At&&(ut=At.RGBA16_SNORM_EXT),q===n.UNSIGNED_SHORT_4_4_4_4&&(ut=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ut=n.RGB5_A1)}return(ut===n.R16F||ut===n.R32F||ut===n.RG16F||ut===n.RG32F||ut===n.RGBA16F||ut===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function g(D,T){let q;return D?T===null||T===Es||T===No?q=n.DEPTH24_STENCIL8:T===Ni?q=n.DEPTH32F_STENCIL8:T===Xa&&(q=n.DEPTH24_STENCIL8,ce("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Es||T===No?q=n.DEPTH_COMPONENT24:T===Ni?q=n.DEPTH_COMPONENT32F:T===Xa&&(q=n.DEPTH_COMPONENT16),q}function S(D,T){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==wn&&D.minFilter!==Pi?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function R(D){let T=new WeakRef(D);i.get(D).__ref=T,f.add(T),y.register(D,T,T)}function A(D){let T=i.get(D).__ref;T!==void 0&&(f.delete(T),y.unregister(T))}function N(D){k(D.target)}function F(D){z(D.target)}function k(D){D.removeEventListener("dispose",N),A(D),it(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function z(D){D.removeEventListener("dispose",F),A(D),ot(D)}function Y(){for(let D of f){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?z(T):k(T))}f.clear(),d.clear()}function it(D){let T=i.get(D);if(T.__webglInit===void 0)return;let q=D.source,rt=u.get(q);if(rt){let at=rt[T.__cacheKey];at.usedTimes--,at.usedTimes===0&&j(D),Object.keys(rt).length===0&&u.delete(q)}i.remove(D)}function j(D){let T=i.get(D);n.deleteTexture(T.__webglTexture);let q=D.source,rt=u.get(q);delete rt[T.__cacheKey],o.memory.textures--}function ot(D){let T=i.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let q=D.depthTexture;if(q&&q.renderTarget===D&&k(q),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(T.__webglFramebuffer[at]))for(let wt=0;wt<T.__webglFramebuffer[at].length;wt++)n.deleteFramebuffer(T.__webglFramebuffer[at][wt]);else n.deleteFramebuffer(T.__webglFramebuffer[at]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[at])}else{if(Array.isArray(T.__webglFramebuffer))for(let at=0;at<T.__webglFramebuffer.length;at++)n.deleteFramebuffer(T.__webglFramebuffer[at]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let at=0;at<T.__webglColorRenderbuffer.length;at++)T.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[at]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let rt=D.textures;for(let at=0,wt=rt.length;at<wt;at++){let At=i.get(rt[at]);At.__webglTexture&&(n.deleteTexture(At.__webglTexture),o.memory.textures--),i.remove(rt[at])}i.remove(D)}let P=0;function U(){P=0}function nt(){return P}function C(D){P=D}function Z(){let D=P;return D>=s.maxTextures&&ce("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,D}function W(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function J(D,T){let q=i.get(D);if(D.isVideoTexture&&xt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&q.__version!==D.version){let rt=D.image;if(rt===null)ce("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)ce("WebGLRenderer: Texture marked for update but image is incomplete");else{Nt(q,D,T);return}}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+T)}function gt(D,T){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Nt(q,D,T);return}else D.isExternalTexture&&(q.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+T)}function st(D,T){let q=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&q.__version!==D.version){Nt(q,D,T);return}e.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+T)}function lt(D,T){let q=i.get(D);if(D.version>0&&q.__version!==D.version){qt(q,D,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+T)}let Tt={[Vr]:n.REPEAT,[zs]:n.CLAMP_TO_EDGE,[zu]:n.MIRRORED_REPEAT},Lt={[wn]:n.NEAREST,[pf]:n.NEAREST_MIPMAP_NEAREST,[bm]:n.NEAREST_MIPMAP_LINEAR,[Pi]:n.LINEAR,[S1]:n.LINEAR_MIPMAP_NEAREST,[Do]:n.LINEAR_MIPMAP_LINEAR},Dt={[A1]:n.NEVER,[Pm]:n.ALWAYS,[R1]:n.LESS,[Cm]:n.LEQUAL,[C1]:n.EQUAL,[Im]:n.GEQUAL,[I1]:n.GREATER,[P1]:n.NOTEQUAL};function zt(D,T){let q=T.magFilter,rt=T.minFilter;if(T.type===Ni&&T.format!==Gs&&T.format!==qs&&t.has("OES_texture_float_linear")===!1&&((q!==wn||rt!==wn&&rt!==pf)&&cs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=wn,rt=rt!==wn&&rt!==Pi&&T.mipmaps.length>0?pf:wn),n.texParameteri(D,n.TEXTURE_WRAP_S,Tt[T.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,Tt[T.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,Tt[T.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Lt[q]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Lt[rt]),T.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,Dt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wn||T.minFilter!==bm&&T.minFilter!==Do||T.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function re(D,T){let q=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",N),R(T));let rt=T.source,at=u.get(rt);at===void 0&&(at={},u.set(rt,at));let wt=W(T);if(wt!==D.__cacheKey){at[wt]===void 0&&(at[wt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),at[wt].usedTimes++;let At=at[D.__cacheKey];At!==void 0&&(at[D.__cacheKey].usedTimes--,At.usedTimes===0&&j(T)),D.__cacheKey=wt,D.__webglTexture=at[wt].texture}return q}function pt(D,T,q){return Math.floor(Math.floor(D/q)/T)}function Ot(D,T,q,rt){let wt=D.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,q,rt,T.data);else{wt.sort(($t,X)=>$t.start-X.start);let At=0;for(let $t=1;$t<wt.length;$t++){let X=wt[At],_t=wt[$t],It=X.start+X.count,O=pt(_t.start,T.width,4),B=pt(X.start,T.width,4);_t.start<=It+1&&O===B&&pt(_t.start+_t.count-1,T.width,4)===O?X.count=Math.max(X.count,_t.start+_t.count-X.start):(++At,wt[At]=_t)}wt.length=At+1;let ut=e.getParameter(n.UNPACK_ROW_LENGTH),yt=e.getParameter(n.UNPACK_SKIP_PIXELS),Pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let $t=0,X=wt.length;$t<X;$t++){let _t=wt[$t],It=Math.floor(_t.start/4),O=Math.ceil(_t.count/4),B=It%T.width,H=Math.floor(It/T.width),et=O,K=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,B),e.pixelStorei(n.UNPACK_SKIP_ROWS,H),e.texSubImage2D(n.TEXTURE_2D,0,B,H,et,K,q,rt,T.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,ut),e.pixelStorei(n.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Pt)}}function Nt(D,T,q){let rt=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(rt=n.TEXTURE_3D);let at=re(D,T),wt=T.source;e.bindTexture(rt,D.__webglTexture,n.TEXTURE0+q);let At=i.get(wt);if(wt.version!==At.__version||at===!0){if(e.activeTexture(n.TEXTURE0+q),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let K=Ue.getPrimaries(Ue.workingColorSpace),bt=T.colorSpace===mr?null:Ue.getPrimaries(T.colorSpace),St=T.colorSpace===mr||K===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let yt=v(T.image,!1,s.maxTextureSize);yt=ct(T,yt);let Pt=r.convert(T.format,T.colorSpace),$t=r.convert(T.type),X=M(T.internalFormat,Pt,$t,T.normalized,T.colorSpace,T.isVideoTexture);zt(rt,T);let _t,It=T.mipmaps,O=T.isVideoTexture!==!0,B=At.__version===void 0||at===!0,H=wt.dataReady,et=S(T,yt);if(T.isDepthTexture)X=g(T.format===qs,T.type),B&&(O?e.texStorage2D(n.TEXTURE_2D,1,X,yt.width,yt.height):e.texImage2D(n.TEXTURE_2D,0,X,yt.width,yt.height,0,Pt,$t,null));else if(T.isDataTexture)if(It.length>0){O&&B&&e.texStorage2D(n.TEXTURE_2D,et,X,It[0].width,It[0].height);for(let K=0,bt=It.length;K<bt;K++)_t=It[K],O?H&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,Pt,$t,_t.data):e.texImage2D(n.TEXTURE_2D,K,X,_t.width,_t.height,0,Pt,$t,_t.data);T.generateMipmaps=!1}else O?(B&&e.texStorage2D(n.TEXTURE_2D,et,X,yt.width,yt.height),H&&Ot(T,yt,Pt,$t)):e.texImage2D(n.TEXTURE_2D,0,X,yt.width,yt.height,0,Pt,$t,yt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){O&&B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,X,It[0].width,It[0].height,yt.depth);for(let K=0,bt=It.length;K<bt;K++)if(_t=It[K],T.format!==Ts)if(Pt!==null)if(O){if(H)if(T.layerUpdates.size>0){let St=Hm(_t.width,_t.height,T.format,T.type);for(let Ct of T.layerUpdates){let Bt=_t.data.subarray(Ct*St/_t.data.BYTES_PER_ELEMENT,(Ct+1)*St/_t.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,Ct,_t.width,_t.height,1,Pt,Bt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,yt.depth,Pt,_t.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,X,_t.width,_t.height,yt.depth,0,_t.data,0,0);else ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?H&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,_t.width,_t.height,yt.depth,Pt,$t,_t.data):e.texImage3D(n.TEXTURE_2D_ARRAY,K,X,_t.width,_t.height,yt.depth,0,Pt,$t,_t.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{O&&B&&e.texStorage2D(n.TEXTURE_2D,et,X,It[0].width,It[0].height);for(let K=0,bt=It.length;K<bt;K++)_t=It[K],T.format!==Ts?Pt!==null?O?H&&e.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,Pt,_t.data):e.compressedTexImage2D(n.TEXTURE_2D,K,X,_t.width,_t.height,0,_t.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?H&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,_t.width,_t.height,Pt,$t,_t.data):e.texImage2D(n.TEXTURE_2D,K,X,_t.width,_t.height,0,Pt,$t,_t.data)}else if(T.isDataArrayTexture)if(O){if(B&&e.texStorage3D(n.TEXTURE_2D_ARRAY,et,X,yt.width,yt.height,yt.depth),H)if(T.layerUpdates.size>0){let K=Hm(yt.width,yt.height,T.format,T.type);for(let bt of T.layerUpdates){let St=yt.data.subarray(bt*K/yt.data.BYTES_PER_ELEMENT,(bt+1)*K/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,bt,yt.width,yt.height,1,Pt,$t,St)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Pt,$t,yt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,X,yt.width,yt.height,yt.depth,0,Pt,$t,yt.data);else if(T.isData3DTexture)O?(B&&e.texStorage3D(n.TEXTURE_3D,et,X,yt.width,yt.height,yt.depth),H&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Pt,$t,yt.data)):e.texImage3D(n.TEXTURE_3D,0,X,yt.width,yt.height,yt.depth,0,Pt,$t,yt.data);else if(T.isFramebufferTexture){if(B)if(O)e.texStorage2D(n.TEXTURE_2D,et,X,yt.width,yt.height);else{let K=yt.width,bt=yt.height;for(let St=0;St<et;St++)e.texImage2D(n.TEXTURE_2D,St,X,K,bt,0,Pt,$t,null),K>>=1,bt>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let K=n.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),yt.hasAttribute("drawable")||yt.setAttribute("drawable",""),yt.parentNode!==K){K.appendChild(yt),d.add(T),K.onpaint=Bt=>{let xe=Bt.changedElements;for(let sn of d)xe.includes(sn.image)&&(sn.needsUpdate=!0)},K.requestPaint();return}let bt;try{bt=K.getElementImageDefaultSize(yt)}catch(Bt){if(Bt.name!=="InvalidStateError")throw Bt;K.requestPaint();return}let St=Math.ceil(bt.width),Ct=Math.ceil(bt.height);if(St===0||Ct===0)return;(B||D.__width!==St||D.__height!==Ct)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,St,Ct,0,n.RGBA,n.UNSIGNED_BYTE,null),D.__width=St,D.__height=Ct),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,yt,{width:St,height:Ct}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(It.length>0){if(O&&B){let K=Mt(It[0]);e.texStorage2D(n.TEXTURE_2D,et,X,K.width,K.height)}for(let K=0,bt=It.length;K<bt;K++)_t=It[K],O?H&&e.texSubImage2D(n.TEXTURE_2D,K,0,0,Pt,$t,_t):e.texImage2D(n.TEXTURE_2D,K,X,Pt,$t,_t);T.generateMipmaps=!1}else if(O){if(B){let K=Mt(yt);e.texStorage2D(n.TEXTURE_2D,et,X,K.width,K.height)}H&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Pt,$t,yt)}else e.texImage2D(n.TEXTURE_2D,0,X,Pt,$t,yt);w(T)&&T.mipmapsAutoUpdate===!0&&_(rt),At.__version=wt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function qt(D,T,q){if(T.image.length!==6)return;let rt=re(D,T),at=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+q);let wt=i.get(at);if(at.version!==wt.__version||rt===!0){e.activeTexture(n.TEXTURE0+q);let At=Ue.getPrimaries(Ue.workingColorSpace),ut=T.colorSpace===mr?null:Ue.getPrimaries(T.colorSpace),yt=T.colorSpace===mr||At===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Pt=T.isCompressedTexture||T.image[0].isCompressedTexture,$t=T.image[0]&&T.image[0].isDataTexture,X=[];for(let Ct=0;Ct<6;Ct++)!Pt&&!$t?X[Ct]=v(T.image[Ct],!0,s.maxCubemapSize):X[Ct]=$t?T.image[Ct].image:T.image[Ct],X[Ct]=ct(T,X[Ct]);let _t=X[0],It=r.convert(T.format,T.colorSpace),O=r.convert(T.type),B=M(T.internalFormat,It,O,T.normalized,T.colorSpace),H=T.isVideoTexture!==!0,et=wt.__version===void 0||rt===!0,K=at.dataReady,bt=S(T,_t);zt(n.TEXTURE_CUBE_MAP,T);let St;if(T.isDepthTexture){if(B=g(T.format===qs,T.type),et)if(H)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,B,_t.width,_t.height);else for(let Ct=0;Ct<6;Ct++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,B,_t.width,_t.height,0,It,O,null)}else if(Pt){H&&et&&e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,B,_t.width,_t.height);for(let Ct=0;Ct<6;Ct++){St=X[Ct].mipmaps;for(let Bt=0;Bt<St.length;Bt++){let xe=St[Bt];T.format!==Ts?It!==null?H?K&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt,0,0,xe.width,xe.height,It,xe.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt,B,xe.width,xe.height,0,xe.data):ce("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt,0,0,xe.width,xe.height,It,O,xe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt,B,xe.width,xe.height,0,It,O,xe.data)}}}else{if(St=T.mipmaps,H&&et){St.length>0&&bt++;let Ct=Mt(X[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,bt,B,Ct.width,Ct.height)}for(let Ct=0;Ct<6;Ct++)if($t){H?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,X[Ct].width,X[Ct].height,It,O,X[Ct].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,B,X[Ct].width,X[Ct].height,0,It,O,X[Ct].data);for(let Bt=0;Bt<St.length;Bt++){let sn=St[Bt].image[Ct].image;H?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt+1,0,0,sn.width,sn.height,It,O,sn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt+1,B,sn.width,sn.height,0,It,O,sn.data)}}else{H?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,0,0,It,O,X[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0,B,It,O,X[Ct]);for(let Bt=0;Bt<St.length;Bt++){let xe=St[Bt];H?K&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt+1,0,0,It,O,xe.image[Ct]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Bt+1,B,It,O,xe.image[Ct])}}}w(T)&&T.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),wt.__version=at.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function kt(D,T,q,rt,at,wt){let At=r.convert(q.format,q.colorSpace),ut=r.convert(q.type),yt=M(q.internalFormat,At,ut,q.normalized,q.colorSpace),Pt=i.get(T),$t=i.get(q);if($t.__renderTarget=T,!Pt.__hasExternalTextures){let X=Math.max(1,T.width>>wt),_t=Math.max(1,T.height>>wt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,wt,yt,X,_t,T.depth,0,At,ut,null):e.texImage2D(at,wt,yt,X,_t,0,At,ut,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),V(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,at,$t.__webglTexture,0,qe(T)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,at,$t.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(D,T,q){if(n.bindRenderbuffer(n.RENDERBUFFER,D),T.depthBuffer){let rt=T.depthTexture,at=rt&&rt.isDepthTexture?rt.type:null,wt=g(T.stencilBuffer,at),At=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;V(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(T),wt,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(T),wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,At,n.RENDERBUFFER,D)}else{let rt=T.textures;for(let at=0;at<rt.length;at++){let wt=rt[at],At=r.convert(wt.format,wt.colorSpace),ut=r.convert(wt.type),yt=M(wt.internalFormat,At,ut,wt.normalized,wt.colorSpace);V(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe(T),yt,T.width,T.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe(T),yt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,yt,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Wt(D,T,q){let rt=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(T.depthTexture);at.__renderTarget=T;let wt=rt?T.depthTexture.image[0]:T.depthTexture.image;(!at.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),rt?lt(T.depthTexture,0):J(T.depthTexture,0);let At=at.__webglTexture,ut=qe(T),yt=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+q:n.TEXTURE_2D,Pt=T.depthTexture.format===qs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Gs)V(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,At,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,At,0);else if(T.depthTexture.format===qs)V(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Pt,yt,At,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,Pt,yt,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ne(D){let T=i.get(D),q=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let rt=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),rt){let at=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,rt.removeEventListener("dispose",at)};rt.addEventListener("dispose",at),T.__depthDisposeCallback=at}T.__boundDepthTexture=rt}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(q)for(let rt=0;rt<6;rt++)Wt(T.__webglFramebuffer[rt],D,rt);else D.texture.mipmaps.length>0?Wt(T.__webglFramebuffer[0],D,0):Wt(T.__webglFramebuffer,D,0);else if(q){T.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[rt]),T.__webglDepthbuffer[rt]===void 0)T.__webglDepthbuffer[rt]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[rt],D,!1);else{let at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,wt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(D,T,q){let rt=i.get(D);T!==void 0&&kt(rt.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&ne(D)}function Ee(D){let T=D.texture,q=i.get(D),rt=i.get(T);D.addEventListener("dispose",F),R(D);let at=D.textures,wt=D.isWebGLCubeRenderTarget===!0,At=at.length>1;if(At||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=T.version,o.memory.textures++),wt){q.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0){q.__webglFramebuffer[ut]=[];for(let yt=0;yt<T.mipmaps.length;yt++)q.__webglFramebuffer[ut][yt]=n.createFramebuffer()}else q.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(T.mipmaps.length>0){q.__webglFramebuffer=[];for(let ut=0;ut<T.mipmaps.length;ut++)q.__webglFramebuffer[ut]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(At)for(let ut=0,yt=at.length;ut<yt;ut++){let Pt=i.get(at[ut]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&V(D)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ut=0;ut<at.length;ut++){let yt=at[ut];q.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ut]);let Pt=r.convert(yt.format,yt.colorSpace),$t=r.convert(yt.type),X=M(yt.internalFormat,Pt,$t,yt.normalized,yt.colorSpace,D.isXRRenderTarget===!0),_t=qe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,X,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,q.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(q.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),zt(n.TEXTURE_CUBE_MAP,T);for(let ut=0;ut<6;ut++)if(T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)kt(q.__webglFramebuffer[ut][yt],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,yt);else kt(q.__webglFramebuffer[ut],D,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);w(T)?_(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(At){for(let ut=0,yt=at.length;ut<yt;ut++){let Pt=at[ut],$t=i.get(Pt),X=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(X,$t.__webglTexture),zt(X,Pt),kt(q.__webglFramebuffer,D,Pt,n.COLOR_ATTACHMENT0+ut,X,0),w(Pt)&&_(X)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ut=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ut,rt.__webglTexture),zt(ut,T),T.mipmaps.length>0)for(let yt=0;yt<T.mipmaps.length;yt++)kt(q.__webglFramebuffer[yt],D,T,n.COLOR_ATTACHMENT0,ut,yt);else kt(q.__webglFramebuffer,D,T,n.COLOR_ATTACHMENT0,ut,0);w(T)?_(ut):T.mipmaps.length>0&&n.texParameteri(ut,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ne(D)}function Q(D){let T=D.textures;for(let q=0,rt=T.length;q<rt;q++){let at=T[q];if(w(at)&&at.mipmapsAutoUpdate===!0){let wt=E(D),At=i.get(at).__webglTexture;e.bindTexture(wt,At),_(wt),e.unbindTexture()}}}let Ve=[];function be(D){if(D.samples>0){if(V(D)===!1){let T=D.textures,q=D.width,rt=D.height,at=n.COLOR_BUFFER_BIT,wt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,At=i.get(D),ut=T.length>1;if(ut)for(let Pt=0;Pt<T.length;Pt++)e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Pt=0;Pt<T.length;Pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),ut){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,At.__webglColorRenderbuffer[Pt]);let $t=i.get(T[Pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,q,rt,0,0,q,rt,at,n.NEAREST),l===!0&&(Ve.length=0,Ve.push(n.COLOR_ATTACHMENT0+Pt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ve.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ve))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let Pt=0;Pt<T.length;Pt++){e.bindFramebuffer(n.FRAMEBUFFER,At.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.RENDERBUFFER,At.__webglColorRenderbuffer[Pt]);let $t=i.get(T[Pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,At.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let T=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function qe(D){return Math.min(s.maxSamples,D.samples)}function V(D){let T=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function xt(D){let T=o.render.frame;h.get(D)!==T&&(h.set(D,T),D.update())}function ct(D,T){let q=D.colorSpace,rt=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||q!==jl&&q!==mr&&(Ue.getTransfer(q)===je?(rt!==Ts||at!==$i)&&ce("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",q)),T}function Mt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=U,this.getTextureUnits=nt,this.setTextureUnits=C,this.setTexture2D=J,this.setTexture2DArray=gt,this.setTexture3D=st,this.setTextureCube=lt,this.rebindTextures=Te,this.setupRenderTarget=Ee,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=be,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=kt,this.useMultisampledRTT=V,this.dispose=Y}function bA(n,t){function e(i,s=mr){let r,o=Ue.getTransfer(s);if(i===$i)return n.UNSIGNED_BYTE;if(i===gf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===xf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Em)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Tm)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Sm)return n.BYTE;if(i===wm)return n.SHORT;if(i===Xa)return n.UNSIGNED_SHORT;if(i===mf)return n.INT;if(i===Es)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Jn)return n.HALF_FLOAT;if(i===Am)return n.ALPHA;if(i===Rm)return n.RGB;if(i===Ts)return n.RGBA;if(i===Gs)return n.DEPTH_COMPONENT;if(i===qs)return n.DEPTH_STENCIL;if(i===yf)return n.RED;if(i===vf)return n.RED_INTEGER;if(i===no)return n.RG;if(i===_f)return n.RG_INTEGER;if(i===Mf)return n.RGBA_INTEGER;if(i===kc||i===Bc||i===zc||i===Hc)if(o===je)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===kc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===kc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bf||i===Sf||i===wf||i===Ef)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===bf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ef)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Tf||i===Af||i===Rf||i===Cf||i===If||i===Gc||i===Pf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Tf||i===Af)return o===je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cf)return r.COMPRESSED_R11_EAC;if(i===If)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Gc)return r.COMPRESSED_RG11_EAC;if(i===Pf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lf||i===Df||i===Nf||i===Of||i===Uf||i===Ff||i===kf||i===Bf||i===zf||i===Hf||i===Gf||i===Vf||i===Wf||i===$f)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Df)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Nf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Of)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ff)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wf)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===$f)return o===je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xf||i===qf||i===Yf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xf)return o===je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===qf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zf||i===Jf||i===Vc||i===Kf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Jf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===No?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var SA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wA=`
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

}`,Km=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new lc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ii({vertexShader:SA,fragmentShader:wA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new qn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jm=class extends Vs{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,p=null,u=null,f=null,y=typeof XRWebGLBinding<"u",m=new Km,x={},v=e.getContextAttributes(),w=null,_=null,E=[],M=[],g=new Et,S=null,R=null,A=new _i;A.viewport=new hn;let N=new _i;N.viewport=new hn;let F=[A,N],k=new df,z=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let J=E[W];return J===void 0&&(J=new Na,E[W]=J),J.getTargetRaySpace()},this.getControllerGrip=function(W){let J=E[W];return J===void 0&&(J=new Na,E[W]=J),J.getGripSpace()},this.getHand=function(W){let J=E[W];return J===void 0&&(J=new Na,E[W]=J),J.getHandSpace()};function it(W){let J=M.indexOf(W.inputSource);if(J===-1)return;let gt=E[J];gt!==void 0&&(gt.update(W.inputSource,W.frame,c||o),gt.dispatchEvent({type:W.type,data:W.inputSource}))}function j(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ot);for(let W=0;W<E.length;W++){let J=M[W];J!==null&&(M[W]=null,E[W].disconnect(J))}z=null,Y=null,m.reset();for(let W in x)delete x[W];if(t.setRenderTarget(w),u=null,p=null,d=null,s=null,_=null,Z.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(g.width,g.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&ce("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&ce("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ot),v.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let gt=null,st=null,lt=null;v.depth&&(lt=v.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,gt=v.stencil?qs:Gs,st=v.stencil?No:Es);let Tt={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),p=d.createProjectionLayer(Tt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Rn(p.textureWidth,p.textureHeight,{format:Ts,type:$i,depthTexture:new ur(p.textureWidth,p.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,gt),stencilBuffer:v.stencil,colorSpace:t.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let gt={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,gt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Rn(u.framebufferWidth,u.framebufferHeight,{format:Ts,type:$i,colorSpace:t.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Z.setContext(s),Z.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ot(W){for(let J=0;J<W.removed.length;J++){let gt=W.removed[J],st=M.indexOf(gt);st>=0&&(M[st]=null,E[st].disconnect(gt))}for(let J=0;J<W.added.length;J++){let gt=W.added[J],st=M.indexOf(gt);if(st===-1){for(let Tt=0;Tt<E.length;Tt++)if(Tt>=M.length){M.push(gt),st=Tt;break}else if(M[Tt]===null){M[Tt]=gt,st=Tt;break}if(st===-1)break}let lt=E[st];lt&&lt.connect(gt)}}function P(W,J){J===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(J.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let J=W.near,gt=W.far;m.texture!==null&&(m.depthNear>0&&(J=m.depthNear),m.depthFar>0&&(gt=m.depthFar)),k.near=N.near=A.near=J,k.far=N.far=A.far=gt,(z!==k.near||Y!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),z=k.near,Y=k.far),k.layers.mask=W.layers.mask|6,A.layers.mask=k.layers.mask&-5,N.layers.mask=k.layers.mask&-3;let st=W.parent,lt=k.cameras;P(k,st);for(let Tt=0;Tt<lt.length;Tt++)P(lt[Tt],st);k.projectionMatrix.copy(A.projectionMatrix),k.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),U(W,k,st)};function U(W,J,gt){gt===null?W.matrix.copy(J.matrixWorld):(W.matrix.copy(gt.matrixWorld),W.matrix.invert(),W.matrix.multiply(J.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(J.projectionMatrix),W.projectionMatrixInverse.copy(J.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(W){l=W,p!==null&&(p.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(W){return x[W]};let nt=null;function C(W,J){if(h=J.getViewerPose(c||o),f=J,h!==null){let gt=h.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let st=!1;gt.length!==k.cameras.length&&(k.cameras.length=0,st=!0);for(let Dt=0;Dt<gt.length;Dt++){let zt=gt[Dt],re=null;if(u!==null)re=u.getViewport(zt);else{let Ot=d.getViewSubImage(p,zt);re=Ot.viewport,Dt===0&&(t.setRenderTargetTextures(_,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(_))}let pt=F[Dt];pt===void 0&&(pt=new _i,pt.layers.enable(Dt),pt.viewport=new hn,F[Dt]=pt),pt.matrix.fromArray(zt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(zt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(re.x,re.y,re.width,re.height),Dt===0&&(k.matrix.copy(pt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),st===!0&&k.cameras.push(pt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let Dt=d.getDepthInformation(gt[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(Dt,s.renderState)}if(lt&&lt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let Dt=0;Dt<gt.length;Dt++){let zt=gt[Dt].camera;if(zt){let re=x[zt];re||(re=new lc,x[zt]=re);let pt=d.getCameraImage(zt);re.sourceTexture=pt}}}}for(let gt=0;gt<E.length;gt++){let st=M[gt],lt=E[gt];st!==null&&lt!==void 0&&lt.update(st,J,c||o)}nt&&nt(W,J),J.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:J}),f=null}let Z=new uy;Z.setAnimationLoop(C),this.setAnimationLoop=function(W){nt=W},this.dispose=function(){}}},EA=new Ze,My=new ye;My.set(-1,0,0,0,1,0,0,0,1);function TA(n,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function i(m,x){x.color.getRGB(m.fogColor.value,km(n)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,v,w,_){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),d(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),p(m,x),x.isMeshPhysicalMaterial&&u(m,x,_)):x.isMeshMatcapMaterial?(r(m,x),f(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),y(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&a(m,x)):x.isPointsMaterial?l(m,x,v,w):x.isSpriteMaterial?c(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===Pn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===Pn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let v=t.get(x),w=v.envMap,_=v.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(EA.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(My),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function a(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function l(m,x,v,w){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*v,m.scale.value=w*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function c(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function d(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function p(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function u(m,x,v){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Pn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,x){x.matcap&&(m.matcap.value=x.matcap)}function y(m,x){let v=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function AA(n,t,e,i){let s={},r={};function o(v,w){let _=w.program;i.uniformBlockBinding(v,_,s[v.id])}function a(v,w){let _=s[v.id];_===void 0&&(f(v),_=l(v),s[v.id]=_,v.addEventListener("dispose",m));let E=w.program;i.updateUBOMapping(v,E);let M=t.render.frame;r[v.id]!==M&&(c(v),r[v.id]=M)}function l(v){let w=n.createBuffer(),_=v.__size,E=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,_,E),n.bindBuffer(n.UNIFORM_BUFFER,null),w}function c(v){let w=s[v.id],_=v.uniforms,E=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let M=0,g=_.length;M<g;M++){let S=_[M];if(Array.isArray(S))for(let R=0,A=S.length;R<A;R++)h(S[R],M,R,E);else h(S,M,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(v,w,_,E){if(p(v,w,_,E)===!0){let M=v.__offset,g=v.value;if(Array.isArray(g)){let S=0;for(let R=0;R<g.length;R++){let A=g[R],N=y(A,!0);d(A,v.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,v.__data)}}function d(v,w,_){typeof v=="number"||typeof v=="boolean"?w[_]=v:v.isMatrix3?(w[_]=v.elements[0],w[_+1]=v.elements[1],w[_+2]=v.elements[2],w[_+3]=0,w[_+4]=v.elements[3],w[_+5]=v.elements[4],w[_+6]=v.elements[5],w[_+7]=0,w[_+8]=v.elements[6],w[_+9]=v.elements[7],w[_+10]=v.elements[8],w[_+11]=0):ArrayBuffer.isView(v)?w.set(v.subarray(0,w.length-_),_):v.toArray(w,_)}function p(v,w,_,E){let M=v.value,g=w+"_"+_;if(Array.isArray(M)){E[g]===void 0&&(E[g]=[]);let S=E[g],R=!1;for(let A=0;A<M.length;A++)u(M[A],S,A)===!0&&(R=!0);return R}return u(M,E,g)}function u(v,w,_){if(w[_]===void 0)return typeof v=="number"||typeof v=="boolean"?w[_]=v:ArrayBuffer.isView(v)?w[_]=v.slice():w[_]=v.clone(),!0;{let E=w[_];if(typeof v=="number"||typeof v=="boolean"){if(E!==v)return w[_]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(E.equals(v)===!1)return E.copy(v),!0}}return!1}function f(v){let w=v.uniforms,_=0,E=16;for(let g=0,S=w.length;g<S;g++){let R=Array.isArray(w[g])?w[g]:[w[g]];for(let A=0,N=R.length;A<N;A++){let F=R[A],k=Array.isArray(F.value)?F.value:[F.value],z=Array.isArray(w[g])||Array.isArray(F.value),Y=_;for(let j=0,ot=k.length;j<ot;j++){let P=k[j],U=y(P,z),nt=_%E,C=nt%U.boundary,Z=nt+C;_+=C,Z!==0&&E-Z<U.storage&&(_+=E-Z),j===0&&(Y=_),_+=U.storage}let it=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new it((_-Y)/Float32Array.BYTES_PER_ELEMENT),F.__offset=Y}}let M=_%E;return M>0&&(_+=E-M),v.__size=_,v.__cache={},this}function y(v,w){let _={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(_.boundary=4,_.storage=4):v.isVector2?(_.boundary=8,_.storage=8):v.isVector3||v.isColor?(_.boundary=16,_.storage=12):v.isVector4?(_.boundary=16,_.storage=16):v.isMatrix3?(_.boundary=16,_.storage=48):v.isMatrix4?(_.boundary=16,_.storage=64):v.isTexture?ce("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(_.boundary=16,_.storage=v.byteLength):ce("WebGLRenderer: Unsupported uniform value type.",v),w===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(v){let w=v.target;w.removeEventListener("dispose",m),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function x(){for(let v in s)n.deleteBuffer(s[v]);s={},r={}}return{bind:o,update:a,dispose:x}}var RA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ys=null;function CA(){return Ys===null&&(Ys=new rc(RA,16,16,no,Jn),Ys.name="DFG_LUT",Ys.minFilter=Pi,Ys.magFilter=Pi,Ys.wrapS=zs,Ys.wrapT=zs,Ys.generateMipmaps=!1,Ys.needsUpdate=!0),Ys}var id=class{constructor(t={}){let{canvas:e=L1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:u=$i}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let y=u,m=new Set([Mf,_f,vf]),x=new Set([$i,Es,Xa,No,gf,xf]),v=new Uint32Array(4),w=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,g=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,N=!1,F=null,k=null,z=null,Y=null;this._outputColorSpace=Un;let it=0,j=0,ot=null,P=-1,U=null,nt=new hn,C=new hn,Z=null,W=new Rt(0),J=0,gt=e.width,st=e.height,lt=1,Tt=null,Lt=null,Dt=new hn(0,0,gt,st),zt=new hn(0,0,gt,st),re=!1,pt=new $r,Ot=new $u,Nt=!1,qt=!1,kt=new Ze,ie=new $,Wt=new hn,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function Ee(){return ot===null?lt:1}let Q=i;function Ve(L,tt){return e.getContext(L,tt)}let be,qe,V,xt,ct,Mt,D,T,q,rt,at,wt,At,ut,yt,Pt,$t,X,_t,It,O,B,H;try{let L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",bt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),Q===null){let tt="webgl2";if(Q=Ve(tt,L),Q===null)throw Ve(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}et()}catch(L){throw e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),ue("WebGLRenderer: "+L.message),L}function et(){be=new zT(Q),be.init(),O=new bA(Q,be),qe=new CT(Q,be,t,O),V=new _A(Q,be),qe.reversedDepthBuffer&&p&&V.buffers.depth.setReversed(!0),k=Q.createFramebuffer(),z=Q.createFramebuffer(),Y=Q.createFramebuffer(),xt=new VT(Q),ct=new oA,Mt=new MA(Q,be,V,ct,qe,O,xt),D=new BT(A),T=new GS(Q),B=new AT(Q,T),q=new HT(Q,T,xt,B),rt=new $T(Q,q,T,B,xt),X=new WT(Q,qe,Mt),yt=new IT(ct),at=new rA(A,D,be,qe,B,yt),wt=new TA(A,ct),At=new lA,ut=new pA(be),$t=new TT(A,D,V,rt,f,l),Pt=new vA(A,rt,qe),H=new AA(Q,xt,qe,V),_t=new RT(Q,be,xt),It=new GT(Q,be,xt),xt.programs=at.programs,A.capabilities=qe,A.extensions=be,A.properties=ct,A.renderLists=At,A.shadowMap=Pt,A.state=V,A.info=xt}y!==$i&&(R=new qT(y,e.width,e.height,a,s,r));let K=new jm(A,Q);this.xr=K,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){let L=be.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=be.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(L){L===void 0||L===lt||(lt=L,this.setSize(gt,st,!1))},this.getSize=function(L){return L.set(gt,st)},this.setSize=function(L,tt,mt=!0){if(K.isPresenting){ce("WebGLRenderer: Can't change size while VR device is presenting.");return}gt=L,st=tt,e.width=Math.floor(L*lt),e.height=Math.floor(tt*lt),mt===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(gt*lt,st*lt).floor()},this.setDrawingBufferSize=function(L,tt,mt){gt=L,st=tt,lt=mt,e.width=Math.floor(L*mt),e.height=Math.floor(tt*mt),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,L,tt)},this.setEffects=function(L){if(y===$i){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let tt=0;tt<L.length;tt++)if(L[tt].isOutputPass===!0){ce("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(nt)},this.getViewport=function(L){return L.copy(Dt)},this.setViewport=function(L,tt,mt,ht){L.isVector4?Dt.set(L.x,L.y,L.z,L.w):Dt.set(L,tt,mt,ht),V.viewport(nt.copy(Dt).multiplyScalar(Ee()).round())},this.getScissor=function(L){return L.copy(zt)},this.setScissor=function(L,tt,mt,ht){L.isVector4?zt.set(L.x,L.y,L.z,L.w):zt.set(L,tt,mt,ht),V.scissor(C.copy(zt).multiplyScalar(Ee()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(L){V.setScissorTest(re=L)},this.setOpaqueSort=function(L){Tt=L},this.setTransparentSort=function(L){Lt=L},this.getClearColor=function(L){return L.copy($t.getClearColor())},this.setClearColor=function(){$t.setClearColor(...arguments)},this.getClearAlpha=function(){return $t.getClearAlpha()},this.setClearAlpha=function(){$t.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,mt=!0){let ht=0;if(L){let ft=!1;if(ot!==null){let Ht=ot.texture.format;ft=m.has(Ht)}if(ft){let Ht=ot.texture.type,jt=x.has(Ht),Gt=$t.getClearColor(),Yt=$t.getClearAlpha(),oe=Gt.r,ge=Gt.g,Be=Gt.b;jt?(v[0]=oe,v[1]=ge,v[2]=Be,v[3]=Yt,Q.clearBufferuiv(Q.COLOR,0,v)):(w[0]=oe,w[1]=ge,w[2]=Be,w[3]=Yt,Q.clearBufferiv(Q.COLOR,0,w))}else ht|=Q.COLOR_BUFFER_BIT}tt&&(ht|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ht|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ht!==0&&Q.clear(ht)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),F=L},this.dispose=function(){e.removeEventListener("webglcontextlost",bt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),R!==null&&R.dispose(),$t.dispose(),At.dispose(),ut.dispose(),Mt.dispose(),ct.dispose(),D.dispose(),rt.dispose(),q.dispose(),B.dispose(),H.dispose(),at.dispose(),K.dispose(),K.removeEventListener("sessionstart",pi),K.removeEventListener("sessionend",mi),ae.stop()};function bt(L){L.preventDefault(),ec("WebGLRenderer: Context Lost."),N=!0}function St(){ec("WebGLRenderer: Context Restored."),N=!1;let L=xt.autoReset,tt=Pt.enabled,mt=Pt.autoUpdate,ht=Pt.needsUpdate,ft=Pt.type;et(),xt.autoReset=L,Pt.enabled=tt,Pt.autoUpdate=mt,Pt.needsUpdate=ht,Pt.type=ft}function Ct(L){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Bt(L){let tt=L.target;tt.removeEventListener("dispose",Bt),xe(tt)}function xe(L){sn(L),ct.remove(L)}function sn(L){let tt=ct.get(L).programs;tt!==void 0&&(tt.forEach(function(mt){at.releaseProgram(mt)}),(L.isShaderMaterial||L.isNodeMaterial)&&at.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,mt,ht,ft,Ht){tt===null&&(tt=ne);let jt=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Gt=Cp(L,tt,mt,ht,ft);V.setMaterial(ht,jt);let Yt=mt.index,oe=1;if(ht.wireframe===!0){if(Yt=q.getWireframeAttribute(mt),Yt===void 0)return;oe=2}let ge=mt.drawRange,Be=mt.attributes.position,te=ge.start*oe,Oe=(ge.start+ge.count)*oe;Ht!==null&&(te=Math.max(te,Ht.start*oe),Oe=Math.min(Oe,(Ht.start+Ht.count)*oe)),Yt!==null?(te=Math.max(te,0),Oe=Math.min(Oe,Yt.count)):Be!=null&&(te=Math.max(te,0),Oe=Math.min(Oe,Be.count));let An=Oe-te;if(An<0||An===1/0)return;B.setup(ft,ht,Gt,mt,Yt);let gn,cn=_t;if(Yt!==null&&(gn=T.get(Yt),cn=It,cn.setIndex(gn)),ft.isMesh)ht.wireframe===!0?(V.setLineWidth(ht.wireframeLinewidth*Ee()),cn.setMode(Q.LINES)):cn.setMode(Q.TRIANGLES);else if(ft.isLine){let gi=ht.linewidth;gi===void 0&&(gi=1),V.setLineWidth(gi*Ee()),ft.isLineSegments?cn.setMode(Q.LINES):ft.isLineLoop?cn.setMode(Q.LINE_LOOP):cn.setMode(Q.LINE_STRIP)}else ft.isPoints?cn.setMode(Q.POINTS):ft.isSprite&&cn.setMode(Q.TRIANGLES);if(ft.isBatchedMesh)if(be.get("WEBGL_multi_draw"))cn.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let gi=ft._multiDrawStarts,Qt=ft._multiDrawCounts,Ci=ft._multiDrawCount,tn=Yt?T.get(Yt).bytesPerElement:1,po=ct.get(ht).currentProgram.getUniforms();for(let xi=0;xi<Ci;xi++)po.setValue(Q,"_gl_DrawID",xi),cn.render(gi[xi]/tn,Qt[xi])}else if(ft.isInstancedMesh)cn.renderInstances(te,An,ft.count);else if(mt.isInstancedBufferGeometry){let gi=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,Qt=Math.min(mt.instanceCount,gi);cn.renderInstances(te,An,Qt)}else cn.render(te,An)};function Wn(L,tt,mt,ht){F!==null&&L.isNodeMaterial&&F.setObject(ht,L),Nt===!0&&yt.setState(L,mt,!1),L.transparent===!0&&L.side===Je&&L.forceSinglePass===!1?(L.side=Pn,L.needsUpdate=!0,zi(L,tt,ht),L.side=Qr,L.needsUpdate=!0,zi(L,tt,ht),L.side=Je):zi(L,tt,ht)}this.compile=function(L,tt,mt=null){mt===null&&(mt=L),F!==null&&F.renderStart(L,tt,mt),M=ut.get(mt),M.init(tt),S.push(M),mt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),L!==mt&&L.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(M.pushLight(ft),ft.castShadow&&M.pushShadow(ft))}),M.setupLights(),F!==null&&F.updateLights(M.state.lightsArray),qt=this.localClippingEnabled,Nt=yt.init(this.clippingPlanes,qt),Nt===!0&&yt.setGlobalState(this.clippingPlanes,tt),F!==null&&Pt.render(M.state.shadowsArray,mt,tt);let ht=new Set;return L.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let Ht=ft.material;if(Ht)if(Array.isArray(Ht))for(let jt=0;jt<Ht.length;jt++){let Gt=Ht[jt];Wn(Gt,mt,tt,ft),ht.add(Gt)}else Wn(Ht,mt,tt,ft),ht.add(Ht)}),M=S.pop(),F!==null&&F.renderEnd(),ht},this.compileAsync=function(L,tt,mt=null){let ht=this.compile(L,tt,mt);return new Promise(ft=>{function Ht(){if(ht.forEach(function(jt){let Yt=ct.get(jt).currentProgram;(Yt===void 0||Yt.isReady())&&ht.delete(jt)}),ht.size===0){ft(L);return}setTimeout(Ht,10)}be.get("KHR_parallel_shader_compile")!==null?Ht():setTimeout(Ht,10)})};let Ri=null;function Bi(L){Ri&&Ri(L)}function pi(){ae.stop()}function mi(){ae.start()}let ae=new uy;ae.setAnimationLoop(Bi),typeof self<"u"&&ae.setContext(self),this.setAnimationLoop=function(L){Ri=L,K.setAnimationLoop(L),L===null?ae.stop():ae.start()},K.addEventListener("sessionstart",pi),K.addEventListener("sessionend",mi),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(L,tt);let mt=K.enabled===!0&&K.isPresenting===!0,ht=R!==null&&(ot===null||mt)&&R.begin(A,ot);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(tt),tt=K.getCamera()),L.isScene===!0&&L.onBeforeRender(A,L,tt,ot),M=ut.get(L,S.length),M.init(tt),M.state.textureUnits=Mt.getTextureUnits(),S.push(M),kt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?Ot.setFromArrayCamera(tt):pt.setFromProjectionMatrix(kt,ls,tt.reversedDepth),qt=this.localClippingEnabled,Nt=yt.init(this.clippingPlanes,qt),E=At.get(L,g.length),E.init(),g.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let jt=A.xr.getDepthSensingMesh();jt!==null&&me(jt,tt,-1/0,A.sortObjects)}me(L,tt,0,A.sortObjects),E.finish(),F!==null&&F.updateLights(M.state.lightsArray),A.sortObjects===!0&&E.sort(Tt,Lt),Te=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Te&&$t.addToRenderList(E,L),this.info.autoReset===!0&&this.info.reset(),Nt===!0&&yt.beginShadows();let ft=M.state.shadowsArray;if(Pt.render(ft,L,tt),Nt===!0&&yt.endShadows(),(ht&&R.hasRenderPass())===!1){let jt=E.opaque,Gt=E.transmissive;if(M.setupLights(),tt.isArrayCamera){let Yt=tt.cameras;if(Gt.length>0)for(let oe=0,ge=Yt.length;oe<ge;oe++){let Be=Yt[oe];mn(jt,Gt,L,Be)}Te&&$t.render(L);for(let oe=0,ge=Yt.length;oe<ge;oe++){let Be=Yt[oe];pn(E,L,Be,Be.viewport)}}else Gt.length>0&&mn(jt,Gt,L,tt),Te&&$t.render(L),pn(E,L,tt)}ot!==null&&j===0&&(Mt.updateMultisampleRenderTarget(ot),Mt.updateRenderTargetMipmap(ot)),ht&&R.end(A),L.isScene===!0&&L.onAfterRender(A,L,tt),B.resetDefaultState(),P=-1,U=null,S.pop(),S.length>0?(M=S[S.length-1],Mt.setTextureUnits(M.state.textureUnits),Nt===!0&&yt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,g.pop(),g.length>0?E=g[g.length-1]:E=null,F!==null&&F.renderEnd()};function me(L,tt,mt,ht){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)mt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)M.pushLight(L),L.castShadow&&M.pushShadow(L);else if(L.isSprite){let jt=tt.isArrayCamera?Ot:pt;if(!L.frustumCulled||L.intersectsFrustum(jt)){ht&&Wt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(kt);let Gt=rt.update(L),Yt=L.material;Yt.visible&&E.push(L,Gt,Yt,mt,Wt.z,null,tt)}}else if(L.isMesh||L.isLine||L.isPoints){let jt=tt.isArrayCamera?Ot:pt;if(!L.frustumCulled||L.intersectsFrustum(jt)){let Gt=rt.update(L),Yt=L.material;if(ht&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Wt.copy(L.boundingSphere.center)):(Gt.boundingSphere===null&&Gt.computeBoundingSphere(),Wt.copy(Gt.boundingSphere.center)),Wt.applyMatrix4(L.matrixWorld).applyMatrix4(kt)),Array.isArray(Yt)){let oe=Gt.groups;for(let ge=0,Be=oe.length;ge<Be;ge++){let te=oe[ge],Oe=Yt[te.materialIndex];Oe&&Oe.visible&&E.push(L,Gt,Oe,mt,Wt.z,te,tt)}}else Yt.visible&&E.push(L,Gt,Yt,mt,Wt.z,null,tt)}}}let Ht=L.children;for(let jt=0,Gt=Ht.length;jt<Gt;jt++)me(Ht[jt],tt,mt,ht)}function pn(L,tt,mt,ht){let{opaque:ft,transmissive:Ht,transparent:jt}=L;M.setupLightsView(mt),Nt===!0&&yt.setGlobalState(A.clippingPlanes,mt),ht&&V.viewport(nt.copy(ht)),ft.length>0&&bn(ft,tt,mt),Ht.length>0&&bn(Ht,tt,mt),jt.length>0&&bn(jt,tt,mt),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function mn(L,tt,mt,ht){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ht.id]===void 0){let te=be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ht.id]=new Rn(1,1,{generateMipmaps:!0,type:te?Jn:$i,minFilter:Do,samples:Math.max(4,qe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ue.workingColorSpace})}let Ht=M.state.transmissionRenderTarget[ht.id],jt=ht.viewport||nt;Ht.setSize(jt.z*A.transmissionResolutionScale,jt.w*A.transmissionResolutionScale);let Gt=A.getRenderTarget(),Yt=A.getActiveCubeFace(),oe=A.getActiveMipmapLevel();A.setRenderTarget(Ht),A.getClearColor(W),J=A.getClearAlpha(),J<1&&A.setClearColor(16777215,.5),A.clear(),Te&&$t.render(mt);let ge=A.toneMapping;A.toneMapping=Xs;let Be=ht.viewport;if(ht.viewport!==void 0&&(ht.viewport=void 0),M.setupLightsView(ht),Nt===!0&&yt.setGlobalState(A.clippingPlanes,ht),bn(L,mt,ht),Mt.updateMultisampleRenderTarget(Ht),Mt.updateRenderTargetMipmap(Ht),be.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Oe=0,An=tt.length;Oe<An;Oe++){let gn=tt[Oe],{object:cn,geometry:gi,material:Qt,group:Ci}=gn;if(Qt.side===Je&&cn.layers.test(ht.layers)){let tn=Qt.side;Qt.side=Pn,Qt.needsUpdate=!0,Tn(cn,mt,ht,gi,Qt,Ci),Qt.side=tn,Qt.needsUpdate=!0,te=!0}}te===!0&&(Mt.updateMultisampleRenderTarget(Ht),Mt.updateRenderTargetMipmap(Ht))}A.setRenderTarget(Gt,Yt,oe),A.setClearColor(W,J),Be!==void 0&&(ht.viewport=Be),A.toneMapping=ge}function bn(L,tt,mt){let ht=tt.isScene===!0?tt.overrideMaterial:null;for(let ft=0,Ht=L.length;ft<Ht;ft++){let jt=L[ft],{object:Gt,geometry:Yt,group:oe}=jt,ge=jt.material;ge.allowOverride===!0&&ht!==null&&(ge=ht),Gt.layers.test(mt.layers)&&Tn(Gt,tt,mt,Yt,ge,oe)}}function Tn(L,tt,mt,ht,ft,Ht){F!==null&&ft.isNodeMaterial&&F.setObject(L,ft),L.onBeforeRender(A,tt,mt,ht,ft,Ht),L.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ft.onBeforeRender(A,tt,mt,ht,L,Ht),ft.transparent===!0&&ft.side===Je&&ft.forceSinglePass===!1?(ft.side=Pn,ft.needsUpdate=!0,A.renderBufferDirect(mt,tt,ht,ft,L,Ht),ft.side=Qr,ft.needsUpdate=!0,A.renderBufferDirect(mt,tt,ht,ft,L,Ht),ft.side=Je):A.renderBufferDirect(mt,tt,ht,ft,L,Ht),L.onAfterRender(A,tt,mt,ht,ft,Ht)}function $n(L){let tt=0;for(let mt of L)mt.texture!==null&&tt++;return tt}function zi(L,tt,mt){tt.isScene!==!0&&(tt=ne);let ht=ct.get(L),ft=M.state.lights,Ht=M.state.shadowsArray,jt=ft.state.version,Gt=at.getParameters(L,ft.state,Ht,tt,mt,M.state.lightProbeGridArray),Yt=at.getProgramCacheKey(Gt),oe=ht.programs;ht.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?tt.environment:null,ht.fog=tt.fog;let ge=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ht.envMap=D.get(L.envMap||ht.environment,ge),ht.envMapRotation=ht.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,oe===void 0&&(L.addEventListener("dispose",Bt),oe=new Map,ht.programs=oe,ht.programVariants=new Map);let Be=oe.get(Yt);if(Be!==void 0){if(ht.currentProgram===Be&&ht.lightsStateVersion===jt)return ha(L,Gt),Be}else Gt.uniforms=at.getUniforms(L),F!==null&&L.isNodeMaterial&&F.build(L,mt,Gt),L.onBeforeCompile(Gt,A),Be=at.acquireProgram(Gt,Yt),oe.set(Yt,Be),ht.uniforms=Gt.uniforms;let te=ht.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(te.clippingPlanes=yt.uniform),ha(L,Gt),ht.needsLights=ub(L),ht.lightsStateVersion=jt,ht.needsLights&&(te.ambientLightColor.value=ft.state.ambient,te.sunLights.value=ft.state.sun,te.sunLightShadows.value=ft.state.sunShadow,te.directionalLights.value=ft.state.directional,te.directionalLightShadows.value=ft.state.directionalShadow,te.spotLights.value=ft.state.spot,te.spotLightShadows.value=ft.state.spotShadow,te.rectAreaLights.value=ft.state.rectArea,te.ltc_1.value=ft.state.rectAreaLTC1,te.ltc_2.value=ft.state.rectAreaLTC2,te.pointLights.value=ft.state.point,te.pointLightShadows.value=ft.state.pointShadow,te.hemisphereLights.value=ft.state.hemi,te.sunShadowMatrix.value=ft.state.sunShadowMatrix,te.sunShadowCascade.value=ft.state.sunShadowCascade,te.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,te.spotLightMatrix.value=ft.state.spotLightMatrix,te.spotLightMap.value=ft.state.spotLightMap,te.pointShadowMatrix.value=ft.state.pointShadowMatrix),ht.numLightProbeGrids=$n(M.state.lightProbeGridArray),ht.currentProgram=Be,ht.uniformsList=null,Be}function ai(L,tt,mt,ht,ft){let Ht=ct.get(L),jt=Ht.currentProgram.id+","+ht+","+ft,Gt=Ht.programVariants.get(jt);return Gt===void 0?(Gt=zi(L,tt,mt),Ht.programVariants.set(jt,Gt)):(Ht.currentProgram=Gt,Ht.uniformsList=null,Ht.outputColorSpace=ht,Ht.toneMapping=ft),Gt}function Us(L){if(L.uniformsList===null){let tt=L.currentProgram.getUniforms();L.uniformsList=Za.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function ha(L,tt){let mt=ct.get(L);mt.outputColorSpace=tt.outputColorSpace,mt.batching=tt.batching,mt.batchingColor=tt.batchingColor,mt.instancing=tt.instancing,mt.instancingColor=tt.instancingColor,mt.instancingMorph=tt.instancingMorph,mt.skinning=tt.skinning,mt.morphTargets=tt.morphTargets,mt.morphNormals=tt.morphNormals,mt.morphColors=tt.morphColors,mt.morphTargetsCount=tt.morphTargetsCount,mt.numClippingPlanes=tt.numClippingPlanes,mt.numIntersection=tt.numClipIntersection,mt.vertexAlphas=tt.vertexAlphas,mt.vertexTangents=tt.vertexTangents,mt.toneMapping=tt.toneMapping}function Cp(L,tt,mt,ht,ft){tt.isScene!==!0&&(tt=ne),Mt.resetTextureUnits();let Ht=tt.fog,jt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial?tt.environment:null,Gt=ot===null?A.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Ue.workingColorSpace,Yt=ht.isMeshStandardMaterial||ht.isMeshLambertMaterial&&!ht.envMap||ht.isMeshPhongMaterial&&!ht.envMap,oe=D.get(ht.envMap||jt,Yt),ge=ht.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Be=!!mt.attributes.tangent&&(!!ht.normalMap||ht.anisotropy>0),te=!!mt.morphAttributes.position,Oe=!!mt.morphAttributes.normal,An=!!mt.morphAttributes.color,gn=Xs;ht.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(gn=A.toneMapping);let cn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,gi=cn!==void 0?cn.length:0,Qt=ct.get(ht),Ci=M.state.lights;if(Nt===!0&&(qt===!0||L!==U)){let yn=L===U&&ht.id===P;yt.setState(ht,L,yn)}let tn=!1,po=!1;ht.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==Ci.state.version||ft.isBatchedMesh&&Qt.batching===!1||!ft.isBatchedMesh&&Qt.batching===!0||ft.isBatchedMesh&&Qt.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&Qt.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&Qt.instancing===!1||!ft.isInstancedMesh&&Qt.instancing===!0||ft.isSkinnedMesh&&Qt.skinning===!1||!ft.isSkinnedMesh&&Qt.skinning===!0||ft.isInstancedMesh&&Qt.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Qt.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Qt.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Qt.instancingMorph===!1&&ft.morphTexture!==null||Qt.envMap!==oe||ht.fog===!0&&Qt.fog!==Ht||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==yt.numPlanes||Qt.numIntersection!==yt.numIntersection)||Qt.vertexAlphas!==ge||Qt.vertexTangents!==Be||Qt.morphTargets!==te||Qt.morphNormals!==Oe||Qt.morphColors!==An||Qt.morphTargetsCount!==gi||Qt.numLightProbeGrids!==$n(M.state.lightProbeGridArray)?tn=!0:(Qt.outputColorSpace!==Gt||Qt.toneMapping!==gn)&&(po=!0):(tn=!0,Qt.__version=ht.version);let xi=Qt.currentProgram;(tn===!0||po===!0)&&(xi=po===!0?ai(ht,tt,ft,Gt,gn):zi(ht,tt,ft),F&&ht.isNodeMaterial&&F.onUpdateProgram(ht,xi,Qt));let Zh=!1,kr=!1,mo=!1,Ye=xi.getUniforms(),ei=Qt.uniforms;if(V.useProgram(xi.program)&&(Zh=!0,kr=!0,mo=!0),ht.id!==P&&(P=ht.id,kr=!0),Zh||U!==L){V.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Ye.setValue(Q,"projectionMatrix",L.projectionMatrix),Ye.setValue(Q,"viewMatrix",L.matrixWorldInverse);let Xn=Ye.map.cameraPosition;Xn!==void 0&&Xn.setValue(Q,ie.setFromMatrixPosition(L.matrixWorld)),qe.logarithmicDepthBuffer&&Ye.setValue(Q,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ht.isMeshPhongMaterial||ht.isMeshToonMaterial||ht.isMeshLambertMaterial||ht.isMeshBasicMaterial||ht.isMeshStandardMaterial||ht.isShaderMaterial)&&Ye.setValue(Q,"isOrthographic",L.isOrthographicCamera===!0),U!==L&&(U=L,kr=!0,mo=!0)}if(Qt.needsLights&&(Ci.state.sunShadowMap.length>0&&Ye.setValue(Q,"sunShadowMap",Ci.state.sunShadowMap,Mt),Ci.state.directionalShadowMap.length>0&&Ye.setValue(Q,"directionalShadowMap",Ci.state.directionalShadowMap,Mt),Ci.state.spotShadowMap.length>0&&Ye.setValue(Q,"spotShadowMap",Ci.state.spotShadowMap,Mt),Ci.state.pointShadowMap.length>0&&Ye.setValue(Q,"pointShadowMap",Ci.state.pointShadowMap,Mt)),ft.isSkinnedMesh){Ye.setOptional(Q,ft,"bindMatrix"),Ye.setOptional(Q,ft,"bindMatrixInverse");let yn=ft.skeleton;yn&&(yn.boneTexture===null&&yn.computeBoneTexture(),Ye.setValue(Q,"boneTexture",yn.boneTexture,Mt))}ft.isBatchedMesh&&(Ye.setOptional(Q,ft,"batchingTexture"),Ye.setValue(Q,"batchingTexture",ft._matricesTexture,Mt),Ye.setOptional(Q,ft,"batchingIdTexture"),Ye.setValue(Q,"batchingIdTexture",ft._indirectTexture,Mt),Ye.setOptional(Q,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ye.setValue(Q,"batchingColorTexture",ft._colorsTexture,Mt));let ys=mt.morphAttributes;if((ys.position!==void 0||ys.normal!==void 0||ys.color!==void 0)&&X.update(ft,mt,xi),(kr||Qt.receiveShadow!==ft.receiveShadow)&&(Qt.receiveShadow=ft.receiveShadow,Ye.setValue(Q,"receiveShadow",ft.receiveShadow)),(ht.isMeshStandardMaterial||ht.isMeshLambertMaterial||ht.isMeshPhongMaterial)&&ht.envMap===null&&tt.environment!==null&&(ei.envMapIntensity.value=tt.environmentIntensity),ei.dfgLUT!==void 0&&(ei.dfgLUT.value=CA()),kr){if(Ye.setValue(Q,"toneMappingExposure",A.toneMappingExposure),Qt.needsLights&&hb(ei,mo),Ht&&ht.fog===!0&&wt.refreshFogUniforms(ei,Ht),wt.refreshMaterialUniforms(ei,ht,lt,st,M.state.transmissionRenderTarget[L.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let yn=_,Xn=0;for(let Fs of M.state.lightProbeGridArray)Fs.texture!==null&&(yn.textures[Xn]=Fs.texture,yn.min[Xn]=Fs.boundingBox.min,yn.max[Xn]=Fs.boundingBox.max,yn.resolution[Xn]=Fs.resolution,yn.intensity[Xn]=Fs.intensity,Xn++);for(let Fs in yn)yn[Fs].length=Xn;ei.probesSH.value=yn.textures,ei.probesMin.value=yn.min,ei.probesMax.value=yn.max,ei.probesResolution.value=yn.resolution,ei.probesIntensity.value=yn.intensity}Za.upload(Q,Us(Qt),ei,Mt)}if(ht.isShaderMaterial&&ht.uniformsNeedUpdate===!0&&(Za.upload(Q,Us(Qt),ei,Mt),ht.uniformsNeedUpdate=!1),ht.isSpriteMaterial&&Ye.setValue(Q,"center",ft.center),Ye.setValue(Q,"modelViewMatrix",ft.modelViewMatrix),Ye.setValue(Q,"normalMatrix",ft.normalMatrix),Ye.setValue(Q,"modelMatrix",ft.matrixWorld),ht.uniformsGroups!==void 0){let yn=ht.uniformsGroups;for(let Xn=0,Fs=yn.length;Xn<Fs;Xn++){let cx=yn[Xn];H.update(cx,xi),H.bind(cx,xi)}}return xi}function hb(L,tt){L.ambientLightColor.needsUpdate=tt,L.sunLights.needsUpdate=tt,L.sunLightShadows.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function ub(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(L,tt,mt){let ht=ct.get(L);ht.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ht.__autoAllocateDepthBuffer===!1&&(ht.__useRenderToTexture=!1),ct.get(L.texture).__webglTexture=tt,ct.get(L.depthTexture).__webglTexture=ht.__autoAllocateDepthBuffer?void 0:mt,ht.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){let mt=ct.get(L);mt.__webglFramebuffer=tt,mt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(L,tt=0,mt=0){ot=L,it=tt,j=mt;let ht=null,ft=!1,Ht=!1;if(L){let Gt=ct.get(L);if(Gt.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(Q.FRAMEBUFFER,Gt.__webglFramebuffer),nt.copy(L.viewport),C.copy(L.scissor),Z=L.scissorTest,V.viewport(nt),V.scissor(C),V.setScissorTest(Z),P=-1;return}else if(Gt.__webglFramebuffer===void 0)Mt.setupRenderTarget(L);else if(Gt.__hasExternalTextures)Mt.rebindTextures(L,ct.get(L.texture).__webglTexture,ct.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let ge=L.depthTexture;if(Gt.__boundDepthTexture!==ge){if(ge!==null&&ct.has(ge)&&(L.width!==ge.image.width||L.height!==ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Mt.setupDepthRenderbuffer(L)}}let Yt=L.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ht=!0);let oe=ct.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(oe[tt])?ht=oe[tt][mt]:ht=oe[tt],ft=!0):L.samples>0&&Mt.useMultisampledRTT(L)===!1?ht=ct.get(L).__webglMultisampledFramebuffer:Array.isArray(oe)?ht=oe[mt]:ht=oe,nt.copy(L.viewport),C.copy(L.scissor),Z=L.scissorTest}else nt.copy(Dt).multiplyScalar(lt).round(),C.copy(zt).multiplyScalar(lt).round(),Z=re;if(mt!==0&&(ht=k),V.bindFramebuffer(Q.FRAMEBUFFER,ht)&&V.drawBuffers(L,ht),V.viewport(nt),V.scissor(C),V.setScissorTest(Z),ft){let Gt=ct.get(L.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Gt.__webglTexture,mt)}else if(Ht){let Gt=tt;for(let Yt=0;Yt<L.textures.length;Yt++){let oe=ct.get(L.textures[Yt]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Yt,oe.__webglTexture,mt,Gt)}}else if(L!==null&&mt!==0){let Gt=ct.get(L.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Gt.__webglTexture,mt)}P=-1};function lx(L){let tt=ct.get(L);return(tt.__readFormat!==L.format||tt.__readType!==L.type)&&(tt.__readFormat=L.format,tt.__readType=L.type,tt.__formatReadable=qe.textureFormatReadable(L.format),tt.__typeReadable=qe.textureTypeReadable(L.type)),tt}this.readRenderTargetPixels=function(L,tt,mt,ht,ft,Ht,jt,Gt=0){if(!(L&&L.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt){let oe=V.getBoundFramebuffer(Q.READ_FRAMEBUFFER);V.bindFramebuffer(Q.READ_FRAMEBUFFER,Yt);try{let ge=L.textures[Gt],Be=ge.format,te=ge.type;L.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Gt);let Oe=lx(ge);if(Oe.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Oe.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-ht&&mt>=0&&mt<=L.height-ft&&Q.readPixels(tt,mt,ht,ft,O.convert(Be),O.convert(te),Ht)}finally{V.bindFramebuffer(Q.READ_FRAMEBUFFER,oe)}}},this.readRenderTargetPixelsAsync=async function(L,tt,mt,ht,ft,Ht,jt,Gt=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ct.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&jt!==void 0&&(Yt=Yt[jt]),Array.isArray(Yt)&&(Yt=Yt[0]),Yt)if(tt>=0&&tt<=L.width-ht&&mt>=0&&mt<=L.height-ft){let oe=V.getBoundFramebuffer(Q.READ_FRAMEBUFFER);V.bindFramebuffer(Q.READ_FRAMEBUFFER,Yt);let ge=L.textures[Gt],Be=ge.format,te=ge.type;L.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Gt);let Oe=lx(ge);if(Oe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Oe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let An=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,An),Q.bufferData(Q.PIXEL_PACK_BUFFER,Ht.byteLength,Q.STREAM_READ),Q.readPixels(tt,mt,ht,ft,O.convert(Be),O.convert(te),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),V.bindFramebuffer(Q.READ_FRAMEBUFFER,oe);let gn=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await N1(Q,gn,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,An),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Ht),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(An),Q.deleteSync(gn),Ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,mt=0){let ht=Math.pow(2,-mt),ft=Math.floor(L.image.width*ht),Ht=Math.floor(L.image.height*ht),jt=tt!==null?tt.x:0,Gt=tt!==null?tt.y:0;Mt.setTexture2D(L,0),V.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,mt,0,0,jt,Gt,ft,Ht),V.unbindTexture()},this.copyTextureToTexture=function(L,tt,mt=null,ht=null,ft=0,Ht=0){let jt,Gt,Yt,oe,ge,Be,te,Oe,An,gn=L.isCompressedTexture?L.mipmaps[Ht]:L.image;if(mt!==null)jt=mt.max.x-mt.min.x,Gt=mt.max.y-mt.min.y,Yt=mt.isBox3?mt.max.z-mt.min.z:1,oe=mt.min.x,ge=mt.min.y,Be=mt.isBox3?mt.min.z:0;else{let Ye=Math.pow(2,-ft);jt=Math.floor(L.width*Ye),Gt=Math.floor(L.height*Ye),L.isDataArrayTexture?Yt=gn.depth:L.isData3DTexture?Yt=Math.floor(gn.depth*Ye):Yt=1,oe=0,ge=0,Be=0}ht!==null?(te=ht.x,Oe=ht.y,An=ht.z):(te=0,Oe=0,An=0);let cn=O.convert(tt.format),gi=O.convert(tt.type),Qt;tt.isData3DTexture?(Mt.setTexture3D(tt,0),Qt=Q.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Mt.setTexture2DArray(tt,0),Qt=Q.TEXTURE_2D_ARRAY):(Mt.setTexture2D(tt,0),Qt=Q.TEXTURE_2D),V.activeTexture(Q.TEXTURE0),V.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,tt.flipY),V.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),V.pixelStorei(Q.UNPACK_ALIGNMENT,tt.unpackAlignment);let Ci=V.getParameter(Q.UNPACK_ROW_LENGTH),tn=V.getParameter(Q.UNPACK_IMAGE_HEIGHT),po=V.getParameter(Q.UNPACK_SKIP_PIXELS),xi=V.getParameter(Q.UNPACK_SKIP_ROWS),Zh=V.getParameter(Q.UNPACK_SKIP_IMAGES);V.pixelStorei(Q.UNPACK_ROW_LENGTH,gn.width),V.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,gn.height),V.pixelStorei(Q.UNPACK_SKIP_PIXELS,oe),V.pixelStorei(Q.UNPACK_SKIP_ROWS,ge),V.pixelStorei(Q.UNPACK_SKIP_IMAGES,Be);let kr=L.isDataArrayTexture||L.isData3DTexture,mo=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){let Ye=ct.get(L),ei=ct.get(tt),ys=ct.get(Ye.__renderTarget),yn=ct.get(ei.__renderTarget);V.bindFramebuffer(Q.READ_FRAMEBUFFER,ys.__webglFramebuffer),V.bindFramebuffer(Q.DRAW_FRAMEBUFFER,yn.__webglFramebuffer);for(let Xn=0;Xn<Yt;Xn++)kr&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ct.get(L).__webglTexture,ft,Be+Xn),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ct.get(tt).__webglTexture,Ht,An+Xn)),Q.blitFramebuffer(oe,ge,oe+jt,ge+Gt,te,Oe,te+jt,Oe+Gt,Q.DEPTH_BUFFER_BIT,Q.NEAREST);V.bindFramebuffer(Q.READ_FRAMEBUFFER,null),V.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ft!==0||L.isRenderTargetTexture||ct.has(L)){let Ye=ct.get(L),ei=ct.get(tt);V.bindFramebuffer(Q.READ_FRAMEBUFFER,z),V.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Y);for(let ys=0;ys<Yt;ys++)kr?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Ye.__webglTexture,ft,Be+ys):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ye.__webglTexture,ft),mo?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,ei.__webglTexture,Ht,An+ys):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,ei.__webglTexture,Ht),ft!==0?Q.blitFramebuffer(oe,ge,oe+jt,ge+Gt,te,Oe,te+jt,Oe+Gt,Q.COLOR_BUFFER_BIT,Q.NEAREST):mo?Q.copyTexSubImage3D(Qt,Ht,te,Oe,An+ys,oe,ge,jt,Gt):Q.copyTexSubImage2D(Qt,Ht,te,Oe,oe,ge,jt,Gt);V.bindFramebuffer(Q.READ_FRAMEBUFFER,null),V.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else mo?L.isDataTexture||L.isData3DTexture?Q.texSubImage3D(Qt,Ht,te,Oe,An,jt,Gt,Yt,cn,gi,gn.data):tt.isCompressedArrayTexture?Q.compressedTexSubImage3D(Qt,Ht,te,Oe,An,gn.width,gn.height,Yt,cn,gn.data):Q.texSubImage3D(Qt,Ht,te,Oe,An,jt,Gt,Yt,cn,gi,gn):L.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Ht,te,Oe,jt,Gt,cn,gi,gn.data):L.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Ht,te,Oe,gn.width,gn.height,cn,gn.data):Q.texSubImage2D(Q.TEXTURE_2D,Ht,te,Oe,jt,Gt,cn,gi,gn);V.pixelStorei(Q.UNPACK_ROW_LENGTH,Ci),V.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,tn),V.pixelStorei(Q.UNPACK_SKIP_PIXELS,po),V.pixelStorei(Q.UNPACK_SKIP_ROWS,xi),V.pixelStorei(Q.UNPACK_SKIP_IMAGES,Zh),Ht===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&Q.generateMipmap(Qt),V.unbindTexture()},this.initRenderTarget=function(L){ct.get(L).__webglFramebuffer===void 0&&Mt.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Mt.setTextureCube(L,0):L.isData3DTexture?Mt.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Mt.setTexture2DArray(L,0):Mt.setTexture2D(L,0),V.unbindTexture()},this.resetState=function(){it=0,j=0,ot=null,V.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ls}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ue._getUnpackColorSpace()}};var Oi={gameName:"Boot Sprint",multiplayer:{url:"https://amomvlpdwojdelshkgbi.supabase.co",key:"sb_publishable_HP0wGgaxoLOip-BWHAhZKQ_jkCfyipd"}};var I=n=>document.querySelector(n),vt=(n,t,e)=>Math.max(t,Math.min(e,n)),Re=(n,t,e)=>n+(t-n)*e,Le=(n,t)=>Math.atan2(Math.sin(t-n),Math.cos(t-n)),dt={get(n){try{return JSON.parse(localStorage.getItem("bootsprint."+n))}catch{return null}},set(n,t){try{localStorage.setItem("bootsprint."+n,JSON.stringify(t))}catch{}},names(){try{return Object.keys(localStorage).filter(n=>n.startsWith("bootsprint.")).map(n=>n.slice(11))}catch{return[]}},drop(n){try{for(let t of Object.keys(localStorage))t.startsWith("bootsprint.")&&n(t.slice(11))&&localStorage.removeItem(t)}catch{}}},Qm=new Map;function od(n,t){let e=n+JSON.stringify(t||{});return Qm.has(e)||Qm.set(e,new bi({color:n,flatShading:!0,...t})),Qm.get(e)}function wi(n,t,e,i,s=0,r=0,o=0,a){let l=new Kt(new Cn(n,t,e),od(i));return l.position.set(s,r,o),l.castShadow=!0,a?.add(l),l}function by(n,t,e,i,s,r,o){n.fillStyle=r,n.fillRect(t,e,512,i),n.fillStyle="#3d8bff",n.fillRect(t,e+i-10,512,10);let a=i*.5;for(n.font=`700 ${a}px system-ui, sans-serif`;n.measureText(s).width>470;)n.font=`700 ${--a}px system-ui, sans-serif`;n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(s,t+256,e+i/2)}var Sy=n=>{let t=new ws(n);return t.colorSpace=Un,new we({map:t})},wy="#10141c",Ey="#ffffff";function io(n,t,e,i=wy,s=Ey){let r=document.createElement("canvas");return r.width=512,r.height=Math.round(512*e/t),by(r.getContext("2d"),0,0,r.height,n,i,s),new Kt(new qn(t,e),Sy(r))}function Qa(n){let t=new Kt(n.geometry,n.material);return t.rotation.y=Math.PI,t.position.z=-.02,n.add(t),n}function Ty(){let n=new Map,t=[];return{sign(e,i,s,r=wy,o=Ey){let a=Math.round(512*s/i),l=[e,a,r,o].join("|");n.has(l)||n.set(l,{text:e,tall:a,bg:r,fg:o});let c=new Kt(new qn(i,s));return t.push([c,n.get(l)]),c},paint(){let e=[0,0];for(let o of n.values()){let a=e[0]<=e[1]?0:1;o.x=a*516,o.y=e[a],e[a]+=o.tall+4}let i=document.createElement("canvas");i.width=1028,i.height=Math.max(4,...e);let s=i.getContext("2d");for(let o of n.values())by(s,o.x,o.y,o.tall,o.text,o.bg,o.fg);let r=this.surface=Sy(i);for(let[o,a]of t){let l=o.geometry.attributes.uv;o.material=r;for(let c=0;c<l.count;c++)l.setXY(c,(a.x+l.getX(c)*512)/i.width,1-(a.y+(1-l.getY(c))*a.tall)/i.height)}}}}function nn(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function un(n){let t=2166136261;for(let e of n)t=Math.imul(t^e.charCodeAt(0),16777619);return t>>>0}var t0=null;function us(){if(t0)return t0;let n=document.createElement("canvas");n.width=n.height=64;let t=n.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.45,"rgba(255,255,255,.65)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),t0=new ws(n)}function so(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new Se;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let d=n[h],p=0,u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[f].length!==n[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let f=0;f<u.count;++f)d.push(u.getX(f)+h);h+=n[p].attributes.position.count}l.setIndex(d)}for(let h in r){let d=Ay(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let p=0;p<d;++p){let u=[];for(let y=0;y<o[h].length;++y)u.push(o[h][y][p]);let f=Ay(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(f)}}}return l}function Ay(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let d=h.isInterleavedBufferAttribute?Ni:h.gpuType;if(s===-1&&(s=d),s!==d)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new ln(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let p=0,u=h.count;p<u;p++)for(let f=0;f<e;f++){let y=h.getComponent(p,f);a.setComponent(p+d,f,y)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var IA=new Float64Array(1),JP=new Int32Array(IA.buffer);var fs={b:{name:"Straight",turn:[0,0,0]},c:{name:"Bend left",turn:[.21,.21,.21]},d:{name:"Bend right",turn:[-.21,-.21,-.21]},f:{name:"Sharp left",turn:[.8,.4,0]},g:{name:"Sharp right",turn:[-.8,-.4,0]},h:{name:"Left, then right",turn:[.6,-1.1,.5]},j:{name:"Right, then left",turn:[-.6,1.1,-.5]},k:{name:"Climb",climb:[5,7,4],icon:"\u26F0\uFE0F"},l:{name:"Drop",climb:[-5,-7,-4],icon:"\u{1F3A2}"},m:{name:"Jump",has:"ramp",icon:"\u{1F680}"},n:{name:"Tunnel",has:"tunnel",icon:"\u{1F687}"},p:{name:"Loose ground",has:"patch",icon:"\u{1F7E4}"}},Cy=6,e0=20,Ry=1.31,PA=-20,LA=36;function DA(n){let t=0,e=0;for(let i of n){for(let s of fs[i].turn||[])t+=s;for(let s of fs[i].climb||[])e+=s}return{h:t,y:e}}function tl(n,t){if(n.length>=e0)return"The track is as long as it can be.";let{h:e,y:i}=DA([...n,t]);return e>Ry?"The road points as far left as it can. Turn right first.":e<-Ry?"The road points as far right as it can. Turn left first.":i>LA?"That is as high as the road goes. Add a drop first.":i<PA?"That is as low as the road goes. Add a climb first.":""}function As(n){let t=/^made-([0-8])([sz]?)([b-df-hj-np]{6,20})$/.exec(n);if(!t)return null;let e=[];for(let i of t[3]){if(tl(e,i))return null;e.push(i)}return{place:+t[1],sky:t[2],pieces:t[3]}}var Yc=(n,t,e)=>`made-${n}${t}${e.join("")}`;function ad(n){let t=0,e=0,i=0,s=70,r=[];for(let o of n)for(let a=0;a<3;a++)t+=fs[o].turn?.[a]||0,i+=fs[o].climb?.[a]||0,e+=Math.sin(t)*62,s+=Math.cos(t)*62,r.push({x:e,y:i,z:s});return{out:r,h:t}}function ld(n=Math.random){let t=[],e="bccddffgghhjjkkllmmnp",i=11+Math.floor(n()*5);for(let s=0;t.length<i&&s<400;s++){let r=e[Math.floor(n()*e.length)];r===t.at(-1)||!t.length&&fs[r].has||tl(t,r)||t.push(r)}return t}var De={woods:{label:"Pine Woods",emoji:"\u{1F332}",names:[["Fern","Mossy","Timber","Owl","Bracken","Acorn"],["Hollow","Trail","Bend","Dash","Run","Chase"]],sky:[2775992,8239336,16766362],sun:16766346,light:16768174,fill:[13624319,5007924],fog:14275500,cloud:16773340,ground:4166728,hills:[8824248,5212806,2909264],road:6712958,patch:9859402,patchName:"dirt",grip:4.2,dust:10255445,tuft:[5744709,8174407],air:"fireflies",thick:[.6,.75,1.5]},desert:{label:"Red Desert",emoji:"\u{1F3DC}\uFE0F",names:[["Dusty","Copper","Cactus","Mesa","Scorched","Tumble"],["Flats","Canyon","Dash","Drift","Run","Trail"]],sky:[3817372,15757436,16761187],sun:16754240,light:16760184,fill:[16765104,9062960],fog:15770220,cloud:16761776,ground:14258511,hills:[13201530,11030618,8272452],road:5858432,patch:13802072,patchName:"sand",grip:3.5,dust:14726268,tuft:[10127932,11901512],air:"sand",thick:[.6,2.2,1.6]},highlands:{label:"Snow Highlands",emoji:"\u{1F3D4}\uFE0F",names:[["Frosty","Glacier","Icicle","Avalanche","Silver","Snowcap"],["Pass","Ridge","Climb","Slide","Run","Descent"]],sky:[2040934,9268420,16757928],sun:16763328,light:16765644,fill:[12830463,5595262],fog:13084358,cloud:15976928,ground:11977940,hills:[10325184,7038108,4672120],road:5792120,patch:12576503,patchName:"ice",grip:1.8,dust:15267071,tuft:[14674162,12899300],air:"snow",thick:[.6,2.2,1.7]},coast:{label:"Palm Coast",emoji:"\u{1F334}",names:[["Palm","Lagoon","Coral","Driftwood","Seagull","Sandy"],["Bay","Breeze","Boulevard","Dash","Run","Shore"]],sky:[1930449,6472942,16770744],sun:16769696,light:16771524,fill:[14086399,10127964],fog:13625053,cloud:16777215,ground:14928784,hills:[9420996,5939096,4164214],tall:[70,45,22],road:7041668,patch:15257494,patchName:"sand",grip:3.8,dust:15654062,tuft:[7319110,10732119],air:"spray",thick:[.5,.9,1.5],sea:{y:-23,color:2072e3}},city:{label:"Neon City",emoji:"\u{1F303}",names:[["Neon","Midnight","Downtown","Electric","Rooftop","Subway"],["Mile","Avenue","Dash","Rush","Crossing","Run"]],sky:[461602,1908565,9060239],sun:14673663,light:12175615,fill:[10135295,5980024],fog:4140131,dim:.62,cloud:5914502,ground:2830406,hills:[3878763,2762324,1710908],tall:[170,130,85],road:6055040,patch:6258606,patchName:"wet",grip:3.2,dust:11125998,tuft:[4160088,5608554],air:"",thick:[.5,.4,1.4],skyline:!0,stars:!0,towers:!0},blossom:{label:"Blossom Valley",emoji:"\u{1F338}",names:[["Petal","Lantern","Willow","Rosy","Garden","Spring"],["Lane","Stream","Valley","Dash","Run","Path"]],sky:[5083100,11129589,16767970],sun:16773328,light:16772829,fill:[15133951,8097626],fog:15521500,cloud:16777215,ground:8236636,hills:[11122646,8364956,5603170],road:7172224,patch:13216138,patchName:"gravel",grip:4,dust:14205094,tuft:[15241136,9420894],air:"petals",thick:[.6,.9,.8],river:{color:5223654,glow:1},peak:{x:-170,r:210,h:235,color:8360900,top:16251391}},volcano:{label:"Ember Peak",emoji:"\u{1F30B}",names:[["Cinder","Magma","Ashen","Ember","Obsidian","Furnace"],["Climb","Rush","Crater","Dash","Run","Trail"]],sky:[1709360,6957628,16747077],sun:16756848,light:16760984,fill:[14266552,8009e3],fog:9062978,cloud:6042688,ground:4931397,hills:[8010822,5581882,3350572],road:5921898,patch:8219240,patchName:"ash",grip:3.4,dust:10128008,tuft:[7035466,9062964],air:"embers",thick:[.5,1.5,1.5],river:{color:16738842,glow:2.6},peak:{x:-170,r:230,h:250,color:3809840,top:16742954,glow:!0}},moon:{label:"Moon Base",emoji:"\u{1F319}",names:[["Crater","Orbit","Lunar","Eclipse","Tranquil","Starlight"],["Basin","Ridge","Dash","Run","Relay","Hop"]],sky:[131849,461336,2304584],sun:16054271,light:15922431,fill:[9413848,5001315],fog:1843768,dim:.95,cloud:2106940,ground:8290958,hills:[6120311,4869986,3751247],tall:[95,62,34],road:5067880,patch:11580349,patchName:"moon dust",grip:3.4,dust:13488346,tuft:[9672612,7172479],air:"stardust",thick:[1.3,1.1,0],stars:!0,clear:!0,planet:!0,gravity:13},jungle:{label:"Jungle Ruins",emoji:"\u{1F99C}",names:[["Vine","Jade","Monsoon","Parrot","Mango","Canopy"],["Falls","Steps","Trail","Dash","Run","Path"]],sky:[1933212,8835773,16773300],sun:16773296,light:16773832,fill:[14221288,4155948],fog:12573870,cloud:16777215,ground:2914876,hills:[8369572,4622700,2317378],tall:[120,85,50],road:6646900,patch:8016432,patchName:"mud",grip:3.6,dust:9069632,tuft:[4431943,10275900],air:"leaves",thick:[.7,.7,1.3],river:{color:3523248,glow:1}}},Py={classic:{count:38,gap:66,bend:2.3,limit:1.45,hill:15,low:-12,high:22,ramps:5,tunnels:1},fast:{count:34,gap:84,bend:1.6,limit:1.2,hill:15,low:-12,high:24,ramps:4,tunnels:2},twisty:{count:44,gap:54,bend:2.7,limit:1.25,hill:9,low:-10,high:16,ramps:3,tunnels:1},hilly:{count:37,gap:70,bend:1.9,limit:1.2,hill:24,low:-14,high:34,ramps:6,tunnels:1}},NA={count:38,gap:74,sweep:.8,limit:1.25,hill:7,low:-6,high:10,ramps:0,tunnels:0,plain:!0},OA={ramps:0,tunnels:0},s0=n=>n==="lesson"?NA:n==="made"?OA:Py[n],Ln=[["Fernway","woods","classic"],["Palm Breeze","coast","fast"],["Dust Devil Dash","desert","fast"],["Petal Run","blossom","classic"],["Neon Mile","city","classic"],["Icicle Pass","highlands","hilly"],["Cinder Climb","volcano","hilly"],["Owlwood Twist","woods","twisty"],["Lagoon Leap","coast","hilly"],["Stone Arch Sprint","desert","hilly"],["Lantern Lane","blossom","twisty"],["After Dark Alley","city","twisty"],["Frostbite Switchbacks","highlands","twisty"],["Magma Rush","volcano","fast"],["Crater Hop","moon","hilly"],["Jade Steps","jungle","classic"],["Starlight Relay","moon","fast"],["Monsoon Mile","jungle","twisty"]],ro={rain:{emoji:"\u{1F327}\uFE0F",label:"rain",sky:[3818575,6648188,10530228],fog:9411748,light:14674160,dim:.42,slick:.84,mix:.92,haze:.0052,dust:14871796},snow:{emoji:"\u{1F328}\uFE0F",label:"snowstorm",sky:[8029858,11121864,14213097],fog:12831962,light:15660031,dim:.55,slick:.82,mix:.88,haze:.0062,dust:16054527},sand:{emoji:"\u{1F32A}\uFE0F",label:"sandstorm",sky:[8213048,12616784,14857076],fog:13671010,light:16763024,dim:.55,slick:.88,mix:.8,haze:.0062,dust:14726268},ash:{emoji:"\u{1F32B}\uFE0F",label:"falling ash",sky:[1446682,4008753,9263685],fog:6111810,light:16758928,dim:.7,slick:.88,mix:.7,haze:.0048,dust:9274248},meteors:{emoji:"\u2604\uFE0F",label:"meteor shower",sky:[657174,2364986,7027278],fog:3811904,light:16767416,dim:.8,slick:.88,mix:.6,haze:.0034,dust:13488346}},r0={desert:"sand",highlands:"snow",volcano:"ash",moon:"meteors"},cd={rain:"rain",snow:"snowstorm",sand:"sandstorm",ash:"ashfall",meteors:"meteors"};function o0(n){let t=r0[n]||"rain",e=De[n],i=ro[t],s=e.dim?.6:1,r=(o,a)=>new Rt(o).lerp(new Rt(a).multiplyScalar(s),i.mix).getHex();return{...e,sky:e.sky.map((o,a)=>r(o,i.sky[a])),hills:e.hills.map(o=>new Rt(o).lerp(new Rt(i.fog).multiplyScalar(s),.45).getHex()),fog:r(e.fog,i.fog),haze:i.haze,ground:new Rt(e.ground).lerp(new Rt(i.fog).multiplyScalar(s),.22).multiplyScalar(t==="rain"?.78:.95).getHex(),cloud:r(e.cloud,i.sky[1]),light:i.light,dim:i.dim*(e.dim||1),slick:i.slick,dust:i.dust,storm:t,emoji:i.emoji,weather:i.label,stars:t==="meteors",starsWere:e.stars}}var n0=n=>new Rt(n).lerp(new Rt(791860),.78).getHex(),a0=n=>({...n,hills:n.hills.map(n0),peak:n.peak&&{...n.peak,color:n0(n.peak.color),top:n.peak.glow?n.peak.top:n0(n.peak.top)},sky:[330270,1187911,3360636],sun:15265535,light:11518719,fill:[4873372,2041408],fog:1515842,dim:.3,cloud:2503002,stars:!0,night:!0}),Uo=n=>n.storm?o0(n.place):n.night?a0(De[n.place]):De[n.place],Ly="2027-01-08",i0=9;function UA(n){let t=Math.round((Date.parse(n)-Date.parse(Ly))/864e5),e=Math.floor(t/i0),i=r=>{let o=nn(un("places "+r)),a=Object.keys(De).slice(0,i0),l=[];for(;a.length;)l.push(...a.splice(Math.floor(o()*a.length),1));return l},s=i(e);return e&&s[0]===i(e-1).at(-1)&&([s[0],s[1]]=[s[1],s[0]]),s[t%i0]}function ps(n){let t=/^tour-(\d{1,2})(m?)([sn]?)$/.exec(n),e=Ln[+t?.[1]-1];if(e)return{name:e[0],place:e[1],layout:e[2],old:!1,mirror:!!t[2],storm:t[3]==="s",night:t[3]==="n",base:`tour-${t[1]}`};if(n==="lesson")return{name:"Driving lesson",place:"coast",layout:"lesson",old:!1,mirror:!1,storm:!1,base:n};let i=As(n);if(i){let w=nn(un(n+"name")),_=Object.keys(De)[i.place],[E,M]=De[_].names,g=S=>S[Math.floor(w()*S.length)];return{name:`${g(E)} ${g(M)}`,place:_,layout:"made",old:!1,mirror:!1,storm:i.sky==="s",night:i.sky==="z",base:n,pieces:i.pieces}}let s=/^\d{4}-/.test(n)&&n<"2027-01-01",r=/^\d{4}-\d\d-\d\d$/.test(n)&&n>=Ly&&!isNaN(Date.parse(n)),o=r||/^practice-.{6}/.test(n),a=nn(un(n))(),l=Object.keys(De).slice(0,s?3:o?9:7),c=r?UA(n):l[Math.floor(a*l.length)],h=nn(un(n+"name")),[d,p]=De[c].names,u=w=>w[Math.floor(h()*w.length)],f=`${u(d)} ${u(p)}`,y=Object.keys(Py),m=s?"classic":y[Math.floor(h()*y.length)],x=!s&&h()<.2,v=r&&!x&&nn(un(n+"night"))()<.25;return{name:f,place:c,layout:m,old:s,mirror:!1,storm:x,night:v,base:n}}function ee(n){return so(n.map(([t,e,i=0,s=0,r=0,o=0])=>{let a=t.index?t.toNonIndexed():t;a.deleteAttribute("uv"),o&&a.rotateZ(o),a.translate(i,s,r);let l=new Rt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);return a.setAttribute("color",new ln(h,3)),a}))}var Jt=(n,t,e,i=7)=>new li(n,t,e,i),Ke=(n,t,e=8)=>new Zr(n,t,e),Ft=(n,t,e)=>new Cn(n,t,e),Xi=(n,t=0)=>new hs(n,t),yr=(n,t)=>{let e=new In(n,10,5);return e.scale(1,t/n*2,1),e},Iy=(n,t,e,i)=>{let s=new Zr(t,n,3);return s.scale(1,1,.16),s.rotateX(Math.PI/2),s.translate(0,0,n/2),s.rotateX(i),s.rotateY(e),s},FA=(n,t,e)=>{let i=new Vi([new Et(-n/2,0),new Et(n/2,0),new Et(0,t)]),s=new fr(i,{depth:e,bevelEnabled:!1});return s.translate(0,0,-e/2),s},kA=()=>{let n=new Vi([new Et(-2.1,0),new Et(.2,0),new Et(.2,5.6)]),t=new fr(n,{depth:.06,bevelEnabled:!1});return t.rotateY(Math.PI/2),t},Rs=new we({vertexColors:!0}),ds=n=>{let t=ee(n),e=t.attributes.color;for(let i=0;i<e.array.length;i++)e.array[i]*=1.9;return t},hd={woods:()=>[ee([[Jt(.3,.45,2),7030572,0,1],[Ke(2.7,3.6),2256956,0,3.3],[Ke(2.1,3.2),2918471,0,4.9],[Ke(1.4,2.6),4629589,0,6.4]]),ee([[Jt(.28,.4,2.6),7030572,0,1.3],[new hs(2.1,0),6989882,0,3.9],[new hs(1.5,0),9223234,1.1,4.8],[new hs(1.3,0),5216828,-1.2,3.4]]),ee([[new ni(1.5),9147012,0,.6]])],desert:()=>[ee([[Jt(.55,.65,5,8),4160850,0,2.5],[new In(.55,8,4),4160850,0,5],[Jt(.34,.34,1.4),4951388,.95,2.4,0,Math.PI/2],[Jt(.36,.36,1.8),4951388,1.6,3.2],[new In(.36,7,4),4951388,1.6,4.1],[Jt(.32,.32,1.1),4951388,-.85,3.2,0,Math.PI/2],[Jt(.33,.33,1.3),4951388,-1.35,3.8]]),ee([[Jt(1.9,2.4,3.2,7),11558975,0,1.6],[Jt(1.4,1.75,2.2,7),12875082,.2,4.2],[Jt(1.1,1.3,.7,7),9324084,.2,5.6]]),ee([[new ni(1.6),11888703,0,.5],[new ni(.8),13206614,1.7,.2]])],highlands:()=>[ee([[Jt(.25,.35,1.4),5917252,0,.7],[Ke(2.2,4.2,7),3036240,0,3],[Ke(1.6,3.2,7),3893344,0,4.9],[Ke(.95,2,7),15922943,0,6.2]]),ee([[Ke(2.6,4.6,5),7831708,0,2.3],[Ke(1.15,2,5),16054271,0,3.75]]),ee([[new ni(1.7),9410476,0,.6],[new ni(1),15660027,.2,1.6]])],coast:()=>{let n=[],t=[],e=i=>.05*i*i;for(let i=0;i<6;i++)n.push([Jt(.2,.28,1.35,6),i%2?10122832:8807487,e(i),.65+i*1.2,0,-.09*i]);for(let i=0;i<8;i++)t.push([Iy(3.3,.62,i/8*Math.PI*2,.42),i%2?4168266:6010194,e(6)-.05,7.7]);return[ee([...n,...t,[Xi(.26),7031340,e(6)-.3,7.45,.2],[Xi(.26),7031340,e(6)+.15,7.4,-.25]]),ee([[Xi(1.3,1),5085768,0,.7],[Xi(1,1),7189070,1.1,.5],[Xi(.3),16740241,.3,1.9,.5],[Xi(.26),16765788,1.3,1.4,.3],[Xi(.26),16740241,-.6,1.5,-.6]]),ee([[new ni(1.4),13218956,0,.4],[new ni(.8),14469538,1.4,.1]])]},city:()=>[ee([[Ft(1.8,.8,1.8),5857656,0,.4],[Jt(.16,.2,2.4,6),5522236,0,1.9],[Xi(1.35,1),4164188,0,3.8],[Xi(.9,1),5217644,.8,4.5]]),ee([[Jt(.12,.16,6,6),3817560,0,3],[Ft(.5,3.2,1.5),1448492,0,5.2]]),ee([[Ft(3.2,1.1,1.3),5660280,0,.5],[Ft(3.4,.2,1.5),8094882,0,1.1]]),ds([[Ft(.6,2.7,.12),16727972,0,5.2,.55],[Ft(.6,2.7,.12),3135743,0,5.2,-.55],[Ft(.62,.14,1.2),16769126,0,3.9]]),null],blossom:()=>[ee([[Jt(.26,.42,2.8,6),5980216,0,1.4],[Xi(1.9,1),15967936,0,3.9],[Xi(1.4,1),16368597,1.4,4.3,.4],[Xi(1.35,1),15239854,-1.4,3.6,-.3],[Xi(1.1,1),16504803,.1,5.2,-.5]]),ee([0,1,2,3,4,5].flatMap(n=>{let t=Math.sin(n*2.4)*.8,e=Math.cos(n*2.4)*.8,i=5+n*37%5*.5;return[[Jt(.09,.11,i,5),n%2?8826186:7313982,t,i/2,e],[Ke(.55,1.5,4),9420894,t*1.2,i,e],[Ke(.45,1.2,4),7974220,t*1.5,i-1.2,e]]})),ee([[Ft(1,.3,1),10133664,0,.15],[Jt(.2,.26,1.1,6),9080976,0,.8],[Ft(.8,.16,.8),10133664,0,1.4],[Ft(.14,.5,.14),9080976,.27,1.7,.27],[Ft(.14,.5,.14),9080976,-.27,1.7,.27],[Ft(.14,.5,.14),9080976,.27,1.7,-.27],[Ft(.14,.5,.14),9080976,-.27,1.7,-.27],[Ke(.85,.5,4),8225924,0,2.2]]),null,ds([[Ft(.36,.4,.36),16762995,0,1.7]])],volcano:()=>[ee([[Jt(.16,.4,4.6,6),2826790,0,2.3],[Jt(.07,.14,2,5),3484206,.75,3.5,0,-.9],[Jt(.06,.12,1.7,5),3484206,-.65,2.9,.1,.9],[Jt(.05,.1,1.2,5),3484206,.3,4.7,0,-.4]]),ee([[Jt(.85,.95,4.6,6),4866896,0,2.3],[Jt(.75,.85,3.3,6),3946050,1.35,1.6,.4],[Jt(.7,.8,2.3,6),5656672,-1.1,1.1,.7],[Jt(.65,.75,1.6,6),4537930,.4,.8,1.4]]),ee([[new ni(1.5),3813432,0,.5],[new ni(.75),4865092,1.6,.2]]),null,ds([[yr(2.5,.14),16734740,.3,.02],[yr(1.5,.2),16752688,.5,.03]])],moon:()=>[ee([[new ni(1.7),9277854,0,.7],[new ni(1.05),10725299,1.9,.35,.5],[new ni(.7),7633030,-1.5,.25,.9]]),ee([[Ke(.7,3.4,5),5925532,0,1.6],[Ke(.5,2.3,5),7044272,.8,1,.3,-.35],[Ke(.45,1.9,5),5069964,-.7,.8,-.2,.4],[new ni(.9),7633030,0,.1,.6]]),ee([...Array.from({length:11},(n,t)=>{let e=t/11*Math.PI*2;return[Ke(1.25,1.2+t*5%3*.16,5),t%2?10330541:9080475,Math.sin(e)*3,.15,Math.cos(e)*3]}),[yr(2.6,.1),5001310,0,.12]]),ds([[Ke(.3,1.45,5),8381439,0,2.62],[Ke(.2,.9,5),12033023,1.16,1.95,.3,-.35],[Ke(.19,.8,5),8381439,-1.03,1.55,-.2,.4]]),null],jungle:()=>[ee([[Jt(.34,.75,6.4,7),6967094,0,3.2],[Ke(1,1.3,5),5915184,.4,.5,.3],[yr(3.4,1),2323514,0,6.6],[yr(2.6,.9),3117128,.7,7.6,.4],[yr(1.7,.8),5615694,-.4,8.5,-.3],[Jt(.05,.05,3,4),5216828,2.2,5,.6],[Jt(.05,.05,2.2,4),5216828,-2.1,5.4,-.9],[Jt(.05,.05,2.6,4),4164154,.4,5.2,-2.3]]),ee([[Jt(.2,.3,1.8,6),8032069,0,.9],...Array.from({length:7},(n,t)=>[Iy(3,.72,t/7*Math.PI*2,.12+t%2*.28),t%2?4039498:7127118,0,1.9+t%3*.22]),[Ke(.24,.9,5),16734794,0,2.7]]),ee([[Ft(1.5,1.1,1.5),10132614,0,.5],[Jt(.55,.62,2.6,8),11184527,.1,2.2],[Ft(1.4,.4,1.4),9145976,.1,3.6],[Ft(1.1,.8,.9),9145976,1.8,.3,.5,.3],[yr(.95,.2),6266954,.1,3.82],[yr(.8,.16),6266954,1.8,.72,.5]])]},ud={woods:()=>({solid:ee([[Jt(2.1,3.3,13,8),15327954,0,6.5],[Jt(2.5,2.5,.5,8),8016440,0,12.8],[Ke(2.6,3,8),10829871,0,14.6],[Ft(1.5,2.4,.3),6111280,0,1.2,3.15],...[0,1,2,3].flatMap(n=>{let t=n*Math.PI/2+.5;return[[Ft(.3,9.4,.2),6111280,-Math.sin(t)*4.7,12.6+Math.cos(t)*4.7,3,t],[Ft(1.5,7,.08),16051933,-Math.sin(t)*5.4+Math.cos(t)*.8,12.6+Math.cos(t)*5.4+Math.sin(t)*.8,2.95,t]]})]),glow:null,off:38}),desert:()=>({solid:ee([[Jt(3.4,5,10,8),11031866,0,5],[Jt(2.2,3,6,8),12875082,0,13],[new ni(4.2),11558975,.4,19],[Jt(4.6,6,8,9),12083778,11,4,-3],[Jt(4.9,4.7,1.6,9),9324084,11,8.8,-3]]),glow:null,off:46}),highlands:()=>({solid:ee([[Ft(9,4,7),8015412,0,2],[Ft(9.2,.5,7.2),6109734,0,4.1],[FA(10.4,3.6,8.6),15922943,0,4.3],[Ft(1.1,3.4,1.1),7171964,2.8,7,-1],[Ft(1.4,2.4,.2),4861472,0,1.2,3.55]]),glow:ds([[Ft(1.3,1.2,.12),16761450,-2.7,2.3,3.55],[Ft(1.3,1.2,.12),16761450,2.7,2.3,3.55]]),off:34}),coast:()=>({solid:ee([[Jt(4.4,5,1.6,10),12167300,0,.6],...[0,1,2,3,4].map(n=>[Jt(2.5-n*.22,2.72-n*.22,3.4,12),n%2?14694460:16250094,0,3+n*3.4]),[Jt(2.3,2.3,.4,12),3095116,0,18.4],[Ke(1.7,1.7,12),13184820,0,21.4]]),glow:ds([[Jt(1.15,1.15,2,12),16771496,0,19.6]]),off:40}),city:()=>({solid:ee([[new Yn(13,.35,6,40),8423592,0,17],[Ft(1,19,1),5857656,-4,8.6,1.6,-.42],[Ft(1,19,1),5857656,4,8.6,1.6,.42],[Ft(14,.8,6),3817560,0,.4],...Array.from({length:6},(n,t)=>[Ft(.16,26,.16),7041940,0,17,0,t*Math.PI/6])]),glow:ds([[new Yn(12.3,.16,5,40),3135743,0,17,.3],...Array.from({length:12},(n,t)=>{let e=t/12*Math.PI*2;return[Ft(1.5,1.6,1.4),[16727972,16769126,3135743][t%3],Math.sin(e)*13,17+Math.cos(e)*13-1,0]})]),off:52}),blossom:()=>({solid:ee([[Ft(9.4,.9,9.4),9278098,0,.3],...[0,1,2,3,4].flatMap(n=>{let t=6.6-n*.85,e=2+n*3.1;return[[Ft(t,2.4,t),n%2?15852752:15325376,0,e],[Ke(t*1.06,1.3,4),4020840,0,e+1.75],[Ft(t*1.24,.16,t*1.24),11028542,0,e+1.16]]}),[Jt(.1,.16,3,5),14066748,0,18]]),glow:ds([0,1,2,3].map(n=>[Ft(1.2,1.1,.1),16762995,0,2+n*3.1,(6.6-n*.85)/2+.03])),off:38}),volcano:()=>({solid:ee([[Ke(4.6,22,6),3090224,0,10.5],[Ke(3.4,14,6),3879484,5.6,6.6,1.5],[Ke(2.8,10,6),2761258,-4.6,4.6,2]]),glow:ds([[yr(7.4,.3),16734740,.6,.1,.6],[Ft(.34,7,.3),16742946,.7,5,3.05,.12],[Ft(.26,5,.3),16752688,-.9,3.4,3.4,-.1]]),off:36}),moon:()=>({solid:ee([[new In(6,14,7,0,Math.PI*2,0,Math.PI/2),15133170,0,.4],[Jt(6.3,6.6,1.2,14),9146790,0,.4],[new In(3.6,12,6,0,Math.PI*2,0,Math.PI/2),13883622,9.4,.4,1.5],[Jt(3.8,4,1,12),9146790,9.4,.3,1.5],[Jt(1.1,1.1,5,8),11844299,5.6,1.3,1,Math.PI/2],[new In(2.8,12,6,0,Math.PI*2,0,Math.PI/2),13883622,-8.6,.4,2],[Jt(3,3.2,.9,12),9146790,-8.6,.3,2],[Jt(.9,.9,4,8),11844299,-5.4,1.1,1,Math.PI/2],[Jt(.18,.34,15,6),10133942,-3,7.5,-6.5],[Ft(2.6,.16,.16),10133942,-3,11.5,-6.5],[Jt(.25,.35,5,6),10133942,12.6,2.5,-5],[Jt(3.2,.5,1.5,12),15790840,12.6,5.6,-4.8,.7]]),glow:ds([...[-2,-1,0,1,2].map(n=>[Ft(1,.8,.3),16766090,Math.sin(n*.42)*5.85,2.1,Math.cos(n*.42)*5.85]),[Ft(1.5,.7,.3),8381439,9.4,1.8,4.9],[Ft(1.2,.6,.3),8381439,-8.6,1.6,4.6],[Xi(.42),16738906,-3,15.2,-6.5]]),off:40,grow:1.6}),jungle:()=>({solid:ee([...[0,1,2,3,4].map(n=>[Ft(20-n*3.6,3,20-n*3.6),n%2?10855820:11907993,0,1.4+n*3]),...[0,1,2,3,4].map(n=>[Ft(20.4-n*3.6,.35,20.4-n*3.6),7314005,0,2.95+n*3]),...Array.from({length:10},(n,t)=>[Ft(4.4,1.5,1),13026216,0,.7+t*1.5,10.8-t*.9]),[Ft(4.6,3.4,4.2),10132614,0,16.6],[Ft(5.4,.7,5),11907993,0,18.6],[Ft(1.6,2.4,.3),3095092,0,16.2,2.1],[Jt(.5,.7,1.6,7),9145976,-4.6,.9,12],[Jt(.5,.7,1.6,7),9145976,4.6,.9,12]]),glow:ds([[Ke(.5,1.3,6),16752688,-4.6,2.3,12],[Ke(.5,1.3,6),16752688,4.6,2.3,12],[Ft(1,1.6,.1),16758872,0,15.9,2.3]]),off:42,grow:1.3})},Dy=()=>ee([[Ft(1.6,.7,4.6),16250094,0,.3],[Ft(1.7,.2,4.7),3108804,0,.62],[Jt(.07,.09,6.4,5),9071176,0,3.8,.3],[kA(),16777215,0,1]]);function fd(){let n=document.createElement("canvas"),t=8,e=16;n.width=t*8,n.height=e*8;let i=n.getContext("2d"),s=nn(11);i.fillStyle="#000",i.fillRect(0,0,n.width,n.height);for(let l=0;l<t;l++)for(let c=0;c<e;c++)s()<.5&&(i.fillStyle=["#ffd79a","#ffc06a","#9fd8ff","#ff9ad0"][Math.floor(s()**1.6*4)],i.globalAlpha=.45+s()*.55,i.fillRect(l*8+2,c*8+2,4,5));let r=new ws(n);r.wrapS=r.wrapT=Vr,r.colorSpace=Un;let o=Object.assign(new bi({color:3094624,emissive:16777215,emissiveMap:r,emissiveIntensity:.95}),{userData:{own:!0,maps:[r]}});return[[13,26,13],[16,44,15],[13,68,13]].map(([l,c,h])=>{let d=new Cn(l,c+24,h),p=d.attributes.uv,u=d.attributes.normal;for(let y=0;y<p.count;y++)p.setXY(y,u.getY(y)?.01:p.getX(y)*l/16,u.getY(y)?.01:p.getY(y)*(c+24)/32);d.translate(0,c/2-12,0);let f=y=>ds([[Ft(l+.5,.35,.3),y,0,c-.6,h/2+.1],[Ft(l+.5,.35,.3),y,0,c-.6,-h/2-.1],[Ft(.3,.35,h+.5),y,l/2+.1,c-.6],[Ft(.3,.35,h+.5),y,-l/2-.1,c-.6],[Ft(.4,c*.55,.4),y,l/2+.05,c*.7,h/2+.05]]);return{geo:d,material:o,frames:[16727972,3135743,16763210].map(f)}})}var Ny=52,BA=2.4,zA=1.25,HA=130,c0=n=>Object.assign(n,{userData:{own:!0}}),GA=new Rt(1318204),Oy=n=>n.lerp(GA,.86),el=(n,t)=>c0(new we({map:us(),color:n,transparent:!0,opacity:t,blending:Zn,depthWrite:!1,fog:!1}));function h0(n){let t=new Ec(16773590,62,130,.52,.8,.6);n.add(t,t.target);let e=[-.62,.62].map(i=>{let s=new Gi(c0(new Di({map:us(),color:16773590,transparent:!0,blending:Zn,depthWrite:!1})));return s.scale.setScalar(.9),s.userData.side=i,s.userData.moving=!0,n.add(s),s});return{frame(i){let s=Math.sin(i.h),r=Math.cos(i.h);t.position.set(i.x+s*2.4,i.y+5,i.z+r*2.4),t.target.position.set(i.x+s*24,i.y-.5,i.z+r*24);for(let o of e)o.position.set(i.x+s*2.12+r*o.userData.side,i.y+.62,i.z+r*2.12-s*o.userData.side)}}}var l0=null;function dd(n,t){t&&!n.userData.ahead&&(l0||={geo:new qn(6,17).rotateX(-Math.PI/2).translate(0,.1,10),mat:el(16773324,.3)},n.add(n.userData.ahead=new Kt(l0.geo,l0.mat))),n.userData.ahead&&(n.userData.ahead.visible=t)}function Uy(n,t){let e=[],i=t.spokes,s=t.half+BA,r=(v,w,_,E)=>{t.clear(v,w)&&e.push({x:v,z:w,face:Math.atan2(-E,_),lean:0,spin:0,way:0,down:!1})};for(let v of t.rings)for(let w=0,_=Math.round(Math.PI*2*v/Ny/2)*2;w<_;w++){let E=(w+.5)/_*Math.PI*2,M=w%2?1:-1,g=Math.sin(E),S=Math.cos(E);i.every(R=>Math.abs(Math.atan2(Math.sin(E-R),Math.cos(E-R)))*v>20)&&r(g*(v+s*M),S*(v+s*M),g*M,S*M)}for(let v of i)for(let w=44,_=0;w<t.ring-20;w+=Ny,_++){if(t.rings.some(S=>Math.abs(S-w)<20))continue;let E=_%2?1:-1,M=Math.cos(v)*E,g=-Math.sin(v)*E;r(Math.sin(v)*w+M*s,Math.cos(v)*w+g*s,M,g)}let o=(v,w)=>{let _=new Mi(v,w,e.length);return _.frustumCulled=!1,n.add(_),_},a=o(ee([[Jt(.09,.15,6.4,8),5857914,0,3.2],[Ft(2.3,.12,.12),5857914,-1.1,6.3],[Ft(1,.16,.4),3949398,-2.1,6.27]]),Dn);a.castShadow=!0;let l=o(ee([[Ft(.84,.06,.3),16777215,-2.1,6.17]]),c0(new we({color:t.night?new Rt(16765066).multiplyScalar(3):15986658}))),c=new qn(26,26).rotateX(-Math.PI/2).translate(-3.6,.075,0),h=t.night?o(c,el(16762490,.55)):null,d=new en,p=new $,u=new $(0,1,0),f=new Hi;function y(v,w){d.position.set(v.x,0,v.z),d.scale.setScalar(1),f.setFromAxisAngle(u,v.face),d.quaternion.setFromAxisAngle(p.set(Math.cos(v.way),0,-Math.sin(v.way)),v.lean).multiply(f),d.updateMatrix(),a.setMatrixAt(w,d.matrix),a.instanceMatrix.needsUpdate=!0,d.scale.setScalar(v.down?0:1),d.updateMatrix(),l.setMatrixAt(w,d.matrix),l.instanceMatrix.needsUpdate=!0,h&&(h.setMatrixAt(w,d.matrix),h.instanceMatrix.needsUpdate=!0)}e.forEach(y);let m=t.night?h0(n):null,x=0;return{posts:e,count(){let v=x;return x=0,v},update(v,w){let _=Math.hypot(v.vx,v.vz),E=Math.sin(v.h),M=Math.cos(v.h);e.forEach((g,S)=>{let R=g.x-v.x,A=g.z-v.z,N=Math.abs(R)+Math.abs(A);if(g.down&&g.spin&&(g.spin+=Math.sin(Math.max(.2,g.lean))*9*w,g.lean+=g.spin*w,g.lean>1.53&&(g.lean=1.53,g.spin=g.spin>1.2?-g.spin*.22:0),g.moved=!0),g.down){N>HA*1.4&&(g.down=!1,g.lean=g.spin=0,g.moved=!0);return}if(N>4||_<2||v.y>5)return;let F=Math.max(-1.2,Math.min(1.2,R*E+A*M));Math.hypot(R-E*F,A-M*F)>zA||(Object.assign(g,{down:!0,moved:!0,way:Math.atan2(v.vx,v.vz),spin:1.6+_*.07}),x++,v.vx*=.985,v.vz*=.985)})},frame(v){e.forEach((w,_)=>{w.moved&&(y(w,_),w.moved=!1)}),m?.frame(v)}}}var le=8,fn=2,Fo=$,u0=200,Qn=(n,t)=>n.bank*vt(t,-le-1,le+1),Fy=[["KERBSTONE TYRES","#16c7b7"],["VELTRA FUEL","#ffb21f"],["BRAKEWELL","#38a5ff"],["PISTONLEAF OIL","#8fd14f"],["TORQUELLO","#ff5d73"]];function VA(){let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d"),i=nn(7),s=o=>(o+le)/(le*2)*512;e.fillStyle="#dcdcdc",e.fillRect(0,0,512,512);for(let o of[-4.2,0,4.2])for(let a of[-1.05,1.05]){let l=s(o+a),c=26,h=e.createLinearGradient(l-c,0,l+c,0);h.addColorStop(0,"rgba(20,20,25,0)"),h.addColorStop(.5,"rgba(20,20,25,.24)"),h.addColorStop(1,"rgba(20,20,25,0)"),e.fillStyle=h,e.fillRect(l-c,0,c*2,512);for(let d=0;d<5;d++)e.fillStyle=`rgba(15,15,18,${.06+i()*.1})`,e.fillRect(l-12+i()*24,i()*512,1+i()*2,40+i()*160)}for(let o=0;o<4e4;o++){let a=180+Math.floor(i()*75);e.fillStyle=`rgba(${a},${a},${a},.6)`,e.fillRect(i()*512,i()*512,1+i(),1+i())}let r=new ws(t);return r.wrapS=r.wrapT=Vr,r.colorSpace=Un,r}var vr=VA(),ko=new Wi({color:14673132,metalness:.8,roughness:.38,side:Je}),Dn=new bi({vertexColors:!0,flatShading:!0}),f0=new we({color:new Rt(16767392).multiplyScalar(2.4)});function d0(n,t){let e=new ze,i=y=>Object.assign(y,{userData:{own:!0}}),s=new In(760,32,40),r=[],o=new Rt,[a,l,c]=n.sky.map(y=>new Rt(y)),h=s.attributes.position;for(let y=0;y<h.count;y++){let m=h.getY(y);m<110?o.lerpColors(c,l,vt(m/110,0,1)):o.lerpColors(l,a,vt((m-110)/260,0,1)),r.push(o.r,o.g,o.b)}s.setAttribute("color",new Zt(r,3)),e.add(new Kt(s,i(new we({vertexColors:!0,side:Pn,fog:!1,depthWrite:!1,toneMapped:!0}))));let d=new Fo(190,115,600),p=new Gi(i(new Di({map:us(),color:n.sun,fog:!1,transparent:!0,opacity:n.storm?.22:n.night?.2:n.stars?.3:.75,blending:Zn,depthWrite:!1})));p.position.copy(d),p.scale.set(...n.clear||n.night?[170,170,1]:[420,300,1]),e.add(p);let u=new Kt(new Yr(30,32),i(new we({color:new Rt(n.sun).multiplyScalar(n.stars?1.3:3),fog:!1})));u.position.copy(d),u.lookAt(0,0,0),n.storm||e.add(u);for(let y=0;y<(n.clear?0:12);y++){let m=y/12*Math.PI*2+t()*.3,x=560,v=90+t()*150,w=new Gi(i(new Di({map:us(),color:n.cloud,fog:!1,transparent:!0,opacity:(n.storm?.6:.35)+t()*.3,depthWrite:!1})));w.position.set(Math.sin(m)*x,v,Math.cos(m)*x),w.scale.set(160+t()*180,18+t()*30,1),e.add(w)}if(n.stars){let y=[];for(let v=0;v<260;v++){let w=t()*Math.PI*2,_=.25+t()*1.2,E=740;y.push(Math.sin(w)*Math.cos(_)*E,Math.sin(_)*E,Math.cos(w)*Math.cos(_)*E)}let m=new Se;m.setAttribute("position",new Zt(y,3));let x=new qr(m,i(new hr({color:14673663,size:2,sizeAttenuation:!1,fog:!1,transparent:!0,opacity:.8})));x.frustumCulled=!1,e.add(x)}if(n.planet){let y=document.createElement("canvas");y.width=y.height=256;let m=y.getContext("2d"),x=nn(5);m.beginPath(),m.arc(128,128,120,0,7),m.clip(),m.fillStyle="#2a6fd0",m.fillRect(0,0,256,256);for(let E=0;E<9;E++){m.fillStyle=E%3?"#4fa564":"#c2a765",m.beginPath();let M=x()*256,g=x()*256;for(let S=0;S<9;S++){let R=S/9*6.283,A=14+x()*32;m.lineTo(M+Math.cos(R)*A*1.3,g+Math.sin(R)*A)}m.fill()}m.strokeStyle="rgba(255,255,255,.75)",m.lineCap="round";for(let E=0;E<16;E++){m.lineWidth=3+x()*8;let M=x()*256,g=x()*256;m.beginPath(),m.moveTo(M,g),m.quadraticCurveTo(M+24,g-10,M+30+x()*44,g+4),m.stroke()}let v=m.createRadialGradient(168,96,30,128,128,128);v.addColorStop(0,"rgba(4,6,16,0)"),v.addColorStop(.62,"rgba(4,6,16,.18)"),v.addColorStop(1,"rgba(4,6,16,.94)"),m.fillStyle=v,m.fillRect(0,0,256,256);let w=new ws(y);w.colorSpace=Un;let _=new Gi(Object.assign(new Di({map:w,fog:!1,transparent:!0,depthWrite:!1,toneMapped:!1}),{userData:{own:!0,maps:[w]}}));_.position.set(-190,205,610),_.scale.setScalar(150),e.add(_)}if(n.peak){let{x:y,r:m,h:x,color:v,top:w,glow:_}=n.peak,E=.72,M=A=>new Rt(A).lerp(c,_?.14:.32),g=(A,N,F,k,z,Y=1)=>{let it=new Kt(new li(N,A,k-F,18,1,!0),i(new we({color:_&&Y>1?new Rt(z).multiplyScalar(Y):M(z),fog:!1})));it.position.set(y,(F+k)/2-45,590),e.add(it)},S=_?26:8,R=A=>m+(S-m)*(1-(1-A)**1.7);for(let A=0;A<6;A++)g(R(A/6),R((A+1)/6),x*A/6,x*(A+1)/6,!_&&(A+1)/6>E?w:v);if(_){g(S-1,S-5,x-1,x+3,w,2.4);let A=new Gi(i(new Di({map:us(),color:w,fog:!1,transparent:!0,opacity:.55,blending:Zn,depthWrite:!1})));A.position.set(y,x-30,560),A.scale.set(230,170,1),e.add(A)}}function f(y,m,x,v){let w=[],_=[],E=[],M=[],S=(k,z,Y,it)=>{w.push(Math.sin(k)*Y,z,Math.cos(k)*Y),_.push(it.r,it.g,it.b)};for(let k=0;k<84;k++){let z=k/84*Math.PI*2,Y=z+Math.PI*2/84*(.7+t()*.3),it=m*(.3+t()**2*.7)-25;S(z,-70,y,v),S(Y,-70,y,v),S(Y,it,y,x),S(z,-70,y,v),S(Y,it,y,x),S(z,it,y,x);for(let j=0;j<9;j++){let ot=z+(Y-z)*(.12+t()*.76),P=-20+t()*(it+14);if(P>it-5)continue;E.push(Math.sin(ot)*(y-3),P,Math.cos(ot)*(y-3));let U=new Rt(t()<.7?16765066:t()<.5?8378623:16748496);M.push(U.r,U.g,U.b)}}let R=new Se;R.setAttribute("position",new Zt(w,3)),R.setAttribute("color",new Zt(_,3));let A=new Kt(R,i(new we({vertexColors:!0,fog:!1,side:Je})));A.frustumCulled=!1,e.add(A);let N=new Se;N.setAttribute("position",new Zt(E,3)),N.setAttribute("color",new Zt(M,3));let F=new qr(N,i(new hr({vertexColors:!0,size:2.4,sizeAttenuation:!1,fog:!1})));F.frustumCulled=!1,e.add(F)}return n.hills.forEach((y,m)=>{let x=660-m*55,v=96,w=[],_=[],E=new Rt(y).lerp(c,[.5,.28,.08][m]),M=n.patchName==="ice"?new Rt(16180978).lerp(c,[.35,.2,.05][m]):null,g=(n.tall||[150,100,55])[m],S=[];if(n.skyline)return f(x,g,E,E.clone().lerp(c,.3));for(let N=0;N<v;N++)S.push((N%2?.35+t()*.3:.65+t()*.35)*g*(.75+.25*Math.sin(N*.37+m*2)));for(let N=0;N<v;N++){let F=N/v*Math.PI*2,k=(N+1)/v*Math.PI*2,z=S[N],Y=S[(N+1)%v],it=(nt,C)=>[Math.sin(nt)*x,C,Math.cos(nt)*x],j=(nt,C)=>nt.forEach((Z,W)=>{w.push(...Z),_.push(C[W].r,C[W].g,C[W].b)}),ot=E.clone().lerp(c,.35);j([it(F,-70),it(k,-70),it(k,Y-25)],[ot,ot,E]),j([it(F,-70),it(k,Y-25),it(F,z-25)],[ot,E,E]);let P=S[(N+v-1)%v],U=k-F;if(M&&z>g*.62&&z>=P&&z>=Y){let nt=(C,Z)=>[Math.sin(C)*(x-2),Z,Math.cos(C)*(x-2)];j([nt(F,z-25),nt(F-U*.55,z+(P-z)*.55-25),nt(F+U*.55,z+(Y-z)*.55-25)],[M,M,M])}}let R=new Se;R.setAttribute("position",new Zt(w,3)),R.setAttribute("color",new Zt(_,3));let A=new Kt(R,i(new we({vertexColors:!0,fog:!1,side:Je})));A.frustumCulled=!1,e.add(A)}),e}function WA(n,t,e){n.updateMatrixWorld(!0);let i=[],s=new Set([f0,...e]),r=[],o=h=>{h.userData.moving||h.userData.keep||(h.isMesh&&s.has(h.material)?r.push(h):h.isMesh&&!h.isInstancedMesh&&h.material.isMeshLambertMaterial&&!h.material.map&&!h.material.vertexColors&&i.push(h),h.children.forEach(o))};o(n);let a=new Map,l=new $;for(let h of i){let d=h.geometry.index?h.geometry.toNonIndexed():h.geometry.clone();d.deleteAttribute("uv"),d.applyMatrix4(h.matrixWorld);let p=h.material.color,u=d.attributes.position.count,f=new Float32Array(u*3);for(let m=0;m<u;m++)f.set([p.r,p.g,p.b],m*3);d.setAttribute("color",new ln(f,3));let y=t(l.setFromMatrixPosition(h.matrixWorld).z);a.has(y)||a.set(y,[]),a.get(y).push(d),h.geometry.dispose(),h.removeFromParent()}for(let[h,d]of a){let p=new Kt(so(d),Dn);p.castShadow=!0,h.add(p),d.forEach(u=>u.dispose())}let c=new Map;for(let h of r){let d=t(l.setFromMatrixPosition(h.matrixWorld).z),p=d.id+"|"+h.material.id;c.has(p)||c.set(p,{into:d,material:h.material,list:[]}),c.get(p).list.push(h.geometry.applyMatrix4(h.matrixWorld)),h.removeFromParent()}for(let{into:h,material:d,list:p}of c.values())h.add(new Kt(so(p),d)),p.forEach(u=>u.dispose())}function p0(n,t){if(t){n.remove(t.world,t.sky);for(let e of[t.world,t.sky])e.traverse(i=>{i.isSprite||i.geometry?.dispose();let s=i.material;s?.userData?.own?(s.userData.maps?.forEach(r=>r.dispose()),s.dispose()):s?.map&&s.map!==vr&&!i.isSprite&&(s.map.dispose(),s.dispose()),i.dispose?.()})}}function ky(n,t){let e=[new Fo(0,0,-60),new Fo(0,0,0),new Fo(0,0,70)],i=0,s=0,r=e[2].clone();for(let o=0;o<t.count;o++)i=t.sweep?Math.sin(o*t.sweep)*t.limit:vt(i+(n()-.5)*t.bend,-t.limit,t.limit),s=vt(s+(n()-.5)*t.hill,t.low,t.high),r.x+=Math.sin(i)*t.gap,r.z+=Math.cos(i)*t.gap,r.y=s,e.push(r.clone());for(let o=0;o<3;o++)r.x+=Math.sin(i)*55,r.z+=Math.cos(i)*55,e.push(r.clone());return e}function By(n){let{out:t,h:e}=ad(n),i=t.at(-1),s=[[0,0,-60],[0,0,0],[0,0,70],...t.map(r=>[r.x,r.y,r.z])];for(let r=1;r<=3;r++)s.push([i.x+Math.sin(e)*55*r,i.y,i.z+Math.cos(e)*55*r]);return s.map(r=>new Fo(...r))}var zy=(n,t)=>{if(t)for(let e of n)e.x=-e.x;return n},Hy=391;function Gy(n){let{base:t,layout:e,mirror:i,pieces:s}=ps(n);if(s)return By(s);let r=nn(un(t));for(let o=0;o<Hy;o++)r();return zy(ky(r,s0(e)),i)}function Vy(n,t,e){p0(n,e);let i=new ze,s=new ze;i.add(s),n.add(i);let r=new Map,o=(O,B=i)=>{let H=(B===s?"x":"w")+Math.floor(O/u0);if(!r.has(H)){let et=new ze;et.userData.z=(Math.floor(O/u0)+.5)*u0,B.add(et),r.set(H,et)}return r.get(H)},{name:a,place:l,layout:c,old:h,mirror:d,base:p,pieces:u}=ps(t),f=Uo(ps(t)),y=s0(c),m=nn(un(p)),x=nn(un(p+"scenery")),v=nn(un(p+"features"));for(let O=0;O<Hy;O++)m();let w=d0(f,x);n.add(w),n.fog=new bo(f.fog,f.haze||.0023);let _=u?By(u):zy(ky(m,y),d),E=new Ha(_,!1,"centripetal"),M=Math.floor(E.getLength()/fn),g=[];for(let O=0;O<=M;O++){let B=O/M,H=E.getPointAt(B),et=E.getTangentAt(B).setY(0).normalize();g.push({pos:H,t:et,r:new Fo(et.z,0,-et.x),patch:!1,lift:0,curve:0,bank:0})}for(let O=3;O<M-3;O++)g[O].curve=Le(Math.atan2(g[O-3].t.x,g[O-3].t.z),Math.atan2(g[O+3].t.x,g[O+3].t.z))/(6*fn);let S=24,R=M-40,A=R-S,N=O=>Math.floor(S+A*O);for(let O=0;O<6&&!y.plain&&!u;O++){let B=N(.08+O*.15+m()*.05);for(let H=B;H<B+30;H++)g[H]&&(g[H].patch=!0)}for(let O=0;O<y.ramps;O++){let B=N(.14+O*.9/y.ramps+m()*.03);for(let H=0;H<8;H++)g[B+H].lift=2.6*(H+1)/8}let F=[],k=O=>{let B=0,H=1/0;return g.forEach((et,K)=>{let bt=(et.pos.x-O.x)**2+(et.pos.z-O.z)**2;bt<H&&(H=bt,B=K)}),B};[...u||""].forEach((O,B)=>{let H=fs[O].has,et=H&&k(_[2+B*3]),K=H&&k(_[5+B*3]),bt=Math.round((et+K)/2);if(H==="ramp")for(let St=0;St<8;St++)g[bt+St].lift=2.6*(St+1)/8;if(H==="patch")for(let St=et+12;St<K-12;St++)g[St].patch=!0;if(H==="tunnel"){F.push({a:et+14,b:K-12});for(let St=et+14;St<=K-12;St++)g[St].tunnel=!0}}),g.forEach(O=>O.y=O.pos.y+O.lift);let z=O=>g.slice(O-12,O+12).every(B=>!B.lift&&!B.tunnel),Y=[1,2,3,4].map(O=>{let B=N(O/5)+10;for(let H=0;u&&H<90;H++){if(z(B+H))return B+H;if(z(B-H))return B-H}return B});for(let O=0;O<60&&!h&&F.length<y.tunnels;O++){let B=N(.07+v()*.8),H=B+34+Math.floor(v()*26);if(!(H>R-40||Y.some(et=>et>B-10&&et<H+10)||F.some(et=>B<et.b+70&&H>et.a-70))&&!g.slice(B-14,H+20).some(et=>et.lift||Math.abs(et.curve)>.02)){F.push({a:B,b:H});for(let et=B;et<=H;et++)g[et].tunnel=!0}}let it=(O,B=0)=>F.some(H=>O>H.a-B&&O<H.b+B),j=[];if(f.river)for(let O=0;O<4;O++){let B=N(.03+O*.24+v()*.05);j.push({from:B,to:Math.min(M-4,B+70+Math.floor(v()*70)),side:v()<.5?1:-1})}let ot=(O,B,H)=>H>12&&H<24&&j.some(et=>et.side===B&&O>et.from-3&&O<et.to+3),P=(O,B)=>O.map((H,et)=>{let K=0,bt=0;for(let St=Math.max(0,et-B);St<=Math.min(M,et+B);St++)K+=O[St],bt++;return K/bt}),U=P(g.map(O=>O.curve),8).map((O,B)=>g.slice(Math.max(0,B-6),B+12).some(H=>H.lift)||B<S+10?0:vt(-O*6.5,-.12,.12));P(U,5).forEach((O,B)=>g[B].bank=O);let nt=(O,B,H,et,K,bt,St,Ct=!0,Bt=0,xe=M)=>{let sn=[],Wn=[],Ri=[],Bi=new Rt,pi=St===vr;for(let me=Bt;me<xe;me++){let pn=g[me],mn=g[me+1],bn=(ai,Us,ha)=>[ai.pos.x+ai.r.x*Us,(bt&&!(mn.lift<pn.lift)?ai.y:ai.pos.y)+Qn(ai,Us)+ha,ai.pos.z+ai.r.z*Us],Tn=[bn(pn,O,H),bn(pn,B,et),bn(mn,B,et),bn(pn,O,H),bn(mn,B,et),bn(mn,O,H)];Bi.set(K(me));for(let ai of Tn)sn.push(...ai),Wn.push(Bi.r,Bi.g,Bi.b);let $n=me*fn/(le*2),zi=(me+1)*fn/(le*2);Ri.push(0,$n,1,$n,1,zi,0,$n,1,zi,0,zi)}let mi=new Se;mi.setAttribute("position",new Zt(sn,3)),mi.setAttribute("color",new Zt(Wn,3)),mi.setAttribute("uv",new Zt(Ri,2)),mi.computeVertexNormals();let ae=new Kt(mi,St?.isMaterial?St:Object.assign(new bi({vertexColors:!0,side:Je,map:pi?vr:null}),{userData:{own:!pi}}));pi&&(ae.material.userData.own=!0),ae.receiveShadow=Ct,ae.frustumCulled=!1,i.add(ae)},C=f.storm==="rain"?Object.assign(new Wi({vertexColors:!0,side:Je,map:vr,roughness:.3,metalness:.25}),{userData:{own:!0}}):null,Z=O=>C?new Rt(O).multiplyScalar(.62):O;nt(le,-le,0,0,O=>Z(g[O].lift?4033535:g[O].patch?f.patch:f.road),!0,C||vr),nt(.16,-.16,.03,.03,O=>O%6<3&&!g[O].patch&&!g[O].lift?16774872:g[O].patch?f.patch:f.road,!0);for(let O of[-1,1]){let B=(et,K,bt,St,Ct,Bt=!0)=>O>0?nt(K,et,St,bt,Ct,Bt):nt(-et,-K,bt,St,Ct,Bt);B(le-.5,le-.2,.035,.035,et=>g[et].patch?f.patch:15922423);let H=et=>et%2?16250094:14689836;B(le-.05,le+.2,.02,.18,H),B(le+.2,le+.62,.18,.18,H),B(le+.62,le+.82,.18,0,H),B(le+.82,le+1.3,-.02,-.02,()=>3948359),B(le+1.3,26,-.05,-3,()=>f.ground,!1),B(26,80,-3,-28,()=>f.ground,!1),B(80,130,-28,-52,()=>f.ground,!1);for(let[et,K]of[[.42,.62],[.74,.94]])nt(O*(le+.98),O*(le+.98),et,K,()=>16777215,!0,ko,!1)}let W=f.sea&&Object.assign(new Ao({color:f.sea.color,specular:16771520,shininess:38}),{userData:{own:!0}}),J=new Kt(new qn(6e3,6e3),W||od(f.ground));J.rotation.x=-Math.PI/2,J.position.set(0,f.sea?f.sea.y:-58,1200),J.userData.keep=!0,i.add(J);let gt=O=>Object.assign(new we({color:new Rt(f.river.color).multiplyScalar(f.river.glow*O),side:Je}),{userData:{own:!0}});for(let{from:O,to:B,side:H}of j){let et=K=>-.05-(K-le-1.3)/16.7*2.95;nt(H*14.5,H*21.5,et(14.5)+.06,et(21.5)+.06,()=>16777215,!1,gt(.55),!1,O,B),nt(H*16,H*20,et(16)+.1,et(20)+.1,()=>16777215,!1,gt(1),!1,O,B)}for(let{a:O,b:B}of F){for(let ae of[-1,1])nt(ae*(le+.8),ae*10.6,.01,.01,()=>4870504,!1,null,!0,O,B);let H=12,et=[],K=[],bt=new Rt,St=(ae,me,pn,mn,bn,Tn=0)=>{let $n=g[ae],zi=me/H*Math.PI,ai=Math.cos(zi)*(pn+Tn),Us=$n.pos.y+bn+Math.sin(zi)*(mn+Tn);return[$n.pos.x+$n.r.x*ai,Us,$n.pos.z+$n.r.z*ai]},Ct=(ae,me,pn,mn,bn)=>{et.push(...ae,...me,...pn,...ae,...pn,...mn),bt.set(bn);for(let Tn=0;Tn<6;Tn++)K.push(bt.r,bt.g,bt.b)},Bt=Array.from({length:B-O+3},()=>Array.from({length:H+1},()=>v()*2.6)),xe=new Rt(f.ground).multiplyScalar(f.dim?1.25:.82),sn=xe.clone().multiplyScalar(.86);for(let ae=O;ae<B;ae+=2)for(let me=0;me<H;me++){let pn=Math.min(B,ae+2),mn=ae-O,bn=pn-O;Ct(St(ae,me,10.4,9.5,-1.2),St(ae,me+1,10.4,9.5,-1.2),St(pn,me+1,10.4,9.5,-1.2),St(pn,me,10.4,9.5,-1.2),mn/2%6<1?9147832:5857919),Ct(St(ae,me,16,14.5,-4,Bt[mn][me]),St(ae,me+1,16,14.5,-4,Bt[mn][me+1]),St(pn,me+1,16,14.5,-4,Bt[bn][me+1]),St(pn,me,16,14.5,-4,Bt[bn][me]),(mn/2+me)%2?xe:sn)}for(let ae of[O,B])for(let me=0;me<H;me++)Ct(St(ae,me,10.4,9.5,-1.2),St(ae,me+1,10.4,9.5,-1.2),St(ae,me+1,16,14.5,-4,Bt[ae-O][me+1]),St(ae,me,16,14.5,-4,Bt[ae-O][me]),4870248);let Wn=new Se;Wn.setAttribute("position",new Zt(et,3)),Wn.setAttribute("color",new Zt(K,3)),Wn.computeVertexNormals();let Ri=new Kt(Wn,Object.assign(new bi({vertexColors:!0,side:Je}),{userData:{own:!0}}));Ri.castShadow=!0,i.add(Ri);let Bi=[],pi=(ae,me,pn,mn,bn)=>{let Tn=(ha,Cp)=>St(ha,Cp,bn,bn-.9,-1.2),$n=Tn(ae,me),zi=Tn(ae,mn),ai=Tn(pn,mn),Us=Tn(pn,me);Bi.push(...$n,...zi,...ai,...$n,...ai,...Us)};for(let ae=O;ae<B;ae+=2)for(let[me,pn]of[[2.6,2.7],[H-2.7,H-2.6]])pi(ae,me,Math.min(B,ae+2),pn,10.25);for(let ae of[O,B]){let me=g[ae],pn=ae===O?-.08:.08;for(let mn=0;mn<H;mn++){let bn=$n=>($n[0]+=me.t.x*pn,$n[2]+=me.t.z*pn,$n),Tn=[St(ae,mn,10.4,9.5,-1.2),St(ae,mn+1,10.4,9.5,-1.2),St(ae,mn+1,10.8,9.9,-1.2),St(ae,mn,10.8,9.9,-1.2)].map(bn);Bi.push(...Tn[0],...Tn[1],...Tn[2],...Tn[0],...Tn[2],...Tn[3])}}let mi=new Se;mi.setAttribute("position",new Zt(Bi,3)),i.add(new Kt(mi,Object.assign(new we({color:new Rt(l==="city"?3135743:16763274).multiplyScalar(1.7),side:Je}),{userData:{own:!0}})))}let st=new en,lt=(O,B,H,{parent:et=i,shadow:K=!1}={})=>{let bt=new Map;for(let St of H){let Ct=o(St.v.z,et);bt.has(Ct)||bt.set(Ct,[]),bt.get(Ct).push(St)}for(let[St,Ct]of bt){let Bt=new Mi(O,B,Ct.length);Ct.forEach((xe,sn)=>{st.position.copy(xe.v),st.rotation.set(0,xe.rot||0,0),st.scale.setScalar(xe.sc||1),st.updateMatrix(),Bt.setMatrixAt(sn,st.matrix)}),Bt.castShadow=K,Bt.computeBoundingSphere(),St.add(Bt)}},Tt=(O,B,H)=>O.pos.y+Qn(O,H*Math.min(B,le+1))-(B<26?.05+(B-le-1.3)/16.7*2.95:B<80?3+(B-26)/54*25:28+(B-80)/50*24),Lt=(O,B=le+5)=>g.every((H,et)=>et%4||(H.pos.x-O.x)**2+(H.pos.z-O.z)**2>(H.tunnel?Math.max(B,21):B)**2),Dt=O=>!f.sea||O.y>f.sea.y+1.5,zt=[];for(let O=0;O<M;O+=3)for(let B of[-1,1]){if(m()<.25)continue;let H=13+m()*40,et=g[O],K=et.pos.clone().addScaledVector(et.r,B*H);if(!Lt(K))continue;K.y=Tt(et,H,B);let bt={v:K,sc:.7+m()*.8,rot:m()*7};Dt(K)&&!ot(O,B,H)&&zt.push(bt)}let[re,pt,Ot,Nt,qt]=hd[l](),kt=zt.filter((O,B)=>B%5);lt(re,Dn,kt.filter((O,B)=>B%3),{shadow:!0}),lt(pt,Dn,kt.filter((O,B)=>!(B%3)),{shadow:!0}),lt(Ot,Dn,zt.filter((O,B)=>!(B%5))),Nt&&lt(Nt,Rs,kt.filter((O,B)=>!(B%3))),qt&&lt(qt,Rs,zt.filter((O,B)=>!(B%5)));let ie=[];for(let O=0;O<M;O+=2)for(let B of[-1,1]){let H=34+x()*60,et=g[O],K=et.pos.clone().addScaledVector(et.r,B*H).addScaledVector(et.t,x()*4);if(!Lt(K))continue;K.y=Tt(et,H,B);let bt={v:K,sc:.9+x()*1.1,rot:x()*7};Dt(K)&&!f.towers&&ie.push(bt)}if(lt(re,Dn,ie.filter((O,B)=>B%3),{parent:s}),lt(pt,Dn,ie.filter((O,B)=>!(B%3)),{parent:s}),Nt&&lt(Nt,Rs,ie.filter((O,B)=>!(B%3)),{parent:s}),f.towers){let O=[[],[],[]],B=et=>Math.min(...g.map((K,bt)=>bt%3?1/0:Math.hypot(K.pos.x-et.x,K.pos.z-et.z))),H=[];for(let et=4;et<M;et+=9)for(let K of[-1,1])for(let bt of[25,48,72]){let St=g[et],Ct=bt+v()*9,Bt=St.pos.clone().addScaledVector(St.r,K*Ct);if(v()<.12||B(Bt)<21||H.some(sn=>(sn.x-Bt.x)**2+(sn.z-Bt.z)**2<400))continue;Bt.y=Tt(St,Ct,K),H.push(Bt);let xe=bt===25?v()<.75?0:1:Math.floor(v()*3);O[xe].push({v:Bt,rot:Math.atan2(St.t.x,St.t.z),tone:Math.floor(v()*3),far:bt>60})}fd().forEach(({geo:et,material:K,frames:bt},St)=>{lt(et,K,O[St].filter(Ct=>!Ct.far)),lt(et,K,O[St].filter(Ct=>Ct.far),{parent:s}),bt.forEach((Ct,Bt)=>lt(Ct,Rs,O[St].filter(xe=>xe.tone===Bt)))})}let Wt=ud[l](),ne=[];for(let O=0;O<24&&ne.length<3;O++){let B=N(.06+O%3*.3+v()*.24),H=v()<.5?1:-1,et=g[B],K=Wt.off+v()*6,bt=et.pos.clone().addScaledVector(et.r,H*K);bt.y=Tt(et,K,H)-.6,!(!Lt(bt,Wt.off-12)||!Dt(bt)||ne.some(St=>St.v.distanceTo(bt)<250))&&ne.push({v:bt,rot:Math.atan2(-et.r.x*H,-et.r.z*H),sc:Wt.grow||1})}if(lt(Wt.solid,Dn,ne,{shadow:!0}),Wt.glow&&lt(Wt.glow,Rs,ne),f.sea){let O=[];for(let B=10;B<M;B+=26)for(let H of[-1,1]){let et=g[B],K=et.pos.clone().addScaledVector(et.r,H*(105+v()*90));K.y=f.sea.y;let bt={v:K,rot:v()*7,sc:1.2+v()*1.4};Lt(K,95)&&O.push(bt)}lt(Dy(),Dn,O)}let Te=[];for(let O=0;O<M;O+=2)for(let B of[-1,1]){let H=le+2.4+x()*5,et=g[O],K=et.pos.clone().addScaledVector(et.r,B*H).addScaledVector(et.t,x()*4);K.y=Tt(et,H,B);let bt={v:K,sc:.22+x()*.3,rot:x()*7};!it(O,3)&&!ot(O,B,H)&&Te.push(bt)}lt(ee([[Ke(.9,1.6,5),f.tuft[0],0,.7],[Ke(.7,1.1,5),f.tuft[1],.7,.5]]),Dn,Te,{parent:s});let Ee=[],Q=[],Ve=[],be=[];for(let O=8;O<M-4;O+=15){if(it(O,2))continue;let B=g[O],H=O/15%2<1?1:-1,et=Math.atan2(B.t.x,B.t.z)+(H>0?0:Math.PI),K=B.pos.clone().addScaledVector(B.r,H*(le+2.1));K.y=B.y-B.lift+Qn(B,H*(le+1))-.1,Ee.push([O,H,3]),be.push([O,H]),Q.push({v:K,rot:et}),Ve.push({v:K.clone().addScaledVector(B.r,-H*1.7).add(new Fo(0,6.35,0)),rot:et})}if(lt(ee([[Jt(.1,.16,6.5,6),4870236,0,3.25],[Ft(1.9,.1,.1),4870236,-.9,6.5],[Ft(.66,.12,.36),2895928,-1.7,6.46]]),Dn,Q),lt(Ft(.5,.07,.26),f0,Ve),f.night){let O=[],B=[],H=le-.6,et=6;for(let[St,Ct]of be)for(let Bt=-et;Bt<et;Bt++){let xe=g[St+Bt],sn=g[St+Bt+1];if(!xe||!sn||xe.tunnel||sn.tunnel)continue;let Wn=(pi,mi,ae)=>{O.push(pi.pos.x+pi.r.x*mi,(sn.lift<xe.lift?pi.pos.y:pi.y)+Qn(pi,mi)+.05,pi.pos.z+pi.r.z*mi),B.push(.5+(mi-Ct*4)/22,ae)},Ri=.5+Bt/(et*2),Bi=.5+(Bt+1)/(et*2);Wn(xe,H,Ri),Wn(xe,-H,Ri),Wn(sn,-H,Bi),Wn(xe,H,Ri),Wn(sn,-H,Bi),Wn(sn,H,Bi)}let K=new Se;K.setAttribute("position",new Zt(O,3)),K.setAttribute("uv",new Zt(B,2));let bt=new Kt(K,el(16762490,.4));bt.material.side=Je,bt.frustumCulled=!1,bt.userData.moving=!0,i.add(bt)}let qe=[];for(let O=0;O<=M;O+=2)for(let B of[-1,1]){let H=g[O],et=H.pos.clone().addScaledVector(H.r,B*(le+1.04));et.y=(O&&g[O-1].lift>H.lift?H.pos.y:H.y)+Qn(H,B*(le+1))+.42,qe.push({v:et,rot:Math.atan2(H.t.x,H.t.z)})}lt(Ft(.12,1.06,.16),od(5660009),qe);let V=Ty(),xt=(O,B,H,et=7.6)=>{let K=g[O],bt=new ze,St=le+1.7;Ee.push([O,1,3],[O,-1,3]);for(let Bt of[-St,St])wi(.55,et+3,.55,5857648,Bt,(et-3)/2,0,bt),wi(1.2,.5,1.2,2764600,Bt,.1,0,bt);for(let Bt of[et-.2,et+2.1])wi(St*2+.55,.22,.3,5857648,0,Bt,.12,bt);for(let Bt=-St+1.2;Bt<St-1;Bt+=2.4){let xe=wi(.12,2.6,.12,7634317,Bt,et+.95,.2,bt);xe.rotation.z=Math.round(Bt/2.4)%2?.75:-.75}let Ct=V.sign(B,le*2-1,2.1,"#11141d","#ffffff");Ct.position.set(0,et+.95,-.14),Ct.rotation.y=Math.PI,bt.add(Ct),wi(le*2-.7,.22,.12,H,0,et+2,-.14,bt),wi(le*2-.7,.22,.12,H,0,et-.1,-.14,bt);for(let Bt of[-6,-2,2,6]){let xe=new Kt(new Cn(.5,.14,.2),f0);xe.position.set(Bt,et-.38,-.1),bt.add(xe)}bt.position.set(K.pos.x,K.y,K.pos.z),bt.lookAt(bt.position.clone().add(K.t)),i.add(bt)};for(let O=150,B=0;O<M-60;O+=190,B++){if(g[O].lift||it(O,8)||Y.some(K=>Math.abs(K-O)<30))continue;let[H,et]=Fy[B%Fy.length];xt(O,H,et)}let ct=[],Mt=[S+6,S+20,R-20,R-6];for(let O of Mt)for(let B of[-1,1]){let H=g[O],et=new ze;Ee.push([O,B,8]);for(let bt=0;bt<5;bt++)wi(1.7,1+bt*.8,14,bt%2?10134453:8555680,B*bt*1.7,(1+bt*.8)/2,0,et);for(let bt of[-7,0,7])wi(.22,9,.22,5857648,B*8.2,4.5,bt,et);let K=wi(7.6,.24,15,O<S+14?4033535:15025467,B*5,9,0,et);K.rotation.z=B*.12,et.position.copy(H.pos).addScaledVector(H.r,B*(le+3.6)),et.position.y-=1,et.rotation.y=Math.atan2(H.t.x,H.t.z),i.add(et);for(let bt=0;bt<3;bt++)for(let St=-6;St<=6;St+=1.5){let Ct=H.pos.clone().addScaledVector(H.r,B*(le+3.6+bt*2)).addScaledVector(H.t,St+m()*.5);Ct.y=H.pos.y+1+bt,ct.push({v:Ct,sc:1,rot:m()*7,row:bt})}}let D=[15025467,4033535,15906852,15922423].map(O=>ee([[Ft(.36,.48,.24),O,0,.24],[new hs(.15,0),13209446,0,.64]])),T=[];for(let O of Mt)for(let B of[-1,1])for(let H=0;H<5;H++)for(let et=-6.6;et<=6.6;et+=.8){if(x()<.25)continue;let K=g[O],bt=K.pos.clone().addScaledVector(K.r,B*(le+3.6+H*1.7)).addScaledVector(K.t,et);bt.y=K.pos.y+H*.8,T.push({v:bt,rot:Math.atan2(K.t.x,K.t.z),shirt:Math.floor(x()*4)})}D.forEach((O,B)=>lt(O,Dn,T.filter(H=>H.shirt===B),{parent:B<2?i:s}));let q=[],rt=[];for(let O=30;O<M-30;O+=4){let B=g[O];if(Math.abs(B.curve)<.014||it(O,4))continue;let H=B.curve>0?-1:1,et=B.pos.clone().addScaledVector(B.r,H*(le+2.4));et.y=B.y+Qn(B,H*(le+1))-.2,q.push({v:et}),Ee.push([O,H,3]),O%12<4&&rt.push({i:O,outside:H})}let at=()=>{let O=new Yn(.55,.24,5,9);return O.rotateX(Math.PI/2),O};lt(ee([[at(),1513759,0,.25],[at(),15264752,0,.72],[at(),1513759,0,1.19]]),Dn,q,{shadow:!0});for(let{i:O,outside:B}of rt){let H=g[O],et=V.sign(H.curve>0?"<<<":">>>",3.2,1.3,"#e5453b");et.position.copy(H.pos).addScaledVector(H.r,B*(le+3.3)),et.position.y+=2.2+Qn(H,B*(le+1)),et.rotation.y=Math.atan2(H.t.x,H.t.z)+Math.PI,i.add(et)}let wt=[Oi.gameName.toUpperCase(),"DRIFT TO BOOST","FULL THROTTLE","PEDAL DOWN","HIT THE APEX","KEEP IT PINNED"];for(let O=55,B=0;O<R-10;O+=85,B++){if(it(O,6))continue;let H=g[O],et=B%2?1:-1,K=new ze;wi(.3,4,.3,2764600,-4,2,0,K),wi(.3,4,.3,2764600,4,2,0,K);let bt=V.sign(wt[B%wt.length],10,2.8);bt.position.set(0,5.2,-.02),bt.rotation.y=Math.PI,K.add(bt),wi(10.2,3,.1,2764600,0,5.2,.07,K),K.position.copy(H.pos).addScaledVector(H.r,et*(le+7)),K.position.y-=1.2,K.lookAt(K.position.clone().add(H.t)),i.add(K),Ee.push([O,et,5])}xt(S,Oi.gameName.toUpperCase(),"#3d8bff"),Y.forEach((O,B)=>xt(O,"CHECKPOINT "+(B+1),"#ff7a1a")),xt(R,"FINISH","#3d8bff");let At=(O,B,H,et)=>{let K=g[B];O.position.copy(K.pos).addScaledVector(K.r,H),O.position.y=Math.max(K.y,g[B+2].y)+Qn(K,H)+et,O.rotation.order="YXZ",O.rotation.set(0,Math.atan2(K.t.x,K.t.z),Math.atan(K.bank)),i.add(O)},ut=new Vi([[0,1.2],[1.8,-.6],[1.8,-1.4],[0,.4],[-1.8,-1.4],[-1.8,-.6]].map(O=>new Et(...O))),yt=[],Pt=Object.assign(new we({color:new Rt(3528447).multiplyScalar(2.4),side:Je}),{userData:{own:!0}});for(let O=0;O<9;O++){let B=N(.05+O*.105+m()*.03),H=g[B];if(H.lift||g[B+6].lift)continue;let et=vt(H.curve*260,-4,4),K=new ze;for(let bt=0;bt<3;bt++){let St=new Kt(new To(ut),Pt);St.rotation.x=Math.PI/2,St.position.z=bt*2-2,K.add(St)}At(K,B,et,.12),yt.push({i:B,x:K.position.x,z:K.position.z})}let $t=[.65,1.3].flatMap(O=>[0,1,2,3,4,5].map(B=>[Ft(.4,.42,.2),B%2?16250094:14689836,-1+B*.4,O,0])),X=[-1,1].flatMap(O=>[[Ft(.14,1.55,.14),2764600,O,.78,.14],[Ft(.3,.1,.8),2764600,O,.05,.14],[Ft(.22,.22,.22),16757279,O,1.66,.14]]),_t=[],It=ee([...$t,...X]);for(let O=0;O<10&&!y.plain;O++){let B=N(.1+O*.088+m()*.02),H=g[B];if(g.slice(B-25,B+8).some(bt=>bt.lift||bt.tunnel)||Y.some(bt=>Math.abs(bt-B)<8))continue;let et=(H.curve>0?-1:H.curve<0||m()<.5?1:-1)*(2.5+m()*3),K=new Kt(It,Dn);K.castShadow=!0,K.position.copy(H.pos).addScaledVector(H.r,et),K.position.y=H.y+Qn(H,et),K.rotation.y=Math.atan2(H.t.x,H.t.z),K.userData.moving=!0,i.add(K),_t.push({i:B,x:K.position.x,z:K.position.z,y:K.position.y,off:et,mesh:K})}return V.paint(),WA(i,o,[Pt,V.surface]),{id:t,name:a,layout:c,S:g,n:M,start:S,finish:R,cps:Y,pads:yt,hazards:_t,tunnels:F,biome:f,biomeName:l,mirror:d,wet:C,night:!!f.night,lights:f.night?h0(i):null,beside:Ee,world:i,sky:w,extra:s,slices:[...r.values()]}}var $A=[15,25,36,47,60,80],Wy=Math.PI*.75,XA=Math.PI*2.25;function Zc(n,t=$A){let e=n/3.6,i=1;for(;i<t.length&&e>=t[i-1]*.97;)i++;return{gear:i,rpm:Math.min(1,Math.max(.1,e/t[i-1]))}}function $y(n){let t=n.getContext("2d"),e=2,i=n.width,s=n.height;n.width=i*e,n.height=s*e,t.scale(e,e);let r=0;return{draw(o,{gear:a,rpm:l},c,h){r+=(Math.min(1,l)-r)*Math.min(1,h*22);let d=i/2,p=s/2,u=Math.min(i,s)/2-9,f=m=>Wy+(XA-Wy)*m;t.clearRect(0,0,i,s),t.lineCap="butt",t.beginPath(),t.arc(d,p,u+8,0,Math.PI*2),t.fillStyle="rgba(9,12,22,.8)",t.fill(),t.lineWidth=1.5,t.strokeStyle=c?"#35d6ff":"rgba(255,255,255,.3)",t.stroke();for(let m=0;m<30;m++){let x=m/30,v=x<r;t.beginPath(),t.arc(d,p,u,f(x),f(x+.025)),t.lineWidth=9,t.strokeStyle=v?x>.66?"#ff9a2e":"#35d6ff":"rgba(255,255,255,.15)",t.shadowColor=t.strokeStyle,t.shadowBlur=v?c?14:6:0,t.stroke()}t.shadowBlur=0;let y=f(r);return t.beginPath(),t.moveTo(d+Math.cos(y)*u*.68,p+Math.sin(y)*u*.68),t.lineTo(d+Math.cos(y)*(u+5),p+Math.sin(y)*(u+5)),t.lineWidth=3,t.strokeStyle="#ffffff",t.stroke(),o<1?"N":String(a)}}}var m0=.621371,qA=3.28084,YA=()=>/-(US|GB|LR)$/i.test(navigator.language||""),Js=dt.get("miles")??YA(),Xy=()=>Js;function qy(n){Js=n,dt.set("miles",n)}var g0=()=>Js?"mph":"km/h",x0=n=>n*(Js?m0:1),_r=n=>`${Math.round(x0(n))} ${g0()}`,ts=(n,t=1)=>`${(n*(Js?m0:1)).toFixed(t)} ${Js?"miles":"km"}`,Bo=n=>Js?`${+(n*m0).toFixed(n<50?1:0)} miles`:`${n} km`,Cs=(n,t=1)=>`${Math.round(n*(Js?qA:1)/t)*t} ${Js?"ft":"m"}`,Yy=n=>Js?`${(Math.round(n*2.20462/10)*10).toLocaleString("en")} lb`:`${n.toLocaleString("en")} kg`;var v0=n=>`${Math.floor(n/60)}:${(n%60).toFixed(1).padStart(4,"0")}`,Jc=["","Bronze","Silver","Gold"],ZA=["","\u{1F949}","\u{1F948}","\u{1F947}"],pd=3528447,JA=11889663,KA=16761375,_0={trial:{icon:"\u23F1\uFE0F",word:"Time trial",low:!0,show:v0},drift:{icon:"\u{1F300}",word:"Drift zone",show:n=>`${Math.round(n)} points`},trap:{icon:"\u{1F4F8}",word:"Speed trap",show:_r},jump:{icon:"\u{1FA82}",word:"Longest jump",show:n=>Cs(n)}},y0=(n,t)=>t==null||!t?0:n.medals.filter(e=>_0[n.kind].low?t<=e:t>=e).length;function Zy(n,t){let{ring:e,half:i,spokes:s,free:r,pave:o,save:a}=t,l=Math.PI*2,c=(C,Z)=>[Math.sin(C)*Z,Math.cos(C)*Z],h=(C,Z,W,J)=>Array.from({length:J},(gt,st)=>c(Z+(W-Z)*(st+1)/J,C)),d=(C,Z,W,J)=>Array.from({length:J},(gt,st)=>c(s[C],Z+(W-Z)*(st+1)/J));function p(C,Z,W){let J=[],gt=C;for(let st=0;st<W;st++){gt+=.2;let lt=c(gt,Z);for(let Tt=0;Tt<40;Tt++){let[Lt,Dt]=c(gt+t.random()*.06,Z+(st%2?1:-1)*(12+t.random()*34));if(r(Lt,Dt,9)){lt=[Lt,Dt];break}}J.push(lt)}return J}let u=t.trials({arc:h,spoke:d,wild:p,ring:e,S:s,TURN:l}).map((C,Z)=>({id:`trial${Z}`,kind:"trial",...C}));for(let C of u){let[Z,W]=C.route[0],[J,gt]=C.from,st=Math.atan2(Z-J,W-gt),lt=[J,gt];t:for(let Tt=0;Tt<60;Tt+=4)for(let Lt of C.open?[0,6,-6]:[i+4.5,-i-4.5]){let Dt=J-Math.sin(st)*Tt+Math.cos(st)*Lt,zt=gt-Math.cos(st)*Tt-Math.sin(st)*Lt;if(r(Dt,zt,5)){lt=[Dt,zt];break t}}[C.px,C.pz]=lt,C.h=Math.atan2(Z-C.px,W-C.pz),C.x=C.px-Math.sin(C.h)*14,C.z=C.pz-Math.cos(C.h)*14}t.zones.forEach(([C,Z,W=e],J)=>{let[gt,st]=c(C-34/W,W);u.push({id:`drift${J}`,kind:"drift",name:t.zoneNames[J],medals:t.driftMedals,from:C,to:Z,r:W,x:gt,z:st,h:C-34/W+Math.PI/2});for(let lt of[-i+.5,i-.5])o(Array.from({length:21},(Tt,Lt)=>c(C+(Z-C)*Lt/20,W+lt)),.4,.07,JA);for(let lt of[C,Z])m("DRIFT ZONE",...c(lt,W),lt+Math.PI/2,i*2+3,7.6,"#b56bff",!0)}),t.traps.forEach((C,Z)=>{let[W,J]=c(C.a,40);u.push({id:`trap${Z}`,kind:"trap",name:t.trapNames[Z],medals:[180,210,235],x:W,z:J,h:C.a})});{let C=t.ramp;u.push({id:"jump",kind:"jump",name:"Longest jump",medals:t.jumpMedals,x:C.x-Math.sin(C.dir)*70,z:C.z-Math.cos(C.dir)*70,h:C.dir})}let f=C=>Object.assign(C,{userData:{own:!0}}),y=(C,Z=1)=>f(new we({color:new Rt(C).multiplyScalar(1.6),transparent:Z<1,opacity:Z,depthWrite:Z>=1,side:Je}));function m(C,Z,W,J,gt,st,lt,Tt){let Lt=new ze,Dt=t.steel,zt=gt/2-.3;for(let pt of[-zt,zt]){let Ot=new Kt(new Cn(Tt?.5:.16,st,Tt?.5:.16),Dt);Ot.position.set(pt,st/2,0),Lt.add(Ot)}let re=io(C,gt,Tt?2:1.1,"#11141d",lt);re.position.y=st,Lt.add(Qa(re)),Lt.position.set(Z,0,W),Lt.rotation.y=J+Math.PI,n.add(Lt)}let x=new vc(3.1,4,36),v=new li(.5,.5,26,8,1,!0),w=y(pd),_=y(pd,.2);for(let C of u)if(C.kind==="trial"){let Z=new Kt(x,w),W=new Kt(v,_);Z.rotation.x=-Math.PI/2,Z.position.set(C.px,.08,C.pz),W.position.set(C.px,13,C.pz),n.add(Z,W),m("TIME TRIAL",C.px+Math.sin(C.h)*5,C.pz+Math.cos(C.h)*5,C.h,4.4,3.4,"#35d6ff")}let E=new Yn(i-.6,.26,8,40),M=new li(.6,.6,60,8,1,!0),g=[1,.3].map((C,Z)=>{let W=new ze,J=y(pd,C);return W.add(new Kt(E,J)),Z||W.add(new Kt(M,_)),W.children[0].position.y=1.6,W.visible=!1,W.userData.skin=J,n.add(W),W});function S(){g.forEach((C,Z)=>{let W=N&&N.route[F+Z];if(C.visible=!!W,!W)return;let J=N.route[F+Z-1]||[N.px,N.pz];C.position.set(W[0],0,W[1]),C.rotation.y=Math.atan2(W[0]-J[0],W[1]-J[1]),C.userData.skin.color.set(F+Z===N.route.length-1?KA:pd).multiplyScalar(1.6)})}let R=()=>{let C=dt.get("events"+a);return C&&typeof C=="object"?C:{}},A=C=>C.kind==="trap"?dt.get(`trap${a}${C.id.slice(4)}`):C.kind==="jump"?dt.get("jump"+a):R()[C.id],N=null,F=0,k=0,z=null,Y=0,it=null,j={};function ot(){let C=dt.get("eventWins")||{},Z=Object.fromEntries(u.map(W=>[t.id+"/"+W.id,y0(W,j[W.id])]).filter(([W,J])=>J>(C[W]||0)));Object.keys(Z).length&&dt.set("eventWins",{...C,...Z})}j=Object.fromEntries(u.map(C=>[C.id,A(C)])),ot();let P=C=>Math.max(y0(C,j[C.id]),dt.get("eventWins")?.[t.id+"/"+C.id]||0);function U(C,Z){let W=j[C.id],J=_0[C.kind],gt=!W||(J.low?Z<W:Z>W),st=y0(C,Z),lt=P(C);gt&&((C.kind==="trial"||C.kind==="drift")&&dt.set("events"+a,{...R(),[C.id]:+Z.toFixed(2)}),j[C.id]=Z,ot());let Tt=st<3?`${Jc[st+1]} is ${J.show(C.medals[st])}`:"";return{text:`${ZA[st]} ${J.show(Z)}${gt&&W?"  NEW BEST":""}`.trim(),more:`${C.name}. ${st?`${Jc[st]} medal. `:""}${Tt}`,secs:2.4,tone:st?1040:520,medal:st,fresh:st>lt}}let nt=()=>{N=null,z=null,S()};return{events:u,stop:nt,get target(){return N?{x:N.route[F][0],z:N.route[F][1],name:F===N.route.length-1?"Finish":`Gate ${F+1}`}:null},get line(){if(N){let C=[...N.medals].reverse().find(Z=>k<=Z);return`\u23F1\uFE0F ${v0(k)}   Gate ${F+1} of ${N.route.length}${C?`   ${Jc[N.medals.indexOf(C)+1]} ${v0(C)}`:""}`}if(z){let C=z.medals.find(Z=>Y<Z);return`\u{1F300} ${Math.round(Y)} points${C?`   ${Jc[z.medals.indexOf(C)+1]} ${C}`:"   Gold!"}`}return""},table:()=>u.map(C=>{let Z=j[C.id],W=P(C),J=_0[C.kind];return{...C,icon:J.icon,word:J.word,medal:W,best:Z?J.show(Z):"",want:W<3?`${Jc[W+1]}: ${J.show(C.medals[W])}`:"Gold won"}}),won:()=>u.filter(P).length,record(C,Z){let W=u.find(gt=>gt.id===C);return U(W,Z)},update(C,Z,W){if(W)return null;let J=u.find(Lt=>Lt.kind==="trial"&&Math.hypot(C.x-Lt.px,C.z-Lt.pz)<4.2)||null,gt=J&&J!==it;if(it=J,gt)return N=J,F=0,k=0,z=null,S(),{text:J.name.toUpperCase(),more:"Drive through the gates",secs:1.6,tone:880};if(N){k+=Z;let[Lt,Dt]=N.route[F];if(Math.hypot(C.x-Lt,C.z-Dt)<i+1){if(F++,F<N.route.length)return S(),{tone:700+F*20};let zt=N,re=k;return nt(),U(zt,re)}return k>N.medals[0]*1.6+8?(nt(),{text:"TIME TRIAL OVER",more:"Drive onto the pad to try again",secs:2,tone:220}):null}let st=Math.hypot(C.x,C.z),lt=(Math.atan2(C.x,C.z)+l*2)%l,Tt=u.find(Lt=>Lt.kind==="drift"&&Math.abs(st-Lt.r)<i+6&&((lt-Lt.from)%l+l)%l<Lt.to-Lt.from)||null;if(Tt&&!z)return z=Tt,Y=0,{text:"DRIFT ZONE",more:"Swing left and right to stay sideways",secs:1,tone:880};if(z&&Tt===z)C.drifting&&!C.air&&(Y+=Math.abs(Math.sin(vt(C.lead,-1.2,1.2)))*Math.hypot(C.vx,C.vz)*Z*12);else if(z){let Lt=z,Dt=Y;if(z=null,Dt>20)return U(Lt,Dt)}return null}}}var Jy=3.4,jA=26,Ky=[15264752,3895222,13191231,4870754,14722618,6134891,9418697,12038822],Is={near:15,wait:1.4,length:1200,rings:4,reach:12,rest:16},QA={"Apex Annie":56,"Dusty Miles":52,"Backfire Bob":47.5},M0=(n,t)=>[[n,t],[-n,t],[n,-t],[-n,-t]].map(([e,i])=>{let s=Jt(.42,.42,.34,10);return s.rotateZ(Math.PI/2),[s,1513759,e,.42,i]}),md=(n,t,e)=>[[Ft(1.5,.18,.06),16774088,0,e,n],[Ft(1.5,.18,.06),16726576,0,e,-t]],t3=[()=>ee([[Ft(1.8,.62,4),16777215,0,.72],[Ft(1.6,.58,2.2),1778224,0,1.3,-.35],[Ft(1.5,.12,1.8),16777215,0,1.62,-.4],...md(2.02,2.02,.78),...M0(.82,1.25)]),()=>ee([[Ft(1.95,1.75,4.6),16777215,0,1.4],[Ft(1.75,.62,.1),1778224,0,1.75,2.3],[Ft(1.99,.5,1),1778224,0,1.75,1.35],...md(2.33,2.33,.8),...M0(.86,1.5)]),()=>ee([[Ft(1.9,.6,4.9),16777215,0,.85],[Ft(1.7,.75,1.6),1778224,0,1.45,.45],[Ft(1.6,.12,1.4),16777215,0,1.86,.4],[Ft(1.5,.1,1.9),2764602,0,1.17,-1.4],...md(2.47,2.47,.9),...M0(.86,1.55)])];function b0(n,t,e,i){let{car:s}=n,r=s.userData;s.visible=t.size>.02,s.position.set(t.x,0,t.z),s.scale.setScalar(Math.max(.02,t.size)),s.rotation.set(0,t.h,0),n.v=t.v,r.body.rotation.z=vt(t.v*t.turn/42,-1,1)*.085,r.body.rotation.x=-vt(t.push/36,-1,1)*.065;let o=t.push<-7;r.halo.visible=o,r.brake.emissiveIntensity=o?3.4:2;for(let a of r.wheels)a.spin.rotation.x+=t.v*e/.52,a.front&&(a.hub.rotation.y=vt(t.turn*.5,-.4,.4));for(let a of r.flames)a.visible=i,i&&a.scale.set(1,1,.7+Math.random()*.5)}function jy(n,t,e){let i=Math.PI*2,s=(P,U)=>[Math.sin(P)*U,Math.cos(P)*U],r=(P,U,nt)=>{let C=Math.ceil(Math.abs(nt-U)*P/3);return Array.from({length:C},(Z,W)=>s(U+(nt-U)*W/C,P))},o=(P,U,nt)=>{let C=Math.ceil(Math.abs(nt-U)/3);return Array.from({length:C},(Z,W)=>s(P,U+(nt-U)*W/C))};function a(P){let U=P.length,nt=gt=>P[(gt+U)%U],C=P.map((gt,st)=>{let[lt,Tt]=nt(st-1),[Lt,Dt]=nt(st+1),zt=Math.hypot(Lt-lt,Dt-Tt)||1;return[gt[0]-(Dt-Tt)/zt*Jy,gt[1]+(Lt-lt)/zt*Jy]});for(let gt=0;gt<3;gt++)C=C.map((st,lt)=>{let Tt=[0,0];for(let Lt=-3;Lt<=3;Lt++){let Dt=C[(lt+Lt+U)%U];Tt[0]+=Dt[0]/7,Tt[1]+=Dt[1]/7}return Tt});let Z=C.map((gt,st)=>Math.hypot(C[(st+1)%U][0]-gt[0],C[(st+1)%U][1]-gt[1])||.01),W=C.map((gt,st)=>Math.atan2(C[(st+1)%U][0]-gt[0],C[(st+1)%U][1]-gt[1])),J=W.map((gt,st)=>Math.abs(Le(W[(st+U-2)%U],W[(st+2)%U]))/(Z[st]*4));return{pts:C,len:Z,h:W,bend:J,N:U}}let l=t.spokes,c=[];for(let P of t.rings)c.push(a(r(P,0,i)),a(r(P,i,0)));l.forEach((P,U)=>{let nt=l[U+1]??l[0]+i,C=[...o(P,0,t.ring),...r(t.ring,P,nt),...o(nt,t.ring,0)];c.push(a(C),a([...C].reverse()))});let h=t.random,d=new en,p=21,u=t3.map(P=>{let U=new Mi(P(),Dn,p/3);return U.castShadow=!0,U.frustumCulled=!1,n.add(U),U}),f=P=>new qn(6,17).rotateX(-Math.PI/2).translate(0,.085,P+8),y=t.night&&el(16773324,.3),m=(P,U,nt,C)=>{let Z=new Mi(P,U,C);return Z.instanceMatrix=nt,Z.frustumCulled=!1,n.add(Z),Z},x=new Wr(new Float32Array(48),16);if(t.night){let P=Object.assign(new we({vertexColors:!0,color:new Rt(2.2,2.2,2.2)}),{userData:{own:!0}});[[2.06,.78],[2.37,.8],[2.51,.9]].forEach(([U,nt],C)=>{m(ee(md(U,U,nt)),P,u[C].instanceMatrix,p/3),m(f(U),y,u[C].instanceMatrix,p/3)}),m(f(2),y,x,3)}let v=Array.from({length:p},(P,U)=>{let nt=U%3,C=Math.floor(U/3),Z=c[U%c.length];return u[nt].setColorAt(C,new Rt(Ky[Math.floor(h()*Ky.length)])),{kind:nt,slot:C,road:Z,at:h()*Z.N,v:0,top:15+h()*8,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9}}),w=e.map((P,U)=>({rival:P,road:c[U*2%c.length],at:(U+.5)/3*c[U*2%c.length].N,v:0,top:24+U*2,x:0,z:0,h:0,size:1,knock:[0,0],shove:[0,0],stuck:0,side:9,calm:0,near:0})),_=[...v,...w],E=(P,U)=>{for(;U>0;){let nt=Math.floor(P.at)%P.road.N,C=(1-P.at%1)*P.road.len[nt];if(U<C){P.at+=U/P.road.len[nt];break}U-=C,P.at=Math.floor(P.at)+1,P.at>=P.road.N&&(P.at-=P.road.N)}};function M(P){let{pts:U,h:nt,N:C}=P.road,Z=Math.floor(P.at)%C,W=P.at%1,J=U[Z],gt=U[(Z+1)%C];P.x=Re(J[0],gt[0],W)+P.knock[0],P.z=Re(J[1],gt[1],W)+P.knock[1],P.h=nt[Z]+Le(nt[Z],nt[(Z+1)%C])*W}for(let P of _)M(P);let g=(P,U)=>{let nt=Math.floor(P.at),C=99;for(let Z=0;Z<14;Z++)C=Math.min(C,Math.sqrt(U/Math.max(1e-4,P.road.bend[(nt+Z)%P.road.N])+Z*3*14));return C},S=null,R=null,A=4,N=!1,F=new ze;{let P=(C,Z)=>Object.assign(new we({color:new Rt(16761375).multiplyScalar(Z),transparent:C<1,opacity:C,depthWrite:C>=1,side:Je}),{userData:{own:!0}}),U=new Kt(new Yn(6.4,.26,8,40),P(1,1.6)),nt=new Kt(new li(.7,.7,70,8,1,!0),P(.22,1.4));U.position.y=1.6,nt.position.y=35,F.add(U,nt),F.visible=!1,n.add(F)}function k(P){let{road:U}=P,nt=[],C=Math.floor(P.at),Z=0;for(;nt.length<Is.rings;)Z+=U.len[C%U.N],C++,Z>=Is.length*(nt.length+1)/Is.rings&&nt.push({x:U.pts[C%U.N][0],z:U.pts[C%U.N][1],h:U.h[C%U.N],after:Z});for(let W of nt)W.after=Z-W.after;S={c:P,count:3,clock:0,route:nt,next:0,left:Z,mine:Z},z(),R={text:`DUEL: ${P.rival.name.toUpperCase()}`,more:"First through the four golden rings wins",secs:1.6,tone:700}}let z=()=>{let P=S.route[S.next];F.position.set(P.x,0,P.z),F.rotation.y=P.h,F.visible=!0};function Y(P){S=null,F.visible=!1,A=Is.rest,R=P||R}function it(P,U,nt){let C=S?.c===P&&S.count<=0,Z=Math.sin(P.h),W=Math.cos(P.h);if(C)return Math.min(g(P,24),QA[P.rival.name]*(1-vt((S.mine-S.left)/1400,-.05,.07)));let J=Math.min(P.top,g(P,9));if(S?.c===P)return Math.min(g(P,18),Math.max(J,Math.min(38,nt)));let gt=!1;for(let st of[..._,{x:U.x,z:U.z,v:nt,h:U.h,me:!0}]){if(st===P||st.size<.5)continue;let lt=st.x-P.x,Tt=st.z-P.z,Lt=lt*Z+Tt*W;if(Lt<0||Lt>jA||Math.abs(lt*W-Tt*Z)>2.3)continue;let Dt=Math.cos(Le(P.h,st.h));!st.me&&Dt<.4||(J=Math.min(J,Math.max(0,st.v*Dt)+Math.max(0,Lt-8)*.9),st.me&&Lt<12&&nt<3&&(gt=!0))}return P.blocked=gt,j(P,U,nt)?0:J}function j(P,U,nt){if(nt<8||P.v<.1&&P.calm||Math.abs(P.x-U.x)>160||Math.abs(P.z-U.z)>160||Math.abs(Math.cos(Le(P.h,Math.atan2(U.vx,U.vz))))>.75)return!1;let C=P.x-U.x,Z=P.z-U.z;if(Math.abs(C*U.vz-Z*U.vx)/nt<4.2)return!1;let J=Math.max(P.v,7),gt=Math.sin(P.h)*J,st=Math.cos(P.h)*J;for(let lt=.1;lt<2.1;lt+=.1)if(Math.hypot(C+(gt-U.vx)*lt,Z+(st-U.vz)*lt)<6.5)return!0;return!1}function ot(P,U){t.night&&(d.position.set(U.x,0,U.z),d.rotation.set(0,U.h,0),d.scale.setScalar(Math.max(.001,U.size)),d.updateMatrix(),d.matrix.toArray(x.array,P*16),x.needsUpdate=!0)}return{beam:ot,solids:(P,U)=>_.filter(nt=>nt.size>.9&&Math.abs(nt.x-P)<14&&Math.abs(nt.z-U)<14).map(nt=>({x:nt.x,z:nt.z,r:1.15,car:nt})),bump(P,U,nt){P.shove[0]=vt(P.shove[0]-U*.9,-2,2),P.shove[1]=vt(P.shove[1]-nt*.9,-2,2),P.calm||(P.v*=.7),P.calm=2},get target(){if(!S)return null;let{x:P,z:U}=S.route[S.next];return{x:P,z:U,name:S.next===Is.rings-1?"Finish":`Ring ${S.next+1}`}},get line(){if(!S)return"";if(S.count>0)return`\u{1F3C1} Duel with ${S.c.rival.name}`;let P=Math.round(S.left-S.mine);return`\u{1F3C1} ${Cs(S.mine,5)} to go, ${P<0?"behind":"ahead"} by ${Cs(Math.abs(P))}`},get busy(){return!!S||A>Is.rest-3},get duel(){return S},cars:v,cruisers:w,get dots(){return e[0].car.visible&&!N?w.map(P=>({x:P.x,z:P.z,paint:P.rival.paint})):[]},get heard(){return _.filter(P=>P.size>.5)},lend(P){N=P;for(let U of w)U.size=0,U.rival.car.visible=!1},stop:()=>{S&&Y({text:"",more:"Duel called off",tone:300})},summon(P,U){let nt=w[P],C=0,Z=1e9;return nt.road.pts.forEach((W,J)=>{let gt=(W[0]-U.x)**2+(W[1]-U.z)**2;gt<Z&&(Z=gt,C=J)}),nt.at=C,M(nt),A=0,nt},update(P,U,nt){let C=Math.hypot(P.vx,P.vz),Z=Math.sin(P.h),W=Math.cos(P.h),J=!1;for(let st of _){let lt=st.x-P.x,Tt=st.z-P.z;if(Math.abs(lt)>20||Math.abs(Tt)>20||st.size<.9){st.side=9;continue}let Lt=lt*Z+Tt*W,Dt=Math.abs(lt*W-Tt*Z);st.side>0&&st.side<9&&Lt<=0&&Dt<3.5&&Dt>1.9&&!st.calm&&C>27&&C-st.v*Math.cos(Le(P.h,st.h))>14&&(J=!0),st.side=Lt>0?Math.min(8,Lt):0,Lt<0&&(st.side=-1)}if(S){let st=S,lt=Math.ceil(st.count),Tt=st.route[st.next],Lt=Math.hypot(P.x-Tt.x,P.z-Tt.z);if(st.mine=Lt+Tt.after,st.count>0)st.count-=U,st.count<=0?R={text:"GO",secs:.8,tone:990}:Math.ceil(st.count)<lt&&(R={text:String(Math.ceil(st.count)),secs:.8,tone:440});else{st.clock+=U;let Dt=st.c.rival.name;Lt<Is.reach&&st.next<Is.rings-1?(st.next++,z(),R={tone:700+st.next*60}):Lt<Is.reach?Y({text:"YOU WIN!",more:`You beat ${Dt} by ${Cs(Math.max(1,st.left))}`,secs:2.2,tone:1040,won:!0}):st.left<=0?Y({text:`${Dt.toUpperCase()} WINS`,more:`You were ${Cs(st.mine)} away. Catch them again for another go.`,secs:2.2,tone:330}):(Lt>700||st.clock>90)&&Y({text:"",more:`${Dt} drove off`,tone:300})}}else if(nt){A=Math.max(0,A-U);for(let st of w){let lt=Math.hypot(st.x-P.x,st.z-P.z);if(st.near=!A&&st.size>.9&&lt<Is.near&&C>9&&Math.abs(Le(st.h,P.h))<1?st.near+U:0,st.near>Is.wait){st.near=0,k(st);break}}}let gt=R;return R=null,gt||(J?{near:!0}:null)},frame(P,U,nt,C,Z){let W=Math.hypot(P.vx,P.vz);for(let J of _){let gt=nt(J)&&!(C&&J.slot>3),st=Math.hypot(J.x-P.x,J.z-P.z);gt&&J.size<.05&&st<60&&U||(J.size=vt(J.size+(gt?1:-1)*U*3,0,1));let lt=it(J,P,W),Tt=S?.c===J&&S.count<=0;J.calm=Math.max(0,(J.calm||0)-U);let Lt=J.calm&&!Tt?Math.min(lt,3):lt;J.push=vt((Lt-J.v)*3,-22,Tt?13*Math.max(.1,1-(J.v/60)**1.5)+1:6),J.v=Math.max(0,J.v+J.push*U),E(J,J.v*U),Tt&&(S.left-=J.v*U);for(let zt of[0,1])J.shove[zt]*=Math.exp(-U*.9),J.knock[zt]+=(J.shove[zt]-J.knock[zt])*Math.min(1,U*16);let Dt=J.h;if(M(J),J.turn=U?Le(Dt,J.h)/U:0,J.blocked&&st<14?(J.stuck+=U,J.stuck>1.6&&(J.stuck=-5,Z())):J.stuck>0?J.stuck=0:J.stuck=Math.min(0,J.stuck+U),!J.rival){d.position.set(J.x,0,J.z),d.rotation.set(0,J.h,0),d.scale.setScalar(Math.max(.001,J.size)),d.updateMatrix(),u[J.kind].setMatrixAt(J.slot,d.matrix);continue}N||(ot(w.indexOf(J),J),b0(J.rival,J,U,Tt&&J.push>5))}for(let J of u)J.instanceMatrix.needsUpdate=!0;F.children[0].rotation.y+=U*.8}}}var Kc={pins:{h:2.4,r:.42,flat:.42,spring:.3,make:()=>ee([[Jt(.3,.22,.5,10),16251131,0,-.95],[Jt(.42,.3,.5,10),16251131,0,-.45],[Jt(.2,.42,.8,10),16251131,0,.2],[Jt(.22,.2,.22,10),14689836,0,.64],[new In(.27,10,7),16251131,0,.95]])},crates:{h:1.3,r:.72,flat:.65,spring:.25,make:()=>ee([[Ft(1.24,1.24,1.24),13208906],[Ft(1.3,.16,1.3),10118448,0,.57],[Ft(1.3,.16,1.3),10118448,0,-.57],[Ft(1.3,.16,1.3),14725232]])},barrels:{h:1.3,r:.55,flat:.5,spring:.4,make:()=>ee([[Jt(.5,.5,1.3,12),3112182],[Jt(.53,.53,.1,12),16054011,0,.3],[Jt(.53,.53,.1,12),16054011,0,-.3]])},cones:{h:1.1,r:.4,flat:.3,spring:.35,make:()=>ee([[Ke(.36,1.1,10),16738842],[Jt(.17,.24,.2,10),16777215,0,.1],[Ft(.85,.08,.85),16738842,0,-.51]])}},S0=(n,t,e,i)=>n.flatMap((s,r)=>Array.from({length:s},(o,a)=>[(a-(s-1)/2)*t,r*i,r*e])),e3={pins:S0([1,2,3,4],1.7,0,1.5),crates:S0([4,3,2],1.36,1.3,0),barrels:S0([3,2,1],1.12,1.3,0),cones:Array.from({length:8},(n,t)=>[t%2?1.2:-1.2,t*3.4,0])},n3=["pins","crates","barrels","pins","cones","crates"],i3=26,s3=130;function Qy(n,t){let e=t.random,i=[],s={pins:[],crates:[],barrels:[],cones:[]};t.spokes.forEach(p=>n3.forEach(u=>{for(let f=0;f<400;f++){let y=p+(e()-.5)*2,m=60+e()*300,x=Math.sin(y)*m,v=Math.cos(y)*m,w=t.near(x,v);if(w.d<24||w.d>46||!t.clear(x,v)||i.some(A=>Math.hypot(A.x-x,A.z-v)<48))continue;let _=Math.atan2(x-w.x,v-w.z),E=Math.sin(_),M=Math.cos(_),g=u==="cones"?24:5,S=t.free(x,v,6);for(let A=-w.d+9;S&&A<=g;A+=5)S=t.free(x+E*A,v+M*A,3.4);if(!S)continue;let R={kind:u,x,z:v,h:_,items:[],awake:!1,down:0,clock:0};i.push(R);for(let[A,N,F]of e3[u]){let z={home:{x:x+M*A+E*N,y:F+Kc[u].h/2,z:v-E*A+M*N,face:_},n:s[u].length};s[u].push(z),R.items.push(z),r(z)}return}}));function r(p){Object.assign(p,{...p.home,vx:0,vy:0,vz:0,roll:0,spin:0,hit:!1,moving:!1,tip:!1})}let o=new en;o.rotation.order="YXZ";let a=Object.fromEntries(Object.entries(Kc).map(([p,u])=>{let f=new Mi(u.make(),Dn,Math.max(1,s[p].length));return f.castShadow=!0,f.frustumCulled=!1,n.add(f),s[p].forEach(y=>l(f,y)),[p,f]}));function l(p,u){o.position.set(u.x,u.y,u.z),o.rotation.set(u.roll,u.face,0),o.updateMatrix(),p.setMatrixAt(u.n,o.matrix),p.instanceMatrix.needsUpdate=!0}let c=0;function h(p,u,f,y,m){u.hit||(u.hit=!0,p.down++,c++),Object.assign(u,{vx:f,vz:y,vy:Math.max(u.vy,m),moving:!0,tip:!1});let x=Math.hypot(f,y);x>.5&&(u.face=Math.atan2(f,y),u.spin=Math.min(14,1.5+x/Kc[p.kind].h*.8)),p.awake=!0}function d(p,u,f){let y=Kc[p.kind],m=()=>y.h/2+(y.flat-y.h/2)*Math.abs(Math.sin(u.roll));if(u.tip){let w=Math.PI/2,_=p.kind==="crates"?Math.round(u.roll/w)*w:(Math.floor(u.roll/Math.PI)+.5)*Math.PI;u.roll+=(_-u.roll)*Math.min(1,f*9),Math.abs(_-u.roll)<.02&&(u.roll=_,u.moving=!1),u.y=m();return}if(u.vy-=i3*f,u.x+=u.vx*f,u.y+=u.vy*f,u.z+=u.vz*f,u.roll+=u.spin*f,u.y<1.6){let w=Math.exp(-f*1.3);u.vx*=w,u.vz*=w,u.spin*=w}let x=m();if(u.y>x)return;u.y=x,u.vy=u.vy<-2?-u.vy*y.spring:0;let v=Math.exp(-f*2.2);u.vx*=v,u.vz*=v,u.spin=Math.min(u.spin,1+Math.hypot(u.vx,u.vz)/y.flat*.5),Math.hypot(u.vx,u.vz)<1&&u.vy<=0&&(u.vx=u.vz=u.spin=0,u.tip=!0)}return{sites:i,count(){let p=c;return c=0,p},update(p,u){let f=null,y=Math.sin(p.h),m=Math.cos(p.h),x=Math.hypot(p.vx,p.vz);for(let v of i){let w=Math.hypot(p.x-v.x,p.z-v.z);if(w>s3){if(v.down&&!v.awake){for(let E of v.items)r(E),l(a[v.kind],E);v.down=0}}else if(w<60&&x>1.5&&p.y<1.6){let{r:E}=Kc[v.kind],M=!v.down;for(let g of v.items){if(g.y-p.y>2.1||g.moving&&g.hit&&g.vy>0)continue;let S=g.x-p.x,R=g.z-p.z,A=vt(S*y+R*m,-1.2,1.2),N=S-y*A,F=R-m*A,k=Math.hypot(N,F);if(k>E+.95)continue;let z=.8+Math.random()*.35,Y=(1+x*.07)/Math.max(.3,k);h(v,g,p.vx*z+N*Y,p.vz*z+F*Y,Math.min(7,1+x*.09)*(.6+Math.random()*.5)),p.vx*=.994,p.vz*=.994}if(M&&v.down){if(v.clock=0,v.kind==="crates"||v.kind==="barrels"){for(let g of v.items)if(!g.hit){let S=.25+Math.random()*.45;h(v,g,p.vx*S+Math.random()*4-2,p.vz*S+Math.random()*4-2,Math.random()*3)}}v.kind!=="pins"&&(f={text:"SMASH!",secs:.8,tone:150,nitro:.3})}}if(!v.awake)continue;v.awake=!1;for(let E of v.items)if(E.moving&&(d(v,E,u),v.awake=v.awake||E.moving,E.moved=!0,v.kind==="pins"&&Math.hypot(E.vx,E.vz)>1.2&&E.y<2.4)){for(let M of v.items)if(!M.hit&&Math.hypot(M.x-E.x,M.z-E.z)<1.05){let g=Math.hypot(M.x-E.x,M.z-E.z)||1;h(v,M,E.vx*.55+(M.x-E.x)/g*1.6,E.vz*.55+(M.z-E.z)/g*1.6,1)}}let _=v.clock;v.clock+=u,v.kind==="pins"&&_<1.5&&v.clock>=1.5&&(f=v.down===10?{text:"STRIKE!",more:"All 10 pins down",secs:2,tone:1040,nitro:1,strike:!0}:{text:`${v.down} PIN${v.down===1?"":"S"}`,more:"Drive away and they stand up again",secs:1.6,tone:620,nitro:v.down*.06}),v.kind==="pins"&&v.clock<1.5&&(v.awake=!0)}return f},frame(p){for(let u of i)for(let f of u.items)f.moved&&(l(a[u.kind],f),f.moved=!1);for(let u in a)a[u].visible=i.some(f=>f.kind===u&&Math.hypot(f.x-p.x,f.z-p.z)<260)}}}var w0=150,tv=20,r3=.36;function o3(n,t,e){let i=Math.floor(e/w0),s=e-i*w0,r=o=>nn(un(`${n} weather ${o} ${t}`))()<r3;return r(i)?Math.min(1,r(i-1)?1:s/tv,r(i+1)?1:(w0-s)/tv):0}function ev(n,t,e,i){let s=new In(545,24,24),r=new Zt(new Float32Array(s.attributes.position.count*3),3);s.setAttribute("color",r);let o=Object.assign(new we({vertexColors:!0,side:Pn,fog:!1,depthWrite:!1,transparent:!0,opacity:0}),{userData:{own:!0}}),a=new Kt(s,o);a.visible=!1,a.renderOrder=-1,n.traverse(m=>{m.renderOrder=-2}),n.add(a);let l=i?.16:1,c=m=>new Rt(m).multiplyScalar(l),h="",d=0,p="",u=null,f=new Rt;function y(m){h=m;let[x,v,w]=ro[m].sky.map(c),_=new Rt,E=s.attributes.position;f=c(ro[m].fog);for(let M=0;M<E.count;M++){let g=E.getY(M);g<80?_.lerpColors(w,v,vt(g/80,0,1)):_.lerpColors(v,x,vt((g-80)/200,0,1)),r.setXYZ(M,_.r,_.g,_.b)}r.needsUpdate=!0}return{on:!0,get kind(){return d>.3?h:""},get level(){return d},get dust(){return ro[h].dust},force(m){u=m},word(){let m=p;return p="",m},frame(m,x){let v=u===null?r0[e[m]]||"rain":u.kind,w=this.on?u===null?o3(t,m,Date.now()/1e3):u.level:0,_=h&&v!==h?0:w;d<.02&&w>.02&&v!==h&&y(v);let E=d;d+=vt((v===h?w:_)-d,-x*.4,x*.4),E<=.1&&d>.1&&w>.1&&(p=`${ro[h].emoji} ${{rain:"Rain",snow:"A snowstorm",sand:"A sandstorm",ash:"Falling ash",meteors:"A meteor shower"}[h]} over ${De[e[m]].label}`),a.visible=d>.01,o.opacity=d*.86},haze(m){return d>0&&h?m.lerp(f,d*.85):m},thick:m=>h?m+(ro[h].haze*.8-m)*d:m,get light(){return h?1-(1-ro[h].dim)*d*.85:1}}}var Ps=520,hi=300,Ks=7,jc=160,nv=.0023,Ls=[0,1,2].map(n=>(n+.5)*Math.PI*2/3),zo={roam:{names:["woods","desert","highlands"],sky:()=>De.desert,seed:"free-roam",save:"",rings:[hi],ramps:[[120,34,0],[225,-40,Math.PI/2]],lake:{region:2,turn:.42,far:190,r:62,place:"highlands",word:"ice",grip:1.8}},"roam-isles":{names:["coast","blossom","volcano"],sky:()=>({...De.coast,peak:De.volcano.peak}),seed:"isles",save:"-isles",rings:[hi,140],ramps:[[200,32,0],[95,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:0,turn:-.45,far:215,r:55,place:"coast",word:"wet",grip:2.6,color:3520728},sea:De.coast.sea.color},"roam-frontier":{names:["moon","city","jungle"],sky:()=>({...De.moon,sky:[1053756,5523354,15900832],light:15129855,fill:[12170495,5063784],fog:9269150,dim:.8,hills:[7167132,5524102,4143724]}),haze:.55,towers:!0,seed:"frontier",save:"-frontier",rings:[hi,200,100],ramps:[[222,32,0],[140,-34,Math.PI/2],[395,18,Math.PI/2]],lake:{region:2,turn:.5,far:250,r:34,place:"jungle",word:"wet",grip:2.6,color:3523248}}},gd=16761375,nl=Math.PI*2/3,E0={roam:{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Ring Lap",from:n(i,s[0],s[0]+.08,1)[0],route:n(i,s[0]+.1,s[0]+r,15),medals:[56,45,39]},{name:"There and Back",from:t(1,50,52,1)[0],route:[...t(1,60,i-20,4),...n(i,s[1]+.1,s[2]-.1,5),...t(2,i-20,20,4)],medals:[42,34,30]},{name:"Cross Country",from:n(200,s[1]-.55,s[1]-.5,1)[0],open:!0,route:e(s[1]-.5,200,9),medals:[58,50,45]}],zones:[0,1,2].map(n=>[n*nl+.38,n*nl+.92]),zoneNames:["Pinewood Slide","Dune Slide","Frozen Slide"],trapNames:["Woods Trap","Desert Trap","Snow Trap"]},"roam-isles":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Island Lap",from:n(i,s[1],s[1]+.08,1)[0],route:n(i,s[1]+.1,s[1]+r,15),medals:[56,45,39]},{name:"Inner Loop",from:t(0,40,42,1)[0],route:[...t(0,50,120,2),...n(140,s[0]+.15,s[0]+r-.1,9),...t(0,155,i-10,3)],medals:[47,38,33]},{name:"Volcano Scramble",from:n(215,s[2]-.95,s[2]-.9,1)[0],open:!0,route:e(s[2]-.9,215,9),medals:[72,64,58]}],zones:[0,1,2].map(n=>[n*nl+.38,n*nl+.92]),zoneNames:["Beach Slide","Petal Slide","Ember Slide"],trapNames:["Palm Trap","Blossom Trap","Ember Trap"]},"roam-frontier":{trials:({arc:n,spoke:t,wild:e,ring:i,S:s,TURN:r})=>[{name:"Frontier Lap",from:n(i,s[2],s[2]+.08,1)[0],route:n(i,s[2]+.1,s[2]+r,15),medals:[56,45,39]},{name:"Spider's Web",from:t(1,40,42,1)[0],route:[...t(1,50,90,1),...n(100,s[1]+.2,s[2]-.15,3),...t(2,110,190,2),...n(200,s[2]+.1,s[0]+r-.1,4),...t(0,210,i-10,2),...n(i,s[0]+r+.08,s[1]+r,4)],medals:[70,58,51]},{name:"Moonwalk",from:n(250,s[0]-.95,s[0]-.9,1)[0],open:!0,route:e(s[0]-.9,250,8),medals:[50,43,39]}],zones:[0,1,2].map(n=>[n*nl+.38,n*nl+.92]),zoneNames:["Stardust Slide","Neon Slide","Canopy Slide"],trapNames:["Orbit Trap","Downtown Trap","Ruins Trap"],jumpMedals:[50,80,105]}},iv=(n,t)=>(Math.atan2(n,t)+Math.PI*2)%(Math.PI*2),il=(n,t)=>Math.floor(iv(n,t)/(Math.PI*2/3))%3;function a3(n,t,e){let i=Math.hypot(t,e)||1,s=n.reduce((o,a)=>Math.abs(i-a)<Math.abs(i-o)?a:o),r={d:Math.abs(i-s),x:t/i*s,z:e/i*s,h:Math.atan2(t,e)+Math.PI/2};for(let o of Ls){let a=vt(t*Math.sin(o)+e*Math.cos(o),0,hi),l=Math.sin(o)*a,c=Math.cos(o)*a,h=Math.hypot(t-l,e-c);h<r.d&&(r={d:h,x:l,z:c,h:o})}return r}var l3=n=>[0,1,2].flatMap(t=>n.ramps.map(([e,i,s])=>{let r=Ls[t];return{x:Math.sin(r)*e+Math.cos(r)*i,z:Math.cos(r)*e-Math.sin(r)*i,dir:r+s}})),si={len:16,width:10,high:3,soft:2.5};function c3(n,t,e){for(let i of n){let s=t-i.x,r=e-i.z,o=s*Math.sin(i.dir)+r*Math.cos(i.dir),a=Math.abs(s*Math.cos(i.dir)-r*Math.sin(i.dir));if(o<0||o>si.len+si.soft||a>si.width/2+si.soft)continue;let l=o<=si.len?o/si.len:1-(o-si.len)/si.soft;return si.high*l*vt((si.width/2+si.soft-a)/si.soft,0,1)}return 0}function sv(n,t,e="roam",i=()=>{},s=[],r=!1){p0(n,t);let o=zo[e]||zo.roam,a=o.names,l=l3(o),c=o.save,h=(V,xt)=>a3(o.rings,V,xt),d=(V,xt)=>c3(l,V,xt),p=Ls[o.lake.region]+o.lake.turn,u={x:Math.sin(p)*o.lake.far,z:Math.cos(p)*o.lake.far,r:o.lake.r},f=new ze,y=new ze;f.add(y),n.add(f);let m=nn(un(o.seed)),x=r?a0(o.sky()):o.sky(),v=(V,xt)=>(V.set(De[a[xt]].fog),o.haze&&V.lerp(w,o.haze),r?Oy(V):V),w=new Rt(x.fog),_=d0(x,nn(5));n.add(_),n.fog=new bo(x.fog,nv);let E=ev(_,o.save.slice(1)||"lands",a,r),M=V=>Object.assign(V,{userData:{own:!0}}),g=(V,xt,ct=!1)=>{let Mt=new Kt(V,xt);return Mt.receiveShadow=ct,f.add(Mt),Mt},S=(V,xt,ct,Mt)=>{let D=new Se;return D.setAttribute("position",new Zt(V,3)),D.setAttribute("color",new Zt(xt,3)),ct&&D.setAttribute("uv",new Zt(ct,2)),D.computeVertexNormals(),g(D,M(new bi({vertexColors:!0,side:Je,map:Mt||null})),!0)};{let V=[],xt=[],ct=a.map(at=>new Rt(De[at].ground)),Mt=new Rt,D=180,T=[0,40,90,150,220,290,360,440,530,o.sea?560:720],q=at=>{let wt=(at/(Math.PI*2/3)%3+3)%3,At=Math.floor(wt),ut=wt-At;return Mt.copy(ct[At]),ut<.06?Mt.lerp(ct[(At+2)%3],.5-ut/.12):ut>.94&&Mt.lerp(ct[(At+1)%3],.5-(1-ut)/.12),[Mt.r,Mt.g,Mt.b]},rt=(at,wt)=>[Math.sin(at)*wt,-.02,Math.cos(at)*wt];for(let at=0;at<D;at++){let wt=at/D*Math.PI*2,At=(at+1)/D*Math.PI*2;for(let ut=0;ut<T.length-1;ut++)for(let[yt,Pt]of[[wt,T[ut]],[At,T[ut+1]],[At,T[ut]],[wt,T[ut]],[wt,T[ut+1]],[At,T[ut+1]]])V.push(...rt(yt,Pt)),xt.push(...q(yt))}if(S(V,xt),o.sea){let at=g(new Yr(3e3,40),M(new Ao({color:o.sea,specular:16771520,shininess:38})));at.rotation.x=-Math.PI/2,at.position.y=-1.2}}let R=(V,xt,ct,Mt,D)=>{let T=[],q=[],rt=[],at=new Rt(Mt),wt=V.length,At=0,ut=wt>3&&Math.hypot(V[0][0]-V[wt-1][0],V[0][1]-V[wt-1][1])<.01,yt=V.map(([Pt,$t],X)=>{let[_t,It]=V[X?X-1:ut?wt-2:0],[O,B]=V[X<wt-1?X+1:ut?1:X],H=Math.hypot(O-_t,B-It),et=(B-It)/H*xt,K=-(O-_t)/H*xt;return[Pt+et,$t+K,Pt-et,$t-K]});for(let Pt=0;Pt<wt-1;Pt++){let[$t,X]=V[Pt],[_t,It]=V[Pt+1],O=Math.hypot(_t-$t,It-X),[B,H,et,K]=yt[Pt],[bt,St,Ct,Bt]=yt[Pt+1];for(let[xe,sn,Wn,Ri]of[[B,H,0,At],[et,K,1,At],[Ct,Bt,1,At+O],[B,H,0,At],[Ct,Bt,1,At+O],[bt,St,0,At+O]])T.push(xe,ct,sn),q.push(at.r,at.g,at.b),rt.push(Wn,Ri/16);At+=O}S(T,q,rt,D)},A=o.rings.map(V=>Array.from({length:145},(xt,ct)=>[Math.sin(ct/144*Math.PI*2)*V,Math.cos(ct/144*Math.PI*2)*V])),N=[...A,...Ls.map(V=>[[0,0],[Math.sin(V)*hi,Math.cos(V)*hi]])];N.forEach((V,xt)=>{if(R(V,Ks,.02+xt*.002,5858432,vr),xt>=A.length)for(let ct=14;ct<hi-14;ct+=9){let[Mt,D]=V[1],T=ct/hi,q=(ct+4)/hi;R([[Mt*T,D*T],[Mt*q,D*q]],.16,.05,16774872)}});for(let V of A)R(V,.16,.05,16774872);let F=g(new Yr(u.r,48),M(new Wi({color:o.lake.color||De[o.lake.place].patch,roughness:.15,metalness:.4})),!0);F.rotation.x=-Math.PI/2,F.position.set(u.x,.04,u.z);let k=new Map,z=new Map,Y=new en,it=(V,xt,ct)=>Math.floor(V/ct)+","+Math.floor(xt/ct),j=(V,xt,ct)=>{let Mt=(ct===y?"x":"w")+it(V,xt,jc);if(!k.has(Mt)){let D=new ze;D.userData={x:(Math.floor(V/jc)+.5)*jc,z:(Math.floor(xt/jc)+.5)*jc},ct.add(D),k.set(Mt,D)}return k.get(Mt)},ot=(V,xt,{parent:ct=f,shadow:Mt=!1,material:D=Dn}={})=>{let T=new Map;for(let q of xt){let rt=j(q.x,q.z,ct);T.has(rt)||T.set(rt,[]),T.get(rt).push(q)}for(let[q,rt]of T){let at=new Mi(V,D,rt.length);rt.forEach((wt,At)=>{Y.position.set(wt.x,0,wt.z),Y.rotation.set(0,wt.rot||0,0),Y.scale.setScalar(wt.sc||1),Y.updateMatrix(),at.setMatrixAt(At,Y.matrix)}),at.castShadow=Mt,at.computeBoundingSphere(),q.add(at)}},P=a.map(()=>[[],[],[],[]]),U=a.map(V=>De[V].thick),nt=(V,xt)=>l.some(ct=>Math.hypot(V-ct.x-Math.sin(ct.dir)*24,xt-ct.z-Math.cos(ct.dir)*24)<52),C=[],Z=[[],[],[]];if(o.towers){let V=nn(un(o.seed+" towers"));for(let xt of[68,132,168,232,268,334,372,412])a.forEach((ct,Mt)=>{if(ct!=="city")return;let D=Math.floor(xt*Math.PI*2/3/34);for(let T=0;T<D;T++){let q=Mt*Math.PI*2/3+(T+.5)/D*Math.PI*2/3,rt=Math.sin(q)*xt,at=Math.cos(q)*xt,wt=Math.floor(V()*3),At=Math.floor(V()*3);if(V()<.3||h(rt,at).d<Ks+13||nt(rt,at))continue;C.push({x:rt,z:at}),Z[wt].push({x:rt,z:at,rot:q,tone:At});let ut=it(rt,at,20);z.has(ut)||z.set(ut,[]),z.get(ut).push({x:rt,z:at,r:9})}});fd().forEach(({geo:xt,material:ct,frames:Mt},D)=>{ot(xt,Z[D],{shadow:!0,material:ct}),Mt.forEach((T,q)=>ot(T,Z[D].filter(rt=>rt.tone===q),{material:Rs}))})}for(let V=-Ps;V<Ps;V+=21)for(let xt=-Ps;xt<Ps;xt+=21){let ct=V+m()*17,Mt=xt+m()*17,D=Math.hypot(ct,Mt),T=m(),q=.7+m()*.7,rt=m()*7;if(D>Ps-8||D<36||h(ct,Mt).d<Ks+7||Math.hypot(ct-u.x,Mt-u.z)<u.r+5||nt(ct,Mt)||T<.3||C.some(ut=>Math.hypot(ut.x-ct,ut.z-Mt)<14))continue;let at=il(ct,Mt),wt=T<.55?3:T<.72?0:T<.88?1:2;if(P[at][wt].push({x:ct,z:Mt,sc:q,rot:rt}),wt===3)continue;let At=it(ct,Mt,20);z.has(At)||z.set(At,[]),z.get(At).push({x:ct,z:Mt,r:U[at][wt]*q})}a.forEach((V,xt)=>{let[ct,Mt,D,T,q]=hd[V](),rt=P[xt][3].filter(wt=>Math.hypot(wt.x,wt.z)<hi),at=P[xt][3].filter(wt=>Math.hypot(wt.x,wt.z)>=hi);for(let wt of rt){let At=it(wt.x,wt.z,20);z.has(At)||z.set(At,[]),z.get(At).push({x:wt.x,z:wt.z,r:U[xt][0]*wt.sc})}ot(ct,[...P[xt][0],...rt],{shadow:!0}),ot(ct,at,{parent:y}),ot(Mt,P[xt][1],{shadow:!0}),ot(D,P[xt][2]),T&&ot(T,P[xt][1],{material:Rs}),q&&ot(q,P[xt][2],{material:Rs})});let W=Array.from({length:360},(V,xt)=>({x:Math.sin(xt/360*Math.PI*2)*(Ps+2),z:Math.cos(xt/360*Math.PI*2)*(Ps+2),rot:xt/360*Math.PI*2}));ot(ee([[Ft(.4,1.4,.4),14689836,0,.7],[Ft(9,.2,.1),16250094,0,1]]),W);for(let V of l){let xt=si.width+si.soft*2,ct=si.len+si.soft,Mt=new qn(xt,ct,Math.round(xt/1.25),Math.round(ct/1.25)).toNonIndexed(),D=Mt.attributes.position,T=[];for(let q=0;q<D.count;q++){let rt=D.getX(q),at=D.getY(q)+ct/2,wt=V.x+Math.sin(V.dir)*at+Math.cos(V.dir)*rt,At=V.z+Math.cos(V.dir)*at-Math.sin(V.dir)*rt;D.setXYZ(q,wt,d(wt,At)+.06,At);let ut=new Rt(Math.abs(rt)>si.width/2||at>si.len?16742938:4033535);T.push(ut.r,ut.g,ut.b)}Mt.setAttribute("color",new Zt(T,3)),Mt.computeVertexNormals(),g(Mt,M(new bi({vertexColors:!0,side:Je})),!0)}let J=Ls.map((V,xt)=>{let ct=new ze,Mt=185;for(let T of[-Ks-1.2,Ks+1.2]){let q=new Kt(new Cn(.6,8,.6),ko);q.position.set(T,4,0),ct.add(q)}let D=io("SPEED TRAP",Ks*2+3,2.2,"#11141d","#ffd21f");return D.position.y=8,ct.add(Qa(D)),ct.position.set(Math.sin(V)*Mt,0,Math.cos(V)*Mt),ct.rotation.y=V+Math.PI,f.add(ct),{k:xt,a:V,far:Mt}}),gt=new Set((dt.get("wheels"+c)||[]).filter(V=>Number.isInteger(V))),st=[];for(let[V,xt]of Ls.entries()){st.push([Math.sin(xt)*80,Math.cos(xt)*80,1.3],[Math.sin(xt)*265,Math.cos(xt)*265,1.3]);let ct=xt+Math.PI/3;st.push([Math.sin(ct)*hi,Math.cos(ct)*hi,1.3]);let Mt=l[V*o.ramps.length];st.push([Mt.x+Math.sin(Mt.dir)*30,Mt.z+Math.cos(Mt.dir)*30,3.6])}for(st.push([u.x,u.z,1.3]);st.length<24;){let V=m()*Math.PI*2,xt=90+m()*(Ps-140),ct=Math.sin(V)*xt,Mt=Math.cos(V)*xt;h(ct,Mt).d>25&&!nt(ct,Mt)&&!(z.get(it(ct,Mt,20))||[]).some(D=>Math.hypot(D.x-ct,D.z-Mt)<D.r+4)&&st.push([ct,Mt,1.3])}a.forEach((V,xt)=>{let ct=ud[V]();for(let Mt=0;Mt<200;Mt++){let D=Ls[xt]+(m()-.5)*1.7,T=70+m()*190,q=Math.sin(D)*T,rt=Math.cos(D)*T,at=h(q,rt),wt=at.d>24&&!nt(q,rt)&&Math.hypot(q-u.x,rt-u.z)>u.r+14&&!st.some(([yt,Pt])=>Math.hypot(yt-q,Pt-rt)<18);for(let yt=-1;yt<=1&&wt;yt++)for(let Pt=-1;Pt<=1;Pt++)(z.get(it(q+yt*20,rt+Pt*20,20))||[]).some($t=>Math.hypot($t.x-q,$t.z-rt)<9+$t.r)&&(wt=!1);if(!wt&&Mt<199)continue;let At=[{x:q,z:rt,rot:Math.atan2(at.x-q,at.z-rt)}];ot(ct.solid,At,{shadow:!0}),ct.glow&&ot(ct.glow,At,{material:Rs});let ut=it(q,rt,20);z.has(ut)||z.set(ut,[]),z.get(ut).push({x:q,z:rt,r:5});break}});let lt=new li(.35,.35,30,8,1,!0),Tt=ee([[new Yn(.8,.22,8,20),gd],[new In(.22,8,6),gd],...[0,1,2,3,4].map(V=>{let xt=V/5*Math.PI*2,ct=Ft(.14,.75,.14);return ct.rotateZ(xt),[ct,gd,-Math.sin(xt)*.38,Math.cos(xt)*.38]})]),Lt=M(new we({color:new Rt(1.8,1.8,1.8),vertexColors:!0})),Dt=M(new we({color:gd,transparent:!0,opacity:.22,depthWrite:!1,blending:Zn,side:Je})),zt=st.map(([V,xt,ct],Mt)=>{let D=new ze,T=new Kt(Tt.clone(),Lt),q=new Kt(lt,Dt);return T.position.y=ct,q.position.y=ct+17,D.add(T,q),D.position.set(V,0,xt),D.visible=!gt.has(Mt),f.add(D),{n:Mt,x:V,y:ct,z:xt,group:D,spinner:T}});Tt.dispose();let re=(V,xt,ct)=>{if(Math.hypot(V,xt)>Ps-12||nt(V,xt))return!1;for(let Mt=-1;Mt<=1;Mt++)for(let D=-1;D<=1;D++)if((z.get(it(V+Mt*20,xt+D*20,20))||[]).some(T=>Math.hypot(T.x-V,T.z-xt)<T.r+ct))return!1;return!0},pt=Zy(f,{...E0[zo[e]?e:"roam"],id:zo[e]?e:"roam",ring:hi,half:Ks,spokes:Ls,free:re,pave:R,steel:ko,save:c,random:nn(un(o.seed+" events")),traps:J,ramp:l[0],driftMedals:[120,260,400],jumpMedals:E0[zo[e]?e:"roam"].jumpMedals||[25,40,55]}),Ot=Qy(f,{spokes:Ls,near:h,free:re,random:nn(un(o.seed+" smash")),clear:(V,xt)=>Math.hypot(V,xt)<Ps-40&&Math.hypot(V-u.x,xt-u.z)>u.r+12&&!st.some(([ct,Mt])=>Math.hypot(ct-V,Mt-xt)<16)&&!pt.events.some(ct=>Math.hypot(ct.x-V,ct.z-xt)<22||ct.px!==void 0&&Math.hypot(ct.px-V,ct.pz-xt)<22)}),Nt=jy(f,{rings:o.rings,ring:hi,spokes:Ls,random:nn(un(o.seed+" traffic")),night:r},s),qt=E0[zo[e]?e:"roam"].zones,kt=(V,xt)=>Math.abs(Math.hypot(V,xt)-hi)<20&&qt.some(([ct,Mt])=>{let D=iv(V,xt);return D>ct-.06&&D<Mt+.06}),ie=Uy(f,{rings:o.rings,ring:hi,spokes:Ls,half:Ks,night:r,clear:(V,xt)=>!nt(V,xt)&&!kt(V,xt)&&Math.hypot(V-u.x,xt-u.z)>u.r+4&&!J.some(ct=>Math.hypot(Math.sin(ct.a)*ct.far-V,Math.cos(ct.a)*ct.far-xt)<18)}),Wt={pos:new $,t:new $(0,0,1),r:new $(1,0,0),y:0,lift:0,bank:0,curve:0,patch:!1},ne={...x},Te=new Rt,Ee=0,Q=null,Ve=null,be=0,qe=null;return{id:zo[e]?e:"roam",roam:!0,S:[Wt],n:0,start:0,finish:1,cps:[],pads:[],hazards:[],slices:[],biome:ne,biomeName:a[0],placeAt:V=>a[il(V.x,V.z)],world:f,sky:_,extra:y,wheels:zt,found:gt,roads:N,lake:u,edge:Ps,heightAt:d,events:pt,traffic:Nt,smash:Ot,lamps:ie,night:r,weather:E,fallen:()=>Ot.count()+ie.count(),count:()=>`${gt.size}/${zt.length} wheels, ${pt.won()}/${pt.events.length} events`,surface(V){Ee=il(V.x,V.z);let xt=Math.hypot(V.x-u.x,V.z-u.z)<u.r,ct=De[a[Ee]];Wt.patch=xt||h(V.x,V.z).d>Ks+.5&&Math.hypot(V.x,V.z)>18,ne.grip=xt?o.lake.grip:ct.patchName==="ice"?4.2:ct.grip,ne.patchName=xt?o.lake.word:ct.patchName==="ice"?"snow":ct.patchName,ne.dust=ct.dust,ne.gravity=ct.gravity},near(V,xt){let ct=[],Mt=Math.floor(V/20),D=Math.floor(xt/20);for(let T=-1;T<=1;T++)for(let q=-1;q<=1;q++){let rt=z.get(`${Mt+T},${D+q}`);rt&&ct.push(...rt)}return ct.push(...Nt.solids(V,xt)),ct},nearestRoad:(V,xt)=>h(V,xt),update(V,xt,ct){let Mt=ct?null:pt.update(V,xt,Nt.busy),D=Nt.update(V,xt,!ct&&!pt.line);Mt=Mt||D,ie.update(V,xt);let T=Ot.update(V,xt);T&&!Mt&&(Mt=pt.line?{nitro:T.nitro,strike:T.strike}:T);for(let rt of zt)!gt.has(rt.n)&&Math.hypot(rt.x-V.x,rt.z-V.z)<3.2&&Math.abs(V.y+1-rt.y)<3&&(gt.add(rt.n),dt.set("wheels"+c,[...gt]),rt.group.visible=!1,Mt={text:gt.size===zt.length?"ALL GOLD WHEELS FOUND!":`GOLD WHEEL  ${gt.size}/${zt.length}`,secs:2,tone:880});let q=Math.round(Math.hypot(V.vx,V.vz)*3.6);for(let rt of J){let at=V.x*Math.sin(rt.a)+V.z*Math.cos(rt.a),wt=Math.abs(V.x*Math.cos(rt.a)-V.z*Math.sin(rt.a));if(Q&&wt<Ks+1&&(Q[rt.k]-rt.far)*(at-rt.far)<0&&q>40){let At=dt.get("trap"+c+rt.k)||0;q>At&&dt.set("trap"+c+rt.k,q),Mt=pt.record("trap"+rt.k,q)}}if(Q=J.map(rt=>V.x*Math.sin(rt.a)+V.z*Math.cos(rt.a)),V.air&&!Ve&&(Ve={x:V.x,z:V.z,t:0}),Ve&&V.air&&(Ve.t+=xt),Ve&&!V.air){let rt=Math.round(Math.hypot(V.x-Ve.x,V.z-Ve.z));if(Ve.t>.45&&rt>=5){let at=dt.get("jump"+c)||0;rt>at&&dt.set("jump"+c,rt),Mt=pt.record("jump",rt)}Ve=null}return Mt},moved(){Q=null,Ve=null,pt.stop(),Nt.stop()},frame(V,xt,ct,Mt,D){Nt.frame(V,xt,()=>!ct&&!pt.target,Mt,D),Ot.frame(V),ie.frame(V),be+=xt,E.frame(il(V.x,V.z),xt);let T=cd[E.kind]||De[a[il(V.x,V.z)]].air;T!==qe&&(qe=T,i(T));for(let q of zt)q.spinner.rotation.y=be*2+q.n;for(let q of k.values())q.visible=Math.hypot(q.userData.x-V.x,q.userData.z-V.z)<430;n.fog.color.lerp(E.haze(v(Te,il(V.x,V.z))),Math.min(1,xt*1.5)),n.fog.density=E.thick(nv)}}}var h3="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",rv=()=>[...crypto.getRandomValues(new Uint8Array(6))].map(n=>h3[n%32]).join(""),T0=n=>/^(?:.*#room=)?([A-HJ-NP-Z2-9]{6})$/i.exec(String(n).trim())?.[1].toUpperCase()||null,A0=["\u{1F44B} Hello!","\u{1F44D} Good race!","\u{1F525} Nice drift!","\u{1F501} Again?","\u{1F605} Oops!"],Qc="\\d{4}-\\d{2}-\\d{2}|tour-(?:[1-9]|1\\d)m?[sn]?|practice-[a-z0-9]{1,8}|made-[0-8][sz]?[b-df-hj-np]{6,20}",R0=["roam","roam-isles","roam-frontier"],Mr=R0.map(n=>n.slice(4)),$L=new RegExp(`^(?:${R0.join("|")})$`),XL=new RegExp(`^(?:${R0.join("|")}|${Qc})$`);var Ho=40,u3=.045;function ov(n,t,e){let i=new Map,s=new $;function r(l){let c=document.createElement("div"),h=document.createElement("i"),d=document.createElement("span");c.className="tag",c.append(h,d),e.append(c);let p=new Float32Array(Ho*12),u=new Float32Array(Ho*16),f=[];for(let v=0;v<Ho-1;v++)for(let w of[0,2]){let _=v*4+w;f.push(_,_+1,_+5,_,_+5,_+4)}let y=new Se;y.setIndex(f),y.setAttribute("position",new ln(p,3)),y.setAttribute("color",new ln(u,4));let m=new Kt(y,new we({vertexColors:!0,transparent:!0,depthWrite:!1,side:Je,fog:!1}));m.frustumCulled=!1,n.add(m);let x={tag:c,dot:h,text:d,ribbon:m,geo:y,pos:p,col:u,trail:[],wait:0,said:""};return i.set(l,x),x}function o(l){let c=i.get(l);c&&(c.tag.remove(),n.remove(c.ribbon),c.geo.dispose(),c.ribbon.material.dispose(),i.delete(l))}function a(l,c,h){let d=l.trail.at(-1);d&&Math.hypot(d.x-c.x,d.z-c.z)>30&&(l.trail.length=0),(l.wait-=h)<=0&&(l.wait=u3,l.trail.push({x:c.x,y:c.y,z:c.z,h:c.h}),l.trail.length>Ho-1&&l.trail.shift());let p=[...l.trail,c],u=new Rt(c.colour);for(let f=0;f<Ho;f++){let y=p[Math.max(0,f-(Ho-p.length))],m=vt((f-(Ho-p.length))/p.length,0,1),x=2.2,v=y.x-Math.sin(y.h)*x,w=y.z-Math.cos(y.h)*x,_=.3+m*.55,E=Math.cos(y.h)*_,M=-Math.sin(y.h)*_;l.pos.set([v-E,y.y+.75,w-M,v+E,y.y+.75,w+M,v,y.y+.45,w,v,y.y+1.15,w],f*12);for(let g=0;g<4;g++)l.col.set([u.r,u.g,u.b,m*.8],(f*4+g)*4)}l.geo.attributes.position.needsUpdate=l.geo.attributes.color.needsUpdate=!0}return{update(l,c,h){for(let u of i.keys())l.some(f=>f.id===u)||o(u);if(!l.length)return;t.updateMatrixWorld();let d=Math.tan(t.fov*Math.PI/360),p=[];for(let u of l){let f=i.get(u.id)||r(u.id);a(f,u,h),s.set(u.x,u.y+2.7,u.z).applyMatrix4(t.matrixWorldInverse);let y=s.z>-1,m=Math.max(1,Math.abs(s.z)),x=s.x/(m*d*t.aspect),v=y?-1:s.y/(m*d),w=y?"\u25BC ":x<-.92?"\u25C0 ":x>.92?"\u25B6 ":"";x=vt(x,-.86,.86),v=vt(v,innerHeight>innerWidth?-.42:-.62,.7);let _=Math.hypot(u.x-c.x,u.z-c.z),E=`${w}${u.name} ${Cs(_,_<100?1:10)}`;E!==f.said&&(f.said=E,f.text.textContent=E);let M=Math.min(innerWidth/2,E.length*3.9+20),g=innerWidth-(innerHeight>innerWidth||v>-.2?0:175),S=vt((x+1)/2*innerWidth,M,g-M),R=(1-v)/2*innerHeight;for(let A of p)Math.abs(A.px-S)<A.half+M&&Math.abs(A.py-R)<26&&(R=A.py+(v<-.4?27:-27));p.push({px:S,py:R,half:M}),f.tag.style.transform=`translate(-50%,-100%) translate(${S.toFixed(1)}px,${R.toFixed(1)}px)`,f.dot.style.background=u.colour,f.tag.classList.toggle("hot",!!u.hot),f.tag.style.opacity=_<9&&!w?.35:1}}}}var ti={round:120,head:5,rest:3,reach:4.6,tell:2,gone:4,alone:12},xd=n=>Math.round(n*10)/10;function av(n,t){let e=null,i=(o,a=ti.round)=>({k:o.k,r:o.r,n:o.n,it:o.it,left:a,rest:ti.rest,times:{},told:{},late:{},missed:ti.round-a,over:0,lost:0,alone:0,wait:ti.tell}),s=o=>n({t:"tag",k:e.k,r:e.r,n:e.n,it:e.it,left:xd(Math.max(0,e.left)),go:o}),r=(o,a)=>{e.it=o,e.n++,e.rest=ti.rest,e.lost=0,e.wait=ti.tell,t("it",{id:o,by:a})};return{get on(){return!!e&&!e.over},get map(){return e?.k},get it(){return e&&!e.over?e.it:null},get left(){return e?Math.max(0,e.left):0},timeOf:o=>e?.times[o]||0,get ready(){return!!e&&e.rest<=0},begin(o,a){e=i({k:o,r:1+Math.floor(Math.random()*1e9),n:0,it:a[Math.floor(Math.random()*a.length)]}),e.rest=ti.head+1,s(!0),t("go",e)},stop(){e=null},hear(o,a,l){if(o.go)return e&&!e.over&&e.r!==o.r&&e.left>ti.round-3&&e.r>o.r?void 0:(e=i(o),e.rest=ti.head+1,t("go",e));if(!e||e.r!==o.r)return l!==o.k||e&&!e.over||o.left<3?void 0:(e=i(o,o.left),t("it",{id:o.it,joined:!0}));if(!e.over){if(o.n>e.n||o.n===e.n&&o.it<e.it){let c=e.it;e.it=o.it,e.n=o.n,e.rest=ti.rest,e.lost=0,e.wait=ti.tell,t("it",{id:o.it,by:c})}a===e.it&&Math.abs(o.left-e.left)>.7&&(e.left=o.left)}},heard({r:o,secs:a,late:l},c){e?.r===o&&(e.times[c]=a,e.told[c]=!0,l&&(e.late[c]=!0))},step(o,a,l,c){if(!e)return;if(e.over){let u=e.over;e.over+=o,u<2.5&&(e.over>=2.5||e.over>1&&(c||l.every(f=>e.told[f.id])))&&(e.over=3,t("end",this.table()));return}e.left-=o,e.rest-=o,e.times[e.it]=(e.times[e.it]||0)+o;let h=c?e.it:a,d=l.filter(u=>u.id!==h),p=l.find(u=>u.id===h);if((e.alone=d.length?0:e.alone+o)>ti.alone)return e=null,t("off");if((e.lost=l.some(u=>u.id===e.it)?0:e.lost+o)>ti.gone+(e.n?0:ti.head)&&l.length&&(r(l.map(u=>u.id).sort()[0],null),e.it===a&&s(!1)),e.it===h&&p){let u=d.map(f=>({id:f.id,d:Math.hypot(f.x-p.x,f.z-p.z),up:Math.abs(f.y-p.y)})).filter(f=>f.up<2.6).sort((f,y)=>f.d-y.d)[0];e.rest<=0&&u?.d<ti.reach?(r(u.id,h),s(!1)):(e.wait-=o)<=0&&(e.wait=ti.tell,s(!1))}if(e.left<=0&&e.alone>3)return e=null,t("off");if(e.left<=0){e.over=.001,e.told[a]=!0;let u=e.missed>ti.round/3;if(u&&(e.late[a]=!0),c)for(let f of l)e.told[f.id]=!0,e.times[f.id]=xd(e.times[f.id]||0);e.times[a]=xd(e.times[a]||0),n({t:"tagged",r:e.r,secs:e.times[a],late:u}),t("time")}},chase(o,a){if(!e||e.over||e.it!==o)return 0;let l=a.find(h=>h.id===o),c=Math.min(...a.filter(h=>h.id!==o).map(h=>l?Math.hypot(h.x-l.x,h.z-l.z):0));return Number.isFinite(c)?5+Math.min(10,Math.max(0,(c-20)/14)):0},table(){let o=Object.keys({...e.told,...e.times}).map(l=>({id:l,secs:xd(e.times[l]||0),late:!!e.late[l]})),a=Math.min(...o.filter(l=>!l.late).map(l=>l.secs));return o.map(l=>({...l,won:!l.late&&l.secs===a})).sort((l,c)=>l.late-c.late||l.secs-c.secs)}}}var f3={"Apex Annie":[50,53.5],"Dusty Miles":[47.5,52.5],"Backfire Bob":[45,51.5]},d3=13,p3=130;function lv(n,t){t.traffic.lend(!0);let e=n.map((r,o)=>({id:"bot"+o,rival:r,name:r.name,x:0,y:0,z:0,h:0,v:0,vy:0,turn:0,push:0,size:1,mood:o*2.1,scare:0,bend:0,after:"",tired:"",effort:0,ground:0}));function i(r,o,a,l,c,h){let d=o.find(y=>y.id===a),p=r.h,u=f3[r.name][a===r.id?1:0];if(a===r.id){let y=x=>Math.hypot(x.x-r.x,x.z-r.z)+x.secs*4+(x.id===r.tired?400:0),m=o.filter(x=>x.id!==r.id).map(x=>({p:x,d:y(x)})).sort((x,v)=>x.d-v.d)[0];if(m&&l&&(m.p.id!==r.after?(r.after=m.p.id,r.effort=0):(r.effort+=h)>d3&&(r.tired=r.after,r.after="")),m){let x=Math.min(1.1,Math.hypot(m.p.x-r.x,m.p.z-r.z)/60);p=Math.atan2(m.p.x+m.p.vx*x-r.x,m.p.z+m.p.vz*x-r.z)}u=l?u+c:12}else if(d&&Math.hypot(d.x-r.x,d.z-r.z)<p3){let y=Math.hypot(d.x-r.x,d.z-r.z);(r.scare-=h)<=0&&(r.scare=1.2+Math.random()*1.6,r.bend=(Math.random()-.5)*1.1),p=Math.atan2(r.x-d.x,r.z-d.z)+(r.bend||0)}else r.mood+=h*.35,u=30,p=Math.hypot(r.x,r.z)>220?Math.atan2(-r.x,-r.z)+Math.sin(r.mood)*.7:r.h+Math.sin(r.mood)*.5;let f=Math.hypot(r.x,r.z);if(f>t.edge-90){let y=Math.atan2(r.x,r.z),m=Le(y,p);Math.abs(m)<1.9&&(p=y+(m<0?-1:1)*(1.45+vt((f-t.edge+90)/90,0,1)*.8))}return{way:p,pace:u,hunts:a===r.id}}function s(r,o,a){let l=Math.sin(r.h),c=Math.cos(r.h),{way:h,pace:d}=a,p=Math.max(12,r.v*.8),u=[...t.near(r.x+l*18,r.z+c*18),...t.near(r.x,r.z)],f=null;for(let E of u){let M=E.x-r.x,g=E.z-r.z,S=M*l+g*c,R=M*c-g*l,A=E.r+2;S>0&&S<p&&Math.abs(R)<A&&(!f||S<f.ahead)&&(f={ahead:S,aside:R,need:A});let N=Math.hypot(M,g),F=E.r+1.1;N<F&&N>.01&&r.y<2.5&&(r.x-=M/N*(F-N),r.z-=g/N*(F-N),r.v*=Math.exp(-o*2.5))}let y=Le(r.h,h);f&&(y=(f.aside>0?-1:1)*Math.max(.35,Math.atan2(f.need-Math.abs(f.aside),f.ahead)*2.2));let m=Math.min((a.hunts?2.2:1.7)*Math.min(1,r.v/12+.3),(a.hunts?29:25)/Math.max(5,r.v)),x=vt(y*4,-m,m);r.turn+=(x-r.turn)*Math.min(1,o*7),r.y<=r.ground+.1&&(r.h+=r.turn*o);let v=d*(1-Math.min(.5,Math.max(0,Math.abs(y)-(a.hunts?.4:.6))*.45));r.push=vt((v-r.v)*3,-22,15*Math.max(.15,1-(r.v/62)**1.5)),r.v=Math.max(0,r.v+r.push*o),r.x+=Math.sin(r.h)*r.v*o,r.z+=Math.cos(r.h)*r.v*o;let w=Math.hypot(r.x,r.z);w>t.edge-1&&(r.x*=(t.edge-1)/w,r.z*=(t.edge-1)/w);let _=r.ground;r.ground=t.heightAt(r.x,r.z),r.y>r.ground+.05?(r.vy-=24*o,r.y=Math.max(r.ground,r.y+r.vy*o)):(r.vy=vt((r.ground-_)/o,0,14),r.y=r.ground,r.ground<_-.3&&(r.y=_+r.vy*o))}return{all:e,line(r,o){Object.assign(r,{x:Math.sin(o)*14,z:Math.cos(o)*14,h:o,v:0,y:0,vy:0,turn:0,ground:0})},step(r,o,a,l,c){for(let h=Math.min(r,.1);h>1e-4;h-=1/40){let d=Math.min(h,.025);for(let p of e)s(p,d,i(p,o,a,l,a===p.id?c(p.id):0,d))}e.forEach((h,d)=>{b0(h.rival,h,r,a===h.id&&l&&h.push>5),h.rival.car.position.y=h.y,t.traffic.beam(d,h)})},stop(){t.traffic.lend(!1)}}}var cv="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_",hv=280,br={go:.15,side:.25,turn:.06,high:.3};function C0(n,t,e){let{S:i}=e,s=e.start-3,r=Math.min(hv,Math.ceil(t*4)+1),o=s,a=0,l="";for(let c=0;c<r;c++){let h=Math.min(n.length-1,c/(r-1)*t*20),d=n[Math.floor(h)],p=n[Math.min(n.length-1,Math.floor(h)+1)],u=h%1,f=Re(d[0],p[0],u),y=Re(d[1],p[1],u),m=Re(d[2],p[2],u),x=d[3]+Le(d[3],p[3])*u,v=1/0,w=o;for(let N=Math.max(0,o-10);N<=Math.min(i.length-1,o+45);N++){let F=(i[N].pos.x-f)**2+(i[N].pos.z-m)**2;F<v&&(v=F,w=N)}o=w;let _=i[o],E=f-_.pos.x,M=m-_.pos.z,g=E*_.r.x+M*_.r.z,S=vt(Math.round(((o-s)*fn+E*_.t.x+M*_.t.z-a)/br.go),0,255);a+=S*br.go;let R=y-_.pos.y-Qn(_,g)-(E*_.t.x+M*_.t.z)*m3(i,o),A=S*65536+vt(Math.round(g/br.side)+32,0,63)*1024+vt(Math.round(Le(Math.atan2(_.t.x,_.t.z),x)/br.turn)+16,0,31)*32+vt(Math.round(R/br.high),0,31);for(let N of[262144,4096,64,1])l+=cv[Math.floor(A/N)%64]}return l}var m3=(n,t)=>t+1<n.length?(n[t+1].pos.y-n[t].pos.y)/fn:0;function I0(n,t,e){if(n.length%4||n.length<40||n.length>hv*4)return null;let{S:i}=e,s=e.start-3,r=[],o=0;for(let l=0;l<n.length;l+=4){let c=[...n.slice(l,l+4)].reduce((h,d)=>h*64+cv.indexOf(d),0);o+=Math.floor(c/65536)*br.go,r.push({gone:o,side:(Math.floor(c/1024)%64-32)*br.side,turn:(Math.floor(c/32)%32-16)*br.turn,high:c%32*br.high})}let a=(l,c,h)=>{let[d,p,u,f]=[c-1,c,c+1,c+2].map(y=>r[vt(y,0,r.length-1)][l]);return p+.5*h*(u-d+h*(2*d-5*p+4*u-f+h*(3*(p-u)+f-d)))};return Array.from({length:Math.ceil(t*20)+1},(l,c)=>{let h=Math.min(r.length-1.001,c/20/t*(r.length-1)),d=Math.floor(h),p=h-d,u=vt(s+a("gone",d,p)/fn,0,i.length-1.001),f=Math.floor(u),y=u-f,m=i[f],x=i[f+1],v=vt(a("side",d,p),-8,8),w=Math.atan2(m.t.x,m.t.z),_=E=>Re(m.pos[E]+m.r[E]*v,x.pos[E]+x.r[E]*v,y);return[_("x"),Re(m.pos.y,x.pos.y,y)+Qn(m,v)+Math.max(0,Re(r[d].high,r[d+1].high,p)),_("z"),w+Le(w,Math.atan2(x.t.x,x.t.z))*y+Re(r[d].turn,r[d+1].turn,p)]})}var oo={Plain:{need:0,look:()=>0,glsl:"0.0"},Stripes:{need:0,look:n=>Math.abs(n)>.09&&Math.abs(n)<.3?1:0,glsl:"within( abs( p.x ), .09, .3 )"},"Two-tone":{need:2,look:(n,t)=>t<.68?1:0,glsl:"1.0 - soft( p.y, .68 )"},Flash:{need:4,look:(n,t,e)=>Math.abs(n)>.55&&Math.abs(t-.7-e*.035)<.15*(1-(e+2.2)/4.8)?1:0,glsl:"soft( abs( p.x ), .55 ) * ( 1.0 - soft( abs( p.y - .7 - p.z * .035 ), .15 * ( 1.0 - ( p.z + 2.2 ) / 4.8 ) ) )"},Fade:{need:6,look:(n,t,e)=>Ya.smoothstep(e,-1.2,1.7),glsl:"smoothstep( -1.2, 1.7, p.z )"},Slash:{need:9,look:(n,t,e)=>{let i=(e+t*.8+1.5)/.42;return i>0&&i<3&&i%1<.55?1:0},glsl:"within( ( p.z + p.y * .8 + 1.5 ) / .42, 0.0, 3.0 ) * ( 1.0 - soft( fract( ( p.z + p.y * .8 + 1.5 ) / .42 ), .55 ) )"},Checks:{need:12,look:(n,t,e)=>e<-.35&&(Math.floor(n/.22)+Math.floor(t/.22)+Math.floor(e/.22))%2?1:0,glsl:"( 1.0 - soft( p.z, -.35 ) ) * mod( floor( p.x / .22 ) + floor( p.y / .22 ) + floor( p.z / .22 ), 2.0 )"}},P0=Object.keys(oo),g3=`
varying vec3 vBody; uniform int uPattern; uniform vec3 uSecond;
float soft( float v, float edge ) { float w = max( fwidth( v ), .0005 ); return smoothstep( edge - w, edge + w, v ); }
float within( float v, float from, float to ) { return soft( v, from ) * ( 1.0 - soft( v, to ) ); }
float patterned( vec3 p ) {
${P0.slice(1).map((n,t)=>`  if ( uPattern == ${t+1} ) return ${oo[n].glsl};`).join(`
`)}
  return 0.0;
}
`,yd="1.5",uv=n=>n.setRGB(n.r**yd,n.g**yd,n.b**yd);function fv(n){let t={uPattern:{value:0},uSecond:{value:new Rt(16777215)}},e=n.onBeforeCompile;return n.onBeforeCompile=i=>{e(i),Object.assign(i.uniforms,t),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vBody;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBody = position;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+g3).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = mix( diffuseColor.rgb, uSecond, clamp( patterned( vBody ), 0.0, 1.0 ) );
diffuseColor.rgb = pow( diffuseColor.rgb, vec3( `+yd+" ) );")},t}var dv=(n,t,e)=>{n.uPattern.value=Math.max(0,P0.indexOf(t)),n.uSecond.value.set(e)},pv=(n,t,e,i)=>oo[P0[n.uPattern.value]].look(t,e,i);var x3=n=>{n.fragmentShader=n.fragmentShader.replace("#include <opaque_fragment>",`float most = max( outgoingLight.r, max( outgoingLight.g, outgoingLight.b ) );
if ( most > .5 ) outgoingLight *= ( .5 + .62 * ( 1. - exp( ( .5 - most ) / .62 ) ) ) / most;
#include <opaque_fragment>`)},Md=n=>Object.assign(new _c(n),{onBeforeCompile:x3}),y3=(n,t)=>new we({color:new Rt(n).multiplyScalar(t)}),mv=Md({color:857638,metalness:.7,roughness:.06,clearcoat:1}),vd=Md({color:14278374,metalness:1,roughness:.18}),v3=new Wi({color:1316379,metalness:.2,roughness:.6}),gv=new Wi({color:1052948,roughness:.85}),_3=y3(16773583,2.3),M3=new Wi({color:14100014,roughness:.4});function _d(n){return t=>{let e=0;for(;e<n.length-2&&t>n[e+1][0];)e++;let[i,s]=n[Math.max(0,e-1)],[r,o]=n[e],[a,l]=n[e+1],[c,h]=n[Math.min(n.length-1,e+2)],d=Ya.clamp((t-r)/(a-r),0,1),p=a-r,u=(l-s)/Math.max(.001,a-i)*p,f=(h-o)/Math.max(.001,c-r)*p,y=d*d,m=y*d;return(2*m-3*y+1)*o+(m-2*y+d)*u+(-2*m+3*y)*l+(m-y)*f}}var Ce=-2.16,on=2.3,_v={Comet:{width:[[Ce,1.04],[-1.9,1.17],[-1.3,1.23],[-.7,1.12],[-.15,1],[.55,1],[1.35,1.12],[1.9,1.02],[on,.8]],shoulder:[[Ce,.93],[-1.9,1.04],[-1.3,1.12],[-.7,1],[-.15,.86],[.55,.84],[1.35,.99],[1.85,.76],[on,.47]],deck:[[Ce,.94],[-1.9,.99],[-1.3,.99],[-.7,.97],[-.15,.93],[.55,.89],[1.35,.76],[1.85,.61],[on,.43]],roof:[[-1.3,.97],[-.75,1.39],[-.35,1.47],[.05,1.43],[.78,.88]],from:-1.3,front:.78,glassTail:-.74,lift:0,wheel:1,spokes:5},Badger:{width:[[Ce,1.05],[-1.9,1.12],[-1.3,1.17],[-.7,1.07],[-.15,1.03],[.55,1.03],[1.35,1.13],[1.9,1.08],[on,.96]],shoulder:[[Ce,1],[-1.9,1.04],[-1.3,1.07],[-.7,1],[-.15,.97],[.55,.97],[1.35,1.02],[1.9,.92],[on,.72]],deck:[[Ce,1],[-1.9,1.02],[-1.3,1.02],[-.7,1.02],[-.15,1.02],[.55,1],[1.35,.94],[1.9,.86],[on,.68]],roof:[[-1.98,1],[-1.8,1.6],[-.5,1.7],[.05,1.6],[.8,.98]],from:-1.98,front:.8,glassTail:-1.7,lift:.1,wheel:1.12,spokes:4},Arrow:{width:[[Ce,.92],[-1.9,1.08],[-1.3,1.22],[-.7,1.06],[-.15,.92],[.55,.94],[1.35,1.13],[1.9,.95],[on,.6]],shoulder:[[Ce,.84],[-1.9,.98],[-1.3,1.08],[-.7,.92],[-.15,.76],[.55,.75],[1.35,.98],[1.85,.68],[on,.4]],deck:[[Ce,.86],[-1.9,.9],[-1.3,.9],[-.7,.88],[-.15,.84],[.55,.78],[1.35,.64],[1.85,.5],[on,.37]],roof:[[-1.15,.88],[-.7,1.14],[-.35,1.21],[0,1.18],[.9,.74]],from:-1.15,front:.9,glassTail:-.7,lift:-.03,wheel:1,spokes:7},Thumper:{width:[[Ce,1.08],[-1.9,1.14],[-1.3,1.2],[-.7,1.1],[-.15,1.06],[.55,1.06],[1.35,1.14],[1.9,1.1],[on,1]],shoulder:[[Ce,.98],[-1.9,1.04],[-1.3,1.08],[-.7,1],[-.15,.94],[.55,.95],[1.35,1],[1.9,.95],[on,.8]],deck:[[Ce,1.04],[-1.9,1.03],[-1.3,1],[-.7,.99],[-.15,.99],[.4,.98],[1.35,.95],[1.9,.91],[on,.78]],roof:[[-1.85,1.02],[-1.1,1.3],[-.55,1.45],[-.15,1.43],[.42,.97]],from:-1.85,front:.42,glassTail:-.72,lift:.03,wheel:1.06,spokes:5},Wisp:{width:[[Ce,.78],[-1.9,.98],[-1.3,1.16],[-.7,1.1],[-.15,1],[.55,1],[1.35,1.12],[1.9,.98],[on,.72]],shoulder:[[Ce,.78],[-1.9,.92],[-1.3,1.06],[-.7,.98],[-.15,.88],[.55,.86],[1.35,.98],[1.85,.78],[on,.52]],deck:[[Ce,.84],[-1.9,.95],[-1.3,1.04],[-.7,1.05],[-.15,1],[.55,.92],[1.35,.8],[1.85,.66],[on,.5]],roof:[[-1.75,.98],[-1.1,1.27],[-.45,1.43],[.1,1.4],[1.15,.82]],from:-1.75,front:1.15,glassTail:-1.3,lift:.02,wheel:.98,spokes:9},Pebble:{width:[[Ce,.8],[-1.9,1.02],[-1.3,1.18],[-.7,1.16],[-.15,1.14],[.55,1.14],[1.35,1.16],[1.9,1],[on,.74]],shoulder:[[Ce,.86],[-1.9,1.02],[-1.3,1.12],[-.7,1.08],[-.15,1.04],[.55,1.02],[1.35,1.08],[1.9,.96],[on,.74]],deck:[[Ce,.94],[-1.9,1.08],[-1.3,1.16],[-.7,1.16],[-.15,1.14],[.55,1.12],[1.35,1.06],[1.9,.94],[on,.74]],roof:[[-1.8,1.08],[-1.3,1.62],[-.6,1.94],[.1,1.94],[.75,1.62],[1.4,1.04]],from:-1.8,front:1.4,glassTail:-1.2,lift:0,wheel:.96,spokes:6,size:.8},Mammoth:{width:[[Ce,1.08],[-1.9,1.1],[-1.3,1.12],[-.7,1.1],[-.15,1.08],[.55,1.08],[1.35,1.12],[1.9,1.1],[on,1]],shoulder:[[Ce,.9],[-1.9,.92],[-1.3,.94],[-.75,.95],[-.5,1.02],[.55,1.04],[1.35,1.06],[1.9,1.02],[on,.9]],deck:[[Ce,.9],[-1.9,.9],[-1.3,.9],[-.75,.92],[-.5,1.06],[.55,1.08],[1.35,1.06],[1.9,1.02],[on,.9]],roof:[[-.62,1],[-.5,1.62],[-.1,1.76],[.35,1.72],[1.05,1.08]],from:-.62,front:1.05,glassTail:-.48,lift:.26,wheel:1.34,spokes:6}},b3=n=>({width:_d(n.width),shoulder:_d(n.shoulder),deck:_d(n.deck)}),Sr=.46,rl=[[1.36,.99],[-1.32,1.05]];function S3(n){let t=.32;for(let[e]of rl){let i=Math.abs(n-e),s=.57;i<s&&(t=Math.max(t,Sr+Math.sqrt(s*s-i*i)))}return t}function w3({width:n,shoulder:t,deck:e},i){let s=n(i),r=S3(i),o=Math.max(t(i),r+.07),a=e(i),l=Math.min(.7,s*.8);return[[0,.28],[l,.28],[l,r],[s*.97,r],[s*1,r+(o-r)*.55],[s*.96,o-.05],[s*.84,o],[s*.6,a+(o-a)*.25],[s*.32,a+.015],[0,a+.03]]}function sl(n,t,e,i,s=()=>!0){let r=[],o=[],a=i-e+1;for(let c of[1,-1]){let h=r.length/3;t.forEach((d,p)=>{for(let u=e;u<=i;u++)r.push(n[p][u][0]*c,n[p][u][1],d)});for(let d=0;d<t.length-1;d++)if(s((t[d]+t[d+1])/2))for(let p=0;p<a-1;p++){let u=h+d*a+p,f=u+1,y=u+a,m=y+1;c>0?o.push(u,f,y,f,m,y):o.push(u,y,f,f,y,m)}}let l=new Se;return l.setAttribute("position",new Zt(r,3)),l.setIndex(o),l.computeVertexNormals(),l}function xv(n,t,e){let i=new Vi([...n.map(([r,o])=>new Et(r,o)),...n.slice(1,-1).reverse().map(([r,o])=>new Et(-r,o))]),s=new To(i);return e||s.rotateY(Math.PI),s.translate(0,0,t),s}function yv(){let n=new Map;return{add(t,e,i=0,s=0,r=0,o=0,a=0,l=0){let c=e.index?e.toNonIndexed():e.clone();c.deleteAttribute("uv"),c.applyMatrix4(new Ze().compose(new $(i,s,r),new Hi().setFromEuler(new Ji(o,a,l)),new $(1,1,1))),n.has(t)||n.set(t,[]),n.get(t).push(c)},merged(){return Object.fromEntries([...n].map(([t,e])=>[t,so(e)]))}}}var pe=(n,t,e)=>new Cn(n,t,e),Nn=(n,t,e=16,i=n)=>new li(n,i,t,e),E3={};function T3(n){let t=_v[n],e=b3(t),{width:i,deck:s}=e,r=yv(),o=[];for(let M=0;M<=72;M++)o.push(Ce+(on-Ce)*M/72);let a=o.map(M=>w3(e,M));r.add("trim",sl(a,o,0,3)),r.add("paint",sl(a,o,3,9)),r.add("paint",xv(a[0],Ce,!1)),r.add("paint",xv(a.at(-1),on,!0));let l=_d(t.roof),c=[];for(let M=0;M<=40;M++)c.push(t.from+(t.front-t.from)*M/40);let h=c.map(M=>{let g=l(M),S=s(M)-.02,R=Math.max(0,g-S),A=Math.min(1,R/.5);return[[.86-.06*A,S],[.84-.26*A,S+R*.9],[(.84-.26*A)*.86,S+R*.975],[0,S+R]]});r.add("glass",sl(h,c,0,1)),r.add("paint",sl(h,c,1,2));let d=t.front-.72;r.add("paint",sl(h,c,2,3,M=>M>t.glassTail&&M<d)),r.add("glass",sl(h,c,2,3,M=>M<=t.glassTail||M>=d));for(let M of[-1,1]){let g=Math.max(t.glassTail+.1,-.62),S=s(g);r.add("paint",pe(.05,l(g)-S,.11),M*.71,(l(g)+S)/2-.02,g,0,0,M*.42);for(let R of[-.62,.62])r.add("trim",pe(.012,.42,.018),M*(i(R)+.003),.66,R,0,0,M*-.04);r.add("chrome",pe(.03,.03,.16),M*(i(-.42)+.005),.78,-.42)}let p=i(2.2),u=s(on)-.43;if(r.add("trim",pe(p*1.85,.05,.24),0,.29,2.2),r.add("trim",pe(p*1.1,.1+u*.7,.05),0,.38+u*.3,2.31),n==="Pebble"){for(let M of[-1,1])r.add("chrome",Nn(.2,.1,20),M*.56,.82,2.14,Math.PI/2-.12),r.add("head",Nn(.155,.1,20),M*.56,.825,2.16,Math.PI/2-.12);r.add("chrome",pe(.5,.03,.03),0,.62,2.32),r.add("chrome",pe(.38,.03,.03),0,.54,2.32)}else if(["Badger","Thumper","Mammoth"].includes(n)){r.add("trim",pe(p*1.8,.2,.04),0,s(on)-.13,2.3);for(let M of n!=="Thumper"?[-.66,.66]:[-.76,-.5,.5,.76])r.add("chrome",Nn(.115,.05,18),M,s(on)-.13,2.32,Math.PI/2),r.add("head",Nn(.09,.05,18),M,s(on)-.13,2.335,Math.PI/2);for(let M of[-.2,-.13,-.06])r.add("chrome",pe(.74,.014,.03),0,s(on)+M,2.325)}else if(n==="Wisp")r.add("head",pe(1.16,.045,.05),0,s(2.2)+.005,2.24,.5);else for(let M of[-.54,.54])r.add("trim",pe(.56,.04,.24),M*p/.85,s(2.04)+.012,2.04,.36,M>0?.14:-.14),r.add("head",pe(.46,.045,.085),M*p/.85,s(2.07)+.032,2.07,.36,M>0?.14:-.14);for(let M of[-1,1]){if(r.add("trim",pe(.12,.1,1.5),M*1,.33,0),n==="Comet"||n==="Arrow")for(let R=0;R<3;R++)r.add("trim",pe(.05,.035,.5),M*(i(-.9)-.06+R*.012),.56+R*.085,-.9,.12);let g=s(t.front-.28)+.1,S=i(t.front-.28);r.add("trim",pe(.2,.035,.05),M*(S-.14),g-.03,t.front-.28),r.add("paint",pe(.14,.085,.1),M*S,g,t.front-.28,0,M*.2)}let f=i(Ce),y=s(Ce)-.16;if(r.add("trim",pe(f*1.8,.26,.05),0,y-.02,Ce-.015),n==="Badger"||n==="Pebble")for(let M of[-1,1])for(let g of[0,.15])r.add("brake",Nn(.075,.05,16),M*(f-.2),y-.08+g,Ce-.04,Math.PI/2);else if(n==="Thumper")for(let M of[-1,1])for(let g=0;g<3;g++)r.add("brake",pe(.15,.16,.04),M*(f-.2-g*.2),y,Ce-.045);else{if(r.add("brake",pe(f*1.67,.085,.04),0,y+.02,Ce-.045),n==="Comet")for(let M of[-.72,.72])r.add("brake",pe(.3,.05,.04),M,y-.08,Ce-.045);if(n==="Arrow")for(let M of[-1,1])r.add("brake",Nn(.07,.05,16),M*.62,y-.1,Ce-.04,Math.PI/2)}r.add("chrome",pe(.44,.12,.02),0,y-.085,Ce-.05),r.add("trim",pe(.34,.05,.02),0,y-.085,Ce-.055),r.add("trim",pe(1.7,.14,.3),0,.36,Ce+.08,-.25);for(let M of[-.24,0,.24])r.add("trim",pe(.035,.13,.36),M,.31,Ce);for(let M of[-.55,.55])r.add("chrome",Nn(.095,.2),M,.47,Ce-.04,Math.PI/2),r.add("trim",Nn(.068,.02),M,.47,Ce-.145,Math.PI/2);for(let[M,g]of rl)for(let S of[-1,1])r.add("trim",Nn(.25,.04,20),S*(g+.08),Sr,M,0,0,Math.PI/2),r.add("caliper",pe(.07,.14,.2),S*(g+.125),Sr+.15,M);if(n==="Comet"){let M=new Vi;M.moveTo(-.22,0),M.quadraticCurveTo(.02,.09,.22,.02),M.quadraticCurveTo(0,-.02,-.22,0);let g=new fr(M,{depth:2.08,bevelEnabled:!1,curveSegments:6});g.translate(0,0,-1.04),g.rotateY(-Math.PI/2),r.add("paint",g,0,1.27,-1.93,-.08);for(let S of[-1,1])r.add("trim",pe(.05,.2,.46),S*1.05,1.3,-1.93),r.add("trim",pe(.07,.3,.16),S*.66,1.11,-1.89,-.2);for(let S=0;S<5;S++)r.add("trim",pe(.9,.03,.06),0,s(-1.34-S*.12)+.03,-1.34-S*.12)}else if(n==="Badger"){r.add("paint",pe(1.3,.06,.34),0,1.57,-1.86,-.12),r.add("trim",pe(1,.05,.09),0,1.57,.02);for(let g of[-.36,-.12,.12,.36])r.add("trim",pe(.19,.14,.09),g,1.65,.02),r.add("head",pe(.14,.09,.02),g,1.65,.07);for(let g of[-1,1])r.add("trim",pe(.36,.32,.04),g*1.02,.3,-1.92);let M=new Yn(.62,.055,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[g]of rl)for(let S of[-1,1])r.add("trim",M,S*(i(g)-.01),Sr-.02,g)}else if(n==="Thumper"){let M=(g,S,R)=>{for(let A of[-1,1])for(let N=0;N<16;N++){let F=g+(S-g)*N/16,k=g+(S-g)*(N+1)/16,z=R(F),Y=R(k);r.add("trim",pe(.2,.012,Math.hypot(k-F,Y-z)+.012),A*.2,(z+Y)/2+.034,(F+k)/2,-Math.atan2(Y-z,k-F))}};M(t.front,on-.06,s),M(t.glassTail,d,g=>l(g)-.03),r.add("paint",pe(.62,.13,.7),0,s(1.15)+.07,1.15,.05),r.add("trim",pe(.52,.08,.03),0,s(1.5)+.085,1.505),r.add("paint",pe(2,.07,.26),0,s(Ce)+.07,-2.05,.22)}else if(n==="Wisp"){r.add("paint",pe(1.7,.045,.3),0,1.16,-2,-.1);for(let M of[-1,1])r.add("paint",pe(.045,.32,.3),M*.84,1.02,-1.98,-.15),r.add("trim",pe(.03,.1,1.1),M*(i(1.36)-.02),.4,.55)}else if(n==="Pebble"){for(let M of[-1,1])r.add("chrome",pe(.04,.04,.9),M*.42,1.98,-.3);for(let M of[-.62,0])r.add("chrome",pe(.88,.03,.04),0,2,M);r.add("caliper",pe(.66,.22,.44),0,2.12,-.32);for(let M of[-1,1])r.add("trim",pe(.05,.235,.455),M*.2,2.12,-.32);r.add("trim",Nn(.012,.7,6),.6,1.75,-1.4,-.3),r.add("head",new hs(.055,1),.6,2.1,-1.51)}else if(n==="Mammoth"){for(let g of[-1,1])r.add("paint",pe(.1,.34,1.5),g*1.03,1.05,-1.38),r.add("trim",pe(.13,.04,1.52),g*1.03,1.235,-1.38);r.add("paint",pe(2,.34,.09),0,1.05,-2.1),r.add("trim",pe(1.94,.03,1.42),0,.925,-1.38);for(let g of[-1,1])r.add("trim",Nn(.05,.72,10),g*.82,1.52,-.86),r.add("trim",Nn(.045,.95,10),g*.82,1.45,-1.18,.72);r.add("trim",Nn(.05,1.7,10),0,1.86,-.86,0,0,Math.PI/2);for(let g of[-.54,-.18,.18,.54])r.add("trim",Nn(.12,.1,14),g,1.98,-.86,Math.PI/2),r.add("head",Nn(.095,.1,14),g,1.98,-.84,Math.PI/2);for(let g of[-.42,.42])r.add("chrome",Nn(.04,.62,10),g,.62,2.44);for(let g of[.4,.66,.92])r.add("chrome",Nn(.04,g>.9?.9:1.5,10),0,g,2.45,0,0,Math.PI/2);r.add("trim",Nn(.05,.95,10),1,1.42,.78),r.add("trim",pe(.13,.13,.16),1,1.9,.82);let M=new Yn(.64,.07,6,16,Math.PI);M.rotateY(Math.PI/2);for(let[g]of rl)for(let S of[-1,1])r.add("trim",M,S*(i(g)-.01),Sr-.02,g);r.add("caliper",Nn(.3,.16,16),-.35,1.03,-1.5),r.add("rubber",new Yn(.36,.14,8,18),-.35,1.06,-1.5,Math.PI/2)}else{let M=new Vi;M.moveTo(-.5,0),M.lineTo(.45,0),M.lineTo(-.4,.42),M.lineTo(-.55,.4);let g=new fr(M,{depth:.05,bevelEnabled:!1});g.translate(0,0,-.025),g.rotateY(-Math.PI/2);for(let S of[-1,1])r.add("paint",g,S*.9,.96,-1.65),r.add("paint",Nn(.04,.75,12,.2),S*.42,1.02,-1.45,-Math.PI/2+.2)}let m=[[.27,-.2],[.4,-.22],[.455,-.17],[Sr,-.08],[Sr,.08],[.455,.17],[.4,.22],[.27,.2]].map(([M,g])=>new Et(M,g)),x=new yc(m,24);x.rotateZ(Math.PI/2);let v=yv(),w=t.spokes,_=new Yn(.29,.035,8,24);_.rotateY(Math.PI/2);for(let M of[-1,1]){v.add("rim",_,M*.19);for(let g=0;g<w*2;g++){let S=(Math.floor(g/2)/w+(g%2?.2:-.2)/w)*Math.PI*2;v.add("rim",pe(.035,.27,.15/w+.006),M*.19,Math.cos(S)*.15,Math.sin(S)*.15,S)}v.add("rim",Nn(.085,.05,12),M*.2,0,0,0,0,Math.PI/2)}let E=(M,g)=>{let S=new Zr(M,g,12,1,!0);return S.translate(0,g/2,0),S.rotateX(-Math.PI/2),S};return{lamp:y,body:r.merged(),tyre:x,rim:v.merged().rim,flameOuter:E(.2,2),flameInner:E(.11,1.1)}}var Mv=(n,t)=>new we({color:new Rt(n).multiplyScalar(t),transparent:!0,opacity:.8,blending:Zn,depthWrite:!1,side:Je}),A3=Mv(16738836,1.15),R3=Mv(3120383,1.25),C3=new Di({map:us(),color:16722462,transparent:!0,opacity:0,blending:Zn,depthWrite:!1});function L0(n,t){let e=n.userData,i=e.rimSkin;if(!i){i=e.rimSkin=Md({color:t,metalness:.75,roughness:.24,envMap:vd.envMap,envMapIntensity:.95}),e.shiny.push(i);for(let s of e.rims)s.material=i}i.color.set(t)}var vv=85,I3=new bi({vertexColors:!0});function P3(n,t,e,i){let s=i.uSecond.value,r=new Rt,o={paint:e,trim:1316379,glass:2832464,chrome:12173e3,head:16777215,brake:16722462,caliper:14100014,rubber:1052948},a=[],l=new Rt,c=(d,p,u=0,f=0,y=0,m=1)=>{let x=d.index?d.toNonIndexed():d.clone(),v=x.attributes.position.count,w=new Float32Array(v*3);l.set(p);for(let _=0;_<v;_++)l.toArray(w,_*3);if(p===e)for(let _=0,E=x.attributes.position;_<v;_++)uv(r.copy(l).lerp(s,pv(i,E.getX(_),E.getY(_),E.getZ(_)))).toArray(w,_*3);x.deleteAttribute("uv"),x.scale(m,m,m),x.translate(u,f,y),x.setAttribute("color",new ln(w,3)),a.push(x)};for(let[d,p]of Object.entries(n.body))o[d]!==void 0&&c(p,o[d],0,t.lift,0);for(let[d,p]of rl)for(let u of[-1,1]){let f=[u*p,Sr*t.wheel,d,t.wheel];c(n.tyre,1052948,...f),c(n.rim,13225430,...f)}let h=new Kt(so(a).scale(t.size||1,t.size||1,t.size||1),I3);return h.castShadow=!0,h.visible=!1,a.forEach(d=>d.dispose()),h}function D0(n,t){let e=n.userData,i=n.position.distanceTo(t.position)*Math.tan(t.fov*Math.PI/360)/.6,s=i>(e.far?.visible?vv-10:vv);if(!(!e.far&&!s)&&(e.far||n.add(e.far=e.makeFar()),e.far.visible!==s)){e.far.visible=s,e.body.visible=!s;for(let r of e.wheels)r.hub.visible=!s}}function th(n,t,e="Plain",i=16777215){let s=n.userData;if(s.skin.color.set(t),dv(s.art,e,i),s.far){s.far.geometry.dispose(),s.far.removeFromParent(),s.far=null,s.body.visible=!0;for(let r of s.wheels)r.hub.visible=!0}}function js(n=15659509,t=!1,e="Comet"){let i=_v[e],s=E3[e]||=T3(e),r=new ze,o=new ze,a=i.size||1;r.add(o);let l=new ze;l.position.y=i.lift,l.scale.setScalar(a),o.add(l),r.rotation.order="YXZ";let c=Md({color:n,metalness:.55,roughness:.34,clearcoat:1,clearcoatRoughness:.03}),h=fv(c),d=new Wi({color:9178895,emissive:16718356,emissiveIntensity:2,roughness:.35}),p={paint:c,trim:v3,glass:mv,chrome:vd,head:_3,brake:d,caliper:M3,rubber:gv};for(let[x,v]of Object.entries(s.body)){let w=new Kt(v,p[x]);w.castShadow=x==="paint"||x==="trim",w.receiveShadow=x==="paint",l.add(w)}let u=[],f=[];for(let[x,v]of rl)for(let w of[-1,1]){let _=new ze,E=new ze;_.position.set(w*v*a,Sr*i.wheel*a,x*a),_.scale.setScalar(i.wheel*a),_.add(E);let M=new Kt(s.tyre,gv);M.castShadow=!0;let g=new Kt(s.rim,vd);f.push(g),E.add(M,g),r.add(_),u.push({hub:_,spin:E,front:x>0})}let y=[];for(let x of[-.55,.55]){let v=new ze;v.position.set(x,.47,Ce-.14),v.visible=!1,v.add(new Kt(s.flameOuter,A3),new Kt(s.flameInner,R3)),l.add(v),y.push(v)}let m=new Gi(C3.clone());if(m.position.set(0,s.lamp,Ce-.12),m.scale.set(2.6,.7,1),m.visible=!1,l.add(m),t){let x=new we({color:9425151,transparent:!0,opacity:.22,depthWrite:!1});r.traverse(v=>{v.isMesh&&(v.material=x,v.castShadow=v.receiveShadow=!1)})}return r.userData={art:h,makeFar:()=>P3(s,i,c.color,h),body:o,wheels:u,rims:f,flames:y,halo:m,skin:c,brake:d,shiny:[c,mv,vd]},r}var Go={mass:1250,power:400,top:0,gears:[15,25,36,47,60,80],shift:.2,rear:1,front:.48,base:2.6,tall:.5,lag:.13,lazy:1,swing:1.05,grip:1.02,loose:1,tail:.96,soft:1,fill:1,drag:9e-4,glide:.2},Ei={Comet:{...Go,about:"All-rounder coupe: balanced, rear-wheel drive",need:null},Badger:{...Go,about:"Rally hatch: four-wheel drive, soft springs, at home on loose ground",mass:1180,power:395,top:-2,rear:.55,front:.55,base:2.5,tall:.58,lag:.17,loose:1.35,soft:1.35,need:{medal:1,wheels:3}},Arrow:{...Go,about:"Speedster: engine behind you, quick to turn and quick to slide",mass:1080,power:440,top:3,gears:[16,27,39,51,64,82],shift:.11,front:.42,base:2.55,tall:.4,lag:.09,lazy:.88,swing:.92,grip:1.01,loose:.9,tail:.9,soft:.65,need:{medal:3,wheels:8}},Thumper:{...Go,about:"Muscle car: huge pull, heavy nose, long slides",mass:1720,power:450,top:1,gears:[18,32,47,62,82],shift:.3,front:.55,base:2.8,tall:.55,lag:.18,lazy:1.18,swing:1.2,grip:.98,tail:.9,soft:1.3,need:{medals:4,wheels:14}},Wisp:{...Go,about:"Featherweight: sticks to corners, runs out of speed on straights",mass:760,power:360,top:-3,shift:.14,front:.47,base:2.35,tall:.4,lag:.08,lazy:.82,swing:.9,grip:1.1,loose:.85,soft:.6,need:{golds:5,wheels:24}},Pebble:{...Go,about:"Tiny bubble car: front-wheel drive, light, fills its nitro fast",mass:690,power:360,top:-3,gears:[14,23,33,44,57,78],shift:.18,rear:0,front:.6,base:2.05,tall:.55,lag:.12,lazy:.9,swing:1,grip:1.06,soft:1.25,fill:1.4,need:{medals:7,wheels:18}},Mammoth:{...Go,about:"Monster pickup: two and a half tonnes, slow to turn, shrugs off barriers",mass:2600,power:385,top:-1,gears:[15,27,41,57,78],shift:.32,rear:.5,front:.54,base:3.2,tall:.85,lag:.25,lazy:1.35,swing:1.25,grip:.97,loose:1.4,tail:1,soft:1.7,need:{medals:11,wheels:32}}},bv=n=>vt(1-.45*(1250/n.mass)**1.3,.38,.85),Vo={Chrome:[14278374,0],Black:[2764085,3],White:[16185595,6],Bronze:[11564090,10],Red:[14498352,15],Blue:[3112182,21],Green:[3129201,28],Gold:[15905578,36],Pink:[16736168,45]},bd={Bronze:1,Silver:2,Gold:3},Wo=()=>{let n=dt.get("tour");return n&&typeof n=="object"?n:{}},Sv=(n,t)=>{let e=bd[n]||0;e>(dt.get("rank")||0)&&dt.set("rank",e);let i=Wo();t.startsWith("tour-")&&e>(i[t]||0)&&dt.set("tour",{...i,[t]:e})},wv=n=>bd[n]||0,N0=n=>Object.keys(bd).find(t=>bd[t]===n)||"",L3=()=>Mr.reduce((n,t)=>n+(dt.get("wheels"+t)?.length||0),0),O0=n=>{let t=Ei[n].need;if(!t)return!0;let e=Object.values(Wo());return L3()>=t.wheels||t.medal&&(dt.get("rank")||0)>=t.medal||t.medals&&e.length>=t.medals||t.golds&&e.filter(i=>i===3).length>=t.golds||!1},Ev=n=>{let t=Ei[n].need;return`${t.medal?`Win ${t.medal>1?"a gold medal":"any medal"}`:t.medals?`Win medals on ${t.medals} different tour tracks`:`Win gold on ${t.golds} tour tracks`} or find ${t.wheels} gold wheels to unlock the ${n}.`};var Ui=26,F0=.115,Tv=.74,U0=.6,Av=1,D3=15,Cv=16,Rv=n=>{let t=Math.abs(n)/F0;return Math.sign(n)*(t<1?t*(1.5-.5*t*t):Tv+(1-Tv)/(1+(t-1)**2*.9))},N3=n=>vt(.62+1.25*n-1.02*n*n,.3,1),Iv=n=>({front:n.front,wheel:0,yaw:0,steer:0,lead:0,spin:0,wide:0,gear:1,rpm:.1,shift:0,load:1,felt:0,feltSide:0});function Pv(n,t,e,i,s){let r=Math.sin(n.h),o=Math.cos(n.h),a=n.vx*r+n.vz*o,l=n.vx*o-n.vz*r,c=Math.hypot(a,l),h=t.base*(1-t.front),d=t.base*t.front,p=t.gears,u=p.length;n.shift>0?n.shift-=s:n.gear<u&&n.rpm>.97&&a>p[n.gear-1]*.9?(n.gear++,n.shift=t.shift):n.gear>1&&a<p[n.gear-2]*(e.gas?.72:.8)&&(n.gear--,n.shift=t.shift*.5);let f=Math.max(0,a)/p[n.gear-1]*(1+n.spin*.5);n.rpm+=(vt(n.shift>0?f*.8:Math.max(f,e.gas?.22:.1),0,1.04)-n.rpm)*(1-Math.exp(-s*16));let y=0;e.gas&&n.shift<=0&&a>-.5&&(y=t.power/p[n.gear-1]*N3(n.rpm)*vt((e.top+1.5-a)/3,0,1));let m=e.gas?0:1.1+1.6*n.rpm;n.front+=(vt(t.front-n.felt/Ui*t.tall/t.base,.12,.9)-n.front)*(1-Math.exp(-s/t.lag));let x=t.grip*i.grip,v=n.front*n.load,w=(1-n.front)*n.load,_=x*Ui*v*(1-.22*(v/t.front-1)),E=x*Ui*w*(1-.22*(w/(1-t.front)-1)),M=0,g=0;e.gas&&(a<-.5?(M=_*.9,g=E*.9):(M=y*(1-t.rear),g=y*t.rear)),e.brake&&(a>1?(M-=_*.92,g-=E*.8):a>-11&&(M-=4,g-=4));let S=Math.max(0,g/Math.max(.1,E)-1),R=Math.max(0,M/Math.max(.1,_)-1);n.spin+=(vt(Math.max(S,R*.7)*1.6,0,1)-n.spin)*(1-Math.exp(-s*14)),M=vt(M,-_,_*.92),g=vt(g,-E,E*.92);let A=Math.sqrt(1-(M/Math.max(.1,_))**2*.8),N=Math.sqrt(1-(g/Math.max(.1,E))**2*.8),F=Math.sign(e.steer)!==Math.sign(n.steer)||!e.steer?7.5:Re(7,3.7,vt(c/55,0,1));n.steer+=vt(e.steer-n.steer,-F*s/t.lazy,F*s/t.lazy);let k=Math.max(Math.abs(a),5),z=Math.atan2(l+h*n.yaw,k);n.lead=Math.abs(a)>5?-Math.atan2(l,Math.abs(a)):0;let Y=n.steer,it=n.yaw-n.feltSide/Math.max(8,c),j=n.lead+it*.16,ot=vt((Math.abs(j)-(e.drift?.3:.13))/(e.drift?.22:.16),0,2)*(e.help?1:.6);a>8&&Math.sign(Y)!==-Math.sign(j)&&(Y-=Math.sign(j)*ot);let P=Re(U0*.8,F0*1.12,vt((Math.abs(a)-3)/15,0,1)),U=vt((a>3?z:0)+vt(Y,-1,1)*P,Math.abs(n.lead)>.2?-Av:-U0,Math.abs(n.lead)>.2?Av:U0);n.wheel+=vt(U-n.wheel,-7*s,7*s);let nt=n.wheel-z,C=-Math.atan2(l-d*n.yaw,k),Z=e.hand&&a>8?.34:e.drift?t.tail:1-n.spin*.35*t.rear,W=_*A*Rv(nt),J=E*1.06*N*Z*Rv(C);n.wide=vt((Math.abs(nt)/F0-1)*2,0,1);let gt=M*Math.cos(n.wheel)+g-W*Math.sin(n.wheel);e.hand&&a>8&&(gt-=E*.16),e.gas&&a>-.5&&(gt+=((e.nitro?D3:0)+(e.push||0))*vt((e.top-a)/6,0,1)),gt-=Math.sign(a)*(t.drag*a*a+(Math.abs(a)>.3?.35+m:0))+i.slope*9+(e.nitro?0:i.drag*a),a>e.top&&(gt-=(a-e.top)*1.4);let st=W*Math.cos(n.wheel)+J+i.bank,lt=(h*W-d*J)/(t.swing*t.base*t.base*.25),Tt=vt((Math.abs(a)-2.5)/4,0,1);if(n.yaw+=(lt-it*(e.drift?3:e.help?7:4.5))*s*Tt,n.yaw=Re(a*Math.tan(n.wheel)/t.base,n.yaw,Tt),n.h+=n.yaw*s,n.vx+=(gt*r+st*o)*s,n.vz+=(gt*o-st*r)*s,Tt<1){let Dt=Math.sin(n.h),zt=Math.cos(n.h),re=n.vx*Dt+n.vz*zt,pt=(n.vx*zt-n.vz*Dt)*Tt;n.vx=re*Dt+pt*zt,n.vz=re*zt-pt*Dt,!e.gas&&!e.brake&&Math.abs(re)<.25&&(n.vx=n.vz=0)}let Lt=Math.hypot(n.vx,n.vz);if(e.drift&&Lt>1&&Math.abs(n.lead)>.08){let Dt=Math.abs(st*Math.sin(n.lead))*t.glide*s;n.vx+=n.vx/Lt*Dt,n.vz+=n.vz/Lt*Dt}n.felt=gt,n.feltSide=st}var k0=[{name:"Apex Annie",medal:"Gold",ease:1.08,body:"Arrow",paint:15906852,art:"Flash",second:2303534,top:58,corner:26,accel:16,lane:3.6},{name:"Dusty Miles",medal:"Silver",ease:1.18,body:"Thumper",paint:10135480,art:"Stripes",second:2572395,top:56,corner:22,accel:14,lane:-3.6},{name:"Backfire Bob",medal:"Bronze",ease:1.36,body:"Badger",paint:13201727,art:"Two-tone",second:15853264,top:51,corner:18,accel:12,lane:0}];function Lv(n){return k0.map(t=>{let e=js(t.paint,!1,t.body);return th(e,t.paint,t.art,t.second),n.add(e),e.rotation.order="YXZ",{...t,car:e,times:[],i:0,x:0,z:0,dodge:0}})}function Dv({S:n,start:t,biome:e},{top:i,corner:s,brake:r,accel:o}){let a=e.slick||1,l=eh(n.map(h=>h.curve),7),c=n.map((h,d)=>Math.min(i,Math.sqrt(s*a*(h.patch?.8:1)/Math.max(Math.abs(l[d]),1e-4))));for(let h=c.length-2;h>=0;h--)c[h]=Math.min(c[h],Math.sqrt(c[h+1]**2+2*r*a*fn));c[t]=0;for(let h=t+1;h<c.length;h++)c[h]=Math.min(c[h],Math.sqrt(c[h-1]**2+2*o*Math.max(.05,1-(c[h-1]/(i+3))**1.5)*fn));return c}function Nv({S:n,start:t},e){let i=new Array(n.length).fill(0);for(let s=t+1;s<n.length;s++)i[s]=i[s-1]+fn/Math.max(3,(e[s]+e[s-1])/2);return i}var O3=n=>Nv(n,Dv(n,{top:57,corner:26,brake:14,accel:15}))[n.finish]*.994;function Ov(n,t){let{finish:e}=t,i=O3(t);for(let s of n){let r=Dv(t,{...s,brake:16}),o=t.biome.slick||1;s.times=Nv(t,r);let a=i*s.ease/s.times[e],l=r.map(c=>c/a);s.times=s.times.map(c=>c*a),s.finishTime=s.times[e],F3(s,t,l,o/a/a)}}var U3={Gold:.955,Silver:.985,Bronze:1.035};function Uv(n,t,e){let i=n.find(r=>r.medal==="Bronze").finishTime,s=Math.min(t*i,e?e*1.03:1/0);for(let r of n)r.form=Math.min(1,r.finishTime/(s*U3[r.medal]))}var eh=(n,t)=>n.map((e,i)=>{let s=0,r=0;for(let o=Math.max(0,i-t);o<=Math.min(n.length-1,i+t);o++)s+=n[o],r++;return s/r});function F3(n,t,e,i){let{S:s}=t,r=s.length,o=eh(s.map((u,f)=>vt(n.lane*(1-Math.min(1,n.times[f]/6)*.6)+u.curve*180,-5.5,5.5)),3);for(let u of t.hazards){let f=o[u.i]>=u.off?1:-1,y=3.2;if(Math.abs(o[u.i]-u.off)>y)continue;let m=Math.abs(u.off+f*y)<6?u.off+f*y:u.off-f*y;for(let x=-30;x<=22;x++){let v=u.i+x;if(v<0||v>=r)continue;let w=vt(1-(x<0?-x-3:x-3)/(x<0?27:19),0,1);o[v]=Re(o[v],m,w*w*(3-2*w))}}let a=s.map((u,f)=>[u.pos.x+u.r.x*o[f],u.pos.z+u.r.z*o[f]]),l=a.map((u,f)=>{let y=a[Math.min(f,r-2)],m=a[Math.min(f,r-2)+1];return Math.atan2(m[0]-y[0],m[1]-y[1])}),c=eh(l.map((u,f)=>f?Le(l[f-1],u)/fn:0),3),h=eh(c.map((u,f)=>Math.sign(u)*.34*vt((e[f]*e[f]*Math.abs(u)/(n.corner*i)-.62)/.3,0,1)),5),d=eh(e.map((u,f)=>f<r-1?(e[f+1]**2-u*u)/(2*fn):0),2),p=[];for(let u=1;u<r-1;u++)s[u].lift-s[u+1].lift>1&&p.push({at:n.times[u],y:s[u].y,up:(s[u].y-s[u-1].y)/fn*e[u]});n.plan={line:o,h:l,bend:c,slip:h,push:d,v:e,jumps:p,pull:t.biome.gravity||30}}function Sd(n,t,e,i=0,s=null){let{S:r}=t,o=(i-t.start)/(t.finish-t.start),a=vt((.95-o)/.15,0,1),l=r[i],c=s&&{i,side:(s.x-l.pos.x)*l.r.x+(s.z-l.pos.z)*l.r.z};for(let h of n){if(e===0)h.clock=0,h.i=t.start,h.dodge=0,h.chasing=!1,h.out=0;else if(h.out){let d=h.plan.line[h.i],p=d+h.dodge<0?-6:6;h.out+=e,h.chasing=!1,h.clock+=e*Math.max(0,1-h.out/2.4)*(h.form||1),h.dodge+=(p-d-h.dodge)*Math.min(1,e*1.6)}else{let d=(h.i-i)*fn,p=Math.sign(d)*vt((Math.abs(d)-30)/1500,0,.06);h.clock+=e*(1-p*a)*(h.form||1),h.chasing=p*a<-.02;let u=0,f=h.plan.line[h.i];for(let y of s?[c,...n]:[]){let m=y===c?y.side:y.plan.line[y.i]+y.dodge,x=f+h.dodge-m;y!==h&&Math.abs(h.i-y.i)*fn<5.5&&Math.abs(x)<2.7&&(u+=(x<0?-1:1)*(2.7-Math.abs(x)))}h.dodge=vt(h.dodge+(u?u*5:-h.dodge*.8)*e,-6-f,6-f)}nh(h,t)}}function nh(n,t){let{S:e}=t,i=n.clock,s=n.times[n.i]>i?t.start:n.i;for(;s<e.length-2&&n.times[s+1]<=i;)s++;n.i=s;let r=e[s],o=e[s+1],a=n.plan,l=m=>Re(m[s],m[s+1],c),c=vt((i-n.times[s])/Math.max(.001,n.times[s+1]-n.times[s]),0,1),h=l(a.line)+n.dodge,d=n.car.userData;n.x=Re(r.pos.x+r.r.x*h,o.pos.x+o.r.x*h,c),n.z=Re(r.pos.z+r.r.z*h,o.pos.z+o.r.z*h,c),n.v=i>0&&s<e.length-2?l(a.v)*(n.out?Math.max(0,1-n.out/2.4):1):0,n.slip=l(a.slip),n.push=n.v?l(a.push):0;let p=Re(r.y,o.lift<r.lift-1?r.y:o.y,c)+Qn(r,h),u=Math.abs(o.lift-r.lift)>1?0:(o.y-r.y)/fn;n.air=!1;for(let m of a.jumps){let x=i-m.at,v=m.y+m.up*x-a.pull/2*x*x;x>0&&x<4&&v>p&&(p=v,u=(m.up-a.pull*x)/Math.max(20,n.v)*.6,n.air=!0)}n.car.position.set(n.x,p,n.z);let f=a.h[s]+Le(a.h[s],a.h[s+1])*c,y=l(a.bend);n.car.rotation.set(-Math.atan(u),f+n.slip,n.air?0:Math.atan(r.bank)),d.body.rotation.z=vt(n.v*n.v*y/Ui,-1,1)*.08,d.body.rotation.x=-vt(n.push/Ui,-1,1)*.06,n.braking=n.push<-7,d.brake.emissiveIntensity=n.braking?3.4:2,d.halo.visible=n.braking;for(let m of d.wheels)m.spin.rotation.x=i*40,m.front&&(m.hub.rotation.y=vt(y*9-n.slip*1.1,-.5,.5))}var Ns=[{name:"Breeze Cup",emoji:"\u{1F334}",tracks:[1,2,4],prize:"Orange"},{name:"Canyon Cup",emoji:"\u{1F3DC}\uFE0F",tracks:[3,10,7],prize:"Purple"},{name:"Summit Cup",emoji:"\u{1F3D4}\uFE0F",tracks:[6,13,8,9],prize:"Teal"},{name:"Midnight Cup",emoji:"\u{1F303}",tracks:[5,11,12,14],prize:"Gold"},{name:"Storm Cup",emoji:"\u26C8\uFE0F",tracks:[2,6,3,7],how:"s",prize:"Silver"},{name:"Mirror Cup",emoji:"\u{1FA9E}",tracks:[4,1,10,5],how:"m",prize:"Pink"},{name:"Explorer Cup",emoji:"\u{1F9ED}",tracks:[15,16,17,18],prize:"Lime"},{name:"Moonlight Cup",emoji:"\u{1F319}",tracks:[8,10,13,18],how:"n",prize:"Navy"}],Ds="week",sh=2;function ih(n=new Date){let t=new Date(n.getFullYear(),n.getMonth(),n.getDate()-(n.getDay()+6)%7);return`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`}var B0=null;function Ed(n=ih()){if(B0?.week===n)return B0;let t=nn(un("week "+n)),e=nn(un("week nights "+n)),i=[0,1,2,3,4,5,6,7,8],s=[];for(;s.length<3;)s.push(Yc(i.splice(Math.floor(t()*i.length),1)[0],t()<.25?"s":n>"2026-12-28"&&e()<.3?"z":"",ld(t)));return B0={name:"Cup of the Week",emoji:"\u{1F4C5}",week:n,tracks:s}}var $o=n=>n.k===Ds?Ed(n.week):Ns[n.k],rh={Relaxed:.93,Normal:1,Expert:1.05},Fv=[10,7,5,3],Xo="You",z0=(n,t)=>({k:n,...n===Ds&&{week:ih()},level:t,race:0,points:Object.fromEntries([Xo,...k0.map(e=>e.name)].map(e=>[e,0])),last:[]}),Td=n=>n.k===Ds?$o(n).tracks[n.race]:`tour-${Ns[n.k].tracks[n.race]}${Ns[n.k].how||""}`,ol=n=>n.race>=$o(n).tracks.length,k3={Gold:[.94,1.01],Silver:[.98,1.085],Bronze:[.99,1.13]};function kv(n,t){let[e,i]=k3[t.medal],s=nn(un(`cup ${n.k}${n.week||""} ${n.race} ${t.name}`))();return(e+(i-e)*s)*rh[n.level]}function Bv(n,t){t.forEach((e,i)=>{n.points[e]+=Fv[i]}),n.last=t,n.race++,dt.set("cupNow",ol(n)?null:n)}var H0=n=>Object.keys(n.points).sort((t,e)=>n.points[e]-n.points[t]||n.last.indexOf(t)-n.last.indexOf(e)).map(t=>({name:t,points:n.points[t],got:Fv[n.last.indexOf(t)]||0})),qo=()=>{let n=dt.get("cups");return n&&typeof n=="object"?n:{}};function zv(n,t){if(n.k===Ds){let s=Hv(),r=t===1&&s.place!==1;return n.week<s.week?!1:(dt.set("week",{week:n.week,place:Math.min(t,s.week===n.week&&s.place||9),won:s.won+(r?1:0)}),r)}let e=qo(),i=Ns[n.k].name;t<(e[i]||9)&&dt.set("cups",{...e,[i]:t})}function Hv(){let n=dt.get("week"),t=Number.isInteger(n?.won)&&n.won>0?n.won:0;return n?.week===ih()?{week:n.week,place:n.place,won:t}:{week:ih(),place:0,won:t}}function Ad(){let n=dt.get("cupNow"),t=n&&(Ns[n.k]||n.k===Ds&&n.week===ih())&&rh[n.level]&&z0(n.k,n.level);return!t||!Number.isInteger(n.race)||n.race<1||ol(n)||!Array.isArray(n.last)?null:Object.keys(t.points).every(e=>Number.isFinite(n.points?.[e])&&n.last.includes(e))?n:null}var wd={1:"\u{1F3C6}",2:"\u{1F948}",3:"\u{1F949}"};function Gv(n){let t=qo(),e=Ad(),i=Hv(),s=r=>["1st","2nd","3rd","4th"][r-1];return[[Ds,Ed()],...Ns.entries()].map(([r,o])=>{let a=document.createElement("button"),l=document.createElement("strong"),c=document.createElement("span"),h=document.createElement("small");l.textContent=`${o.emoji} ${o.name}`,c.textContent=r===Ds?o.tracks.map(f=>{let y=ps(f);return`${Uo(y).emoji} ${y.name}${y.night?" \u{1F319}":""}`}).join(", "):o.tracks.map(f=>`${(o.how==="s"?o0(Ln[f-1][1]):De[Ln[f-1][1]]).emoji} ${Ln[f-1][0]}`).join(", ");let d=t[o.name],p=d?`${wd[d]||""} Best: ${s(d)}`:`Win it for ${o.prize} paint`,u=`${i.place?`${wd[i.place]||""} This week: ${s(i.place)}`:`New tracks every Monday. Win it for ${sh} stars`}${i.won?`. Weeks won: ${i.won}`:""}`;return h.textContent=e?.k===r?`Continue: race ${e.race+1} of ${o.tracks.length}`:r===Ds?u:p,a.type="button",a.className="cuppick"+(r===Ds?" week":""),a.append(l," ",c," ",h),a.onclick=()=>n(r),a})}var Vv=[{x:0,h:1.9},{x:4.1,h:1.25},{x:-4.1,h:.75},{x:-6.2,h:0,z:6}],B3=[14723374,12174550,12154431];function Wv(n){let t=null,e=0,i=new $;function s(){t=new ze,Vv.slice(0,3).forEach(({x:o,h:a},l)=>{wi(3.7,a,5.6,1778227,o,a/2,0,t),wi(3.8,.12,5.7,B3[l],o,a-.04,0,t);let c=io(String(l+1),2.4,Math.min(1.2,a*.8),"#1b2233");c.position.set(o,a/2,2.83),t.add(c)}),n.add(t)}let r=o=>{o.body.rotation.set(0,0,0),o.halo.visible=!1,o.brake.emissiveIntensity=2;for(let a of o.flames)a.visible=!1;for(let a of o.wheels)a.hub.rotation.y=0};return{show(o,a){t||s();let l=o.S[o.start],c=Math.atan2(l.t.x,l.t.z)+Math.PI;t.position.set(l.pos.x-l.t.x*14,l.y,l.pos.z-l.t.z*14),t.rotation.y=c,t.visible=!0,i.copy(t.position),e=0;let h=null;return a.forEach(({me:d,car:p},u)=>{let{x:f,h:y,z:m=0}=Vv[u],x=new $(f,y+.02,m).applyAxisAngle(new $(0,1,0),c).add(t.position);d?h={x:x.x,y:x.y,z:x.z,h:c}:(p.position.copy(x),p.rotation.set(0,c,0),p.visible=!0,r(p.userData))}),h},hide(){t&&(t.visible=!1)},film(o,a){e+=a*.28;let l=t.rotation.y+Math.sin(e)*.75,c=o.aspect<1?22:13.5;o.position.set(i.x+Math.sin(l)*c,i.y+4.3,i.z+Math.cos(l)*c),o.lookAt(i.x,i.y+(o.aspect<1?.2:1.1),i.z)}}}var oh=20,Rd=["TV","Chase","Low","Above","Free"],$v=["roadside","low","roadside","above","front","roadside","chase","circle"],Yv=(n,t,e)=>[n.i,+n.drifting,+(n.boost>0),+n.air,n.steer,n.charge,n.lead,t.roll,t.pitch,t.y,...e.map(i=>i.clock),...e.map(i=>+i.dodge.toFixed(2))],Xv=10,qv=(n,t,e,i,s)=>t+.5*s*(e-n+s*(2*n-5*t+4*e-i+s*(3*(t-e)+i-n)));function Zv(n){let t=null,e=[],i=null,s=[],r=0,o=0,a=0,l=0,c="low",h=0,d=0,p=0,u=0,f=new $,y=new $;function m(_,E,M){let g=Math.max(0,E),S=1/0;for(let R=g;R<=Math.min(t.n,M);R++){let A=t.S[R].pos,N=(A.x-_[0])**2+(A.z-_[2])**2;N<S&&(S=N,g=R)}return g}let x=(_,E=_.i)=>{let M=t.S[E];return(_.x-M.pos.x)*M.r.x+(_.z-M.pos.z)*M.r.z};function v(_){let E=n.position,M=m([E.x,0,E.z],_.i-10,_.i+10),g=t.S[M],S=x(E,M),R=S-vt(S,-le-.3,le+.3);E.x-=g.r.x*R,E.z-=g.r.z*R,E.y=Math.max(E.y,g.y+Qn(g,S)+.5)}function w(_,E,M){h-=M;let g=c==="roadside"&&_.i>u&&Math.hypot(f.x-_.x,f.z-_.z)>46;if(h>0&&!g)return c;let S=R=>t.S.slice(_.i,_.i+R).some(A=>A.tunnel);if(c=$v[l++%$v.length],h=4.2+l*7%5*.4,d=_.h,c==="roadside"){let R=_.i+Math.round(vt(E*1.5,24,88)/fn),A=l%4<2?1:-1,N=0,F=0;for(let k=0;k<24&&!F;k++){let z=R+(k>>1)*2,Y=k%2?-A:A;!t.beside.some(([it,j,ot])=>j===Y&&Math.abs(it-z)<=ot)&&!t.S.slice(Math.max(0,z-30),z+4).some(it=>it.lift)&&(N=z,F=Y)}if(!F||N>t.n-3||S(N-_.i+14))c="low";else{let k=t.S[N],z=F*(le+2.6);f.set(k.pos.x+k.r.x*z,k.pos.y+Qn(k,z)+1.8+l%3*.9,k.pos.z+k.r.z*z),u=N,h=7}}else(c==="above"||c==="circle")&&S(160)&&(c="chase");return c}return{shot:"TV",speed:1,paused:!1,free:{yaw:.7,up:.22,far:8.5},get time(){return r},get length(){return Math.max(0,(e.length-2)/oh)},load(_){({track:t,path:e,tape:i=null,hits:s=[]}=_),l=0,this.seek(0)},seek(_){r=vt(_,0,this.length),a=0,h=0;let E=Math.floor(r*oh);o=i?i[E][0]:m(e[E],0,t.n)},play(_){return this.paused?!1:r>=this.length?(a+=_)<1.4?!1:(this.seek(0),!0):(r=Math.min(this.length,r+_*this.speed),!1)},pose(_,E){let M=Math.min(e.length-2,Math.floor(r*oh)),g=vt(r*oh-M,0,1),S=ot=>e[vt(ot,0,e.length-1)],[R,A,N,F]=[M-1,M,M+1,M+2].map(S),k=Math.hypot(N[0]-A[0],N[2]-A[2])>12;_.x=k?A[0]:qv(R[0],A[0],N[0],F[0],g),_.z=k?A[2]:qv(R[2],A[2],N[2],F[2],g),_.y=k?A[1]:Re(A[1],N[1],g),_.h=A[3]+Le(A[3],N[3])*g;let z=r>=this.length||k?0:oh;if(_.vx=(N[0]-A[0])*z,_.vz=(N[2]-A[2])*z,_.vy=(N[1]-A[1])*z,!i)return _.i=o=m(A,o-2,o+12),_.drifting=_.air=!1,_.boost=_.steer=_.charge=0,null;let Y=i[M],it=i[M+1]||Y,j=ot=>Re(Y[ot],it[ot],g);return _.i=Y[0],_.drifting=!!Y[1],_.boost=Y[2],_.air=!!Y[3],_.steer=j(4),_.charge=Y[5],_.lead=j(6),E.roll=j(7),E.pitch=j(8),E.y=j(9),_.drifting&&(_.h-=_.steer*.2),Y.slice(Xv).map((ot,P)=>j(Xv+P))},hitsSoFar:()=>s.filter(_=>_.at<=r),film(_,E){let M=Math.hypot(_.vx,_.vz),g=n.aspect<1?1.35:1;d+=Le(d,_.h)*(1-Math.exp(-7*E)),p+=E*.3;let S=(N,F,k)=>n.position.set(_.x+Math.sin(N)*F*g,_.y+k,_.z+Math.cos(N)*F*g),R=50;y.set(_.x,_.y+.8,_.z);let A=this.shot==="TV"?w(_,M,E):this.shot.toLowerCase();if(A==="roadside")n.position.copy(f),R=vt(Math.atan(5.5*g/Math.max(4,f.distanceTo(y)))*115,12,62);else if(A==="chase")S(d+Math.PI,7.4,2.7),y.y+=.5,R=62;else if(A==="low")S(d+Math.PI*(x(_)>0?1.2:.8),5,.75),y.x+=Math.sin(_.h)*3,y.z+=Math.cos(_.h)*3,R=66;else if(A==="front")S(d+.35,6.4,1.3),R=56;else if(A==="above")S(d+Math.PI*.85,19,15),R=44;else if(A==="circle")S(p,9.5,2.6),R=52;else{let{yaw:N,up:F,far:k}=this.free,z=Math.cos(F)*k;n.position.set(_.x+Math.sin(N)*z,_.y+.7+Math.sin(F)*k,_.z+Math.cos(N)*z)}["chase","low","front","circle"].includes(A)&&v(_),n.lookAt(y),n.fov=R,n.updateProjectionMatrix()}}}async function Jv(n,t,e,i){let s=document.createElement("canvas");s.width=n.width,s.height=n.height;let r=s.getContext("2d");r.drawImage(n,0,0);let o=Math.round(Math.max(14,Math.min(s.width,s.height)*.034)),a=o,l=s.height-o*2.1;for(r.font=`italic 800 ${o}px system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`;r.measureText(t).width>s.width-a*3&&t.includes(",");)t=t.slice(0,t.lastIndexOf(","));let c=r.measureText(t).width;r.fillStyle="rgba(11,14,22,.72)",r.beginPath(),r.moveTo(0,l),r.lineTo(c+a*2.6,l),r.lineTo(c+a*2,s.height),r.lineTo(0,s.height),r.fill(),r.fillStyle="#ffd21f",r.fillRect(0,l,o*.3,o*2.1),r.fillStyle="#fff",r.fillText(t,a,s.height-o*.72);let h=await new Promise(u=>s.toBlob(u,"image/png"));if(!h)return"The photo could not be made.";let d=new File([h],e,{type:"image/png"});if(i&&navigator.canShare?.({files:[d]}))try{return await navigator.share({files:[d]}),""}catch(u){if(u.name==="AbortError")return""}let p=document.createElement("a");return p.href=URL.createObjectURL(h),p.download=e,p.click(),setTimeout(()=>URL.revokeObjectURL(p.href),1e4),"Photo saved to your downloads."}var al={gas:["Accelerate",["KeyW","ArrowUp"]],brake:["Brake and reverse",["KeyS","ArrowDown"]],left:["Steer left",["KeyA","ArrowLeft"]],right:["Steer right",["KeyD","ArrowRight"]],drift:["Drift",["Space"]],nitro:["Nitro",["ShiftLeft","ShiftRight"]],reset:["Back to checkpoint",["KeyR"]],restart:["Restart the race",["KeyF"]],camera:["Change camera",["KeyC"]]},Kv=/^(Key[A-Z]|Digit\d|Arrow(Up|Down|Left|Right)|Numpad\w+|Space|Shift(Left|Right)|Comma|Period|Slash|Semicolon|Quote|Bracket(Left|Right)|Backslash|IntlBackslash|Minus|Equal|Backquote)$/,jv=()=>Object.fromEntries(Object.entries(al).map(([n,[,t]])=>[n,[...t]])),es=jv();{let n=dt.get("keys");n&&Object.keys(al).every(t=>Array.isArray(n[t])&&n[t].length&&n[t].every(e=>Kv.test(e)))&&(es=Object.fromEntries(Object.keys(al).map(t=>[t,n[t].slice(0,2)])))}var Cd=n=>Object.keys(es).find(t=>es[t].includes(n));function Qv(n,t){if(!Kv.test(t))return!1;let e=es[n][0],i=Cd(t);return i===n?es[n].sort((s,r)=>(r===t)-(s===t)):(i&&(es[i]=es[i].filter(s=>s!==t),es[i].length||(es[i]=[e])),es[n][0]=t),dt.set("keys",es),!0}function t_(){es=jv(),dt.drop(n=>n==="keys")}var e_=null,n_=async()=>{try{e_=await navigator.keyboard?.getLayoutMap?.()}catch{}},G0={ArrowUp:"\u2191",ArrowDown:"\u2193",ArrowLeft:"\u2190",ArrowRight:"\u2192",ShiftLeft:"Shift",ShiftRight:"Shift",Comma:",",Period:".",Slash:"/",Semicolon:";",Quote:"'",BracketLeft:"[",BracketRight:"]",Backslash:"\\",IntlBackslash:"\\",Minus:"-",Equal:"=",Backquote:"`"},z3=n=>(!G0[n]||G0[n].length===1&&!n.startsWith("Arrow"))&&e_?.get(n)?.toUpperCase()||G0[n]||n.replace(/^(Key|Digit)/,"").replace(/^Numpad/,"Num "),Fn=n=>[...new Set(es[n].map(z3))];var s_="BOOTSPRINT1.",wr=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0&&n<1e9,ah=n=>n&&typeof n=="object"&&!Array.isArray(n)?n:{},ll=(n,t,e=()=>!1)=>{let i={...ah(n)};for(let[s,r]of Object.entries(ah(t)).slice(0,400))/^[\w\/ .-]{1,40}$/.test(s)&&wr(r)&&(i[s]=wr(i[s])?e(s)?Math.min(i[s],r):Math.max(i[s],r):r);return i},V0=(n,t,e)=>[...new Set([...Array.isArray(n)?n:[],...Array.isArray(t)?t:[]].filter(e))].slice(0,100),cl={tour:ll,drifts:ll,stats:ll,eventWins:ll,cups:(n,t)=>ll(n,t,()=>!0),week:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.week)||!wr(t.won)||!wr(t.place)?n:{...!n||t.week>n.week||t.week===n.week&&t.place&&t.place<(n.place||9)?{week:t.week,place:t.place}:{week:n.week,place:n.place},won:Math.max(n?.won||0,t.won)},made:(n,t)=>V0(n,t,e=>typeof e=="string"&&!!As(e)).slice(0,8),badges:(n,t)=>V0(n,t,e=>typeof e=="string"&&e.length<40),streak:(n,t)=>!/^\d{4}-\d\d-\d\d$/.test(t?.day)||!wr(t?.n)?n:!n||t.day>n.day||t.day===n.day&&t.n>n.n?{day:t.day,n:t.n}:n};for(let n of Mr)cl["events"+n]=(t,e)=>ll(t,e,i=>i.startsWith("trial")),cl["wheels"+n]=(t,e)=>V0(t,e,i=>Number.isInteger(i)&&i>=0&&i<24);for(let n of["rank",...Mr.flatMap(t=>["jump"+t,...[0,1,2].map(e=>"trap"+t+e)])])cl[n]=(t,e)=>wr(e)?wr(t)?Math.max(t,e):e:t;var H3=new RegExp(`^(?:${Qc})$`),Id=2,r_=n=>Object.fromEntries(Object.entries(ah(n)).filter(([t])=>!t.startsWith("trial")));function o_(){if(dt.get("drive")!==Id){dt.set("drive",Id),dt.drop(n=>n==="pace"||/^best[2-4]?\./.test(n));for(let n of Mr){let t=dt.get("events"+n);t&&dt.set("events"+n,r_(t))}}}async function a_(n,t){return new Uint8Array(await new Response(new Blob([n]).stream().pipeThrough(t)).arrayBuffer())}var i_=n=>{let t="";for(let e of n)t+=String.fromCharCode(e);return btoa(t).replaceAll("+","-").replaceAll("/","_").replaceAll("=","")},G3=n=>Uint8Array.from(atob(n.replaceAll("-","+").replaceAll("_","/")),t=>t.charCodeAt(0));async function l_(){let n={drive:Id,best:{}};for(let e in cl){let i=dt.get(e);i!==null&&(n[e]=i)}for(let e of dt.names())if(e.startsWith("best5.")&&!e.includes("practice")){let i=dt.get(e);wr(i?.time)&&(n.best[e.slice(6)]=[+i.time.toFixed(3),...(i.splits||[]).map(s=>+s.toFixed(2))])}let t=new TextEncoder().encode(JSON.stringify(n));return s_+(typeof CompressionStream=="function"?"z"+i_(await a_(t,new CompressionStream("deflate-raw"))):"p"+i_(t))}async function c_(n){let t=new RegExp(`${s_.replace(".","\\.")}([zp])([\\w-]{10,200000})`).exec(n.replace(/\s+/g,""));if(!t)return-1;let e;try{let s=G3(t[2]);if(t[1]==="z"&&(s=await a_(s,new DecompressionStream("deflate-raw"))),s.length>2e6)return-1;e=ah(JSON.parse(new TextDecoder().decode(s)))}catch{return-1}if(e.drive!==Id){e.best={};for(let s of Mr)e["events"+s]=r_(e["events"+s])}for(let s in cl)if(e[s]!==void 0&&e[s]!==null){let r=cl[s](dt.get(s),e[s]);r!=null&&dt.set(s,r)}let i=0;for(let[s,r]of Object.entries(ah(e.best)).slice(0,1e3)){if(!H3.test(s)||!Array.isArray(r)||!r.every(wr)||r[0]<12||r.length>8)continue;let o=dt.get("best5."+s);o&&o.time<=r[0]||(dt.set("best5."+s,{time:r[0],splits:r.slice(1)}),i++)}return i}var V3=80,W3=5,W0=60,h_=60,$0=n=>({id:n,score:0,chain:0,metres:0,gap:0,far:0,top:0}),hl=n=>Math.min(W3,1+Math.floor(n.metres/V3));function u_(n,t,e){let i=Math.hypot(t.vx,t.vz),s=t.i>=n.far-2;n.far=Math.max(n.far,t.i),t.drifting&&!t.air?(s&&(n.chain+=Math.sin(vt(Math.abs(t.lead),0,1.2))*i*e*14*vt(i/45,.4,1.2),n.metres+=i*e),n.gap=0):n.chain&&!t.air&&(n.gap+=Math.max(5,i)*e)}function f_(n){let t=Math.round(n.chain*hl(n));return n.score+=t,n.top=Math.max(n.top,t),n.chain=n.metres=n.gap=0,t>=h_?t:0}function d_(n){let t=Math.round(n.chain*hl(n));return n.chain=n.metres=n.gap=0,t>=h_?t:0}var ul=[["Gold",9e3],["Silver",5500],["Bronze",2500]],lh=n=>ul.find(([,t])=>n>=t)?.[0]||"",fl=()=>{let n=dt.get("drifts");return n&&typeof n=="object"?n:{}};function p_(n){let t=fl();n.score>(t[n.id]||0)&&dt.set("drifts",{...t,[n.id]:n.score})}var kn=n=>Math.floor(n/60)+":"+(n%60).toFixed(2).padStart(5,"0"),g_=n=>`${n.getFullYear()}-${String(n.getMonth()+1).padStart(2,"0")}-${String(n.getDate()).padStart(2,"0")}`,ui=()=>g_(new Date),$3=()=>{let n=new Date;return n.setDate(n.getDate()-1),g_(n)};function X0(){let n=dt.get("streak");return n&&(n.day===ui()||n.day===$3())?n.n|0:0}function x_(){let n=dt.get("streak");if(n?.day===ui())return n.n|0;let t=X0()+1;return dt.set("streak",{day:ui(),n:t}),t}function y_(n,t,e){if(!e?.splits||e.splits.length!==n.length)return[];let i=(r,o)=>[...r,o].map((a,l,c)=>a-(l?c[l-1]:0)),s=i(e.splits,e.time);return i(n,t).map((r,o)=>r-s[o])}function q0(n){let t=new RegExp(`^#race=(${Qc}),(\\d{1,3}\\.\\d{2})(?:,([0-9a-z])([0-9a-z])([\\w-]{40,1200}))?$`).exec(n);return t?.[1].startsWith("made-")&&!As(t[1])?null:t&&Number(t[2])>5?{id:t[1],time:Number(t[2]),ghost:t[5]?{car:parseInt(t[3],36),paint:parseInt(t[4],36),run:t[5]}:null}:null}function dl(n,t,e=""){return location.protocol.startsWith("http")?`${location.origin}${location.pathname}#race=${n},${t.toFixed(2)}${e&&","+e}`:""}function v_(n,t,e,i){let s=a=>a.map((l,c)=>l-(c?a[c-1]:0)),r=s([...n,t]),o=e.map(a=>({medal:a.medal,parts:s(i.map(l=>a.times[l]))}));return r.map((a,l)=>o.find(c=>a<=c.parts[l])?.medal||"")}var Yo={Gold:"\u{1F947}",Silver:"\u{1F948}",Bronze:"\u{1F949}","":"\u{1F422}"},m_=(n,t)=>`${n} ${t}${n===1?"":t.endsWith("sh")?"es":"s"}`;function __({game:n,id:t,name:e,emoji:i,time:s,medal:r,place:o,pace:a,boosts:l,crashes:c,days:h,link:d}){let p=/^\d{4}-/.test(t)?` ${t}`:t.startsWith("tour-")?` track ${parseInt(t.slice(5))}${/m/.test(t)?", mirrored":""}${/s$/.test(t)?", storm":/n$/.test(t)?", night":""}`:t.startsWith("made-")?" built track":" practice",u=[`\u{1F525} ${m_(l,"drift boost")}`,c?`\u{1F4A5} ${m_(c,"crash")}`:"\u2728 no crashes",h>1?`\u{1F4C5} ${h} days in a row`:""].filter(Boolean);return[n+p,`${i} ${e}`,`${Yo[r||""]} ${kn(s)}, ${o} place`,a.map(f=>Yo[f]).join(""),u.join("  "),d&&`Beat my time: ${d}`].filter(Boolean).join(`
`)}var E_=n=>{let t=dt.get(n);return t&&typeof t=="object"?t:{}},pl=E_("stats"),Pd=E_("goals"),ml=!1;function Ld(){let n=ui();return Pd.day!==n&&(Pd={day:n,n:{},done:[]}),Pd}var Y0=!1,Z0=n=>{Y0=n};function We(n,t=1){if(Y0)return;let e=Ld();pl[n]=(pl[n]||0)+t,e.n[n]=(e.n[n]||0)+t,ml=!0}function Qs(n,t){if(Y0)return;let e=Ld();t>(pl[n]||0)&&(pl[n]=t,ml=!0),t>(e.n[n]||0)&&(e.n[n]=t,ml=!0)}function Tr(){!ml||Tr.off||(ml=!1,dt.set("stats",pl),dt.set("goals",Pd))}function J0(){ml=!1,Tr.off=!0}var _e=n=>pl[n]||0,Er=n=>n===1?"":"s",M_=[["drift",n=>`Drift for ${n} seconds in total`,[20,30,45]],["longDrift",n=>`Hold one drift for ${n} seconds`,[2,3]],["near",n=>`Get ${n} near misses`,[2,4,6]],["passed",n=>`Pass ${n} rivals`,[4,8,12]],["nitro",n=>`Use nitro ${n} times`,[5,10,15]],["boosts",n=>`Earn ${n} drift boosts`,[2,4,6]],["air",n=>`Spend ${n} seconds in the air`,[2,4]],["clean",n=>`Finish ${n} race${Er(n)} without hitting a barrier`,[1,2,3]],["medals",n=>`Win ${n} medal${Er(n)}`,[1,2,3]],["storm",n=>`Finish ${n} race${Er(n)} in a storm`,[1,2]],["mirror",n=>`Finish ${n} mirrored race${Er(n)}`,[1,2]],["km",n=>`Drive ${Bo(n)}`,[6,9,15]],["roamKm",n=>`Drive ${Bo(n)} in free roam`,[3,5,8]],["slings",n=>`Slingshot out of ${n} slipstream${Er(n)}`,[1,2,3]],["starts",n=>`Get ${n} perfect start${Er(n)}`,[1,2,3]],["events",n=>`Win ${n} medal${Er(n)} in free roam events`,[1,2]],["duels",n=>`Win ${n} duel${Er(n)} in free roam`,[1,2]],...Object.entries(De).map(([n,t])=>["in-"+n,e=>`Finish ${e} race${Er(e)} in ${t.label}`,[1,2]])];function Dd(){let n=Ld(),t=nn(un("goals "+n.day)),e=[["daily",()=>"Finish today's track",1]];for(;e.length<3;){let[s,r,o]=M_[Math.floor(t()*M_.length)];e.some(a=>a[0]===s)||e.push([s,r,o[Math.floor(t()*o.length)]])}let i=(s,r)=>{let o=Math.min(r,n.n[s]||0);return/km$/i.test(s)?`${ts(o).split(" ")[0]} of ${Bo(r)}`:`${Math.floor(o*10)/10} of ${r}`};return e.map(([s,r,o],a)=>({text:r(o),far:i(s,o),n:o,have:Math.min(o,n.n[s]||0),done:n.done.includes(a)}))}function K0(){let n=Dd().map((t,e)=>({...t,i:e})).filter(t=>!t.done&&t.have>=t.n);for(let t of n)Ld().done.push(t.i),We("stars");return n.length&&Tr(),n}var Zo=()=>Math.floor(_e("stars")),b_=()=>Mr.reduce((n,t)=>n+(dt.get("wheels"+t)?.length||0),0),ch=(n,t=1)=>Object.entries(Wo()).filter(([e,i])=>(n?new RegExp(n).test(e.slice(5)):/^\d+$/.test(e.slice(5)))&&i>=t).length,S_=()=>Object.values(qo()).filter(n=>n===1).length,w_=n=>Bo(Math.floor(n)),X3=[["\u{1F3C1}","First Finish","Finish a race",()=>_e("races"),1],["\u{1F501}","Regular","Finish 25 races",()=>_e("races"),25],["\u{1F396}\uFE0F","Veteran","Finish 100 races",()=>_e("races"),100],["\u{1F300}","Sideways","Drift for 5 minutes in total",()=>_e("drift"),300],["\u{1F4CF}","Long Slide","Hold one drift for 4 seconds",()=>_e("longDrift"),4],["\u{1FABD}","Airborne","Spend 30 seconds in the air",()=>_e("air"),30],["\u{1F62E}","Close Call","Get 50 near misses",()=>_e("near"),50],["\u{1F4A8}","Overtaker","Pass 100 rivals",()=>_e("passed"),100],["\u{1F680}","Flat Out",()=>`Reach ${_r(285)}`,()=>_e("top"),285,_r],["\u{1F9FC}","Clean Sheet","Finish 10 races without hitting a barrier",()=>_e("clean"),10],["\u{1F6E3}\uFE0F","Road Trip",()=>`Drive ${Bo(500)}`,()=>_e("km"),500,w_],["\u{1F949}","Medal Wall",`Win a medal on all ${Ln.length} tracks`,()=>ch(""),Ln.length],["\u{1F947}","Golden",`Win gold on all ${Ln.length} tracks`,()=>ch("",3),Ln.length],["\u26C8\uFE0F","Storm Chaser","Win medals on 7 storm tracks",()=>ch("s$"),7],["\u{1F989}","Night Owl","Win medals on 7 night tracks",()=>ch("n$"),7],["\u{1FA9E}","Other Way Round","Win medals on 7 mirrored tracks",()=>ch("m"),7],["\u{1F3C6}","Cup Holder","Win a cup",S_,1],["\u{1F451}","Clean Sweep",`Win all ${Ns.length} cups`,S_,Ns.length],["\u{1F6DE}","Explorer","Find 48 gold wheels in the open maps",b_,48],["\u{1F5FA}\uFE0F","Open Road","Win medals in 20 events in the open maps",()=>Object.keys(dt.get("eventWins")||{}).length,20],["\u{1F4C5}","Daily Driver","Finish the daily track on 7 days",()=>_e("days"),7],["\u2B50","Goal Getter","Earn 30 stars",()=>_e("stars"),30],["\u{1F91D}","Duellist","Win 10 duels in the open maps",()=>_e("duels"),10],["\u{1F3B3}","Strike","Knock over all 10 pins in one go in an open map",()=>_e("strike"),1],["\u{1F528}","Wrecking Ball","Knock over 300 things in the open maps",()=>_e("smash"),300],["\u{1F3C3}","Long Haul",()=>`Drive ${Bo(15)} in one marathon`,()=>_e("marathonKm"),15,w_],["\u{1F94A}","Last One Standing","Win 5 rounds in one knockout",()=>_e("knockRounds"),5],["\u{1F32A}\uFE0F","Slide Show","Win a drift medal on 6 tracks",()=>Object.values(fl()).filter(lh).length,6],["\u{1F3D7}\uFE0F","Road Builder","Finish a track built from pieces",()=>_e("built"),1],["\u{1F3F7}\uFE0F","Untouchable","Win a game of tag",()=>_e("tagWins"),1],["\u{1F6F8}","Pathfinder","Find all 72 gold wheels in the open maps",b_,72]],hh=()=>X3.map(([n,t,e,i,s,r=Math.floor])=>({far:s===1?"":` (${String(r(Math.min(s,i()))).split(" ")[0]} of ${r(s)})`,icon:n,name:t,how:e.call?e():e,n:s,have:Math.min(s,i()),won:i()>=s}));function j0(){let n=dt.get("badges")||[],t=hh().filter(e=>e.won&&!n.includes(e.name));return t.length&&dt.set("badges",[...n,...t.map(e=>e.name)]),t}function T_(){let n=[...dt.get("made")||[],...Ed().tracks];dt.drop(i=>/^best5\.practice-/.test(i)||/^best5\.made-/.test(i)&&!n.includes(i.slice(6)));let t=new Date;t.setDate(t.getDate()-14);let e=t.toISOString().slice(0,10);for(let i of dt.names())if(/^best5\.\d{4}-/.test(i)&&i.slice(6)<e){let s=dt.get(i);s?.path&&dt.set(i,{time:s.time,splits:s.splits})}}var q3={petals:[16762070,.2,1.1,1.5,170,!1],snow:[16777215,.16,1.9,.8,220,!1],embers:[16747066,.13,-1.6,1.1,130,!0],snowstorm:[16777215,.24,5,.7,420,!1,11],sandstorm:[16769200,.2,.8,1,420,!1,17],ashfall:[11576490,.2,1.8,1.2,320,!1,3],stardust:[13624063,.09,.04,.5,70,!0],leaves:[10146650,.2,.9,1.7,110,!1],meteors:[13624063,.1,.3,.6,120,!0,2],fireflies:[16770186,.13,-.05,1.2,70,!0],sand:[15912864,.11,.25,2.4,110,!1],spray:[16777215,.09,.3,1.4,80,!1]},uh=[56,20,56],A_={rain:{drops:700,box:[44,22,44],up:3,speed:25,drift:[4,1.5],tail:[-.13,.85,-.05],color:13952240,bright:1},meteors:{drops:26,box:[420,150,420],up:105,speed:34,drift:[26,-14],tail:[-9,11,5],color:16761994,bright:1.8}},Y3=A_.rain.drops,Z3=120,Q0=30,tg=1400;function R_(n,t){let i=new Float32Array(210),s=new Float32Array(420),r=(P,U)=>{let nt=Math.random()*Math.PI*2,C=4+Math.random()*7;i.set([Math.cos(nt)*C,Math.sin(nt)*C*.65,U],P*3)};for(let P=0;P<70;P++)r(P,-5-Math.random()*40);let o=new Se;o.setAttribute("position",new ln(s,3));let a=new Xr({color:16777215,transparent:!0,opacity:0,depthWrite:!1,fog:!1}),l=new wo(o,a);l.frustumCulled=!1,t.add(l),n.add(t);let c=Array.from({length:Z3},()=>{let P=new Gi(new Di({map:us(),transparent:!0,depthWrite:!1}));return P.visible=!1,n.add(P),{m:P,life:0,max:1,v:new $,grow:0,alpha:1}}),h=new qn(.38,1);h.rotateX(-Math.PI/2);let d=new Mi(h,new we({color:789776,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),tg);d.frustumCulled=!1,d.count=0,n.add(d);let p=[null,null],u=new en,f=new $,y=new Float32Array(Q0*6),m=new Se;m.setAttribute("position",new ln(y,3));let x=new wo(m,new Xr({color:new Rt(16754470).multiplyScalar(3),transparent:!0,depthWrite:!1,blending:Zn}));x.frustumCulled=!1,n.add(x);let v=Array.from({length:Q0},()=>({p:new $,v:new $,life:0})),w=0,_=0,E=0,M=420,g=Float32Array.from({length:M*4},()=>Math.random()),S=new Float32Array(M*3),R=new Se;R.setAttribute("position",new ln(S,3));let A=new hr({map:us(),transparent:!0,depthWrite:!1,opacity:.85}),N=new qr(R,A);N.frustumCulled=!1,N.visible=!1,n.add(N);let F=null,k=0,z=new Float32Array(Y3*6),Y=new Se;Y.setAttribute("position",new ln(z,3));let it=new wo(Y,new Xr({color:13952240,transparent:!0,opacity:.6,depthWrite:!1,fog:!1}));it.frustumCulled=!1,it.visible=!1,n.add(it);let j=null,ot=(P,U)=>(P%U+U)%U;return{air(P){if(j=A_[P]||null,j&&it.material.color.set(j.color).multiplyScalar(j.bright),F=q3[P]||null,!F)return;let[U,nt,,,C,Z]=F;A.color.set(U).multiplyScalar(Z?2:1),A.size=nt*2,A.blending=Z?Zn:to,A.needsUpdate=!0,R.setDrawRange(0,C)},drift(P,U,nt,C){if(it.visible=!!j&&nt,k+=P,it.visible){let{box:lt,up:Tt,speed:Lt,drift:Dt,tail:zt}=j,re=Math.floor(j.drops*(C?.4:1)),pt=[U.x,U.y+Tt,U.z];Y.setDrawRange(0,re*2);for(let Ot=0;Ot<re;Ot++){let Nt=g[Ot*2%g.length],qt=g[(Ot*2+1)%g.length],kt=g[Ot*3%g.length],ie=Lt*(1+Nt*.32),Wt=[Nt*97*lt[0]/44+k*Dt[0],qt*61*lt[1]/22-k*ie,kt*83*lt[2]/44+k*Dt[1]];for(let ne=0;ne<3;ne++)Wt[ne]=pt[ne]+ot(Wt[ne]-pt[ne],lt[ne])-lt[ne]/2;z.set([Wt[0],Wt[1],Wt[2],Wt[0]+zt[0],Wt[1]+zt[1],Wt[2]+zt[2]],Ot*6)}Y.attributes.position.needsUpdate=!0}if(N.visible=!!F&&nt,!N.visible)return;let[,,Z,W,J,,gt=0]=F,st=[U.x,U.y+2,U.z];for(let lt=0;lt<J;lt++){let Tt=g[lt*4],Lt=g[lt*4+1],Dt=g[lt*4+2],zt=.7+g[lt*4+3]*.6,re=[Tt*uh[0]+k*gt*zt+Math.sin(k*zt+Tt*40)*W,Lt*uh[1]-k*Z*zt,Dt*uh[2]+Math.cos(k*zt*.8+Dt*40)*W];for(let pt=0;pt<3;pt++)S[lt*3+pt]=st[pt]+ot(re[pt]-st[pt],uh[pt])-uh[pt]/2}R.attributes.position.needsUpdate=!0},puff(P,U,nt,C,Z=0,W=1,J=0,gt=.7,st=2,lt=.6,Tt=.65){let Lt=c[w++%c.length];Lt.m.position.set(P,U,nt),Lt.m.scale.setScalar(lt),Lt.m.material.color.set(C),Lt.m.visible=!0,Lt.v.set(Z,W,J),Lt.life=Lt.max=gt,Lt.grow=st,Lt.alpha=Tt},mark(P,U,nt,C){f.set(U,nt+.06,C);let Z=p[P];if(!Z||Z.distanceTo(f)>6){p[P]=f.clone();return}let W=Z.distanceTo(f);W<.7||(u.position.copy(Z).lerp(f,.5),u.lookAt(f),u.scale.set(1,1,W*1.05),u.updateMatrix(),d.setMatrixAt(_++%tg,u.matrix),d.count=Math.min(_,tg),d.instanceMatrix.needsUpdate=!0,Z.copy(f))},lift(){p[0]=p[1]=null},spark(P,U,nt,C,Z){let W=v[E++%Q0];W.p.set(P,U,nt),W.v.set(C+(Math.random()-.5)*9,2+Math.random()*5,Z+(Math.random()-.5)*9),W.life=.25+Math.random()*.3},clear(){c.forEach(P=>{P.life=0,P.m.visible=!1}),v.forEach(P=>P.life=0),_=d.count=0,this.lift()},streak(P,U,nt){if(a.opacity=nt,l.visible=nt>.01,!!l.visible){for(let C=0;C<70;C++){i[C*3+2]+=U*P*1.4,i[C*3+2]>-3&&r(C,-35-Math.random()*10);let Z=i[C*3],W=i[C*3+1],J=i[C*3+2];s.set([Z,W,J,Z,W,J-U*.06],C*6)}o.attributes.position.needsUpdate=!0}},update(P){for(let U of c)U.life<=0||(U.life-=P,U.m.position.addScaledVector(U.v,P),U.m.scale.addScalar(U.grow*P),U.m.material.opacity=Math.max(0,U.life/U.max)*U.alpha,U.m.visible=U.life>0);v.forEach((U,nt)=>{U.life>0&&(U.life-=P,U.v.y-=22*P,U.p.addScaledVector(U.v,P));let C=U.life>0?.025:0;y.set([U.p.x,U.p.y,U.p.z,U.p.x-U.v.x*C,U.p.y-U.v.y*C,U.p.z-U.v.z*C],nt*6)}),m.attributes.position.needsUpdate=!0}}}function C_(n){let t=n.getContext("2d"),e=document.createElement("canvas"),i=n.width,s=n.height,r=10,o=2;n.width=e.width=i*o,n.height=e.height=s*o,t.scale(o,o);let a=()=>0,l=()=>0,c=null,h=.26,d=(u,f,y,m)=>{t.save(),t.translate(u,f),t.rotate(-y),t.beginPath(),t.moveTo(0,-9),t.lineTo(6.5,7),t.lineTo(0,3.5),t.lineTo(-6.5,7),t.closePath(),t.fillStyle="#"+m.toString(16).padStart(6,"0"),t.strokeStyle="#ffd21f",t.lineWidth=2.5,t.stroke(),t.fill(),t.restore()};function p(u,f,y){let m=w=>i/2-(w-u.x)*h,x=w=>s/2-(w-u.z)*h;t.clearRect(0,0,i,s),t.lineJoin=t.lineCap="round",t.fillStyle="rgba(120,200,255,.35)",t.beginPath(),t.arc(m(c.lake.x),x(c.lake.z),c.lake.r*h,0,Math.PI*2),t.fill();for(let[w,_]of[[6,"rgba(8,11,20,.8)"],[2.4,"#ffffff"]]){t.lineWidth=w,t.strokeStyle=_;for(let E of c.roads)t.beginPath(),E.forEach(([M,g],S)=>S?t.lineTo(m(M),x(g)):t.moveTo(m(M),x(g))),t.stroke()}t.lineWidth=1.5,t.strokeStyle="#ff5d73",t.beginPath(),t.arc(m(0),x(0),c.edge*h,0,Math.PI*2),t.stroke();for(let w of c.events.events){let _=m(w.px??w.x),E=x(w.pz??w.z);if(t.lineWidth=2.4,w.kind==="trial"&&_>-5&&_<i+5&&E>-5&&E<s+5&&(t.strokeStyle="#35d6ff",t.beginPath(),t.arc(_,E,5,0,Math.PI*2),t.stroke()),w.kind==="drift"){t.lineWidth=4,t.strokeStyle="#b56bff",t.beginPath();for(let M=0;M<=8;M++){let g=w.from+(w.to-w.from)*M/8;t.lineTo(m(Math.sin(g)*w.r),x(Math.cos(g)*w.r))}t.stroke()}}t.fillStyle="#ffffff";for(let w of c.smash.sites){let _=m(w.x),E=x(w.z);_>0&&_<i&&E>0&&E<s&&t.fillRect(_-2,E-2,4,4)}let v=c.events.target;v&&(t.fillStyle="#35d6ff",t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(vt(m(v.x),7,i-7),vt(x(v.z),7,s-7),5.5,0,Math.PI*2),t.fill(),t.stroke());for(let w of c.wheels)if(!c.found.has(w.n)){let _=vt(m(w.x),5,i-5),E=vt(x(w.z),5,s-5),M=_===m(w.x)&&E===x(w.z);t.fillStyle="#ffc21f",t.beginPath(),t.arc(_,E,M?3.6:2,0,Math.PI*2),t.fill()}for(let w of y){let _=vt(m(w.x),9,i-9),E=vt(x(w.z),9,s-9);t.fillStyle="#"+w.paint.toString(16).padStart(6,"0"),t.strokeStyle="#0b0e16",t.lineWidth=2,t.beginPath(),t.arc(_,E,5,0,Math.PI*2),t.fill(),t.stroke(),w.hot&&(t.strokeStyle="#ff3b4e",t.lineWidth=3,t.beginPath(),t.arc(_,E,8,0,Math.PI*2),t.stroke())}d(i/2,s/2,u.h,f)}return{load(u){if(c=u.roam?u:null,c)return;let f=u.S.slice(u.start,u.finish).map(S=>S.pos),y=f.map(S=>S.x),m=f.map(S=>S.z),x=Math.min(...y),v=Math.max(...y),w=Math.min(...m),_=Math.max(...m),E=Math.min((i-r*2)/Math.max(1,v-x),(s-r*2)/Math.max(1,_-w));a=S=>i/2-(S.x-(x+v)/2)*E,l=S=>s/2-(S.z-(w+_)/2)*E;let M=e.getContext("2d");M.setTransform(o,0,0,o,0,0),M.clearRect(0,0,i,s),M.lineJoin=M.lineCap="round";for(let[S,R]of[[10,"rgba(8,11,20,.8)"],[5,"rgba(53,214,255,.45)"],[2.2,"#ffffff"]])M.lineWidth=S,M.strokeStyle=R,M.beginPath(),f.forEach((A,N)=>N?M.lineTo(a(A),l(A)):M.moveTo(a(A),l(A))),M.stroke();let g=f.at(-1);M.fillStyle="#ffd21f",M.fillRect(a(g)-5,l(g)-3,10,6)},draw(u,f,y){if(c)return p(u,y,f);t.clearRect(0,0,i,s),t.drawImage(e,0,0,i,s),t.lineWidth=2,t.strokeStyle="#0b0e16";for(let m of f)t.beginPath(),t.arc(a(m),l(m),4.5,0,Math.PI*2),t.fillStyle="#"+m.paint.toString(16).padStart(6,"0"),t.fill(),t.stroke();d(a(u),l(u),u.h,y)}}}var $e,qi,gl,dh,ph,mh,eg,ng,ig,gh,sg,rg,og,ag,lg,xh,yh,Nd,Fi={muted:!!dt.get("muted"),volume:vt(dt.get("volume")??.7,0,1)};function Od(n){Object.assign(Fi,n),dt.set("muted",Fi.muted),dt.set("volume",Fi.volume),qi&&(qi.gain.value=Fi.muted?0:Fi.volume*1.4)}var Bn=(n,t,...e)=>{let i=n==="gain"?$e.createGain():$e.createBiquadFilter();n!=="gain"&&(i.type=n);for(let[s,r]of Object.entries(t))i[s].value=r;return i},fh=()=>{let n=$e.createBufferSource();return n.buffer=gl,n.loop=!0,n.start(),n};function Ud(){if($e)return void($e.state==="suspended"&&$e.resume());let n=window.AudioContext||window.webkitAudioContext;if(!n)return;$e=new n,qi=Bn("gain",{}),qi.connect($e.destination),Od({}),mh=Bn("lowpass",{frequency:600}),eg=Bn("gain",{gain:0}),mh.connect(eg).connect(qi),dh=$e.createOscillator(),dh.type="sawtooth",dh.connect(mh),dh.start(),ph=$e.createOscillator(),ph.type="square";let t=Bn("gain",{gain:.35});ph.connect(t).connect(mh),ph.start(),xh=$e.createOscillator(),xh.type="sawtooth",yh=Bn("gain",{gain:0}),Nd=$e.createStereoPanner?.(),xh.connect(Bn("lowpass",{frequency:900})).connect(yh),(Nd?yh.connect(Nd):yh).connect(qi),xh.start(),gl=$e.createBuffer(1,$e.sampleRate,$e.sampleRate);let e=gl.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;ng=Bn("bandpass",{frequency:1250,Q:14}),ig=Bn("bandpass",{frequency:2100,Q:18}),gh=Bn("gain",{gain:0}),fh().connect(ng).connect(gh),fh().connect(ig).connect(gh),gh.connect(qi),sg=Bn("gain",{gain:0}),fh().connect(Bn("highpass",{frequency:2600})).connect(sg).connect(qi),og=Bn("bandpass",{frequency:500,Q:.7}),rg=Bn("gain",{gain:0}),fh().connect(og).connect(rg).connect(qi),lg=Bn("bandpass",{frequency:2400,Q:.4}),ag=Bn("gain",{gain:0}),fh().connect(lg).connect(ag).connect(qi)}var I_=()=>({ac:$e,master:qi,noise:gl,silent:Fi.muted||!Fi.volume});function fe(n,t=.15,e=.08){if(!$e||Fi.muted)return;let i=$e.createOscillator(),s=Bn("gain",{gain:0});i.frequency.value=n,s.gain.setValueAtTime(e,$e.currentTime),s.gain.exponentialRampToValueAtTime(.001,$e.currentTime+t),i.connect(s).connect(qi),i.start(),i.stop($e.currentTime+t)}function P_(){if(!$e||Fi.muted)return;let n=$e.currentTime,t=$e.createBufferSource(),e=Bn("bandpass",{Q:1.3}),i=Bn("gain",{gain:0});t.buffer=gl,e.frequency.setValueAtTime(260,n),e.frequency.exponentialRampToValueAtTime(3200,n+.45),i.gain.setValueAtTime(.001,n),i.gain.exponentialRampToValueAtTime(.3,n+.08),i.gain.exponentialRampToValueAtTime(.001,n+.9),t.connect(e).connect(i).connect(qi),t.start(n),t.stop(n+.95)}function L_(n=1){if(!$e||Fi.muted)return;let t=$e.currentTime,e=$e.createBufferSource(),i=Bn("lowpass",{frequency:700+Math.random()*900}),s=Bn("gain",{gain:0});e.buffer=gl,e.playbackRate.value=.6+Math.random()*.5,s.gain.setValueAtTime(Math.min(.5,.16+n*.05),t),s.gain.exponentialRampToValueAtTime(.001,t+.22),e.connect(i).connect(s).connect(qi),e.start(t,Math.random()*.5),e.stop(t+.25)}function Fd(n,t=99,e=0,i=0,s=0){if(!$e)return;let r=$e.currentTime,{gear:o,rpm:a}=Zc(i*3.6);xh.frequency.setTargetAtTime((50+a*128+o*6)*vt(1+s/160,.75,1.3),r,.05),yh.gain.setTargetAtTime(n?.085*vt(1-t/38,0,1)**2:0,r,.06),Nd?.pan.setTargetAtTime(vt(e,-1,1)*.8,r,.06)}function D_(n,t){$e&&(lg.frequency.setTargetAtTime(n==="rain"?t?500:2600:420,$e.currentTime,.1),ag.gain.setTargetAtTime(n?(n==="rain"?.075:.12)*(t?.25:1):0,$e.currentTime,.15))}function kd(n,t=0,e=0,i=!1,s=!1,{gear:r,rpm:o,mass:a=1250,pull:l=1}=Zc(t*3.6)){if(!$e)return;n||Fd(!1);let c=$e.currentTime,h=(p,u,f=.04)=>p.setTargetAtTime(u,c,f),d=(34+o*132+r*5+(i?16:0))*vt((1250/a)**.3,.78,1.22);h(dh.frequency,d,.025),h(ph.frequency,d*.5,.025),h(mh.frequency,260+o*(420+620*l)),h(eg.gain,n?.026+o*.012+l*.024:0),h(ng.frequency,1150+e*250+Math.random()*120),h(ig.frequency,2e3+Math.random()*220),h(gh.gain,n?e*.5:0,.05),h(sg.gain,n&&s?.07:0,.02),h(og.frequency,400+t*10),h(rg.gain,n?i?.09:t*6e-4:0,.08)}var vh=[0,2,3,5,7,8,10],N_=[0,2,4,5,7,9,11],O_=[0,2,3,5,7,9,10],Bd={woods:{bpm:124,key:45,scale:vh,chords:[0,5,2,6],warm:1,swing:.04},desert:{bpm:118,key:43,scale:O_,chords:[0,0,3,6],warm:.8,swing:.1},highlands:{bpm:128,key:47,scale:vh,chords:[0,2,5,4],warm:1.15,swing:0},coast:{bpm:116,key:48,scale:N_,chords:[0,4,5,3],warm:1.2,swing:.08},city:{bpm:126,key:42,scale:vh,chords:[5,6,0,0],warm:.9,swing:0},blossom:{bpm:120,key:50,scale:N_,chords:[3,4,2,5],warm:1.1,swing:.05},volcano:{bpm:136,key:40,scale:vh,chords:[0,5,6,4],warm:.85,swing:0},moon:{bpm:112,key:45,scale:O_,chords:[0,4,3,6],warm:1.3,swing:0},jungle:{bpm:122,key:46,scale:vh,chords:[0,6,3,4],warm:1,swing:.12}},J3=n=>440*2**((n-69)/12);function ug(n,t,e){let i=(m,x)=>{let v=n.createGain();return v.gain.value=m,x&&v.connect(x),v},s=i(1,t),r=i(1,s),o=i(.9,s),a=n.createDelay(1),l=i(.32,a),c=i(.35,s);a.connect(l),a.connect(c);let h=(m,x,v,w,_,E,M,g=0,S=0,R=.006)=>{let A=n.createOscillator(),N=n.createBiquadFilter(),F=i(0);if(A.type=m,A.frequency.value=x,A.detune.value=S,N.type="lowpass",N.Q.value=1.2,N.frequency.automationRate="k-rate",N.frequency.setValueAtTime(E,v),N.frequency.exponentialRampToValueAtTime(Math.max(90,E*.35),v+w),F.gain.setValueAtTime(1e-4,v),F.gain.linearRampToValueAtTime(_,v+R),F.gain.setValueAtTime(_,v+Math.max(R,w*.55)),F.gain.exponentialRampToValueAtTime(1e-4,v+w),A.connect(N).connect(F).connect(M),g){let k=i(g,a);F.connect(k)}A.start(v),A.stop(v+w+.02)},d=(m,x,v,w,_)=>{let E=n.createBufferSource(),M=n.createBiquadFilter(),g=i(0);E.buffer=e,M.type=w,M.frequency.value=_,g.gain.setValueAtTime(v,m),g.gain.exponentialRampToValueAtTime(1e-4,m+x),E.connect(M).connect(g).connect(o),E.start(m,m*7.3%.5),E.stop(m+x+.02)},p=(m,x)=>{let v=n.createOscillator(),w=i(0);v.frequency.setValueAtTime(150,m),v.frequency.exponentialRampToValueAtTime(46,m+.11),w.gain.setValueAtTime(x,m),w.gain.exponentialRampToValueAtTime(1e-4,m+.24),v.connect(w).connect(o),v.start(m),v.stop(m+.26),r.gain.setValueAtTime(.5,m),r.gain.linearRampToValueAtTime(1,m+.2)},u=null,f="";function y(m){let x=nn(un("tune "+m)),v=()=>{let E=2+Math.floor(x()*4);return Array.from({length:16},(M,g)=>x()>(g%4===0?.85:g%2===0?.5:.14)?null:(E=vt(E+Math.floor(x()*5)-2,0,9),E))},[w,_]=[v(),v()];u=[w,w,_,w],f=m,u.picks=Array.from({length:16},()=>Math.floor(x()*4))}return{step(m,x,v,w,_){w!==f&&y(w);let E=Bd[v]||Bd.woods,M=60/E.bpm,g=m%16,S=Math.floor(m/16),R=E.chords[S%4];a.delayTime.setValueAtTime(M*.75,x),g%2&&(x+=E.swing*M/4);let A=(k,z=0)=>J3(E.key+12*z+E.scale[(k%7+7)%7]+12*Math.floor(k/7)),N=[0,2,4,5,7,9,11];if(g===0)for(let k of[0,2,4])for(let z of[-7,7])h("sawtooth",A(R+k,1),x,M*3.95,.022,620*E.warm+_*700,r,0,z,.12);(_>.1||g%2===0)&&h("square",A(R+[0,2,4,7][u.picks[g]],2),x,M*.3,_>.1?.024:.016,(900+_*1500)*E.warm,r,.5),_>.1&&(g%2===0&&h("sawtooth",A(R,g%8===6?1:0),x,M*.42,.1,340+_*260,r),d(x,g%4===2?.09:.03,g%4===2?.05:.022,"highpass",8200)),_>.3&&(g%4===0&&p(x,.42),g%8===4&&(d(x,.15,.12,"bandpass",1900),d(x,.06,.06,"highpass",4200)),S%4===3&&g>12&&d(x,.08,.04+(g-12)*.02,"bandpass",1500));let F=u[S%4][g];if(_>.6&&F!==null&&S%8<4+(_>.85?4:0)){let k=A(R+N[F%7]%7+(F>6?7:0),2);h("triangle",k,x,M*.85,.06,2600,s,.45),h("sawtooth",k,x,M*.7,.014,1900*E.warm,s,.3,6)}},beat:m=>60/(Bd[m]||Bd.woods).bpm/4}}var Jo={volume:vt(dt.get("music")??.5,0,1)},zd=null,Hd=null,xl=null,cg=0,yl=0,hg={place:"woods",seed:"",heat:0,muffled:!1};function fg(n){Jo.volume=vt(n,0,1),dt.set("music",Jo.volume),Hd&&(Hd.gain.value=Jo.volume*1.1)}function U_(n,t,e,i){let{ac:s,master:r,noise:o,silent:a}=I_();if(s){if(zd||(xl=s.createBiquadFilter(),xl.type="lowpass",xl.frequency.value=12e3,Hd=s.createGain(),xl.connect(Hd).connect(r),zd=ug(s,xl,o),fg(Jo.volume)),hg.muffled!==i&&xl.frequency.setTargetAtTime(i?480:12e3,s.currentTime,.12),hg.place!==n&&(cg=Math.ceil(cg/16)*16),hg={place:n,seed:t,heat:e,muffled:i},a||!Jo.volume||document.hidden||s.state!=="running"){yl=0;return}for(yl<s.currentTime&&(yl=s.currentTime+.05);yl<s.currentTime+.2;)zd.step(cg++,yl,n,t,e),yl+=zd.beat(n)}}function F_(n){let t=dt.get("learned2")||{},e=(o,a,l)=>o?{start:a?"Hold Drift just before GO":"Tap Gas just before GO",brake:"Hold Brake before a sharp bend",drift:"Tap Drift while you steer",release:"Let go to boost",nitro:"Tap Nitro to boost"}:{start:`Press ${Fn("gas").join(" or ")} just before GO`,brake:`Hold ${Fn("brake").join(" or ")} to brake before a sharp bend`,drift:`Tap ${Fn("drift")[0]}${l?` or ${Fn("brake").at(-1)}`:""} while you steer to drift`,release:"Let go to boost",nitro:`Press ${Fn("nitro")[0]} to use nitro`},i=e(n,n,!0),s="",r=o=>{o!==s&&(s=o,I("#tip").textContent=o?i[o]:"",I("#tip").classList.toggle("go",o==="release"))};return{update({counting:o,bend:a,fast:l,speed:c,drifting:h,ready:d,nitro:p}){r(o?!t.start&&"start"||"":h&&d?"release":!t.nitro&&p&&!h?"nitro":!t.brake&&a&&l?"brake":!t.drift&&a&&c>25?"drift":"")},words(o,a,l){i=e(o,a,l),s=""},learn(o){t[o]||(t[o]=!0,dt.set("learned2",t))},hide:()=>r("")}}var Ko=[{title:"Speed up",keys:()=>`Hold ${Fn("gas").join(" or ")} to accelerate.`,touch:"Hold Gas to accelerate.",pad:"Hold the right trigger to accelerate.",auto:"Your car accelerates by itself. Just steer.",need:n=>n.speed>24},{title:"Steer",keys:()=>`Steer left with ${Fn("left").join(" or ")} and right with ${Fn("right").join(" or ")}. Try both.`,touch:"Slide your thumb on the arrows, left and right. Try both.",pad:"Push the left stick left and right. Try both.",need:(n,t)=>t.left>.4&&t.right>.4},{title:"Brake",keys:()=>`Your car is heavy, so slow down before a sharp bend, not in it. Hold ${Fn("brake").join(" or ")} now.`,touch:"Your car is heavy, so slow down before a sharp bend, not in it. Hold Brake now.",pad:"Your car is heavy, so slow down before a sharp bend, not in it. Hold the left trigger now.",need:(n,t)=>t.brake>.5},{title:"Drift",keys:()=>`Steer and hold ${Fn("drift")[0]}. The back of the car slides out.`,touch:"Steer and hold Drift. The back of the car slides out.",pad:"Steer and hold X. The back of the car slides out.",help:()=>`Go faster than ${_r(80)} first, and keep steering the same way.`,need:(n,t)=>t.drift>.5},{title:"Drift boost",all:"Drift until your smoke turns blue, then let go of the steering for a boost.",help:"Keep steering into the slide for a full second before you let go.",need:(n,t)=>t.boost>0},{title:"Nitro",keys:()=>`Drifting fills the nitro bar. It is full now: press ${Fn("nitro")[0]}.`,touch:"Drifting fills the nitro bar. It is full now: tap Nitro.",pad:"Drifting fills the nitro bar. It is full now: press LB or RB.",begin:n=>{n.nitro=1},need:(n,t)=>t.nitro>0},{title:"Back on track",keys:()=>`Stuck or facing the wrong way? Press ${Fn("reset")[0]}. Try it now.`,touch:"Stuck or facing the wrong way? Tap \u21BA. Try it now.",pad:"Stuck or facing the wrong way? Press Y. Try it now.",need:(n,t)=>t.reset>0}],K3=14,j3=1.3;function k_({done:n,over:t}){let e=-1,i=null,s=0,r="",o=l=>{let c=Ko[e],h=c.all||l.auto&&c.auto||c[l.pad?"pad":l.touch?"touch":"keys"];return typeof h=="function"?h():h},a=l=>{e++,i={left:0,right:0,brake:0,drift:0,boost:0,nitro:0,reset:0,secs:0},Ko[e]?.begin?.(l)};return{get at(){return e},steps:Ko.length,did(l){i&&i[l]++},update(l,c,h,d){if(e<0&&a(h),e>=Ko.length)return;if(s>0)if((s-=l)<=0){if(a(h),e>=Ko.length)return t()}else return;i.secs+=l,c.steer>.3&&(i.left+=l),c.steer<-.3&&(i.right+=l),c.drifting&&(i.drift+=l),c.braking&&(i.brake+=l);let p=Ko[e],u=p.need(c,i)&&i.secs>1.2,f=u?"Nice!":o(d)+(p.help&&i.secs>K3?" "+(p.help.call?p.help():p.help):"");f!==r&&(r=f,I("#lesson").className=u?"good":"",I("#lessonStep").textContent=`${e+1} of ${Ko.length}: ${p.title}`,I("#lessonText").textContent=f),u&&(s=j3,n(e))}}}var Q3=8,B_=Object.keys(De).slice(0,9),z_=[["#buildDay",""],["#buildNight","z"],["#buildStorm","s"]],tR={ramp:"#ff8a3d",tunnel:"#9fb0d0",patch:"#c08a55"};function dg(n,t,{wide:e=5,extras:i=!0,room:s=16}={}){let r=n.getContext("2d"),o=n.width,a=n.height,l=[{x:0,y:0,z:i?0:40},{x:0,y:0,z:70},...ad(t).out],c=l.map(_=>_.x),h=l.map(_=>_.z),d=Math.min(...c),p=Math.max(...c),u=Math.min(...h),f=Math.max(...h),y=Math.min((o-s*2)/Math.max(p-d,1),(a-s*2)/Math.max(f-u,1),i?.5:.2),m=_=>o/2-(_.x-(d+p)/2)*y,x=_=>a/2-(_.z-(u+f)/2)*y,v=(_,E,M,g)=>{r.lineWidth=M,r.strokeStyle=g,r.beginPath(),r.moveTo(m(l[_]),x(l[_]));for(let S=_;S<E;S++){let[R,A,N,F]=[l[Math.max(0,S-1)],l[S],l[S+1],l[Math.min(l.length-1,S+2)]];r.bezierCurveTo(m(A)+(m(N)-m(R))/6,x(A)+(x(N)-x(R))/6,m(N)-(m(F)-m(A))/6,x(N)-(x(F)-x(A))/6,m(N),x(N))}r.stroke()};r.clearRect(0,0,o,a),r.lineJoin=r.lineCap="round";let w=l.length-1;v(0,w,e+6,"rgba(8,11,20,.8)"),v(0,w,e,"#ffffff"),i&&([...t].forEach((_,E)=>{let M=tR[fs[_].has];M&&v(1+E*3,4+E*3,e,M)}),t.length&&v(w-3,w,e,"#ffd21f"),r.fillStyle="#5ad27a",r.beginPath(),r.arc(m(l[0]),x(l[0]),e+1,0,7),r.fill())}function H_({race:n,best:t}){let e=String(dt.get("draft")||"").split("."),i=[...e[2]||""].filter((h,d,p)=>fs[h]&&!tl(p.slice(0,d),h)),s=Math.min(8,Math.max(0,Math.floor(+e[0])||0)),r=["s","z"].includes(e[1])?e[1]:"",o=()=>(dt.get("made")||[]).filter(h=>typeof h=="string"&&As(h)),a=Object.entries(fs).map(([h,d])=>{let p=document.createElement("button"),u=document.createElement("span"),f;return d.icon?(f=document.createElement("i"),f.textContent=d.icon):(f=document.createElement("canvas"),f.width=f.height=64,dg(f,h,{wide:7,extras:!1,room:9})),f.ariaHidden="true",u.textContent=d.name,p.type="button",p.append(f,u),p.onclick=()=>{let y=tl(i,h);if(y){I("#buildInfo").textContent=y;return}i.push(h),l()},[h,p]});I("#pieceList").replaceChildren(...a.map(([,h])=>h)),I("#buildPlace").append(...B_.map((h,d)=>new Option(`${De[h].emoji} ${De[h].label}`,d)));function l(){dt.set("draft",`${s}.${r}.${i.join("")}`),I("#buildPlace").value=s;for(let[u,f]of z_)I(u).ariaPressed=String(f===r);dg(I("#buildMap"),i.join(""));let h=Cy-i.length,d=(i.length*186+230)/1e3;I("#buildMap").ariaLabel=i.length?`Map of your track: ${i.map(u=>fs[u].name.toLowerCase()).join(", ")}`:"Map of your track, still empty",I("#buildInfo").textContent=h>0?`${i.length?"":"Start with any piece. "}${h} more piece${h===1?"":"s"} and you can race it.`:`${ps(Yc(s,r,i)).name}: ${ts(d)}, ${i.length} of ${e0} pieces.`;for(let[u,f]of a)f.ariaDisabled=String(!!tl(i,u));I("#buildGo").disabled=h>0,I("#buildUndo").disabled=I("#buildClear").disabled=!i.length;let p=o();I("#madeHead").hidden=I("#madeNote").hidden=!p.length,I("#madeList").replaceChildren(...p.map(u=>{let{pieces:f}=As(u),y=ps(u),m=document.createElement("button"),x=document.createElement("canvas"),v=document.createElement("span"),w=document.createElement("small");return x.width=x.height=96,x.ariaHidden="true",dg(x,f,{wide:4,room:10}),v.textContent=`${De[y.place].emoji} ${y.name}`,w.textContent=t(u)||"Not finished yet",m.type="button",m.className="trackpick",m.append(x,v," ",w),m.onclick=()=>{c(u),I("#buildGo").focus()},m}))}function c(h){let d=As(h);d&&(s=d.place,r=d.sky,i=[...d.pieces],l())}I("#buildPlace").onchange=h=>{s=+h.target.value,l()};for(let[h,d]of z_)I(h).onclick=()=>{r=d,l()};return I("#buildUndo").onclick=()=>{i.pop(),l(),i.length||a[0][1].focus()},I("#buildClear").onclick=()=>{i=[],l(),a[0][1].focus()},I("#buildLuck").onclick=()=>{i=ld(),s=Math.floor(Math.random()*B_.length),l()},I("#buildGo").onclick=()=>n(Yc(s,r,i)),{refresh:l,edit:c,offer(h){h.querySelector("optgroup")?.remove();let d=o();if(!d.length)return;let p=document.createElement("optgroup");p.label="Built tracks",h.append(p),p.append(...d.map(u=>{let f=ps(u);return new Option(`${De[f.place].emoji} ${f.name}${f.storm?", storm":f.night?", night":""}`,u)}))},remember(h){As(h)&&dt.set("made",[h,...o().filter(d=>d!==h)].slice(0,Q3))}}}var jo=[1,3],eR=1.3,nR=1.65,iR=.965,sR=[1,1.012,1.03];function G_(n,t){let e=Math.max(...n.map(s=>s.ease)),i={round:0,first:Math.min(nR,Math.max(eR,(t||1.1)*e*1.02)),bag:[],id:""};return pg(i)}function pg(n){n.bag.length||(n.bag=Ln.map((i,s)=>s+1).sort(()=>Math.random()-.5)),n.round++,n.cut=n.over=0,n.won=!1;let t=n.bag.pop(),e=(i,s)=>n.round>=i&&Math.random()<s;return n.id=`tour-${t}${e(3,.5)?"m":""}${e(6,.4)?"s":e(4,.4)?"n":""}`,n}function V_(n,t){let e=[...sR].sort(()=>Math.random()-.5),i=n.first*iR**(n.round-1);t.forEach((s,r)=>{s.out=0,s.form=s.ease/(i*e[r])})}var W_=n=>jo.includes(n),Gd=(n,t)=>jo.map(e=>n.cps[e]).find(e=>e>t)??n.finish,_h=n=>jo.length+2-n.cut;function $_(n,t,e,i){let s=n.cut<jo.length?t.cps[jo[n.cut]]:t.finish,r=i.filter(l=>!l.out),o=r.filter(l=>l.i<s);if(e<s)return o.length?null:"you";if(o.length>1)return null;n.cut++;let a=o[0]||r.sort((l,c)=>l.i-c.i)[0];return a.out=.001,a}function X_(n){let t=null;return{show(e){t||(t=jo.map(()=>{let i=Qa(io("LAST CAR OUT",le*1.5,1.5,"#c0281f"));return i.material.color.setScalar(1.25),n.add(i),i})),t.forEach((i,s)=>{let{pos:r,y:o,t:a}=e.S[e.cps[jo[s]]];i.position.set(r.x-a.x*.2,o+6.55,r.z-a.z*.2),i.rotation.y=Math.atan2(-a.x,-a.z),i.visible=!0})},hide(){for(let e of t||[])e.visible=!1}}}var rR=2,mg=2,oR=45,aR=5,lR=n=>1.54*.885**(n-1);function q_(){let n={stage:0,left:aR,metres:0,out:0,id:"",bag:[]};return gg(n),n}function gg(n){n.bag.length||(n.bag=Ln.map((e,i)=>i+1).sort(()=>Math.random()-.5)),n.stage++;let t=n.bag.pop();n.id=`tour-${t}${n.stage>3&&Math.random()<.5?"m":""}${n.stage>5&&Math.random()<.5?"s":n.stage>2&&Math.random()<.4?"n":""}`}function xg(n,t,e,i){let s=[t.start,...t.cps,t.finish];return(e.times[s[i+1]]-e.times[s[i]])/e.ease*lR(n.stage)}function Vd(n,t){n.left=Math.min(oR,Math.max(0,n.left)+t),n.out=0}var Wd=(n,t,e)=>(n.metres+Math.max(0,Math.min(e,t.finish)-t.start)*rR)/1e3,Y_=[330,190,75],Z_=.8;var cR=["Red","Blue","White","Lime"],hR=[5,3,2,1];function J_(n,t){let e=cR.slice(0,n),i=Ln.map((r,o)=>`tour-${o+1}`),s=[];for(;s.length<t;)s.push(i.splice(Math.floor(Math.random()*i.length),1)[0]);return{seats:e,tracks:s,race:0,order:[...e],turn:0,runs:[],points:Object.fromEntries(e.map(r=>[r,0]))}}var Mh=n=>n.tracks[n.race],_l=n=>n.order[n.turn],vl=n=>[...n.runs].sort((t,e)=>(t.time??1e9)-(e.time??1e9)),bh=n=>vl(n).find(t=>t.time!==null)||null;function K_(n,t){return n.runs.push({seat:_l(n),...t}),n.turn++,n.turn<n.order.length?!1:(vl(n).forEach((e,i)=>{e.got=e.time===null?0:hR[i],n.points[e.seat]+=e.got}),!0)}var yg=n=>n.race===n.tracks.length-1&&n.turn>=n.order.length;function j_(n){n.order=$d(n).map(t=>t.seat),n.race++,n.turn=0,n.runs=[]}var $d=n=>n.seats.map(t=>({seat:t,points:n.points[t]})).sort((t,e)=>e.points-t.points||vl(n).findIndex(i=>i.seat===t.seat)-vl(n).findIndex(i=>i.seat===e.seat));var Q_=null;function tM(n,t){let e={},i="",s=0;return function(o=performance.now()){let a=Q_=[...navigator.getGamepads?.()||[]].find(Boolean)||null;if(!a)return!1;let l=y=>(a.buttons[y]?.value||0)>.3,c=a.axes[0]||0,h={gas:l(7)||l(0),brake:l(6)||l(1),drift:l(2),left:l(14),right:l(15),axis:Math.abs(c)<.14?0:-Math.sign(c)*Math.min(1,(Math.abs(c)-.14)/.72)**1.25};h.axis!==(e.axis||0)&&(n.axis=h.axis,e.axis=h.axis),delete h.axis;for(let y in h)h[y]!==!!e[y]&&(n[y]=h[y],e[y]=h[y]);for(let[y,m]of[["ok",0],["back",1],["reset",3],["nitro",4],["nitro",5],["pause",9]])l(m)&&!e[m]&&t(y),e[m]=l(m);let d=a.axes[0]||0,p=a.axes[1]||0,u=Math.max(Math.abs(d),Math.abs(p))>.6,f=l(12)?"up":l(13)?"down":l(14)?"left":l(15)?"right":u?Math.abs(p)>=Math.abs(d)?p<0?"up":"down":d<0?"left":"right":"";return f&&(f!==i||o>s)&&(s=o+(f===i?130:380),t(f)),i=f,!0}}function eM(n,t){let e=Math.min(1,n);try{Q_?.vibrationActuator?.playEffect?.("dual-rumble",{duration:t,strongMagnitude:e,weakMagnitude:e*.6})?.catch?.(()=>{})}catch{}}var uR="button, a[href], select, input, textarea";function vg(n,t){let e=[...n.querySelectorAll(uR)].filter(o=>!o.disabled&&o.offsetParent),i=document.activeElement;if(!e.length)return;let s=t==="left"?-1:t==="right"?1:0;if(s&&i.tagName==="SELECT"&&e.includes(i)){let o=i.selectedIndex+s;o>=0&&o<i.options.length&&(i.selectedIndex=o,i.dispatchEvent(new Event("change",{bubbles:!0})));return}if(s&&i.type==="range"&&e.includes(i)){s>0?i.stepUp():i.stepDown();for(let o of["input","change"])i.dispatchEvent(new Event(o,{bubbles:!0}));return}let r=null;if(!e.includes(i))r=e.find(o=>o.classList.contains("primary"))||e[0];else{let o=i.getBoundingClientRect(),a=o.left+o.width/2,l=o.top+o.height/2,c=1e9;for(let h of e){if(h===i)continue;let d=h.getBoundingClientRect(),p=d.left+d.width/2-a,u=d.top+d.height/2-l,f=t==="up"?o.top-d.bottom:t==="down"?d.top-o.bottom:t==="left"?o.left-d.right:d.left-o.right;if(f<-4)continue;let y=s?Math.max(0,Math.abs(u)-(o.height+d.height)/2)*3+Math.abs(u)*.2:Math.max(0,d.left-o.right,o.left-d.right)+Math.abs(p)*.2;f+y<c&&(c=f+y,r=h)}}if(r)r.focus({preventScroll:!0}),r.scrollIntoView({block:"nearest"});else if(!s)for(let o of[n,n.firstElementChild])o.scrollBy(0,t==="up"?-160:160)}var Ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ns=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},fR=new Co(-1,1,1,-1,0,1),_g=class extends Se{constructor(){super(),this.setAttribute("position",new Zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Zt([0,2,0,0,2,0],2))}},dR=new _g,ao=class{constructor(t){this._mesh=new Kt(dR,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,fR)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var Xd=class extends ns{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof ii?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=xr.clone(t.uniforms),this.material=new ii({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ao(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Sh=class extends ns{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},qd=class extends ns{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var Yd=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let i=t.getSize(new Et);this._width=i.width,this._height=i.height,e=new Rn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Jn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xd(Ml),this.copyPass.material.blending=dr,this.timer=new Rc}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),i=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Sh!==void 0&&(o instanceof Sh?i=!0:o instanceof qd&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new Et);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Zd=class extends ns{constructor(t,e,i=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Rt}render(t,e,i){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var nM={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Rt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var bl=class n extends ns{constructor(t,e=1,i,s){super(),this.strength=e,this.radius=i,this.threshold=s,this.resolution=t!==void 0?new Et(t.x,t.y):new Et(256,256),this.clearColor=new Rt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Rn(r,o,{type:Jn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Rn(r,o,{type:Jn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let p=new Rn(r,o,{type:Jn,depthBuffer:!1});p.texture.name="UnrealBloomPass.v"+h,p.texture.generateMipmaps=!1,this.renderTargetsVertical.push(p),r=Math.round(r/2),o=Math.round(o/2)}let a=nM;this.highPassUniforms=xr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ii({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Et(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1),new $(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xr.clone(Ml.uniforms),this.blendMaterial=new ii({uniforms:this.copyUniforms,vertexShader:Ml.vertexShader,fragmentShader:Ml.fragmentShader,premultipliedAlpha:!0,blending:Zn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Rt,this._oldClearAlpha=1,this._basic=new we,this._fsQuad=new ao(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Et(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(t,e,i,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=n.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],i=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new ii({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Et(.5,.5)},direction:{value:new Et(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new ii({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};bl.BlurDirectionX=new Et(1,0);bl.BlurDirectionY=new Et(0,1);var wh={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Jd=class extends ns{constructor(){super(),this.isOutputPass=!0,this.uniforms=xr.clone(wh.uniforms),this.material=new Va({name:wh.name,uniforms:this.uniforms,vertexShader:wh.vertexShader,fragmentShader:wh.fragmentShader}),this._fsQuad=new ao(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ue.getTransfer(this._outputColorSpace)===je&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ic?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Lc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Nc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Dc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Mg=[["high",1.75],["high",1.25],["medium",1.25],["medium",1],["low",1],["low",.8],["low",.65]],iM=n=>Mg.filter(([t,e],i)=>!i||Mg[i-1][0]!==t||Math.min(n,Mg[i-1][1])!==Math.min(n,e));function sM(n,t,e){let i=t,s=t,r=0,o=0,a=!1,l=c=>(a=!0,i=c,e(n[i],!0),!0);return{get at(){return i},report(c){if(a)return!1;if(r){if(c>=r*1.08)o=0,s=i;else if(++o===2&&c>=24)return l(s)}return r=0,c>=35?(o=0,s=i,!1):i===n.length-1?l(o&&c>=24?s:i):(r=c,i=Math.min(n.length-1,i+(c<20?2:1)),e(n[i],!1),!0)}}}var Kd={low:{sharp:1,shadowSize:1024,detail:!1,shadows:!1,glow:!1,particles:!1},medium:{sharp:1.25,shadowSize:1024,detail:!0,shadows:!0,glow:!1,particles:!0},high:{sharp:1.75,shadowSize:1024,detail:!0,shadows:!0,glow:!0,particles:!0}},Qo=["shadows","glow","shake","particles"];function rM(){let n=navigator.hardwareConcurrency||4,t=navigator.deviceMemory||8;return n<=2||t<=2?"low":matchMedia("(pointer: coarse)").matches||n<=4||t<=4?"medium":"high"}function oM({renderer:n,scene:t,camera:e,sun:i}){let s=!matchMedia("(prefers-reduced-motion: reduce)").matches,r=_=>({level:_,...Kd[_],shake:s}),o=dt.get("gfx"),a=o&&Kd[o.level]&&Qo.every(_=>typeof o[_]=="boolean"),l=!!a,c=a?{...r(o.level),...Object.fromEntries(Qo.map(_=>[_,o[_]]))}:r(rM()),h=null,d=()=>Math.floor(Date.now()/864e5),p=7,u=null;function f(){let _=iM(devicePixelRatio||1),E=dt.get("autogfx"),M=E&&d()-E.day<p?_.findIndex(([R,A])=>R===E.level&&A===E.sharp):-1,g=M>=0?M:_.findIndex(R=>R[0]===rM()),S=([R,A])=>Object.assign(c,r(R),{sharp:A});S(_[g]),u=M>=0&&E.settled?null:sM(_,g,(R,A)=>{S(R),dt.set("autogfx",{level:R[0],sharp:R[1],settled:A,day:d()}),v()})}a||f();let y=null,m=null;function x(){y=new Yd(n,new Rn(1,1,{type:Jn,samples:4}));let _=new bl(new Et(256,256),.55,.4,1.75),E=_.materialHighPassFilter;E.fragmentShader=E.fragmentShader.replace("luminance( texel.xyz )","max( max( texel.r, texel.g ), texel.b )"),E.fragmentShader=E.fragmentShader.replace("mix( outputColor, texel, alpha )","mix( outputColor, min( texel, vec4( 2.2 ) ), alpha )"),y.addPass(new Zd(t,e)),y.addPass(_),y.addPass(new Jd)}function v(){let _=Math.min(devicePixelRatio||1,c.sharp);n.setPixelRatio(_),n.setSize(innerWidth,innerHeight,!1),e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),i.castShadow=c.shadows,i.shadow.mapSize.x!==c.shadowSize&&(i.shadow.mapSize.set(c.shadowSize,c.shadowSize),i.shadow.map?.dispose(),i.shadow.map=null),c.glow&&!y&&x(),y&&(y.setPixelRatio(_),y.setSize(innerWidth,innerHeight)),document.body.classList.toggle("frosted",c.detail),h?.(c)}addEventListener("resize",v),v();let w=()=>{l=!0,dt.set("gfx",Object.fromEntries(["level",...Qo].map(_=>[_,c[_]])))};return{settings:c,watch(_){h=_,_(c)},get chosen(){return l},get match(){return Qo.every(_=>_==="shake"||c[_]===Kd[c.level][_])?c.level:""},pick(_){Object.assign(c,Kd[_],{level:_}),w(),v()},toggle(_,E){c[_]=E,w(),v()},automatic(){l=!1,dt.set("gfx",null),dt.set("autogfx",null),f(),v()},report(_){return!l&&!!u?.report(_)},reflections(_){let E=new So,[M,g,S]=_.sky.map(ot=>new Rt(ot)),R=new Rt(_.ground),A=new Rt,N=new In(20,32,24),F=N.attributes.position,k=[];for(let ot=0;ot<F.count;ot++){let P=F.getY(ot)/20;P<0?A.copy(R).multiplyScalar(.45):P<.25?A.lerpColors(S,g,P*4):A.lerpColors(g,M,Math.min(1,(P-.25)*2)),k.push(A.r,A.g,A.b)}N.setAttribute("color",new Zt(k,3)),E.add(new Kt(N,new we({vertexColors:!0,side:Pn})));let z=(ot,P)=>new we({color:new Rt(ot).multiplyScalar(P)}),Y=new Kt(new In(2.6,12,8),z(_.sun,6));Y.position.set(8,6,16),E.add(Y);for(let ot of[-12,12]){let P=new Kt(new Cn(.5,1.6,22),z(16777215,2));P.position.set(ot,9,0),E.add(P)}let it=new Ja(n),j=it.fromScene(E,.02);return it.dispose(),E.traverse(ot=>{ot.geometry?.dispose(),ot.material?.dispose()}),m?.dispose(),m=j,m.texture},render(){c.glow?y.render():n.render(t,e)}}}var Ti={top:57,driftFrom:20,longDrift:1,fill:.3,railHit:[.7,.07],railMost:.62,railDrag:6,railSpeed:17},bg={roll:[80,9],pitch:[92,9.5],heave:[170,12]},Fr;try{Fr=new id({canvas:I("#game"),antialias:!0})}catch(n){throw I("#nogl").hidden=!1,n}Fr.shadowMap.enabled=!0;Fr.shadowMap.type=Io;Fr.toneMapping=Lo;Fr.toneMappingExposure=1;vr.anisotropy=Fr.capabilities.getMaxAnisotropy();var Mn=new So,Ne=new _i(62,1,.5,1600),Lg=new bc(14478591,5591103,2.3);Mn.add(Lg);Mn.add(new Ac(16765600,.35));var xs=new Tc(16763024,3.3);Object.assign(xs.shadow.camera,{left:-40,right:40,top:40,bottom:-40,near:10,far:220});xs.shadow.bias=-4e-4;xs.shadow.normalBias=.03;xs.shadow.radius=1.5;Mn.add(xs,xs.target);var _n=oM({renderer:Fr,scene:Mn,camera:Ne,sun:xs}),zn=matchMedia("(prefers-reduced-motion: reduce)").matches,MM=C_(I("#map")),mR=$y(I("#tach")),Vn=Ei[dt.get("car")]&&O0(dt.get("car"))?dt.get("car"):"Comet",oi=js(16777215,!1,Vn);oi.rotation.order="YXZ";var bM=js(16777215,!0);Mn.add(oi,bM);var de=Lv(Mn),rn=R_(Mn,Ne),Gn={White:15659509,Blue:3112182,Red:15025467,Green:3129201,Black:2764600,Orange:16747039,Purple:9063423,Teal:1557426,Gold:14723374,Silver:10135480,Pink:16736168,Lime:10804779,Navy:2307455},Ph={White:"#f4f7ff",Blue:"#4d9bff",Red:"#ff5f57",Green:"#3fe08a",Black:"#a9b2c8",Orange:"#ff9f45",Purple:"#b088ff",Teal:"#3fe5d4",Gold:"#ffd45e",Silver:"#cfd9e8",Pink:"#ff8cc4",Lime:"#c2f04e"},Dg=n=>Ns.find(t=>t.prize===n),xp=n=>!Dg(n)||qo()[Dg(n).name]===1,ir=Gn[dt.get("paint")]&&xp(dt.get("paint"))?dt.get("paint"):"White",SM=()=>hh().filter(n=>n.won).length,gR=n=>SM()>=oo[n].need,Rl=oo[dt.get("pattern")]&&gR(dt.get("pattern"))?dt.get("pattern"):"Plain",Lh=Gn[dt.get("second")]&&xp(dt.get("second"))?dt.get("second"):"Blue",Nr=(n=Gn[ir],t=Rl,e=Gn[Lh])=>th(oi,n,t,e);Nr();var Ge={gas:!1,brake:!1,left:!1,right:!1,drift:!1,axis:0},Ng=1/3,di=matchMedia("(pointer: coarse)").matches,Or=F_(di),Og=n=>{di&&!zn&&navigator.vibrate?.(n)},rs=dt.get("auto")??di,sp=!!dt.get("night"),rp=dt.get("weather")!==!1,Sg=()=>G.roam?G.weather.kind:G.biome.storm,op=dt.get("matched")??!0,Il=dt.get("help")??!0,nr=dt.get("brakeDrift")??!1,os=q0(location.hash),G=null,Ut="menu",Fh={boosts:0,crashes:0},b,Ur,er,is,Me=0,ke=0,ri=0,Ir=0,Ug=0,fi=0,Sl=null,ap=new $,Hn={roll:0,rollV:0,pitch:0,pitchV:0,y:0,yV:0},wl=0,Ah=0,Rh=0,ep=0,Ch=0,wg=0,aM=0,Rr=0,Ih=0,Cl=0,Dh=0,Eg=0,Tg=!1,lp=!1,lM=0,Vt=null,na=null,Lr=new Map,xR=ov(Mn,Ne,I("#tags")),Os=null,se=null,Dr=new Map,he=null,ve=null,cp=X_(Mn),Fe=null,wM=()=>!!(Vt||Os||se||Fe),Nh=()=>wM()?[]:de,ia=()=>Vt?[...Vt.peers.values()].filter(n=>n.p&&n.k===G.id):[],Fg=0,dn=(n,t=1.4)=>{I("#msg").textContent=n,Ug=t},sa=n=>"best5."+n;o_();var EM=[-1.05,1.05],Xg=(n=!!G.night)=>{for(let t of de)dd(t.car,n&&!G.roam);for(let t of Lr.values())dd(t,n)};function yp(n){let t=n.startsWith("roam")&&sp;if(G?.id===n&&!!G.night===t)return;G=n.startsWith("roam")?sv(Mn,G,n,i=>rn.air(i),de,t):Vy(Mn,n,G),rn.air(cd[G.biome.storm]||G.biome.air),G.roam&&(G.weather.on=rp),G.roam||Ov(de,G);for(let i of de)i.car.visible=!G.roam&&!Vt&&!se,i.car.scale.setScalar(1);document.body.classList.toggle("roam",!!G.roam),MM.load(G),xs.color.set(G.biome.light),Lg.color.set(G.biome.fill[0]),Lg.groundColor.set(G.biome.fill[1]),xs.intensity=3.3*(G.biome.dim||1);let e=na=_n.reflections(G.biome);for(let i of Lr.values())wp(i,e);for(let i of[oi,...de.map(s=>s.car)])for(let s of i.userData.shiny)s.envMap=e,s.envMapIntensity=.95,s.needsUpdate=!0;ko.envMap=e,ko.needsUpdate=!0,G.wet&&(G.wet.envMap=e,G.wet.envMapIntensity=.8),TM(_n.settings),Xg()}function TM({detail:n}){G&&(G.extra.visible=n);for(let t of[oi,...de.map(e=>e.car)])t.userData.skin.clearcoat=n?1:0}_n.watch(TM);function uo(n){let t=G.S[n];b={x:t.pos.x,y:t.y,z:t.pos.z,h:Math.atan2(t.t.x,t.t.z),vx:0,vz:0,vy:0,i:n,air:!1,airTime:0,boost:0,hurt:0,wrong:0,draft:0,nitro:0,charge:0,drifting:!1,latch:0,loose:0,kick:0,tap:0,scrape:0,punch:0,rub:0,latG:0,longG:0,...Iv(Ei[Vn])};for(let e in Hn)Hn[e]=0;Dh=0,ap.set(b.x-t.t.x*9,b.y+4.2,b.z-t.t.z*9),Rr=b.h,Ih=0,wl=b.y,Ah=Rh=ep=Ch=0}var Pe=null,zh=Wv(Mn),ki=null;function yR(){let n=!Fe&&os?.id===G.id?os.ghost:null,t=Object.keys(Ei)[n?.car],e=Object.keys(Gn)[n?.paint];ki&&(Mn.remove(ki.car),ki=null);let i=t&&e&&I0(n.run,os.time,G);i&&(ki={path:i,colour:e,car:js(Gn[e],!0,t)},Mn.add(ki.car))}function xn(n){Ud(),yp(n),Xg(),Pe&&n!==Td(Pe)&&(Pe=null),n.startsWith("made-")&&!Pe&&Tp.remember(n),se&&n!==Mh(se)&&Kg(),he&&n!==he.id&&(he=null),ve&&n!==ve.id&&(ve=null),Fe&&(Fe=n===Fe.id?$0(n):null),n!==He.map&&ix();for(let t of de)t.form=Pe?kv(Pe,t):1;!Pe&&!he&&!ve&&!G.roam&&op&&Uv(de,dt.get("pace")??1.2,dt.get(sa(n))?.time),zh.hide(),yR(),Ol(),Hg++,AM(n==="lesson"),is=G.roam||he||ve||Fe?null:se?bh(se):dt.get(sa(n)),Fh={boosts:0,crashes:0},I("#split").textContent="",Ur=[],_p=[],Yg=[],er=[],Me=0,ke=G.roam||Os||he?.stage>1?0:3,ri=0,Ir=G.start,Sl=null,fi=0,uo(G.roam?0:G.start-3),rn.clear(),G.roam||Sd(de,G,0),Gh(),Ai=0;for(let t of de)G.roam||(t.car.visible=!wM()),t.ahead=!1;Ut="race",Xe(null),I("#where").textContent=G.roam?"":(Pe?`Race ${Pe.race+1} of ${$o(Pe).tracks.length}: `:ve?`Round ${ve.round}: `:Fe?"Drift run: ":se?`${_l(se)}'s turn: `:"")+G.name+Vh(G),G.roam?(G.moved(),dn("Find the gold wheels",2.2)):he?.stage>1?dn(`Stage ${he.stage}`,1.6):Os||dn("3",1),he&&CR(),ve?(V_(ve,de),cp.show(G)):cp.hide(),fe(440)}function AM(n){document.body.classList.toggle("lesson",n),Os=n?k_({done:()=>{fe(660,.12),fe(880,.25)},over:()=>{dt.set("lesson",!0),fo(),Xe("taught")}}):null}function vR(){let n=Math.hypot(b.vx,b.vz),{nitro:t}=b;uo(G.start),Object.assign(b,{vx:Math.sin(b.h)*n,vz:Math.cos(b.h)*n,nitro:t}),ri=0,Ir=G.start,Ur=[],_p=[],Me=0,dn("Round again",1)}function qg(n,t,e){let{nitro:i}=b;uo(0),Object.assign(b,{x:n,z:t,h:e,nitro:i}),Rr=e,ap.set(n-Math.sin(e)*9,4.2,t-Math.cos(e)*9),G.moved(),rn.clear()}function vp(){let{nitro:n,x:t,z:e}=b;if(kM(),G.roam){let i=G.nearestRoad(t,e);qg(i.x,i.z,i.h)}else uo(Ir);b.nitro=n,Os?.did("reset"),fe(220),dn(G.roam?"Back on the road":"Back to checkpoint")}var ms=(n,t="")=>{b.boost=Math.max(b.boost,n),b.punch=1,t&&dn(t,.9),cM[t]&&We(cM[t]),P_()},cM={"NEAR MISS":"near",SLINGSHOT:"slings",NITRO:"nitro","PERFECT START":"starts",BOOST:"boosts","SUPER BOOST":"boosts","MEGA BOOST":"boosts"};function Hh(){if(!(Ut!=="race"||ke>0||ve?.over)){if(b.nitro<Ng-.001){dn("DRIFT TO FILL NITRO",.7),fe(150,.08);return}b.nitro=Math.max(0,b.nitro-Ng),Or.learn("nitro"),Os?.did("nitro"),ms(Math.min(2.6,Math.max(0,b.boost)+1.3),"NITRO")}}function hp(n){let t=b.charge;b.drifting=!1,b.charge=0,b.latch=0,!(!n||t<Ti.longDrift)&&(Or.learn("drift"),Os?.did("boost"),Fh.boosts++,t>2.4?ms(1.7,"MEGA BOOST"):t>1.7?ms(1.2,"SUPER BOOST"):ms(.8,"BOOST"))}function Gh(){for(let n of G.hazards)n.hit=!1,n.passed=!1,n.mesh.position.set(n.x,n.y,n.z),n.mesh.rotation.set(0,Math.atan2(G.S[n.i].t.x,G.S[n.i].t.z),0)}var Ai=0,Oh=()=>1+(se?se.runs.filter(n=>ri&&n.splits?.[ri-1]<er[ri-1]).length:Vt?ia().filter(n=>n.p[6]>b.i).length:de.filter(n=>n.i>b.i).length),co=n=>n+(["th","st","nd","rd"][n]||"th");function _R(){if(Vt||Fe)return"";if(he)return ts(Wd(he,G,b.i));if(se){let i=bh(se);return i?`${i.seat}: ${kn(i.time)}`:""}let n=de.filter(i=>i.i>b.i).sort((i,s)=>i.i-s.i)[0],t=n||de.filter(i=>!i.out).sort((i,s)=>s.i-i.i)[0],e=(Math.abs(t.clock-t.times[b.i])/t.form).toFixed(1);return n?`${e} s behind ${t.name}`:`${e} s ahead of ${t.name}`}function Ag(n,t,e,[i,s],r){Hn[t]+=((e-Hn[n])*i-Hn[t]*(zn?2*Math.sqrt(i):s))*r,Hn[n]+=Hn[t]*r}function RM(n,t,e){if(G.roam&&b.vy>2&&b.y+b.vy*n>t+.008||b.y>t+.25||b.air&&b.y+b.vy*n>t){b.air=!0,b.airTime+=n,b.vy-=(G.biome.gravity||30)*n,b.y=Math.max(t,b.y+b.vy*n);return}if(b.air&&b.airTime>.25){if(_n.settings.particles)for(let r=0;r<10;r++)rn.spark(b.x,b.y+.2,b.z,b.vx*.6,b.vz*.6);fe(90,.2),fi=.35,Hn.yV-=Math.min(3.4,-b.vy*.22),Hn.pitchV+=Math.min(.7,-b.vy*.05),Math.abs(Le(b.h,e))<.25&&b.airTime>.45&&ms(.6,"CLEAN LANDING")}let s=vt((t-b.y)/n,-20,15);b.load+=(vt(1+(s-b.vy)/n/Ui*.5,.3,1.8)-b.load)*Math.min(1,n*7),b.air=!1,b.airTime=0,b.vy=s,b.y=t}function CM(n){let{soft:t}=Ei[Vn],e=([r,o])=>[r/t,o/Math.sqrt(t)];Ag("roll","rollV",vt(b.latG/Ui,-1.1,1.1)*.095*t,e(bg.roll),n),Ag("pitch","pitchV",-vt(b.longG/Ui,-1.1,1.1)*.07*t,e(bg.pitch),n);let s=(b.kerb&&!b.air?Math.sin(Me*95)*.03*Math.min(1,Math.hypot(b.vx,b.vz)/25):0)+(!b.air&&G.S[b.i].patch?Math.min(1,Math.hypot(b.vx,b.vz)/30)*(Math.random()-.5)*.05*t:0);Ag("y","yV",b.air?.06:(1-b.load)*.09*t+s,e(bg.heave),n)}function MR(n,t,e,i,s){let r=Math.sin(n.h)*n.v,o=Math.cos(n.h)*n.v,a=b.vx-r,l=b.vz-o,c=Math.hypot(a,l);if(c>12&&n.calm>1.5)return;let h=c>8?-(a*t+l*e)/c:0,d=t,p=e;if(h>.7){let u=a*e-l*t>0?1:-1,f=a/c,y=l/c;d=y*u*2.2,p=-f*u*2.2,t=-f*.7+y*u*.714,e=-y*.7-f*u*.714}b.vx=a,b.vz=l,s(t,e,i,vt((1250/Ei[Vn].mass)**.8,.5,1.5)),b.vx+=r,G.traffic.bump(n,d,p)}function bR(n,t){let e=(o,a,l,c=1)=>{b.x+=o*l,b.z+=a*l;let h=b.vx*o+b.vz*a;if(h>=0)return;let d=Math.hypot(b.vx,b.vz);b.vx-=o*h,b.vz-=a*h;let p=Math.hypot(b.vx,b.vz),u=d*(1-vt((-h-3)/50,0,.55)*c);p>1&&p<u&&(b.vx*=u/p,b.vz*=u/p),(t||d>8)&&(b.h+=Math.sign(Le(b.h,Math.atan2(p>1?b.vx:a,p>1?b.vz:-o)))*3*n),-h>9&&b.scrape<=0&&(fe(110,.12),fi=Math.min(.5,-h/40),b.scrape=.25)};for(let o of G.near(b.x,b.z)){let a=b.x-o.x,l=b.z-o.z,c=Math.hypot(a,l),h=o.r+1.1;if(c<h&&c>.01&&b.y<2.5){if(!o.car){e(a/c,l/c,h-c);continue}MR(o.car,a/c,l/c,h-c,e)}}let i=Math.hypot(b.x,b.z);i>G.edge&&e(-b.x/i,-b.z/i,i-G.edge),RM(n,G.heightAt(b.x,b.z),Math.atan2(b.vx,b.vz)),CM(n);let s=G.update(b,n,He.on),r=G.fallen();if(r&&(We("smash",r),L_(r),fi=Math.max(fi,.12),_n.settings.particles))for(let o=0;o<4;o++)rn.spark(b.x+Math.sin(b.h)*2,b.y+.8,b.z+Math.cos(b.h)*2,b.vx*.7,b.vz*.7);s?.nitro&&(b.nitro=Math.min(1,b.nitro+s.nitro)),s?.strike&&(We("strike"),Ai=1.2),s?.near?ms(.45,"NEAR MISS"):s&&(s.text&&dn(s.text,s.secs),s.more&&gs(s.more),s.tone&&fe(s.tone,.2),s.medal&&We("events"),s.won&&(We("duels"),Ai=1.2,ms(1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>fe(o,.18),120+a*110))),s.fresh&&(s.medal===3&&(Ai=1.2),[784,988,1175].forEach((o,a)=>setTimeout(()=>fe(o,.18),120+a*110)))),b.wrong=0}function SR(n,t,e){let{S:i,biome:s,roam:r}=G,o=i[b.i],a=Ei[Vn],l=b.boost>0,c=b.draft>.3,h=vt((Ge.left?1:0)-(Ge.right?1:0)+(Ge.axis||0),-1,1),d=Math.abs(h)>.2?Math.sign(h):0;if(b.air){b.steer+=(h-b.steer)*Math.min(1,n*6),b.yaw+=(b.steer*.6-b.yaw)*Math.min(1,n*5),b.h+=b.yaw*n,b.lead=b.spin=b.wide=0,b.rpm+=((t?1:.3)-b.rpm)*Math.min(1,n*4),b.load+=(.5-b.load)*Math.min(1,n*12);return}!b.drifting&&(Ge.drift||Ge.brake&&nr||b.tap>0)&&d&&e>Ti.driftFrom&&hM(d,.6),b.sliding=Math.abs(b.lead)>.2&&e>Ti.driftFrom?(b.sliding||0)+n:0,!b.drifting&&b.sliding>.12&&hM(Math.sign(b.lead),0);let p=!1;if(Ge.brake&&e>20&&!(nr&&d)&&Or.learn("brake"),b.drifting&&(b.kick-=n,b.kick>0&&(b.lead*b.latch>.2||!d)&&(b.kick=0),b.kick>0&&(b.yaw+=b.latch*2.4*n),p=b.kick>0||Ge.drift&&d!==0&&b.lead*d<.16,Ge.drift&&d&&(b.latch=d),b.loose=Math.abs(b.lead)<.09&&b.kick<-.1?b.loose+n:0,e<12?hp(!1):b.loose>(Ge.drift?.5:.22)&&hp(!0)),b.drifting&&Math.abs(b.lead)>.1){let y=n*vt(Math.abs(b.lead)/.26,.5,1.3),m=b.charge;b.charge+=y,b.nitro=Math.min(1,b.nitro+y*Ti.fill*a.fill),m<Ti.longDrift&&b.charge>=Ti.longDrift&&fe(990,.09,.05)}if(!r){let y=i[Math.min(G.n,b.i+5+Math.round(e*.06))].t,m=Le(Math.atan2(y.x,y.z),b.h-(b.drifting?b.lead:0));Il&&Math.sign(m)===d&&Math.abs(m)<1.5&&(h*=vt(1-(Math.abs(m)-.26)/.34,0,1))}let u=o.patch?Math.min(1,Math.sqrt(s.grip/7.5)*a.loose):1;b.hand=p,Pv(b,a,{gas:t,brake:Ge.brake,hand:p,steer:h,nitro:l,push:c?5:0,help:Il,drift:b.drifting,top:Ti.top+a.top+(l?Cv:0)+(c?6:0)+fp},{grip:u*(s.slick||1),drag:o.patch&&s.patchName!=="ice"&&!l?.09:0,slope:r?0:(i[Math.min(G.n,b.i+2)].pos.y-o.pos.y)/4*Math.sign(o.t.x*Math.sin(b.h)+o.t.z*Math.cos(b.h)),bank:r?0:-(o.bank||0)*20},n);let f=r?0:Le(Math.atan2(o.t.x,o.t.z),b.h);Il&&b.drifting&&Math.abs(f)>1.05&&Math.sign(b.yaw)===Math.sign(f)&&(b.yaw*=1-Math.min(1,n*14))}function hM(n,t){b.drifting=!0,b.latch=n,b.kick=t,b.loose=0,b.charge=0}function IM(n){if(ke>0){let R=Ge.gas||rs&&di&&Ge.drift;R&&Sl===null&&(Sl=ke),R||(Sl=null);let A=Math.ceil(ke);ke-=n,Math.ceil(ke)<A&&(dn(ke>0?String(Math.ceil(ke)):"GO",.8),fe(ke>0?440:880,.25),ke<=0&&Sl!==null&&Sl<.7&&(ms(1.1,"PERFECT START"),Or.learn("start")));return}if(Me+=n,b.hurt-=n,b.boost-=n,b.scrape-=n,b.tap-=n,b.punch=Math.max(0,b.punch-n*2.5),he&&(he.left-=n)<=0){if(he.out||(dn("TIME'S UP",2),fe(196,.5,.1),b.boost=0),he.out+=n,he.out>7||he.out>1&&Math.hypot(b.vx,b.vz)<4)return PR()}else he&&he.left<5&&Math.ceil(he.left)!==Math.ceil(he.left+n)&&fe(620,.08);if(ve?.over&&(ve.over-=n)<=0)return fM();let t=!(he?.left<=0)&&!ve?.over&&(Ge.gas||rs&&!Ge.brake);G.roam&&G.surface(b);let{S:e,roam:i}=G,s=Math.sin(b.h),r=Math.cos(b.h),o=b.vx*s+b.vz*r,a=Math.hypot(b.vx,b.vz),l=Math.atan2(b.vx,b.vz);SR(n,t,o),b.x+=b.vx*n,b.z+=b.vz*n;let c=Math.hypot(b.vx,b.vz),h=b.air||ke>0?0:vt((c-a)/n,-45,45),d=b.air||a<3?0:vt(c*Le(l,Math.atan2(b.vx,b.vz))/n,-45,45);if(b.longG+=(h-b.longG)*Math.min(1,n*14),b.latG+=(d-b.latG)*Math.min(1,n*14),i)return bR(n,t);let p=b.i,u=1/0;for(let R=Math.max(0,b.i-8);R<=Math.min(G.n,b.i+12);R++){let A=(e[R].pos.x-b.x)**2+(e[R].pos.z-b.z)**2;A<u&&(u=A,p=R)}b.i=p;let f=e[p],y=Math.atan2(f.t.x,f.t.z),m=(b.x-f.pos.x)*f.r.x+(b.z-f.pos.z)*f.r.z,x=(b.x-f.pos.x)*f.t.x+(b.z-f.pos.z)*f.t.z,v=le-.55;if(b.kerb=!b.air&&Math.abs(m)>le-1,b.rub=Math.max(0,b.rub-n*.6),Math.abs(m)>v){let R=Math.sign(m),A=m-R*v;b.x-=f.r.x*A,b.z-=f.r.z*A;let N=b.vx*f.r.x+b.vz*f.r.z;if(N*R>0){let F=Math.hypot(b.vx,b.vz),k=Math.abs(N),z=b.vx*f.t.x+b.vz*f.t.z,Y=Math.sign(z)||(Math.cos(Le(b.h,y))<0?-1:1);z=Y*Math.max(Math.abs(z)-Math.max(0,k-1.5)*Ti.railHit[0]-k*k*Ti.railHit[1],F*(1-Ti.railMost)),b.rub=Math.min(1,b.rub+n*4+Math.max(0,k-4)*.012),z-=Y*Math.max(0,Math.abs(z)-Ti.railSpeed)*b.rub**1.5*Ti.railDrag*n,b.vx=f.t.x*z,b.vz=f.t.z*z;let it=y+(Y<0&&F>12?Math.PI:0),j=Le(b.h,it),ot=R*(Math.sin(b.h)*f.r.x+Math.cos(b.h)*f.r.z)>.05;k>7&&ot?(b.h+=j*.7,b.yaw*=.3):(ot||F<8)&&(t||F>8)&&(b.h+=Math.sign(j)*Math.min(Math.abs(j),2.8*n)),k>7&&Fe&&Bg(),k>9&&b.scrape<=0&&(fe(110,.12),fi=Math.min(.5,k/40)),k>16&&b.drifting&&hp(!1)}Math.hypot(b.vx,b.vz)>8&&(b.scrape=.12,_n.settings.particles&&Math.random()<n*90&&rn.spark(b.x+f.r.x*R*.9,b.y+.5,b.z+f.r.z*R*.9,b.vx*.5,b.vz*.5)),m=R*v}if(p===0&&x<0){b.x-=f.t.x*x,b.z-=f.t.z*x,b.vx=b.vz=0;let R=Le(b.h,y);t&&(b.h+=Math.sign(R)*Math.min(Math.abs(R),2.8*n))}let w=e[vt(p+(x>=0?1:-1),0,G.n)],_=vt(Math.abs(x)/fn,0,1),E=(Math.abs(w.lift-f.lift)>1?f.y:f.y+(w.y-f.y)*_)+Qn({bank:f.bank+(w.bank-f.bank)*_},m);RM(n,E,y),CM(n);for(let R of G.pads)!b.air&&Math.hypot(R.x-b.x,R.z-b.z)<3&&b.boost<.9&&ms(1.1,"BOOST PAD");for(let R of G.hazards){let A=Math.hypot(R.x-b.x,R.z-b.z),N=b.y-R.y<1.6;if(!R.hit&&N&&A<2.3){R.hit=!0,R.fly={x:b.vx*.7,y:9,z:b.vz*.7},Yg.push({at:Me,hz:R,fly:{...R.fly}});let F=bv(Ei[Vn]);b.vx*=F,b.vz*=F,b.hurt=1,b.boost=0,hp(!1),fi=.6,Fh.crashes++,dn("CRASH!"),fe(70,.35,.14),Og(60),kM()}else if(!R.hit&&!R.passed&&b.i>R.i&&(R.passed=!0,N&&A<4.2&&Math.hypot(b.vx,b.vz)>30&&(ms(.45,"NEAR MISS"),_n.settings.particles)))for(let F=0;F<9;F++)rn.spark((b.x+R.x)/2,b.y+.5+Math.random(),(b.z+R.z)/2,b.vx*.7,b.vz*.7)}Sd(de,G,n,b.i,Vt?null:b);for(let R of Nh())R.i>b.i+2?R.ahead=!0:R.ahead&&b.i>R.i+2&&(R.ahead=!1,We("passed"),he&&Vd(he,mg),dn(he?`Passed ${R.name}  +${mg} s`:`Passed ${R.name}!`,.9),fe(600,.12));let M=!1;for(let R of Nh()){let A=(R.x-b.x)*s+(R.z-b.z)*r,N=Math.abs((R.x-b.x)*r-(R.z-b.z)*s);A>3&&A<18&&N<2.2&&o>30&&(M=!0)}let g=b.draft;b.draft=M?b.draft+n:Math.max(0,b.draft-n*2),g<=.3&&b.draft>.3&&dn("SLIPSTREAM",.8),b.draft>1.6&&(ms(.9,"SLINGSHOT"),b.draft=0);for(let R of Nh()){let A=b.x-R.x,N=b.z-R.z,F=Math.hypot(A,N);if(F<2.5&&F>.01&&Math.abs(b.y-R.car.position.y)<2){let k=(2.5-F)*.5;b.x+=A/F*k,b.z+=N/F*k,fi=Math.max(fi,.12)}}if(ve&&!ve.over&&LR(n))return;if(Fe&&(u_(Fe,b,n),Fe.gap>W0&&Bg()),Os){if(p>=G.cps[ri]&&(Ir=G.cps[ri++]),Os.update(n,{speed:Math.hypot(b.vx,b.vz),steer:b.steer,drifting:b.drifting,braking:Ge.brake&&Math.hypot(b.vx,b.vz)>6},b,{touch:di,auto:rs,pad:lp}),Ut!=="race")return}else if(ri<G.cps.length&&p>=G.cps[ri]){if(Fe){Ir=G.cps[ri++],er.push(Me),fe(780);return}if(ve){Ir=G.cps[ri++],er.push(Me),fe(780),!ve.over&&ve.told!==Me&&dn(W_(ri-1)?"You are through!":"LAST CAR OUT NEXT",1.6);return}if(he){Ir=G.cps[ri++],er.push(Me);let F=xg(he,G,de[0],ri);Vd(he,F),dn(`Checkpoint  +${F.toFixed(0)} s`),fe(780);return}Ir=G.cps[ri];let R=is?.splits?.[ri];er.push(Me),ri++,dn(`Checkpoint ${ri} \xB7 ${co(Oh())}`);let A=Me-(R||de[0].times[Ir]),N=A<0;if(I("#split").textContent=`${N?"\u2212":"+"}${Math.abs(A).toFixed(2)}`,!R){let F=document.createElement("span");F.textContent=" to gold",I("#split").append(F)}I("#split").className=N?"gain":"loss",Fg=3,fe(N?780:560)}b.wrong=Math.abs(Le(b.h,y))>2&&Math.hypot(b.vx,b.vz)>3?b.wrong+n:0,b.wrong>1&&dn(di?"WRONG WAY":`WRONG WAY  (${Fn("reset")[0]} to reset)`,.3);let S=Math.floor(Me*20);for(;Ur.length<=S;)Ur.push([+b.x.toFixed(2),+b.y.toFixed(2),+b.z.toFixed(2),+ex().toFixed(3)]),_p.push(Yv(b,Hn,de));p>=G.finish&&(Os?vR():ve?fM():Fe?NR():wR())}var Vh=n=>(n.mirror?", mirrored":"")+(n.biome.storm?`, ${n.biome.weather} ${n.biome.emoji}`:n.biome.night?", night \u{1F319}":""),ca="",up="";function wR(){if(se)return HM(Me);if(he)return IR();Ut="done",Wh=1.5;let n=!is||Me<is.time,t=1+(Vt?ia().filter(f=>f.time&&f.timeOn===G.id&&f.time<Me).length:de.filter(f=>f.i>=G.finish).length);n&&dt.set(sa(G.id),{time:Me,splits:er,path:Ur});let e=de.find(f=>Me<=f.finishTime)?.medal,i=vt(Me/de[2].finishTime,.6,1.6),s=dt.get("pace");dt.set("pace",+(s?Re(s,i,.4):i).toFixed(3)),Sv(e,G.id),We("races"),We("in-"+G.biomeName),t===1&&We("wins"),e&&We("medals"),e==="Gold"&&We("golds"),Fh.crashes||We("clean"),G.biome.storm&&We("storm"),G.mirror&&We("mirror"),G.id===ui()&&(We("daily"),dt.get("streak")?.day!==ui()&&We("days"));let r=[...de].reverse().find(f=>f.finishTime<Me);Ai=1.6,I("#resTitle").textContent=e&&!Pe?`${e} medal, ${co(t)} place`:`${co(t)} place`,I("#resTime").textContent=kn(Me);let o=is&&Math.abs(Me-is.time)<.005;I("#resNote").textContent=o?`Exactly your best (${kn(is.time)})`:n?is?`New best, ${(is.time-Me).toFixed(2)} s faster`:"First finish on this track":`+${(Me-is.time).toFixed(2)} s off your best (${kn(is.time)})`,I("#resGoal").textContent=r?`Only ${(Me-r.finishTime).toFixed(2)} s off the ${r.medal.toLowerCase()} time`:"You beat the gold time",I("#resMedals").replaceChildren(...de.map(f=>tx(f,Me<=f.finishTime,`${f.medal}
${kn(f.finishTime)}`)));let a=v_(er,Me,de,[...G.cps,G.finish]);I("#resPace").textContent=a.map(f=>Yo[f]).join(" "),I("#resPace").ariaLabel="Pace, part by part: "+a.map(f=>f.toLowerCase()||"slower than bronze").join(", "),I("#resWhere").textContent=`${De[G.biomeName].emoji} ${G.name}${Vh(G)}`,Pe&&Bv(Pe,[{name:Xo,at:Me},...de.map(f=>({name:f.name,at:Me+(f.finishTime-f.clock)/f.form}))].sort((f,y)=>f.at-y.at).map(f=>f.name)),AR(),LM();let l=y_(er,Me,is);I("#resSplits").replaceChildren(...l.map((f,y)=>{let m=document.createElement("li"),x=Math.abs(f)<.005;return m.className=x?"":f<0?"gain":"loss",m.textContent=`Part ${y+1}
${x?"even":(f<0?"\u2212":"+")+Math.abs(f).toFixed(2)}`,m})),I("#resSplits").hidden=!l.length;let c=G.id.startsWith("made-")&&!Pe;I("#rebuild").hidden=!c,c&&We("built");let h=G.id===ui()?x_():0;I("#resStreak").textContent=h>1?`${h} days in a row on the daily track`:"";let d=os?.id===G.id?Me-os.time:null;I("#resChallenge").textContent=d===null?"":d<0?`You beat their time by ${(-d).toFixed(2)} s. Send it back!`:`${d.toFixed(2)} s behind the time you were sent`;let p=dl(G.id,Me);ca=__({game:Oi.gameName,id:G.id,name:G.name,emoji:G.biome.emoji,time:Me,medal:e,place:co(t),pace:a,...Fh,days:h,link:p});let u=(f,y)=>Object.keys(f).indexOf(y).toString(36);up=G.id&&dl(G.id,Me,`${u(Ei,Vn)}${u(Gn,ir)}${C0(Ur,Me,G)}`),I("#shareGhost").textContent="Send my ghost",I("#shareGhost").hidden=!up,I("#share").textContent="Share result",Vt&&Vt.done(G.id,+Me.toFixed(2)),Gg(),Xe("results"),[523,659,784].forEach((f,y)=>setTimeout(()=>fe(f,.2),y*130))}var Rg=0,jd=0,uM=0;function PM(n){if(Ut!=="race"||ke>0)return;let t=Math.hypot(b.vx,b.vz),e=t*n/1e3;if(We("km",e),We("secs",n),G.roam&&We("roamKm",e),Qs("top",t*3.6),b.drifting&&!b.air?(Rg+=n,We("drift",n),Qs("longDrift",Rg)):b.drifting||(Rg=0),b.air?(jd+=n,jd>.25&&We("air",n),Qs("longAir",jd)):jd=0,(uM-=n)<0){uM=1;for(let i of K0())gs(`\u2B50 Goal done: ${i.text}`,!0)}}var kg=0,gs=(n,t=!1)=>{I("#toast").textContent=n,kg=4,t&&fe(1040,.18,.05)};function LM(n="#resNews"){let t=[...K0().map(e=>`\u2B50 Goal done: ${e.text}`),...j0().map(e=>`${e.icon} New badge: ${e.name}`)];I(n).replaceChildren(...t.map(e=>{let i=document.createElement("li");return i.textContent=e,i})),I(n).hidden=!t.length,Tr()}var an="",_p=[],Yg=[],lo=null,Wh=0,Qe=Zv(Ne);zn&&(Qe.shot="Chase");var DM=0;function NM(n,t={path:Ur,tape:_p,hits:Yg,time:Me}){if(n!=="photo"&&!lo){if(t.path.length<40)return;DM=t.time,lo={car:{...b},clocks:de.map(e=>e.clock),aside:de.map(e=>e.dodge)},Qe.load({track:G,...t}),rn.clear(),Gh(),Ai=0}an=n}function Ol(){lo&&(Object.assign(b,lo.car),de.forEach((n,t)=>{n.clock=lo.clocks[t],n.dodge=lo.aside[t],G.roam||nh(n,G)}),rn.clear()),an="",lo=null,Qe.paused=!1}function ER(n){Qe.play(n)&&(rn.clear(),Gh());let t=Qe.pose(b,Hn);de.forEach((e,i)=>{e.clock=t?t[i]:Qe.time,e.dodge=t?t[i+de.length]:0,nh(e,G)});for(let{hz:e,fly:i}of Qe.hitsSoFar())e.hit||(e.hit=!0,e.fly={...i});an==="watch"&&document.activeElement!==I("#filmAt")&&(I("#filmAt").value=Qe.time),I("#filmTime").textContent=kn(Qe.time)}function Zg(n,t){NM(n,t),an===n&&(I("#film").dataset.how=n,I("#filmTitle").textContent=n==="photo"?"Photo mode":"Replay",I("#filmAt").max=Qe.length,I("#filmNote").textContent="Drag the picture to look around",$h(),Xe("film"))}function Jg(){if(an==="photo")return an="",Xe("pause");if(Ut==="menu")return fo(),nb(),Xe("records");zn||Vt||se?Ol():an="back",Xe("results")}function $h(){I("#filmPlay").textContent=Qe.paused?"Play":"Pause",I("#filmSpeed").textContent=`Speed: ${{1:"full",.5:"half",.25:"quarter"}[Qe.speed]}`,I("#filmShot").textContent=`Camera: ${Qe.shot}`}var TR=()=>{an==="watch"&&Qe.shot!=="Free"&&(Qe.shot="Free",Qe.free.yaw=Math.atan2(Ne.position.x-b.x,Ne.position.z-b.z),$h())},np=(n,t,e=1)=>{TR();let i=Qe.free;i.yaw+=n,i.up=vt(i.up+t,.02,1.45),i.far=vt(i.far*e,3.6,40)};function AR(){I("#resCup").hidden=!Pe,I("#again").textContent=Pe?ol(Pe)?"To the podium":"Next race":"Race again",Pe&&(I("#resCupName").textContent=`${$o(Pe).name}, ${ol(Pe)?"final points":`after race ${Pe.race} of ${$o(Pe).tracks.length}`}`,I("#resCupList").replaceChildren(...H0(Pe).map(n=>{let t=document.createElement("li"),e=document.createElement("b");return n.name===Xo&&(t.className="you"),e.textContent=n.points,t.append(`${n.name} (+${n.got}) `,e),t})))}function OM(n){let t=Ad();if(Vt){I("#cupNote").textContent="Leave your friends' room first. Cups are raced against the computer drivers.";return}Pe=t?.k===n?t:z0(n,I("#cupLevel").value),xn(Td(Pe))}function RR(){let n=H0(Pe),t=1+n.findIndex(l=>l.name===Xo),{name:e,prize:i}=$o(Pe),s=qo()[e]===1,r=Pe.k===Ds;Ol();let o=zv(Pe,t);o&&We("stars",sh),dt.set("cupLevel",Pe.level),Xg(!1),Ut="podium";let a=zh.show(G,n.map(l=>l.name===Xo?{me:!0}:{car:de.find(c=>c.name===l.name).car}));Object.assign(b,{x:a.x,y:a.y,z:a.z,h:a.h,i:G.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Cl=0;for(let l in Hn)Hn[l]=0;rn.clear(),Ai=t<4?6:0,I("#podTitle").textContent=`${wd[t]||"\u{1F3C1}"} ${co(t)} in the ${e}`,I("#podText").textContent=r?o?`You won this week's cup and earned ${sh} stars for wheel colours. New tracks come on Monday.`:t===1?`You won it again, on ${Pe.level}.`:`Win it to earn ${sh} stars. ${n[0].name} took it this time. The tracks stay until Monday.`:t===1?s?`You won it again, on ${Pe.level}.`:`You won! ${i} paint is now in your garage.`:`Win the cup to earn ${i} paint. ${n[0].name} took it this time.`,I("#podList").replaceChildren(...n.map(l=>{let c=document.createElement("li"),h=document.createElement("b");return l.name===Xo&&(c.className="you"),h.textContent=l.points,c.append(l.name+" ",h),c})),I("#podAgain").onclick=(l=>()=>OM(l))(Pe.k),Pe=null,ZM(),Xe("podium"),(t<4?[523,659,784,1047]:[440,392]).forEach((l,c)=>setTimeout(()=>fe(l,.3),c*170))}function UM(){I("#cupList").replaceChildren(...Gv(OM)),I("#cupLevel").value=rh[dt.get("cupLevel")]?dt.get("cupLevel"):"Normal",I("#cupNote").textContent=Ad()?"You can carry on with the cup you started. Starting another one replaces it.":""}function Mp(){Vt&&Xh(),he=q_(),xn(he.id)}function CR(){de.forEach((n,t)=>{n.form=Z_,n.clock=n.times[Math.min(G.finish,G.start+Y_[t])],nh(n,G),n.ahead=!0}),Vd(he,xg(he,G,de[0],0))}function IR(){let n=Math.hypot(b.vx,b.vz),{nitro:t}=b;he.metres=Wd(he,G,G.finish)*1e3,gg(he),xn(he.id),uo(G.start),Object.assign(b,{vx:Math.sin(b.h)*n,vz:Math.cos(b.h)*n,nitro:t}),We("races"),fe(660,.12),setTimeout(()=>fe(880,.2),120)}function PR(){let n=Wd(he,G,b.i),t=_e("marathonKm"),e=n>t;Qs("marathonKm",n),Qs("marathonStage",he.stage),e&&(Ai=1.6),Sp("Time's up",ts(n,2),`You reached stage ${he.stage}, ${G.name}.`,e?t?`New best, ${ts(n-t,2)} further`:"Your first marathon. Now try to beat it.":`Your best is ${ts(t,2)}, on stage ${_e("marathonStage")}.`),ca=`${Oi.gameName} marathon: ${ts(n,2)}, stage ${he.stage}
How far can you get?
${dl("",0).split("#")[0]}`,[523,440,392].forEach((i,s)=>setTimeout(()=>fe(i,.25),s*150))}function bp(){Vt&&Xh(),ve=G_(de,dt.get("pace")),xn(ve.id)}function LR(n){if(b.i>=G.finish)return DR(),!0;let t=$_(ve,G,b.i,de),e=(Gd(G,b.i)-b.i)*fn;return Oh()===_h(ve)&&e<320&&(dp-=n)<=0&&(dp=vt(e/260,.3,1),fe(150,.08,.06)),t?(ve.told=Me,t==="you"?(ve.over=2,b.boost=0,dn("KNOCKED OUT",2),fe(196,.5,.1),!1):(dn(`${t.name} is out!`,1.6),fe(660,.12),setTimeout(()=>fe(880,.2),120),!1)):!1}function Sp(n,t,e,i){Ut="done",Wh=1e9,cp.hide(),I("#overTitle").textContent=n,I("#overKm").textContent=t,I("#overStage").textContent=e,I("#overBest").textContent=i,I("#overAgain").textContent=ve?.won?"Next round":"Go again",I("#overShare").hidden=!!ve?.won,I("#overShare").textContent="Share result",I("#overMedals").replaceChildren(),I("#overTracks").hidden=!Fe,LM("#overNews"),Xe("over")}function DR(){let n=_e("knockRounds");ve.won=!0,We("races"),We("wins"),We("knockWins"),Qs("knockRounds",ve.round),Ai=1.6,Sp(`Round ${ve.round} won`,kn(Me),`The last car running on ${G.name}. The next round is a little faster.`,ve.round>n?n?"That is your best knockout so far.":"":`Your best is ${n} ${n===1?"round":"rounds"}.`),[523,659,784].forEach((t,e)=>setTimeout(()=>fe(t,.2),e*130))}function fM(){let n=ve.round-1,t=_e("knockRounds"),e=i=>`${i} ${i===1?"round":"rounds"}`;We("races"),ca=`${Oi.gameName} knockout: ${e(n)} won
How long can you stay in?
${dl("",0).split("#")[0]}`,Sp("Knocked out",`${e(n)} won`,`You went out ${co(_h(ve))} in round ${ve.round}, on ${G.name}.`,t>n?`Your best is ${e(t)}.`:t?"That equals your best.":"Win a round and the next one is a little faster."),[523,440,392].forEach((i,s)=>setTimeout(()=>fe(i,.25),s*150))}function FM(n){Fe=$0(n),xn(n)}function Bg(){let n=f_(Fe);n&&(dn(`+${n.toLocaleString("en")}`,.9),fe(880,.1))}function kM(){if(!Fe||Ut!=="race")return;let n=d_(Fe);n&&(dn(`CHAIN LOST  \u2212${n.toLocaleString("en")}`,1.2),fe(150,.25))}function NR(){Bg();let n=fl()[Fe.id]||0,{score:t}=Fe,e=lh(t),i=[...ul].reverse().find(([,r])=>r>t),s=r=>r.toLocaleString("en");p_(Fe),Qs("driftScore",t),Qs("driftChain",Fe.top),We("races"),Ut="done",Wh=1e9,e&&t>n&&(Ai=1.6),Sp(e?`${e} drift medal`:"Drift run",s(t),`points on ${G.name}${Vh(G)}. ${Fe.top?`Your best chain was ${s(Fe.top)}.`:"Drift through the bends to score."}`,[t>n?n?`New best, ${s(t-n)} more.`:"":`Your best here is ${s(n)}.`,i&&`${s(i[1]-t)} more for ${i[0].toLowerCase()}.`].filter(Boolean).join(" ")),I("#overMedals").replaceChildren(...ul.map(([r,o])=>tx({medal:r},t>=o,`${r}
${s(o)}`))),ca=`${Oi.gameName} drift run: ${s(t)} points on ${G.name}${e?`, ${e.toLowerCase()} medal`:""}
Can you slide further?
${dl("",0).split("#")[0]}`,(e?[523,659,784]:[523,440]).forEach((r,o)=>setTimeout(()=>fe(r,.2),o*130))}function BM(n,t){Kg(),fo(),se=J_(n,t),Z0(!0);for(let e of se.seats){let i=js(Gn[e],!0,Vn);i.visible=!1,Mn.add(i),Dr.set(e,i)}I("#restart").textContent="Skip this turn",jg("Get ready")}function Kg(){if(se){se=null,Z0(!1);for(let n of Dr.values())Mn.remove(n);Dr.clear(),I("#restart").textContent="Restart",I("#podDone").hidden=!1,Nr()}}function jg(n){let t=_l(se);if(Nr(Gn[t],"Plain"),G.id!==Mh(se)){yp(Mh(se)),uo(G.start-3),Me=0,rn.clear(),Ut="menu";for(let e of de)e.car.visible=!1}I("#turnTitle").textContent=`${t}, it's your turn`,I("#turnNews").textContent=n,I("#turnTrack").textContent=`${G.biome.emoji||De[G.biomeName].emoji} ${G.name}, track ${se.race+1} of ${se.tracks.length}`,zM(),I("#turnGo").textContent=`Start ${t}'s turn`,Xe("turns")}function zM(){let n=(e,i,s="")=>{let r=document.createElement("li"),o=document.createElement("b");return o.textContent=i,r.append(e+s+" ",o),r};I("#turnTimes").replaceChildren(...vl(se).map(e=>n(e.seat,e.time===null?"skipped":kn(e.time),e.got===void 0?"":` (+${e.got})`))),I("#turnTimes").hidden=!se.runs.length;let t=se.tracks.length>1&&(se.race>0||se.turn>=se.order.length);I("#turnPoints").hidden=I("#turnPointsName").hidden=!t,I("#turnPoints").replaceChildren(...$d(se).map(e=>n(e.seat,e.points)))}function HM(n){let t=_l(se),e=bh(se),i=K_(se,n===null?{time:n}:{time:n,splits:er,path:Ur});Ut="done",Wh=1e9;let s=bh(se);n!==null&&(Ai=1.6,[523,659,784].forEach((o,a)=>setTimeout(()=>fe(o,.2),a*130)));let r=n===null?`${t} skipped a turn.`:e?s.seat===t?`${t} takes the lead by ${(e.time-n).toFixed(2)} s.`:`${t} finished ${(n-e.time).toFixed(2)} s behind ${e.seat}.`:`${t} finished in ${kn(n)}.`;if(!i)return jg(r);I("#turnTitle").textContent=s?`${s.seat} wins ${G.name}`:"Nobody finished",I("#turnNews").textContent=r,I("#turnTrack").textContent=`Track ${se.race+1} of ${se.tracks.length} is done.`,zM(),I("#turnGo").textContent=yg(se)?"To the podium":"Next track",Xe("turns")}function Qg(){if(Ut==="podium")return;if(se.turn<se.order.length)return xn(Mh(se));if(!yg(se))return j_(se),jg("The player in front drives first.");let n=$d(se),t=n[0];Nr(Gn[t.seat],"Plain");for(let[i,s]of Dr){Mn.remove(s);let r=js(Gn[i],!1,Vn);Mn.add(r),na&&wp(r,na),r.visible=!1,Dr.set(i,r)}Ol(),Ut="podium";let e=zh.show(G,n.map((i,s)=>s?{car:Dr.get(i.seat)}:{me:!0}));Object.assign(b,{x:e.x,y:e.y,z:e.z,h:e.h,i:G.start,vx:0,vz:0,steer:0,boost:0,drifting:!1,air:!1}),Cl=0;for(let i in Hn)Hn[i]=0;rn.clear(),Ai=6,I("#podTitle").textContent=t.points?`${t.seat} wins!`:"No winner this time",I("#podText").textContent="",I("#podList").replaceChildren(...n.map(i=>{let s=document.createElement("li"),r=document.createElement("b");return r.textContent=i.points,s.append(i.seat+" ",r),s})),I("#podDone").hidden=!0,I("#podAgain").onclick=((i,s)=>()=>BM(i,s))(se.seats.length,se.tracks.length),Xe("podium"),[523,659,784,1047].forEach((i,s)=>setTimeout(()=>fe(i,.3),s*170))}function tx(n,t,e){let i=document.createElement("li");return i.className=t?"won "+n.medal.toLowerCase():"",i.textContent=(t?"\u2713 ":"")+e,i}var ex=(n=b)=>n.h+(n.drifting?n.steer*.2:0);function wp(n,t){for(let e of n.userData.shiny)e.envMap=t,e.envMapIntensity=.95,e.needsUpdate=!0;n.userData.skin.clearcoat=_n.settings.detail?1:0}function OR(n,t){let e=new Set;for(let a of an&&an!=="photo"?[]:ia()){let l=Lr.get(a.id),c=a.paint+a.pattern+a.second+a.rims;l&&l.userData.kind!==a.car&&(Mn.remove(l),l=null),l||(l=js(Gn[a.paint],!1,a.car),l.userData.kind=a.car,Mn.add(l),Lr.set(a.id,l),dd(l,!!G.night),na&&wp(l,na),l.position.set(a.p[0],a.p[1],a.p[2])),l.userData.look!==c&&(l.userData.look=c,th(l,Gn[a.paint],a.pattern,Gn[a.second]),(a.rims!=="Chrome"||l.userData.rimSkin)&&L0(l,Vo[a.rims][0]));let[h,d,p,u,f,y]=a.p,m=Math.min(.4,(t-a.seen)/1e3),x=h+f*m,v=p+y*m,w=Math.hypot(x-l.position.x,v-l.position.z)>20?1:1-Math.exp(-12*n);l.position.set(Re(l.position.x,x,w),Re(l.position.y,d,w),Re(l.position.z,v,w)),l.rotation.y+=Le(l.rotation.y,u)*w;for(let _ of l.userData.wheels)_.spin.rotation.x+=Math.hypot(f,y)*n/.52;e.add(a.id)}let i=Ut==="race"||Ut==="paused"||Ut==="done",s=ki?.car.visible?[{id:"ghost",name:"Their ghost",colour:Ph[ki.colour],x:ki.car.position.x,y:ki.car.position.y,z:ki.car.position.z,h:ki.car.rotation.y}]:[];if(En)for(let a of En.all)s.push({id:a.id,hot:He.it===a.id,name:(He.it===a.id?"IT: ":"")+a.name,colour:"#"+a.rival.paint.toString(16).padStart(6,"0"),x:a.x,y:a.y,z:a.z,h:a.h});if(se)for(let[a,l]of Dr)l.visible&&s.push({id:a,name:a,colour:Ph[a],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y});let r=G.roam&&Ut==="race"&&(G.events.target||G.traffic.target),o=r?[{id:"gate",name:r.name,colour:"#35d6ff",x:r.x,y:6,z:r.z,h:0}]:[];xR.update(i&&(!an||an==="photo")?ia().map(a=>{let l=Lr.get(a.id);return{id:a.id,hot:He.it===a.id,name:(He.it===a.id?"IT: ":"")+ra(a),colour:Ph[a.paint],x:l.position.x,y:l.position.y,z:l.position.z,h:l.rotation.y}}).concat(s,o):[],b,n);for(let[a,l]of Lr)l.visible=e.has(a)&&Ut!=="menu",(Vt&&!Vt.peers.has(a)||!Vt)&&(Mn.remove(l),Lr.delete(a))}function ra(n){let t=i=>`${i.paint} ${i.car}`,e=Vt?[{id:Vt.id,paint:ir,car:Vn},...Vt.peers.values()].filter(i=>t(i)===t(n)).map(i=>i.id).sort():[];return t(n)+(e.length>1?` ${e.indexOf(n.id)+1}`:"")}function GM(){let n=document.createElement("li");n.textContent=`You: ${ra({id:Vt?.id,paint:ir,car:Vn})}`;let t=Vt&&[...Vt.peers.values()].find(e=>e.k);I("#mpFollow").hidden=!t,I("#mpWins").textContent=nx(),t&&(I("#mpFollow").textContent=t.k.startsWith("roam")?"Join them in the open map":"Race the track they are on"),I("#mpList").replaceChildren(n,...Vt?[...Vt.peers.values()].map(e=>{let i=document.createElement("li");return i.textContent=`Friend: ${ra(e)}`,i}):[])}var ho={},zg=0,Hg=0,nx=()=>Vt&&Object.keys(ho).length?`Wins so far: you: ${ho.me||0}${[...Vt.peers.values()].map(n=>`, ${ra(n)}: ${ho[n.id]||0}`).join("")}`:"";function Gg(){let n=Vt&&!G.roam?[...Vt.peers.values()].filter(e=>e.time&&e.timeOn===G.id):[];if(I("#resFriends").hidden=!n.length,!(Vt&&!G.roam&&Ut==="done"?ia().some(e=>!(e.time&&e.timeOn===G.id)):!0)&&n.length&&zg!==Hg&&!n.some(e=>e.counted)){zg=Hg;for(let s of n)s.counted=!0;let e=[...n].sort((s,r)=>s.time-r.time)[0],i=e.time<+Me.toFixed(2)?e.id:"me";ho[i]=(ho[i]||0)+1}I("#resWins").textContent=nx();for(let e of document.querySelectorAll("#results .lines"))e.hidden=!Vt;I("#resFriends").replaceChildren(...n.map(e=>{let i=document.createElement("li");return i.textContent=`${ra(e)}: ${kn(e.time)}`,i}))}var UR=(n=lo?.car||b)=>({k:Ut==="menu"||!n?"":G.id,p:n?[n.x,n.y,n.z,ex(n),n.vx,n.vz,n.i].map(t=>+t.toFixed(2)):[0,0,0,0,0,0,0]});function tr(n){let t=!!(Oi.multiplayer.url&&Oi.multiplayer.key),e=dt.get("mpAge");I("#mpWho").hidden=!t,I("#mpAge").hidden=!t||e!==null,I("#mpOut").hidden=!t||!!Vt||e!==!0,I("#mpIn").hidden=!Vt,I("#mpHere").hidden=!!Vt,I("#mpRoom").textContent=Vt?Vt.code:"",n!==void 0?I("#mpNote").textContent=n:t?e===!1&&(I("#mpNote").textContent="Playing with friends isn't available on this device. You can still race and free roam."):I("#mpNote").textContent="Playing with friends isn't switched on yet.",GM()}var dM=null,Vg=0,El=null,FR=()=>dM||=new Promise((n,t)=>{let e=document.createElement("script");e.src="friends.js",e.onload=()=>n(window.BootFriends),e.onerror=()=>{dM=null,e.remove(),t()},document.head.append(e)});async function VM(n){if(dt.get("mpAge")!==!0)return;Xh(),tr("Joining\u2026");let t=++Vg,e;try{e=await FR()}catch{return tr("Can't load the friends part of the game. Check your connection and try again.")}t!==Vg||Vt||(Vt=e.joinRoom(Oi.multiplayer,n,{paint:ir,car:Vn,pattern:Rl,second:Lh,rims:ea},{paint:Object.keys(Gn),car:Object.keys(Ei),pattern:Object.keys(oo),second:Object.keys(Gn),rims:Object.keys(Vo)},UR,{players(){GM()},go(i){Ut==="race"&&G.id===i&&!G.roam||xn(i)},done(){Ut==="done"&&Gg()},tag(i,s){He.hear(s,i.id,G.roam&&Ut!=="menu"?G.id:"")},tagged(i,s){He.heard(s,i.id)},news(i,s){gs(`${ra(i)} ${s==="in"?"joined":s==="out"?"left":`says: ${A0[s]}`}`),fe(s==="out"?330:740,.1,.05),Ut==="done"&&Gg()},status(i){i==="full"?(Vt=null,tr(`That room is full (${4} players).`)):tr(i==="in"?"Send your friends the code or the invite link.":"Can't reach the room. Check your connection. It keeps trying by itself."),i==="error"&&El?gs("Connection to your friends lost. Trying again\u2026"):i==="in"&&El===!1&&gs("Back with your friends"),i==="in"?El=!0:El&&(El=!1)}}),tr("Joining\u2026"))}function Xh(){ix(),Vg++,El=null,ho={},zg=0;let n=Vt;Vt=null,n?.leave(),tr("")}var fp=0,dp=0,En=null,He=av(n=>Vt?.tell(n),BR),ix=()=>{He.stop(),fp=0,En?.stop(),En=null},ss=()=>Vt?Vt.id:"me",Tl=n=>n===ss()?"You":En?En.all.find(t=>t.id===n)?.name:Vt?.peers.has(n)?ra(Vt.peers.get(n)):"Someone who left",WM=()=>Vt?[Vt.id,...Vt.peers.keys()]:["me",...de.map((n,t)=>"bot"+t)],$M=n=>[...G.roam&&Ut!=="menu"?[{id:ss(),x:b.x,y:b.y,z:b.z,vx:b.vx,vz:b.vz}]:[],...En?En.all.map(t=>({id:t.id,x:t.x,y:t.y,z:t.z,vx:Math.sin(t.h)*t.v,vz:Math.cos(t.h)*t.v})):[],...ia().filter(t=>n-t.seen<2e3).map(t=>{let e=Math.min(.4,(n-t.seen)/1e3);return{id:t.id,x:t.p[0]+t.p[4]*e,y:t.p[1],z:t.p[2]+t.p[5]*e,vx:t.p[4],vz:t.p[5]}})],kR=()=>{let n=Math.ceil(He.left),t=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;return He.it===ss()?`You're it! Touch another car  ${t}`:`${Tl(He.it)} is it. Keep away!  ${t}`};function XM(n){let t="Nobody else is in your room yet. Tag needs at least one friend, or leave the room to play the rivals.";if(Vt&&!Vt.peers.size){I("#mpNote").textContent=I("#mapNote").textContent=t,Ut!=="menu"&&gs(t);return}Ud(),He.begin(typeof n=="string"?n:G.roam&&Ut!=="menu"?G.id:"roam",WM())}function BR(n,t){if(n==="go"){xn(t.k);let e=s=>WM().sort().indexOf(s)*Math.PI/2,i=e(ss());if(qg(Math.sin(i)*14,Math.cos(i)*14,i),!Vt){En=lv(de,G);for(let s of En.all)En.line(s,e(s.id))}ke=t.it===ss()?ti.head:0,dn(ke?"YOU'RE IT!":"DRIVE AWAY!",2),gs(ke?"Count to five, then touch another car":`${Tl(t.it)} is it`),Og([60,40,60])}else if(n==="it"){let e=t.id===ss();t.joined?gs(`A game of tag is on. ${e?"You are":`${Tl(t.id)} is`} it`):t.by===ss()?(dn("GOT THEM!",1.4),ms(.8),We("tagged"),[784,1047].forEach((i,s)=>setTimeout(()=>fe(i,.15),s*90))):e?(dn("YOU'RE IT!",2),fi=Math.max(fi,.35),fe(180,.4,.1),Og([80,40,80])):(gs(`${Tl(t.id)} is it now`),fe(520,.1,.05))}else if(n==="time")dn("TIME'S UP",2),fe(196,.5,.1);else if(n==="off")gs("Nobody else is here, so the game of tag is over");else if(n==="end"){let e=r=>r===ss()?"me":r;if(Vt)for(let r of t)r.won&&(ho[e(r.id)]=(ho[e(r.id)]||0)+1);let i=t.find(r=>r.id===ss())?.won,s=t.filter(r=>r.won).map(r=>Tl(r.id));if(i&&We("tagWins"),Ut==="menu"||!G.roam)return;Ut==="race"&&qh(),I("#tagTitle").textContent=i&&s.length===1?"You win!":s.length?`${s.join(" and ")} ${s.length>1?"win":"wins"}`:"Time's up",I("#tagRows").replaceChildren(...t.map(r=>{let o=document.createElement("li"),a=document.createElement("span"),l=document.createElement("b");return a.textContent=(r.won?"\u{1F3C6} ":"")+Tl(r.id),l.textContent=r.late?"joined late":`${r.secs.toFixed(1)} s`,o.append(a,l),o})),I("#tagWins").textContent=nx(),Ol(),Xe("tagDone"),i&&(Ai=1.5,[523,659,784,1047].forEach((r,o)=>setTimeout(()=>fe(r,.25),o*130))),En?.stop(),En=null}}function qM(n,t){if(fp=0,!He.map||En&&Ut!=="race")return;let e=En?Math.min(.1,n):n,i=$M(t);if(He.step(e,ss(),i,!!En),En)for(let o of i)o.secs=He.timeOf(o.id);if(En?.step(e,i,He.it,He.ready,o=>He.chase(o,i)),!He.on)return;if(He.it===ss()){fp=He.ready?He.chase(ss(),i):0,Ut==="race"&&ke<=0&&(b.nitro=Math.min(1,b.nitro+e*.05));return}let s=i.find(o=>o.id===He.it),r=s?Math.hypot(s.x-b.x,s.z-b.z):999;r<70&&Ut==="race"&&(dp-=e)<=0&&(dp=vt(r/60,.3,1),fe(150,.08,.06))}for(let n of["#mpTag","#tagGo","#tagAgain"])I(n).onclick=XM;I("#tagRoam").onclick=()=>Dl();function Cg(n,t){let e=Math.max(0,Me-gp)*20,i=Math.floor(e),s=t?.[i],r=t?.[i+1],o=e-i;n.visible=(Ut==="race"||Ut==="paused")&&ke<=0&&!!r,n.visible&&(n.position.set(Re(s[0],r[0],o),Re(s[1],r[1],o),Re(s[2],r[2],o)),n.rotation.y=s[3]+Le(s[3],r[3])*o)}function zR(n,t,e,i){if(G.roam)return Math.atan((G.heightAt(n+e*1.4,t+i*1.4)-G.heightAt(n-e*1.4,t-i*1.4))/2.8);let s=G.S[Math.max(0,b.i-1)],r=G.S[Math.min(G.n,b.i+1)];return s.lift>r.lift+1?Dh:Math.atan((r.y-s.y)/(2*fn))*(s.t.x*e+s.t.z*i)}function HR(n,t){if(!G.roam)for(let e of Nh()){let i=Math.abs(e.i-b.i)<70,s=e.car.userData,r=i&&e.chasing&&t&&Ut==="race";for(let h of s.flames)h.visible=r,r&&h.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,zn?.8:.6+Math.random()*.5);if(!t||!i||e.air||Math.abs(e.slip)<.12||e.v<20||!_n.settings.particles)continue;let o=e.car.rotation.y,a=Math.sin(o),l=Math.cos(o),c=e.car.position.y+.3;for(let h of EM)Math.random()<n*26&&rn.puff(e.x-a*1.32+l*h,c,e.z-l*1.32-a*h,G.S[e.i].patch?G.biome.dust:15790838,a*e.v*.08,1.2,l*e.v*.08,.6,2.3,.6,.36)}}function kh(n,t){let e=Math.hypot(b.vx,b.vz),i=Ut==="race"||!!an,s=b.boost>0&&i,r=Math.sin(b.h),o=Math.cos(b.h),a=oi.userData;oi.position.set(b.x,b.y,b.z),oi.rotation.y=ex();let l=zn?.5:1;a.body.rotation.z=vt(Hn.roll,-.15,.15)*l,a.body.rotation.x=vt(Hn.pitch+(b.air?-.06:0),-.12,.12)*l,a.body.position.y=vt(Hn.y,-.22,.1)*l;for(let C of G.hazards)C.fly&&C.hit&&Ut!=="paused"&&(C.mesh.position.x+=C.fly.x*n,C.mesh.position.y+=C.fly.y*n,C.mesh.position.z+=C.fly.z*n,C.fly.y-=24*n,C.mesh.rotation.x+=9*n,C.mesh.position.y<-60&&(C.fly=null));let c=Ge.brake&&Ut==="race";a.brake.emissiveIntensity=c?3.4:2,a.halo.material.opacity=.75,a.halo.visible=c,Cl=Re(Cl,b.air?0:Math.atan(G.S[b.i].bank),Math.min(1,n*10)),oi.rotation.z=Cl,Dh=Re(Dh,b.air?Math.atan(b.vy/Math.max(20,e))*.6:zR(b.x,b.z,r,o),Math.min(1,n*14)),oi.rotation.x=-Dh;for(let C of a.flames)C.visible=s,s&&C.scale.set(.85+Math.random()*.3,.85+Math.random()*.3,zn?1:.75+Math.random()*.6);let{particles:h,shake:d}=_n.settings,p=!!Sg(),u=!G.roam&&!!G.S[b.i].tunnel;an&&an!=="photo"&&(b.wheel=vt(b.steer*.15-(b.drifting?b.lead*.9:0),-.6,.6));for(let C of a.wheels)C.spin.rotation.x+=e*n/.52*(C.front?1:i&&b.hand?0:1+(b.spin||0)*1.5),C.front&&(C.hub.rotation.y=vt(b.wheel||0,-.6,.6));if(i&&!b.air&&ke<=0){let C=!b.drifting&&b.wide>.4&&e>14,Z=!b.drifting&&b.spin>.3,W=!b.drifting&&Ge.brake&&e>14&&b.longG<-Ui*.7;if(EM.forEach((J,gt)=>{let st=b.x-r*1.32+o*J,lt=b.z-o*1.32-r*J,Tt=b.y+Math.sin(Cl)*J;(b.drifting||Z||W)&&rn.mark(gt,st,Tt,lt),h&&(b.drifting?(Math.random()<n*40&&rn.puff(st,Tt+.35,lt,b.charge>2.4?16743092:b.charge>1.7?16755797:b.charge>=Ti.longDrift?8837375:16053752,-b.vx*.1,1.4,-b.vz*.1,.7,2.5,.7,.42),b.charge>=Ti.longDrift&&Math.random()<n*14&&rn.spark(st,Tt+.1,lt,b.vx*.55,b.vz*.55)):p&&e>16&&!G.S[b.i].tunnel?Math.random()<n*e*.5&&rn.puff(st,Tt+.25,lt,G.roam?G.weather.dust:G.biome.dust,b.vx*.35,1.6,b.vz*.35,.5,3,.4,.3):G.S[b.i].patch&&e>10?Math.random()<n*25&&rn.puff(st,Tt+.3,lt,G.biome.dust,-b.vx*.08,1,-b.vz*.08):(C||Z||W)&&Math.random()<n*(Z?50:26)&&rn.puff(st,Tt+.25,lt,14672874,b.vx*(Z?.2:.6),.7,b.vz*(Z?.2:.6),.4,2.6,Z?.4:.26,.34))}),h&&!s&&(Ge.gas||rs)&&!Ge.brake)for(let J of[-.55,.55])Math.random()<n*10&&rn.puff(b.x-r*2.45+o*J,b.y+.47,b.z-o*2.45-r*J,11449792,b.vx*.86,.4,b.vz*.86,.24,1.2,.2,.3)}if((!b.drifting||b.air||!i)&&rn.lift(),rn.streak(n,e,zn||Ut!=="race"?0:Math.max(vt((e-38)/30,0,1)*.55,b.draft>.1?.8:0)),Ai>0&&!zn&&h){Ai-=n;for(let C=0;C<3;C++)rn.puff(b.x+r*12+(Math.random()-.5)*14,b.y+6+Math.random()*3,b.z+o*12+(Math.random()-.5)*14,[15025467,4033535,15906852,3129201][Math.floor(Math.random()*4)],(Math.random()-.5)*4,-3,(Math.random()-.5)*4,1.6,-.2)}rn.update(n),rn.drift(n,Ne.position,!u&&!zn&&(h||!!Sg()),!h);let f=Ut==="race"||an==="watch"&&!Qe.paused;if(D_(f||Ut==="menu"?Sg():"",u),p&&!G.roam&&h&&i&&ke<=0){for(let C of Nh())if(Math.abs(C.i-b.i)<45&&Math.random()<n*14){let Z=G.S[C.i].t;rn.puff(C.x-Z.x*1.6,C.car.position.y+.4,C.z-Z.z*1.6,G.biome.dust,Z.x*14,1.8,Z.z*14,.55,3.4,.5,.3)}}if(Ut!=="paused"&&HR(n,i&&ke<=0),Cg(bM,se?null:is?.path),ki&&Cg(ki.car,ki.path),se)for(let[C,Z]of Dr)Ut!=="podium"&&Cg(Z,se.runs.find(W=>W.seat===C)?.path);let y=Ne.aspect<1?1.3:1,m=ta==="Far"?1.6:1,x=(8.4+(s&&!zn?1.2:0))*y*m,v=b.drifting?b.h+Le(b.h,Math.atan2(b.vx,b.vz))*.5:b.h;if(Ch=Re(Ch,zn||Ut!=="race"||b.air?0:vt(b.longG/Ui,-1,.8),Math.min(1,n*5)),zn||Ut!=="race")Rr=v,Ih=0;else for(let C=n;C>0;C-=.01){let Z=Math.min(.01,C);Ih+=(Le(Rr,v)*200-Ih*24)*Z,Rr+=Ih*Z}let w=new $(b.x-Math.sin(Rr)*(x+Ch*1.1),b.y+3.35*y*m,b.z-Math.cos(Rr)*(x+Ch*1.1));ap.lerp(w,1-Math.exp(-11*n)),Ne.position.copy(ap);let _=b.vx*o-b.vz*r,E=!zn&&Ut==="race";for(let C=n;C>0;C-=.01){let Z=Math.min(.01,C);ep+=(((E?vt(-_*.09,-1.7,1.7):0)-Rh)*55-ep*11)*Z,Rh+=ep*Z,Ah+=((b.y+(E?Hn.y*2.2:0)-wl)*110-Ah*15)*Z,wl+=Ah*Z}E||(wl=b.y,Ah=0),Ne.position.x+=Math.cos(Rr)*Rh,Ne.position.z-=Math.sin(Rr)*Rh,Ne.position.y=wl+3.35*y*m,lp&&d&&fi>lM+.04&&eM(fi*1.5,90+fi*350),lM=fi=Math.max(0,fi-n*1.6);let M=d?fi+(s?.06:0)+vt((e-42)/12,0,1)*.055:0;if(Ne.position.x+=(Math.random()-.5)*M,Ne.position.y+=(Math.random()-.5)*M,Ne.lookAt(b.x+r*6,Re(b.y,wl,.5)+1.5,b.z+o*6),ta==="Bonnet"&&Ut!=="menu"){let C=Math.sin(v),Z=Math.cos(v);Ne.position.set(b.x+C*.8,b.y+1.62,b.z+Z*.8),Ne.position.x+=(Math.random()-.5)*M*.4,Ne.position.y+=(Math.random()-.5)*M*.4,Ne.lookAt(b.x+C*14,b.y+1.1,b.z+Z*14)}if(Ut==="podium")zh.film(Ne,n);else if(sx){Al+=zn?0:n*.35;let C=Ne.aspect<1?9.5:7.4;Ne.position.set(b.x+Math.sin(b.h+Al)*C,b.y+2.3,b.z+Math.cos(b.h+Al)*C),Ne.lookAt(b.x,b.y+.75,b.z)}else if(Ut==="menu"){Al+=zn?0:n*.13;let C=b.h+Math.sin(Al)*.55-.35,Z=Ne.aspect<1?17:13;Ne.position.set(b.x+r*3+Math.sin(C)*Z,b.y+2.6,b.z+o*3+Math.cos(C)*Z),Ne.lookAt(b.x+r*3,b.y+1.1,b.z+o*3)}KM(an!=="watch"&&["podium","menu","done"].includes(Ut)),wg=Re(wg,zn||Ut!=="race"?0:vt(Hn.roll,-.1,.1)*.45,Math.min(1,n*6)),Ne.rotateZ(-wg);let g=zn?64:62+vt(e/Ti.top,0,1.2)**1.5*17+(s?7+b.punch*9:0);if(Ne.fov=Re(Ne.fov,g,Math.min(1,n*(s&&b.punch>.5?10:5))),Ne.updateProjectionMatrix(),an&&Qe.film(b,n),OR(n,performance.now()),G.sky.position.set(Ne.position.x,0,Ne.position.z),G.roam?G.frame(b,Ut==="paused"?0:n,!!Vt||!!En,_n.settings.level==="low",()=>{fe(392,.35,.05),fe(494,.35,.05)}):G.lights?.frame(b),G.roam){xs.intensity=3.3*(G.biome.dim||1)*G.weather.light;let C=G.weather.word();C&&Ut==="race"&&gs(C)}for(let C of de)C.car.visible&&D0(C.car,Ne);for(let C of Lr.values())C.visible&&D0(C,Ne);for(let C of G.slices)C.visible=C.userData.z-b.z>-350&&C.userData.z-b.z<750;xs.position.set(b.x-38,b.y+44,b.z-28),xs.target.position.set(b.x,b.y,b.z),I("#time").textContent=he?Math.max(0,he.left).toFixed(1):kn(Me),I("#clockChip").classList.toggle("hurry",!!he&&he.left<6);let S=He.on?kR():G.roam?G.events.line||G.traffic.line:"";I("#event").classList.toggle("hot",He.on&&He.it===ss()),I("#event").textContent!==S&&(I("#event").textContent=S),Fg>0&&(Fg-=n)<=0&&(I("#split").textContent="");let R=I("#lights"),A=Ut==="race"&&!G.roam&&!(he?.stage>1)&&Me<.8?ke>0?String(3-Math.ceil(ke)+1):"go":"";R.dataset.n!==A&&(R.dataset.n=A),R.classList.toggle("now",ke>0&&ke<.7);let N=Math.round(e*3.6);I("#speed").textContent=Math.round(x0(e*3.6));let F=an&&an!=="photo"?{...Zc(N,Ei[Vn].gears),pull:.8}:{gear:b.gear,rpm:b.rpm,pull:b.shift>0?0:Ge.gas||rs&&!Ge.brake?1:.15};ke>0&&Ut==="race"&&(F.rpm=Ge.gas||rs&&di&&Ge.drift?.8+Math.sin(t*.03)*.06:.12),F.mass=Ei[Vn].mass,I("#gear").textContent=mR.draw(N,F,s,n),I("#place").textContent=G.roam?G.count():Fe?`${Fe.score.toLocaleString("en")} points`:he?`Stage ${he.stage}`:ve?`${co(Oh())} of ${_h(ve)}`:co(Oh());let k=!!ve&&Ut==="race"&&ke<=0&&Oh()===_h(ve);I("#partsChip").classList.toggle("last",k),ve&&Ut==="race"&&!ve.over&&(I("#split").textContent=`${Gd(G,b.i)<G.finish?"Cut":"Finish"} in ${Cs(Math.max(0,Gd(G,b.i)-b.i)*fn,10)}`,I("#split").className=k?"loss":"gain");let z=Fe&&Ut==="race"&&Fe.chain>=1;if(I("#chain").hidden=!z,z&&(I("#chainPoints").textContent=Math.round(Fe.chain).toLocaleString("en"),I("#chainTimes").textContent=`\xD7${hl(Fe)}`,I("#chain").dataset.n=hl(Fe),I("#chain").style.opacity=vt(1.15-Fe.gap/W0,.25,1)),Fe&&Ut==="race"){let C=[...ul].reverse().find(([,Z])=>Z>Fe.score);I("#split").textContent=C?`${C[0]} ${C[1].toLocaleString("en")}`:"Gold!",I("#split").className=C?"":"gain"}(aM-=n)<=0&&(aM=.2,I("#gap").textContent=Ut==="race"&&ke<=0&&!G.roam?_R():""),I("#progress").style.width=vt((b.i-G.start)/(G.finish-G.start),0,1)*100+"%";let Y=b.nitro>=Ng-.001&&Ut==="race"&&ke<=0;I("#charge").style.width=b.nitro*100+"%",I("#meter").classList.toggle("ready",Y),I("#tNitro").classList.toggle("ready",Y);let it=Y?di?"NITRO READY":lp?"NITRO \xB7 PRESS RB":`NITRO \xB7 PRESS ${Fn("nitro")[0].toUpperCase()}`:"NITRO";I("#meterName").textContent!==it&&(I("#meterName").textContent=it),I("#rush").classList.toggle("on",s&&!zn);let j=0,ot=vt(Math.round(e*1.8/fn),25,70);for(let C=b.i+8;C<Math.min(G.n,b.i+ot);C++)if(Math.abs(G.S[C].curve)>.016){j=Math.sign(G.S[C].curve);break}(Ut!=="race"||ke>0)&&(j=0);let P=!1;if(j&&!G.roam)for(let C=b.i+3;C<Math.min(G.n-6,b.i+ot)&&!P;C+=2){let Z=Math.abs(G.S[C].curve+G.S[C+2].curve+G.S[C+4].curve)/3,W=Math.sqrt(Ui*1.05*(G.biome.slick||1)/Math.max(Z,1e-4));P=e>(Tg?.98:1.06)*Math.sqrt(W*W+34*(C-b.i)*fn)}(j!==Eg||P!==Tg)&&(j&&j!==Eg?fe(j>0?700:760,.07,.045):P&&fe(520,.12,.06),Tg=P,I("#turn").classList.toggle("brake",P),Eg=j,I("#turn").textContent=j?(P?"BRAKE! ":"")+(j>0?"\u25C0 SHARP LEFT":"SHARP RIGHT \u25B6"):""),Ut==="race"&&!Os?Or.update({counting:ke>0,bend:j,fast:P,speed:e,drifting:b.drifting,ready:b.charge>=Ti.longDrift,nitro:Y}):Or.hide(),MM.draw(b,Vt?ia().map(C=>({x:C.p[0],z:C.p[2],hot:He.it===C.id,paint:parseInt(Ph[C.paint].slice(1),16)})):se?[...Dr].filter(([,C])=>C.visible).map(([C,Z])=>({x:Z.position.x,z:Z.position.z,paint:parseInt(Ph[C].slice(1),16)})):En?En.all.map(C=>({x:C.x,z:C.z,paint:C.rival.paint,hot:He.it===C.id})):G.roam?G.traffic.dots:de,Gn[se&&_l(se)||ir]);let U=Math.max(b.spin*.6,e>12?b.wide*.45:0,Ge.brake&&e>10&&b.longG<-Ui*.7?.3:0,vt((Math.abs(b.latG)/Ui-.82)*1.6,0,.28)),nt=b.air||Ut!=="race"&&!an?0:b.drifting?vt(.35+Math.abs(Le(b.h,Math.atan2(b.vx,b.vz)))*1.2,0,1):an?0:U*(G.S[b.i].patch?.3:1);kd(f,e,nt,s,Ut==="race"&&b.scrape>0,F),GR(f&&ke<=0,n,r,o),YM()}var Eh=0;function GR(n,t,e,i){let s=99,r=null,o=Vt?[...Lr.values()].filter(c=>c.visible).map(c=>({x:c.position.x,z:c.position.z,v:Math.hypot(b.vx,b.vz)})):En?En.all:G.roam?G.traffic.heard:de.filter(c=>c.car.visible);for(let c of o){let h=Math.hypot(c.x-b.x,c.z-b.z);h<s&&(s=h,r=c)}if(!r||!n){Fd(!1),Eh=0;return}let a=r.x-b.x,l=r.z-b.z;Fd(!0,s,(l*e-a*i)/Math.max(4,s),r.v||0,Eh&&t>0&&Math.abs(Eh-s)<6?(Eh-s)/t:0),Eh=s}var Th=0;function YM(){let n=G.roam?.3:vt((b.i-G.start)/(G.finish-G.start),0,1),t=Ut==="podium"?.9:Ut==="paused"?Th:Ut!=="race"?0:ke>0?.2:b.boost>0||b.charge>1?1:n>.8?.9:.4+n*.4;Th+=(t-Th)*(t>Th?.05:.01),U_(G.roam?G.placeAt(b):G.biomeName,G.id,Th,Ut==="paused")}function Xe(n){document.querySelectorAll(".screen").forEach(e=>e.classList.toggle("on",e.id===n));let t=n&&I(`#${n} h1, #${n} h2`);t&&(t.tabIndex=-1,t.focus({preventScroll:!0})),document.body.classList.toggle("racing",n===null),n==="garage"!==sx&&XR(n==="garage"),n==="title"&&G&&VR()}function VR(){let n=dt.get(sa(G.id)),t=os?.id===G.id,e=n&&de.find(r=>n.time<=r.finishTime)?.medal,i=De[G.biomeName];I("#trackName").textContent=`${i.emoji} ${G.id===ui()?"Today: ":""}${G.name}, ${i.label}${Vh(G)}`,I("#bestLine").textContent=n?`Your best on this track: ${kn(n.time)}${e?`, ${e.toLowerCase()} medal`:""}`:"Beat these times to win a medal.",I("#titleMedals").replaceChildren(...de.map(r=>tx(r,n&&n.time<=r.finishTime,`${r.medal}
${kn(r.finishTime)}`)));let s=X0();I("#streakLine").textContent=s>1?`${s} days in a row on the daily track`:"",I("#challenge").hidden=!t,t&&(I("#challenge").textContent=`You've been challenged: beat ${kn(os.time)} on this track.${os.ghost?" Their ghost will race you.":""}`),I("#daily").textContent=t?"Race the challenge":"Race today's track",I("#lessonOpen").hidden=t||_e("races")>0||!!dt.get("lesson"),I("#toToday").hidden=!t||G.id===ui()}function fo(){ix(),Ol(),Tr(),Ut="menu",Pe=null,he=ve=Fe=null,cp.hide(),Kg(),AM(!1),zh.hide(),yp(os?.id||ui()),uo(G.start-3),Me=0,rn.clear(),Sd(de,G,0),Gh(),Ai=0,Xe("title")}var qh=()=>{if(Ut==="race"){Tr(),Ut="paused";for(let n in Ge)Ge[n]=!1;I("#tagGo").hidden=!G.roam||He.on&&!!Vt,I("#tagGo").textContent=He.on?"New game of tag":"Play tag",I("#restart").hidden=He.on,I("#events").classList.toggle("off",He.on),Xe("pause")}},Dl=()=>{Ut==="paused"&&(Ut="race",Xe(null))};document.title=`${Oi.gameName}: Free Daily 3D Racing Game`;document.querySelectorAll("[data-name]").forEach(n=>n.textContent=Oi.gameName);var ZM=()=>I("#paints").replaceChildren(...Object.entries(Gn).map(([n,t])=>{let e=document.createElement("button"),i=xp(n);return e.type="button",e.className="swatch"+(i?"":" locked"),e.ariaLabel=`${n} car${i?"":" (locked)"}`,e.title=n,e.ariaPressed=String(n===ir),e.style.background="#"+t.toString(16).padStart(6,"0"),e.onclick=()=>{if(Nr(t),I("#paintNote").textContent=i?"":`Win the ${Dg(n).name} to unlock ${n} paint.`,!!i){ir=n,dt.set("paint",n),Vt?.change({paint:n});for(let s of I("#paints").children)s.ariaPressed=String(s===e)}},e}));ZM();var WR=()=>{let n=SM();I("#patterns").replaceChildren(...Object.entries(oo).map(([t,{need:e}])=>{let i=document.createElement("button"),s=n>=e;return i.type="button",i.className="carpick"+(s?"":" locked"),i.textContent=s?t:`\u{1F512} ${t}`,i.ariaPressed=String(t===Rl),i.onclick=()=>{if(Nr(void 0,t),I("#patternNote").textContent=s?"":`${t} needs ${e} badges. You have ${n}. The record book lists them.`,!!s){Rl=t,dt.set("pattern",t),Vt?.change({pattern:Rl}),I("#seconds").hidden=t==="Plain";for(let r of I("#patterns").children)r.ariaPressed=String(r===i)}},i})),I("#seconds").hidden=Rl==="Plain",I("#seconds").replaceChildren(...Object.entries(Gn).filter(([t])=>xp(t)).map(([t,e])=>{let i=document.createElement("button");return i.type="button",i.className="swatch",i.ariaLabel=`${t} pattern`,i.title=t,i.ariaPressed=String(t===Lh),i.style.background="#"+e.toString(16).padStart(6,"0"),i.onclick=()=>{Lh=t,dt.set("second",t),Nr(),Vt?.change({second:Lh});for(let s of I("#seconds").children)s.ariaPressed=String(s===i)},i}))},ea=Vo[dt.get("rims")]&&Zo()>=Vo[dt.get("rims")][1]?dt.get("rims"):"Chrome",Ep=n=>{(n!=="Chrome"||oi.userData.rimSkin)&&L0(oi,Vo[n][0])},$R=()=>I("#rims").replaceChildren(...Object.entries(Vo).map(([n,[t,e]])=>{let i=document.createElement("button"),s=Zo()>=e;return i.type="button",i.className="swatch rim"+(s?"":" locked"),i.ariaLabel=`${n} wheels${s?"":` (locked, ${e} stars)`}`,i.title=n,i.ariaPressed=String(n===ea),i.style.background="#"+t.toString(16).padStart(6,"0"),i.onclick=()=>{if(Ep(n),I("#rimNote").textContent=s?"":`${n} wheels need ${e} stars. You have ${Zo()}. Daily goals and the Cup of the Week earn them.`,!!s){ea=n,dt.set("rims",n),Vt?.change({rims:ea});for(let r of I("#rims").children)r.ariaPressed=String(r===i)}},i}));Ep(ea);function JM(){I("#cars").replaceChildren(...Object.entries(Ei).map(([n,t])=>{let e=document.createElement("button"),i=O0(n);return e.type="button",e.className="carpick"+(i?"":" locked"),e.textContent=i?n:`\u{1F512} ${n}`,e.ariaPressed=String(n===Vn),e.onclick=()=>{if(!i){rx(n),pM(n),I("#carNote").textContent=Ev(n);return}qR(n),JM(),I("#cars [aria-pressed=true]").focus()},e})),pM(Vn)}function pM(n){let t=Ei[n];I("#carNote").textContent=t.about,I("#carStats").replaceChildren(...[[`Weight: ${Yy(t.mass)}`,t.mass/270],["Speed",6+t.top],["Pull",(t.power-330)/13],["Grip",5+(t.grip-1)*40],["Quick to turn",10-(t.lazy-.75)*13],["Dirt, sand, ice",5+(t.loose-1)*11]].map(([e,i])=>{let s=document.createElement("label"),r=document.createElement("meter");return r.min=0,r.max=10,r.value=i,s.append(e,r),s}))}var sx=!1,Al=0;function XR(n){sx=n,Al=.6;for(let t of de)t.car.visible=!n&&!G?.roam&&!Vt&&!se;n?(JM(),$R(),WR(),I("#paintNote").textContent=I("#rimNote").textContent=I("#patternNote").textContent=""):(rx(Vn),Nr(),Ep(ea))}function KM(n){if(!n){Ne.view?.enabled&&Ne.clearViewOffset();return}let t=innerWidth,e=innerHeight,i=I(".screen.side.on .panel")?.getBoundingClientRect();if(!i||t<=e&&i.top<e*.25)return KM(!1);t>e?Ne.setViewOffset(t,e,t/2-(i.right+t)/2,0,t,e):Ne.setViewOffset(t,e,0,e/2-i.top/2,t,e)}function qR(n){rx(n),n!==Vn&&(Vn=n,dt.set("car",n),Vt?.change({car:n}))}var mM=Vn;function rx(n){if(n===mM)return;mM=n;let t=oi;oi=js(Gn[ir],!1,n),oi.position.copy(t.position),oi.rotation.copy(t.rotation),Nr(),Ep(ea),Mn.remove(t),Mn.add(oi),na&&wp(oi,na),t.userData.skin.dispose(),t.userData.brake.dispose(),t.userData.rimSkin?.dispose()}var ip=["Chase","Far","Bonnet"],ta=ip.includes(dt.get("view"))?dt.get("view"):"Chase",jM=()=>{I("#view").textContent=`Camera: ${ta}`};function QM(){ta=ip[(ip.indexOf(ta)+1)%ip.length],dt.set("view",ta),jM(),Ut==="race"&&dn(`${ta} camera`,.8)}I("#view").onclick=QM;jM();I("#daily").onclick=()=>xn(os?.id||ui());var tb=()=>{I("#byDay").ariaPressed=String(!sp),I("#byNight").ariaPressed=String(sp)};for(let[n,t]of[["#byDay",!1],["#byNight",!0]])I(n).onclick=()=>{sp=t,dt.set("night",t),tb()};I("#fickle").checked=rp;I("#fickle").onchange=n=>{rp=n.target.checked,dt.set("weather",rp)};tb();var eb=!1,YR=[I("#mapNote").textContent,'One car is "it" and has to touch another. After two minutes, whoever was it for the shortest time wins. Alone you play the three rivals, in a private room you play your friends.'];for(let[n,t]of[["#toExplore",!1],["#toTag",!0]])I(n).onclick=()=>{eb=t,I("#toExplore").ariaPressed=String(!t),I("#toTag").ariaPressed=String(t),I("#mapNote").textContent=YR[+t]};for(let[n,t]of[["#roam","roam"],["#isles","roam-isles"],["#frontier","roam-frontier"]])I(n).onclick=()=>eb?XM(t):xn(t);I("#tourOpen").onclick=()=>{Yh(),Xe("tour")};I("#podDone").onclick=()=>{fo(),UM(),Xe("cups")};I("#garageOpen").onclick=()=>Xe("garage");I("#endlessOpen").onclick=()=>{let n=_e("marathonKm"),t=_e("knockRounds");Xe("endless"),I("#endlessBest").textContent=[n&&`Your longest marathon is ${ts(n,2)}.`,t&&`Your best knockout is ${t} ${t===1?"round":"rounds"}.`].filter(Boolean).join(" ")};I("#cupsOpen").onclick=()=>{UM(),Xe("cups")};I("#cupLevel").append(...Object.keys(rh).map(n=>new Option(n,n)));I("#cupLevel").onchange=n=>dt.set("cupLevel",n.target.value);I("#recordsOpen").onclick=()=>{nb(),Xe("records")};function nb(){let n=(a,l,c="")=>{let h=document.createElement(a);return h.textContent=l,h.className=c,h},t=(a,l,c)=>{let h=document.createElement("progress");return h.max=l,h.value=a,h.ariaLabel=c,h};I("#starCount").textContent=`You have ${Zo()} star${Zo()===1?"":"s"}. Each goal earns one, and stars unlock wheel colours in the garage. New goals every day; there is no rush.`,I("#goalList").replaceChildren(...Dd().map(a=>{let l=n("li",`${a.done?"\u2B50":"\u2606"} ${a.text} `);return l.append(n("small",a.done?"Done":a.far),t(a.have,a.n,a.text)),l}));let e=a=>a<60?`${a.toFixed(0)} s`:a<3600?`${Math.floor(a/60)} min`:`${(a/3600).toFixed(1)} h`;I("#totals").replaceChildren(...[["Races",_e("races")],["First places",_e("wins")],["Distance",ts(_e("km"),_e("km")<10?1:0)],["Time driving",e(_e("secs"))],["Top speed",_r(_e("top"))],["Longest drift",`${_e("longDrift").toFixed(1)} s`],["Longest jump",`${_e("longAir").toFixed(1)} s`],["Near misses",_e("near")],["Rivals passed",_e("passed")],["Things knocked over",_e("smash")],["Strikes",_e("strike")],["Longest marathon",ts(_e("marathonKm"))],["Best knockout",_e("knockRounds")],["Best drift run",_e("driftScore").toLocaleString("en")]].map(([a,l])=>{let c=n("li","");return c.append(n("b",l),n("small",a)),c}));let i=hh();I("#badgeCount").textContent=`Badges: ${i.filter(a=>a.won).length} of ${i.length}`,I("#badges").replaceChildren(...i.map(a=>{let l=n("li","",a.won?"won":"");return l.append(n("i",a.icon),n("b",a.name),n("small",a.how+(a.won?"":a.far)),n("small",a.won?"Earned":"Not yet","sr")),l}));let s=dt.names().filter(a=>/^best5\.(tour-|\d{4}-)/.test(a)).map(a=>a.slice(6)),r=Wo(),o=[...s.filter(a=>a[0]==="t").sort((a,l)=>parseInt(a.slice(5))-parseInt(l.slice(5))||a.length-l.length),...s.filter(a=>a[0]!=="t").sort().reverse().slice(0,14)];I("#bestNone").hidden=!!o.length,I("#bestRuns").replaceChildren(...o.map(a=>{let l=dt.get(sa(a)),c=ps(a),h=n("li",""),d=`${c.name}${Vh({mirror:c.mirror,biome:Uo(c)})}`;h.append(n("span",`${De[c.place].emoji} ${d}${a[0]==="t"?"":` (${a})`}`),n("b",`${r[a]?Yo[N0(r[a])]+" ":""}${kn(l.time)}`));let p=n("button","Race");if(p.ariaLabel=`Race ${d}`,p.onclick=()=>xn(a),h.append(p),l.path){let u=n("button","Watch");u.ariaLabel=`Watch ${d}`,u.onclick=()=>{yp(a),uo(G.start),Zg("watch",{path:l.path,time:l.time})},h.append(u)}return h}))}var pp=!1,Pl="",Pr=!1,gM=()=>(pp?"m":"")+Pl;I("#tourMirror").onclick=()=>{pp=!pp,Yh()};I("#tourDrift").onclick=()=>{Pr=!Pr,Yh()};I("#slideGo").onclick=I("#overTracks").onclick=()=>{Vt&&Xh(),Pr=!0,Yh(),Xe("tour")};for(let[n,t]of[["#tourNight","n"],["#tourStorm","s"]])I(n).onclick=()=>{Pl=Pl===t?"":t,Yh()};function Yh(){Vt&&(Pr=!1),I("#tourDrift").hidden=!!Vt,I("#tourDrift").ariaPressed=String(Pr);let n=fl(),t=Pr?Object.fromEntries(Object.entries(n).map(([i,s])=>[i,wv(lh(s))])):Wo(),e=Object.fromEntries(Ln.map((i,s)=>`tour-${s+1}${gM()}`).filter(i=>t[i]).map(i=>[i,t[i]]));I("#tourMirror").ariaPressed=String(pp),I("#tourNight").ariaPressed=String(Pl==="n"),I("#tourStorm").ariaPressed=String(Pl==="s"),I("#tourCount").textContent=`Medals on ${Object.keys(e).length} of ${Ln.length} tracks, ${Object.values(e).filter(i=>i===3).length} of them gold.${Pr?` Drive alone and slide for points: ${[...ul].reverse().map(([i,s])=>`${i.toLowerCase()} ${s.toLocaleString("en")}`).join(", ")}.`:""}`,I("#tourList").replaceChildren(...Ln.map(([i,s],r)=>{let o=`tour-${r+1}${gM()}`,a=document.createElement("button"),l=dt.get(sa(o)),c=N0(e[o]),h=document.createElement("canvas"),d=document.createElement("span"),p=document.createElement("small");return h.width=h.height=96,h.ariaHidden="true",ZR(h,o),d.textContent=`${Uo({place:s,storm:Pl==="s"}).emoji} ${i}`,p.textContent=Pr?n[o]?`${c?Yo[c]+" ":""}${n[o].toLocaleString("en")}`:"No score yet":l?`${c?Yo[c]+" ":""}${kn(l.time)}`:"Not raced yet",a.type="button",a.className="trackpick",a.append(h,d," ",p),a.ariaLabel=`${d.textContent} ${p.textContent}, ${De[s].label}${c?`, ${c.toLowerCase()} medal`:""}`,a.onclick=()=>{if(Pr)return FM(o);Fe=null,Vt?.go(o),xn(o)},a}))}function ZR(n,t){let e=Gy(t),i=n.getContext("2d"),s=e.map(y=>y.x),r=e.map(y=>y.z),o=n.width,a=9,[l,c,h,d]=[Math.min(...s),Math.max(...s),Math.min(...r),Math.max(...r)],p=(o-a*2)/Math.max(c-l,d-h),u=y=>o/2-(y.x-(l+c)/2)*p,f=y=>o/2-(y.z-(h+d)/2)*p;i.lineJoin=i.lineCap="round";for(let[y,m]of[[9,"rgba(8,11,20,.75)"],[4,"#ffffff"]]){i.lineWidth=y,i.strokeStyle=m,i.beginPath(),i.moveTo(u(e[0]),f(e[0]));for(let x=1;x<e.length-1;x++)i.quadraticCurveTo(u(e[x]),f(e[x]),(u(e[x])+u(e[x+1]))/2,(f(e[x])+f(e[x+1]))/2);i.stroke()}i.fillStyle="#ffd21f",i.fillRect(u(e.at(-1))-5,f(e.at(-1))-5,10,10)}var Tp=H_({race:n=>{Vt?.go(n),xn(n)},best:n=>{let t=dt.get(sa(n));return t?kn(t.time):""}});I("#buildOpen").onclick=()=>{Tp.refresh(),Xe("build")};I("#rebuild").onclick=()=>{let{id:n}=G;fo(),Tp.edit(n),Xe("build")};I("#mpOpen").onclick=()=>{let n=I("#mpTrack").value;Tp.offer(I("#mpTrack")),I("#mpTrack").value=n,I("#mpTrack").selectedIndex<0&&(I("#mpTrack").value=""),Xe("mp"),tr(""),tr()};I("#ageMonth").append(...["January","February","March","April","May","June","July","August","September","October","November","December"].map((n,t)=>new Option(n,t+1)));I("#ageGo").onclick=()=>{let n=+I("#ageMonth").value,t=+I("#ageYear").value,e=new Date;if(!n||!Number.isInteger(t)||t<1900||t>e.getFullYear()){I("#mpNote").textContent="Choose a month and type a four-digit year.";return}let i=e.getFullYear()-t-(e.getMonth()+1>n?0:1);dt.set("mpAge",i>=13),I("#ageYear").value="",I("#ageMonth").value="",I("#mpNote").textContent="",tr(),I("#mp h2").focus()};I("#mpCreate").onclick=()=>VM(rv());var ib=()=>{let n=T0(I("#mpCode").value);n?VM(n):I("#mpNote").textContent="That code doesn't look right. It has 6 letters and numbers."};I("#mpJoin").onclick=ib;I("#mpCode").onkeydown=n=>{n.key==="Enter"&&ib()};I("#mpLeave").onclick=Xh;I("#mpFollow").onclick=()=>{let n=Vt&&[...Vt.peers.values()].find(t=>t.k);n&&xn(n.k)};for(let n of document.querySelectorAll(".lines"))n.append(...A0.map((t,e)=>{let i=document.createElement("button");return i.type="button",i.textContent=t,i.onclick=()=>{if(Vt){Vt.say(e),gs(`You said: ${t}`);for(let s of document.querySelectorAll(".lines button"))s.disabled=!0;setTimeout(()=>{for(let s of document.querySelectorAll(".lines button"))s.disabled=!1;i.focus()},1200)}},i}));I("#mpCopy").onclick=async()=>{let n=location.protocol.startsWith("http"),t=n?`${location.origin}${location.pathname}#room=${Vt.code}`:Vt.code;try{await navigator.clipboard.writeText(t),I("#mpNote").textContent=n?"Invite link copied.":"Room code copied."}catch{I("#mpNote").textContent=t}};I("#mpTrack").append(new Option("Today's track",""),...Ln.map(([n,t],e)=>new Option(`${De[t].emoji} ${n}`,`tour-${e+1}`)));for(let[n,t]of[["#mpRace",()=>I("#mpTrack").value.startsWith("made-")?I("#mpTrack").value:I("#mpTrack").value?I("#mpTrack").value+(I("#mpMirror").checked?"m":"")+I("#mpSky").value:ui()],["#mpRoam",()=>"roam"],["#mpIsles",()=>"roam-isles"],["#mpFrontier",()=>"roam-frontier"]])I(n).onclick=()=>{let e=t();Vt?.go(e),xn(e)};addEventListener("pagehide",()=>{Tr(),Vt?.leave()});I("#toToday").onclick=()=>{os=null,fo()};for(let n of document.querySelectorAll("[data-lesson]"))n.onclick=()=>xn("lesson");I("#taughtRace").onclick=()=>xn(ui());I("#random").onclick=()=>xn("practice-"+Math.random().toString(36).slice(2,8));var Ap=()=>he?Mp():ve?ve.won?xn(pg(ve).id):bp():se?Qg():Pe?ol(Pe)?RR():xn(Td(Pe)):(Vt?.go(G.id),xn(G.id));I("#again").onclick=Ap;I("#marathonGo").onclick=()=>Mp();I("#knockGo").onclick=()=>bp();I("#overAgain").onclick=Ap;I("#overShare").onclick=n=>ox(n.currentTarget,ca);I("#turnGo").onclick=()=>Qg();I("#partyGo").onclick=()=>BM(+I("#partySize").value,+I("#partyRaces").value);I("#restart").onclick=()=>se?HM(null):he?Mp():ve?bp():xn(G.id);I("#resume").onclick=Dl;async function ox(n,t){if(di&&navigator.share){try{await navigator.share({text:t})}catch{}return}try{await navigator.clipboard.writeText(t),n.textContent="Copied"}catch{I("#resNote").textContent=t}}I("#watch").onclick=()=>{Qe.paused=!1,Zg("watch")};I("#events").onclick=()=>{JR(),Xe("eventList")};I("#eventsBack").onclick=()=>Xe("pause");function JR(){I("#eventRows").replaceChildren(...G.events.table().map(n=>{let t=document.createElement("li"),e=document.createElement("span"),i=document.createElement("b"),s=document.createElement("small"),r=document.createElement("button");return e.textContent=`${n.icon} ${n.name}`,s.textContent=`${n.word}. ${n.want}`,e.append(s),i.textContent=n.best?`${["","\u{1F949}","\u{1F948}","\u{1F947}"][n.medal]} ${n.best}`:"",r.textContent="Go",r.ariaLabel=`Go to ${n.name}`,r.onclick=()=>{qg(n.x,n.z,n.h),Dl(),dn(n.name,1.6)},t.append(e,i,r),t}))}I("#photo").onclick=()=>{Qe.shot="Free",Qe.free.yaw=b.h+2.6,Zg("photo")};I("#filmBack").onclick=Jg;I("#filmPlay").onclick=()=>{Qe.paused=!Qe.paused,$h()};I("#filmSpeed").onclick=()=>{Qe.speed={1:.5,.5:.25,.25:1}[Qe.speed],$h()};I("#filmShot").onclick=()=>{Qe.shot=Rd[(Rd.indexOf(Qe.shot)+1)%Rd.length],$h()};I("#filmAt").oninput=n=>{Qe.seek(+n.target.value),rn.clear(),Gh()};I("#filmSnap").onclick=async()=>{_n.render();let n=[Oi.gameName,G.name+(G.mirror?" (mirrored)":""),an==="watch"&&kn(DM)].filter(Boolean).join(", ");I("#filmNote").textContent=await Jv(Fr.domElement,n,`boot-sprint-${G.id}.png`,di)};{let n=new Map,t=I("#film"),e=()=>{let[i,s]=[...n.values()];return Math.hypot(i.x-s.x,i.y-s.y)};t.addEventListener("pointerdown",i=>{i.target===t&&(n.set(i.pointerId,{x:i.clientX,y:i.clientY}),t.setPointerCapture?.(i.pointerId))}),t.addEventListener("pointermove",i=>{let s=n.get(i.pointerId);if(!s)return;let r=i.clientX-s.x,o=i.clientY-s.y,a=n.size===2?e():0;s.x=i.clientX,s.y=i.clientY,n.size===1?np(-r*.008,o*.006):n.size===2&&np(0,0,a/Math.max(20,e()))});for(let i of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(i,s=>n.delete(s.pointerId));t.addEventListener("wheel",i=>np(0,0,Math.exp(vt(i.deltaY,-120,120)*.002)),{passive:!0})}I("#share").onclick=n=>ox(n.currentTarget,ca);I("#shareGhost").onclick=n=>ox(n.currentTarget,up);document.querySelectorAll("[data-go]").forEach(n=>n.onclick=()=>n.dataset.go==="title"?fo():Xe(n.dataset.go));I("#mute").textContent=Fi.muted?"Sound off":"Sound on";I("#mute").onclick=n=>{Od({muted:!Fi.muted}),n.currentTarget.textContent=Fi.muted?"Sound off":"Sound on",n.currentTarget.blur()};var xM=document.querySelectorAll("input.vol");for(let n of xM)n.value=Math.round(Fi.volume*100),n.oninput=()=>{Od({volume:n.value/100});for(let t of xM)t.value=n.value},n.onchange=()=>fe(660,.12);for(let n of document.querySelectorAll("input.music"))n.value=Math.round(Jo.volume*100),n.oninput=()=>{fg(n.value/100);for(let t of document.querySelectorAll("input.music"))t.value=n.value};for(let n of["pointerdown","keydown","touchend"])addEventListener(n,Ud,{capture:!0});I("#auto").checked=rs;I("#matched").checked=op;I("#miles").checked=Xy();I("#steerHelp").checked=Il;I("#brakeDrift").checked=nr;I("#auto").onchange=n=>{ax(n.target.checked),dt.set("auto",rs)};var sb=()=>{I("#unit").textContent=g0()};I("#miles").onchange=n=>{qy(n.target.checked),sb()};sb();I("#matched").onchange=n=>{op=n.target.checked,dt.set("matched",op)};I("#steerHelp").onchange=n=>{Il=n.target.checked,dt.set("help",Il)};I("#brakeDrift").onchange=n=>{nr=n.target.checked,dt.set("brakeDrift",nr),Or.words(di,rs,nr)};function ax(n){rs=n,I("#auto").checked=n,document.body.classList.toggle("auto",n),Or.words(di,rs,nr)}ax(rs);I("#pauseBtn").onclick=n=>{n.currentTarget.blur(),qh()};function Rp(){for(let n of document.querySelectorAll("[data-preset]"))n.ariaPressed=String(n.dataset.preset===_n.match);for(let n of Qo)I("#gfx-"+n).checked=_n.settings[n];I("#gfxAuto").hidden=!_n.chosen,I("#gfxNote").textContent=_n.chosen?"Your choice. It's saved on this device.":`Picked for this device: ${_n.settings.level[0].toUpperCase()+_n.settings.level.slice(1)}. It steps down if the race runs slowly.`}var rb=()=>{Rp(),Xe("gfx")},mp=()=>Xe(Ut==="paused"?"pause":"title");for(let n of document.querySelectorAll("[data-gfx]"))n.onclick=rb;I("#gfxBack").onclick=mp;for(let n of document.querySelectorAll("[data-preset]"))n.onclick=()=>{_n.pick(n.dataset.preset),Rp()};for(let n of Qo)I("#gfx-"+n).onchange=t=>{_n.toggle(n,t.target.checked),Rp()};I("#gfxAuto").onclick=()=>{_n.automatic(),Rp(),I("#gfxBack").focus()};var oa=null;function aa(n=""){I("#keyRows").replaceChildren(...Object.entries(al).map(([t,[e]])=>{let i=document.createElement("li"),s=document.createElement("span"),r=document.createElement("b"),o=document.createElement("button");return s.textContent=e,r.textContent=Fn(t).join(" or "),o.textContent=oa===t?"Press a key":"Change",o.ariaLabel=`${o.textContent}: ${e}`,o.dataset.action=t,o.onclick=()=>{oa=t,aa(`Press the new key for "${e}". Esc cancels.`),I(`#keyRows [data-action=${t}]`).focus()},i.append(s,r,o),i})),I("#keyNote").textContent=n;for(let t of document.querySelectorAll("[data-key]"))t.textContent=Fn(t.dataset.key).join(" or ");Or.words(di,rs,nr)}function KR(n){if(n.preventDefault(),n.repeat)return;addEventListener("keyup",i=>i.preventDefault(),{once:!0,capture:!0});let t=oa,e=al[t][0];oa=null,n.code==="Escape"?aa("Nothing changed."):aa(Qv(t,n.code)?`"${e}" is now ${Fn(t)[0]}.`:"That key can't be used. Try a letter, number, arrow, Space or Shift."),I(`#keyRows [data-action=${t}]`).focus()}I("#keysOpen").onclick=()=>{aa(),Xe("keys")};I("#keysReset").onclick=()=>{oa=null,t_(),aa("The keys are back to how they started.")};I("#keysBack").onclick=I("#savesBack").onclick=()=>{oa=null,rb()};aa();n_().then(()=>aa());var Wg=!1;I("#savesOpen").onclick=()=>{Wg=!1,I("#wipe").textContent="Delete everything saved",I("#saveNote").textContent="",I("#saveText").value="",Xe("saves")};I("#saveCopy").onclick=async()=>{Tr();let n=await l_();I("#saveText").value=n;try{await navigator.clipboard.writeText(n),I("#saveNote").textContent="Copied. Open the game on your other device, paste it here and press Load."}catch{I("#saveText").select(),I("#saveNote").textContent="Copy the text in the box, then paste it into the game on your other device."}};I("#saveLoad").onclick=async()=>{let n=await c_(I("#saveText").value);if(n<0)return void(I("#saveNote").textContent="That doesn't look like saved progress. Copy all of the text and paste it here.");I("#saveNote").textContent=`Loaded. ${n?`${n} best time${n===1?"":"s"} improved. `:""}Opening the game again\u2026`,J0(),setTimeout(()=>location.reload(),1400)};I("#wipe").onclick=()=>{if(!Wg){Wg=!0,I("#wipe").textContent="Press again to delete it all",I("#saveNote").textContent="This removes every time, medal, badge and setting from this browser. It can't be undone.";return}J0(),dt.drop(()=>!0),location.reload()};var ob=["gas","brake","left","right","drift"];addEventListener("keydown",n=>{if(I("#film").classList.contains("on")){let e={ArrowLeft:[-.08,0],ArrowRight:[.08,0],ArrowUp:[0,.05],ArrowDown:[0,-.05],Equal:[0,0,.9],NumpadAdd:[0,0,.9],Minus:[0,0,1.1],NumpadSubtract:[0,0,1.1]}[n.code];n.code==="Escape"?Jg():e&&n.target!==I("#filmAt")?(n.preventDefault(),np(...e)):n.code==="Space"&&an==="watch"&&!n.target.closest?.("button, input")&&(n.preventDefault(),I("#filmPlay").click());return}if(oa)return void KR(n);if(n.code==="Escape")return I("#gfx").classList.contains("on")?mp():void(Ut==="paused"?Dl():qh());if(n.code==="Enter"&&!n.repeat&&!n.target.closest?.("button, a, input, summary")){if(Ut==="done")return Ap();if(Ut==="menu"&&I("#title").classList.contains("on"))return xn(os?.id||ui());if(I("#turns").classList.contains("on"))return Qg()}if(Ut!=="race"&&Ut!=="done")return;let t=Cd(n.code);if(!n.target.closest?.("textarea, select, input[type=text]")){if(t==="restart"&&!se&&!(Pe&&Ut==="done"))return he?Mp():ve?bp():xn(G.id);if(Ut==="race"){if(t==="camera")return QM();if(t==="reset"&&ke<=0)return vp();if(t==="nitro"){n.preventDefault(),n.repeat||Hh();return}ob.includes(t)&&(Ge[t]=!0,n.preventDefault(),di&&ab(!1),!n.repeat&&(t==="drift"||t==="brake"&&nr)&&(b.tap=.2))}}});addEventListener("keyup",n=>{let t=Cd(n.code);ob.includes(t)&&(Ge[t]=!1)});addEventListener("blur",qh);addEventListener("contextmenu",n=>{Ut==="race"&&n.preventDefault()});function ab(n){n===di&&document.body.classList.contains("touch")===n||(di=n,document.body.classList.toggle("touch",n),ax(dt.get("auto")??n))}di&&document.body.classList.add("touch");addEventListener("pointerdown",n=>{n.pointerType==="touch"&&ab(!0)},{capture:!0});var jR=tM(Ge,n=>{if(I("#film").classList.contains("on")){(n==="ok"||n==="pause")&&Jg();return}n==="pause"?I("#gfx").classList.contains("on")?mp():Ut==="paused"?Dl():qh():n==="reset"&&Ut==="race"&&ke<=0?vp():n==="nitro"&&Hh();let t=document.querySelector(".screen.on");if(!t)return;if(document.body.classList.add("pad"),["up","down","left","right"].includes(n))return vg(t,n);let e=t.contains(document.activeElement)&&document.activeElement.matches("button, a, input")&&document.activeElement;n==="ok"&&(e?e.click():Ut==="done"?Ap():t.id==="title"?xn(os?.id||ui()):t.querySelector(".primary")?.click()),n==="back"&&!["title","results","podium","turns","over"].includes(t.id)&&(t.id==="pause"?Dl():t.id==="gfx"?mp():[...t.querySelectorAll("[data-go], #keysBack, #savesBack, #eventsBack, #tagRoam")].at(-1)?.click())});addEventListener("pointerdown",()=>document.body.classList.remove("pad"));document.querySelectorAll("#touch button[data-k]").forEach(n=>{let t=e=>i=>{i.preventDefault(),Ge[n.dataset.k]=e,e&&b&&(n.dataset.k==="drift"||n.dataset.k==="brake"&&nr)&&(b.tap=.2)};n.addEventListener("pointerdown",t(!0));for(let e of["pointerup","pointercancel","pointerleave"])n.addEventListener(e,t(!1));n.addEventListener("contextmenu",e=>e.preventDefault())});var la=I("#steer"),$g=la.querySelectorAll("b"),Bh=null,lb=n=>{let t=la.getBoundingClientRect(),e=(n.clientX-t.left)/t.width*2-1,i=Math.abs(e);Ge.axis=i<.07?0:-Math.sign(e)*Math.min(1,.45+(i-.07)/.5*.55),$g[0].classList.toggle("on",Ge.axis>0),$g[1].classList.toggle("on",Ge.axis<0)},QR=n=>{if(n.pointerId===Bh){Bh=null,Ge.axis=0;for(let t of $g)t.classList.remove("on")}};la.addEventListener("pointerdown",n=>{n.preventDefault(),Bh=n.pointerId,la.setPointerCapture?.(Bh),lb(n)});la.addEventListener("pointermove",n=>{n.pointerId===Bh&&lb(n)});for(let n of["pointerup","pointercancel","lostpointercapture"])la.addEventListener(n,QR);la.addEventListener("contextmenu",n=>n.preventDefault());I("#tNitro").addEventListener("pointerdown",n=>{n.preventDefault(),Hh()});I("#tNitro").addEventListener("contextmenu",n=>n.preventDefault());I("#tNitro").onclick=n=>{n.detail===0&&Hh()};I("#tReset").onclick=()=>{Ut==="race"&&ke<=0&&vp()};var Qd=0,tp=0;function tC(n){Ut==="race"&&(++Qd<=0||(tp+=Math.min(1,n),!(Qd<120&&tp<3)&&(Qd=_n.report(Qd/tp)?-30:0,tp=0)))}var Ll=!!dt.get("fps"),Ig=0,Pg=performance.now();I("#fps").hidden=!Ll;I("#gfx-fps").checked=Ll;I("#gfx-fps").onchange=n=>{Ll=n.target.checked,dt.set("fps",Ll),I("#fps").hidden=!Ll};function eC(n){Ig++,!(n-Pg<500)&&(Ll&&(I("#fps").textContent=`${Math.round(Ig*1e3/(n-Pg))} fps`),Ig=0,Pg=n)}var Nl=1/120,yM=performance.now(),Uh=0,gp=0,vM=0,Ar=null,Cr=de.map(n=>({from:n.car.position.clone(),to:n.car.position.clone()}));function nC(){Ar={P:b,x:b.x,y:b.y,z:b.z,h:b.h},de.forEach((n,t)=>Cr[t].from.copy(Cr[t].to)),IM(Nl),PM(Nl),de.forEach((n,t)=>{Cr[t].to.copy(n.car.position),Cr[t].from.distanceToSquared(Cr[t].to)>16&&Cr[t].from.copy(Cr[t].to)})}function iC(n,t){if(Ut!=="race"||Ar?.P!==b||Math.hypot(b.x-Ar.x,b.z-Ar.z)>4)return gp=0,kh(n,t);let e=Uh/Nl,{x:i,y:s,z:r,h:o}=b;gp=Nl-Uh,b.x=Re(Ar.x,i,e),b.y=Re(Ar.y,s,e),b.z=Re(Ar.z,r,e),b.h=Ar.h+Le(Ar.h,o)*e,G.roam||de.forEach((a,l)=>a.car.position.lerpVectors(Cr[l].from,Cr[l].to,e)),kh(n,t),Object.assign(b,{x:i,y:s,z:r,h:o})}function cb(n){let t=(n-yM)/1e3,e=Math.min(.1,t);for(yM=n,Uh+=e,lp=jR(),tC(t),eC(n),qM(t,n);Uh>=Nl;)Ut==="race"&&nC(),Uh-=Nl;Ut==="done"&&!an&&!Vt&&!zn&&(Wh-=e)<0&&NM("back"),an==="photo"?(kh(0,n),kd(!1,0)):an?(ER(e),kh(Qe.paused?0:e*Qe.speed,n)):Ut!=="paused"?iC(e,n):(kd(!1,0),YM()),Ug>0&&(Ug-=e)<=0&&(I("#msg").textContent=""),kg>0&&(kg-=e)<=0&&(I("#toast").textContent=""),(Ut!=="paused"||an||(vM-=e)<=0)&&(_n.render(),vM=1/6),requestAnimationFrame(cb)}T_();j0();fo();addEventListener("hashchange",()=>{(q0(location.hash)||location.hash.startsWith("#room="))&&location.reload()});var _M=location.hash.startsWith("#room=")&&T0(location.hash);_M&&(I("#mpCode").value=_M,Xe("mp"),tr(Oi.multiplayer.url?"You've been invited. Press Join.":void 0));requestAnimationFrame(cb);/^https?:$/.test(location.protocol)&&location.hash!=="#test"&&navigator.serviceWorker?.register("sw.js").catch(()=>{});location.hash==="#test"&&(window.__bs={get slides(){return Fe},startSlides:FM,times:hl,keys:Ge,step:n=>{IM(n),PM(n)},start:xn,rivals:de,nitro:Hh,get P(){return b},get track(){return G},get state(){return Ut},get clock(){return Me},gfx:_n,skip:()=>{ke=0},respawn:vp,get share(){return ca},get ghostLink(){return up},get guest(){return ki},get rec(){return Ur},packGhost:C0,unpackGhost:I0,makeBand:ug,get cup(){return Pe},add:We,most:Qs,goals:Dd,badges:hh,total:_e,stars:Zo,reel:Qe,get film(){return an},get late(){return gp},camera:Ne,renderer:Fr,scene:Mn,draw:kh,moveFocus:vg,tag:{get it(){return He.it},get on(){return He.on},get left(){return He.left},players:()=>$M(performance.now()),frame:n=>qM(n,performance.now())}});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
